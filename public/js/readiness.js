// Prüfungsreife: Schätzung der Bestehenswahrscheinlichkeit aus Mock-Ergebnissen – mit ehrlicher Unsicherheit.
// Reine Funktionen (kein DOM, kein Speicher), deterministisch über einen festen Zufalls-Seed.
//
// Modell (bewusst einfach und offen gelegt):
// 1. Datenbasis: nur Mock-Prüfungen. Feste Mocks zählen nur beim ERSTEN Versuch (Wiederholungen sind durch
//    Erinnerung geschönt). Zufalls-Mocks zählen ab 20 Fragen. Ältere Mocks wiegen weniger (Halbwertszeit 45 Tage).
//    Fragen, die vor dem Mock schon im Quiz geübt wurden, zählen nur halb (Anteil "seen").
// 2. Je Bereich eine Beta-Verteilung für die wahre Trefferquote (Prior Beta(1,1) = keine Vorannahme).
// 3. Übertragung auf das echte Examen: eigene Fragen sind nicht GARP-Fragen. Abschlag δ ~ N(−3 pp; 5 pp).
// 4. Examen: 100 Fragen nach GARP-Gewichten (20/20/30/30), Ergebnis binomial je Bereich.
// 5. Bestehensgrenze unbekannt (GARP veröffentlicht sie nicht): T ~ N(63 %; 4 pp), begrenzt auf 50–80 %.
// Ergebnis: P(Bestehen), Bandbreite dieser Wahrscheinlichkeit (10.–90. Perzentil der bedingten Bestehens-
// wahrscheinlichkeit über die Parameter-Unsicherheit), Score-Prognose und Hebel je Bereich.

export const GARP_COUNTS = { FRM: 20, QA: 20, FMP: 30, VRM: 30 };
export const DEFAULTS = Object.freeze({
  halfLifeDays: 45,
  minQuestions: 20,
  seenPenalty: 0.5,
  transfer: { mean: -0.03, sd: 0.05 },
  threshold: { mean: 0.63, sd: 0.04, min: 0.5, max: 0.8 },
  draws: 4000,
  seed: 20270501,
  lift: 0.05,
});

