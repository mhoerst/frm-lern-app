import { AREAS, UNITS, AREA_BY_ID, UNIT_BY_ID, EXAM_INFO } from './curriculum.js';
import { CARDS, QUESTIONS } from './data/content.js';
import { PART2_CARDS, PART2_SECTIONS } from './data/part2.js';
import { MOCKS } from './data/mocks.js';
import { EXTRA_MOCKS } from './data/mocks_extra.js';
import * as ready from './readiness.js';
import { FORMULAS } from './data/formulas.js';
import * as mockLib from './mock.js';
import { searchFormulas, formulasForCard } from './formulas.js';
import * as learn from './learning.js';
import * as srs from './srs.js';
import { generatePlan, areaProgress, localISODate, parseDate, addDays } from './plan.js';
import { weightedAccuracy, streak, weakestTopics, accuracyBy, allocateByWeight, shuffle } from './stats.js';
import * as store from './store.js';
import { renderRich, escapeHtml as esc } from './richtext.js';

const APP_VERSION = '1.3.0';
// Mocks 1–4 nutzen Fragen der Fragenbank; Mocks 5–8 haben exklusive Fragen, die nirgends sonst vorkommen.
const EXTRA_QUESTIONS = EXTRA_MOCKS.flatMap((e) => e.questions);
const ALL_MOCKS = [...MOCKS, ...EXTRA_MOCKS.map((e) => ({ id: e.id, title: e.title, exclusive: true, qs: e.questions.map((q) => q.id) }))];
const R = (s) => renderRich(s, window.katex);
const $ = (sel, root = document) => root.querySelector(sel);
const main = () => $('#main');
let S = store.load();
let view = {}; // flüchtiger Zustand der aktuellen Ansicht
let mockTimer = null;

// ---------- Hilfsfunktionen ----------
const today = () => localISODate();
const now = () => Date.now();
const fmtDE = (iso, opts = { day: '2-digit', month: '2-digit', year: 'numeric' }) => new Date(parseDate(iso)).toLocaleDateString('de-DE', { ...opts, timeZone: 'UTC' });
const fmtShort = (iso) => fmtDE(iso, { day: '2-digit', month: '2-digit' });
const pct = (x, d = 0) => (x == null || isNaN(x) ? '–' : (x * 100).toFixed(d).replace('.', ',') + ' %');
const num = (x, d = 1) => Number(x).toFixed(d).replace('.', ',').replace(/,0$/, '');
const areaDot = (a) => `<span class="dot" style="background:var(--c-${a})"></span>`;
const topicLine = (area, title, right = '') => `<div class="topic-line">${areaDot(area)}<span class="tl-title">${esc(title)}</span>${right ? `<span class="tl-right">${right}</span>` : ''}</div>`;
const daysBetween = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 864e5);
function persist(immediate) { store.save(S, immediate); }

function toast(msg) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

const predictOn = () => S.settings.predict !== false;
const calItems = () => [...S.attempts, ...S.reviewLog.filter((x) => x.cf).map((x) => ({ conf: x.cf, ok: x.r > 1 }))];

function allCards() {
  const out = [];
  for (const c of CARDS) {
    if (S.hiddenCards[c.id]) continue;
    const e = S.editedCards[c.id];
    out.push(e ? { ...c, ...e, edited: true } : c);
  }
  return out.concat(S.customCards.map((c) => ({ ...c, custom: true })));
}

function newSeenToday() {
  if (S.newSeen.date !== today()) S.newSeen = { date: today(), count: 0 };
  return S.newSeen.count;
}

let planCache = null, planKey = '';
function plan() {
  const key = JSON.stringify([S.settings.examDate, S.settings.planStart, S.settings.weeklyHours, S.settings.fiDiscount, today(), Object.keys(S.done).sort()]);
  if (key !== planKey) {
    planCache = generatePlan({ examDate: S.settings.examDate, planStart: S.settings.planStart, today: today(), weeklyHours: Number(S.settings.weeklyHours), fiDiscount: S.settings.fiDiscount, done: S.done });
    planKey = key;
  }
  return planCache;
}

function activeDays() {
  return Object.entries(S.activity).filter(([, a]) => (a.cards || 0) + (a.questions || 0) + (a.tasks || 0) > 0).map(([d]) => d);
}

function dueInfo(filter = null) {
  const cards = allCards();
  const q = srs.buildQueue(cards, S.reviews, { now: now(), newLimit: Number(S.settings.newPerDay) + (view.extraNew || 0), newSeenToday: newSeenToday(), filter });
  return q;
}

function applyTheme() {
  const t = S.settings.theme;
  const dark = t === 'dark' || (t === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b1020' : '#4f46e5');
}

// ---------- Navigation ----------
const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M8 14l2 2 4-4"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="15" height="14" rx="2"/><path d="M7 3h13a2 2 0 0 1 2 2v11"/></svg>',
  quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
};
const NAV = [
  { href: '#/', key: 'home', label: 'Übersicht', icon: ICONS.home },
  { href: '#/plan', key: 'plan', label: 'Lernplan', icon: ICONS.plan },
  { href: '#/karten', key: 'karten', label: 'Karten', icon: ICONS.cards },
  { href: '#/quiz', key: 'quiz', label: 'Quiz', icon: ICONS.quiz },
  { href: '#/einstellungen', key: 'einstellungen', label: 'Mehr', icon: ICONS.more },
];

function renderNav(active) {
  const due = dueInfo().due.length;
  const item = (n, cls) => `<a href="${n.href}" class="${cls} ${n.key === active ? 'active' : ''}" ${n.key === active ? 'aria-current="page"' : ''}>${n.icon}<span>${n.label}</span>${n.key === 'karten' && due ? `<span class="badge">${due > 99 ? '99+' : due}</span>` : ''}</a>`;
  $('#tabbar').innerHTML = NAV.map((n) => item(n, '')).join('');
  $('#sidebar-nav').innerHTML = NAV.map((n) => item(n, 'nav')).join('');
}

const ROUTES = {
  '': ['home', viewHome],
  plan: ['plan', viewPlan],
  karten: ['karten', viewReview],
  'karten/verwalten': ['karten', viewManage],
  quiz: ['quiz', viewQuizHome],
  'quiz/session': ['quiz', viewQuizSession],
  mock: ['quiz', viewMock],
  formeln: ['karten', viewFormulas],
  bereitschaft: ['quiz', viewReadiness],
  einstellungen: ['einstellungen', viewSettings],
  part2: ['einstellungen', viewPart2],
  lernen: ['einstellungen', viewLernen],
};

