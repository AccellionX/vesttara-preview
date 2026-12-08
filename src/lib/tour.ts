"use client";

import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import type { DemoContextValue } from "@/context/DemoContext";
import type { Role } from "@/types";

const TOUR_STRATEGY = "st-nb-senior-iv";
const SILVERPINE = "st-sp-direct";
const APPROVE_REASON =
  "Accredited RIA with aligned ticket; policy gates reviewed.";

type TourRouter = { push: (href: string) => void };

async function waitForSelector(selector: string, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const el = document.querySelector(selector);
    if (el) return el;
    await new Promise((r) => setTimeout(r, 60));
  }
  return null;
}

async function navigate(
  router: TourRouter,
  setRole: (role: Role) => void,
  role: Role,
  path: string
) {
  setRole(role);
  router.push(path);
  await new Promise((r) => setTimeout(r, 500));
}

function ensureMeridianRequest(demo: DemoContextValue) {
  return demo.createAccessRequest(TOUR_STRATEGY, true);
}

function ensureMeridianApproved(demo: DemoContextValue) {
  const request = ensureMeridianRequest(demo);
  if (!request) return;
  if (request.status !== "approved") {
    demo.updateAccessRequest(request.id, {
      status: "approved",
      reason: APPROVE_REASON,
      escalatedAcknowledged: true,
    });
  }
}

/** Run each named tour action at most once per tour session. */
function createOnceRunner() {
  const done = new Set<string>();
  return async function once(key: string, fn: () => void | Promise<void>) {
    if (done.has(key)) return;
    done.add(key);
    await fn();
  };
}

export async function startGuidedTour(input: {
  router: TourRouter;
  demo: DemoContextValue;
  toast: (message: string) => void;
}) {
  const { router, demo, toast } = input;
  const once = createOnceRunner();

  demo.resetDemo();
  await new Promise((r) => setTimeout(r, 100));
  await navigate(router, demo.setRole, "allocator", "/allocator/marketplace");
  await waitForSelector("[data-tour='marketplace-cards']");

  const tourDriver = driver({
    showProgress: true,
    animate: true,
    allowClose: true,
    overlayOpacity: 0.4,
    stagePadding: 8,
    nextBtnText: "Next",
    prevBtnText: "Back",
    doneBtnText: "Done",
    steps: [
      {
        element: "[data-tour='marketplace-cards']",
        popover: {
          title: "1 · Marketplace",
          description:
            "Allocators search and filter strategies, then watchlist or open a listing. All names and terms here are synthetic.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await once("step1-strategy", async () => {
              await navigate(
                router,
                demo.setRole,
                "allocator",
                `/allocator/strategy/${TOUR_STRATEGY}`
              );
              await waitForSelector("[data-tour='request-access-section']");
            });
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='request-access-section']",
        popover: {
          title: "2 · Consent and request access",
          description:
            "Allocators must give explicit consent before Vestted shares their details. Next submits a consented request for you.",
          side: "left",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await once("step2-submit-request", async () => {
              ensureMeridianRequest(demo);
              toast("Access requested with consent");
              await new Promise((r) => setTimeout(r, 150));
              await navigate(
                router,
                demo.setRole,
                "reviewer",
                "/reviewer/queue"
              );
              await waitForSelector("[data-tour='gate-chips']");
            });
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='gate-chips']",
        popover: {
          title: "3 · Reviewer queue and gates",
          description:
            "Pending requests show consent and policy gate chips. Green passes, amber escalates, red blocks approval.",
          side: "bottom",
          align: "start",
        },
      },
      {
        element: "[data-tour='review-actions']",
        popover: {
          title: "4 · Approve with a reason",
          description:
            "A written reason is required. Next approves this introduction with a documented reason.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await once("step4-approve", async () => {
              ensureMeridianApproved(demo);
              toast(
                "Introduction approved, documents unlocked for Meridian Ridge Advisors."
              );
              await new Promise((r) => setTimeout(r, 200));
              await navigate(
                router,
                demo.setRole,
                "allocator",
                `/allocator/strategy/${TOUR_STRATEGY}`
              );
              await waitForSelector("[data-tour='ask-data-room']");
            });
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='ask-data-room']",
        popover: {
          title: "5 · Documents unlock",
          description:
            "After approval, the allocator opens the data room and asks grounded questions that quote approved sources only.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await once("step5-ask", async () => {
              const chip = document.querySelector(
                "[data-tour='suggested-q-fee']"
              ) as HTMLButtonElement | null;
              chip?.click();
              await new Promise((r) => setTimeout(r, 200));
              await navigate(
                router,
                demo.setRole,
                "sponsor",
                "/sponsor/overview"
              );
              await waitForSelector("[data-tour='distribution-funnel']");
            });
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='distribution-funnel']",
        popover: {
          title: "6 · Sponsor funnel and introduction",
          description:
            "The sponsor sees approved introductions with allocator details and an updated distribution funnel.",
          side: "left",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await once("step6-intel", async () => {
              await navigate(
                router,
                demo.setRole,
                "reviewer",
                `/reviewer/intelligence?strategy=${SILVERPINE}`
              );
              await waitForSelector("[data-tour='intelligence-page']", 12000);
              await waitForSelector(
                "[data-tour='intel-gated-suggestion'], [data-tour='intel-suggestion']",
                12000
              );
              await new Promise((r) => setTimeout(r, 200));
            });
            d.moveNext();
          },
        },
      },
      {
        element:
          "[data-tour='intel-gated-suggestion'], [data-tour='intel-suggestion'], [data-tour='intelligence-page']",
        popover: {
          title: "7 · Intelligence gates",
          description:
            "Suggested introductions still run through the same rules. Blocked or escalated chips explain why a human must decide.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await once("step7-audit", async () => {
              await navigate(
                router,
                demo.setRole,
                "reviewer",
                "/reviewer/audit"
              );
              await waitForSelector("[data-tour='export-csv']", 12000);
              await new Promise((r) => setTimeout(r, 200));
            });
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='export-csv']",
        popover: {
          title: "8 · Audit trail export",
          description:
            "Every request, approval, document open, question, and CRM send is listed here. Export CSV for a compliance sample.",
          side: "bottom",
          align: "end",
        },
      },
    ],
  });

  tourDriver.drive();
}
