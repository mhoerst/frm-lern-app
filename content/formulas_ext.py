"""Formelsammlung FRM Part I: je Formel ein Mini-Beispiel, dessen Zahlen hier berechnet und gegengeprüft werden.
Eintrag: (Bereich, Thema, Name, TeX, Variablen/Hinweis, Beispiel-Funktion -> (Text, Hauptwert, Gegenprobe, Toleranz))."""
from math import exp, log, sqrt, comb, factorial, e as EULER
from fractions import Fraction as Fr
from gen.core import de, pct, N, Ninv, phi, simpson, bisect, bsm_call, bsm_put

F = []
def f(area, topic, name, tex, note):
    def deco(fn): F.append((area, topic, name, tex, note, fn)); return fn
    return deco

# ===================== FOUNDATIONS =====================
@f('FRM', 'frm1', 'Erwarteter Verlust', r'EL = PD\cdot LGD\cdot EAD', 'PD Ausfallwahrscheinlichkeit, LGD Verlustquote, EAD Forderungshöhe bei Ausfall')
def _(): v = 0.02 * 0.45 * 10; return (f"PD 2 %, LGD 45 %, EAD 10 Mio.: $EL=0{{,}}02\\cdot0{{,}}45\\cdot10={de(v,2)}$ Mio.", v, float(Fr(2,100)*Fr(45,100)*10), 1e-12)
@f('FRM', 'frm1', 'EAD mit Kreditkonversionsfaktor', r'EAD = \text{gezogen} + CCF\cdot\text{ungezogen}', 'CCF: erwarteter Ziehungsanteil der offenen Linie bis zum Ausfall')
def _(): v = 6 + 0.75 * 4; return (f"Linie 10 Mio., 6 gezogen, CCF 75 %: $EAD=6+0{{,}}75\\cdot4={de(v,1)}$ Mio.", v, 9.0, 1e-12)
@f('FRM', 'frm1', 'Unerwarteter Verlust (ein Kredit)', r'UL = EAD\sqrt{PD\,\sigma_{LGD}^2 + LGD^2\,\sigma_{PD}^2},\quad \sigma_{PD}^2 = PD(1-PD)', 'Bei deterministischer LGD: $UL=EAD\\cdot LGD\\sqrt{PD(1-PD)}$')
def _(): v = 10 * 0.4 * sqrt(0.03 * 0.97); return (f"EAD 10, LGD 40 %, PD 3 %: $UL=10\\cdot0{{,}}4\\sqrt{{0{{,}}03\\cdot0{{,}}97}}={de(v,4)}$", v, 10 * sqrt(0.4**2 * 0.03 * 0.97), 1e-12)
@f('FRM', 'frm5', 'Erwartete Portfoliorendite', r'E[R_P] = \sum_i w_i\,E[R_i]', 'Gewichte summieren sich zu 1')
def _(): v = 0.6 * 0.08 + 0.4 * 0.03; return (f"60 % Aktien (8 %), 40 % Anleihen (3 %): $E[R_P]={de(v*100,1)}\\%$", v, float(Fr(6,10)*Fr(8,100)+Fr(4,10)*Fr(3,100)), 1e-12)
@f('FRM', 'frm5', 'Portfoliovarianz (2 Anlagen)', r'\sigma_P^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho_{12}\sigma_1\sigma_2', 'Diversifikation wirkt, solange $\\rho<1$')
def _():
    v = sqrt(0.36 * 0.2**2 + 0.16 * 0.05**2 + 2 * 0.6 * 0.4 * 0.2 * 0.2 * 0.05); return (f"$w=(0{{,}}6;0{{,}}4)$, $\\sigma=(20\\%;5\\%)$, $\\rho=0{{,}}2$: $\\sigma_P={de(v*100,2)}\\%$", v, sqrt(sum(a*b*c for a,b,c in [(0.6*0.2,0.6*0.2,1),(0.4*0.05,0.4*0.05,1),(0.6*0.2,0.4*0.05,0.4)])), 1e-12)
@f('FRM', 'frm5', 'Minimum-Varianz-Gewicht', r'w_1^* = \frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}', 'Gewicht der ersten Anlage im Minimum-Varianz-Portfolio')
def _():
    s1, s2, r = 0.1, 0.2, 0.25; v = (s2*s2 - r*s1*s2) / (s1*s1 + s2*s2 - 2*r*s1*s2)
    from gen.core import ternary_min
    return (f"$\\sigma_1=10\\%$, $\\sigma_2=20\\%$, $\\rho=0{{,}}25$: $w_1^*={de(v*100,1)}\\%$", v, ternary_min(lambda w: w*w*s1*s1+(1-w)**2*s2*s2+2*w*(1-w)*r*s1*s2, -1, 2), 1e-6)
@f('FRM', 'frm5', 'Beta', r'\beta_i = \frac{\mathrm{Cov}(R_i,R_M)}{\sigma_M^2} = \rho_{iM}\frac{\sigma_i}{\sigma_M}', 'Maß für systematisches Risiko')
def _(): v = 0.6 * 0.3 / 0.15; return (f"$\\rho=0{{,}}6$, $\\sigma_i=30\\%$, $\\sigma_M=15\\%$: $\\beta={de(v,2)}$", v, (0.6*0.3*0.15)/(0.15**2), 1e-12)
@f('FRM', 'frm5', 'CAPM / Wertpapiermarktlinie (SML)', r'E[R_i] = r_f + \beta_i\,(E[R_M]-r_f)', 'Gilt für jedes Wertpapier; Risiko = Beta')
def _(): v = 0.03 + 1.2 * 0.05; return (f"$r_f=3\\%$, $\\beta=1{{,}}2$, Marktprämie 5 %: $E[R]={de(v*100,1)}\\%$", v, 0.09, 1e-12)
@f('FRM', 'frm5', 'Kapitalmarktlinie (CML)', r'E[R_P] = r_f + \frac{E[R_M]-r_f}{\sigma_M}\,\sigma_P', 'Nur für effiziente Portfolios (rf + Marktportfolio); Steigung = Sharpe Ratio des Marktes')
def _(): v = 0.02 + (0.08 - 0.02) / 0.15 * 0.10; return (f"$r_f=2\\%$, $E[R_M]=8\\%$, $\\sigma_M=15\\%$, $\\sigma_P=10\\%$: $E[R_P]={de(v*100,1)}\\%$", v, (10/15)*0.08 + (5/15)*0.02, 1e-12)
@f('FRM', 'frm5', 'Gesamtrisiko-Zerlegung', r'\sigma_i^2 = \beta_i^2\sigma_M^2 + \sigma_{\varepsilon}^2', 'Systematisches + idiosynkratisches Risiko; $R^2=\\beta^2\\sigma_M^2/\\sigma_i^2$')
def _(): v = sqrt(0.3**2 - 1.2**2 * 0.15**2); return (f"$\\sigma_i=30\\%$, $\\beta=1{{,}}2$, $\\sigma_M=15\\%$: idiosynkratisch $\\sigma_\\varepsilon={de(v*100,2)}\\%$", v, sqrt(0.09 - 0.0324), 1e-12)
@f('FRM', 'frm6', 'APT / Multifaktormodell (realisierte Rendite)', r'R_i = E[R_i] + \sum_k \beta_{ik}F_k + \varepsilon_i', '$F_k$: Faktor-Überraschungen (tatsächlich minus erwartet)')
def _(): v = 0.08 + 1.5 * (0.01 - 0.02) + 0.5 * (0.04 - 0.03); return (f"$E[R]=8\\%$, $\\beta_{{BIP}}=1{{,}}5$ (Überraschung −1 %), $\\beta_{{Inf}}=0{{,}}5$ (+1 %): $R={de(v*100,1)}\\%$", v, 0.07, 1e-12)
@f('FRM', 'frm6', 'APT (erwartete Rendite)', r'E[R_i] = r_f + \sum_k \beta_{ik}\,\lambda_k', '$\\lambda_k$: Risikoprämie des Faktors k')
def _(): v = 0.02 + 1.1 * 0.04 + 0.6 * 0.015; return (f"$r_f=2\\%$, $\\beta_1=1{{,}}1$ ($\\lambda_1=4\\%$), $\\beta_2=0{{,}}6$ ($\\lambda_2=1{{,}}5\\%$): $E[R]={de(v*100,1)}\\%$", v, float(Fr(2,100)+Fr(11,10)*Fr(4,100)+Fr(6,10)*Fr(15,1000)), 1e-12)
@f('FRM', 'frm7', 'Sharpe Ratio', r'SR = \frac{E[R_P]-r_f}{\sigma_P}', 'Überschussrendite je Einheit Gesamtrisiko')
def _(): v = (0.10 - 0.02) / 0.16; return (f"Rendite 10 %, $r_f=2\\%$, $\\sigma=16\\%$: $SR={de(v,2)}$", v, 0.5, 1e-12)
@f('FRM', 'frm7', 'Treynor Ratio', r'TR = \frac{E[R_P]-r_f}{\beta_P}', 'Überschussrendite je Einheit Beta')
def _(): v = (0.10 - 0.02) / 1.25; return (f"Rendite 10 %, $r_f=2\\%$, $\\beta=1{{,}}25$: $TR={de(v*100,2)}\\%$", v, 0.064, 1e-12)
@f('FRM', 'frm7', 'Jensens Alpha', r'\alpha_J = R_P - [r_f + \beta_P(R_M-r_f)]', 'Mehrrendite gegenüber der SML')
def _(): v = 0.11 - (0.02 + 1.1 * 0.07); return (f"$R_P=11\\%$, $\\beta=1{{,}}1$, $R_M=9\\%$, $r_f=2\\%$: $\\alpha={de(v*100,1)}\\%$", v, float(Fr(11,100)-Fr(2,100)-Fr(11,10)*Fr(7,100)), 1e-12)
@f('FRM', 'frm7', 'Information Ratio', r'IR = \frac{R_P-R_B}{TE},\quad TE = \sigma(R_P-R_B)', 'Aktive Rendite je Einheit Tracking Error')
def _(): v = (0.095 - 0.08) / 0.03; return (f"Fonds 9,5 %, Benchmark 8 %, TE 3 %: $IR={de(v,2)}$", v, 0.5, 1e-12)
@f('FRM', 'frm7', 'Sortino Ratio', r'S = \frac{E[R_P]-MAR}{\sqrt{\tfrac1n\sum \min(0,R_t-MAR)^2}}', 'Nur Abweichungen unter der Mindestrendite (MAR) zählen')
def _():
    r = [5, -3, 8, -1, 6]; m = sum(r) / 5; dd = sqrt(sum(min(0, x) ** 2 for x in r) / 5); v = m / dd
    return (f"Renditen 5; −3; 8; −1; 6 %, MAR 0: Mittel {de(m,1)} %, Downside-Dev. {de(dd,3)} % → $S={de(v,3)}$", v, 3 / sqrt(2), 1e-12)
