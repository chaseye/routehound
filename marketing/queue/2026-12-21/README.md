# RouteHound · week of 2026-12-21 · Move a day, see the fare change

**Approve by merging this pull request.** Facebook and Instagram posts then go out at their times. Everything else is a ready-to-paste draft.
To change something, edit `marketing/campaigns/2026-12-21.json` and rebuild, or set `"skip": true` on a post. Delete a post to drop it.

**Goal:** Searches run from this week's tracked links (sessions tagged utm_campaign 2026-12-21-move-a-day-see-the-fare-change that click "Sniff out prices"), compared by channel, plus how many of those searches use Deep mode with Flexible by set above 0.
**Why this angle:** Christmas week is when people sit down with family calendars and sketch the next trip (spring break, a summer visit to relatives abroad), and the dates are usually still a guess. RouteHound already answers "what if we went a day earlier?" for every leg, but no earlier week featured it (11-09 whole trip, 11-16 trains/ferries/stays, 11-23 ticket strategies, 11-30 visas/deals/Explore, 12-07 nearby airports, 12-14 price tracking). How it works today (public/assets/app.js legCard, engine.js): every leg card shows "Cheapest economy fare by day" for at least three days either side of your date, highlights the lowest, and says how it compares with your date; each day links to book. "Flexible by (± days)" on the form (0-5) widens that, and in Deep mode RouteHound also runs live searches on the most promising nearby dates, which feed the "Cheapest with flexible dates" smart pick. All prices in the creatives are the app's labeled sample prices. No posts on Dec 24-25. Reddit goes to r/SideProject (last used 11-16, outside the 4-week window; 11-23 r/alphaandbetausers, 11-30 r/IMadeThis, 12-14 r/webdev). No results.md or posted.json yet (no growth PR has been merged), so there is no performance data to build on; per-channel UTM links start that.

## facebook · Mon, Dec 21, 6:30 PM · auto after approval

![fb-move-a-day](ads/move-a-day-portrait.jpg)

```text
If the family is around this week and you're pencilling in next year's trip, here's one thing worth checking before anyone locks in dates: what the same flight costs a day or two either side.

In RouteHound, put in the whole route (as many cities as you like), run a search, and every leg shows the cheapest economy fare for each day around your date. The lowest day is highlighted, it tells you how it compares with the date you picked, and you can tap any day to go and book it.

Sometimes your date is already the cheap one. Sometimes Wednesday beats Friday. Either way you'll know before you book.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-21-move-a-day-see-the-fare-chang&utm_content=fb-move-a-day

#TravelPlanning #BudgetTravel #MultiCityTrip
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Wed, Dec 23, 12:10 PM · auto after approval

![fb-flex-howto](ads/flex-days-portrait.jpg)

```text
How to let RouteHound shop your dates for you, in about a minute:

1. Add your legs and dates, as many cities as you like.
2. Set "Flexible by (± days)", anywhere from 0 to 5.
3. Pick Deep under Search depth. On top of the day-by-day fares, it runs live price searches on the most promising nearby dates and airports.
4. Hit "Sniff out prices" and look at the "Cheapest with flexible dates" pick. It tells you in plain words which dates it moved.

Tip: Quick mode still shows the fare-by-day strip on every leg, so start there if you just want a feel for which days are cheaper.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-21-move-a-day-see-the-fare-chang&utm_content=fb-flex-howto

Prices change; the booking site's price is final. Some links may earn us a commission, which never changes what we show.

#TravelTips #TravelHacks
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Sun, Dec 27, 6:00 PM · auto after approval

![fb-plan-over-break](ads/plan-over-break-portrait.jpg)

