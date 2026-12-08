import type { Strategy } from "@/types";

/**
 * Document dates are relative to the demo "as of" date 2026-04-01.
 * Northbridge Senior Credit Fund IV documents are intentionally >180 days old.
 */
export const strategies: Strategy[] = [
  {
    id: "st-nb-senior-iv",
    sponsorId: "sp-northbridge",
    name: "Northbridge Senior Credit Fund IV",
    category: "private credit",
    jurisdiction: "United States",
    targetReturnRange: "8–11% net (illustrative)",
    minimumInvestment: 250000,
    fees: "1.25% management / 10% incentive (illustrative)",
    liquidityTerms: "Quarterly redemptions with 90-day notice (illustrative)",
    eligibility: "accredited",
    affiliatedWithVestted: false,
    summary:
      "Senior secured lending to U.S. mid-market issuers with first-lien focus and covenant packages.",
    documents: [
      {
        id: "doc-nb-senior-overview",
        name: "Strategy Overview",
        lastUpdated: "2025-06-12",
        text: `Northbridge Senior Credit Fund IV seeks to originate and hold senior secured loans to U.S. mid-market companies with EBITDA typically between $15 million and $75 million. The strategy prioritizes first-lien positions, conservative loan-to-value underwriting, and documented covenant structures.

Illustrative target portfolio construction emphasises diversified sector exposure with single-name concentration limits. The fund may also hold a modest allocation to unitranche instruments where sponsor coverage and documentation standards meet internal thresholds.

Liquidity is designed around quarterly repurchase windows subject to gates, and distributions are expected to reflect coupon income net of fees and reserves. All figures in this preview are synthetic and illustrative only.

Key underwriting inputs include free-cash-flow coverage, collateral quality, sponsor support, and industry cyclicality. The investment committee reviews each commitment before funding.

Risk management includes ongoing monitoring of financial covenants, borrower reporting, and early-warning indicators tracked by the credit team.`,
      },
      {
        id: "doc-nb-senior-terms",
        name: "Terms Summary",
        lastUpdated: "2025-06-12",
        text: `Illustrative terms for Northbridge Senior Credit Fund IV include a target net return range of 8–11%, a management fee of 1.25%, and an incentive allocation of 10% above a preferred return. Minimum investment is set at $250,000 for eligible investors.

The fund contemplates a multi-year investment period followed by a harvesting period. Redemptions, if offered, are subject to notice periods and may be limited by available liquidity.

Investor eligibility is limited to accredited investors under the illustrative criteria used in this preview. Subscription documents and side letters are not executable in this demo.

Fee offsets, expense caps, and preferred return mechanics are summarised for demonstration only and are not an offer of securities.`,
      },
      {
        id: "doc-nb-senior-risks",
        name: "Risk Factors",
        lastUpdated: "2025-05-28",
        text: `Private credit investments involve credit risk, illiquidity risk, and valuation uncertainty. Borrowers may default, restructure, or experience covenant breaches that reduce recovery values.

Interest-rate movements can affect floating-rate loan income and refinancing conditions for portfolio companies. Concentration in certain sectors may amplify cyclical downturns.

Documented risk factors in this preview are synthetic. They do not replace a production private placement memorandum or compliance-approved disclosures.

Operational, legal, and regulatory risks may arise from changes in lending rules, tax treatment, or fund governance. Past performance is not indicative of future results.`,
      },
      {
        id: "doc-nb-senior-track",
        name: "Track Record Note",
        lastUpdated: "2025-05-28",
        text: `The illustrative track record summarises prior Northbridge senior credit vintages using synthetic performance bands. Observed loss rates in prior illustrative cohorts remained within modelled expectations under base-case scenarios.

Realised recoveries on defaulted positions varied by collateral type and restructuring outcomes. Net returns across prior synthetic vintages clustered within the stated target bands after fees.

This note is fictional and prepared solely for the Vesttara preview. It should not be used for diligence or investment decisions.`,
      },
    ],
  },
  {
    id: "st-nb-opp-spv",
    sponsorId: "sp-northbridge",
    name: "Northbridge Opportunistic Credit SPV",
    category: "SPV",
    jurisdiction: "Cayman Islands",
    targetReturnRange: "12–16% net (illustrative)",
    minimumInvestment: 500000,
    fees: "1.50% management / 15% incentive (illustrative)",
    liquidityTerms: "Hold-to-maturity; no interim redemptions (illustrative)",
    eligibility: "qualified purchaser",
    affiliatedWithVestted: false,
    summary:
      "Single-purpose vehicle targeting opportunistic credit situations with shorter expected duration.",
    documents: [
      {
        id: "doc-nb-opp-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-01-18",
        text: `The Northbridge Opportunistic Credit SPV is structured as a single-purpose vehicle to pursue a concentrated set of special-situation credit opportunities. Expected holding periods are shorter than the flagship senior fund.

Investments may include stressed loans, rescue financing, and structured credit with negotiated protections. The SPV is intended for qualified purchasers only under the illustrative eligibility rules in this preview.

Governance follows a streamlined approval path with Northbridge's opportunistic credit committee. Capital calls and distributions follow the SPV governing documents summarised here for demonstration.`,
      },
      {
        id: "doc-nb-opp-terms",
        name: "Terms Summary",
        lastUpdated: "2026-01-18",
        text: `Illustrative minimum investment is $500,000. Fees include a 1.50% management fee and a 15% incentive allocation above a preferred hurdle. The vehicle is designed as hold-to-maturity with no interim redemptions.

Jurisdiction is listed as Cayman Islands for demonstration of cross-border structuring concepts. Tax and regulatory treatment must be confirmed with counsel in any production setting.

All terms are synthetic and not an offer of securities or investment advice.`,
      },
      {
        id: "doc-nb-opp-risks",
        name: "Risk Factors",
        lastUpdated: "2026-01-10",
        text: `Opportunistic credit can involve higher default probability, limited secondary liquidity, and greater valuation subjectivity. Concentrated SPV portfolios amplify idiosyncratic risk.

Cross-border structures introduce legal enforceability and tax complexity. Investors may be unable to exit before realisation events.

These risk statements are fictional and illustrative only.`,
      },
    ],
  },
  {
    id: "st-hl-growth-iii",
    sponsorId: "sp-harborline",
    name: "Harborline Growth Equity Fund III",
    category: "private equity",
    jurisdiction: "United States",
    targetReturnRange: "15–20% net IRR (illustrative)",
    minimumInvestment: 1000000,
    fees: "1.75% management / 20% carry (illustrative)",
    liquidityTerms: "Closed-end; 10-year term with extensions (illustrative)",
    eligibility: "qualified purchaser",
    affiliatedWithVestted: false,
    summary:
      "Growth buyouts in software and business services with operational value-creation plans.",
    documents: [
      {
        id: "doc-hl-ge-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-02-04",
        text: `Harborline Growth Equity Fund III targets control and significant minority investments in software and business-services companies with recurring revenue characteristics. Typical enterprise values in the illustrative pipeline range from $100 million to $500 million.

Value creation focuses on go-to-market optimisation, pricing discipline, and selective bolt-on acquisitions. The fund aims for a diversified portfolio of eight to twelve platform investments.

Board engagement and KPI dashboards are part of the monitoring framework described in this synthetic overview.`,
      },
      {
        id: "doc-hl-ge-terms",
        name: "Terms Summary",
        lastUpdated: "2026-02-04",
        text: `Illustrative closed-end terms include a ten-year fund life with two one-year extensions, a 1.75% management fee during the investment period, and 20% carried interest above an 8% preferred return. Minimum commitment is $1,000,000 for qualified purchasers.

Capital is called over time against approved investments and reserves. Distributions follow a standard European waterfall in this illustrative summary.

None of these terms constitute an offer.`,
      },
      {
        id: "doc-hl-ge-risks",
        name: "Risk Factors",
        lastUpdated: "2026-01-22",
        text: `Private equity investments are illiquid, long-dated, and subject to operational and market risk. Portfolio companies may underperform plans, require follow-on capital, or face competitive disruption.

Valuations rely on models and comparable transactions that can change materially between reporting dates. Carried interest and fee structures affect net returns to limited partners.

This risk section is synthetic and for preview purposes only.`,
      },
      {
        id: "doc-hl-ge-track",
        name: "Track Record Note",
        lastUpdated: "2026-01-22",
        text: `Prior Harborline growth equity vintages in this fictional dataset show a blend of realised and unrealised outcomes across software and services. Exit channels included strategic sales and sponsor-to-sponsor transactions.

Illustrative DPI and TVPI bands are consistent with the stated target IRR range under base-case assumptions. Results are invented for demonstration.`,
      },
    ],
  },
  {
    id: "st-cm-infra-ii",
    sponsorId: "sp-crestmont",
    name: "Crestmont Core Infrastructure Fund II",
    category: "infrastructure",
    jurisdiction: "Canada",
    targetReturnRange: "7–10% net (illustrative)",
    minimumInvestment: 500000,
    fees: "1.20% management / 12% incentive (illustrative)",
    liquidityTerms: "Closed-end; 12-year term (illustrative)",
    eligibility: "accredited",
    affiliatedWithVestted: false,
    summary:
      "Core infrastructure assets with contracted or regulated cash flows across transport and utilities.",
    documents: [
      {
        id: "doc-cm-infra-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-02-20",
        text: `Crestmont Core Infrastructure Fund II invests in essential infrastructure with contracted or regulated revenue profiles. Target sectors include midstream transport, regulated utilities, and select digital infrastructure assets.

The strategy emphasises downside protection through contractual frameworks, inflation linkages where available, and conservative leverage. Geographic focus in this illustrative summary is Canada and adjacent North American corridors.

Asset management teams monitor availability metrics, counterparty credit, and regulatory filings on a recurring basis.`,
      },
      {
        id: "doc-cm-infra-terms",
        name: "Terms Summary",
        lastUpdated: "2026-02-20",
        text: `Illustrative terms include a twelve-year closed-end structure, $500,000 minimum, 1.20% management fee, and 12% incentive above a preferred return. Distributions are expected to reflect operating cash yield after reserves.

Eligibility in this preview is accredited investor status. Side letters and co-invest rights are not modelled here.

All figures are synthetic.`,
      },
      {
        id: "doc-cm-infra-risks",
        name: "Risk Factors",
        lastUpdated: "2026-02-11",
        text: `Infrastructure assets face regulatory change, construction and operational risk, and long-duration interest-rate sensitivity. Contract counterparties may weaken, and refinancing markets can tighten.

Illiquidity is inherent in closed-end infrastructure vehicles. Synthetic risk language here is not a substitute for a production PPM.`,
      },
    ],
  },
  {
    id: "st-sp-direct",
    sponsorId: "sp-silverpine",
    name: "Silverpine Direct Lending Fund",
    category: "private credit",
    jurisdiction: "United States",
    targetReturnRange: "9–12% net (illustrative)",
    minimumInvestment: 250000,
    fees: "1.35% management / 12.5% incentive (illustrative)",
    liquidityTerms: "Semi-annual redemptions with gates (illustrative)",
    eligibility: "accredited",
    affiliatedWithVestted: true,
    summary:
      "Lower mid-market direct lending. Flagged as affiliated with Vestted for conflict-gate demonstration.",
    documents: [
      {
        id: "doc-sp-dl-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-03-01",
        text: `Silverpine Direct Lending Fund originates unitranche and senior loans to lower mid-market borrowers, typically with EBITDA between $8 million and $30 million. Relationship-driven origination and tight documentation standards are core to the illustrative approach.

This strategy is marked affiliatedWithVestted in the preview data model so conflict gates can demonstrate escalation and disclosure behaviour for reviewers.

Portfolio construction targets diversification across industries with single-name and sponsor concentration limits.`,
      },
      {
        id: "doc-sp-dl-terms",
        name: "Terms Summary",
        lastUpdated: "2026-03-01",
        text: `Illustrative minimum is $250,000 with semi-annual redemption windows subject to gates. Management fee is 1.35% and incentive is 12.5% above a preferred return.

Affiliation with Vestted is disclosed for conflict-review workflows in this demo. Terms remain synthetic and non-executable.`,
      },
      {
        id: "doc-sp-dl-risks",
        name: "Risk Factors",
        lastUpdated: "2026-02-18",
        text: `Direct lending involves borrower credit risk, covenant risk, and limited secondary markets. Affiliated relationships may create perceived or actual conflicts that require disclosure and independent review.

These paragraphs are fictional and labelled for preview use only.`,
      },
      {
        id: "doc-sp-dl-track",
        name: "Track Record Note",
        lastUpdated: "2026-02-18",
        text: `Synthetic prior vintage outcomes for Silverpine show stable coupon income with modest credit losses under base-case assumptions. Affiliation disclosure does not alter the fictional performance narrative used here.`,
      },
    ],
  },
  {
    id: "st-ov-industrial",
    sponsorId: "sp-oakvale",
    name: "Oakvale Industrial Opportunity Fund",
    category: "real estate",
    jurisdiction: "United States",
    targetReturnRange: "11–14% net IRR (illustrative)",
    minimumInvestment: 500000,
    fees: "1.50% management / 20% promote (illustrative)",
    liquidityTerms: "Closed-end; 7-year term (illustrative)",
    eligibility: "accredited",
    affiliatedWithVestted: false,
    summary:
      "Value-add industrial and logistics assets in Sun Belt distribution corridors.",
    documents: [
      {
        id: "doc-ov-ind-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-02-28",
        text: `Oakvale Industrial Opportunity Fund pursues value-add industrial and logistics properties with lease-up, renovation, or light development plans. Target markets are Sun Belt distribution corridors with favourable absorption trends in this illustrative thesis.

Business plans typically include occupancy uplift, rent mark-to-market, and selective capital improvements. Hold periods are expected to align with a seven-year closed-end structure.`,
      },
      {
        id: "doc-ov-ind-terms",
        name: "Terms Summary",
        lastUpdated: "2026-02-28",
        text: `Illustrative terms: $500,000 minimum, 1.50% management fee, 20% promote above a preferred return, seven-year term with one-year extension option. Accredited investor eligibility applies in this preview.

Property-level debt may be used within stated leverage guidelines. All terms are synthetic.`,
      },
      {
        id: "doc-ov-ind-risks",
        name: "Risk Factors",
        lastUpdated: "2026-02-15",
        text: `Real estate strategies face occupancy, rent, interest-rate, and construction risks. Regional economic shifts can affect logistics demand. Illiquidity and leverage amplify downside scenarios.

This risk text is fictional.`,
      },
    ],
  },
  {
    id: "st-hl-secondary",
    sponsorId: "sp-harborline",
    name: "Harborline Secondary Opportunities",
    category: "private equity",
    jurisdiction: "United States",
    targetReturnRange: "12–18% net IRR (illustrative)",
    minimumInvestment: 750000,
    fees: "1.40% management / 15% carry (illustrative)",
    liquidityTerms: "Closed-end; 8-year term (illustrative)",
    eligibility: "qualified purchaser",
    affiliatedWithVestted: false,
    summary:
      "Secondary purchases of private equity interests with discounted entry pricing focus.",
    documents: [
      {
        id: "doc-hl-sec-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-03-05",
        text: `Harborline Secondary Opportunities acquires limited partnership interests and related exposures in seasoned private equity funds. The illustrative approach seeks discounted entry pricing and accelerated distributions relative to primary commitments.

Due diligence covers underlying manager quality, remaining portfolio construction, and expected realisation timing. Transaction structures may include deferred payments in select cases.`,
      },
      {
        id: "doc-hl-sec-terms",
        name: "Terms Summary",
        lastUpdated: "2026-03-05",
        text: `Illustrative minimum commitment is $750,000 for qualified purchasers. Management fee is 1.40% and carry is 15% above a preferred return. Fund term is eight years with extension options.

Secondary pricing and discounts referenced here are synthetic demonstration values only.`,
      },
      {
        id: "doc-hl-sec-risks",
        name: "Risk Factors",
        lastUpdated: "2026-02-25",
        text: `Secondary interests remain subject to underlying fund performance, GP discretion, and limited transfer rights. Pricing discounts can narrow or reverse. Information asymmetry is a material diligence risk.

Synthetic disclosure only.`,
      },
    ],
  },
  {
    id: "st-cm-energy-spv",
    sponsorId: "sp-crestmont",
    name: "Crestmont Energy Transition SPV",
    category: "SPV",
    jurisdiction: "Canada",
    targetReturnRange: "10–14% net (illustrative)",
    minimumInvestment: 1000000,
    fees: "1.25% management / 15% incentive (illustrative)",
    liquidityTerms: "Project realisation schedule; no redemptions (illustrative)",
    eligibility: "qualified purchaser",
    affiliatedWithVestted: false,
    summary:
      "SPV financing for a contracted renewable generation and storage project package.",
    documents: [
      {
        id: "doc-cm-et-overview",
        name: "Strategy Overview",
        lastUpdated: "2026-03-08",
        text: `Crestmont Energy Transition SPV finances a bundled set of renewable generation and storage assets with contracted offtake. The vehicle is project-linked rather than a diversified evergreen fund.

Construction, interconnection, and offtake counterparties are the primary diligence themes in this illustrative overview. Cash flows are expected to follow commissioning milestones.`,
      },
      {
        id: "doc-cm-et-terms",
        name: "Terms Summary",
        lastUpdated: "2026-03-08",
        text: `Illustrative minimum is $1,000,000 for qualified purchasers. Fees are 1.25% management and 15% incentive. Liquidity follows project realisations; interim redemptions are not contemplated.

Jurisdiction is Canada for demonstration. Terms are not an offer.`,
      },
      {
        id: "doc-cm-et-risks",
        name: "Risk Factors",
        lastUpdated: "2026-03-01",
        text: `Project finance risks include construction delays, cost overruns, resource variability, and offtaker credit. Policy and interconnection changes can alter economics. Concentrated SPV exposure heightens idiosyncratic outcomes.

Fictional risk language for preview use.`,
      },
      {
        id: "doc-cm-et-track",
        name: "Track Record Note",
        lastUpdated: "2026-03-01",
        text: `Crestmont's prior energy-transition case studies in this synthetic dataset describe on-time commissioning for two illustrative projects and a delayed interconnection on a third. Lessons informed contingency reserves in the current SPV plan.`,
      },
    ],
  },
];
