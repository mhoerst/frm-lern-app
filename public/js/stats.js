// Auswertungen: Trefferquoten, gewichtete Genauigkeit, Streak, schwächste Themen.
import { AREAS, UNITS } from './curriculum.js';
import { addDays } from './plan.js';

export function accuracyBy(attempts, key) {
  const m = {};
  for (const a of attempts) {
    const k = a[key];
    const x = (m[k] ||= { n: 0, ok: 0 });
    x.n++;
    if (a.ok) x.ok++;
  }
  for (const k in m) m[k].acc = m[k].ok / m[k].n;
  return m;
}

/** Genauigkeit je Bereich, gewichtet mit den GARP-Gewichten (nur Bereiche mit Versuchen, renormiert). */
export function weightedAccuracy(attempts, areas = AREAS) {
  const by = accuracyBy(attempts, 'area');
  let wsum = 0, acc = 0, covered = 0;
  for (const a of areas) {
    if (by[a.id]?.n) { wsum += a.weight; acc += a.weight * by[a.id].acc; covered += a.weight; }
  }
  return { value: wsum ? acc / wsum : null, coverage: covered, byArea: by };
}

/** Lernserie: aufeinanderfolgende Tage mit Aktivität bis heute (heute darf noch offen sein). */
export function streak(days, today) {
  const set = new Set(days);
  let d = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

/**
 * Schwächste Themen: kombiniert Quiz-Trefferquote (Gewicht 1) und Karteikarten-Erfolgsquote (Gewicht 0,5).
 * Nur Themen mit mindestens minN gewichteten Beobachtungen.
 */
export function weakestTopics(attempts, reviewLog, { units = UNITS, minN = 3, limit = 5 } = {}) {
  const m = {};
  for (const a of attempts) { const x = (m[a.topic] ||= { n: 0, ok: 0, qn: 0, qok: 0, cn: 0, cok: 0 }); x.n += 1; x.qn++; if (a.ok) { x.ok += 1; x.qok++; } }
  for (const r of reviewLog) { const x = (m[r.topic] ||= { n: 0, ok: 0, qn: 0, qok: 0, cn: 0, cok: 0 }); x.n += 0.5; x.cn++; if (r.r > 1) { x.ok += 0.5; x.cok++; } }
  const title = Object.fromEntries(units.map((u) => [u.id, u]));
  return Object.entries(m)
    .filter(([t, x]) => title[t] && x.n >= minN)
    .map(([t, x]) => ({ topic: t, area: title[t].area, title: title[t].title, score: x.ok / x.n, quiz: x.qn ? x.qok / x.qn : null, cards: x.cn ? x.cok / x.cn : null, n: x.qn + x.cn }))
    .sort((a, b) => a.score - b.score || b.n - a.n)
    .slice(0, limit);
}

/** Mock-Auswahl: Fragen proportional zu den GARP-Gewichten ziehen (Largest-Remainder). */
export function allocateByWeight(total, areas = AREAS) {
  const raw = areas.map((a) => ({ id: a.id, x: total * a.weight }));
  const out = Object.fromEntries(raw.map((r) => [r.id, Math.floor(r.x)]));
  let rest = total - Object.values(out).reduce((a, b) => a + b, 0);
  raw.sort((a, b) => (b.x % 1) - (a.x % 1));
  for (const r of raw) { if (rest-- <= 0) break; out[r.id]++; }
  return out;
}

export function shuffle(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
