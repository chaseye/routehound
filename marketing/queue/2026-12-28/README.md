# RouteHound · week of 2026-12-28 · Cheapest, or best value? Count the hours too

**Approve by merging this pull request.** Facebook and Instagram posts then go out at their times. Everything else is a ready-to-paste draft.
To change something, edit `marketing/campaigns/2026-12-28.json` and rebuild, or set `"skip": true` on a post. Delete a post to drop it.

**Goal:** Visits from this week's tracked links (utm_campaign 2026-12-28-cheapest-or-best-value-count-), compared by channel, and how many of those visitors run a search ("Sniff out prices"). Secondary: which channel's visitors save a trip or sign in afterwards.
**Why this angle:** New Year's week is when people write down the year's trips (spring break, a summer visit to relatives abroad, the big multi-country route) and start comparing fares, and the lowest fare is the easy thing to chase even when it adds a stop and most of a day. RouteHound already answers that, but no earlier week led with it: the words "best value" appear in none of the earlier campaigns (11-09 whole trip, 11-16 trains/ferries/stays, 11-23 ticket strategies and comfort within budget, 11-30 visas/perks/explore, 12-07 nearby airports, 12-14 price tracking, 12-21 flexible dates). How it works today, checked in code: engine.js recommend() builds a "Best value" pick (blurb: "Balances price against travel time and stops.") by scoring each option as its price plus a value per hour in transit that rises with the seat class, plus a cost per stop; for stays it uses the stay with the strongest guest score for its price (pool filtered to the nightly max when one is set). app.js pickCard shows every Smart pick with the whole-trip total per person, the flights-and-rides vs stays split, "about N h in transit", an "Over your $X budget" flag, plain-language reasons, and "See the full plan" with a Book link per leg and night; stayCard marks a "Cheapest" and a "Best value" stay per stop and has "Compare booking sites". It works in the default Quick search. On the built-in example trip (sample prices) the picks differ in total and hours in transit; the posts describe how the Best value pick weighs price, hours and stops rather than claiming a particular outcome, since which pick wins depends on the trip. All prices in creatives are the app's labeled sample prices; no savings figures. A new "value" screen (390x546, the Best value pick card) was added to brand.json screens for the phone ads. Schedule: Central evenings and lunchtimes; nothing on New Year's Eve evening or New Year's Day morning. Reddit goes to r/alphaandbetausers (last used 11-23, 5 weeks ago; r/IMadeThis, r/webdev and r/SideProject were used in the last 4 weeks). Results: none. No marketing/results.md or posted.json exists and none of the earlier growth PRs was merged, so there is no performance data to learn from yet; per-channel UTM links this week start that.

## facebook · Mon, Dec 28, 6:30 PM · auto after approval

![fb-value-vs-cheapest](ads/value-vs-cheapest-portrait.jpg)

```text
Planning next year's big trip this week? Before you grab the lowest fare, look at what it costs you in hours.

When you plan a whole multi-city route in RouteHound, every Smart pick shows the trip total per person (flights, trains and stays), how much of that is stays, and about how many hours you'll spend in transit. Next to the cheapest pick there's a "Best value" pick that weighs price against travel time and stops.

Sometimes they're the same trip. Sometimes paying a little more gets you a nonstop and some of your day back. Either way, each pick says in plain words what it changed from your plan, so you can decide.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-28-cheapest-or-best-value-count-&utm_content=fb-value-vs-cheapest

#TravelPlanning #BudgetTravel #MultiCityTrip
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Wed, Dec 30, 12:10 PM · auto after approval

![fb-value-howto](ads/value-card-square.jpg)

```text
How to compare cheapest and best value for a whole trip, in about a minute:

1. Add every leg, one row per flight or ride, with the seat class you want.
2. Set a trip budget per person and a max per night for stays. Both are optional, but they make the picks fit you.
3. Hit "Sniff out prices". Quick search is enough for this.
4. Under Smart picks, put the cheapest pick next to "Best value". Each shows the total, the split between flights and stays, and the hours in transit. Anything over your budget is flagged.
5. Open "See the full plan" on either one to see every leg and every night, each with its own Book link.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-28-cheapest-or-best-value-count-&utm_content=fb-value-howto