@f('FRM', 'frm7', 'M² (Modigliani-Modigliani)', r'M^2 = r_f + SR_P\cdot\sigma_M', 'Rendite des auf Marktvolatilität skalierten Portfolios')
def _(): v = 0.02 + (0.12 - 0.02) / 0.25 * 0.15; return (f"$R_P=12\\%$, $\\sigma_P=25\\%$, $\\sigma_M=15\\%$, $r_f=2\\%$: $M^2={de(v*100,1)}\\%$", v, 0.6 * 0.12 + 0.4 * 0.02, 1e-12)
@f('FRM', 'frm7', 'RAROC', r'RAROC = \frac{\text{Erträge}-\text{Kosten}-EL+\text{Ertrag auf Kapital}}{\text{ökonomisches Kapital}}', 'Wertschaffung, wenn RAROC > Kapitalkosten')
def _(): v = (2.0 - 0.8 - 0.4 + 0.1) / 6; return (f"Erträge 2, Kosten 0,8, EL 0,4, Kapitalertrag 0,1, EC 6 Mio.: $RAROC={de(v*100,1)}\\%$", v, 0.15, 1e-12)
@f('FRM', 'frm4', 'Tranchenverlust', r'L_{\text{Tranche}} = \frac{\min(\max(L-A,0),\,D-A)}{D-A}', 'A Attachment, D Detachment, L Poolverlust (in % des Pools)')
def _(): v = (0.09 - 0.05) / (0.15 - 0.05); return (f"Pool verliert 9 %, Tranche 5–15 %: $L_T={de(v*100,0)}\\%$ des Tranchennominals", v, 0.4, 1e-12)
@f('FRM', 'frm5', 'Hamada (Beta und Verschuldung)', r'\beta_L = \beta_U\,[1+(1-t)\,D/E]', 'Eigenkapital-Beta steigt mit dem Verschuldungsgrad')
def _(): v = 0.8 * (1 + 0.7 * 1.0); return (f"$\\beta_U=0{{,}}8$, $t=30\\%$, $D/E=1$: $\\beta_L={de(v,2)}$", v, 1.36, 1e-12)
@f('FRM', 'frm1', 'Expected Shortfall (diskret)', r'ES_\alpha = \frac{1}{1-\alpha}\int_\alpha^1 VaR_u\,du', 'Mittel der Verluste im schlechtesten $(1-\\alpha)$-Anteil')
def _(): v = (0.01 * 80 + 0.015 * 30) / 0.025; return (f"Verluste 80 (1 %), 30 (3 %): $ES_{{97,5}}=(0{{,}}01\\cdot80+0{{,}}015\\cdot30)/0{{,}}025={de(v,0)}$", v, 50.0, 1e-12)

# ===================== QUANTITATIVE ANALYSIS =====================
@f('QA', 'qa1', 'Additionssatz', r'P(A\cup B) = P(A)+P(B)-P(A\cap B)', 'Bei Disjunktheit entfällt der Schnitt')
def _(): v = 0.3 + 0.4 - 0.12; return ("$P(A)=0{,}3$, $P(B)=0{,}4$, unabhängig: $P(A\\cup B)=" + de(v,2) + "$", v, 1 - 0.7 * 0.6, 1e-12)
@f('QA', 'qa1', 'Bedingte Wahrscheinlichkeit', r'P(A\mid B) = \frac{P(A\cap B)}{P(B)}', 'Unabhängigkeit: $P(A\\mid B)=P(A)$')
def _(): v = 0.06 / 0.2; return (f"$P(A\\cap B)=0{{,}}06$, $P(B)=0{{,}}2$: $P(A\\mid B)={de(v,2)}$", v, 0.3, 1e-12)
@f('QA', 'qa1', 'Satz von Bayes', r'P(A\mid B) = \frac{P(B\mid A)\,P(A)}{P(B\mid A)P(A)+P(B\mid \bar A)P(\bar A)}', 'Aktualisierung einer A-priori-Wahrscheinlichkeit')
def _(): v = 0.9 * 0.05 / (0.9 * 0.05 + 0.1 * 0.95); return (f"Prior 5 %, Trefferquote 90 %, Fehlalarm 10 %: Posterior ${de(v*100,1)}\\%$", v, 45 / (45 + 95), 1e-12)
@f('QA', 'qa2', 'Erwartungswert', r'E[X] = \sum_i x_i\,p_i', 'Linear: $E[a+bX]=a+bE[X]$')
def _(): v = -10 * 0.2 + 5 * 0.5 + 20 * 0.3; return (f"−10 (20 %), 5 (50 %), 20 (30 %): $E[X]={de(v,1)}$", v, 6.5, 1e-12)
@f('QA', 'qa2', 'Varianz', r'\mathrm{Var}(X) = E[X^2]-E[X]^2', '$\\mathrm{Var}(a+bX)=b^2\\mathrm{Var}(X)$')
def _():
    xs, ps = [-10, 5, 20], [0.2, 0.5, 0.3]; m = sum(x*p for x, p in zip(xs, ps)); v = sum(x*x*p for x, p in zip(xs, ps)) - m*m
    return (f"Gleiche Verteilung: $E[X^2]={de(sum(x*x*p for x,p in zip(xs,ps)),1)}$, $\\mathrm{{Var}}={de(v,2)}$", v, sum(p*(x-m)**2 for x, p in zip(xs, ps)), 1e-9)
@f('QA', 'qa2', 'Schiefe und Kurtosis', r'\text{Schiefe}=\frac{E[(X-\mu)^3]}{\sigma^3},\quad \text{Kurtosis}=\frac{E[(X-\mu)^4]}{\sigma^4}', 'Normalverteilung: Schiefe 0, Kurtosis 3 (Überschusskurtosis 0)')
def _():
    xs = [-4, 0, 1, 1, 2]; m = sum(xs)/5; m2 = sum((x-m)**2 for x in xs)/5; m3 = sum((x-m)**3 for x in xs)/5; v = m3/m2**1.5
    e1, e2, e3 = Fr(sum(xs),5), Fr(sum(x*x for x in xs),5), Fr(sum(x**3 for x in xs),5)
    return (f"Daten −4; 0; 1; 1; 2: Schiefe $={de(v,3)}$ (linksschief)", v, float(e3-3*e1*e2+2*e1**3)/float(e2-e1**2)**1.5, 1e-9)
