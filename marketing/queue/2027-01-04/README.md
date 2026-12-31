# RouteHound · week of 2027-01-04 · Comfort where it counts: the seat mix that fits your 2027 trip budget

**Approve by merging this pull request.** Facebook and Instagram posts then go out at their times. Everything else is a ready-to-paste draft.
To change something, edit `marketing/campaigns/2027-01-04.json` and rebuild, or set `"skip": true` on a post. Delete a post to drop it.

**Goal:** Searches run from this week's tracked links (sessions tagged utm_campaign 2027-01-04-comfort-where-it-counts-the-seat-mix-t that click "Sniff out prices"), compared by channel (utm_source) and post (utm_content), plus how many of those searches set a trip budget per person, the setting the "Most comfort within budget" pick needs.
**Why this angle:** First full week of January is when people turn the trip list they wrote at New Year into actual bookings, and on a long-haul trip the first question after price is often how much of the flying can be in a better seat. Seat classes and comfort were last a lead angle on 11-23 (shared that week with ticket strategies); since then: 11-30 visas/deals/explore, 12-07 nearby airports, 12-14 price tracking, 12-21 flexible dates, 12-28 best value. How it works today, checked in code: every leg on the form has its own seat class (economy, premium economy, business, first; public/assets/app.js line 82, and the built-in example trip sets business on the two long flights and economy on the two short hops, app.js lines 25-30). In Deep search with "Compare every seat class" on (public/index.html lines 56-59), each leg is also priced in business, premium economy and economy alongside the class you chose (engine.js line 63; first is checked only on legs you set to first), and each leg card's table lists the fares by seat class with a Book link (app.js lines 248-262). With a trip budget set, the "Most comfort within budget" Smart pick tries seat-class combinations leg by leg (a train or ferry counts as a choice too), scores each by seat class weighted by the hours of each leg, and keeps the highest-scoring combination whose whole-trip total stays under the budget (engine.js lines 206-218); a one-ticket fare in a higher class replaces it if that gives the long flights a better seat within budget (engine.js lines 294-302). The pick lists what it changed per leg, e.g. "Leg 2: economy instead of business" (engine.js line 246). README.md line 12 describes it as seat classes side by side and the mix that fits your budget. So the posts can say it mixes seat classes per leg and weights long legs more, but not that it upgrades anything or finds deals. Posts say plainly that the comparison needs Deep search, that the comfort pick needs a budget, and that every price shown is an example. Reddit goes to r/IMadeThis (last used 11-30, outside the 4-week window; r/webdev 12-14, r/SideProject 12-21, r/alphaandbetausers 12-28). Results: none. There is no marketing/results.md or posted.json and no earlier growth PR has been merged, so there is no performance data to build on; this week's per-post UTM links keep building toward a comparison.

## facebook · Mon, Jan 4, 6:30 PM · auto after approval

![fb-comfort-counts](ads/comfort-counts-portrait.jpg)

```text
Planning a long-haul trip for 2027 and wondering if any of it can be in a better seat?

A way to think about it: comfort matters most on the long flights. A 13-hour overnight flight in a seat that reclines properly is a different trip from a 2-hour hop, where economy is usually fine.

That's how RouteHound's "Most comfort within budget" pick works. Set a trip budget per person, and it tries seat classes leg by leg (economy, premium economy, business, and first on any leg you set to first), counts the long legs for more than the short ones, and shows the most comfortable mix that keeps the whole trip, stays included, under your budget. When it moves a leg to a different seat class, it says which one.

Turn on Deep search and "Compare every seat class" to see it. Free to use, and the prices in the image are examples: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2027-01-04-comfort-where-it-counts-the-s&utm_content=fb-comfort-counts
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Wed, Jan 6, 12:10 PM · auto after approval

![fb-comfort-howto](ads/comfort-pick-square.jpg)

```text
How to see how much comfort fits your trip budget, in about a minute:

1. Add every leg of the trip, with the seat class you'd like on each one.
2. Enter a trip budget per person. Without one, the comfort pick doesn't appear.
3. Choose Deep under Search depth and keep "Compare every seat class" ticked.
4. Tap "Sniff out prices" and scroll to Smart picks.

The "Most comfort within budget" card shows the whole-trip total and how to book it, and when it moves a leg to a different seat class it says so, like "Leg 2: economy instead of business". Under "Every leg, compared" you can see the fares for each seat class yourself and book any of them. Some booking links may earn us a commission; it never changes which options we show.

Free to use. Example prices in the image: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2027-01-04-comfort-where-it-counts-the-s&utm_content=fb-comfort-howto
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Sat, Jan 9, 6:00 PM · auto after approval

![fb-cabins-side](ads/cabins-side-portrait.jpg)

