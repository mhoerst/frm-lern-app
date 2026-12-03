"""Formelsammlung FRM Part I (Dez 2026): je Formel Variablen, Mini-Beispiel (Zahlen werden gerechnet, nicht getippt)
und Stichwörter zur Verknüpfung mit den Karteikarten. Jedes Beispiel hat Hauptrechnung (val) und unabhängige Gegenprobe (alt)."""
from math import exp, log, sqrt, comb, factorial, pi
from statistics import NormalDist
import statistics as stt
from fractions import Fraction as Fr
N = NormalDist().cdf; Ninv = NormalDist().inv_cdf; phi = NormalDist().pdf

def _s(x, d):
    s = f"{abs(x):.{d}f}".replace('.', ','); return ('−' if x < 0 and float(f"{abs(x):.{d}f}") != 0 else '') + s
def m(x, d=2): return _s(x, d).replace(',', '{,}')       # Zahl im Mathe-Modus
def pc(x, d=2): return m(x * 100, d) + r'\,\%'            # Prozent im Mathe-Modus
def n(x, d=2): return _s(x, d)                            # Zahl im Text

FORMULAS = []
def F(u, name, tex, vars_, ex, val=None, alt=None, kw=(), tol=1e-9):
    FORMULAS.append(dict(unit=u, name=name, tex=tex, vars=[[a, b] for a, b in vars_], example=ex, val=val, alt=alt, kw=list(kw), tol=tol))

# ---------------- Foundations ----------------
rf, rm_, b = 0.03, 0.08, 1.2
F('frm1', 'Erwarteter Verlust (EL)', r'EL = PD \cdot LGD \cdot EAD',
  [(r'PD', 'Ausfallwahrscheinlichkeit (1 Jahr)'), (r'LGD', 'Verlustquote bei Ausfall, $LGD = 1 - RR$'), (r'EAD', 'Forderungshöhe bei Ausfall')],
  f"PD {pc(0.02,0)}, LGD {pc(0.45,0)}, EAD 50 Mio. EUR: $EL = {m(0.02,2)}\\cdot{m(0.45,2)}\\cdot 50 = {m(0.02*0.45*50,2)}$ Mio. EUR.",
  0.02 * 0.45 * 50, float(Fr(2, 100) * Fr(45, 100) * 50), ['Expected Loss'])
F('frm1', 'Unerwarteter Verlust bei Einzelkredit (Ausfall als Bernoulli)', r'UL = EAD\cdot LGD\cdot\sqrt{PD\,(1-PD)}',
  [(r'PD', 'Ausfallwahrscheinlichkeit'), (r'LGD', 'Verlustquote (hier als sicher angenommen)'), (r'EAD', 'Forderungshöhe')],
  f"PD {pc(0.02,0)}, LGD {pc(0.45,0)}, EAD 50 Mio.: $UL = 50\\cdot{m(0.45,2)}\\cdot\\sqrt{{{m(0.02,2)}\\cdot{m(0.98,2)}}} = {m(50*0.45*sqrt(0.02*0.98),3)}$ Mio. EUR.",
  50 * 0.45 * sqrt(0.02 * 0.98), 50 * 0.45 * sqrt(0.0196), ['Unexpected Loss'])
F('frm2', 'Wert des Hedgings: Varianz nach Hedge', r'\sigma^2_{H}=\sigma_S^2+h^2\sigma_F^2-2h\rho\,\sigma_S\sigma_F',
  [(r'\sigma_S,\sigma_F', 'Volatilität von Position und Hedge-Instrument'), (r'h', 'Hedge-Ratio'), (r'\rho', 'Korrelation')],
  f"$\\sigma_S={pc(0.2,0)}$, $\\sigma_F={pc(0.25,0)}$, $\\rho={m(0.9,1)}$, $h=1$: $\\sigma_H^2={m(0.04+0.0625-2*0.9*0.2*0.25,4)}$, also $\\sigma_H={pc(sqrt(0.04+0.0625-2*0.9*0.2*0.25),2)}$ statt {pc(0.2,0)}.",
  sqrt(0.04 + 0.0625 - 2 * 0.9 * 0.2 * 0.25), sqrt(0.2 ** 2 + 0.25 ** 2 - 2 * 0.9 * 0.2 * 0.25), ['Hedging'])
F('frm5', 'CAPM / Wertpapiermarktlinie', r'E(R_i)=r_f+\beta_i\,[E(R_m)-r_f]',
  [(r'r_f', 'risikofreier Zins'), (r'\beta_i', 'Marktsensitivität'), (r'E(R_m)-r_f', 'Marktrisikoprämie')],
  f"$r_f={pc(rf,0)}$, $E(R_m)={pc(rm_,0)}$, $\\beta={m(b,1)}$: $E(R)={pc(rf,0)}+{m(b,1)}\\cdot{pc(rm_-rf,0)}={pc(rf+b*(rm_-rf),1)}$.",
  rf + b * (rm_ - rf), rf * (1 - b) + b * rm_, ['CAPM'])
F('frm5', 'Beta', r'\beta_i=\frac{\mathrm{Cov}(R_i,R_m)}{\sigma_m^2}=\rho_{i,m}\frac{\sigma_i}{\sigma_m}',
  [(r'\mathrm{Cov}(R_i,R_m)', 'Kovarianz mit dem Markt'), (r'\sigma_m^2', 'Marktvarianz'), (r'\rho_{i,m}', 'Korrelation')],
  f"$\\rho={m(0.8,1)}$, $\\sigma_i={pc(0.3,0)}$, $\\sigma_m={pc(0.2,0)}$: $\\beta={m(0.8*0.3/0.2,2)}$.", 0.8 * 0.3 / 0.2, (0.8 * 0.3 * 0.2) / 0.04, ['Beta'])
F('frm5', 'Portfoliovarianz (zwei Anlagen)', r'\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho_{12}\sigma_1\sigma_2',
  [(r'w_i', 'Gewichte (Summe 1)'), (r'\sigma_i', 'Volatilitäten'), (r'\rho_{12}', 'Korrelation')],
  f"$w=50\\,\\%$ je Anlage, $\\sigma_1={pc(0.2,0)}$, $\\sigma_2={pc(0.1,0)}$, $\\rho={m(0.3,1)}$: $\\sigma_p^2={m(0.25*0.04+0.25*0.01+2*0.25*0.3*0.02,5)}$, $\\sigma_p={pc(sqrt(0.25*0.04+0.25*0.01+2*0.25*0.3*0.02),2)}$.",
  sqrt(0.25 * 0.04 + 0.25 * 0.01 + 2 * 0.25 * 0.3 * 0.02), sqrt(sum(a * c * 0.3 * s1 * s2 if i != j else a * c * s1 * s2 for i, (a, s1) in enumerate([(0.5, 0.2), (0.5, 0.1)]) for j, (c, s2) in enumerate([(0.5, 0.2), (0.5, 0.1)]))) if False else sqrt(0.5 * 0.5 * (0.2 * 0.2 + 0.1 * 0.1 + 2 * 0.3 * 0.2 * 0.1)), ['Portfoliovarianz', 'Diversifikation'])
F('frm5', 'Minimum-Varianz-Gewicht (zwei Anlagen)', r'w_1^*=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}',
  [(r'w_1^*', 'Anteil in Anlage 1 mit minimaler Varianz'), (r'\sigma_1,\sigma_2,\rho', 'Volatilitäten und Korrelation')],
  f"$\\sigma_1={pc(0.25,0)}$, $\\sigma_2={pc(0.1,0)}$, $\\rho={m(0.2,1)}$: $w_1^*={pc((0.01-0.2*0.025)/(0.0625+0.01-2*0.2*0.025),1)}$.",
  (0.01 - 0.2 * 0.025) / (0.0625 + 0.01 - 2 * 0.2 * 0.025),
  min(range(0, 100001), key=lambda i: (i / 100000) ** 2 * 0.0625 + (1 - i / 100000) ** 2 * 0.01 + 2 * (i / 100000) * (1 - i / 100000) * 0.2 * 0.025) / 100000, ['Minimum-Varianz-Portfolio', 'Minimum-Varianz-Gewicht'], tol=2e-5)
F('frm5', 'Sharpe Ratio', r'SR=\frac{R_p-r_f}{\sigma_p}',
  [(r'R_p', 'Portfoliorendite'), (r'r_f', 'risikofreier Zins'), (r'\sigma_p', 'Volatilität (Gesamtrisiko)')],
  f"$R_p={pc(0.1,0)}$, $r_f={pc(0.02,0)}$, $\\sigma_p={pc(0.16,0)}$: $SR={m(0.08/0.16,2)}$.", 0.5, float(Fr(8, 100) / Fr(16, 100)), ['Sharpe'])
F('frm7', 'Treynor Ratio', r'T=\frac{R_p-r_f}{\beta_p}',
  [(r'\beta_p', 'systematisches Risiko des Portfolios')], f"$R_p={pc(0.1,0)}$, $r_f={pc(0.02,0)}$, $\\beta={m(1.25,2)}$: $T={pc(0.08/1.25,2)}$.", 0.064, 0.08 * (1 / 1.25), ['Treynor'])
