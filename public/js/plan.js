// Lernplan-Generator: verteilt die Lerneinheiten nach GARP-Gewichten auf Wochen,
// reserviert Wiederholungs- und Mock-Wochen und passt sich an, wenn man zurückliegt.
import { AREAS, UNITS } from './curriculum.js';

const DAYMS = 86400000;
export const FI_FACTOR = 0.6; // Vorwissen Fixed Income: 60 % der Standardzeit
const EPS = 1e-6;

export function parseDate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}
export function fmtDate(t) {
  return new Date(t).toISOString().slice(0, 10);
}
export function mondayOf(s) {
  const t = parseDate(s);
  const dow = (new Date(t).getUTCDay() + 6) % 7; // Mo = 0
  return t - dow * DAYMS;
}
export function addDays(s, n) {
  return fmtDate(parseDate(s) + n * DAYMS);
}
export function localISODate(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}
const round05 = (x) => Math.round(x * 2) / 2;

export function weekCounts(totalWeeks) {
  const mockWeeks = totalWeeks >= 12 ? 2 : totalWeeks >= 3 ? 1 : 0;
  const revisionWeeks = totalWeeks >= 20 ? 2 : totalWeeks >= 6 ? 1 : 0;
  const contentWeeks = Math.max(totalWeeks - mockWeeks - revisionWeeks, totalWeeks > 0 ? 1 : 0);
  return { mockWeeks, revisionWeeks: Math.min(revisionWeeks, totalWeeks - contentWeeks - mockWeeks), contentWeeks };
}

/** Stunden je Einheit: Bereichsgewicht × relativer Aufwand, normiert auf die verfügbare Inhaltszeit. */
export function computeUnitHours({ capacity, fiDiscount = true, units = UNITS, areas = AREAS }) {
  const effortByArea = {};
  for (const u of units) effortByArea[u.area] = (effortByArea[u.area] || 0) + u.effort;
  const w = Object.fromEntries(areas.map((a) => [a.id, a.weight]));
  const raw = units.map((u) => (w[u.area] * u.effort) / effortByArea[u.area] * (fiDiscount && u.fi ? FI_FACTOR : 1));
  const sum = raw.reduce((a, b) => a + b, 0);
  const out = {};
  units.forEach((u, i) => { out[u.id] = Math.max(0.5, round05((raw[i] / sum) * capacity)); });
  return out;
}

/** Packt Einheiten sequenziell in Wochen mit gegebener Kapazität; teilt Einheiten bei Bedarf. */
export function packUnits(list, startWeek, capacity) {
  const weeks = {}; // index -> items
  let wk = startWeek;
  let left = capacity;
  for (const { unit, hours } of list) {
    let rest = hours;
    const parts = [];
    while (rest > EPS) {
      if (left <= EPS) { wk++; left = capacity; }
      const take = Math.min(rest, left);
      const item = { id: unit.id, kind: 'unit', unitId: unit.id, area: unit.area, title: unit.title, hours: Math.round(take * 100) / 100 };
      (weeks[wk] ||= []).push(item);
      parts.push(item);
      rest -= take;
      left -= take;
    }
    parts.forEach((p, i) => { p.part = i + 1; p.parts = parts.length; });
  }
  const lastWeek = left >= capacity - EPS ? wk - 1 : wk;
  return { weeks, lastWeek };
}

/**
 * Erzeugt den Lernplan.
 * @param {object} o
 * @param {string} o.examDate  YYYY-MM-DD
 * @param {string} o.planStart YYYY-MM-DD (Planbeginn, bestimmt die Soll-Linie)
 * @param {string} o.today     YYYY-MM-DD
 * @param {number} o.weeklyHours
 * @param {boolean} [o.fiDiscount]
 * @param {Object<string,boolean>} [o.done] erledigte Einheiten/Aufgaben
 */
