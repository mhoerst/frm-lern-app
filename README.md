# FRM Lern-App · Part I (Mai 2027)

Offline-fähige Lern-App (PWA) für **GARP FRM Part I**: Lernplan, Karteikarten mit Spaced Repetition, Übungsfragen und Mock-Prüfungen. Läuft komplett im Browser, ohne Server und ohne Konto, auf dem iPhone und dem Mac (Safari → *Zum Home-Bildschirm* bzw. *Zum Dock hinzufügen*).

## Funktionen

- **Lernplan**: Aus Prüfungstermin und Wochenstunden entsteht ein Wochenplan über 42 Lerneinheiten, gewichtet nach GARP (Foundations 20 %, Quant 20 %, Markets & Products 30 %, Valuation & Risk Models 30 %). Am Ende stehen Wiederholungs- und Mock-Wochen. Aufgaben lassen sich abhaken. Liegst du zurück, verteilt der Plan den Rest neu und zeigt die nötigen Stunden pro Woche. Mit der Option *Fixed-Income-Vorwissen* bekommen Zins-, Swap-, Bond- und MBS-Einheiten 60 % der Zeit.
- **4 feste Mock-Prüfungen** (Quiz → Prüfungssimulation): je 100 Fragen in 4 Stunden, Gewichte Foundations 20 · Quant 20 · Markets & Products 30 · Valuation & Risk Models 30, alle 42 Themen in jeder Prüfung, keine Frage doppelt (400 verschiedene Fragen, davon über 100 neue, doppelt verifizierte Rechenfragen). Timer läuft über den Startzeitpunkt weiter, auch nach Neuladen; Prüfungsmodus ohne Feedback. Auswertung nach Bereich **und** Thema, danach die **Schwächen-Analyse**: Themen unter 70 % (mind. 2 Fragen) ziehen 4–8 Karten (max. 30) in die Spaced Repetition vor (neue Karten starten im Lernmodus, bekannte werden fällig, Ease −0,1).
- **Formelsammlung** (`#/formeln`): 107 Formeln nach Thema mit KaTeX, erklärten Variablen, gerechnetem Mini-Beispiel (im Build doppelt berechnet) und Links zu den passenden Karten (und von jeder Karte zurück). Volltextsuche, umlauttolerant, Filter nach Bereich und Thema.
- **Karteikarten**: 499 Karten mit Formeln (KaTeX, lokal eingebunden). Wiederholung nach SM-2 mit Lernschritten und den Bewertungen *Nochmal*, *Schwer*, *Gut* und *Leicht*. Neue Karten werden pro Tag begrenzt. Eigene Karten lassen sich anlegen, vorhandene bearbeiten, beides mit Live-Vorschau.
- **Quiz**: 658 eigene Fragen im FRM-Stil mit Lösungsweg (keine GARP-Originalfragen). 449 Rechenfragen werden beim Build automatisch nachgerechnet; die 369 neuen Rechenfragen sind parametrisiert und je mit einer unabhängigen Zweitrechnung abgesichert (Bericht: `content/verification_report.json`). Es gibt Themen-Quiz mit sofortigem Feedback und Mock-Prüfungen mit 20, 50 oder 100 Fragen nach GARP-Gewichten, mit Timer (2,4 min pro Frage), Markierungen und Auswertung je Bereich.
- **Lernmethoden** (nur Verfahren mit belastbarer Evidenz, Infoseite `#/lernen` mit Quellen): Vorab-Festlegung der eigenen Sicherheit vor Aufdecken bzw. Antworten (abschaltbar in den Einstellungen), Themen mischen (Interleaving) im Quiz, Kalibrierungstabelle (Einschätzung vs. Ergebnis) und eine kurze abendliche Schlafwiederholung der heutigen Fehler.
- **Part 2 Vorschau Marktrisiko** (`#/part2`): 50 Karten zu VaR/ES, Backtesting, Zinsstrukturmodellen und FRTB zum Selbsttest. Nicht im Wiederholungsplan.
- **Übersicht**: Fortschritt gegen den Plan, Lernserie, fällige Karten, gewichtete Trefferquote, schwächste Themen und GARP-Fristen.
- **Daten**: Alles liegt in `localStorage`. Mit JSON-Export und -Import ziehst du deinen Stand auf ein anderes Gerät um (z. B. iPhone ↔ Mac). Dark Mode folgt dem System oder lässt sich fest einstellen.

## Entwicklung

```bash
npm install          # KaTeX + playwright-core (nur für Tests)
npm test             # Unit-Tests: SRS, Lernplan, Statistik, Store, Inhalte/KaTeX, Mocks, Schwächen→SRS, Formelsammlung
npm run content      # content/*.py + content/gen → public/js/data/*.js (prüft alle Rechenfragen doppelt)
python3 tools/build_content.py --verify-only   # nur die Verifikation, ohne Dateien zu schreiben
python3 tools/gen_sw.py   # Service-Worker-Precache neu erzeugen (nach jeder Änderung in public/)
npm run e2e          # Headless-Browser-Test + Screenshots (braucht Chrome, Pfad via $CHROME)
npm run serve        # lokal unter http://localhost:8080
```

Struktur:

- `public/` ist die fertige statische Seite. GitLab Pages veröffentlicht sie direkt, es gibt keinen Build-Schritt.
- `public/js/srs.js`, `plan.js`, `stats.js` und `store.js` enthalten die reine Logik und sind getestet.
- `content/*.py` sind die Quelltexte der Karten und Fragen, mit Rechenprüfungen. `content/gen/` erzeugt die neuen Rechenfragen (Hauptrechnung + unabhängige Gegenprobe; Abweichungen werden verworfen und im Bericht protokolliert), `cards_*.py` enthalten die neuen Karten, `cards_p2.py` die Part-2-Vorschau.
- `public/js/mock.js` (Auswertung, Schwächen-Analyse, Einspeisung in die SRS), `public/js/formulas.js` (Suche), `content/formulas.py` (Formeln + Beispiele + Gegenproben), `content/gen/calc_mock.py` (neue Mock-Rechenfragen), `content/mockbuild.py` (Auswahl der 4 Mocks).
- `public/js/learning.js` enthält Interleaving, Kalibrierung und die Abend-Wiederholung (getestet).
- `tests/` enthält die Unit-Tests (`node --test`) und den E2E-Test (`tests/e2e/run.mjs`).

Hinweis: FRM® und GARP® sind Marken der Global Association of Risk Professionals. Diese App ist ein privates Lernwerkzeug und nicht mit GARP verbunden.