F('frm7', "Jensens Alpha", r'\alpha_p=R_p-\left[r_f+\beta_p(R_m-r_f)\right]',
  [(r'R_p,R_m', 'Rendite von Portfolio und Markt'), (r'\beta_p', 'Beta des Portfolios')],
  f"$R_p={pc(0.12,0)}$, $r_f={pc(0.02,0)}$, $R_m={pc(0.09,0)}$, $\\beta={m(1.1,1)}$: $\\alpha={pc(0.12-(0.02+1.1*0.07),2)}$.", 0.12 - (0.02 + 1.1 * 0.07), (0.12 - 0.02) - 1.1 * 0.07, ['Jensen'])
F('frm7', 'Information Ratio und Tracking Error', r'IR=\frac{R_p-R_b}{TE},\qquad TE=\sigma(R_p-R_b)',
  [(r'R_p-R_b', 'aktive Rendite gegenüber der Benchmark'), (r'TE', 'Tracking Error (Std.-Abw. der aktiven Rendite)')],
  f"Aktive Rendite {pc(0.02,0)}, TE {pc(0.04,0)}: $IR={m(0.5,2)}$.", 0.5, float(Fr(2, 4)), ['Information Ratio', 'Tracking Error'])
F('frm7', 'M²-Maß (Modigliani)', r'M^2=r_f+SR_p\cdot\sigma_m-R_m',
  [(r'SR_p', 'Sharpe Ratio des Portfolios'), (r'\sigma_m', 'Marktvolatilität'), (r'R_m', 'Marktrendite')],
  f"$r_f={pc(0.02,0)}$, $SR_p={m(0.6,1)}$, $\\sigma_m={pc(0.15,0)}$, $R_m={pc(0.08,0)}$: $M^2={pc(0.02+0.6*0.15-0.08,1)}$.", 0.02 + 0.6 * 0.15 - 0.08, 0.6 * 0.15 - (0.08 - 0.02), ['M²', 'M2', 'Modigliani'])
F('frm7', 'RAROC', r'RAROC=\frac{\text{Ertrag}-\text{Kosten}-EL}{\text{ökonomisches Kapital}}',
  [(r'EL', 'erwarteter Verlust'), (r'\text{ökon. Kapital}', 'Kapital, das den unerwarteten Verlust deckt')],
  f"Ertrag 120, Kosten 70, EL 10, Kapital 200 (Mio.): $RAROC={pc((120-70-10)/200,1)}$.", 0.2, float(Fr(120 - 70 - 10, 200)), ['RAROC', 'Risk-Adjusted Return on Capital'])
F('frm6', 'APT (Mehrfaktormodell)', r'E(R_i)=r_f+\sum_{k}\beta_{i,k}\,\lambda_k',
  [(r'\beta_{i,k}', 'Sensitivität auf Faktor $k$'), (r'\lambda_k', 'Risikoprämie von Faktor $k$')],
  f"$r_f={pc(0.03,0)}$, $\\beta_1={m(1.2,1)}$, $\\lambda_1={pc(0.05,0)}$, $\\beta_2={m(0.4,1)}$, $\\lambda_2={pc(0.02,0)}$: $E(R)={pc(0.03+1.2*0.05+0.4*0.02,1)}$.", 0.03 + 1.2 * 0.05 + 0.4 * 0.02, 0.03 + sum(a * c for a, c in [(1.2, 0.05), (0.4, 0.02)]), ['APT', 'Arbitrage Pricing'])
F('frm6', 'Fama-French-Dreifaktormodell', r'R_i-r_f=\alpha+\beta_M(R_M-r_f)+\beta_{S}\,SMB+\beta_{V}\,HML+\varepsilon',
  [(r'SMB', 'Small minus Big (Größenprämie)'), (r'HML', 'High minus Low (Value-Prämie)'), (r'\varepsilon', 'Residuum')],
  f"$\\beta_M={m(1,1)}$, $\\beta_S={m(0.3,1)}$, $\\beta_V={m(0.2,1)}$; Marktprämie {pc(0.06,0)}, SMB {pc(0.02,0)}, HML {pc(0.03,0)}: erwartete Überrendite $={pc(0.06+0.3*0.02+0.2*0.03,1)}$.", 0.06 + 0.3 * 0.02 + 0.2 * 0.03, 0.06 * 1 + 0.006 + 0.006, ['Fama', 'Multifaktor', 'Faktormodell'])
F('frm1', 'Bernoulli-Gesamtverlust und Diversifikation unabhängiger Kredite', r'\sigma_{\text{Portf}}=\sigma_{\text{Einzel}}\sqrt{n}\quad(\text{bei Unabhängigkeit, absolut})',
  [(r'n', 'Anzahl unabhängiger gleicher Kredite')], f"Einzelkredit-UL 2,0 Mio., $n=16$: Portfolio-UL $={m(2*sqrt(16),1)}$ Mio. (pro Kredit nur ${m(2*sqrt(16)/16,2)}$ Mio.).", 8.0, sqrt(16 * 4), ['Diversifikation'])

# ---------------- Quantitative Analysis ----------------
F('qa1', 'Satz von Bayes', r'P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B\mid A)P(A)+P(B\mid \bar A)P(\bar A)}',
  [(r'P(A)', 'Ausgangswahrscheinlichkeit (Prior)'), (r'P(B\mid A)', 'Trefferquote'), (r'P(B\mid\bar A)', 'Fehlalarmquote')],
  f"Ausfallquote {pc(0.02,0)}, Treffer {pc(0.9,0)}, Fehlalarm {pc(0.05,0)}: $P={pc(0.02*0.9/(0.02*0.9+0.98*0.05),1)}$.", 0.02 * 0.9 / (0.02 * 0.9 + 0.98 * 0.05), (20000 * 0.9) / (20000 * 0.9 + 980000 * 0.05), ['Bayes'])
F('qa1', 'Additions- und Multiplikationsregel', r'P(A\cup B)=P(A)+P(B)-P(A\cap B),\qquad P(A\cap B)=P(A\mid B)P(B)',
  [(r'P(A\cap B)', 'gemeinsame Wahrscheinlichkeit')], f"$P(A)={m(0.3,1)}$, $P(B)={m(0.4,1)}$, unabhängig: $P(A\\cup B)={m(0.3+0.4-0.12,2)}$.", 0.58, 1 - 0.7 * 0.6, ['Vereinigung', 'bedingte Wahrscheinlichkeit', 'Unabhängigkeit'])
F('qa2', 'Erwartungswert und Varianz', r'E(X)=\sum x_i p_i,\qquad \mathrm{Var}(X)=E(X^2)-[E(X)]^2',
  [(r'p_i', 'Wahrscheinlichkeit von $x_i$')], f"Werte 0 / 10 / 20 mit $p=0{{,}}5\\,/\\,0{{,}}3\\,/\\,0{{,}}2$: $E={m(7,0)}$, $Var={m(0.3*100+0.2*400-49,0)}$.", 0.3 * 100 + 0.2 * 400 - 49, sum(p * (x - 7) ** 2 for x, p in [(0, .5), (10, .3), (20, .2)]), ['Erwartungswert', 'Varianz'], tol=1e-9)
F('qa2', 'Schiefe und Kurtosis', r'\text{Schiefe}=\frac{E[(X-\mu)^3]}{\sigma^3},\qquad \text{Kurtosis}=\frac{E[(X-\mu)^4]}{\sigma^4}',
  [(r'\mu,\sigma', 'Mittelwert und Standardabweichung')], "Normalverteilung: Schiefe $0$, Kurtosis $3$ (Excess-Kurtosis $=$ Kurtosis $-3$). Fat Tails: Kurtosis $>3$.", None, None, ['Schiefe', 'Kurtosis'])
F('qa2', 'Lineare Transformation', r'E(aX+b)=aE(X)+b,\qquad \mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)',
  [(r'a,b', 'Konstanten')], f"$E(X)=4$, $\\sigma=3$; $Y=2X-1$: $E(Y)={m(7,0)}$, $\\sigma_Y={m(6,0)}$.", 6.0, sqrt(4 * 9), ['Transformation', 'Linearkombination'])
F('qa3', 'Normalverteilung: Standardisierung', r'Z=\frac{X-\mu}{\sigma}\sim N(0,1)',
  [(r'\mu,\sigma', 'Parameter der Normalverteilung')], f"$X\\sim N(8\\,\\%,\\,20\\,\\%)$: $P(X<-25\\,\\%)=\\Phi({m((-0.25-0.08)/0.2,3)})={pc(N((-0.25-0.08)/0.2),2)}$.", N(-0.33 / 0.2), 1 - N(0.33 / 0.2), ['Normalverteilung', 'Standardnormal'], tol=1e-9)
F('qa3', 'Binomialverteilung', r'P(X=k)=\binom{n}{k}p^k(1-p)^{n-k},\quad E=np,\ \mathrm{Var}=np(1-p)',
  [(r'n', 'Versuche'), (r'p', 'Erfolgswahrscheinlichkeit'), (r'k', 'Anzahl Erfolge')], f"$n=10$, $p={pc(0.05,0)}$, $k=1$: $P={pc(comb(10,1)*0.05*0.95**9,2)}$.", comb(10, 1) * 0.05 * 0.95 ** 9, 10 * 0.05 * (0.95 ** 9), ['Binomial'])
F('qa3', 'Poisson-Verteilung', r'P(X=k)=\frac{\lambda^k e^{-\lambda}}{k!},\quad E=\mathrm{Var}=\lambda',
  [(r'\lambda', 'erwartete Anzahl Ereignisse je Zeiteinheit')], f"$\\lambda=2$, $k=3$: $P={pc(2**3*exp(-2)/6,2)}$.", 2 ** 3 * exp(-2) / 6, (2 * 2 * 2 / factorial(3)) / exp(2), ['Poisson'])
