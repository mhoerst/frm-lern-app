import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { CARDS, QUESTIONS } from '../public/js/data/content.js';
import { UNITS, AREAS } from '../public/js/curriculum.js';
import { tokenize, renderRich } from '../public/js/richtext.js';

const unitIds = new Set(UNITS.map((u) => u.id));
const allTexts = [
  ...CARDS.flatMap((c) => [c.front, c.back]),
  ...QUESTIONS.flatMap((q) => [q.q, q.explanation, ...q.options]),
];

test('Mindestumfang: ≥ 200 Karten, ≥ 100 Fragen', () => {
  assert.ok(CARDS.length >= 200, `Karten: ${CARDS.length}`);
  assert.ok(QUESTIONS.length >= 100, `Fragen: ${QUESTIONS.length}`);
});

test('jede Einheit hat Karten und Fragen; Bereiche passen zu den Einheiten', () => {
  for (const u of UNITS) {
    assert.ok(CARDS.some((c) => c.topic === u.id), `Karten fehlen: ${u.id}`);
    assert.ok(QUESTIONS.some((q) => q.topic === u.id), `Fragen fehlen: ${u.id}`);
  }
  const areaOf = Object.fromEntries(UNITS.map((u) => [u.id, u.area]));
  for (const x of [...CARDS, ...QUESTIONS]) {
    assert.ok(unitIds.has(x.topic));
    assert.equal(x.area, areaOf[x.topic], x.id);
  }
});

test('Fragen: 4 eindeutige Optionen, gültiger Antwortindex, Erklärung vorhanden', () => {
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, q.id);
    assert.ok(q.answer >= 0 && q.answer < 4, q.id);
    assert.ok(q.explanation.length > 10, q.id);
  }
});

test('Fragen-Verteilung entspricht grob den GARP-Gewichten', () => {
  for (const a of AREAS) {
    const share = QUESTIONS.filter((q) => q.area === a.id).length / QUESTIONS.length;
    assert.ok(Math.abs(share - a.weight) < 0.08, `${a.id}: ${share.toFixed(2)}`);
  }
});

test('IDs sind eindeutig', () => {
  assert.equal(new Set(CARDS.map((c) => c.id)).size, CARDS.length);
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
});

test('alle Formeln sind gültiges KaTeX und $-Begrenzer sind paarig', () => {
  let n = 0;
  for (const t of allTexts) {
    const dollars = (t.match(/\$/g) || []).length;
    assert.equal(dollars % 2, 0, `ungerade $-Anzahl: ${t.slice(0, 80)}`);
    for (const tok of tokenize(t)) {
      if (tok.type !== 'math') continue;
      n++;
      assert.doesNotThrow(() => katex.renderToString(tok.value, { displayMode: tok.display, throwOnError: true, strict: 'ignore' }), `KaTeX-Fehler in: ${tok.value}`);
    }
    assert.ok(!renderRich(t, katex).includes('math-error'));
  }
  assert.ok(n > 300, `Formeln: ${n}`);
});

test('renderRich escaped HTML in Nutzertext', () => {
  const html = renderRich('<img src=x onerror=alert(1)> **fett** $x^2$', katex);
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('<strong>fett</strong>'));
  assert.ok(html.includes('katex'));
});
