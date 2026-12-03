// Automatisch erzeugt (npm run mocks) – Mock-Prüfungen 5–8: exklusive Fragen, Rechenfragen doppelt geprüft
export const EXTRA_MOCKS = [
{
"id": "x1",
"title": "Mock-Prüfung 5",
"exclusive": true,
"questions": [
{
"id": "m_dc9ad7229b",
"area": "FMP",
"topic": "fmp9",
"kind": "calc",
"q": "Anleihe mit 4 % Kupon (halbjährlich, Kupontermine 15.01. und 15.07.), Valuta 25.04.2026. Um wie viel ist der Stückzins (je 100) nach Actual/Actual höher als nach 30/360 (negativ = niedriger)?",
"options": [
"1,1111",
"1,1050",
"−0,0061",
"−0,0152"
],
"answer": 2,
"explanation": "Act/Act: $100/181$ Tage → $1{,}1050$. 30/360: $100/180$ → $1{,}1111$. Differenz $−0{,}0061$."
},
{
"id": "m_9d2cd06147",
"area": "VRM",
"topic": "vrm5",
"kind": "concept",
"q": "Warum ist die Duration-Näherung für große Zinsänderungen ungenau?",
"options": [
"Kupons werden bei großen Zinsänderungen angepasst, die Duration gilt nicht mehr",
"Die Duration wird bei großen Zinsänderungen null, weil Kupons wegfallen",
"Die Preis-Rendite-Kurve ist konkav; die lineare Näherung unterschätzt den Anstieg",
"Die Preis-Rendite-Kurve ist konvex; die lineare Näherung ignoriert die Krümmung"
],
"answer": 3,
"explanation": "Bei positiver Konvexität unterschätzt die Duration Kursgewinne und überschätzt Kursverluste – der Konvexitätsterm ½C(Δy)² korrigiert."
},
{
"id": "m_1b37e66695",
"area": "VRM",
"topic": "vrm9",
"kind": "calc",
"q": "Einjahres-Migrationsmatrix (A, B, Ausfall D): A → A 0,92, A → B 0,075, A → D 0,005; B → A 0,05, B → B 0,90, B → D 0,05; D absorbierend. Zweijahres-Ausfallwahrscheinlichkeit eines A-Schuldners?",
"options": [
"1,000 %",
"1,335 %",
"0,997 %",
"0,687 %"
],
"answer": 1,
"explanation": "$P(D_2)=P_{AA}P_{AD}+P_{AB}P_{BD}+P_{AD}\\cdot1=1{,}335\\%$ – Migration nach B erhöht das Risiko deutlich über $2\\cdot PD_A$."
},
{
"id": "m_0bc329fd0f",
"area": "QA",
"topic": "qa9",
"kind": "concept",
"q": "Welche Aussage zu Korrelationen zwischen Finanzmärkten in Krisen ist empirisch am besten belegt?",
"options": [
"Sie steigen nur zwischen Anleihen, nicht zwischen Aktienmärkten",
"Sie bleiben über Konjunkturzyklen hinweg weitgehend stabil",
"Sie sinken in Stressphasen tendenziell – Diversifikation wirkt stärker",
"Sie steigen in Stressphasen tendenziell an – Diversifikation schwindet"
],
"answer": 3,
"explanation": "Dieser Effekt erklärt, warum Normalzeit-Korrelationen das Krisenrisiko unterschätzen – Stresstests setzen daher höhere Korrelationen an."
},
{
"id": "m_d379cf4a34",
"area": "FMP",
"topic": "fmp3",
"kind": "calc",
"q": "Eine Airline will 2.000.000 Gallonen Kerosin absichern, mit Heizöl-Futures (Kontraktgröße 50.000 Gallonen). Tagesvolatilität Kerosin 0,8 %, Futures 1,3 %, Korrelation 0,90. Optimale Kontraktzahl (ungerundet)?",
"options": [
"36,00",
"22,15",
"40,00",
"24,62"
],
"answer": 1,
"explanation": "$h^*=\\rho\\,\\sigma_S/\\sigma_F=0{,}5538$, $N^*=h^*Q_A/Q_F=0{,}5538\\cdot2.000.000/50.000=22{,}15$."
},
{
"id": "m_6af9c462a2",
"area": "VRM",
"topic": "vrm2",
"kind": "concept",
"q": "Was ist ein Hauptnachteil der historischen Simulation zur VaR-Berechnung?",
"options": [
"Sie kann nichtlineare Instrumente wie Optionen grundsätzlich nicht abbilden",
"Sie überschätzt Tail-Risiken systematisch, weil Krisen doppelt zählen",
"Das Fenster muss repräsentativ sein; neue Regime erfasst sie langsam",
"Sie erfordert eine Normalverteilungsannahme für alle Risikofaktoren"
],
"answer": 2,
"explanation": "Vorteile: keine Verteilungsannahme, Fat Tails und Nichtlinearität enthalten. Nachteile: Ghost Effects, begrenzte Daten. Abhilfe: Gewichtungen (Age, Volatility)."
},
{
"id": "m_a4d9eaeeba",
"area": "FRM",
"topic": "frm10",
"kind": "concept",
"q": "Was verlangt der GARP Code of Conduct im Umgang mit Interessenkonflikten?",
"options": [
"Tatsächliche und potenzielle Konflikte offenlegen und fair handeln",
"Konflikte durch Gebührennachlässe gegenüber dem Kunden ausgleichen",
"Nur Konflikte mit Kunden ab einem Volumen von 1 Mio. USD melden",
"Konflikte nur offenlegen, wenn tatsächlich ein Schaden entstanden ist"
],
"answer": 0,
"explanation": "Offenlegung und faires Verhalten gegenüber allen Parteien sind Kern der Regeln zu Interessenkonflikten."
},
{
"id": "m_38ea6aa3b1",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Anleihe mit 8 % Kupon (halbjährlich), Laufzeit 10 Jahre, Rendite 3 % (halbjährlich verzinst). Modifizierte Duration?",
"options": [
"7,3775",
"7,5988",
"7,4865",
"9,8522"
],
"answer": 2,
"explanation": "Macaulay-Duration $=7{,}5988$ Jahre; $D_{mod}=D_{Mac}/(1+y/2)=7{,}4865$. Gegenprobe: $-\\frac{1}{P}\\frac{\\Delta P}{\\Delta y}$ numerisch."
},
{
"id": "m_f800e03e08",
"area": "FRM",
"topic": "frm3",
"kind": "concept",
"q": "Welche Aufgabe gehört typischerweise zum Risikoausschuss des Aufsichtsrats (Board Risk Committee)?",
"options": [
"Die Risikomodelle validieren und die Ergebnisse unabhängig von der ersten Linie nachrechnen",
"Große Einzelgeschäfte vorab prüfen und als zweite Linie freigeben",
"Risikoappetit genehmigen und überwachen, ob das Risikoprofil darin bleibt",
"Die Limite je Händler festlegen und Überschreitungen sanktionieren"
],
"answer": 2,
"explanation": "Das Board legt Risikoappetit und Strategie fest und überwacht; operative Umsetzung liegt beim Management. Der CRO sollte direkten Zugang zum Risikoausschuss haben."
},
{
"id": "m_acb04c683f",
"area": "FMP",
"topic": "fmp5",
"kind": "concept",
"q": "Ein FRA-Käufer (Zahler des festen Satzes) profitiert, wenn …",
"options": [
"… der Referenzzins bei Fixing genau dem FRA-Satz entspricht",
"… der Referenzzins bei Fixing unter dem FRA-Satz liegt",
"… der Referenzzins bei Fixing über dem FRA-Satz liegt",
"… die Kurve bis zum Fixing flacher wird, egal wo es liegt"
],
"answer": 2,
"explanation": "Der Käufer sichert einen künftigen Kreditzins ab und erhält (L − K)·τ·N, diskontiert."
},
{
"id": "m_7a626e33b9",
"area": "QA",
"topic": "qa5",
"kind": "calc",
"q": "Aus 64 Monatsrenditen eines Hedgefonds: Mittelwert 1,4 %, Stichproben-Standardabweichung 4 %. Obergrenze des 99 %-Konfidenzintervalls für die mittlere Monatsrendite (Normalapproximation, in %)?",
"options": [
"2,563",
"2,688",
"1,561",
"11,703"
],
"answer": 1,
"explanation": "$\\bar x+z_{0{,}005}\\,s/\\sqrt n=1{,}4+2{,}5758\\cdot4/8=2{,}688$. Zweiseitig: $z=2{,}576$, nicht $2{,}326$."
},
{
"id": "m_487a06326e",
"area": "FRM",
"topic": "frm4",
"kind": "calc",
"q": "Ein Verbriefungspool verliert 12 % seines Nominals. Die Mezzanine-Tranche hat Attachment 5 % und Detachment 15 %. Welcher Anteil des Tranchennominals geht verloren?",
"options": [
"100,0 %",
"12,0 %",
"7,0 %",
"70,0 %"
],
"answer": 3,
"explanation": "Tranchenverlust $=\\min(\\max(L-A,0),D-A)/(D-A)$ mit $L=12\\%$, $A=5\\%$, $D=15\\%$ → $70{,}0\\%$."
},
{
"id": "m_10e4aa4928",
"area": "VRM",
"topic": "vrm4",
"kind": "calc",
"q": "Anleihe mit 6,5 % Kupon (halbjährlich), Restlaufzeit 7 Jahre, Kurs 121,25. Rendite bis Fälligkeit (Bond-Equivalent, halbjährlich verzinst)?",
"options": [
"3,132 %",
"5,361 %",
"3,100 %",
"6,500 %"
],
"answer": 2,
"explanation": "Löse $P=\\sum\\frac{c/2\\cdot100}{(1+y/2)^i}+\\frac{100}{(1+y/2)^{14}}$ numerisch: $y=3{,}100\\%$. Kurs über pari → Rendite unter Kupon."
},
{
"id": "m_c72dae17ab",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Collar: Aktie gekauft zu 80, Long Put K = 70 (Prämie 2,5), Short Call K = 90 (Prämie 3,5). Gesamtgewinn je Aktie bei S_T = 77?",
"options": [
"−1,00",
"−4,00",
"−2,00",
"−3,00"
],
"answer": 2,
"explanation": "Der Wert ist zwischen 70 und 90 gekappt: $\\min(\\max(S_T,70),90)-80-2{,}5+3{,}5=−2{,}00$."
},
{
"id": "m_63b271afa2",
"area": "QA",
"topic": "qa4",
"kind": "calc",
"q": "Ausfallindikatoren zweier Unternehmen: PD_A = 5 %, PD_B = 4 %, Korrelation der Ausfallindikatoren 0,2. Wahrscheinlichkeit, dass beide ausfallen?",
"options": [
"1,054 %",
"0,040 %",
"0,894 %",
"0,200 %"
],
"answer": 0,
"explanation": "$P(A\\cap B)=p_Ap_B+\\rho\\sqrt{p_A(1-p_A)p_B(1-p_B)}=1{,}054\\%$ (Unabhängigkeit wäre nur 0,20 %)."
},
{
"id": "m_59dc6b6080",
"area": "VRM",
"topic": "vrm2",
"kind": "concept",
"q": "Was ist das Ergebnis eines 'Clean'-Backtests im Vergleich zu einem 'Dirty'-Backtest?",
"options": [
"Clean: VaR gegen hypothetische P&L, aber ohne historische Marktdaten",
"Clean: tatsächliche P&L ohne Gebühren, aber mit Intraday-Handel",
"Clean: VaR gegen tatsächliche P&L inklusive Gebühren und Intraday-Handel",
"Clean: VaR gegen hypothetische P&L bei unveränderten Positionen"
],
"answer": 3,
"explanation": "Dirty (actual) P&L enthält Intraday-Handel, Gebühren und Provisionen, die der VaR nicht modelliert."
},
{
"id": "m_67fcdd49b7",
"area": "FMP",
"topic": "fmp10",
"kind": "calc",
"q": "MBS-Pool, Monat 20, Prepayment-Annahme 200 % PSA. Restsaldo 100 Mio., planmäßige Tilgung diesen Monat 0,5 Mio. Erwartete vorzeitige Tilgung (Mio.)?",
"options": [
"0,6890",
"0,6924",
"0,6633",
"7,9600"
],
"answer": 0,
"explanation": "CPR $=\\min(6\\%,0{,}2\\%\\cdot20)\\cdot200\\%=8{,}00\\%$, SMM $=1-(1-CPR)^{1/12}=0{,}6924\\%$. Prepayment $=SMM\\cdot(\\text{Saldo}-\\text{planm. Tilgung})=0{,}6890$ Mio."
},
{
"id": "m_d18ac91590",
"area": "QA",
"topic": "qa5",
"kind": "calc",
"q": "Die mittlere Tagesrendite (σ = 3 %) soll mit einem 99 %-Konfidenzintervall der halben Breite 0,50 % geschätzt werden. Mindestens benötigte Stichprobengröße?",
"options": [
"195",
"60",
"239",
"16"
],
"answer": 2,
"explanation": "$n\\ge (z\\sigma/E)^2=(2{,}576\\cdot3/0{,}50)^2=238{,}86$ → aufrunden auf 239."
},
{
"id": "m_9962c4e17a",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Portfolio 20 Mio. EUR, erwartete Rendite 12 % p. a., Volatilität 18 % p. a., Normalverteilung, 250 Handelstage. 20-Tages-VaR zum Niveau 99 % unter Berücksichtigung des Erwartungswerts (Mio. EUR)?",
"options": [
"0,478",
"2,177",
"2,561",
"2,369"
],
"answer": 1,
"explanation": "$VaR=(z\\sigma\\sqrt{t}-\\mu t)V$ mit $t=20/250$: $(2{,}3263\\cdot0{,}18\\cdot0{,}2828-0{,}12\\cdot0{,}080)\\cdot20=2{,}177$."
},
{
"id": "m_c6a526c191",
"area": "QA",
"topic": "qa6",
"kind": "concept",
"q": "Welche Annahme ist nötig, damit der OLS-Schätzer unverzerrt ist?",
"options": [
"Die Regressoren sind selbst normalverteilt und untereinander unkorreliert",
"Die Störterme sind über die Zeit nicht autokorreliert",
"Die Störterme sind normalverteilt mit konstanter Varianz",
"Bedingt auf die Regressoren hat der Störterm Erwartungswert null"
],
"answer": 3,
"explanation": "E[ε|X] = 0 sichert Unverzerrtheit. Homoskedastie und fehlende Autokorrelation braucht man für Effizienz (BLUE) und korrekte Standardfehler, Normalität nur für exakte Tests in kleinen Stichproben."
},
{
"id": "m_b1c62ba2e9",
"area": "FMP",
"topic": "fmp8",
"kind": "calc",
"q": "Asiatischer Call (arithmetisches Mittel, Average-Price), K = 100. Beobachtete Kurse an den 4 Mittelungsterminen: 99,0; 102,0; 109,0; 98,0. Auszahlung?",
"options": [
"4,000",
"0,000",
"2,000",
"9,000"
],
"answer": 2,
"explanation": "Mittel $=102{,}000$, Auszahlung $\\max(\\bar S-K,0)=2{,}000$."
},
{
"id": "m_53e3635ed2",
"area": "FMP",
"topic": "fmp2",
"kind": "concept",
"q": "Welche Aussage zu Forwards im Vergleich zu Futures ist richtig?",
"options": [
"Forwards: standardisierte Börsenkontrakte, täglich abgerechnet; Futures: individuelle OTC-Verträge",
"Forwards: individuelle OTC-Verträge, täglich abgerechnet; Futures: standardisiert, ohne Abrechnung",
"Forwards: individuelle OTC-Verträge ohne tägliche Abrechnung; Futures: standardisiert, täglich abgerechnet",
"Forwards und Futures unterscheiden sich nur in der Laufzeit, nicht in Handel oder Abrechnung"
],
"answer": 2,
"explanation": "Bei konstanten Zinsen sind Forward- und Futurespreis theoretisch gleich; bei Korrelation zwischen Zinsen und Basiswert weichen sie ab."
},
{
"id": "m_b0e1bfa766",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Anleihe: Kurs 102,3, modifizierte Duration 7,5, Konvexität 55. Geschätzte Kursänderung, wenn sich die Rendite um −100 bp ändert (Duration + Konvexität)?",
"options": [
"7,672",
"7,391",
"8,235",
"7,954"
],
"answer": 3,
"explanation": "$\\Delta P\\approx P(-D\\Delta y+\\tfrac12C\\Delta y^2)=102{,}3\\cdot(0{,}07500+0{,}00275)=7{,}954$."
},
{
"id": "m_64e40c1d88",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Kapitalmarktlinie: r_f = 3 %, Marktportfolio E[R] = 8 %, σ = 16 %. Welche erwartete Rendite hat ein effizientes Portfolio mit 24 % Volatilität?",
"options": [
"12,00 %",
"10,50 %",
"6,33 %",
"4,20 %"
],
"answer": 1,
"explanation": "$E[R]=r_f+\\frac{E[R_M]-r_f}{\\sigma_M}\\sigma=10{,}50\\%$ (entspricht 150,0 % im Marktportfolio, also mit Kredit gehebelt)."
},
{
"id": "m_ea441d0b32",
"area": "VRM",
"topic": "vrm6",
"kind": "calc",
"q": "Einperiodiger Binomialbaum: u = 1,20, d = 0,90, stetiger Zins 4 %, Periodenlänge 1,00 Jahre. Risikoneutrale Wahrscheinlichkeit einer Aufwärtsbewegung?",
"options": [
"0,4667",
"0,3333",
"0,5000",
"0,4694"
],
"answer": 3,
"explanation": "$p=\\frac{e^{r\\Delta t}-d}{u-d}=\\frac{1{,}04081-0{,}90}{0{,}30}=0{,}4694$."
},
{
"id": "m_ddff49f4c2",
"area": "FRM",
"topic": "frm8",
"kind": "concept",
"q": "Welches Anzeichen deutet auf eine schwache Risikokultur hin?",
"options": [
"Mitarbeiter, die Bedenken äußern, werden ignoriert oder benachteiligt",
"Limitüberschreitungen werden eskaliert, analysiert und dokumentiert",
"Der CRO nimmt mit Vetorecht an strategischen Entscheidungen des Vorstands teil",
"Verluste werden offen besprochen und Lehren daraus dokumentiert"
],
"answer": 0,
"explanation": "Gute Risikokultur: offene Kommunikation, Eskalation ohne Angst, Verantwortung. Ein 'Shoot the Messenger'-Klima verhindert, dass Risiken früh erkannt werden."
},
{
"id": "m_daefb01a66",
"area": "FMP",
"topic": "fmp3",
"kind": "concept",
"q": "Warum wird beim Absichern mit Futures auf einen ähnlichen, aber nicht identischen Rohstoff ein Hedge-Verhältnis unter 1 gewählt?",
"options": [
"Futures sind wegen der Carry-Kosten stets teurer als der Kassamarkt",
"Ein Verhältnis unter 1 macht das Basisrisiko null",
"h* = σS/σF berücksichtigt nur das Verhältnis der Volatilitäten",
"h* = ρ·σS/σF berücksichtigt die unvollständige Korrelation"
],
"answer": 3,
"explanation": "h* kann auch über 1 liegen, wenn σS > σF. Die Hedge-Effektivität ist ρ²."
},
{
"id": "m_0b35086794",
"area": "VRM",
"topic": "vrm8",
"kind": "concept",
"q": "Welche Option hat das höchste Gamma (alles andere gleich)?",
"options": [
"Eine Option am Geld kurz vor Fälligkeit",
"Eine Option tief im Geld mit langer Laufzeit",
"Eine Option am Geld mit langer Laufzeit",
"Eine Option tief im Geld kurz vor Fälligkeit"
],
"answer": 0,
"explanation": "Gamma ist bei ATM-Optionen kurz vor Fälligkeit am höchsten: Das Delta springt dann zwischen 0 und 1 – Delta-Hedging wird teuer."
},
{
"id": "m_be099ce989",
"area": "VRM",
"topic": "vrm7",
"kind": "calc",
"q": "Europäischer Put auf einen Aktienindex: S = 2000, K = 1.900, r = 3 %, Dividendenrendite 1 % (beide stetig), σ = 25 %, T = 0,5 Jahre. Preis (Merton)?",
"options": [
"81,65",
"84,91",
"87,89",
"203,22"
],
"answer": 1,
"explanation": "$p=Ke^{-rT}N(-d_2)-Se^{-qT}N(-d_1)=84{,}91$."
},
{
"id": "m_9e2267e0d3",
"area": "FMP",
"topic": "fmp10",
"kind": "concept",
"q": "Was ist 'Extension Risk' bei MBS?",
"options": [
"Steigende Zinsen bremsen Rückzahlungen – die Laufzeit verlängert sich",
"Fallende Zinsen beschleunigen Rückzahlungen – das Geld muss niedriger verzinst angelegt werden",
"Steigende Zinsen verlängern die Kuponzahlungen über die ursprüngliche Laufzeit hinaus",
"Steigende Zinsen erhöhen die Ausfälle – der Garant muss länger leisten"
],
"answer": 0,
"explanation": "Contraction Risk (fallende Zinsen) und Extension Risk (steigende Zinsen) sind die beiden Seiten des Prepayment-Risikos."
},
{
"id": "m_0443141f9d",
"area": "VRM",
"topic": "vrm9",
"kind": "concept",
"q": "Was ist ein Unterschied zwischen 'Through-the-Cycle'- und 'Point-in-Time'-Ratings?",
"options": [
"TTC-Ratings berücksichtigen nur Marktdaten, PIT-Ratings nur Bilanzdaten",
"TTC-Ratings sind über den Zyklus stabiler, PIT-Ratings folgen der aktuellen Lage",
"PIT-Ratings sind über den Zyklus stabiler, TTC-Ratings folgen der aktuellen Lage",
"Beide sind gleich stabil und unterscheiden sich nur im Prognosehorizont"
],
"answer": 1,
"explanation": "Agenturen streben TTC an (Stabilität); interne Modelle für IFRS 9 sind eher PIT. TTC-Ratings können prozyklische Kapitalschwankungen dämpfen."
},
{
"id": "m_3c8b780b4b",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Long 10 Mio. Nominal Anleihe A (DV01 0,0452 je 100 Nominal). Absicherung mit Anleihe H (DV01 0,0278 je 100 Nominal). Welches Nominal von H muss verkauft werden (Mio.)?",
"options": [
"6,150",
"10,000",
"0,452",
"16,259"
],
"answer": 3,
"explanation": "$N_H=N_A\\cdot DV01_A/DV01_H=10\\cdot0{,}0452/0{,}0278=16{,}259$ Mio."
},
{
"id": "m_1fac2cf495",
"area": "FRM",
"topic": "frm1",
"kind": "concept",
"q": "Welches Beispiel beschreibt am ehesten Liquiditätsrisiko in Form von Refinanzierungsrisiko (Funding Liquidity Risk)?",
"options": [
"Ein Kreditnehmer zahlt vorzeitig zurück und die Mittel müssen niedriger angelegt werden",
"Fällige kurzfristige Refinanzierung ist nicht mehr zu tragbaren Kosten verlängerbar",
"Steigende Zinsen senken den Marktwert der Anleihen im Liquiditätspuffer",
"Eine große Position lässt sich nur mit hohem Abschlag zum fairen Preis verkaufen"
],
"answer": 1,
"explanation": "Funding Liquidity Risk betrifft die Passivseite (Refinanzierung). Der Verkauf mit Abschlag wäre Marktliquiditätsrisiko (Asset Liquidity Risk). Beide verstärken sich in Krisen gegenseitig."
},
{
"id": "m_ebab172835",
"area": "FRM",
"topic": "frm3",
"kind": "concept",
"q": "Ein Prinzipal-Agent-Konflikt zwischen Aktionären und Management äußert sich im Risikomanagement typischerweise wie?",
"options": [
"Aktionäre haften unbeschränkt und verlangen daher möglichst wenig Risiko",
"Der Konflikt besteht nur gegenüber Fremdkapitalgebern, nie gegenüber Aktionären",
"Optionsvergütete Manager wollen eventuell mehr Risiko, als Aktionäre wünschen",
"Manager scheuen Risiko stets stärker als Aktionäre, deshalb wird zu viel gehedgt"
],
"answer": 2,
"explanation": "Konvexe Vergütung (Optionen) belohnt Volatilität. Umgekehrt können Manager mit viel Firmenvermögen zu risikoscheu sein. Governance muss beide Richtungen adressieren."
},
{
"id": "m_73e21e9f54",
"area": "FRM",
"topic": "frm6",
"kind": "concept",
"q": "Im Fama-French-Dreifaktormodell steht der Faktor SMB wofür?",
"options": [
"Renditedifferenz hohes minus niedriges Buch-Markt-Verhältnis (Value)",
"Renditedifferenz kleiner minus großer Unternehmen (Size-Prämie)",
"Überschussrendite des Marktportfolios über den risikolosen Zins",
"Renditedifferenz Gewinner minus Verlierer der letzten 12 Monate"
],
"answer": 1,
"explanation": "SMB = Small minus Big, HML = High minus Low (Book-to-Market, Value), dazu der Marktfaktor. Carhart ergänzt Momentum."
},
{
"id": "m_6acb44808a",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Metallgesellschaft (1993) verkaufte langfristige Öl-Lieferverträge und sicherte sie mit kurzfristigen Futures (Stack-and-Roll). Was führte zur Krise?",
"options": [
"Fallende Ölpreise und Contango erzeugten Margin-Abflüsse und Rollverluste",
"Backwardation führte zu Rollverlusten, die Lieferverträge waren ungesichert",
"Die Futures waren nicht börsengehandelt und der Kontrahent fiel aus",
"Steigende Ölpreise machten die festen Lieferverträge verlustreich"
],
"answer": 0,
"explanation": "Der Hedge war wirtschaftlich plausibel, aber die Liquiditätsbelastung (Cashflow-Mismatch) und die Bilanzierung führten zum Abbruch mit hohen Verlusten."
},
{
"id": "m_534b8d8e0c",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Aktie X: Volatilität 18 %, Korrelation mit dem Marktportfolio 0,80. Marktvolatilität 15 %, erwartete Marktrendite 8,5 %, risikoloser Zins 2,5 %. Welche Rendite verlangt das CAPM für X?",
"options": [
"10,66 %",
"8,26 %",
"9,70 %",
"7,30 %"
],
"answer": 1,
"explanation": "Erst das Beta: $\\beta=\\rho\\,\\sigma_X/\\sigma_M=0{,}80\\cdot18/15=0{,}9600$. Dann CAPM: $E[R]=r_f+\\beta(E[R_M]-r_f)=2{,}5\\%+0{,}9600\\cdot6{,}0\\%=8{,}26\\%$. Typischer Fehler: Korrelation statt Beta verwenden."
},
{
"id": "m_ad1c2de3b1",
"area": "FMP",
"topic": "fmp1",
"kind": "concept",
"q": "Was ist der Hauptgrund für eine staatliche Einlagensicherung im Bankensektor – und welches Problem schafft sie?",
"options": [
"Sie verhindert Bank Runs, schafft aber Moral Hazard, weil Einleger Risiken weniger überwachen",
"Sie senkt die Refinanzierungskosten, verdrängt aber die Kreditvergabe an Unternehmen",
"Sie schützt Aktionäre vor Verlusten, schafft aber Moral Hazard bei den Einlegern",
"Sie verhindert Bank Runs, schafft aber Adverse Selection, weil riskante Banken mehr Einlagen anziehen"
],
"answer": 0,
"explanation": "Gesicherte Einleger haben keinen Anreiz zur Disziplinierung – deshalb ergänzen Kapital- und Liquiditätsregeln die Einlagensicherung."
},
{
"id": "m_fcdb6ac9a5",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Portfolio P: Rendite 11 %, Volatilität 20 %. Markt: Rendite 8 %, Volatilität 15 %. Risikoloser Zins 3 %. Wie hoch ist die M²-Rendite (P per Beimischung der risikolosen Anlage auf Marktvolatilität skaliert)?",
"options": [
"8,25 %",
"9,00 %",
"13,67 %",
"1,00 %"
],
"answer": 1,
"explanation": "$M^2=r_f+\\frac{R_P-r_f}{\\sigma_P}\\sigma_M=3\\%+\\frac{8\\%}{20\\%}\\cdot15\\%=9{,}00\\%$. Gleichwertig: $0{,}7500$ in P, Rest risikolos. Vergleich mit dem Markt (8 %): M² über Marktrendite."
},
{
"id": "m_bca18ecd07",
"area": "QA",
"topic": "qa7",
"kind": "calc",
"q": "Regression mit n = 60: Koeffizient b̂ = 0,18, Standardfehler 0,12. t-Statistik für H₀: β = 0,0?",
"options": [
"12,500",
"1,875",
"0,194",
"1,500"
],
"answer": 3,
"explanation": "$t=(\\hat b-\\beta_0)/SE=(0{,}18-0{,}0)/0{,}12=1{,}500$. Kritischer Wert zweiseitig 5 % ≈ 1,96–2,0."
},
{
"id": "m_37a502f491",
"area": "QA",
"topic": "qa5",
"kind": "concept",
"q": "Was besagt der zentrale Grenzwertsatz?",
"options": [
"Große Stichproben aus jeder Verteilung sind selbst näherungsweise normalverteilt",
"Der Mittelwert ist auch bei unendlicher Varianz für großes n normalverteilt",
"Der Mittelwert vieler u.i.v. Variablen konvergiert gegen den wahren Erwartungswert",
"Der Mittelwert vieler u.i.v. Variablen mit endlicher Varianz ist näherungsweise normal"
],
"answer": 3,
"explanation": "X̄ ≈ N(μ, σ²/n) für großes n, unabhängig von der Ausgangsverteilung – die Daten selbst werden nicht normal. Die Konvergenz gegen μ ist das Gesetz der großen Zahlen. Voraussetzung: endliche Varianz."
},
{
"id": "m_3433fdfd8d",
"area": "QA",
"topic": "qa3",
"kind": "calc",
"q": "Aktienkurs heute 100, geometrische Brownsche Bewegung mit Drift μ = 6 % p. a. und σ = 20 %. Wahrscheinlichkeit, dass der Kurs in einem Jahr über 90 liegt?",
"options": [
"79,58 %",
"23,37 %",
"76,63 %",
"82,30 %"
],
"answer": 2,
"explanation": "$\\ln S_T\\sim N(\\ln S_0+(\\mu-\\sigma^2/2)T,\\ \\sigma^2T)$ → $P(S_T>K)=\\Phi\\left(\\frac{\\ln(S_0/K)+(\\mu-\\sigma^2/2)T}{\\sigma\\sqrt T}\\right)=76{,}63\\%$."
},
{
"id": "m_3e5931155e",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Kupiec-Test (Proportion of Failures) für einen 99-%-VaR: 8 Überschreitungen in 250 Tagen. LR-Statistik?",
"options": [
"3,867",
"12,222",
"12,100",
"7,734"
],
"answer": 3,
"explanation": "$LR=-2\\ln[(1-p)^{T-x}p^x]+2\\ln[(1-x/T)^{T-x}(x/T)^x]=7{,}734$. Kritischer Wert χ²(1) bei 95 %: 3,84 → verwerfen."
},
{
"id": "m_91097b0253",
"area": "FMP",
"topic": "fmp6",
"kind": "concept",
"q": "Beim Bund- oder Treasury-Future besitzt der Verkäufer mehrere Lieferoptionen. Wie wirken sie auf den Futurespreis?",
"options": [
"Sie haben Wert für den Long und senken daher den Futurespreis",
"Sie wirken nur auf die Konversionsfaktoren, nicht auf den Preis",
"Sie haben Wert für den Short und senken daher den Futurespreis",
"Sie haben Wert für den Short und erhöhen daher den Futurespreis"
],
"answer": 2,
"explanation": "Qualitätsoption (Wahl des CTD), Timing-Option, Wild-Card-Play – alle zugunsten des Shorts."
},
{
"id": "m_7fbeb205e6",
"area": "QA",
"topic": "qa3",
"kind": "concept",
"q": "Wie verhält sich die Student-t-Verteilung, wenn die Zahl der Freiheitsgrade steigt?",
"options": [
"Sie nähert sich der Standardnormalverteilung an",
"Ihre Ränder werden mit jedem Freiheitsgrad dicker",
"Sie nähert sich der χ²-Verteilung mit ν Freiheitsgraden an",
"Ihre Varianz wächst über alle Grenzen"
],
"answer": 0,
"explanation": "Mit wenigen Freiheitsgraden hat die t-Verteilung dicke Ränder; für ν → ∞ konvergiert sie gegen N(0,1). Varianz ν/(ν−2) für ν > 2 – sie sinkt also gegen 1."
},
{
"id": "m_d3ba391532",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "Gold notiert bei 2.000 USD/oz. Lagerkosten 4 USD/oz, zahlbar in 6 Monaten. Stetiger Zins 3 %, Convenience Yield 1,0 %. Fairer 1-Jahres-Forward?",
"options": [
"2.060,91",
"2.064,97",
"2.044,42",
"2.065,03"
],
"answer": 2,
"explanation": "$F=(S+PV(U))e^{(r-y)T}$ mit $PV(U)=3{,}9404$ → $2.044{,}42$ USD."
},
{
"id": "m_ead391c60e",
"area": "QA",
"topic": "qa6",
"kind": "calc",
"q": "OLS-Regression von Y auf X mit den Datenpunkten (X; Y): (1; 1,7); (2; 2,7); (3; 3,3); (4; 4,3); (5; 4,9). Geschätzte Steigung β̂?",
"options": [
"0,800",
"0,920",
"1,241",
"1,127"
],
"answer": 0,
"explanation": "$\\hat\\beta=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sum(x-\\bar x)^2}$ mit $\\bar x=3$, $\\bar y=3{,}38$ → $\\hat\\beta=0{,}800$."
},
{
"id": "m_3941e0fbb8",
"area": "FMP",
"topic": "fmp8",
"kind": "concept",
"q": "Wofür eignet sich eine Quanto-Option?",
"options": [
"Inlandsbasiswert, Auszahlung zu festem Wechselkurs in Fremdwährung",
"Auslandsbasiswert, Auszahlung zum Wechselkurs bei Fälligkeit in Heimatwährung",
"Auslandsbasiswert, Auszahlung zu festem Wechselkurs in Heimatwährung",
"Absicherung von Zinsänderungen über einen festen Referenzsatz"
],
"answer": 2,
"explanation": "Quanto = Quantity-adjusting: eliminiert das Währungsrisiko des Ergebnisses; der Preis hängt von der Korrelation Basiswert/Wechselkurs ab."
},
{
"id": "m_7f8f028760",
"area": "QA",
"topic": "qa1",
"kind": "concept",
"q": "Zwei Ereignisse A und B sind unabhängig, P(A) = 0,3 und P(B) = 0,4. Welche Aussage ist richtig?",
"options": [
"P(A ∪ B) = 0,70",
"P(A ∪ B) = 0,58",
"P(A ∩ B) = 0,70",
"P(A | B) = 0,12"
],
"answer": 1,
"explanation": "Unabhängig: P(A∩B) = 0,12 und P(A|B) = P(A) = 0,3. P(A∪B) = 0,3 + 0,4 − 0,12 = 0,58. 0,70 vergisst den Schnitt abzuziehen."
},
{
"id": "m_0e17c5d8c8",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Ein Derivat hat erwartete positive Exposures von 2, 3 und 2 Mio. EUR in den Jahren 1–3. Ausfallwahrscheinlichkeit des Kontrahenten je Jahr 1,0 % (unbedingt), Recovery 40 %, stetiger Diskontzins 2 %. CVA (Mio. EUR)?",
"options": [
"0,0404",
"0,0420",
"0,0673",
"0,0700"
],
"answer": 0,
"explanation": "$CVA=(1-R)\\sum EE_t\\,PD_t\\,e^{-zt}=0{,}0404$ Mio."
},
{
"id": "m_18537049a9",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Jahresrenditen eines Fonds (in %): 5; −6; 8; −2; 5; 1. Mindestrendite (MAR) 2 %. Die Downside-Deviation wird über alle 6 Jahre gemittelt: $\\sqrt{\\tfrac1n\\sum\\min(0,R_t-MAR)^2}$. Wie hoch ist die Sortino Ratio?",
"options": [
"−0,035",
"0,499",
"−0,032",
"−0,045"
],
"answer": 3,
"explanation": "Mittelwert $1{,}8333\\%$. Nur Renditen unter MAR zählen: Downside-Deviation $=3{,}6742\\%$. Sortino $=(1{,}8333-2)/3{,}6742=−0{,}045$."
},
{
"id": "m_9712487e87",
"area": "QA",
"topic": "qa1",
"kind": "calc",
"q": "Ein Frühwarnmodell markiert Kreditnehmer als ausfallgefährdet. 5 % der Kreditnehmer fallen tatsächlich aus. Von den Ausfällen markiert das Modell 90 %, von den Nicht-Ausfällen markiert es fälschlich 15 %. Wie wahrscheinlich ist ein Ausfall, wenn ein Kreditnehmer markiert wurde?",
"options": [
"15,0 %",
"90,0 %",
"24,0 %",
"4,5 %"
],
"answer": 2,
"explanation": "Bayes: $P(A|M)=\\frac{P(M|A)P(A)}{P(M|A)P(A)+P(M|\\bar A)P(\\bar A)}=\\frac{0{,}90\\cdot0{,}05}{0{,}90\\cdot0{,}05+0{,}15\\cdot0{,}95}=24{,}0\\%$. Bei seltenen Ereignissen dominieren die Fehlalarme."
},
{
"id": "m_0d3b856940",
"area": "FMP",
"topic": "fmp7",
"kind": "concept",
"q": "Welche Aussage zur Put-Call-Parität ist richtig?",
"options": [
"Sie gilt nur unter Black-Scholes-Annahmen für europäische Optionen gleicher Laufzeit",
"Sie verbindet europäische Optionen mit unterschiedlichen Strikes, aber gleicher Laufzeit",
"Sie gilt modellunabhängig für europäische Optionen mit gleichem Strike und gleicher Laufzeit",
"Sie gilt exakt auch für amerikanische Optionen mit gleichem Strike und gleicher Laufzeit"
],
"answer": 2,
"explanation": "c + K·e^{−rT} = p + S₀ folgt aus reiner Arbitrage. Für amerikanische Optionen gelten nur Ungleichungen."
},
{
"id": "m_7b691bd26f",
"area": "FMP",
"topic": "fmp1",
"kind": "concept",
"q": "Welches Merkmal ist typisch für Hedgefonds im Vergleich zu Publikumsfonds?",
"options": [
"Strenge Anlagevorschriften, tägliche Rücknahme und reine Verwaltungsgebühren",
"Flexible Strategien mit Hebel, Erfolgsgebühren und Lock-up-Fristen",
"Leerverkäufe sind verboten, dafür sind Erfolgsgebühren gesetzlich vorgeschrieben",
"Hebel ist verboten, dafür gibt es eine garantierte Mindestrendite"
],
"answer": 1,
"explanation": "Typisch '2 und 20' (Management- und Performance-Fee) mit High-Water-Mark; Survivorship Bias verzerrt Hedgefonds-Indizes nach oben."
},
{
"id": "m_65fa4c0caf",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Zwei Kredite: 5 Mio. (PD 1 %) und 8 Mio. (PD 3 %), LGD jeweils 50 %, Ausfallkorrelation 0,3. Unerwarteter Verlust des Portfolios (Mio. EUR)?",
"options": [
"0,6293",
"0,7933",
"0,7263",
"0,9311"
],
"answer": 1,
"explanation": "$UL_1=0{,}2487$, $UL_2=0{,}6823$, $UL_P=\\sqrt{UL_1^2+UL_2^2+2\\rho UL_1UL_2}=0{,}7933$. Gegenprobe über die vier Ausfallzustände."
},
{
"id": "m_0240e09ecf",
"area": "FRM",
"topic": "frm6",
"kind": "calc",
"q": "Zwei-Faktor-Modell: erwartete Rendite einer Aktie 7 %. Sensitivität BIP-Faktor 1,5 (erwartet 2 %, tatsächlich 3,5 %), Sensitivität Inflationsfaktor 0,4 (erwartet 3 %, tatsächlich 5 %). Firmenspezifischer Schock 0,0 %. Realisierte Rendite?",
"options": [
"5,03 %",
"3,95 %",
"10,05 %",
"14,25 %"
],
"answer": 2,
"explanation": "Nur Überraschungen zählen: $R=E[R]+\\beta_1(F_1-E F_1)+\\beta_2(F_2-E F_2)+\\varepsilon=10{,}05\\%$."
},
{
"id": "m_d68283bd35",
"area": "VRM",
"topic": "vrm5",
"kind": "concept",
"q": "Was gilt für die effektive Duration einer kündbaren Anleihe bei stark gefallenen Zinsen?",
"options": [
"Sie steigt, weil sich die Laufzeit durch geringere Kündigung verlängert",
"Sie bleibt gleich der Macaulay-Duration, weil sich die Zahlungen nicht ändern",
"Sie steigt über die einer nicht kündbaren Anleihe, weil der Kurs stark steigt",
"Sie sinkt, weil die Anleihe wohl gekündigt wird und sich wie eine kurze verhält"
],
"answer": 3,
"explanation": "Effektive Duration wird über Bewertungsmodelle mit Optionen bestimmt (Shift der Kurve, Neubewertung). Negative Konvexität bei niedrigen Zinsen."
},
{
"id": "m_eaf659c121",
"area": "QA",
"topic": "qa2",
"kind": "calc",
"q": "Rendite eines Projekts (in %): -20 mit 5 %, 0 mit 35 %, 8 mit 40 %, 20 mit 20 %. Standardabweichung der Rendite (in %)?",
"options": [
"9,34",
"6,96",
"11,21",
"8,72"
],
"answer": 0,
"explanation": "$\\mu=6{,}20$, $\\sigma^2=E[X^2]-\\mu^2=125{,}60-6{,}20^2=87{,}160$, $\\sigma=9{,}34$."
},
{
"id": "m_875f5f29de",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Was zeigt der Fall 'London Whale' (JPMorgan 2012) über Risikomanagement?",
"options": [
"Ein Betrug durch fiktive Gegengeschäfte blieb monatelang unentdeckt",
"Hedging-Portfolios können per Definition kein eigenes Verlustrisiko haben",
"VaR-Modelländerungen und schwache Limitdurchsetzung verdeckten Risiken",
"Der VaR war korrekt, doch Händler überschritten unbemerkt Stop-Loss-Limite"
],
"answer": 2,
"explanation": "Ein neues VaR-Modell mit Fehlern halbierte den gemessenen VaR; Limitüberschreitungen wurden toleriert. Verluste: rund 6 Mrd. USD."
},
{
"id": "m_e65ffd1ff1",
"area": "QA",
"topic": "qa8",
"kind": "concept",
"q": "Wie sieht die Autokorrelationsfunktion (ACF) eines MA(1)-Prozesses aus?",
"options": [
"Sie bricht nach Lag 2 ab (ab Lag 3 null)",
"Sie fällt geometrisch mit dem Lag ab",
"Sie bricht nach Lag 1 ab (ab Lag 2 null)",
"Die partielle ACF bricht nach Lag 1 ab"
],
"answer": 2,
"explanation": "MA(q): ACF schneidet nach q ab, PACF fällt ab. AR(p): ACF fällt (geometrisch) ab, PACF schneidet nach p ab – Grundlage der Box-Jenkins-Identifikation."
},
{
"id": "m_cf8c47d8e7",
"area": "VRM",
"topic": "vrm11",
"kind": "concept",
"q": "Was ist ein typisches Beispiel für Risikominderung im operationellen Risiko?",
"options": [
"Kauf von Kreditderivaten auf die eigenen Kunden",
"Vier-Augen-Prinzip und automatisierte Abstimmungen",
"Höhere Bonusanteile für Back-Office-Mitarbeiter",
"Erhöhung der Handelslimite, um Fehler auszugleichen"
],
"answer": 1,
"explanation": "Kontrollen, Funktionstrennung, Business Continuity Planning und Versicherungen mindern operationelle Risiken."
},
{
"id": "m_e9a1d5fe52",
"area": "FRM",
"topic": "frm2",
"kind": "concept",
"q": "Was versteht man unter einem 'natürlichen Hedge' (Operational Hedge)?",
"options": [
"Erträge und Kosten in derselben Währung, z. B. Produktion im Absatzmarkt",
"Eine Absicherung, die ohne Prämie auskommt, z. B. ein Zero-Cost-Collar",
"Ein Hedge, der automatisch revolviert, z. B. ein Stack-and-Roll mit Futures",
"Ein Hedge mit börsengehandelten Futures, der kein Kontrahentenrisiko trägt"
],
"answer": 0,
"explanation": "Operative Maßnahmen (Standortwahl, Einkauf in Absatzwährung) gleichen Risiken ohne Finanzinstrumente aus – oft robuster, aber weniger flexibel."
},
{
"id": "m_c9893a97d3",
"area": "QA",
"topic": "qa8",
"kind": "calc",
"q": "Kovarianzstationärer AR(1): $Y_t=\\phi Y_{t-1}+\\varepsilon_t$ mit $\\phi=0{,}3$, $\\sigma_\\varepsilon=1{,}0$. Unbedingte Varianz von $Y_t$?",
"options": [
"1,4286",
"1,0900",
"0,5495",
"1,0989"
],
"answer": 3,
"explanation": "$\\gamma_0=\\sigma_\\varepsilon^2/(1-\\phi^2)=1{,}00/0{,}91=1{,}0989$."
},
{
"id": "m_51a3619696",
"area": "FMP",
"topic": "fmp3",
"kind": "calc",
"q": "Ein Produzent verkauft im März Futures zu 90,00 USD, um seinen Juli-Verkauf abzusichern. Im Juli schließt er die Futures zu 83,40 USD und verkauft physisch zum Kassakurs 84,00 USD. Effektiv erzielter Preis?",
"options": [
"84,00",
"77,40",
"90,60",
"90,00"
],
"answer": 2,
"explanation": "Effektivpreis $=S_2+(F_1-F_2)=F_1+b_2$ mit Basis $b_2=S_2-F_2=0{,}60$ → $90{,}60$ USD."
},
{
"id": "m_7828d9f893",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "EUR/USD-Kassakurs 1,1000 USD je EUR. Stetige Zinsen: USD 4,0 %, EUR 3,0 %. Fairer 1,0-Jahres-Terminkurs (USD je EUR)?",
"options": [
"1,1798",
"1,1111",
"1,0891",
"1,1132"
],
"answer": 1,
"explanation": "Gedeckte Zinsparität: $F=S\\,e^{(r_{USD}-r_{EUR})T}=1{,}1000\\cdot e^{0{,}010\\cdot1{,}0}=1{,}1111$."
},
{
"id": "m_5ac3a7ef1b",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Zwei Positionen: A 40 Mio. EUR (Tagesvola 1,0 %), B 50 Mio. EUR (Tagesvola 2,0 %), Korrelation 0,4. Komponenten-VaR von A (99 %, 1 Tag, Mio. EUR)?",
"options": [
"0,612",
"1,415",
"0,504",
"0,931"
],
"answer": 0,
"explanation": "$CVaR_A=w_A\\,\\partial VaR/\\partial w_A=z\\,w_A(\\Sigma w)_A/\\sigma_P=0{,}612$ Mio. (Gesamt-VaR $2{,}830$). Die Komponenten summieren sich zum Gesamt-VaR."
},
{
"id": "m_d0347c5d4f",
"area": "FMP",
"topic": "fmp4",
"kind": "concept",
"q": "Der Forward-Preis eines Vermögenswerts liegt über dem Cost-of-Carry-Wert S·e^{rT} (keine Erträge). Welche Arbitrage ist möglich?",
"options": [
"Basiswert auf Kredit kaufen und Forward verkaufen (Cash-and-Carry)",
"Basiswert auf Kredit kaufen und Forward ebenfalls kaufen",
"Basiswert leer verkaufen und Forward kaufen (Reverse Cash-and-Carry)",
"Forward verkaufen und den Erlös zum risikolosen Zins anlegen"
],
"answer": 0,
"explanation": "Gewinn bei Fälligkeit: F − S·e^{rT} > 0. Bei F < S·e^{rT} umgekehrt (Reverse Cash-and-Carry), sofern Leerverkauf möglich ist."
},
{
"id": "m_58cd4f1b70",
"area": "VRM",
"topic": "vrm4",
"kind": "concept",
"q": "Ein Anleger hält eine Anleihe bis zur Fälligkeit. Unter welcher Bedingung erzielt er genau die anfängliche Rendite bis Fälligkeit (YTM)?",
"options": [
"Alle Kupons werden zur YTM wieder angelegt und es gibt keinen Ausfall",
"Immer, unabhängig davon, zu welchem Zins die Kupons angelegt werden",
"Nur wenn die Anleihe zu pari gekauft wurde, egal wie angelegt wird",
"Alle Kupons werden zum Kupon wieder angelegt und es gibt keinen Ausfall"
],
"answer": 0,
"explanation": "Die YTM unterstellt Wiederanlage zur YTM. Bei Nullkuponanleihen entfällt das Wiederanlagerisiko."
},
{
"id": "m_84bea58d26",
"area": "VRM",
"topic": "vrm7",
"kind": "concept",
"q": "Welche Annahme gehört zum Black-Scholes-Merton-Modell?",
"options": [
"Konstante Volatilität, aber normal verteilte Kurse",
"Konstanter Zins, aber Transaktionskosten und Steuern",
"Konstante Volatilität und Zins, lognormale Kurse",
"Stochastische Volatilität und Kurssprünge (Jumps)"
],
"answer": 2,
"explanation": "Die Abweichungen in der Praxis zeigen sich in Smile und Skew der impliziten Volatilität."
},
{
"id": "m_528173b0e0",
"area": "VRM",
"topic": "vrm1",
"kind": "concept",
"q": "Welche Eigenschaft eines kohärenten Risikomaßes verletzt der VaR im Allgemeinen?",
"options": [
"Subadditivität: ρ(A + B) ≤ ρ(A) + ρ(B)",
"Positive Homogenität: ρ(λA) = λ ρ(A) für λ ≥ 0",
"Monotonie: aus A ≤ B folgt ρ(A) ≤ ρ(B)",
"Translationsinvarianz: ρ(A + c) = ρ(A) − c"
],
"answer": 0,
"explanation": "Bei nicht-elliptischen Verteilungen (z. B. Kreditportfolios mit seltenen Ausfällen) kann der VaR eines Portfolios größer sein als die Summe der Einzel-VaRs. ES ist kohärent."
},
{
"id": "m_a9ae66b582",
"area": "VRM",
"topic": "vrm10",
"kind": "concept",
"q": "Was ist der wesentliche Vorteil des Vasicek-Ein-Faktor-Modells für die Kapitalberechnung?",
"options": [
"Bei unendlicher Granularität verschwindet das Ausfallrisiko, nur der EL bleibt übrig",
"Bei unendlicher Granularität folgt das Quantil analytisch aus PD und Korrelation",
"Es kommt ohne Korrelationsannahme aus und gilt auch für kleine, konzentrierte Portfolios",
"Es modelliert jeden Kreditnehmer mit eigenen Faktoren und erfasst Konzentrationen exakt"
],
"answer": 1,
"explanation": "WCDR = N((N⁻¹(PD) + √ρ·N⁻¹(X))/√(1−ρ)). Grundlage der IRB-Formel; Konzentrationsrisiken (Granularität) erfasst es nicht."
},
{
"id": "m_e853168d32",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Diskontfaktoren für 1 bis 3 Jahre: 0,9753; 0,9436; 0,9057. Par-Swapsatz eines 3-jährigen Swaps mit jährlichen Festzahlungen?",
"options": [
"3,300 %",
"3,337 %",
"3,142 %",
"4,912 %"
],
"answer": 1,
"explanation": "$s=\\frac{1-D_n}{\\sum D_i}=\\frac{1-0{,}9057}{2{,}8247}=3{,}337\\%$."
},
{
"id": "m_771be7cf8d",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "Zwei unabhängige Anleihen, je Nominal 100, Ausfallwahrscheinlichkeit 4 %, Recovery 0. Einzeln hat jede einen 95-%-VaR von 0. Wie hoch ist der 95-%-VaR des Portfolios aus beiden?",
"options": [
"8",
"200",
"0",
"100"
],
"answer": 3,
"explanation": "$P(\\text{kein Ausfall})=(1-0{,}04)^2=92{,}16\\%<95\\%$ → das 95-%-Quantil liegt bei einem Ausfall: VaR = 100. Damit ist $VaR(A+B)>VaR(A)+VaR(B)$ – VaR ist nicht subadditiv."
},
{
"id": "m_5367257867",
"area": "QA",
"topic": "qa10",
"kind": "calc",
"q": "Eine Monte-Carlo-Bewertung liefert pro Pfad Auszahlungen mit Standardabweichung 12 EUR. Mit 1000 Pfaden ist der Standardfehler 0,379 EUR. Wie viele Pfade braucht man (mindestens) für einen Standardfehler von 0,15 EUR?",
"options": [
"8.000",
"24.586",
"80",
"6.400"
],
"answer": 3,
"explanation": "$SE=\\sigma/\\sqrt n$ → $n=(\\sigma/SE)^2=(12/0{,}15)^2=6.400$. Halbierter Fehler kostet viermal so viele Pfade."
},
{
"id": "m_4609d01d1e",
"area": "FRM",
"topic": "frm1",
"kind": "concept",
"q": "Eine Bank kalkuliert den erwarteten Kreditverlust eines Portfolios in die Konditionen ein. Wofür hält sie zusätzlich ökonomisches Kapital vor?",
"options": [
"Für sämtliche denkbaren Verluste einschließlich extremer Stressszenarien",
"Für den unerwarteten Verlust bis zu einem gewählten Konfidenzniveau",
"Für den erwarteten Verlust, der in Konditionen nur teilweise eingepreist ist",
"Für den Verlust jenseits des Konfidenzniveaus, also den Tail-Verlust"
],
"answer": 1,
"explanation": "EL ist ein Kostenbestandteil (Pricing, Rückstellungen). Kapital puffert die Abweichung vom Erwartungswert (UL) bis zum Konfidenzniveau; Verluste jenseits davon (Stressverluste) deckt es bewusst nicht."
},
{
"id": "m_e3c1bf1e63",
"area": "FRM",
"topic": "frm7",
"kind": "concept",
"q": "Was misst die Information Ratio?",
"options": [
"Überschussrendite über rf je Einheit Beta",
"Aktive Rendite gegenüber der Benchmark je Einheit Tracking Error",
"Überschussrendite über rf je Einheit Gesamtrisiko",
"Aktive Rendite gegenüber der Benchmark je Einheit Beta"
],
"answer": 1,
"explanation": "IR = (Rp − Rb)/TE. Sie bewertet die Konsistenz aktiver Managemententscheidungen."
},
{
"id": "m_c35d522bfc",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Ein Portfolio von 50 Mio. EUR hat lognormalverteilte Jahresrenditen: ln(1+R) ~ N(0,05; 0,40²). 1-Jahres-VaR 99 % (Mio. EUR)?",
"options": [
"30,283",
"70,610",
"44,027",
"29,272"
],
"answer": 3,
"explanation": "Kritischer Wert: $V e^{\\mu-z\\sigma}$. $VaR=V(1-e^{0{,}05-2{,}3263\\cdot0{,}40})=29{,}272$."
},
{
"id": "m_4039e38995",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "3-Monats-Zinsfuture, Kurs 96,00 (Laufzeitbeginn in 4 Jahren). Zinsvolatilität (Ho-Lee) σ = 0,008. Konvexitätsbereinigter Forward-Zins (beide Sätze stetig behandelt)?",
"options": [
"4,054 %",
"3,946 %",
"3,891 %",
"4,000 %"
],
"answer": 1,
"explanation": "Futures-Satz $=4{,}00\\%$. Forward $=$ Futures $-\\tfrac12\\sigma^2t_1t_2=4{,}00\\%-0{,}054\\%=3{,}946\\%$."
},
{
"id": "m_a4203fa7fb",
"area": "FMP",
"topic": "fmp7",
"kind": "concept",
"q": "Wie wirkt ein Anstieg der Volatilität auf den Wert eines europäischen Puts und eines europäischen Calls?",
"options": [
"Call steigt, Put fällt",
"Put steigt, Call fällt",
"Beide bleiben unverändert",
"Beide steigen"
],
"answer": 3,
"explanation": "Optionen haben asymmetrische Auszahlungen: höhere Streuung erhöht die Chancen, während der Verlust auf die Prämie begrenzt ist."
},
{
"id": "m_7bdfee56f0",
"area": "FRM",
"topic": "frm5",
"kind": "concept",
"q": "Warum gilt im CAPM nur das systematische Risiko als bewertungsrelevant?",
"options": [
"Unsystematisches Risiko wird über das Alpha vergütet, nicht über Beta",
"Systematisches Risiko lässt sich durch Diversifikation kostenlos eliminieren",
"Unsystematisches Risiko ist durch Diversifikation kostenlos eliminierbar",
"Unsystematisches Risiko ist stets positiv mit dem Markt korreliert"
],
"answer": 2,
"explanation": "Wofür niemand eine Prämie zahlt, wird nicht vergütet: Firmenspezifisches Risiko verschwindet im diversifizierten Portfolio. Nur Beta-Risiko wird bezahlt."
},
{
"id": "m_3c0294898c",
"area": "QA",
"topic": "qa2",
"kind": "concept",
"q": "Eine Renditeverteilung hat eine Kurtosis von 6. Was bedeutet das im Vergleich zur Normalverteilung?",
"options": [
"Dünnere Ränder: extreme Renditen sind seltener als normal",
"Die Varianz ist doppelt so hoch wie bei der Normalverteilung",
"Die Verteilung ist deutlich linksschief, Verluste überwiegen",
"Dickere Ränder: Extremrenditen sind häufiger als normal"
],
"answer": 3,
"explanation": "Normalverteilung: Kurtosis 3 (Überschusskurtosis 0). Kurtosis 6 → leptokurtisch (mehr Masse in Rändern und Zentrum). Kurtosis sagt nichts über Schiefe oder die Höhe der Varianz; ein Normal-VaR unterschätzt dann Tail-Risiken."
},
{
"id": "m_6217218da3",
"area": "FRM",
"topic": "frm4",
"kind": "concept",
"q": "Welche Aussage zu Senior-Tranchen von CDOs während der Finanzkrise ist zutreffend?",
"options": [
"Ihr Risiko hing kaum von der Korrelation ab, sie verloren daher nie an Wert",
"Ihr Risiko hing stark von der Ausfallkorrelation ab und wurde unterschätzt",
"Ihr Wert war von Immobilienpreisen unabhängig, weil sie überbesichert waren",
"Sie hatten das höchste Ausfallrisiko, weil sie die ersten Verluste tragen"
],
"answer": 1,
"explanation": "Bei hoher Korrelation fallen viele Kredite gleichzeitig aus – dann erreichen Verluste auch die Senior-Tranchen. Ratings unterschätzten diese Abhängigkeit."
},
{
"id": "m_435a6f3714",
"area": "FMP",
"topic": "fmp1",
"kind": "calc",
"q": "Ein Schadenversicherer: verdiente Prämien 800 Mio., Schäden inkl. Regulierung 496 Mio., Kosten 264 Mio., Dividenden an Versicherungsnehmer 16 Mio., Kapitalanlageergebnis 64 Mio. Operating Ratio?",
"options": [
"97,0 %",
"95,0 %",
"89,0 %",
"87,0 %"
],
"answer": 2,
"explanation": "Combined Ratio (nach Dividenden) $=97{,}0\\%$; Operating Ratio = Combined Ratio − Kapitalanlagequote $=89{,}0\\%$. Unter 100 % = profitabel."
},
{
"id": "m_33b1a2c659",
"area": "FMP",
"topic": "fmp8",
"kind": "calc",
"q": "Cash-or-Nothing-Call zahlt 10 EUR, wenn die Aktie bei Fälligkeit über 110 liegt. S = 100, σ = 25 %, r = 4 % (stetig), T = 0,5 Jahre, keine Dividende. Preis nach Black-Scholes?",
"options": [
"6,827",
"3,035",
"2,975",
"3,605"
],
"answer": 2,
"explanation": "$Q\\,e^{-rT}N(d_2)$ mit $d_2=−0{,}5144$ → $2{,}975$ EUR."
},
{
"id": "m_4e40d41c11",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Bull Spread: Long Call K = 95 (Prämie 10), Short Call K = 105 (Prämie 4). Gewinn/Verlust je Aktie bei Fälligkeit, wenn der Kurs 102 beträgt?",
"options": [
"1,00",
"7,00",
"−4,00",
"0,50"
],
"answer": 0,
"explanation": "Auszahlung $\\max(S-95{,}0)-\\max(S-105{,}0)=7$, abzüglich Nettoprämie 6 → $1{,}00$."
},
{
"id": "m_a8a005003f",
"area": "VRM",
"topic": "vrm6",
"kind": "calc",
"q": "Zweistufiger CRR-Binomialbaum: S = 100, K = 100, σ = 25 %, r = 3 % (stetig), T = 1 Jahr. Wert des europäischen Calls?",
"options": [
"10,226",
"11,348",
"10,537",
"8,692"
],
"answer": 0,
"explanation": "$u=e^{\\sigma\\sqrt{\\Delta t}}=1{,}1934$, $d=0{,}8380$, $p=(e^{r\\Delta t}-d)/(u-d)=0{,}4984$. Rückwärtsinduktion → $10{,}226$."
},
{
"id": "m_b4a76ca86a",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Portfolio aus 40 % Anleihenfonds (σ = 15 %) und 60 % Aktienfonds (σ = 25 %), Korrelation 0,5. Volatilität des Portfolios?",
"options": [
"18,73 %",
"21,56 %",
"16,16 %",
"21,00 %"
],
"answer": 0,
"explanation": "$\\sigma_P=\\sqrt{w_1^2\\sigma_1^2+w_2^2\\sigma_2^2+2w_1w_2\\rho\\sigma_1\\sigma_2}=18{,}73\\%$. Nur bei $\\rho=1$ wäre es der gewichtete Durchschnitt."
},
{
"id": "m_14c331e331",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Portfolio: Delta 250, Gamma −2.400. Eine handelbare Option hat Delta 0,55 und Gamma 0,015. Erst Gamma mit der Option neutralisieren, dann Delta mit Aktien. Wie viele Aktien (negativ = verkaufen)?",
"options": [
"−250",
"−88.250",
"−88.000",
"87.750"
],
"answer": 1,
"explanation": "Optionen: $-\\Gamma_P/\\Gamma_O=160.000$ (Kauf). Neues Delta $=250+160.000\\cdot0{,}55=88.250$ → Aktien $−88.250$."
},
{
"id": "m_b7904ac036",
"area": "FMP",
"topic": "fmp5",
"kind": "concept",
"q": "Warum liegt der Zinssatz bei stetiger Verzinsung unter dem äquivalenten Satz bei jährlicher Verzinsung?",
"options": [
"Stetige Sätze sind Realzinsen, jährliche Sätze dagegen Nominalzinsen",
"Stetige Sätze gelten nur für kurze Laufzeiten mit flacher Zinskurve",
"Stetige Verzinsung enthält keine Zinseszinsen, deshalb ist der Satz niedriger",
"Häufigere Zinsgutschrift: ein niedrigerer Satz erreicht denselben Endwert"
],
"answer": 3,
"explanation": "e^{r_c} = 1 + R_1 → r_c = ln(1 + R_1) < R_1."
},
{
"id": "m_3a7ddb24ce",
"area": "VRM",
"topic": "vrm11",
"kind": "calc",
"q": "Standardansatz operationelles Risiko (Basel III): Business Indicator 12,0 Mrd. EUR (Koeffizienten 12 % bis 1 Mrd., 15 % bis 30 Mrd., 18 % darüber). Loss Component 1,7700 Mrd. EUR. ILM = ln(e − 1 + (LC/BIC)^0,8), bei Bucket 1 ILM = 1. Kapitalanforderung (Mrd. EUR)?",
"options": [
"1,7700",
"0,8850",
"1,9470",
"1,8000"
],
"answer": 0,
"explanation": "$BIC=1{,}7700$ Mrd. $ILM=1{,}0000$ → $ORC=BIC\\cdot ILM=1{,}7700$ Mrd."
},
{
"id": "m_19c992a5ff",
"area": "FMP",
"topic": "fmp9",
"kind": "concept",
"q": "Was beschreibt eine 'Sinking Fund'-Klausel einer Anleihe?",
"options": [
"Der Kupon wird bei einer Herabstufung automatisch erhöht",
"Der Emittent tilgt planmäßig jedes Jahr einen Teil vor Fälligkeit",
"Der Emittent darf die Anleihe jederzeit vollständig zurückkaufen",
"Der Anleger darf die Anleihe jährlich zum Nennwert zurückgeben"
],
"answer": 1,
"explanation": "Planmäßige Teiltilgung senkt das Kreditrisiko am Laufzeitende, kann aber für Anleger Wiederanlagerisiko bedeuten."
},
{
"id": "m_e3fe62167b",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Europäischer Call (K = 55, T = 3 Monate) kostet 3,20. Aktie 52, stetiger Zins 3 %, Dividende 0,80 in 1,5 Monaten. Arbitragefreier Preis des Puts gleicher Ausstattung?",
"options": [
"0,611",
"6,200",
"6,586",
"5,789"
],
"answer": 2,
"explanation": "Put-Call-Parität: $p=c+Ke^{-rT}-(S_0-PV(D))=6{,}586$."
},
{
"id": "m_f2547e118c",
"area": "QA",
"topic": "qa7",
"kind": "calc",
"q": "Regression mit n = 80, k = 4 Regressoren: TSS = 400, ESS = 80. F-Statistik für H₀: alle Steigungen = 0?",
"options": [
"4,688",
"3,750",
"0,250",
"5,000"
],
"answer": 0,
"explanation": "$RSS=TSS-ESS=320$. $F=\\frac{ESS/k}{RSS/(n-k-1)}=\\frac{80/4}{320/75}=4{,}688$."
},
{
"id": "m_f573ff10a4",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "1-Tages-VaR 95,0 % = 2,5 Mio. EUR (Normalverteilung, μ = 0, i. i. d.). Wie hoch ist der 10-Tages-VaR zum Niveau 97,5 %?",
"options": [
"9,420",
"7,906",
"29,789",
"6,635"
],
"answer": 0,
"explanation": "$VaR_2=VaR_1\\cdot\\frac{z_{c_2}}{z_{c_1}}\\sqrt{10}=2{,}5\\cdot\\frac{1{,}9600}{1{,}6449}\\cdot3{,}1623=9{,}420$."
},
{
"id": "m_6fa630cc73",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Call: S = 100, K = 95, r = 3 %, σ = 25 %, T = 1,0 J. Implizite Volatilität ändert sich um 2 Prozentpunkte. Preisänderung nach Vega-Näherung?",
"options": [
"1,347",
"72,100",
"0,360",
"0,721"
],
"answer": 3,
"explanation": "$\\nu=S\\sqrt T\\varphi(d_1)=36{,}050$ (je Volatilitätseinheit). $\\Delta c\\approx\\nu\\,\\Delta\\sigma=0{,}721$."
},
{
"id": "m_2eef163163",
"area": "QA",
"topic": "qa7",
"kind": "concept",
"q": "Woran erkennt man Multikollinearität typischerweise?",
"options": [
"Residuen, deren Streuung mit wachsendem X systematisch zunimmt",
"Hohes R² und signifikanter F-Test, aber insignifikante t-Werte",
"Niedriges R², aber stark signifikante Einzelkoeffizienten",
"Ein Durbin-Watson-Wert deutlich unter 2 bei hohem R²"
],
"answer": 1,
"explanation": "Stark korrelierte Regressoren blähen die Standardfehler auf. DW < 2 deutet auf Autokorrelation, mit X wachsende Streuung auf Heteroskedastie. Der VIF quantifiziert Multikollinearität."
},
{
"id": "m_20bfcfed4a",
"area": "FMP",
"topic": "fmp9",
"kind": "calc",
"q": "Eine Unternehmensanleihe handelt 250 bp über der risikolosen Kurve. Erwartete Recovery 30 %. Kumulierte risikoneutrale Ausfallwahrscheinlichkeit über 5 Jahre (konstante Ausfallintensität)?",
"options": [
"3,57 %",
"11,75 %",
"12,50 %",
"16,35 %"
],
"answer": 3,
"explanation": "$\\lambda\\approx s/(1-R)=3{,}571\\%$. $PD_T=1-e^{-\\lambda T}=16{,}35\\%$."
},
{
"id": "m_19733c4683",
"area": "FMP",
"topic": "fmp5",
"kind": "calc",
"q": "FRA (Käufer = zahlt fest): Nominal 20 Mio. EUR, FRA-Satz 4,00 %, Periode 3 Monate. Der Referenzzins wird mit 4,75 % festgestellt; Ausgleich zu Periodenbeginn (abgezinst). Zahlung an den Käufer (EUR, negativ = Käufer zahlt)?",
"options": [
"37.128,71",
"37.500,00",
"150.000,00",
"37.059,91"
],
"answer": 3,
"explanation": "$N(L-K)\\tau/(1+L\\tau)=20.000.000\\cdot(4{,}75-4{,}00)\\%\\cdot0{,}25/(1+0{,}0475\\cdot0{,}25)=37.059{,}91$ EUR."
},
{
"id": "m_bd498c51b4",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Bund-Future, quotierter Preis 109,48. Lieferbare Anleihen (Kurs; Konvertierungsfaktor): A (118; 1,07), B (140; 1,22), C (104; 0,88). Kosten der günstigsten Lieferung (Kurs − Futurepreis × KF)?",
"options": [
"7,658",
"6,434",
"0,856",
"0,800"
],
"answer": 2,
"explanation": "Lieferkosten: A 0,856, B 6,434, C 7,658. Cheapest-to-Deliver ist die Anleihe mit den niedrigsten Kosten: $0{,}856$."
},
{
"id": "m_6fe5565ad8",
"area": "QA",
"topic": "qa3",
"kind": "calc",
"q": "Ein Portfolio enthält 12 unabhängige Kredite mit je 8 % Ausfallwahrscheinlichkeit. Wie groß ist die Wahrscheinlichkeit von mindestens 2 Ausfällen?",
"options": [
"6,52 %",
"18,35 %",
"24,87 %",
"48,00 %"
],
"answer": 2,
"explanation": "$P(X\\ge 2)=1-\\sum_{i=0}^{1}\\binom{12}{i}p^i(1-p)^{12-i}=24{,}87\\%$."
}
]
},
{
"id": "x2",
"title": "Mock-Prüfung 6",
"exclusive": true,
"questions": [
{
"id": "m_6ada76c4de",
"area": "FMP",
"topic": "fmp4",
"kind": "concept",
"q": "Warum gilt die Cost-of-Carry-Beziehung für Konsumgüter (z. B. Öl) nur als Obergrenze?",
"options": [
"Lagerhalter ziehen Nutzen aus dem physischen Besitz (Convenience Yield)",
"Konsumgüter verursachen keine Lagerkosten, deshalb fehlt der Carry",
"Futures auf Konsumgüter werden stets bar abgerechnet, nie geliefert",
"Konsumgüter lassen sich unbegrenzt leer verkaufen, das drückt den Preis"
],
"answer": 0,
"explanation": "F ≤ (S + U)·e^{rT}. Die Convenience Yield y gleicht die Lücke aus: F = (S + U)·e^{(r − y)T}."
},
{
"id": "m_e7b4299e5b",
"area": "FRM",
"topic": "frm4",
"kind": "concept",
"q": "Was beschreibt das 'Originate-to-Distribute'-Modell vor der Finanzkrise und sein Kernproblem?",
"options": [
"Kredite wurden zum Weiterverkauf vergeben – sorgfältige Prüfung lohnte sich weniger",
"Kredite wurden ohne Verbriefung direkt an Investoren verkauft, ganz ohne externes Rating",
"Verbriefungen mussten vollständig beim Originator verbleiben, Kapital fehlte",
"Banken behielten alle Kredite bis zur Fälligkeit und waren zu konzentriert"
],
"answer": 0,
"explanation": "Wer das Risiko weiterreicht, hat weniger Anreiz zu prüfen (Moral Hazard). Heute verlangen Regeln einen Selbstbehalt (Risk Retention, z. B. 5 %)."
},
{
"id": "m_b7911bab73",
"area": "VRM",
"topic": "vrm8",
"kind": "concept",
"q": "Ein Händler ist delta-neutral, aber short Gamma. Was passiert bei einer großen Kursbewegung?",
"options": [
"Er gewinnt, egal in welche Richtung sich der Kurs bewegt",
"Nichts, solange er delta-neutral bleibt und nachsteuert",
"Er verliert, egal in welche Richtung sich der Kurs bewegt",
"Er gewinnt bei Anstiegen und verliert bei Rückgängen"
],
"answer": 2,
"explanation": "Short Gamma: P&L ≈ ½Γ(ΔS)² < 0. Im Gegenzug verdient er Theta (Zeitwertverfall)."
},
{
"id": "m_aeedc7c6e2",
"area": "QA",
"topic": "qa1",
"kind": "calc",
"q": "Ein Frühwarnmodell markiert Kreditnehmer als ausfallgefährdet. 2 % der Kreditnehmer fallen tatsächlich aus. Von den Ausfällen markiert das Modell 85 %, von den Nicht-Ausfällen markiert es fälschlich 15 %. Wie wahrscheinlich ist ein Ausfall, wenn ein Kreditnehmer markiert wurde?",
"options": [
"15,0 %",
"10,4 %",
"1,7 %",
"85,0 %"
],
"answer": 1,
"explanation": "Bayes: $P(A|M)=\\frac{P(M|A)P(A)}{P(M|A)P(A)+P(M|\\bar A)P(\\bar A)}=\\frac{0{,}85\\cdot0{,}02}{0{,}85\\cdot0{,}02+0{,}15\\cdot0{,}98}=10{,}4\\%$. Bei seltenen Ereignissen dominieren die Fehlalarme."
},
{
"id": "m_4dddaf8b90",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Zwei Kredite: 5 Mio. (PD 1 %) und 8 Mio. (PD 2 %), LGD jeweils 50 %, Ausfallkorrelation 0,1. Unerwarteter Verlust des Portfolios (Mio. EUR)?",
"options": [
"0,6351",
"0,4033",
"0,8087",
"0,6128"
],
"answer": 0,
"explanation": "$UL_1=0{,}2487$, $UL_2=0{,}5600$, $UL_P=\\sqrt{UL_1^2+UL_2^2+2\\rho UL_1UL_2}=0{,}6351$. Gegenprobe über die vier Ausfallzustände."
},
{
"id": "m_413a461aa5",
"area": "QA",
"topic": "qa10",
"kind": "concept",
"q": "Welche Technik reduziert die Varianz einer Monte-Carlo-Schätzung, indem zu jedem Zufallspfad der gespiegelte Pfad (−Z) mitsimuliert wird?",
"options": [
"Stratifizierte Stichproben",
"Bootstrapping",
"Kontrollvariablen",
"Antithetische Variablen"
],
"answer": 3,
"explanation": "Negativ korrelierte Paare gleichen Schätzfehler teilweise aus. Kontrollvariablen nutzen dagegen eine Größe mit bekanntem Erwartungswert, Stratifizierung teilt den Wahrscheinlichkeitsraum in Schichten."
},
{
"id": "m_deed40bc67",
"area": "VRM",
"topic": "vrm6",
"kind": "calc",
"q": "Einperiodiger Binomialbaum: u = 1,10, d = 0,85, stetiger Zins 5 %, Periodenlänge 0,25 Jahre. Risikoneutrale Wahrscheinlichkeit einer Aufwärtsbewegung?",
"options": [
"0,5000",
"0,8000",
"0,6000",
"0,6503"
],
"answer": 3,
"explanation": "$p=\\frac{e^{r\\Delta t}-d}{u-d}=\\frac{1{,}01258-0{,}85}{0{,}25}=0{,}6503$."
},
{
"id": "m_a7337c20bf",
"area": "QA",
"topic": "qa5",
"kind": "calc",
"q": "Aus 144 Monatsrenditen eines Hedgefonds: Mittelwert 1,1 %, Stichproben-Standardabweichung 6 %. Obergrenze des 99 %-Konfidenzintervalls für die mittlere Monatsrendite (Normalapproximation, in %)?",
"options": [
"2,388",
"2,263",
"1,207",
"16,555"
],
"answer": 0,
"explanation": "$\\bar x+z_{0{,}005}\\,s/\\sqrt n=1{,}1+2{,}5758\\cdot6/12=2{,}388$. Zweiseitig: $z=2{,}576$, nicht $2{,}326$."
},
{
"id": "m_5d04625ea1",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Call: S = 100, K = 100, r = 3 %, σ = 25 %, T = 0,5 J. Implizite Volatilität ändert sich um −2 Prozentpunkte. Preisänderung nach Vega-Näherung?",
"options": [
"−0,804",
"−0,556",
"−55,579",
"−0,393"
],
"answer": 1,
"explanation": "$\\nu=S\\sqrt T\\varphi(d_1)=27{,}789$ (je Volatilitätseinheit). $\\Delta c\\approx\\nu\\,\\Delta\\sigma=−0{,}556$."
},
{
"id": "m_5fe6c26607",
"area": "QA",
"topic": "qa6",
"kind": "concept",
"q": "Was misst das Bestimmtheitsmaß R² in einer einfachen linearen Regression?",
"options": [
"Den Anteil der Beobachtungen auf der Regressionsgeraden",
"Die Steigung der standardisierten Regressionsgeraden",
"Den Anteil der Varianz von Y, den das Modell erklärt",
"Die Wahrscheinlichkeit, dass der Zusammenhang kausal ist"
],
"answer": 2,
"explanation": "R² = ESS/TSS = 1 − RSS/TSS; in der Einfachregression gleich dem quadrierten Korrelationskoeffizienten (nicht dem Koeffizienten selbst). Über Kausalität sagt R² nichts."
},
{
"id": "m_37f57b1dea",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Bund-Future, quotierter Preis 110,33. Lieferbare Anleihen (Kurs; Konvertierungsfaktor): A (125; 1,05), B (144; 1,22), C (104; 0,93). Kosten der günstigsten Lieferung (Kurs − Futurepreis × KF)?",
"options": [
"1,498",
"9,153",
"1,393",
"9,397"
],
"answer": 2,
"explanation": "Lieferkosten: A 9,153, B 9,397, C 1,393. Cheapest-to-Deliver ist die Anleihe mit den niedrigsten Kosten: $1{,}393$."
},
{
"id": "m_f865a53315",
"area": "FMP",
"topic": "fmp8",
"kind": "concept",
"q": "Warum ist ein Down-and-Out-Call günstiger als ein normaler (Plain-Vanilla-)Call mit gleichem Strike?",
"options": [
"Er verfällt wertlos, sobald der Kurs die Barriere überschreitet",
"Er verfällt wertlos, sobald der Kurs die Barriere unterschreitet",
"Er zahlt bei Berühren der Barriere nur einen festen Rabatt aus",
"Er wird erst aktiv, wenn der Kurs die Barriere unterschreitet"
],
"answer": 1,
"explanation": "Knock-out und Knock-in mit gleicher Barriere ergeben zusammen den Plain-Vanilla-Call."
},
{
"id": "m_f499466c55",
"area": "FMP",
"topic": "fmp2",
"kind": "concept",
"q": "Was beschreibt 'Wrong-Way Risk' im Kontrahentenrisiko?",
"options": [
"Das Exposure sinkt genau dann, wenn die Ausfallwahrscheinlichkeit des Kontrahenten steigt",
"Das Exposure steigt, wenn auch die Ausfallwahrscheinlichkeit des Kontrahenten steigt",
"Das Risiko, dass die CCP statt des Kontrahenten ausfällt und Margin verloren geht",
"Das Risiko, dass eine Sicherheit falsch bewertet oder zu spät nachgefordert wird"
],
"answer": 1,
"explanation": "Beispiel: CDS-Schutz von einem Verkäufer, der mit dem Referenzschuldner stark korreliert ist (z. B. AIG in der Finanzkrise)."
},
{
"id": "m_2951d1f5b4",
"area": "QA",
"topic": "qa4",
"kind": "calc",
"q": "Ausfallindikatoren zweier Unternehmen: PD_A = 5 %, PD_B = 6 %, Korrelation der Ausfallindikatoren 0,3. Wahrscheinlichkeit, dass beide ausfallen?",
"options": [
"1,643 %",
"0,090 %",
"1,853 %",
"0,300 %"
],
"answer": 2,
"explanation": "$P(A\\cap B)=p_Ap_B+\\rho\\sqrt{p_A(1-p_A)p_B(1-p_B)}=1{,}853\\%$ (Unabhängigkeit wäre nur 0,30 %)."
},
{
"id": "m_e451cf15b0",
"area": "FRM",
"topic": "frm5",
"kind": "concept",
"q": "Wodurch unterscheidet sich die Kapitalmarktlinie (CML) von der Wertpapiermarktlinie (SML)?",
"options": [
"CML: nur effiziente Portfolios, Risiko β; SML: alle Anlagen, Risiko σ",
"CML: alle Anlagen, Risiko β; SML: nur effiziente Portfolios, Risiko σ",
"CML: nur effiziente Portfolios, Risiko σ; SML: alle Anlagen, Risiko β",
"Beide gelten für alle Anlagen, die CML nur mit anderer Achsenskalierung"
],
"answer": 2,
"explanation": "CML: E[R] = rf + (E[Rm] − rf)/σm · σ (nur Kombinationen aus rf und Marktportfolio). SML: E[R] = rf + β(E[Rm] − rf) für jedes Wertpapier."
},
{
"id": "m_b4b00a758c",
"area": "QA",
"topic": "qa3",
"kind": "calc",
"q": "Aktienkurs heute 100, geometrische Brownsche Bewegung mit Drift μ = 6 % p. a. und σ = 20 %. Wahrscheinlichkeit, dass der Kurs in einem Jahr über 110 liegt?",
"options": [
"60,89 %",
"39,11 %",
"46,95 %",
"42,99 %"
],
"answer": 1,
"explanation": "$\\ln S_T\\sim N(\\ln S_0+(\\mu-\\sigma^2/2)T,\\ \\sigma^2T)$ → $P(S_T>K)=\\Phi\\left(\\frac{\\ln(S_0/K)+(\\mu-\\sigma^2/2)T}{\\sigma\\sqrt T}\\right)=39{,}11\\%$."
},
{
"id": "m_22f8f525bd",
"area": "FMP",
"topic": "fmp9",
"kind": "calc",
"q": "Eine Unternehmensanleihe handelt 250 bp über der risikolosen Kurve. Erwartete Recovery 30 %. Kumulierte risikoneutrale Ausfallwahrscheinlichkeit über 3 Jahre (konstante Ausfallintensität)?",
"options": [
"7,23 %",
"10,16 %",
"3,57 %",
"7,50 %"
],
"answer": 1,
"explanation": "$\\lambda\\approx s/(1-R)=3{,}571\\%$. $PD_T=1-e^{-\\lambda T}=10{,}16\\%$."
},
{
"id": "m_f33fa850af",
"area": "QA",
"topic": "qa7",
"kind": "calc",
"q": "Regression mit n = 64, k = 2 Regressoren: TSS = 200, ESS = 60. F-Statistik für H₀: alle Steigungen = 0?",
"options": [
"8,714",
"0,429",
"13,071",
"13,714"
],
"answer": 2,
"explanation": "$RSS=TSS-ESS=140$. $F=\\frac{ESS/k}{RSS/(n-k-1)}=\\frac{60/2}{140/61}=13{,}071$."
},
{
"id": "m_14552e2769",
"area": "FMP",
"topic": "fmp6",
"kind": "concept",
"q": "Warum ist der Forward-Zins kleiner als der aus einem Zinsfuture implizierte Satz (Konvexitätsanpassung)?",
"options": [
"Wegen der täglichen Abrechnung profitiert der Future-Long systematisch und zahlt dafür im Preis",
"Wegen der täglichen Abrechnung profitiert der Future-Short systematisch und zahlt dafür im Preis",
"Forwards werden täglich abgerechnet, Futures erst bei Fälligkeit – das verschiebt den Satz",
"Futures tragen kein Zinsrisiko, deshalb liegt ihr implizierter Satz systematisch höher"
],
"answer": 1,
"explanation": "Steigende Zinsen bringen dem Short sofort Gewinne, die er zu höheren Zinsen anlegen kann – daher Forward = Futures-Satz − ½σ²t₁t₂ (Ho-Lee)."
},
{
"id": "m_4742e52a15",
"area": "FRM",
"topic": "frm4",
"kind": "concept",
"q": "Wozu dient ein Total Return Swap aus Sicht des Gesamtrendite-Zahlers (z. B. einer Bank, die einen Kredit hält)?",
"options": [
"Er überträgt Kredit- und Marktrisiko des Assets, ohne es zu verkaufen",
"Er überträgt das Asset rechtlich auf den Empfänger, ähnlich einem Verkauf",
"Er überträgt nur das Zinsrisiko, Kredit- und Kursrisiko bleiben bei der Bank",
"Er überträgt nur das Ausfallrisiko, das Marktrisiko bleibt bei der Bank"
],
"answer": 0,
"explanation": "Der Zahler gibt alle Erträge und Wertänderungen ab und erhält einen variablen Zins plus Spread – ökonomisch ein Verkauf des Risikos bei Verbleib in der Bilanz."
},
{
"id": "m_1adff7d4e0",
"area": "FMP",
"topic": "fmp3",
"kind": "concept",
"q": "Was ist der 'Tailing the Hedge'-Effekt bei Futures-Hedges?",
"options": [
"Optionen werden verkauft, um die Kosten des Futures-Hedges zu senken",
"Die Kontraktzahl wird mit Wert- statt Mengenverhältnissen berechnet",
"Der Hedge wirkt nur bei extremen Kursbewegungen in den Verteilungsrändern",
"Der Hedge wird kurz vor Fälligkeit in den nächsten Kontrakt gerollt"
],
"answer": 1,
"explanation": "Wegen der täglichen Abrechnung verwendet man N* = h*·V_A/V_F (Werte von Position und Future) statt Mengen."
},
{
"id": "m_054212c963",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "Zwei unabhängige Anleihen, je Nominal 100, Ausfallwahrscheinlichkeit 3 %, Recovery 0. Einzeln hat jede einen 95-%-VaR von 0. Wie hoch ist der 95-%-VaR des Portfolios aus beiden?",
"options": [
"0",
"6",
"200",
"100"
],
"answer": 3,
"explanation": "$P(\\text{kein Ausfall})=(1-0{,}03)^2=94{,}09\\%<95\\%$ → das 95-%-Quantil liegt bei einem Ausfall: VaR = 100. Damit ist $VaR(A+B)>VaR(A)+VaR(B)$ – VaR ist nicht subadditiv."
},
{
"id": "m_8f813fae07",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Portfolio: Delta 250, Gamma −2.400. Eine handelbare Option hat Delta 0,45 und Gamma 0,020. Erst Gamma mit der Option neutralisieren, dann Delta mit Aktien. Wie viele Aktien (negativ = verkaufen)?",
"options": [
"−250",
"−54.250",
"−54.000",
"53.750"
],
"answer": 1,
"explanation": "Optionen: $-\\Gamma_P/\\Gamma_O=120.000$ (Kauf). Neues Delta $=250+120.000\\cdot0{,}45=54.250$ → Aktien $−54.250$."
},
{
"id": "m_f7252a82dd",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Welche Lehre zieht man aus dem Run auf Northern Rock (2007)?",
"options": [
"Ein Geschäftsmodell mit starker Abhängigkeit von kurzfristiger Marktrefinanzierung",
"Hohe Hypothekenverluste lösten den Run aus, nicht die Refinanzierung",
"Verbriefung beseitigt Liquiditätsrisiken, weil Kredite verkauft werden",
"Kundeneinlagen sind stets instabiler als Kapitalmarktrefinanzierung"
],
"answer": 0,
"explanation": "Als der Verbriefungs- und Geldmarkt austrocknete, konnte Northern Rock sich nicht refinanzieren – trotz anfänglich guter Kreditqualität."
},
{
"id": "m_fdaa5fd88b",
"area": "VRM",
"topic": "vrm4",
"kind": "concept",
"q": "Was beschreibt der 'Pull to Par'?",
"options": [
"Der Kupon wird jährlich an die Marktrendite angepasst, bis er pari erreicht",
"Bei unverändertem Kurs nähert sich die Rendite zur Fälligkeit dem Kupon",
"Der Kurs fällt bis zur Fälligkeit stets unter pari, weil Kupons wegfallen",
"Bei unveränderter Rendite nähert sich der Kurs zur Fälligkeit dem Nennwert"
],
"answer": 3,
"explanation": "Premium-Anleihen verlieren, Discount-Anleihen gewinnen im Zeitablauf an Wert (Rolldown-Effekt kommt bei geneigter Kurve hinzu)."
},
{
"id": "m_c34e57cf8a",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Portfolio P: Rendite 11 %, Volatilität 24 %. Markt: Rendite 8 %, Volatilität 16 %. Risikoloser Zins 2 %. Wie hoch ist die M²-Rendite (P per Beimischung der risikolosen Anlage auf Marktvolatilität skaliert)?",
"options": [
"15,50 %",
"7,33 %",
"0,00 %",
"8,00 %"
],
"answer": 3,
"explanation": "$M^2=r_f+\\frac{R_P-r_f}{\\sigma_P}\\sigma_M=2\\%+\\frac{9\\%}{24\\%}\\cdot16\\%=8{,}00\\%$. Gleichwertig: $0{,}6667$ in P, Rest risikolos. Vergleich mit dem Markt (8 %): M² unter Marktrendite."
},
{
"id": "m_4b61bd20a3",
"area": "QA",
"topic": "qa2",
"kind": "concept",
"q": "Was gilt für den Median einer stark rechtsschiefen Verteilung (z. B. Schadenhöhen)?",
"options": [
"Er liegt typischerweise unter dem Mittelwert",
"Er stimmt bei großen Stichproben mit dem Mittelwert überein",
"Er liegt typischerweise über dem Mittelwert",
"Er liegt genau zwischen Modus und Maximum"
],
"answer": 0,
"explanation": "Lange rechte Ränder ziehen den Mittelwert nach oben, der Median ist robuster. Das gilt unabhängig von der Stichprobengröße: der Abstand ist eine Eigenschaft der Verteilung."
},
{
"id": "m_f516b0397b",
"area": "FMP",
"topic": "fmp8",
"kind": "calc",
"q": "Cash-or-Nothing-Call zahlt 10 EUR, wenn die Aktie bei Fälligkeit über 110 liegt. S = 100, σ = 20 %, r = 3 % (stetig), T = 0,5 Jahre, keine Dividende. Preis nach Black-Scholes?",
"options": [
"7,275",
"2,577",
"2,615",
"3,049"
],
"answer": 1,
"explanation": "$Q\\,e^{-rT}N(d_2)$ mit $d_2=−0{,}6386$ → $2{,}577$ EUR."
},
{
"id": "m_04b22190ed",
"area": "FMP",
"topic": "fmp3",
"kind": "calc",
"q": "Ein Produzent verkauft im März Futures zu 80,00 USD, um seinen Juli-Verkauf abzusichern. Im Juli schließt er die Futures zu 74,80 USD und verkauft physisch zum Kassakurs 74,00 USD. Effektiv erzielter Preis?",
"options": [
"74,00",
"79,20",
"68,80",
"80,00"
],
"answer": 1,
"explanation": "Effektivpreis $=S_2+(F_1-F_2)=F_1+b_2$ mit Basis $b_2=S_2-F_2=−0{,}80$ → $79{,}20$ USD."
},
{
"id": "m_11316dfd17",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Kapitalmarktlinie: r_f = 3 %, Marktportfolio E[R] = 10 %, σ = 16 %. Welche erwartete Rendite hat ein effizientes Portfolio mit 25 % Volatilität?",
"options": [
"7,48 %",
"15,62 %",
"4,75 %",
"13,94 %"
],
"answer": 3,
"explanation": "$E[R]=r_f+\\frac{E[R_M]-r_f}{\\sigma_M}\\sigma=13{,}94\\%$ (entspricht 156,2 % im Marktportfolio, also mit Kredit gehebelt)."
},
{
"id": "m_c26719b884",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "1-Tages-VaR 99,0 % = 2,5 Mio. EUR (Normalverteilung, μ = 0, i. i. d.). Wie hoch ist der 5-Tages-VaR zum Niveau 95,0 %?",
"options": [
"5,590",
"3,953",
"8,838",
"7,906"
],
"answer": 1,
"explanation": "$VaR_2=VaR_1\\cdot\\frac{z_{c_2}}{z_{c_1}}\\sqrt{5}=2{,}5\\cdot\\frac{1{,}6449}{2{,}3263}\\cdot2{,}2361=3{,}953$."
},
{
"id": "m_46e642c665",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Aktie X: Volatilität 35 %, Korrelation mit dem Marktportfolio 0,70. Marktvolatilität 18 %, erwartete Marktrendite 8,0 %, risikoloser Zins 2,0 %. Welche Rendite verlangt das CAPM für X?",
"options": [
"13,67 %",
"6,20 %",
"12,89 %",
"10,17 %"
],
"answer": 3,
"explanation": "Erst das Beta: $\\beta=\\rho\\,\\sigma_X/\\sigma_M=0{,}70\\cdot35/18=1{,}3611$. Dann CAPM: $E[R]=r_f+\\beta(E[R_M]-r_f)=2{,}0\\%+1{,}3611\\cdot6{,}0\\%=10{,}17\\%$. Typischer Fehler: Korrelation statt Beta verwenden."
},
{
"id": "m_9c96074127",
"area": "VRM",
"topic": "vrm2",
"kind": "concept",
"q": "Warum unterschätzt der Delta-Normal-VaR das Risiko einer Short-Optionsposition typischerweise?",
"options": [
"Er setzt das Delta einer Short-Option grundsätzlich auf null",
"Er ignoriert das negative Gamma, das große Bewegungen teurer macht",
"Er ignoriert das positive Gamma, das Verluste bei großen Bewegungen dämpft",
"Er überschätzt systematisch die Volatilität des Basiswerts"
],
"answer": 1,
"explanation": "Lineare Näherung ist für Optionen nur bei kleinen Bewegungen gut. Delta-Gamma- oder Full-Revaluation-Ansätze sind genauer."
},
{
"id": "m_16aa0fa90a",
"area": "QA",
"topic": "qa1",
"kind": "concept",
"q": "Wann sind zwei Ereignisse mit positiver Wahrscheinlichkeit, die sich gegenseitig ausschließen, unabhängig?",
"options": [
"Nur wenn P(A) + P(B) genau 1 ergibt",
"Nur wenn beide Ereignisse gleich wahrscheinlich sind",
"Nie, denn P(A ∩ B) = 0 ist kleiner als P(A) · P(B)",
"Immer, denn das Eintreten von A sagt nichts über B aus"
],
"answer": 2,
"explanation": "Unabhängigkeit verlangt P(A∩B) = P(A)P(B) > 0. Bei Disjunktheit ist P(A∩B) = 0 – Widerspruch. Tritt A ein, weiß man sogar sicher, dass B nicht eintritt: maximale Abhängigkeit."
},
{
"id": "m_9a8b7f14aa",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Collar: Aktie gekauft zu 100, Long Put K = 95 (Prämie 3,0), Short Call K = 115 (Prämie 2,0). Gesamtgewinn je Aktie bei S_T = 80?",
"options": [
"−21,00",
"−20,00",
"−5,00",
"−6,00"
],
"answer": 3,
"explanation": "Der Wert ist zwischen 95 und 115 gekappt: $\\min(\\max(S_T,95),115)-100-3{,}0+2{,}0=−6{,}00$."
},
{
"id": "m_071814449e",
"area": "QA",
"topic": "qa3",
"kind": "calc",
"q": "Ein Portfolio enthält 12 unabhängige Kredite mit je 3 % Ausfallwahrscheinlichkeit. Wie groß ist die Wahrscheinlichkeit von mindestens 2 Ausfällen?",
"options": [
"4,38 %",
"0,48 %",
"18,00 %",
"4,86 %"
],
"answer": 3,
"explanation": "$P(X\\ge 2)=1-\\sum_{i=0}^{1}\\binom{12}{i}p^i(1-p)^{12-i}=4{,}86\\%$."
},
{
"id": "m_7ac2edb2b8",
"area": "FMP",
"topic": "fmp7",
"kind": "concept",
"q": "Was ist ein 'Covered Call'?",
"options": [
"Short Aktie plus Long Call",
"Long Aktie plus Short Call",
"Long Aktie plus Long Put",
"Short Put plus Long Call"
],
"answer": 1,
"explanation": "Nach Put-Call-Parität hat Long Aktie + Short Call dasselbe Auszahlungsprofil wie ein Short Put (plus Anleihe)."
},
{
"id": "m_c56df8800d",
"area": "QA",
"topic": "qa5",
"kind": "calc",
"q": "Die mittlere Tagesrendite (σ = 2 %) soll mit einem 95 %-Konfidenzintervall der halben Breite 0,50 % geschätzt werden. Mindestens benötigte Stichprobengröße?",
"options": [
"16",
"8",
"44",
"62"
],
"answer": 3,
"explanation": "$n\\ge (z\\sigma/E)^2=(1{,}960\\cdot2/0{,}50)^2=61{,}46$ → aufrunden auf 62."
},
{
"id": "m_3c1a2b5274",
"area": "VRM",
"topic": "vrm7",
"kind": "calc",
"q": "Europäischer Put auf einen Aktienindex: S = 1000, K = 1.000, r = 5 %, Dividendenrendite 1 % (beide stetig), σ = 25 %, T = 0,5 Jahre. Preis (Merton)?",
"options": [
"59,98",
"79,68",
"62,09",
"57,91"
],
"answer": 0,
"explanation": "$p=Ke^{-rT}N(-d_2)-Se^{-qT}N(-d_1)=59{,}98$."
},
{
"id": "m_01cc3b2207",
"area": "FRM",
"topic": "frm1",
"kind": "concept",
"q": "Welcher Fehler steckt in der Aussage: »Weil unsere Risikomodelle nach der Krise neu kalibriert wurden, ist das Modellrisiko beseitigt«?",
"options": [
"Modellrisiko betrifft nur Kreditrisikomodelle, nicht aber Marktrisikomodelle",
"Modellrisiko ist Teil des Reputationsrisikos und lässt sich daher nicht beseitigen",
"Neu kalibrierte Modelle haben höheres Modellrisiko, weil weniger Historie vorliegt",
"Modellrisiko bleibt, weil jedes Modell vereinfacht und auf Historie beruht"
],
"answer": 3,
"explanation": "Modellrisiko (falsche Annahmen, Fehlspezifikation, falsche Anwendung) lässt sich begrenzen (Validierung, Benchmarks, Puffer), aber nie beseitigen."
},
{
"id": "m_a324f31443",
"area": "VRM",
"topic": "vrm12",
"kind": "concept",
"q": "Was ist ein Vorteil hypothetischer gegenüber historischer Stressszenarien?",
"options": [
"Sie sind objektiver, weil sie auf beobachteten Daten beruhen",
"Sie kommen ohne Annahmen über Korrelationen und Schocks aus",
"Sie können neue, bisher nicht beobachtete Risiken abbilden",
"Sie lassen sich exakt backtesten, weil sie hypothetisch sind"
],
"answer": 2,
"explanation": "Historische Szenarien sind plausibel und nachvollziehbar, aber die nächste Krise sieht anders aus. Hypothetische Szenarien erfordern Urteilskraft."
},
{
"id": "m_2ed64f89e4",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Ein Portfolio von 100 Mio. EUR hat lognormalverteilte Jahresrenditen: ln(1+R) ~ N(0,05; 0,40²). 1-Jahres-VaR 95 % (Mio. EUR)?",
"options": [
"45,553",
"48,208",
"83,665",
"60,794"
],
"answer": 0,
"explanation": "Kritischer Wert: $V e^{\\mu-z\\sigma}$. $VaR=V(1-e^{0{,}05-1{,}6449\\cdot0{,}40})=45{,}553$."
},
{
"id": "m_82bf5cb0a8",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "Gold notiert bei 1.800 USD/oz. Lagerkosten 8 USD/oz, zahlbar in 6 Monaten. Stetiger Zins 3 %, Convenience Yield 0,0 %. Fairer 1-Jahres-Forward?",
"options": [
"1.870,94",
"1.863,06",
"1.854,82",
"1.862,94"
],
"answer": 3,
"explanation": "$F=(S+PV(U))e^{(r-y)T}$ mit $PV(U)=7{,}8809$ → $1.862{,}94$ USD."
},
{
"id": "m_3f8a82c5f4",
"area": "FRM",
"topic": "frm4",
"kind": "calc",
"q": "Ein Verbriefungspool verliert 12 % seines Nominals. Die Mezzanine-Tranche hat Attachment 10 % und Detachment 18 %. Welcher Anteil des Tranchennominals geht verloren?",
"options": [
"2,0 %",
"100,0 %",
"12,0 %",
"25,0 %"
],
"answer": 3,
"explanation": "Tranchenverlust $=\\min(\\max(L-A,0),D-A)/(D-A)$ mit $L=12\\%$, $A=10\\%$, $D=18\\%$ → $25{,}0\\%$."
},
{
"id": "m_af5e80c062",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Kupiec-Test (Proportion of Failures) für einen 99-%-VaR: 6 Überschreitungen in 250 Tagen. LR-Statistik?",
"options": [
"4,900",
"4,949",
"1,778",
"3,555"
],
"answer": 3,
"explanation": "$LR=-2\\ln[(1-p)^{T-x}p^x]+2\\ln[(1-x/T)^{T-x}(x/T)^x]=3{,}555$. Kritischer Wert χ²(1) bei 95 %: 3,84 → nicht verwerfen."
},
{
"id": "m_e941d4c8d3",
"area": "FMP",
"topic": "fmp2",
"kind": "concept",
"q": "Welcher Vorteil entsteht, wenn OTC-Derivate über eine zentrale Gegenpartei (CCP) abgewickelt werden?",
"options": [
"Multilaterales Netting und Margining senken das Kontrahentenrisiko",
"Die Kontrakte lassen sich individueller und flexibler gestalten als OTC",
"Das Kontrahentenrisiko verschwindet für das Gesamtsystem vollständig",
"Sicherheiten werden überflüssig, weil die CCP selbst garantiert"
],
"answer": 0,
"explanation": "Die CCP konzentriert Risiko bei sich (Too Important to Fail) und schützt sich mit Initial/Variation Margin und Default Fund."
},
{
"id": "m_0312ed3408",
"area": "QA",
"topic": "qa10",
"kind": "calc",
"q": "Eine Monte-Carlo-Bewertung liefert pro Pfad Auszahlungen mit Standardabweichung 10 EUR. Mit 4000 Pfaden ist der Standardfehler 0,158 EUR. Wie viele Pfade braucht man (mindestens) für einen Standardfehler von 0,15 EUR?",
"options": [
"4.444",
"17.074",
"26.667",
"67"
],
"answer": 0,
"explanation": "$SE=\\sigma/\\sqrt n$ → $n=(\\sigma/SE)^2=(10/0{,}15)^2=4.444$. Halbierter Fehler kostet viermal so viele Pfade."
},
{
"id": "m_85b96fe868",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Anleihe: Kurs 104,8, modifizierte Duration 6,2, Konvexität 55. Geschätzte Kursänderung, wenn sich die Rendite um +100 bp ändert (Duration + Konvexität)?",
"options": [
"−6,209",
"−6,786",
"−6,498",
"−5,921"
],
"answer": 0,
"explanation": "$\\Delta P\\approx P(-D\\Delta y+\\tfrac12C\\Delta y^2)=104{,}8\\cdot(−0{,}06200+0{,}00275)=−6{,}209$."
},
{
"id": "m_40be6b89aa",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Europäischer Call (K = 50, T = 3 Monate) kostet 2,50. Aktie 48, stetiger Zins 4 %, Dividende 0,80 in 1,5 Monaten. Arbitragefreier Preis des Puts gleicher Ausstattung?",
"options": [
"4,002",
"4,500",
"4,799",
"0,998"
],
"answer": 2,
"explanation": "Put-Call-Parität: $p=c+Ke^{-rT}-(S_0-PV(D))=4{,}799$."
},
{
"id": "m_6c60466e27",
"area": "FRM",
"topic": "frm2",
"kind": "concept",
"q": "Warum sollte die Hedging-Strategie eines Unternehmens vom Vorstand genehmigt und vom Aufsichtsgremium überwacht werden?",
"options": [
"Hedging-Gewinne sind steuerpflichtig, Hedging-Verluste dagegen steuerlich nicht abzugsfähig",
"Derivate müssen laut IFRS stets vom Aufsichtsgremium bilanziert werden",
"Nur das Aufsichtsgremium darf Rahmenverträge (ISDA) unterzeichnen",
"Ohne klare Grenzen kann Hedging in Spekulation umschlagen und hohe Verluste erzeugen"
],
"answer": 3,
"explanation": "Governance legt Ziele, Instrumente, Limite und Berichtswege fest. Fehlende Kontrolle war in vielen Desastern (z. B. Barings, Société Générale) zentral."
},
{
"id": "m_7b751152f2",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Anleihe mit 3 % Kupon (halbjährlich), Laufzeit 10 Jahre, Rendite 3 % (halbjährlich verzinst). Modifizierte Duration?",
"options": [
"8,4593",
"9,8522",
"8,5843",
"8,7131"
],
"answer": 2,
"explanation": "Macaulay-Duration $=8{,}7131$ Jahre; $D_{mod}=D_{Mac}/(1+y/2)=8{,}5843$. Gegenprobe: $-\\frac{1}{P}\\frac{\\Delta P}{\\Delta y}$ numerisch."
},
{
"id": "m_c162c37a1f",
"area": "QA",
"topic": "qa8",
"kind": "calc",
"q": "Kovarianzstationärer AR(1): $Y_t=\\phi Y_{t-1}+\\varepsilon_t$ mit $\\phi=0{,}3$, $\\sigma_\\varepsilon=1{,}5$. Unbedingte Varianz von $Y_t$?",
"options": [
"1,6484",
"3,2143",
"2,4725",
"2,4525"
],
"answer": 2,
"explanation": "$\\gamma_0=\\sigma_\\varepsilon^2/(1-\\phi^2)=2{,}25/0{,}91=2{,}4725$."
},
{
"id": "m_1431214410",
"area": "VRM",
"topic": "vrm9",
"kind": "calc",
"q": "Einjahres-Migrationsmatrix (A, B, Ausfall D): A → A 0,90, A → B 0,098, A → D 0,002; B → A 0,08, B → B 0,87, B → D 0,05; D absorbierend. Zweijahres-Ausfallwahrscheinlichkeit eines A-Schuldners?",
"options": [
"0,400 %",
"0,445 %",
"0,435 %",
"0,870 %"
],
"answer": 3,
"explanation": "$P(D_2)=P_{AA}P_{AD}+P_{AB}P_{BD}+P_{AD}\\cdot1=0{,}870\\%$ – Migration nach B erhöht das Risiko deutlich über $2\\cdot PD_A$."
},
{
"id": "m_4462d863a8",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Jahresrenditen eines Fonds (in %): 10; 6; −2; 3; 10; 8. Mindestrendite (MAR) 1 %. Die Downside-Deviation wird über alle 6 Jahre gemittelt: $\\sqrt{\\tfrac1n\\sum\\min(0,R_t-MAR)^2}$. Wie hoch ist die Sortino Ratio?",
"options": [
"3,946",
"1,611",
"1,135",
"4,763"
],
"answer": 0,
"explanation": "Mittelwert $5{,}8333\\%$. Nur Renditen unter MAR zählen: Downside-Deviation $=1{,}2247\\%$. Sortino $=(5{,}8333-1)/1{,}2247=3{,}946$."
},
{
"id": "m_4d40e4489e",
"area": "FMP",
"topic": "fmp9",
"kind": "concept",
"q": "Warum liegt die Recovery-Rate von nachrangigen (subordinated) Anleihen im Durchschnitt unter der von besicherten Senior-Anleihen?",
"options": [
"Die Recovery hängt nur von der Branche ab, nicht vom Rang der Forderung",
"Nachrangige Anleihen sind stets kürzer laufend und daher früher fällig",
"Nachrangige Anleihen haben höhere Kupons, die bei Ausfall angerechnet werden",
"Nachrangige Gläubiger werden in der Insolvenz erst nach vorrangigen bedient"
],
"answer": 3,
"explanation": "Die Absolute-Priority-Regel bestimmt die Reihenfolge; besicherte Senior-Gläubiger erzielen historisch die höchsten Recovery-Raten."
},
{
"id": "m_991fe09117",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "EUR/USD-Kassakurs 1,1000 USD je EUR. Stetige Zinsen: USD 4,0 %, EUR 2,5 %. Fairer 0,5-Jahres-Terminkurs (USD je EUR)?",
"options": [
"1,1083",
"1,1105",
"1,0918",
"1,1363"
],
"answer": 0,
"explanation": "Gedeckte Zinsparität: $F=S\\,e^{(r_{USD}-r_{EUR})T}=1{,}1000\\cdot e^{0{,}015\\cdot0{,}5}=1{,}1083$."
},
{
"id": "m_68dc36a062",
"area": "QA",
"topic": "qa6",
"kind": "calc",
"q": "OLS-Regression von Y auf X mit den Datenpunkten (X; Y): (1; 2,0); (2; 3,0); (3; 4,8); (4; 6,0); (5; 7,4). Geschätzte Steigung β̂?",
"options": [
"1,380",
"1,350",
"0,721",
"1,547"
],
"answer": 0,
"explanation": "$\\hat\\beta=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sum(x-\\bar x)^2}$ mit $\\bar x=3$, $\\bar y=4{,}64$ → $\\hat\\beta=1{,}380$."
},
{
"id": "m_123947252f",
"area": "FRM",
"topic": "frm6",
"kind": "calc",
"q": "Zwei-Faktor-Modell: erwartete Rendite einer Aktie 8 %. Sensitivität BIP-Faktor 0,8 (erwartet 2 %, tatsächlich 3,5 %), Sensitivität Inflationsfaktor 0,4 (erwartet 3 %, tatsächlich 2 %). Firmenspezifischer Schock 1,0 %. Realisierte Rendite?",
"options": [
"12,60 %",
"8,80 %",
"9,80 %",
"8,20 %"
],
"answer": 2,
"explanation": "Nur Überraschungen zählen: $R=E[R]+\\beta_1(F_1-E F_1)+\\beta_2(F_2-E F_2)+\\varepsilon=9{,}80\\%$."
},
{
"id": "m_81913399ce",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Was war bei Long-Term Capital Management (1998) ein zentraler Fehler?",
"options": [
"Hoher Hebel in Konvergenz-Trades; Korrelationen und Liquidität versagten",
"Zu geringer Hebel, sodass die Konvergenz-Trades zu wenig Rendite abwarfen",
"Ungesicherte Richtungswetten auf steigende Aktienkurse in Russland",
"Konzentration auf eine einzige Aktie, die nach einem Skandal einbrach"
],
"answer": 0,
"explanation": "Nach der Russland-Krise weiteten sich Spreads gleichzeitig aus (Flucht in Qualität). Hohe Hebel und illiquide Positionen machten eine Rettung durch Banken nötig."
},
{
"id": "m_d09796ce0d",
"area": "VRM",
"topic": "vrm1",
"kind": "concept",
"q": "Warum hat der Basler Ausschuss im FRTB den 99-%-VaR durch den 97,5-%-Expected-Shortfall ersetzt?",
"options": [
"ES erfasst die Verlusthöhe im Tail und ist subadditiv",
"ES kommt ohne jede Verteilungsannahme für die P&L aus",
"ES ist bei gleichem Niveau stets kleiner als der VaR",
"ES ist leichter zu backtesten als VaR und robuster"
],
"answer": 0,
"explanation": "Bei Normalverteilung liegen ES 97,5 % und VaR 99 % nahe beieinander (≈ 2,34σ vs. 2,33σ), bei Fat Tails ist ES deutlich größer. Backtesting ist beim ES schwieriger."
},
{
"id": "m_2a53de9765",
"area": "FMP",
"topic": "fmp5",
"kind": "concept",
"q": "Bei einer steigenden Zinsstrukturkurve gilt für Kassazins (Spot), Forward-Zins und Par-Rendite derselben Laufzeit typischerweise:",
"options": [
"Par-Rendite > Spot > Forward",
"Forward > Par-Rendite > Spot",
"Spot > Forward > Par-Rendite",
"Forward > Spot > Par-Rendite"
],
"answer": 3,
"explanation": "Bei steigender Kurve liegt die Grenzrendite (Forward) über dem Durchschnitt (Spot); die Par-Rendite ist ein gewichteter Mittelwert der Spotrates, der auch kürzere Zinsen enthält."
},
{
"id": "m_c2c0993030",
"area": "VRM",
"topic": "vrm4",
"kind": "calc",
"q": "Anleihe mit 6,5 % Kupon (halbjährlich), Restlaufzeit 5 Jahre, Kurs 117,24. Rendite bis Fälligkeit (Bond-Equivalent, halbjährlich verzinst)?",
"options": [
"2,810 %",
"5,544 %",
"6,500 %",
"2,783 %"
],
"answer": 3,
"explanation": "Löse $P=\\sum\\frac{c/2\\cdot100}{(1+y/2)^i}+\\frac{100}{(1+y/2)^{10}}$ numerisch: $y=2{,}783\\%$. Kurs über pari → Rendite unter Kupon."
},
{
"id": "m_d41106b9fc",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "3-Monats-Zinsfuture, Kurs 97,00 (Laufzeitbeginn in 5 Jahren). Zinsvolatilität (Ho-Lee) σ = 0,010. Konvexitätsbereinigter Forward-Zins (beide Sätze stetig behandelt)?",
"options": [
"2,737 %",
"3,000 %",
"2,869 %",
"3,131 %"
],
"answer": 2,
"explanation": "Futures-Satz $=3{,}00\\%$. Forward $=$ Futures $-\\tfrac12\\sigma^2t_1t_2=3{,}00\\%-0{,}131\\%=2{,}869\\%$."
},
{
"id": "m_c52c0a0fcf",
"area": "VRM",
"topic": "vrm9",
"kind": "concept",
"q": "Welche Faktoren gehen typischerweise in eine Länderrisikoanalyse ein?",
"options": [
"Nur das Rating der größten Banken des Landes und deren Kapitalquoten",
"Ausschließlich Leistungsbilanz, Wechselkurs und Höhe der Devisenreserven",
"Vor allem Aktienmarktbewertung, Unternehmensgewinne und Börsenumsätze",
"Wachstum, politische Stabilität, Recht, Verschuldung, Rohstoffabhängigkeit"
],
"answer": 3,
"explanation": "Länderrisiko umfasst ökonomische, politische und rechtliche Dimensionen; Ratings unterscheiden zwischen Fremd- und Inlandswährung."
},
{
"id": "m_d9f4663910",
"area": "FMP",
"topic": "fmp10",
"kind": "calc",
"q": "MBS-Pool, Monat 36, Prepayment-Annahme 250 % PSA. Restsaldo 100 Mio., planmäßige Tilgung diesen Monat 0,3 Mio. Erwartete vorzeitige Tilgung (Mio.)?",
"options": [
"1,2463",
"14,9550",
"1,3452",
"1,3412"
],
"answer": 3,
"explanation": "CPR $=\\min(6\\%,0{,}2\\%\\cdot36)\\cdot250\\%=15{,}00\\%$, SMM $=1-(1-CPR)^{1/12}=1{,}3452\\%$. Prepayment $=SMM\\cdot(\\text{Saldo}-\\text{planm. Tilgung})=1{,}3412$ Mio."
},
{
"id": "m_c87b0659a6",
"area": "FMP",
"topic": "fmp1",
"kind": "calc",
"q": "Ein Schadenversicherer: verdiente Prämien 500 Mio., Schäden inkl. Regulierung 310 Mio., Kosten 165 Mio., Dividenden an Versicherungsnehmer 0 Mio., Kapitalanlageergebnis 30 Mio. Operating Ratio?",
"options": [
"95,0 %",
"44,5 %",
"101,0 %",
"89,0 %"
],
"answer": 3,
"explanation": "Combined Ratio (nach Dividenden) $=95{,}0\\%$; Operating Ratio = Combined Ratio − Kapitalanlagequote $=89{,}0\\%$. Unter 100 % = profitabel."
},
{
"id": "m_eaae135df8",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Diskontfaktoren für 1 bis 3 Jahre: 0,9753; 0,9455; 0,9112. Par-Swapsatz eines 3-jährigen Swaps mit jährlichen Festzahlungen?",
"options": [
"4,623 %",
"3,100 %",
"2,960 %",
"3,136 %"
],
"answer": 3,
"explanation": "$s=\\frac{1-D_n}{\\sum D_i}=\\frac{1-0{,}9112}{2{,}8320}=3{,}136\\%$."
},
{
"id": "m_124f00107a",
"area": "FRM",
"topic": "frm10",
"kind": "concept",
"q": "Ein FRM-Inhaber hat nachweislich gegen den GARP Code of Conduct verstoßen. Welche Sanktion ist möglich?",
"options": [
"Ausschließlich eine Geldbuße, die der Arbeitgeber an GARP zahlen muss",
"Eine verpflichtende Wiederholung beider Prüfungsteile innerhalb eines Jahres",
"Disziplinarmaßnahmen bis hin zum Entzug der FRM-Zertifizierung und Mitgliedschaft",
"Keine, da der Code of Conduct nur unverbindliche Empfehlungen enthält"
],
"answer": 2,
"explanation": "GARP kann Mitgliedschaft und das Recht, die FRM-Bezeichnung zu führen, aussetzen oder entziehen."
},
{
"id": "m_e4410bafc8",
"area": "QA",
"topic": "qa8",
"kind": "concept",
"q": "Was ist ein typisches Symptom, wenn man eine Zeitreihe mit Einheitswurzel (Unit Root) auf eine andere solche Zeitreihe regressiert?",
"options": [
"Unverzerrte Koeffizienten, aber stark heteroskedastische Residuen",
"Ein Durbin-Watson-Wert nahe 4, also negative Autokorrelation",
"Niedriges R² und insignifikante t-Werte trotz echtem Zusammenhang",
"Hohes R² und signifikante t-Werte ohne echten Zusammenhang"
],
"answer": 3,
"explanation": "Nichtstationäre Reihen erzeugen Scheinregressionen (spurious regressions), typischerweise mit DW deutlich unter 2. Lösung: Differenzen bilden oder auf Kointegration testen."
},
{
"id": "m_5e680788c7",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Portfolio aus 70 % Anleihenfonds (σ = 15 %) und 30 % Aktienfonds (σ = 25 %), Korrelation −0,2. Volatilität des Portfolios?",
"options": [
"18,00 %",
"12,90 %",
"18,57 %",
"11,62 %"
],
"answer": 3,
"explanation": "$\\sigma_P=\\sqrt{w_1^2\\sigma_1^2+w_2^2\\sigma_2^2+2w_1w_2\\rho\\sigma_1\\sigma_2}=11{,}62\\%$. Nur bei $\\rho=1$ wäre es der gewichtete Durchschnitt."
},
{
"id": "m_993a8bf4eb",
"area": "FMP",
"topic": "fmp8",
"kind": "concept",
"q": "Ein Lookback-Call mit variablem Strike zahlt S_T − S_min. Wie verhält sich sein Preis zu einem Plain-Vanilla-Call am Geld?",
"options": [
"Er ist teurer, weil er rückblickend den tiefsten Einstieg garantiert",
"Er ist günstiger, weil der Strike erst bei Fälligkeit feststeht und schwankt",
"Er ist gleich teuer, weil beide am Geld beginnen",
"Er ist teurer, weil er den höchsten Kurs der Laufzeit auszahlt"
],
"answer": 0,
"explanation": "Die Auszahlung ist nie kleiner als die eines ATM-Calls mit Strike = Anfangskurs."
},
{
"id": "m_4605c2efb1",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Portfolio 50 Mio. EUR, erwartete Rendite 8 % p. a., Volatilität 20 % p. a., Normalverteilung, 250 Handelstage. 20-Tages-VaR zum Niveau 95 % unter Berücksichtigung des Erwartungswerts (Mio. EUR)?",
"options": [
"4,652",
"4,972",
"0,996",
"4,332"
],
"answer": 3,
"explanation": "$VaR=(z\\sigma\\sqrt{t}-\\mu t)V$ mit $t=20/250$: $(1{,}6449\\cdot0{,}20\\cdot0{,}2828-0{,}08\\cdot0{,}080)\\cdot50=4{,}332$."
},
{
"id": "m_325590e516",
"area": "QA",
"topic": "qa7",
"kind": "calc",
"q": "Regression mit n = 120: Koeffizient b̂ = 0,18, Standardfehler 0,12. t-Statistik für H₀: β = 0,0?",
"options": [
"1,500",
"12,500",
"1,875",
"0,137"
],
"answer": 0,
"explanation": "$t=(\\hat b-\\beta_0)/SE=(0{,}18-0{,}0)/0{,}12=1{,}500$. Kritischer Wert zweiseitig 5 % ≈ 1,96–2,0."
},
{
"id": "m_d267296d5f",
"area": "FMP",
"topic": "fmp5",
"kind": "calc",
"q": "FRA (Käufer = zahlt fest): Nominal 50 Mio. EUR, FRA-Satz 4,00 %, Periode 3 Monate. Der Referenzzins wird mit 4,40 % festgestellt; Ausgleich zu Periodenbeginn (abgezinst). Zahlung an den Käufer (EUR, negativ = Käufer zahlt)?",
"options": [
"50.000,00",
"49.455,98",
"49.504,95",
"200.000,00"
],
"answer": 1,
"explanation": "$N(L-K)\\tau/(1+L\\tau)=50.000.000\\cdot(4{,}40-4{,}00)\\%\\cdot0{,}25/(1+0{,}0440\\cdot0{,}25)=49.455{,}98$ EUR."
},
{
"id": "m_cdf77d2477",
"area": "FMP",
"topic": "fmp6",
"kind": "concept",
"q": "Welches Risiko trägt eine Bank bei einem Währungsswap im Vergleich zu einem Zinsswap gleicher Laufzeit typischerweise stärker?",
"options": [
"Höheres Zinsänderungsrisiko, weil nur feste Sätze getauscht werden",
"Geringeres Kontrahentenrisiko, weil Währungsswaps immer besichert sind",
"Höheres Kontrahentenrisiko, weil auch die Nominale getauscht werden",
"Höheres Kontrahentenrisiko, weil nur Zinsen, aber keine Nominale fließen"
],
"answer": 2,
"explanation": "Beim Zinsswap werden nur Nettozinsen getauscht; beim Währungsswap kann der Nominaltausch hohe Exposures erzeugen."
},
{
"id": "m_de0fb2165e",
"area": "FMP",
"topic": "fmp8",
"kind": "calc",
"q": "Asiatischer Call (arithmetisches Mittel, Average-Price), K = 100. Beobachtete Kurse an den 4 Mittelungsterminen: 99,0; 102,0; 109,0; 110,0. Auszahlung?",
"options": [
"6,000",
"2,500",
"5,000",
"10,000"
],
"answer": 2,
"explanation": "Mittel $=105{,}000$, Auszahlung $\\max(\\bar S-K,0)=5{,}000$."
},
{
"id": "m_1f59fb5ff1",
"area": "QA",
"topic": "qa7",
"kind": "concept",
"q": "Welche Folge hat Heteroskedastie bei sonst korrekter Modellspezifikation?",
"options": [
"Koeffizienten werden verzerrt, die Standardfehler bleiben korrekt",
"Unverzerrte Koeffizienten, aber falsche übliche Standardfehler",
"Koeffizienten werden verzerrt und inkonsistent geschätzt",
"Koeffizienten und Standardfehler bleiben korrekt, nur R² sinkt"
],
"answer": 1,
"explanation": "Lösung: heteroskedastie-robuste (White-)Standardfehler oder gewichtete Kleinste Quadrate. OLS ist dann nicht mehr effizient (nicht BLUE), aber unverzerrt."
},
{
"id": "m_db0920e265",
"area": "FRM",
"topic": "frm1",
"kind": "concept",
"q": "Welche Aussage zum Unterschied zwischen Risiko und Unsicherheit (Knight) ist richtig?",
"options": [
"Risiko bezeichnet mögliche Verluste, Unsicherheit dagegen mögliche Gewinne",
"Bei Unsicherheit sind die Wahrscheinlichkeiten bekannt, bei Risiko dagegen nicht",
"Unsicherheit ist diversifizierbar, Risiko dagegen nur durch Hedging zu begrenzen",
"Risiko: Wahrscheinlichkeiten bekannt oder schätzbar; Unsicherheit: nicht"
],
"answer": 3,
"explanation": "Knight unterscheidet messbares Risiko (Verteilung bekannt) von echter Unsicherheit (Verteilung unbekannt). Modelle wie VaR erfassen nur Ersteres – daher braucht es Stresstests und Urteilsvermögen."
},
{
"id": "m_f0dc54c766",
"area": "QA",
"topic": "qa2",
"kind": "calc",
"q": "Rendite eines Projekts (in %): -5 mit 15 %, 0 mit 25 %, 10 mit 40 %, 25 mit 20 %. Standardabweichung der Rendite (in %)?",
"options": [
"10,07",
"12,99",
"10,03",
"8,10"
],
"answer": 2,
"explanation": "$\\mu=8{,}25$, $\\sigma^2=E[X^2]-\\mu^2=168{,}75-8{,}25^2=100{,}687$, $\\sigma=10{,}03$."
},
{
"id": "m_6d44134bb9",
"area": "FMP",
"topic": "fmp3",
"kind": "calc",
"q": "Eine Airline will 2.000.000 Gallonen Kerosin absichern, mit Heizöl-Futures (Kontraktgröße 100.000 Gallonen). Tagesvolatilität Kerosin 0,8 %, Futures 0,9 %, Korrelation 0,85. Optimale Kontraktzahl (ungerundet)?",
"options": [
"20,00",
"17,00",
"17,78",
"15,11"
],
"answer": 3,
"explanation": "$h^*=\\rho\\,\\sigma_S/\\sigma_F=0{,}7556$, $N^*=h^*Q_A/Q_F=0{,}7556\\cdot2.000.000/100.000=15{,}11$."
},
{
"id": "m_d14e6d4619",
"area": "QA",
"topic": "qa4",
"kind": "concept",
"q": "Zwei Zufallsvariablen haben Korrelation 0. Welche Aussage ist korrekt?",
"options": [
"Ihre Kovarianz kann trotzdem positiv sein",
"Sie können trotzdem abhängig sein, z. B. Y = X² bei symmetrischem X",
"Sie sind zwingend unabhängig, auch ohne Normalverteilung",
"Die Varianz ihrer Summe ist kleiner als die Summe der beiden Einzelvarianzen"
],
"answer": 1,
"explanation": "Korrelation misst nur lineare Abhängigkeit. Nur bei gemeinsamer Normalverteilung folgt aus ρ = 0 Unabhängigkeit. ρ = 0 ⇔ Cov = 0 ⇒ Var(X+Y) = Var(X) + Var(Y)."
},
{
"id": "m_82affaeb93",
"area": "VRM",
"topic": "vrm10",
"kind": "concept",
"q": "Welche Aussage zum Credit VaR ist korrekt?",
"options": [
"Erwarteter Verlust plus Standardabweichung der Verluste",
"Erwarteter Verlust des Portfolios bei einem Rating-Downgrade",
"Hohes Quantil der Verlustverteilung plus erwarteter Verlust",
"Hohes Quantil der Verlustverteilung minus erwarteter Verlust"
],
"answer": 3,
"explanation": "Credit VaR (Kapital) = Quantil − EL, da der EL bereits über Margen und Rückstellungen gedeckt ist."
},
{
"id": "m_b19dc0c4ae",
"area": "FRM",
"topic": "frm8",
"kind": "concept",
"q": "Welchen Zweck hat ein Key Risk Indicator (KRI)?",
"options": [
"Das ökonomische Kapital je Geschäftsbereich verbindlich festlegen",
"Eingetretene Verluste systematisch erfassen und Ursachen zuordnen",
"Die Rendite eines Bereichs risikoadjustiert mit seinem Kapital vergleichen",
"Frühzeitig auf steigende Risiken hinweisen, bevor Verluste eintreten"
],
"answer": 3,
"explanation": "KRIs (z. B. Mitarbeiterfluktuation, Systemausfälle, Limitauslastung) sind vorlaufende Indikatoren mit Schwellenwerten und Eskalation."
},
{
"id": "m_f800fff94a",
"area": "FMP",
"topic": "fmp9",
"kind": "calc",
"q": "Anleihe mit 4 % Kupon (halbjährlich, Kupontermine 15.03. und 15.09.), Valuta 23.06.2026. Um wie viel ist der Stückzins (je 100) nach Actual/Actual höher als nach 30/360 (negativ = niedriger)?",
"options": [
"−0,0019",
"1,0889",
"0,0070",
"1,0870"
],
"answer": 0,
"explanation": "Act/Act: $100/184$ Tage → $1{,}0870$. 30/360: $98/180$ → $1{,}0889$. Differenz $−0{,}0019$."
},
{
"id": "m_286378415d",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Bull Spread: Long Call K = 95 (Prämie 8), Short Call K = 105 (Prämie 3). Gewinn/Verlust je Aktie bei Fälligkeit, wenn der Kurs 102 beträgt?",
"options": [
"−1,00",
"1,00",
"7,00",
"2,00"
],
"answer": 3,
"explanation": "Auszahlung $\\max(S-95{,}0)-\\max(S-105{,}0)=7$, abzüglich Nettoprämie 5 → $2{,}00$."
},
{
"id": "m_0a432e7ae4",
"area": "FRM",
"topic": "frm7",
"kind": "concept",
"q": "Warum ist die Sortino Ratio für Strategien mit asymmetrischen Renditen (z. B. Optionsverkäufe) aussagekräftiger als die Sharpe Ratio?",
"options": [
"Sie verwendet Beta statt Volatilität und blendet Marktrisiko aus",
"Sie bestraft nur Abweichungen unterhalb der Mindestrendite",
"Sie misst den maximalen Drawdown statt der Volatilität",
"Sie bestraft nur Abweichungen oberhalb der Mindestrendite"
],
"answer": 1,
"explanation": "Die Sharpe Ratio behandelt Auf- und Abwärtsschwankungen gleich. Die Sortino Ratio verwendet die Downside-Deviation unter der MAR."
},
{
"id": "m_ef6b608cec",
"area": "VRM",
"topic": "vrm5",
"kind": "concept",
"q": "Welche Anleihe hat bei gleicher Laufzeit die höchste Duration?",
"options": [
"Eine Amortisationsanleihe mit Tilgung",
"Eine Nullkuponanleihe",
"Eine Anleihe mit hohem Kupon",
"Eine kündbare Anleihe bei niedrigen Zinsen"
],
"answer": 1,
"explanation": "Bei der Nullkuponanleihe fällt der gesamte Cashflow am Ende an: Macaulay-Duration = Laufzeit. Floater haben eine Duration ungefähr bis zum nächsten Fixing."
},
{
"id": "m_792df42d9d",
"area": "VRM",
"topic": "vrm11",
"kind": "calc",
"q": "Standardansatz operationelles Risiko (Basel III): Business Indicator 2,5 Mrd. EUR (Koeffizienten 12 % bis 1 Mrd., 15 % bis 30 Mrd., 18 % darüber). Loss Component 0,4830 Mrd. EUR. ILM = ln(e − 1 + (LC/BIC)^0,8), bei Bucket 1 ILM = 1. Kapitalanforderung (Mrd. EUR)?",
"options": [
"0,4830",
"0,3750",
"0,3450",
"0,3821"
],
"answer": 3,
"explanation": "$BIC=0{,}3450$ Mrd. $ILM=1{,}1076$ → $ORC=BIC\\cdot ILM=0{,}3821$ Mrd."
},
{
"id": "m_8f2a2c4128",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Zwei Positionen: A 60 Mio. EUR (Tagesvola 1,5 %), B 50 Mio. EUR (Tagesvola 2,0 %), Korrelation 0,2. Komponenten-VaR von A (99 %, 1 Tag, Mio. EUR)?",
"options": [
"1,563",
"1,713",
"2,094",
"1,101"
],
"answer": 0,
"explanation": "$CVaR_A=w_A\\,\\partial VaR/\\partial w_A=z\\,w_A(\\Sigma w)_A/\\sigma_P=1{,}563$ Mio. (Gesamt-VaR $3{,}427$). Die Komponenten summieren sich zum Gesamt-VaR."
},
{
"id": "m_dcd33b1bd2",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Long 10 Mio. Nominal Anleihe A (DV01 0,0452 je 100 Nominal). Absicherung mit Anleihe H (DV01 0,0912 je 100 Nominal). Welches Nominal von H muss verkauft werden (Mio.)?",
"options": [
"4,956",
"0,452",
"10,000",
"20,177"
],
"answer": 0,
"explanation": "$N_H=N_A\\cdot DV01_A/DV01_H=10\\cdot0{,}0452/0{,}0912=4{,}956$ Mio."
},
{
"id": "m_94058a20b6",
"area": "FRM",
"topic": "frm3",
"kind": "concept",
"q": "Warum sollte der Chief Risk Officer (CRO) eine direkte Berichtslinie zum Aufsichtsgremium haben?",
"options": [
"Damit der CRO die Geschäftsstrategie gemeinsam mit dem Gremium festlegt",
"Damit der CRO zugleich die Aufgaben der internen Revision übernehmen kann",
"Damit Risikobedenken nicht vom Management gefiltert werden können",
"Damit der CRO über Boni der Geschäftsbereiche entscheiden kann"
],
"answer": 2,
"explanation": "Unabhängigkeit sichert, dass Warnungen das Board erreichen. Viele Krisenbanken hatten CROs ohne Gewicht gegenüber dem Front Office."
},
{
"id": "m_142c588fee",
"area": "VRM",
"topic": "vrm6",
"kind": "concept",
"q": "Warum bewertet man Optionen im Binomialbaum mit risikoneutralen Wahrscheinlichkeiten statt mit realen Wahrscheinlichkeiten?",
"options": [
"Die Option ist durch Aktie und Kredit replizierbar – ihr Preis hängt nicht von Präferenzen ab",
"Die Aktie hat im Baum keinen Drift, deshalb ist jede Wahrscheinlichkeit gleichwertig",
"Anleger sind in der Realität risikoneutral, deshalb entsprechen sich beide Wahrscheinlichkeiten",
"Reale Wahrscheinlichkeiten sind nicht beobachtbar, risikoneutrale betragen stets genau 50 %"
],
"answer": 0,
"explanation": "Das Duplikationsportfolio (Δ Aktien + Anleihe) bestimmt den arbitragefreien Preis; die Wahl der Wahrscheinlichkeit p ist ein Rechentrick, kein Verhaltensmodell."
},
{
"id": "m_02a086c940",
"area": "QA",
"topic": "qa5",
"kind": "concept",
"q": "Ein Fehler 2. Art bei einem Hypothesentest liegt vor, wenn …",
"options": [
"… eine falsche Nullhypothese nicht verworfen wird",
"… eine wahre Nullhypothese verworfen wird",
"… eine falsche Alternativhypothese angenommen wird",
"… eine wahre Nullhypothese beibehalten wird"
],
"answer": 0,
"explanation": "Fehler 1. Art (α): wahres H₀ verworfen. Fehler 2. Art (β): falsches H₀ beibehalten. Ein wahres H₀ beizubehalten ist kein Fehler. Teststärke (Power) = 1 − β."
},
{
"id": "m_a82b15cb64",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Ein Derivat hat erwartete positive Exposures von 2, 5 und 2 Mio. EUR in den Jahren 1–3. Ausfallwahrscheinlichkeit des Kontrahenten je Jahr 1,5 % (unbedingt), Recovery 40 %, stetiger Diskontzins 3 %. CVA (Mio. EUR)?",
"options": [
"0,1272",
"0,0763",
"0,1350",
"0,0810"
],
"answer": 1,
"explanation": "$CVA=(1-R)\\sum EE_t\\,PD_t\\,e^{-zt}=0{,}0763$ Mio."
},
{
"id": "m_132af826b6",
"area": "VRM",
"topic": "vrm7",
"kind": "concept",
"q": "Was gibt N(d₂) im Black-Scholes-Merton-Modell an?",
"options": [
"Die risikoneutrale Wahrscheinlichkeit, dass der Put im Geld endet",
"Die reale Wahrscheinlichkeit, dass der Call im Geld endet",
"Das Delta des Calls, also ∂C/∂S",
"Risikoneutrale Wahrscheinlichkeit, dass der Call im Geld endet"
],
"answer": 3,
"explanation": "N(d₁) ist das Delta des Calls (ohne Dividende). N(d₂) ist die risikoneutrale Ausübungswahrscheinlichkeit."
},
{
"id": "m_aaf401caf6",
"area": "FRM",
"topic": "frm6",
"kind": "concept",
"q": "Wie lässt sich ein Portfolio konstruieren, das nur einem einzigen Faktor ausgesetzt ist (Faktor-Mimicking-Portfolio)?",
"options": [
"Papiere so kombinieren, dass die Betas der übrigen Faktoren null werden",
"Eine einzelne Aktie mit dem höchsten Beta auf den Zielfaktor kaufen",
"Alle Aktien mit positivem Alpha verkaufen, um Faktorrisiko zu isolieren",
"Das Marktportfolio halten und den Zielfaktor über Futures übergewichten"
],
"answer": 0,
"explanation": "Mit n Faktoren braucht man genügend Wertpapiere, um ein Gleichungssystem zu lösen: Ziel-Beta 1 für den gewünschten Faktor, 0 für alle anderen."
},
{
"id": "m_de968976ae",
"area": "FMP",
"topic": "fmp1",
"kind": "concept",
"q": "Wodurch unterscheidet sich ein offener Investmentfonds von einem geschlossenen Fonds?",
"options": [
"Offen: Ausgabe und Rücknahme laufend zum NAV; geschlossen: fixe Anteilszahl, Börsenkurs kann vom NAV abweichen",
"Offen: fixe Anteilszahl, Börsenkurs kann vom NAV abweichen; geschlossen: Rücknahme laufend zum NAV",
"Offen: nur für institutionelle Anleger mit Lock-up; geschlossen: für Privatanleger mit täglicher Rücknahme",
"Offen: Rücknahme nur jährlich zum NAV; geschlossen: täglicher Handel exakt zum NAV ohne Abschlag"
],
"answer": 0,
"explanation": "Geschlossene Fonds handeln an der Börse oft mit Abschlag (Discount) oder Aufschlag zum NAV."
},
{
"id": "m_17893b14d4",
"area": "VRM",
"topic": "vrm6",
"kind": "calc",
"q": "Zweistufiger CRR-Binomialbaum: S = 100, K = 105, σ = 25 %, r = 3 % (stetig), T = 1 Jahr. Wert des europäischen Calls?",
"options": [
"7,667",
"9,122",
"9,020",
"9,295"
],
"answer": 2,
"explanation": "$u=e^{\\sigma\\sqrt{\\Delta t}}=1{,}1934$, $d=0{,}8380$, $p=(e^{r\\Delta t}-d)/(u-d)=0{,}4984$. Rückwärtsinduktion → $9{,}020$."
},
{
"id": "m_d10ef22296",
"area": "FMP",
"topic": "fmp10",
"kind": "concept",
"q": "Was ist ein Dollar Roll im MBS-Markt?",
"options": [
"TBA-MBS für einen Liefermonat kaufen und für einen früheren verkaufen – ähnlich einer Wertpapierleihe",
"Einen USD-Zinsswap verlängern, um das Prepayment-Risiko eines MBS abzusichern",
"Einen Hypothekenpool in Tranchen zerlegen und einzeln an Investoren verkaufen (CMO)",
"TBA-MBS für einen Monat verkaufen, für einen späteren zurückkaufen – wie eine Finanzierung"
],
"answer": 3,
"explanation": "Der Verkäufer gibt Kupon und Tilgung für den Monat auf und erhält Zinserträge auf den Verkaufserlös; der 'Drop' bestimmt die implizite Finanzierungsrate."
},
{
"id": "m_72a5ba6e24",
"area": "VRM",
"topic": "vrm3",
"kind": "concept",
"q": "Was bedeutet ein 'Volatility Smile' bei Devisenoptionen?",
"options": [
"Weit aus dem Geld ist die implizite Volatilität niedriger als am Geld – dünnere Ränder als lognormal",
"Die implizite Volatilität steigt nur für Puts, nicht für Calls, mit sinkendem Strike",
"Weit aus dem Geld ist die implizite Volatilität höher als am Geld – dickere Ränder als lognormal",
"Die implizite Volatilität ist für alle Strikes gleich, sinkt aber mit der Laufzeit"
],
"answer": 2,
"explanation": "Bei Aktien zeigt sich eher ein Skew (höhere IV für niedrige Strikes) – Crashophobie und Leverage-Effekt."
}
]
},
{
"id": "x3",
"title": "Mock-Prüfung 7",
"exclusive": true,
"questions": [
{
"id": "m_45a4a47ac5",
"area": "VRM",
"topic": "vrm1",
"kind": "concept",
"q": "Was ist ein spektrales Risikomaß?",
"options": [
"Ein Risikomaß, das genau ein Quantil der Verteilung verwendet",
"Die Standardabweichung der Verluste, gewichtet nach Frequenz",
"Gewichtetes Mittel der Verlustquantile, Gewichte nicht fallend",
"Ein gewichtetes Mittel der Verlustquantile mit fallenden Gewichten"
],
"answer": 2,
"explanation": "ES ist ein Spezialfall (gleiche Gewichte im Tail). Nicht abnehmende Gewichte spiegeln Risikoaversion wider und sichern Kohärenz."
},
{
"id": "m_c1a52c1740",
"area": "VRM",
"topic": "vrm11",
"kind": "calc",
"q": "Loss Distribution Approach: Schadenanzahl Poisson mit λ = 8 pro Jahr, Schadenhöhe lognormal mit ln X ~ N(10; 1,5²). Erwarteter Jahresverlust (Tsd. EUR, X in EUR)?",
"options": [
"542,8",
"176,2",
"1.671,9",
"67,8"
],
"answer": 0,
"explanation": "$E[S]=\\lambda\\,E[X]=\\lambda e^{\\mu+\\sigma^2/2}=8\\cdot e^{11{,}125}=542{,}8$ Tsd. EUR."
},
{
"id": "m_cb290fec09",
"area": "FRM",
"topic": "frm4",
"kind": "concept",
"q": "Bei einem Credit Default Swap zahlt der Sicherungsnehmer eine laufende Prämie. Was erhält er beim Kreditereignis (Barausgleich)?",
"options": [
"Nominal × Recovery-Rate",
"Nominal × (1 − Recovery-Rate) abzüglich aller gezahlten Prämien",
"Das volle Nominal zuzüglich der bis dahin gezahlten Prämien",
"Nominal × (1 − Recovery-Rate)"
],
"answer": 3,
"explanation": "Der CDS kompensiert den Verlust: Nominal minus Restwert der Referenzanleihe. Die Recovery wird in einer Auktion festgestellt."
},
{
"id": "m_f054d80d64",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Kredit über 5 Mio. EUR, PD 1 %, LGD 60 % (deterministisch). Unerwarteter Verlust (Standardabweichung des Verlusts, Mio. EUR)?",
"options": [
"0,2985",
"0,4975",
"0,0297",
"0,0300"
],
"answer": 0,
"explanation": "$UL=EAD\\cdot LGD\\sqrt{PD(1-PD)}=5\\cdot0{,}60\\sqrt{0{,}01\\cdot0{,}99}=0{,}2985$ Mio."
},
{
"id": "m_115a102de0",
"area": "FMP",
"topic": "fmp1",
"kind": "concept",
"q": "Warum ist das Langlebigkeitsrisiko für Pensionsfonds und Lebensversicherer mit Rentenprodukten bedeutsam?",
"options": [
"Leben Versicherte länger, sinken die Zinsen, weil mehr Kapital angespart wird",
"Sterben Versicherte früher als kalkuliert, steigt der Barwert der zu zahlenden Renten",
"Längere Lebensdauer erhöht nur die Prämieneinnahmen, nicht die Leistungen",
"Leben Versicherte länger als kalkuliert, steigt der Barwert der zu zahlenden Renten"
],
"answer": 3,
"explanation": "Bei Leibrenten ist eine steigende Lebenserwartung ein Verlustrisiko; bei Risikolebensversicherungen wirkt Mortalitätsrisiko entgegengesetzt – ein natürlicher Hedge."
},
{
"id": "m_f124bb1fb5",
"area": "FMP",
"topic": "fmp10",
"kind": "concept",
"q": "Was zeigt die Option-Adjusted Spread (OAS) bei MBS?",
"options": [
"Den Spread inklusive des Werts der Prepayment-Option (Z-Spread)",
"Den Spread über Staatsanleihen ohne Berücksichtigung der Kurve",
"Die Differenz zwischen Hypothekenzins und MBS-Kupon (Servicing)",
"Den Spread nach Herausrechnen des Werts der Prepayment-Option"
],
"answer": 3,
"explanation": "Z-Spread − Optionskosten = OAS. Ein höherer OAS signalisiert eine höhere Vergütung für verbleibende Risiken (Modell, Liquidität)."
},
{
"id": "m_e0731289e1",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Ein Fonds erzielte 9,0 % Rendite bei einem Beta von 1,10. Der Markt brachte 9 %, der risikolose Zins lag bei 2 %. Wie hoch ist Jensens Alpha?",
"options": [
"−0,70 %",
"−0,64 %",
"−0,90 %",
"0,00 %"
],
"answer": 0,
"explanation": "$\\alpha_J=R_P-[r_f+\\beta(R_M-r_f)]=9{,}0\\%-[2\\%+1{,}10\\cdot7\\%]=−0{,}70\\%$."
},
{
"id": "m_688adda203",
"area": "FMP",
"topic": "fmp1",
"kind": "calc",
"q": "Investmentfonds: Vermögen 820 Mio., Verbindlichkeiten 20 Mio., 50 Mio. Anteile. Im Jahr erzielt das Portfolio brutto 6 %; am Jahresende wird eine Verwaltungsgebühr von 0,75 % des NAV belastet. NAV je Anteil am Jahresende?",
"options": [
"16,840",
"16,833",
"16,960",
"17,254"
],
"answer": 1,
"explanation": "NAV$_0=(820-20)/50=16{,}000$. NAV$_1=16{,}000\\cdot1{,}06\\cdot0{,}9925=16{,}833$ (Nettorendite 5,205 %)."
},
{
"id": "m_605abe2702",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Key-Rate-Hedging: Die Position hat KR01 von 1.200 EUR (2-J-Rate) und 3.100 EUR (10-J-Rate). Je 1 EUR Nominal: Hedge 1 hat KR01 0,022 (2 J) und 0,001 (10 J), Hedge 2 hat 0,003 (2 J) und 0,045 (10 J). Welches Nominal von Hedge 1 (in Tsd. EUR, zu verkaufen) neutralisiert beide Key Rates?",
"options": [
"186,96",
"45,29",
"54,55",
"67,88"
],
"answer": 1,
"explanation": "Gleichungssystem: $0{,}022x_1+0{,}003x_2=1.200$, $0{,}001x_1+0{,}045x_2=3.100$ → $x_1=45{,}29$ Tsd., $x_2=67{,}88$ Tsd."
},
{
"id": "m_207f670c80",
"area": "QA",
"topic": "qa7",
"kind": "calc",
"q": "Multiple Regression mit n = 30 Beobachtungen und k = 5 Regressoren (plus Konstante), R² = 0,42. Bereinigtes R²?",
"options": [
"0,3476",
"0,3272",
"0,2992",
"0,2750"
],
"answer": 2,
"explanation": "$\\bar R^2=1-(1-R^2)\\frac{n-1}{n-k-1}=1-0{,}58\\cdot\\frac{29}{24}=0{,}2992$."
},
{
"id": "m_21a19ee8f2",
"area": "FRM",
"topic": "frm1",
"kind": "concept",
"q": "Ein Unternehmen entscheidet, ein Risiko bewusst zu behalten, weil die Absicherung teurer wäre als der erwartete Schaden. Wie heißt diese Strategie?",
"options": [
"Risikovermeidung (Avoidance)",
"Risikotransfer (Transfer)",
"Risikoakzeptanz (Retention)",
"Risikominderung (Mitigation)"
],
"answer": 2,
"explanation": "Die vier Grundstrategien: vermeiden, mindern, transferieren (z. B. Versicherung, Derivate), akzeptieren. Akzeptanz ist sinnvoll, wenn das Risiko im Risikoappetit liegt und Absicherung unwirtschaftlich ist."
},
{
"id": "m_b666b8b4cd",
"area": "QA",
"topic": "qa3",
"kind": "concept",
"q": "Welche Verteilung eignet sich zur Modellierung der Anzahl seltener, unabhängiger Ereignisse in einem festen Zeitraum?",
"options": [
"Poisson-Verteilung",
"Bernoulli-Verteilung",
"Lognormalverteilung",
"Exponentialverteilung"
],
"answer": 0,
"explanation": "Poisson (λ = Mittelwert = Varianz) zählt Ereignisse – Standard für Schadenhäufigkeiten im operationellen Risiko. Die Exponentialverteilung beschreibt die Wartezeit zwischen solchen Ereignissen, die Lognormale typischerweise die Schadenhöhe, Bernoulli nur ein einzelnes Ja/Nein."
},
{
"id": "m_7be70a6bcd",
"area": "VRM",
"topic": "vrm4",
"kind": "calc",
"q": "Par-Anleihen (jährlicher Kupon, Kurs 100): 1 Jahr Kupon 3,5 %, 2 Jahre 4,0 %, 3 Jahre 4,3 %. Bootstrappe den 3-Jahres-Zerozins (jährliche Verzinsung).",
"options": [
"4,010 %",
"4,300 %",
"4,320 %",
"3,933 %"
],
"answer": 2,
"explanation": "$D_1=0{,}96618$, $D_2=(100-4{,}0D_1)/104{,}0=0{,}92438$, $D_3=(100-4{,}3(D_1+D_2))/104{,}3=0{,}88083$ → $z_3=D_3^{-1/3}-1=4{,}320\\%$."
},
{
"id": "m_1cfbfcefd9",
"area": "QA",
"topic": "qa5",
"kind": "calc",
"q": "Test H₀: μ = 0 gegen H₁: μ ≠ 0. Stichprobe n = 100, Mittelwert 0,6 %, Standardabweichung 2,0 %. p-Wert (Normalapproximation)?",
"options": [
"76,42 %",
"0,13 %",
"0,27 %",
"99,73 %"
],
"answer": 2,
"explanation": "$z=\\bar x/(s/\\sqrt n)=3{,}0000$. Zweiseitig: $p=2(1-\\Phi(z))=0{,}27\\%$."
},
{
"id": "m_c7d6c0d0e6",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Receiver-Swap (erhält fest 4,0 % jährlich, zahlt variabel, gerade gefixt), Nominal 100 Mio., Restlaufzeit 4 Jahre. Diskontfaktoren: 0,9704; 0,9361; 0,8976; 0,8556. Wert des Swaps (Mio.)?",
"options": [
"0,195",
"−0,195",
"14,639",
"0,097"
],
"answer": 0,
"explanation": "Bond-Ansatz: $B_{fix}=\\sum K N D_i+N D_n=100{,}195$, $B_{var}=100$ (direkt nach Fixing) → Wert $0{,}195$ Mio. Gegenprobe über FRAs mit $f_i=D_{i-1}/D_i-1$ liefert dasselbe."
},
{
"id": "m_dd96dc95f7",
"area": "FMP",
"topic": "fmp3",
"kind": "concept",
"q": "Ein Portfoliomanager will das Beta seines Aktienportfolios vorübergehend von 1,2 auf 0 senken. Was tut er?",
"options": [
"Er verkauft Indexfutures im Umfang des Portfoliowerts, ohne Beta-Anpassung",
"Er verkauft Indexfutures im Umfang Portfoliowert / (Beta × Futureswert)",
"Er kauft Indexfutures im Umfang Beta × Portfoliowert / Futureswert",
"Er verkauft Indexfutures im Umfang Beta × Portfoliowert / Futureswert"
],
"answer": 3,
"explanation": "N = (β* − β)·P/F. Mit β* = 0 ergibt sich eine Short-Position von 1,2·P/F Kontrakten."
},
{
"id": "m_93c3c70a5f",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Zwei Anlagen: σ₁ = 15 %, σ₂ = 22 %, Korrelation −0,3. Welcher Anteil in Anlage 1 minimiert die Portfoliovarianz?",
"options": [
"64,3 %",
"59,5 %",
"68,3 %",
"35,7 %"
],
"answer": 0,
"explanation": "$w_1^*=\\frac{\\sigma_2^2-\\rho\\sigma_1\\sigma_2}{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}=64{,}3\\%$."
},
{
"id": "m_1cda491425",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "Aktie zu 75 EUR zahlt nach 3 und 6 Monaten je 0,50 EUR Dividende. Stetiger Zins 5 %. Fairer Forward-Preis für 9 Monate?",
"options": [
"76,903",
"77,866",
"76,828",
"76,847"
],
"answer": 3,
"explanation": "$F_0=(S_0-PV(D))e^{rT}$, $PV(D)=0{,}9814$ → $F_0=76{,}847$ EUR."
},
{
"id": "m_b9d081f55d",
"area": "FRM",
"topic": "frm6",
"kind": "concept",
"q": "Was bedeutet ein Hedging von Faktorrisiken in einem Multifaktormodell?",
"options": [
"Faktor-Betas werden auf null gesetzt, idiosynkratisches Risiko bleibt",
"Die Faktor-Betas werden auf eins gesetzt, das Portfolio wird marktneutral",
"Das idiosynkratische Risiko wird eliminiert, die Faktorrisiken bleiben",
"Faktor- und idiosynkratisches Risiko werden gleichermaßen eliminiert"
],
"answer": 0,
"explanation": "Faktor-Hedges neutralisieren systematische Exposures; das Restrisiko ist firmenspezifisch und durch Diversifikation zu reduzieren."
},
{
"id": "m_1780cf7797",
"area": "FMP",
"topic": "fmp5",
"kind": "calc",
"q": "Ein Zins von 5 % p. a. bei halbjährlicher Verzinsung entspricht welchem stetigen Zinssatz?",
"options": [
"4,9385 %",
"4,8790 %",
"2,4375 %",
"5,0000 %"
],
"answer": 0,
"explanation": "$r_c=m\\ln(1+R_m/m)=2\\ln(1+0{,}05/2)=4{,}9385\\%$."
},
{
"id": "m_555339f706",
"area": "QA",
"topic": "qa1",
"kind": "calc",
"q": "Fondsmanager sind gut (20 %), durchschnittlich (50 %) oder schwach (30 %). Die Wahrscheinlichkeit, den Index in einem Jahr zu schlagen, beträgt 80 %, 50 % bzw. 20 %. Ein Manager hat den Index geschlagen. Wahrscheinlichkeit, dass er gut ist?",
"options": [
"80,0 %",
"39,0 %",
"34,0 %",
"16,0 %"
],
"answer": 2,
"explanation": "$P(\\text{gut}|\\text{schlägt})=\\frac{0{,}20\\cdot0{,}80}{\\sum_i P(i)P(\\text{schlägt}|i)}=34{,}0\\%$."
},
{
"id": "m_84a68672c6",
"area": "FMP",
"topic": "fmp2",
"kind": "concept",
"q": "Was ist die Reihenfolge des 'Default Waterfall' einer CCP, wenn ein Clearingmitglied ausfällt?",
"options": [
"Margin des Ausfallenden → dessen Default-Fund-Beitrag → Eigenmittel der CCP → Default Fund der übrigen Mitglieder",
"Eigenmittel der CCP → Margin des Ausfallenden → dessen Default-Fund-Beitrag → Default Fund der übrigen",
"Margin des Ausfallenden → Default Fund der übrigen Mitglieder → dessen Beitrag → Eigenmittel der CCP",
"Default Fund der übrigen Mitglieder → Eigenmittel der CCP → Margin und Default-Fund-Beitrag des Ausfallenden"
],
"answer": 0,
"explanation": "Defaulter pays zuerst; danach trägt die CCP selbst einen Teil, damit sie Anreiz zu solidem Risikomanagement hat; erst dann wird der Ausfall vergemeinschaftet."
},
{
"id": "m_e281a9ca85",
"area": "FMP",
"topic": "fmp3",
"kind": "calc",
"q": "Aktienportfolio 20 Mio. EUR mit Beta 1,2. Ziel-Beta 0,5. Indexfutures notieren bei 4.000 Punkten, Multiplikator 250 EUR. Wie viele Kontrakte (negativ = Verkauf, ungerundet)?",
"options": [
"−14,00",
"−24,00",
"−3.500,00",
"14,00"
],
"answer": 0,
"explanation": "$N=(\\beta^*-\\beta)\\,P/(F\\cdot m)=(0{,}5-1{,}2)\\cdot20.000.000/(4.000\\cdot250)=−14{,}00$."
},
{
"id": "m_8a06eb3eeb",
"area": "QA",
"topic": "qa2",
"kind": "calc",
"q": "Fünf Monatsrenditen (in %): −8; −1; 1; 2; 3. Schiefe (Populationsformel $m_3/m_2^{3/2}$)?",
"options": [
"−1,111",
"−4,365",
"1,111",
"−0,283"
],
"answer": 0,
"explanation": "$\\bar x=−0{,}60$, $m_2=15{,}4400$, $m_3=−67{,}3920$ → Schiefe $=−1{,}111$ (negativ: langer linker Rand)."
},
{
"id": "m_bf251fc0f7",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Vasicek-Modell (ein Faktor): Portfolio 250 Mio. EUR, PD 0,5 %, Korrelation 0,20, LGD 45 %. Kapital = EAD·LGD·(WCDR₉₉,₉ − PD). Wie hoch ist das Kapital (Mio. EUR)?",
"options": [
"9,673",
"4,277",
"21,495",
"10,235"
],
"answer": 0,
"explanation": "$WCDR=\\Phi\\left(\\frac{\\Phi^{-1}(PD)+\\sqrt\\rho\\,\\Phi^{-1}(0{,}999)}{\\sqrt{1-\\rho}}\\right)=9{,}098\\%$ → Kapital $9{,}673$ Mio."
},
{
"id": "m_10fd5ce9f2",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Kredit 100 Mio. EUR: Zinsmarge 2,0 %, Betriebskosten 0,6 % des Volumens, PD 0,5 %, LGD 50 %. Ökonomisches Kapital 6 Mio., das risikolos zu 3 % angelegt wird. RAROC?",
"options": [
"19,17 %",
"1,33 %",
"26,33 %",
"22,17 %"
],
"answer": 3,
"explanation": "Erträge $2{,}00$ − Kosten $0{,}60$ − EL $0{,}25$ + Kapitalertrag $0{,}18$ = $1{,}33$ Mio. $RAROC=1{,}33/6=22{,}17\\%$."
},
{
"id": "m_64d27a0d85",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Position: 50 Mio. EUR Nominal einer Anleihe mit 3 % Kupon (halbjährlich), 10 Jahre, Rendite 5,5 %. DV01 der Position (EUR je bp)?",
"options": [
"3.362.112",
"50.000",
"41.525",
"33.621"
],
"answer": 3,
"explanation": "$P=80{,}9659$, $D_{mod}=8{,}3050$. $DV01=D_{mod}\\cdot\\frac{P}{100}\\cdot N\\cdot0{,}0001=33.621$ EUR."
},
{
"id": "m_8618fb40fe",
"area": "FMP",
"topic": "fmp5",
"kind": "concept",
"q": "Welche Theorie erklärt eine normal steigende Zinsstrukturkurve damit, dass Anleger für längere Laufzeiten eine Prämie verlangen?",
"options": [
"Reine Erwartungstheorie",
"Liquiditätspräferenztheorie",
"Marktsegmentierungstheorie",
"Preferred-Habitat-Theorie ohne Prämie"
],
"answer": 1,
"explanation": "Nach der reinen Erwartungstheorie entsprechen Forwards den erwarteten Kassazinsen; die Liquiditätspräferenz ergänzt eine Laufzeitprämie."
},
{
"id": "m_3d962911ff",
"area": "QA",
"topic": "qa6",
"kind": "concept",
"q": "Welche Konsequenz hat ein Messfehler in der erklärenden Variablen einer Einfachregression?",
"options": [
"Die Steigung bleibt unverzerrt, nur ihr Standardfehler steigt",
"Die geschätzte Steigung ist von der Null weg verzerrt",
"Die geschätzte Steigung ist zur Null hin verzerrt",
"Die Steigung bleibt unverzerrt, nur R² steigt"
],
"answer": 2,
"explanation": "Rauschen in X erhöht dessen Varianz, aber nicht die Kovarianz mit Y – der Quotient β̂ = Cov/Var schrumpft (Attenuation Bias). Messfehler nur in Y würde dagegen lediglich die Standardfehler erhöhen."
},
{
"id": "m_4e69be8be9",
"area": "VRM",
"topic": "vrm8",
"kind": "concept",
"q": "Welche Beziehung besteht zwischen Theta, Gamma und Delta eines delta-neutralen Portfolios im BSM-Rahmen?",
"options": [
"Θ + ½σ²S²Γ = rΠ – hohes positives Gamma geht mit positivem Theta einher",
"Θ + ½σ²S²Γ = rΠ – hohes positives Gamma geht mit negativem Theta einher",
"Θ = Γ gilt für jedes delta-neutrale Portfolio unabhängig vom Zins",
"Theta und Gamma sind unabhängig; nur Delta bestimmt den Zeitwertverlust"
],
"answer": 1,
"explanation": "Aus der BSM-Differentialgleichung: Θ + rSΔ + ½σ²S²Γ = rΠ; mit Δ = 0 folgt der Zielkonflikt Gamma vs. Theta."
},
{
"id": "m_1b58e6c800",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Long Straddle mit K = 50: Call-Prämie 4,0, Put-Prämie 3,5. Gewinn bei S_T = 45?",
"options": [
"2,50",
"5,00",
"1,00",
"−2,50"
],
"answer": 3,
"explanation": "$|S_T-K|-(c+p)=5-7{,}5=−2{,}50$. Break-even bei $42{,}5$ und $57{,}5$."
},
{
"id": "m_eed6a9bb9f",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "Long-Forward auf eine dividendenlose Aktie mit Lieferpreis 102 EUR und Restlaufzeit 3 Monate. Kurs heute 100 EUR, stetiger Zins 4 %. Wert des Forwards heute?",
"options": [
"0,985",
"−0,985",
"−0,995",
"−2,000"
],
"answer": 1,
"explanation": "$f=(F_0-K)e^{-rT}=S_0-Ke^{-rT}=100-102e^{-0{,}04\\cdot0{,}25}=−0{,}985$ EUR."
},
{
"id": "m_032af1503d",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Altersgewichtete historische Simulation (Boudoukh-Richardson-Whitelaw), 100 Tage, λ = 0,96: Gewicht des Tages mit Alter i ist $\\lambda^{i-1}(1-\\lambda)/(1-\\lambda^{100})$. Die sechs größten Verluste (Mio.) mit Alter: 5,5 (Alter 44); 5,4 (Alter 27); 5,2 (Alter 80); 4,8 (Alter 5); 4,5 (Alter 26); 4,0 (Alter 54). 95-%-VaR (Verlust, an dem die kumulierte Gewichtung 5 % erreicht)?",
"options": [
"5,5",
"4,0",
"4,8",
"4,5"
],
"answer": 2,
"explanation": "Gewichte kumulieren in Verlustreihenfolge: 5,5: 0,70 %; 5,4: 1,41 %; 5,2: 0,16 %; 4,8: 3,46 %; 4,5: 1,47 %; 4,0: 0,47 %. Die 5-%-Schwelle wird bei 4,8 Mio. erreicht (gleichgewichtet wäre es der 6. größte Verlust)."
},
{
"id": "m_add2cdf49c",
"area": "FRM",
"topic": "frm3",
"kind": "concept",
"q": "Was beschreibt den Unterschied zwischen Risikoappetit (Risk Appetite) und Risikokapazität (Risk Capacity)?",
"options": [
"Beide bezeichnen dasselbe Limit, nur aus Sicht von Vorstand bzw. Aufsicht",
"Appetit: maximal tragbares Risiko; Kapazität: das bewusst gewollte Risiko darunter",
"Kapazität: maximal tragbares Risiko; Appetit: das bewusst gewollte Risiko darunter",
"Kapazität gilt für finanzielle, Appetit für nichtfinanzielle Risiken"
],
"answer": 2,
"explanation": "Risikokapazität ergibt sich aus Kapital, Liquidität und regulatorischen Grenzen. Der Risikoappetit liegt darunter und wird in Limite (Risk Limits) heruntergebrochen."
},
{
"id": "m_2f265b24c1",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Anleihe mit 6 % Kupon (halbjährlich), Laufzeit 20 Jahre, Rendite 4 % (halbjährlich verzinst). Konvexität (bezogen auf Änderungen der Jahresrendite)?",
"options": [
"212,46",
"849,83",
"106,23",
"318,69"
],
"answer": 0,
"explanation": "$C=\\frac1P\\sum\\frac{CF_t\\,t(t+0{,}5)}{(1+y/2)^{2t+2}}=212{,}46$ (t in Jahren). Gegenprobe: $\\frac{P_++P_--2P}{P\\,\\Delta y^2}$."
},
{
"id": "m_d5fcd151d3",
"area": "FRM",
"topic": "frm1",
"kind": "calc",
"q": "Kreditlinie 50 Mio. EUR, davon 20,0 Mio. gezogen. CCF für den ungezogenen Teil 50 %, PD 2,0 %, LGD 45 %. Erwarteter Verlust (Tsd. EUR)?",
"options": [
"450,0",
"385,0",
"180,0",
"315,0"
],
"answer": 3,
"explanation": "$EAD=20{,}0+0{,}50\\cdot30{,}0=35{,}00$ Mio. $EL=PD\\cdot LGD\\cdot EAD=315{,}0$ Tsd. EUR."
},
{
"id": "m_05e783acc6",
"area": "VRM",
"topic": "vrm9",
"kind": "calc",
"q": "Einjährige Staatsanleihe eines Schwellenlands rentiert 8,0 %, eine risikolose Anleihe gleicher Währung 4 %. Erwartete Recovery 30 %. Implizite risikoneutrale 1-Jahres-Ausfallwahrscheinlichkeit (Risikoneutralität: erwartete Auszahlung = risikolose Rendite)?",
"options": [
"5,29 %",
"3,70 %",
"5,71 %",
"4,00 %"
],
"answer": 0,
"explanation": "$(1-PD(1-R))(1+y)=1+r_f$ → $PD=\\frac{1-(1+r_f)/(1+y)}{1-R}=5{,}29\\%$ (Faustformel $(y-r_f)/(1-R)$ = 5,71 %)."
},
{
"id": "m_41645f59f2",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Ein Anleiheportfolio von 10 Mio. EUR hat eine Duration von 8,0. Ein Zinsfuture-Kontrakt kostet 102.000 EUR, die Duration des CTD beträgt 5,5. Wie viele Kontrakte verkauft man für eine vollständige Duration-Absicherung (ungerundet)?",
"options": [
"784,31",
"98,04",
"67,40",
"142,60"
],
"answer": 3,
"explanation": "$N=\\frac{P\\,D_P}{F_C\\,D_F}=\\frac{10.000.000\\cdot8{,}0}{102.000\\cdot5{,}5}=142{,}60$."
},
{
"id": "m_c9dc7b80fb",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Long 1.000 Calls mit Delta 0,40 und Gamma 0,05. Der Basiswert bewegt sich um +5 EUR. Wertänderung nach Delta-Gamma-Näherung (EUR)?",
"options": [
"2.625",
"3.250",
"2.000",
"1.375"
],
"answer": 0,
"explanation": "$\\Delta V\\approx n(\\Delta\\,\\delta S+\\tfrac12\\Gamma\\,\\delta S^2)=1.000\\cdot(2{,}00+0{,}625)=2.625$ EUR. Gamma wirkt für Long-Optionen immer positiv."
},
{
"id": "m_d08ee143fa",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Fonds: Rendite 9,0 %, Volatilität 16 %. Benchmark: Rendite 9,5 %, Volatilität 15 %. Korrelation Fonds/Benchmark 0,90. Wie hoch ist die Information Ratio?",
"options": [
"−0,071",
"−0,023",
"−0,031",
"−0,500"
],
"answer": 0,
"explanation": "Tracking Error: $TE=\\sqrt{\\sigma_P^2+\\sigma_B^2-2\\rho\\sigma_P\\sigma_B}=7{,}000\\%$. $IR=(R_P-R_B)/TE=−0{,}5\\%/7{,}000\\%=−0{,}071$."
},
{
"id": "m_13e5b2dd5f",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Währungsswap, Restlaufzeit 3 Jahre: Sie erhalten 5 % p. a. auf 110 Mio. USD und zahlen 3 % p. a. auf 100 Mio. EUR (jährlich, Nominaltausch am Ende). Stetige Zinsen flach: USD 4,0 %, EUR 2,5 %. Kassakurs 1,10 USD/EUR. Wert für Sie (Mio. USD)?",
"options": [
"1,330",
"1,209",
"−1,330",
"11,464"
],
"answer": 0,
"explanation": "$B_{USD}=112{,}801$ Mio. USD, $B_{EUR}=101{,}337$ Mio. EUR. Wert $=B_{USD}-S\\cdot B_{EUR}=1{,}330$ Mio. USD. Gegenprobe mit Terminkursen $F_t=S e^{(r_U-r_E)t}$: identisch."
},
{
"id": "m_1a4b41502c",
"area": "VRM",
"topic": "vrm4",
"kind": "calc",
"q": "Anleihe, Kupon 4 % halbjährlich, Laufzeit 2 Jahre. Kassazinsen (halbjährlich verzinst) für 0,5 bis 2 Jahre: 3,5 %; 3,9 %; 4,3 %; 4,7 %. Preis je 100 Nominal?",
"options": [
"98,716",
"98,516",
"98,679",
"99,810"
],
"answer": 0,
"explanation": "Jeden Cashflow mit seinem Kassazins abzinsen: $P=\\sum\\frac{CF_i}{(1+s_i/2)^{i}}=98{,}716$. Gegenprobe über die impliziten Halbjahres-Forwards: identisch."
},
{
"id": "m_4e8bbad5aa",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Treasury-Bond-Future: Abrechnungspreis 108, Konvertierungsfaktor 1,04. Gelieferte Anleihe: Kupon 4 % (halbjährlich), seit dem letzten Kupon 90 von 182 Tagen vergangen. Erhaltener Betrag je 100 Nominal?",
"options": [
"113,309",
"114,298",
"112,320",
"108,989"
],
"answer": 0,
"explanation": "Barpreis $=F\\cdot KF+\\text{Stückzins}=112{,}320+2{,}0\\cdot90/182=113{,}309$."
},
{
"id": "m_5eb4ad5431",
"area": "FMP",
"topic": "fmp7",
"kind": "concept",
"q": "Ein Anleger erwartet starke Kursbewegungen, weiß aber nicht in welche Richtung. Welche Strategie passt?",
"options": [
"Long Straddle: Call und Put mit gleichem Strike kaufen",
"Covered Call: Aktie halten und einen Call verkaufen",
"Short Straddle: Call und Put mit gleichem Strike verkaufen",
"Bull Spread: Call kaufen, Call mit höherem Strike verkaufen"
],
"answer": 0,
"explanation": "Gewinn, wenn sich der Kurs um mehr als die gezahlten Prämien vom Strike entfernt; Short Straddle setzt auf ruhige Märkte."
},
{
"id": "m_89934b5036",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Welche Kontrollschwäche ermöglichte bei Barings (1995) die Verluste von Nick Leeson?",
"options": [
"Ein externer Broker verschleierte die Positionen vor der Bank",
"Er kontrollierte Handel und Back Office zugleich – keine Funktionstrennung",
"Die Bank hatte zu viele Kontrollinstanzen, die sich gegenseitig blockierten",
"Er handelte ohne Limite, weil die Bank keine VaR-Limite kannte"
],
"answer": 1,
"explanation": "Ohne Trennung von Front und Back Office konnte Leeson Verluste auf einem Fehlerkonto (88888) verstecken. Lehre: Segregation of Duties."
},
{
"id": "m_7ca6ebbb38",
"area": "QA",
"topic": "qa8",
"kind": "calc",
"q": "Zwei Zeitreihenmodelle auf n = 120 Beobachtungen: Modell A mit 2 Parametern (RSS = 50), Modell B mit 4 Parametern (RSS = 46,5). BIC = n·ln(RSS/n) + k·ln(n). Wie groß ist BIC(B) − BIC(A)?",
"options": [
"−4,708",
"−8,708",
"0,867",
"9,575"
],
"answer": 2,
"explanation": "$\\Delta BIC=n\\ln(RSS_B/RSS_A)+(k_B-k_A)\\ln n=−8{,}708+9{,}575=0{,}867$. Positiv → A bevorzugt (kleiner ist besser)."
},
{
"id": "m_99c1575bb5",
"area": "VRM",
"topic": "vrm2",
"kind": "concept",
"q": "Was ist der Kern der Volatilitätsgewichtung (Hull-White) in der historischen Simulation?",
"options": [
"Historische Renditen werden mit aktueller / damaliger Volatilität skaliert",
"Nur Tage mit überdurchschnittlicher Volatilität fließen in den VaR ein",
"Renditen werden durch normalverteilte Zufallszahlen mit EWMA-Volatilität ersetzt",
"Neuere Beobachtungen erhalten exponentiell höhere Gewichte, ohne Skalierung"
],
"answer": 0,
"explanation": "r*_t = r_t · σ_heute/σ_t passt historische Szenarien an das aktuelle Volatilitätsniveau an – der VaR kann so auch über den historischen Maxima liegen."
},
{
"id": "m_940dd7b981",
"area": "VRM",
"topic": "vrm12",
"kind": "concept",
"q": "Was ist ein Reverse Stress Test?",
"options": [
"Man prüft, ob Gewinne in guten Jahren zu hoch ausgewiesen wurden",
"Man kehrt die Vorzeichen historischer Szenarien um und rechnet neu",
"Man sucht Szenarien, die das Geschäftsmodell scheitern ließen",
"Man berechnet aus einem gewünschten Verlust rückwärts den VaR"
],
"answer": 2,
"explanation": "Ausgangspunkt ist das Ergebnis (z. B. Kapitalquote unter Mindestwert). Das deckt verborgene Schwachstellen und Konzentrationen auf."
},
{
"id": "m_7fb1524eea",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "Der Verlust einer Position ist gleichverteilt zwischen -10 und 40 Mio. EUR (negativ = Gewinn). Expected Shortfall zum Niveau 95,0 %?",
"options": [
"15,000",
"38,750",
"40,000",
"37,500"
],
"answer": 1,
"explanation": "$VaR=a+c(b-a)=37{,}500$. Im Tail ist der Verlust gleichverteilt auf $[VaR,b]$: $ES=(VaR+b)/2=38{,}750$."
},
{
"id": "m_53e3e8efc3",
"area": "QA",
"topic": "qa4",
"kind": "calc",
"q": "X und Y nehmen je die Werte +1 oder −1 an. P(+1,+1) = 0,25, P(+1,−1) = 0,25, P(−1,+1) = 0,20, P(−1,−1) = 0,30. Korrelation von X und Y?",
"options": [
"0,201",
"0,050",
"0,100",
"0,101"
],
"answer": 3,
"explanation": "$E[X]=0{,}00$, $E[Y]=−0{,}10$, $E[XY]=0{,}10$. $\\text{Cov}=0{,}1000$, $\\sigma_X^2=1-E[X]^2$, $\\sigma_Y^2=1-E[Y]^2$ → $\\rho=0{,}101$."
},
{
"id": "m_c53784c629",
"area": "FRM",
"topic": "frm8",
"kind": "concept",
"q": "Warum ist die Kapitalallokation über RAROC Teil eines ERM-Rahmens?",
"options": [
"Sie verteilt Kapital nach Umsatz, damit Wachstum finanziert wird",
"Sie stellt sicher, dass jeder Bereich gleich viel Risikokapital erhält",
"Sie vergleicht Bereiche risikoadjustiert und lenkt Kapital zur Wertschaffung",
"Sie ersetzt die regulatorischen Kapitalanforderungen vollständig durch interne Modelle"
],
"answer": 2,
"explanation": "Bereiche mit RAROC über den Kapitalkosten schaffen Wert. So wird Risikomessung zur Steuerungsgröße."
},
{
"id": "m_dde8fb0ce2",
"area": "FRM",
"topic": "frm2",
"kind": "concept",
"q": "Nach Modigliani-Miller ist Hedging für Aktionäre irrelevant. Welche Marktunvollkommenheit liefert einen Grund, warum Hedging dennoch Wert schaffen kann?",
"options": [
"Hedging senkt das Beta der Aktie und damit die von Aktionären geforderte Rendite",
"Aktionäre können Währungs- und Rohstoffrisiken nie selbst absichern",
"Hedging erhöht die erwartete Rendite, weil Derivate eine Risikoprämie abwerfen",
"Erwartete Kosten finanzieller Notlagen sinken, wenn die Cashflows stabiler sind"
],
"answer": 3,
"explanation": "In vollkommenen Märkten können Aktionäre selbst hedgen. Wert entsteht erst durch Friktionen: Insolvenzkosten, konvexe Steuern, Unterinvestitionsprobleme, Informationsasymmetrien."
},
{
"id": "m_5cf386ead0",
"area": "FRM",
"topic": "frm5",
"kind": "concept",
"q": "Welche Annahme gehört NICHT zum klassischen CAPM?",
"options": [
"Anleger können unbegrenzt zum risikolosen Zins leihen und anlegen",
"Anleger haben unterschiedliche Erwartungen über Renditen und Risiken",
"Es gibt weder Steuern noch Transaktionskosten noch Leerverkaufsbeschränkungen",
"Anleger optimieren ausschließlich nach Erwartungswert und Varianz"
],
"answer": 1,
"explanation": "Das CAPM unterstellt homogene Erwartungen – daher halten alle dasselbe Marktportfolio. Heterogene Erwartungen widersprechen dem Modell."
},
{
"id": "m_5b5c960c27",
"area": "VRM",
"topic": "vrm6",
"kind": "concept",
"q": "Wie verändert sich der Binomialpreis einer europäischen Option, wenn die Zahl der Schritte stark erhöht wird (CRR-Parametrisierung)?",
"options": [
"Er steigt mit jedem Schritt unbegrenzt an",
"Er konvergiert gegen den Preis der amerikanischen Option",
"Er konvergiert gegen den Black-Scholes-Merton-Preis",
"Er konvergiert gegen den inneren Wert der Option"
],
"answer": 2,
"explanation": "Der Binomialbaum ist eine diskrete Approximation der geometrischen Brownschen Bewegung."
},
{
"id": "m_d3098f849b",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Bei Société Générale (2008) baute Jérôme Kerviel Positionen von rund 50 Mrd. EUR auf. Welches Kontrollversagen war entscheidend?",
"options": [
"Ein Modellfehler im VaR unterschätzte die Positionen um Faktor zehn",
"Positionen waren börsengehandelt und daher für alle Kontrolleure sichtbar",
"Fiktive Gegengeschäfte und Warnsignale wurden nicht konsequent geprüft",
"Die Bank hatte keine Limite für Arbitrage-Händler im Delta-One-Bereich"
],
"answer": 2,
"explanation": "Kerviel kannte die Kontrollprozesse aus dem Middle Office und erfasste fingierte Hedges. Lehre: Kontrollen müssen Auffälligkeiten (z. B. Brutto-Volumina, Urlaubsverzicht) aktiv nachgehen."
},
{
"id": "m_f3e5a82372",
"area": "QA",
"topic": "qa4",
"kind": "concept",
"q": "Was beschreibt eine Copula?",
"options": [
"Die gemeinsame Verteilung unter Normalitätsannahme",
"Die Abhängigkeit getrennt von den Randverteilungen",
"Die Randverteilungen getrennt von der Abhängigkeit",
"Die lineare Korrelation zwischen zwei Renditereihen"
],
"answer": 1,
"explanation": "Nach dem Satz von Sklar lässt sich jede multivariate Verteilung in Ränder und Copula zerlegen. Die Gauß-Copula ist nur ein Spezialfall – sie hat keine Tail-Abhängigkeit, eine Schwäche, die in der Krise sichtbar wurde."
},
{
"id": "m_05465da7cc",
"area": "FMP",
"topic": "fmp4",
"kind": "concept",
"q": "Ist ein Währungs-Terminkurs ein Prognoseinstrument für den zukünftigen Kassakurs?",
"options": [
"Ja – er ist nach der gedeckten Zinsparität der unverzerrte Erwartungswert",
"Kaum – er folgt aus der Zinsdifferenz und ist empirisch ein schwacher Schätzer",
"Nein – Terminkurse sind von Zinsen unabhängig und folgen nur Angebot und Nachfrage",
"Ja – Banken preisen ihre Wechselkursprognosen direkt in den Terminkurs ein"
],
"answer": 1,
"explanation": "Die gedeckte Zinsparität ist eine Arbitragebeziehung. Ob der Terminkurs auch der erwartete Kassakurs ist, hängt von Risikoprämien ab (Forward Premium Puzzle)."
},
{
"id": "m_93a5f5fda7",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "20 gleich wahrscheinliche Stressszenarien liefern Verluste (Mio.), die fünf größten: 11,6; 10,6; 9,1; 8,6; 7,0. Expected Shortfall 95 % (Mittel der schlechtesten 5 % der Wahrscheinlichkeitsmasse)?",
"options": [
"11,10",
"11,60",
"9,38",
"10,60"
],
"answer": 1,
"explanation": "5 % von 20 Szenarien = genau 1 Szenario. Der Tail besteht nur aus dem schlechtesten: ES = 11,60 Mio. (VaR an der Grenze: 10,6 Mio.)."
},
{
"id": "m_c5af9017e0",
"area": "QA",
"topic": "qa1",
"kind": "concept",
"q": "Was beschreibt die bedingte Unabhängigkeit von A und B gegeben C?",
"options": [
"P(A ∩ B | C) = P(A | C) · P(B | C)",
"P(A ∩ B) = P(A) · P(B)",
"P(A | B ∩ C) = P(B | A ∩ C)",
"P(A ∩ B | C) = P(A | C) + P(B | C)"
],
"answer": 0,
"explanation": "Ereignisse können unbedingt abhängig, aber bedingt auf einen gemeinsamen Faktor unabhängig sein – das Grundprinzip von Ein-Faktor-Kreditmodellen. P(A∩B) = P(A)P(B) ist die unbedingte Unabhängigkeit."
},
{
"id": "m_32c462c910",
"area": "FRM",
"topic": "frm2",
"kind": "calc",
"q": "Ein Unternehmen erzielt mit je 50 % Wahrscheinlichkeit 0 oder 8 Mio. EUR Gewinn vor Steuern. Steuersatz 20 % bis 6 Mio., darüber 40 %. Ein kostenloses Hedging fixiert den Gewinn auf 4 Mio. Wie stark sinkt die erwartete Steuerlast (Mio. EUR)?",
"options": [
"1,00",
"0,40",
"0,80",
"0,20"
],
"answer": 3,
"explanation": "Ohne Hedge: $\\tfrac12(0{,}00+2{,}00)=1{,}00$. Mit Hedge: Steuer auf 4 Mio. $=0{,}80$. Ersparnis $0{,}20$ Mio. – konvexe Steuerfunktion als Hedging-Motiv."
},
{
"id": "m_09fd490d60",
"area": "FMP",
"topic": "fmp6",
"kind": "concept",
"q": "Was ist der Swap Spread?",
"options": [
"Differenz zwischen zwei variablen Referenzzinsen (Basis)",
"Swapsatz minus Rendite einer Staatsanleihe gleicher Laufzeit",
"Aufschlag eines Unternehmens über den variablen Referenzsatz",
"Geld-Brief-Spanne eines Swaps gleicher Laufzeit"
],
"answer": 1,
"explanation": "Er spiegelt Kredit-, Liquiditäts- und Angebots-/Nachfrageeffekte wider und kann auch negativ werden."
},
{
"id": "m_aab2af5932",
"area": "VRM",
"topic": "vrm3",
"kind": "concept",
"q": "Was ist ein Regimewechsel (Regime Switching) im Kontext von Renditeverteilungen?",
"options": [
"Ein dauerhafter Wechsel von Kassa- zu Terminhandel verändert die Renditen",
"Die Volatilität wechselt zwischen Zuständen, unbedingt ergibt sich Normalverteilung",
"Verteilungsparameter bleiben konstant, nur der Mittelwert springt einmalig",
"Parameter wie die Volatilität wechseln zwischen Zuständen – unbedingt Fat Tails"
],
"answer": 3,
"explanation": "Eine Mischung aus ruhigen und turbulenten Normalverteilungen ergibt eine leptokurtische Gesamtverteilung."
},
{
"id": "m_769855a86b",
"area": "VRM",
"topic": "vrm7",
"kind": "concept",
"q": "Was ist die implizite Volatilität?",
"options": [
"Die Volatilität, die den theoretischen Preis des Basiswerts ergibt",
"Eine Prognose, die stets der künftig realisierten Volatilität entspricht",
"Die historische Standardabweichung der Renditen des Basiswerts",
"Die Volatilität, die im Modell den beobachteten Optionspreis ergibt"
],
"answer": 3,
"explanation": "Sie ist forward-looking und enthält Risikoprämien; implizite Volatilität liegt im Mittel oft über der später realisierten."
},
{
"id": "m_ad0c5a2ee4",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Fonds A: Rendite 12 %, Beta 1,1. Fonds B: Rendite 9,5 %, Beta 0,8. Risikoloser Zins 3 %. Um wie viele Prozentpunkte liegt die Treynor Ratio von A über der von B (negativ = darunter)?",
"options": [
"4,70 Pp.",
"0,06 Pp.",
"2,50 Pp.",
"−0,97 Pp."
],
"answer": 1,
"explanation": "$T_A=(12-3)/1{,}1=8{,}182\\%$, $T_B=(9{,}5-3)/0{,}8=8{,}125\\%$. Differenz $0{,}06$ Pp."
},
{
"id": "m_874203f713",
"area": "FMP",
"topic": "fmp6",
"kind": "concept",
"q": "Ein Unternehmen hat einen variabel verzinsten Kredit und befürchtet steigende Zinsen. Welche Swap-Position ist geeignet?",
"options": [
"Basisswap: zwei variable Sätze tauschen",
"Payer-Swaption verkaufen: Prämie vereinnahmen",
"Payer-Swap: fest zahlen, variabel erhalten",
"Receiver-Swap: fest erhalten, variabel zahlen"
],
"answer": 2,
"explanation": "Der variable Zahlungseingang aus dem Swap neutralisiert die variablen Kreditzinsen; netto zahlt das Unternehmen fest."
},
{
"id": "m_549c2874bc",
"area": "QA",
"topic": "qa9",
"kind": "calc",
"q": "Tagesrenditen mit Volatilität 1,0 % und Autokorrelation erster Ordnung −0,1. Volatilität der 2-Tages-Rendite (in %)?",
"options": [
"1,3416",
"1,2649",
"2,0000",
"1,4142"
],
"answer": 0,
"explanation": "$\\text{Var}(r_1+r_2)=2\\sigma^2+2\\rho\\sigma^2$ → $\\sigma_2=1{,}0\\sqrt{2+2\\cdot−0{,}1}=1{,}3416\\%$. Die Wurzel-Zeit-Regel gilt nur ohne Autokorrelation."
},
{
"id": "m_ae656b07a6",
"area": "VRM",
"topic": "vrm5",
"kind": "concept",
"q": "Eine Barbell- und eine Bullet-Strategie haben dieselbe Duration. Welche Aussage ist typischerweise richtig?",
"options": [
"Beide reagieren auf jede Kurvenänderung identisch, weil die Duration gleich ist",
"Die Bullet hat die höhere Konvexität und profitiert von großen Parallelverschiebungen",
"Die Barbell hat die höhere Konvexität und profitiert von großen Parallelverschiebungen",
"Die Barbell hat die höhere Konvexität, verliert aber bei großen Parallelverschiebungen"
],
"answer": 2,
"explanation": "Streuung der Cashflows erhöht die Konvexität; Barbells reagieren aber anders auf Drehungen der Kurve (Steepening/Flattening)."
},
{
"id": "m_14452049b8",
"area": "VRM",
"topic": "vrm9",
"kind": "concept",
"q": "Warum haben Staaten selten einen 'Default' in eigener Währung im Vergleich zur Fremdwährung?",
"options": [
"Fremdwährungsschulden sind stets geringer, deshalb fallen sie seltener aus",
"Sie können eigene Währung drucken; Inflation ersetzt oft den Ausfall",
"In eigener Währung gibt es keine Zinsen, also auch keine Zahlungspflicht",
"Inlandsgläubiger sind rechtlich nachrangig und können nicht klagen"
],
"answer": 1,
"explanation": "Fremdwährungsschulden lassen sich nicht drucken – daher liegen Fremdwährungsratings meist unter Inlandswährungsratings."
},
{
"id": "m_76aa7c7730",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Ein Händler hat 50.000 europäische Calls verkauft (S = 80, K = 80,0, σ = 25 %, r = 3 %, T = 0,50 J., keine Dividende). Wie viele Aktien muss er kaufen, um delta-neutral zu sein?",
"options": [
"21.562",
"28.438",
"25.000",
"24.929"
],
"answer": 1,
"explanation": "$\\Delta_c=N(d_1)=N(0{,}1732)=0{,}5688$ → $50.000\\cdot0{,}5688=28.438$ Aktien kaufen."
},
{
"id": "m_a74ec482b2",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Untergrenze für einen europäischen Call: S = 55, K = 45, T = 1,0 Jahre, stetiger Zins 5 %. Wie hoch ist die Untergrenze?",
"options": [
"10,000",
"11,195",
"−2,195",
"12,195"
],
"answer": 3,
"explanation": "$c\\ge\\max(S_0-PV(D)-Ke^{-rT},0)=12{,}195$."
},
{
"id": "m_46c5cfbd57",
"area": "VRM",
"topic": "vrm7",
"kind": "calc",
"q": "Black-Scholes-Merton: S = 40, K = 36, r = 4 % stetig, σ = 20 %, T = 0,50 Jahre, keine Dividende. Preis des europäischen Calls?",
"options": [
"4,694",
"5,259",
"4,723",
"0,546"
],
"answer": 1,
"explanation": "$d_1=0{,}9571$, $d_2=0{,}8157$. $c=S N(d_1)-Ke^{-rT}N(d_2)=5{,}259$. Gegenprobe: risikoneutraler Erwartungswert numerisch integriert."
},
{
"id": "m_f8e1e523e5",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Backtesting eines 99 %-VaR über 500 Tage: 10 Überschreitungen beobachtet. Wert der z-Statistik (Normalapproximation der Binomialverteilung)?",
"options": [
"1,010",
"2,247",
"0,224",
"2,236"
],
"answer": 1,
"explanation": "$z=\\frac{x-pT}{\\sqrt{p(1-p)T}}=\\frac{10-5{,}0}{\\sqrt{4{,}950}}=2{,}247$. Über 1,96 → Modell bei 5 % zweiseitig verwerfen."
},
{
"id": "m_b2fc2627bc",
"area": "FMP",
"topic": "fmp9",
"kind": "concept",
"q": "Was ist ein 'Fallen Angel'?",
"options": [
"Eine Anleihe, die von Investment Grade auf High Yield herabgestuft wurde",
"Ein Emittent, der ausgefallen ist und nun restrukturiert wird",
"Eine Anleihe, die von High Yield auf Investment Grade heraufgestuft wurde",
"Eine Anleihe, die schon bei Emission ein High-Yield-Rating hatte"
],
"answer": 0,
"explanation": "Herabstufungen unter BBB−/Baa3 zwingen viele institutionelle Anleger zum Verkauf – oft mit Kursabschlägen."
},
{
"id": "m_b2dbcfc6c4",
"area": "FRM",
"topic": "frm8",
"kind": "concept",
"q": "Was ist ein zentraler Vorteil von Enterprise Risk Management (ERM) gegenüber einem 'Silo'-Ansatz?",
"options": [
"Risiken werden je Risikoart vollständig getrennt optimiert und gesteuert",
"Jeder Bereich misst Risiken unabhängig mit eigenen, passenden Methoden",
"Limite werden überflüssig, weil Risiken über Kapital gesteuert werden",
"Risiken und Wechselwirkungen werden unternehmensweit gemeinsam gesteuert"
],
"answer": 3,
"explanation": "ERM integriert Risikoarten, erkennt Konzentrationen und natürliche Hedges und verknüpft Risiko mit Strategie und Kapitalallokation."
},
{
"id": "m_4cae27398e",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Drei Positionen (Mio. EUR / Tagesvola): A 30 / 1,5 %, B 20 / 1,0 %, C 20 / 1,0 %. Korrelationen ρ_AB = 0,6, ρ_AC = 0,3, ρ_BC = 0,5. 1-Tages-VaR 99 % (Delta-Normal, Mio. EUR)?",
"options": [
"1,145",
"1,236",
"1,977",
"1,619"
],
"answer": 3,
"explanation": "$VaR=z_{0{,}99}\\sqrt{x'Rx}$ mit $x_i=w_i\\sigma_i$ → $1{,}619$ Mio. Gegenprobe: Summe der Komponenten-VaRs $=1{,}619$."
},
{
"id": "m_b05bdbf517",
"area": "FMP",
"topic": "fmp3",
"kind": "concept",
"q": "Ein Unternehmen wird in drei Monaten Kupfer kaufen. Welche Futures-Position sichert den Preis ab?",
"options": [
"Short Hedge: Kupfer-Calls verkaufen",
"Short Hedge: Kupfer-Futures verkaufen",
"Long Hedge: Kupfer-Puts kaufen",
"Long Hedge: Kupfer-Futures kaufen"
],
"answer": 3,
"explanation": "Ein künftiger Käufer ist short im Basiswert (Risiko steigender Preise) und kauft Futures."
},
{
"id": "m_7179db0b00",
"area": "QA",
"topic": "qa6",
"kind": "calc",
"q": "Regression der Aktienrendite auf die Marktrendite: β̂ = 0,8. Volatilität Markt 15 %, Volatilität Aktie 35 %. Welches R² hat die Regression?",
"options": [
"34,3 %",
"11,8 %",
"27,4 %",
"88,2 %"
],
"answer": 1,
"explanation": "$R^2=\\rho^2=(\\beta\\sigma_M/\\sigma_A)^2=(0{,}8\\cdot15/35)^2=11{,}8\\%$. Der Rest ist idiosynkratisches Risiko."
},
{
"id": "m_f6e0ae9e87",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Butterfly aus Calls: Long K = 95 (Prämie 11,0), 2 × Short K = 100 (je 6,0), Long K = 105 (Prämie 2,5). Gewinn bei Fälligkeit, wenn S_T = 102?",
"options": [
"1,50",
"3,00",
"−1,50",
"3,50"
],
"answer": 0,
"explanation": "Auszahlung $=\\max(0{,}5-|S_T-100|)=3$, Nettoprämie $1{,}5$ → $1{,}50$."
},
{
"id": "m_64e1a0a292",
"area": "VRM",
"topic": "vrm6",
"kind": "calc",
"q": "Amerikanischer Put, zweistufiger CRR-Baum (Δt = 0,5): S = 100, K = 110,0, σ = 35 %, r = 6 % stetig. Wert des Puts?",
"options": [
"16,285",
"16,010",
"10,000",
"17,865"
],
"answer": 3,
"explanation": "$u=1{,}2808$, $p=0{,}4993$. An jedem Knoten $\\max(K-S,\\ \\text{Fortführungswert})$. Ergebnis $17{,}865$ (europäisch nur $16{,}285$ – Wert der vorzeitigen Ausübung)."
},
{
"id": "m_c70cca75c3",
"area": "FMP",
"topic": "fmp9",
"kind": "calc",
"q": "EUR/USD = 1,1040 (USD je EUR), USD/JPY = 155,30 (JPY je USD). Kreuzkurs EUR/JPY (JPY je EUR)?",
"options": [
"140,67",
"155,30",
"71,09",
"171,45"
],
"answer": 3,
"explanation": "$\\text{JPY/EUR}=\\text{USD/EUR}\\cdot\\text{JPY/USD}=1{,}1040\\cdot155{,}30=171{,}45$."
},
{
"id": "m_cf44213691",
"area": "QA",
"topic": "qa8",
"kind": "calc",
"q": "AR(1)-Prozess $Y_t=0{,}8+0{,}90\\,Y_{t-1}+\\varepsilon_t$. Aktueller Wert $Y_T=1$. Prognose für $Y_{T+3}$?",
"options": [
"1,5290",
"1,7000",
"2,8970",
"8,0000"
],
"answer": 2,
"explanation": "Langfristiger Mittelwert $\\mu=c/(1-\\phi)=8{,}0000$. $E[Y_{T+h}]=\\mu+\\phi^h(Y_T-\\mu)=2{,}8970$."
},
{
"id": "m_8277c3d8ab",
"area": "FRM",
"topic": "frm10",
"kind": "concept",
"q": "Ein Risikomanager wird gebeten, ein Modell trotz bekannter Schwächen ohne Hinweis darauf freizugeben. Was entspricht dem Code of Conduct?",
"options": [
"Freigeben, weil die Verantwortung bei der anweisenden Führungskraft liegt",
"Schwächen und Grenzen des Modells offen kommunizieren",
"Freigeben und die Schwächen erst melden, wenn Verluste auftreten",
"Das Modell vor der Freigabe stillschweigend selbst korrigieren"
],
"answer": 1,
"explanation": "Professionelle Integrität verlangt, die Grenzen von Methoden und Ergebnissen offen darzustellen und nicht wissentlich irreführend zu handeln."
},
{
"id": "m_2d53d0df2a",
"area": "QA",
"topic": "qa3",
"kind": "calc",
"q": "Operationelle Verlustereignisse treten im Mittel 2,0-mal pro Quartal auf (Poisson). Wahrscheinlichkeit für höchstens 1 Ereignisse im nächsten Quartal?",
"options": [
"59,40 %",
"13,53 %",
"27,07 %",
"40,60 %"
],
"answer": 3,
"explanation": "$P(X\\le1)=\\sum_{i=0}^{1}e^{-\\lambda}\\lambda^i/i!=40{,}60\\%$ mit $\\lambda=2{,}0$."
},
{
"id": "m_15128cad29",
"area": "FMP",
"topic": "fmp2",
"kind": "calc",
"q": "Short 10 Futures-Kontrakte zu 60 USD (je 1000 Einheiten). Initial Margin 5.000 USD und Maintenance Margin 3.500 USD für die Gesamtposition. Ab welchem Futurepreis kommt der erste Margin Call?",
"options": [
"60,50",
"60,15",
"59,85",
"61,50"
],
"answer": 1,
"explanation": "Short verliert bei steigendem Preis. Margin Call, wenn Verlust $>IM-MM=1500$ USD: $F=F_0+(IM-MM)/(n\\cdot1000)=60{,}15$."
},
{
"id": "m_2bab193645",
"area": "QA",
"topic": "qa9",
"kind": "concept",
"q": "Warum ist ein GARCH(1,1)-Modell mit α + β < 1 für die Volatilitätsprognose nützlich?",
"options": [
"Die Varianz konvergiert für lange Horizonte gegen null",
"Die Varianz kehrt zu einem langfristigen Mittel zurück",
"Die Prognose bleibt für alle Horizonte gleich der aktuellen Varianz",
"Neue Renditen beeinflussen die Prognose nicht mehr"
],
"answer": 1,
"explanation": "Langfristige Varianz V_L = ω/(1 − α − β) > 0. Bei EWMA (ω = 0, α + β = 1) fehlt diese Mean Reversion – dort bleibt die Prognose für alle Horizonte gleich."
},
{
"id": "m_b0101581f5",
"area": "FRM",
"topic": "frm2",
"kind": "concept",
"q": "Welche Kennzahl beschreibt die Sensitivität des Unternehmenswerts gegenüber einem Risikofaktor und hilft, die Hedge-Größe festzulegen?",
"options": [
"Die Korrelation des Unternehmensgewinns mit dem Gesamtmarkt",
"Die Volatilität des Risikofaktors selbst, z. B. die historische Ölpreisvolatilität",
"Die Exposure-Sensitivität, z. B. Beta oder Duration gegenüber dem Faktor",
"Der Value at Risk des ungesicherten Unternehmens über ein Jahr"
],
"answer": 2,
"explanation": "Erst wenn die Exposure (z. B. Wertänderung je 1 % Wechselkursänderung) gemessen ist, lässt sich die Hedge-Ratio bestimmen."
},
{
"id": "m_1823540fbe",
"area": "FRM",
"topic": "frm5",
"kind": "concept",
"q": "Ein Anleger kombiniert das Marktportfolio mit Kreditaufnahme zum risikolosen Zins. Wie ändert sich die Sharpe Ratio seines Portfolios?",
"options": [
"Sie steigt proportional zum eingesetzten Hebel",
"Sie steigt, aber nur unterproportional zum Hebel",
"Sie bleibt gleich der des Marktportfolios",
"Sie sinkt proportional zum eingesetzten Hebel"
],
"answer": 2,
"explanation": "Auf der CML haben alle Portfolios dieselbe Steigung (= Sharpe Ratio des Marktes). Hebel skaliert Überschussrendite und Volatilität gleichermaßen."
},
{
"id": "m_b98d69dcba",
"area": "FMP",
"topic": "fmp8",
"kind": "concept",
"q": "Welcher Vorteil einer asiatischen Option (Average Price) ist für einen Rohstoffverbraucher relevant?",
"options": [
"Auszahlung auf den Höchstpreis der Periode – dafür ist die Option teurer",
"Auszahlung auf den Durchschnittspreis – dafür ist die Option teurer als ein Vanilla",
"Auszahlung auf den Endpreis, aber mit garantiertem Mindestbetrag",
"Die Auszahlung folgt dem Durchschnittspreis wie die Einkaufskosten"
],
"answer": 3,
"explanation": "Mittelwerte schwanken weniger als Einzelkurse → geringere Volatilität → niedrigere Prämie; passend für laufende Käufe."
},
{
"id": "m_2c3fe342d3",
"area": "VRM",
"topic": "vrm4",
"kind": "concept",
"q": "Wie verhält sich die Rendite einer Kuponanleihe zur Zerorendite derselben Laufzeit bei steigender Zinsstrukturkurve?",
"options": [
"Die Kuponanleihen-Rendite liegt unter der Zerorendite",
"Beide sind identisch, weil die Laufzeit gleich ist",
"Die Kuponanleihen-Rendite liegt über der Zerorendite",
"Die Rendite hängt nur vom Kupon ab, nicht von der Kurve"
],
"answer": 0,
"explanation": "Die YTM ist ein Mittelwert der Spotrates über alle Kuponzeitpunkte; bei steigender Kurve liegen die frühen Spotrates niedriger. Je höher der Kupon, desto stärker der Effekt (Coupon Effect)."
},
{
"id": "m_e73d695efd",
"area": "VRM",
"topic": "vrm9",
"kind": "calc",
"q": "Konstante Ausfallintensität λ = 1,5 % p. a. Unbedingte Wahrscheinlichkeit, dass der Ausfall genau im Jahr 4 eintritt?",
"options": [
"5,8235 %",
"1,5000 %",
"1,4233 %",
"1,4126 %"
],
"answer": 2,
"explanation": "$P(t-1<\\tau\\le t)=e^{-\\lambda(t-1)}-e^{-\\lambda t}=1{,}4233\\%$."
},
{
"id": "m_0299a14b3a",
"area": "QA",
"topic": "qa7",
"kind": "concept",
"q": "Ein relevanter, mit einem Regressor korrelierter Faktor wird im Modell weggelassen. Was passiert?",
"options": [
"Der Koeffizient des verbleibenden Regressors wird verzerrt",
"Die Schätzung bleibt unverzerrt, aber R² sinkt etwas",
"Nur die Standardfehler steigen, die Koeffizienten bleiben korrekt",
"Nur der Achsenabschnitt wird verzerrt, die Steigung nicht"
],
"answer": 0,
"explanation": "Omitted Variable Bias: Der verbleibende Regressor fängt einen Teil des Effekts der fehlenden Variable auf – Verzerrung proportional zu deren Effekt und zur Korrelation. Ohne Korrelation würde nur R² sinken."
},
{
"id": "m_f9d1f58a7e",
"area": "FMP",
"topic": "fmp9",
"kind": "concept",
"q": "Ein Unternehmen hat Fremdwährungsforderungen, die in sechs Monaten fällig werden. Welches FX-Risiko liegt vor und wie sichert es ab?",
"options": [
"Translationsrisiko; Absicherung z. B. durch Verkauf der Fremdwährung per Termin",
"Transaktionsrisiko; Absicherung z. B. durch Verkauf der Fremdwährung per Termin",
"Ökonomisches Risiko; eine Absicherung per Termin ist hierfür nicht möglich",
"Transaktionsrisiko; Absicherung z. B. durch Kauf der Fremdwährung per Termin"
],
"answer": 1,
"explanation": "Transaktionsrisiko betrifft vertraglich fixierte Zahlungen; Translationsrisiko die Bilanzumrechnung; ökonomisches Risiko die langfristige Wettbewerbsposition."
},
{
"id": "m_1a761bd523",
"area": "VRM",
"topic": "vrm11",
"kind": "concept",
"q": "Welche Ereigniskategorie gehört laut Basel zu den operationellen Risiken?",
"options": [
"Reputationsschäden nach negativer Presseberichterstattung",
"Strategische Fehlentscheidungen der Geschäftsleitung",
"Kursverluste aus einer offenen Aktienposition im Handelsbuch",
"Ausführung, Lieferung und Prozessmanagement"
],
"answer": 3,
"explanation": "Die sieben Basel-Kategorien: interner Betrug, externer Betrug, Beschäftigungspraxis, Kunden/Produkte/Geschäftspraktiken, Sachschäden, Systemausfälle, Prozessmanagement. Strategie- und Reputationsrisiken sind ausgenommen, Rechtsrisiken eingeschlossen."
},
{
"id": "m_df374b76f1",
"area": "QA",
"topic": "qa9",
"kind": "calc",
"q": "GARCH(1,1): ω = 4·10⁻⁶, α = 0,08, β = 0,90. Heutige Tagesvolatilität 1,5 %. Erwartete Tagesvolatilität in 20 Tagen (in %)?",
"options": [
"1,4142",
"1,4720",
"1,2256",
"1,4983"
],
"answer": 1,
"explanation": "$V_L=\\omega/(1-\\alpha-\\beta)$ → $\\sigma_L=1{,}4142\\%$. $E[\\sigma^2_{t+k}]=V_L+(\\alpha+\\beta)^k(\\sigma_t^2-V_L)$ → $\\sigma=1{,}4720\\%$."
},
{
"id": "m_871bc8f671",
"area": "FMP",
"topic": "fmp10",
"kind": "calc",
"q": "Annuitätendarlehen über 250.000 EUR, 4,2 % p. a. (monatliche Verzinsung), Laufzeit 30 Jahre, monatliche Raten. Tilgungsanteil der ersten Rate (EUR)?",
"options": [
"875,00",
"694,44",
"347,54",
"1.222,54"
],
"answer": 2,
"explanation": "Rate $=L\\,i/(1-(1+i)^{-n})=1.222{,}54$ mit $i=0{,}3500\\%$. Zinsanteil $875{,}00$ → Tilgung $347{,}54$ EUR."
},
{
"id": "m_561ae1cd8c",
"area": "FMP",
"topic": "fmp5",
"kind": "calc",
"q": "Kassazinsen (jährliche Verzinsung): 1 Jahr(e) 3,0 %, 2 Jahre 3,5 %. Implizierter Forward-Zins p. a. von Jahr 1 bis 2?",
"options": [
"4,002 %",
"0,500 %",
"3,960 %",
"3,250 %"
],
"answer": 0,
"explanation": "$(1+f)^{1}=(1+r_{2})^{2}/(1+r_{1})^{1}$ → $f=4{,}002\\%$."
},
{
"id": "m_af7831e5c3",
"area": "FMP",
"topic": "fmp8",
"kind": "calc",
"q": "Floating-Lookback-Call: Auszahlung $S_T-S_{min}$. Kursverlauf: 100; 95; 95; 92; 109 (letzter Wert = Fälligkeit). Auszahlung?",
"options": [
"0,0",
"8,5",
"9,0",
"17,0"
],
"answer": 3,
"explanation": "$S_T-\\min S=109-92=17$."
},
{
"id": "m_7948da006f",
"area": "QA",
"topic": "qa10",
"kind": "concept",
"q": "Was ist der Kernunterschied zwischen Bootstrapping und klassischer Monte-Carlo-Simulation?",
"options": [
"Bootstrapping zieht ohne Zurücklegen, Monte Carlo mit Zurücklegen",
"Bootstrapping erzeugt auch Szenarien, die nie beobachtet wurden",
"Monte Carlo zieht aus den Daten, Bootstrapping aus einer angenommenen Verteilung",
"Bootstrapping zieht aus den Daten, Monte Carlo aus einer angenommenen Verteilung"
],
"answer": 3,
"explanation": "Bootstrapping zieht mit Zurücklegen aus der Stichprobe und bewahrt empirische Eigenschaften (Fat Tails), kann aber nichts erzeugen, was nicht in der Stichprobe vorkommt."
},
{
"id": "m_0f95a4a5b3",
"area": "QA",
"topic": "qa5",
"kind": "concept",
"q": "Wie verändert sich bei sonst gleichen Bedingungen die Breite eines Konfidenzintervalls für den Mittelwert, wenn die Stichprobe vervierfacht wird?",
"options": [
"Sie halbiert sich",
"Sie sinkt um rund 25 %",
"Sie bleibt gleich, nur das Niveau steigt",
"Sie viertelt sich"
],
"answer": 0,
"explanation": "Die Breite ist proportional zu 1/√n: √4 = 2."
},
{
"id": "m_1b7030e24a",
"area": "QA",
"topic": "qa4",
"kind": "calc",
"q": "Zwei Geschäftsbereiche: Jahresergebnis A ~ N(2,0; 5²), B ~ N(1,0; 3²) in Mio. EUR, Korrelation −0,4. Wahrscheinlichkeit, dass das Gesamtergebnis unter −8 Mio. liegt?",
"options": [
"4,40 %",
"8,46 %",
"2,96 %",
"0,95 %"
],
"answer": 3,
"explanation": "$\\mu=3{,}0$, $\\sigma=\\sqrt{\\sigma_A^2+\\sigma_B^2+2\\rho\\sigma_A\\sigma_B}=4{,}6904$. $P=\\Phi((−8-3{,}0)/4{,}6904)=0{,}95\\%$."
}
]
},
{
"id": "x4",
"title": "Mock-Prüfung 8",
"exclusive": true,
"questions": [
{
"id": "m_f7e21f119a",
"area": "QA",
"topic": "qa8",
"kind": "calc",
"q": "Zwei Zeitreihenmodelle auf n = 200 Beobachtungen: Modell A mit 2 Parametern (RSS = 60), Modell B mit 5 Parametern (RSS = 57,0). BIC = n·ln(RSS/n) + k·ln(n). Wie groß ist BIC(B) − BIC(A)?",
"options": [
"15,895",
"−4,259",
"−10,259",
"5,636"
],
"answer": 3,
"explanation": "$\\Delta BIC=n\\ln(RSS_B/RSS_A)+(k_B-k_A)\\ln n=−10{,}259+15{,}895=5{,}636$. Positiv → A bevorzugt (kleiner ist besser)."
},
{
"id": "m_10ecd39d4d",
"area": "FMP",
"topic": "fmp9",
"kind": "calc",
"q": "EUR/USD = 1,0820 (USD je EUR), USD/JPY = 155,30 (JPY je USD). Kreuzkurs EUR/JPY (JPY je EUR)?",
"options": [
"155,30",
"168,03",
"143,53",
"69,67"
],
"answer": 1,
"explanation": "$\\text{JPY/EUR}=\\text{USD/EUR}\\cdot\\text{JPY/USD}=1{,}0820\\cdot155{,}30=168{,}03$."
},
{
"id": "m_ca56e492d5",
"area": "FMP",
"topic": "fmp5",
"kind": "calc",
"q": "Ein Zins von 7 % p. a. bei vierteljährlicher Verzinsung entspricht welchem stetigen Zinssatz?",
"options": [
"7,0000 %",
"1,6887 %",
"6,7659 %",
"6,9395 %"
],
"answer": 3,
"explanation": "$r_c=m\\ln(1+R_m/m)=4\\ln(1+0{,}07/4)=6{,}9395\\%$."
},
{
"id": "m_6f6b8ebb53",
"area": "QA",
"topic": "qa8",
"kind": "concept",
"q": "Welche Eigenschaft hat ein kovarianzstationärer Prozess?",
"options": [
"Konstante Varianz, Autokovarianz hängt vom Zeitpunkt t ab",
"Konstanter Mittelwert, aber eine Varianz, die mit der Zeit wächst",
"Normalverteilte Werte mit konstanter Autokorrelation bei allen Lags (Lag 1 bis ∞)",
"Konstanter Mittelwert und Varianz; Autokovarianz nur vom Abstand abhängig"
],
"answer": 3,
"explanation": "Ein Random Walk ist nicht stationär (Varianz wächst mit t). AR(1) ist stationär bei |φ| < 1. Normalverteilung ist keine Voraussetzung."
},
{
"id": "m_0a3b84f0aa",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Key-Rate-Hedging: Die Position hat KR01 von 1.200 EUR (2-J-Rate) und 2.500 EUR (10-J-Rate). Je 1 EUR Nominal: Hedge 1 hat KR01 0,018 (2 J) und 0,002 (10 J), Hedge 2 hat 0,003 (2 J) und 0,045 (10 J). Welches Nominal von Hedge 1 (in Tsd. EUR, zu verkaufen) neutralisiert beide Key Rates?",
"options": [
"185,00",
"57,84",
"52,99",
"66,67"
],
"answer": 1,
"explanation": "Gleichungssystem: $0{,}018x_1+0{,}003x_2=1.200$, $0{,}002x_1+0{,}045x_2=2.500$ → $x_1=57{,}84$ Tsd., $x_2=52{,}99$ Tsd."
},
{
"id": "m_cde3274836",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "20 gleich wahrscheinliche Stressszenarien liefern Verluste (Mio.), die fünf größten: 11,7; 11,4; 9,8; 9,1; 9,0. Expected Shortfall 95 % (Mittel der schlechtesten 5 % der Wahrscheinlichkeitsmasse)?",
"options": [
"11,40",
"11,55",
"10,20",
"11,70"
],
"answer": 3,
"explanation": "5 % von 20 Szenarien = genau 1 Szenario. Der Tail besteht nur aus dem schlechtesten: ES = 11,70 Mio. (VaR an der Grenze: 11,4 Mio.)."
},
{
"id": "m_24633c257d",
"area": "VRM",
"topic": "vrm7",
"kind": "calc",
"q": "Black-Scholes-Merton: S = 100, K = 90, r = 2 % stetig, σ = 40 %, T = 0,50 Jahre, keine Dividende. Preis des europäischen Calls?",
"options": [
"6,051",
"10,906",
"16,405",
"16,947"
],
"answer": 3,
"explanation": "$d_1=0{,}5493$, $d_2=0{,}2664$. $c=S N(d_1)-Ke^{-rT}N(d_2)=16{,}947$. Gegenprobe: risikoneutraler Erwartungswert numerisch integriert."
},
{
"id": "m_70152355ce",
"area": "QA",
"topic": "qa5",
"kind": "concept",
"q": "Was bedeutet ein p-Wert von 3 % bei einem Signifikanzniveau von 5 %?",
"options": [
"H₀ verwerfen; so extreme Daten hätten unter H₀ nur 3 % Wahrscheinlichkeit",
"H₀ wird beibehalten, weil 3 % kleiner als das Niveau 5 % ist",
"H₀ wird verworfen; die Alternativhypothese ist mit 3 % Wahrscheinlichkeit falsch",
"H₀ wird verworfen; H₀ ist mit 97 % Wahrscheinlichkeit falsch"
],
"answer": 0,
"explanation": "Der p-Wert ist P(mindestens so extreme Daten | H₀), nicht P(H₀ | Daten). p < α ⇒ Ablehnung."
},
{
"id": "m_5d96f781b0",
"area": "FRM",
"topic": "frm3",
"kind": "concept",
"q": "Wer trägt in der 'Three Lines'-Logik die primäre Verantwortung für das Eingehen und Steuern von Risiken?",
"options": [
"Die dritte Linie: die unabhängige interne Revision",
"Die zweite Linie: das unabhängige Risikocontrolling",
"Das Aufsichtsgremium über seinen Risikoausschuss",
"Die erste Linie: die Geschäftsbereiche, die Risiken eingehen"
],
"answer": 3,
"explanation": "1st Line besitzt und steuert Risiken, 2nd Line (Risikomanagement, Compliance) setzt Rahmen und überwacht unabhängig, 3rd Line (Revision) prüft die Wirksamkeit des Gesamtsystems."
},
{
"id": "m_baefbe01e6",
"area": "FRM",
"topic": "frm10",
"kind": "concept",
"q": "Ein FRM-Kandidat erhält von einem Kunden vertrauliche Informationen über eine bevorstehende Übernahme. Wie verhält er sich gemäß GARP Code of Conduct?",
"options": [
"Er darf sie an Kollegen weitergeben, sofern diese selbst nicht handeln",
"Er muss die Information im Sinne der Markttransparenz sofort veröffentlichen",
"Er darf handeln, solange er die Information selbst nicht weitergibt",
"Er wahrt die Vertraulichkeit und nutzt die Information nicht zum eigenen Vorteil"
],
"answer": 3,
"explanation": "Der Code verlangt Vertraulichkeit und verbietet die Nutzung vertraulicher Informationen zum eigenen Vorteil."
},
{
"id": "m_eea0ab153c",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Ein Händler hat 10.000 europäische Calls verkauft (S = 80, K = 80,0, σ = 30 %, r = 3 %, T = 0,25 J., keine Dividende). Wie viele Aktien muss er kaufen, um delta-neutral zu sein?",
"options": [
"5.497",
"4.503",
"4.900",
"5.000"
],
"answer": 0,
"explanation": "$\\Delta_c=N(d_1)=N(0{,}1250)=0{,}5497$ → $10.000\\cdot0{,}5497=5.497$ Aktien kaufen."
},
{
"id": "m_b57ac97ab6",
"area": "FRM",
"topic": "frm10",
"kind": "concept",
"q": "Ein FRM-Inhaber übernimmt in seiner Firma ohne passende Kenntnisse die Validierung komplexer Derivatemodelle. Gegen welchen Grundsatz verstößt er am ehesten?",
"options": [
"Gegen das Verbot nicht offengelegter Interessenkonflikte",
"Gegen keine Regel, da allein die Firma die Verantwortung trägt",
"Gegen die Pflicht zur Vertraulichkeit von Kunden- und Firmendaten",
"Gegen die Pflicht zur fachlichen Kompetenz und Weiterbildung"
],
"answer": 3,
"explanation": "Der Code betont professionelle Standards und Sorgfalt. Wer Aufgaben jenseits der eigenen Kompetenz übernimmt, gefährdet Kunden und Arbeitgeber."
},
{
"id": "m_0688753f97",
"area": "FMP",
"topic": "fmp1",
"kind": "concept",
"q": "Was beschreibt den Unterschied zwischen leistungs- und beitragsorientierten Pensionsplänen (Defined Benefit vs. Defined Contribution)?",
"options": [
"DB und DC verteilen die Risiken gleich, sie unterscheiden sich nur steuerlich",
"DB: Arbeitnehmer trägt Anlage- und Langlebigkeitsrisiko; DC: der Arbeitgeber",
"DB: Arbeitgeber trägt Anlage- und Langlebigkeitsrisiko; DC: der Arbeitnehmer",
"DB: Arbeitgeber trägt nur das Anlagerisiko; DC: Arbeitgeber trägt Langlebigkeit"
],
"answer": 2,
"explanation": "DB: Rente nach Formel (Gehalt × Dienstjahre); Unterdeckung muss der Arbeitgeber ausgleichen. DC: Rente hängt vom angesparten Vermögen ab."
},
{
"id": "m_705c461348",
"area": "FMP",
"topic": "fmp2",
"kind": "calc",
"q": "Short 5 Futures-Kontrakte zu 80 USD (je 1000 Einheiten). Initial Margin 6.000 USD und Maintenance Margin 3.500 USD für die Gesamtposition. Ab welchem Futurepreis kommt der erste Margin Call?",
"options": [
"80,50",
"79,50",
"81,20",
"82,50"
],
"answer": 0,
"explanation": "Short verliert bei steigendem Preis. Margin Call, wenn Verlust $>IM-MM=2500$ USD: $F=F_0+(IM-MM)/(n\\cdot1000)=80{,}50$."
},
{
"id": "m_859c08bcdc",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Kredit 50 Mio. EUR: Zinsmarge 1,5 %, Betriebskosten 0,4 % des Volumens, PD 1,0 %, LGD 50 %. Ökonomisches Kapital 3 Mio., das risikolos zu 3 % angelegt wird. RAROC?",
"options": [
"0,78 %",
"10,00 %",
"21,33 %",
"13,00 %"
],
"answer": 3,
"explanation": "Erträge $0{,}75$ − Kosten $0{,}20$ − EL $0{,}25$ + Kapitalertrag $0{,}09$ = $0{,}39$ Mio. $RAROC=0{,}39/3=13{,}00\\%$."
},
{
"id": "m_090df021ae",
"area": "VRM",
"topic": "vrm9",
"kind": "calc",
"q": "Einjährige Staatsanleihe eines Schwellenlands rentiert 9,5 %, eine risikolose Anleihe gleicher Währung 3 %. Erwartete Recovery 40 %. Implizite risikoneutrale 1-Jahres-Ausfallwahrscheinlichkeit (Risikoneutralität: erwartete Auszahlung = risikolose Rendite)?",
"options": [
"9,89 %",
"10,83 %",
"5,94 %",
"6,50 %"
],
"answer": 0,
"explanation": "$(1-PD(1-R))(1+y)=1+r_f$ → $PD=\\frac{1-(1+r_f)/(1+y)}{1-R}=9{,}89\\%$ (Faustformel $(y-r_f)/(1-R)$ = 10,83 %)."
},
{
"id": "m_df10ffa138",
"area": "FMP",
"topic": "fmp2",
"kind": "concept",
"q": "Warum verlangen Börsen eine tägliche Variation Margin bei Futures?",
"options": [
"Die Börse finanziert damit die Lieferung des Basiswerts bei Fälligkeit",
"Gewinne und Verluste werden täglich ausgeglichen",
"Nur so kann der Käufer die Lieferung des Basiswerts vorzeitig verlangen",
"Der Futurespreis wird so täglich auf den Kassapreis festgeschrieben"
],
"answer": 1,
"explanation": "Mark-to-Market begrenzt das Risiko auf etwa eine Tagesbewegung; das Initial Margin deckt diese ab."
},
{
"id": "m_6cb700601e",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Long Straddle mit K = 60: Call-Prämie 4,0, Put-Prämie 3,0. Gewinn bei S_T = 48?",
"options": [
"5,00",
"−5,00",
"12,00",
"8,00"
],
"answer": 0,
"explanation": "$|S_T-K|-(c+p)=12-7{,}0=5{,}00$. Break-even bei $53{,}0$ und $67{,}0$."
},
{
"id": "m_7808ef3f74",
"area": "VRM",
"topic": "vrm6",
"kind": "calc",
"q": "Amerikanischer Put, zweistufiger CRR-Baum (Δt = 0,5): S = 50, K = 50,0, σ = 30 %, r = 4 % stetig. Wert des Puts?",
"options": [
"4,246",
"4,916",
"4,736",
"0,000"
],
"answer": 2,
"explanation": "$u=1{,}2363$, $p=0{,}4944$. An jedem Knoten $\\max(K-S,\\ \\text{Fortführungswert})$. Ergebnis $4{,}736$ (europäisch nur $4{,}246$ – Wert der vorzeitigen Ausübung)."
},
{
"id": "m_4a1c71a597",
"area": "VRM",
"topic": "vrm8",
"kind": "concept",
"q": "Warum kann ein Portfolio nicht gleichzeitig mit der Aktie allein gamma-neutral gemacht werden?",
"options": [
"Die Aktie hat Gamma eins; sie verändert Delta und Gamma immer gleichzeitig",
"Die Aktie hat Delta null; sie kann daher weder Delta noch Gamma ändern",
"Die Aktie hat Gamma null; nötig ist ein Instrument mit Gamma",
"Gamma-Neutralität ist nur mit Futures erreichbar, nicht mit Optionen"
],
"answer": 2,
"explanation": "Erst mit Optionen Gamma neutralisieren (verändert das Delta), dann mit Aktien Delta neutralisieren."
},
{
"id": "m_ae59d9f881",
"area": "QA",
"topic": "qa2",
"kind": "calc",
"q": "Fünf Monatsrenditen (in %): −6; −1; 2; 2; 3. Schiefe (Populationsformel $m_3/m_2^{3/2}$)?",
"options": [
"−0,298",
"−3,222",
"0,980",
"−0,980"
],
"answer": 3,
"explanation": "$\\bar x=0{,}00$, $m_2=10{,}8000$, $m_3=−34{,}8000$ → Schiefe $=−0{,}980$ (negativ: langer linker Rand)."
},
{
"id": "m_cc9b89ef9d",
"area": "FMP",
"topic": "fmp4",
"kind": "concept",
"q": "Ein Rohstoff-Futuresmarkt notiert in 'Backwardation'. Was bedeutet das?",
"options": [
"Futurespreise liegen unter dem Kassapreis, weil die Lagerkosten hoch sind",
"Futurespreise liegen über dem Kassapreis und steigen mit der Laufzeit",
"Futurespreise liegen über dem Kassapreis, weil die Convenience Yield hoch ist",
"Futurespreise liegen unter dem Kassapreis und sinken mit der Laufzeit"
],
"answer": 3,
"explanation": "Backwardation entsteht oft bei hoher Convenience Yield (knappe Lagerbestände); Contango bei hohen Lager- und Finanzierungskosten."
},
{
"id": "m_746aaf6a86",
"area": "VRM",
"topic": "vrm2",
"kind": "concept",
"q": "Welche Aussage zur Monte-Carlo-Simulation für den VaR ist richtig?",
"options": [
"Sie eignet sich nur für lineare Portfolios ohne Optionen",
"Sie kommt ohne Verteilungsannahmen aus und ist daher modellunabhängig",
"Sie bildet beliebige Verteilungen und Optionen ab, ist aber rechenintensiv",
"Sie liefert bei ausreichend vielen Pfaden exakt den wahren VaR des Portfolios"
],
"answer": 2,
"explanation": "Der Simulationsfehler sinkt mit 1/√n; Modellrisiko bleibt (Annahmen zu Verteilung, Korrelation)."
},
{
"id": "m_9aa97f635b",
"area": "FMP",
"topic": "fmp6",
"kind": "concept",
"q": "Wie kann man eine Long-Position in einem Receiver-Swap (fest erhalten) als Anleihenportfolio darstellen?",
"options": [
"Short festverzinsliche Anleihe, short Floater",
"Long festverzinsliche Anleihe, long Floater",
"Long Floater, short festverzinsliche Anleihe",
"Long festverzinsliche Anleihe, short Floater"
],
"answer": 3,
"explanation": "Der Swapwert = B_fix − B_var. Direkt nach einem Fixing notiert der Floater zu pari."
},
{
"id": "m_5108666b7c",
"area": "FMP",
"topic": "fmp9",
"kind": "concept",
"q": "Welche Wirkung hat eine Kündigungsoption des Emittenten (Callable Bond) auf Anleihe und Rendite?",
"options": [
"Gleicher Kurs, aber geringeres Wiederanlagerisiko für den Anleger",
"Niedrigerer Kurs bzw. höhere Rendite als bei einer gleichen nicht kündbaren Anleihe",
"Niedrigerer Kurs, und die Duration verlängert sich bei fallenden Zinsen",
"Höherer Kurs bzw. niedrigere Rendite als bei einer gleichen nicht kündbaren Anleihe"
],
"answer": 1,
"explanation": "Der Anleger hat dem Emittenten einen Call verkauft. Bei fallenden Zinsen wird gekündigt (negative Konvexität, Wiederanlagerisiko)."
},
{
"id": "m_daf1161e56",
"area": "FMP",
"topic": "fmp7",
"kind": "concept",
"q": "Ein Bear Spread mit Puts besteht aus …",
"options": [
"… Long Put mit niedrigerem Strike und Short Put mit höherem Strike",
"… Long Call mit höherem Strike und Short Call mit niedrigerem Strike",
"… Long Put und Short Put mit gleichem Strike, aber anderer Laufzeit",
"… Long Put mit höherem Strike und Short Put mit niedrigerem Strike"
],
"answer": 3,
"explanation": "Kosten anfangs Prämie; maximaler Gewinn = Strike-Differenz − Nettoprämie, wenn der Kurs unter den niedrigeren Strike fällt."
},
{
"id": "m_d65acff335",
"area": "VRM",
"topic": "vrm3",
"kind": "concept",
"q": "Warum steigt die Volatilität von Aktien typischerweise nach Kursrückgängen stärker als nach Kursanstiegen (Leverage-Effekt)?",
"options": [
"Fallende Kurse erhöhen den Verschuldungsgrad und damit das Eigenkapitalrisiko",
"Fallende Kurse senken den Verschuldungsgrad, das Fremdkapital wird riskanter",
"Nach Kursrückgängen steigen die Dividenden, was die Kurse stärker schwanken lässt",
"Volatilität und Kurs sind stets positiv korreliert, unabhängig von der Verschuldung"
],
"answer": 0,
"explanation": "Diese Asymmetrie modellieren z. B. GJR-GARCH oder EGARCH."
},
{
"id": "m_1dbe14a1c1",
"area": "FRM",
"topic": "frm8",
"kind": "concept",
"q": "Was ist ein typisches Problem, wenn Risikodaten in vielen unverbundenen Systemen liegen?",
"options": [
"Diversifikation zwischen den Systemen senkt das gemessene Gesamtrisiko",
"Redundante Daten erhöhen die Genauigkeit, weil Fehler sich ausgleichen",
"Risiken werden doppelt gezählt, wodurch das Gesamtrisiko zu hoch ausgewiesen wird",
"Kontrahentenkonzentrationen werden bereichsübergreifend nicht erkannt"
],
"answer": 3,
"explanation": "Fragmentierte IT verhindert eine Gesamtsicht. Gerade in Stressphasen braucht man schnell aggregierte Exposures."
},
{
"id": "m_6ff5945105",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "Long-Forward auf eine dividendenlose Aktie mit Lieferpreis 102 EUR und Restlaufzeit 3 Monate. Kurs heute 105 EUR, stetiger Zins 4 %. Wert des Forwards heute?",
"options": [
"3,000",
"4,055",
"4,015",
"−4,015"
],
"answer": 2,
"explanation": "$f=(F_0-K)e^{-rT}=S_0-Ke^{-rT}=105-102e^{-0{,}04\\cdot0{,}25}=4{,}015$ EUR."
},
{
"id": "m_8b077e6642",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Untergrenze für einen europäischen Call: S = 60, K = 50, T = 0,5 Jahre, stetiger Zins 4 %, Dividende 1,5 nach 0,25 Jahren. Wie hoch ist die Untergrenze?",
"options": [
"10,000",
"10,990",
"9,505",
"8,500"
],
"answer": 2,
"explanation": "$c\\ge\\max(S_0-PV(D)-Ke^{-rT},0)=9{,}505$."
},
{
"id": "m_a20556b261",
"area": "FRM",
"topic": "frm5",
"kind": "concept",
"q": "Eine Aktie liegt im CAPM-Diagramm oberhalb der Wertpapiermarktlinie (SML). Was folgt daraus?",
"options": [
"Mehr Risiko, als ihre Rendite rechtfertigt – sie ist überbewertet",
"Mehr Rendite, als ihr Beta rechtfertigt – sie ist überbewertet",
"Mehr Rendite, als ihr Beta rechtfertigt – sie ist unterbewertet",
"Sie liegt damit zwingend auch oberhalb der Kapitalmarktlinie (CML)"
],
"answer": 2,
"explanation": "Über der SML: erwartete Rendite > CAPM-Rendite → positives Alpha → Kauf (Preis steigt, Rendite sinkt Richtung SML)."
},
{
"id": "m_4c50bc84e6",
"area": "FMP",
"topic": "fmp10",
"kind": "concept",
"q": "Welche Faktoren erhöhen typischerweise die Prepayment-Rate eines Hypothekenpools?",
"options": [
"Fallende Immobilienpreise, die Kreditnehmer zum Verkauf zwingen",
"Ein Pool mit starkem Burnout nach mehreren Refinanzierungswellen",
"Marktzinsen unter dem Hypothekenzins, Saisonalität und Seasoning",
"Marktzinsen über dem Hypothekenzins, Saisonalität und ein alter Pool (Burnout)"
],
"answer": 2,
"explanation": "Burnout dämpft Prepayments: Wer refinanzieren konnte, hat es getan. Fallende Hauspreise verhindern Refinanzierungen."
},
{
"id": "m_6d6be71d89",
"area": "FMP",
"topic": "fmp4",
"kind": "concept",
"q": "Was passiert mit dem fairen Futurespreis eines Aktienindex, wenn die erwartete Dividendenrendite steigt (alles andere gleich)?",
"options": [
"Er bleibt unverändert",
"Er steigt nur bei langen Laufzeiten",
"Er steigt",
"Er sinkt"
],
"answer": 3,
"explanation": "F = S·e^{(r − q)T}: Höhere Dividenden sind ein Ertrag des Halters des Basiswerts und senken den Forward."
},
{
"id": "m_df85851026",
"area": "FRM",
"topic": "frm1",
"kind": "concept",
"q": "Warum kann eine einzelne Kennzahl wie der VaR das Risikoprofil einer Bank nicht vollständig beschreiben?",
"options": [
"Er sagt nichts über die Verlusthöhe jenseits des Quantils und die Modellannahmen aus",
"Er ist nur für Marktrisiken definiert und für Kreditrisiken ungeeignet",
"Er ist stets größer als der Expected Shortfall und damit zu konservativ",
"Er ist nicht subadditiv, deshalb ist er für Einzelpositionen ungeeignet"
],
"answer": 0,
"explanation": "VaR ist ein Quantil: Tail-Verluste, Liquidität, Modell- und Konzentrationsrisiken bleiben unsichtbar. Deshalb ergänzt man ES, Stresstests und qualitative Analysen."
},
{
"id": "m_dd71db7ca6",
"area": "QA",
"topic": "qa4",
"kind": "calc",
"q": "X und Y nehmen je die Werte +1 oder −1 an. P(+1,+1) = 0,30, P(+1,−1) = 0,20, P(−1,+1) = 0,15, P(−1,−1) = 0,35. Korrelation von X und Y?",
"options": [
"0,302",
"0,603",
"0,300",
"0,151"
],
"answer": 0,
"explanation": "$E[X]=0{,}00$, $E[Y]=−0{,}10$, $E[XY]=0{,}30$. $\\text{Cov}=0{,}3000$, $\\sigma_X^2=1-E[X]^2$, $\\sigma_Y^2=1-E[Y]^2$ → $\\rho=0{,}302$."
},
{
"id": "m_fe249d7d11",
"area": "FRM",
"topic": "frm3",
"kind": "concept",
"q": "Welches Vergütungsmerkmal fördert gutes Risikoverhalten am ehesten?",
"options": [
"Boni steigen mit dem Umsatz, damit Wachstum und eingegangenes Risiko im Gleichgewicht bleiben",
"Boni hängen vom Jahresergebnis ab und werden sofort vollständig in Aktien gezahlt",
"Ein Teil der Boni wird aufgeschoben und kann bei späteren Verlusten gekürzt werden",
"Boni sind garantiert, damit Mitarbeiter keine riskanten Wetten eingehen"
],
"answer": 2,
"explanation": "Aufschub, Malus und Clawback verbinden Vergütung mit der langfristigen Risikowirkung von Geschäften und dämpfen Anreize zu kurzfristigem Risikoaufbau."
},
{
"id": "m_69b1819388",
"area": "FMP",
"topic": "fmp8",
"kind": "concept",
"q": "Was zeichnet eine Chooser-Option aus?",
"options": [
"Der Inhaber entscheidet später über Strike und Laufzeit der Option",
"Die Option zahlt den besseren von zwei Basiswerten aus",
"Der Inhaber entscheidet später, ob sie ein Call oder ein Put ist",
"Die Option wird bei Erreichen einer Schwelle automatisch ausgeübt"
],
"answer": 2,
"explanation": "Ein Chooser ist teurer als ein einzelner Call oder Put, aber meist günstiger als ein Straddle."
},
{
"id": "m_95adb1b06c",
"area": "FMP",
"topic": "fmp7",
"kind": "calc",
"q": "Butterfly aus Calls: Long K = 90 (Prämie 11,0), 2 × Short K = 100 (je 6,0), Long K = 110 (Prämie 2,5). Gewinn bei Fälligkeit, wenn S_T = 108?",
"options": [
"8,50",
"2,00",
"0,50",
"−1,50"
],
"answer": 2,
"explanation": "Auszahlung $=\\max(0{,}10-|S_T-100|)=2$, Nettoprämie $1{,}5$ → $0{,}50$."
},
{
"id": "m_6583c3dab2",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Drei Positionen (Mio. EUR / Tagesvola): A 10 / 1,0 %, B 30 / 1,0 %, C 10 / 1,5 %. Korrelationen ρ_AB = 0,6, ρ_AC = −0,2, ρ_BC = 0,0. 1-Tages-VaR 99 % (Delta-Normal, Mio. EUR)?",
"options": [
"1,279",
"0,908",
"0,814",
"0,642"
],
"answer": 1,
"explanation": "$VaR=z_{0{,}99}\\sqrt{x'Rx}$ mit $x_i=w_i\\sigma_i$ → $0{,}908$ Mio. Gegenprobe: Summe der Komponenten-VaRs $=0{,}908$."
},
{
"id": "m_187e17b2ec",
"area": "QA",
"topic": "qa4",
"kind": "calc",
"q": "Zwei Geschäftsbereiche: Jahresergebnis A ~ N(1,0; 4²), B ~ N(1,5; 6²) in Mio. EUR, Korrelation 0,6. Wahrscheinlichkeit, dass das Gesamtergebnis unter −5 Mio. liegt?",
"options": [
"22,66 %",
"28,90 %",
"14,92 %",
"20,20 %"
],
"answer": 3,
"explanation": "$\\mu=2{,}5$, $\\sigma=\\sqrt{\\sigma_A^2+\\sigma_B^2+2\\rho\\sigma_A\\sigma_B}=8{,}9889$. $P=\\Phi((−5-2{,}5)/8{,}9889)=20{,}20\\%$."
},
{
"id": "m_69a7c0a514",
"area": "FMP",
"topic": "fmp1",
"kind": "calc",
"q": "Investmentfonds: Vermögen 820 Mio., Verbindlichkeiten 35 Mio., 20 Mio. Anteile. Im Jahr erzielt das Portfolio brutto 10 %; am Jahresende wird eine Verwaltungsgebühr von 0,75 % des NAV belastet. NAV je Anteil am Jahresende?",
"options": [
"42,881",
"44,762",
"43,175",
"42,851"
],
"answer": 3,
"explanation": "NAV$_0=(820-35)/20=39{,}250$. NAV$_1=39{,}250\\cdot1{,}10\\cdot0{,}9925=42{,}851$ (Nettorendite 9,175 %)."
},
{
"id": "m_ad59f26192",
"area": "VRM",
"topic": "vrm11",
"kind": "concept",
"q": "Warum ist die Modellierung operationeller Risiken mit internen Verlustdaten allein problematisch?",
"options": [
"Interne Daten enthalten zu viele Großschäden und überschätzen das Risiko systematisch",
"Operationelle Verluste sind normalverteilt, interne Daten bilden die Ränder schlecht ab",
"Interne Daten sind aufsichtsrechtlich nicht zulässig, nur externe Daten dürfen verwendet werden",
"Seltene Großschäden fehlen oft in den eigenen Daten; externe Daten und Szenarien nötig"
],
"answer": 3,
"explanation": "Low-Frequency/High-Severity-Ereignisse dominieren das Kapital. Kombination aus internen, externen Daten, Szenarioanalysen und Kontrollfaktoren."
},
{
"id": "m_8d2b2b10c3",
"area": "FRM",
"topic": "frm1",
"kind": "calc",
"q": "Kreditlinie 50 Mio. EUR, davon 20,0 Mio. gezogen. CCF für den ungezogenen Teil 75 %, PD 0,8 %, LGD 35 %. Erwarteter Verlust (Tsd. EUR)?",
"options": [
"221,0",
"56,0",
"119,0",
"140,0"
],
"answer": 2,
"explanation": "$EAD=20{,}0+0{,}75\\cdot30{,}0=42{,}50$ Mio. $EL=PD\\cdot LGD\\cdot EAD=119{,}0$ Tsd. EUR."
},
{
"id": "m_21ec06f894",
"area": "FRM",
"topic": "frm4",
"kind": "concept",
"q": "Warum hält der Originator bei einer Verbriefung oft die Equity-Tranche?",
"options": [
"Er trägt die ersten Verluste und hat so Anreiz zu guter Kreditauswahl",
"Die Equity-Tranche erhält das beste Rating und ist am leichtesten zu verkaufen",
"Investoren dürfen Equity-Tranchen aufsichtsrechtlich nicht erwerben",
"Die Equity-Tranche hat das geringste Risiko und bindet am wenigsten Kapital"
],
"answer": 0,
"explanation": "Die Equity-Tranche absorbiert die ersten Verluste (First Loss). Ihr Halten signalisiert Qualität und mildert Informationsasymmetrien."
},
{
"id": "m_c973476ff3",
"area": "QA",
"topic": "qa3",
"kind": "concept",
"q": "Warum modelliert man Aktienkurse oft als lognormalverteilt?",
"options": [
"Diskrete Renditen sind dann exakt normalverteilt und additiv",
"Die Volatilität wächst dann linear mit der Laufzeit",
"Kurse bleiben positiv, stetige Renditen sind normalverteilt",
"Kurse sind dann symmetrisch um ihren Erwartungswert verteilt"
],
"answer": 2,
"explanation": "Ist ln(S_T) normal, ist S_T lognormal (rechtsschief, > 0). Stetige (Log-)Renditen sind additiv über die Zeit; die Varianz – nicht die Volatilität – wächst linear mit T. Grundlage von Black-Scholes."
},
{
"id": "m_cd68df57e7",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Anleihe mit 4 % Kupon (halbjährlich), Laufzeit 5 Jahre, Rendite 4 % (halbjährlich verzinst). Konvexität (bezogen auf Änderungen der Jahresrendite)?",
"options": [
"35,25",
"94,00",
"11,75",
"23,50"
],
"answer": 3,
"explanation": "$C=\\frac1P\\sum\\frac{CF_t\\,t(t+0{,}5)}{(1+y/2)^{2t+2}}=23{,}50$ (t in Jahren). Gegenprobe: $\\frac{P_++P_--2P}{P\\,\\Delta y^2}$."
},
{
"id": "m_c373990052",
"area": "FRM",
"topic": "frm2",
"kind": "calc",
"q": "Ein Unternehmen erzielt mit je 50 % Wahrscheinlichkeit 2 oder 10 Mio. EUR Gewinn vor Steuern. Steuersatz 20 % bis 6 Mio., darüber 35 %. Ein kostenloses Hedging fixiert den Gewinn auf 6 Mio. Wie stark sinkt die erwartete Steuerlast (Mio. EUR)?",
"options": [
"0,60",
"0,15",
"0,30",
"1,50"
],
"answer": 2,
"explanation": "Ohne Hedge: $\\tfrac12(0{,}40+2{,}60)=1{,}50$. Mit Hedge: Steuer auf 6 Mio. $=1{,}20$. Ersparnis $0{,}30$ Mio. – konvexe Steuerfunktion als Hedging-Motiv."
},
{
"id": "m_51491d3b3c",
"area": "FRM",
"topic": "frm8",
"kind": "concept",
"q": "Die BCBS-239-Prinzipien (Risk Data Aggregation) verlangen von großen Banken vor allem was?",
"options": [
"Ein konsolidierter Risikobericht einmal jährlich für die Aufsicht",
"Automatisierung aller Prozesse; manuelle Eingriffe in Risikodaten sind grundsätzlich unzulässig",
"Genaue, vollständige, zeitnahe Aggregation von Risikodaten, auch unter Stress",
"Vollständige Offenlegung aller Risikodaten gegenüber dem Kapitalmarkt"
],
"answer": 2,
"explanation": "Lehre der Krise: Banken konnten Gesamtexposures gegenüber Kontrahenten nicht schnell bestimmen. BCBS 239 fordert Governance, Datenqualität, Aktualität und Anpassungsfähigkeit."
},
{
"id": "m_a6391a63c7",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Vasicek-Modell (ein Faktor): Portfolio 250 Mio. EUR, PD 2,0 %, Korrelation 0,20, LGD 45 %. Kapital = EAD·LGD·(WCDR₉₉,₉ − PD). Wie hoch ist das Kapital (Mio. EUR)?",
"options": [
"51,578",
"25,460",
"12,219",
"23,210"
],
"answer": 3,
"explanation": "$WCDR=\\Phi\\left(\\frac{\\Phi^{-1}(PD)+\\sqrt\\rho\\,\\Phi^{-1}(0{,}999)}{\\sqrt{1-\\rho}}\\right)=22{,}631\\%$ → Kapital $23{,}210$ Mio."
},
{
"id": "m_1caa4e09d1",
"area": "QA",
"topic": "qa2",
"kind": "concept",
"q": "Welche Eigenschaft hat die Varianz einer Zufallsvariablen bei linearer Transformation Y = a + bX?",
"options": [
"Var(Y) = a² + b² · Var(X)",
"Var(Y) = b² · Var(X)",
"Var(Y) = a + b² · Var(X)",
"Var(Y) = b · Var(X)"
],
"answer": 1,
"explanation": "Eine Verschiebung um a ändert die Streuung nicht; die Skalierung wirkt quadratisch. Für die Standardabweichung gilt σ_Y = |b| σ_X."
},
{
"id": "m_caa1c6ee48",
"area": "FRM",
"topic": "frm5",
"kind": "calc",
"q": "Zwei Anlagen: σ₁ = 15 %, σ₂ = 20 %, Korrelation −0,3. Welcher Anteil in Anlage 1 minimiert die Portfoliovarianz?",
"options": [
"64,0 %",
"57,1 %",
"39,1 %",
"60,9 %"
],
"answer": 3,
"explanation": "$w_1^*=\\frac{\\sigma_2^2-\\rho\\sigma_1\\sigma_2}{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}=60{,}9\\%$."
},
{
"id": "m_aef37d6f1f",
"area": "VRM",
"topic": "vrm1",
"kind": "concept",
"q": "Welche Aussage über den VaR bei einem Konfidenzniveau von 99 % und einem Horizont von 10 Tagen ist korrekt?",
"options": [
"Der durchschnittliche Verlust in den schlechtesten 1 % der 10-Tages-Fälle",
"Mit 99 % Wahrscheinlichkeit übersteigt der 10-Tages-Verlust diesen Betrag",
"Mit 1 % Wahrscheinlichkeit übersteigt der 10-Tages-Verlust diesen Betrag",
"Der größtmögliche Verlust über 10 Tage bei normalen Marktbedingungen"
],
"answer": 2,
"explanation": "VaR ist eine Schwelle, keine Obergrenze; über die Höhe der Überschreitung sagt er nichts."
},
{
"id": "m_429c86f351",
"area": "VRM",
"topic": "vrm12",
"kind": "concept",
"q": "Welche Rolle sollte das Board bei Stresstests spielen?",
"options": [
"Nur die Ergebnisse veröffentlichen und Szenarien der Aufsicht unverändert übernehmen",
"Die Berechnungen selbst durchführen, damit die Ergebnisse unabhängig vom Management sind",
"Szenarien hinterfragen, Ergebnisse verstehen und in Kapital- und Liquiditätsentscheidungen nutzen",
"Keine – Stresstests sind technische Übungen der Risikoabteilung ohne Bezug zur Strategie"
],
"answer": 2,
"explanation": "Stresstests sind Steuerungsinstrumente: Governance, Dokumentation und Verknüpfung mit Maßnahmen (Management Actions) sind zentral."
},
{
"id": "m_61a93687e4",
"area": "FMP",
"topic": "fmp10",
"kind": "concept",
"q": "Warum weisen Agency-MBS bei fallenden Zinsen negative Konvexität auf?",
"options": [
"Die Kupons sind variabel und sinken mit dem Marktzins, der Kurs bleibt",
"Bei fallenden Zinsen steigen die Ausfallraten und drücken den Kurs spürbar",
"Bei fallenden Zinsen verlangsamen sich Rückzahlungen, die Laufzeit steigt",
"Refinanzierungen beschleunigen Rückzahlungen und begrenzen den Kursanstieg"
],
"answer": 3,
"explanation": "Die Kreditnehmer besitzen eine Kündigungsoption (Prepayment) – der Anleger ist short Call."
},
{
"id": "m_0c3fd9b635",
"area": "QA",
"topic": "qa4",
"kind": "concept",
"q": "Wie lautet die Varianz einer Summe X + Y?",
"options": [
"Var(X) + Var(Y) + 2 Cov(X, Y)",
"(σ_X + σ_Y)²",
"Var(X) + Var(Y) − 2 Cov(X, Y)",
"Var(X) + Var(Y) + Cov(X, Y)"
],
"answer": 0,
"explanation": "Nur bei Unkorreliertheit entfällt der Kovarianzterm; (σX + σY)² gilt nur bei ρ = 1, das Minus nur für die Differenz X − Y."
},
{
"id": "m_2f60899173",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Währungsswap, Restlaufzeit 3 Jahre: Sie erhalten 4 % p. a. auf 110 Mio. USD und zahlen 2 % p. a. auf 100 Mio. EUR (jährlich, Nominaltausch am Ende). Stetige Zinsen flach: USD 4,5 %, EUR 2,5 %. Kassakurs 1,15 USD/EUR. Wert für Sie (Mio. USD)?",
"options": [
"5,075",
"−4,413",
"9,698",
"−5,075"
],
"answer": 3,
"explanation": "$B_{USD}=108{,}181$ Mio. USD, $B_{EUR}=98{,}483$ Mio. EUR. Wert $=B_{USD}-S\\cdot B_{EUR}=−5{,}075$ Mio. USD. Gegenprobe mit Terminkursen $F_t=S e^{(r_U-r_E)t}$: identisch."
},
{
"id": "m_ff7442790b",
"area": "VRM",
"topic": "vrm10",
"kind": "concept",
"q": "Wie verändert eine höhere Ausfallkorrelation den unerwarteten Verlust und die Verteilung eines Kreditportfolios?",
"options": [
"Der EL steigt, UL und Schiefe der Verteilung bleiben unverändert",
"Der UL sinkt durch Diversifikation, die Verteilung wird symmetrischer",
"Der UL steigt, die Verteilung wird aber symmetrischer und normaler",
"Der UL steigt, die Verteilung wird rechtsschiefer mit dickerem Tail"
],
"answer": 3,
"explanation": "Korrelation ändert nicht den EL (Summe der Einzel-ELs), aber die Streuung und den Tail – entscheidend für Kapital."
},
{
"id": "m_9d383e96ee",
"area": "FRM",
"topic": "frm2",
"kind": "concept",
"q": "Ein Goldminenunternehmen sichert seine gesamte Produktion der nächsten fünf Jahre zu festen Preisen ab. Welches Risiko entsteht dadurch besonders?",
"options": [
"Kontrahentenrisiko entfällt vollständig, weil alle Absicherungen täglich besichert sind",
"Das Risiko eines fallenden Goldpreises steigt durch die feste Preisbindung",
"Mengenrisiko entfällt, weil die Fördermenge vertraglich fest garantiert ist",
"Liquiditätsrisiko durch hohe Margin-Zahlungen, wenn der Goldpreis stark steigt"
],
"answer": 3,
"explanation": "Steigt der Preis, verlieren Short-Hedges sofort an Wert und erfordern Nachschüsse, während der Gewinn aus der Produktion erst später zufließt – das klassische Cashflow-Timing-Problem (vgl. Metallgesellschaft)."
},
{
"id": "m_8212418a35",
"area": "VRM",
"topic": "vrm6",
"kind": "concept",
"q": "Wie berücksichtigt man im Binomialbaum eine bekannte stetige Dividendenrendite q?",
"options": [
"Über eine um q erhöhte Volatilität in u und d",
"Über p = (e^{(r − q)Δt} − d)/(u − d)",
"Gar nicht, da Dividenden den Optionswert nicht beeinflussen",
"Über p = (e^{(r + q)Δt} − d)/(u − d)"
],
"answer": 1,
"explanation": "Der erwartete Ertrag aus Kursänderung muss unter Q gleich r − q sein. Für Währungen gilt q = ausländischer Zins, für Futures q = r."
},
{
"id": "m_beffe2e6ae",
"area": "QA",
"topic": "qa7",
"kind": "calc",
"q": "Multiple Regression mit n = 60 Beobachtungen und k = 4 Regressoren (plus Konstante), R² = 0,55. Bereinigtes R²?",
"options": [
"0,5173",
"0,5127",
"0,5259",
"0,5091"
],
"answer": 0,
"explanation": "$\\bar R^2=1-(1-R^2)\\frac{n-1}{n-k-1}=1-0{,}45\\cdot\\frac{59}{55}=0{,}5173$."
},
{
"id": "m_8fc2cbb34e",
"area": "VRM",
"topic": "vrm4",
"kind": "calc",
"q": "Anleihe, Kupon 4 % halbjährlich, Laufzeit 3 Jahre. Kassazinsen (halbjährlich verzinst) für 0,5 bis 3 Jahre: 3,0 %; 3,2 %; 3,4 %; 3,6 %; 3,8 %; 4,0 %. Preis je 100 Nominal?",
"options": [
"100,000",
"100,065",
"101,412",
"99,874"
],
"answer": 1,
"explanation": "Jeden Cashflow mit seinem Kassazins abzinsen: $P=\\sum\\frac{CF_i}{(1+s_i/2)^{i}}=100{,}065$. Gegenprobe über die impliziten Halbjahres-Forwards: identisch."
},
{
"id": "m_e5c6b98201",
"area": "FMP",
"topic": "fmp3",
"kind": "concept",
"q": "Was versteht man unter Basisrisiko beim Hedging mit Futures?",
"options": [
"Kassa- und Futurespreis bewegen sich bis zur Glattstellung nicht wie erwartet",
"Das Risiko, dass der Kassapreis während der Laufzeit stark schwankt",
"Das Risiko, dass sich der Zinssatz für die Margin-Finanzierung stark ändert",
"Das Risiko, dass die Börse oder der Clearer ausfällt und Margin verloren geht"
],
"answer": 0,
"explanation": "Basis = Spot − Future. Ursachen: anderes Underlying (Cross-Hedge), anderer Ort, Laufzeitmismatch."
},
{
"id": "m_9e67e591e6",
"area": "QA",
"topic": "qa5",
"kind": "calc",
"q": "Test H₀: μ = 0 gegen H₁: μ ≠ 0. Stichprobe n = 121, Mittelwert 0,5 %, Standardabweichung 2,5 %. p-Wert (Normalapproximation)?",
"options": [
"97,22 %",
"2,78 %",
"1,39 %",
"84,15 %"
],
"answer": 1,
"explanation": "$z=\\bar x/(s/\\sqrt n)=2{,}2000$. Zweiseitig: $p=2(1-\\Phi(z))=2{,}78\\%$."
},
{
"id": "m_b889dbabdb",
"area": "FMP",
"topic": "fmp5",
"kind": "calc",
"q": "Kassazinsen (jährliche Verzinsung): 1 Jahr(e) 4,0 %, 2 Jahre 3,6 %. Implizierter Forward-Zins p. a. von Jahr 1 bis 2?",
"options": [
"−0,400 %",
"3,168 %",
"3,800 %",
"3,202 %"
],
"answer": 3,
"explanation": "$(1+f)^{1}=(1+r_{2})^{2}/(1+r_{1})^{1}$ → $f=3{,}202\\%$."
},
{
"id": "m_096ddeb1cf",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Fonds A: Rendite 11 %, Beta 0,9. Fonds B: Rendite 9,0 %, Beta 1,5. Risikoloser Zins 2 %. Um wie viele Prozentpunkte liegt die Treynor Ratio von A über der von B (negativ = darunter)?",
"options": [
"−2,40 Pp.",
"5,33 Pp.",
"2,00 Pp.",
"6,22 Pp."
],
"answer": 1,
"explanation": "$T_A=(11-2)/0{,}9=10{,}000\\%$, $T_B=(9{,}0-2)/1{,}5=4{,}667\\%$. Differenz $5{,}33$ Pp."
},
{
"id": "m_d33354b44f",
"area": "FRM",
"topic": "frm6",
"kind": "concept",
"q": "Worin unterscheidet sich die Arbitrage Pricing Theory (APT) vom CAPM?",
"options": [
"Mehrere Faktoren, bewertet wird auch idiosynkratisches Risiko",
"Mehrere systematische Faktoren, kein Marktportfolio nötig",
"Mehrere Faktoren, aber nur das Marktportfolio als effizientes Portfolio",
"Ein einziger Faktor, aber ohne Annahme homogener Erwartungen"
],
"answer": 1,
"explanation": "APT: Renditen werden von mehreren Faktoren getrieben; bei Arbitragefreiheit hängt die erwartete Rendite linear von den Faktor-Betas ab. Ein Marktportfolio ist nicht erforderlich."
},
{
"id": "m_fa6864f6eb",
"area": "QA",
"topic": "qa8",
"kind": "calc",
"q": "AR(1)-Prozess $Y_t=1{,}2+0{,}75\\,Y_{t-1}+\\varepsilon_t$. Aktueller Wert $Y_T=1$. Prognose für $Y_{T+3}$?",
"options": [
"1,6219",
"1,9500",
"3,1969",
"4,8000"
],
"answer": 2,
"explanation": "Langfristiger Mittelwert $\\mu=c/(1-\\phi)=4{,}8000$. $E[Y_{T+h}]=\\mu+\\phi^h(Y_T-\\mu)=3{,}1969$."
},
{
"id": "m_30b06851cb",
"area": "QA",
"topic": "qa9",
"kind": "concept",
"q": "Ein EWMA-Modell mit λ = 0,97 statt 0,94 …",
"options": [
"… reagiert schneller auf neue Renditen und schätzt unruhiger",
"… gewichtet die neueste Rendite mit 97 % statt 94 %",
"… führt eine Rückkehr zu einer langfristigen Varianz ein",
"… reagiert langsamer auf neue Renditen und schätzt glatter"
],
"answer": 3,
"explanation": "Das Gewicht der neuesten Rendite ist 1 − λ: 3 % statt 6 %. Höheres λ = längeres Gedächtnis. EWMA hat unabhängig von λ keine Mean Reversion."
},
{
"id": "m_153f3f9957",
"area": "FMP",
"topic": "fmp3",
"kind": "calc",
"q": "Aktienportfolio 80 Mio. EUR mit Beta 1,4. Ziel-Beta 0,8. Indexfutures notieren bei 5.000 Punkten, Multiplikator 250 EUR. Wie viele Kontrakte (negativ = Verkauf, ungerundet)?",
"options": [
"−38,40",
"−9.600,00",
"38,40",
"−89,60"
],
"answer": 0,
"explanation": "$N=(\\beta^*-\\beta)\\,P/(F\\cdot m)=(0{,}8-1{,}4)\\cdot80.000.000/(5.000\\cdot250)=−38{,}40$."
},
{
"id": "m_7acb5285de",
"area": "VRM",
"topic": "vrm5",
"kind": "concept",
"q": "Wozu dienen Key Rate Durations (Partial '01s)?",
"options": [
"Sie messen nur parallele Verschiebungen, dafür genauer als die modifizierte Duration",
"Sie messen die Sensitivität gegenüber Credit Spreads einzelner Laufzeitbänder",
"Sensitivität einzelner Kurvenpunkte – für nicht-parallele Verschiebungen",
"Sie ersetzen die Konvexität durch eine Summe von Durationen einzelner Laufzeiten"
],
"answer": 2,
"explanation": "Die Summe der Key Rate '01s ≈ gesamter DV01. Hedging mehrerer Key Rates erfordert mehrere Instrumente."
},
{
"id": "m_3b49f84088",
"area": "QA",
"topic": "qa10",
"kind": "concept",
"q": "Ein Machine-Learning-Modell hat einen sehr niedrigen Fehler im Trainingsdatensatz, aber einen hohen Fehler im Testdatensatz. Was liegt vor?",
"options": [
"Overfitting – hohe Varianz, Rauschen wurde gelernt",
"Multikollinearität – die Merkmale sind stark korreliert",
"Datenleck – Testdaten sind in das Training geflossen",
"Underfitting – hoher Bias, das Modell ist zu einfach"
],
"answer": 0,
"explanation": "Gegenmittel: Regularisierung (Ridge, LASSO), Kreuzvalidierung, einfachere Modelle, mehr Daten. Ein Datenleck würde den Testfehler gerade zu niedrig erscheinen lassen."
},
{
"id": "m_fd1fbff1b4",
"area": "VRM",
"topic": "vrm4",
"kind": "concept",
"q": "Wie lässt sich die Kursänderung einer Anleihe über einen Zeitraum in Komponenten zerlegen (P&L Attribution)?",
"options": [
"Carry-Roll-Down, Renditeänderung und Spread-Änderung",
"Kuponertrag, Wechselkursänderung und Steuereffekte",
"Duration, Konvexität und Wiederanlagerisiko",
"Carry-Roll-Down, Kündigungsrisiko und Ausfallrisiko"
],
"answer": 0,
"explanation": "Carry (Kupon + Pull to Par), Rolldown (Wandern auf der Kurve), Änderungen der Kurve und der Spreads."
},
{
"id": "m_6ae78ab7f0",
"area": "QA",
"topic": "qa9",
"kind": "calc",
"q": "Tagesrenditen mit Volatilität 2,0 % und Autokorrelation erster Ordnung −0,1. Volatilität der 2-Tages-Rendite (in %)?",
"options": [
"2,6833",
"2,5298",
"4,0000",
"2,8284"
],
"answer": 0,
"explanation": "$\\text{Var}(r_1+r_2)=2\\sigma^2+2\\rho\\sigma^2$ → $\\sigma_2=2{,}0\\sqrt{2+2\\cdot−0{,}1}=2{,}6833\\%$. Die Wurzel-Zeit-Regel gilt nur ohne Autokorrelation."
},
{
"id": "m_5670e15b33",
"area": "FMP",
"topic": "fmp8",
"kind": "calc",
"q": "Floating-Lookback-Call: Auszahlung $S_T-S_{min}$. Kursverlauf: 100; 92; 103; 95; 106 (letzter Wert = Fälligkeit). Auszahlung?",
"options": [
"14,0",
"0,0",
"7,0",
"6,0"
],
"answer": 0,
"explanation": "$S_T-\\min S=106-92=14$."
},
{
"id": "m_0b3476b1f0",
"area": "VRM",
"topic": "vrm1",
"kind": "calc",
"q": "Der Verlust einer Position ist gleichverteilt zwischen -5 und 40 Mio. EUR (negativ = Gewinn). Expected Shortfall zum Niveau 99,0 %?",
"options": [
"17,500",
"39,550",
"39,775",
"40,000"
],
"answer": 2,
"explanation": "$VaR=a+c(b-a)=39{,}550$. Im Tail ist der Verlust gleichverteilt auf $[VaR,b]$: $ES=(VaR+b)/2=39{,}775$."
},
{
"id": "m_cddd5f1ca1",
"area": "FRM",
"topic": "frm7",
"kind": "concept",
"q": "Welche Kennzahl ist am besten geeignet, ein gut diversifiziertes Portfolio zu beurteilen, das Teil eines größeren Gesamtportfolios ist?",
"options": [
"Sharpe Ratio (Überschussrendite je Einheit Volatilität)",
"Sortino Ratio (Überschussrendite je Downside Deviation)",
"Treynor Ratio (Überschussrendite je Einheit Beta)",
"Information Ratio (aktive Rendite je Tracking Error)"
],
"answer": 2,
"explanation": "Ist das Portfolio Teil eines diversifizierten Ganzen, zählt nur das systematische Risiko – Treynor. Die Sharpe Ratio passt, wenn das Portfolio das gesamte Vermögen darstellt."
},
{
"id": "m_cba598b5ad",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Receiver-Swap (erhält fest 4,0 % jährlich, zahlt variabel, gerade gefixt), Nominal 100 Mio., Restlaufzeit 3 Jahre. Diskontfaktoren: 0,9656; 0,9287; 0,8896. Wert des Swaps (Mio.)?",
"options": [
"0,047",
"11,135",
"0,094",
"−0,094"
],
"answer": 2,
"explanation": "Bond-Ansatz: $B_{fix}=\\sum K N D_i+N D_n=100{,}094$, $B_{var}=100$ (direkt nach Fixing) → Wert $0{,}094$ Mio. Gegenprobe über FRAs mit $f_i=D_{i-1}/D_i-1$ liefert dasselbe."
},
{
"id": "m_a27425ab91",
"area": "FMP",
"topic": "fmp7",
"kind": "concept",
"q": "Warum ist die vorzeitige Ausübung eines amerikanischen Calls auf eine dividendenlose Aktie nie optimal?",
"options": [
"Vorzeitige Ausübung ist verboten, nur europäische Calls lassen sich vorzeitig ausüben",
"Er ist mehr wert als sein innerer Wert (Strike-Zahlung aufgeschoben, Absicherung)",
"Der Call ist weniger wert als sein innerer Wert, weil der Zeitwert bei Ausübung verfällt",
"Der Call ist genau seinen inneren Wert wert, deshalb bringt Ausübung keinen Vorteil"
],
"answer": 1,
"explanation": "c ≥ S − K·e^{−rT} > S − K. Verkaufen statt ausüben. Bei Dividenden kann vorzeitige Ausübung kurz vor dem Ex-Tag sinnvoll sein."
},
{
"id": "m_e56006005e",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Fonds: Rendite 10,0 %, Volatilität 18 %. Benchmark: Rendite 8,5 %, Volatilität 17 %. Korrelation Fonds/Benchmark 0,92. Wie hoch ist die Information Ratio?",
"options": [
"0,061",
"0,083",
"0,212",
"1,500"
],
"answer": 2,
"explanation": "Tracking Error: $TE=\\sqrt{\\sigma_P^2+\\sigma_B^2-2\\rho\\sigma_P\\sigma_B}=7{,}068\\%$. $IR=(R_P-R_B)/TE=1{,}5\\%/7{,}068\\%=0{,}212$."
},
{
"id": "m_39958be21d",
"area": "FRM",
"topic": "frm9",
"kind": "concept",
"q": "Die Pleite von Orange County (1994) war vor allem Folge von was?",
"options": [
"Spekulation mit Nikkei-Futures, die nach einem Erdbeben einbrachen",
"Gehebelte Wette auf steigende Zinsen mit Zinsswaps und Floatern",
"Gehebelte Wette auf fallende Zinsen mit Repos und Inverse Floaters",
"Rechnungsfälschung eines Händlers, die erst nach Jahren aufflog"
],
"answer": 2,
"explanation": "Der Kämmerer finanzierte langlaufende Papiere kurzfristig über Repos. Steigende Zinsen (1994) verursachten Verluste von rund 1,6 Mrd. USD."
},
{
"id": "m_321867f75d",
"area": "FMP",
"topic": "fmp4",
"kind": "calc",
"q": "Aktie zu 40 EUR zahlt nach 3 und 6 Monaten je 0,80 EUR Dividende. Stetiger Zins 5 %. Fairer Forward-Preis für 9 Monate?",
"options": [
"39,867",
"41,528",
"39,898",
"39,987"
],
"answer": 2,
"explanation": "$F_0=(S_0-PV(D))e^{rT}$, $PV(D)=1{,}5703$ → $F_0=39{,}898$ EUR."
},
{
"id": "m_cd94c66fcb",
"area": "FRM",
"topic": "frm7",
"kind": "calc",
"q": "Ein Fonds erzielte 10,5 % Rendite bei einem Beta von 1,20. Der Markt brachte 9 %, der risikolose Zins lag bei 3 %. Wie hoch ist Jensens Alpha?",
"options": [
"−0,30 %",
"1,50 %",
"0,25 %",
"0,30 %"
],
"answer": 3,
"explanation": "$\\alpha_J=R_P-[r_f+\\beta(R_M-r_f)]=10{,}5\\%-[3\\%+1{,}20\\cdot6\\%]=0{,}30\\%$."
},
{
"id": "m_cb8940d9b1",
"area": "VRM",
"topic": "vrm7",
"kind": "concept",
"q": "Wie beeinflusst eine erwartete Dividende den Wert eines europäischen Calls auf die Aktie?",
"options": [
"Sie senkt den Callwert nur bei amerikanischen, nicht bei europäischen Calls",
"Sie senkt den Callwert, weil der Kurs am Ex-Tag um die Dividende fällt",
"Sie erhöht den Callwert, weil der Aktionär zusätzlich Ertrag erhält",
"Sie hat keinen Einfluss, weil sie im Kurs schon eingepreist ist"
],
"answer": 1,
"explanation": "Im Modell ersetzt man S durch S − PV(D) bzw. S·e^{−qT}. Puts profitieren von Dividenden."
},
{
"id": "m_309a88dc17",
"area": "QA",
"topic": "qa6",
"kind": "calc",
"q": "Regression der Aktienrendite auf die Marktrendite: β̂ = 0,8. Volatilität Markt 20 %, Volatilität Aktie 35 %. Welches R² hat die Regression?",
"options": [
"79,1 %",
"36,6 %",
"45,7 %",
"20,9 %"
],
"answer": 3,
"explanation": "$R^2=\\rho^2=(\\beta\\sigma_M/\\sigma_A)^2=(0{,}8\\cdot20/35)^2=20{,}9\\%$. Der Rest ist idiosynkratisches Risiko."
},
{
"id": "m_c794142d73",
"area": "QA",
"topic": "qa9",
"kind": "calc",
"q": "GARCH(1,1): ω = 3·10⁻⁶, α = 0,08, β = 0,90. Heutige Tagesvolatilität 1,2 %. Erwartete Tagesvolatilität in 10 Tagen (in %)?",
"options": [
"1,0847",
"1,2247",
"1,2046",
"1,2005"
],
"answer": 2,
"explanation": "$V_L=\\omega/(1-\\alpha-\\beta)$ → $\\sigma_L=1{,}2247\\%$. $E[\\sigma^2_{t+k}]=V_L+(\\alpha+\\beta)^k(\\sigma_t^2-V_L)$ → $\\sigma=1{,}2046\\%$."
},
{
"id": "m_73aaf5d125",
"area": "VRM",
"topic": "vrm8",
"kind": "calc",
"q": "Long 1.000 Calls mit Delta 0,40 und Gamma 0,03. Der Basiswert bewegt sich um +2 EUR. Wertänderung nach Delta-Gamma-Näherung (EUR)?",
"options": [
"920",
"800",
"860",
"740"
],
"answer": 2,
"explanation": "$\\Delta V\\approx n(\\Delta\\,\\delta S+\\tfrac12\\Gamma\\,\\delta S^2)=1.000\\cdot(0{,}80+0{,}060)=860$ EUR. Gamma wirkt für Long-Optionen immer positiv."
},
{
"id": "m_9df1fcb4ad",
"area": "FMP",
"topic": "fmp5",
"kind": "concept",
"q": "Was ist der wesentliche Unterschied zwischen SOFR/€STR und dem früheren LIBOR?",
"options": [
"Neue Sätze enthalten einen höheren Kreditrisikoaufschlag als LIBOR, beruhen aber ebenfalls auf Schätzungen",
"Neue Sätze: nahezu risikolose Overnight-Sätze aus Transaktionen; LIBOR: Terminsatz mit Bankrisiko aus Schätzungen",
"Neue Sätze: nahezu risikolose Terminsätze aus Schätzungen; LIBOR: Overnight-Satz aus realen Transaktionen",
"Neue Sätze: Terminsätze mit Bankrisiko aus Transaktionen; LIBOR: risikoloser Overnight-Satz aus Schätzungen"
],
"answer": 1,
"explanation": "Die LIBOR-Manipulationsskandale und der Rückgang des Interbankenhandels führten zur Ablösung durch transaktionsbasierte Sätze; Terminsätze werden durch Aufzinsung (Compounding in Arrears) gebildet."
},
{
"id": "m_8bf02a1d1e",
"area": "VRM",
"topic": "vrm5",
"kind": "calc",
"q": "Position: 25 Mio. EUR Nominal einer Anleihe mit 3 % Kupon (halbjährlich), 10 Jahre, Rendite 3,5 %. DV01 der Position (EUR je bp)?",
"options": [
"20.430",
"25.000",
"21.324",
"2.043.047"
],
"answer": 0,
"explanation": "$P=95{,}8118$, $D_{mod}=8{,}5294$. $DV01=D_{mod}\\cdot\\frac{P}{100}\\cdot N\\cdot0{,}0001=20.430$ EUR."
},
{
"id": "m_a3ea4d4b9d",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Altersgewichtete historische Simulation (Boudoukh-Richardson-Whitelaw), 100 Tage, λ = 0,98: Gewicht des Tages mit Alter i ist $\\lambda^{i-1}(1-\\lambda)/(1-\\lambda^{100})$. Die sechs größten Verluste (Mio.) mit Alter: 4,7 (Alter 37); 4,6 (Alter 9); 4,5 (Alter 10); 3,5 (Alter 68); 3,2 (Alter 2); 3,1 (Alter 18). 95-%-VaR (Verlust, an dem die kumulierte Gewichtung 5 % erreicht)?",
"options": [
"3,1",
"3,5",
"4,7",
"3,2"
],
"answer": 1,
"explanation": "Gewichte kumulieren in Verlustreihenfolge: 4,7: 1,11 %; 4,6: 1,96 %; 4,5: 1,92 %; 3,5: 0,60 %; 3,2: 2,26 %; 3,1: 1,64 %. Die 5-%-Schwelle wird bei 3,5 Mio. erreicht (gleichgewichtet wäre es der 6. größte Verlust)."
},
{
"id": "m_b1e7c1f2fb",
"area": "VRM",
"topic": "vrm11",
"kind": "calc",
"q": "Loss Distribution Approach: Schadenanzahl Poisson mit λ = 12 pro Jahr, Schadenhöhe lognormal mit ln X ~ N(12; 2,0²). Erwarteter Jahresverlust (Tsd. EUR, X in EUR)?",
"options": [
"1.202,6",
"106.633,3",
"1.953,1",
"14.431,3"
],
"answer": 3,
"explanation": "$E[S]=\\lambda\\,E[X]=\\lambda e^{\\mu+\\sigma^2/2}=12\\cdot e^{14{,}000}=14.431{,}3$ Tsd. EUR."
},
{
"id": "m_1bfe4fb01c",
"area": "QA",
"topic": "qa3",
"kind": "calc",
"q": "Operationelle Verlustereignisse treten im Mittel 2,5-mal pro Quartal auf (Poisson). Wahrscheinlichkeit für höchstens 3 Ereignisse im nächsten Quartal?",
"options": [
"21,38 %",
"75,76 %",
"24,24 %",
"54,38 %"
],
"answer": 1,
"explanation": "$P(X\\le3)=\\sum_{i=0}^{3}e^{-\\lambda}\\lambda^i/i!=75{,}76\\%$ mit $\\lambda=2{,}5$."
},
{
"id": "m_4f2ae16567",
"area": "VRM",
"topic": "vrm2",
"kind": "calc",
"q": "Backtesting eines 95 %-VaR über 250 Tage: 19 Überschreitungen beobachtet. Wert der z-Statistik (Normalapproximation der Binomialverteilung)?",
"options": [
"1,886",
"0,547",
"1,838",
"0,411"
],
"answer": 0,
"explanation": "$z=\\frac{x-pT}{\\sqrt{p(1-p)T}}=\\frac{19-12{,}5}{\\sqrt{11{,}875}}=1{,}886$. Über 1,96 → Modell bei 5 % zweiseitig verwerfen."
},
{
"id": "m_14b4de9a8d",
"area": "QA",
"topic": "qa6",
"kind": "concept",
"q": "Alle X-Werte einer Einfachregression werden mit 2 multipliziert (z. B. Umrechnung in eine andere Einheit). Was passiert?",
"options": [
"β̂ halbiert sich, t-Statistik und R² bleiben unverändert",
"β̂ bleibt gleich, der Standardfehler halbiert sich",
"β̂ halbiert sich, die t-Statistik halbiert sich ebenfalls",
"β̂ verdoppelt sich, t-Statistik und R² bleiben unverändert"
],
"answer": 0,
"explanation": "Skalierung von X verändert die Einheit des Koeffizienten (β̂/2) und seinen Standardfehler im selben Verhältnis; Erklärungsgehalt und Signifikanz bleiben gleich."
},
{
"id": "m_1619e1bdab",
"area": "QA",
"topic": "qa1",
"kind": "calc",
"q": "Fondsmanager sind gut (25 %), durchschnittlich (50 %) oder schwach (25 %). Die Wahrscheinlichkeit, den Index in einem Jahr zu schlagen, beträgt 80 %, 50 % bzw. 20 %. Ein Manager hat den Index geschlagen. Wahrscheinlichkeit, dass er gut ist?",
"options": [
"40,0 %",
"80,0 %",
"44,4 %",
"20,0 %"
],
"answer": 0,
"explanation": "$P(\\text{gut}|\\text{schlägt})=\\frac{0{,}25\\cdot0{,}80}{\\sum_i P(i)P(\\text{schlägt}|i)}=40{,}0\\%$."
},
{
"id": "m_475566d073",
"area": "VRM",
"topic": "vrm10",
"kind": "calc",
"q": "Kredit über 10 Mio. EUR, PD 3 %, LGD 40 % (deterministisch). Unerwarteter Verlust (Standardabweichung des Verlusts, Mio. EUR)?",
"options": [
"0,6823",
"0,1200",
"1,7059",
"0,1164"
],
"answer": 0,
"explanation": "$UL=EAD\\cdot LGD\\sqrt{PD(1-PD)}=10\\cdot0{,}40\\sqrt{0{,}03\\cdot0{,}97}=0{,}6823$ Mio."
},
{
"id": "m_1ae2dc6e2a",
"area": "VRM",
"topic": "vrm4",
"kind": "calc",
"q": "Par-Anleihen (jährlicher Kupon, Kurs 100): 1 Jahr Kupon 3,0 %, 2 Jahre 5,0 %, 3 Jahre 5,3 %. Bootstrappe den 3-Jahres-Zerozins (jährliche Verzinsung).",
"options": [
"5,353 %",
"5,051 %",
"4,433 %",
"5,300 %"
],
"answer": 0,
"explanation": "$D_1=0{,}97087$, $D_2=(100-5{,}0D_1)/105{,}0=0{,}90615$, $D_3=(100-5{,}3(D_1+D_2))/105{,}3=0{,}85519$ → $z_3=D_3^{-1/3}-1=5{,}353\\%$."
},
{
"id": "m_bd6ae4c13a",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Treasury-Bond-Future: Abrechnungspreis 112, Konvertierungsfaktor 1,04. Gelieferte Anleihe: Kupon 6 % (halbjährlich), seit dem letzten Kupon 45 von 182 Tagen vergangen. Erhaltener Betrag je 100 Nominal?",
"options": [
"112,742",
"116,480",
"117,964",
"117,222"
],
"answer": 3,
"explanation": "Barpreis $=F\\cdot KF+\\text{Stückzins}=116{,}480+3{,}0\\cdot45/182=117{,}222$."
},
{
"id": "m_a7cb2592ae",
"area": "FMP",
"topic": "fmp10",
"kind": "calc",
"q": "Annuitätendarlehen über 250.000 EUR, 3,6 % p. a. (monatliche Verzinsung), Laufzeit 30 Jahre, monatliche Raten. Tilgungsanteil der ersten Rate (EUR)?",
"options": [
"386,61",
"1.136,61",
"750,00",
"694,44"
],
"answer": 0,
"explanation": "Rate $=L\\,i/(1-(1+i)^{-n})=1.136{,}61$ mit $i=0{,}3000\\%$. Zinsanteil $750{,}00$ → Tilgung $386{,}61$ EUR."
},
{
"id": "m_d1d3b5dbd5",
"area": "VRM",
"topic": "vrm9",
"kind": "calc",
"q": "Konstante Ausfallintensität λ = 3,0 % p. a. Unbedingte Wahrscheinlichkeit, dass der Ausfall genau im Jahr 5 eintritt?",
"options": [
"2,6212 %",
"3,0000 %",
"2,5821 %",
"13,9292 %"
],
"answer": 0,
"explanation": "$P(t-1<\\tau\\le t)=e^{-\\lambda(t-1)}-e^{-\\lambda t}=2{,}6212\\%$."
},
{
"id": "m_709b3b8f40",
"area": "FMP",
"topic": "fmp6",
"kind": "calc",
"q": "Ein Anleiheportfolio von 10 Mio. EUR hat eine Duration von 8,0. Ein Zinsfuture-Kontrakt kostet 102.000 EUR, die Duration des CTD beträgt 6,2. Wie viele Kontrakte verkauft man für eine vollständige Duration-Absicherung (ungerundet)?",
"options": [
"98,04",
"75,98",
"784,31",
"126,50"
],
"answer": 3,
"explanation": "$N=\\frac{P\\,D_P}{F_C\\,D_F}=\\frac{10.000.000\\cdot8{,}0}{102.000\\cdot6{,}2}=126{,}50$."
}
]
}
];