function route() {
  const path = location.hash.replace(/^#\/?/, '').split('?')[0];
  const [key, fn] = path.startsWith('karte/') ? ['karten', () => viewCard(decodeURIComponent(path.slice(6)))] : (ROUTES[path] || ROUTES['']);
  if (path === 'formeln') parseFormulaQuery();
  if (path !== 'mock') stopMockTimer();
  renderNav(key);
  main().innerHTML = fn();
  main().focus({ preventScroll: true });
  afterRender(path);
}

function rerender() {
  const y = window.scrollY;
  route();
  window.scrollTo(0, y);
}

function go(hash) {
  if (location.hash === hash) rerender(); else location.hash = hash;
  window.scrollTo(0, 0);
}

// ---------- Übersicht ----------
function viewHome() {
  const p = plan();
  const t = p.totals;
  const daysLeft = daysBetween(today(), S.settings.examDate);
  const progress = t.totalContentHours ? t.doneHours / t.totalContentHours : 0;
  const expected = t.totalContentHours ? t.expectedDoneHours / t.totalContentHours : 0;
  const q = dueInfo();
  const st = streak(activeDays(), today());
  const wa = weightedAccuracy(S.attempts);
  const weak = weakestTopics(S.attempts, S.reviewLog.map((r) => ({ topic: r.t, r: r.r })));
  const week = p.weeks[p.currentWeek];
  const statusChip = { behind: `<span class="chip">⚠︎ ${num(t.behindHours)} h Rückstand</span>`, ahead: `<span class="chip">▲ ${num(-t.behindHours)} h Vorsprung</span>`, 'on-track': '<span class="chip">✓ Im Plan</span>' }[t.status];
  const ap = areaProgress(p, S.done);
  const accArea = accuracyBy(S.attempts, 'area');
  const spark = Array.from({ length: 14 }, (_, i) => { const d = addDays(today(), i - 13); const a = S.activity[d] || {}; return { d, n: (a.cards || 0) + (a.questions || 0) * 2 + (a.tasks || 0) * 5 }; });
  const maxSpark = Math.max(1, ...spark.map((s) => s.n));
  const deadlines = [
    [EXAM_INFO.earlyRegistrationEnd, 'Ende Early Registration (günstiger)'],
    [EXAM_INFO.standardRegistrationEnd, 'Ende Standard Registration'],
    [EXAM_INFO.schedulingEnd, 'Letzter Tag für die Terminbuchung (PSI)'],
    [S.settings.examDate, 'Prüfung FRM Part I'],
  ].filter(([d]) => d >= today()).sort();

  return `
  <section class="card hero">
    <div class="row between" style="align-items:center;flex-wrap:nowrap">
      <div>
        <div class="small muted">FRM Part I · ${fmtDE(S.settings.examDate)}</div>
        <h1>${daysLeft > 0 ? `Noch ${daysLeft} Tage` : daysLeft === 0 ? 'Heute ist Prüfungstag – viel Erfolg!' : 'Prüfung vorbei'}</h1>
        <div class="row" style="margin-top:8px">${statusChip}<span class="chip">Woche ${Math.min(p.currentWeek + 1, t.totalWeeks + 1)} von ${t.totalWeeks + 1}</span></div>
      </div>
      <div class="ring" style="--p:${Math.round(progress * 100)}" title="Stoff erledigt"><span>${Math.round(progress * 100)} %</span></div>
    </div>
  </section>

  ${t.status === 'behind' ? `<div class="alert warn section"><div>⚠︎</div><div><strong>Du liegst ${num(t.behindHours)} Stunden hinter dem Plan.</strong> Der Plan verteilt den Rest jetzt neu: ${t.overloaded ? `nötig sind ca. <strong>${num(t.requiredWeeklyHours)} h/Woche</strong> statt ${num(S.settings.weeklyHours)} h, damit Wiederholung und Mocks bleiben.${t.requiredWeeklyHours > S.settings.weeklyHours * 1.5 ? ' Erwäge mehr Wochenstunden oder einen späteren Termin (August/November).' : ''}` : 'Mit deinen Wochenstunden passt es noch.'} <a href="#/plan">Zum Plan</a></div></div>` : ''}

  ${sleepCard()}

  ${readinessHomeCard()}

  <div class="grid g4 section">
    <div class="card stat"><div class="label">Stoff erledigt</div><div class="value">${num(t.doneHours)} h</div>
      <div class="bar" style="margin:8px 0 6px"><i style="width:${progress * 100}%"></i><span class="mark" style="left:${Math.min(100, expected * 100)}%"></span></div>
      <div class="sub">Soll heute ${num(t.expectedDoneHours)} h · gesamt ${num(t.totalContentHours)} h</div></div>
    <div class="card stat"><div class="label">Lernserie</div><div class="value">${st} ${st === 1 ? 'Tag' : 'Tage'}</div>
      <div class="spark" aria-hidden="true">${spark.map((s) => `<i class="${s.n ? '' : 'zero'}" style="height:${Math.max(6, (s.n / maxSpark) * 100)}%" title="${fmtShort(s.d)}"></i>`).join('')}</div></div>
    <a class="card stat" href="#/karten" style="text-decoration:none;color:inherit"><div class="label">Karten heute</div><div class="value">${q.due.length + q.fresh.length}</div>
      <div class="sub">${q.due.length} fällig · ${q.fresh.length} neu · ${q.totalNew} ungesehen</div></a>
    <div class="card stat"><div class="label">Trefferquote (gewichtet)</div><div class="value">${pct(wa.value)}</div>
      <div class="sub">${S.attempts.length} Antworten · Abdeckung ${pct(wa.coverage)}</div></div>
  </div>

  <div class="grid g2-md section">
    <section class="card">
      <h2>Diese Woche <a class="btn sm ghost" href="#/plan">Ganzer Plan →</a></h2>
      ${week ? `<div class="small muted" style="margin-bottom:6px">${fmtDE(week.start)} – ${fmtDE(week.end)} · ${num(week.plannedHours)} h geplant</div>${taskList(week.items)}` : '<div class="empty">Kein Plan.</div>'}
    </section>
    <section class="card">
      <h2>Bereiche</h2>
      <ul class="list">${AREAS.map((a) => { const x = ap.find((y) => y.area === a.id); const acc = accArea[a.id]; return `
        <li><div class="t-body"><div class="row between"><span class="row" style="gap:8px">${areaDot(a.id)}<strong>${esc(a.short)}</strong><span class="tiny muted">${Math.round(a.weight * 100)} %</span></span>
        <span class="small muted">${x.unitsDone}/${x.units} Einheiten · ${acc ? pct(acc.acc) + ' richtig' : 'noch kein Quiz'}</span></div>
        <div class="bar" style="margin-top:6px"><i style="width:${x.pct * 100}%;background:var(--c-${a.id})"></i></div></div></li>`; }).join('')}</ul>
    </section>
  </div>

  <div class="grid g2-md section">
    <section class="card">
      <h2>Schwächste Themen</h2>
      ${weak.length ? `<ul class="list">${weak.map((w) => `<li>${areaDot(w.area)}<div class="t-body"><div class="t-title">${esc(w.title)}</div>
        <div class="t-meta">${[pct(w.score) + ' Erfolg', w.quiz != null ? 'Quiz ' + pct(w.quiz) : '', w.cards != null ? 'Karten ' + pct(w.cards) : ''].filter(Boolean).join(' · ')}</div></div>
        <button class="btn sm" data-action="quiz-topic" data-topic="${w.topic}">Üben</button></li>`).join('')}</ul>`
        : '<div class="empty"><div class="big">🎯</div>Sobald du Karten wiederholt und Quizfragen beantwortet hast, siehst du hier deine Schwachstellen.</div>'}
    </section>
    <section class="card">
      <h2>Termine</h2>
      <ul class="list">${deadlines.map(([d, l]) => `<li><div class="t-body"><div class="t-title">${esc(l)}</div><div class="t-meta">${fmtDE(d)} · in ${daysBetween(today(), d)} Tagen</div></div></li>`).join('')}</ul>
      <p class="tiny muted">Prüfungsfenster Part I: ${EXAM_INFO.window} (GARP). Termine ohne Gewähr – bitte auf garp.org prüfen.</p>
    </section>
  </div>`;
}

function taskList(items) {
  return `<ul class="list">${items.map((it) => {
    const done = !!S.done[it.id];
    const checkable = it.kind !== 'exam';
    const meta = [it.area ? `${areaDot(it.area)} ${esc(AREA_BY_ID[it.area].short)}` : '', it.hours ? `${num(it.hours)} h` : '', it.parts > 1 ? `Teil ${it.part}/${it.parts}` : '', it.kind === 'unit' ? `<a href="#/quiz" data-action="quiz-topic" data-topic="${it.unitId}">Quiz</a>` : ''].filter(Boolean).join(' · ');
    return `<li><label class="task ${done ? 'is-done' : ''} row" style="flex:1;flex-wrap:nowrap;gap:12px">
      ${checkable ? `<input type="checkbox" data-action="toggle-task" data-id="${it.id}" ${done ? 'checked' : ''}><span class="check"></span>` : '<span class="check" style="border-style:dashed">🎓</span>'}
      <span class="t-body"><span class="t-title">${esc(it.title)}</span><span class="t-meta">${meta}</span></span></label></li>`;
  }).join('')}</ul>`;
}

// ---------- Lernplan ----------
function viewPlan() {
  const p = plan();
  const t = p.totals;
  const typeLabel = { content: 'Stoff', past: 'Vergangen', buffer: 'Puffer', revision: 'Wiederholung', mock: 'Mock-Prüfungen', exam: 'Prüfung' };
  const typeChip = { revision: 'warn', mock: 'bad', exam: 'ok', buffer: 'ok' };
  return `
  <div class="topbar"><h1>Lernplan</h1><span class="chip ${t.status === 'behind' ? 'bad' : t.status === 'ahead' ? 'ok' : ''}">${t.status === 'behind' ? `${num(t.behindHours)} h Rückstand` : t.status === 'ahead' ? `${num(-t.behindHours)} h Vorsprung` : 'Im Plan'}</span></div>
  <section class="card">
    <div class="grid g3-md">
      <div class="field"><label for="examDate">Prüfungstermin</label><input type="date" id="examDate" value="${S.settings.examDate}" data-setting="examDate"></div>
      <div class="field"><label for="weeklyHours">Stunden pro Woche</label><input type="number" id="weeklyHours" min="1" max="60" step="0.5" value="${S.settings.weeklyHours}" data-setting="weeklyHours" inputmode="decimal"></div>
      <label class="switch" style="align-self:end;min-height:44px"><span><strong>Fixed-Income-Vorwissen</strong><br><span class="tiny muted">FI-Einheiten mit 60 % der Zeit</span></span><input type="checkbox" data-setting="fiDiscount" ${S.settings.fiDiscount ? 'checked' : ''}></label>
    </div>
    <div class="row small muted" style="margin-top:14px;gap:16px">
      <span><strong>${t.totalWeeks + 1}</strong> Wochen</span><span><strong>${t.contentWeeks}</strong> Stoff</span><span><strong>${t.revisionWeeks}</strong> Wiederholung</span><span><strong>${t.mockWeeks}</strong> Mock</span>
      <span><strong>${num(t.totalContentHours)} h</strong> Stoff gesamt</span><span>Plan seit ${fmtDE(S.settings.planStart)}</span>
    </div>
    ${t.overloaded ? `<div class="alert warn" style="margin-top:12px">Um den restlichen Stoff (${num(t.remainingHours)} h) bis zur Wiederholungsphase zu schaffen, brauchst du ca. <strong>${num(t.requiredWeeklyHours)} h pro Woche</strong>. Die kommenden Wochen sind entsprechend verdichtet.</div>` : ''}
    <div class="row" style="margin-top:12px"><button class="btn sm" data-action="restart-plan">Soll-Linie ab heute neu starten</button><span class="tiny muted">Erledigtes bleibt erhalten; nur der Vergleichsmaßstab beginnt neu.</span></div>
  </section>
  <div class="section">
    ${p.weeks.map((w) => {
      const done = w.items.filter((i) => S.done[i.id]).length;
      const checkable = w.items.filter((i) => i.kind !== 'exam').length;
      const isCur = w.index === p.currentWeek;
      const open = isCur || w.index === p.currentWeek + 1;
      return `<details class="card week ${isCur ? 'current' : ''}" ${open ? 'open' : ''} id="week-${w.index}">
        <summary><span class="wk-head"><span class="wk-num">Woche ${w.index + 1}${isCur ? ' <span class="wk-cur">aktuell</span>' : ''}</span><span class="small muted">${fmtShort(w.start)} – ${fmtShort(w.end)}</span></span>
        <span class="chip ${typeChip[w.type] || ''}">${typeLabel[w.type]}</span><span class="small muted wk-h">${checkable ? `${done}/${checkable}<br>` : ''}${num(w.plannedHours)} h</span></summary>
        <div class="wk-items">${taskList(w.items)}</div></details>`;
    }).join('')}
  </div>`;
}

// ---------- Karteikarten ----------
function viewReview() {
  if (!view.review) {
    const filter = view.areaFilter ? (c) => c.area === view.areaFilter : null;
    const q = dueInfo(filter);
    const pre = view.preQueue; view.preQueue = null;
    view.review = { queue: pre || q.queue.map((c) => c.id), idx: 0, showBack: false, done: 0, again: 0, conf: null, sleep: !!pre };
  }
  const r = view.review;
  const cards = Object.fromEntries(allCards().map((c) => [c.id, c]));
  r.queue = r.queue.filter((id) => cards[id]);
  const counts = dueInfo(view.areaFilter ? (c) => c.area === view.areaFilter : null);
  const stats = srs.deckStats(allCards(), S.reviews, now());
  const seg = `<div class="seg" role="tablist">${[['', 'Alle'], ...AREAS.map((a) => [a.id, a.id])].map(([id, l]) => `<button class="${(view.areaFilter || '') === id ? 'on' : ''}" data-action="card-filter" data-area="${id}">${l}</button>`).join('')}</div>`;
  const head = `<div class="topbar"><h1>Karteikarten</h1><div class="row"><a class="btn sm ghost" href="#/formeln">Formeln</a><a class="btn sm ghost" href="#/part2">Part 2 Vorschau</a><a class="btn sm" href="#/karten/verwalten">Verwalten</a></div></div>
    <div class="row between" style="margin-bottom:12px">${seg}<span class="small muted">${counts.due.length} fällig · ${counts.fresh.length} neu</span></div>`;
  const card = cards[r.queue[r.idx]];
  if (!card) {
    const nextDue = Object.values(S.reviews).filter((s) => s.state !== 'new').map((s) => s.due).sort((a, b) => a - b).find((d) => d > now());
    return `${head}<section class="card"><div class="empty"><div class="big">🎉</div><h2>Für heute alles erledigt</h2>
      <p>${r.done ? `${r.done} Karten wiederholt${r.again ? `, ${r.again}× „Nochmal“` : ''}. ` : ''}${nextDue ? `Nächste Fälligkeit: ${new Date(nextDue).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}.` : ''}</p>
      ${counts.totalNew ? `<button class="btn primary" data-action="more-new">10 weitere neue Karten lernen</button>` : ''}</div></section>
      <div class="grid g4 section">${[['Neu', stats.new], ['Lernen', stats.learning], ['Jung', stats.young], ['Gefestigt (≥ 21 T)', stats.mature]].map(([l, v]) => `<div class="card stat"><div class="label">${l}</div><div class="value">${v}</div></div>`).join('')}</div>`;
  }
  const st = S.reviews[card.id] || srs.newCardState();
  const prev = srs.previewIntervals(st, now());
  const remaining = r.queue.length - r.idx;
  return `${head}
    ${topicLine(card.area, UNIT_BY_ID[card.topic]?.title || '', `${st.state === 'new' ? '<span class="chip ok">neu</span> ' : ''}noch ${remaining}`)}
    <section class="card flash" aria-live="polite">
      <div class="front">${R(card.front)}</div>
      ${r.showBack ? `<div class="back">${R(card.back)}</div>` : ''}
      ${r.showBack && r.conf ? `<div class="tiny muted" style="margin-top:8px">Deine Einschätzung vorab: <strong>${learn.CONF_BY_ID[r.conf].label}</strong></div>` : ''}
    </section>
    ${r.showBack
      ? `<div class="rate">${[[1, 'Nochmal'], [2, 'Schwer'], [3, 'Gut'], [4, 'Leicht']].map(([k, l]) => `<button class="r${k}" data-action="rate" data-r="${k}">${l}<small>${srs.formatInterval(prev[k])}</small></button>`).join('')}</div>
         <p class="tiny muted" style="text-align:center">Tastatur: <span class="kbd">1</span>–<span class="kbd">4</span></p>`
      : predictOn() && !r.conf
      ? `<section class="card commit"><p class="small" style="margin:0 0 10px"><strong>Erst abrufen, dann aufdecken.</strong> Überlege dir die Antwort (am besten laut oder auf Papier) und lege fest, wie sicher du bist.</p>
         <div class="conf-row">${learn.CONF.map((c) => `<button class="btn conf-${c.id}" data-action="commit" data-c="${c.id}">${c.label}<small class="kbd">${c.id}</small></button>`).join('')}</div>
         <button class="btn sm ghost" style="margin-top:8px" data-action="show-back">Überspringen</button></section>`
      : `<button class="btn primary block" style="margin-top:14px;min-height:54px" data-action="show-back">Antwort zeigen <span class="kbd" style="color:#fff;border-color:rgba(255,255,255,.5)">Leertaste</span></button>`}`;
}

function rateCard(rating) {
  const r = view.review;
  const id = r.queue[r.idx];
  const card = allCards().find((c) => c.id === id);
  if (!card) return;
  const prev = S.reviews[id] || srs.newCardState();
  if (prev.state === 'new') { newSeenToday(); S.newSeen.count++; }
  const next = srs.schedule(prev, rating, now());
  S.reviews[id] = next;
  S.reviewLog.push({ c: id, t: card.topic, a: card.area, r: rating, ts: now(), ...(r.conf ? { cf: r.conf } : {}) });
  store.bumpActivity(S, 'cards');
  r.done++;
  if (rating === 1) r.again++;
  if (next.state !== 'review' && next.due - now() < 20 * 60 * 1000) r.queue.push(id);
  r.idx++;
  r.showBack = false;
  r.conf = null;
  persist();
  rerender();
}

// Kartenverwaltung
function viewManage() {
  const m = (view.manage ||= { q: '', area: '', topic: '', limit: 60, editing: null });
  if (m.editing) return cardForm(m.editing);
  const topics = UNITS.filter((u) => !m.area || u.area === m.area);
  return `<div class="topbar"><h1>Karten verwalten</h1><div class="row"><a class="btn sm ghost" href="#/karten">← Lernen</a><button class="btn sm primary" data-action="new-card">+ Neue Karte</button></div></div>
  <section class="card">
    <div class="grid g3-md">
      <div class="field"><label for="card-q">Suche</label><input type="search" id="card-q" placeholder="z. B. Duration, Bayes, CDS …" value="${esc(m.q)}"></div>
      <div class="field"><label for="card-area">Bereich</label><select id="card-area"><option value="">Alle Bereiche</option>${AREAS.map((a) => `<option value="${a.id}" ${m.area === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="card-topic">Thema</label><select id="card-topic"><option value="">Alle Themen</option>${topics.map((u) => `<option value="${u.id}" ${m.topic === u.id ? 'selected' : ''}>${esc(u.title)}</option>`).join('')}</select></div>
    </div>
  </section>
  <section class="card section" id="card-list">${cardListHTML()}</section>`;
}

function cardListHTML() {
  const m = view.manage;
  const ql = m.q.trim().toLowerCase();
  const list = allCards().filter((c) => (!m.area || c.area === m.area) && (!m.topic || c.topic === m.topic) && (!ql || (c.front + ' ' + c.back).toLowerCase().includes(ql)));
  const status = (c) => {
    const st = S.reviews[c.id];
    if (!st || st.state === 'new') return '<span class="chip">neu</span>';
    if (srs.isDue(st, now())) return '<span class="chip warn">fällig</span>';
    return `<span class="chip ok">in ${srs.formatInterval(st.due - now())}</span>`;
  };
  return `<div class="small muted" style="margin-bottom:6px">${list.length} Karten${S.customCards.length ? ` · ${S.customCards.length} eigene` : ''}</div>
    <ul class="list">${list.slice(0, m.limit).map((c) => `<li class="card-row" data-action="edit-card" data-id="${c.id}">${areaDot(c.area)}<div class="t-body"><div class="clamp">${R(c.front)}</div><div class="t-meta">${esc(UNIT_BY_ID[c.topic]?.title || '')}${c.custom ? ' · eigene' : c.edited ? ' · bearbeitet' : ''}</div></div>${status(c)}</li>`).join('')}</ul>
    ${list.length > m.limit ? `<button class="btn block" data-action="more-cards">Weitere ${Math.min(60, list.length - m.limit)} anzeigen</button>` : ''}`;
}

function cardForm(id) {
  const isNew = id === 'new';
  const c = isNew ? { area: view.manage.area || 'FRM', topic: view.manage.topic || '', front: '', back: '' } : allCards().find((x) => x.id === id);
  if (!c) { view.manage.editing = null; return viewManage(); }
  const topicOpts = (area) => UNITS.filter((u) => u.area === area).map((u) => `<option value="${u.id}" ${c.topic === u.id ? 'selected' : ''}>${esc(u.title)}</option>`).join('');
  return `<div class="topbar"><h1>${isNew ? 'Neue Karte' : 'Karte bearbeiten'}</h1><button class="btn sm ghost" data-action="cancel-edit">Abbrechen</button></div>
  <section class="card stack">
    <div class="grid g2-md">
      <div class="field"><label for="f-area">Bereich</label><select id="f-area">${AREAS.map((a) => `<option value="${a.id}" ${c.area === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="f-topic">Thema</label><select id="f-topic">${topicOpts(c.area)}</select></div>
    </div>
    <div class="field"><label for="f-front">Vorderseite (Frage)</label><textarea id="f-front" rows="3" placeholder="z. B. Formel für die Treynor Ratio?">${esc(c.front)}</textarea></div>
    <div class="field"><label for="f-back">Rückseite (Antwort)</label><textarea id="f-back" rows="5" placeholder="Formeln mit $…$ oder $$…$$ (LaTeX), **fett** möglich">${esc(c.back)}</textarea></div>
    <div class="field"><label>Vorschau</label><div class="preview" id="f-preview">${R(c.front)}<hr style="border:0;border-top:1px dashed var(--line)">${R(c.back)}</div></div>
    <div class="row between">
      <div class="row">${!isNew ? `<button class="btn danger" data-action="delete-card" data-id="${id}">Löschen</button>${S.reviews[id] ? `<button class="btn" data-action="reset-card" data-id="${id}">Fortschritt zurücksetzen</button>` : ''}` : ''}</div>
      <button class="btn primary" data-action="save-card" data-id="${id}">Speichern</button>
    </div>
    <p class="tiny muted">Tipp: <code>$\\sigma\\sqrt{T}$</code> für Inline-Formeln, <code>$$…$$</code> für abgesetzte Formeln.</p>
  </section>`;
}

// ---------- Quiz ----------
function viewQuizHome() {
  const qh = (view.quizHome ||= { area: '', topic: '', count: 10, weakFirst: true, mockSize: Number(S.settings.mockSize) || 50 });
  const topics = UNITS.filter((u) => !qh.area || u.area === qh.area);
  const byTopic = accuracyBy(S.attempts, 'topic');
  const byArea = accuracyBy(S.attempts, 'area');
  const qCount = (f) => QUESTIONS.filter(f).length;
  const avail = qCount((q) => (!qh.area || q.area === qh.area) && (!qh.topic || q.topic === qh.topic));
  const mins = Math.round(qh.mockSize * EXAM_INFO.minutes / EXAM_INFO.questions);
  const mocks = S.mocks.slice(-5).reverse();
  return `<div class="topbar"><h1>Quiz & Mock</h1><div class="row"><a class="btn sm ghost" href="#/bereitschaft">Prüfungsreife</a><a class="btn sm ghost" href="#/formeln">Formelsammlung</a><span class="chip">${QUESTIONS.length} Fragen</span></div></div>
  <div class="grid g2-md">
    <section class="card stack">
      <h2>Themen-Quiz</h2>
      <p class="small muted" style="margin:0">Sofortiges Feedback mit Lösungsweg nach jeder Frage.</p>
      <div class="field"><label>Bereich</label><div class="seg">${[['', 'Alle'], ...AREAS.map((a) => [a.id, a.id])].map(([id, l]) => `<button class="${qh.area === id ? 'on' : ''}" data-action="qh-area" data-area="${id}">${l}</button>`).join('')}</div></div>
      <div class="field"><label for="qh-topic">Thema</label><select id="qh-topic"><option value="">Alle Themen${qh.area ? ' des Bereichs' : ''}</option>${topics.map((u) => `<option value="${u.id}" ${qh.topic === u.id ? 'selected' : ''}>${esc(u.title)} (${qCount((q) => q.topic === u.id)})</option>`).join('')}</select></div>
      <div class="field"><label>Anzahl</label><div class="seg">${[5, 10, 20, 0].map((n) => `<button class="${qh.count === n ? 'on' : ''}" data-action="qh-count" data-n="${n}">${n || 'Alle'}</button>`).join('')}</div></div>
      <label class="switch"><span>Ungesehene & falsch beantwortete zuerst</span><input type="checkbox" id="qh-weak" ${qh.weakFirst ? 'checked' : ''}></label>
      <label class="switch"><span>Themen mischen <span class="tiny muted">(Interleaving: aufeinanderfolgende Fragen aus verschiedenen Themen)</span></span><input type="checkbox" id="qh-inter" ${qh.interleave ? 'checked' : ''}></label>
      <button class="btn primary block" data-action="${qh.interleave ? 'start-inter' : 'start-quiz'}" ${avail ? '' : 'disabled'}>${qh.interleave ? 'Gemischtes Quiz starten' : 'Quiz starten'} (${qh.count ? Math.min(qh.count, avail) : avail} Fragen)</button>
    </section>
    <section class="card stack">
      <h2>Mock-Prüfung</h2>
      <p class="small muted" style="margin:0">Fragen nach GARP-Gewichten gemischt, mit Zeitlimit wie im Examen (2,4 min/Frage). Auflösung erst am Ende.</p>
      <div class="field"><label>Umfang</label><div class="seg">${[20, 50, 100].map((n) => `<button class="${qh.mockSize === n ? 'on' : ''}" data-action="qh-mock" data-n="${n}">${n} Fragen</button>`).join('')}</div></div>
      <div class="row small muted">${Object.entries(allocateByWeight(qh.mockSize)).map(([a, n]) => `<span class="row" style="gap:5px">${areaDot(a)}${a} ${n}</span>`).join('')}<span>· ${Math.floor(mins / 60) ? Math.floor(mins / 60) + ' h ' : ''}${mins % 60} min</span></div>
      <button class="btn primary block" data-action="start-mock">Mock starten</button>
      ${mocks.length ? `<table><thead><tr><th>Datum</th><th class="num">Fragen</th><th class="num">Ergebnis</th><th class="num">Zeit</th></tr></thead><tbody>${mocks.map((m) => `<tr><td>${new Date(m.ts).toLocaleDateString('de-DE')}${m.title ? ` <span class="tiny muted">${esc(m.title)}</span>` : ''}</td><td class="num">${m.n}</td><td class="num"><strong>${pct(m.correct / m.n)}</strong></td><td class="num">${Math.round(m.durationSec / 60)} min</td></tr>`).join('')}</tbody></table>` : ''}
    </section>
  </div>
  ${fixedMocksCard()}
  ${sleepCard()}
  ${calibrationCard()}
  <section class="card section">
    <h2>Trefferquote je Thema</h2>
    ${S.attempts.length ? AREAS.map((a) => `<h3 class="row" style="gap:8px;margin-top:14px">${areaDot(a.id)} ${esc(a.name)} <span class="small muted">${byArea[a.id] ? pct(byArea[a.id].acc) + ` · ${byArea[a.id].n} Antworten` : '–'}</span></h3>
      <table><tbody>${UNITS.filter((u) => u.area === a.id).map((u) => { const x = byTopic[u.id]; return `<tr><td>${esc(u.title)}</td><td style="width:30%"><div class="bar"><i style="width:${x ? x.acc * 100 : 0}%;background:${x ? (x.acc >= 0.7 ? 'var(--ok)' : x.acc >= 0.5 ? 'var(--warn)' : 'var(--bad)') : 'transparent'}"></i></div></td><td class="num" style="width:90px">${x ? `${pct(x.acc)} <span class="tiny muted">(${x.n})</span>` : '<span class="muted">–</span>'}</td></tr>`; }).join('')}</tbody></table>`).join('')
      : '<div class="empty">Noch keine Antworten – starte ein Quiz.</div>'}
  </section>`;
}

function fixedMocksCard() {
  const act = S.activeMock;
  const best = (id) => S.mocks.filter((m) => m.mockId === id).reduce((b, m) => Math.max(b, m.correct / m.n), -1);
  const tiles = ALL_MOCKS.map((mk) => {
    const running = act && act.id === mk.id; const b = best(mk.id);
    const status = running ? `<span class="chip warn">läuft · noch ${fmtClock(mockLib.remainingSec(act, now()))}</span>` : b >= 0 ? `<span class="chip ${b >= 0.7 ? 'ok' : b >= 0.55 ? 'warn' : 'bad'}">Bestwert ${pct(b)}</span>` : '<span class="chip">neu</span>';
    return `<div class="mock-tile ${mk.exclusive ? 'excl' : ''}" data-mock="${mk.id}"><div class="row between"><strong>${esc(mk.title)}</strong>${status}</div><div class="tiny muted">${mk.qs.length} Fragen · 4 h · ${S.mocks.filter((m) => m.mockId === mk.id).length}× abgelegt${mk.exclusive ? ' · <span class="chip excl-chip">exklusive Fragen</span>' : ''}</div>
      <button class="btn ${running ? 'primary' : ''} block" data-action="start-fixed" data-id="${mk.id}">${running ? 'Fortsetzen' : 'Starten'}</button></div>`;
  }).join('');
  return `<section class="card section" id="fixed-mocks"><div class="row between"><h2 style="margin:0">Prüfungssimulation: ${ALL_MOCKS.length} feste Mocks</h2><a class="btn sm ghost" href="#/bereitschaft">Prüfungsreife →</a></div>
    <p class="small muted" style="margin:6px 0 10px">Je 100 Fragen in 4 Stunden, wie im Part-I-Examen: Foundations 20 · Quant 20 · Markets & Products 30 · Valuation & Risk Models 30. Die Mocks überschneiden sich nicht. Kein Feedback bis zur Abgabe. Danach: Auswertung nach Bereich und Thema, und die schwachen Themen rutschen automatisch in deine Kartenwiederholung.<br><strong>Mocks 5–8</strong> bestehen aus ${EXTRA_QUESTIONS.length} exklusiven Fragen, die weder im Quiz noch in Mocks 1–4 vorkommen – ideal als unverbrauchter Test für die Prüfungsreife.</p>
    <div class="mock-grid">${tiles}</div></section>`;
}

function sleepCard() {
  const m = learn.todaysMisses(S.attempts, S.reviewLog, today());
  const n = m.questions.length + m.cards.length;
  if (!n) return learn.isEvening() && (S.attempts.length || S.reviewLog.length) ? `<section class="card section"><h2>🌙 Schlafwiederholung</h2><p class="small muted" style="margin:0">Heute gibt es keine offenen Fehler, die du vor dem Schlafen noch einmal ansehen müsstest.</p></section>` : '';
  return `<section class="card section stack"><h2>🌙 Schlafwiederholung <span class="chip">${n} heute falsch</span></h2>
    <p class="small muted" style="margin:0">Kurz vor dem Schlafen noch einmal nur das ansehen, was heute nicht saß – maximal 10 Fragen und 10 Karten, etwa 5–10 Minuten. ${learn.isEvening() ? '' : 'Am besten am Abend.'} <a href="#/lernen">Warum?</a></p>
    <div class="row">${m.questions.length ? `<button class="btn primary" data-action="sleep-q">${m.questions.length} Fragen</button>` : ''}${m.cards.length ? `<button class="btn ${m.questions.length ? '' : 'primary'}" data-action="sleep-c">${m.cards.length} Karten</button>` : ''}</div></section>`;
}

function calibrationCard() {
  const c = learn.calibration(calItems());
  const verdict = { overconfident: 'Tendenz zur Selbstüberschätzung: bei „Sicher“ liegst du deutlich unter 90 %. Prüfe bei diesen Fragen die Herleitung, nicht nur das Ergebnis.', underconfident: 'Du unterschätzt dich eher: „Geraten“ trifft öfter, als du denkst. Das ist ein gutes Zeichen.', calibrated: 'Deine Einschätzung passt gut zu deinen Ergebnissen.' }[c.verdict] || 'Noch zu wenig Daten (ab ca. 15 Einschätzungen mit Auswertung).';
  return `<section class="card section stack"><h2>Kalibrierung <a class="btn sm ghost" href="#/lernen">Lernmethoden</a></h2>
    <p class="small muted" style="margin:0">Vergleich deiner Vorab-Einschätzung mit dem Ergebnis (Quiz und Karten). Richtwerte: Sicher ≈ 90 %, Unsicher ≈ 60 %, Geraten ≈ 30 %.</p>
    ${c.total ? `<table><thead><tr><th>Einschätzung</th><th class="num">Anzahl</th><th class="num">Treffer (Soll)</th><th class="num">Abstand</th></tr></thead><tbody>${c.rows.map((r) => `<tr><td>${r.label}</td><td class="num">${r.n}</td><td class="num">${r.n ? pct(r.acc) : '–'} <span class="tiny muted" style="white-space:nowrap">(${Math.round(r.expected * 100)} %)</span></td><td class="num">${r.n ? (r.gap >= 0 ? '+' : '−') + Math.abs(Math.round(r.gap * 100)) + ' Pkt.' : '–'}</td></tr>`).join('')}</tbody></table>` : ''}
    <div class="small">${verdict}</div></section>`;
}

function pickQuestions({ area, topic, count, weakFirst, interleave }) {
  let pool = QUESTIONS.filter((q) => (!area || q.area === area) && (!topic || q.topic === topic || interleave));
  pool = shuffle(pool);
  if (weakFirst) {
    const last = {};
    for (const a of S.attempts) last[a.q] = a.ok;
    const score = (q) => (last[q.id] === undefined ? 0 : last[q.id] === false ? 1 : 2);
    pool.sort((a, b) => score(a) - score(b));
  }
  if (interleave) { const n = count || 12; return learn.interleave(pool.slice(0, n * 3)).slice(0, n); }
  return count ? pool.slice(0, count) : pool;
}

function startQuiz(qs, mode = 'quiz') {
  view.quiz = { mode, conf: {}, qs: qs.map((q) => q.id), idx: 0, answers: {}, order: Object.fromEntries(qs.map((q) => [q.id, shuffle([0, 1, 2, 3])])) };
  go('#/quiz/session');
}

const QBY = Object.fromEntries([...QUESTIONS, ...EXTRA_QUESTIONS].map((q) => [q.id, q]));
function optionButtons(q, order, chosen, reveal, action) {
  return `<div class="opts">${order.map((oi, k) => {
    let cls = '';
    if (reveal) { if (oi === q.answer) cls = 'correct'; else if (oi === chosen) cls = 'wrong'; }
    else if (oi === chosen) cls = 'sel';
    return `<button class="opt ${cls}" data-action="${action}" data-oi="${oi}" ${reveal ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${R(q.options[oi])}</span></button>`;
  }).join('')}</div>`;
}

function viewQuizSession() {
  const z = view.quiz;
  if (!z) return viewQuizHome();
  if (z.idx >= z.qs.length) return quizSummary();
  const q = QBY[z.qs[z.idx]];
  const chosen = z.answers[q.id];
  const reveal = chosen !== undefined;
  return `<div class="topbar"><h1>Quiz</h1><button class="btn sm ghost" data-action="end-quiz">Beenden</button></div>
  ${topicLine(q.area, UNIT_BY_ID[q.topic].title, `${z.idx + 1} / ${z.qs.length}`)}
  <div class="bar" style="margin-bottom:14px"><i style="width:${(z.idx / z.qs.length) * 100}%"></i></div>
  <section class="card">
    <div class="q-text">${R(q.q)}</div>
    ${!reveal && predictOn() ? `<div class="commit"><p class="small" style="margin:12px 0 8px"><strong>Erst festlegen:</strong> Wie sicher bist du, bevor du antwortest?</p><div class="conf-row">${learn.CONF.map((c) => `<button class="btn conf-${c.id} ${z.conf[q.id] === c.id ? 'on' : ''}" data-action="qconf" data-c="${c.id}" aria-pressed="${z.conf[q.id] === c.id}">${c.label}<small class="kbd">${c.id}</small></button>`).join('')}</div></div>` : ''}
    ${optionButtons(q, z.order[q.id], chosen, reveal, 'answer')}
    ${reveal && z.conf[q.id] ? `<p class="tiny muted" style="margin:10px 0 0">Vorab: <strong>${learn.CONF_BY_ID[z.conf[q.id]].label}</strong>${z.conf[q.id] === 's' && chosen !== q.answer ? ' – sicher, aber falsch: gerade solche Fehler prägen sich beim Nacharbeiten besonders gut ein.' : z.conf[q.id] === 'g' && chosen === q.answer ? ' – Glückstreffer? Zur Sicherheit später nochmal üben.' : ''}</p>` : ''}
    ${reveal ? `<div class="expl"><strong>${chosen === q.answer ? '✓ Richtig.' : '✗ Leider falsch.'}</strong> ${R(q.explanation)}</div>
      <button class="btn primary block" style="margin-top:14px" data-action="next-q">${z.idx + 1 < z.qs.length ? 'Weiter' : 'Auswertung'} <span class="kbd" style="color:#fff;border-color:rgba(255,255,255,.5)">Enter</span></button>` : '<p class="tiny muted" style="margin:12px 0 0">Tastatur: <span class="kbd">A</span>–<span class="kbd">D</span> oder <span class="kbd">1</span>–<span class="kbd">4</span></p>'}
  </section>`;
}

function quizSummary() {
  const z = view.quiz;
  const qs = z.qs.map((id) => QBY[id]).filter((q) => z.answers[q.id] !== undefined);
  const ok = qs.filter((q) => z.answers[q.id] === q.answer);
  const wrong = qs.filter((q) => z.answers[q.id] !== q.answer);
  return `<div class="topbar"><h1>Auswertung</h1></div>
  <section class="card"><div class="row" style="gap:18px;flex-wrap:nowrap"><div class="ring" style="--p:${qs.length ? Math.round((ok.length / qs.length) * 100) : 0}"><span>${qs.length ? Math.round((ok.length / qs.length) * 100) : 0} %</span></div>
    <div><h2>${ok.length} von ${qs.length} richtig</h2><div class="row"><button class="btn primary" data-action="new-quiz">Neues Quiz</button>${wrong.length ? `<button class="btn" data-action="retry-wrong">Falsche wiederholen (${wrong.length})</button>` : ''}</div></div></div></section>
  ${wrong.length ? `<section class="section"><h2>Zum Nacharbeiten</h2>${wrong.map((q) => `<div class="card" style="margin-bottom:10px"><div class="small muted row" style="gap:6px">${areaDot(q.area)} ${esc(UNIT_BY_ID[q.topic].title)}</div><div class="q-text" style="margin-top:6px">${R(q.q)}</div><div class="small"><strong>Richtig:</strong> ${R(q.options[q.answer])}</div><div class="expl">${R(q.explanation)}</div></div>`).join('')}</section>` : ''}`;
}

// ---------- Mock ----------
function startMock(n) {
  const alloc = allocateByWeight(n);
  const qs = [];
  for (const a of AREAS) qs.push(...pickQuestions({ area: a.id, count: alloc[a.id], weakFirst: false }));
  const mixed = shuffle(qs);
  view.mock = { qs: mixed.map((q) => q.id), idx: 0, answers: {}, flags: {}, order: Object.fromEntries(mixed.map((q) => [q.id, shuffle([0, 1, 2, 3])])), start: now(), duration: Math.round((n * EXAM_INFO.minutes * 60) / EXAM_INFO.questions), finished: false };
  S.settings.mockSize = n; persist();
  go('#/mock');
}

function startFixedMock(id) {
  const mk = ALL_MOCKS.find((x) => x.id === id);
  if (!mk) return;
  if (S.activeMock && S.activeMock.id !== id && !confirm('Eine andere Prüfung läuft noch. Sie wird verworfen, wenn du diese startest. Fortfahren?')) return;
  if (!S.activeMock || S.activeMock.id !== id) {
    S.activeMock = { id, title: mk.title, qs: mk.qs.slice(), idx: 0, answers: {}, flags: {}, order: Object.fromEntries(mk.qs.map((q) => [q, shuffle([0, 1, 2, 3])])), start: now(), duration: EXAM_INFO.minutes * 60, finished: false };
  }
  view.mock = S.activeMock;
  persist(true);
  go('#/mock');
}

function mockRemaining() { const m = view.mock; return mockLib.remainingSec(m, now()); }
const fmtClock = (s) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

function viewMock() {
  if (!view.mock && S.activeMock) view.mock = S.activeMock;   // laufende Prüfung nach Neuladen fortsetzen
  const m = view.mock;
  if (!m) return viewQuizHome();
  if (m.qs.some((id) => !QBY[id])) { if (S.activeMock === m) { S.activeMock = null; persist(true); } view.mock = null; toast('Diese Prüfung gibt es in dieser Version nicht mehr'); return viewQuizHome(); }
  if (m.finished) return mockResult();
  if (mockRemaining() <= 0) { finishMock(); toast('Zeit abgelaufen – Prüfung abgegeben'); return mockResult(); }
  const q = QBY[m.qs[m.idx]];
  const rem = mockRemaining();
  const answered = Object.keys(m.answers).length;
  return `<div class="topbar"><h1>${m.title ? esc(m.title) : 'Mock-Prüfung'}</h1><span class="timer ${rem < 300 ? 'low' : ''}" id="mock-timer">⏱ ${fmtClock(rem)}</span></div>
  <div class="row between small muted" style="margin-bottom:8px"><span>Frage ${m.idx + 1} / ${m.qs.length}</span><span>${answered} beantwortet</span></div>
  <section class="card">
    <div class="q-text">${R(q.q)}</div>
    ${optionButtons(q, m.order[q.id], m.answers[q.id], false, 'mock-answer')}
    <div class="mock-nav">
      <button class="btn" data-action="mock-prev" ${m.idx === 0 ? 'disabled' : ''}>← Zurück</button>
      <button class="btn ${m.flags[q.id] ? 'flagged' : ''}" data-action="mock-flag" title="Zum späteren Prüfen markieren">⚑ ${m.flags[q.id] ? 'Markiert' : 'Markieren'}</button>
      ${m.idx + 1 < m.qs.length ? '<button class="btn primary" data-action="mock-next">Weiter →</button>' : '<button class="btn primary" data-action="mock-submit">Abgeben</button>'}
    </div>
  </section>
  <section class="card section"><div class="row between" style="margin-bottom:10px"><h3 style="margin:0">Übersicht</h3><button class="btn sm danger" data-action="mock-submit">Prüfung abgeben</button></div>
    <div class="qnav">${m.qs.map((id, i) => `<button class="${m.answers[id] !== undefined ? 'ans' : ''} ${i === m.idx ? 'cur' : ''} ${m.flags[id] ? 'flag' : ''}" data-action="mock-goto" data-i="${i}">${i + 1}</button>`).join('')}</div></section>`;
}

function finishMock() {
  const m = view.mock;
  if (!m || m.finished) return;
  m.finished = true;
  m.durationSec = Math.min(m.duration, Math.round((now() - m.start) / 1000));
  const an = mockLib.analyzeMock(m.qs, m.answers, QBY);
  const seen = ready.seenShare(m.qs, S.attempts, m.start);   // vorher schon geübte Fragen (für die Prüfungsreife)
  for (const id of m.qs) {
    const q = QBY[id];
    S.attempts.push({ q: id, topic: q.topic, area: q.area, ok: m.answers[id] === q.answer, ts: now(), m: 'mock' });
  }
  store.bumpActivity(S, 'questions', m.qs.length);
  // Schwächen-Analyse → Spaced Repetition
  const weak = mockLib.weakTopics(an.byTopic);
  const boost = mockLib.planBoost(allCards(), S.reviews, weak, now());
  Object.assign(S.reviews, boost.updates);
  const res = { ts: now(), n: m.qs.length, correct: an.correct, durationSec: m.durationSec, byArea: an.byArea, byTopic: an.byTopic, unanswered: an.unanswered, weak, boosted: boost.count, boostByTopic: boost.byTopic };
  if (m.id) { res.mockId = m.id; res.title = m.title; }
  res.seen = Math.round(seen * 1000) / 1000;
  S.mocks.push(res);
  if (S.activeMock === m) S.activeMock = null;
  m.reviewIdx = null;
  persist(true);
  stopMockTimer();
}

function mockResult() {
  const m = view.mock;
  const res = S.mocks[S.mocks.length - 1];
  const score = res.correct / res.n;
  if (m.reviewIdx != null) {
    const q = QBY[m.qs[m.reviewIdx]];
    return `<div class="topbar"><h1>Frage ${m.reviewIdx + 1}</h1><button class="btn sm ghost" data-action="mock-review-close">← Zur Auswertung</button></div>
      <section class="card"><div class="small muted row" style="gap:6px;margin-bottom:6px">${areaDot(q.area)} ${esc(UNIT_BY_ID[q.topic].title)}</div><div class="q-text">${R(q.q)}</div>
      ${optionButtons(q, m.order[q.id], m.answers[q.id], true, 'noop')}${m.answers[q.id] === undefined ? '<p class="small muted">Nicht beantwortet.</p>' : ''}<div class="expl">${R(q.explanation)}</div>
      <div class="row between" style="margin-top:12px"><button class="btn" data-action="mock-review" data-i="${m.reviewIdx - 1}" ${m.reviewIdx === 0 ? 'disabled' : ''}>←</button><button class="btn" data-action="mock-review" data-i="${m.reviewIdx + 1}" ${m.reviewIdx + 1 >= m.qs.length ? 'disabled' : ''}>→</button></div></section>`;
  }
  return `<div class="topbar"><h1>Mock-Auswertung</h1><a class="btn sm" href="#/quiz">Zum Quiz</a></div>
  <section class="card"><div class="row" style="gap:18px;flex-wrap:nowrap"><div class="ring" style="--p:${Math.round(score * 100)}"><span>${Math.round(score * 100)} %</span></div>
    <div><h2>${res.correct} von ${res.n} richtig</h2><div class="small muted">Zeit: ${Math.round(res.durationSec / 60)} von ${Math.round(m.duration / 60)} min</div>
    <div class="small" style="margin-top:6px">${score >= 0.7 ? '<span class="chip ok">Solide – weiter so</span>' : score >= 0.55 ? '<span class="chip warn">Grenzbereich – Schwächen gezielt üben</span>' : '<span class="chip bad">Noch Lücken – Themen nacharbeiten</span>'}</div>
    <div class="tiny muted" style="margin-top:6px">GARP veröffentlicht keine feste Bestehensgrenze; ≥ 70 % in Übungsprüfungen gilt als gute Orientierung.</div>
    <div class="row" style="margin-top:8px"><a class="btn sm primary" href="#/bereitschaft" data-testid="to-readiness">Prüfungsreife ansehen</a></div></div></div></section>
  <section class="card section"><h2>Nach Bereich</h2><table><thead><tr><th>Bereich</th><th class="num">Gewicht</th><th class="num">Richtig</th><th class="num">Quote</th></tr></thead><tbody>
    ${AREAS.map((a) => { const x = res.byArea[a.id] || { n: 0, ok: 0 }; return `<tr><td>${areaDot(a.id)} ${esc(a.short)}</td><td class="num">${Math.round(a.weight * 100)} %</td><td class="num">${x.ok}/${x.n}</td><td class="num"><strong>${x.n ? pct(x.ok / x.n) : '–'}</strong></td></tr>`; }).join('')}</tbody></table></section>
  ${weaknessHTML(res)}
  <section class="card section"><h2>Nach Thema</h2><div class="trows">${Object.entries(res.byTopic || {}).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n || a[0].localeCompare(b[0], 'en', { numeric: true })).map(([t, x]) => `<div class="trow"><span class="tl">${areaDot(x.area)} ${esc(UNIT_BY_ID[t].title)}</span><span class="tbar"><i style="width:${Math.round((x.ok / x.n) * 100)}%"></i></span><span class="tn">${x.ok}/${x.n}</span></div>`).join('')}</div></section>
  <section class="card section"><h2>Alle Fragen</h2><p class="small muted">Antippen für Lösung und Erklärung.</p>
    <div class="qnav">${m.qs.map((id, i) => `<button class="${m.answers[id] === QBY[id].answer ? 'ok' : 'no'}" data-action="mock-review" data-i="${i}">${i + 1}</button>`).join('')}</div></section>`;
}

function weaknessHTML(res) {
  const w = res.weak || [];
  if (!w.length) return `<section class="card section" id="weakness"><h2>Schwächen-Analyse</h2><p class="small" style="margin:0">Kein Thema unter 70 % bei mindestens 2 Fragen. Nichts vorgemerkt – bleib bei deinem Plan.</p></section>`;
  return `<section class="card section" id="weakness"><h2>Schwächen-Analyse</h2>
    <p class="small muted" style="margin:0 0 10px">Themen unter 70 % (mind. 2 Fragen). Dazu wurden <strong>${res.boosted} Karten</strong> in deine Wiederholung vorgezogen: je schwächer das Thema, desto mehr (4–8 je Thema, maximal 30). Sie erscheinen jetzt unter „Karten“.</p>
    <ul class="weak-list">${w.map((x) => `<li>${areaDot(x.area)} <span class="tl">${esc(UNIT_BY_ID[x.topic].title)}</span> <span class="chip ${x.acc < 0.5 ? 'bad' : 'warn'}">${x.ok}/${x.n} · ${pct(x.acc)}</span> <span class="tiny muted">${res.boostByTopic?.[x.topic] || 0} Karten</span> <a class="tiny" href="#/formeln?unit=${x.topic}">Formeln</a></li>`).join('')}</ul>
    <div class="row" style="margin-top:12px"><a class="btn primary" href="#/karten" data-testid="to-cards">Jetzt Karten wiederholen</a><a class="btn" href="#/quiz">Themen-Quiz</a></div></section>`;
}

function stopMockTimer() { if (mockTimer) { clearInterval(mockTimer); mockTimer = null; } }
function startMockTimer() {
  stopMockTimer();
  mockTimer = setInterval(() => {
    const el = $('#mock-timer');
    if (!view.mock || view.mock.finished) return stopMockTimer();
    const rem = mockRemaining();
    if (el) { el.textContent = `⏱ ${fmtClock(rem)}`; el.classList.toggle('low', rem < 300); }
    if (rem <= 0) { finishMock(); toast('Zeit abgelaufen – Prüfung abgegeben'); rerender(); }
  }, 1000);
}

// ---------- Prüfungsreife ----------
let readyCache = null, readyKey = '';
function readiness() {
  const last = S.mocks[S.mocks.length - 1];
  const key = `${S.mocks.length}:${last ? last.ts : 0}:${today()}`;
  if (key !== readyKey) { readyCache = ready.estimateReadiness(S.mocks, { now: now() }); readyKey = key; }
  return readyCache;
}
const readyVerdict = (p) => (p >= 0.8 ? ['ok', 'Gute Chancen'] : p >= 0.6 ? ['ok', 'Eher bestanden – aber nicht sicher'] : p >= 0.4 ? ['warn', 'Offen – etwa ein Münzwurf'] : p >= 0.2 ? ['bad', 'Stand heute eher nicht bestanden'] : ['bad', 'Noch deutlich unter der Grenze']);
const nextMock = () => ALL_MOCKS.find((mk) => mk.exclusive && !S.mocks.some((m) => m.mockId === mk.id)) || ALL_MOCKS.find((mk) => !S.mocks.some((m) => m.mockId === mk.id));

function readinessHomeCard() {
  const r = readiness();
  if (r.status === 'none') return `<section class="card section ready-home" id="ready-home"><div class="row between" style="flex-wrap:nowrap"><div><h2 style="margin:0">Prüfungsreife</h2><p class="small muted" style="margin:4px 0 0">Noch keine Schätzung – dafür braucht es mindestens einen Mock (ideal 2–3 volle).</p></div><a class="btn" href="#/bereitschaft">Ansehen</a></div></section>`;
  const [cls, txt] = readyVerdict(r.pPass);
  return `<section class="card section ready-home" id="ready-home"><div class="row between" style="flex-wrap:nowrap"><div><h2 style="margin:0">Prüfungsreife</h2><div class="small muted">aus ${r.used.length} Mock${r.used.length > 1 ? 's' : ''} · ${r.totalQ} Fragen</div><div style="margin-top:6px"><span class="chip ${cls}">${txt}</span></div></div>
    <div style="text-align:right"><div class="ready-big" data-testid="ready-home-p">${pct(r.pPass)}</div><div class="tiny muted">Bestehens-Wahrscheinlichkeit</div></div></div>
    <div class="tiny muted" style="margin-top:8px">Bandbreite ${pct(r.pBand[0])}–${pct(r.pBand[1])}${r.status === 'low' ? ' · noch wenig Daten' : ''} · <a href="#/bereitschaft">Details</a></div></section>`;
}

function scoreBar(r) {
  const lo = 0.3, hi = 1; const x = (v) => `${(((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * 100).toFixed(1)}%`;
  const th = r.assumptions.threshold;
  return `<div class="fbar" aria-label="Score-Prognose"><div class="fbar-zone" style="left:${x(th.mean - th.sd)};width:calc(${x(th.mean + th.sd)} - ${x(th.mean - th.sd)})" title="wahrscheinliche Bestehensgrenze"></div>
    <div class="fbar-band" style="left:${x(r.score.p10)};width:calc(${x(r.score.p90)} - ${x(r.score.p10)})"></div><div class="fbar-mid" style="left:${x(r.score.p50)}"></div></div>
    <div class="fbar-scale tiny muted">${[0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((v) => `<span style="left:${x(v)}">${Math.round(v * 100)}</span>`).join('')}</div>`;
}

function mockTrendSVG(used) {
  if (used.length < 2) return '';
  const W = 300, H = 70, pts = used.map((m, i) => [10 + (i * (W - 20)) / (used.length - 1), H - 8 - ((m.correct / m.n - 0.3) / 0.7) * (H - 16)]);
  const yT = H - 8 - ((0.63 - 0.3) / 0.7) * (H - 16);
  return `<svg class="trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf der Mock-Ergebnisse"><line x1="0" x2="${W}" y1="${yT}" y2="${yT}" class="trend-th"/><polyline points="${pts.map((p) => p.join(',')).join(' ')}" class="trend-line"/>${pts.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.5" class="trend-dot"/>`).join('')}</svg>`;
}

function viewReadiness() {
  const r = readiness();
  const nx = nextMock();
  const startBtn = nx ? `<button class="btn primary" data-action="start-fixed" data-id="${nx.id}">${esc(nx.title)} starten</button>` : '';
  const a = r.assumptions || ready.DEFAULTS;
  const method = `<details class="card section" id="ready-method"><summary><strong>Wie wird gerechnet?</strong> <span class="small muted">Annahmen offen gelegt</span></summary>
    <ul class="small method-list">
      <li><strong>Nur Mock-Ergebnisse</strong> zählen: Quiz und Karten werden mit Feedback und Wiederholung geübt und überschätzen das Prüfungsniveau.</li>
      <li>Feste Mocks zählen <strong>nur beim ersten Versuch</strong> (Wiederholungen sind durch Erinnerung geschönt), Zufalls-Mocks ab ${a.minQuestions} Fragen. Ältere Mocks wiegen weniger (Halbwertszeit ${a.halfLifeDays} Tage). Fragen, die du vorher schon im Quiz hattest, zählen nur zu ${Math.round((1 - a.seenPenalty) * 100)} % – deshalb sind die exklusiven Mocks 5–8 die beste Messung.</li>
      <li>Je Bereich eine Beta-Verteilung für deine wahre Trefferquote (ohne Vorannahme, Prior Beta(1,1)).</li>
      <li><strong>Übertragung auf das echte Examen:</strong> Die Fragen dieser App sind keine GARP-Fragen. Angenommen wird ein Abschlag von ${num(-a.transfer.mean * 100, 0)} Prozentpunkten mit Unsicherheit ±${num(a.transfer.sd * 100, 0)} pp (1 σ).</li>
      <li><strong>Bestehensgrenze:</strong> GARP veröffentlicht sie nicht. Angenommen: um ${num(a.threshold.mean * 100, 0)} % mit ±${num(a.threshold.sd * 100, 0)} pp (1 σ). Die Szenarien unten zeigen feste Grenzen.</li>
      <li>Simulation: ${a.draws.toLocaleString('de-DE')} Durchläufe eines 100-Fragen-Examens nach GARP-Gewichten (20/20/30/30), Ergebnis je Bereich binomial. Fester Zufalls-Seed – gleiche Daten ergeben immer dieselbe Zahl.</li>
      <li>Die <strong>Bandbreite</strong> zeigt, wie unsicher die Wahrscheinlichkeit selbst ist (10.–90. Perzentil über die Unsicherheit von Trefferquote, Abschlag und Grenze). Mehr Mocks machen sie schmaler – ganz verschwindet sie nie, weil Abschlag und Grenze unbekannt bleiben.</li>
    </ul></details>`;
  const head = `<div class="topbar"><h1>Prüfungsreife</h1><a class="btn sm ghost" href="#/quiz">← Quiz & Mock</a></div>`;
  if (r.status === 'none') {
    return head + `<section class="card" id="ready-none"><h2>Noch keine Schätzung</h2>
      <p class="small">Die Prüfungsreife wird nur aus Mock-Prüfungen geschätzt. Schreib einen vollen Mock, am besten unter Prüfungsbedingungen (4 Stunden am Stück, ohne Unterlagen). Ab 2 Mocks wird die Schätzung belastbarer. Empfehlung: zuerst einen der exklusiven Mocks 5–8, deren Fragen du sicher noch nicht kennst.</p>
      <div class="row">${startBtn}<a class="btn" href="#/quiz">Zur Mock-Übersicht</a></div></section>${method}`;
  }
  const [cls, txt] = readyVerdict(r.pPass);
  const excl = new Map(r.excluded.map((x) => [x.mock, x.reason]));
  const hist = [...S.mocks].sort((x, y) => y.ts - x.ts);
  const lever = r.lever[0];
  return head + `
  ${r.status === 'low' ? `<div class="alert warn section" id="ready-low"><div>⚠︎</div><div><strong>Noch wenig Daten.</strong> Grundlage: ${r.used.length} Mock${r.used.length > 1 ? 's' : ''} mit ${r.totalQ} Fragen. Die Schätzung schwankt stark, bis mindestens 2 volle Mocks vorliegen. ${startBtn ? 'Nächster Schritt: ' + esc(nx.title) + '.' : ''}</div></div>` : ''}
  <section class="card" id="ready-main"><div class="row" style="gap:18px;flex-wrap:nowrap">
    <div class="ring" style="--p:${Math.round(r.pPass * 100)}"><span data-testid="ready-p">${Math.round(r.pPass * 100)} %</span></div>
    <div><h2 style="margin:0 0 4px">Bestehens-Wahrscheinlichkeit</h2><span class="chip ${cls}">${txt}</span>
      <div class="small" style="margin-top:6px">Bandbreite: <strong>${pct(r.pBand[0])} bis ${pct(r.pBand[1])}</strong> <span class="muted">(so unsicher ist die Schätzung selbst)</span></div>
      <div class="tiny muted">aus ${r.used.length} Mock${r.used.length > 1 ? 's' : ''} mit ${r.totalQ} Fragen${r.excluded.length ? ` · ${r.excluded.length} nicht gezählt` : ''}</div></div></div></section>
  <section class="card section" id="ready-score"><h2>Erwartetes Ergebnis im Examen</h2>
    <p class="small" style="margin:0 0 10px">Mit 80 % Wahrscheinlichkeit zwischen <strong>${pct(r.score.p10)}</strong> und <strong>${pct(r.score.p90)}</strong> richtig (Median ${pct(r.score.p50)}). Grau: wahrscheinlicher Bereich der Bestehensgrenze.</p>
    ${scoreBar(r)}
    <table style="margin-top:14px"><thead><tr><th>Falls die Grenze bei … liegt</th><th class="num">P(Bestehen)</th></tr></thead><tbody>${Object.entries(r.scenarios).map(([t, p]) => `<tr><td>${Math.round(Number(t) * 100)} %</td><td class="num"><strong>${pct(p)}</strong></td></tr>`).join('')}</tbody></table></section>
  <section class="card section" id="ready-areas"><h2>Nach Bereich</h2>
    <table class="ready-table"><thead><tr><th>Bereich</th><th class="num">Gewicht</th><th class="num">Geschätzt<br><span class="tiny muted">80 %-Intervall</span></th><th class="num">+5 pp ⇒<br><span class="tiny muted">P(Bestehen)</span></th></tr></thead><tbody>
    ${AREAS.map((ar) => { const x = r.areas[ar.id]; const g = r.lever.find((l) => l.area === ar.id).gain; return `<tr><td>${areaDot(ar.id)} ${esc(ar.short)}<br><span class="tiny muted">${x.ok}/${x.n} richtig</span></td><td class="num">${Math.round(ar.weight * 100)} %</td><td class="num"><strong>${pct(x.mean)}</strong><br><span class="tiny muted">${pct(x.lo)}–${pct(x.hi)}</span></td><td class="num">+${num(g * 100, 1)} pp</td></tr>`; }).join('')}</tbody></table>
    <p class="small" style="margin:10px 0 0"><strong>Größter Hebel:</strong> ${esc(AREA_BY_ID[lever.area].name)} – wenn du dort 5 Prozentpunkte besser wirst, steigt die Bestehens-Wahrscheinlichkeit um etwa ${num(lever.gain * 100, 1)} Prozentpunkte. Grund: hohes Gewicht und/oder Quote nahe der Grenze.</p></section>
  <section class="card section" id="ready-history"><h2>Mock-Verlauf</h2>${mockTrendSVG(r.used)}
    <table><thead><tr><th>Datum</th><th>Prüfung</th><th class="num">Ergebnis</th><th>Zählt?</th></tr></thead><tbody>${hist.map((m) => `<tr><td>${new Date(m.ts).toLocaleDateString('de-DE')}</td><td>${esc(m.title || `Zufalls-Mock (${m.n})`)}</td><td class="num">${pct(m.correct / m.n)}</td><td>${excl.has(m) ? `<span class="tiny muted">nein – ${esc(excl.get(m))}</span>` : `<span class="tiny">ja${m.seen ? ` · ${pct(m.seen)} bekannt` : ''}</span>`}</td></tr>`).join('')}</tbody></table>
    ${startBtn ? `<div class="row" style="margin-top:12px">${startBtn}</div>` : ''}</section>
  ${method}`;
}

// ---------- Formelsammlung ----------
const UNIT_TITLES = Object.fromEntries(UNITS.map((u) => [u.id, u.title]));
function parseFormulaQuery() {
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const f = (view.formulas ||= { q: '', area: '', unit: '', focus: '' });
  if (qs.has('unit')) { f.unit = qs.get('unit'); f.area = ''; f.q = ''; }
  if (qs.has('q')) { f.q = qs.get('q'); }
  f.focus = qs.get('f') || '';
  if (f.focus) { const x = FORMULAS.find((y) => y.id === f.focus); if (x) { f.unit = ''; f.area = ''; f.q = ''; } }
}
function cardsById() { return Object.fromEntries(allCards().map((c) => [c.id, c])); }
function formulaList() {
  const f = view.formulas; const byId = cardsById();
  return searchFormulas(FORMULAS, f.q, { area: f.area, unit: f.unit, cardsById: byId, unitTitles: UNIT_TITLES });
}
function formulaListHTML() {
  const list = formulaList(); const byId = cardsById(); const f = view.formulas;
  if (!list.length) return '<div class="card"><p class="muted" style="margin:0">Keine Formel gefunden. Versuche ein anderes Stichwort (z. B. „Duration“, „Varianz“, „VaR“).</p></div>';
  let html = ''; let last = '';
  for (const x of list) {
    if (x.unit !== last) { last = x.unit; html += `<h3 class="fx-unit">${areaDot(x.area)} ${esc(UNIT_TITLES[x.unit])}</h3>`; }
    const cards = x.cards.map((id) => byId[id]).filter(Boolean);
    html += `<article class="card formula ${f.focus === x.id ? 'hl' : ''}" id="f-${x.id}"><div class="row between"><h3>${esc(x.name)}</h3><span class="chip">${esc(AREA_BY_ID[x.area].short)}</span></div>
      <div class="fx-tex">${R('$$' + x.tex + '$$')}</div>
      <dl class="fx-vars">${x.vars.map(([a, b]) => `<dt>${R('$' + a + '$')}</dt><dd>${R(b)}</dd>`).join('')}</dl>
      <div class="fx-ex"><strong>Beispiel</strong> ${R(x.example)}</div>
      ${cards.length ? `<div class="fx-cards"><span class="tiny muted">Karten:</span> ${cards.map((c) => `<a class="chip link" href="#/karte/${c.id}">${esc(c.front.replace(/\$/g, '').slice(0, 60))}</a>`).join(' ')}</div>` : ''}</article>`;
  }
  return html;
}
function viewFormulas() {
  const f = (view.formulas ||= { q: '', area: '', unit: '', focus: '' });
  const n = formulaList().length;
  return `<div class="topbar"><h1>Formelsammlung</h1><div class="row"><a class="btn sm ghost" href="#/karten">← Karten</a><span class="chip" id="fx-count">${n} von ${FORMULAS.length}</span></div></div>
  <section class="card stack">
    <input type="search" id="fx-q" placeholder="Formel suchen: Sharpe, Duration, Varianz, VaR, Put-Call …" value="${esc(f.q)}" autocomplete="off" aria-label="Formel suchen">
    <div class="seg">${[['', 'Alle'], ...AREAS.map((a) => [a.id, a.short])].map(([id, l]) => `<button class="${f.area === id ? 'on' : ''}" data-action="fx-area" data-area="${id}">${l}</button>`).join('')}</div>
    <select id="fx-unit" aria-label="Thema"><option value="">Alle Themen${f.area ? ' des Bereichs' : ''}</option>${UNITS.filter((u) => !f.area || u.area === f.area).map((u) => `<option value="${u.id}" ${f.unit === u.id ? 'selected' : ''}>${esc(u.title)} (${FORMULAS.filter((x) => x.unit === u.id).length})</option>`).join('')}</select>
  </section>
  <div id="fx-list" class="stack section">${formulaListHTML()}</div>`;
}
function viewCard(id) {
  const c = allCards().find((x) => x.id === id) || PART2_CARDS.find((x) => x.id === id);
  if (!c) return `<div class="topbar"><h1>Karte</h1><a class="btn sm" href="#/formeln">Formelsammlung</a></div><div class="card"><p class="muted">Diese Karte gibt es nicht mehr.</p></div>`;
  const fs = formulasForCard(FORMULAS, id); const st = S.reviews[id];
  return `<div class="topbar"><h1>Karte</h1><button class="btn sm ghost" data-action="back">← Zurück</button></div>
  <section class="card"><div class="small muted row" style="gap:6px;margin-bottom:6px">${c.area ? areaDot(c.area) : ''} ${c.topic && UNIT_BY_ID[c.topic] ? esc(UNIT_BY_ID[c.topic].title) : 'Part 2 Vorschau'}</div>
    <div class="flash"><div class="front">${R(c.front)}</div><hr style="border:0;border-top:1px dashed var(--line)"><div class="back">${R(c.back)}</div></div>
    <p class="tiny muted" style="margin:10px 0 0">${st && st.state !== 'new' ? `Nächste Wiederholung: ${new Date(st.due).toLocaleDateString('de-DE')}` : 'Noch nicht gelernt.'}</p></section>
  ${fs.length ? `<section class="card section"><h2>Formeln dazu</h2><ul class="weak-list">${fs.map((x) => `<li><a href="#/formeln?f=${x.id}">${esc(x.name)}</a></li>`).join('')}</ul></section>` : ''}`;
}

// ---------- Einstellungen ----------
function viewSettings() {
  const stats = srs.deckStats(allCards(), S.reviews, now());
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  return `<div class="topbar"><h1>Einstellungen</h1><span class="chip">v${APP_VERSION}</span></div>
  <section class="card stack">
    <h2>Lernplan</h2>
    <div class="grid g2-md">
      <div class="field"><label for="s-exam">Prüfungstermin</label><input type="date" id="s-exam" value="${S.settings.examDate}" data-setting="examDate"></div>
      <div class="field"><label for="s-start">Planbeginn (Soll-Linie)</label><input type="date" id="s-start" value="${S.settings.planStart}" data-setting="planStart"></div>
      <div class="field"><label for="s-hours">Stunden pro Woche</label><input type="number" id="s-hours" min="1" max="60" step="0.5" value="${S.settings.weeklyHours}" data-setting="weeklyHours"></div>
      <div class="field"><label for="s-new">Neue Karten pro Tag</label><input type="number" id="s-new" min="0" max="100" value="${S.settings.newPerDay}" data-setting="newPerDay"></div>
    </div>
    <label class="switch"><span><strong>Fixed-Income-Vorwissen anrechnen</strong><br><span class="tiny muted">Zinsen, Swaps, Bond-Pricing, Duration, MBS: 60 % der Standardzeit</span></span><input type="checkbox" data-setting="fiDiscount" ${S.settings.fiDiscount ? 'checked' : ''}></label>
  </section>
  <section class="card stack section">
    <h2>Lernmethoden</h2>
    <label class="switch"><span><strong>Erst festlegen, dann aufdecken</strong><br><span class="tiny muted">Vor Antwort bzw. Rückseite die eigene Sicherheit angeben (Grundlage der Kalibrierung)</span></span><input type="checkbox" data-setting="predict" ${predictOn() ? 'checked' : ''}></label>
    <div class="row"><a class="btn" href="#/bereitschaft">Prüfungsreife</a><a class="btn" href="#/formeln">Formelsammlung</a><a class="btn" href="#/lernen">Lernmethoden & Quellen</a><a class="btn" href="#/part2">Part 2 Vorschau: Marktrisiko</a></div>
  </section>
  <section class="card stack section">
    <h2>Darstellung</h2>
    <div class="seg">${[['auto', 'System'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([k, l]) => `<button class="${S.settings.theme === k ? 'on' : ''}" data-action="theme" data-theme="${k}">${l}</button>`).join('')}</div>
  </section>
  <section class="card stack section">
    <h2>Daten</h2>
    <p class="small muted" style="margin:0">Alles bleibt lokal auf diesem Gerät (localStorage), es gibt keinen Server. Für einen Gerätewechsel (iPhone ↔ Mac) exportieren und dort importieren.</p>
    <div class="row"><button class="btn" data-action="export">Export (JSON)</button><label class="btn" for="import-file">Import (JSON)</label><input type="file" id="import-file" accept="application/json,.json" class="hide"><button class="btn danger" data-action="reset">Alles zurücksetzen</button></div>
    <div class="small muted">${stats.total} Karten (${S.customCards.length} eigene) · ${stats.total - stats.new} gelernt · ${S.attempts.length} Quiz-Antworten · ${S.mocks.length} Mocks · ${Object.keys(S.done).length} erledigte Planpunkte</div>
  </section>
  <section class="card stack section">
    <h2>Installieren & offline</h2>
    ${standalone ? '<div class="alert ok">✓ Als App installiert.</div>' : `<p class="small" style="margin:0"><strong>iPhone/iPad:</strong> In Safari auf <em>Teilen</em> → <em>Zum Home-Bildschirm</em>. <strong>Mac:</strong> In Safari <em>Ablage → Zum Dock hinzufügen</em>.</p>`}
    <p class="small muted" style="margin:0">Nach dem ersten Laden funktioniert die App komplett ohne Internet. Status: <span id="sw-status">${'serviceWorker' in navigator ? 'wird geprüft …' : 'nicht unterstützt'}</span></p>
  </section>
  <section class="card stack section">
    <h2>Über</h2>
    <p class="small" style="margin:0">Lern-App für GARP FRM Part I (Gewichte: Foundations 20 %, Quant 20 %, Markets & Products 30 %, Valuation & Risk Models 30 %). ${CARDS.length} Karteikarten und ${QUESTIONS.length} eigene Übungsfragen im FRM-Stil – keine offiziellen GARP-Materialien. Spaced Repetition nach SM-2. Formeln mit KaTeX (lokal eingebunden).</p>
    <p class="tiny muted" style="margin:0">FRM® und GARP® sind eingetragene Marken der Global Association of Risk Professionals; diese App ist nicht mit GARP verbunden.</p>
  </section>`;
}

// ---------- Part 2 Vorschau ----------
function viewPart2() {
  const sec = view.p2sec || '';
  const list = PART2_CARDS.filter((c) => !sec || c.section === sec);
  return `<div class="topbar"><h1>Part 2 Vorschau: Marktrisiko</h1><span class="chip">${PART2_CARDS.length} Karten</span></div>
  <p class="small muted">Ein Blick über Part 1 hinaus: VaR/ES, Backtesting, Zinsstrukturmodelle und FRTB. Nicht prüfungsrelevant für Mai 2027 und nicht im Wiederholungsplan; zum Selbsttest: Frage lesen, Antwort überlegen, dann aufklappen. Eigene Formulierungen, keine GARP-Texte.</p>
  <div class="seg" style="margin-bottom:12px">${[['', 'Alle'], ...PART2_SECTIONS.map((s) => [s.id, s.title])].map(([id, l]) => `<button class="${sec === id ? 'on' : ''}" data-action="p2-sec" data-sec="${id}">${l}</button>`).join('')}</div>
  <div class="stack">${list.map((c) => `<details class="card p2"><summary><span class="chip">${esc(PART2_SECTIONS.find((s) => s.id === c.section).title)}</span> ${R(c.front)}</summary><div class="back" style="margin-top:10px">${R(c.back)}</div></details>`).join('')}</div>`;
}

// ---------- Lernmethoden ----------
function viewLernen() {
  const cite = (t) => `<li class="small">${t}</li>`;
  return `<div class="topbar"><h1>Lernmethoden</h1><a class="btn sm" href="#/einstellungen">Zurück</a></div>
  <p class="small muted">Die App nutzt nur Verfahren, für die es belastbare Forschung gibt. Die Effekte sind real, aber nicht magisch: Sie hängen von Material, Vorwissen und Konsequenz ab, und die meisten Studien laufen mit Studierenden unter Laborbedingungen.</p>
  <section class="card stack"><h2>1. Abrufen statt Wiederlesen</h2>
    <p class="small" style="margin:0">Sich an etwas aktiv zu erinnern, festigt es stärker als erneutes Lesen. Deshalb beginnt jede Karte mit der eigenen Antwort, bevor die Rückseite erscheint, und im Quiz legst du dich vorab fest.</p>
    <ul>${cite('Roediger & Karpicke (2006): Test-enhanced learning. <em>Psychological Science</em> 17(3), 249–255.')}${cite('Karpicke & Blunt (2011): Retrieval practice produces more learning than elaborative studying with concept mapping. <em>Science</em> 331, 772–775.')}</ul></section>
  <section class="card stack section"><h2>2. Verteilt üben (Spacing)</h2>
    <p class="small" style="margin:0">Mehrere kürzere Einheiten über Tage und Wochen behalten Wissen länger als gebündeltes Lernen. Der günstige Abstand wächst mit der Zeit bis zur Prüfung; die Wiederholungsintervalle der Karten (SM-2) und der Lernplan folgen diesem Prinzip.</p>
    <ul>${cite('Cepeda, Pashler, Vul, Wixted & Rohrer (2006): Distributed practice in verbal recall tasks. <em>Psychological Bulletin</em> 132(3), 354–380.')}${cite('Cepeda, Vul, Rohrer, Wixted & Pashler (2008): Spacing effects in learning. <em>Psychological Science</em> 19(11), 1095–1102.')}</ul></section>
  <section class="card stack section"><h2>3. Themen mischen (Interleaving)</h2>
    <p class="small" style="margin:0">Aufgaben verschiedener Typen im Wechsel zu üben, hilft beim Unterscheiden von Problemarten (z. B. Duration vs. Konvexität vs. DV01). Es fühlt sich anstrengender an und liefert im Moment schlechtere Ergebnisse, bringt aber später oft mehr. Die Befunde sind moderat und je nach Material unterschiedlich; für den Einstieg in ein neues Thema ist geblocktes Üben sinnvoll. Im Quiz: Schalter „Themen mischen“.</p>
    <ul>${cite('Rohrer & Taylor (2007): The shuffling of mathematics problems improves learning. <em>Instructional Science</em> 35, 481–498.')}${cite('Kornell & Bjork (2008): Learning concepts and categories: Is spacing the “enemy of induction”? <em>Psychological Science</em> 19(6), 585–592.')}${cite('Brunmair & Richter (2019): Similarity matters: A meta-analysis of interleaved learning. <em>Psychological Bulletin</em> 145(11), 1029–1052.')}</ul></section>
  <section class="card stack section"><h2>4. Vorab festlegen und Rückmeldung (Pretesting)</h2>
    <p class="small" style="margin:0">Auch ein erfolgloser Antwortversuch vor der Auflösung verbessert das spätere Lernen, solange danach eine Rückmeldung folgt. Wichtig ist die Rückmeldung; Raten ohne anschließende Korrektur nützt wenig.</p>
    <ul>${cite('Richland, Kornell & Kao (2009): The pretesting effect: Do unsuccessful retrieval attempts enhance learning? <em>Journal of Experimental Psychology: Applied</em> 15(3), 243–257.')}${cite('Kornell, Hays & Bjork (2009): Unsuccessful retrieval attempts enhance subsequent learning. <em>JEP: Learning, Memory, and Cognition</em> 35(4), 989–998.')}</ul></section>
  <section class="card stack section"><h2>5. Einschätzung prüfen (Kalibrierung)</h2>
    <p class="small" style="margin:0">Das Gefühl, etwas zu wissen, trügt oft (Flüssigkeitsillusion beim Wiederlesen). Wer vorab angibt, wie sicher er ist, und das mit dem Ergebnis vergleicht, erkennt Lücken früher. Fehler, bei denen man sich sehr sicher war, werden nach Rückmeldung besonders häufig korrigiert (Hypercorrection-Effekt).</p>
    <ul>${cite('Bjork, Dunlosky & Kornell (2013): Self-regulated learning: Beliefs, techniques, and illusions. <em>Annual Review of Psychology</em> 64, 417–444.')}${cite('Butterfield & Metcalfe (2001): Errors committed with high confidence are hypercorrected. <em>JEP: Learning, Memory, and Cognition</em> 27(6), 1491–1494.')}</ul></section>
  <section class="card stack section"><h2>6. Kurze Wiederholung vor dem Schlafen</h2>
    <p class="small" style="margin:0">Schlaf nach dem Lernen unterstützt die Festigung von Gedächtnisinhalten. Die „Schlafwiederholung“ nimmt dir deshalb abends nur das Wenige vor, was heute nicht saß. Sie ist eine praktische Anwendung dieser Erkenntnis; ein eigener Vorteil genau dieser Abendroutine ist weniger gut belegt als die Wirkung von Schlaf und Abrufübung selbst. Sie ersetzt keinen ausreichenden Schlaf.</p>
    <ul>${cite('Diekelmann & Born (2010): The memory function of sleep. <em>Nature Reviews Neuroscience</em> 11, 114–126.')}${cite('Gais, Lucas & Born (2006): Sleep after learning aids memory recall. <em>Learning & Memory</em> 13, 259–262.')}</ul></section>
  <section class="card stack section"><h2>Überblick</h2>
    <p class="small" style="margin:0">Dunlosky u. a. (2013) bewerteten zehn gängige Lerntechniken: Abrufübung und verteiltes Üben schnitten am besten ab; Markieren und Wiederlesen am schlechtesten. Interleaving galt damals als noch nicht ausreichend untersucht.</p>
    <ul>${cite('Dunlosky, Rawson, Marsh, Nathan & Willingham (2013): Improving students’ learning with effective learning techniques. <em>Psychological Science in the Public Interest</em> 14(1), 4–58.')}</ul>
    <p class="tiny muted" style="margin:0">Quellenangaben nach bestem Wissen zusammengestellt; Details bitte bei Bedarf in der Originalliteratur prüfen.</p></section>`;
}

// ---------- Ereignisse ----------
function afterRender(path) {
  if (path === 'mock' && view.mock && !view.mock.finished) startMockTimer();
  if (path === 'formeln' && view.formulas?.focus) { const el = document.getElementById('f-' + view.formulas.focus); if (el) el.scrollIntoView({ block: 'start' }); }
  if (path === 'einstellungen' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then((r) => { const el = $('#sw-status'); if (el) el.textContent = r?.active ? 'bereit für Offline-Nutzung ✓' : 'wird eingerichtet …'; });
  }
}

function setSetting(key, value) {
  if (key === 'predict') { S.settings.predict = !!value; persist(); rerender(); return toast(value ? 'Vorab-Festlegung an' : 'Vorab-Festlegung aus'); }
  if (key === 'weeklyHours') { const v = Number(String(value).replace(',', '.')); if (!(v > 0 && v <= 60)) return toast('Bitte 1–60 Stunden angeben'); value = v; }
  if (key === 'newPerDay') { value = Math.max(0, Math.min(100, Math.round(Number(value) || 0))); }
  if ((key === 'examDate' || key === 'planStart') && !/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  if (key === 'examDate' && value <= today()) return toast('Der Prüfungstermin muss in der Zukunft liegen');
  S.settings[key] = value;
  persist();
  rerender();
  toast('Gespeichert – Plan aktualisiert');
}

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'fx-unit') { view.formulas.unit = t.value; view.formulas.focus = ''; return rerender(); }
  if (t.dataset.setting) return setSetting(t.dataset.setting, t.type === 'checkbox' ? t.checked : t.value);
  if (t.dataset.action === 'toggle-task') {
    const id = t.dataset.id;
    if (t.checked) { S.done[id] = today(); store.bumpActivity(S, 'tasks'); } else delete S.done[id];
    persist(); rerender();
    if (t.checked) toast('Erledigt ✓');
    return;
  }
  if (t.id === 'card-area') { view.manage.area = t.value; view.manage.topic = ''; return rerender(); }
  if (t.id === 'card-topic') { view.manage.topic = t.value; $('#card-list').innerHTML = cardListHTML(); return; }
  if (t.id === 'f-area') { const sel = $('#f-topic'); sel.innerHTML = UNITS.filter((u) => u.area === t.value).map((u) => `<option value="${u.id}">${esc(u.title)}</option>`).join(''); return; }
  if (t.id === 'qh-topic') { view.quizHome.topic = t.value; return rerender(); }
  if (t.id === 'qh-weak') { view.quizHome.weakFirst = t.checked; return; }
  if (t.id === 'qh-inter') { view.quizHome.interleave = t.checked; return rerender(); }
  if (t.id === 'import-file' && t.files[0]) {
    t.files[0].text().then((txt) => {
      try {
        const next = store.importJSON(txt);
        if (!confirm('Aktuelle Daten durch die Sicherung ersetzen?')) return;
        S = next; persist(true); applyTheme(); view = {}; rerender(); toast('Import erfolgreich');
      } catch (err) { alert('Import fehlgeschlagen: ' + err.message); }
    });
  }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'card-q') { view.manage.q = t.value; view.manage.limit = 60; $('#card-list').innerHTML = cardListHTML(); }
  if (t.id === 'fx-q') { view.formulas.q = t.value; view.formulas.focus = ''; $('#fx-list').innerHTML = formulaListHTML(); $('#fx-count').textContent = `${formulaList().length} von ${FORMULAS.length}`; }
  if (t.id === 'f-front' || t.id === 'f-back') $('#f-preview').innerHTML = `${R($('#f-front').value)}<hr style="border:0;border-top:1px dashed var(--line)">${R($('#f-back').value)}`;
});

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el || el.tagName === 'INPUT') return;
  const a = el.dataset.action;
  const handlers = {
    'show-back': () => { view.review.showBack = true; rerender(); },
    rate: () => rateCard(Number(el.dataset.r)),
    'p2-sec': () => { view.p2sec = el.dataset.sec || ''; rerender(); },
    'card-filter': () => { view.areaFilter = el.dataset.area || null; view.review = null; rerender(); },
    'more-new': () => { view.extraNew = (view.extraNew || 0) + 10; view.review = null; rerender(); },
    'new-card': () => { view.manage.editing = 'new'; rerender(); window.scrollTo(0, 0); },
    'edit-card': () => { view.manage.editing = el.dataset.id; rerender(); window.scrollTo(0, 0); },
    'cancel-edit': () => { view.manage.editing = null; rerender(); },
    'more-cards': () => { view.manage.limit += 60; $('#card-list').innerHTML = cardListHTML(); },
    'save-card': () => {
      const id = el.dataset.id;
      const data = { area: $('#f-area').value, topic: $('#f-topic').value, front: $('#f-front').value.trim(), back: $('#f-back').value.trim() };
      if (!data.front || !data.back) return toast('Vorder- und Rückseite ausfüllen');
      if (id === 'new') S.customCards.push({ id: 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...data, created: new Date().toISOString() });
      else if (id.startsWith('u_')) Object.assign(S.customCards.find((c) => c.id === id), data);
      else S.editedCards[id] = data;
      persist(); view.manage.editing = null; rerender(); toast('Karte gespeichert');
    },
    'delete-card': () => {
      const id = el.dataset.id;
      if (!confirm('Karte wirklich löschen?')) return;
      if (id.startsWith('u_')) S.customCards = S.customCards.filter((c) => c.id !== id); else S.hiddenCards[id] = true;
      delete S.reviews[id];
      persist(); view.manage.editing = null; rerender(); toast('Karte gelöscht');
    },
    'reset-card': () => { delete S.reviews[el.dataset.id]; persist(); rerender(); toast('Fortschritt zurückgesetzt'); },
    'qh-area': () => { view.quizHome.area = el.dataset.area; view.quizHome.topic = ''; rerender(); },
    'qh-count': () => { view.quizHome.count = Number(el.dataset.n); rerender(); },
    'qh-mock': () => { view.quizHome.mockSize = Number(el.dataset.n); rerender(); },
    'start-quiz': () => startQuiz(pickQuestions(view.quizHome)),
    'quiz-topic': () => { e.preventDefault(); const u = UNIT_BY_ID[el.dataset.topic]; view.quizHome = { ...(view.quizHome || { count: 10, weakFirst: true, mockSize: 50 }), area: u.area, topic: u.id }; startQuiz(pickQuestions({ area: u.area, topic: u.id, count: 10, weakFirst: true })); },
    answer: () => {
      const z = view.quiz; const q = QBY[z.qs[z.idx]];
      if (z.answers[q.id] !== undefined) return;
      if (predictOn() && !z.conf[q.id]) return toast('Erst die Sicherheit festlegen (Sicher / Unsicher / Geraten)');
      const oi = Number(el.dataset.oi);
      z.answers[q.id] = oi;
      S.attempts.push({ q: q.id, topic: q.topic, area: q.area, ok: oi === q.answer, ts: now(), m: z.mode === 'sleep' ? 'sleep' : 'quiz', ...(z.conf[q.id] ? { conf: z.conf[q.id] } : {}) });
      store.bumpActivity(S, 'questions');
      persist(); rerender();
    },
    commit: () => { view.review.conf = el.dataset.c; view.review.showBack = true; rerender(); },
    qconf: () => { const z = view.quiz; const q = QBY[z.qs[z.idx]]; if (z.answers[q.id] !== undefined) return; z.conf[q.id] = el.dataset.c; rerender(); },
    'sleep-q': () => { const m = learn.todaysMisses(S.attempts, S.reviewLog, today()); startQuiz(m.questions.map((id) => QBY[id]).filter(Boolean), 'sleep'); },
    'sleep-c': () => { const m = learn.todaysMisses(S.attempts, S.reviewLog, today()); view.preQueue = m.cards; if (location.hash === '#/karten') { view.review = null; rerender(); } else go('#/karten'); },
    'start-inter': () => { const qh = view.quizHome; startQuiz(pickQuestions({ area: qh.area, count: qh.count || 12, weakFirst: qh.weakFirst, interleave: true }), 'inter'); },
    'next-q': () => { view.quiz.idx++; rerender(); window.scrollTo(0, 0); },
    'end-quiz': () => { view.quiz.qs = view.quiz.qs.slice(0, view.quiz.idx + (view.quiz.answers[view.quiz.qs[view.quiz.idx]] !== undefined ? 1 : 0)); view.quiz.idx = view.quiz.qs.length; rerender(); },
    'new-quiz': () => { view.quiz = null; go('#/quiz'); },
    'retry-wrong': () => { const z = view.quiz; startQuiz(z.qs.map((id) => QBY[id]).filter((q) => z.answers[q.id] !== undefined && z.answers[q.id] !== q.answer)); },
    'start-mock': () => startMock(view.quizHome.mockSize),
    'start-fixed': () => startFixedMock(el.dataset.id),
    'fx-area': () => { view.formulas.area = el.dataset.area; view.formulas.unit = ''; view.formulas.focus = ''; rerender(); },
    back: () => history.back(),
    'mock-answer': () => { const m = view.mock; m.answers[m.qs[m.idx]] = Number(el.dataset.oi); persist(); rerender(); },
    'mock-next': () => { view.mock.idx = Math.min(view.mock.qs.length - 1, view.mock.idx + 1); persist(); rerender(); window.scrollTo(0, 0); },
    'mock-prev': () => { view.mock.idx = Math.max(0, view.mock.idx - 1); rerender(); window.scrollTo(0, 0); },
    'mock-goto': () => { view.mock.idx = Number(el.dataset.i); persist(); rerender(); window.scrollTo(0, 0); },
    'mock-flag': () => { const m = view.mock; const id = m.qs[m.idx]; m.flags[id] = !m.flags[id]; persist(); rerender(); },
    'mock-submit': () => {
      const m = view.mock; const open = m.qs.length - Object.keys(m.answers).length;
      if (!confirm(open ? `${open} Fragen sind unbeantwortet. Trotzdem abgeben?` : 'Prüfung abgeben?')) return;
      finishMock(); rerender(); window.scrollTo(0, 0);
    },
    'mock-review': () => { view.mock.reviewIdx = Number(el.dataset.i); rerender(); window.scrollTo(0, 0); },
    'mock-review-close': () => { view.mock.reviewIdx = null; rerender(); },
    'restart-plan': () => { if (!confirm('Soll-Linie ab heute neu starten? Erledigte Einheiten bleiben erhalten.')) return; S.settings.planStart = today(); persist(); rerender(); toast('Plan neu ausgerichtet'); },
    theme: () => { S.settings.theme = el.dataset.theme; persist(); applyTheme(); rerender(); },
    export: () => {
      const blob = new Blob([store.exportJSON(S)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = Object.assign(document.createElement('a'), { href: url, download: `frm-lern-app-${today()}.json` });
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Export erstellt');
    },
    reset: () => { if (!confirm('Wirklich ALLE Daten löschen? (Vorher exportieren!)')) return; S = store.defaultState(); persist(true); view = {}; applyTheme(); go('#/'); toast('Zurückgesetzt'); },
    noop: () => {},
  };
  handlers[a]?.();
});

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  const path = location.hash.replace(/^#\/?/, '');
  if (path === 'karten' && view.review) {
    const r = view.review;
    if (!r.queue[r.idx]) return;
    if (!r.showBack && predictOn() && !r.conf && ['s', 'u', 'g'].includes(e.key.toLowerCase())) { r.conf = e.key.toLowerCase(); r.showBack = true; rerender(); }
    else if (!r.showBack && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); r.showBack = true; rerender(); }
    else if (r.showBack && ['1', '2', '3', '4'].includes(e.key)) rateCard(Number(e.key));
  } else if (path === 'quiz/session' && view.quiz && view.quiz.idx < view.quiz.qs.length) {
    const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    const z = view.quiz; const q = QBY[z.qs[z.idx]];
    if (['s', 'u', 'g'].includes(e.key.toLowerCase()) && z.answers[q.id] === undefined) { z.conf[q.id] = e.key.toLowerCase(); rerender(); return; }
    if (k !== undefined && z.answers[q.id] === undefined) document.querySelectorAll('.opt')[k]?.click();
    else if (e.key === 'Enter' && z.answers[q.id] !== undefined) { e.preventDefault(); $('[data-action="next-q"]')?.click(); }
  } else if (path === 'mock' && view.mock && !view.mock.finished) {
    const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (k !== undefined) document.querySelectorAll('.opt')[k]?.click();
    else if (e.key === 'ArrowRight') $('[data-action="mock-next"]')?.click();
    else if (e.key === 'ArrowLeft') $('[data-action="mock-prev"]')?.click();
  }
});

window.addEventListener('hashchange', () => {
  const path = location.hash.replace(/^#\/?/, '');
  if (path === 'karten') view.review = null;
  if (path !== 'karten/verwalten' && view.manage) view.manage.editing = null;
  route();
  window.scrollTo(0, 0);
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') persist(true); });

// ---------- Start ----------
applyTheme();
route();
if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW-Registrierung fehlgeschlagen', err)));
}
window.__frm = { get state() { return S; }, plan, version: APP_VERSION };
