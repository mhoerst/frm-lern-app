"""Zusätzliche Rechenfragen für die festen Mock-Prüfungen (Dez 2026).
Jede Frage: Hauptrechnung + unabhängige Gegenprobe auf anderem Rechenweg (siehe core.Gen.add)."""
from .core import *
import statistics as st
from fractions import Fraction as F
from math import log, exp, sqrt, comb

def build_frm(G):
    C = G.add
    def t_beta_cov(r):
        si = r.choice([20, 25, 30, 35]) / 100; sm = r.choice([12, 15, 18, 20]) / 100; rho = r.choice([0.5, 0.6, 0.7, 0.8, 0.9])
        v = rho * si / sm; cov = rho * si * sm; ind = cov / (sm * sm)
        return C('mk_beta_cov', 'frm5', f"Eine Aktie hat eine Volatilität von {pct(si,0)}, der Markt {pct(sm,0)}; die Korrelation beträgt {de(rho,1)}. Beta der Aktie?",
                 v, [rho * si * sm / sm, si / sm, rho * sm / si], fx(2), rf"$\beta=\frac{{\mathrm{{Cov}}(R_i,R_m)}}{{\sigma_m^2}}=\rho\frac{{\sigma_i}}{{\sigma_m}}={de(rho,1)}\cdot\frac{{{pct(si,0)}}}{{{pct(sm,0)}}}$ = {de(v,2)}.", ind, 1e-9)
    def t_sortino(r):
        mar = r.choice([0, 1, 2]) / 100; mu = r.choice([6, 8, 10, 12]) / 100; dd = r.choice([4, 5, 6, 8]) / 100
        v = (mu - mar) / dd; ind = float(F(round((mu - mar) * 1e4), round(dd * 1e4)))
        return C('mk_sortino', 'frm7', f"Ein Fonds erzielt {pct(mu,0)} p. a.; die Mindestrendite (MAR) beträgt {pct(mar,0)}, die Downside Deviation {pct(dd,0)}. Sortino Ratio?",
                 v, [(mu - mar) / (dd * 2), mu / dd, (mu - mar) * dd], fx(2), r"$\text{Sortino}=\frac{R_p-MAR}{\sigma_{\text{down}}}$.", ind, 1e-9)
    def t_capm_req(r):
        rf = r.choice([2, 3, 4]) / 100; prem = r.choice([4, 5, 6, 7]) / 100; b = r.choice([0.7, 0.9, 1.3, 1.6]); e = r.choice([8, 9, 10, 12]) / 100
        req = rf + b * prem; v = e - req
        if abs(v) < 1e-9: return False
        ind = (e - rf) - b * prem
        return C('mk_capm_alpha', 'frm5', f"Risikofreier Zins {pct(rf,0)}, Marktrisikoprämie {pct(prem,0)}, Beta {de(b,1)}. Die Analysten erwarten {pct(e,0)}. Wie groß ist die erwartete Überrendite (Alpha) gegenüber der CAPM-Rendite?",
                 v, [e - b * prem, e - rf - prem, e - req * b], fp(2), rf"CAPM-Rendite $={pct(req,2)}$; Alpha $={pct(e,0)}-{pct(req,2)}$ = {pct(v)}.", ind, 1e-9)
    def t_corr_div(r):
        s = r.choice([20, 24, 30]) / 100; n = r.choice([4, 5, 10, 20]); rho = r.choice([0.2, 0.3, 0.5])
        v = sqrt(s * s * (1 / n + (1 - 1 / n) * rho)); ind = sqrt((n * s * s + n * (n - 1) * rho * s * s) / n ** 2)
        return C('mk_eqw_vol', 'frm5', f"Ein gleichgewichtetes Portfolio aus {n} Aktien, jede mit Volatilität {pct(s,0)} und paarweiser Korrelation {de(rho,1)}. Portfoliovolatilität?",
                 v, [s * sqrt(1 / n), s * rho, sqrt(s * s * rho)], fp(2), r"$\sigma_p^2=\sigma^2\left[\frac1n+\left(1-\frac1n\right)\rho\right]$, dann Wurzel.", ind, 1e-9)
    def t_ec(r):
        pd = r.choice([1, 2, 3]) / 100; lgd = r.choice([40, 45, 60]) / 100; ead = r.choice([20, 50, 80]); ul_mult = r.choice([2, 3, 4])
        el = pd * lgd * ead; ul = el * ul_mult
        v = el + ul; ind = float(F(round(pd * 1e4) * round(lgd * 1e4) * ead * (1 + ul_mult), 10 ** 8))
        return C('mk_el_ul_sum', 'frm1', f"Kredit über {de(ead,0)} Mio. EUR, PD {pct(pd,0)}, LGD {pct(lgd,0)}. Die Bank schätzt den unerwarteten Verlust auf das {ul_mult}-Fache des erwarteten Verlusts. Wie hoch ist der gesamte Verlust (EL + UL) in Mio. EUR?",
                 v, [ul, el, el * ul_mult * 1.5], fm(3), rf"$EL=PD\cdot LGD\cdot EAD={de(el,3)}$; $UL={ul_mult}\cdot EL={de(ul,3)}$; Summe $={de(v,3)}$.", ind, 1e-6)
    for n, f in [(5, t_beta_cov), (5, t_sortino), (5, t_capm_req), (5, t_corr_div), (4, t_ec)]:
        run(G, f.__name__, n + 2, f, tries=250)