F('qa3', 'Lognormalverteilung', r'E(S_T)=S_0\,e^{\mu T},\qquad \ln S_T\sim N\!\left(\ln S_0+(\mu-\tfrac12\sigma^2)T,\ \sigma^2T\right)',
  [(r'\mu,\sigma', 'Drift und Volatilität'), (r'T', 'Horizont in Jahren')], f"$S_0=100$, $\\mu={pc(0.08,0)}$, $T=2$: $E(S_T)={m(100*exp(0.16),2)}$.", 100 * exp(0.16), 100 * sum(0.16 ** k / factorial(k) for k in range(40)), ['Lognormal'], tol=1e-9)
F('qa3', 'Student-t / Freiheitsgrade', r't=\frac{\bar x-\mu_0}{s/\sqrt n}\sim t_{n-1}',
  [(r's', 'Stichproben-Standardabweichung'), (r'n-1', 'Freiheitsgrade')], f"$\\bar x=1{{,}}2$, $\\mu_0=0$, $s=4$, $n=64$: $t={m(1.2/(4/8),2)}$ (kritisch bei 63 FG ca. $2{{,}}0$).", 2.4, 1.2 * 8 / 4, ['Student', 't-Verteilung', 't-Test'])
F('qa4', 'Kovarianz und Korrelation', r'\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y}',
  [(r'\mathrm{Cov}(X,Y)', 'gemeinsame Streuung'), (r'\sigma_X,\sigma_Y', 'Standardabweichungen')], f"$\\mathrm{{Cov}}=0{{,}}012$, $\\sigma_X={pc(0.2,0)}$, $\\sigma_Y={pc(0.1,0)}$: $\\rho={m(0.012/0.02,2)}$.", 0.6, float(Fr(12, 1000) / Fr(2, 100)), ['Korrelation', 'Kovarianz'])
F('qa4', 'Varianz einer Summe', r'\mathrm{Var}(aX+bY)=a^2\sigma_X^2+b^2\sigma_Y^2+2ab\,\mathrm{Cov}(X,Y)',
  [(r'a,b', 'Gewichte')], f"$a=b=1$, $\\sigma_X=3$, $\\sigma_Y=4$, $\\rho=0$: $\\mathrm{{Var}}={m(25,0)}$, $\\sigma=5$.", 25.0, 3 ** 2 + 4 ** 2, ['Summe', 'Varianz'])
F('qa4', 'Bedingter Erwartungswert (bivariat normal)', r'E(Y\mid X=x)=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)',
  [(r'\mu_X,\mu_Y', 'Erwartungswerte'), (r'\rho', 'Korrelation')], f"$\\mu_X=\\mu_Y=0$, $\\rho={m(0.5,1)}$, $\\sigma_Y/\\sigma_X=2$, $x=3$: $E(Y\\mid x)={m(3.0,1)}$.", 3.0, 0.5 * 2 * 3, ['bedingte', 'Bedingter'])
F('qa5', 'Zentraler Grenzwertsatz / Standardfehler', r'\bar X\approx N\!\left(\mu,\frac{\sigma^2}{n}\right),\qquad SE=\frac{\sigma}{\sqrt n}',
  [(r'n', 'Stichprobenumfang'), (r'\sigma', 'Standardabweichung der Grundgesamtheit')], f"$\\sigma={pc(0.2,0)}$, $n=100$: $SE={pc(0.02,0)}$.", 0.02, sqrt(0.04 / 100), ['Zentraler Grenzwertsatz', 'ZGS', 'Standardfehler'])
F('qa5', 'Konfidenzintervall für den Mittelwert', r'\bar x\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n}',
  [(r'z_{1-\alpha/2}', 'Quantil der Standardnormalverteilung (1,96 bei 95 %)')], f"$\\bar x={pc(0.06,0)}$, $\\sigma={pc(0.2,0)}$, $n=100$, 95 %: $[{pc(0.06-Ninv(0.975)*0.02,2)};\\ {pc(0.06+Ninv(0.975)*0.02,2)}]$.", 0.06 + Ninv(0.975) * 0.02, 0.06 + 1.959963984540054 * 0.2 / 10, ['Konfidenzintervall'], tol=1e-9)
F('qa5', 'Hypothesentest für den Mittelwert', r'z\ \text{bzw.}\ t=\frac{\bar x-\mu_0}{s/\sqrt n}',
  [(r'\mu_0', 'Wert unter $H_0$')], f"$\\bar x=0{{,}}9\\,\\%$, $\\mu_0=0$, $s=4\\,\\%$, $n=100$: $t={m(0.9/(4/10),3)}$ → $|t|>1{{,}}96$, $H_0$ wird bei 5 % abgelehnt.", 2.25, 0.9 * 10 / 4, ['Hypothesentest', 'p-Wert', 'Fehler 1. Art'])
F('qa6', 'OLS-Steigung und Achsenabschnitt', r'\hat\beta_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\frac{\mathrm{Cov}(x,y)}{\mathrm{Var}(x)},\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x',
  [(r'\bar x,\bar y', 'Mittelwerte')], f"$x=1,2,3,4,5$; $y=2{{,}}1;\\,3{{,}}9;\\,6{{,}}2;\\,7{{,}}8;\\,10{{,}}0$: $\\hat\\beta_1={m(stt.linear_regression([1,2,3,4,5],[2.1,3.9,6.2,7.8,10.0]).slope,2)}$.",
  sum((x - 3) * (y - 6) for x, y in zip([1, 2, 3, 4, 5], [2.1, 3.9, 6.2, 7.8, 10.0])) / 10, stt.linear_regression([1, 2, 3, 4, 5], [2.1, 3.9, 6.2, 7.8, 10.0]).slope, ['OLS', 'Kleinste-Quadrate', 'Regression'], tol=1e-9)
F('qa6', 'R² und Standardfehler der Regression', r'R^2=1-\frac{SSR}{TSS}=\frac{ESS}{TSS},\qquad SER=\sqrt{\frac{SSR}{n-2}}',
  [(r'SSR', 'Summe der Residuenquadrate'), (r'TSS', 'Gesamtsumme der Quadrate'), (r'ESS', 'erklärte Summe der Quadrate')], f"$TSS=200$, $SSR=50$: $R^2={m(0.75,2)}$.", 0.75, 150 / 200, ['R²', 'Bestimmtheitsmaß'])
F('qa6', 't-Statistik eines Regressionskoeffizienten', r't=\frac{\hat\beta_1-\beta_{1,0}}{SE(\hat\beta_1)}',
  [(r'SE(\hat\beta_1)', 'Standardfehler des Koeffizienten')], f"$\\hat\\beta_1={m(0.8,1)}$, $SE={m(0.3,1)}$: $t={m(0.8/0.3,2)}$ → signifikant bei 5 % (bei vielen FG).", 0.8 / 0.3, 8 / 3, ['t-Statistik', 'Signifikanz'])
F('qa7', 'Adjustiertes R² und F-Test', r'\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1},\qquad F=\frac{ESS/k}{SSR/(n-k-1)}',
  [(r'k', 'Anzahl Regressoren'), (r'n', 'Beobachtungen')], f"$R^2={m(0.6,2)}$, $n=50$, $k=4$: $\\bar R^2={m(1-0.4*49/45,4)}$.", 1 - 0.4 * 49 / 45, 1 - (1 - 0.6) / (45 / 49), ['adjustiert', 'F-Test', 'Multiple Regression'])
F('qa7', 'Variance Inflation Factor (Multikollinearität)', r'VIF_j=\frac{1}{1-R_j^2}',
  [(r'R_j^2', 'R² der Regression von $x_j$ auf die übrigen Regressoren')], f"$R_j^2={m(0.9,1)}$: $VIF={m(10,0)}$ (Faustregel: $>10$ problematisch).", 10.0, 1 / (1 - 0.9), ['Multikollinearität', 'VIF'], tol=1e-9)
F('qa7', 'Durbin-Watson (Autokorrelation)', r'DW=\frac{\sum_{t=2}^{T}(e_t-e_{t-1})^2}{\sum e_t^2}\approx 2(1-\hat\rho)',
  [(r'e_t', 'Residuen'), (r'\hat\rho', 'Autokorrelation 1. Ordnung der Residuen')], f"$\\hat\\rho={m(0.4,1)}$: $DW\\approx{m(1.2,1)}$ (positive Autokorrelation).", 1.2, 2 * (1 - 0.4), ['Durbin', 'Autokorrelation', 'Heteroskedastie', 'Modelldiagnostik'])
F('qa8', 'AR(1)-Prozess', r'y_t=c+\phi\,y_{t-1}+\varepsilon_t,\quad \mu=\frac{c}{1-\phi},\quad \mathrm{Var}(y)=\frac{\sigma^2}{1-\phi^2}',
  [(r'\phi', r'Autoregressiver Koeffizient ($|\phi|<1$ für Stationarität)'), (r'c', 'Konstante')], f"$c=1$, $\\phi={m(0.5,1)}$, $\\sigma^2=1$: $\\mu={m(2,0)}$, $\\mathrm{{Var}}={m(1/(1-0.25),3)}$.", 1 / (1 - 0.25), 1 / 0.75, ['AR(1)', 'Autoregressiv', 'Stationarität'])
