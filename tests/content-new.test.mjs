import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import katex from 'katex';
import { CARDS, QUESTIONS } from '../public/js/data/content.js';
import { PART2_CARDS, PART2_SECTIONS } from '../public/js/data/part2.js';
import { tokenize } from '../public/js/richtext.js';

const report = JSON.parse(fs.readFileSync(new URL('../content/verification_report.json', import.meta.url), 'utf8'));

test('Erweiterung: Umfang (≥ 650 Fragen, ≥ 490 Karten, ≥ 45 Part-2-Karten)', () => {
  assert.ok(QUESTIONS.length >= 650, `Fragen ${QUESTIONS.length}`);
  assert.ok(CARDS.length >= 490, `Karten ${CARDS.length}`);
  assert.ok(PART2_CARDS.length >= 45, `Part 2 ${PART2_CARDS.length}`);
});

test('neue Inhalte: Gewichte 20/20/30/30 bei Fragen exakt, bei Karten ±6 Punkte', () => {
  const q = report.neue_fragen_je_bereich, c = report.neue_karten_je_bereich;
  const nq = Object.values(q).reduce((a, b) => a + b, 0), nc = Object.values(c).reduce((a, b) => a + b, 0);
  assert.ok(nq >= 480, `neue Fragen ${nq}`);
  for (const [a, w] of [['FRM', 0.2], ['QA', 0.2], ['FMP', 0.3], ['VRM', 0.3]]) {
    assert.ok(Math.abs(q[a] / nq - w) < 0.02, `Fragen ${a}: ${q[a] / nq}`);
    assert.ok(Math.abs(c[a] / nc - w) < 0.06, `Karten ${a}: ${c[a] / nc}`);
  }
});

test('Verifikation: jede neue Rechenfrage wurde in Python doppelt berechnet (Build-Prüfung läuft grün)', (t) => {
  const r = spawnSync('python3', ['tools/build_content.py', '--verify-only'], { cwd: new URL('..', import.meta.url).pathname, encoding: 'utf8' });
  if (r.error && r.error.code === 'ENOENT') t.diagnostic('python3 nicht verfügbar (z. B. node:alpine in der CI): Live-Verifikation übersprungen, Bericht wird trotzdem geprüft');
  else { assert.equal(r.status, 0, r.stdout + r.stderr); assert.match(r.stdout, /VERIFY OK/); }
  assert.ok(report.neue_rechenfragen_verifiziert >= 330, `verifiziert: ${report.neue_rechenfragen_verifiziert}`);
  // Alle Vorlagen mit Verwürfen sind dokumentiert, nichts Unverifiziertes im Content
  const droppedTotal = report.verwerfen.length;
  assert.equal(droppedTotal, Object.values(report.vorlagen).reduce((a, v) => a + v.dropped, 0));
});

test('Verifikation: Rechenfragen haben Zahlen-Optionen und die richtige Antwort steht in der Erklärung nicht im Widerspruch (Stichprobe in JS neu gerechnet)', () => {
  const num = (s) => Number(s.replace(/\./g, '').replace(',', '.').replace(/[^\d.\-−]/g, '').replace('−', '-'));
  let capm = 0, el = 0, sharpe = 0, ret = 0;
  for (const q of QUESTIONS) {
    let m;
    if ((m = q.q.match(/^Risikofreier Zins ([\d,]+) %, erwartete Marktrendite ([\d,]+) %, Beta einer Aktie ([\d,]+)\. Erwartete Rendite nach CAPM\?/))) {
      const [rf, rm, b] = [num(m[1]), num(m[2]), num(m[3])]; const exp = rf + b * (rm - rf);
      assert.ok(Math.abs(num(q.options[q.answer]) - exp) < 0.006, q.q); capm++;
    }
    if ((m = q.q.match(/^Kredit über ([\d,]+) Mio\. EUR, 1-Jahres-Ausfallwahrscheinlichkeit ([\d,]+) %, Recovery Rate ([\d,]+) %\./))) {
      const exp = num(m[2]) / 100 * (1 - num(m[3]) / 100) * num(m[1]) * 1000;
      assert.ok(Math.abs(num(q.options[q.answer]) - exp) < 0.06, q.q); el++;
    }
    if ((m = q.q.match(/erzielt im Schnitt ([\d,]+) % p\. a\. bei einer Volatilität von ([\d,]+) %; der risikofreie Zins beträgt ([\d,]+) %\. Sharpe/))) {
      const exp = (num(m[1]) - num(m[3])) / num(m[2]);
      assert.ok(Math.abs(num(q.options[q.answer]) - exp) < 0.0006, q.q); sharpe++;
    }
    if ((m = q.q.match(/^Kassakurs ([\d,]+) \(USD je EUR\), USD-Zins ([\d,]+) %, EUR-Zins ([\d,]+) % \(stetig\)\. Fairer ([\d,]+)-Jahres-Terminkurs/))) {
      const exp = num(m[1]) * Math.exp((num(m[2]) - num(m[3])) / 100 * num(m[4]));
      assert.ok(Math.abs(num(q.options[q.answer]) - exp) < 6e-5, q.q); ret++;
    }
  }
  assert.ok(capm >= 4 && el >= 4 && sharpe >= 4 && ret >= 3, `Stichproben: ${capm}/${el}/${sharpe}/${ret}`);
});

test('neue Fragen: IDs eindeutig, genau eine richtige Option, keine doppelten Fragetexte', () => {
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
  assert.equal(new Set(QUESTIONS.map((q) => q.q)).size, QUESTIONS.length);
  for (const q of QUESTIONS) {
    assert.equal(new Set(q.options).size, 4, q.id);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    assert.ok(q.options.every((o) => o.trim().length > 0), q.id);
  }
});

test('Karten und Part-2-Karten: eindeutige IDs und Vorderseiten, Formeln gültiges KaTeX', () => {
  const all = [...CARDS.map((c) => c.id), ...PART2_CARDS.map((c) => c.id)];
  assert.equal(new Set(all).size, all.length);
  const fronts = [...CARDS, ...PART2_CARDS].map((c) => c.front);
  assert.equal(new Set(fronts).size, fronts.length);
  const secs = new Set(PART2_SECTIONS.map((s) => s.id));
  assert.equal(secs.size, 4);
  for (const c of PART2_CARDS) {
    assert.ok(secs.has(c.section), c.id);
    for (const t of [c.front, c.back]) {
      assert.equal(((t.match(/\$/g) || []).length) % 2, 0, t.slice(0, 60));
      for (const tok of tokenize(t)) if (tok.type === 'math') assert.doesNotThrow(() => katex.renderToString(tok.value, { displayMode: tok.display, throwOnError: true, strict: 'ignore' }), tok.value);
    }
  }
  for (const s of PART2_SECTIONS) assert.ok(PART2_CARDS.some((c) => c.section === s.id), s.id);
});
