# RouteHound · week of 2026-12-14 · Plan it now, let it watch the price

**Approve by merging this pull request.** Facebook and Instagram posts then go out at their times. Everything else is a ready-to-paste draft.
To change something, edit `marketing/campaigns/2026-12-14.json` and rebuild, or set `"skip": true` on a post. Delete a post to drop it.

**Goal:** Trips saved for price tracking from this week's tracked links: new rows in the trips table created Mon 12-14 to Sun 12-20, with sessions tagged utm_campaign 2026-12-14-plan-it-now-let-it-watch-the-price reaching #account, compared by channel.
**Why this angle:** The week before Christmas is when a lot of people have time off and use it to sketch spring break and summer trips, months before they're ready to book. That is exactly what saved trips and price alerts are for, and no earlier week featured them (11-09 whole trip, 11-16 trains/ferries/stays, 11-23 ticket strategies, 11-30 visas/deals/Explore, 12-07 nearby airports). How it works today (functions/api/auth, functions/api/trips.js, functions/api/track/run.js): sign in with a one-time email link (no password), tap "Track this trip" after a search, optionally set "Alert me under ($)"; RouteHound re-prices the trip (flights as one multi-city ticket plus typical fares for train/ferry legs), keeps a price history, and emails you when it drops 5% or more from the last check or reaches your target. Up to 10 trips. Checks run daily within about two months of departure and every few days before that, so posts say that rather than "every day". The daily deal is not featured: public/deal.json has not updated since 11-05 and its card leads with a savings figure. No results.md yet, so no performance data; per-channel UTM links start that. BEFORE MERGING: confirm accounts are live (the Track your trips tab shows a sign-in form, not "being set up") and Resend has a verified sending domain, or alert emails only reach the owner. If not, set "skip": true on every post.

## facebook · Mon, Dec 14, 6:30 PM · auto after approval

![fb-plan-now](ads/watch-the-price-portrait.jpg)

```text
If you're using the quiet days around the holidays to sketch out spring break or a summer trip, here's a way to plan now without having to book now.

Put the whole route into RouteHound (as many cities as you like, with trains and ferries where they make sense), run a search, and tap "Track this trip". You sign in with a one-time link sent to your email, no password.

From then on RouteHound re-checks that trip's price for you and emails you when it drops, or when it reaches a number you set in "Alert me under". You get on with your holidays.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-14-plan-it-now-let-it-watch-the-&utm_content=fb-plan-now

#TravelPlanning #SpringBreak #BudgetTravel
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Wed, Dec 16, 12:10 PM · auto after approval

![fb-target-howto](ads/track-card-portrait.jpg)

```text
How to get an email when your trip hits your number, in about a minute:

1. Enter your route and dates and hit "Sniff out prices".
2. Under the results, find "Watch this trip's price".
3. Type the most you want to pay in "Alert me under ($)". It's optional.
4. Tap "Track this trip" and confirm your email with the link we send.

You'll hear from us when the price drops 5% or more from the last check, or when it reaches your target. Trips more than about two months away are checked every few days; closer in, every day. You can follow up to ten trips and see each one's price history.

Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-14-plan-it-now-let-it-watch-the-&utm_content=fb-target-howto

Prices can change; the booking site's price is final. Some links may earn us a commission, which never changes what we show.

#TravelTips #TravelHacks
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Fri, Dec 18, 6:00 PM · auto after approval

![fb-ten-trips](ads/trip-shortlist-portrait.jpg)

```text
Can't decide between Lisbon-Seville-Porto and Athens plus the islands for summer? You don't have to pick tonight.

RouteHound lets you track up to ten trips at once. Save each version you're considering, and its Track your trips page lists the latest price, the lowest seen so far and your target for each one, with a price history behind it. When you're ready, "Load into planner" puts that route back in the search, and "Stop tracking" clears out the ones you've dropped.

A calmer way to shortlist over the holidays. Free to use: https://routehound.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-14-plan-it-now-let-it-watch-the-&utm_content=fb-ten-trips

#TravelPlanning #SummerTravel #MultiCityTrip
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Tue, Dec 15, 12:15 PM · auto after approval

![ig-plan-now](ads/watch-the-price-portrait.jpg)

```text
Plan it over the holidays. Book it when the price is right. 🧳

