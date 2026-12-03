import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateReadiness, selectMocks, areaPosteriors, seenShare, betaSample, mulberry32, normCdf, GARP_COUNTS, DEFAULTS } from '../public/js/readiness.js';
import { normalizeState } from '../public/js/store.js';

const DAY = 864e5;
const NOW = Date.UTC(2027, 2, 1);
function mock(acc, { daysAgo = 1, id, n = 100, seen } = {}) {
  const byArea = {}; let correct = 0;
  for (const [a, w] of Object.entries(GARP_COUNTS)) {
    const k = Math.round((n * w) / 100); const ok = Math.round(k * (typeof acc === 'object' ? acc[a] : acc));
    byArea[a] = { n: k, ok }; correct += ok;
  }
  return { ts: NOW - daysAgo * DAY, n, correct, byArea, ...(id ? { mockId: id, title: id } : {}), ...(seen != null ? { seen } : {}) };
}

test('Prüfungsreife: ohne Mocks keine Schätzung', () => {
  const r = estimateReadiness([], { now: NOW });
  assert.equal(r.status, 'none');
  assert.equal(r.pPass, undefined);
  assert.equal(estimateReadiness(undefined, { now: NOW }).status, 'none');
});

test('Prüfungsreife: mehr Treffer ⇒ höhere Bestehens-Wahrscheinlichkeit (monoton)', () => {
  let prev = -1;
  for (const acc of [0.4, 0.5, 0.6, 0.65, 0.7, 0.75, 0.8, 0.9]) {
    const r = estimateReadiness([mock(acc, { id: 'm1', daysAgo: 3 }), mock(acc, { id: 'x1' })], { now: NOW });
    assert.ok(r.pPass >= prev, `${acc}: ${r.pPass} < ${prev}`);
    assert.ok(r.pPass >= 0 && r.pPass <= 1);
    prev = r.pPass;
  }
  assert.ok(estimateReadiness([mock(0.45, { id: 'm1' })], { now: NOW }).pPass < 0.1);
  assert.ok(estimateReadiness([mock(0.85, { id: 'm1' }), mock(0.85, { id: 'm2' })], { now: NOW }).pPass > 0.9);
});

test('Prüfungsreife: ehrliche Unsicherheit – nie 0/100 % bei Grenzfall, Intervall enthält Punktschätzung', () => {
  const r = estimateReadiness([mock(0.66, { id: 'm1' }), mock(0.66, { id: 'm2' })], { now: NOW });
  assert.ok(r.pPass > 0.2 && r.pPass < 0.8, String(r.pPass));
  assert.ok(r.pBand[0] < r.pPass && r.pPass < r.pBand[1]);
  assert.ok(r.pBand[1] - r.pBand[0] > 0.3, 'Bandbreite im Grenzfall muss breit sein');
  assert.ok(r.score.p10 < r.score.p50 && r.score.p50 < r.score.p90);
  for (const a of Object.keys(GARP_COUNTS)) assert.ok(r.areas[a].lo <= r.areas[a].mean && r.areas[a].mean <= r.areas[a].hi);
});

test('Prüfungsreife: mehr Daten ⇒ schmaleres Bereichs-Intervall, Status low → ok', () => {
  const one = estimateReadiness([mock(0.7, { id: 'm1' })], { now: NOW });
  const many = estimateReadiness(['m1', 'm2', 'm3', 'm4', 'x1', 'x2'].map((id, i) => mock(0.7, { id, daysAgo: i + 1 })), { now: NOW });
  assert.equal(one.status, 'low'); assert.equal(many.status, 'ok');
  const w = (r) => r.areas.VRM.hi - r.areas.VRM.lo;
  assert.ok(w(many) < w(one) * 0.7, `${w(many)} vs ${w(one)}`);
  assert.ok(many.pBand[1] - many.pBand[0] <= one.pBand[1] - one.pBand[0] + 1e-9);
});

test('Prüfungsreife: Wiederholungen fester Mocks und kurze Zufalls-Mocks zählen nicht', () => {
  const ms = [mock(0.6, { id: 'm1', daysAgo: 10 }), mock(0.95, { id: 'm1', daysAgo: 2 }), mock(0.9, { n: 10, daysAgo: 1 }), mock(0.7, { n: 50, daysAgo: 1 })];
  const { used, excluded } = selectMocks(ms);
  assert.equal(used.length, 2);
  assert.deepEqual(excluded.map((x) => x.reason).sort(), ['Wiederholung', 'unter 20 Fragen']);
  const r = estimateReadiness(ms, { now: NOW });
  assert.equal(r.used.length, 2);
  assert.ok(r.areas.FMP.mean < 0.75, 'die geschönte Wiederholung darf nicht einfließen');
});

