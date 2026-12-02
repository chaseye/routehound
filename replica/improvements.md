# RouteHound improvements

Newest run first. Ranked by impact, then effort. "Additive" = can be built without the owner's yes.

## 2026-12-02

Inputs read:
- CLAUDE.md, README.md, DEPLOY.md (still no "What's next" section) and git log.
- `npm test`: passes on main. There is no `test:e2e`.
- The open November PR branch `improve/2026-11-11`: I didn't redo its items or touch the code it changes.
- `replica/feedback.md` (2026-11-11, 11 quotes): under 60 days old, so I reused it unchanged. The new outside evidence is in `replica/feedback-2026-12.md`.
- The growth queues `marketing/queue/2026-11-09` to `2026-11-30` on the unmerged `growth/*` branches.

Not present on any branch: `marketing/results.md`, `marketing/posted.json` and `replica/fixes.md`. Nothing has been posted, so no real user requests exist yet.

Bug sweep:
- I ran the site locally with `wrangler pages dev public` (no keys, so all prices were samples).
- I drove it with headless Chromium at 390×844: example search, every tab, and edge-case routes.
- No horizontal overflow on any tab (scrollWidth 390). The only console errors were Google Fonts failing to load in the sandbox.
- Every outbound host in `data.js`, `engine.js`, `app.js`, `providers.js` and `index.html` passes the `/go` allowlist (`lib/partners.js` `allowedHost`).