export function generatePlan({ examDate, planStart, today, weeklyHours, fiDiscount = true, done = {}, units = UNITS, areas = AREAS }) {
  if (!(weeklyHours > 0)) throw new Error('weeklyHours muss > 0 sein');
  const s = mondayOf(planStart);
  const e = mondayOf(examDate);
  const totalWeeks = Math.max(0, Math.round((e - s) / (7 * DAYMS)));
  const { mockWeeks, revisionWeeks, contentWeeks } = weekCounts(totalWeeks);
  const capacity = Math.max(1, contentWeeks) * weeklyHours;
  const unitHours = computeUnitHours({ capacity, fiDiscount, units, areas });
  const totalContentHours = units.reduce((a, u) => a + unitHours[u.id], 0);
  const list = units.map((u) => ({ unit: u, hours: unitHours[u.id] }));

  // Soll-Plan (Baseline) ab Planbeginn
  const baseline = packUnits(list, 0, weeklyHours);

  const todayT = parseDate(today);
  const rawWeek = Math.floor((todayT - s) / (7 * DAYMS));
  const currentWeek = Math.min(Math.max(0, rawWeek), totalWeeks);
  const dayInWeek = rawWeek < 0 ? 0 : Math.min(7, Math.floor((todayT - s) / DAYMS) - rawWeek * 7);

  // Soll-Stunden bis heute: abgeschlossene Wochen + anteilig laufende Woche
  let expectedDoneHours = 0;
  for (const [wk, items] of Object.entries(baseline.weeks)) {
    const h = items.reduce((a, it) => a + it.hours, 0);
    const k = Number(wk);
    if (rawWeek > k) expectedDoneHours += h;
    else if (rawWeek === k) expectedDoneHours += h * (dayInWeek / 7);
  }
  expectedDoneHours = Math.min(totalContentHours, expectedDoneHours);
  const doneHours = units.reduce((a, u) => a + (done[u.id] ? unitHours[u.id] : 0), 0);
  const remaining = list.filter(({ unit }) => !done[unit.id]);
  const remainingHours = remaining.reduce((a, x) => a + x.hours, 0);

  // Anpassung: restliche Einheiten ab der aktuellen Woche bis Ende der Inhaltsphase
  let contentEnd = contentWeeks; // exklusiv
  let revWeeks = revisionWeeks;
  if (remainingHours > EPS && contentEnd - currentWeek < 1) {
    const newEnd = Math.min(currentWeek + 1, totalWeeks - mockWeeks);
    revWeeks = Math.max(0, revisionWeeks - Math.max(0, newEnd - contentEnd));
    contentEnd = Math.max(newEnd, currentWeek + 1);
  }
  const weeksLeft = Math.max(1, contentEnd - currentWeek);
  const requiredWeeklyHours = remainingHours / weeksLeft;
  const load = Math.max(weeklyHours, requiredWeeklyHours);
  const adaptive = packUnits(remaining, currentWeek, load);
  const finishWeek = remaining.length ? adaptive.lastWeek : currentWeek - 1;

  const weeks = [];
  for (let i = 0; i <= totalWeeks; i++) {
    const start = fmtDate(s + i * 7 * DAYMS);
    const wk = { index: i, start, end: addDays(start, 6), type: 'content', items: [] };
    const revStart = contentWeeks + Math.max(0, contentEnd - contentWeeks);
    if (i === totalWeeks) {
      wk.type = 'exam';
      wk.items.push({ id: 'exam', kind: 'exam', area: null, title: 'FRM Part I – Prüfung', hours: 0 });
    } else if (i >= totalWeeks - mockWeeks) {
      const k = i - (totalWeeks - mockWeeks) + 1;
      wk.type = 'mock';
      if (i >= currentWeek && adaptive.weeks[i]) wk.items.push(...adaptive.weeks[i].map((it) => ({ ...it })));
      wk.items.push({ id: `mock${k}`, kind: 'mock', area: null, title: `Mock-Prüfung ${k} unter Echtbedingungen (100 Fragen, 4 h)`, hours: 4 });
      wk.items.push({ id: `mock${k}-review`, kind: 'mock', area: null, title: 'Fehleranalyse & gezielte Wiederholung der Schwachstellen', hours: Math.max(1, weeklyHours - 4) });
      if (i === totalWeeks - 1) wk.items.push({ id: 'logistics', kind: 'mock', area: null, title: 'Logistik: Ausweis, zugelassener Taschenrechner (BA II Plus / HP 12C), Anfahrt PSI-Testcenter', hours: 0 });
    } else if (i >= revStart && i < revStart + revWeeks) {
      const k = i - revStart + 1;
      wk.type = 'revision';
      for (const a of areas) wk.items.push({ id: `rev${k}-${a.id}`, kind: 'revision', area: a.id, title: `Wiederholung ${a.short}: schwächste Themen, Karteikarten, Themen-Quiz`, hours: round05(weeklyHours * a.weight) });
    } else if (i < currentWeek) {
      wk.type = 'past';
      wk.items = (baseline.weeks[i] || []).map((it) => ({ ...it }));
    } else {
      wk.items = (adaptive.weeks[i] || []).map((it) => ({ ...it }));
      if (!wk.items.length) {
        wk.type = 'buffer';
        wk.items.push({ id: `buffer${i}`, kind: 'buffer', area: null, title: 'Puffer: Karteikarten & Quiz zu den schwächsten Themen', hours: weeklyHours });
      }
    }
    wk.plannedHours = Math.round(wk.items.reduce((a, it) => a + it.hours, 0) * 100) / 100;
    weeks.push(wk);
  }

  const behindHours = Math.round((expectedDoneHours - doneHours) * 10) / 10;
  const tol = 0.5 * weeklyHours;
  const status = behindHours > tol ? 'behind' : behindHours < -tol ? 'ahead' : 'on-track';
  return {
    weeks,
    unitHours,
    currentWeek,
    totals: {
      totalWeeks, contentWeeks, revisionWeeks: revWeeks, mockWeeks,
      totalContentHours, doneHours, expectedDoneHours: Math.round(expectedDoneHours * 10) / 10,
      remainingHours, behindHours, status,
      requiredWeeklyHours: Math.round(requiredWeeklyHours * 10) / 10,
      overloaded: requiredWeeklyHours > weeklyHours + EPS,
      finishWeek,
    },
  };
}

/** Bereichsfortschritt (erledigte Stunden / geplante Stunden). */
export function areaProgress(plan, done, units = UNITS, areas = AREAS) {
  return areas.map((a) => {
    const us = units.filter((u) => u.area === a.id);
    const total = us.reduce((s2, u) => s2 + plan.unitHours[u.id], 0);
    const d = us.reduce((s2, u) => s2 + (done[u.id] ? plan.unitHours[u.id] : 0), 0);
    return { area: a.id, total, done: d, pct: total ? d / total : 0, units: us.length, unitsDone: us.filter((u) => done[u.id]).length };
  });
}
