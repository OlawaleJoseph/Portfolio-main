# Proof-first positioning + AI shopping hook — design

Date: 2026-12-07 · Status: approved and implemented

## Goal
Replace borrowed proof (client logos we don't have) with demonstrated proof, make the first paid step easy
to say yes to, and add an "AI can find your products" hook alongside the March 1, 2027 script-tag hook.

## Decisions (from the user)
- Latori GmbH contract has ended → shown as "2022 — 2026 ("; Grajol is full-time.
- Cleanup Sprint has a public price: $950 fixed, 3–5 working days, preview theme.
- Sample checkup is a real audit of a live public store, anonymised.
- Keep the "we" voice; kicker says "Founder-led Shopify engineering studio".

## What ships
1. `/checkup/sample` — real anonymised checkup (data in `src/content/sample-report.ts`), linked from the
   hero note, the home checkup teaser and `/checkup`.
2. Home "Start small" section — `Sprint` component, data `sprint` in `site.ts`, founding-client offer
   (first three stores, 20% off for publishable before/after numbers and a named quote).
3. `Deadlines` strip on `/checkup` — Jan 1, Jan 15, Mar 1, Apr 1 2027 (verified on shopify.dev).
4. AI hook — new hero headline, fifth service "AI shopping readiness", two new checkup items, and the
   guide `/ai-shopping` (content in `src/content/ai-shopping.ts`). Nav + sitemap updated.
5. Founder framing — kicker, intro sentence on full-time focus, `capacity` row in studio.config.

## Out of scope (not code)
Outbound to Meta-Ad-Library prospects, Partner Directory tiering, Shopexperts/Storetasker listings,
LinkedIn/Reddit posting. Named-brand public teardowns are deferred: they need the founder's review.

## Keeping it honest
- Sample report numbers were measured on the date shown, from desktop Chrome on broadband; it says so.
- The report lists what a public checkup can't see (uninstalled-app residue, custom apps).
- The AI guide says nobody can promise placement; channel list re-checked before edits.