Prices change; the booking site's price is final. Some links may earn us a commission, which never changes what we show.

#TravelTips #TravelHacks
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Fri, Jan 1, 6:30 PM · auto after approval

![fb-plan-2027](ads/plan-2027-square.jpg)

```text
Happy New Year. If one of this year's plans is a big trip (spring break, a summer visit to family abroad, or the multi-country route you keep talking about), here's an easy way to start.

Put the whole route into RouteHound once. You get whole-trip totals with stays included, the hours in transit for each option, and a plain reason for every change it suggests, like taking a train for a leg where one runs or flying a day earlier. Then choose between cheapest and best value knowing what each one costs you in money and in time.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-28-cheapest-or-best-value-count-&utm_content=fb-plan-2027

#TravelPlanning #SpringBreak #NewYear
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Tue, Dec 29, 12:15 PM · auto after approval

![ig-value-card](ads/value-card-square.jpg)

```text
The cheapest way to do a trip isn't always the one you'd pick.

Plan your whole multi-city route in RouteHound and every Smart pick shows the total, the stays, and about how many hours you'll spend in transit. Its "Best value" pick weighs price against travel time and stops, and says in plain words what it changed.

The prices in this image are examples. Save this for when you plan your next trip. Free to use, link in bio.

#travelhacks #budgettravel #travelplanning #multicitytrip #backpacking #cheapflights
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Thu, Dec 31, 12:00 PM · auto after approval

![ig-stay-value](ads/stay-value-square.jpg)

```text
Cheapest bed, or more for your money?

For every stop on your route, RouteHound lists stays available on your exact dates, within the max per night you set, and marks a Cheapest and a Best value stay (a strong guest score for the price). Tap "Compare booking sites" to see each site's nightly price before you book.

The prices in this image are examples. Free to use, link in bio.

#budgettravel #hotels #travelplanning #backpacking #familytravel #travelhacks
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Sun, Jan 3, 6:00 PM · auto after approval

![ig-new-year-list](ads/value-vs-cheapest-portrait.jpg)

```text
New year, new trip list. Before you book the first one, compare cheapest and best value.

RouteHound plans the whole route (flights, trains and ferries where they run, plus stays) and shows each option with its total and its hours in transit, so you can decide what an extra layover is worth to you.

Free to use, link in bio.

#travelplanning #springbreak #summertravel #budgettravel #studenttravel #digitalnomad
```

_Posts automatically at the time shown after this is approved (merged)._

## linkedin · Tue, Dec 29, 12:00 PM · post by hand

![li-hour-worth](ads/value-vs-cheapest-landscape.jpg)

```text
A product question I had to answer in code while building RouteHound: what is an hour of your trip worth?

RouteHound plans whole multi-city trips (flights, trains, ferries and hotels) and explains each pick in plain language. "Cheapest" was easy to define. "Best value" wasn't. A fare that's a little lower but adds a second stop and most of a day isn't really cheaper for most people.

What I ended up with:
- Each option gets a score: its price, plus a value on every hour in transit, plus a cost for every stop.
- The value of an hour rises with the seat class you chose, because someone booking business has already told you their time matters more.
- Stays get the same idea: a strong guest score for the price beats the lowest nightly rate on its own.
- And the app always shows the raw inputs next to the answer (total, stays, hours in transit), so nobody has to trust my weights.

The lesson: when you can't know someone's trade-offs, make yours explicit and show the inputs beside the result.

If you're sketching this year's trip, it's free to use: https://routehound.pages.dev/?utm_source=linkedin&utm_medium=community&utm_campaign=2026-12-28-cheapest-or-best-value-count-&utm_content=li-hour-worth