def build_qa(G):
    C = G.add
    def t_bayes(r):
        pr = r.choice([1, 2, 5]) / 100; se = r.choice([90, 95, 99]) / 100; fp_ = r.choice([2, 5, 10]) / 100
        v = pr * se / (pr * se + (1 - pr) * fp_)
        pop = 10 ** 6; tp = pop * pr * se; fpos = pop * (1 - pr) * fp_; ind = tp / (tp + fpos)
        return C('mk_bayes', 'qa1', f"Die Ausfallquote beträgt {pct(pr,0)}. Das Modell schlägt bei {pct(se,0)} der späteren Ausfälle an und bei {pct(fp_,0)} der Nicht-Ausfälle fälschlich. Wie hoch ist die Ausfallwahrscheinlichkeit, wenn das Modell anschlägt?",
                 v, [se, pr * se, se * (1 - fp_)], fp(1), r"Bayes: $P(A|S)=\frac{P(S|A)P(A)}{P(S|A)P(A)+P(S|\bar A)P(\bar A)}$.", ind, 1e-9)
    def t_binom(r):
        n = r.choice([8, 10, 12, 20]); p = r.choice([0.02, 0.05, 0.1, 0.2]); k = r.choice([1, 2, 3])
        v = comb(n, k) * p ** k * (1 - p) ** (n - k)
        # Gegenprobe: pmf über Rekursion P(k+1)=P(k)*(n-k)/(k+1)*p/(1-p)
        pk = (1 - p) ** n
        for j in range(k): pk *= (n - j) / (j + 1) * p / (1 - p)
        return C('mk_binom', 'qa3', f"Ein Portfolio hat {n} unabhängige Kredite mit jeweils {pct(p,0)} Ausfallwahrscheinlichkeit. Wie hoch ist die Wahrscheinlichkeit für genau {k} Ausfälle?",
                 v, [comb(n, k) * p ** k, p ** k, 1 - (1 - p) ** n], fp(2), rf"$P(X={k})=\binom{{{n}}}{{{k}}}p^{{{k}}}(1-p)^{{{n-k}}}$ = {pct(v)}.", pk, 1e-9)
    def t_ci(r):
        mu = r.choice([4, 6, 8]); s = r.choice([10, 12, 16, 20]); n = r.choice([25, 64, 100, 144]); conf = r.choice([0.90, 0.95, 0.99])
        z = Ninv(1 - (1 - conf) / 2); v = mu + z * s / sqrt(n)
        zz = bisect(lambda x: N(x) - (1 - (1 - conf) / 2), 0, 6); ind = mu + zz * s * (1 / sqrt(n))
        return C('mk_ci', 'qa5', f"Stichprobe mit n = {n}, Mittelwert {de(mu,0)} % und bekannter Standardabweichung {de(s,0)} %. Obere Grenze des {pct(conf,0)}-Konfidenzintervalls für den Mittelwert (in %)?",
                 v, [mu + z * s, mu + z * s / n, mu + (z - 0.3) * s / sqrt(n)], fx(2), rf"$\bar x+z_{{{1-(1-conf)/2:.3f}}}\frac{{\sigma}}{{\sqrt n}}={de(mu,0)}+{de(z,3)}\cdot\frac{{{de(s,0)}}}{{{de(sqrt(n),0)}}}$ = {de(v,2)}.", ind, 1e-6)
    def t_slope(r):
        xs = [1, 2, 3, 4, 5]; ys = [round(r.uniform(1, 10), 1) for _ in xs]
        mx = sum(xs) / 5; my = sum(ys) / 5
        v = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
        ind = st.linear_regression(xs, ys).slope
        return C('mk_slope', 'qa6', "OLS-Regression y auf x mit den Datenpunkten (x; y): " + ", ".join(f"({x}; {de(y,1)})" for x, y in zip(xs, ys)) + ". Steigung?",
                 v, [sum(ys) / sum(xs), v * 2, -v if v else 1, sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / 5], fx(3), r"$\hat\beta_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$; hier ist $\sum(x_i-\bar x)^2=10$.", ind, 1e-9)
    def t_ewma(r):
        lam = r.choice([0.9, 0.94, 0.97]); s = r.choice([1.0, 1.2, 1.5, 2.0]); ret = r.choice([-3.0, -2.0, 2.5, 3.5])
        v = sqrt(lam * s * s + (1 - lam) * ret * ret)
        ind = sqrt(float(F(round(lam * 100) * round(s * s * 10000), 100 * 10000) + F(100 - round(lam * 100), 100) * F(round(ret * ret * 100), 100)))
        return C('mk_ewma', 'qa9', f"EWMA mit λ = {de(lam,2)}: Die bisherige Tagesvolatilität beträgt {de(s,1)} %, die heutige Rendite {de(ret,1)} %. Neue Tagesvolatilität (in %)?",
                 v, [lam * s + (1 - lam) * abs(ret), sqrt((1 - lam) * s * s + lam * ret * ret), lam * s * s + (1 - lam) * ret * ret], fx(3), r"$\sigma_n^2=\lambda\sigma_{n-1}^2+(1-\lambda)r_{n-1}^2$, dann Wurzel.", ind, 1e-6)
    for n, f in [(4, t_bayes), (5, t_binom), (4, t_ci), (4, t_slope), (4, t_ewma)]:
        run(G, f.__name__, n + 2, f, tries=250)

