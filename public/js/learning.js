// Lernwissenschaftliche Bausteine (rein funktional, ohne DOM): Interleaving, Kalibrierung, Abend-Wiederholung.
// Bewusst nur Verfahren mit belastbarer Evidenz (Abrufübung, Verteilung, Interleaving, Vorab-Test mit Feedback, Selbsteinschätzung).

export const CONF = [
  { id: 's', label: 'Sicher', expected: 0.9 },
  { id: 'u', label: 'Unsicher', expected: 0.6 },
  { id: 'g', label: 'Geraten', expected: 0.3 },
];
export const CONF_BY_ID = Object.fromEntries(CONF.map((c) => [c.id, c]));

/** Reihenfolge so mischen, dass möglichst nie zwei Fragen desselben Themas direkt aufeinander folgen (Round-Robin über Themen). */
export function interleave(items, rnd = Math.random, key = (x) => x.topic) {
  const groups = new Map();
  for (const it of items) { const k = key(it); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); }
  const lists = [...groups.values()].map((l) => shuffleCopy(l, rnd));
  const out = [];
  let last = null;
  while (lists.some((l) => l.length)) {
    const cand = lists.filter((l) => l.length && key(l[0]) !== last);
    const pool = cand.length ? cand : lists.filter((l) => l.length);
    // größte Restliste zuerst, Zufall bei Gleichstand: vermeidet Wiederholungen am Ende
    const max = Math.max(...pool.map((l) => l.length));
    const best = pool.filter((l) => l.length === max);
    const pick = best[Math.floor(rnd() * best.length)];
    const it = pick.shift(); out.push(it); last = key(it);
  }
  return out;
}
function shuffleCopy(arr, rnd) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/** Anzahl direkt aufeinanderfolgender gleicher Themen (Kontrollgröße für Tests). */
export function adjacentSame(items, key = (x) => x.topic) { let n = 0; for (let i = 1; i < items.length; i++) if (key(items[i]) === key(items[i - 1])) n++; return n; }

/** Kalibrierung: Trefferquote je angegebener Sicherheit. Einträge ohne conf werden ignoriert. */
export function calibration(attempts) {
  const rows = CONF.map((c) => ({ ...c, n: 0, ok: 0, acc: null, gap: null }));
  for (const a of attempts) {
    const r = rows.find((x) => x.id === a.conf);
    if (!r) continue;
    r.n++; if (a.ok) r.ok++;
  }
  for (const r of rows) if (r.n) { r.acc = r.ok / r.n; r.gap = r.acc - r.expected; }
  const total = rows.reduce((s, r) => s + r.n, 0);
  // Brier-Score mit den Erwartungswerten der Stufen (0 = perfekt, 0,25 = Zufallsniveau bei 50 %)
  const brier = total ? rows.reduce((s, r) => s + (r.n ? (r.ok * (1 - r.expected) ** 2 + (r.n - r.ok) * r.expected ** 2) : 0), 0) / total : null;
  const sure = rows[0];
  let verdict = null;
  if (total >= 15) {
    if (sure.n >= 5 && sure.gap < -0.1) verdict = 'overconfident';
    else if (rows[2].n >= 5 && rows[2].gap > 0.2) verdict = 'underconfident';
    else verdict = 'calibrated';
  }
  return { rows, total, brier, verdict };
}

/** Datum (lokal, YYYY-MM-DD) eines Zeitstempels. */
export function dayOf(ts) { const d = new Date(ts); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; }

/** Heutige Fehler: Fragen, deren letzte heutige Antwort falsch war; Karten, deren letzte heutige Bewertung „Nochmal“ war. */
export function todaysMisses(attempts, reviewLog, today, { maxQ = 10, maxC = 10, dayFn = dayOf } = {}) {
  const lastQ = new Map();
  for (const a of attempts) if (dayFn(a.ts) === today && a.m !== 'mock') lastQ.set(a.q, a);
  const lastC = new Map();
  for (const r of reviewLog) if (dayFn(r.ts) === today) lastC.set(r.c, r);
  const questions = [...lastQ.values()].filter((a) => !a.ok).map((a) => a.q).slice(0, maxQ);
  const cards = [...lastC.values()].filter((r) => r.r === 1).map((r) => r.c).slice(0, maxC);
  return { questions, cards };
}

/** Abendzeit (18–23 Uhr) für den Hinweis auf die Schlafwiederholung. */
export const isEvening = (d = new Date()) => d.getHours() >= 18;
