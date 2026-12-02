# Feedback and evidence: December 2026 run

Run: 2026-12-02 (app-improver, monthly pass). `replica/feedback.md` (2026-11-11, 11 competitor quotes) is under 60 days
old, so I reused it and did **no new competitor review research** this month. This file holds only the outside
evidence I added this run.

## External guidance (not user feedback)

| Source | Quote | Used for |
|---|---|---|
| FTC, ".com Disclosures" (March 2013), p. ii | "Place the disclosure as close as possible to the triggering claim." | Affiliate disclosure next to the results (improvements.md, 2026-12-02 #2) |
| same, p. 7 | "Advertisers should keep in mind that having to scroll increases the risk that consumers will miss a disclosure." | same |

Link: [ftc.gov, 130312dotcomdisclosures.pdf](https://www.ftc.gov/sites/default/files/attachments/press-releases/ftc-staff-revises-online-advertising-disclosure-guidelines/130312dotcomdisclosures.pdf).
I read these quotes through a page-to-text fetch tool, not the PDF itself, so check the wording against the PDF before
quoting it publicly. This is FTC staff guidance, not legal advice.

## What people asked for (growth queue)

I read `marketing/queue/2026-11-09`, `-16`, `-23` and `-30` on the unmerged `growth/*` branches. They contain drafts that
**ask** for feedback but no replies or requests from real people. `marketing/results.md`, `marketing/posted.json` and
`replica/fixes.md` don't exist on main or on any branch. Nothing has been posted yet, so there is no user feedback to
report this month.

## Not verified

- Duffel's own docs on test tokens: I couldn't fetch https://duffel.com/docs/api/overview/test-mode (the fetch permission
  timed out). The Duffel test-token guard relies on this repo's DEPLOY.md: test tokens start with `duffel_test_` and
  "return a simulated airline ("Duffel Airways"), not real fares".
