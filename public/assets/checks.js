/* RouteHound trip checks, run before a search spends any live price checks.
 * tripIssues(legs, today) -> {block: [...], warn: [...]}
 *   block: problems that make the search meaningless (a date that has passed, legs out of date order,
 *          a leg that starts and ends at the same airport). Live sources can't price these, so the search
 *          doesn't run and no lookups are spent.
 *   warn:  legs that will be left out because they're incomplete (the search still runs).
 * Works in the browser (window.RHChecks) and in Node tests (module.exports).
 */
(function (root) {
  const CODE = /^[A-Z]{3}$/, DATE = /^\d{4}-\d{2}-\d{2}$/;
  const valid = (l) => !!l && CODE.test(l.from) && CODE.test(l.to) && DATE.test(l.date);
  const nice = (s) => new Date(s + 'T00:00:00Z').toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'});
  /* The traveler's local date as YYYY-MM-DD. */
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  function tripIssues(legs, now = today()) {
    const block = [], warn = [];
    let prev = null;
    (legs || []).forEach((l, i) => {
      const n = i + 1;
      if (!valid(l)) {
        const blank = !l || (!l.from && !l.to && !l.date);
        if (!blank) warn.push(`Leg ${n} is left out: it needs two 3-letter airport codes and a date.`);
        return;
      }
      const route = `${l.from} → ${l.to}`;
      if (l.from === l.to) block.push(`Leg ${n} (${route}) starts and ends at the same airport.`);
      if (l.date < now) block.push(`Leg ${n} (${route}) is on ${nice(l.date)}, which has passed. Pick a date from today on.`);
      else if (prev && l.date < prev.date) block.push(`Leg ${n} (${route}, ${nice(l.date)}) is before leg ${prev.n} (${nice(prev.date)}). Put the legs in travel order or fix the date.`);
      prev = {n, date: l.date};
    });
    return {block, warn};
  }

  const api = {tripIssues, today};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RHChecks = api;
})(typeof window !== 'undefined' ? window : globalThis);