| # | Idea | Evidence | Impact | Effort | Additive? | Status |
|---|---|---|---|---|---|---|
| 1 | **Check the route before searching.** If a leg's date has passed, a leg is dated before the one before it, or a leg starts and ends at the same airport, say so and don't search, so no price checks are spent. If an incomplete leg will be left out, say so above the results (today it is dropped silently). | Sweep at 390px. (a) Legs ORD→ICN Jan 8 and ICN→HKG **Jan 5**: the results showed "Cheapest ticket combination $683" as one multi-city ticket with backwards dates, no "Your exact plan" pick and "Stays $0", with no warning. (b) One leg on 2025-03-08 returned 4 smart picks. With keys these searches spend paid lookups that can't return a real fare. DEPLOY.md: SerpApi free plan "250 searches a month", per-visitor default 25 a day. CLAUDE.md: "Respect each price source's terms and rate limits". | H | S | yes | **Built** |
| 2 | **Affiliate disclosure next to the results.** One line under the price banner, shown when the site runs with its backend (that is when links go through `/go`). | CLAUDE.md: "keep disclosures visible". At 390px the only disclosure on the page is the footer. On a 3-leg search the footer sits about 8,490 px down; the new line sits about 2,520–2,740 px down, above every Book link. FTC: "Place the disclosure as close as possible to the triggering claim." ([.com Disclosures](https://www.ftc.gov/sites/default/files/attachments/press-releases/ftc-staff-revises-online-advertising-disclosure-guidelines/130312dotcomdisclosures.pdf), p. ii) | M | S | yes | **Built** |
| 3 | **Ignore Duffel test tokens.** A `duffel_test_…` token is treated as unset, so flights use the other sources or labeled samples. `/api/status` adds `"duffelTestTokenIgnored": true`. | November #4. DEPLOY.md: test tokens "return a simulated airline ("Duffel Airways"), not real fares". Today a test token would put those offers in results as live prices, and into **price-alert emails** too (`lib/track.js` falls back to `duffelFlights`). | M | S | yes | **Built** |
| 4 | Duffel prices ignore currency: `price: Math.round(+o.total_amount)` drops `total_currency`, the UI prints "$", and the offers are sorted together with SerpApi's USD prices. Keep only USD offers, or show the currency. | `public/assets/providers.js` `duffelFlights`. Unverified how often Duffel returns non-USD amounts; I couldn't open Duffel's docs this run. | M | S | yes | Next |
| 5 | "Fares shown before bag and seat fees" line on picks and the flights table. | November #5 (Expedia, Hopper quotes in feedback.md) | M | S | yes | Next (after the November PR merges; it touches the same cards) |
| 6 | "These prices are over an hour old" nudge on long-open results. | November #6; needs November's `E.ago()` | M | S | yes | Next (after November merges) |
| 7 | The sticky header takes about 160 of 844 px (19%) at 390px: the tabs and the price badge wrap onto separate rows. Make it more compact on phones (smaller badge or tighter tab row) within the current styles. | Sweep screenshots at 390px | L | S | yes | Proposed |
| 8 | Growth copy that goes further than the app: `growth/2026-11-23` says the ticket table compares "in the same seat class", which isn't true for mixed-class plans (November #7). `growth/2026-11-30`'s LinkedIn draft says "people planning a trip through three or four countries were asking the same thing", but the repo has no record of any such requests. | The queue READMEs on those branches; CLAUDE.md: "no fake reviews or numbers" | M | S | needs your call (marketing copy, not the app) | Proposed |
| 9 | Engine test console prints "saves $-44" and "$0" for an unpriced comparison. | November #10, still in `npm test` output | L | S | yes | Next |

### Built this run (branch `improve/2026-12-02`)
- `public/assets/checks.js` (new): `RHChecks.tripIssues(legs, today)` and `RHChecks.today()`, loaded in `index.html`. `engine.js` is unchanged.
- `public/assets/app.js`:
  - `search()` checks the route first. A blocking issue shows a "Check your route first" banner and makes no API calls.
  - After results render, `addResultNotes()` adds the left-out-leg warning and the affiliate disclosure under the price banner.
  - These are three small insertions plus new functions placed before "Tabs & boot". None of the lines the November PR changes are touched.
- `public/assets/providers.js` `normEnv()`: drops a `duffel_test_` token and sets `DUFFEL_TEST_IGNORED`. Every API route and `lib/track.js` already go through `normEnv()`.
- `functions/api/status.js`: adds `duffelTestTokenIgnored: true` only when that happens. The response shape is otherwise unchanged.
- `DEPLOY.md`: one sentence on the Duffel test-token behavior.
- `test/guards.test.mjs` (new, added to `npm test`).

### Test plan (replica-test)
- Automated (`node test/guards.test.mjs`):
  - the example trip passes; same-day legs and today's date pass
  - a past date, out-of-order legs and a same-airport leg each block, with the exact message checked
  - an incomplete leg warns and doesn't block; a fully blank row is ignored; no legs doesn't crash
  - `normEnv` drops test tokens, including under another key spelling, and keeps live tokens
  - `/api/status` with a test token vs a live token
- Manual, 390×844 headless Chromium against `wrangler pages dev public`:
  - example trip: 5 picks, disclosure under the banner, 13 API calls
  - out-of-order and past-date trips: the block banner shows and **0** API calls are made
  - incomplete middle leg: warning plus results from 4 API calls
  - no overflow and no page errors in any case
- Contrast (replica-design `contrast.py`, two-colour mode): muted and warn text on bg and panel, light and dark, all pass AA.
- Not covered: real provider responses and a real Duffel test token (no keys here); the `/api/status` change is tested by calling the handler directly.

### Needs your call
- **Still open from November** (if PR #2 merges, this list replaces its copy):
  - #7: one-ticket strategies priced in the first leg's seat class for every leg
  - #8: footer says "Prices come from live airline and hotel data sources" even on samples
  - #9: whether LiteAPI sandbox (`sand_`) rates count as live
  - keep the 3-state "Partly live prices" badge?
- **New this run:**
  - #8: the growth copy claims above (fix the "same seat class" line and the "people were asking" line, or back them with real messages).
  - #1 (built): past and out-of-order dates **block** the search, not just warn. Say if you'd rather let people search anyway.
  - #3 (built): there is no override to use a Duffel test token on purpose, for example to test the integration. Say if you want a `DUFFEL_ALLOW_TEST` setting that keeps the offers but labels them as samples.

## 2026-11-11

Inputs read: CLAUDE.md, README.md, DEPLOY.md (it has no "What's next" section), git log, `npm test` (passes on main;
there is no `test:e2e`), `origin/growth/2026-11-09` queue notes, and new competitor research in `replica/feedback.md`
(11 verified quotes). Not present: `replica/feedback.md` (created this run), `replica/fixes.md`,
`marketing/results.md`, `marketing/posted.json`, `marketing/queue/` on main (only on the unmerged growth branch).
I tried the app at phone width (390px) in headless Chrome: no backend (all sample), a mocked SerpApi-only backend, and
a mocked Duffel-only backend.

| # | Idea | Evidence | Impact | Effort | Additive? | Status |
|---|---|---|---|---|---|---|
| 1 | **Label mixed live and sample prices.** When only some keys are set, say exactly which prices are samples: results banner, each pick, fares-by-day, flights table and stay cards. Header badge reads "Partly live prices". | Bug. The results banner decided live vs sample from flights only (`app.js` `renderResults`). DEPLOY.md adds keys one at a time; with only `SERPAPI_KEY` the fares by day are sample but showed under "Live prices", including "Mon … is $X cheaper than your date". With only `DUFFEL_TOKEN`, trip totals included sample hotel stays under "Live prices". This breaks the CLAUDE.md rule "Never show a sample price as a real one" and the growth post's claim that "anything that isn't live is labeled as an example" (`growth/2026-11-09` LinkedIn draft). Theme 1 in feedback.md (8 quotes) | H | M | yes | **Built** |
| 2 | **Honest "checked at" time.** Use the oldest real fetch time of the live answers and show its age ("checked 3:10 PM (about 2 h ago)"). | Bug. The banner printed the browser's current time, but answers come from the edge cache for up to 3 h (flights), 2 h (hotels) or 6 h (calendar) (`cached()` TTLs). The APIs already return `checkedAt`. Quote: "G Flights is using cached information or cached search results that is out of date" ([FlyerTalk](https://www.flyertalk.com/forum/british-airways-executive-club/1990692-google-flights-quotes-accurate.html)) | H | S | yes | **Built** |
| 3 | **Name the source on each section** (flights table, stays, fares by day), and say that fares by day are cached fares that can be a few days old. | CLAUDE.md: "label every source". Aviasales data is cached (`provider: 'Aviasales (cached)'`) but was shown with no label. Quote: "Sometimes atractive prices are not real when you try to buy" ([Kayak, Trustpilot](https://www.trustpilot.com/review/kayak.com?page=5)) | M | S | yes | **Built** |
| 4 | Flag Duffel **test-token** offers ("Duffel Airways") as test or sample prices, or refuse them, when `DUFFEL_TOKEN` starts with `duffel_test_`. | DEPLOY.md: test tokens "return a simulated airline … not real fares"; today the guard is only a note asking the owner to leave the key empty | M | S | yes | Next |
| 5 | "Fares shown before bag and seat fees" line on picks and the flights table. | "Expedia said my fee included seat selection, delta said the opposite on both flights" ([Expedia, Trustpilot](https://www.trustpilot.com/review/www.expedia.com?page=7)); Hopper "$530 … charged $1381" ([Trustpilot](https://www.trustpilot.com/review/hopper.com?page=7)) | M | S | yes | Next |
| 6 | Stale-results nudge: if the results tab stays open more than about an hour, show "These prices are over an hour old" next to the checked time. | Same as #2; builds on `E.ago()` | M | S | yes | Next |
| 7 | One-ticket strategies are priced in the **first leg's** seat class for every leg. With a mixed plan (business / economy / economy / business), "vs separate tickets" can't be priced, so it shows "—" (engine test prints `$0`), and the one-ticket pick compares business-everywhere against the user's mixed plan. | `engine.js` `planSearches` uses `cabinsFor(trip, legs[0])` for `multicity`; `npm test` output "vs separate one-ways $0". Theme 3 in feedback.md | M | M | needs your call (changes which picks appear) | Proposed |
| 8 | Footer copy says "Prices come from live airline and hotel data sources" even when the copy runs on sample prices. | `public/index.html` footer; badge and banner say "Sample prices" | M | S | needs your call (existing copy) | Proposed |
| 9 | Check whether LiteAPI **sandbox** keys (`sand_…`, which DEPLOY.md suggests) return real rates. If they don't, label them like #4. | DEPLOY.md key table; unverified, needs a look at LiteAPI's docs or account | M | S | needs your call (guide and labeling policy) | Proposed |
| 10 | Engine test console prints "saves $-44" and "$0" for an unpriced comparison (the UI is already correct). | `npm test` output | L | S | yes | Next |

### Built this run (branch `improve/2026-11-11`)
- `public/assets/engine.js`: new pure helpers `sourceSummary(res)`, `liveLevel(status)`, `oldestCheck(times)` and `ago(date)`, exported on `RHEngine`. No existing function changed.
- `public/assets/app.js`:
  - Each response's real `checkedAt` is recorded.
  - When sources are mixed, a "Some prices are samples" banner lists the live and sample parts.
  - Each pick notes "Includes sample prices for …".
  - Leg cards tag "Sample prices" on fares-by-day and flights where they apply, and name the source when live.
  - Stay cards say whether stays are samples or name their source.
  - The header badge gains a third state, "Partly live prices".
  - With all sources on or all off, the existing banner text is unchanged except for the true check time.
- `test/sources.test.mjs` (added to `npm test`).

### Test plan (replica-test)
- Automated (`node test/sources.test.mjs`) covers:
  - all sample, all live, SerpApi only (sample calendar) and Duffel only (sample stays)
  - empty or failed searches
  - the badge level for each key mix
  - the oldest-check time and "ago" wording
- Manual, phone width 390px, headless Chrome, with `public/` served statically and `/api/*` mocked:
  - no backend: banner unchanged ("Sample prices — this copy isn't connected…"), no extra notes
  - SerpApi only: badge "Partly live prices", banner names Google Flights and Google Hotels and says fares by day are samples, 4 "Sample prices" tags on fares by day
  - Duffel only: banner lists stays and fares by day as samples, picks say "Includes sample prices for stays", stay cards carry the sample note
  - no horizontal overflow (scrollWidth 390) and no new console errors in any case
- Not covered by automation: real provider responses (no keys in CI). After merge, check the live site once with the keys it has.

### Needs your call
- #7: price one-ticket strategies in each leg's own seat class (or label the comparison) for mixed-class plans.
- #8: footer wording in sample mode.
- #9: whether LiteAPI sandbox rates count as live.
- The new badge state "Partly live prices" (built, because it's a labeling fix). Say if you'd rather keep two states.