Build your spring break or summer route in RouteHound, run a search, then tap "Track this trip". Sign in with a link sent to your email (no password) and RouteHound keeps an eye on the price, then emails you when it drops or hits the number you set.

Free to use, link in bio.

#travelplanning #springbreak #summertravel #budgettravel #multicitytrip #travelhacks #backpacking #studenttravel
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Thu, Dec 17, 7:00 PM · auto after approval

![ig-target](ads/track-card-portrait.jpg)

```text
Pick your number, then stop refreshing 👇

After a search, scroll to "Watch this trip's price" and fill in "Alert me under ($)". RouteHound emails you when the trip reaches it, or when it drops 5% or more from the last check.

Any price you see in this image is an example. Save this for your next trip. Free to use, link in bio.

#travelhacks #budgettravel #travelplanning #cheapflights #springbreaktrip #digitalnomad
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Sun, Dec 20, 6:00 PM · auto after approval

![ig-shortlist](ads/trip-shortlist-portrait.jpg)

```text
Three trip ideas and no decision yet? Track all three.

RouteHound follows up to ten trips at once: latest price, lowest seen, your target and a price history for each. When one is ready, load it back into the planner and book where you like.

Free to use, link in bio.

#travelplanning #summertravel #budgettravel #multicitytrip #travelinspo #backpacking
```

_Posts automatically at the time shown after this is approved (merged)._

## linkedin · Wed, Dec 16, 12:00 PM · post by hand

![li-watch-cost](ads/watch-the-price-landscape.jpg)

```text
Something I didn't expect when I built price alerts for RouteHound: the hard part wasn't the alerts, it was deciding how often to look.

RouteHound plans whole multi-city trips (flights, trains, ferries and hotels) and explains its picks in plain language. Last month I added saved trips: sign in with an emailed one-time link, tap "Track this trip", optionally set a target price, and get an email when the price drops or reaches it.

Every check is a paid price lookup, so "check everything constantly" was never an option for a small, free product. Three decisions made it workable:

1. Check by distance to departure. A trip more than about two months out is checked every few days; closer in, daily.
2. Share the work. Everyone watching the same route, dates, cabin and party size shares a single lookup.
3. Only email when it matters: a drop of 5% or more from the last check, or crossing the target you set.

The lesson I keep relearning: the constraint shapes a better product. Fewer, more meaningful emails beat a stream of tiny price wiggles.

If you're planning spring or summer travel over the holidays, it's free to use: https://routehound.pages.dev/?utm_source=linkedin&utm_medium=community&utm_campaign=2026-12-14-plan-it-now-let-it-watch-the-&utm_content=li-watch-cost