#BuildInPublic #TravelTech #ProductDesign
```

_Post by hand from your profile or the company page: paste the text, attach the image._

## tiktok · Wed, Dec 30, 7:30 PM · post by hand

![tt-value-tour](ads/value-card-story.jpg)

```text
Cheapest isn't always the smart pick. Check the hours too. Prices in the video are examples. Free to use, link in bio. #traveltok #budgettravel #travelhacks #travelplanning #multicitytrip
```

**Script:**

1. Use the rendered video value-tour (marketing/queue/2026-12-28/video/value-tour.mp4): a screen recording of the real app with example prices. Ad value-card (story size) is the cover.
2. 0-2s HOOK, text on screen: "Cheapest or best value? Check the hours." Voice: "Before you book the lowest fare, look at this."
3. 2-6s Screen: tap "Load example trip", then "Sniff out prices". On-screen text: "Example prices". Voice: "Put in the whole route, every city."
4. 6-12s Screen: scroll through Smart picks, pausing on the "hours in transit" line, and hold on the "Best value" card. Voice: "Every pick shows the total and the hours. Best value weighs both, plus stops, and tells you what it changed."
5. 12-15s TAKEAWAY card: "Compare the hours, not just the price." Voice: "RouteHound. Free to use, link in bio."

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## reddit · Tue, Dec 29, 7:30 PM · post by hand

**Where:** r/alphaandbetausers (a sub for sharing early products and getting feedback). I could not open the subreddit rules from this environment, so read the sidebar rules and any flair requirements by hand before posting, and skip it if self-promotion isn't allowed. Post once, as yourself, and reply to every comment. Last used 11-23 (5 weeks ago); r/IMadeThis, r/webdev and r/SideProject are off-limits this week.

**Title:** I made a free multi-city trip planner that puts a "Best value" pick next to the cheapest one. How should it weigh time against price?

```text
Hi all. I made RouteHound, a free web app for trips with more than one stop. You add every leg once (flights, and trains or ferries where they run) and it prices the whole trip, stays included, then shows a few "Smart picks" with a plain-language reason for each change from your plan.

The part I'd like feedback on is the **Best value** pick.

**How it works now:**

- Every pick shows the whole-trip total per person, how much of it is stays, and about how many hours you'll spend in transit.
- The cheapest picks are just the lowest totals.
- "Best value" scores each option as its price, plus a value per hour in transit (higher if you chose a premium seat class), plus a cost per stop. So it will happily take a slightly pricier nonstop over a cheaper two-stop.
- For hotels it picks a stay with a strong guest score for the price, within the nightly max you set.
- If you set a trip budget, any pick over it is flagged.

**Questions:**

1. When you compare a cheaper fare with an extra stop against a nonstop, how do you decide? Would you want to set "my time is worth X an hour" yourself?
2. Is "hours in transit" the right number to show, or would you rather see the longest single travel day?
3. Anything confusing on the first screen?

No sign-up is needed to search. Disclosure: some booking links are affiliate links; they never change which options are shown or their order. Without API keys it shows clearly labeled sample prices. https://routehound.pages.dev/?utm_source=reddit&utm_medium=community&utm_campaign=2026-12-28-cheapest-or-best-value-count-&utm_content=reddit-alphabeta-value

Thanks for any feedback, blunt is fine.
```

_Post by hand. Read the subreddit rules first, post as yourself, reply to every comment, and don’t post the same thing to several subreddits._

## group · Sat, Jan 2, 7:30 PM · post by hand

**Where:** A budget-travel Facebook group we haven't posted in before, ideally one for student or spring-break travel, or for long multi-country / round-the-world trips. Read the group rules and message the admin for permission first; skip it if self-promotion isn't allowed or the admin says no. Use a different group from the ones used in earlier weeks (11-09 to 12-26).

```text
A habit that's helped me on multi-stop trips: when you compare fares, add up the hours as well as the dollars. A fare that's a bit lower but adds a stop on every leg can cost you most of a day across the trip, and sometimes a night in an airport. Write both numbers down for each option and the choice usually gets obvious.

Full disclosure: I made a free tool called RouteHound that does this sum for you. Put in the whole route and it shows a few whole-trip options, each with the total (stays included), the hours in transit, and a plain reason for every change. One of them is a "Best value" pick that weighs price against travel time and stops, next to the plain cheapest one.

Some booking links may earn me a commission; that never changes what's shown, and the booking site's price is final. If you try it, I'd like to hear how you weigh time against money: https://routehound.pages.dev/?utm_source=group&utm_medium=community&utm_campaign=2026-12-28-cheapest-or-best-value-count-&utm_content=group-count-hours
```

_Ask the group admin first, then post as yourself. Never in groups that ban promotion._

## Videos (Reels, TikTok, Shorts)

- [video/value-tour.mp4](video/value-tour.mp4)