```text
Quiet days between Christmas and New Year are a good time to sketch next year's big trip, whether that's spring break, a summer visit to family abroad, or the multi-country route you keep talking about.

RouteHound plans the whole thing in one search: flights, trains and ferries where they make sense, and stays under the nightly cap you set. Every leg shows the fare for each day around your date, so you can see which dates to nudge before you book anything, and every pick comes with a plain reason.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-21-move-a-day-see-the-fare-chang&utm_content=fb-plan-over-break

#TravelPlanning #SpringBreak #SummerTravel
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Tue, Dec 22, 12:15 PM · auto after approval

![ig-fare-by-day](ads/fare-by-day-portrait.jpg)

```text
Same flight, different day, different fare ✈️

Every leg you plan in RouteHound shows the cheapest economy fare for each day around your date. The lowest one is highlighted, and you can tap any day to book it.

The prices in this image are examples. Save this for when you pick your dates. Free to use, link in bio.

#travelhacks #budgettravel #travelplanning #cheapflights #multicitytrip #backpacking
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Sat, Dec 26, 11:00 AM · auto after approval

![ig-move-a-day](ads/move-a-day-portrait.jpg)

```text
Before you lock in next year's trip dates, look a day either side 👀

RouteHound shows the fare for each day around every leg of a multi-city trip, and in Deep mode it runs live searches on the most promising nearby dates too. Then it tells you in plain words what it changed.

Free to use, link in bio.

#travelplanning #springbreak #summertravel #budgettravel #travelhacks #studenttravel #digitalnomad
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Sun, Dec 27, 7:00 PM · auto after approval

![ig-flex-days](ads/flex-days-portrait.jpg)

```text
Flexible by two days? Tell the planner 🗓️

Set "Flexible by (± days)" when you plan a trip in RouteHound and choose Deep search. It checks live prices on the nearby dates that look most promising and shows the result as its own pick, next to your exact plan.

Free to use, link in bio.

#travelplanning #budgettravel #travelhacks #multicitytrip #backpacking #familytravel
```

_Posts automatically at the time shown after this is approved (merged)._

## linkedin · Tue, Dec 22, 12:00 PM · post by hand

![li-flex-cost](ads/move-a-day-landscape.jpg)

```text
A design choice in RouteHound I keep coming back to: how to answer "what if we flew a day earlier?" without paying for a search on every possible day.

RouteHound plans whole multi-city trips (flights, trains, ferries and hotels) and explains its picks in plain language. Flexible dates multiply the work fast: five legs, two days either side, every seat class, and you're into hundreds of live lookups.

So it works in two rounds:

1. Cheap first. Cached day-by-day fares give each leg a strip of prices around your date. That's enough to show you which days look cheaper, and it costs almost nothing.
2. Live second, and only where it counts. In Deep mode, RouteHound runs real searches on the most promising nearby dates, not all of them, and feeds those into a "Cheapest with flexible dates" pick that says exactly what it moved.

The lesson: a rough answer everywhere plus a precise answer where it matters beats a precise answer nowhere because the budget ran out.

If you're sketching a trip over the holidays, it's free to use: https://routehound.pages.dev/?utm_source=linkedin&utm_medium=community&utm_campaign=2026-12-21-move-a-day-see-the-fare-chang&utm_content=li-flex-cost

