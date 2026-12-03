// Automatisch erzeugt (npm run content): Part-2-Vorschau Marktrisiko
export const PART2_SECTIONS = [{"id": "var", "title": "VaR & Expected Shortfall"}, {"id": "bt", "title": "Backtesting"}, {"id": "ts", "title": "Zinsstrukturmodelle"}, {"id": "frtb", "title": "FRTB-Grundlagen"}];
export const PART2_CARDS = [
{
"id": "p_a4009f8e15",
"section": "var",
"front": "VaR vs. ES – Kernunterschied in einem Satz?",
"back": "VaR ist ein Quantil (Schwelle), ES der Mittelwert der Verluste jenseits dieser Schwelle; ES berücksichtigt die Tailform und ist kohärent."
},
{
"id": "p_859a52ed0b",
"section": "var",
"front": "Marginaler VaR vs. inkrementeller VaR?",
"back": "**Marginal**: Ableitung nach einer Gewichtung. **Inkrementell**: Änderung des Portfolio-VaR, wenn die Position vollständig hinzukommt/entfällt."
},
{
"id": "p_cbddb0ba3f",
"section": "var",
"front": "Euler-Zerlegung?",
"back": "$$VaR=\\sum_i w_i\\frac{\\partial VaR}{\\partial w_i}$$ Komponenten-VaRs addieren sich zum Gesamt-VaR (Homogenität Grad 1)."
},
{
"id": "p_5804c748bb",
"section": "var",
"front": "Zeitaggregation: Wann scheitert $\\sqrt T$?",
"back": "Bei Autokorrelation, Vola-Clustering, Sprüngen oder Optionsprofilen; besser: direkte Mehr-Tages-Simulation."
},
{
"id": "p_61ec3e7f76",
"section": "var",
"front": "Liquiditätsadjustierter VaR (exogen)?",
"back": "$$LVaR=VaR+\\tfrac12V\\,(\\bar s+z\\,\\sigma_s)$$ Spread-Kosten für die Liquidation zusätzlich zum Marktrisiko."
},
{
"id": "p_6d37e2790d",
"section": "var",
"front": "Endogenes Liquiditätsrisiko?",
"back": "Eigene Verkäufe bewegen den Preis (Marktwirkung); bei großen Positionen oder Stress besonders relevant."
},
{
"id": "p_78af7823a1",
"section": "var",
"front": "Extremwerttheorie: Peaks over Threshold?",
"back": "Überschreitungen über $u$ ~ verallgemeinerte Pareto-Verteilung mit Form $\\xi$ und Skala $\\beta$."
},
{
"id": "p_33a49a2c80",
"section": "var",
"front": "VaR und ES aus der GPD?",
"back": "$$VaR_q=u+\\frac{\\beta}{\\xi}\\left[\\left(\\frac nN_u(1-q)\\right)^{-\\xi}-1\\right],\\quad ES_q=\\frac{VaR_q}{1-\\xi}+\\frac{\\beta-\\xi u}{1-\\xi}$$"
},
{
"id": "p_e19fe276e5",
"section": "var",
"front": "Hill-Schätzer?",
"back": "Schätzer des Tail-Index aus den $k$ größten Beobachtungen: $\\hat\\xi=\\frac1k\\sum_{i=1}^k\\ln\\frac{X_{(i)}}{X_{(k+1)}}$."
},
{
"id": "p_25516723ee",
"section": "var",
"front": "Bedeutung des Formparameters ξ?",
"back": "$\\xi>0$: Fat Tail (Pareto-artig), $\\xi=0$: exponentiell, $\\xi<0$: beschränkter Tail. Momente existieren nur für $\\xi<1/k$."
},
{
"id": "p_e3fe0ccd6f",
"section": "var",
"front": "Stressed VaR / Stressed ES?",
"back": "Kalibrierung der Risikofaktoren auf eine historische Stressperiode, um prozyklische Kapitalentlastung in ruhigen Phasen zu vermeiden."
},
{
"id": "p_d921943c6a",
"section": "var",
"front": "Full Revaluation vs. Sensitivitätsansatz?",
"back": "Full Revaluation bewertet jedes Szenario neu (genau, teuer). Sensitivitäten (Delta-Gamma) sind schnell, aber bei Nichtlinearität ungenau."
},
{
"id": "p_2d457f86cd",
"section": "var",
"front": "Modellrisiko des VaR?",
"back": "Verteilungsannahme, Datenfenster, Parameterschätzung und Bewertungsmodelle beeinflussen das Ergebnis. Gegenmittel: Backtests, Modellvalidierung, Benchmarks."
},
{
"id": "p_1fcafb0a12",
"section": "var",
"front": "ES-Schätzung bei historischer Simulation?",
"back": "Mittel der $(1-c)\\,n$ größten Verluste; hohe Stichprobenunsicherheit bei kleinen $n$."
},
{
"id": "p_52cfe3740d",
"section": "bt",
"front": "Ausnahmequote beim Backtest – erwartete Verteilung?",
"back": "Anzahl der Ausnahmen $\\sim\\text{Bin}(n,1-c)$, Erwartung $n(1-c)$."
},
{
"id": "p_dc3b90431c",
"section": "bt",
"front": "Kupiec-POF-Teststatistik?",
"back": "$$LR_{POF}=-2\\ln\\frac{(1-p)^{n-x}p^x}{(1-x/n)^{n-x}(x/n)^x}\\sim\\chi^2_1$$ ($p=1-c$, $x$ Ausnahmen)."
},
{
"id": "p_4001743ce3",
"section": "bt",
"front": "Unconditional vs. Conditional Coverage?",
"back": "Unconditional prüft nur die Häufigkeit, Conditional zusätzlich die Unabhängigkeit der Ausnahmen (Christoffersen)."
},
{
"id": "p_16fb3695dd",
"section": "bt",
"front": "Basel-Ampel – Plus-Faktor?",
"back": "Grün 0–4: +0; Gelb 5–9: +0,40 bis +0,85; Rot ≥ 10: +1,00 auf den Multiplikator 3."
},
{
"id": "p_1589cd478d",
"section": "bt",
"front": "Warum Hypothetical vs. Actual P&L?",
"back": "Hypothetisches P&L (unveränderte Positionen) testet das Modell; tatsächliches P&L enthält Handelsaktivität und Gebühren."
},
{
"id": "p_3538ce03d4",
"section": "bt",
"front": "Backtesting von ES?",
"back": "Schwieriger, da ES nicht elicitierbar ist: Tests über Verlustüberschreitungen im Tail (z. B. Acerbi-Székely) oder indirekt über mehrere VaR-Niveaus."
},
{
"id": "p_304da0a7ee",
"section": "bt",
"front": "Fehlerarten beim Backtest?",
"back": "Typ I: korrektes Modell wird abgelehnt. Typ II: falsches Modell wird nicht erkannt; mit 250 Tagen ist die Power gering."
},
{
"id": "p_cc4b02ae7f",
"section": "bt",
"front": "Ausnahmen-Cluster – Hinweis?",
"back": "Zeitliche Häufung spricht für Volatilitäts-Anpassungsfehler (zu träge Schätzung) und verletzt die Unabhängigkeit."
},
{
"id": "p_2c3b43142e",
"section": "bt",
"front": "P&L Attribution?",
"back": "Vergleicht risikotheoretisches P&L (Modell) mit hypothetischem P&L des Front Office, um Schwächen im Risikofaktorabdeckung aufzudecken."
},
{
"id": "p_94072c25ad",
"section": "bt",
"front": "Konsequenz bei zu vielen Ausnahmen?",
"back": "Höherer Kapitalmultiplikator, ggf. Rückfall auf Standardansatz und Modellüberarbeitung."
},
{
"id": "p_2ecc9ef2f4",
"section": "bt",
"front": "Unterschied Ausnahmen bei 99 % vs. 97,5 %?",
"back": "Erwartet bei 250 Tagen: 2,5 bzw. 6,25 Ausnahmen; FRTB testet beide Niveaus."
},
{
"id": "p_3a6a2330c2",
"section": "ts",
"front": "Vasicek-Modell?",
"back": "$$dr=a(b-r)\\,dt+\\sigma\\,dW$$ Mean Reversion zu $b$ mit Geschwindigkeit $a$; negative Zinsen möglich."
},
{
"id": "p_fb1c4a7064",
"section": "ts",
"front": "CIR-Modell?",
"back": "$$dr=a(b-r)\\,dt+\\sigma\\sqrt r\\,dW$$ Zinsen bleiben nichtnegativ, wenn $2ab\\ge\\sigma^2$ (Feller-Bedingung)."
},
{
"id": "p_ba55a5b3b6",
"section": "ts",
"front": "Ho-Lee-Modell?",
"back": "$$dr=\\theta(t)\\,dt+\\sigma\\,dW$$ Passt die aktuelle Kurve exakt an, aber ohne Mean Reversion."
},
{
"id": "p_1fb2348b5e",
"section": "ts",
"front": "Hull-White (Extended Vasicek)?",
"back": "$$dr=\\big(\\theta(t)-ar\\big)dt+\\sigma\\,dW$$ Mean Reversion und perfekte Kalibrierung an die Anfangskurve."
},
{
"id": "p_c9bd557f15",
"section": "ts",
"front": "Affine Zinsmodelle – Nullkuponpreis?",
"back": "$$P(t,T)=A(t,T)\\,e^{-B(t,T)\\,r(t)}$$ Vasicek: $B=\\frac{1-e^{-a(T-t)}}{a}$."
},
{
"id": "p_35a435d1dd",
"section": "ts",
"front": "Black-Derman-Toy?",
"back": "Lognormales Kurzfristzinsmodell im Binomialbaum, kalibriert an Kurve und Volatilitätsstruktur; keine negativen Zinsen."
},
{
"id": "p_d0621bd063",
"section": "ts",
"front": "Arbitragefreie vs. Gleichgewichtsmodelle?",
"back": "Arbitragefrei (Ho-Lee, HW, BDT) fitten die aktuelle Kurve per Zeitfunktion; Gleichgewichtsmodelle (Vasicek, CIR) leiten die Kurve aus Parametern ab."
},
{
"id": "p_5019e3424f",
"section": "ts",
"front": "Nelson-Siegel-Kurve?",
"back": "Parametrische Zinskurve mit Level, Slope und Curvature: $$y(\\tau)=\\beta_0+\\beta_1\\frac{1-e^{-\\tau/\\lambda}}{\\tau/\\lambda}+\\beta_2\\!\\left(\\frac{1-e^{-\\tau/\\lambda}}{\\tau/\\lambda}-e^{-\\tau/\\lambda}\\right)$$"
},
{
"id": "p_39963ff9ee",
"section": "ts",
"front": "Hauptkomponenten der Zinskurve?",
"back": "Level (Parallelverschiebung ≈ 90 %), Slope (Steilheit), Curvature (Krümmung): erklären zusammen > 95 % der Varianz."
},
{
"id": "p_597e6f4b08",
"section": "ts",
"front": "HJM-Rahmen?",
"back": "Modelliert die gesamte Forward-Kurve; Arbitragefreiheit legt den Drift fest: $\\mu(t,T)=\\sigma(t,T)\\int_t^T\\sigma(t,u)\\,du$."
},
{
"id": "p_13a316003e",
"section": "ts",
"front": "Mean Reversion – Wirkung auf die Volatilität langer Zinsen?",
"back": "Bei Mean Reversion sinkt die Volatilität langer Zinsen relativ zu kurzen; ohne sie sind Zinsen aller Laufzeiten gleich volatil."
},
{
"id": "p_91e921aeb3",
"section": "ts",
"front": "Zinsrisiko-Kennzahlen im Modellrahmen?",
"back": "Duration/Konvexität sind modellabhängig; effektive Kennzahlen aus Re-Bewertung unter verschobenen Kurven."
},
{
"id": "p_ac3494315f",
"section": "ts",
"front": "Short-Rate-Modell – Optionen auf Anleihen?",
"back": "Caps/Floors und Bondoptionen lassen sich in affinen Modellen mit Jamshidian-Zerlegung oder geschlossenen Formeln bewerten."
},
{
"id": "p_1d650f0d88",
"section": "frtb",
"front": "FRTB – Zweck in einem Satz?",
"back": "Überarbeitung der Marktrisikokapitalregeln (Basel) mit schärferer Handels-/Anlagebuchabgrenzung, ES statt VaR und liquiditätsabhängigen Horizonten."
},
{
"id": "p_3e72979404",
"section": "frtb",
"front": "ES-Niveau unter FRTB?",
"back": "97,5 % Expected Shortfall, kalibriert auf die Stressperiode (anstelle 99 %-VaR plus Stressed VaR)."
},
{
"id": "p_8c056f40a1",
"section": "frtb",
"front": "Liquiditätshorizonte?",
"back": "Gestaffelt 10, 20, 40, 60, 120 Tage je Risikofaktor-Klasse; längere Horizonte für illiquide Faktoren (z. B. wichtige Zinskurven 10 Tage, Kredit-Spreads deutlich länger)."
},
{
"id": "p_232515fe00",
"section": "frtb",
"front": "Standardised Approach (SA) – Bestandteile?",
"back": "Sensitivitätsbasierte Methode (Delta, Vega, Curvature) + Default Risk Charge + Residual Risk Add-on."
},
{
"id": "p_6f3c140743",
"section": "frtb",
"front": "Internal Models Approach (IMA)?",
"back": "Deskweise Genehmigung; Voraussetzungen: Backtesting und P&L-Attribution bestanden; Kapital aus ES, DRC und NMRF."
},
{
"id": "p_682a43c5dc",
"section": "frtb",
"front": "Non-Modellable Risk Factors (NMRF)?",
"back": "Risikofaktoren ohne ausreichend beobachtbare Preise; werden mit eigenem Stress-Szenario-Kapital belegt."
},
{
"id": "p_9aea2a0642",
"section": "frtb",
"front": "Default Risk Charge (DRC)?",
"back": "Kapital für Ausfallrisiko von Handelsbuchpositionen (99,9 % VaR über 1 Jahr), ersetzt IRC."
},
{
"id": "p_0ad0876d2c",
"section": "frtb",
"front": "Trading Book/Banking Book Boundary?",
"back": "Strengere, positionsbezogene Zuordnung (Handelsabsicht, Marktbewertung); Umbuchungen nur selten, mit Aufsichtsgenehmigung und Kapitalnachteil."
},
{
"id": "p_120d614b7e",
"section": "frtb",
"front": "Backtesting-Anforderungen im IMA (Desk-Ebene)?",
"back": "250 Tage; mehr als 12 Ausnahmen bei 99 % oder mehr als 30 bei 97,5 % führen zu Kapitalaufschlag/Rückfall in den SA."
},
{
"id": "p_547ca8ec48",
"section": "frtb",
"front": "Gesamtkapital im IMA (vereinfacht)?",
"back": "$$K=\\max\\big(ES_{t-1},\\,m_c\\cdot ES_{avg}\\big)+DRC+NMRF$$ mit Multiplikator $m_c\\ge1{,}5$."
},
{
"id": "p_6c741a9c7c",
"section": "frtb",
"front": "Aggregation im ES des IMA?",
"back": "Teilportfolios werden zu einem Gesamt-ES verrechnet, mit stufenweiser Skalierung nach Liquiditätshorizonten: $$ES=\\sqrt{ES_T(P)^2+\\sum_{j\\ge2}\\Big(ES_T(P,j)\\sqrt{\\tfrac{LH_j-LH_{j-1}}{T}}\\Big)^2}$$"
},
{
"id": "p_49c7c70708",
"section": "frtb",
"front": "Warum ES statt VaR?",
"back": "Kohärenz und Tail-Sensitivität: ES erfasst die Höhe extremer Verluste und beeinflusst Kapital stärker bei Fat Tails."
}
];
