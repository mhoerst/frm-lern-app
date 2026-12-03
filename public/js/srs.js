// Spaced Repetition nach SM-2 (Anki-Variante) mit Lernschritten.
// Bewertungen: 1 = Nochmal, 2 = Schwer, 3 = Gut, 4 = Leicht
export const AGAIN = 1, HARD = 2, GOOD = 3, EASY = 4;
export const MIN = 60 * 1000;
export const DAY = 24 * 60 * MIN;
export const LEARNING_STEPS = [1 * MIN, 10 * MIN];
export const RELEARN_STEP = 10 * MIN;
export const START_EASE = 2.5;
export const MIN_EASE = 1.3;
export const MAX_INTERVAL = 365;
export const GRADUATING_INTERVAL = 1;
export const EASY_INTERVAL = 4;

export function newCardState() {
  return { state: 'new', ease: START_EASE, interval: 0, reps: 0, lapses: 0, step: 0, due: 0, last: 0 };
}

const clampIvl = (d) => Math.min(MAX_INTERVAL, Math.max(1, Math.round(d)));

/** Liefert den neuen Zustand nach einer Bewertung (reine Funktion). */
export function schedule(prev, rating, now = Date.now()) {
  if (![AGAIN, HARD, GOOD, EASY].includes(rating)) throw new Error('Ungültige Bewertung: ' + rating);
  const s = { ...newCardState(), ...(prev || {}) };
  s.reps += 1;
  s.last = now;

  if (s.state === 'new' || s.state === 'learning') {
    s.state = 'learning';
    if (rating === AGAIN) { s.step = 0; s.due = now + LEARNING_STEPS[0]; }
    else if (rating === HARD) { s.due = now + Math.round((LEARNING_STEPS[s.step] + (LEARNING_STEPS[s.step + 1] ?? LEARNING_STEPS[s.step])) / 2); }
    else if (rating === GOOD) {
      s.step += 1;
      if (s.step >= LEARNING_STEPS.length) return graduate(s, GRADUATING_INTERVAL, now);
      s.due = now + LEARNING_STEPS[s.step];
    } else return graduate(s, EASY_INTERVAL, now);
    return s;
  }

  if (s.state === 'relearning') {
    if (rating === AGAIN || rating === HARD) { s.due = now + RELEARN_STEP; return s; }
    return graduate(s, rating === EASY ? s.interval + 1 : s.interval, now);
  }

  // state === 'review'
  const ivl = s.interval;
  if (rating === AGAIN) {
    s.lapses += 1;
    s.ease = Math.max(MIN_EASE, round2(s.ease - 0.2));
    s.interval = clampIvl(ivl * 0.3);
    s.state = 'relearning';
    s.due = now + RELEARN_STEP;
    return s;
  }
  const hardIvl = clampIvl(Math.max(ivl + 1, ivl * 1.2));
  const goodIvl = clampIvl(Math.max(hardIvl + 1, ivl * s.ease));
  const easyIvl = clampIvl(Math.max(goodIvl + 1, ivl * s.ease * 1.3));
  if (rating === HARD) { s.ease = Math.max(MIN_EASE, round2(s.ease - 0.15)); s.interval = hardIvl; }
  else if (rating === GOOD) s.interval = goodIvl;
  else { s.interval = easyIvl; s.ease = round2(s.ease + 0.15); }
  s.due = now + s.interval * DAY;
  return s;
}

function graduate(s, days, now) {
  s.state = 'review';
  s.step = 0;
  s.interval = clampIvl(days);
  s.due = now + s.interval * DAY;
  return s;
}
const round2 = (x) => Math.round(x * 100) / 100;

/** Vorschau: Zeitabstand bis zur nächsten Fälligkeit je Bewertung (ms). */
export function previewIntervals(state, now = Date.now()) {
  const out = {};
  for (const r of [AGAIN, HARD, GOOD, EASY]) out[r] = schedule(state, r, now).due - now;
  return out;
}

export function formatInterval(ms) {
  if (ms < 60 * MIN) return `${Math.max(1, Math.round(ms / MIN))} min`;
  if (ms < DAY) return `${Math.round(ms / (60 * MIN))} h`;
  const d = Math.round(ms / DAY);
  if (d < 31) return `${d} T`;
  if (d < 365) return `${(d / 30).toFixed(d < 300 ? 1 : 0).replace('.', ',')} Mon`;
  return `${(d / 365).toFixed(1).replace('.', ',')} J`;
}

export function endOfDay(now) {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

export function isDue(state, now = Date.now()) {
  if (!state || state.state === 'new') return false;
  if (state.state === 'learning' || state.state === 'relearning') return state.due <= now + 20 * MIN;
  return state.due <= endOfDay(now);
}

/**
 * Lernwarteschlange: fällige Karten (Lernkarten zuerst, dann nach Fälligkeit), danach neue Karten bis zum Tageslimit.
 * cards: [{id, area, topic}], reviews: {id: state}
 */
export function buildQueue(cards, reviews, { now = Date.now(), newLimit = 15, newSeenToday = 0, filter = null } = {}) {
  const pool = filter ? cards.filter(filter) : cards;
  const due = [];
  const fresh = [];
  for (const c of pool) {
    const st = reviews[c.id];
    if (!st || st.state === 'new') fresh.push(c);
    else if (isDue(st, now)) due.push(c);
  }
  const rank = (c) => (reviews[c.id].state === 'review' ? 1 : 0);
  due.sort((a, b) => rank(a) - rank(b) || reviews[a.id].due - reviews[b.id].due);
  const nNew = Math.max(0, newLimit - newSeenToday);
  return { due, fresh: fresh.slice(0, nNew), queue: [...due, ...fresh.slice(0, nNew)], totalNew: fresh.length };
}

/** Kennzahlen zum Kartenbestand. */
export function deckStats(cards, reviews, now = Date.now()) {
  let nNew = 0, learning = 0, young = 0, mature = 0, due = 0;
  for (const c of cards) {
    const st = reviews[c.id];
    if (!st || st.state === 'new') { nNew++; continue; }
    if (isDue(st, now)) due++;
    if (st.state !== 'review') learning++;
    else if (st.interval >= 21) mature++;
    else young++;
  }
  return { total: cards.length, new: nNew, learning, young, mature, due };
}
