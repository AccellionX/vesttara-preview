"use client";

import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import type { DemoContextValue } from "@/context/DemoContext";
import type { Role } from "@/types";

const TOUR_STRATEGY = "st-nb-senior-iv";
const SILVERPINE = "st-sp-direct";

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
  await new Promise((r) => setTimeout(r, 450));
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
      reason:
        "Tour approval: accredited RIA with aligned ticket; freshness escalation acknowledged.",
      escalatedAcknowledged: true,
    });
  }
}

export async function startGuidedTour(input: {
  router: TourRouter;
  demo: DemoContextValue;
}) {
  const { router, demo } = input;

  demo.resetDemo();
  await new Promise((r) => setTimeout(r, 80));
  await navigate(router, demo.setRole, "allocator", "/allocator/marketplace");
  await waitForSelector("[data-tour='marketplace-cards']");

  const tourDriver = driver({
    showProgress: true,
    animate: true,
    allowClose: true,
    overlayOpacity: 0.45,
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
            await navigate(
              router,
              demo.setRole,
              "allocator",
              `/allocator/strategy/${TOUR_STRATEGY}`
            );
            await waitForSelector("[data-tour='request-access-section']");
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='request-access-section']",
        popover: {
          title: "2 · Consent and request access",
          description:
            "Access requires an explicit consent checkbox. Without consent, Vestted will not share the firm’s details with the sponsor.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            ensureMeridianRequest(demo);
            await new Promise((r) => setTimeout(r, 100));
            await navigate(router, demo.setRole, "reviewer", "/reviewer/queue");
            await waitForSelector("[data-tour='gate-chips']");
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
            "A written reason is required. Blocked requests cannot be approved; escalations need acknowledgement first.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            ensureMeridianApproved(demo);
            await new Promise((r) => setTimeout(r, 150));
            await navigate(
              router,
              demo.setRole,
              "allocator",
              `/allocator/strategy/${TOUR_STRATEGY}`
            );
            await waitForSelector("[data-tour='ask-data-room']");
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
            await navigate(router, demo.setRole, "sponsor", "/sponsor/overview");
            await waitForSelector("[data-tour='distribution-funnel']");
            d.moveNext();
          },
        },
        onHighlighted: () => {
          // React-controlled input: dispatch a proper value setter + input events
          const input = document.querySelector(
            "[data-tour='data-room-question']"
          ) as HTMLInputElement | null;
          if (!input) return;
          const setter = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype,
            "value"
          )?.set;
          setter?.call(input, "management fee");
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
          window.setTimeout(() => {
            const btn = document.querySelector(
              "[data-tour='ask-data-room-submit']"
            ) as HTMLButtonElement | null;
            btn?.click();
          }, 50);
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
            await navigate(
              router,
              demo.setRole,
              "reviewer",
              `/reviewer/intelligence?strategy=${SILVERPINE}`
            );
            await waitForSelector("[data-tour='intel-gated-suggestion']");
            d.moveNext();
          },
        },
      },
      {
        element: "[data-tour='intel-gated-suggestion']",
        popover: {
          title: "7 · Intelligence gates",
          description:
            "Suggested introductions still run through the same rules. Blocked or escalated chips explain why a human must decide.",
          side: "top",
          align: "start",
          onNextClick: async (_el, _step, { driver: d }) => {
            await navigate(router, demo.setRole, "reviewer", "/reviewer/audit");
            await waitForSelector("[data-tour='export-csv']");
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
