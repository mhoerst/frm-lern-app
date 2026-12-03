import test from 'node:test';
import assert from 'node:assert/strict';
import { schedule, newCardState, previewIntervals, buildQueue, isDue, deckStats, formatInterval, AGAIN, HARD, GOOD, EASY, MIN, DAY, MIN_EASE, MAX_INTERVAL } from '../public/js/srs.js';

const T0 = Date.UTC(2026, 11, 3, 9, 0, 0);

test('neue Karte: Gut durchläuft Lernschritte 1 min → 10 min → 1 Tag', () => {
  let s = schedule(newCardState(), GOOD, T0);
  assert.equal(s.state, 'learning');
  assert.equal(s.due - T0, 10 * MIN);
  s = schedule(s, GOOD, T0 + 10 * MIN);
  assert.equal(s.state, 'review');
  assert.equal(s.interval, 1);
  assert.equal(s.due, T0 + 10 * MIN + DAY);
});

test('neue Karte: Nochmal → 1 min, Leicht → sofort 4 Tage', () => {
  const a = schedule(newCardState(), AGAIN, T0);
  assert.equal(a.state, 'learning');
  assert.equal(a.due - T0, MIN);
  const e = schedule(newCardState(), EASY, T0);
  assert.equal(e.state, 'review');
  assert.equal(e.interval, 4);
});

test('Review: Gut multipliziert mit Ease, Leicht erhöht Ease, Schwer senkt sie', () => {
  const base = { ...newCardState(), state: 'review', interval: 10, ease: 2.5, reps: 5 };
  assert.equal(schedule(base, GOOD, T0).interval, 25);
  const easy = schedule(base, EASY, T0);
  assert.equal(easy.interval, Math.round(10 * 2.5 * 1.3));
  assert.equal(easy.ease, 2.65);
  const hard = schedule(base, HARD, T0);
  assert.equal(hard.interval, 12);
  assert.equal(hard.ease, 2.35);
});

test('Intervalle sind monoton: Nochmal < Schwer < Gut < Leicht', () => {
  for (const ivl of [1, 3, 10, 40]) {
    const st = { ...newCardState(), state: 'review', interval: ivl, ease: 2.3 };
    const p = previewIntervals(st, T0);
    assert.ok(p[AGAIN] < p[HARD] && p[HARD] < p[GOOD] && p[GOOD] <= p[EASY], JSON.stringify({ ivl, p }));
  }
});

test('Lapse: Ease sinkt, Relearning 10 min, danach Rückkehr mit reduziertem Intervall', () => {
  const st = { ...newCardState(), state: 'review', interval: 20, ease: 2.5 };
  const l = schedule(st, AGAIN, T0);
  assert.equal(l.state, 'relearning');
  assert.equal(l.lapses, 1);
  assert.equal(l.ease, 2.3);
  assert.equal(l.due - T0, 10 * MIN);
  const back = schedule(l, GOOD, T0 + 10 * MIN);
  assert.equal(back.state, 'review');
  assert.equal(back.interval, 6);
});

test('Ease fällt nie unter Minimum, Intervall nie über Maximum', () => {
  let st = { ...newCardState(), state: 'review', interval: 5, ease: 1.35 };
  for (let i = 0; i < 5; i++) st = schedule({ ...st, state: 'review' }, AGAIN, T0);
  assert.equal(st.ease, MIN_EASE);
  let big = { ...newCardState(), state: 'review', interval: 300, ease: 3 };
  big = schedule(big, EASY, T0);
  assert.equal(big.interval, MAX_INTERVAL);
});

test('schedule ist rein (verändert Eingabe nicht) und validiert Bewertung', () => {
  const st = newCardState();
  const copy = { ...st };
  schedule(st, GOOD, T0);
  assert.deepEqual(st, copy);
  assert.throws(() => schedule(st, 7, T0));
});

test('Simulation: immer "Gut" führt zu wachsenden Abständen', () => {
  let s = newCardState(), now = T0; const ivls = [];
  for (let i = 0; i < 8; i++) { s = schedule(s, GOOD, now); now = s.due; if (s.state === 'review') ivls.push(s.interval); }
  for (let i = 1; i < ivls.length; i++) assert.ok(ivls[i] > ivls[i - 1]);
  assert.deepEqual(ivls.slice(0, 4), [1, 3, 8, 20]);
});

test('Warteschlange: Lernkarten zuerst, dann fällige Reviews, dann neue bis zum Limit', () => {
  const cards = Array.from({ length: 10 }, (_, i) => ({ id: 'c' + i, area: 'QA', topic: 'qa1' }));
  const reviews = {
    c0: { ...newCardState(), state: 'review', interval: 3, due: T0 - DAY },
    c1: { ...newCardState(), state: 'learning', due: T0 + MIN },
    c2: { ...newCardState(), state: 'review', interval: 3, due: T0 + 5 * DAY },
  };
  const q = buildQueue(cards, reviews, { now: T0, newLimit: 3, newSeenToday: 1 });
  assert.deepEqual(q.due.map((c) => c.id), ['c1', 'c0']);
  assert.equal(q.fresh.length, 2);
  assert.equal(q.totalNew, 7);
  assert.equal(q.queue.length, 4);
  assert.equal(isDue(reviews.c2, T0), false);
  const filtered = buildQueue(cards, reviews, { now: T0, filter: (c) => c.id === 'c0' });
  assert.deepEqual(filtered.queue.map((c) => c.id), ['c0']);
});

test('deckStats und formatInterval', () => {
  const cards = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const reviews = { a: { ...newCardState(), state: 'review', interval: 30, due: T0 + 30 * DAY }, b: { ...newCardState(), state: 'review', interval: 2, due: T0 - 1 } };
  assert.deepEqual(deckStats(cards, reviews, T0), { total: 3, new: 1, learning: 0, young: 1, mature: 1, due: 1 });
  assert.equal(formatInterval(10 * MIN), '10 min');
  assert.equal(formatInterval(3 * DAY), '3 T');
});