@f('QA', 'qa4', 'Kovarianz und Korrelation', r'\mathrm{Cov}(X,Y)=E[XY]-E[X]E[Y],\quad \rho=\frac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y}', '$-1\\le\\rho\\le1$; misst nur lineare Abhängigkeit')
def _(): v = 0.006 / (0.2 * 0.1); return (f"$\\mathrm{{Cov}}=0{{,}}006$, $\\sigma_X=20\\%$, $\\sigma_Y=10\\%$: $\\rho={de(v,2)}$", v, 0.3, 1e-12)
@f('QA', 'qa4', 'Varianz einer Summe', r'\mathrm{Var}(aX+bY)=a^2\sigma_X^2+b^2\sigma_Y^2+2ab\,\mathrm{Cov}(X,Y)', 'Grundlage jeder Portfoliovarianz')
def _(): v = 4 * 1 + 1 * 4 + 2 * 2 * 1 * 0.5 * 1 * 2; return (f"$a=2$, $b=1$, $\\sigma_X=1$, $\\sigma_Y=2$, $\\rho=0{{,}}5$: $\\mathrm{{Var}}={de(v,0)}$", v, 12.0, 1e-12)
@f('QA', 'qa3', 'Binomialverteilung', r'P(X=k)=\binom{n}{k}p^k(1-p)^{n-k},\quad E=np,\ \mathrm{Var}=np(1-p)', 'Anzahl Erfolge in n unabhängigen Versuchen')
def _(): v = comb(10, 2) * 0.05**2 * 0.95**8; return (f"10 Kredite, PD 5 %: $P(X=2)={de(v*100,2)}\\%$", v, 45 * 0.0025 * 0.95**8, 1e-12)
@f('QA', 'qa3', 'Poisson-Verteilung', r'P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\quad E=\mathrm{Var}=\lambda', 'Seltene Ereignisse je Zeiteinheit')
def _(): v = exp(-3) * 3**2 / 2; return (f"$\\lambda=3$: $P(X=2)={de(v*100,2)}\\%$", v, 4.5 * exp(-3), 1e-12)
@f('QA', 'qa3', 'Standardisierung (Normalverteilung)', r'Z=\frac{X-\mu}{\sigma}\sim N(0,1)', 'Quantile: $z_{0,95}=1{,}645$, $z_{0,975}=1{,}960$, $z_{0,99}=2{,}326$')
def _(): v = 1 - N((14 - 8) / 4); return (f"$X\\sim N(8;4^2)$: $P(X>14)=1-\\Phi(1{{,}}5)={de(v*100,2)}\\%$", v, simpson(phi, 1.5, 12, 4000), 1e-8)
@f('QA', 'qa3', 'Lognormalverteilung', r'\ln X\sim N(\mu,\sigma^2)\Rightarrow E[X]=e^{\mu+\sigma^2/2}', 'Positive, rechtsschiefe Größen (Kurse, Schadenhöhen)')
def _(): v = exp(0.05 + 0.2**2 / 2); return (f"$\\mu=0{{,}}05$, $\\sigma=0{{,}}2$: $E[X]={de(v,4)}$", v, simpson(lambda z: exp(0.05 + 0.2*z) * phi(z), -12, 12, 6000), 1e-9)
@f('QA', 'qa3', 'Student-t-Verteilung', r'\mathrm{Var}(t_\nu)=\frac{\nu}{\nu-2}\quad(\nu>2)', 'Dickere Ränder als die Normalverteilung; $\\nu\\to\\infty$ ⇒ N(0,1)')
def _(): v = 6 / 4; return (f"$\\nu=6$: Varianz ${de(v,2)}$, Standardabweichung ${de(sqrt(v),4)}$", v, 1.5, 1e-12)
@f('QA', 'qa5', 'Standardfehler des Mittelwerts', r'SE(\bar X)=\frac{s}{\sqrt n}', 'Halbe Breite des KI: $z\\cdot SE$')
def _(): v = 5 / sqrt(100); return ("$s=5\\%$, $n=100$: $SE=" + de(v,2) + "\\%$", v, 0.5, 1e-12)
@f('QA', 'qa5', 'Konfidenzintervall', r'\bar x \pm z_{1-\alpha/2}\,\frac{s}{\sqrt n}', 'Kleine Stichprobe, σ unbekannt: t-Quantil')
def _(): z = Ninv(0.975); v = 1.2 + z * 5 / 10; return (f"$\\bar x=1{{,}}2\\%$, $s=5\\%$, $n=100$, 95 %: Obergrenze ${de(v,3)}\\%$", v, 1.2 + bisect(lambda x: N(x) - 0.975, 0, 5) * 0.5, 1e-7)
@f('QA', 'qa5', 't-Test für den Mittelwert', r't=\frac{\bar x-\mu_0}{s/\sqrt n}', 'Verwerfen, wenn $|t|$ > kritischer Wert')
def _(): v = (0.8 - 0) / (4 / sqrt(64)); return (f"$\\bar x=0{{,}}8$, $s=4$, $n=64$: $t={de(v,2)}$ (< 1,96 → nicht signifikant)", v, 1.6, 1e-12)
@f('QA', 'qa5', 'χ²-Test auf Varianz', r'\chi^2=\frac{(n-1)s^2}{\sigma_0^2}', '$n-1$ Freiheitsgrade')
def _(): v = 24 * 2.4**2 / 2**2; return (f"$n=25$, $s=2{{,}}4$, $\\sigma_0=2$: $\\chi^2={de(v,2)}$", v, float(24 * Fr(24,10)**2 / 4), 1e-12)
@f('QA', 'qa6', 'OLS-Schätzer (Einfachregression)', r'\hat\beta=\frac{\mathrm{Cov}(X,Y)}{\mathrm{Var}(X)},\quad \hat\alpha=\bar y-\hat\beta\bar x', 'Minimiert die Summe der quadrierten Residuen')
def _(): b = 0.0045 / 0.0025; a = 0.012 - b * 0.006; return (f"$\\mathrm{{Cov}}=0{{,}}0045$, $\\mathrm{{Var}}(X)=0{{,}}0025$, $\\bar x=0{{,}}6\\%$, $\\bar y=1{{,}}2\\%$: $\\hat\\beta={de(b,1)}$, $\\hat\\alpha={de(a*100,2)}\\%$", a, 0.012 - 1.8 * 0.006, 1e-12)
@f('QA', 'qa6', 'Bestimmtheitsmaß', r'R^2=\frac{ESS}{TSS}=1-\frac{RSS}{TSS}', 'Einfachregression: $R^2=\\rho^2$')
def _(): v = 1 - 40 / 160; return (f"TSS 160, RSS 40: $R^2={de(v,2)}$", v, 120 / 160, 1e-12)
@f('QA', 'qa6', 'Standardfehler und t-Wert eines Koeffizienten', r't=\frac{\hat\beta-\beta_0}{SE(\hat\beta)}', 'Faustregel: $|t|>2$ ⇒ signifikant bei 5 %')
def _(): v = (1.3 - 1) / 0.12; return (f"$\\hat\\beta=1{{,}}3$, $SE=0{{,}}12$, $H_0:\\beta=1$: $t={de(v,2)}$", v, 2.5, 1e-12)
@f('QA', 'qa7', 'Bereinigtes R²', r'\bar R^2 = 1-(1-R^2)\frac{n-1}{n-k-1}', 'Bestraft zusätzliche Regressoren')
def _(): v = 1 - 0.4 * 59 / 56; return (f"$R^2=0{{,}}6$, $n=60$, $k=3$: $\\bar R^2={de(v,4)}$", v, float(1 - Fr(4,10) * Fr(59,56)), 1e-12)
@f('QA', 'qa7', 'F-Statistik (Gesamtsignifikanz)', r'F=\frac{ESS/k}{RSS/(n-k-1)}=\frac{R^2/k}{(1-R^2)/(n-k-1)}', 'H₀: alle Steigungen = 0')
def _(): v = (0.3 / 3) / (0.7 / 56); return (f"$R^2=0{{,}}3$, $k=3$, $n=60$: $F={de(v,2)}$", v, (30/3)/(70/56), 1e-12)
@f('QA', 'qa7', 'Variance Inflation Factor', r'VIF_j=\frac{1}{1-R_j^2}', '$R_j^2$ aus Regression von $X_j$ auf die übrigen Regressoren; VIF > 10 ⇒ starke Multikollinearität')
def _(): v = 1 / (1 - 0.92); return (f"$R_j^2=0{{,}}92$: $VIF={de(v,1)}$", v, 12.5, 1e-9)
@f('QA', 'qa8', 'AR(1): Mittelwert und Varianz', r'Y_t=c+\phi Y_{t-1}+\varepsilon_t:\ \mu=\frac{c}{1-\phi},\ \gamma_0=\frac{\sigma^2}{1-\phi^2}', 'Stationär für $|\\phi|<1$; ACF $\\rho_h=\\phi^h$')
def _(): v = 0.6 / (1 - 0.7); return (f"$c=0{{,}}6$, $\\phi=0{{,}}7$: $\\mu={de(v,1)}$, $\\gamma_0={de(1/(1-0.49),4)}\\sigma^2$", v, sum(0.6 * 0.7**i for i in range(3000)), 1e-9)
@f('QA', 'qa8', 'AR(1)-Prognose', r'E_T[Y_{T+h}]=\mu+\phi^h\,(Y_T-\mu)', 'Prognose kehrt geometrisch zum Mittelwert zurück')
def _():
    v = 2 + 0.7**2 * (5 - 2); x = 5
    for _ in range(2): x = 0.6 + 0.7 * x
    return (f"$\\mu=2$, $\\phi=0{{,}}7$, $Y_T=5$, $h=2$: Prognose ${de(v,2)}$", v, x, 1e-12)
@f('QA', 'qa8', 'Informationskriterien', r'AIC=n\ln\frac{RSS}{n}+2k,\quad BIC=n\ln\frac{RSS}{n}+k\ln n', 'Kleiner ist besser; BIC bestraft Parameter stärker (ab n ≥ 8)')
def _(): v = 100 * log(50 / 100) + 3 * log(100); return (f"$n=100$, RSS 50, $k=3$: $BIC={de(v,2)}$", v, 100 * (log(50) - log(100)) + 3 * log(100), 1e-9)
@f('QA', 'qa9', 'EWMA-Varianz', r'\sigma_t^2=\lambda\sigma_{t-1}^2+(1-\lambda)r_{t-1}^2', 'RiskMetrics: $\\lambda=0{,}94$ (täglich)')
def _(): v = sqrt(0.94 * 1.0**2 + 0.06 * 3**2); return (f"$\\sigma_{{t-1}}=1\\%$, $r=-3\\%$: $\\sigma_t={de(v,4)}\\%$", v, sqrt(1.48), 1e-12)
@f('QA', 'qa9', 'GARCH(1,1)', r'\sigma_t^2=\omega+\alpha r_{t-1}^2+\beta\sigma_{t-1}^2,\quad V_L=\frac{\omega}{1-\alpha-\beta}', 'Mean Reversion zur langfristigen Varianz $V_L$')
def _(): v = sqrt(2e-6 / (1 - 0.08 - 0.9)); return (f"$\\omega=2\\cdot10^{{-6}}$, $\\alpha=0{{,}}08$, $\\beta=0{{,}}9$: $\\sigma_L={de(v*100,3)}\\%$ täglich", v, sqrt(1e-4), 1e-12)
@f('QA', 'qa9', 'GARCH-Varianzprognose', r'E[\sigma_{t+k}^2]=V_L+(\alpha+\beta)^k(\sigma_t^2-V_L)', 'Persistenz $\\alpha+\\beta$ bestimmt die Geschwindigkeit der Rückkehr')
def _():
    VL = 1e-4; s2 = 0.02**2; v = VL + 0.98**10 * (s2 - VL); x = s2
    for _ in range(10): x = 2e-6 + 0.98 * x
    return (f"Wie oben, $\\sigma_t=2\\%$, $k=10$: $\\sigma={de(sqrt(v)*100,4)}\\%$", v, x, 1e-15)
@f('QA', 'qa9', 'Wurzel-Zeit-Regel', r'\sigma_T=\sigma_1\sqrt T', 'Nur bei unabhängigen, identisch verteilten Renditen')
def _(): v = 0.012 * sqrt(250); return (f"Tagesvola 1,2 %: Jahresvola ${de(v*100,2)}\\%$ (250 Tage)", v, sqrt(250 * 0.012**2), 1e-12)
@f('QA', 'qa10', 'Monte-Carlo-Standardfehler', r'SE=\frac{\hat\sigma}{\sqrt n}', 'Halber Fehler ⇒ vierfache Pfadanzahl')
def _(): v = (10 / 0.1) ** 2; return (f"$\\hat\\sigma=10$, Ziel-SE 0,1: $n={de(v,0)}$ Pfade", v, bisect(lambda n: 10/sqrt(n) - 0.1, 1, 1e8), 1e-3)

