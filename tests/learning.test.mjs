import test from 'node:test';
import assert from 'node:assert/strict';
import { interleave, adjacentSame, calibration, todaysMisses, dayOf, CONF } from '../public/js/learning.js';
import { QUESTIONS } from '../public/js/data/content.js';

const seeded = (seed = 7) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

test('Interleaving: keine direkt aufeinanderfolgenden gleichen Themen, wenn vermeidbar; nichts geht verloren', () => {
  const pool = QUESTIONS.filter((q) => ['vrm4', 'vrm5', 'vrm7', 'fmp5'].includes(q.topic)).slice(0, 80);
  const out = interleave(pool, seeded());
  assert.equal(out.length, pool.length);
  assert.equal(new Set(out.map((q) => q.id)).size, pool.length);
  // Bei vier Themen mit Rest-Ungleichgewicht darf höchstens am Ende gleiche Nachbarschaft auftreten
  assert.ok(adjacentSame(out) <= 2, `gleiche Nachbarn: ${adjacentSame(out)}`);
  const first12 = out.slice(0, 12);
  assert.equal(adjacentSame(first12), 0);
  assert.ok(new Set(first12.map((q) => q.topic)).size >= 3);
});

test('Interleaving: ein einziges Thema bleibt unverändert lang, gemischte Gruppen werden verteilt', () => {
  const one = Array.from({ length: 5 }, (_, i) => ({ id: i, topic: 'a' }));
  assert.equal(interleave(one, seeded()).length, 5);
  const two = [...Array(4).fill({ topic: 'a' }), ...Array(4).fill({ topic: 'b' })];
  assert.equal(adjacentSame(interleave(two, seeded())), 0);
});

test('Kalibrierung: Treffer je Stufe, Abstand zum Richtwert, Urteil', () => {
  const mk = (conf, ok, n) => Array.from({ length: n }, (_, i) => ({ conf, ok: i < ok }));
  const c = calibration([...mk('s', 9, 10), ...mk('u', 6, 10), ...mk('g', 3, 10)]);
  assert.equal(c.total, 30);
  assert.equal(c.rows[0].acc, 0.9);
  assert.ok(Math.abs(c.rows[0].gap) < 1e-9);
  assert.equal(c.verdict, 'calibrated');
  const over = calibration([...mk('s', 5, 10), ...mk('u', 5, 10)]);
  assert.equal(over.verdict, 'overconfident');
  const under = calibration([...mk('s', 9, 10), ...mk('g', 8, 10)]);
  assert.equal(under.verdict, 'underconfident');
  assert.equal(calibration([{ ok: true }, { conf: 'x', ok: false }]).total, 0);
  assert.equal(calibration([]).verdict, null);
  assert.ok(c.brier >= 0 && c.brier < 0.2);
  assert.equal(CONF.length, 3);
});

test('Schlafwiederholung: nur heutige, zuletzt falsch beantwortete Fragen und „Nochmal“-Karten', () => {
  const day = (d, h) => new Date(2026, 11, d, h, 0, 0).getTime();
  const attempts = [
    { q: 'a', ok: false, ts: day(3, 10), m: 'quiz' },
    { q: 'a', ok: true, ts: day(3, 15), m: 'quiz' },   // später korrigiert → nicht mehr offen
    { q: 'b', ok: false, ts: day(3, 11), m: 'quiz' },
    { q: 'c', ok: false, ts: day(2, 11), m: 'quiz' },  // gestern
    { q: 'd', ok: false, ts: day(3, 12), m: 'mock' },  // Mock zählt nicht
  ];
  const log = [{ c: 'x', r: 1, ts: day(3, 9) }, { c: 'y', r: 3, ts: day(3, 9) }, { c: 'z', r: 1, ts: day(3, 9) }, { c: 'z', r: 3, ts: day(3, 18) }];
  const m = todaysMisses(attempts, log, '2026-12-03');
  assert.deepEqual(m.questions, ['b']);
  assert.deepEqual(m.cards, ['x']);
  assert.equal(dayOf(day(3, 23)), '2026-12-03');
  const many = Array.from({ length: 30 }, (_, i) => ({ q: 'q' + i, ok: false, ts: day(3, 10), m: 'quiz' }));
  assert.equal(todaysMisses(many, [], '2026-12-03').questions.length, 10);
});
