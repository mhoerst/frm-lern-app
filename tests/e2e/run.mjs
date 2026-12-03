// End-to-End-Test im Headless-Browser + Screenshots der Hauptansichten.
// Aufruf: node tests/e2e/run.mjs [screenshotDir]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { CARDS, QUESTIONS } from '../../public/js/data/content.js';
import { EXTRA_MOCKS } from '../../public/js/data/mocks_extra.js';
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
  // ---------- 3. Feste Mocks, Auswertung, Schwächen → Karten, Formelsammlung ----------
  {
    const { ctx, page } = await seeded(mobile);
    await page.goto(BASE + '#/quiz');
    await page.waitForSelector('#fixed-mocks');
    check('Quiz-Seite zeigt 8 feste Mocks (4 aus der Fragenbank, 4 exklusiv)', (await page.locator('[data-action="start-fixed"]').count()) === 8 && (await page.locator('.mock-tile.excl').count()) === 4);
    await page.click('[data-action="start-fixed"][data-id="m1"]');
    await page.waitForSelector('#mock-timer');
    const t = await page.textContent('#mock-timer');
    check('Fester Mock: Timer startet bei 4:00:00', /4:00:0\d|3:59:5\d/.test(t), t);
    check('Fester Mock: 100 Fragen in der Übersicht', (await page.locator('.qnav button').count()) === 100);
    check('Prüfungsmodus: kein Feedback und keine Erklärung während der Prüfung', (await page.locator('.expl').count()) === 0);
    await page.locator('.opt').nth(0).click();
    check('Prüfungsmodus: nach Antwort weiterhin keine Erklärung/Markierung richtig/falsch', (await page.locator('.expl, .opt.ok, .opt.bad, .opt.correct, .opt.wrong').count()) === 0);
    // Neuladen: Prüfung läuft weiter, Antworten bleiben
    await page.waitForTimeout(400);
    await page.reload();
    await page.waitForSelector('#mock-timer');
    check('Neuladen setzt die laufende Prüfung mit Antworten fort', await page.evaluate(() => Object.keys(window.__frm.state.activeMock.answers).length === 1) && (await page.locator('.qnav button.ans').count()) === 1);
    await shot(page, '20-mock-pruefung-frage-mobil.png');
    // Alle 100 Fragen beantworten: Foundations/Quant überwiegend falsch, Rest teils richtig
    const plan = await page.evaluate(() => { const m = window.__frm.state.activeMock; return m.qs.length; });
    for (let i = 0; i < plan; i++) {
      const pick = await page.evaluate((i) => { const m = window.__frm.state.activeMock; return { idx: m.idx, qid: m.qs[m.idx], order: m.order[m.qs[m.idx]] }; }, i);
      const q = QUESTIONS.find((x) => x.id === pick.qid);
      const wantRight = !(q.area === 'FRM' || q.area === 'QA') && i % 3 !== 0;
      const target = wantRight ? q.answer : (q.answer + 1) % 4;
      const pos = pick.order.indexOf(target);
      await page.locator('.opt').nth(pos).click();
      if (i < plan - 1) await page.click('[data-action="mock-next"]');
    }
    const dueBefore = await page.evaluate(() => Object.keys(window.__frm.state.reviews).length);
    await page.locator('[data-action="mock-submit"]').first().click();
    await page.waitForSelector('text=Mock-Auswertung');
    check('Auswertung: Bereichstabelle mit 4 Zeilen', (await page.locator('table tbody tr').count()) === 4);
    check('Auswertung nach Thema (42 Themen)', (await page.locator('.trow').count()) === 42);
    check('Schwächen-Analyse sichtbar mit vorgemerkten Karten', (await page.locator('#weakness .weak-list li').count()) >= 5 && /Karten.*vorgezogen/.test(await page.textContent('#weakness')));
    const st = await page.evaluate(() => { const s = window.__frm.state; const m = s.mocks[s.mocks.length - 1]; return { id: m.mockId, n: m.n, boosted: m.boosted, weak: m.weak.length, reviews: Object.keys(s.reviews).length, active: s.activeMock }; });
    check('Mock gespeichert, Schwächen in die Wiederholung eingespeist, aktive Prüfung gelöscht', st.id === 'm1' && st.n === 100 && st.boosted === 30 && st.reviews > dueBefore && st.active === null, JSON.stringify(st));
    await shot(page, '21-mock-auswertung-schwaechen-mobil.png');
    await page.locator('#weakness').scrollIntoViewIfNeeded();
    await shot(page, '22-mock-schwaechenanalyse-mobil.png');
    await page.click('[data-testid="to-cards"]');
    await page.waitForSelector('[data-action="commit"], .flash');
    const dueNow = await page.evaluate(() => { const s = window.__frm.state; return Object.values(s.reviews).filter((r) => r.state === 'learning' || r.due <= Date.now() + 864e5).length; });
    check('Karten-Tab zeigt die vorgemerkten Karten als fällig', dueNow >= 30, String(dueNow));
    await page.goto(BASE + '#/quiz');
    await page.waitForSelector('#fixed-mocks');
    check('Quiz-Seite zeigt Bestwert des abgelegten Mocks', await page.locator('.mock-tile', { hasText: 'Bestwert' }).count() === 1);
    await ctx.close();
  }
  {
    const { ctx, page } = await seeded(mobile);
    await page.goto(BASE + '#/formeln');
    await page.waitForSelector('.formula');
    const total = await page.locator('.formula').count();
    check('Formelsammlung zeigt alle Formeln mit KaTeX', total >= 100 && (await page.locator('.formula .katex-display').count()) === total, String(total));
    check('Jede Formel hat Variablen, Beispiel und Kartenlinks', (await page.locator('.formula .fx-vars dt').count()) >= total && (await page.locator('.formula .fx-ex').count()) === total && (await page.locator('.formula .fx-cards a').count()) >= total);
    await page.fill('#fx-q', 'sharpe');
    await page.waitForTimeout(150);
    const found = await page.locator('.formula h3').allTextContents();
    check('Suche „sharpe“ findet die Sharpe Ratio', found.includes('Sharpe Ratio') && found.length < 8, found.join(' | '));
    check('Suchzähler aktualisiert sich', /^\d+ von \d+$/.test(await page.textContent('#fx-count')));
    await page.fill('#fx-q', 'konvexitat');
    await page.waitForTimeout(150);
    check('Suche ist umlauttolerant (konvexitat → Konvexität)', (await page.locator('.formula').count()) >= 1);
    await page.fill('#fx-q', 'xyzzy');
    await page.waitForTimeout(100);
    check('Suche ohne Treffer zeigt Hinweis', (await page.locator('.formula').count()) === 0 && await page.isVisible('text=Keine Formel gefunden'));
    await page.fill('#fx-q', 'duration');
    await page.waitForTimeout(150);
    await shot(page, '23-formelsammlung-suche-mobil.png');
    await page.fill('#fx-q', 'sharpe');
    await page.waitForTimeout(150);
    await page.locator('.formula .fx-cards a').first().click();
    await page.waitForSelector('.flash');
    check('Kartenlink öffnet die zugehörige Karte inkl. Rückverweis auf Formeln', /Sharpe/i.test(await page.textContent('.flash')) && (await page.locator('a[href^="#/formeln?f="]').count()) >= 1);
    await shot(page, '24-formel-karte-mobil.png');
    await page.click('a[href^="#/formeln?f="]');
    await page.waitForSelector('.formula.hl');
    check('Formellink springt zur Formel und hebt sie hervor', (await page.locator('.formula.hl h3').textContent()).includes('Sharpe'));
    await page.goto(BASE + '#/formeln?unit=vrm5');
    await page.waitForSelector('.formula');
    check('Themenfilter per Link (vrm5)', (await page.locator('.formula').count()) >= 4 && (await page.locator('.fx-unit').count()) === 1);
    await ctx.close();
    const d = await seeded({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'de-DE', timezoneId: 'Europe/Berlin' });
    await d.page.goto(BASE + '#/formeln');
    await d.page.waitForSelector('.formula');
    await shot(d.page, '25-formelsammlung-desktop.png');
    await d.page.goto(BASE + '#/quiz');
    await d.page.waitForSelector('#fixed-mocks');
    await shot(d.page, '26-mock-uebersicht-desktop.png', true);
    await d.ctx.close();
  }
  // ---------- 4. Exklusive Mocks 5–8 und Prüfungsreife ----------
  {
    const XQ = Object.fromEntries(EXTRA_MOCKS.flatMap((m) => m.questions).map((q) => [q.id, q]));
    const { ctx, page } = await seeded(mobile);
    await page.goto(BASE + '#/bereitschaft');
    await page.waitForSelector('#ready-none');
    check('Prüfungsreife ohne Mock: keine Zahl, sondern Hinweis + Start-Button', (await page.locator('[data-testid="ready-p"]').count()) === 0 && await page.isVisible('#ready-none [data-action="start-fixed"][data-id="x1"]'));
    await page.locator('#ready-method summary').click();
    await shot(page, '27-pruefungsreife-ohne-daten-mobil.png');
    await page.click('#ready-none [data-action="start-fixed"][data-id="x1"]');
    await page.waitForSelector('#mock-timer');
    check('Exklusiver Mock 5 startet mit 4-h-Timer und 100 Fragen', /Mock-Prüfung 5/.test(await page.textContent('.topbar h1')) && /4:00:0\d|3:59:5\d/.test(await page.textContent('#mock-timer')) && (await page.locator('.qnav button').count()) === 100);
    check('Exklusiver Mock rendert KaTeX ohne Fehler', (await page.locator('.math-error').count()) === 0);
    const n = await page.evaluate(() => window.__frm.state.activeMock.qs.length);
    for (let i = 0; i < n; i++) {
      const pick = await page.evaluate(() => { const m = window.__frm.state.activeMock; return { qid: m.qs[m.idx], order: m.order[m.qs[m.idx]] }; });
      const q = XQ[pick.qid];
      const wantRight = q.area === 'VRM' ? i % 2 === 0 : i % 4 !== 0;   // VRM schwächer → größter Hebel
      const target = wantRight ? q.answer : (q.answer + 1) % 4;
      await page.locator('.opt').nth(pick.order.indexOf(target)).click();
      if (i === 40) await shot(page, '28-mock5-exklusiv-frage-mobil.png');
      if (i < n - 1) await page.click('[data-action="mock-next"]');
    }
    await page.locator('[data-action="mock-submit"]').first().click();
    await page.waitForSelector('text=Mock-Auswertung');
    const last = await page.evaluate(() => { const s = window.__frm.state; return s.mocks[s.mocks.length - 1]; });
    check('Mock 5 gespeichert mit Themen und Anteil bekannter Fragen = 0', last.mockId === 'x1' && last.n === 100 && last.seen === 0 && Object.keys(last.byTopic).length >= 38, JSON.stringify({ id: last.mockId, seen: last.seen, c: last.correct }));
    await page.click('[data-testid="to-readiness"]');
    await page.waitForSelector('#ready-main');
    const p1 = await page.textContent('[data-testid="ready-p"]');
    check('Prüfungsreife nach 1 Mock: Wahrscheinlichkeit + Warnung „wenig Daten“', /^\d{1,3} %$/.test(p1.trim()) && await page.isVisible('#ready-low'), p1);
    check('Prüfungsreife: 4 Bereiche, Szenarien 60/65/70 %, Hebel-Hinweis', (await page.locator('#ready-areas tbody tr').count()) === 4 && (await page.locator('#ready-score tbody tr').count()) === 3 && /Größter Hebel/.test(await page.textContent('#ready-areas')));
    check('Prüfungsreife: Bereichstabelle passt aufs iPhone (kein horizontales Scrollen)', await page.evaluate(() => { const t = document.querySelector('#ready-areas table'); const c = document.querySelector('#ready-areas'); return t.getBoundingClientRect().right <= c.getBoundingClientRect().right + 1 && document.documentElement.scrollWidth <= window.innerWidth + 1; }));
    check('Prüfungsreife: VRM (am schwächsten, 30 %) ist größter Hebel', /Valuation and Risk Models/.test(await page.textContent('#ready-areas p')));
    await shot(page, '29-pruefungsreife-ein-mock-mobil.png', true);
    await page.goto(BASE + '#/');
    await page.waitForSelector('#ready-home');
    check('Übersicht zeigt Prüfungsreife-Karte', /Bestehens-Wahrscheinlichkeit/.test(await page.textContent('#ready-home')));
    await page.locator('#ready-home').scrollIntoViewIfNeeded();
    await shot(page, '30-uebersicht-pruefungsreife-mobil.png');
    await ctx.close();
  }
  {
    // Zustand mit mehreren Mocks (inkl. Wiederholung und Kurz-Mock) → belastbare Schätzung, Desktop
    const DAY = 864e5, T = Date.now();
    const mk = (acc, daysAgo, id, n = 100) => { const byArea = {}; let c = 0; for (const [a, w] of Object.entries({ FRM: 20, QA: 20, FMP: 30, VRM: 30 })) { const k = Math.round(n * w / 100); const ok = Math.round(k * acc[a]); byArea[a] = { n: k, ok }; c += ok; } return { ts: T - daysAgo * DAY, n, correct: c, byArea, durationSec: 12000, ...(id ? { mockId: id, title: id[0] === 'x' ? 'Mock-Prüfung ' + (4 + Number(id.slice(1))) : 'Mock-Prüfung ' + id.slice(1) } : {}), seen: id && id[0] === 'm' ? 0.4 : 0 }; };
    const st2 = { ...state, mocks: [mk({ FRM: 0.6, QA: 0.55, FMP: 0.6, VRM: 0.55 }, 40, 'm1'), mk({ FRM: 0.7, QA: 0.6, FMP: 0.65, VRM: 0.6 }, 25, 'x1'), mk({ FRM: 0.9, QA: 0.9, FMP: 0.9, VRM: 0.9 }, 20, 'm1'), mk({ FRM: 0.7, QA: 0.7, FMP: 0.7, VRM: 0.7 }, 12, null, 10), mk({ FRM: 0.75, QA: 0.65, FMP: 0.7, VRM: 0.62 }, 9, 'x2'), mk({ FRM: 0.75, QA: 0.7, FMP: 0.72, VRM: 0.66 }, 2, 'x3')] };
    const r = await newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'de-DE', timezoneId: 'Europe/Berlin' });
    await r.page.addInitScript((s) => { localStorage.setItem('frm-lern-app-v1', s); }, JSON.stringify(st2));
    await r.page.goto(BASE + '#/bereitschaft');
    await r.page.waitForSelector('#ready-main');
    check('Mehrere Mocks: keine „wenig Daten“-Warnung, Verlaufsgrafik sichtbar', !(await r.page.isVisible('#ready-low')) && (await r.page.locator('svg.trend circle').count()) === 4);
    const hist = await r.page.textContent('#ready-history');
    check('Verlauf markiert Wiederholung und Kurz-Mock als „zählt nicht“', /nein – Wiederholung/.test(hist) && /nein – unter 20 Fragen/.test(hist));
    const p = Number((await r.page.textContent('[data-testid="ready-p"]')).replace(/\D/g, ''));
    check('Bestehens-Wahrscheinlichkeit plausibel (Ergebnisse ~70 %: zwischen 30 und 90 %)', p >= 30 && p <= 90, String(p));
    await shot(r.page, '31-pruefungsreife-desktop.png', true);
    await r.page.goto(BASE + '#/');
    await r.page.waitForSelector('#ready-home');
    await shot(r.page, '32-uebersicht-mit-pruefungsreife-desktop.png', true);
    await r.page.goto(BASE + '#/formeln');
    await r.page.fill('#fx-q', 'kupiec');
    await r.page.waitForTimeout(150);
    check('Formelsammlung-Ergänzung: Suche „kupiec“ findet den Kupiec-POF-Test', (await r.page.locator('.formula h3').allTextContents()).includes('Kupiec-POF-Test'));
    await r.page.fill('#fx-q', 'hamada');
    await r.page.waitForTimeout(150);
    check('Formelsammlung-Ergänzung: Hamada mit Beispiel und Kartenlink', (await r.page.locator('.formula').count()) === 1 && (await r.page.locator('.formula .fx-cards a').count()) >= 1);
    await r.page.fill('#fx-q', '');
    await r.page.waitForTimeout(150);
    check('Formelsammlung zeigt jetzt ≥ 140 Formeln', (await r.page.locator('.formula').count()) >= 140);
    await r.ctx.close();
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