#BuildInPublic #TravelTech
```

_Post by hand from your profile or the company page: paste the text, attach the image._

## tiktok · Wed, Dec 23, 7:30 PM · post by hand

![tt-dates-tour](ads/fare-by-day-story.jpg)

```text
Check the days around your flight before you book ✈️ Every leg shows the fare for each day. Prices in the video are examples. Free to use, link in bio. #traveltok #budgettravel #travelhacks #travelplanning #cheapflights
```

**Script:**

1. Use the rendered video dates-tour (marketing/queue/2026-12-21/video/dates-tour.mp4): a screen recording of the real app with example prices. Ad fare-by-day (story size) is the cover.
2. 0-2s HOOK, text on screen: "Your flight might be cheaper on Wednesday." Voice: "Picked your trip dates yet? Check this first."
3. 2-6s Screen: example multi-city trip loaded, Flexible by set to 3, tap "Sniff out prices". On-screen text: "Example prices". Voice: "Put in the whole route and say how flexible you are."
4. 6-12s Screen: scroll to a leg's "Cheapest economy fare by day" strip, the lowest day highlighted. Voice: "Every leg shows the fare for each day around your date, and the cheapest one is highlighted."
5. 12-15s TAKEAWAY card: "Look a day either side before you book." Voice: "RouteHound. Free to use, link in bio."

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## reddit · Tue, Dec 22, 7:30 PM · post by hand

**Where:** r/SideProject (makers sharing their projects; self-promotion of your own project is the point of the sub). I could not open the subreddit rules from this environment, so read the sidebar rules before posting and skip it if they have changed. Post once, as yourself, and reply to every comment. Last used 11-16, outside the 4-week window.

**Title:** I built a multi-city trip planner and the hardest part was flexible dates. Here's how it handles them without blowing the API budget

```text
I made RouteHound, a free planner that prices a whole multi-city trip (flights, trains, ferries and hotels) and explains each pick in plain words. This week I want to show one part of it: flexible dates.

**The problem:** "I can go a day or two either side" sounds simple, but five legs × five possible days × several seat classes is hundreds of live price lookups, and every one of them costs money.

**What I ended up with, in two rounds:**

1. **Day-by-day strip (cheap).** Each leg shows the cheapest economy fare for each day around your date, from cached fare data. The lowest day is highlighted and it says how it compares with your date. Each day links out to book.
2. **Live checks where it counts (Deep mode).** If you set "Flexible by (± days)" and pick Deep search, it runs real searches only on the most promising nearby dates, then builds a "Cheapest with flexible dates" pick that says which dates it moved.

There's an estimate of how many live checks a search will use before you run it, and results are cached at the edge so repeat searches are free.

Stack, if anyone's curious: static site + Pages Functions on Cloudflare, D1 for accounts and saved trips, no framework.

What I'd love feedback on: is ± days the right control, or would you rather say "any weekday in the first half of March"?

Disclosure: some booking links are affiliate links; they never change the order of results. Without API keys it shows clearly labeled sample prices. https://routehound.pages.dev/?utm_source=reddit&utm_medium=community&utm_campaign=2026-12-21-move-a-day-see-the-fare-chang&utm_content=reddit-sideproject-flex
```

_Post by hand. Read the subreddit rules first, post as yourself, reply to every comment, and don’t post the same thing to several subreddits._

## group · Sat, Dec 26, 7:30 PM · post by hand

**Where:** A budget-travel or family-travel Facebook group whose rules allow sharing free tools (e.g. a budget travel, backpacking or visiting-family-abroad group). Read the group rules and message the admin for permission first; skip it if self-promotion isn't allowed or the admin says no. Use a different group from the ones used 12-07 and 12-20.

```text
A small habit that's worth it for anyone booking a multi-stop trip: before you lock in dates, look at the fare a day or two either side on every leg, not just the first flight. On longer trips one leg is often the expensive one, and moving that single day can be enough.

Full disclosure: I made a free tool called RouteHound that does this for you. Put in the whole route and run a search, and each leg shows the cheapest economy fare for each day around your date, with the lowest highlighted. If you set how flexible you are and choose Deep search, it also checks live prices on the most promising nearby dates and tells you in plain words what it changed.

Some booking links may earn me a commission; that never changes what's shown, and the booking site's price is final. Happy to hear what would make it more useful for your trips: https://routehound.pages.dev/?utm_source=group&utm_medium=community&utm_campaign=2026-12-21-move-a-day-see-the-fare-chang&utm_content=group-move-a-day
```

_Ask the group admin first, then post as yourself. Never in groups that ban promotion._

## Videos (Reels, TikTok, Shorts)

- [video/dates-tour.mp4](video/dates-tour.mp4)