test('Prüfungsreife: deterministisch, Hebel am größten bei hohem Gewicht', () => {
  const ms = [mock(0.65, { id: 'm1' }), mock(0.65, { id: 'm2' })];
  const a = estimateReadiness(ms, { now: NOW }); const b = estimateReadiness(ms, { now: NOW });
  assert.equal(a.pPass, b.pPass);
  assert.ok(['FMP', 'VRM'].includes(a.lever[0].area));
  assert.ok(a.lever.every((l) => l.gain >= -0.01));
  // schwacher Bereich mit hohem Gewicht hat größeren Hebel als starker Bereich mit kleinem Gewicht
  const skew = estimateReadiness([mock({ FRM: 0.9, QA: 0.9, FMP: 0.55, VRM: 0.7 }, { id: 'm1' }), mock({ FRM: 0.9, QA: 0.9, FMP: 0.55, VRM: 0.7 }, { id: 'm2' })], { now: NOW });
  assert.ok(skew.lever.find((l) => l.area === 'FMP').gain > skew.lever.find((l) => l.area === 'QA').gain);
});

test('Prüfungsreife: ältere und bekannte Fragen wiegen weniger', () => {
  const old = areaPosteriors([mock(0.5, { id: 'm1', daysAgo: 90 }), mock(0.8, { id: 'm2', daysAgo: 0 })], NOW);
  assert.ok(old.VRM.mean > 0.68, String(old.VRM.mean));
  const seen = areaPosteriors([mock(0.9, { id: 'm1', seen: 1 }), mock(0.6, { id: 'x1', seen: 0 })], NOW);
  assert.ok(seen.VRM.mean < 0.75, String(seen.VRM.mean));
  assert.equal(seenShare(['a', 'b', 'c', 'd'], [{ q: 'a', ts: 1 }, { q: 'b', ts: 5, m: 'mock' }, { q: 'c', ts: 99 }], 10), 0.25);
  assert.equal(seenShare([], [], 0), 0);
});

test('Prüfungsreife: Annahmen ändern das Ergebnis in die erwartete Richtung', () => {
  const ms = [mock(0.68, { id: 'm1' }), mock(0.68, { id: 'm2' })];
  const base = estimateReadiness(ms, { now: NOW }).pPass;
  assert.ok(estimateReadiness(ms, { now: NOW, threshold: { mean: 0.7 } }).pPass < base);
  assert.ok(estimateReadiness(ms, { now: NOW, transfer: { mean: 0 } }).pPass > base);
  assert.equal(DEFAULTS.threshold.mean, 0.63);
});

test('Zufallsbausteine: Beta-Mittelwert, Normal-CDF', () => {
  const rng = mulberry32(7); let s = 0; const N = 20000;
  for (let i = 0; i < N; i++) s += betaSample(rng, 14, 6);
  assert.ok(Math.abs(s / N - 0.7) < 0.005, String(s / N));
  assert.ok(Math.abs(normCdf(1.959964) - 0.975) < 1e-6);
  assert.ok(Math.abs(normCdf(-1) - 0.158655) < 1e-6);
  let small = 0; for (let i = 0; i < N; i++) small += betaSample(rng, 0.5, 0.5);
  assert.ok(Math.abs(small / N - 0.5) < 0.01);
});

test('Store: laufender Mock und Mock-Historie mit seen bleiben beim Laden erhalten', () => {
  const raw = { mocks: [{ ts: 1, n: 100, correct: 70, byArea: {}, mockId: 'x1', seen: 0 }], activeMock: { id: 'x2', qs: ['m_1'], answers: { m_1: 2 }, flags: {}, start: 5, duration: 14400 } };
  const s = normalizeState(raw);
  assert.equal(s.mocks[0].mockId, 'x1'); assert.equal(s.activeMock.id, 'x2'); assert.equal(s.activeMock.answers.m_1, 2);
  assert.equal(normalizeState({ activeMock: { id: 'x' } }).activeMock, null);
});
