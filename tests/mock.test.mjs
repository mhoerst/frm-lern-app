import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { QUESTIONS, CARDS } from '../public/js/data/content.js';
import { MOCKS } from '../public/js/data/mocks.js';
import { FORMULAS } from '../public/js/data/formulas.js';
import { AREAS, UNITS, EXAM_INFO } from '../public/js/curriculum.js';
import { analyzeMock, weakTopics, planBoost, boostCount, remainingSec } from '../public/js/mock.js';
import { searchFormulas, formulasForCard, norm } from '../public/js/formulas.js';
import { renderRich } from '../public/js/richtext.js';
import { isDue, newCardState, schedule } from '../public/js/srs.js';
import { normalizeState, defaultState } from '../public/js/store.js';
const katex = createRequire(import.meta.url)('katex');
const QBY = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
const report = JSON.parse(fs.readFileSync(new URL('../content/verification_report.json', import.meta.url)));

test('Mocks: genau 4 Prüfungen mit je 100 Fragen und 240 Minuten', () => {
  assert.equal(MOCKS.length, 4);
  for (const m of MOCKS) assert.equal(m.qs.length, 100, m.id);
  assert.equal(EXAM_INFO.minutes, 240);
  assert.equal(EXAM_INFO.questions, 100);
});

test('Mocks: GARP-Gewichte 20/20/30/30 exakt in jeder Prüfung', () => {
  for (const m of MOCKS) {
    const c = {};
    for (const id of m.qs) { assert.ok(QBY[id], 'unbekannte Frage ' + id); c[QBY[id].area] = (c[QBY[id].area] || 0) + 1; }
    for (const a of AREAS) assert.equal(c[a.id], a.weight * 100, `${m.id} ${a.id}`);
  }
});

test('Mocks: keine Überschneidung zwischen den Prüfungen und keine Doppelungen im Text', () => {
  const all = MOCKS.flatMap((m) => m.qs);
  assert.equal(all.length, 400);
  assert.equal(new Set(all).size, 400);
  assert.equal(new Set(all.map((id) => QBY[id].q)).size, 400);
});

test('Mocks: alle 42 Themen kommen in jeder Prüfung vor, Rechenfragen sind gleichmäßig verteilt', () => {
  for (const m of MOCKS) assert.equal(new Set(m.qs.map((id) => QBY[id].topic)).size, UNITS.length, m.id);
  const calc = report.mocks.je_mock.map((x) => x.rechenfragen);
  assert.ok(Math.max(...calc) - Math.min(...calc) <= 8, 'Rechenfragen je Mock: ' + calc);
  assert.ok(Math.min(...calc) >= 40, 'Rechenfragen je Mock: ' + calc);
});

test('Mocks: Fragen sind gültig (4 verschiedene Optionen, Antwortindex, Erklärung) und KaTeX rendert sie fehlerfrei', () => {
  for (const id of new Set(MOCKS.flatMap((m) => m.qs))) {
    const q = QBY[id];
    assert.equal(new Set(q.options).size, 4, id);
    assert.ok(q.answer >= 0 && q.answer < 4);
    const html = renderRich(q.q + ' ' + q.explanation + ' ' + q.options.join(' '), katex);
    assert.ok(!html.includes('math-error'), q.q.slice(0, 70));
  }
});

test('Neue Mock-Fragen: >= 120, jede mit Hauptrechnung und Gegenprobe, Bericht stimmt', () => {
  const neu = report.mocks.je_mock.reduce((a, x) => a + x.neue_mock_fragen, 0);
  assert.ok(neu >= 100, 'neue Fragen in den Mocks: ' + neu);
  assert.ok(Object.keys(report.vorlagen).filter((k) => k.startsWith('mk_')).length >= 20);
  const mk = Object.entries(report.vorlagen).filter(([k]) => k.startsWith('mk_')).reduce((a, [, v]) => a + v.ok, 0);
  assert.ok(mk >= 120, 'neue verifizierte mk_-Fragen: ' + mk);
  assert.ok(report.neue_rechenfragen_verifiziert >= 480);
  assert.equal(report.mocks.ueberschneidungen, 0);
});