# ===================== FINANCIAL MARKETS & PRODUCTS =====================
@f('FMP', 'fmp3', 'Minimum-Varianz-Hedge-Ratio', r'h^*=\rho\,\frac{\sigma_S}{\sigma_F}', 'Hedge-Effektivität $=\\rho^2$')
def _(): v = 0.9 * 0.012 / 0.015; return (f"$\\rho=0{{,}}9$, $\\sigma_S=1{{,}}2\\%$, $\\sigma_F=1{{,}}5\\%$: $h^*={de(v,2)}$", v, (0.9 * 0.012 * 0.015) / 0.015**2, 1e-12)
@f('FMP', 'fmp3', 'Optimale Kontraktzahl', r'N^*=h^*\,\frac{Q_A}{Q_F}\quad\text{(Tailing: } N^*=h^*\tfrac{V_A}{V_F})', '$Q_A$ abzusichernde Menge, $Q_F$ Kontraktgröße')
def _(): v = 0.72 * 2_000_000 / 42_000; return (f"$h^*=0{{,}}72$, 2 Mio. Gallonen, Kontrakt 42.000: $N^*={de(v,2)}$", v, float(Fr(72,100) * 2_000_000 / 42_000), 1e-9)
@f('FMP', 'fmp3', 'Beta-Anpassung mit Indexfutures', r'N=(\beta^*-\beta)\,\frac{P}{F\cdot m}', 'Negativ ⇒ Futures verkaufen')
def _(): v = (0.5 - 1.2) * 50e6 / (5000 * 50); return (f"P 50 Mio., $\\beta=1{{,}}2\\to0{{,}}5$, F 5.000, m 50: $N={de(v,0)}$", v, -140.0, 1e-9)
@f('FMP', 'fmp3', 'Basis und effektiver Preis', r'b=S-F,\quad \text{Effektivpreis}=F_1+b_2', 'Short Hedge: Verkaufspreis $S_2+(F_1-F_2)$')
def _(): v = 80 + (74 - 75.2); return (f"$F_1=80$, im Juli $S_2=74$, $F_2=75{{,}}2$: Effektivpreis ${de(v,2)}$", v, 74 + (80 - 75.2), 1e-12)
@f('FMP', 'fmp4', 'Forward ohne Erträge', r'F_0=S_0\,e^{rT}', 'Cash-and-Carry-Arbitrage erzwingt die Gleichheit')
def _(): v = 50 * exp(0.04 * 0.5); return (f"$S=50$, $r=4\\%$, $T=0{{,}}5$: $F={de(v,3)}$", v, 50 / exp(-0.02), 1e-12)
@f('FMP', 'fmp4', 'Forward mit bekannten Erträgen', r'F_0=(S_0-I)\,e^{rT}', '$I$: Barwert der Erträge (z. B. Dividenden, Kupons)')
def _(): I = 1 * exp(-0.04 * 0.25); v = (50 - I) * exp(0.04 * 0.5); return (f"Wie oben, Dividende 1 nach 3 Monaten: $F={de(v,3)}$", v, 50 * exp(0.02) - exp(0.04 * 0.25), 1e-12)
@f('FMP', 'fmp4', 'Forward mit Ertragsrendite', r'F_0=S_0\,e^{(r-q)T}', 'q: stetige Dividendenrendite bzw. ausländischer Zins')
def _(): v = 4000 * exp((0.04 - 0.015) * 0.5); return (f"Index 4.000, $r=4\\%$, $q=1{{,}}5\\%$, $T=0{{,}}5$: $F={de(v,2)}$", v, 4000 * exp(0.02) / exp(0.0075), 1e-9)
@f('FMP', 'fmp4', 'Gedeckte Zinsparität', r'F_0=S_0\,e^{(r_d-r_f)T}', 'S in Heimatwährung je Einheit Fremdwährung')
def _(): v = 1.10 * exp((0.045 - 0.025) * 1); return (f"EUR/USD 1,10, $r_{{USD}}=4{{,}}5\\%$, $r_{{EUR}}=2{{,}}5\\%$: $F={de(v,4)}$", v, 1.10 * exp(0.045) / exp(0.025), 1e-12)
@f('FMP', 'fmp4', 'Commodity-Forward', r'F_0=(S_0+U)\,e^{(r-y)T}', 'U Barwert der Lagerkosten, y Convenience Yield')
def _(): U = 5 * exp(-0.04 * 0.5); v = (1900 + U) * exp(0.04); return (f"Gold 1.900, Lagerkosten 5 in 6 Monaten, $r=4\\%$, $y=0$: $F={de(v,2)}$", v, 1900 * exp(0.04) + 5 * exp(0.02), 1e-9)
@f('FMP', 'fmp4', 'Wert eines bestehenden Forwards', r'f=(F_0-K)\,e^{-rT}', 'Long-Forward; ohne Erträge gleich $S_0-Ke^{-rT}$')
def _(): v = (100 * exp(0.03 * 0.5) - 98) * exp(-0.03 * 0.5); return (f"$S=100$, $K=98$, $r=3\\%$, $T=0{{,}}5$: $f={de(v,3)}$", v, 100 - 98 * exp(-0.015), 1e-12)
@f('FMP', 'fmp5', 'Umrechnung Verzinsungsarten', r'r_c=m\ln\!\left(1+\frac{R_m}{m}\right),\quad R_m=m\,(e^{r_c/m}-1)', 'm: Verzinsungen pro Jahr')
def _(): v = 2 * log(1 + 0.06 / 2); return (f"6 % halbjährlich ⇒ stetig ${de(v*100,4)}\\%$", v, bisect(lambda x: exp(x) - 1.03**2, 0, 1), 1e-10)
@f('FMP', 'fmp5', 'Forward-Zins (stetig)', r'R_F=\frac{R_2T_2-R_1T_1}{T_2-T_1}', 'Aus Zerozinsen; bei steigender Kurve $R_F>R_2$')
def _(): v = (0.04 * 2 - 0.03 * 1) / 1; return (f"$R_1=3\\%$, $R_2=4\\%$: $R_F={de(v*100,1)}\\%$", v, log(exp(0.08) / exp(0.03)), 1e-12)
@f('FMP', 'fmp5', 'Forward-Zins (diskret)', r'(1+f_{1,2})^{T_2-T_1}=\frac{(1+r_2)^{T_2}}{(1+r_1)^{T_1}}', 'Jährliche Verzinsung')
def _(): v = 1.035**2 / 1.03 - 1; return (f"$r_1=3\\%$, $r_2=3{{,}}5\\%$: $f={de(v*100,3)}\\%$", v, (1 / 1.035**2) ** -1 * (1 / 1.03) - 1, 1e-12)
@f('FMP', 'fmp5', 'FRA-Ausgleichszahlung', r'\text{Zahlung}=\frac{N\,(L-K)\,\tau}{1+L\tau}', 'Zahlung zu Periodenbeginn (abgezinst); Käufer erhält bei $L>K$')
def _(): v = 10e6 * (0.042 - 0.04) * 0.5 / (1 + 0.042 * 0.5); return (f"N 10 Mio., $K=4\\%$, $L=4{{,}}2\\%$, 6 Monate: ${de(v,2)}$ EUR", v, float(10_000_000 * Fr(2,1000) * Fr(1,2) / (1 + Fr(42,1000) * Fr(1,2))), 1e-6)
@f('FMP', 'fmp6', 'Par-Swapsatz', r's=\frac{1-D_n}{\sum_{i=1}^n D_i}', 'Bei jährlichen Zahlungen; $D_i$ Diskontfaktoren')
def _(): D = [0.97, 0.94, 0.905]; v = (1 - D[-1]) / sum(D); return ("$D=(0{,}97;0{,}94;0{,}905)$: $s=" + de(v*100,3) + "\\%$", v, bisect(lambda k: k * sum(D) + D[-1] - 1, 0, 1), 1e-10)
@f('FMP', 'fmp6', 'Swapwert (Bond-Ansatz)', r'V_{\text{Receiver}}=B_{\text{fix}}-B_{\text{var}}', 'Direkt nach dem Fixing gilt $B_{var}=N$')
def _():
    D = [0.97, 0.94, 0.905]; v = 4 * sum(D) + 100 * D[-1] - 100
    prev, alt = 1.0, 0.0
    for d in D: alt += (0.04 - (prev / d - 1)) * 100 * d; prev = d
    return ("Receiver 4 % auf 100, gleiche Diskontfaktoren: $V=" + de(v,3) + "$", v, alt, 1e-9)
@f('FMP', 'fmp6', 'Duration-basierter Futures-Hedge', r'N^*=\frac{P\,D_P}{V_F\,D_F}', '$V_F$ Kontraktwert, $D_F$ Duration des CTD')
def _(): v = 20e6 * 7.0 / (110_000 * 6.5); return (f"P 20 Mio., $D_P=7$, $V_F=110.000$, $D_F=6{{,}}5$: $N^*={de(v,1)}$", v, float(Fr(20_000_000 * 7) / (110_000 * Fr(65,10))), 1e-9)
@f('FMP', 'fmp6', 'Lieferung beim Bond-Future', r'\text{Erhalt}=F_{\text{quot}}\cdot CF+AI,\quad \text{Kosten}=P_{\text{quot}}-F_{\text{quot}}\cdot CF', 'CTD = Anleihe mit den niedrigsten Lieferkosten')
def _(): v = 112 * 1.05 + 1.2; return (f"$F=112$, $CF=1{{,}}05$, Stückzins 1,2: Erhalt ${de(v,2)}$", v, 118.8, 1e-9)
@f('FMP', 'fmp6', 'Konvexitätsanpassung', r'\text{Forward}=\text{Futures-Satz}-\tfrac12\sigma^2t_1t_2', 'Ho-Lee; $t_1$ Beginn, $t_2$ Ende des Zinszeitraums')
def _(): v = 0.04 - 0.5 * 0.012**2 * 6 * 6.25; return (f"Futures-Satz 4 %, $\\sigma=1{{,}}2\\%$, $t_1=6$: Forward ${de(v*100,3)}\\%$", v, 0.04 - 0.0027, 1e-12)
@f('FMP', 'fmp7', 'Put-Call-Parität', r'c+Ke^{-rT}=p+S_0', 'Europäische Optionen, gleicher Strike und Laufzeit; mit Dividenden $S_0-PV(D)$')
def _(): v = 4 + 50 * exp(-0.04 * 0.5) - 52; return (f"$c=4$, $K=50$, $S=52$, $r=4\\%$, $T=0{{,}}5$: $p={de(v,3)}$", v, 4 - 52 + 50 / exp(0.02), 1e-12)
@f('FMP', 'fmp7', 'Wertgrenzen europäischer Optionen', r'\max(S_0-Ke^{-rT},0)\le c\le S_0,\quad \max(Ke^{-rT}-S_0,0)\le p\le Ke^{-rT}', 'Ohne Dividenden')
def _(): v = 60 - 50 * exp(-0.05); return (f"$S=60$, $K=50$, $r=5\\%$, $T=1$: $c\\ge{de(v,3)}$", v, 60 - 50 / exp(0.05), 1e-12)
@f('FMP', 'fmp7', 'Spread-Auszahlungen', r'\text{Bull Call: }\max(S-K_1,0)-\max(S-K_2,0)', 'Gewinn = Auszahlung − Nettoprämie')
def _(): v = max(108 - 100, 0) - max(108 - 110, 0) - (6 - 2); return (f"$K_1=100$ (6), $K_2=110$ (2), $S_T=108$: Gewinn ${de(v,0)}$", v, 4.0, 1e-12)
@f('FMP', 'fmp7', 'Straddle-Break-even', r'S_T = K \pm (c+p)', 'Long Straddle gewinnt bei großen Bewegungen')
def _(): v = 50 + 4 + 3; return (f"$K=50$, $c=4$, $p=3$: Break-evens 43 und ${de(v,0)}$", v, 57.0, 1e-12)
@f('FMP', 'fmp8', 'Cash-or-Nothing-Call', r'c_{\text{bin}}=Q\,e^{-rT}N(d_2)', 'Zahlt Q, wenn $S_T>K$')
def _():
    d2 = (log(100 / 105) + (0.03 - 0.02) * 1) / 0.2; v = 10 * exp(-0.03) * N(d2)
    m = log(100) + (0.03 - 0.02); alt = 10 * exp(-0.03) * simpson(phi, (log(105) - m) / 0.2, 12, 6000)
    return (f"Q 10, S 100, K 105, σ 20 %, r 3 %, T 1: $c={de(v,3)}$", v, alt, 1e-7)
