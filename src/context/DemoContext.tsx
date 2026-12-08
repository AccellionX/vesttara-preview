"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  createInitialDemoState,
  DEMO_ALLOCATOR_ID,
  DEMO_REVIEWER_NAME,
  getAllocator,
  getStrategy,
} from "@/data";
import { clearStorage, loadFromStorage, saveToStorage } from "@/lib/storage";
import { roleFromPathname } from "@/lib/roleFromPath";
import { uid } from "@/lib/utils";
import type {
  AccessRequest,
  AccessRequestStatus,
  DemoState,
  EngagementType,
  InterestStatus,
  Role,
} from "@/types";
import { DEMO_STATE_VERSION } from "@/data/seed";

function withRouteRole(state: DemoState): DemoState {
  if (typeof window === "undefined") return state;
  const fromRoute = roleFromPathname(window.location.pathname);
  if (fromRoute && fromRoute !== state.role) {
    return { ...state, role: fromRoute };
  }
  return state;
}

export interface DemoContextValue {
  state: DemoState;
  hydrated: boolean;
  getState: () => DemoState;
  setRole: (role: Role) => void;
  resetDemo: () => void;
  toggleWatchlist: (strategyId: string) => void;
  setInterestStatus: (strategyId: string, status: InterestStatus) => void;
  createAccessRequest: (strategyId: string, consent: boolean) => AccessRequest | null;
  updateAccessRequest: (
    id: string,
    patch: {
      status: AccessRequestStatus;
      reason: string;
      escalatedAcknowledged?: boolean;
    }
  ) => void;
  markCrmSent: (requestId: string) => void;
  logDocumentOpen: (strategyId: string, documentName: string) => void;
  logQuestionAsked: (
    strategyId: string,
    question: string,
    answer: string
  ) => void;
  addEngagement: (strategyId: string, type: EngagementType) => void;
  appendAudit: (actor: string, action: string, detail: string) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function withAudit(
  state: DemoState,
  actor: string,
  action: string,
  detail: string
): DemoState {
  return {
    ...state,
    auditEvents: [
      {
        id: uid("au"),
        at: new Date().toISOString(),
        actor,
        action,
        detail,
      },
      ...state.auditEvents,
    ],
  };
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(() => createInitialDemoState());
  const [hydrated, setHydrated] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  const getState = useCallback(() => stateRef.current, []);

  useEffect(() => {
    const loaded = loadFromStorage<DemoState | null>(null);
    if (loaded && loaded.version === DEMO_STATE_VERSION) {
      setState(withRouteRole(loaded));
    } else {
      const initial = withRouteRole(createInitialDemoState());
      setState(initial);
      saveToStorage(initial);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage(state);
  }, [state, hydrated]);

  const setRole = useCallback((role: Role) => {
    setState((prev) => ({ ...prev, role }));
  }, []);

  const resetDemo = useCallback(() => {
    clearStorage();
    const initial = createInitialDemoState();
    stateRef.current = initial;
    setState(initial);
    saveToStorage(initial);
  }, []);

  const appendAudit = useCallback(
    (actor: string, action: string, detail: string) => {
      setState((prev) => withAudit(prev, actor, action, detail));
    },
    []
  );

  const addEngagement = useCallback(
    (strategyId: string, type: EngagementType) => {
      const today = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        engagementEvents: [
          ...prev.engagementEvents,
          { date: today, strategyId, type },
        ],
      }));
    },
    []
  );

  const toggleWatchlist = useCallback((strategyId: string) => {
    setState((prev) => {
      const onList = prev.watchlist.includes(strategyId);
      const nextWatch = onList
        ? prev.watchlist.filter((id) => id !== strategyId)
        : [...prev.watchlist, strategyId];
      const strategy = getStrategy(strategyId);
      let next = withAudit(
        { ...prev, watchlist: nextWatch },
        getAllocator(DEMO_ALLOCATOR_ID)?.name ?? "Allocator",
        onList ? "watchlist_removed" : "watchlist_added",
        `${onList ? "Removed" : "Added"} ${strategy?.name ?? strategyId} ${onList ? "from" : "to"} watchlist.`
      );
      if (!onList) {
        const today = new Date().toISOString().slice(0, 10);
        next = {
          ...next,
          engagementEvents: [
            ...next.engagementEvents,
            { date: today, strategyId, type: "watchlist" },
          ],
        };
      }
      return next;
    });
  }, []);

  const setInterestStatus = useCallback(
    (strategyId: string, status: InterestStatus) => {
      setState((prev) => {
        const strategy = getStrategy(strategyId);
        const existing = prev.interestStatuses.find(
          (r) =>
            r.strategyId === strategyId && r.allocatorId === DEMO_ALLOCATOR_ID
        );
        const record = {
          strategyId,
          allocatorId: DEMO_ALLOCATOR_ID,
          status,
          updatedAt: new Date().toISOString(),
        };
        const interestStatuses = existing
          ? prev.interestStatuses.map((r) =>
              r.strategyId === strategyId && r.allocatorId === DEMO_ALLOCATOR_ID
                ? record
                : r
            )
          : [...prev.interestStatuses, record];
        return withAudit(
          { ...prev, interestStatuses },
          getAllocator(DEMO_ALLOCATOR_ID)?.name ?? "Allocator",
          "interest_status_changed",
          `Set interest on ${strategy?.name ?? strategyId} to ${status}.`
        );
      });
    },
    []
  );

  const createAccessRequest = useCallback(
    (strategyId: string, consent: boolean): AccessRequest | null => {
      if (!consent) return null;
      const existing = stateRef.current.accessRequests.find(
        (r) =>
          r.strategyId === strategyId && r.allocatorId === DEMO_ALLOCATOR_ID
      );
      if (existing) return existing;
      const now = new Date().toISOString();
      const request: AccessRequest = {
        id: uid("ar"),
        strategyId,
        allocatorId: DEMO_ALLOCATOR_ID,
        consent: true,
        status: "pending",
        reason: "",
        createdAt: now,
        updatedAt: now,
      };
      const strategy = getStrategy(strategyId);
      setState((prev) => {
        if (
          prev.accessRequests.some(
            (r) =>
              r.strategyId === strategyId && r.allocatorId === DEMO_ALLOCATOR_ID
          )
        ) {
          return prev;
        }
        const today = now.slice(0, 10);
        const next = withAudit(
          {
            ...prev,
            accessRequests: [request, ...prev.accessRequests],
            engagementEvents: [
              ...prev.engagementEvents,
              { date: today, strategyId, type: "access_request" },
            ],
          },
          getAllocator(DEMO_ALLOCATOR_ID)?.name ?? "Allocator",
          "access_request_created",
          `Requested access to ${strategy?.name ?? strategyId} with consent.`
        );
        stateRef.current = next;
        return next;
      });
      stateRef.current = {
        ...stateRef.current,
        accessRequests: [request, ...stateRef.current.accessRequests],
      };
      return request;
    },
    []
  );

  const updateAccessRequest = useCallback(
    (
      id: string,
      patch: {
        status: AccessRequestStatus;
        reason: string;
        escalatedAcknowledged?: boolean;
      }
    ) => {
      setState((prev) => {
        const target = prev.accessRequests.find((r) => r.id === id);
        if (!target) return prev;
        const strategy = getStrategy(target.strategyId);
        const accessRequests = prev.accessRequests.map((r) =>
          r.id === id
            ? {
                ...r,
                status: patch.status,
                reason: patch.reason,
                escalatedAcknowledged: patch.escalatedAcknowledged ?? r.escalatedAcknowledged,
                updatedAt: new Date().toISOString(),
              }
            : r
        );
        const action =
          patch.status === "approved"
            ? "access_request_approved"
            : "access_request_declined";
        const next = withAudit(
          { ...prev, accessRequests },
          DEMO_REVIEWER_NAME,
          action,
          `${patch.status === "approved" ? "Approved" : "Declined"} access for ${strategy?.name ?? "strategy"}: ${patch.reason}`
        );
        stateRef.current = next;
        return next;
      });
    },
    []
  );

  const markCrmSent = useCallback((requestId: string) => {
    setState((prev) => {
      const target = prev.accessRequests.find((r) => r.id === requestId);
      if (!target) return prev;
      const strategy = getStrategy(target.strategyId);
      const allocator = getAllocator(target.allocatorId);
      const accessRequests = prev.accessRequests.map((r) =>
        r.id === requestId
          ? { ...r, crmSentAt: new Date().toISOString() }
          : r
      );
      return withAudit(
        { ...prev, accessRequests },
        DEMO_REVIEWER_NAME,
        "crm_send_simulated",
        `Sent simulated CRM payload for ${allocator?.name ?? target.allocatorId} / ${strategy?.name ?? target.strategyId}.`
      );
    });
  }, []);

  const logDocumentOpen = useCallback(
    (strategyId: string, documentName: string) => {
      const strategy = getStrategy(strategyId);
      setState((prev) => {
        const today = new Date().toISOString().slice(0, 10);
        return withAudit(
          {
            ...prev,
            engagementEvents: [
              ...prev.engagementEvents,
              { date: today, strategyId, type: "document_open" },
            ],
          },
          getAllocator(DEMO_ALLOCATOR_ID)?.name ?? "Allocator",
          "document_opened",
          `Opened “${documentName}” for ${strategy?.name ?? strategyId}.`
        );
      });
    },
    []
  );

  const logQuestionAsked = useCallback(
    (strategyId: string, question: string, answer: string) => {
      const strategy = getStrategy(strategyId);
      setState((prev) =>
        withAudit(
          {
            ...prev,
            askedQuestions: [
              {
                id: uid("aq"),
                strategyId,
                question,
                answer,
                at: new Date().toISOString(),
              },
              ...prev.askedQuestions,
            ],
          },
          getAllocator(DEMO_ALLOCATOR_ID)?.name ?? "Allocator",
          "data_room_question_asked",
          `Asked about ${strategy?.name ?? strategyId}: “${question}”`
        )
      );
    },
    []
  );

  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      hydrated,
      getState,
      setRole,
      resetDemo,
      toggleWatchlist,
      setInterestStatus,
      createAccessRequest,
      updateAccessRequest,
      markCrmSent,
      logDocumentOpen,
      logQuestionAsked,
      addEngagement,
      appendAudit,
    }),
    [
      state,
      hydrated,
      getState,
      setRole,
      resetDemo,
      toggleWatchlist,
      setInterestStatus,
      createAccessRequest,
      updateAccessRequest,
      markCrmSent,
      logDocumentOpen,
      logQuestionAsked,
      addEngagement,
      appendAudit,
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
