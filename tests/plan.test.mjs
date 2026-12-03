import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePlan, computeUnitHours, weekCounts, mondayOf, fmtDate, areaProgress, FI_FACTOR } from '../public/js/plan.js';
import { AREAS, UNITS } from '../public/js/curriculum.js';

const base = { examDate: '2027-05-08', planStart: '2026-12-03', today: '2026-12-03', weeklyHours: 10 };
const sumH = (items) => items.reduce((a, it) => a + it.hours, 0);

test('Wochenraster: Montag-basiert, letzte Woche ist Prüfungswoche', () => {
  const p = generatePlan(base);
  assert.equal(fmtDate(mondayOf('2026-12-03')), '2026-11-30');
  assert.equal(p.weeks[0].start, '2026-11-30');
  const last = p.weeks.at(-1);
  assert.equal(last.type, 'exam');
  assert.ok(last.start <= '2027-05-08' && last.end >= '2027-05-08');
  assert.equal(p.totals.totalWeeks, 22);
});

test('Wiederholungs- und Mock-Wochen liegen am Ende, in richtiger Reihenfolge', () => {
  const p = generatePlan(base);
  const types = p.weeks.map((w) => w.type);
  assert.deepEqual(types.slice(-5), ['revision', 'revision', 'mock', 'mock', 'exam']);
  assert.ok(p.weeks.filter((w) => w.type === 'mock').every((w) => w.items.some((i) => /Mock-Prüfung/.test(i.title))));
  assert.deepEqual(weekCounts(22), { mockWeeks: 2, revisionWeeks: 2, contentWeeks: 18 });
  assert.deepEqual(weekCounts(8), { mockWeeks: 1, revisionWeeks: 1, contentWeeks: 6 });
});

test('alle Einheiten werden vollständig und in Reihenfolge eingeplant', () => {
  const p = generatePlan(base);
  const items = p.weeks.flatMap((w) => w.items.filter((i) => i.kind === 'unit'));
  const order = [...new Set(items.map((i) => i.unitId))];
  assert.deepEqual(order, UNITS.map((u) => u.id));
  for (const u of UNITS) {
    const h = sumH(items.filter((i) => i.unitId === u.id));
    assert.ok(Math.abs(h - p.unitHours[u.id]) < 1e-6, u.id);
  }
});

test('Wochenkapazität wird eingehalten, Inhalt endet vor der Wiederholung', () => {
  const p = generatePlan(base);
  for (const w of p.weeks.filter((w) => w.type === 'content')) assert.ok(w.plannedHours <= 10 + 1e-6, `Woche ${w.index}: ${w.plannedHours}`);
  const lastContent = Math.max(...p.weeks.filter((w) => w.items.some((i) => i.kind === 'unit')).map((w) => w.index));
  assert.ok(lastContent < p.weeks.findIndex((w) => w.type === 'revision'));
});

test('GARP-Gewichte: ohne Vorwissen entspricht die Bereichszeit den Gewichten (±1 %)', () => {
  const h = computeUnitHours({ capacity: 200, fiDiscount: false });
  const total = Object.values(h).reduce((a, b) => a + b, 0);
  for (const a of AREAS) {
    const share = UNITS.filter((u) => u.area === a.id).reduce((s, u) => s + h[u.id], 0) / total;
    assert.ok(Math.abs(share - a.weight) < 0.01, `${a.id}: ${share}`);
  }
});

test('Fixed-Income-Vorwissen verkürzt FI-Einheiten relativ', () => {
  const on = computeUnitHours({ capacity: 200, fiDiscount: true });
  const off = computeUnitHours({ capacity: 200, fiDiscount: false });
  assert.ok(on.vrm5 < off.vrm5);
  assert.ok(on.vrm7 > off.vrm7);
  const ratioOn = on.vrm5 / on.vrm7, ratioOff = off.vrm5 / off.vrm7;
  assert.ok(Math.abs(ratioOn / ratioOff - FI_FACTOR) < 0.08);
});

test('im Plan: Fortschritt wird erkannt (ahead / on-track / behind)', () => {
  const today = '2027-01-25';
  const p0 = generatePlan({ ...base, today });
  assert.equal(p0.totals.status, 'behind');
  assert.ok(p0.totals.behindHours > 0);
  // alle bis jetzt vorgesehenen Einheiten erledigen
  const done = {};
  for (const w of p0.weeks) if (w.type === 'past') for (const it of w.items) if (it.kind === 'unit') done[it.unitId] = true;
  const p1 = generatePlan({ ...base, today, done });
  assert.notEqual(p1.totals.status, 'behind');
  const allDone = Object.fromEntries(UNITS.slice(0, 30).map((u) => [u.id, true]));
  assert.equal(generatePlan({ ...base, today, done: allDone }).totals.status, 'ahead');
});

test('Rückstand: Restinhalt wird auf verbleibende Wochen verdichtet und h/Woche steigt', () => {
  const p = generatePlan({ ...base, today: '2027-02-15' });
  assert.equal(p.totals.status, 'behind');
  assert.ok(p.totals.overloaded);
  assert.ok(p.totals.requiredWeeklyHours > 10);
  const items = p.weeks.slice(p.currentWeek).flatMap((w) => w.items.filter((i) => i.kind === 'unit'));
  assert.equal(new Set(items.map((i) => i.unitId)).size, UNITS.length);
  const revIdx = p.weeks.findIndex((w) => w.type === 'revision');
  assert.ok(p.weeks.slice(revIdx).every((w) => !w.items.some((i) => i.kind === 'unit')));
  for (const w of p.weeks.slice(p.currentWeek, revIdx)) assert.ok(w.plannedHours <= p.totals.requiredWeeklyHours + 0.1);
});

test('Vorsprung: früher fertig → Pufferwochen vor der Wiederholung', () => {
  const done = Object.fromEntries(UNITS.slice(0, 35).map((u) => [u.id, true]));
  const p = generatePlan({ ...base, today: '2026-12-21', done });
  assert.ok(p.weeks.some((w) => w.type === 'buffer'));
  assert.equal(p.totals.overloaded, false);
});

test('sehr später Start: Inhalt frisst Wiederholung, Mock bleibt', () => {
  const p = generatePlan({ ...base, today: '2027-04-19' });
  assert.ok(p.weeks.some((w) => w.type === 'mock'));
  const unitWeeks = p.weeks.filter((w) => w.items.some((i) => i.kind === 'unit') && w.type !== 'past');
  assert.ok(unitWeeks.length >= 1);
  const items = unitWeeks.flatMap((w) => w.items.filter((i) => i.kind === 'unit'));
  assert.equal(new Set(items.map((i) => i.unitId)).size, UNITS.length);
});

test('Prüfungsdatum ändern verschiebt die Wochenzahl; ungültige Stunden werfen', () => {
  const p = generatePlan({ ...base, examDate: '2027-08-13' });
  assert.ok(p.totals.totalWeeks > 30);
  assert.throws(() => generatePlan({ ...base, weeklyHours: 0 }));
});

test('areaProgress summiert erledigte Stunden je Bereich', () => {
  const p = generatePlan(base);
  const done = { frm1: true, frm2: true };
  const ap = areaProgress(p, done);
  const frm = ap.find((a) => a.area === 'FRM');
  assert.equal(frm.unitsDone, 2);
  assert.ok(Math.abs(frm.done - (p.unitHours.frm1 + p.unitHours.frm2)) < 1e-9);
});