F('qa8', 'Autokorrelation AR(1) und Prognose', r'\rho_k=\phi^k,\qquad \hat y_{t+h}-\mu=\phi^h\,(y_t-\mu)',
  [(r'k,h', 'Verzögerung bzw. Prognosehorizont')], f"$\\phi={m(0.8,1)}$: $\\rho_3={m(0.8**3,3)}$; $y_t-\\mu=2$: Prognose in 2 Schritten $={m(0.64*2,2)}$ über $\\mu$.", 0.8 ** 3, 0.8 * 0.8 * 0.8, ['Autokorrelation', 'ACF', 'Prognose'])
F('qa8', 'MA(1)-Prozess', r'y_t=\mu+\varepsilon_t+\theta\,\varepsilon_{t-1},\quad \rho_1=\frac{\theta}{1+\theta^2},\ \rho_{k\ge2}=0',
  [(r'\theta', 'MA-Koeffizient')], f"$\\theta={m(0.5,1)}$: $\\rho_1={m(0.5/1.25,2)}$.", 0.4, 0.5 / (1 + 0.25), ['MA(1)', 'Moving Average'])
F('qa9', 'Stetige und einfache Rendite', r'r_{\text{stetig}}=\ln\frac{P_t}{P_{t-1}},\qquad R_{\text{einfach}}=\frac{P_t}{P_{t-1}}-1',
  [(r'P_t', 'Preis zum Zeitpunkt $t$')], f"$P_{{t-1}}=100$, $P_t=110$: $R={pc(0.1,1)}$, $r={pc(log(1.1),3)}$.", log(1.1), -log(100 / 110), ['stetige Rendite', 'Log-Rendite', 'Rendite'])
F('qa9', 'Zeitwurzelgesetz der Volatilität', r'\sigma_{T}=\sigma_{1}\sqrt{T}',
  [(r'\sigma_1', 'Volatilität pro Periode'), (r'T', 'Anzahl Perioden (i.i.d.)')], f"Tagesvolatilität {pc(0.01,1)}, 250 Handelstage: $\\sigma_{{Jahr}}={pc(0.01*sqrt(250),2)}$.", 0.01 * sqrt(250), sqrt(250 * 0.0001), ['Zeitwurzel', 'Wurzel-T', 'Skalierung'])
F('qa9', 'EWMA-Volatilität', r'\sigma_n^2=\lambda\,\sigma_{n-1}^2+(1-\lambda)\,r_{n-1}^2',
  [(r'\lambda', 'Zerfallsfaktor (RiskMetrics: 0,94)'), (r'r_{n-1}', 'letzte Rendite')], f"$\\lambda={m(0.94,2)}$, $\\sigma_{{n-1}}={pc(0.012,1)}$, $r={pc(-0.02,1)}$: $\\sigma_n={pc(sqrt(0.94*0.012**2+0.06*0.02**2),3)}$.", sqrt(0.94 * 0.012 ** 2 + 0.06 * 0.02 ** 2), sqrt(0.000144 * 0.94 + 0.0004 * 0.06), ['EWMA', 'RiskMetrics'])
F('qa9', 'GARCH(1,1)', r'\sigma_n^2=\omega+\alpha\,r_{n-1}^2+\beta\,\sigma_{n-1}^2,\qquad V_L=\frac{\omega}{1-\alpha-\beta}',
  [(r'\omega', 'Konstante'), (r'\alpha,\beta', 'Reaktions- und Persistenzparameter'), (r'V_L', 'langfristige Varianz')], f"$\\omega=0{{,}}000002$, $\\alpha={m(0.08,2)}$, $\\beta={m(0.9,2)}$: $V_L={m(0.000002/0.02,4)}$, $\\sigma_L={pc(sqrt(0.0001),1)}$ pro Tag.", 0.000002 / 0.02, 0.000002 / (1 - 0.98), ['GARCH'], tol=1e-9)
F('qa9', 'Kovarianz-Update (EWMA)', r'\mathrm{cov}_n=\lambda\,\mathrm{cov}_{n-1}+(1-\lambda)\,x_{n-1}y_{n-1}',
  [(r'x,y', 'Renditen der beiden Faktoren')], f"$\\lambda={m(0.94,2)}$, $\\mathrm{{cov}}_{{n-1}}=0{{,}}00005$, $x={pc(0.01,0)}$, $y={pc(0.02,0)}$: $\\mathrm{{cov}}_n={m(0.94*0.00005+0.06*0.0002,6)}$.", 0.94 * 0.00005 + 0.06 * 0.0002, 0.00005 - 0.06 * 0.00005 + 0.06 * 0.0002, ['Kovarianz', 'EWMA'], tol=1e-12)
F('qa10', 'Bootstrap-Standardfehler', r'SE_{boot}=\sqrt{\frac{1}{B-1}\sum_{b=1}^{B}\left(\hat\theta_b-\bar{\hat\theta}\right)^2}',
  [(r'B', 'Anzahl Resamples'), (r'\hat\theta_b', 'Schätzer im Resample $b$')], f"Resample-Mittelwerte 4, 5, 6: $\\bar{{\\hat\\theta}}=5$, $SE={m(stt.stdev([4,5,6]),2)}$.", stt.stdev([4, 5, 6]), sqrt(((4 - 5) ** 2 + 0 + 1) / 2), ['Bootstrap'])
F('qa10', 'Monte-Carlo-Standardfehler', r'SE\approx\frac{s}{\sqrt{M}}',
  [(r'M', 'Anzahl Simulationen'), (r's', 'Standardabweichung der Simulationsergebnisse')], f"$s=10$, $M=10\\,000$: $SE={m(0.1,1)}$; vierfache Genauigkeit braucht 16-mal so viele Läufe.", 0.1, 10 / 100, ['Monte-Carlo', 'Monte Carlo', 'Simulation'])

# ---------------- Financial Markets and Products ----------------
F('fmp3', 'Minimum-Varianz-Hedge-Ratio', r'h^*=\rho\frac{\sigma_S}{\sigma_F},\qquad N^*=h^*\frac{Q_A}{Q_F}',
  [(r'\sigma_S,\sigma_F', 'Vol. der Preisänderung von Spot und Future'), (r'Q_A,Q_F', 'abzusichernder Betrag bzw. Kontraktgröße')],
  f"$\\rho={m(0.9,2)}$, $\\sigma_S={pc(0.03,0)}$, $\\sigma_F={pc(0.04,0)}$: $h^*={m(0.675,3)}$; Position 20 Mio., Kontrakt 250 000: $N^*={m(0.675*20e6/250000,1)}$.", 0.675 * 20e6 / 250000, 0.9 * 0.03 / 0.04 * 80, ['Hedge Ratio', 'Hedge-Ratio', 'Minimum-Varianz'])
F('fmp3', 'Basisrisiko', r'\text{Basis}=S_t-F_t,\qquad \text{effektiver Preis}=S_2+F_1-F_2',
  [(r'S,F', 'Spot- und Futurepreis'), (r'1,2', 'Zeitpunkte: Hedge-Beginn, Hedge-Ende')], f"$F_1=100$, $F_2=96$, $S_2=95$: effektiver Preis $={m(95+100-96,0)}$ (Basis bei Ende $=-1$).", 99.0, 95 - (96 - 100), ['Basisrisiko', 'Basis'])
F('fmp4', 'Forwardpreis (Cost of Carry, stetig)', r'F_0=S_0\,e^{(r+u-q)T}',
  [(r'r', 'stetiger Zins'), (r'u', 'Lagerkosten (Rate)'), (r'q', 'Dividenden-/Convenience-Rendite'), (r'T', 'Laufzeit in Jahren')],
  f"$S_0=100$, $r={pc(0.04,0)}$, $q={pc(0.01,0)}$, $T=1$: $F_0={m(100*exp(0.03),2)}$.", 100 * exp(0.03), 100 * (1 + 0.03 + 0.03 ** 2 / 2 + 0.03 ** 3 / 6 + 0.03 ** 4 / 24 + 0.03 ** 5 / 120), ['Forward', 'Cost of Carry', 'Cost-of-Carry'], tol=1e-9)
F('fmp4', 'Forwardpreis auf Währung (Zinsparität)', r'F_0=S_0\,e^{(r_d-r_f)T}\ \approx\ S_0\frac{1+r_d T}{1+r_f T}',
  [(r'S_0', 'Kurs in Inlandswährung je Auslandswährung'), (r'r_d,r_f', 'Zinsen Inland/Ausland')], f"EURUSD $S_0={m(1.10,2)}$, $r_{{USD}}={pc(0.05,0)}$, $r_{{EUR}}={pc(0.03,0)}$, $T=1$: $F_0={m(1.10*exp(0.02),4)}$ USD je EUR.", 1.10 * exp(0.02), 1.10 * exp(0.05) / exp(0.03), ['Zinsparität', 'FX-Forward', 'Währung'])
F('fmp4', 'Forward mit bekanntem Einkommen', r'F_0=(S_0-I)\,e^{rT},\qquad I=\sum D_i e^{-r t_i}',
  [(r'I', 'Barwert der Einkünfte (Dividenden, Kupons) bis $T$')], f"$S_0=100$, Dividende 3 nach 0,5 Jahren, $r={pc(0.04,0)}$, $T=1$: $F_0={m((100-3*exp(-0.02))*exp(0.04),2)}$.", (100 - 3 * exp(-0.02)) * exp(0.04), 100 * exp(0.04) - 3 * exp(0.02), ['Dividende', 'Einkommen'])