def build_fmp(G):
    C = G.add
    def t_mvhedge(r):
        ss = r.choice([2, 3, 4]) / 100; sf = r.choice([2.5, 3, 4.5]) / 100; rho = r.choice([0.8, 0.9, 0.95]); pos = r.choice([10, 20, 50]); size = r.choice([50, 100, 250])
        h = rho * ss / sf; v = h * pos * 1e6 / (size * 1000)  # Kontrakte (Kontraktwert = size*1000)
        ind = float(F(round(rho * 100) * round(ss * 1e4) * pos * 10 ** 6, 100 * round(sf * 1e4) * size * 1000))
        return C('mk_mvhedge', 'fmp3', f"Ein Portfolio im Wert von {de(pos,0)} Mio. EUR soll mit Futures abgesichert werden. Volatilität der Spot-Preisänderung {pct(ss,0)}, der Future-Preisänderung {pct(sf,1)}, Korrelation {de(rho,2)}. Ein Kontrakt hat den Wert {de(size,0)}.000 EUR. Wie viele Kontrakte (Minimum-Varianz-Hedge, gerundet auf 1 Nachkommastelle)?",
                 v, [pos * 1e6 / (size * 1000), rho * pos * 1e6 / (size * 1000), ss / sf * pos * 1e6 / (size * 1000) * 1.1], fx(1), r"$h^*=\rho\frac{\sigma_S}{\sigma_F}$, Kontrakte $N=h^*\cdot\frac{V_A}{V_F}$.", ind, 0.05)
    def t_swaprate(r):
        d1 = r.choice([0.98, 0.97, 0.96]); d2 = d1 - r.choice([0.02, 0.03]); d3 = d2 - r.choice([0.02, 0.03])
        v = (1 - d3) / (d1 + d2 + d3)
        ind = bisect(lambda c: c * (d1 + d2 + d3) + d3 - 1, 0, 1)
        return C('mk_swaprate', 'fmp6', f"Diskontfaktoren für 1, 2 und 3 Jahre: {de(d1,4)}, {de(d2,4)}, {de(d3,4)}. Jährliche Par-Swap-Rate für einen 3-jährigen Swap?",
                 v, [(1 / d3 - 1) / 3, (1 - d3) / 3, (d1 + d2 + d3) / 3], fp(3), r"$s=\frac{1-DF_n}{\sum_{i=1}^{n}DF_i}$.", ind, 1e-9)
    def t_cpr(r):
        cpr = r.choice([4, 6, 8, 12, 15, 20]) / 100
        v = 1 - (1 - cpr) ** (1 / 12); ind = bisect(lambda s: (1 - s) ** 12 - (1 - cpr), 0, 1)
        return C('mk_smm', 'fmp10', f"Eine MBS-Schätzung unterstellt eine jährliche Prepayment-Rate (CPR) von {pct(cpr,0)}. Wie hoch ist die monatliche Prepayment-Rate (SMM)?",
                 v, [cpr / 12, 1 - (1 - cpr) ** 12, (1 + cpr) ** (1 / 12) - 1], fp(3), r"$SMM=1-(1-CPR)^{1/12}$.", ind, 1e-9)
    def t_parity(r):
        S = r.choice([40, 50, 80, 100]); K = S + r.choice([-5, 0, 5, 10]); rr = r.choice([2, 3, 4]) / 100; T = r.choice([0.5, 1, 2]); c = r.choice([4, 5, 6, 8, 10])
        v = c + K * exp(-rr * T) - S; ind = c - S + K / exp(rr * T)
        return C('mk_parity', 'fmp7', f"Europäische Call: Kurs {de(c,2)}, Basiswert {de(S,0)}, Strike {de(K,0)}, Laufzeit {de(T,1)} Jahre, stetiger Zins {pct(rr,0)}, keine Dividenden. Preis der gleichen Put nach Put-Call-Parität?",
                 v, [c + K - S, c + K * exp(-rr * T) + S, c - K * exp(-rr * T) + S], fx(2), r"$p=c+Ke^{-rT}-S_0$.", ind, 1e-9)
    def t_fwd_inc(r):
        S = r.choice([90, 95, 100, 110]); I = r.choice([2, 3, 4]); rr = r.choice([2, 3, 5]) / 100; T = r.choice([0.5, 1.0])
        t_ = T / 2; pv = I * exp(-rr * t_); v = (S - pv) * exp(rr * T)
        ind = S * exp(rr * T) - I * exp(rr * (T - t_))
        return C('mk_fwd_income', 'fmp4', f"Aktie zu {de(S,0)} EUR, die in {de(t_,2)} Jahren {de(I,0)} EUR Dividende zahlt. Stetiger Zins {pct(rr,0)}. Fairer {de(T,1)}-Jahres-Forwardpreis?",
                 v, [S * exp(rr * T), S * exp(rr * T) + I, (S - I) * exp(rr * T)], fx(2), r"$F_0=(S_0-PV(I))e^{rT}$ bzw. $S_0e^{rT}-Ie^{r(T-t)}$.", ind, 1e-9)
    for n, f in [(4, t_mvhedge), (5, t_swaprate), (5, t_cpr), (4, t_parity), (4, t_fwd_inc)]:
        run(G, f.__name__, n + 2, f, tries=250)

