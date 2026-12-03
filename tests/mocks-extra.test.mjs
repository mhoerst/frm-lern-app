import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import katex from 'katex';
import { QUESTIONS } from '../public/js/data/content.js';
import { MOCKS } from '../public/js/data/mocks.js';
import { EXTRA_MOCKS } from '../public/js/data/mocks_extra.js';
import { FORMULAS } from '../public/js/data/formulas.js';
import { AREAS, UNITS } from '../public/js/curriculum.js';
import { tokenize, renderRich } from '../public/js/richtext.js';

const UNIT_IDS = new Set(UNITS.map((u) => u.id));
const ALLX = EXTRA_MOCKS.flatMap((m) => m.questions);
const report = JSON.parse(fs.readFileSync(new URL('../content/mock_extra_report.json', import.meta.url)));
function renders(t) {
  for (const tok of tokenize(t)) if (tok.type === 'math') katex.renderToString(tok.value, { displayMode: tok.display, throwOnError: true, strict: 'ignore' });
  assert.ok(!renderRich(t, katex).includes('math-error'), t);
}

test('Mocks 5–8: 4 Prüfungen à 100 Fragen, GARP-Gewichte exakt', () => {
  assert.equal(EXTRA_MOCKS.length, 4);
  assert.deepEqual(EXTRA_MOCKS.map((m) => m.title), ['Mock-Prüfung 5', 'Mock-Prüfung 6', 'Mock-Prüfung 7', 'Mock-Prüfung 8']);
  for (const m of EXTRA_MOCKS) {
    assert.equal(m.questions.length, 100, m.id);
    const c = {}; for (const q of m.questions) c[q.area] = (c[q.area] || 0) + 1;
    for (const a of AREAS) assert.equal(c[a.id], a.weight * 100, `${m.id} ${a.id}`);
  }
});

test('Mocks 5–8: exklusiv – keine Überschneidung mit Fragenbank, Mocks 1–4 oder untereinander', () => {
  const ids = ALLX.map((q) => q.id); const texts = ALLX.map((q) => q.q);
  assert.equal(new Set(ids).size, 400); assert.equal(new Set(texts).size, 400);
  const bankIds = new Set(QUESTIONS.map((q) => q.id)); const bankTexts = new Set(QUESTIONS.map((q) => q.q));
  const mockIds = new Set(MOCKS.flatMap((m) => m.qs));
  for (const q of ALLX) { assert.ok(!bankIds.has(q.id) && !mockIds.has(q.id), q.id); assert.ok(!bankTexts.has(q.q), q.q); }
  assert.ok(new Set(MOCKS.map((m) => m.id)).size + EXTRA_MOCKS.length === new Set([...MOCKS, ...EXTRA_MOCKS].map((m) => m.id)).size, 'Mock-IDs eindeutig');
});

test('Mocks 5–8: Fragen vollständig, 4 verschiedene Optionen, gültige Themen, Mischung Rechnen/Konzept', () => {
  for (const q of ALLX) {
    assert.ok(UNIT_IDS.has(q.topic), q.topic); assert.ok(q.topic.startsWith(q.area.toLowerCase()), q.id);
    assert.equal(q.options.length, 4); assert.equal(new Set(q.options).size, 4, q.q);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
    assert.ok(q.explanation && q.explanation.length > 20, q.id);
    assert.ok(['calc', 'concept'].includes(q.kind));
  }
  for (const m of EXTRA_MOCKS) {
    const calc = m.questions.filter((q) => q.kind === 'calc').length;
    assert.ok(calc >= 40 && calc <= 70, `${m.id}: ${calc} Rechenfragen`);
    assert.ok(new Set(m.questions.map((q) => q.topic)).size >= 38, `${m.id}: Themenbreite`);
    const pos = m.questions.map((q) => q.answer); for (let k = 0; k < 4; k++) assert.ok(pos.filter((p) => p === k).length >= 12, `${m.id}: Antwort ${k} zu selten`);
  }
});

test('Mocks 5–8: alle Texte rendern fehlerfrei mit KaTeX', () => {
  for (const q of ALLX) { renders(q.q); q.options.forEach(renders); renders(q.explanation); }
});

test('Mocks 5–8: Bericht – jede Rechenfrage doppelt gerechnet, Abweichungen klein', () => {
  assert.equal(report.rechenfragen_geprueft, ALLX.filter((q) => q.kind === 'calc').length);
  assert.ok(report.max_abweichung_relativ < 1e-3, String(report.max_abweichung_relativ));
  assert.ok(Object.keys(report.vorlagen).length >= 100);
});

test('Formelsammlung: Ergänzung auf ≥ 140 Formeln, eindeutig, je Einheit zusammenhängend, rendert', () => {
  assert.ok(FORMULAS.length >= 140, String(FORMULAS.length));
  assert.equal(new Set(FORMULAS.map((f) => f.id)).size, FORMULAS.length);
  assert.equal(new Set(FORMULAS.map((f) => f.name)).size, FORMULAS.length);
  const seen = new Set(); let last = '';
  for (const f of FORMULAS) { if (f.unit !== last) { assert.ok(!seen.has(f.unit), 'Einheit zerstückelt: ' + f.unit); seen.add(f.unit); last = f.unit; } }
  for (const name of ['Sortino Ratio', 'Hamada (Beta und Verschuldung)', 'Kupiec-POF-Test', 'Komponenten-VaR', 'Internal Loss Multiplier', 'Lieferung beim Bond-Future']) assert.ok(FORMULAS.some((f) => f.name === name), name);
  for (const f of FORMULAS) { renders('$$' + f.tex + '$$'); renders(f.example); f.vars.forEach(([a, b]) => { renders('$' + a + '$'); renders(b); }); }
});

test('Mocks 5–8: keine Längen-Hinweise – richtige Antwort ist nicht systematisch die längste oder kürzeste Option', () => {
  const qs = ALLX.filter((q) => q.kind === 'concept');
  const uniq = (l, v) => l.filter((x) => x === v).length === 1;
  const longest = qs.filter((q) => { const l = q.options.map((o) => o.length); return l[q.answer] === Math.max(...l) && uniq(l, l[q.answer]); }).length / qs.length;
  const shortest = qs.filter((q) => { const l = q.options.map((o) => o.length); return l[q.answer] === Math.min(...l) && uniq(l, l[q.answer]); }).length / qs.length;
  assert.ok(longest <= 0.35, `richtig = längste in ${(longest * 100).toFixed(0)} %`);
  assert.ok(shortest <= 0.35, `richtig = kürzeste in ${(shortest * 100).toFixed(0)} %`);
});