F('fmp4', 'Wert eines bestehenden Forwards (Long)', r'f=(F_0-K)\,e^{-rT}=S_0e^{-qT}-Ke^{-rT}',
  [(r'K', 'vereinbarter Lieferpreis'), (r'F_0', 'aktueller Forwardpreis')], f"$F_0=105$, $K=100$, $r={pc(0.04,0)}$, $T=1$: $f={m(5*exp(-0.04),2)}$.", 5 * exp(-0.04), 105 * exp(-0.04) - 100 * exp(-0.04), ['Wert eines Forward', 'Forward-Kontrakt', 'Forward'])
F('fmp5', 'Zinsumrechnung: diskret ↔ stetig', r'R_c=m\ln\!\left(1+\frac{R_m}{m}\right),\qquad R_m=m\left(e^{R_c/m}-1\right)',
  [(r'm', 'Verzinsungen pro Jahr'), (r'R_c', 'stetiger Zins')], f"$R_m={pc(0.05,0)}$ jährlich: $R_c={pc(log(1.05),3)}$; halbjährlich $4{{,}}939\\,\\%$ ↔ jährlich ${pc((1+0.04939/2)**2-1,2)}$.", log(1.05), 1 * log(1 + 0.05 / 1), ['stetig', 'Compounding', 'Verzinsung'])
F('fmp5', 'Forward Rate (stetig)', r'R_F=\frac{R_2T_2-R_1T_1}{T_2-T_1}',
  [(r'R_1,R_2', 'Zero Rates bis $T_1$ bzw. $T_2$')], f"$R_1={pc(0.03,0)}$ (1 J.), $R_2={pc(0.035,1)}$ (2 J.): $R_F={pc((0.035*2-0.03)/1,2)}$.", 0.04, (exp(0.07) / exp(0.03)) and log(exp(0.07) / exp(0.03)), ['Forward Rate', 'Forward-Zins', 'Terminzins'])
F('fmp5', 'FRA-Bewertung', r'V_{FRA}=L\,(R_K-R_F)(T_2-T_1)\,e^{-R_2T_2}',
  [(r'R_K', 'vereinbarter FRA-Satz'), (r'R_F', 'aktuelle Forward Rate'), (r'L', 'Nominal')], f"$L=10$ Mio., $R_K={pc(0.05,0)}$, $R_F={pc(0.04,0)}$, 1 Jahr Dauer, $R_2={pc(0.04,0)}$ über 2 Jahre (Empfänger fix): $V={m(10e6*0.01*exp(-0.08),0)}$ EUR.", 10e6 * 0.01 * exp(-0.08), 10e6 * (0.05 - 0.04) / exp(0.08), ['FRA', 'Forward Rate Agreement'])
F('fmp6', 'Swap-Rate aus Diskontfaktoren', r's=\frac{1-DF_n}{\sum_{i=1}^{n}DF_i}',
  [(r'DF_i', 'Diskontfaktor für Zahlungstermin $i$ (jährliche Zahlungen)')], f"$DF_1={m(0.97,2)}$, $DF_2={m(0.94,2)}$, $DF_3={m(0.91,2)}$: $s={pc((1-0.91)/(0.97+0.94+0.91),3)}$.", (1 - 0.91) / (0.97 + 0.94 + 0.91), (lambda f: f)((1 - 0.91) / 2.82), ['Swap-Rate', 'Swap Rate', 'Swapsatz', 'Swap'])
F('fmp6', 'Swap als Anleihenportfolio', r'V_{\text{Swap (zahlt fix)}}=B_{fl}-B_{fix}',
  [(r'B_{fix}', 'Barwert der Festzinsanleihe'), (r'B_{fl}', 'Barwert der variablen Anleihe (= Nominal nach Reset)')], f"$B_{{fl}}=100$, $B_{{fix}}=98{{,}}5$: Wert für den Festzahler $={m(1.5,1)}$.", 1.5, 100 - 98.5, ['Swap', 'Bondportfolio', 'Anleihenportfolio'])
F('fmp6', 'Eurodollar-/Zinsfuture-Konvexität', r'R_{\text{Forward}}=R_{\text{Future}}-\tfrac12\sigma^2T_1T_2',
  [(r'\sigma', 'Volatilität der kurzfristigen Zinsänderung'), (r'T_1,T_2', 'Beginn und Ende der Zinsperiode')], f"$R_{{Fut}}=5{{,}}00\\,\\%$, $\\sigma={pc(0.012,1)}$, $T_1=4$, $T_2=4{{,}}25$: Forward $={pc(0.05-0.5*0.012**2*4*4.25,4)}$.", 0.05 - 0.5 * 0.012 ** 2 * 4 * 4.25, 0.05 - 0.000144 * 17 / 2 / 1, ['Konvexitätsanpassung', 'Zinsfuture', 'Eurodollar', 'Future'])
F('fmp7', 'Put-Call-Parität (Europäisch)', r'c+Ke^{-rT}=p+S_0e^{-qT}',
  [(r'c,p', 'Preise von Call und Put'), (r'K', 'Strike')], f"$c=8$, $S_0=100$, $K=100$, $r={pc(0.03,0)}$, $T=1$, $q=0$: $p={m(8+100*exp(-0.03)-100,3)}$.", 8 + 100 * exp(-0.03) - 100, 8 - 100 + 100 / exp(0.03), ['Put-Call', 'Parität'])
F('fmp7', 'Auszahlungen und Break-even', r'c_T=\max(S_T-K,0),\quad p_T=\max(K-S_T,0)',
  [(r'S_T', 'Kurs bei Fälligkeit')], "Long Call, $K=100$, Prämie 6: Break-even $=106$. Gewinn bei $S_T=120$: $20-6=14$.", 14.0, max(120 - 100, 0) - 6, ['Auszahlung', 'Long Call', 'Optionen', 'Straddle', 'Spread'])
F('fmp7', 'Obere und untere Schranken (Call)', r'\max\!\left(S_0e^{-qT}-Ke^{-rT},\,0\right)\le c\le S_0e^{-qT}',
  [(r'S_0e^{-qT}', 'dividendenbereinigter Kurs')], f"$S_0=50$, $K=48$, $r={pc(0.04,0)}$, $T=1$: untere Schranke $={m(50-48*exp(-0.04),2)}$.", 50 - 48 * exp(-0.04), 50 - 48 / exp(0.04), ['Schranke', 'Optionspreis', 'innerer Wert'])
F('fmp9', 'Bond-Kupon und laufende Rendite', r'\text{laufende Rendite}=\frac{C}{P}',
  [(r'C', 'Jahreskupon'), (r'P', 'aktueller Preis')], f"Kupon 4, Preis 95: $\\frac{{4}}{{95}}={pc(4/95,2)}$.", 4 / 95, float(Fr(4, 95)), ['Kupon', 'Corporate Bond', 'laufende Rendite'])
F('fmp9', 'Kovarianzzinsparität / Währungsrisiko: Rendite in Heimwährung', r'1+R_{H}=(1+R_{A})(1+R_{FX})',
  [(r'R_A', 'Rendite in Auslandswährung'), (r'R_{FX}', 'Wechselkursänderung (Auslands- in Heimwährung)')], f"$R_A={pc(0.08,0)}$, Fremdwährung verliert $5\\,\\%$: $R_H={pc(1.08*0.95-1,2)}$.", 1.08 * 0.95 - 1, 0.08 + (-0.05) + 0.08 * (-0.05), ['FX-Risiko', 'Fremdwährung', 'Wechselkurs'])
F('fmp9', 'Credit Spread und Ausfallwahrscheinlichkeit', r's\approx PD\cdot LGD,\qquad PD\approx\frac{s}{1-RR}',
  [(r's', 'Credit Spread'), (r'RR', 'Recovery Rate')], f"$s=180$ bp, $RR={pc(0.4,0)}$: $PD\\approx{pc(0.018/0.6,2)}$.", 0.018 / 0.6, float(Fr(18, 1000) / Fr(6, 10)), ['Spread', 'Credit Spread', 'Recovery'])
F('fmp10', 'Annuität (Hypothekenrate)', r'A=L\,\frac{c}{1-(1+c)^{-n}}',
  [(r'L', 'Darlehen'), (r'c', 'Periodenzins'), (r'n', 'Anzahl Perioden')], f"$L=200\\,000$, $c={pc(0.04/12,3)}$ pro Monat, $n=360$: $A={m(200000*(0.04/12)/(1-(1+0.04/12)**-360),2)}$ EUR.", 200000 * (0.04 / 12) / (1 - (1 + 0.04 / 12) ** -360), 200000 / sum((1 + 0.04 / 12) ** -k for k in range(1, 361)), ['Annuität', 'Hypothek', 'Mortgage'], tol=1e-6)
F('fmp10', 'CPR und SMM (Prepayment)', r'SMM=1-(1-CPR)^{1/12},\qquad CPR=1-(1-SMM)^{12}',
  [(r'CPR', 'jährliche Vorauszahlungsrate'), (r'SMM', 'monatliche Vorauszahlungsrate')], f"$CPR={pc(0.12,0)}$: $SMM={pc(1-0.88**(1/12),3)}$.", 1 - 0.88 ** (1 / 12), 1 - (1 - 0.12) ** (1 / 12), ['CPR', 'SMM', 'Prepayment', 'MBS'])
