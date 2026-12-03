// Automatisch erzeugt (npm run content): Formelsammlung mit Beispielen und Kartenverknüpfung
export const FORMULAS = [
{
"id": "fa89424cd",
"unit": "frm1",
"area": "FRM",
"name": "Erwarteter Verlust (EL)",
"tex": "EL = PD \\cdot LGD \\cdot EAD",
"vars": [
[
"PD",
"Ausfallwahrscheinlichkeit (1 Jahr)"
],
[
"LGD",
"Verlustquote bei Ausfall, $LGD = 1 - RR$"
],
[
"EAD",
"Forderungshöhe bei Ausfall"
]
],
"example": "PD 2\\,\\%, LGD 45\\,\\%, EAD 50 Mio. EUR: $EL = 0{,}02\\cdot0{,}45\\cdot 50 = 0{,}45$ Mio. EUR.",
"cards": [
"c_d60d751d46"
]
},
{
"id": "f6fd788b7",
"unit": "frm1",
"area": "FRM",
"name": "Unerwarteter Verlust bei Einzelkredit (Ausfall als Bernoulli)",
"tex": "UL = EAD\\cdot LGD\\cdot\\sqrt{PD\\,(1-PD)}",
"vars": [
[
"PD",
"Ausfallwahrscheinlichkeit"
],
[
"LGD",
"Verlustquote (hier als sicher angenommen)"
],
[
"EAD",
"Forderungshöhe"
]
],
"example": "PD 2\\,\\%, LGD 45\\,\\%, EAD 50 Mio.: $UL = 50\\cdot0{,}45\\cdot\\sqrt{0{,}02\\cdot0{,}98} = 3{,}150$ Mio. EUR.",
"cards": [
"c_d60d751d46"
]
},
{
"id": "f776bac0f",
"unit": "frm1",
"area": "FRM",
"name": "Bernoulli-Gesamtverlust und Diversifikation unabhängiger Kredite",
"tex": "\\sigma_{\\text{Portf}}=\\sigma_{\\text{Einzel}}\\sqrt{n}\\quad(\\text{bei Unabhängigkeit, absolut})",
"vars": [
[
"n",
"Anzahl unabhängiger gleicher Kredite"
]
],
"example": "Einzelkredit-UL 2,0 Mio., $n=16$: Portfolio-UL $=8{,}0$ Mio. (pro Kredit nur $0{,}50$ Mio.).",
"cards": [
"c_32e08e4e52",
"c_355f066510",
"c_5fec34b8c0",
"c_ded8129d44"
]
},
{
"id": "f10260527",
"unit": "frm1",
"area": "FRM",
"name": "EAD mit Kreditkonversionsfaktor",
"tex": "EAD = \\text{gezogen} + CCF\\cdot\\text{ungezogen}",
"vars": [
[
"EAD",
"Forderung bei Ausfall"
],
[
"CCF",
"Kreditkonversionsfaktor: erwarteter Ziehungsanteil der offenen Linie"
]
],
"example": "Linie 10 Mio., 6 gezogen, CCF 75 %: $EAD=6+0{,}75\\cdot4=9{,}0$ Mio. CCF: erwarteter Ziehungsanteil der offenen Linie bis zum Ausfall",
"cards": [
"c_5e7c650984",
"c_5fec34b8c0",
"c_0fcf83089b",
"c_848796bdb3"
]
},
{
"id": "f3b8dfc52",
"unit": "frm2",
"area": "FRM",
"name": "Wert des Hedgings: Varianz nach Hedge",
"tex": "\\sigma^2_{H}=\\sigma_S^2+h^2\\sigma_F^2-2h\\rho\\,\\sigma_S\\sigma_F",
"vars": [
[
"\\sigma_S,\\sigma_F",
"Volatilität von Position und Hedge-Instrument"
],
[
"h",
"Hedge-Ratio"
],
[
"\\rho",
"Korrelation"
]
],
"example": "$\\sigma_S=20\\,\\%$, $\\sigma_F=25\\,\\%$, $\\rho=0{,}9$, $h=1$: $\\sigma_H^2=0{,}0125$, also $\\sigma_H=11{,}18\\,\\%$ statt 20\\,\\%.",
"cards": [
"c_2c5b122a5d",
"c_8101d4d818",
"c_b7c5d533a2",
"c_b82a31e01b"
]
},
{
"id": "f62aa3a65",
"unit": "frm4",
"area": "FRM",
"name": "Tranchenverlust",
"tex": "L_{\\text{Tranche}} = \\frac{\\min(\\max(L-A,0),\\,D-A)}{D-A}",
"vars": [
[
"A, D",
"Attachment- und Detachment-Punkt"
],
[
"L",
"Verlust des Pools in % des Pools"
]
],
"example": "Pool verliert 9 %, Tranche 5–15 %: $L_T=40\\%$ des Tranchennominals A Attachment, D Detachment, L Poolverlust (in % des Pools)",
"cards": [
"c_b4485b6819",
"c_85102e09d4",
"c_9a0cb3fdfa",
"c_dc4b766dac"
]
},
{
"id": "f4a1b07cf",
"unit": "frm5",
"area": "FRM",
"name": "CAPM / Wertpapiermarktlinie",
"tex": "E(R_i)=r_f+\\beta_i\\,[E(R_m)-r_f]",
"vars": [
[
"r_f",
"risikofreier Zins"
],
[
"\\beta_i",
"Marktsensitivität"
],
[
"E(R_m)-r_f",
"Marktrisikoprämie"
]
],
"example": "$r_f=3\\,\\%$, $E(R_m)=8\\,\\%$, $\\beta=1{,}2$: $E(R)=3\\,\\%+1{,}2\\cdot5\\,\\%=9{,}0\\,\\%$.",
"cards": [
"c_4f87297df5",
"c_5142a23ee3",
"c_cc54febf7b",
"c_bf7e2c9d42"
]
},
{
"id": "ff03b60f7",
"unit": "frm5",
"area": "FRM",
"name": "Beta",
"tex": "\\beta_i=\\frac{\\mathrm{Cov}(R_i,R_m)}{\\sigma_m^2}=\\rho_{i,m}\\frac{\\sigma_i}{\\sigma_m}",
"vars": [
[
"\\mathrm{Cov}(R_i,R_m)",
"Kovarianz mit dem Markt"
],
[
"\\sigma_m^2",
"Marktvarianz"
],
[
"\\rho_{i,m}",
"Korrelation"
]
],
"example": "$\\rho=0{,}8$, $\\sigma_i=30\\,\\%$, $\\sigma_m=20\\,\\%$: $\\beta=1{,}20$.",
"cards": [
"c_41b8ef0c72",
"c_db6d71efbc",
"c_30df3c3b72",
"c_1bd4e34da2"
]
},
{
"id": "fdb83b1a6",
"unit": "frm5",
"area": "FRM",
"name": "Portfoliovarianz (zwei Anlagen)",
"tex": "\\sigma_p^2=w_1^2\\sigma_1^2+w_2^2\\sigma_2^2+2w_1w_2\\rho_{12}\\sigma_1\\sigma_2",
"vars": [
[
"w_i",
"Gewichte (Summe 1)"
],
[
"\\sigma_i",
"Volatilitäten"
],
[
"\\rho_{12}",
"Korrelation"
]
],
"example": "$w=50\\,\\%$ je Anlage, $\\sigma_1=20\\,\\%$, $\\sigma_2=10\\,\\%$, $\\rho=0{,}3$: $\\sigma_p^2=0{,}01550$, $\\sigma_p=12{,}45\\,\\%$.",
"cards": [
"c_b0eb70bbb1",
"c_32e08e4e52",
"c_355f066510",
"c_5fec34b8c0"
]
},
{
"id": "f6f8b6add",
"unit": "frm5",
"area": "FRM",
"name": "Minimum-Varianz-Gewicht (zwei Anlagen)",
"tex": "w_1^*=\\frac{\\sigma_2^2-\\rho\\sigma_1\\sigma_2}{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}",
"vars": [
[
"w_1^*",
"Anteil in Anlage 1 mit minimaler Varianz"
],
[
"\\sigma_1,\\sigma_2,\\rho",
"Volatilitäten und Korrelation"
]
],
"example": "$\\sigma_1=25\\,\\%$, $\\sigma_2=10\\,\\%$, $\\rho=0{,}2$: $w_1^*=8{,}0\\,\\%$.",
"cards": [
"c_6d4b041cc2"
]
},
{
"id": "fa61a5335",
"unit": "frm5",
"area": "FRM",
"name": "Sharpe Ratio",
"tex": "SR=\\frac{R_p-r_f}{\\sigma_p}",
"vars": [
[
"R_p",
"Portfoliorendite"
],
[
"r_f",
"risikofreier Zins"
],
[
"\\sigma_p",
"Volatilität (Gesamtrisiko)"
]
],
"example": "$R_p=10\\,\\%$, $r_f=2\\,\\%$, $\\sigma_p=16\\,\\%$: $SR=0{,}50$.",
"cards": [
"c_2605b3eae6",
"c_3a01891753"
]
},
{
"id": "f510b3b09",
"unit": "frm5",
"area": "FRM",
"name": "Kapitalmarktlinie (CML)",
"tex": "E[R_P] = r_f + \\frac{E[R_M]-r_f}{\\sigma_M}\\,\\sigma_P",
"vars": [
[
"\\sigma_P",
"Volatilität des effizienten Portfolios"
],
[
"\\frac{E[R_M]-r_f}{\\sigma_M}",
"Sharpe Ratio des Marktportfolios"
]
],
"example": "$r_f=2\\%$, $E[R_M]=8\\%$, $\\sigma_M=15\\%$, $\\sigma_P=10\\%$: $E[R_P]=6{,}0\\%$ Nur für effiziente Portfolios (rf + Marktportfolio); Steigung = Sharpe Ratio des Marktes",
"cards": [
"c_3a01891753",
"c_6fd131e3c0",
"c_1bd4e34da2"
]
},
{
"id": "f3ea7db8a",
"unit": "frm5",
"area": "FRM",
"name": "Gesamtrisiko-Zerlegung",
"tex": "\\sigma_i^2 = \\beta_i^2\\sigma_M^2 + \\sigma_{\\varepsilon}^2",
"vars": [
[
"\\beta_i^2\\sigma_M^2",
"systematisches Risiko"
],
[
"\\sigma_\\varepsilon^2",
"idiosynkratisches (diversifizierbares) Risiko"
]
],
"example": "$\\sigma_i=30\\%$, $\\beta=1{,}2$, $\\sigma_M=15\\%$: idiosynkratisch $\\sigma_\\varepsilon=24{,}00\\%$ Systematisches + idiosynkratisches Risiko; $R^2=\\beta^2\\sigma_M^2/\\sigma_i^2$",
"cards": [
"c_d69c1c7802",
"c_355f066510",
"c_1bd4e34da2",
"c_17b57ce583"
]
},
{
"id": "f2db8e347",
"unit": "frm5",
"area": "FRM",
"name": "Hamada (Beta und Verschuldung)",
"tex": "\\beta_L = \\beta_U\\,[1+(1-t)\\,D/E]",
"vars": [
[
"\\beta_U",
"unverschuldetes (Asset-)Beta"
],
[
"t",
"Steuersatz"
],
[
"D/E",
"Verschuldungsgrad"
]
],
"example": "$\\beta_U=0{,}8$, $t=30\\%$, $D/E=1$: $\\beta_L=1{,}36$ Eigenkapital-Beta steigt mit dem Verschuldungsgrad",
"cards": [
"c_41b8ef0c72",
"c_db6d71efbc",
"c_30df3c3b72",
"c_1bd4e34da2"
]
},
{
"id": "f87a53773",
"unit": "frm6",
"area": "FRM",
"name": "APT (Mehrfaktormodell)",
"tex": "E(R_i)=r_f+\\sum_{k}\\beta_{i,k}\\,\\lambda_k",
"vars": [
[
"\\beta_{i,k}",
"Sensitivität auf Faktor $k$"
],
[
"\\lambda_k",
"Risikoprämie von Faktor $k$"
]
],
"example": "$r_f=3\\,\\%$, $\\beta_1=1{,}2$, $\\lambda_1=5\\,\\%$, $\\beta_2=0{,}4$, $\\lambda_2=2\\,\\%$: $E(R)=9{,}8\\,\\%$.",
"cards": [
"c_edbd83fb97",
"c_64778bdea3",
"c_bf7e2c9d42"
]
},
{
"id": "fbc3dd0e4",
"unit": "frm6",
"area": "FRM",
"name": "Fama-French-Dreifaktormodell",
"tex": "R_i-r_f=\\alpha+\\beta_M(R_M-r_f)+\\beta_{S}\\,SMB+\\beta_{V}\\,HML+\\varepsilon",
"vars": [
[
"SMB",
"Small minus Big (Größenprämie)"
],
[
"HML",
"High minus Low (Value-Prämie)"
],
[
"\\varepsilon",
"Residuum"
]
],
"example": "$\\beta_M=1{,}0$, $\\beta_S=0{,}3$, $\\beta_V=0{,}2$; Marktprämie 6\\,\\%, SMB 2\\,\\%, HML 3\\,\\%: erwartete Überrendite $=7{,}2\\,\\%$.",
"cards": [
"c_17b57ce583",
"c_91c1cd1f71",
"c_91101f4295"
]
},
{
"id": "f6c3c59be",
"unit": "frm7",
"area": "FRM",
"name": "Treynor Ratio",
"tex": "T=\\frac{R_p-r_f}{\\beta_p}",
"vars": [
[
"\\beta_p",
"systematisches Risiko des Portfolios"
]
],
"example": "$R_p=10\\,\\%$, $r_f=2\\,\\%$, $\\beta=1{,}25$: $T=6{,}40\\,\\%$.",
"cards": [
"c_3e018ed96d",
"c_698b4c30b1",
"c_b7069de4a3"
]
},
{
"id": "f50200cbd",
"unit": "frm7",
"area": "FRM",
"name": "Jensens Alpha",
"tex": "\\alpha_p=R_p-\\left[r_f+\\beta_p(R_m-r_f)\\right]",
"vars": [
[
"R_p,R_m",
"Rendite von Portfolio und Markt"
],
[
"\\beta_p",
"Beta des Portfolios"
]
],
"example": "$R_p=12\\,\\%$, $r_f=2\\,\\%$, $R_m=9\\,\\%$, $\\beta=1{,}1$: $\\alpha=2{,}30\\,\\%$.",
"cards": [
"c_47ec99f022",
"c_e052790f0a"
]
},
{
"id": "fd3d20ac3",
"unit": "frm7",
"area": "FRM",
"name": "Information Ratio und Tracking Error",
"tex": "IR=\\frac{R_p-R_b}{TE},\\qquad TE=\\sigma(R_p-R_b)",
"vars": [
[
"R_p-R_b",
"aktive Rendite gegenüber der Benchmark"
],
[
"TE",
"Tracking Error (Std.-Abw. der aktiven Rendite)"
]
],
"example": "Aktive Rendite 2\\,\\%, TE 4\\,\\%: $IR=0{,}50$.",
"cards": [
"c_1b8b7ce703",
"c_564b1932e2"
]
},
{
"id": "f38ef70d1",
"unit": "frm7",
"area": "FRM",
"name": "M²-Maß (Modigliani)",
"tex": "M^2=r_f+SR_p\\cdot\\sigma_m-R_m",
"vars": [
[
"SR_p",
"Sharpe Ratio des Portfolios"
],
[
"\\sigma_m",
"Marktvolatilität"
],
[
"R_m",
"Marktrendite"
]
],
"example": "$r_f=2\\,\\%$, $SR_p=0{,}6$, $\\sigma_m=15\\,\\%$, $R_m=8\\,\\%$: $M^2=3{,}0\\,\\%$.",
"cards": [
"c_c8e0a594ce",
"c_1d76abf545",
"c_b7c5d533a2"
]
},
{
"id": "fcd41ba62",
"unit": "frm7",
"area": "FRM",
"name": "RAROC",
"tex": "RAROC=\\frac{\\text{Ertrag}-\\text{Kosten}-EL}{\\text{ökonomisches Kapital}}",
"vars": [
[
"EL",
"erwarteter Verlust"
],
[
"\\text{ökon. Kapital}",
"Kapital, das den unerwarteten Verlust deckt"
]
],
"example": "Ertrag 120, Kosten 70, EL 10, Kapital 200 (Mio.): $RAROC=20{,}0\\,\\%$.",
"cards": [
"c_54d80bce56"
]
},
{
"id": "f24023aaa",
"unit": "frm7",
"area": "FRM",
"name": "Sortino Ratio",
"tex": "S = \\frac{E[R_P]-MAR}{\\sqrt{\\tfrac1n\\sum \\min(0,R_t-MAR)^2}}",
"vars": [
[
"MAR",
"Mindestrendite (Minimum Acceptable Return)"
],
[
"\\sigma_{\\text{down}}",
"Downside Deviation"
]
],
"example": "Renditen 5; −3; 8; −1; 6 %, MAR 0: Mittel 3,0 %, Downside-Dev. 1,414 % → $S=2{,}121$ Nur Abweichungen unter der Mindestrendite (MAR) zählen",
"cards": [
"c_f2c1ba4b8a"
]
},
{
"id": "fb96de3a0",
"unit": "qa1",
"area": "QA",
"name": "Satz von Bayes",
"tex": "P(A\\mid B)=\\frac{P(B\\mid A)\\,P(A)}{P(B\\mid A)P(A)+P(B\\mid \\bar A)P(\\bar A)}",
"vars": [
[
"P(A)",
"Ausgangswahrscheinlichkeit (Prior)"
],
[
"P(B\\mid A)",
"Trefferquote"
],
[
"P(B\\mid\\bar A)",
"Fehlalarmquote"
]
],
"example": "Ausfallquote 2\\,\\%, Treffer 90\\,\\%, Fehlalarm 5\\,\\%: $P=26{,}9\\,\\%$.",
"cards": [
"c_3169f6bd2f",
"c_571e16913d"
]
},
{
"id": "f67446121",
"unit": "qa1",
"area": "QA",
"name": "Additions- und Multiplikationsregel",
"tex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B),\\qquad P(A\\cap B)=P(A\\mid B)P(B)",
"vars": [
[
"P(A\\cap B)",
"gemeinsame Wahrscheinlichkeit"
]
],
"example": "$P(A)=0{,}3$, $P(B)=0{,}4$, unabhängig: $P(A\\cup B)=0{,}58$.",
"cards": [
"c_8032521cd4",
"c_9a3b1b167a",
"c_41337276d9",
"c_97d12d9c78"
]
},
{
"id": "f3b3fee3a",
"unit": "qa2",
"area": "QA",
"name": "Erwartungswert und Varianz",
"tex": "E(X)=\\sum x_i p_i,\\qquad \\mathrm{Var}(X)=E(X^2)-[E(X)]^2",
"vars": [
[
"p_i",
"Wahrscheinlichkeit von $x_i$"
]
],
"example": "Werte 0 / 10 / 20 mit $p=0{,}5\\,/\\,0{,}3\\,/\\,0{,}2$: $E=7$, $Var=61$.",
"cards": [
"c_4a4067fdc5",
"c_947b96a5b9",
"c_db9d3344fb",
"c_1bab850803"
]
},
{
"id": "fe9cab8d7",
"unit": "qa2",
"area": "QA",
"name": "Schiefe und Kurtosis",
"tex": "\\text{Schiefe}=\\frac{E[(X-\\mu)^3]}{\\sigma^3},\\qquad \\text{Kurtosis}=\\frac{E[(X-\\mu)^4]}{\\sigma^4}",
"vars": [
[
"\\mu,\\sigma",
"Mittelwert und Standardabweichung"
]
],
"example": "Normalverteilung: Schiefe $0$, Kurtosis $3$ (Excess-Kurtosis $=$ Kurtosis $-3$). Fat Tails: Kurtosis $>3$.",
"cards": [
"c_0cbf398bd1",
"c_7027ced302",
"c_70a4b2fd47",
"c_71794009d8"
]
},
{
"id": "f37977de7",
"unit": "qa2",
"area": "QA",
"name": "Lineare Transformation",
"tex": "E(aX+b)=aE(X)+b,\\qquad \\mathrm{Var}(aX+b)=a^2\\mathrm{Var}(X)",
"vars": [
[
"a,b",
"Konstanten"
]
],
"example": "$E(X)=4$, $\\sigma=3$; $Y=2X-1$: $E(Y)=7$, $\\sigma_Y=6$.",
"cards": [
"c_a6ec15aa84",
"c_4fd6cedd04",
"c_466985f61d"
]
},
{
"id": "f6e4b460c",
"unit": "qa3",
"area": "QA",
"name": "Normalverteilung: Standardisierung",
"tex": "Z=\\frac{X-\\mu}{\\sigma}\\sim N(0,1)",
"vars": [
[
"\\mu,\\sigma",
"Parameter der Normalverteilung"
]
],
"example": "$X\\sim N(8\\,\\%,\\,20\\,\\%)$: $P(X<-25\\,\\%)=\\Phi(−1{,}650)=4{,}95\\,\\%$.",
"cards": [
"c_9fa581ff8f",
"c_0d33bc2208",
"c_18346c9ab5",
"c_ffb85f19ee"
]
},
{
"id": "f74691263",
"unit": "qa3",
"area": "QA",
"name": "Binomialverteilung",
"tex": "P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k},\\quad E=np,\\ \\mathrm{Var}=np(1-p)",
"vars": [
[
"n",
"Versuche"
],
[
"p",
"Erfolgswahrscheinlichkeit"
],
[
"k",
"Anzahl Erfolge"
]
],
"example": "$n=10$, $p=5\\,\\%$, $k=1$: $P=31{,}51\\,\\%$.",
"cards": [
"c_a3a559a382",
"c_db9d3344fb"
]
},
{
"id": "f9a2a96aa",
"unit": "qa3",
"area": "QA",
"name": "Poisson-Verteilung",
"tex": "P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!},\\quad E=\\mathrm{Var}=\\lambda",
"vars": [
[
"\\lambda",
"erwartete Anzahl Ereignisse je Zeiteinheit"
]
],
"example": "$\\lambda=2$, $k=3$: $P=18{,}04\\,\\%$.",
"cards": [
"c_947b96a5b9",
"c_c1bc8f4ba2"
]
},
{
"id": "f9ffdc84d",
"unit": "qa3",
"area": "QA",
"name": "Lognormalverteilung",
"tex": "E(S_T)=S_0\\,e^{\\mu T},\\qquad \\ln S_T\\sim N\\!\\left(\\ln S_0+(\\mu-\\tfrac12\\sigma^2)T,\\ \\sigma^2T\\right)",
"vars": [
[
"\\mu,\\sigma",
"Drift und Volatilität"
],
[
"T",
"Horizont in Jahren"
]
],
"example": "$S_0=100$, $\\mu=8\\,\\%$, $T=2$: $E(S_T)=117{,}35$.",
"cards": [
"c_0d33bc2208",
"c_ffb85f19ee"
]
},
{
"id": "fb60dfff1",
"unit": "qa3",
"area": "QA",
"name": "Student-t / Freiheitsgrade",
"tex": "t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}\\sim t_{n-1}",
"vars": [
[
"s",
"Stichproben-Standardabweichung"
],
[
"n-1",
"Freiheitsgrade"
]
],
"example": "$\\bar x=1{,}2$, $\\mu_0=0$, $s=4$, $n=64$: $t=2{,}40$ (kritisch bei 63 FG ca. $2{,}0$).",
"cards": [
"c_0daacd9e21",
"c_9cd7170b93",
"c_fb4e3e2672",
"c_6c05360d68"
]
},
{
"id": "f4847dccb",
"unit": "qa4",
"area": "QA",
"name": "Kovarianz und Korrelation",
"tex": "\\rho_{XY}=\\frac{\\mathrm{Cov}(X,Y)}{\\sigma_X\\sigma_Y}",
"vars": [
[
"\\mathrm{Cov}(X,Y)",
"gemeinsame Streuung"
],
[
"\\sigma_X,\\sigma_Y",
"Standardabweichungen"
]
],
"example": "$\\mathrm{Cov}=0{,}012$, $\\sigma_X=20\\,\\%$, $\\sigma_Y=10\\,\\%$: $\\rho=0{,}60$.",
"cards": [
"c_4fd6cedd04",
"c_835827a89d",
"c_87d061fbe4",
"c_9a3b1b167a"
]
},
{
"id": "f412d70a5",
"unit": "qa4",
"area": "QA",
"name": "Varianz einer Summe",
"tex": "\\mathrm{Var}(aX+bY)=a^2\\sigma_X^2+b^2\\sigma_Y^2+2ab\\,\\mathrm{Cov}(X,Y)",
"vars": [
[
"a,b",
"Gewichte"
]
],
"example": "$a=b=1$, $\\sigma_X=3$, $\\sigma_Y=4$, $\\rho=0$: $\\mathrm{Var}=25$, $\\sigma=5$.",
"cards": [
"c_b8229265a7",
"c_1bab850803",
"c_4fd6cedd04",
"c_ac900db103"
]
},
{
"id": "f07eeb970",
"unit": "qa4",
"area": "QA",
"name": "Bedingter Erwartungswert (bivariat normal)",
"tex": "E(Y\\mid X=x)=\\mu_Y+\\rho\\frac{\\sigma_Y}{\\sigma_X}(x-\\mu_X)",
"vars": [
[
"\\mu_X,\\mu_Y",
"Erwartungswerte"
],
[
"\\rho",
"Korrelation"
]
],
"example": "$\\mu_X=\\mu_Y=0$, $\\rho=0{,}5$, $\\sigma_Y/\\sigma_X=2$, $x=3$: $E(Y\\mid x)=3{,}0$.",
"cards": [
"c_4806648ca4",
"c_f5650458bb",
"c_8032521cd4"
]
},
{
"id": "faf90f4e9",
"unit": "qa5",
"area": "QA",
"name": "Zentraler Grenzwertsatz / Standardfehler",
"tex": "\\bar X\\approx N\\!\\left(\\mu,\\frac{\\sigma^2}{n}\\right),\\qquad SE=\\frac{\\sigma}{\\sqrt n}",
"vars": [
[
"n",
"Stichprobenumfang"
],
[
"\\sigma",
"Standardabweichung der Grundgesamtheit"
]
],
"example": "$\\sigma=20\\,\\%$, $n=100$: $SE=2\\,\\%$.",
"cards": [
"c_03129ec321",
"c_6e7365e770",
"c_b2f96f0b8c",
"c_32a2be4b52"
]
},
{
"id": "f8b980d22",
"unit": "qa5",
"area": "QA",
"name": "Konfidenzintervall für den Mittelwert",
"tex": "\\bar x\\pm z_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt n}",
"vars": [
[
"z_{1-\\alpha/2}",
"Quantil der Standardnormalverteilung (1,96 bei 95 %)"
]
],
"example": "$\\bar x=6\\,\\%$, $\\sigma=20\\,\\%$, $n=100$, 95 %: $[2{,}08\\,\\%;\\ 9{,}92\\,\\%]$.",
"cards": [
"c_5b1b7b8efc",
"c_a488143197",
"c_2fa607d12e"
]
},
{
"id": "fde67e967",
"unit": "qa5",
"area": "QA",
"name": "Hypothesentest für den Mittelwert",
"tex": "z\\ \\text{bzw.}\\ t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}",
"vars": [
[
"\\mu_0",
"Wert unter $H_0$"
]
],
"example": "$\\bar x=0{,}9\\,\\%$, $\\mu_0=0$, $s=4\\,\\%$, $n=100$: $t=2{,}250$ → $|t|>1{,}96$, $H_0$ wird bei 5 % abgelehnt.",
"cards": [
"c_884666bf83",
"c_aa3dd4925e"
]
},
{
"id": "f6c4235b3",
"unit": "qa5",
"area": "QA",
"name": "χ²-Test auf Varianz",
"tex": "\\chi^2=\\frac{(n-1)s^2}{\\sigma_0^2}",
"vars": [
[
"s^2",
"Stichprobenvarianz"
],
[
"\\sigma_0^2",
"Varianz unter der Nullhypothese"
],
[
"n-1",
"Freiheitsgrade"
]
],
"example": "$n=25$, $s=2{,}4$, $\\sigma_0=2$: $\\chi^2=34{,}56$ $n-1$ Freiheitsgrade",
"cards": [
"c_b1a1dc63b8",
"c_fb4e3e2672",
"c_1bab850803",
"c_4a4067fdc5"
]
},
{
"id": "fb0cc2e20",
"unit": "qa6",
"area": "QA",
"name": "OLS-Steigung und Achsenabschnitt",
"tex": "\\hat\\beta_1=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}=\\frac{\\mathrm{Cov}(x,y)}{\\mathrm{Var}(x)},\\qquad \\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x",
"vars": [
[
"\\bar x,\\bar y",
"Mittelwerte"
]
],
"example": "$x=1,2,3,4,5$; $y=2{,}1;\\,3{,}9;\\,6{,}2;\\,7{,}8;\\,10{,}0$: $\\hat\\beta_1=1{,}97$.",
"cards": [
"c_bff5113bbb",
"c_c9908a20f6",
"c_64cbf83b53",
"c_6c05360d68"
]
},
{
"id": "fc48bb758",
"unit": "qa6",
"area": "QA",
"name": "R² und Standardfehler der Regression",
"tex": "R^2=1-\\frac{SSR}{TSS}=\\frac{ESS}{TSS},\\qquad SER=\\sqrt{\\frac{SSR}{n-2}}",
"vars": [
[
"SSR",
"Summe der Residuenquadrate"
],
[
"TSS",
"Gesamtsumme der Quadrate"
],
[
"ESS",
"erklärte Summe der Quadrate"
]
],
"example": "$TSS=200$, $SSR=50$: $R^2=0{,}75$.",
"cards": [
"c_0fb20c9738",
"c_64cbf83b53"
]
},
{
"id": "ff95f93b2",
"unit": "qa6",
"area": "QA",
"name": "t-Statistik eines Regressionskoeffizienten",
"tex": "t=\\frac{\\hat\\beta_1-\\beta_{1,0}}{SE(\\hat\\beta_1)}",
"vars": [
[
"SE(\\hat\\beta_1)",
"Standardfehler des Koeffizienten"
]
],
"example": "$\\hat\\beta_1=0{,}8$, $SE=0{,}3$: $t=2{,}67$ → signifikant bei 5 % (bei vielen FG).",
"cards": [
"c_39efb81bb2",
"c_7369276896",
"c_aa250f76ef",
"c_884666bf83"
]
},
{
"id": "f67371fc1",
"unit": "qa7",
"area": "QA",
"name": "Adjustiertes R² und F-Test",
"tex": "\\bar R^2=1-(1-R^2)\\frac{n-1}{n-k-1},\\qquad F=\\frac{ESS/k}{SSR/(n-k-1)}",
"vars": [
[
"k",
"Anzahl Regressoren"
],
[
"n",
"Beobachtungen"
]
],
"example": "$R^2=0{,}60$, $n=50$, $k=4$: $\\bar R^2=0{,}5644$.",
"cards": [
"c_39efb81bb2",
"c_c994e1f99c",
"c_2e56bc49c2"
]
},
{
"id": "f6ee38786",
"unit": "qa7",
"area": "QA",
"name": "Variance Inflation Factor (Multikollinearität)",
"tex": "VIF_j=\\frac{1}{1-R_j^2}",
"vars": [
[
"R_j^2",
"R² der Regression von $x_j$ auf die übrigen Regressoren"
]
],
"example": "$R_j^2=0{,}9$: $VIF=10$ (Faustregel: $>10$ problematisch).",
"cards": [
"c_da24c19998",
"c_5169092f45",
"c_8115cbde77"
]
},
{
"id": "fcbe08c4b",
"unit": "qa7",
"area": "QA",
"name": "Durbin-Watson (Autokorrelation)",
"tex": "DW=\\frac{\\sum_{t=2}^{T}(e_t-e_{t-1})^2}{\\sum e_t^2}\\approx 2(1-\\hat\\rho)",
"vars": [
[
"e_t",
"Residuen"
],
[
"\\hat\\rho",
"Autokorrelation 1. Ordnung der Residuen"
]
],
"example": "$\\hat\\rho=0{,}4$: $DW\\approx1{,}2$ (positive Autokorrelation).",
"cards": [
"c_2b1eb2f3ba",
"c_3c24047311",
"c_89ebb3c51a",
"c_d63b15b5cd"
]
},
{
"id": "f32546b79",
"unit": "qa8",
"area": "QA",
"name": "AR(1)-Prozess",
"tex": "y_t=c+\\phi\\,y_{t-1}+\\varepsilon_t,\\quad \\mu=\\frac{c}{1-\\phi},\\quad \\mathrm{Var}(y)=\\frac{\\sigma^2}{1-\\phi^2}",
"vars": [
[
"\\phi",
"Autoregressiver Koeffizient ($|\\phi|<1$ für Stationarität)"
],
[
"c",
"Konstante"
]
],
"example": "$c=1$, $\\phi=0{,}5$, $\\sigma^2=1$: $\\mu=2$, $\\mathrm{Var}=1{,}333$.",
"cards": [
"c_46bb241b66",
"c_0fb1efc5e0",
"c_af80611013",
"c_bd9ff885a3"
]
},
{
"id": "f506b0a4e",
"unit": "qa8",
"area": "QA",
"name": "Autokorrelation AR(1) und Prognose",
"tex": "\\rho_k=\\phi^k,\\qquad \\hat y_{t+h}-\\mu=\\phi^h\\,(y_t-\\mu)",
"vars": [
[
"k,h",
"Verzögerung bzw. Prognosehorizont"
]
],
"example": "$\\phi=0{,}8$: $\\rho_3=0{,}512$; $y_t-\\mu=2$: Prognose in 2 Schritten $=1{,}28$ über $\\mu$.",
"cards": [
"c_0fb1efc5e0",
"c_46bb241b66",
"c_a474bc3125",
"c_727df62360"
]
},
{
"id": "f8e30e929",
"unit": "qa8",
"area": "QA",
"name": "MA(1)-Prozess",
"tex": "y_t=\\mu+\\varepsilon_t+\\theta\\,\\varepsilon_{t-1},\\quad \\rho_1=\\frac{\\theta}{1+\\theta^2},\\ \\rho_{k\\ge2}=0",
"vars": [
[
"\\theta",
"MA-Koeffizient"
]
],
"example": "$\\theta=0{,}5$: $\\rho_1=0{,}40$.",
"cards": [
"c_a474bc3125"
]
},
{
"id": "f80adf86e",
"unit": "qa8",
"area": "QA",
"name": "Informationskriterien",
"tex": "AIC=n\\ln\\frac{RSS}{n}+2k,\\quad BIC=n\\ln\\frac{RSS}{n}+k\\ln n",
"vars": [
[
"RSS",
"Residuenquadratsumme"
],
[
"k",
"Zahl der Parameter"
],
[
"n",
"Zahl der Beobachtungen"
]
],
"example": "$n=100$, RSS 50, $k=3$: $BIC=−55{,}50$ Kleiner ist besser; BIC bestraft Parameter stärker (ab n ≥ 8)",
"cards": [
"c_fa88366746"
]
},
{
"id": "f3f905ef1",
"unit": "qa9",
"area": "QA",
"name": "Stetige und einfache Rendite",
"tex": "r_{\\text{stetig}}=\\ln\\frac{P_t}{P_{t-1}},\\qquad R_{\\text{einfach}}=\\frac{P_t}{P_{t-1}}-1",
"vars": [
[
"P_t",
"Preis zum Zeitpunkt $t$"
]
],
"example": "$P_{t-1}=100$, $P_t=110$: $R=10{,}0\\,\\%$, $r=9{,}531\\,\\%$.",
"cards": [
"c_061440f8b1",
"c_5683a3721c",
"c_c97bd9d435",
"c_d301f7eeda"
]
},
{
"id": "f9681eb94",
"unit": "qa9",
"area": "QA",
"name": "Zeitwurzelgesetz der Volatilität",
"tex": "\\sigma_{T}=\\sigma_{1}\\sqrt{T}",
"vars": [
[
"\\sigma_1",
"Volatilität pro Periode"
],
[
"T",
"Anzahl Perioden (i.i.d.)"
]
],
"example": "Tagesvolatilität 1{,}0\\,\\%, 250 Handelstage: $\\sigma_{Jahr}=15{,}81\\,\\%$.",
"cards": [
"c_c97bd9d435"
]
},
{
"id": "f513ff34d",
"unit": "qa9",
"area": "QA",
"name": "EWMA-Volatilität",
"tex": "\\sigma_n^2=\\lambda\\,\\sigma_{n-1}^2+(1-\\lambda)\\,r_{n-1}^2",
"vars": [
[
"\\lambda",
"Zerfallsfaktor (RiskMetrics: 0,94)"
],
[
"r_{n-1}",
"letzte Rendite"
]
],
"example": "$\\lambda=0{,}94$, $\\sigma_{n-1}=1{,}2\\,\\%$, $r=−2{,}0\\,\\%$: $\\sigma_n=1{,}262\\,\\%$.",
"cards": [
"c_7608de2fe5",
"c_c8fac4df9b",
"c_8dd7c96b5c"
]
},
{
"id": "fd202b5d1",
"unit": "qa9",
"area": "QA",
"name": "GARCH(1,1)",
"tex": "\\sigma_n^2=\\omega+\\alpha\\,r_{n-1}^2+\\beta\\,\\sigma_{n-1}^2,\\qquad V_L=\\frac{\\omega}{1-\\alpha-\\beta}",
"vars": [
[
"\\omega",
"Konstante"
],
[
"\\alpha,\\beta",
"Reaktions- und Persistenzparameter"
],
[
"V_L",
"langfristige Varianz"
]
],
"example": "$\\omega=0{,}000002$, $\\alpha=0{,}08$, $\\beta=0{,}90$: $V_L=0{,}0001$, $\\sigma_L=1{,}0\\,\\%$ pro Tag.",
"cards": [
"c_5b05212fd3",
"c_727df62360",
"c_8dd7c96b5c"
]
},
{
"id": "f2b9e2ba2",
"unit": "qa9",
"area": "QA",
"name": "Kovarianz-Update (EWMA)",
"tex": "\\mathrm{cov}_n=\\lambda\\,\\mathrm{cov}_{n-1}+(1-\\lambda)\\,x_{n-1}y_{n-1}",
"vars": [
[
"x,y",
"Renditen der beiden Faktoren"
]
],
"example": "$\\lambda=0{,}94$, $\\mathrm{cov}_{n-1}=0{,}00005$, $x=1\\,\\%$, $y=2\\,\\%$: $\\mathrm{cov}_n=0{,}000059$.",
"cards": [
"c_7608de2fe5",
"c_c8fac4df9b",
"c_4fd6cedd04",
"c_af80611013"
]
},
{
"id": "fa3b621b3",
"unit": "qa10",
"area": "QA",
"name": "Bootstrap-Standardfehler",
"tex": "SE_{boot}=\\sqrt{\\frac{1}{B-1}\\sum_{b=1}^{B}\\left(\\hat\\theta_b-\\bar{\\hat\\theta}\\right)^2}",
"vars": [
[
"B",
"Anzahl Resamples"
],
[
"\\hat\\theta_b",
"Schätzer im Resample $b$"
]
],
"example": "Resample-Mittelwerte 4, 5, 6: $\\bar{\\hat\\theta}=5$, $SE=1{,}00$.",
"cards": [
"c_a45331fe2b",
"c_da4ca387a5"
]
},
{
"id": "f012be615",
"unit": "qa10",
"area": "QA",
"name": "Monte-Carlo-Standardfehler",
"tex": "SE\\approx\\frac{s}{\\sqrt{M}}",
"vars": [
[
"M",
"Anzahl Simulationen"
],
[
"s",
"Standardabweichung der Simulationsergebnisse"
]
],
"example": "$s=10$, $M=10\\,000$: $SE=0{,}1$; vierfache Genauigkeit braucht 16-mal so viele Läufe.",
"cards": [
"c_c294cc8bcb",
"c_da4ca387a5"
]
},
{
"id": "fe57db90e",
"unit": "fmp1",
"area": "FMP",
"name": "Leverage-Ratio und Eigenkapitalquote",
"tex": "\\text{Leverage}=\\frac{\\text{Aktiva}}{\\text{Eigenkapital}},\\quad R_{EK}=\\text{Leverage}\\cdot R_{A}-(\\text{Leverage}-1)\\cdot r_D",
"vars": [
[
"R_A",
"Rendite auf Aktiva"
],
[
"r_D",
"Fremdkapitalzins"
]
],
"example": "Aktiva 100, EK 5 (Leverage 20), $R_A=3\\,\\%$, $r_D=2\\,\\%$: $R_{EK}=22\\,\\%$.",
"cards": [
"c_1e75b38fac",
"c_ef7f487edd",
"c_31378d2947",
"c_bb2c3b0476"
]
},
{
"id": "f8cc0201a",
"unit": "fmp1",
"area": "FMP",
"name": "Combined und Operating Ratio",
"tex": "CR=\\text{Schadenquote}+\\text{Kostenquote},\\quad OR=CR-\\text{Kapitalanlagequote}",
"vars": [
[
"\\text{Schadenquote}",
"Schäden / Prämien"
],
[
"\\text{Kostenquote}",
"Kosten / Prämien"
],
[
"\\text{Kapitalanlagequote}",
"Kapitalerträge / Prämien"
]
],
"example": "Schaden 70 %, Kosten 28 %, Kapitalanlagen 6 %: $OR=92\\%$ Unter 100 % profitabel",
"cards": [
"c_9b0638cdc3",
"c_12c63a3d4e",
"c_6229b16d34",
"c_bb2c3b0476"
]
},
{
"id": "fdc28f27e",
"unit": "fmp1",
"area": "FMP",
"name": "NAV je Anteil",
"tex": "NAV=\\frac{\\text{Vermögen}-\\text{Verbindlichkeiten}}{\\text{Anteile}}",
"vars": [
[
"\\text{Vermögen}",
"Marktwert der Anlagen"
],
[
"\\text{Anteile}",
"ausgegebene Fondsanteile"
]
],
"example": "820 Mio. Vermögen, 20 Mio. Verbindlichkeiten, 40 Mio. Anteile: $20$ EUR Offene Fonds geben zum NAV aus und nehmen zurück",
"cards": [
"c_99930c1421",
"c_a34050abeb",
"c_1b92c58707"
]
},
{
"id": "fbcd41437",
"unit": "fmp2",
"area": "FMP",
"name": "Initial und Variation Margin",
"tex": "\\text{Variation Margin}_t=Q\\,(F_t-F_{t-1})\\cdot\\text{Multiplikator}",
"vars": [
[
"Q",
"Anzahl Kontrakte"
],
[
"F_t",
"Settlement-Preis"
]
],
"example": "Long 10 Kontrakte, Multiplikator 50 EUR, Future fällt von 4 000 auf 3 980: Variation Margin $=10\\cdot50\\cdot(-20)=-10\\,000$ EUR (Nachschuss).",
"cards": [
"c_1b92c58707",
"c_468705959e",
"c_a7a080fd6b",
"c_a07d6ac0c6"
]
},
{
"id": "fd3c92741",
"unit": "fmp3",
"area": "FMP",
"name": "Minimum-Varianz-Hedge-Ratio",
"tex": "h^*=\\rho\\frac{\\sigma_S}{\\sigma_F},\\qquad N^*=h^*\\frac{Q_A}{Q_F}",
"vars": [
[
"\\sigma_S,\\sigma_F",
"Vol. der Preisänderung von Spot und Future"
],
[
"Q_A,Q_F",
"abzusichernder Betrag bzw. Kontraktgröße"
]
],
"example": "$\\rho=0{,}90$, $\\sigma_S=3\\,\\%$, $\\sigma_F=4\\,\\%$: $h^*=0{,}675$; Position 20 Mio., Kontrakt 250 000: $N^*=54{,}0$.",
"cards": [
"c_dad800c023",
"c_dc9dd1e934",
"c_2c26a2df29"
]
},
{
"id": "f847dc774",
"unit": "fmp3",
"area": "FMP",
"name": "Basisrisiko",
"tex": "\\text{Basis}=S_t-F_t,\\qquad \\text{effektiver Preis}=S_2+F_1-F_2",
"vars": [
[
"S,F",
"Spot- und Futurepreis"
],
[
"1,2",
"Zeitpunkte: Hedge-Beginn, Hedge-Ende"
]
],
"example": "$F_1=100$, $F_2=96$, $S_2=95$: effektiver Preis $=99$ (Basis bei Ende $=-1$).",
"cards": [
"c_edea69a120",
"c_31378d2947",
"c_40ffb1e4f1",
"c_213e704cfc"
]
},
{
"id": "fcb96c158",
"unit": "fmp3",
"area": "FMP",
"name": "Optimale Kontraktzahl",
"tex": "N^*=h^*\\,\\frac{Q_A}{Q_F}\\quad\\text{(Tailing: } N^*=h^*\\tfrac{V_A}{V_F})",
"vars": [
[
"h^*",
"Minimum-Varianz-Hedge-Ratio"
],
[
"Q_A, Q_F",
"abzusichernde Menge, Kontraktgröße"
],
[
"V_A, V_F",
"Positionswert, Futureswert (Tailing)"
]
],
"example": "$h^*=0{,}72$, 2 Mio. Gallonen, Kontrakt 42.000: $N^*=34{,}29$ $Q_A$ abzusichernde Menge, $Q_F$ Kontraktgröße",
"cards": [
"c_dad800c023",
"c_dc9dd1e934",
"c_9b30ab18f9",
"c_2c26a2df29"
]
},
{
"id": "f8ce020e2",
"unit": "fmp3",
"area": "FMP",
"name": "Beta-Anpassung mit Indexfutures",
"tex": "N=(\\beta^*-\\beta)\\,\\frac{P}{F\\cdot m}",
"vars": [
[
"\\beta, \\beta^*",
"aktuelles und Ziel-Beta"
],
[
"P",
"Portfoliowert"
],
[
"F\\cdot m",
"Futurespreis mal Multiplikator"
]
],
"example": "P 50 Mio., $\\beta=1{,}2\\to0{,}5$, F 5.000, m 50: $N=−140$ Negativ ⇒ Futures verkaufen",
"cards": [
"c_9b30ab18f9",
"c_dc9dd1e934"
]
},
{
"id": "f2a13be84",
"unit": "fmp3",
"area": "FMP",
"name": "Basis und effektiver Preis",
"tex": "b=S-F,\\quad \\text{Effektivpreis}=F_1+b_2",
"vars": [
[
"b",
"Basis = Kassa − Futures"
],
[
"F_1",
"Futurespreis beim Abschluss"
],
[
"b_2",
"Basis beim Auflösen"
]
],
"example": "$F_1=80$, im Juli $S_2=74$, $F_2=75{,}2$: Effektivpreis $78{,}80$ Short Hedge: Verkaufspreis $S_2+(F_1-F_2)$",
"cards": [
"c_edea69a120",
"c_40ffb1e4f1",
"c_213e704cfc",
"c_31378d2947"
]
},
{
"id": "f978a8062",
"unit": "fmp4",
"area": "FMP",
"name": "Forwardpreis (Cost of Carry, stetig)",
"tex": "F_0=S_0\\,e^{(r+u-q)T}",
"vars": [
[
"r",
"stetiger Zins"
],
[
"u",
"Lagerkosten (Rate)"
],
[
"q",
"Dividenden-/Convenience-Rendite"
],
[
"T",
"Laufzeit in Jahren"
]
],
"example": "$S_0=100$, $r=4\\,\\%$, $q=1\\,\\%$, $T=1$: $F_0=103{,}05$.",
"cards": [
"c_14b6acc097",
"c_2d76a49dd2",
"c_3399349155",
"c_379c5d4fa4"
]
},
{
"id": "f49504a8e",
"unit": "fmp4",
"area": "FMP",
"name": "Forwardpreis auf Währung (Zinsparität)",
"tex": "F_0=S_0\\,e^{(r_d-r_f)T}\\ \\approx\\ S_0\\frac{1+r_d T}{1+r_f T}",
"vars": [
[
"S_0",
"Kurs in Inlandswährung je Auslandswährung"
],
[
"r_d,r_f",
"Zinsen Inland/Ausland"
]
],
"example": "EURUSD $S_0=1{,}10$, $r_{USD}=5\\,\\%$, $r_{EUR}=3\\,\\%$, $T=1$: $F_0=1{,}1222$ USD je EUR.",
"cards": [
"c_d45d0befcb",
"c_ee52b1cedf",
"c_efb4fdf796",
"c_f05d132c19"
]
},
{
"id": "fb1935524",
"unit": "fmp4",
"area": "FMP",
"name": "Forward mit bekanntem Einkommen",
"tex": "F_0=(S_0-I)\\,e^{rT},\\qquad I=\\sum D_i e^{-r t_i}",
"vars": [
[
"I",
"Barwert der Einkünfte (Dividenden, Kupons) bis $T$"
]
],
"example": "$S_0=100$, Dividende 3 nach 0,5 Jahren, $r=4\\,\\%$, $T=1$: $F_0=101{,}02$.",
"cards": [
"c_379c5d4fa4",
"c_6c437c004b",
"c_cbf144cf35",
"c_efb3c02843"
]
},
{
"id": "ffcda2907",
"unit": "fmp4",
"area": "FMP",
"name": "Wert eines bestehenden Forwards (Long)",
"tex": "f=(F_0-K)\\,e^{-rT}=S_0e^{-qT}-Ke^{-rT}",
"vars": [
[
"K",
"vereinbarter Lieferpreis"
],
[
"F_0",
"aktueller Forwardpreis"
]
],
"example": "$F_0=105$, $K=100$, $r=4\\,\\%$, $T=1$: $f=4{,}80$.",
"cards": [
"c_55ab5a4dd1",
"c_14b6acc097",
"c_2d76a49dd2",
"c_3399349155"
]
},
{
"id": "f491cccf5",
"unit": "fmp4",
"area": "FMP",
"name": "Forward mit Ertragsrendite",
"tex": "F_0=S_0\\,e^{(r-q)T}",
"vars": [
[
"q",
"stetige Dividendenrendite bzw. ausländischer Zins"
],
[
"r",
"stetiger risikofreier Zins"
],
[
"T",
"Laufzeit in Jahren"
]
],
"example": "Index 4.000, $r=4\\%$, $q=1{,}5\\%$, $T=0{,}5$: $F=4.050{,}31$ q: stetige Dividendenrendite bzw. ausländischer Zins",
"cards": [
"c_379c5d4fa4",
"c_14b6acc097",
"c_2d76a49dd2",
"c_3399349155"
]
},
{
"id": "ff6299c7f",
"unit": "fmp4",
"area": "FMP",
"name": "Commodity-Forward",
"tex": "F_0=(S_0+U)\\,e^{(r-y)T}",
"vars": [
[
"U",
"Barwert der Lagerkosten"
],
[
"y",
"Convenience Yield"
],
[
"r",
"stetiger Zins"
]
],
"example": "Gold 1.900, Lagerkosten 5 in 6 Monaten, $r=4\\%$, $y=0$: $F=1.982{,}64$ U Barwert der Lagerkosten, y Convenience Yield",
"cards": [
"c_2d76a49dd2",
"c_3399349155",
"c_101fe93b97",
"c_6a40e19359"
]
},
{
"id": "f2fe504bc",
"unit": "fmp5",
"area": "FMP",
"name": "Zinsumrechnung: diskret ↔ stetig",
"tex": "R_c=m\\ln\\!\\left(1+\\frac{R_m}{m}\\right),\\qquad R_m=m\\left(e^{R_c/m}-1\\right)",
"vars": [
[
"m",
"Verzinsungen pro Jahr"
],
[
"R_c",
"stetiger Zins"
]
],
"example": "$R_m=5\\,\\%$ jährlich: $R_c=4{,}879\\,\\%$; halbjährlich $4{,}939\\,\\%$ ↔ jährlich $5{,}00\\,\\%$.",
"cards": [
"c_a133bd38c3",
"c_c337d75fdf",
"c_3df6fc7f6b",
"c_727c58621f"
]
},
{
"id": "f76e191b9",
"unit": "fmp5",
"area": "FMP",
"name": "Forward Rate (stetig)",
"tex": "R_F=\\frac{R_2T_2-R_1T_1}{T_2-T_1}",
"vars": [
[
"R_1,R_2",
"Zero Rates bis $T_1$ bzw. $T_2$"
]
],
"example": "$R_1=3\\,\\%$ (1 J.), $R_2=3{,}5\\,\\%$ (2 J.): $R_F=4{,}00\\,\\%$.",
"cards": [
"c_3df6fc7f6b",
"c_bfb7c52328"
]
},
{
"id": "f93110959",
"unit": "fmp5",
"area": "FMP",
"name": "FRA-Bewertung",
"tex": "V_{FRA}=L\\,(R_K-R_F)(T_2-T_1)\\,e^{-R_2T_2}",
"vars": [
[
"R_K",
"vereinbarter FRA-Satz"
],
[
"R_F",
"aktuelle Forward Rate"
],
[
"L",
"Nominal"
]
],
"example": "$L=10$ Mio., $R_K=5\\,\\%$, $R_F=4\\,\\%$, 1 Jahr Dauer, $R_2=4\\,\\%$ über 2 Jahre (Empfänger fix): $V=92312$ EUR.",
"cards": [
"c_f683eddc51",
"c_f7605c4e7c",
"c_3c10efbc8a",
"c_3df6fc7f6b"
]
},
{
"id": "f1094e7b4",
"unit": "fmp5",
"area": "FMP",
"name": "Forward-Zins (diskret)",
"tex": "(1+f_{1,2})^{T_2-T_1}=\\frac{(1+r_2)^{T_2}}{(1+r_1)^{T_1}}",
"vars": [
[
"r_1, r_2",
"Kassazinsen für T_1 und T_2"
],
[
"f_{1,2}",
"Terminzins von T_1 bis T_2"
]
],
"example": "$r_1=3\\%$, $r_2=3{,}5\\%$: $f=4{,}002\\%$ Jährliche Verzinsung",
"cards": [
"c_3df6fc7f6b",
"c_cb7ed61a87",
"c_14b6acc097",
"c_16b7e0932c"
]
},
{
"id": "fb772c0f2",
"unit": "fmp6",
"area": "FMP",
"name": "Swap-Rate aus Diskontfaktoren",
"tex": "s=\\frac{1-DF_n}{\\sum_{i=1}^{n}DF_i}",
"vars": [
[
"DF_i",
"Diskontfaktor für Zahlungstermin $i$ (jährliche Zahlungen)"
]
],
"example": "$DF_1=0{,}97$, $DF_2=0{,}94$, $DF_3=0{,}91$: $s=3{,}191\\,\\%$.",
"cards": [
"c_441f889739",
"c_12dce60a1e",
"c_40ffb1e4f1",
"c_52f25bb985"
]
},
{
"id": "f4e61b748",
"unit": "fmp6",
"area": "FMP",
"name": "Swap als Anleihenportfolio",
"tex": "V_{\\text{Swap (zahlt fix)}}=B_{fl}-B_{fix}",
"vars": [
[
"B_{fix}",
"Barwert der Festzinsanleihe"
],
[
"B_{fl}",
"Barwert der variablen Anleihe (= Nominal nach Reset)"
]
],
"example": "$B_{fl}=100$, $B_{fix}=98{,}5$: Wert für den Festzahler $=1{,}5$.",
"cards": [
"c_12dce60a1e",
"c_40ffb1e4f1",
"c_441f889739",
"c_52f25bb985"
]
},
{
"id": "f287d207a",
"unit": "fmp6",
"area": "FMP",
"name": "Eurodollar-/Zinsfuture-Konvexität",
"tex": "R_{\\text{Forward}}=R_{\\text{Future}}-\\tfrac12\\sigma^2T_1T_2",
"vars": [
[
"\\sigma",
"Volatilität der kurzfristigen Zinsänderung"
],
[
"T_1,T_2",
"Beginn und Ende der Zinsperiode"
]
],
"example": "$R_{Fut}=5{,}00\\,\\%$, $\\sigma=1{,}2\\,\\%$, $T_1=4$, $T_2=4{,}25$: Forward $=4{,}8776\\,\\%$.",
"cards": [
"c_050b8208a4",
"c_2c26a2df29",
"c_bfb7c52328",
"c_fc3a0fbe99"
]
},
{
"id": "f2b4b628d",
"unit": "fmp6",
"area": "FMP",
"name": "Duration-basierter Futures-Hedge",
"tex": "N^*=\\frac{P\\,D_P}{V_F\\,D_F}",
"vars": [
[
"P, D_P",
"Portfoliowert und -duration"
],
[
"V_F, D_F",
"Kontraktwert und Duration des CTD"
]
],
"example": "P 20 Mio., $D_P=7$, $V_F=110.000$, $D_F=6{,}5$: $N^*=195{,}8$ $V_F$ Kontraktwert, $D_F$ Duration des CTD",
"cards": [
"c_2c26a2df29",
"c_050b8208a4",
"c_12dce60a1e",
"c_bfb7c52328"
]
},
{
"id": "f17a2104a",
"unit": "fmp6",
"area": "FMP",
"name": "Lieferung beim Bond-Future",
"tex": "\\text{Erhalt}=F_{\\text{quot}}\\cdot CF+AI,\\quad \\text{Kosten}=P_{\\text{quot}}-F_{\\text{quot}}\\cdot CF",
"vars": [
[
"CF",
"Konversionsfaktor"
],
[
"AI",
"Stückzinsen"
],
[
"P_{\\text{quot}}",
"notierter (Clean-)Preis der Anleihe"
]
],
"example": "$F=112$, $CF=1{,}05$, Stückzins 1,2: Erhalt $118{,}80$ CTD = Anleihe mit den niedrigsten Lieferkosten",
"cards": [
"c_6e78eae59a",
"c_c6bbb03cb2"
]
},
{
"id": "f196fbf03",
"unit": "fmp7",
"area": "FMP",
"name": "Put-Call-Parität (Europäisch)",
"tex": "c+Ke^{-rT}=p+S_0e^{-qT}",
"vars": [
[
"c,p",
"Preise von Call und Put"
],
[
"K",
"Strike"
]
],
"example": "$c=8$, $S_0=100$, $K=100$, $r=3\\,\\%$, $T=1$, $q=0$: $p=5{,}045$.",
"cards": [
"c_6c437c004b",
"c_efb3c02843",
"c_0281f8cecd"
]
},
{
"id": "f1ee5d452",
"unit": "fmp7",
"area": "FMP",
"name": "Auszahlungen und Break-even",
"tex": "c_T=\\max(S_T-K,0),\\quad p_T=\\max(K-S_T,0)",
"vars": [
[
"S_T",
"Kurs bei Fälligkeit"
]
],
"example": "Long Call, $K=100$, Prämie 6: Break-even $=106$. Gewinn bei $S_T=120$: $20-6=14$.",
"cards": [
"c_2092258c07",
"c_53e65fecda",
"c_9b8a8afba2",
"c_70c52b7a51"
]
},
{
"id": "f07df9a72",
"unit": "fmp7",
"area": "FMP",
"name": "Obere und untere Schranken (Call)",
"tex": "\\max\\!\\left(S_0e^{-qT}-Ke^{-rT},\\,0\\right)\\le c\\le S_0e^{-qT}",
"vars": [
[
"S_0e^{-qT}",
"dividendenbereinigter Kurs"
]
],
"example": "$S_0=50$, $K=48$, $r=4\\,\\%$, $T=1$: untere Schranke $=3{,}88$.",
"cards": [
"c_59f3b1047a",
"c_d23b5c256c"
]
},
{
"id": "fd0cc9056",
"unit": "fmp7",
"area": "FMP",
"name": "Spread-Auszahlungen",
"tex": "\\text{Bull Call: }\\max(S-K_1,0)-\\max(S-K_2,0)",
"vars": [
[
"K_1 < K_2",
"Basispreise"
],
[
"S",
"Kurs bei Fälligkeit"
]
],
"example": "$K_1=100$ (6), $K_2=110$ (2), $S_T=108$: Gewinn $4$ Gewinn = Auszahlung − Nettoprämie",
"cards": [
"c_9b8a8afba2",
"c_53e65fecda",
"c_70c52b7a51",
"c_75a60d1b2a"
]
},
{
"id": "f8d855e27",
"unit": "fmp8",
"area": "FMP",
"name": "Digitale Option (Cash-or-nothing)",
"tex": "c_{\\text{digital}}=Q\\,e^{-rT}N(d_2)",
"vars": [
[
"Q",
"Auszahlungsbetrag"
],
[
"N(d_2)",
"risikoneutrale Wahrscheinlichkeit $S_T>K$"
]
],
"example": "$Q=100$, $r=3\\,\\%$, $T=1$, $N(d_2)=0{,}55$: Preis $=53{,}37$.",
"cards": [
"c_730a1efc6a"
]
},
{
"id": "f41aba3e9",
"unit": "fmp8",
"area": "FMP",
"name": "Asiatische Option (arithmetischer Durchschnitt)",
"tex": "c_{\\text{Asia}}=e^{-rT}\\,E\\!\\left[\\max(\\bar S-K,0)\\right]",
"vars": [
[
"\\bar S",
"Durchschnittskurs über die Laufzeit"
]
],
"example": "Asiatische Optionen sind billiger als europäische Standardoptionen, weil die Volatilität des Durchschnitts kleiner ist.",
"cards": [
"c_0281f8cecd",
"c_3368765284",
"c_a30f0945be",
"c_c0ca4d53f5"
]
},
{
"id": "f0ff69035",
"unit": "fmp9",
"area": "FMP",
"name": "Bond-Kupon und laufende Rendite",
"tex": "\\text{laufende Rendite}=\\frac{C}{P}",
"vars": [
[
"C",
"Jahreskupon"
],
[
"P",
"aktueller Preis"
]
],
"example": "Kupon 4, Preis 95: $\\frac{4}{95}=4{,}21\\,\\%$.",
"cards": [
"c_252ac3638b"
]
},
{
"id": "f47b86e3a",
"unit": "fmp9",
"area": "FMP",
"name": "Kovarianzzinsparität / Währungsrisiko: Rendite in Heimwährung",
"tex": "1+R_{H}=(1+R_{A})(1+R_{FX})",
"vars": [
[
"R_A",
"Rendite in Auslandswährung"
],
[
"R_{FX}",
"Wechselkursänderung (Auslands- in Heimwährung)"
]
],
"example": "$R_A=8\\,\\%$, Fremdwährung verliert $5\\,\\%$: $R_H=2{,}60\\,\\%$.",
"cards": [
"c_f05d132c19",
"c_99653ea41c"
]
},
{
"id": "f47bf34ed",
"unit": "fmp9",
"area": "FMP",
"name": "Credit Spread und Ausfallwahrscheinlichkeit",
"tex": "s\\approx PD\\cdot LGD,\\qquad PD\\approx\\frac{s}{1-RR}",
"vars": [
[
"s",
"Credit Spread"
],
[
"RR",
"Recovery Rate"
]
],
"example": "$s=180$ bp, $RR=40\\,\\%$: $PD\\approx3{,}00\\,\\%$.",
"cards": [
"c_75a60d1b2a",
"c_f6b1cd65fb",
"c_ca8c40efce",
"c_53e65fecda"
]
},
{
"id": "fa463432d",
"unit": "fmp9",
"area": "FMP",
"name": "Kreuzkurs",
"tex": "\\frac{JPY}{EUR}=\\frac{USD}{EUR}\\cdot\\frac{JPY}{USD}",
"vars": [
[
"\\text{USD/EUR}",
"USD je EUR"
],
[
"\\text{JPY/USD}",
"JPY je USD"
]
],
"example": "EUR/USD 1,09, USD/JPY 150: EUR/JPY $163{,}5$ Einheiten kürzen sich",
"cards": [
"c_f05d132c19",
"c_d45d0befcb",
"c_ee52b1cedf",
"c_efb4fdf796"
]
},
{
"id": "f2dfe09a7",
"unit": "fmp9",
"area": "FMP",
"name": "Stückzinsen",
"tex": "AI=\\frac{c}{m}\\cdot\\frac{\\text{Tage seit Kupon}}{\\text{Tage der Periode}}",
"vars": [
[
"c/m",
"Kupon je Periode"
],
[
"\\text{Tage}",
"nach Zinsmethode (Act/Act, 30/360)"
]
],
"example": "5 % halbjährlich, 60 von 181 Tagen: $AI=0{,}8287$ Act/Act (Staatsanleihen), 30/360 (viele Corporates)",
"cards": [
"c_252ac3638b",
"c_e8589fb7b2"
]
},
{
"id": "f020ad299",
"unit": "fmp9",
"area": "FMP",
"name": "Hazard Rate und Überleben",
"tex": "S(t)=e^{-\\lambda t},\\quad P(t-1<\\tau\\le t)=e^{-\\lambda(t-1)}-e^{-\\lambda t}",
"vars": [
[
"\\lambda",
"konstante Ausfallintensität"
],
[
"S(t)",
"Überlebenswahrscheinlichkeit bis t"
]
],
"example": "$\\lambda=2\\%$: Ausfall im 3. Jahr $1{,}9025\\%$ Konstante Ausfallintensität λ",
"cards": [
"c_d67f087b10",
"c_75a60d1b2a",
"c_f6b1cd65fb",
"c_6229b16d34"
]
},
{
"id": "f56d96d51",
"unit": "fmp10",
"area": "FMP",
"name": "Annuität (Hypothekenrate)",
"tex": "A=L\\,\\frac{c}{1-(1+c)^{-n}}",
"vars": [
[
"L",
"Darlehen"
],
[
"c",
"Periodenzins"
],
[
"n",
"Anzahl Perioden"
]
],
"example": "$L=200\\,000$, $c=0{,}333\\,\\%$ pro Monat, $n=360$: $A=954{,}83$ EUR.",
"cards": [
"c_62243290bd",
"c_2d0d926132"
]
},
{
"id": "f0ea88616",
"unit": "fmp10",
"area": "FMP",
"name": "CPR und SMM (Prepayment)",
"tex": "SMM=1-(1-CPR)^{1/12},\\qquad CPR=1-(1-SMM)^{12}",
"vars": [
[
"CPR",
"jährliche Vorauszahlungsrate"
],
[
"SMM",
"monatliche Vorauszahlungsrate"
]
],
"example": "$CPR=12\\,\\%$: $SMM=1{,}060\\,\\%$.",
"cards": [
"c_3c294ec781",
"c_8c4fde3141",
"c_0ab59a6035",
"c_0bcb2b52fe"
]
},
{
"id": "fe19bb807",
"unit": "vrm1",
"area": "VRM",
"name": "Parametrischer VaR (Normalverteilung)",
"tex": "VaR_\\alpha=V\\,(z_\\alpha\\sigma\\sqrt{h}-\\mu h)",
"vars": [
[
"z_\\alpha",
"Quantil (95 %: 1,645; 99 %: 2,326)"
],
[
"\\sigma",
"Tagesvolatilität"
],
[
"h",
"Haltedauer in Tagen"
],
[
"V",
"Positionswert"
]
],
"example": "$V=10$ Mio., $\\sigma=1{,}2\\,\\%$, 99 %, 10 Tage, $\\mu=0$: $VaR=0{,}883$ Mio. EUR.",
"cards": [
"c_ffcddb1c07",
"c_49ee0bd803",
"c_7226ddf1e3",
"c_a2d3734044"
]
},
{
"id": "f8ef7993f",
"unit": "vrm1",
"area": "VRM",
"name": "Expected Shortfall (Normalverteilung)",
"tex": "ES_\\alpha=\\sigma\\,\\frac{\\varphi(z_\\alpha)}{1-\\alpha}\\ (\\mu=0)",
"vars": [
[
"\\varphi",
"Dichte der Standardnormalverteilung"
]
],
"example": "$\\sigma=1\\,\\%$, 97,5 %: $ES=2{,}338\\,\\%$.",
"cards": [
"c_d200834419",
"c_c4d5dc5ca2",
"c_3c381da629",
"c_0f9a1ba183"
]
},
{
"id": "fdea46c8a",
"unit": "vrm1",
"area": "VRM",
"name": "Kohärenzaxiome (Subadditivität)",
"tex": "\\rho(X+Y)\\le\\rho(X)+\\rho(Y)",
"vars": [
[
"\\rho",
"Risikomaß"
]
],
"example": "Die vier Axiome: Monotonie, Translationsinvarianz, positive Homogenität, Subadditivität. VaR verletzt die Subadditivität (Beispiel: zwei Kredite mit je 4 % Ausfallwahrscheinlichkeit, 95-%-VaR je 0, aber zusammen > 0).",
"cards": [
"c_6d4c98a0f9",
"c_c4d5dc5ca2",
"c_48ff886715",
"c_a2d3734044"
]
},
{
"id": "f63657f14",
"unit": "vrm1",
"area": "VRM",
"name": "Expected Shortfall (diskret)",
"tex": "ES_\\alpha = \\frac{1}{1-\\alpha}\\int_\\alpha^1 VaR_u\\,du",
"vars": [
[
"\\alpha",
"Konfidenzniveau"
],
[
"VaR_u",
"VaR zum Niveau u"
],
[
"ES_\\alpha",
"mittlerer Verlust jenseits des VaR"
]
],
"example": "Verluste 80 (1 %), 30 (3 %): $ES_{97{,}5}=(0{,}01\\cdot80+0{,}015\\cdot30)/0{,}025=50$ Mittel der Verluste im schlechtesten $(1-\\alpha)$-Anteil",
"cards": [
"c_d200834419",
"c_3c381da629",
"c_0f9a1ba183",
"c_55d74cb601"
]
},
{
"id": "fd9820bc7",
"unit": "vrm2",
"area": "VRM",
"name": "Delta-Normal-VaR für zwei Positionen",
"tex": "VaR_p=z_\\alpha\\sqrt{VaR_1^2+VaR_2^2+2\\rho\\,VaR_1VaR_2}",
"vars": [
[
"VaR_i",
"Einzel-VaR"
],
[
"\\rho",
"Korrelation der Renditen"
]
],
"example": "$VaR_1=4$, $VaR_2=3$ (Mio.), $\\rho=0{,}5$: $VaR_p=6{,}083$ Mio. (nicht 7).",
"cards": [
"c_3d00152e15",
"c_d3d25ea969",
"c_18c41614d5",
"c_899fbd1130"
]
},
{
"id": "fc7be5352",
"unit": "vrm2",
"area": "VRM",
"name": "Historische Simulation",
"tex": "VaR_\\alpha=-\\,\\text{(}(1-\\alpha)\\text{-Quantil der sortierten P\\&L)}",
"vars": [
[
"\\alpha",
"Konfidenzniveau"
]
],
"example": "500 Tage, 99 %: die 5. schlechteste P&L ($500\\cdot1\\,\\%=5$) ist der VaR; ES = Mittel der 5 schlechtesten Tage.",
"cards": [
"c_4d39f2c9d4",
"c_4dcfba1540",
"c_ffcec06f22",
"c_29da013bc7"
]
},
{
"id": "fe4273208",
"unit": "vrm2",
"area": "VRM",
"name": "Delta-Gamma-Approximation",
"tex": "\\Delta V\\approx\\delta\\,\\Delta S+\\tfrac12\\Gamma\\,(\\Delta S)^2",
"vars": [
[
"\\delta",
"Delta der Position"
],
[
"\\Gamma",
"Gamma"
]
],
"example": "$\\delta=0{,}6$, $\\Gamma=0{,}04$, $\\Delta S=-5$: $\\Delta V=−2{,}50$.",
"cards": [
"c_cd46f5435d",
"c_72439ac457",
"c_a60b9bf95d",
"c_b4d4f53580"
]
},
{
"id": "fee39b6d4",
"unit": "vrm2",
"area": "VRM",
"name": "Komponenten-VaR",
"tex": "CVaR_i=w_i\\,\\frac{\\partial VaR}{\\partial w_i}=z\\,\\frac{w_i(\\Sigma w)_i}{\\sigma_P}",
"vars": [
[
"w_i",
"Gewicht bzw. Exposure der Position"
],
[
"\\Sigma",
"Kovarianzmatrix"
],
[
"\\sigma_P",
"Portfoliovolatilität"
]
],
"example": "Wie oben: $CVaR_1=0{,}517$ Mio. (Gesamt 1,320) $\\sum_i CVaR_i=VaR_P$",
"cards": [
"c_18c41614d5",
"c_3d00152e15",
"c_899fbd1130",
"c_8f2e1f0c5b"
]
},
{
"id": "f29a3a8da",
"unit": "vrm2",
"area": "VRM",
"name": "Lognormaler VaR",
"tex": "VaR=V\\,(1-e^{\\mu-z\\sigma})",
"vars": [
[
"\\mu,\\sigma",
"Erwartung und Volatilität der stetigen Rendite"
],
[
"z",
"Quantil der Normalverteilung"
],
[
"V",
"Positionswert"
]
],
"example": "V 100, $\\mu=6\\%$, $\\sigma=25\\%$, 99 %: $VaR=40{,}642$ Verlust kann V nie übersteigen",
"cards": [
"c_18c41614d5",
"c_3d00152e15",
"c_899fbd1130",
"c_8f2e1f0c5b"
]
},
{
"id": "ff988290c",
"unit": "vrm2",
"area": "VRM",
"name": "Kupiec-POF-Test",
"tex": "LR=-2\\ln\\!\\big[(1-p)^{T-x}p^x\\big]+2\\ln\\!\\big[(1-\\tfrac xT)^{T-x}(\\tfrac xT)^x\\big]",
"vars": [
[
"x",
"beobachtete Ausnahmen"
],
[
"T",
"Beobachtungstage"
],
[
"p",
"erwartete Ausnahmequote = 1 − Konfidenz"
]
],
"example": "250 Tage, 7 Überschreitungen: $LR=5{,}497$ χ²(1); kritisch 3,84 (95 %)",
"cards": [
"c_ba750735ae",
"c_1d93b6ce94",
"c_2023be9277",
"c_8dcd779ac8"
]
},
{
"id": "f84ce1ca3",
"unit": "vrm3",
"area": "VRM",
"name": "Backtesting: Ausnahmen",
"tex": "E[\\text{Ausnahmen}]=T\\,(1-\\alpha),\\qquad z=\\frac{x-Tp}{\\sqrt{Tp(1-p)}}",
"vars": [
[
"T",
"Anzahl Tage"
],
[
"x",
"beobachtete Ausnahmen"
],
[
"p",
"$1-\\alpha$"
]
],
"example": "250 Tage, 99 %-VaR, 7 Ausnahmen: erwartet $=2{,}5$; $z=2{,}86$ → Modell zu optimistisch.",
"cards": [
"c_ba750735ae",
"c_1d93b6ce94",
"c_2023be9277",
"c_8dcd779ac8"
]
},
{
"id": "f1e36900e",
"unit": "vrm3",
"area": "VRM",
"name": "Zeitvariable Volatilität / Fat Tails (Cornish-Fisher)",
"tex": "z_{CF}=z+\\tfrac16(z^2-1)S+\\tfrac1{24}(z^3-3z)K_e-\\tfrac1{36}(2z^3-5z)S^2",
"vars": [
[
"S",
"Schiefe"
],
[
"K_e",
"Excess-Kurtosis"
]
],
"example": "99 %, $z=2{,}326$, $S=-0{,}5$, $K_e=2$: $z_{CF}=2{,}332$ (größer als $z$).",
"cards": [
"c_e15b9d7bb0",
"c_fbdff597e6",
"c_a2d3734044",
"c_e4a0b1f714"
]
},
{
"id": "f1a4f6913",
"unit": "vrm4",
"area": "VRM",
"name": "Anleihepreis",
"tex": "P=\\sum_{t=1}^{n}\\frac{C}{(1+y)^t}+\\frac{FV}{(1+y)^n}",
"vars": [
[
"C",
"Kupon"
],
[
"y",
"Rendite (YTM)"
],
[
"FV",
"Nennwert"
]
],
"example": "Kupon 4, 3 Jahre, $y=5\\,\\%$: $P=97{,}277$.",
"cards": [
"c_28b976c2a9",
"c_a4e322921d",
"c_b112a139d2",
"c_c0bc097633"
]
},
{
"id": "fa86b5df7",
"unit": "vrm4",
"area": "VRM",
"name": "Spot Rate aus Par Rates (Bootstrapping)",
"tex": "1=\\frac{c_2}{1+s_1}+\\frac{1+c_2}{(1+s_2)^2}\\ \\Rightarrow\\ s_2=\\left(\\frac{1+c_2}{1-\\frac{c_2}{1+s_1}}\\right)^{1/2}-1",
"vars": [
[
"c_2",
"Par-Kupon 2 Jahre"
],
[
"s_1",
"1-Jahres-Spot"
]
],
"example": "$c_2=4{,}5\\,\\%$, $s_1=3{,}0\\,\\%$: $s_2=4{,}534\\,\\%$.",
"cards": [
"c_986de174ae",
"c_bfb717a13a",
"c_3549c4bf68",
"c_21f515560e"
]
},
{
"id": "fb1436bde",
"unit": "vrm4",
"area": "VRM",
"name": "Forward Rate aus Spot Rates",
"tex": "(1+s_2)^2=(1+s_1)(1+f_{1,2})",
"vars": [
[
"s_1,s_2",
"Spot Rates"
]
],
"example": "$s_1=3\\,\\%$, $s_2=4\\,\\%$: $f_{1,2}=5{,}010\\,\\%$.",
"cards": [
"c_21f515560e",
"c_986de174ae",
"c_bfb717a13a"
]
},
{
"id": "f60e6d0ed",
"unit": "vrm4",
"area": "VRM",
"name": "Rendite-Zerlegung: Carry und Rolldown",
"tex": "R\\approx\\underbrace{y\\,\\Delta t}_{\\text{Carry}}-D_{mod}\\Delta y+\\underbrace{\\text{Rolldown}}_{\\text{Kurvenform}}",
"vars": [
[
"D_{mod}",
"modifizierte Duration"
]
],
"example": "Bei steiler Kurve steigt der Preis einer Anleihe mit der Zeit (Rolldown), wenn die Kurve unverändert bleibt.",
"cards": [
"c_0d83e1e273"
]
},
{
"id": "f0e437558",
"unit": "vrm4",
"area": "VRM",
"name": "Rendite bis Fälligkeit (YTM)",
"tex": "P=\\sum_{t}\\frac{CF_t}{(1+y/m)^{mt}}",
"vars": [
[
"y",
"Rendite bis Fälligkeit"
],
[
"m",
"Zinszahlungen je Jahr"
],
[
"CF_t",
"Zahlung zum Zeitpunkt t"
]
],
"example": "6 % halbjährlich, 2 Jahre, Kurs 98: $y=7{,}090\\%$ Iterativ lösen; unterstellt Wiederanlage zu y",
"cards": [
"c_b112a139d2",
"c_c0bc097633",
"c_04ddc6e3bf",
"c_e4a0b1f714"
]
},
{
"id": "fe29826a6",
"unit": "vrm4",
"area": "VRM",
"name": "Par-Rendite",
"tex": "c_{\\text{par}}=m\\,\\frac{1-D_n}{\\sum_{i} D_i}",
"vars": [
[
"D_i",
"Diskontfaktoren"
],
[
"m",
"Kupons je Jahr"
],
[
"c_{\\text{par}}",
"Kupon, der den Kurs auf 100 setzt"
]
],
"example": "Diskontfaktoren aus Zerozinsen 3; 3,2; 3,4; 3,5 % (jährl.): Par-Kupon $3{,}464\\%$ Kupon, bei dem der Kurs 100 ist",
"cards": [
"c_51fda4c9e7",
"c_26742a8f51",
"c_986de174ae",
"c_bfb717a13a"
]
},
{
"id": "f8761f654",
"unit": "vrm5",
"area": "VRM",
"name": "Macaulay- und modifizierte Duration",
"tex": "D_{Mac}=\\frac{\\sum t\\,PV(CF_t)}{P},\\qquad D_{mod}=\\frac{D_{Mac}}{1+y}",
"vars": [
[
"PV(CF_t)",
"Barwert der Zahlung zum Zeitpunkt $t$"
]
],
"example": "Kupon 4, 3 Jahre, $y=5\\,\\%$: $D_{Mac}=2{,}884$, $D_{mod}=2{,}747$.",
"cards": [
"c_507302a11c",
"c_1574c0208f",
"c_0b9f7f7516",
"c_1a8fe2a1f9"
]
},
{
"id": "f2e33ec01",
"unit": "vrm5",
"area": "VRM",
"name": "Preisänderung mit Duration und Konvexität",
"tex": "\\frac{\\Delta P}{P}\\approx-D_{mod}\\,\\Delta y+\\tfrac12\\,C\\,(\\Delta y)^2",
"vars": [
[
"C",
"Konvexität"
],
[
"\\Delta y",
"Renditeänderung"
]
],
"example": "$D_{mod}=7$, $C=60$, $\\Delta y=+1\\,\\%$: $\\Delta P/P=−6{,}70\\,\\%$.",
"cards": [
"c_1cb6de196a",
"c_52d4070834",
"c_bc5404217b",
"c_932093737a"
]
},
{
"id": "f0aafd475",
"unit": "vrm5",
"area": "VRM",
"name": "DV01 / PV01",
"tex": "DV01=D_{mod}\\cdot P\\cdot 0{,}0001",
"vars": [
[
"P",
"Preis (oder Marktwert der Position)"
]
],
"example": "Position 5 Mio. EUR, $D_{mod}=6$: $DV01=3000$ EUR je Basispunkt.",
"cards": [
"c_32749f1812",
"c_6c44d44758",
"c_b17ff807c1",
"c_dcb85d5876"
]
},
{
"id": "f0635799b",
"unit": "vrm5",
"area": "VRM",
"name": "Duration eines Portfolios",
"tex": "D_p=\\sum_i w_i D_i",
"vars": [
[
"w_i",
"Marktwertgewichte"
]
],
"example": "60 % in $D=2$, 40 % in $D=10$: $D_p=5{,}2$.",
"cards": [
"c_dcb85d5876",
"c_0b9f7f7516",
"c_1574c0208f",
"c_1a8fe2a1f9"
]
},
{
"id": "f81d550ce",
"unit": "vrm5",
"area": "VRM",
"name": "Key-Rate-Duration",
"tex": "KRD_k=-\\frac1P\\frac{\\partial P}{\\partial y_k},\\qquad \\sum_k KRD_k=D_{eff}",
"vars": [
[
"y_k",
"Schlüsselzins am Laufzeitpunkt $k$"
]
],
"example": "Alle Key-Rate-Durationen summieren sich zur effektiven Duration; bei parallel verschobener Kurve gleiche Wirkung wie $D_{eff}$.",
"cards": [
"c_dffe543623",
"c_0b9f7f7516",
"c_7095765f5e",
"c_bc5404217b"
]
},
{
"id": "fd678eee2",
"unit": "vrm5",
"area": "VRM",
"name": "Konvexität",
"tex": "C=\\frac{1}{P}\\frac{\\partial^2P}{\\partial y^2}\\approx\\frac{P_++P_--2P_0}{P_0\\,(\\Delta y)^2}",
"vars": [
[
"P_+, P_-",
"Kurse nach Zinsanstieg/-rückgang um Δy"
],
[
"P_0",
"Ausgangskurs"
]
],
"example": "Zerobond 10 J., jährlich, $y=5\\%$: $C=99{,}773$ Positive Konvexität: Kurs steigt stärker als er fällt",
"cards": [
"c_1cb6de196a",
"c_52d4070834",
"c_bc5404217b",
"c_932093737a"
]
},
{
"id": "fde25cf91",
"unit": "vrm5",
"area": "VRM",
"name": "DV01-Hedge",
"tex": "N_H=N_A\\,\\frac{DV01_A}{DV01_H}",
"vars": [
[
"N_A, N_H",
"Nominal der Position und des Hedges"
],
[
"DV01",
"Wertänderung je Basispunkt"
]
],
"example": "10 Mio. mit DV01 0,0731, Hedge DV01 0,0452: $16{,}173$ Mio. verkaufen Hedge-Nominal (gegenläufig)",
"cards": [
"c_32749f1812",
"c_6c44d44758",
"c_b17ff807c1",
"c_dcb85d5876"
]
},
{
"id": "f244f173b",
"unit": "vrm5",
"area": "VRM",
"name": "Effektive Duration",
"tex": "D_{\\text{eff}}=\\frac{P_--P_+}{2\\,P_0\\,\\Delta y}",
"vars": [
[
"P_+, P_-",
"Kurse bei Parallelverschiebung ±Δy (mit Optionsverhalten)"
],
[
"P_0",
"Ausgangskurs"
]
],
"example": "$P_-=101{,}8$, $P_+=98{,}4$, $P_0=100$, $\\Delta y=50$ bp: $D_{eff}=3{,}40$ Für Anleihen mit Optionen (kündbar, MBS)",
"cards": [
"c_0b9f7f7516",
"c_bc5404217b",
"c_dffe543623",
"c_1574c0208f"
]
},
{
"id": "f0b6c25b0",
"unit": "vrm6",
"area": "VRM",
"name": "Binomialbaum: risikoneutrale Wahrscheinlichkeit",
"tex": "p=\\frac{e^{(r-q)\\Delta t}-d}{u-d},\\quad u=e^{\\sigma\\sqrt{\\Delta t}},\\ d=\\frac1u",
"vars": [
[
"u,d",
"Auf- und Abwärtsfaktor"
],
[
"\\Delta t",
"Länge eines Schritts"
]
],
"example": "$\\sigma=20\\,\\%$, $r=3\\,\\%$, $\\Delta t=1$: $u=1{,}2214$, $d=0{,}8187$, $p=0{,}5258$.",
"cards": [
"c_04ddc6e3bf",
"c_0af173c97e",
"c_12e98e561c",
"c_5d2f3e3e0f"
]
},
{
"id": "fe613fd37",
"unit": "vrm6",
"area": "VRM",
"name": "Binomialbaum: Optionswert einer Periode",
"tex": "f=e^{-r\\Delta t}\\left[p\\,f_u+(1-p)\\,f_d\\right]",
"vars": [
[
"f_u,f_d",
"Optionswert im Auf- bzw. Abwärtsknoten"
]
],
"example": "$p=0{,}50$, $f_u=10$, $f_d=0$, $r=4\\,\\%$: $f=4{,}804$.",
"cards": [
"c_0ffc0c5030",
"c_12e98e561c",
"c_5d2f3e3e0f",
"c_e7fa122341"
]
},
{
"id": "f0be8e8d2",
"unit": "vrm6",
"area": "VRM",
"name": "CRR-Binomialparameter",
"tex": "u=e^{\\sigma\\sqrt{\\Delta t}},\\ d=\\frac1u,\\ p=\\frac{e^{(r-q)\\Delta t}-d}{u-d}",
"vars": [
[
"u, d",
"Auf- und Abwärtsfaktor"
],
[
"p",
"risikoneutrale Wahrscheinlichkeit"
],
[
"\\Delta t",
"Länge eines Schritts"
]
],
"example": "$\\sigma=30\\%$, $\\Delta t=0{,}5$, $r=4\\%$: $u=1{,}2363$, $p=0{,}4944$ Risikoneutrale Bewertung: Erwartungswert unter p, diskontiert mit r",
"cards": [
"c_04ddc6e3bf",
"c_0af173c97e",
"c_12e98e561c",
"c_5d2f3e3e0f"
]
},
{
"id": "fbc364c3f",
"unit": "vrm7",
"area": "VRM",
"name": "Black-Scholes-Merton (Call)",
"tex": "c=S_0e^{-qT}N(d_1)-Ke^{-rT}N(d_2),\\ \\ d_{1,2}=\\frac{\\ln(S_0/K)+(r-q\\pm\\sigma^2/2)T}{\\sigma\\sqrt T}",
"vars": [
[
"S_0",
"Kurs"
],
[
"K",
"Strike"
],
[
"\\sigma",
"Volatilität"
],
[
"N(\\cdot)",
"Verteilungsfunktion der Standardnormalverteilung"
]
],
"example": "$S_0=K=100$, $r=3\\,\\%$, $\\sigma=20\\,\\%$, $T=1$: $d_1=0{,}250$, $d_2=0{,}050$, $c=9{,}413$.",
"cards": [
"c_471e83eec8",
"c_541d99f173",
"c_6b05def070",
"c_72494d695a"
]
},
{
"id": "f9072f49d",
"unit": "vrm7",
"area": "VRM",
"name": "Black-Scholes-Merton (Put)",
"tex": "p=Ke^{-rT}N(-d_2)-S_0e^{-qT}N(-d_1)",
"vars": [
[
"N(-d)",
"$=1-N(d)$"
]
],
"example": "Mit den Werten oben: $p=6{,}458$ (über Put-Call-Parität konsistent).",
"cards": [
"c_72494d695a",
"c_e60e8d650b",
"c_d6590417dd",
"c_471e83eec8"
]
},
{
"id": "f23009d0b",
"unit": "vrm7",
"area": "VRM",
"name": "Implizite Volatilität",
"tex": "\\sigma_{impl}:\\ \\ c_{BSM}(\\sigma_{impl})=c_{\\text{Markt}}",
"vars": [
[
"c_{\\text{Markt}}",
"beobachteter Optionspreis"
]
],
"example": "Die implizite Vola wird numerisch gelöst (z. B. Bisektion/Newton). Vega $>0$ garantiert Eindeutigkeit. Volatilitäts-Smile: implizite Vola unterscheidet sich je Strike.",
"cards": [
"c_5664c40a0a",
"c_bbbaaf0da4",
"c_b73a3d5b4b",
"c_4d39f2c9d4"
]
},
{
"id": "fd29890c0",
"unit": "vrm8",
"area": "VRM",
"name": "Delta (BSM)",
"tex": "\\Delta_c=e^{-qT}N(d_1),\\qquad \\Delta_p=-e^{-qT}N(-d_1)",
"vars": [
[
"d_1",
"siehe Black-Scholes"
]
],
"example": "$d_1=0{,}25$, $q=0$: $\\Delta_c=0{,}5987$, $\\Delta_p=−0{,}4013$ ($\\Delta_c-\\Delta_p=1$).",
"cards": [
"c_31c7c6ffcb",
"c_72439ac457",
"c_746bf03f34",
"c_a60b9bf95d"
]
},
{
"id": "fe843f675",
"unit": "vrm8",
"area": "VRM",
"name": "Gamma und Vega (BSM)",
"tex": "\\Gamma=\\frac{e^{-qT}\\varphi(d_1)}{S_0\\sigma\\sqrt T},\\qquad \\mathcal V=S_0e^{-qT}\\varphi(d_1)\\sqrt T",
"vars": [
[
"\\varphi",
"Dichte der Standardnormalverteilung"
]
],
"example": "$S_0=100$, $\\sigma=20\\,\\%$, $T=1$, $d_1=0{,}25$: $\\Gamma=0{,}0193$, $\\mathcal V=38{,}67$ je 1,00 Vola.",
"cards": [
"c_b4d4f53580",
"c_101d401d3c",
"c_4a08903df1",
"c_72439ac457"
]
},
{
"id": "ffc43a5d9",
"unit": "vrm8",
"area": "VRM",
"name": "Delta-Hedge",
"tex": "\\text{Aktien}=-\\,\\Delta\\cdot\\text{Anzahl Optionen}\\cdot\\text{Kontraktgröße}",
"vars": [
[
"\\Delta",
"Delta der Option"
]
],
"example": "Short 100 Calls (je 100 Aktien), $\\Delta=0{,}55$: Kaufe $100\\cdot100\\cdot0{,}55=5500$ Aktien.",
"cards": [
"c_72439ac457",
"c_746bf03f34",
"c_a60b9bf95d",
"c_31c7c6ffcb"
]
},
{
"id": "ff9f5200e",
"unit": "vrm8",
"area": "VRM",
"name": "Theta-Gamma-Beziehung",
"tex": "\\Theta+rS\\Delta+\\tfrac12\\sigma^2S^2\\Gamma=r\\,V",
"vars": [
[
"\\Theta",
"Zeitwert-Verlust pro Zeiteinheit"
]
],
"example": "Bei delta-neutralem Portfolio ($\\Delta=0$, $r\\approx 0$): $\\Theta\\approx-\\tfrac12\\sigma^2S^2\\Gamma$ – positives Gamma kostet Theta.",
"cards": [
"c_a60b9bf95d",
"c_b4d4f53580",
"c_c700ec97ca",
"c_101d401d3c"
]
},
{
"id": "f6fc47bdc",
"unit": "vrm8",
"area": "VRM",
"name": "Gamma- und Delta-Neutralität",
"tex": "n_O=-\\frac{\\Gamma_P}{\\Gamma_O},\\quad n_S=-(\\Delta_P+n_O\\Delta_O)",
"vars": [
[
"\\Gamma_P, \\Delta_P",
"Gamma und Delta des Portfolios"
],
[
"\\Gamma_O, \\Delta_O",
"Gamma und Delta der Hedge-Option"
],
[
"n_O, n_S",
"Stückzahl Optionen, Basiswert"
]
],
"example": "$\\Gamma_P=-1.500$, $\\Delta_P=-300$, Option $\\Gamma=0{,}02$, $\\Delta=0{,}5$: $n_S=−37.200$ Aktien Erst Gamma mit Optionen, dann Delta mit dem Basiswert",
"cards": [
"c_72439ac457",
"c_a60b9bf95d",
"c_b4d4f53580",
"c_c700ec97ca"
]
},
{
"id": "f28f041ed",
"unit": "vrm9",
"area": "VRM",
"name": "Erwartete Verluste aus Rating-Migration",
"tex": "EL=\\sum_k PD_k\\cdot LGD\\cdot EAD_k",
"vars": [
[
"PD_k",
"Ausfallwahrscheinlichkeit der Ratingklasse $k$"
]
],
"example": "Zwei Kredite je 10 Mio., LGD 50\\,\\%, PD 1\\,\\% bzw. 5\\,\\%: $EL=0{,}30$ Mio.",
"cards": [
"c_5c4612cd98",
"c_a89ac67e98",
"c_c03d9f50e9",
"c_d3e6f346a1"
]
},
{
"id": "f4bd27b6b",
"unit": "vrm9",
"area": "VRM",
"name": "Kumulative Ausfallwahrscheinlichkeit aus jährlicher PD",
"tex": "PD_{T}=1-(1-PD)^T",
"vars": [
[
"T",
"Jahre"
]
],
"example": "$PD=2\\,\\%$, $T=5$: $PD_5=9{,}61\\,\\%$.",
"cards": [
"c_c03d9f50e9",
"c_d3e6f346a1"
]
},
{
"id": "fe89ddce7",
"unit": "vrm9",
"area": "VRM",
"name": "Mehrperiodige Migration",
"tex": "P^{(n)}=P^n,\\quad PD_2(i)=\\sum_k P_{ik}P_{kD}",
"vars": [
[
"P",
"Einjahres-Migrationsmatrix"
],
[
"P_{kD}",
"Ausfallwahrscheinlichkeit aus Rating k"
]
],
"example": "A→A 0,90, A→B 0,08, A→D 0,02; B→A 0,05, B→B 0,85, B→D 0,10: $PD_2(A)=0{,}9\\cdot0{,}02+0{,}08\\cdot0{,}10+0{,}02=4{,}6\\%$ Ausfallwahrscheinlichkeit über n Jahre aus der Einjahres-Migrationsmatrix (Ausfall absorbierend)",
"cards": [
"c_a89ac67e98",
"c_c03d9f50e9",
"c_d3e6f346a1",
"c_e81c7b3766"
]
},
{
"id": "f59a9ab13",
"unit": "vrm9",
"area": "VRM",
"name": "Implizite PD einer Staatsanleihe",
"tex": "PD=\\frac{1-(1+r_f)/(1+y)}{1-R}",
"vars": [
[
"y",
"Rendite der Staatsanleihe"
],
[
"r_f",
"risikofreier Zins"
],
[
"R",
"Erlösquote"
]
],
"example": "$y=8\\%$, $r_f=3\\%$, R 40 %: $PD=7{,}72\\%$ Einperiodig, risikoneutral",
"cards": [
"c_413ba6d410",
"c_5c4612cd98",
"c_b1ef1d6d36"
]
},
{
"id": "f9ffdd855",
"unit": "vrm10",
"area": "VRM",
"name": "Vasicek: bedingte Ausfallwahrscheinlichkeit (Basel IRB)",
"tex": "WCDR=N\\!\\left(\\frac{N^{-1}(PD)+\\sqrt{\\rho}\\,N^{-1}(0{,}999)}{\\sqrt{1-\\rho}}\\right)",
"vars": [
[
"\\rho",
"Asset-Korrelation"
],
[
"N^{-1}(0{,}999)",
"Quantil des 99,9-%-Szenarios"
]
],
"example": "$PD=2\\,\\%$, $\\rho=0{,}15$: $WCDR=17{,}63\\,\\%$.",
"cards": [
"c_5ff03d47b3",
"c_f0c6ebdff7",
"c_c03d9f50e9"
]
},
{
"id": "f08bbb4c7",
"unit": "vrm10",
"area": "VRM",
"name": "Kreditportfolio: UL und Kapital",
"tex": "K=EAD\\cdot LGD\\cdot\\left(WCDR-PD\\right)",
"vars": [
[
"WCDR-PD",
"unerwarteter Teil der Ausfallrate"
]
],
"example": "EAD 100, LGD 45\\,\\%, WCDR 20\\,\\%, PD 2\\,\\%: $K=8{,}10$.",
"cards": [
"c_5ff03d47b3",
"c_3d83327a59",
"c_605469d95b",
"c_d1de76b6c1"
]
},
{
"id": "f297d331f",
"unit": "vrm10",
"area": "VRM",
"name": "Kreditportfolio: Verlustverteilung (Binomial/Poisson)",
"tex": "EL_{\\text{Portf}}=n\\,p\\,\\ell,\\qquad \\sigma_{\\text{Portf}}=\\ell\\sqrt{n\\,p\\,(1-p)}",
"vars": [
[
"n",
"Anzahl Kredite"
],
[
"p",
"Ausfallwahrscheinlichkeit"
],
[
"\\ell",
"Verlust je Ausfall"
]
],
"example": "$n=100$, $p=2\\,\\%$, $\\ell=1$ Mio.: $EL=2$ Mio., $\\sigma=1{,}400$ Mio.",
"cards": [
"c_aea818ca39",
"c_d1de76b6c1",
"c_f8e5e1d463",
"c_5d2f3e3e0f"
]
},
{
"id": "f2ddac0ac",
"unit": "vrm10",
"area": "VRM",
"name": "UL eines Zwei-Kredit-Portfolios",
"tex": "UL_P=\\sqrt{UL_1^2+UL_2^2+2\\rho\\,UL_1UL_2}",
"vars": [
[
"UL_i",
"unerwarteter Verlust der Einzelkredite"
],
[
"\\rho",
"Korrelation der Verluste"
]
],
"example": "$UL_1=0{,}5$, $UL_2=0{,}8$, ρ 0,2: $UL_P=1{,}0247$ ρ: Korrelation der Verluste",
"cards": [
"c_3d83327a59",
"c_5ff03d47b3",
"c_605469d95b",
"c_d1de76b6c1"
]
},
{
"id": "f6fe2984f",
"unit": "vrm11",
"area": "VRM",
"name": "Operationelles Risiko: Business Indicator Component (Basel III)",
"tex": "BIC=\\begin{cases}12\\,\\%\\cdot BI&BI\\le 1\\,\\text{Mrd.}\\\\[2pt] 12\\,\\%\\cdot 1+15\\,\\%\\cdot(BI-1)&1<BI\\le 30\\end{cases}",
"vars": [
[
"BI",
"Business Indicator (3-Jahres-Durchschnitt, Mrd. EUR)"
]
],
"example": "$BI=5$ Mrd.: $BIC=0{,}72$ Mrd. EUR.",
"cards": [
"c_e177b2da33",
"c_fb81ac4d18",
"c_625618920c",
"c_d885bdea77"
]
},
{
"id": "f14676901",
"unit": "vrm11",
"area": "VRM",
"name": "Verlustverteilung operationeller Risiken (Frequenz × Schwere)",
"tex": "E(L)=E(N)\\cdot E(X)",
"vars": [
[
"N",
"Anzahl Ereignisse pro Jahr (z. B. Poisson)"
],
[
"X",
"Schadenhöhe je Ereignis"
]
],
"example": "$\\lambda=12$ Ereignisse, Ø-Schaden 0,25 Mio.: $E(L)=3{,}0$ Mio. EUR pro Jahr.",
"cards": [
"c_e177b2da33",
"c_2b97424e54",
"c_cd3409be26",
"c_9e7eb378c0"
]
},
{
"id": "ff3e94df5",
"unit": "vrm11",
"area": "VRM",
"name": "Internal Loss Multiplier",
"tex": "ILM=\\ln\\!\\left(e-1+\\left(\\frac{LC}{BIC}\\right)^{0{,}8}\\right),\\quad LC=15\\cdot\\bar L",
"vars": [
[
"BIC",
"Business Indicator Component"
],
[
"\\bar L",
"durchschnittlicher Jahresverlust (10 Jahre)"
],
[
"LC",
"Loss Component"
]
],
"example": "LC 6, BIC 5,37: $ILM=1{,}0336$ ORC = BIC · ILM (ab Bucket 2); $\\bar L$ durchschnittlicher Jahresverlust (10 Jahre)",
"cards": [
"c_e177b2da33",
"c_fb81ac4d18"
]
},
{
"id": "f8a8c88a6",
"unit": "vrm12",
"area": "VRM",
"name": "Stresstest: Verlust bei Schock",
"tex": "\\Delta V\\approx\\sum_i \\frac{\\partial V}{\\partial x_i}\\,\\Delta x_i",
"vars": [
[
"\\Delta x_i",
"Schock des Risikofaktors $i$"
]
],
"example": "DV01 $=-12\\,000$ EUR/bp, Zinsschock $+200$ bp: $\\Delta V=−2400000$ EUR (linear, ohne Konvexität).",
"cards": [
"c_2f2034fffa",
"c_2f83c51b45",
"c_86e7b6e7b7",
"c_8a551e9870"
]
},
{
"id": "f4cc7c9df",
"unit": "vrm12",
"area": "VRM",
"name": "Reverse Stress Test / Kapitalquote",
"tex": "CET1\\text{-Quote}=\\frac{CET1}{RWA}",
"vars": [
[
"RWA",
"risikogewichtete Aktiva"
]
],
"example": "CET1 12 Mrd., RWA 100 Mrd.: $12\\,\\%$; nach Verlust 4 Mrd.: $8\\,\\%$.",
"cards": [
"c_2f2034fffa",
"c_2f83c51b45",
"c_86e7b6e7b7",
"c_8a551e9870"
]
}
];