@f('FMP', 'fmp8', 'Asiatische Option (Average Price)', r'\text{Auszahlung}=\max(\bar S-K,0)', 'Mittelwertbildung senkt die Volatilität ⇒ günstiger')
def _(): v = max((98 + 103 + 107 + 104) / 4 - 100, 0); return (f"Kurse 98; 103; 107; 104, K 100: Auszahlung ${de(v,0)}$", v, 3.0, 1e-12)
@f('FMP', 'fmp9', 'Kreuzkurs', r'\frac{JPY}{EUR}=\frac{USD}{EUR}\cdot\frac{JPY}{USD}', 'Einheiten kürzen sich')
def _(): v = 1.09 * 150; return (f"EUR/USD 1,09, USD/JPY 150: EUR/JPY ${de(v,1)}$", v, 163.5, 1e-9)
@f('FMP', 'fmp9', 'Ausfallintensität aus Spread', r'\lambda\approx\frac{s}{1-R},\quad PD_T=1-e^{-\lambda T}', 'Risikoneutral; s Credit Spread, R Recovery')
def _(): lam = 0.015 / 0.6; v = 1 - exp(-lam * 5); return (f"Spread 150 bp, R 40 %: $\\lambda={de(lam*100,2)}\\%$, $PD_5={de(v*100,2)}\\%$", v, 1 - (1 - lam / 10000) ** 50000, 1e-5)
@f('FMP', 'fmp9', 'Stückzinsen', r'AI=\frac{c}{m}\cdot\frac{\text{Tage seit Kupon}}{\text{Tage der Periode}}', 'Act/Act (Staatsanleihen), 30/360 (viele Corporates)')
def _(): v = 5 / 2 * 60 / 181; return (f"5 % halbjährlich, 60 von 181 Tagen: $AI={de(v,4)}$", v, float(Fr(5,2) * Fr(60,181)), 1e-12)
@f('FMP', 'fmp10', 'Annuität (Hypothek)', r'A=L\,\frac{i}{1-(1+i)^{-n}}', 'Monatszins $i=y/12$, n Monate')
def _():
    L, i, n = 300000, 0.045 / 12, 360; v = L * i / (1 - (1 + i) ** -n)
    def bal(p):
        b = L
        for _ in range(n): b = b * (1 + i) - p
        return b
    return (f"300.000, 4,5 %, 30 Jahre: Rate ${de(v,2)}$", v, bisect(bal, 0, L), 1e-5)
@f('FMP', 'fmp10', 'CPR ↔ SMM', r'SMM=1-(1-CPR)^{1/12}', 'PSA 100 %: CPR steigt um 0,2 %-Pkt. je Monat bis 6 % (Monat 30)')
def _(): v = 1 - (1 - 0.06) ** (1 / 12); return (f"CPR 6 %: $SMM={de(v*100,4)}\\%$", v, bisect(lambda x: (1 - x) ** 12 - 0.94, 0, 0.5), 1e-10)
@f('FMP', 'fmp1', 'Combined und Operating Ratio', r'CR=\text{Schadenquote}+\text{Kostenquote},\quad OR=CR-\text{Kapitalanlagequote}', 'Unter 100 % profitabel')
def _(): v = 0.70 + 0.28 - 0.06; return ("Schaden 70 %, Kosten 28 %, Kapitalanlagen 6 %: $OR=" + de(v*100,0) + "\\%$", v, 0.92, 1e-12)
@f('FMP', 'fmp1', 'NAV je Anteil', r'NAV=\frac{\text{Vermögen}-\text{Verbindlichkeiten}}{\text{Anteile}}', 'Offene Fonds geben zum NAV aus und nehmen zurück')
def _(): v = (820 - 20) / 40; return (f"820 Mio. Vermögen, 20 Mio. Verbindlichkeiten, 40 Mio. Anteile: ${de(v,0)}$ EUR", v, 20.0, 1e-12)
@f('FMP', 'fmp2', 'Margin Call (Short-Futures)', r'F_{\text{Call}}=F_0+\frac{IM-MM}{n\cdot\text{Kontraktgröße}}', 'Long: Minuszeichen')
def _(): v = 80 + (6000 - 4500) / (5 * 1000); return (f"Short 5 × 1.000 zu 80, IM 6.000, MM 4.500: Call ab ${de(v,2)}$", v, 80.3, 1e-12)

# ===================== VALUATION & RISK MODELS =====================
@f('VRM', 'vrm2', 'Parametrischer VaR (Normal)', r'VaR=(z_\alpha\,\sigma\sqrt{h}-\mu h)\,V', 'Häufig $\\mu\\approx0$ für kurze Horizonte')
def _(): v = Ninv(0.99) * 0.012 * sqrt(10) * 50; return (f"V 50 Mio., Tagesvola 1,2 %, 10 Tage, 99 %: $VaR={de(v,3)}$ Mio.", v, bisect(lambda x: N(x) - 0.99, 0, 6) * 0.012 * sqrt(10) * 50, 1e-7)
@f('VRM', 'vrm2', 'Portfolio-VaR (Delta-Normal)', r'VaR_P=z\sqrt{w^\top\Sigma\,w}', 'Diversifizierter VaR ≤ Summe der Einzel-VaRs')
def _():
    w, s, r = [30, 20], [0.01, 0.02], 0.3; v = Ninv(0.99) * sqrt((w[0]*s[0])**2 + (w[1]*s[1])**2 + 2*r*w[0]*w[1]*s[0]*s[1])
    v1, v2 = Ninv(0.99)*w[0]*s[0], Ninv(0.99)*w[1]*s[1]
    return (f"30 Mio. (1 %), 20 Mio. (2 %), ρ 0,3, 99 %: $VaR_P={de(v,3)}$", v, sqrt(v1*v1 + v2*v2 + 2*r*v1*v2), 1e-9)
@f('VRM', 'vrm2', 'Komponenten-VaR', r'CVaR_i=w_i\,\frac{\partial VaR}{\partial w_i}=z\,\frac{w_i(\Sigma w)_i}{\sigma_P}', '$\\sum_i CVaR_i=VaR_P$')
def _():
    w, s, r = [30, 20], [0.01, 0.02], 0.3; z = Ninv(0.99); cov = r*s[0]*s[1]; sp = sqrt((w[0]*s[0])**2 + (w[1]*s[1])**2 + 2*cov*w[0]*w[1])
    v = z * w[0] * (w[0]*s[0]**2 + w[1]*cov) / sp; tot = z * sp; other = z * w[1] * (w[1]*s[1]**2 + w[0]*cov) / sp
    return (f"Wie oben: $CVaR_1={de(v,3)}$ Mio. (Gesamt {de(tot,3)})", v, tot - other, 1e-9)
@f('VRM', 'vrm2', 'Lognormaler VaR', r'VaR=V\,(1-e^{\mu-z\sigma})', 'Verlust kann V nie übersteigen')
def _(): v = 100 * (1 - exp(0.06 - Ninv(0.99) * 0.25)); return (f"V 100, $\\mu=6\\%$, $\\sigma=25\\%$, 99 %: $VaR={de(v,3)}$", v, 100 * (1 - bisect(lambda x: N((log(x) - 0.06) / 0.25) - 0.01, 1e-6, 5)), 1e-6)
@f('VRM', 'vrm1', 'Expected Shortfall (Normal)', r'ES_\alpha=\sigma\,\frac{\varphi(z_\alpha)}{1-\alpha}-\mu', 'ES 97,5 % ≈ VaR 99 % bei Normalverteilung')
def _(): z = Ninv(0.975); v = phi(z) / 0.025 * 1.0; return (f"$\\sigma=1$, $\\mu=0$: $ES_{{97,5}}={de(v,4)}$ vs. $VaR_{{99}}={de(Ninv(0.99),4)}$", v, simpson(lambda u: u * phi(u), z, 12, 6000) / 0.025, 1e-7)
@f('VRM', 'vrm1', 'VaR-Skalierung', r'VaR_{h,\alpha_2}=VaR_{1,\alpha_1}\cdot\frac{z_{\alpha_2}}{z_{\alpha_1}}\sqrt h', 'Normalverteilung, μ = 0, i. i. d.')
def _(): v = 2 * Ninv(0.99) / Ninv(0.95) * sqrt(10); return (f"1-Tages-VaR 95 % = 2: 10-Tages-VaR 99 % $={de(v,3)}$", v, 2 / 1.6448536269514722 * 2.3263478740408408 * sqrt(10), 1e-9)
@f('VRM', 'vrm2', 'Backtesting (z-Test)', r'z=\frac{x-pT}{\sqrt{p(1-p)T}}', 'x Überschreitungen in T Tagen, p = 1 − Konfidenz')
def _(): v = (8 - 2.5) / sqrt(0.01 * 0.99 * 250); return (f"99 %-VaR, 250 Tage, 8 Überschreitungen: $z={de(v,3)}$", v, 5.5 / sqrt(2.475), 1e-12)
@f('VRM', 'vrm2', 'Kupiec-POF-Test', r'LR=-2\ln\!\big[(1-p)^{T-x}p^x\big]+2\ln\!\big[(1-\tfrac xT)^{T-x}(\tfrac xT)^x\big]', 'χ²(1); kritisch 3,84 (95 %)')
def _():
    T, x, p = 250, 7, 0.01; v = -2 * log((1-p)**(T-x) * p**x) + 2 * log((1-x/T)**(T-x) * (x/T)**x)
    return (f"250 Tage, 7 Überschreitungen: $LR={de(v,3)}$", v, -2 * log((comb(T,x)*p**x*(1-p)**(T-x)) / (comb(T,x)*(x/T)**x*(1-x/T)**(T-x))), 1e-9)