```text
Weekend trip-planning tip: before you decide "we'll just fly economy" or "let's splurge on business", look at the seat classes side by side for each flight.

The gap between them isn't the same on every leg. Sometimes premium economy on the long flight is a small step up; sometimes business on a short hop costs far more than it's worth.

In RouteHound, Deep search with "Compare every seat class" puts economy, premium economy and business next to each other on every leg of a multi-city trip, with a Book link on each fare. Prices in the image are examples. Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2027-01-04-comfort-where-it-counts-the-s&utm_content=fb-cabins-side
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Tue, Jan 5, 12:15 PM · auto after approval

![ig-cabins-side](ads/cabins-side-square.jpg)

```text
Economy, premium economy or business? Compare them leg by leg ✈️

On a multi-city trip the gap between seat classes isn't the same on every flight. RouteHound's Deep search puts the seat classes side by side for each leg, so you can see where a better seat is a small step up and where it isn't.

The prices in this image are examples. Free to use, link in bio.

#travelplanning #longhaul #premiumeconomy #businessclass #multicitytrip #budgettravel
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Thu, Jan 7, 7:00 PM · auto after approval

![ig-comfort-pick](ads/comfort-pick-portrait.jpg)

```text
Comfort where it counts 🛫

Set a trip budget per person and RouteHound's "Most comfort within budget" pick tries seat classes leg by leg. Long flights count for more than short hops, so the better seats go where you'll spend the most hours, and the whole trip, stays included, stays under your budget. When it changes a leg, it says so.

Turn on Deep search to compare every seat class. Prices shown are examples. Free to use, link in bio.

#travelplanning #longhaul #businessclass #traveltips #multicitytrip #travel2027
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Sun, Jan 10, 6:00 PM · auto after approval

![ig-trip-2027](ads/trip-2027-portrait.jpg)

```text
Booking a big trip this year? A quick checklist for the seats 📝

1. Mark the long flights. That's where a better seat matters most.
2. Set one budget for the whole trip, stays included.
3. Compare economy, premium economy and business on each leg, not just the first one.
4. Let a short hop stay economy if it frees up room for the long one.

RouteHound does steps 3 and 4 for a whole multi-city route in Deep search. Free to use, prices shown are examples. Link in bio.

#travel2027 #travelplanning #longhaul #budgettravel #multicitytrip #traveltips
```

_Posts automatically at the time shown after this is approved (merged)._

## linkedin · Tue, Jan 5, 12:00 PM · post by hand

![li-comfort-hours](ads/comfort-counts-landscape.jpg)

```text
A product question I had to answer in code while building RouteHound: what does "more comfortable" mean for a whole trip?

RouteHound is a free planner I'm building for multi-city trips. You add every leg once and it prices flights, trains, ferries and stays together, then explains each pick in plain language. One of those picks is "Most comfort within budget".

My first idea was simple: find the highest seat class you can afford for the whole trip. But that isn't how people think about comfort. Nobody cares much about the seat on a 90-minute hop. They care a lot about the seat on the 13-hour overnight flight.

So the pick now works leg by leg. It tries seat-class combinations across the trip, scores each one by seat class weighted by the hours of each leg, and keeps the highest-scoring combination whose total stays under your budget. When it changes a leg, it says which one and why, so you can disagree with it.

The lesson for me: the useful version of a feature is usually the one that matches how a person already reasons about the problem, not the one that is easiest to state. "Highest class that fits" was easy to state. "Better seats where you'll spend the hours" is what people actually wanted.

If you plan long trips: how do you decide where to spend on seats? https://routehound.pages.dev/?utm_source=linkedin&utm_medium=community&utm_campaign=2027-01-04-comfort-where-it-counts-the-s&utm_content=li-comfort-hours
```

_Post by hand from your profile or the company page: paste the text, attach the image._

## reddit · Tue, Jan 5, 7:30 PM · post by hand

**Where:** r/IMadeThis (makers sharing things they made; self-promotion of your own project is the point of the sub). I could not open the subreddit rules from this environment (the rules page request was blocked), so the owner must read the sidebar rules and any flair or link rules by hand before posting, and skip it if they have changed. Post once, as yourself, and reply to every comment. Last used 11-30, outside the 4-week window; r/webdev, r/SideProject and r/alphaandbetausers were used 12-14 to 12-28.

**Title:** I made a free multi-city trip planner that picks seat classes leg by leg to fit a budget. Does the way it weighs long flights make sense?

```text
Hi all. I made RouteHound, a free web app for trips with more than one stop. You add every leg once and it prices the whole trip (flights, trains or ferries where they run, and stays), then gives a few "Smart picks" with a plain-language reason for each.

