// End-to-End-Test im Headless-Browser + Screenshots der Hauptansichten.
// Aufruf: node tests/e2e/run.mjs [screenshotDir]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { CARDS, QUESTIONS } from '../../public/js/data/content.js';
import { schedule, newCardState } from '../../public/js/srs.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public');
const SHOTS = path.resolve(process.argv[2] || path.join(ROOT, '../../frm-lern-app-screens'));
fs.mkdirSync(SHOTS, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;

const results = [];
const check = (name, cond, extra = '') => { results.push({ name, ok: !!cond }); console.log(`${cond ? '✔' : '✖'} ${name}${extra ? ' – ' + extra : ''}`); };

// Demo-Zustand: Planstart 16.11.2026, erste Einheiten erledigt, Karten und Quiz teilweise bearbeitet
function demoState() {
  const DAY = 864e5, T = Date.now();
  const s = {
    version: 1,
    settings: { examDate: '2027-05-08', planStart: '2026-11-16', weeklyHours: 10, fiDiscount: true, newPerDay: 15, theme: 'auto', mockSize: 50 },
    done: { frm1: '2026-11-18', frm2: '2026-11-20', frm3: '2026-11-24', frm4: '2026-11-27', frm5: '2026-12-01' },
    reviews: {}, reviewLog: [], attempts: [], customCards: [], editedCards: {}, hiddenCards: {}, activity: {}, newSeen: { date: '', count: 0 }, mocks: [],
  };
  const frmCards = CARDS.filter((c) => c.area === 'FRM').slice(0, 40);
  frmCards.forEach((c, i) => {
    let st = newCardState(); let t = T - 14 * DAY + i * 3600e3;
    const ratings = i % 7 === 0 ? [3, 1, 3, 3] : [3, 3, 3];
    for (const r of ratings) { st = schedule(st, r, t); s.reviewLog.push({ c: c.id, t: c.topic, a: c.area, r, ts: t }); t = st.due; }
    if (i % 4 === 0) st.due = T - 3600e3; // einige fällig
    s.reviews[c.id] = st;
  });
  const qs = QUESTIONS.filter((q) => ['frm1', 'frm2', 'frm3', 'frm4', 'frm5', 'qa1', 'qa2', 'frm7'].includes(q.topic));
  qs.forEach((q, i) => s.attempts.push({ q: q.id, topic: q.topic, area: q.area, ok: q.topic === 'frm5' || q.topic === 'qa2' ? i % 2 === 0 : i % 5 !== 0, ts: T - (20 - i) * DAY / 2, m: 'quiz' }));
  for (let d = 0; d < 16; d++) {
    if (d === 9) continue;
    const date = new Date(T - d * DAY); const iso = new Date(date.getTime() - date.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    s.activity[iso] = { cards: 10 + ((d * 7) % 25), questions: d % 3 ? 4 : 0, tasks: d % 4 === 0 ? 1 : 0 };
  }
  return s;
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox'] });
const errors = [];
async function newPage(opts) {
  const ctx = await browser.newContext({ ...opts, acceptDownloads: true });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
  page.on('dialog', (d) => d.accept());
  return { ctx, page };
}
const shot = async (page, name, full = false) => { await page.evaluate(() => document.querySelectorAll('.toast').forEach((t) => t.remove())); await page.waitForTimeout(250); await page.screenshot({ path: path.join(SHOTS, name), fullPage: full }); };
const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: 'light', locale: 'de-DE', timezoneId: 'Europe/Berlin' };

try {
  // ---------- 1. Frischer Start (mobil) ----------
  {
    const { ctx, page } = await newPage(mobile);
    await page.goto(BASE);
    await page.waitForSelector('.hero');
    check('Übersicht rendert beim ersten Start', await page.isVisible('text=Noch'));
    check('KaTeX geladen', await page.evaluate(() => typeof window.katex?.renderToString === 'function'));
    await page.click('#tabbar a[href="#/plan"]');
    await page.waitForSelector('.week.current');
    const weeks = await page.locator('details.week').count();
    check('Lernplan zeigt alle Wochen bis zur Prüfung', weeks >= 20, `${weeks} Wochen`);
    check('Wiederholungs- und Mock-Wochen vorhanden', (await page.locator('text=Wiederholung').count()) > 0 && (await page.locator('.chip', { hasText: 'Mock-Prüfungen' }).count()) === 2);
    // Aufgabe abhaken
    await page.locator('.week.current label.task').first().click();
    await page.waitForTimeout(200);
    check('Aufgabe abhaken speichert', await page.evaluate(() => Object.keys(window.__frm.state.done).length === 1));
    // Wochenstunden ändern → Plan passt sich an
    const before = await page.locator('details.week').count();
    await page.fill('#weeklyHours', '6');
    await page.press('#weeklyHours', 'Enter');
    await page.locator('#weeklyHours').blur();
    await page.waitForTimeout(300);
    check('Wochenstunden ändern aktualisiert Einstellungen', await page.evaluate(() => window.__frm.state.settings.weeklyHours === 6));
    check('Wochenanzahl bleibt an Prüfungstermin gebunden', (await page.locator('details.week').count()) === before);
    await page.fill('#weeklyHours', '10'); await page.locator('#weeklyHours').blur(); await page.waitForTimeout(200);

    // Karteikarten
    await page.click('#tabbar a[href="#/karten"]');
    await page.waitForSelector('[data-action="commit"]');
    check('Karte: Vorab-Festlegung vor dem Aufdecken (Antwort noch verborgen)', (await page.locator('.flash .back').count()) === 0 && (await page.locator('[data-action="commit"]').count()) === 3);
    await shot(page, '03-karteikarte-frage-mobil.png');
    await page.click('[data-action="commit"][data-c="u"]');
    await page.waitForSelector('.rate');
    check('Rückseite und 4 Bewertungsknöpfe mit Intervallen', (await page.locator('.rate button').count()) === 4 && (await page.locator('.rate small').first().textContent()).includes('min'));
    await shot(page, '04-karteikarte-antwort-mobil.png');
    await page.click('.rate .r3');
    await page.waitForTimeout(150);
    check('Bewertung speichert SRS-Zustand', await page.evaluate(() => Object.keys(window.__frm.state.reviews).length === 1 && window.__frm.state.reviewLog.length === 1));
    check('Vorab-Sicherheit der Karte gespeichert', await page.evaluate(() => window.__frm.state.reviewLog[0].cf === 'u'));
    // Tastatur
    await page.keyboard.press(' ');
    await page.keyboard.press('4');
    await page.waitForTimeout(150);
    check('Tastaturbedienung (Leertaste, 1–4)', await page.evaluate(() => window.__frm.state.reviewLog.length === 2));

    // Karte anlegen
    await page.goto(BASE + '#/karten/verwalten');
    await page.waitForSelector('#card-q');
    await page.fill('#card-q', 'Duration');
    await page.waitForTimeout(150);
    const hits = await page.locator('#card-list li').count();
    check('Kartensuche filtert', hits > 0 && hits < 40, `${hits} Treffer`);
    await page.click('[data-action="new-card"]');
    await page.selectOption('#f-area', 'VRM');
    await page.selectOption('#f-topic', 'vrm5');
    await page.fill('#f-front', 'Eigene Karte: DV01 eines 10-Mio.-Bonds mit $D_{mod}=5$ zu pari?');
    await page.fill('#f-back', '$$DV01 = 5 \\times 10\\,\\text{Mio.} \\times 0{,}0001 = 5.000$$');
    await page.waitForTimeout(150);
    check('Live-Vorschau rendert Formel', (await page.locator('#f-preview .katex-display').count()) === 1);
    await shot(page, '08-karte-bearbeiten-mobil.png');
    await page.click('[data-action="save-card"]');
    await page.waitForTimeout(150);
    check('Eigene Karte gespeichert', await page.evaluate(() => window.__frm.state.customCards.length === 1));

    // Quiz
    await page.goto(BASE + '#/quiz');
    await page.waitForSelector('[data-action="start-quiz"]');
    await page.click('[data-action="qh-area"][data-area="VRM"]');
    await page.click('[data-action="qh-count"][data-n="5"]');
    await page.click('[data-action="start-quiz"]');
    await page.waitForSelector('.opt');
    await page.locator('.opt').first().click();
    check('Quiz: ohne Sicherheitsangabe keine Auflösung', (await page.locator('.expl').count()) === 0);
    await page.click('[data-action="qconf"][data-c="s"]');
    await page.locator('.opt').first().click();
    await page.waitForSelector('.expl');
    check('Quiz zeigt Feedback und Erklärung', await page.isVisible('.expl') && (await page.locator('.opt.correct').count()) === 1);
    await shot(page, '05-quiz-feedback-mobil.png');
    for (let i = 0; i < 4; i++) { await page.click('[data-action="next-q"]'); await page.click(`[data-action="qconf"][data-c="${['s', 'u', 'g', 'u'][i]}"]`); await page.locator('.opt').nth(i % 4).click(); }
    await page.click('[data-action="next-q"]');
    await page.waitForSelector('text=von 5 richtig');
    check('Quiz-Auswertung nach 5 Fragen', true);
    check('Antworten protokolliert', await page.evaluate(() => window.__frm.state.attempts.length === 5));
    check('Sicherheit je Antwort protokolliert', await page.evaluate(() => window.__frm.state.attempts.every((a) => ['s', 'u', 'g'].includes(a.conf))));

    // Interleaving: gemischtes Quiz, Themen wechseln durchgehend
    await page.goto(BASE + '#/quiz');
    await page.waitForSelector('#qh-inter');
    await page.locator('#qh-inter').check();
    await page.click('[data-action="qh-count"][data-n="20"]');
    await page.click('[data-action="start-inter"]');
    await page.waitForSelector('.opt');
    check('Gemischtes Quiz startet', await page.isVisible('.q-text'));
    await shot(page, '17-quiz-gemischt-mobil.png');
    await page.goto(BASE + '#/quiz');
    await page.waitForSelector('.section');
    check('Kalibrierung: Tabelle sichtbar', (await page.locator('text=Kalibrierung').count()) > 0);
    const wrongToday = await page.evaluate(() => window.__frm.state.attempts.some((a) => !a.ok));
    check('Schlafwiederholung erscheint genau dann, wenn heute Fehler vorliegen', ((await page.locator('[data-action="sleep-q"]').count()) > 0) === wrongToday);
    await page.locator('text=Kalibrierung').first().scrollIntoViewIfNeeded();
    await shot(page, '18-kalibrierung-mobil.png');
    await page.goto(BASE + '#/lernen');
    await page.waitForSelector('text=Abrufen statt Wiederlesen');
    check('Infoseite Lernmethoden mit Quellen', (await page.locator('li:has-text("Roediger")').count()) === 1);
    await shot(page, '19-lernmethoden-mobil.png');
    await page.goto(BASE + '#/part2');
    await page.waitForSelector('details.p2');
    check('Part-2-Vorschau zeigt Karten', (await page.locator('details.p2').count()) >= 45);
    await page.locator('details.p2').first().click();
    await shot(page, '16-part2-vorschau-mobil.png');

    // Mock
    await page.goto(BASE + '#/quiz');
    await page.click('[data-action="qh-mock"][data-n="20"]');
    await page.click('[data-action="start-mock"]');
    await page.waitForSelector('#mock-timer');
    const t1 = await page.textContent('#mock-timer');
    check('Mock-Timer startet bei 48 Minuten', /0:4[78]:/.test(t1), t1);
    for (let i = 0; i < 12; i++) { await page.locator('.opt').nth((i * 3) % 4).click(); if (i < 19) await page.click('[data-action="mock-next"]'); }
    await page.click('[data-action="mock-flag"]');
    await shot(page, '06-mock-pruefung-mobil.png');
    await page.locator('[data-action="mock-submit"]').first().click();
    await page.waitForSelector('text=Mock-Auswertung');
    check('Mock-Auswertung mit Bereichstabelle', (await page.locator('table tbody tr').count()) === 4);
    await shot(page, '07-mock-auswertung-mobil.png');
    check('Mock gespeichert', await page.evaluate(() => window.__frm.state.mocks.length === 1 && window.__frm.state.attempts.length === 25));

    // Export
    await page.goto(BASE + '#/einstellungen');
    await page.waitForSelector('[data-action="export"]');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('[data-action="export"]')]);
    const exported = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
    check('JSON-Export enthält Fortschritt', exported.app === 'frm-lern-app' && exported.customCards.length === 1 && exported.mocks.length === 1);
    // Reset + Import
    await page.click('[data-action="reset"]');
    await page.waitForTimeout(200);
    check('Reset leert Daten', await page.evaluate(() => window.__frm.state.attempts.length === 0));
    await page.goto(BASE + '#/einstellungen');
    await page.setInputFiles('#import-file', { name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(exported)) });
    await page.waitForTimeout(400);
    check('JSON-Import stellt Daten wieder her', await page.evaluate(() => window.__frm.state.attempts.length === 25 && window.__frm.state.customCards.length === 1));

    // Offline
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForTimeout(500);
    await page.reload();
    await page.evaluate(() => navigator.serviceWorker.ready);
    await ctx.setOffline(true);
    await page.goto(BASE + '#/karten');
    await page.waitForSelector('.flash, .empty', { timeout: 5000 });
    check('Offline: App lädt aus dem Service-Worker-Cache', await page.evaluate(() => !!navigator.serviceWorker.controller) && (await page.locator('.katex').count()) >= 0);
    await page.goto(BASE + '#/quiz');
    check('Offline: Quiz verfügbar', await page.isVisible('[data-action="start-quiz"]'));
    await ctx.setOffline(false);
    await ctx.close();
  }

  // ---------- 2. Screenshots mit Demo-Daten ----------
  const state = demoState();
  async function seeded(opts) {
    const r = await newPage(opts);
    await r.page.addInitScript((s) => { if (!localStorage.getItem('frm-lern-app-v1')) localStorage.setItem('frm-lern-app-v1', s); }, JSON.stringify(state));
    return r;
  }
  {
    const { ctx, page } = await seeded(mobile);
    await page.goto(BASE);
    await page.waitForSelector('.hero');
    check('Demo: Übersicht zeigt Schwächste Themen', (await page.locator('[data-action="quiz-topic"]').count()) > 0);
    await shot(page, '01-uebersicht-mobil.png');
    await shot(page, '01b-uebersicht-mobil-ganz.png', true);
    await page.goto(BASE + '#/plan');
    await page.waitForSelector('.week.current');
    await shot(page, '02-lernplan-mobil.png');
    await page.goto(BASE + '#/einstellungen');
    await shot(page, '09-einstellungen-mobil.png');
    await ctx.close();
  }
  {
    const { ctx, page } = await seeded({ ...mobile, colorScheme: 'dark' });
    await page.goto(BASE);
    await page.waitForSelector('.hero');
    check('Dark Mode aktiv bei System-Dunkel', await page.evaluate(() => document.documentElement.dataset.theme === 'dark'));
    await shot(page, '10-uebersicht-mobil-dunkel.png');
    await page.goto(BASE + '#/karten');
    await page.waitForSelector('[data-action="commit"]');
    await page.click('[data-action="commit"][data-c="s"]');
    await shot(page, '11-karteikarte-mobil-dunkel.png');
    await ctx.close();
  }
  {
    const desk = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'de-DE', timezoneId: 'Europe/Berlin' };
    const { ctx, page } = await seeded(desk);
    await page.goto(BASE);
    await page.waitForSelector('.hero');
    check('Desktop: Seitenleiste sichtbar', await page.isVisible('.sidebar'));
    await shot(page, '12-uebersicht-desktop.png', true);
    await page.goto(BASE + '#/quiz');
    await page.waitForSelector('[data-action="start-quiz"]');
    await shot(page, '13-quiz-start-desktop.png', true);
    await page.goto(BASE + '#/plan');
    await shot(page, '14-lernplan-desktop.png');
    await ctx.close();
    const d2 = await seeded({ ...desk, colorScheme: 'dark' });
    await d2.page.goto(BASE + '#/karten/verwalten');
    await d2.page.waitForSelector('#card-list li');
    await shot(d2.page, '15-karten-verwalten-desktop-dunkel.png');
    await d2.ctx.close();
  }
} catch (e) {
  console.error(e);
  results.push({ name: 'Ausnahme: ' + e.message, ok: false });
} finally {
  await browser.close();
  server.close();
}
const relevantErrors = errors.filter((e) => !/favicon|ERR_INTERNET_DISCONNECTED/.test(e));
check('Keine JavaScript-Fehler in der Konsole', relevantErrors.length === 0, relevantErrors.slice(0, 5).join(' | '));
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} E2E-Prüfungen bestanden. Screenshots: ${SHOTS}`);
process.exit(failed.length ? 1 : 0);