// ---------- Zufall ----------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function normal(rng) {
  let u = 0; while (u === 0) u = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
}
/** Gamma(k, 1) nach Marsaglia-Tsang (k > 0). */
export function gamma(rng, k) {
  if (k < 1) return gamma(rng, k + 1) * Math.pow(rng() || 1e-12, 1 / k);
  const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
  for (;;) {
    let x, v;
    do { x = normal(rng); v = 1 + c * x; } while (v <= 0);
    v = v * v * v; const u = rng();
    if (u < 1 - 0.0331 * x ** 4 || Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
  }
}
export function betaSample(rng, a, b) { const x = gamma(rng, a), y = gamma(rng, b); return x / (x + y); }
function binomial(rng, n, p) { let k = 0; for (let i = 0; i < n; i++) if (rng() < p) k++; return k; }

/** Standardnormal-Verteilungsfunktion (Abramowitz-Stegun 7.1.26, Fehler < 1,5e-7). */
export function normCdf(x) {
  const t = 1 / (1 + 0.3275911 * Math.abs(x) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(x * x) / 2);
  return x >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}
export function quantile(sorted, q) {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

// ---------- Datenbasis ----------
/** Welche Mocks zählen? Gibt { used, excluded: [{ mock, reason }] } zurück (chronologisch). */
export function selectMocks(mocks, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const seenFixed = new Set(); const used = []; const excluded = [];
  for (const m of [...(mocks || [])].filter((x) => x && x.n > 0 && x.byArea).sort((a, b) => a.ts - b.ts)) {
    if (m.mockId) {
      if (seenFixed.has(m.mockId)) { excluded.push({ mock: m, reason: 'Wiederholung' }); continue; }
      seenFixed.add(m.mockId);
    } else if (m.n < o.minQuestions) { excluded.push({ mock: m, reason: `unter ${o.minQuestions} Fragen` }); continue; }
    used.push(m);
  }
  return { used, excluded };
}

/** Beta-Parameter je Bereich aus den gewichteten Mock-Ergebnissen. */
export function areaPosteriors(used, now = Date.now(), opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const out = {};
  for (const a of Object.keys(GARP_COUNTS)) out[a] = { a: 1, b: 1, n: 0, ok: 0, effN: 0 };
  for (const m of used) {
    const ageDays = Math.max(0, (now - m.ts) / 864e5);
    const w = Math.pow(0.5, ageDays / o.halfLifeDays) * (1 - o.seenPenalty * clamp(m.seen || 0, 0, 1));
    for (const [a, x] of Object.entries(m.byArea)) {
      if (!out[a] || !x || !x.n) continue;
      out[a].a += w * x.ok; out[a].b += w * (x.n - x.ok); out[a].n += x.n; out[a].ok += x.ok; out[a].effN += w * x.n;
    }
  }
  for (const p of Object.values(out)) p.mean = p.a / (p.a + p.b);
  return out;
}

function simulate(post, o, shift = {}) {
  const rng = mulberry32(o.seed);
  const areas = Object.keys(GARP_COUNTS); const total = areas.reduce((s, a) => s + GARP_COUNTS[a], 0);
  const scores = new Float64Array(o.draws); const cond = new Float64Array(o.draws); const draws = {};
  for (const a of areas) draws[a] = new Float64Array(o.draws);
  let pass = 0; const passAt = { 0.6: 0, 0.65: 0, 0.7: 0 };
  for (let i = 0; i < o.draws; i++) {
    const delta = o.transfer.mean + o.transfer.sd * normal(rng);
    const T = clamp(o.threshold.mean + o.threshold.sd * normal(rng), o.threshold.min, o.threshold.max);
    let k = 0, mu = 0, v = 0;
    for (const a of areas) {
      const p = betaSample(rng, post[a].a, post[a].b); draws[a][i] = p;
      const q = clamp(p + delta + (shift[a] || 0), 0.01, 0.99); const n = GARP_COUNTS[a];
      k += binomial(rng, n, q); mu += n * q; v += n * q * (1 - q);
    }
    const s = k / total; scores[i] = s;
    if (s >= T - 1e-12) pass++;
    for (const t of Object.keys(passAt)) if (s >= Number(t) - 1e-12) passAt[t]++;
    // bedingte Bestehenswahrscheinlichkeit gegeben (p, δ, T): Normal-Näherung mit Stetigkeitskorrektur
    cond[i] = 1 - normCdf((T * total - 0.5 - mu) / Math.sqrt(Math.max(v, 1e-9)));
  }
  return { pass: pass / o.draws, scores, cond, draws, passAt: Object.fromEntries(Object.entries(passAt).map(([t, c]) => [t, c / o.draws])) };
}

/**
 * Hauptfunktion. mocks: Einträge aus S.mocks ({ ts, n, correct, byArea, mockId?, seen? }).
 * Ergebnis: { status: 'none'|'low'|'ok', pPass, pBand, score, scenarios, areas, used, excluded, lever }.
 */
export function estimateReadiness(mocks, { now = Date.now(), ...opts } = {}) {
  const o = { ...DEFAULTS, ...opts, transfer: { ...DEFAULTS.transfer, ...(opts.transfer || {}) }, threshold: { ...DEFAULTS.threshold, ...(opts.threshold || {}) } };
  const { used, excluded } = selectMocks(mocks, o);
  const totalQ = used.reduce((s, m) => s + m.n, 0);
  if (!used.length) return { status: 'none', used, excluded, totalQ: 0, assumptions: o };
  const post = areaPosteriors(used, now, o);
  const base = simulate(post, o);
  const sorted = Array.from(base.scores).sort((x, y) => x - y);
  const condSorted = Array.from(base.cond).sort((x, y) => x - y);
  const areas = {};
  for (const a of Object.keys(GARP_COUNTS)) {
    const d = Array.from(base.draws[a]).sort((x, y) => x - y);
    areas[a] = { n: post[a].n, ok: post[a].ok, effN: post[a].effN, mean: post[a].mean, lo: quantile(d, 0.1), hi: quantile(d, 0.9), weight: GARP_COUNTS[a] / 100 };
  }
  // Hebel: um wie viel steigt P(Bestehen), wenn ein Bereich um o.lift besser wird? (gleiche Zufallszahlen)
  const lever = Object.keys(GARP_COUNTS).map((a) => ({ area: a, gain: simulate(post, o, { [a]: o.lift }).pass - base.pass }))
    .sort((x, y) => y.gain - x.gain);
  const status = used.length >= 2 && totalQ >= 150 ? 'ok' : 'low';
  return {
    status, used, excluded, totalQ,
    pPass: base.pass,
    pBand: [quantile(condSorted, 0.1), quantile(condSorted, 0.9)],
    score: { mean: sorted.reduce((s, x) => s + x, 0) / sorted.length, p10: quantile(sorted, 0.1), p50: quantile(sorted, 0.5), p90: quantile(sorted, 0.9) },
    scenarios: base.passAt,
    areas, lever, assumptions: o,
  };
}

/** Anteil der Mock-Fragen, die vor Beginn schon im Quiz beantwortet wurden (0..1). */
export function seenShare(qids, attempts, start) {
  if (!qids || !qids.length) return 0;
  const before = new Set((attempts || []).filter((x) => x.ts < start && x.m !== 'mock').map((x) => x.q));
  return qids.filter((id) => before.has(id)).length / qids.length;
}