test('Auswertung: Bereiche, Themen, unbeantwortet', () => {
  const ids = MOCKS[0].qs.slice(0, 10);
  const answers = {}; ids.slice(0, 6).forEach((id, i) => { answers[id] = i % 2 ? (QBY[id].answer + 1) % 4 : QBY[id].answer; });
  const r = analyzeMock(ids, answers, QBY);
  assert.equal(r.n, 10); assert.equal(r.correct, 3); assert.equal(r.unanswered, 4);
  assert.equal(Object.values(r.byArea).reduce((a, x) => a + x.n, 0), 10);
  assert.equal(Object.values(r.byTopic).reduce((a, x) => a + x.ok, 0), 3);
});

test('Schwächen: Schwelle 70 %, mind. 2 Fragen, schwächste zuerst', () => {
  const w = weakTopics({ a1: { n: 4, ok: 1, area: 'QA' }, a2: { n: 1, ok: 0, area: 'QA' }, a3: { n: 3, ok: 3, area: 'FRM' }, a4: { n: 5, ok: 3, area: 'VRM' }, a5: { n: 2, ok: 1, area: 'FMP' } });
  assert.deepEqual(w.map((x) => x.topic), ['a1', 'a5', 'a4']);
  assert.equal(boostCount(0.2), 8); assert.equal(boostCount(0.55), 6); assert.equal(boostCount(0.65), 4);
});

test('Schwächen → SRS: neue Karten starten im Lernmodus und sind sofort fällig, bekannte werden vorgezogen', () => {
  const NOW = 1_800_000_000_000, DAY = 864e5;
  const cards = CARDS.filter((c) => c.topic === 'qa5' || c.topic === 'vrm5');
  const reviews = {};
  const known = cards.filter((c) => c.topic === 'qa5').slice(0, 3);
  for (const c of known) { let st = newCardState(); st = schedule(st, 3, NOW - 3 * DAY); st = schedule(st, 3, st.due); reviews[c.id] = { ...st, due: NOW + 20 * DAY, interval: 20 }; }
  const before = JSON.stringify(reviews);
  const weak = [{ topic: 'qa5', area: 'QA', n: 4, ok: 1, acc: 0.25 }, { topic: 'vrm5', area: 'VRM', n: 3, ok: 2, acc: 0.66 }];
  const { updates, count, byTopic } = planBoost(cards, reviews, weak, NOW);
  assert.equal(JSON.stringify(reviews), before, 'Eingabe bleibt unverändert');
  assert.equal(byTopic.qa5, 8); assert.equal(byTopic.vrm5, 4); assert.equal(count, 12);
  for (const [id, st] of Object.entries(updates)) assert.ok(isDue(st, NOW), id);
  for (const c of known) { assert.equal(updates[c.id].state, 'review'); assert.equal(updates[c.id].due, NOW); assert.equal(updates[c.id].interval, 10); assert.ok(updates[c.id].ease < reviews[c.id].ease); }
  const fresh = Object.keys(updates).filter((id) => !known.some((c) => c.id === id));
  for (const id of fresh) assert.equal(updates[id].state, 'learning');
});

test('Schwächen → SRS: Gesamtdeckel 30 Karten', () => {
  const weak = UNITS.slice(0, 12).map((u) => ({ topic: u.id, area: u.area, n: 5, ok: 0, acc: 0 }));
  const r = planBoost(CARDS, {}, weak, 1_800_000_000_000);
  assert.equal(r.count, 30); assert.equal(Object.keys(r.updates).length, 30);
});

test('Timer: Restzeit aus Startzeitpunkt, nie negativ', () => {
  const m = { start: 1000, duration: 240 * 60 };
  assert.equal(remainingSec(m, 1000), 14400);
  assert.equal(remainingSec(m, 1000 + 3_600_000), 10800);
  assert.equal(remainingSec(m, 1000 + 5 * 3_600_000), 0);
});

test('Store: laufende Prüfung bleibt erhalten, kaputte wird verworfen', () => {
  assert.equal(defaultState().activeMock, null);
  const ok = { id: 'm1', qs: ['a'], answers: { a: 1 }, flags: {}, start: 1, duration: 10 };
  assert.deepEqual(normalizeState({ activeMock: ok }).activeMock, ok);
  assert.equal(normalizeState({ activeMock: { id: 'x' } }).activeMock, null);
  assert.equal(normalizeState({ activeMock: 'kaputt' }).activeMock, null);
});

