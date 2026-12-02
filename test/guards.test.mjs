// Run: node test/guards.test.mjs   (trip checks before a search, Duffel test-token guard; no network)
import assert from 'node:assert/strict';
import {normEnv} from '../public/assets/providers.js';
import {onRequestGet as status} from '../functions/api/status.js';
await import('../public/assets/checks.js');
const C = globalThis.RHChecks;

const leg = (from, to, date) => ({from, to, date, cabin: 'economy'});
const TODAY = '2026-12-02';

// ---- Trip checks ----
{
  const ok = C.tripIssues([leg('ORD', 'ICN', '2027-01-08'), leg('ICN', 'CAN', '2027-01-13'), leg('CAN', 'HKG', '2027-01-18'), leg('HKG', 'ORD', '2027-01-24')], TODAY);
  assert.deepEqual(ok, {block: [], warn: []}, 'the example trip has no issues');

  const sameDay = C.tripIssues([leg('ORD', 'ICN', '2027-01-08'), leg('ICN', 'GMP', '2027-01-08')], TODAY);
  assert.equal(sameDay.block.length, 0, 'two legs on the same day are fine');

  const today = C.tripIssues([leg('ORD', 'ICN', TODAY)], TODAY);
  assert.equal(today.block.length, 0, 'flying today is fine');

  const past = C.tripIssues([leg('ORD', 'ICN', '2025-03-08')], TODAY);
  assert.equal(past.block.length, 1, 'a date that has passed blocks the search');
  assert.match(past.block[0], /Leg 1 \(ORD → ICN\) is on Sat, Mar 8, 2025, which has passed/);

  const order = C.tripIssues([leg('ORD', 'ICN', '2027-01-08'), leg('ICN', 'HKG', '2027-01-05')], TODAY);
  assert.equal(order.block.length, 1, 'legs out of date order block the search');
  assert.match(order.block[0], /Leg 2 .* is before leg 1/);

  const same = C.tripIssues([leg('ORD', 'ORD', '2027-01-08')], TODAY);
  assert.match(same.block[0], /starts and ends at the same airport/);

  // An incomplete leg is left out (warning), and order is checked between the legs that remain.
  const gap = C.tripIssues([leg('ORD', 'ICN', '2027-01-08'), leg('ICN', '', '2027-01-10'), leg('ICN', 'HKG', '2027-01-12')], TODAY);
  assert.deepEqual(gap.block, [], 'incomplete leg does not block');
  assert.deepEqual(gap.warn, ['Leg 2 is left out: it needs two 3-letter airport codes and a date.']);

  const blank = C.tripIssues([leg('ORD', 'ICN', '2027-01-08'), leg('', '', '')], TODAY);
  assert.deepEqual(blank, {block: [], warn: []}, 'a fully blank row is ignored quietly');

  assert.deepEqual(C.tripIssues(undefined, TODAY), {block: [], warn: []}, 'no legs, no crash');
  assert.match(C.today(new Date(2026, 11, 2, 23, 30)), /^2026-12-02$/, 'today() uses the local date');
}

// ---- Duffel test tokens never count as a live source ----
{
  const t = normEnv({DUFFEL_TOKEN: 'duffel_test_abc', SERPAPI_KEY: 'k'});
  assert.equal(t.DUFFEL_TOKEN, undefined, 'test token is dropped');
  assert.equal(t.DUFFEL_TEST_IGNORED, true);
  assert.equal(t.SERPAPI_KEY, 'k', 'other keys untouched');

  const alias = normEnv({Duffel_Token: '  duffel_test_xyz '});
  assert.equal(alias.DUFFEL_TOKEN, undefined, 'test token under another key name is dropped too');

  const live = normEnv({DUFFEL_TOKEN: 'duffel_live_abc'});
  assert.equal(live.DUFFEL_TOKEN, 'duffel_live_abc', 'live token kept');
  assert.equal(live.DUFFEL_TEST_IGNORED, undefined);

  const s1 = await status({env: {DUFFEL_TOKEN: 'duffel_test_abc'}}).json();
  assert.equal(s1.flights.duffel, false, 'status: Duffel off with a test token');
  assert.equal(s1.duffelTestTokenIgnored, true, 'status says the test token was ignored');
  const s2 = await status({env: {DUFFEL_TOKEN: 'duffel_live_abc'}}).json();
  assert.equal(s2.flights.duffel, true);
  assert.equal('duffelTestTokenIgnored' in s2, false, 'status shape unchanged without a test token');
}

console.log('all guard checks passed');
