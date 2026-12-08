# Vesttara Preview — 4-minute demo script

Use a freshly reset state (**Reset demo**), then either click **Guided demo** or follow this path manually.

## Minute 0:00 — Frame the story (20s)

> “This is a working preview with synthetic data — not an offer and not production. Three roles share one state: allocator, Vestted reviewer, and sponsor. We will show consent, policy gates, grounded documents, and an audit trail.”

Point to the banner and the **Simulated** tags.

## Minute 0:20 — Allocator marketplace (40s)

Role: **Allocator · Meridian Ridge**

1. Open **Marketplace**.
2. Filter to **private credit** or search “Northbridge”.
3. Open **Northbridge Senior Credit Fund IV**.
4. Optionally set interest status to **Indication of Interest** (sponsor only sees anonymised counts).

## Minute 1:00 — Consent and request (40s)

1. Click **Request access**.
2. Show that **Submit** stays disabled until the consent checkbox is checked.
3. Check: *“I consent to Vestted sharing my firm’s details with this sponsor.”*
4. Submit. Documents remain locked.

## Minute 1:40 — Reviewer gates and approval (50s)

Role: **Reviewer · Vestted Compliance** → **Access requests**

1. Open the Meridian / Senior Credit pending card.
2. Show gate chips (freshness escalates on older documents).
3. Check the escalation acknowledgement.
4. Enter a written reason and **Approve**.
5. Optionally open **Send to CRM (simulated)** and show the EspoCRM JSON payload.

## Minute 2:30 — Document room + Ask the data room (45s)

Role: **Allocator · Meridian Ridge** → reopen the strategy

1. Document room is unlocked — open a document; note the *Confidential - synthetic* watermark.
2. In **Ask the data room**, ask: “What is the management fee?”
3. Show the quoted passage with source name and date.
4. Say: “Grounded answers from approved sources only. Production keeps the same source rules behind an LLM.”

## Minute 3:15 — Sponsor sees the introduction (30s)

Role: **Sponsor · Northbridge**

1. **Overview**: KPIs and funnel update (Access requested → Introduced).
2. **Introductions**: Meridian Ridge details are visible only because the request was approved. Pending rows stay “Under Vestted review”; declined never reveal identity.

## Minute 3:45 — Intelligence + audit (45s)

Role: **Reviewer · Vestted Compliance**

1. **Vesttara Intelligence** → select **Silverpine Direct Lending Fund**.
2. Show conflict / consent escalations or blocks on suggestions.
3. **Audit trail** → filter if useful → **Export CSV**.

Close with:

> “Preview is React/TypeScript for speed of proof. Production follows Vestted’s chosen stack unless discovery changes that. Repo can transfer to Vestted’s GitHub org anytime.”
