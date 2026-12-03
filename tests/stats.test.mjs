import test from 'node:test';
import assert from 'node:assert/strict';
import { weightedAccuracy, streak, weakestTopics, allocateByWeight, accuracyBy } from '../public/js/stats.js';

test('gewichtete Genauigkeit nutzt GARP-Gewichte', () => {
  const at = [
    { area: 'FRM', topic: 'frm1', ok: true }, { area: 'FRM', topic: 'frm1', ok: true },
    { area: 'VRM', topic: 'vrm1', ok: false }, { area: 'VRM', topic: 'vrm1', ok: true },
  ];
  const w = weightedAccuracy(at);
  // (0.2*1 + 0.3*0.5)/0.5 = 0.7
  assert.ok(Math.abs(w.value - 0.7) < 1e-9);
  assert.equal(w.coverage, 0.5);
  assert.equal(weightedAccuracy([]).value, null);
  assert.equal(accuracyBy(at, 'topic').vrm1.acc, 0.5);
});

test('Streak zählt aufeinanderfolgende Tage, heute darf offen sein', () => {
  assert.equal(streak(['2026-12-01', '2026-12-02', '2026-12-03'], '2026-12-03'), 3);
  assert.equal(streak(['2026-12-01', '2026-12-02'], '2026-12-03'), 2);
  assert.equal(streak(['2026-11-30', '2026-12-02', '2026-12-03'], '2026-12-03'), 2);
  assert.equal(streak(['2026-12-01'], '2026-12-03'), 0);
});

test('schwächste Themen sortiert, Mindestanzahl beachtet', () => {
  const at = [
    ...Array(4).fill({ area: 'QA', topic: 'qa3', ok: false }),
    ...Array(4).fill({ area: 'FMP', topic: 'fmp7', ok: true }),
    { area: 'VRM', topic: 'vrm8', ok: false },
  ];
  const log = [{ topic: 'fmp7', r: 1 }, { topic: 'fmp7', r: 3 }];
  const w = weakestTopics(at, log);
  assert.equal(w[0].topic, 'qa3');
  assert.ok(!w.some((x) => x.topic === 'vrm8'));
  assert.equal(w[1].cards, 0.5);
});

test('Mock-Verteilung nach Gewichten summiert exakt', () => {
  assert.deepEqual(allocateByWeight(100), { FRM: 20, QA: 20, FMP: 30, VRM: 30 });
  const a = allocateByWeight(25);
  assert.equal(Object.values(a).reduce((x, y) => x + y, 0), 25);
});

import { normalizeState, defaultState, exportJSON, importJSON } from '../public/js/store.js';
test('Store: Export/Import-Roundtrip und Normalisierung', () => {
  const s = defaultState('2026-12-03');
  s.done.frm1 = '2026-12-04';
  s.settings.weeklyHours = 12;
  const back = importJSON(exportJSON(s));
  assert.equal(back.done.frm1, '2026-12-04');
  assert.equal(back.settings.weeklyHours, 12);
  assert.throws(() => importJSON('{"foo":1}'));
  const n = normalizeState({ settings: { weeklyHours: -3, examDate: 'kaputt' }, reviews: [] }, '2026-12-03');
  assert.equal(n.settings.weeklyHours, 10);
  assert.equal(n.settings.examDate, '2027-05-08');
  assert.deepEqual(n.reviews, {});
});
