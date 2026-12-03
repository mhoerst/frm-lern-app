// Mock-Prüfung: Auswertung je Bereich und Thema, Schwächen-Analyse und Anbindung an die Wiederholung (SM-2).
import { schedule, newCardState, AGAIN, isDue } from './srs.js';

/** Wertet eine Prüfung aus. answers: {frageId: Optionsindex}; QBY: Fragen nach ID. */
export function analyzeMock(qids, answers, QBY) {
  const byArea = {}, byTopic = {};
  let correct = 0, unanswered = 0;
  for (const id of qids) {
    const q = QBY[id];
    const given = answers[id];
    const ok = given === q.answer;
    if (given === undefined) unanswered++;
    if (ok) correct++;
    const a = (byArea[q.area] ||= { n: 0, ok: 0 }); a.n++; if (ok) a.ok++;
    const t = (byTopic[q.topic] ||= { n: 0, ok: 0, area: q.area }); t.n++; if (ok) t.ok++;
  }
  return { n: qids.length, correct, unanswered, byArea, byTopic };
}

/** Schwache Themen: Trefferquote unter der Schwelle bei mindestens minN Fragen. Schwächste zuerst. */
export function weakTopics(byTopic, { minN = 2, threshold = 0.7 } = {}) {
  return Object.entries(byTopic)
    .filter(([, x]) => x.n >= minN && x.ok / x.n < threshold)
    .map(([topic, x]) => ({ topic, area: x.area, n: x.n, ok: x.ok, acc: x.ok / x.n }))
    .sort((a, b) => a.acc - b.acc || b.n - a.n || a.topic.localeCompare(b.topic, 'en', { numeric: true }));
}

/** Wie viele Karten je schwachem Thema vorgezogen werden: schwächer = mehr. */
export const boostCount = (acc) => (acc < 0.5 ? 8 : acc < 0.6 ? 6 : 4);

/**
 * Speist die Schwächen in die Spaced Repetition ein (reine Funktion, ändert nichts am Eingang).
 * - bekannte Karten des Themas, die noch nicht fällig sind: sofort fällig, Ease −0,1, Intervall halbiert
 * - neue Karten des Themas: starten im Lernmodus (wie nach „Nochmal“) und erscheinen in der Fällig-Liste
 * Gesamtdeckel cap (Standard 30), damit der Tag nicht überläuft.
 */
export function planBoost(cards, reviews, weak, now = Date.now(), { cap = 30 } = {}) {
  const updates = {}; const byTopic = {}; let total = 0;
  for (const w of weak) {
    const want = boostCount(w.acc); let got = 0;
    const pool = cards.filter((c) => c.topic === w.topic);
    const known = pool.filter((c) => reviews[c.id] && reviews[c.id].state === 'review' && !isDue(reviews[c.id], now));
    const fresh = pool.filter((c) => !reviews[c.id] || reviews[c.id].state === 'new');
    for (const c of [...known, ...fresh]) {
      if (got >= want || total >= cap) break;
      const st = reviews[c.id];
      if (st && st.state === 'review') updates[c.id] = { ...st, due: now, ease: Math.max(1.3, Math.round((st.ease - 0.1) * 100) / 100), interval: Math.max(1, Math.round(st.interval / 2)) };
      else updates[c.id] = schedule(st || newCardState(), AGAIN, now);
      got++; total++;
    }
    if (got) byTopic[w.topic] = got;
  }
  return { updates, count: total, byTopic };
}

/** Restzeit in Sekunden anhand des gespeicherten Startzeitpunkts (läuft auch weiter, wenn die App geschlossen war). */
export const remainingSec = (m, now = Date.now()) => Math.max(0, m.duration - Math.floor((now - m.start) / 1000));