@f('VRM', 'vrm3', 'Cornish-Fisher-Quantil', r'z_{cf}=z+\tfrac16(z^2-1)S+\tfrac1{24}(z^3-3z)K-\tfrac1{36}(2z^3-5z)S^2', 'S Schiefe, K Überschusskurtosis (Renditequantil, z < 0)')
def _():
    z = -Ninv(0.99); S, K = -0.5, 2.0; v = z + (z*z - 1) * S / 6 + (z**3 - 3*z) * K / 24 - (2*z**3 - 5*z) * S*S / 36
    return (f"99 %, S = −0,5, K = 2: $z_{{cf}}={de(v,4)}$ (statt −2,3263)", v, z + ((z*z-1)*S*4 + (z**3-3*z)*K - (2*z**3-5*z)*S*S*2/3) / 24, 1e-12)
@f('VRM', 'vrm4', 'Anleihepreis aus Kassazinsen', r'P=\sum_{t}\frac{CF_t}{(1+s_t/m)^{mt}}', 'Jeder Cashflow mit seinem eigenen Zerozins')
def _():
    s = [0.03, 0.032, 0.035, 0.037]; v = sum((2 + (100 if i == 3 else 0)) / (1 + s[i] / 2) ** (i + 1) for i in range(4))
    return ("4 % halbjährlich, 2 Jahre, Spots 3; 3,2; 3,5; 3,7 %: $P=" + de(v,3) + "$", v, sum(c * (1 + s[i]/2) ** -(i+1) for i, c in enumerate([2, 2, 2, 102])), 1e-12)
@f('VRM', 'vrm4', 'Rendite bis Fälligkeit (YTM)', r'P=\sum_{t}\frac{CF_t}{(1+y/m)^{mt}}', 'Iterativ lösen; unterstellt Wiederanlage zu y')
def _():
    cf = [3, 3, 3, 103]; P = 98.0; v = bisect(lambda y: sum(c / (1 + y / 2) ** (i + 1) for i, c in enumerate(cf)) - P, 0, 1)
    x = 0.05
    for _ in range(60):
        g = sum(c / (1 + x/2) ** (i+1) for i, c in enumerate(cf)) - P; dg = sum(-(i+1)/2 * c / (1 + x/2) ** (i+2) for i, c in enumerate(cf)); x -= g / dg
    return (f"6 % halbjährlich, 2 Jahre, Kurs 98: $y={de(v*100,3)}\\%$", v, x, 1e-10)
@f('VRM', 'vrm4', 'Bootstrapping', r'D_n=\frac{1-c\sum_{i<n}D_i}{1+c}', 'Par-Anleihen (Kurs 1, Kupon c); Zerozins $z_n=D_n^{-1/n}-1$')
def _():
    d1 = 1 / 1.03; d2 = (1 - 0.035 * d1) / 1.035; v = d2 ** -0.5 - 1
    return (f"Par-Kupons 3 % (1 J.), 3,5 % (2 J.): $z_2={de(v*100,4)}\\%$", v, bisect(lambda z: 3.5 / 1.03 + 103.5 / (1 + z) ** 2 - 100, 0, 1), 1e-10)
@f('VRM', 'vrm4', 'Par-Rendite', r'c_{\text{par}}=m\,\frac{1-D_n}{\sum_{i} D_i}', 'Kupon, bei dem der Kurs 100 ist')
def _():
    D = [1 / 1.03 ** 0.5, 1 / 1.032, 1 / 1.034 ** 1.5, 1 / 1.035 ** 2]; v = 2 * (1 - D[-1]) / sum(D)
    return ("Diskontfaktoren aus Zerozinsen 3; 3,2; 3,4; 3,5 % (jährl.): Par-Kupon $" + de(v*100,3) + "\\%$", v, bisect(lambda c: c/2 * sum(D) + D[-1] - 1, 0, 1), 1e-10)
@f('VRM', 'vrm5', 'Macaulay- und modifizierte Duration', r'D_{Mac}=\frac{1}{P}\sum_t t\,\frac{CF_t}{(1+y/m)^{mt}},\quad D_{mod}=\frac{D_{Mac}}{1+y/m}', '$\\Delta P/P\\approx-D_{mod}\\Delta y$')
def _():
    cf = [(0.5*(i+1), 2.5 + (100 if i == 9 else 0)) for i in range(10)]; y = 0.04
    P = sum(c / (1 + y/2) ** (2*t) for t, c in cf); mac = sum(t * c / (1 + y/2) ** (2*t) for t, c in cf) / P; v = mac / (1 + y/2)
    pv = lambda yy: sum(c / (1 + yy/2) ** (2*t) for t, c in cf)
    return (f"5 % halbjährlich, 5 Jahre, $y=4\\%$: $D_{{Mac}}={de(mac,4)}$, $D_{{mod}}={de(v,4)}$", v, -(pv(y + 1e-6) - pv(y - 1e-6)) / 2e-6 / P, 1e-5)
@f('VRM', 'vrm5', 'Konvexität', r'C=\frac{1}{P}\frac{\partial^2P}{\partial y^2}\approx\frac{P_++P_--2P_0}{P_0\,(\Delta y)^2}', 'Positive Konvexität: Kurs steigt stärker als er fällt')
def _():
    pv = lambda y: 100 / (1 + y) ** 10; y = 0.05; v = 10 * 11 / (1 + y) ** 2
    return (f"Zerobond 10 J., jährlich, $y=5\\%$: $C={de(v,3)}$", v, (pv(y + 1e-4) + pv(y - 1e-4) - 2 * pv(y)) / (1e-8 * pv(y)), 1e-3)
@f('VRM', 'vrm5', 'Duration-Konvexitäts-Näherung', r'\Delta P\approx P\left(-D_{mod}\Delta y+\tfrac12C(\Delta y)^2\right)', 'Für größere Renditeänderungen')
def _(): v = 100 * (-7 * 0.01 + 0.5 * 60 * 0.0001); return (f"P 100, $D=7$, $C=60$, $\\Delta y=+100$ bp: $\\Delta P={de(v,2)}$", v, -7 + 0.3, 1e-12)
@f('VRM', 'vrm5', 'DV01 / PV01', r'DV01=-\frac{\Delta P}{10\,000\cdot\Delta y}\approx D_{mod}\cdot P\cdot0{,}0001', 'Preisänderung je Basispunkt')
def _(): v = 7.2 * 101.5 * 0.0001; return (f"$D_{{mod}}=7{{,}}2$, P 101,5: DV01 ${de(v,5)}$ je 100", v, 0.073080, 1e-9)
@f('VRM', 'vrm5', 'DV01-Hedge', r'N_H=N_A\,\frac{DV01_A}{DV01_H}', 'Hedge-Nominal (gegenläufig)')
def _(): v = 10 * 0.0731 / 0.0452; return (f"10 Mio. mit DV01 0,0731, Hedge DV01 0,0452: ${de(v,3)}$ Mio. verkaufen", v, float(10 * Fr(731,10000) / Fr(452,10000)), 1e-12)
@f('VRM', 'vrm5', 'Effektive Duration', r'D_{\text{eff}}=\frac{P_--P_+}{2\,P_0\,\Delta y}', 'Für Anleihen mit Optionen (kündbar, MBS)')
def _(): v = (101.8 - 98.4) / (2 * 100 * 0.005); return (f"$P_-=101{{,}}8$, $P_+=98{{,}}4$, $P_0=100$, $\\Delta y=50$ bp: $D_{{eff}}={de(v,2)}$", v, 3.4, 1e-9)
@f('VRM', 'vrm6', 'CRR-Binomialparameter', r'u=e^{\sigma\sqrt{\Delta t}},\ d=\frac1u,\ p=\frac{e^{(r-q)\Delta t}-d}{u-d}', 'Risikoneutrale Bewertung: Erwartungswert unter p, diskontiert mit r')
def _():
    u = exp(0.3 * sqrt(0.5)); d = 1 / u; v = (exp(0.04 * 0.5) - d) / (u - d)
    return (f"$\\sigma=30\\%$, $\\Delta t=0{{,}}5$, $r=4\\%$: $u={de(u,4)}$, $p={de(v,4)}$", v, bisect(lambda q: q * u + (1 - q) * d - exp(0.02), 0, 1), 1e-10)
@f('VRM', 'vrm6', 'Einperiodiger Optionswert', r'f=e^{-r\Delta t}\,[p f_u+(1-p)f_d]', 'Replikation: $\\Delta=\\frac{f_u-f_d}{S_u-S_d}$')
def _():
    S, K, u, d, r = 100, 100, 1.2, 0.85, 0.05; p = (exp(r) - d) / (u - d); v = exp(-r) * p * 20
    delta = 20 / (120 - 85); B = (0 - delta * 85) * exp(-r)
    return (f"S 100, K 100, u 1,2, d 0,85, r 5 %: Call ${de(v,3)}$", v, delta * 100 + B, 1e-9)
@f('VRM', 'vrm7', 'Black-Scholes-Merton', r'c=S_0e^{-qT}N(d_1)-Ke^{-rT}N(d_2),\ d_{1,2}=\frac{\ln(S_0/K)+(r-q\pm\sigma^2/2)T}{\sigma\sqrt T}', 'Put: $p=Ke^{-rT}N(-d_2)-S_0e^{-qT}N(-d_1)$')
def _():
    v = bsm_call(100, 100, 0.03, 0.2, 1); m = log(100) + (0.03 - 0.02) * 1
    return (f"S = K = 100, r 3 %, σ 20 %, T 1: $c={de(v,4)}$", v, exp(-0.03) * simpson(lambda z: max(exp(m + 0.2 * z) - 100, 0) * phi(z), -12, 12, 12000), 1e-5)
@f('VRM', 'vrm8', 'Delta', r'\Delta_c=e^{-qT}N(d_1),\quad \Delta_p=e^{-qT}[N(d_1)-1]', 'Anzahl Aktien für Delta-Hedging')
def _():
    d1 = (log(1) + (0.03 + 0.02) * 1) / 0.2; v = N(d1)
    return (f"Wie BSM-Beispiel: $\\Delta_c={de(v,4)}$", v, (bsm_call(100 + 1e-4, 100, 0.03, 0.2, 1) - bsm_call(100 - 1e-4, 100, 0.03, 0.2, 1)) / 2e-4, 1e-6)