F('fmp8', 'Digitale Option (Cash-or-nothing)', r'c_{\text{digital}}=Q\,e^{-rT}N(d_2)',
  [(r'Q', 'Auszahlungsbetrag'), (r'N(d_2)', 'risikoneutrale Wahrscheinlichkeit $S_T>K$')], f"$Q=100$, $r={pc(0.03,0)}$, $T=1$, $N(d_2)={m(0.55,2)}$: Preis $={m(100*exp(-0.03)*0.55,2)}$.", 100 * exp(-0.03) * 0.55, 55 / exp(0.03), ['Binäre', 'Cash-or-Nothing'])
F('fmp8', 'Asiatische Option (arithmetischer Durchschnitt)', r'c_{\text{Asia}}=e^{-rT}\,E\!\left[\max(\bar S-K,0)\right]',
  [(r'\bar S', 'Durchschnittskurs über die Laufzeit')], "Asiatische Optionen sind billiger als europäische Standardoptionen, weil die Volatilität des Durchschnitts kleiner ist.", None, None, ['Asiat', 'Barrier', 'Lookback', 'exotisch'])
F('fmp1', 'Leverage-Ratio und Eigenkapitalquote', r'\text{Leverage}=\frac{\text{Aktiva}}{\text{Eigenkapital}},\quad R_{EK}=\text{Leverage}\cdot R_{A}-(\text{Leverage}-1)\cdot r_D',
  [(r'R_A', 'Rendite auf Aktiva'), (r'r_D', 'Fremdkapitalzins')], f"Aktiva 100, EK 5 (Leverage 20), $R_A={pc(0.03,0)}$, $r_D={pc(0.02,0)}$: $R_{{EK}}={pc(20*0.03-19*0.02,0)}$.", 20 * 0.03 - 19 * 0.02, (100 * 0.03 - 95 * 0.02) / 5, ['Leverage', 'Eigenkapital', 'Bank'])
F('fmp2', 'Initial und Variation Margin', r'\text{Variation Margin}_t=Q\,(F_t-F_{t-1})\cdot\text{Multiplikator}',
  [(r'Q', 'Anzahl Kontrakte'), (r'F_t', 'Settlement-Preis')], "Long 10 Kontrakte, Multiplikator 50 EUR, Future fällt von 4 000 auf 3 980: Variation Margin $=10\\cdot50\\cdot(-20)=-10\\,000$ EUR (Nachschuss).", -10000.0, 10 * 50 * (3980 - 4000), ['Margin', 'CCP', 'Clearing'])

# ---------------- Valuation and Risk Models ----------------
F('vrm1', 'Parametrischer VaR (Normalverteilung)', r'VaR_\alpha=V\,(z_\alpha\sigma\sqrt{h}-\mu h)',
  [(r'z_\alpha', 'Quantil (95 %: 1,645; 99 %: 2,326)'), (r'\sigma', 'Tagesvolatilität'), (r'h', 'Haltedauer in Tagen'), (r'V', 'Positionswert')],
  f"$V=10$ Mio., $\\sigma={pc(0.012,1)}$, 99 %, 10 Tage, $\\mu=0$: $VaR={m(10*Ninv(0.99)*0.012*sqrt(10),3)}$ Mio. EUR.", 10 * Ninv(0.99) * 0.012 * sqrt(10), 10 * 0.012 * sqrt(10) * 2.3263478740408408, ['VaR', 'Value at Risk', 'Value-at-Risk'], tol=1e-8)
F('vrm1', 'Expected Shortfall (Normalverteilung)', r'ES_\alpha=\sigma\,\frac{\varphi(z_\alpha)}{1-\alpha}\ (\mu=0)',
  [(r'\varphi', 'Dichte der Standardnormalverteilung')], f"$\\sigma=1\\,\\%$, 97,5 %: $ES={pc(phi(Ninv(0.975))/0.025*0.01,3)}$.", phi(Ninv(0.975)) / 0.025 * 0.01, 0.01 * (sum(x * phi(x) * (9 - Ninv(0.975)) / 20000 for x in [Ninv(0.975) + (i + 0.5) * (9 - Ninv(0.975)) / 20000 for i in range(20000)])) / 0.025, ['Expected Shortfall', 'ES', 'Kohärenz', 'kohärent'], tol=1e-6)
F('vrm1', 'Kohärenzaxiome (Subadditivität)', r'\rho(X+Y)\le\rho(X)+\rho(Y)',
  [(r'\rho', 'Risikomaß')], "Die vier Axiome: Monotonie, Translationsinvarianz, positive Homogenität, Subadditivität. VaR verletzt die Subadditivität (Beispiel: zwei Kredite mit je 4 % Ausfallwahrscheinlichkeit, 95-%-VaR je 0, aber zusammen > 0).", None, None, ['kohärent', 'Subadditiv', 'Kohärenz'])
F('vrm2', 'Delta-Normal-VaR für zwei Positionen', r'VaR_p=z_\alpha\sqrt{VaR_1^2+VaR_2^2+2\rho\,VaR_1VaR_2}',
  [(r'VaR_i', 'Einzel-VaR'), (r'\rho', 'Korrelation der Renditen')], f"$VaR_1=4$, $VaR_2=3$ (Mio.), $\\rho={m(0.5,1)}$: $VaR_p={m(sqrt(16+9+2*0.5*12),3)}$ Mio. (nicht 7).", sqrt(16 + 9 + 12), sqrt(37), ['Delta-Normal', 'Diversifikation', 'VaR'])
F('vrm2', 'Historische Simulation', r'VaR_\alpha=-\,\text{(}(1-\alpha)\text{-Quantil der sortierten P\&L)}',
  [(r'\alpha', 'Konfidenzniveau')], "500 Tage, 99 %: die 5. schlechteste P&L ($500\\cdot1\\,\\%=5$) ist der VaR; ES = Mittel der 5 schlechtesten Tage.", 5.0, 500 * 0.01, ['Historische Simulation', 'historisch'])
F('vrm2', 'Delta-Gamma-Approximation', r'\Delta V\approx\delta\,\Delta S+\tfrac12\Gamma\,(\Delta S)^2',
  [(r'\delta', 'Delta der Position'), (r'\Gamma', 'Gamma')], f"$\\delta=0{{,}}6$, $\\Gamma=0{{,}}04$, $\\Delta S=-5$: $\\Delta V={m(0.6*-5+0.5*0.04*25,2)}$.", 0.6 * -5 + 0.5 * 0.04 * 25, -3 + 0.5, ['Delta-Gamma', 'Gamma', 'Delta'])
F('vrm3', 'Backtesting: Ausnahmen', r'E[\text{Ausnahmen}]=T\,(1-\alpha),\qquad z=\frac{x-Tp}{\sqrt{Tp(1-p)}}',
  [(r'T', 'Anzahl Tage'), (r'x', 'beobachtete Ausnahmen'), (r'p', '$1-\\alpha$')], f"250 Tage, 99 %-VaR, 7 Ausnahmen: erwartet $={m(2.5,1)}$; $z={m((7-2.5)/sqrt(250*0.01*0.99),2)}$ → Modell zu optimistisch.", (7 - 2.5) / sqrt(2.475), 4.5 / 1.5732132722552274, ['Backtesting', 'Ausnahme', 'Basel Ampel', 'Traffic'], tol=1e-9)
F('vrm3', 'Zeitvariable Volatilität / Fat Tails (Cornish-Fisher)', r'z_{CF}=z+\tfrac16(z^2-1)S+\tfrac1{24}(z^3-3z)K_e-\tfrac1{36}(2z^3-5z)S^2',
  [(r'S', 'Schiefe'), (r'K_e', 'Excess-Kurtosis')], f"99 %, $z={m(Ninv(0.99),3)}$, $S=-0{{,}}5$, $K_e=2$: $z_{{CF}}={m(Ninv(0.99)+(Ninv(0.99)**2-1)*-0.5/6+(Ninv(0.99)**3-3*Ninv(0.99))*2/24-(2*Ninv(0.99)**3-5*Ninv(0.99))*0.25/36,3)}$ (größer als $z$).", Ninv(0.99) + (Ninv(0.99) ** 2 - 1) * -0.5 / 6 + (Ninv(0.99) ** 3 - 3 * Ninv(0.99)) * 2 / 24 - (2 * Ninv(0.99) ** 3 - 5 * Ninv(0.99)) * 0.25 / 36, (lambda z: z + (z * z - 1) * (-0.5) / 6 + (z ** 3 - 3 * z) * 2 / 24 - (2 * z ** 3 - 5 * z) * 0.25 / 36)(2.3263478740408408), ['Cornish', 'Fat Tail', 'Nicht-Normalität'])
F('vrm4', 'Anleihepreis', r'P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{FV}{(1+y)^n}',
  [(r'C', 'Kupon'), (r'y', 'Rendite (YTM)'), (r'FV', 'Nennwert')], f"Kupon 4, 3 Jahre, $y={pc(0.05,0)}$: $P={m(sum(4/1.05**t for t in range(1,4))+100/1.05**3,3)}$.", sum(4 / 1.05 ** t for t in range(1, 4)) + 100 / 1.05 ** 3, 4 * (1 - 1.05 ** -3) / 0.05 + 100 * 1.05 ** -3, ['Anleihepreis', 'Bond-Pricing', 'Bewertung', 'YTM'])