#BuildInPublic #TravelTech
```

_Post by hand from your profile or the company page: paste the text, attach the image._

## tiktok · Thu, Dec 17, 7:30 PM · post by hand

![tt-track-tour](ads/track-card-story.jpg)

```text
Plan spring break now, let the app watch the price 🧳 Set "Alert me under" and get an email when your trip gets there. Prices in the video are examples. Free to use, link in bio. #traveltok #springbreak #budgettravel #travelhacks #travelplanning
```

**Script:**

1. Use the rendered video track-tour (marketing/queue/2026-12-14/video/track-tour.mp4): a screen recording of the real app with example prices. Ad track-card (story size) is the cover.
2. 0-2s HOOK, text on screen: "Stop checking flight prices every night." Voice: "Planning a trip over the holidays? Stop refreshing."
3. 2-6s Screen: example multi-city trip loaded, tap "Sniff out prices". On-screen text: "Example prices". Voice: "Build the whole route and run one search."
4. 6-12s Screen: scroll to the "Watch this trip's price" card, type a number in "Alert me under ($)", point at "Track this trip". Voice: "Set the most you want to pay and tap Track this trip. You sign in with a link in your email."
5. 12-15s TAKEAWAY card: "Set your number once. Get an email when it drops." Voice: "RouteHound. Free to use, link in bio."

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## reddit · Sat, Dec 19, 9:00 AM · post by hand

**Where:** r/webdev, Showoff Saturday thread/flair, Saturday 12-19 only. I could not fetch the subreddit rules from this environment (reddit.com was blocked), so read r/webdev's sidebar rules before posting: self-promotion is limited to Showoff Saturday and posts should be about what you built and how. Skip it if the rules have changed or the post doesn't fit. r/webdev was last used 11-09.

**Title:** [Showoff Saturday] I built price alerts for multi-city trips on Cloudflare Pages + D1, and how I kept the lookups affordable

```text
I made RouteHound, a free trip planner that prices a whole multi-city trip (flights, trains, ferries, hotels) and explains its picks. This week's addition worth showing: saved trips with email price alerts. Some notes on how it's put together, since the interesting part was the constraints.

**Stack:** static site on Cloudflare Pages, Pages Functions for the API, D1 (SQLite) for users, trips and price history, Resend for email. No framework, no build step.

**Sign-in:** passwordless. POST an email, get a one-time link (token stored as a SHA-256 hash, valid 15 minutes, single use), which sets a 30-day session cookie. The start endpoint always answers the same way so it can't be used to probe which emails have accounts, plus rate limits per IP and per email and a honeypot field.

**Re-pricing:** a scheduled GitHub Action calls a protected endpoint once a day. Every price check is a paid API lookup, so:
- trips more than about 60 days out are checked every few days, closer ones daily;
- everyone watching the same route, dates, cabin and party size shares one lookup;
- each run has a cap on lookups, and the longest-unchecked trips go first.

**Alerts:** an email only when the price is 5% or more below the last check, or crosses the user's target, so people don't get spammed by small wiggles. Each check also goes into a history table so you can see the trend.

Things I'd love feedback on: is a 5% threshold sensible, and would you rather get one daily digest instead of an email per trip?

Disclosure: some booking links are affiliate links; they never change the order of results. https://routehound.pages.dev/?utm_source=reddit&utm_medium=community&utm_campaign=2026-12-14-plan-it-now-let-it-watch-the-&utm_content=reddit-showoff-tracking
```

_Post by hand. Read the subreddit rules first, post as yourself, reply to every comment, and don’t post the same thing to several subreddits._

## group · Sun, Dec 20, 7:30 PM · post by hand

**Where:** A budget-travel Facebook group whose rules allow sharing free tools (e.g. a budget travel, backpacking or travel-hacking group). Read the group rules and message the admin for permission first; skip the group if self-promotion isn't allowed or the admin says no. Use a different group from the one used 12-07.

```text
For anyone mapping out spring break or summer over the holidays: you don't have to book the minute you find a route you like. Save it, decide what you'd be happy paying, and let something else watch it while you get on with your holidays.

Full disclosure: I made a free tool called RouteHound that does this for multi-city trips. Run a search, tap "Track this trip", and optionally fill in "Alert me under ($)". You sign in with a link sent to your email (no password). It re-checks the trip, daily within about two months of departure and every few days before that, and emails you when the price drops 5% or more or reaches your number. You can follow up to ten trips and see each one's price history. It tracks flights plus typical train and ferry fares; hotels aren't included in the alerts.

Some booking links may earn me a commission; that never changes what's shown, and the booking site's price is final. I'd really like feedback on how often you'd want these emails: https://routehound.pages.dev/?utm_source=group&utm_medium=community&utm_campaign=2026-12-14-plan-it-now-let-it-watch-the-&utm_content=group-plan-now
```

_Ask the group admin first, then post as yourself. Never in groups that ban promotion._

## Videos (Reels, TikTok, Shorts)

- [video/track-tour.mp4](video/track-tour.mp4)