@f('VRM', 'vrm8', 'Gamma', r'\Gamma=\frac{e^{-qT}\varphi(d_1)}{S_0\sigma\sqrt T}', 'Gleich für Call und Put; maximal am Geld kurz vor Fälligkeit')
def _():
    d1 = 0.25; v = phi(d1) / (100 * 0.2)
    h = 1e-2; return (f"Wie oben: $\\Gamma={de(v,5)}$", v, (bsm_call(100 + h, 100, 0.03, 0.2, 1) + bsm_call(100 - h, 100, 0.03, 0.2, 1) - 2 * bsm_call(100, 100, 0.03, 0.2, 1)) / h**2, 1e-5)
@f('VRM', 'vrm8', 'Vega', r'\nu=S_0e^{-qT}\sqrt T\,\varphi(d_1)', 'Je Volatilitätseinheit (1,00); für 1 %-Punkt durch 100 teilen')
def _():
    v = 100 * phi(0.25); return (f"Wie oben: $\\nu={de(v,3)}$ ⇒ +1 %-Pkt. Vola ≈ +{de(v/100,3)}", v, (bsm_call(100, 100, 0.03, 0.2 + 1e-5, 1) - bsm_call(100, 100, 0.03, 0.2 - 1e-5, 1)) / 2e-5, 1e-5)
@f('VRM', 'vrm8', 'Theta (Call, ohne Dividende)', r'\Theta_c=-\frac{S_0\varphi(d_1)\sigma}{2\sqrt T}-rKe^{-rT}N(d_2)', 'Pro Jahr; je Kalendertag durch 365 teilen')
def _():
    d1, d2 = 0.25, 0.05; v = -100 * phi(d1) * 0.2 / 2 - 0.03 * 100 * exp(-0.03) * N(d2)
    return (f"Wie oben: $\\Theta={de(v,3)}$ p. a. (≈ {de(v/365,4)} je Tag)", v, -(bsm_call(100, 100, 0.03, 0.2, 1 + 1e-5) - bsm_call(100, 100, 0.03, 0.2, 1 - 1e-5)) / 2e-5, 1e-5)
@f('VRM', 'vrm8', 'Delta-Gamma-Näherung', r'\Delta V\approx\Delta\cdot\delta S+\tfrac12\Gamma\,(\delta S)^2', 'Long Gamma profitiert von großen Bewegungen in beide Richtungen')
def _(): v = 0.6 * (-5) + 0.5 * 0.04 * 25; return (f"$\\Delta=0{{,}}6$, $\\Gamma=0{{,}}04$, $\\delta S=-5$: $\\Delta V={de(v,2)}$", v, -2.5, 1e-12)
@f('VRM', 'vrm8', 'Gamma- und Delta-Neutralität', r'n_O=-\frac{\Gamma_P}{\Gamma_O},\quad n_S=-(\Delta_P+n_O\Delta_O)', 'Erst Gamma mit Optionen, dann Delta mit dem Basiswert')
def _():
    nO = 1500 / 0.02; v = -(-300 + nO * 0.5); return (f"$\\Gamma_P=-1.500$, $\\Delta_P=-300$, Option $\\Gamma=0{{,}}02$, $\\Delta=0{{,}}5$: $n_S={de(v,0)}$ Aktien", v, 300 - 37500, 1e-9)