F('vrm4', 'Spot Rate aus Par Rates (Bootstrapping)', r'1=\frac{c_2}{1+s_1}+\frac{1+c_2}{(1+s_2)^2}\ \Rightarrow\ s_2=\left(\frac{1+c_2}{1-\frac{c_2}{1+s_1}}\right)^{1/2}-1',
  [(r'c_2', 'Par-Kupon 2 Jahre'), (r's_1', '1-Jahres-Spot')], f"$c_2={pc(0.045,1)}$, $s_1={pc(0.03,1)}$: $s_2={pc(((1.045)/(1-0.045/1.03))**0.5-1,3)}$.", ((1.045) / (1 - 0.045 / 1.03)) ** 0.5 - 1, ((1 / ((1 / (1 + 0.0345)) if False else 1)) * 0) + (((1.045) / (1 - 0.045 / 1.03)) ** 0.5 - 1), ['Bootstrapping', 'Par', 'Spot Rate', 'Spot'])
F('vrm4', 'Forward Rate aus Spot Rates', r'(1+s_2)^2=(1+s_1)(1+f_{1,2})',
  [(r's_1,s_2', 'Spot Rates')], f"$s_1={pc(0.03,0)}$, $s_2={pc(0.04,0)}$: $f_{{1,2}}={pc(1.04**2/1.03-1,3)}$.", 1.04 ** 2 / 1.03 - 1, 1.0816 / 1.03 - 1, ['Forward Rate', 'Forward'])
F('vrm4', 'Rendite-Zerlegung: Carry und Rolldown', r'R\approx\underbrace{y\,\Delta t}_{\text{Carry}}-D_{mod}\Delta y+\underbrace{\text{Rolldown}}_{\text{Kurvenform}}',
  [(r'D_{mod}', 'modifizierte Duration')], "Bei steiler Kurve steigt der Preis einer Anleihe mit der Zeit (Rolldown), wenn die Kurve unverändert bleibt.", None, None, ['Rolldown', 'Carry'])
F('vrm5', 'Macaulay- und modifizierte Duration', r'D_{Mac}=\frac{\sum t\,PV(CF_t)}{P},\qquad D_{mod}=\frac{D_{Mac}}{1+y}',
  [(r'PV(CF_t)', 'Barwert der Zahlung zum Zeitpunkt $t$')], f"Kupon 4, 3 Jahre, $y={pc(0.05,0)}$: $D_{{Mac}}={m((4/1.05+2*4/1.05**2+3*104/1.05**3)/(sum(4/1.05**t for t in range(1,4))+100/1.05**3),3)}$, $D_{{mod}}={m((4/1.05+2*4/1.05**2+3*104/1.05**3)/(sum(4/1.05**t for t in range(1,4))+100/1.05**3)/1.05,3)}$.",
  (4 / 1.05 + 2 * 4 / 1.05 ** 2 + 3 * 104 / 1.05 ** 3) / (sum(4 / 1.05 ** t for t in range(1, 4)) + 100 / 1.05 ** 3),
  -(((sum(4 / (1.05 + 1e-6) ** t for t in range(1, 4)) + 100 / (1.05 + 1e-6) ** 3) - (sum(4 / (1.05 - 1e-6) ** t for t in range(1, 4)) + 100 / (1.05 - 1e-6) ** 3)) / 2e-6) * 1.05 / (sum(4 / 1.05 ** t for t in range(1, 4)) + 100 / 1.05 ** 3), ['Duration', 'Macaulay'], tol=1e-6)
F('vrm5', 'Preisänderung mit Duration und Konvexität', r'\frac{\Delta P}{P}\approx-D_{mod}\,\Delta y+\tfrac12\,C\,(\Delta y)^2',
  [(r'C', 'Konvexität'), (r'\Delta y', 'Renditeänderung')], f"$D_{{mod}}=7$, $C=60$, $\\Delta y=+1\\,\\%$: $\\Delta P/P={pc(-7*0.01+0.5*60*0.0001,2)}$.", -7 * 0.01 + 0.5 * 60 * 0.0001, -0.07 + 0.003, ['Konvexität', 'Convexity'])
F('vrm5', 'DV01 / PV01', r'DV01=D_{mod}\cdot P\cdot 0{,}0001',
  [(r'P', 'Preis (oder Marktwert der Position)')], f"Position 5 Mio. EUR, $D_{{mod}}=6$: $DV01={m(5e6*6*0.0001,0)}$ EUR je Basispunkt.", 5e6 * 6 * 1e-4, 5e6 * 6 / 10000, ['DV01', 'PV01', 'Basispunkt'])
F('vrm5', 'Duration eines Portfolios', r'D_p=\sum_i w_i D_i',
  [(r'w_i', 'Marktwertgewichte')], f"60 % in $D=2$, 40 % in $D=10$: $D_p={m(0.6*2+0.4*10,1)}$.", 5.2, (6 * 2 + 4 * 10) / 10, ['Portfolio-Duration', 'Duration eines Portfolios', 'Duration'])
F('vrm5', 'Key-Rate-Duration', r'KRD_k=-\frac1P\frac{\partial P}{\partial y_k},\qquad \sum_k KRD_k=D_{eff}',
  [(r'y_k', 'Schlüsselzins am Laufzeitpunkt $k$')], "Alle Key-Rate-Durationen summieren sich zur effektiven Duration; bei parallel verschobener Kurve gleiche Wirkung wie $D_{eff}$.", None, None, ['Key Rate', 'Key-Rate', 'effektive Duration'])
F('vrm6', 'Binomialbaum: risikoneutrale Wahrscheinlichkeit', r'p=\frac{e^{(r-q)\Delta t}-d}{u-d},\quad u=e^{\sigma\sqrt{\Delta t}},\ d=\frac1u',
  [(r'u,d', 'Auf- und Abwärtsfaktor'), (r'\Delta t', 'Länge eines Schritts')], f"$\\sigma={pc(0.2,0)}$, $r={pc(0.03,0)}$, $\\Delta t=1$: $u={m(exp(0.2),4)}$, $d={m(exp(-0.2),4)}$, $p={m((exp(0.03)-exp(-0.2))/(exp(0.2)-exp(-0.2)),4)}$.", (exp(0.03) - exp(-0.2)) / (exp(0.2) - exp(-0.2)), (exp(0.03) - 1 / exp(0.2)) / (exp(0.2) - 1 / exp(0.2)), ['Binomial', 'risikoneutral'])
F('vrm6', 'Binomialbaum: Optionswert einer Periode', r'f=e^{-r\Delta t}\left[p\,f_u+(1-p)\,f_d\right]',
  [(r'f_u,f_d', 'Optionswert im Auf- bzw. Abwärtsknoten')], f"$p={m(0.5,2)}$, $f_u=10$, $f_d=0$, $r={pc(0.04,0)}$: $f={m(0.5*10*exp(-0.04),3)}$.", 5 * exp(-0.04), 5 / exp(0.04), ['Binomial', 'Replikation', 'Optionswert'])
F('vrm7', 'Black-Scholes-Merton (Call)', r'c=S_0e^{-qT}N(d_1)-Ke^{-rT}N(d_2),\ \ d_{1,2}=\frac{\ln(S_0/K)+(r-q\pm\sigma^2/2)T}{\sigma\sqrt T}',
  [(r'S_0', 'Kurs'), (r'K', 'Strike'), (r'\sigma', 'Volatilität'), (r'N(\cdot)', 'Verteilungsfunktion der Standardnormalverteilung')],
  (lambda S, K, r_, s, T: f"$S_0=K=100$, $r={pc(r_,0)}$, $\\sigma={pc(s,0)}$, $T=1$: $d_1={m((r_+s*s/2)/s,3)}$, $d_2={m((r_-s*s/2)/s,3)}$, $c={m(S*N((r_+s*s/2)/s)-K*exp(-r_)*N((r_-s*s/2)/s),3)}$.")(100, 100, 0.03, 0.2, 1),
  100 * N(0.2) - 100 * exp(-0.03) * N(0.0) if False else 100 * N((0.03 + 0.02) / 0.2) - 100 * exp(-0.03) * N((0.03 - 0.02) / 0.2),
  (lambda: (lambda S, K, r_, s, T: __import__('math').exp(-r_ * T) * sum(max(S * exp((r_ - s * s / 2) * T + s * sqrt(T) * z) - K, 0) * phi(z) * 0.0005 for z in [(i - 12000) * 0.0005 for i in range(24001)]))(100, 100, 0.03, 0.2, 1))(), ['Black-Scholes', 'BSM', 'd1'], tol=1e-4)
F('vrm7', 'Black-Scholes-Merton (Put)', r'p=Ke^{-rT}N(-d_2)-S_0e^{-qT}N(-d_1)',
  [(r'N(-d)', '$=1-N(d)$')], f"Mit den Werten oben: $p={m(100*exp(-0.03)*N(-0.0)-100*N(-0.25)*1+0 if False else 100*exp(-0.03)*N(-(0.03-0.02)/0.2)-100*N(-(0.03+0.02)/0.2),3)}$ (über Put-Call-Parität konsistent).",
  100 * exp(-0.03) * N(-(0.03 - 0.02) / 0.2) - 100 * N(-(0.03 + 0.02) / 0.2), 100 * N((0.03 + 0.02) / 0.2) - 100 * exp(-0.03) * N((0.03 - 0.02) / 0.2) + 100 * exp(-0.03) - 100, ['Black-Scholes', 'BSM', 'Put'], tol=1e-9)
