// Persistenz in localStorage inkl. Export/Import als JSON.
import { EXAM_INFO } from './curriculum.js';
import { localISODate } from './plan.js';

const KEY = 'frm-lern-app-v1';
export const SCHEMA_VERSION = 1;
const LOG_CAP = 20000;

export function defaultState(today = localISODate()) {
  return {
    version: SCHEMA_VERSION,
    settings: {
      examDate: EXAM_INFO.defaultExamDate,
      planStart: today,
      weeklyHours: 10,
      fiDiscount: true,
      newPerDay: 15,
      theme: 'auto',
      mockSize: 50,
      predict: true,
    },
    done: {},
    reviews: {},
    reviewLog: [],
    attempts: [],
    customCards: [],
    editedCards: {},
    hiddenCards: {},
    activity: {},
    newSeen: { date: today, count: 0 },
    mocks: [],
    activeMock: null,
    createdAt: new Date().toISOString(),
  };
}

/** Füllt fehlende Felder auf und verwirft Unbrauchbares (für Laden und Import). */
export function normalizeState(raw, today = localISODate()) {
  const d = defaultState(today);
  if (!raw || typeof raw !== 'object') return d;
  const s = { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) } };
  for (const k of ['done', 'reviews', 'editedCards', 'hiddenCards', 'activity']) if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {};
  for (const k of ['reviewLog', 'attempts', 'customCards', 'mocks']) if (!Array.isArray(s[k])) s[k] = [];
  const h = Number(s.settings.weeklyHours);
  s.settings.weeklyHours = h > 0 && h <= 80 ? h : d.settings.weeklyHours;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.settings.examDate)) s.settings.examDate = d.settings.examDate;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.settings.planStart)) s.settings.planStart = d.settings.planStart;
  if (!s.activeMock || typeof s.activeMock !== 'object' || !Array.isArray(s.activeMock.qs) || !s.activeMock.answers) s.activeMock = null;
  s.version = SCHEMA_VERSION;
  return s;
}

export function load() {
  try {
    const txt = localStorage.getItem(KEY);
    return normalizeState(txt ? JSON.parse(txt) : null);
  } catch (e) {
    console.warn('Laden fehlgeschlagen', e);
    return defaultState();
  }
}

let timer = null;
export function save(state, immediate = false) {
  const write = () => {
    state.reviewLog = state.reviewLog.slice(-LOG_CAP);
    state.attempts = state.attempts.slice(-LOG_CAP);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.error('Speichern fehlgeschlagen', e); }
  };
  clearTimeout(timer);
  if (immediate) write(); else timer = setTimeout(write, 150);
}

export function exportJSON(state) {
  return JSON.stringify({ app: 'frm-lern-app', exportedAt: new Date().toISOString(), ...state }, null, 2);
}

export function importJSON(text) {
  const raw = JSON.parse(text);
  if (!raw || raw.app !== 'frm-lern-app') throw new Error('Keine Sicherung der FRM-Lern-App.');
  delete raw.app; delete raw.exportedAt;
  return normalizeState(raw);
}

export function bumpActivity(state, kind, n = 1, today = localISODate()) {
  const a = (state.activity[today] ||= { cards: 0, questions: 0, tasks: 0 });
  a[kind] = (a[kind] || 0) + n;
}