test('Formelsammlung: Umfang, alle Bereiche, vollständige Einträge', () => {
  assert.ok(FORMULAS.length >= 100, 'Formeln: ' + FORMULAS.length);
  for (const a of AREAS) assert.ok(FORMULAS.filter((f) => f.area === a.id).length >= 15, a.id);
  assert.equal(new Set(FORMULAS.map((f) => f.id)).size, FORMULAS.length);
  const units = new Set(FORMULAS.map((f) => f.unit));
  for (const u of ['frm5', 'frm7', 'qa1', 'qa5', 'qa9', 'fmp4', 'fmp6', 'fmp7', 'vrm1', 'vrm5', 'vrm7', 'vrm8', 'vrm10']) assert.ok(units.has(u), u);
  for (const f of FORMULAS) {
    assert.ok(f.name && f.tex && f.example, f.id);
    assert.ok(f.vars.length >= 1 && f.vars.every(([a, b]) => a && b), f.name);
    assert.ok(f.cards.length >= 1, 'Karte fehlt: ' + f.name);
  }
});

test('Formelsammlung: KaTeX rendert jede Formel, Variable und jedes Beispiel ohne Fehler', () => {
  for (const f of FORMULAS) {
    const html = [renderRich('$$' + f.tex + '$$', katex), renderRich(f.example, katex), ...f.vars.map(([a, b]) => renderRich('$' + a + '$ ' + b, katex))].join('');
    assert.ok(!html.includes('math-error'), f.name + ': ' + (html.match(/math-error" title="([^"]*)"/) || [])[1]);
    assert.ok(html.includes('katex'), f.name);
  }
});

test('Formelsammlung: Beispielwerte wurden im Build doppelt gerechnet (Bericht)', () => {
  assert.ok(report.formelsammlung.mit_gerechnetem_beispiel_und_gegenprobe >= 90);
  assert.equal(report.formelsammlung.formeln, FORMULAS.length);
});

test('Formelsammlung: Kartenverknüpfungen zeigen auf existierende Karten desselben Bereichs', () => {
  const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  for (const f of FORMULAS) for (const id of f.cards) { assert.ok(byId[id], f.name); assert.equal(byId[id].area, f.area, f.name); }
  const sharpe = FORMULAS.find((f) => f.name === 'Sharpe Ratio');
  assert.ok(sharpe.cards.some((id) => /Sharpe/.test(byId[id].front)), 'Sharpe → Sharpe-Karte');
  const withCards = formulasForCard(FORMULAS, sharpe.cards[0]);
  assert.ok(withCards.includes(sharpe));
});

test('Formelsuche: Stichwort, mehrere Wörter, Umlaute, Bereich, Thema', () => {
  const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  const t = Object.fromEntries(UNITS.map((u) => [u.id, u.title]));
  const S = (q, o = {}) => searchFormulas(FORMULAS, q, { cardsById: byId, unitTitles: t, ...o });
  assert.equal(S('').length, FORMULAS.length);
  assert.ok(S('sharpe').some((f) => f.name === 'Sharpe Ratio'));
  assert.ok(S('SHARPE').length === S('sharpe').length);
  assert.ok(S('duration konvexität').some((f) => /Konvexität/.test(f.name)));
  assert.ok(S('konvexitat').length === S('konvexität').length && S('konvexitat').length > 0, 'Umlaut-tolerant');
  assert.ok(S('black scholes').length >= 2);
  assert.ok(S('sigma').length > 20, 'LaTeX-Namen durchsuchbar');
  assert.equal(S('xyzzy').length, 0);
  assert.ok(S('', { area: 'QA' }).every((f) => f.area === 'QA'));
  assert.ok(S('', { unit: 'vrm5' }).every((f) => f.unit === 'vrm5') && S('', { unit: 'vrm5' }).length >= 4);
  assert.equal(norm('Größe ÄÖÜ'), 'grosse aou');
});