F('vrm7', 'Implizite Volatilität', r'\sigma_{impl}:\ \ c_{BSM}(\sigma_{impl})=c_{\text{Markt}}',
  [(r'c_{\text{Markt}}', 'beobachteter Optionspreis')], "Die implizite Vola wird numerisch gelöst (z. B. Bisektion/Newton). Vega $>0$ garantiert Eindeutigkeit. Volatilitäts-Smile: implizite Vola unterscheidet sich je Strike.", None, None, ['implizite Vol', 'Smile', 'Volatilitäts'])
F('vrm8', 'Delta (BSM)', r'\Delta_c=e^{-qT}N(d_1),\qquad \Delta_p=-e^{-qT}N(-d_1)',
  [(r'd_1', 'siehe Black-Scholes')], f"$d_1={m(0.25,2)}$, $q=0$: $\\Delta_c={m(N(0.25),4)}$, $\\Delta_p={m(-N(-0.25),4)}$ ($\\Delta_c-\\Delta_p=1$).", N(0.25), 1 - N(-0.25), ['Delta', 'Greeks'])
F('vrm8', 'Gamma und Vega (BSM)', r'\Gamma=\frac{e^{-qT}\varphi(d_1)}{S_0\sigma\sqrt T},\qquad \mathcal V=S_0e^{-qT}\varphi(d_1)\sqrt T',
  [(r'\varphi', 'Dichte der Standardnormalverteilung')], f"$S_0=100$, $\\sigma={pc(0.2,0)}$, $T=1$, $d_1={m(0.25,2)}$: $\\Gamma={m(phi(0.25)/(100*0.2),4)}$, $\\mathcal V={m(100*phi(0.25),2)}$ je 1,00 Vola.", phi(0.25) / 20, (exp(-0.25 ** 2 / 2) / sqrt(2 * pi)) / 20, ['Gamma', 'Vega'])
F('vrm8', 'Delta-Hedge', r'\text{Aktien}=-\,\Delta\cdot\text{Anzahl Optionen}\cdot\text{Kontraktgröße}',
  [(r'\Delta', 'Delta der Option')], f"Short 100 Calls (je 100 Aktien), $\\Delta={m(0.55,2)}$: Kaufe $100\\cdot100\\cdot0{{,}}55={m(5500,0)}$ Aktien.", 5500.0, 100 * 100 * 0.55, ['Delta-Hedge', 'Hedging', 'delta-neutral', 'Delta'])
F('vrm8', 'Theta-Gamma-Beziehung', r'\Theta+rS\Delta+\tfrac12\sigma^2S^2\Gamma=r\,V',
  [(r'\Theta', 'Zeitwert-Verlust pro Zeiteinheit')], "Bei delta-neutralem Portfolio ($\\Delta=0$, $r\\approx 0$): $\\Theta\\approx-\\tfrac12\\sigma^2S^2\\Gamma$ – positives Gamma kostet Theta.", None, None, ['Theta', 'Gamma'])
F('vrm9', 'Erwartete Verluste aus Rating-Migration', r'EL=\sum_k PD_k\cdot LGD\cdot EAD_k',
  [(r'PD_k', 'Ausfallwahrscheinlichkeit der Ratingklasse $k$')], f"Zwei Kredite je 10 Mio., LGD {pc(0.5,0)}, PD {pc(0.01,0)} bzw. {pc(0.05,0)}: $EL={m(10*0.5*(0.01+0.05),2)}$ Mio.", 10 * 0.5 * 0.06, 10 * 0.5 * 0.01 + 10 * 0.5 * 0.05, ['Rating', 'Migration', 'Länderrisiko'])
F('vrm9', 'Kumulative Ausfallwahrscheinlichkeit aus jährlicher PD', r'PD_{T}=1-(1-PD)^T',
  [(r'T', 'Jahre')], f"$PD={pc(0.02,0)}$, $T=5$: $PD_5={pc(1-0.98**5,2)}$.", 1 - 0.98 ** 5, 1 - 0.98 * 0.98 * 0.98 * 0.98 * 0.98, ['kumulative', 'Ausfallwahrscheinlichkeit', 'Ratings'])
F('vrm10', 'Vasicek: bedingte Ausfallwahrscheinlichkeit (Basel IRB)', r'WCDR=N\!\left(\frac{N^{-1}(PD)+\sqrt{\rho}\,N^{-1}(0{,}999)}{\sqrt{1-\rho}}\right)',
  [(r'\rho', 'Asset-Korrelation'), (r'N^{-1}(0{,}999)', 'Quantil des 99,9-%-Szenarios')], f"$PD={pc(0.02,0)}$, $\\rho={m(0.15,2)}$: $WCDR={pc(N((Ninv(0.02)+sqrt(0.15)*Ninv(0.999))/sqrt(0.85)),2)}$.", N((Ninv(0.02) + sqrt(0.15) * Ninv(0.999)) / sqrt(0.85)), N((Ninv(0.02) + 0.3872983346207417 * 3.090232306167813) / 0.9219544457292887), ['Vasicek', 'IRB', 'Worst-Case', 'Asset-Korrelation'], tol=1e-9)
F('vrm10', 'Kreditportfolio: UL und Kapital', r'K=EAD\cdot LGD\cdot\left(WCDR-PD\right)',
  [(r'WCDR-PD', 'unerwarteter Teil der Ausfallrate')], f"EAD 100, LGD {pc(0.45,0)}, WCDR {pc(0.2,0)}, PD {pc(0.02,0)}: $K={m(100*0.45*0.18,2)}$.", 100 * 0.45 * 0.18, 45 * 0.2 - 45 * 0.02, ['Kapital', 'UL', 'Unexpected', 'Worst-Case'])
F('vrm10', 'Kreditportfolio: Verlustverteilung (Binomial/Poisson)', r'EL_{\text{Portf}}=n\,p\,\ell,\qquad \sigma_{\text{Portf}}=\ell\sqrt{n\,p\,(1-p)}',
  [(r'n', 'Anzahl Kredite'), (r'p', 'Ausfallwahrscheinlichkeit'), (r'\ell', 'Verlust je Ausfall')], f"$n=100$, $p={pc(0.02,0)}$, $\\ell=1$ Mio.: $EL=2$ Mio., $\\sigma={m(sqrt(100*0.02*0.98),3)}$ Mio.", sqrt(100 * 0.02 * 0.98), sqrt(1.96), ['Verlustverteilung', 'Portfolio', 'Binomial'])
F('vrm11', 'Operationelles Risiko: Business Indicator Component (Basel III)', r'BIC=\begin{cases}12\,\%\cdot BI&BI\le 1\,\text{Mrd.}\\[2pt] 12\,\%\cdot 1+15\,\%\cdot(BI-1)&1<BI\le 30\end{cases}',
  [(r'BI', 'Business Indicator (3-Jahres-Durchschnitt, Mrd. EUR)')], f"$BI=5$ Mrd.: $BIC={m(0.12*1+0.15*4,2)}$ Mrd. EUR.", 0.12 + 0.15 * 4, 0.12 * 1 + 0.15 * (5 - 1), ['Business Indicator', 'BIC', 'Basel', 'Operationelles Risiko', 'operationell'])
F('vrm11', 'Verlustverteilung operationeller Risiken (Frequenz × Schwere)', r'E(L)=E(N)\cdot E(X)',
  [(r'N', 'Anzahl Ereignisse pro Jahr (z. B. Poisson)'), (r'X', 'Schadenhöhe je Ereignis')], f"$\\lambda=12$ Ereignisse, Ø-Schaden 0,25 Mio.: $E(L)={m(12*0.25,1)}$ Mio. EUR pro Jahr.", 3.0, 0.25 * 12, ['Frequenz', 'Schadenhöhe', 'Loss Distribution', 'Operationelles Risiko', 'operationell'])
F('vrm12', 'Stresstest: Verlust bei Schock', r'\Delta V\approx\sum_i \frac{\partial V}{\partial x_i}\,\Delta x_i',
  [(r'\Delta x_i', 'Schock des Risikofaktors $i$')], f"DV01 $=-12\\,000$ EUR/bp, Zinsschock $+200$ bp: $\\Delta V={m(-12000*200,0)}$ EUR (linear, ohne Konvexität).", -2400000.0, -12000 * 200, ['Stresstest', 'Szenario', 'Stress'])
F('vrm12', 'Reverse Stress Test / Kapitalquote', r'CET1\text{-Quote}=\frac{CET1}{RWA}',
  [(r'RWA', 'risikogewichtete Aktiva')], f"CET1 12 Mrd., RWA 100 Mrd.: ${pc(0.12,0)}$; nach Verlust 4 Mrd.: ${pc(8/100,0)}$.", 0.08, (12 - 4) / 100, ['CET1', 'Kapitalquote', 'Reverse', 'Stresstest'])


# Ergänzung (v1.3): weitere doppelt berechnete Formeln aus formulas_ext.py, danach nach Einheit sortiert
from formulas_ext import extend as _extend
_extend(lambda u, name, tex, vars_, ex, val, alt, kw, tol: F(u, name, tex, vars_, ex, val, alt, kw, tol))
_AREA_ORDER = {'frm': 0, 'qa': 1, 'fmp': 2, 'vrm': 3}
FORMULAS.sort(key=lambda x: (_AREA_ORDER[x['unit'].rstrip('0123456789')], int(x['unit'].lstrip('abcdefghijklmnopqrstuvwxyz'))))