@f('VRM', 'vrm9', 'Hazard Rate und Überleben', r'S(t)=e^{-\lambda t},\quad P(t-1<\tau\le t)=e^{-\lambda(t-1)}-e^{-\lambda t}', 'Konstante Ausfallintensität λ')
def _(): v = exp(-0.02 * 2) - exp(-0.02 * 3); return (f"$\\lambda=2\\%$: Ausfall im 3. Jahr ${de(v*100,4)}\\%$", v, simpson(lambda u: 0.02 * exp(-0.02 * u), 2, 3, 2000), 1e-12)
@f('VRM', 'vrm9', 'Mehrperiodige Migration', r'P^{(n)}=P^n,\quad PD_2(i)=\sum_k P_{ik}P_{kD}', 'Ausfallwahrscheinlichkeit über n Jahre aus der Einjahres-Migrationsmatrix (Ausfall absorbierend)')
def _():
    M = [[0.9, 0.08, 0.02], [0.05, 0.85, 0.10], [0, 0, 1]]
    v = 0.9 * 0.02 + 0.08 * 0.10 + 0.02 * 1
    M2 = [[sum(M[i][k] * M[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
    return ("A→A 0,90, A→B 0,08, A→D 0,02; B→A 0,05, B→B 0,85, B→D 0,10: $PD_2(A)=0{,}9\\cdot0{,}02+0{,}08\\cdot0{,}10+0{,}02=" + de(v*100,1) + "\\%$", v, M2[0][2], 1e-12)
@f('VRM', 'vrm10', 'UL eines Zwei-Kredit-Portfolios', r'UL_P=\sqrt{UL_1^2+UL_2^2+2\rho\,UL_1UL_2}', 'ρ: Korrelation der Verluste')
def _():
    u1, u2 = 0.5, 0.8; v = sqrt(u1*u1 + u2*u2 + 2 * 0.2 * u1 * u2); return (f"$UL_1=0{{,}}5$, $UL_2=0{{,}}8$, ρ 0,2: $UL_P={de(v,4)}$", v, sqrt(0.25 + 0.64 + 0.16), 1e-12)
@f('VRM', 'vrm10', 'Vasicek: Worst-Case-Ausfallrate', r'WCDR_X=\Phi\!\left(\frac{\Phi^{-1}(PD)+\sqrt\rho\,\Phi^{-1}(X)}{\sqrt{1-\rho}}\right)', 'Kapital = EAD·LGD·(WCDR − PD)')
def _():
    pd, rho = 0.01, 0.2; v = N((Ninv(pd) + sqrt(rho) * Ninv(0.999)) / sqrt(1 - rho))
    q = bisect(lambda x: N((sqrt(1 - rho) * Ninv(x) - Ninv(pd)) / sqrt(rho)) - 0.999, 1e-9, 1 - 1e-9)
    return (f"PD 1 %, ρ 0,2, X 99,9 %: $WCDR={de(v*100,3)}\\%$", v, q, 1e-9)
@f('VRM', 'vrm10', 'CVA (vereinfacht)', r'CVA=(1-R)\sum_t EE_t\,PD_t\,D_t', '$PD_t$ unbedingte Ausfallwahrscheinlichkeit in Periode t')
def _():
    v = 0.6 * (3 * 0.01 * exp(-0.02) + 4 * 0.01 * exp(-0.04)); return (f"EE 3 und 4 Mio., PD je 1 %, R 40 %, r 2 %: $CVA={de(v,4)}$ Mio.", v, 0.6 * 0.01 * (3 / exp(0.02) + 4 / exp(0.04)), 1e-12)
@f('VRM', 'vrm9', 'Implizite PD einer Staatsanleihe', r'PD=\frac{1-(1+r_f)/(1+y)}{1-R}', 'Einperiodig, risikoneutral')
def _(): v = (1 - 1.03 / 1.08) / 0.6; return (f"$y=8\\%$, $r_f=3\\%$, R 40 %: $PD={de(v*100,2)}\\%$", v, bisect(lambda p: (1 - 0.6 * p) * 1.08 - 1.03, 0, 1), 1e-10)
@f('VRM', 'vrm11', 'Business Indicator Component', r'BIC=12\%\cdot\min(BI,1)+15\%\cdot(\min(BI,30)-1)^++18\%\cdot(BI-30)^+', 'BI in Mrd. EUR (Basel III Standardansatz)')
def _(): v = 0.12 * 1 + 0.15 * 29 + 0.18 * 5; return (f"BI 35 Mrd.: $BIC={de(v,2)}$ Mrd.", v, 0.12 + 4.35 + 0.9, 1e-12)
@f('VRM', 'vrm11', 'Internal Loss Multiplier', r'ILM=\ln\!\left(e-1+\left(\frac{LC}{BIC}\right)^{0{,}8}\right),\quad LC=15\cdot\bar L', 'ORC = BIC · ILM (ab Bucket 2); $\\bar L$ durchschnittlicher Jahresverlust (10 Jahre)')
def _(): v = log(EULER - 1 + (6.0 / 5.37) ** 0.8); return (f"LC 6, BIC 5,37: $ILM={de(v,4)}$", v, log(EULER - 1 + exp(0.8 * log(6.0 / 5.37))), 1e-12)
@f('VRM', 'vrm11', 'Erwarteter Jahresverlust (LDA)', r'E[S]=\lambda\cdot E[X]=\lambda\,e^{\mu+\sigma^2/2}', 'Poisson-Häufigkeit, lognormale Schadenhöhe')
def _(): v = 10 * exp(11 + 0.5 * 1.5**2) / 1e3; return (f"λ 10, ln X ~ N(11; 1,5²): $E[S]={de(v,1)}$ Tsd. EUR", v, 10 * simpson(lambda z: exp(11 + 1.5 * z) * phi(z), -12, 12, 8000) / 1e3, 1e-3)
@f('VRM', 'vrm12', 'Lineare Stressverlust-Näherung', r'\Delta V\approx-D\,B\,\Delta y+\beta E\,\Delta R_M+FX\cdot\Delta s', 'Erste Ordnung; Konvexität und Korrelationen ignoriert')
def _(): v = -(-5 * 200 * 0.01 + 1.1 * 100 * (-0.2) + 50 * (-0.1)); return (f"Anleihen 200 (D 5), +100 bp; Aktien 100 (β 1,1), −20 %; FX 50, −10 %: Verlust ${de(v,0)}$ Mio.", v, 10 + 22 + 5, 1e-9)
@f('VRM', 'vrm3', 'EWMA-Korrelation', r'\mathrm{Cov}_t=\lambda\,\mathrm{Cov}_{t-1}+(1-\lambda)\,x_{t-1}y_{t-1},\quad \rho_t=\frac{\mathrm{Cov}_t}{\sigma_{x,t}\sigma_{y,t}}', 'Varianzen analog mit EWMA')
def _():
    cov = 0.94 * 0.5 * 1 * 1.5 + 0.06 * 2 * (-1); vx = 0.94 + 0.06 * 4; vy = 0.94 * 2.25 + 0.06 * 1; v = cov / sqrt(vx * vy)
    return (f"$\\sigma_x=1$, $\\sigma_y=1{{,}}5$, ρ 0,5, Renditen 2 und −1: $\\rho_t={de(v,4)}$", v, (0.705 - 0.12) / sqrt(1.18 * 2.175), 1e-12)


# ===================== Ergänzung der Formelsammlung (Dez 2026, v1.3) =====================
# Aus den obigen, doppelt berechneten Einträgen werden nur Formeln übernommen, die in formulas.py noch fehlen.
# Je Formel: (Einheit oder None, Variablen-Tabelle, Stichwörter zur Kartenverknüpfung).
EXTRA = {
    'EAD mit Kreditkonversionsfaktor': (None, [('EAD', 'Forderung bei Ausfall'), ('CCF', 'Kreditkonversionsfaktor: erwarteter Ziehungsanteil der offenen Linie')], ['EAD', 'Exposure', 'Kreditlinie']),
    'Expected Shortfall (diskret)': ('vrm1', [(r'\alpha', 'Konfidenzniveau'), (r'VaR_u', 'VaR zum Niveau u'), (r'ES_\alpha', 'mittlerer Verlust jenseits des VaR')], ['Expected Shortfall', 'ES']),
    'Tranchenverlust': (None, [('A, D', 'Attachment- und Detachment-Punkt'), ('L', 'Verlust des Pools in % des Pools')], ['Tranche', 'Verbrief', 'CDO']),
    'Kapitalmarktlinie (CML)': (None, [(r'\sigma_P', 'Volatilität des effizienten Portfolios'), (r'\frac{E[R_M]-r_f}{\sigma_M}', 'Sharpe Ratio des Marktportfolios')], ['Kapitalmarktlinie', 'CML', 'Capital Market Line']),
    'Gesamtrisiko-Zerlegung': (None, [(r'\beta_i^2\sigma_M^2', 'systematisches Risiko'), (r'\sigma_\varepsilon^2', 'idiosynkratisches (diversifizierbares) Risiko')], ['systematisch', 'idiosynkratisch', 'diversifizierbar']),
    'Hamada (Beta und Verschuldung)': (None, [(r'\beta_U', 'unverschuldetes (Asset-)Beta'), ('t', 'Steuersatz'), ('D/E', 'Verschuldungsgrad')], ['Beta', 'Verschuldung', 'Leverage']),
    'Sortino Ratio': (None, [('MAR', 'Mindestrendite (Minimum Acceptable Return)'), (r'\sigma_{\text{down}}', 'Downside Deviation')], ['Sortino']),
    'χ²-Test auf Varianz': (None, [('s^2', 'Stichprobenvarianz'), (r'\sigma_0^2', 'Varianz unter der Nullhypothese'), ('n-1', 'Freiheitsgrade')], ['Chi', 'χ²', 'Varianz']),
    'Informationskriterien': (None, [('RSS', 'Residuenquadratsumme'), ('k', 'Zahl der Parameter'), ('n', 'Zahl der Beobachtungen')], ['AIC', 'BIC', 'Informationskrit']),
    'Optimale Kontraktzahl': (None, [('h^*', 'Minimum-Varianz-Hedge-Ratio'), ('Q_A, Q_F', 'abzusichernde Menge, Kontraktgröße'), ('V_A, V_F', 'Positionswert, Futureswert (Tailing)')], ['Kontrakt', 'Hedge Ratio', 'Hedge-Ratio']),
    'Beta-Anpassung mit Indexfutures': (None, [(r'\beta, \beta^*', 'aktuelles und Ziel-Beta'), ('P', 'Portfoliowert'), (r'F\cdot m', 'Futurespreis mal Multiplikator')], ['Beta', 'Indexfutures', 'Index-Futures']),
    'Basis und effektiver Preis': (None, [('b', 'Basis = Kassa − Futures'), ('F_1', 'Futurespreis beim Abschluss'), ('b_2', 'Basis beim Auflösen')], ['Basis']),
    'Forward mit Ertragsrendite': (None, [('q', 'stetige Dividendenrendite bzw. ausländischer Zins'), ('r', 'stetiger risikofreier Zins'), ('T', 'Laufzeit in Jahren')], ['Dividendenrendite', 'Forward']),
    'Commodity-Forward': (None, [('U', 'Barwert der Lagerkosten'), ('y', 'Convenience Yield'), ('r', 'stetiger Zins')], ['Convenience', 'Lagerkosten', 'Commodit']),
    'Forward-Zins (diskret)': (None, [('r_1, r_2', 'Kassazinsen für T_1 und T_2'), ('f_{1,2}', 'Terminzins von T_1 bis T_2')], ['Forward', 'Terminzins']),
    'Duration-basierter Futures-Hedge': (None, [('P, D_P', 'Portfoliowert und -duration'), ('V_F, D_F', 'Kontraktwert und Duration des CTD')], ['Duration', 'Futures']),
    'Lieferung beim Bond-Future': (None, [('CF', 'Konversionsfaktor'), ('AI', 'Stückzinsen'), (r'P_{\text{quot}}', 'notierter (Clean-)Preis der Anleihe')], ['Cheapest', 'CTD', 'Konversionsfaktor']),
    'Spread-Auszahlungen': (None, [('K_1 < K_2', 'Basispreise'), ('S', 'Kurs bei Fälligkeit')], ['Spread', 'Bull']),
    'Kreuzkurs': (None, [(r'\text{USD/EUR}', 'USD je EUR'), (r'\text{JPY/USD}', 'JPY je USD')], ['Wechselkurs', 'Währung']),
    'Stückzinsen': (None, [('c/m', 'Kupon je Periode'), (r'\text{Tage}', 'nach Zinsmethode (Act/Act, 30/360)')], ['Stückzins', 'Accrued', 'Dirty']),
    'Combined und Operating Ratio': (None, [(r'\text{Schadenquote}', 'Schäden / Prämien'), (r'\text{Kostenquote}', 'Kosten / Prämien'), (r'\text{Kapitalanlagequote}', 'Kapitalerträge / Prämien')], ['Combined Ratio', 'Versicher']),
    'NAV je Anteil': (None, [(r'\text{Vermögen}', 'Marktwert der Anlagen'), (r'\text{Anteile}', 'ausgegebene Fondsanteile')], ['NAV', 'Fonds']),
    'Komponenten-VaR': (None, [('w_i', 'Gewicht bzw. Exposure der Position'), (r'\Sigma', 'Kovarianzmatrix'), (r'\sigma_P', 'Portfoliovolatilität')], ['Komponenten', 'Component', 'VaR']),
    'Lognormaler VaR': (None, [(r'\mu,\sigma', 'Erwartung und Volatilität der stetigen Rendite'), ('z', 'Quantil der Normalverteilung'), ('V', 'Positionswert')], ['lognormal', 'Lognormal', 'VaR']),
    'Kupiec-POF-Test': (None, [('x', 'beobachtete Ausnahmen'), ('T', 'Beobachtungstage'), ('p', 'erwartete Ausnahmequote = 1 − Konfidenz')], ['Kupiec', 'Backtest', 'Ausnahme']),
    'Rendite bis Fälligkeit (YTM)': (None, [('y', 'Rendite bis Fälligkeit'), ('m', 'Zinszahlungen je Jahr'), ('CF_t', 'Zahlung zum Zeitpunkt t')], ['Rendite', 'YTM', 'Yield']),
    'Par-Rendite': (None, [('D_i', 'Diskontfaktoren'), ('m', 'Kupons je Jahr'), (r'c_{\text{par}}', 'Kupon, der den Kurs auf 100 setzt')], ['Par', 'Diskontfaktor']),
    'Konvexität': (None, [('P_+, P_-', 'Kurse nach Zinsanstieg/-rückgang um Δy'), ('P_0', 'Ausgangskurs')], ['Konvexität', 'Convexity']),
    'DV01-Hedge': (None, [('N_A, N_H', 'Nominal der Position und des Hedges'), (r'DV01', 'Wertänderung je Basispunkt')], ['DV01', 'PV01', 'Basispunkt']),
    'Effektive Duration': (None, [('P_+, P_-', 'Kurse bei Parallelverschiebung ±Δy (mit Optionsverhalten)'), ('P_0', 'Ausgangskurs')], ['effektive Duration', 'Effective Duration', 'Duration']),
    'CRR-Binomialparameter': (None, [('u, d', 'Auf- und Abwärtsfaktor'), ('p', 'risikoneutrale Wahrscheinlichkeit'), (r'\Delta t', 'Länge eines Schritts')], ['Binomial', 'risikoneutral']),
    'Gamma- und Delta-Neutralität': (None, [(r'\Gamma_P, \Delta_P', 'Gamma und Delta des Portfolios'), (r'\Gamma_O, \Delta_O', 'Gamma und Delta der Hedge-Option'), ('n_O, n_S', 'Stückzahl Optionen, Basiswert')], ['Gamma', 'Delta']),
    'Hazard Rate und Überleben': ('fmp9', [(r'\lambda', 'konstante Ausfallintensität'), ('S(t)', 'Überlebenswahrscheinlichkeit bis t')], ['Hazard', 'Ausfallintensität', 'Ausfallwahrscheinlichkeit', 'Überleben']),
    'Mehrperiodige Migration': (None, [('P', 'Einjahres-Migrationsmatrix'), ('P_{kD}', 'Ausfallwahrscheinlichkeit aus Rating k')], ['Migration', 'Rating']),
    'Implizite PD einer Staatsanleihe': (None, [('y', 'Rendite der Staatsanleihe'), ('r_f', 'risikofreier Zins'), ('R', 'Erlösquote')], ['Länderrisiko', 'Staat', 'Sovereign']),
    'UL eines Zwei-Kredit-Portfolios': (None, [('UL_i', 'unerwarteter Verlust der Einzelkredite'), (r'\rho', 'Korrelation der Verluste')], ['Unexpected', 'unerwartet', 'UL']),
    'Internal Loss Multiplier': (None, [('BIC', 'Business Indicator Component'), (r'\bar L', 'durchschnittlicher Jahresverlust (10 Jahre)'), ('LC', 'Loss Component')], ['ILM', 'Loss Multiplier', 'Standardansatz', 'operation']),
}


def extend(add):
    """Ruft add(unit, name, tex, vars, example, val, alt, kw, tol) – die F()-Funktion aus formulas.py – für jede Ergänzung auf."""
    from gen.core import _fix_math
    have = {x[2] for x in F}
    missing = set(EXTRA) - have
    if missing: raise ValueError(f'Ergänzung ohne Quelle: {missing}')
    for area, topic, name, tex, note, fn in F:
        if name not in EXTRA: continue
        unit, vars_, kw = EXTRA[name]
        text, val, alt, tol = fn()
        ex = _fix_math(text) + (' ' + _fix_math(note) if note else '')
        add(unit or topic, name, tex, vars_, ex, val, alt, kw, tol)