This week I'd like feedback on one pick: **Most comfort within budget**.

**How it works:**

- Each leg has its own seat class on the form (economy, premium economy, business, first).
- In Deep search with "Compare every seat class" on, each leg is also priced in economy, premium economy and business, and the fares show side by side under "Every leg, compared".
- If you set a trip budget per person, the pick tries seat-class combinations leg by leg (a train counts as an option too). It scores each combination by seat class weighted by the hours of each leg, so a long flight in a better seat counts for more than a short hop, and keeps the highest-scoring one whose whole-trip total stays under the budget.
- If one multi-city ticket in a higher class gives the long flights a better seat and still fits, it shows that instead.
- When it changes a leg, it lists the change, e.g. "Leg 2: economy instead of business". With the example trip and its example budget, the pick is one multi-city ticket in business for every flight.

Without API keys it shows clearly labeled sample prices, so the numbers in any screenshot are examples.

**What I'd love to hear:**

1. Does weighting by hours match how you'd choose, or would you rather set "business on anything over X hours" yourself?
2. Should a train always count as economy-level comfort, the way it does now?
3. Anything confusing about the pick card?

Some booking links are affiliate links and may earn me a commission; that never changes which options it shows. Link: https://routehound.pages.dev/?utm_source=reddit&utm_medium=community&utm_campaign=2027-01-04-comfort-where-it-counts-the-s&utm_content=reddit-imadethis-comfort
```

_Post by hand. Read the subreddit rules first, post as yourself, reply to every comment, and don’t post the same thing to several subreddits._

## tiktok · Wed, Jan 6, 7:30 PM · post by hand

![tt-cabins-tour](ads/comfort-pick-story.jpg)

```text
Better seats where the hours are ✈️ Compare seat classes on every leg. Prices in the video are examples. Free to use, link in bio. #traveltok #longhaul #businessclass #travelhacks #travelplanning #multicitytrip
```

**Script:**

1. Use the rendered video cabins-tour (marketing/queue/2027-01-04/video/cabins-tour.mp4): a screen recording of the real app with example prices. Ad comfort-pick (story size) is the cover.
2. 0-2s HOOK, text on screen: "Business on the 13-hour flight. Economy on the 2-hour hop." Voice: "Put your seat money where the hours are."
3. 2-6s Screen: tap "Load example trip" (Chicago, Seoul, Guangzhou, Hong Kong, Chicago), show each leg's seat class and the trip budget per person (example). On-screen text: "Example prices".
4. 6-10s Screen: choose Deep, keep "Compare every seat class" ticked, tap "Sniff out prices", scroll to "Every leg, compared" and pause on a leg's table with economy, premium economy and business side by side. Voice: "Every leg, every seat class, side by side."
5. 10-13s Screen: scroll to Smart picks and hold on "Most comfort within budget", pointing at the trip total and the seat class it picked. Voice: "Set a budget and it picks the most comfortable mix that fits the whole trip."
6. 13-15s TAKEAWAY card: "Comfort where it counts." Voice: "RouteHound. Free to use, link in bio."

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## group · Fri, Jan 8, 7:30 PM · post by hand

**Where:** A budget-travel Facebook group we haven't posted in before, ideally one for long-haul, round-the-world or visiting-family-abroad trips. Read the group rules and message the admin for permission first; skip it if self-promotion isn't allowed or the admin says no. Use a different group from the ones used in earlier weeks (11-09 to 01-02).

```text
Hi all. I asked the admin before posting this, since I made the tool I mention at the end.

A habit that's helped me on long multi-stop trips: decide on seats leg by leg, not for the whole trip at once. Write down how many hours each flight is, then compare economy and premium economy (or business) on the longest one or two. A short hop is rarely worth upgrading, and keeping it in economy can leave room in the budget for a better seat on the overnight flight. Do the sums with the whole trip in front of you, stays included, so one nice seat doesn't quietly push the trip over budget.

If you want to skip the spreadsheet: I built RouteHound, a free planner for multi-city trips. In Deep search it puts the seat classes side by side for every leg, and if you set a budget its "Most comfort within budget" pick tries the mix leg by leg, counting the long flights for more, and says so when it changes a leg. Prices in the free demo are labeled examples, and some booking links may earn me a commission. Happy to answer questions here, and no worries if this isn't the right place for it. https://routehound.pages.dev/?utm_source=group&utm_medium=community&utm_campaign=2027-01-04-comfort-where-it-counts-the-s&utm_content=group-seat-mix
```

_Ask the group admin first, then post as yourself. Never in groups that ban promotion._

## Videos (Reels, TikTok, Shorts)

- [video/cabins-tour.mp4](video/cabins-tour.mp4)