def build_vrm(G):
    C = G.add
    def t_dur_conv(r):
        D = r.choice([4, 6, 7.5, 9]); Cv = r.choice([30, 60, 90]); dy = r.choice([0.5, 1, 1.5, 2]) / 100
        v = -D * dy + 0.5 * Cv * dy * dy
        ind = float(-F(round(D * 10), 10) * F(round(dy * 1e4), 10 ** 4) + F(1, 2) * F(Cv) * F(round(dy * 1e4), 10 ** 4) ** 2)
        return C('mk_dur_conv', 'vrm5', f"Eine Anleihe hat eine modifizierte Duration von {de(D,1)} und eine Konvexität von {de(Cv,0)}. Die Rendite steigt um {de(dy*100,1)} Prozentpunkte. Näherung der relativen Preisänderung?",
                 v, [-D * dy, -D * dy - 0.5 * Cv * dy * dy, D * dy + 0.5 * Cv * dy * dy], fp(3), r"$\frac{\Delta P}{P}\approx-D_{mod}\Delta y+\frac12 C(\Delta y)^2$.", ind, 1e-9)
    def t_var10(r):
        V = r.choice([20, 50, 100]); s = r.choice([1.0, 1.2, 1.5, 2.0]) / 100; conf = r.choice([0.95, 0.99]); h = r.choice([4, 9, 10, 16])
        z = Ninv(conf); v = z * s * sqrt(h) * V
        zz = bisect(lambda x: N(x) - conf, 0, 6); ind = V * s * zz * h ** 0.5
        return C('mk_var_h', 'vrm2', f"Portfolio {de(V,0)} Mio. EUR, Tagesvolatilität {pct(s,1)}, Normalverteilung, Mittelwert 0. {pct(conf,0)}-VaR über {h} Tage (in Mio. EUR)?",
                 v, [z * s * h * V, z * s * V, z * s * sqrt(h) * V / 2], fx(3), rf"$VaR=z_{{{conf}}}\,\sigma\sqrt{{h}}\,V={de(z,3)}\cdot{pct(s,1)}\cdot\sqrt{{{h}}}\cdot{de(V,0)}$ = {de(v,3)}.", ind, 2e-3)
    def t_es(r):
        conf = r.choice([0.95, 0.975, 0.99]); s = r.choice([1, 2, 3, 5]); V = r.choice([10, 25, 100])
        z = Ninv(conf); v = V * s / 100 * phi(z) / (1 - conf)
        ind = V * s / 100 * simpson(lambda x: x * phi(x), z, 9, 4000) / (1 - conf)
        return C('mk_es', 'vrm1', f"Verlust normalverteilt (Mittelwert 0), Volatilität {de(s,0)} % von {de(V,0)} Mio. EUR. Expected Shortfall zum Niveau {pct(conf,1)} (in Mio. EUR)?",
                 v, [V * s / 100 * z, V * s / 100 * phi(z), V * s / 100 * phi(z) / conf], fx(3), r"$ES=\sigma\,\frac{\varphi(z_\alpha)}{1-\alpha}$.", ind, 1e-3)
    def t_tree(r):
        S = r.choice([50, 80, 100]); K = S + r.choice([-5, 0, 5]); u = r.choice([1.1, 1.2, 1.25]); d = round(1 / u, 4) if r.random() < 0.5 else r.choice([0.8, 0.9]); rr = r.choice([2, 3, 4]) / 100; T = 1
        p = (exp(rr * T) - d) / (u - d)
        if not 0 < p < 1: return False
        v = exp(-rr * T) * (p * max(S * u - K, 0) + (1 - p) * max(S * d - K, 0))
        Su, Sd = S * u, S * d; cu, cd = max(Su - K, 0), max(Sd - K, 0); delta = (cu - cd) / (Su - Sd); B = exp(-rr * T) * (cu - delta * Su); ind = delta * S + B
        return C('mk_tree', 'vrm6', f"Einperiodiger Binomialbaum: S₀ = {de(S,0)}, u = {de(u,4)}, d = {de(d,4)}, stetiger Zins {pct(rr,0)}, Laufzeit 1 Jahr. Preis einer europäischen Call mit Strike {de(K,0)}?",
                 v, [exp(-rr * T) * (0.5 * cu + 0.5 * cd), p * cu + (1 - p) * cd, exp(-rr * T) * ((1 - p) * cu + p * cd)], fx(3), rf"$p=\frac{{e^{{rT}}-d}}{{u-d}}={de(p,4)}$; $c=e^{{-rT}}[p\,c_u+(1-p)c_d]$ = {de(v,3)}.", ind, 1e-6)
    def t_dv01(r):
        c = r.choice([2, 3, 4, 5]) / 100; y = r.choice([2, 3, 4, 5]) / 100; n = r.choice([5, 7, 10])
        P = lambda yy: sum(c / (1 + yy) ** t for t in range(1, n + 1)) + 1 / (1 + yy) ** n
        mac = sum(t * c / (1 + y) ** t for t in range(1, n + 1)) + n / (1 + y) ** n
        v = mac / (1 + y) * 1e-4 * 100  # mac = Σ t·PV(CF) = D_Mac·P
        ind = (P(y - 1e-6) - P(y + 1e-6)) / 2e-6 * 1e-4 * 100
        return C('mk_dv01', 'vrm5', f"Anleihe mit Nominal 100, jährlichem Kupon {pct(c,0)}, Restlaufzeit {n} Jahre, Rendite {pct(y,0)} (jährlich). DV01 (Preisänderung in EUR pro 1 Basispunkt)?",
                 v, [mac * 1e-4 * 100, v * 10, n * P(y) * 1e-4 * 100], fx(4), r"$DV01=D_{mod}\cdot P\cdot 0{,}0001$ mit $D_{mod}=\frac{D_{Mac}}{1+y}$.", ind, 5e-5)
    def t_spread(r):
        s = r.choice([60, 120, 180, 240, 300]) / 1e4; rr = r.choice([30, 40, 50]) / 100
        v = s / (1 - rr); ind = float(F(round(s * 1e6), 10 ** 6) / (1 - F(round(rr * 100), 100)))
        return C('mk_spread', 'vrm9', f"Der Credit Spread einer Anleihe beträgt {de(s*1e4,0)} Basispunkte, die Recovery Rate {pct(rr,0)}. Näherungsweise implizite jährliche Ausfallwahrscheinlichkeit?",
                 v, [s, s * (1 - rr), s / rr], fp(2), r"$s\approx PD\cdot(1-RR)\Rightarrow PD\approx\frac{s}{1-RR}$.", ind, 1e-9)
    for n, f in [(4, t_dur_conv), (5, t_var10), (4, t_es), (4, t_tree), (4, t_dv01), (4, t_spread)]:
        run(G, f.__name__, n + 2, f, tries=250)

BUILD = {'FRM': build_frm, 'QA': build_qa, 'FMP': build_fmp, 'VRM': build_vrm}
def questions(area):
    G = Gen(area); BUILD[area](G)
    return [dict(topic=i['topic'], q=i['q'], o=i['o'], a=i['a'], e=i['e'], check=i['check'], tpl=i['tpl']) for i in G.items]
