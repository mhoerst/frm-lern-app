"""Mock-Rechenfragen Valuation and Risk Models (Hauptrechnung + unabhängige Gegenprobe)."""
from .util import *
import math, itertools

def pv(cfs, y, m=2):
    return sum(a / (1 + y / m) ** (t * m) for t, a in cfs)
def bond(c, T, m=2, face=100):
    n = int(round(T * m)); return [((i + 1) / m, c / m * face / 100 + (face if i + 1 == n else 0)) for i in range(n)]

def build(G):
    C = G.add
    T = []
    def tpl(n=2):
        def deco(f): T.append((f.__name__, f, n)); return f
        return deco

    # ---------- VaR / ES ----------
    @tpl()
    def mk_vrm_var_mu(r):
        V = r.choice([20, 50, 100]); mu = r.choice([8, 10, 12]) / 100; s = r.choice([18, 20, 25]) / 100; h = r.choice([10, 20]); c = r.choice([0.95, 0.99])
        t = h / 250; z = Ninv(c); var = (z * s * sqrt(t) - mu * t) * V
        ind = -(V * (mu * t + s * sqrt(t) * bisect(lambda x: N(x) - (1 - c), -8, 0)))
        return C('mk_vrm_var_mu', 'vrm2', f"Portfolio {V} Mio. EUR, erwartete Rendite {pct(mu,0)} p. a., Volatilität {pct(s,0)} p. a., Normalverteilung, 250 Handelstage. {h}-Tages-VaR zum Niveau {pct(c,0)} unter Berücksichtigung des Erwartungswerts (Mio. EUR)?",
                 var, [z * s * sqrt(t) * V, (z * s * sqrt(t) + mu * t) * V, (z * s * t - mu * t) * V], fx(3),
                 f"$VaR=(z\\sigma\\sqrt{{t}}-\\mu t)V$ mit $t={h}/250$: $({de(z,4)}\\cdot{de(s,2)}\\cdot{de(sqrt(t),4)}-{de(mu,2)}\\cdot{de(t,3)})\\cdot{V}={de(var,3)}$.", ind, 1e-7)

    @tpl()
    def mk_vrm_var3(r):
        w = [r.choice([10, 20, 30]) for _ in range(3)]; s = [r.choice([1, 1.5, 2]) / 100 for _ in range(3)]; rho = [r.choice([0.2, 0.4, 0.6]), r.choice([-0.2, 0.1, 0.3]), r.choice([0, 0.5])]
        Rm = [[1, rho[0], rho[1]], [rho[0], 1, rho[2]], [rho[1], rho[2], 1]]
        cov = [[Rm[i][j] * s[i] * s[j] for j in range(3)] for i in range(3)]
        x = [w[i] * s[i] for i in range(3)]; var = Ninv(0.99) * sqrt(sum(x[i] * Rm[i][j] * x[j] for i in range(3) for j in range(3)))
        sig = sqrt(sum(w[i] * cov[i][j] * w[j] for i in range(3) for j in range(3))); comp = [w[i] * sum(cov[i][j] * w[j] for j in range(3)) / sig * Ninv(0.99) for i in range(3)]
        ind = sum(comp)
        return C('mk_vrm_var3', 'vrm2', f"Drei Positionen (Mio. EUR / Tagesvola): A {w[0]} / {de(s[0]*100,1)} %, B {w[1]} / {de(s[1]*100,1)} %, C {w[2]} / {de(s[2]*100,1)} %. Korrelationen ρ_AB = {de(rho[0],1)}, ρ_AC = {de(rho[1],1)}, ρ_BC = {de(rho[2],1)}. 1-Tages-VaR 99 % (Delta-Normal, Mio. EUR)?",
                 var, [Ninv(0.99) * sum(x), Ninv(0.99) * sqrt(sum(v * v for v in x)), Ninv(0.95) * var / Ninv(0.99)], fx(3),
                 f"$VaR=z_{{0{{,}}99}}\\sqrt{{x'Rx}}$ mit $x_i=w_i\\sigma_i$ → ${de(var,3)}$ Mio. Gegenprobe: Summe der Komponenten-VaRs $={de(ind,3)}$.", ind, 1e-9)

    @tpl()
    def mk_vrm_compvar(r):
        w = [r.choice([20, 40, 60]), r.choice([30, 50])]; s = [r.choice([1, 1.5]) / 100, r.choice([2, 2.5]) / 100]; rho = r.choice([0.2, 0.4, 0.6]); z = Ninv(0.99)
        cov = [[s[0] ** 2, rho * s[0] * s[1]], [rho * s[0] * s[1], s[1] ** 2]]
        sig = lambda ww: sqrt(sum(ww[i] * cov[i][j] * ww[j] for i in range(2) for j in range(2)))
        cv = z * w[0] * (cov[0][0] * w[0] + cov[0][1] * w[1]) / sig(w)
        hh = 1e-5; ind = w[0] * z * (sig([w[0] + hh, w[1]]) - sig([w[0] - hh, w[1]])) / (2 * hh)
        return C('mk_vrm_compvar', 'vrm2', f"Zwei Positionen: A {w[0]} Mio. EUR (Tagesvola {de(s[0]*100,1)} %), B {w[1]} Mio. EUR (Tagesvola {de(s[1]*100,1)} %), Korrelation {de(rho,1)}. Komponenten-VaR von A (99 %, 1 Tag, Mio. EUR)?",
                 cv, [z * w[0] * s[0], z * sig(w) - z * w[1] * s[1], z * sig(w) / 2], fx(3),
                 f"$CVaR_A=w_A\\,\\partial VaR/\\partial w_A=z\\,w_A(\\Sigma w)_A/\\sigma_P={de(cv,3)}$ Mio. (Gesamt-VaR ${de(z*sig(w),3)}$). Die Komponenten summieren sich zum Gesamt-VaR.", ind, 1e-6)

    @tpl()
    def mk_vrm_uniform(r):
        a = r.choice([-10, -5, 0]); b = r.choice([20, 30, 40]); c = r.choice([0.95, 0.99, 0.975])
        var = b - (b - a) * (1 - c) if False else a + c * (b - a); es = (var + b) / 2
        ind = simpson(lambda x: x, var, b, 2000) / (b - var)
        return C('mk_vrm_uniform', 'vrm1', f"Der Verlust einer Position ist gleichverteilt zwischen {a} und {b} Mio. EUR (negativ = Gewinn). Expected Shortfall zum Niveau {pct(c,1)}?",
                 es, [var, (a + b) / 2, b], fx(3),
                 f"$VaR=a+c(b-a)={de(var,3)}$. Im Tail ist der Verlust gleichverteilt auf $[VaR,b]$: $ES=(VaR+b)/2={de(es,3)}$.", ind, 1e-9)

    @tpl()
    def mk_vrm_lognvar(r):
        V = r.choice([10, 50, 100]); mu = r.choice([0.05, 0.08]); s = r.choice([0.2, 0.3, 0.4]); c = r.choice([0.95, 0.99])
        var = V * (1 - exp(mu - Ninv(c) * s))
        q = bisect(lambda x: N((log(x) - mu) / s) - (1 - c), 1e-6, 10); ind = V * (1 - q)
        return C('mk_vrm_lognvar', 'vrm2', f"Ein Portfolio von {V} Mio. EUR hat lognormalverteilte Jahresrenditen: ln(1+R) ~ N({de(mu,2)}; {de(s,2)}²). 1-Jahres-VaR {pct(c,0)} (Mio. EUR)?",
                 var, [V * (Ninv(c) * s - mu), V * (1 - exp(-Ninv(c) * s)), V * (exp(Ninv(c) * s - mu) - 1)], fx(3),
                 f"Kritischer Wert: $V e^{{\\mu-z\\sigma}}$. $VaR=V(1-e^{{{de(mu,2)}-{de(Ninv(c),4)}\\cdot{de(s,2)}}})={de(var,3)}$.", ind, 1e-7)

    @tpl()
    def mk_vrm_agew(r):
        lam = r.choice([0.96, 0.98]); n = 100; k = 6
        losses = sorted({round(r.uniform(1.5, 6), 1) for _ in range(k * 2)}, reverse=True)[:k]
        if len(losses) < k: return False
        ages = r.sample(range(1, n + 1), k)
        w = lambda a: lam ** (a - 1) * (1 - lam) / (1 - lam ** n)
        cum = 0; var = None
        for L, a in zip(losses, ages):
            cum += w(a)
            if cum >= 0.05 - 1e-15: var = L; break
        if var is None or abs(cum - 0.05) < 1e-3: return False
        # Gegenprobe: Gewichte aller 100 Tage, nach Verlust sortiert (unbekannte Tage = kleine Verluste)
        tab = [(L, w(a)) for L, a in zip(losses, ages)] + [(0.0, w(a)) for a in range(1, n + 1) if a not in ages]
        tab.sort(key=lambda x: -x[0]); cc = 0; ind = None
        for L, ww in tab:
            cc += ww
            if cc >= 0.05 - 1e-15: ind = L; break
        return C('mk_vrm_agew', 'vrm2', f"Altersgewichtete historische Simulation (Boudoukh-Richardson-Whitelaw), 100 Tage, λ = {de(lam,2)}: Gewicht des Tages mit Alter i ist $\\lambda^{{i-1}}(1-\\lambda)/(1-\\lambda^{{100}})$. Die sechs größten Verluste (Mio.) mit Alter: {'; '.join(f'{de(L,1)} (Alter {a})' for L, a in zip(losses, ages))}. 95-%-VaR (Verlust, an dem die kumulierte Gewichtung 5 % erreicht)?",
                 var, [losses[4], losses[5], losses[0]] if var not in (losses[4], losses[5], losses[0]) else [losses[1] if var != losses[1] else losses[2], losses[3] if var != losses[3] else losses[2], losses[5] if var != losses[5] else losses[4]], fx(1),
                 f"Gewichte kumulieren in Verlustreihenfolge: {'; '.join(de(L,1) + ': ' + de(w(a)*100,2) + ' %' for L, a in zip(losses, ages))}. Die 5-%-Schwelle wird bei {de(var,1)} Mio. erreicht (gleichgewichtet wäre es der 6. größte Verlust).", ind, 1e-12)

    @tpl()
    def mk_vrm_scale(r):
        v1 = r.choice([1.2, 2.5, 4.0]); c1, c2 = r.choice([(0.95, 0.99), (0.99, 0.95), (0.95, 0.975)]); h = r.choice([5, 10])
        v = v1 * Ninv(c2) / Ninv(c1) * sqrt(h); s = v1 / Ninv(c1); ind = bisect(lambda x: N(x) - c2, 0, 6) * s * sqrt(h)
        return C('mk_vrm_scale', 'vrm1', f"1-Tages-VaR {pct(c1,1)} = {de(v1,1)} Mio. EUR (Normalverteilung, μ = 0, i. i. d.). Wie hoch ist der {h}-Tages-VaR zum Niveau {pct(c2,1)}?",
                 v, [v1 * sqrt(h), v1 * Ninv(c2) / Ninv(c1) * h, v1 * Ninv(c1) / Ninv(c2) * sqrt(h)], fx(3),
                 f"$VaR_2=VaR_1\\cdot\\frac{{z_{{c_2}}}}{{z_{{c_1}}}}\\sqrt{{{h}}}={de(v1,1)}\\cdot\\frac{{{de(Ninv(c2),4)}}}{{{de(Ninv(c1),4)}}}\\cdot{de(sqrt(h),4)}={de(v,3)}$.", ind, 1e-7)

    @tpl()
    def mk_vrm_backz(r):
        Tn = r.choice([250, 500]); p = r.choice([0.01, 0.05]); x = round(Tn * p) + r.choice([3, 5, 7])
        z = (x - p * Tn) / sqrt(p * (1 - p) * Tn); ind = float((x - F(p) * Tn)) / sqrt(float(F(p) * (1 - F(p)) * Tn))
        return C('mk_vrm_backz', 'vrm2', f"Backtesting eines {pct(1-p,0)}-VaR über {Tn} Tage: {x} Überschreitungen beobachtet. Wert der z-Statistik (Normalapproximation der Binomialverteilung)?",
                 z, [(x - p * Tn) / sqrt(p * Tn), (x - p * Tn) / (p * (1 - p) * Tn), (x - p * Tn) / sqrt(Tn)], fx(3),
                 f"$z=\\frac{{x-pT}}{{\\sqrt{{p(1-p)T}}}}=\\frac{{{x}-{de(p*Tn,1)}}}{{\\sqrt{{{de(p*(1-p)*Tn,3)}}}}}={de(z,3)}$. Über 1,96 → Modell bei 5 % zweiseitig verwerfen.", ind, 1e-12)

    @tpl()
    def mk_vrm_kupiec(r):
        Tn = 250; p = 0.01; x = r.choice([5, 6, 7, 8, 9])
        lr = -2 * log((1 - p) ** (Tn - x) * p ** x) + 2 * log((1 - x / Tn) ** (Tn - x) * (x / Tn) ** x)
        L0 = comb(Tn, x) * p ** x * (1 - p) ** (Tn - x); L1 = comb(Tn, x) * (x / Tn) ** x * (1 - x / Tn) ** (Tn - x); ind = -2 * log(L0 / L1)
        return C('mk_vrm_kupiec', 'vrm2', f"Kupiec-Test (Proportion of Failures) für einen 99-%-VaR: {x} Überschreitungen in 250 Tagen. LR-Statistik?",
                 lr, [(x - 2.5) ** 2 / (2.5 * 0.99), (x - 2.5) ** 2 / 2.5, lr / 2], fx(3),
                 f"$LR=-2\\ln[(1-p)^{{T-x}}p^x]+2\\ln[(1-x/T)^{{T-x}}(x/T)^x]={de(lr,3)}$. Kritischer Wert χ²(1) bei 95 %: 3,84 → {'verwerfen' if lr > 3.841 else 'nicht verwerfen'}.", ind, 1e-9)

    @tpl()
    def mk_vrm_disces(r):
        sc = sorted([round(r.uniform(-3, 12), 1) for _ in range(20)], reverse=True)
        if len(set(sc[:3])) < 3: return False
        var = sc[1]; es = (sc[0] + sc[1]) / 2 if False else sc[0]
        # 95%: 20 gleich wahrscheinliche Szenarien → 1 Szenario im 5%-Tail
        ind = max(sc)
        return C('mk_vrm_disces', 'vrm1', f"20 gleich wahrscheinliche Stressszenarien liefern Verluste (Mio.), die fünf größten: {'; '.join(de(x,1) for x in sc[:5])}. Expected Shortfall 95 % (Mittel der schlechtesten 5 % der Wahrscheinlichkeitsmasse)?",
                 es, [sc[1], (sc[0] + sc[1]) / 2, sum(sc[:5]) / 5], fx(2),
                 f"5 % von 20 Szenarien = genau 1 Szenario. Der Tail besteht nur aus dem schlechtesten: ES = {de(es,2)} Mio. (VaR an der Grenze: {de(sc[1],1)} Mio.).", ind, 1e-12)

    @tpl()
    def mk_vrm_subadd(r):
        pd = r.choice([0.03, 0.04]); L = 100; c = 0.95
        # einzeln: P(Verlust)<5% → VaR=0; gemeinsam: P(mind. ein Ausfall)=1-(1-pd)^2 >5%
        p0 = (1 - pd) ** 2; p1 = 2 * pd * (1 - pd)
        var2 = L if p0 < c else 0; ind = next(v for v, cdf in ((0, p0), (L, p0 + p1), (2 * L, 1)) if cdf >= c - 1e-15)
        return C('mk_vrm_subadd', 'vrm1', f"Zwei unabhängige Anleihen, je Nominal 100, Ausfallwahrscheinlichkeit {pct(pd,0)}, Recovery 0. Einzeln hat jede einen 95-%-VaR von 0. Wie hoch ist der 95-%-VaR des Portfolios aus beiden?",
                 var2, [0, 200, 100 * pd * 2 if 100 * pd * 2 not in (0, 100, 200) else 50], fx(0),
                 f"$P(\\text{{kein Ausfall}})=(1-{de(pd,2)})^2={de(p0*100,2)}\\%<95\\%$ → das 95-%-Quantil liegt bei einem Ausfall: VaR = 100. Damit ist $VaR(A+B)>VaR(A)+VaR(B)$ – VaR ist nicht subadditiv.", ind, 1e-12)

    # ---------- Anleihen ----------
    @tpl()
    def mk_vrm_spotprice(r):
        c = r.choice([3, 4, 5, 6]); n = r.choice([2, 3]); base = r.choice([0.025, 0.03, 0.035]); sl = r.choice([0.002, 0.004, 0.006])
        sp = [base + sl * i for i in range(n * 2)]
        P = sum((c / 2 + (100 if i == n * 2 - 1 else 0)) / (1 + sp[i] / 2) ** (i + 1) for i in range(n * 2))
        fwd = [(1 + sp[0] / 2)] + [((1 + sp[i] / 2) ** (i + 1) / (1 + sp[i - 1] / 2) ** i) for i in range(1, n * 2)]
        acc = 1.0; ind = 0.0
        for i in range(n * 2): acc *= fwd[i]; ind += (c / 2 + (100 if i == n * 2 - 1 else 0)) / acc
        return C('mk_vrm_spotprice', 'vrm4', f"Anleihe, Kupon {c} % halbjährlich, Laufzeit {n} Jahre. Kassazinsen (halbjährlich verzinst) für 0,5 bis {n} Jahre: {'; '.join(pct(x,1) for x in sp)}. Preis je 100 Nominal?",
                 P, [pv(bond(c, n), sp[-1]), pv(bond(c, n), sum(sp) / len(sp)), sum((c / 2 + (100 if i == n * 2 - 1 else 0)) / (1 + sp[i]) ** ((i + 1) / 2) for i in range(n * 2)) - 0.3], fx(3),
                 f"Jeden Cashflow mit seinem Kassazins abzinsen: $P=\\sum\\frac{{CF_i}}{{(1+s_i/2)^{{i}}}}={de(P,3)}$. Gegenprobe über die impliziten Halbjahres-Forwards: identisch.", ind, 1e-9)

    @tpl()
    def mk_vrm_ytm(r):
        c = r.choice([2, 3.5, 5, 6.5]); n = r.choice([3, 5, 7]); y0 = r.choice([3, 4, 5.5, 6]) / 100
        P = round(pv(bond(c, n), y0) + r.choice([-0.7, 0.4, 1.1]), 2)
        y = bisect(lambda y: pv(bond(c, n), y) - P, -0.05, 0.5)
        x = 0.05
        for _ in range(100):
            f = pv(bond(c, n), x) - P; d = (pv(bond(c, n), x + 1e-7) - pv(bond(c, n), x - 1e-7)) / 2e-7; x -= f / d
        return C('mk_vrm_ytm', 'vrm4', f"Anleihe mit {de(c,1)} % Kupon (halbjährlich), Restlaufzeit {n} Jahre, Kurs {de(P,2)}. Rendite bis Fälligkeit (Bond-Equivalent, halbjährlich verzinst)?",
                 y, [c / 100, c / P, (c + (100 - P) / n) / ((100 + P) / 2)], fp(3),
                 f"Löse $P=\\sum\\frac{{c/2\\cdot100}}{{(1+y/2)^i}}+\\frac{{100}}{{(1+y/2)^{{{2*n}}}}}$ numerisch: $y={de(y*100,3)}\\%$. Kurs {'unter' if P < 100 else 'über'} pari → Rendite {'über' if P < 100 else 'unter'} Kupon.", x, 1e-9)

    @tpl()
    def mk_vrm_bootstrap(r):
        z1 = r.choice([3, 3.5, 4]) / 100; c2 = r.choice([4, 4.5, 5]); c3 = c2 + r.choice([0.3, 0.5])
        P2 = 100; d1 = 1 / (1 + z1); d2 = (100 - c2 * d1) / (100 + c2); z2 = d2 ** -0.5 - 1
        d3 = (100 - c3 * (d1 + d2)) / (100 + c3); z3 = d3 ** (-1 / 3) - 1
        ind = bisect(lambda z: c3 / (1 + z1) + c3 / (1 + z2) ** 2 + (100 + c3) / (1 + z) ** 3 - 100, -0.5, 0.5)
        return C('mk_vrm_bootstrap', 'vrm4', f"Par-Anleihen (jährlicher Kupon, Kurs 100): 1 Jahr Kupon {pct(z1,1)}, 2 Jahre {de(c2,1)} %, 3 Jahre {de(c3,1)} %. Bootstrappe den 3-Jahres-Zerozins (jährliche Verzinsung).",
                 z3, [c3 / 100, z2, (z1 + c2 / 100 + c3 / 100) / 3], fp(3),
                 f"$D_1={de(d1,5)}$, $D_2=(100-{de(c2,1)}D_1)/{de(100+c2,1)}={de(d2,5)}$, $D_3=(100-{de(c3,1)}(D_1+D_2))/{de(100+c3,1)}={de(d3,5)}$ → $z_3=D_3^{{-1/3}}-1={de(z3*100,3)}\\%$.", ind, 1e-10)

    @tpl()
    def mk_vrm_moddur(r):
        c = r.choice([0, 3, 5, 8]); n = r.choice([3, 5, 10]); y = r.choice([3, 4, 6]) / 100
        cf = bond(c, n) if c else [(n, 100)]; m = 2 if c else 2
        P = pv(cf, y); mac = sum(t * a / (1 + y / 2) ** (2 * t) for t, a in cf) / P; md = mac / (1 + y / 2)
        h = 1e-6; ind = -(pv(cf, y + h) - pv(cf, y - h)) / (2 * h) / P
        return C('mk_vrm_moddur', 'vrm5', f"{'Nullkuponanleihe' if not c else f'Anleihe mit {c} % Kupon (halbjährlich)'}, Laufzeit {n} Jahre, Rendite {pct(y,0)} (halbjährlich verzinst). Modifizierte Duration?",
                 md, [mac, mac / (1 + y), n / (1 + y / 2) if c else n * (1 + y / 2)], fx(4),
                 f"Macaulay-Duration $={de(mac,4)}$ Jahre; $D_{{mod}}=D_{{Mac}}/(1+y/2)={de(md,4)}$. Gegenprobe: $-\\frac{{1}}{{P}}\\frac{{\\Delta P}}{{\\Delta y}}$ numerisch.", ind, 1e-5)

    @tpl()
    def mk_vrm_convex(r):
        c = r.choice([4, 6]); n = r.choice([5, 10, 20]); y = r.choice([4, 5]) / 100
        cf = bond(c, n); P = pv(cf, y)
        conv = sum(a * t * (t + 0.5) / (1 + y / 2) ** (2 * t + 2) for t, a in cf) / P
        h = 1e-4; ind = (pv(cf, y + h) + pv(cf, y - h) - 2 * P) / (h * h * P)
        return C('mk_vrm_convex', 'vrm5', f"Anleihe mit {c} % Kupon (halbjährlich), Laufzeit {n} Jahre, Rendite {pct(y,0)} (halbjährlich verzinst). Konvexität (bezogen auf Änderungen der Jahresrendite)?",
                 conv, [conv * 4, conv / 2, conv * 1.5], fx(2),
                 f"$C=\\frac1P\\sum\\frac{{CF_t\\,t(t+0{{,}}5)}}{{(1+y/2)^{{2t+2}}}}={de(conv,2)}$ (t in Jahren). Gegenprobe: $\\frac{{P_++P_--2P}}{{P\\,\\Delta y^2}}$.", ind, 2e-3)

    @tpl()
    def mk_vrm_durconv(r):
        P = r.choice([98.5, 102.3, 104.8]); D = r.choice([6.2, 7.5, 8.8]); Cv = r.choice([55, 70, 90]); dy = r.choice([50, 75, 100, -100]) / 1e4
        dp = (-D * dy + 0.5 * Cv * dy * dy) * P; ind = float((-F(D) * F(dy) + Fr(1, 2) * F(Cv) * F(dy) ** 2) * F(P))
        return C('mk_vrm_durconv', 'vrm5', f"Anleihe: Kurs {de(P,1)}, modifizierte Duration {de(D,1)}, Konvexität {Cv}. Geschätzte Kursänderung, wenn sich die Rendite um {('+' if dy > 0 else '−') + de(abs(dy*1e4),0)} bp ändert (Duration + Konvexität)?",
                 dp, [-D * dy * P, (-D * dy - 0.5 * Cv * dy * dy) * P, (-D * dy + Cv * dy * dy) * P], fx(3),
                 f"$\\Delta P\\approx P(-D\\Delta y+\\tfrac12C\\Delta y^2)={de(P,1)}\\cdot({de(-D*dy,5)}+{de(0.5*Cv*dy*dy,5)})={de(dp,3)}$.", ind, 1e-9)

    @tpl()
    def mk_vrm_dv01(r):
        c = r.choice([3, 5, 7]); n = r.choice([4, 7, 10]); y = r.choice([3.5, 4.5, 5.5]) / 100; Nn = r.choice([10, 25, 50]) * 1e6
        cf = bond(c, n); P = pv(cf, y); md = sum(t * a / (1 + y / 2) ** (2 * t) for t, a in cf) / P / (1 + y / 2)
        dv = md * P / 100 * Nn / 1e4
        ind = (pv(cf, y - 0.00005) - pv(cf, y + 0.00005)) / 100 * Nn
        return C('mk_vrm_dv01', 'vrm5', f"Position: {de(Nn/1e6,0)} Mio. EUR Nominal einer Anleihe mit {c} % Kupon (halbjährlich), {n} Jahre, Rendite {pct(y,1)}. DV01 der Position (EUR je bp)?",
                 dv, [md * Nn / 1e4, dv * 100, n * Nn / 1e4], fx(0),
                 f"$P={de(P,4)}$, $D_{{mod}}={de(md,4)}$. $DV01=D_{{mod}}\\cdot\\frac{{P}}{{100}}\\cdot N\\cdot0{{,}}0001={de(dv,0)}$ EUR.", ind, 2.0)

    @tpl()
    def mk_vrm_dv01hedge(r):
        dA = r.choice([0.0452, 0.0631, 0.0815]); dH = r.choice([0.0278, 0.0912, 0.1104]); N_A = r.choice([10, 20, 30]) * 1e6
        h = N_A * dA / dH; ind = float(F(N_A) * F(dA) / F(dH))
        return C('mk_vrm_dv01hedge', 'vrm5', f"Long {de(N_A/1e6,0)} Mio. Nominal Anleihe A (DV01 {de(dA,4)} je 100 Nominal). Absicherung mit Anleihe H (DV01 {de(dH,4)} je 100 Nominal). Welches Nominal von H muss verkauft werden (Mio.)?",
                 h / 1e6, [N_A * dH / dA / 1e6, N_A / 1e6, N_A * dA / 1e6], fx(3),
                 f"$N_H=N_A\\cdot DV01_A/DV01_H={de(N_A/1e6,0)}\\cdot{de(dA,4)}/{de(dH,4)}={de(h/1e6,3)}$ Mio.", ind / 1e6, 1e-9)

    @tpl()
    def mk_vrm_kr01(r):
        # zwei Hedge-Instrumente, zwei Key Rates: löse 2x2
        a11, a21 = r.choice([0.018, 0.022]), r.choice([0.001, 0.002]); a12, a22 = r.choice([0.003, 0.004]), r.choice([0.045, 0.052])
        e1, e2 = r.choice([0.9, 1.2, 1.5]) * 1e3, r.choice([2.5, 3.1, 4.0]) * 1e3  # KR01 der Position (EUR) an 2J und 10J
        det = a11 * a22 - a12 * a21; x1 = (e1 * a22 - a12 * e2) / det; x2 = (a11 * e2 - a21 * e1) / det
        y2 = (e2 - a21 * (e1 / a11)) / (a22 - a21 * a12 / a11); ind = (e1 - a12 * y2) / a11
        return C('mk_vrm_kr01', 'vrm5', f"Key-Rate-Hedging: Die Position hat KR01 von {de(e1,0)} EUR (2-J-Rate) und {de(e2,0)} EUR (10-J-Rate). Je 1 EUR Nominal: Hedge 1 hat KR01 {de(a11,3)} (2 J) und {de(a21,3)} (10 J), Hedge 2 hat {de(a12,3)} (2 J) und {de(a22,3)} (10 J). Welches Nominal von Hedge 1 (in Tsd. EUR, zu verkaufen) neutralisiert beide Key Rates?",
                 x1 / 1e3, [e1 / a11 / 1e3, x2 / 1e3, (e1 + e2) / (a11 + a21) / 1e3], fx(2),
                 f"Gleichungssystem: ${de(a11,3)}x_1+{de(a12,3)}x_2={de(e1,0)}$, ${de(a21,3)}x_1+{de(a22,3)}x_2={de(e2,0)}$ → $x_1={de(x1/1e3,2)}$ Tsd., $x_2={de(x2/1e3,2)}$ Tsd.", ind / 1e3, 1e-7)

    # ---------- Optionen ----------
    @tpl()
    def mk_vrm_binom2(r):
        S = 100; K = r.choice([95, 100, 105]); s = r.choice([0.2, 0.25, 0.3]); rr = r.choice([0.03, 0.05]); Tt = 1; n = 2; dt = Tt / n
        u = exp(s * sqrt(dt)); d = 1 / u; p = (exp(rr * dt) - d) / (u - d)
        vals = [max(S * u ** j * d ** (n - j) - K, 0) for j in range(n + 1)]
        for _ in range(n): vals = [exp(-rr * dt) * (p * vals[j + 1] + (1 - p) * vals[j]) for j in range(len(vals) - 1)]
        ind = exp(-rr * Tt) * sum(comb(n, j) * p ** j * (1 - p) ** (n - j) * max(S * u ** j * d ** (n - j) - K, 0) for j in range(n + 1))
        return C('mk_vrm_binom2', 'vrm6', f"Zweistufiger CRR-Binomialbaum: S = 100, K = {K}, σ = {pct(s,0)}, r = {pct(rr,0)} (stetig), T = 1 Jahr. Wert des europäischen Calls?",
                 vals[0], [bsm_call(S, K, rr, s, Tt), sum(comb(n, j) * p ** j * (1 - p) ** (n - j) * max(S * u ** j * d ** (n - j) - K, 0) for j in range(n + 1)), vals[0] * 0.85], fx(3),
                 f"$u=e^{{\\sigma\\sqrt{{\\Delta t}}}}={de(u,4)}$, $d={de(d,4)}$, $p=(e^{{r\\Delta t}}-d)/(u-d)={de(p,4)}$. Rückwärtsinduktion → ${de(vals[0],3)}$.", ind, 1e-9)

    @tpl()
    def mk_vrm_amput(r):
        S = r.choice([50, 100]); K = S * r.choice([1.0, 1.05, 1.1]); s = r.choice([0.25, 0.3, 0.35]); rr = r.choice([0.04, 0.06]); n = 2; dt = 0.5
        u = exp(s * sqrt(dt)); d = 1 / u; p = (exp(rr * dt) - d) / (u - d); df = exp(-rr * dt)
        v = [max(K - S * u ** j * d ** (n - j), 0) for j in range(n + 1)]
        for step in range(n - 1, -1, -1): v = [max(df * (p * v[j + 1] + (1 - p) * v[j]), K - S * u ** j * d ** (step - j)) for j in range(step + 1)]
        def rec(i, j):
            Sx = S * u ** j * d ** (i - j)
            if i == n: return max(K - Sx, 0)
            return max(K - Sx, df * (p * rec(i + 1, j + 1) + (1 - p) * rec(i + 1, j)))
        ind = rec(0, 0)
        eu = [max(K - S * u ** j * d ** (n - j), 0) for j in range(n + 1)]
        for _ in range(n): eu = [df * (p * eu[j + 1] + (1 - p) * eu[j]) for j in range(len(eu) - 1)]
        if abs(eu[0] - v[0]) < 0.01: return False
        return C('mk_vrm_amput', 'vrm6', f"Amerikanischer Put, zweistufiger CRR-Baum (Δt = 0,5): S = {S}, K = {de(K,1)}, σ = {pct(s,0)}, r = {pct(rr,0)} stetig. Wert des Puts?",
                 v[0], [eu[0], max(K - S, 0), bsm_put(S, K, rr, s, 1)], fx(3),
                 f"$u={de(u,4)}$, $p={de(p,4)}$. An jedem Knoten $\\max(K-S,\\ \\text{{Fortführungswert}})$. Ergebnis ${de(v[0],3)}$ (europäisch nur ${de(eu[0],3)}$ – Wert der vorzeitigen Ausübung).", ind, 1e-9)

    @tpl()
    def mk_vrm_rnprob(r):
        u = r.choice([1.1, 1.15, 1.2]); d = r.choice([0.85, 0.9]); rr = r.choice([0.02, 0.04, 0.05]); dt = r.choice([0.25, 0.5, 1])
        p = (exp(rr * dt) - d) / (u - d); ind = bisect(lambda q: q * u + (1 - q) * d - exp(rr * dt), 0, 1)
        return C('mk_vrm_rnprob', 'vrm6', f"Einperiodiger Binomialbaum: u = {de(u,2)}, d = {de(d,2)}, stetiger Zins {pct(rr,0)}, Periodenlänge {de(dt,2)} Jahre. Risikoneutrale Wahrscheinlichkeit einer Aufwärtsbewegung?",
                 p, [(1 + rr - d) / (u - d) if abs((1 + rr - d) / (u - d) - p) > 1e-4 else p + 0.05, (1 - d) / (u - d), 0.5], fx(4),
                 f"$p=\\frac{{e^{{r\\Delta t}}-d}}{{u-d}}=\\frac{{{de(exp(rr*dt),5)}-{de(d,2)}}}{{{de(u-d,2)}}}={de(p,4)}$.", ind, 1e-10)

    @tpl()
    def mk_vrm_bsmcall(r):
        S = r.choice([40, 50, 100]); K = S * r.choice([0.9, 1.0, 1.1]); rr = r.choice([0.02, 0.04]); s = r.choice([0.2, 0.3, 0.4]); Tt = r.choice([0.25, 0.5, 1])
        c = bsm_call(S, K, rr, s, Tt)
        m = log(S) + (rr - s * s / 2) * Tt; sd = s * sqrt(Tt)
        ind = exp(-rr * Tt) * simpson(lambda z: max(exp(m + sd * z) - K, 0) * phi(z), (log(K) - m) / sd, 10, 8000)
        d1 = (log(S / K) + (rr + s * s / 2) * Tt) / sd
        return C('mk_vrm_bsmcall', 'vrm7', f"Black-Scholes-Merton: S = {S}, K = {de(K,0)}, r = {pct(rr,0)} stetig, σ = {pct(s,0)}, T = {de(Tt,2)} Jahre, keine Dividende. Preis des europäischen Calls?",
                 c, [S * N(d1) - K * N(d1 - sd), max(S - K * exp(-rr * Tt), 0) + 0.01, bsm_put(S, K, rr, s, Tt)], fx(3),
                 f"$d_1={de(d1,4)}$, $d_2={de(d1-sd,4)}$. $c=S N(d_1)-Ke^{{-rT}}N(d_2)={de(c,3)}$. Gegenprobe: risikoneutraler Erwartungswert numerisch integriert.", ind, 1e-6)

    @tpl()
    def mk_vrm_bsmput_q(r):
        S = r.choice([1000, 2000]); K = S * r.choice([0.95, 1.0, 1.05]); rr = r.choice([0.03, 0.05]); q = r.choice([0.01, 0.02, 0.03]); s = r.choice([0.15, 0.2, 0.25]); Tt = r.choice([0.5, 1])
        p = bsm_put(S, K, rr, s, Tt, q)
        m = log(S) + (rr - q - s * s / 2) * Tt; sd = s * sqrt(Tt)
        ind = exp(-rr * Tt) * simpson(lambda z: max(K - exp(m + sd * z), 0) * phi(z), -10, (log(K) - m) / sd, 8000)
        return C('mk_vrm_bsmput_q', 'vrm7', f"Europäischer Put auf einen Aktienindex: S = {S}, K = {de(K,0)}, r = {pct(rr,0)}, Dividendenrendite {pct(q,0)} (beide stetig), σ = {pct(s,0)}, T = {de(Tt,1)} Jahre. Preis (Merton)?",
                 p, [bsm_put(S, K, rr, s, Tt), bsm_put(S, K, rr - q, s, Tt) * 1.03, bsm_call(S, K, rr, s, Tt, q)], fx(2),
                 f"$p=Ke^{{-rT}}N(-d_2)-Se^{{-qT}}N(-d_1)={de(p,2)}$.", ind, 2e-4)

    @tpl()
    def mk_vrm_deltahedge(r):
        S = r.choice([50, 80]); K = S * r.choice([0.95, 1.0, 1.05]); rr = 0.03; s = r.choice([0.25, 0.3]); Tt = r.choice([0.25, 0.5]); n = r.choice([100, 200, 500]) * 100
        d1 = (log(S / K) + (rr + s * s / 2) * Tt) / (s * sqrt(Tt)); dl = N(d1); sh = n * dl
        h = 1e-4; ind = n * (bsm_call(S + h, K, rr, s, Tt) - bsm_call(S - h, K, rr, s, Tt)) / (2 * h)
        return C('mk_vrm_deltahedge', 'vrm8', f"Ein Händler hat {de(n,0)} europäische Calls verkauft (S = {S}, K = {de(K,1)}, σ = {pct(s,0)}, r = 3 %, T = {de(Tt,2)} J., keine Dividende). Wie viele Aktien muss er kaufen, um delta-neutral zu sein?",
                 sh, [n * (1 - dl), n * N(d1 - s * sqrt(Tt)), n * 0.5], fx(0),
                 f"$\\Delta_c=N(d_1)=N({de(d1,4)})={de(dl,4)}$ → ${de(n,0)}\\cdot{de(dl,4)}={de(sh,0)}$ Aktien kaufen.", ind, 0.6)

    @tpl()
    def mk_vrm_gammaneutral(r):
        gP = -r.choice([1500, 2400, 3000]); dP = r.choice([-400, 250, 800]); gO = r.choice([1.5, 2.0, 2.5]) / 100; dO = r.choice([0.45, 0.55, 0.62])
        nO = -gP / gO; shares = -(dP + nO * dO)
        A = [[gO, 0], [dO, 1]]; b = [-gP, -dP]; x0 = b[0] / A[0][0]; ind = b[1] - A[1][0] * x0
        return C('mk_vrm_gammaneutral', 'vrm8', f"Portfolio: Delta {de(dP,0)}, Gamma {de(gP,0)}. Eine handelbare Option hat Delta {de(dO,2)} und Gamma {de(gO,3)}. Erst Gamma mit der Option neutralisieren, dann Delta mit Aktien. Wie viele Aktien (negativ = verkaufen)?",
                 shares, [-dP, -(dP - nO * dO), -nO * dO], fx(0),
                 f"Optionen: $-\\Gamma_P/\\Gamma_O={de(nO,0)}$ (Kauf). Neues Delta $={de(dP,0)}+{de(nO,0)}\\cdot{de(dO,2)}={de(dP+nO*dO,0)}$ → Aktien ${de(shares,0)}$.", ind, 1e-6)

    @tpl()
    def mk_vrm_dgapprox(r):
        dl = r.choice([0.4, 0.55, 0.6]); g = r.choice([0.03, 0.04, 0.05]); dS = r.choice([-4, -3, 2, 5]); n = r.choice([1000, 5000])
        pl = n * (dl * dS + 0.5 * g * dS * dS); ind = float(n * (F(dl) * dS + Fr(1, 2) * F(g) * dS * dS))
        return C('mk_vrm_dgapprox', 'vrm8', f"Long {de(n,0)} Calls mit Delta {de(dl,2)} und Gamma {de(g,2)}. Der Basiswert bewegt sich um {dS:+d} EUR. Wertänderung nach Delta-Gamma-Näherung (EUR)?",
                 pl, [n * dl * dS, n * (dl * dS - 0.5 * g * dS * dS), n * (dl * dS + g * dS * dS)], fx(0),
                 f"$\\Delta V\\approx n(\\Delta\\,\\delta S+\\tfrac12\\Gamma\\,\\delta S^2)={de(n,0)}\\cdot({de(dl*dS,2)}+{de(0.5*g*dS*dS,3)})={de(pl,0)}$ EUR. Gamma wirkt für Long-Optionen immer positiv.", ind, 1e-6)

    @tpl()
    def mk_vrm_vega(r):
        S = 100; K = r.choice([95, 100, 110]); rr = 0.03; s = r.choice([0.2, 0.25]); Tt = r.choice([0.5, 1]); ds = r.choice([2, 3, -2]) / 100
        d1 = (log(S / K) + (rr + s * s / 2) * Tt) / (s * sqrt(Tt)); vega = S * sqrt(Tt) * phi(d1); ch = vega * ds
        h = 1e-5; ind = (bsm_call(S, K, rr, s + h, Tt) - bsm_call(S, K, rr, s - h, Tt)) / (2 * h) * ds
        return C('mk_vrm_vega', 'vrm8', f"Call: S = 100, K = {K}, r = 3 %, σ = {pct(s,0)}, T = {de(Tt,1)} J. Implizite Volatilität ändert sich um {de(ds*100,0)} Prozentpunkte. Preisänderung nach Vega-Näherung?",
                 ch, [S * sqrt(Tt) * N(d1) * ds, vega * ds * 100, S * Tt * phi(d1) * ds if Tt != 1 else vega * ds * 0.5], fx(3),
                 f"$\\nu=S\\sqrt T\\varphi(d_1)={de(vega,3)}$ (je Volatilitätseinheit). $\\Delta c\\approx\\nu\\,\\Delta\\sigma={de(ch,3)}$.", ind, 1e-6)

    # ---------- Kredit ----------
    @tpl()
    def mk_vrm_ul(r):
        E = r.choice([5, 10, 20]); pd = r.choice([1, 2, 3]) / 100; lgd = r.choice([0.4, 0.45, 0.6])
        ul = E * lgd * sqrt(pd * (1 - pd))
        outcomes = [(pd, E * lgd), (1 - pd, 0.0)]; m = sum(p * l for p, l in outcomes); ind = sqrt(sum(p * (l - m) ** 2 for p, l in outcomes))
        return C('mk_vrm_ul', 'vrm10', f"Kredit über {E} Mio. EUR, PD {pct(pd,0)}, LGD {pct(lgd,0)} (deterministisch). Unerwarteter Verlust (Standardabweichung des Verlusts, Mio. EUR)?",
                 ul, [E * lgd * pd, E * lgd * pd * (1 - pd), E * sqrt(pd * (1 - pd))], fx(4),
                 f"$UL=EAD\\cdot LGD\\sqrt{{PD(1-PD)}}={E}\\cdot{de(lgd,2)}\\sqrt{{{de(pd,2)}\\cdot{de(1-pd,2)}}}={de(ul,4)}$ Mio.", ind, 1e-12)

    @tpl()
    def mk_vrm_ul2(r):
        e1, e2 = r.choice([5, 10]), r.choice([8, 12]); p1, p2 = r.choice([1, 2]) / 100, r.choice([2, 3]) / 100; lgd = 0.5; rho = r.choice([0.1, 0.2, 0.3])
        u1 = e1 * lgd * sqrt(p1 * (1 - p1)); u2 = e2 * lgd * sqrt(p2 * (1 - p2)); ul = sqrt(u1 * u1 + u2 * u2 + 2 * rho * u1 * u2)
        j = p1 * p2 + rho * sqrt(p1 * (1 - p1) * p2 * (1 - p2))
        states = [(j, (e1 + e2) * lgd), (p1 - j, e1 * lgd), (p2 - j, e2 * lgd), (1 - p1 - p2 + j, 0)]
        m = sum(p * l for p, l in states); ind = sqrt(sum(p * (l - m) ** 2 for p, l in states))
        return C('mk_vrm_ul2', 'vrm10', f"Zwei Kredite: {e1} Mio. (PD {pct(p1,0)}) und {e2} Mio. (PD {pct(p2,0)}), LGD jeweils 50 %, Ausfallkorrelation {de(rho,1)}. Unerwarteter Verlust des Portfolios (Mio. EUR)?",
                 ul, [u1 + u2, sqrt(u1 * u1 + u2 * u2), ul * ul], fx(4),
                 f"$UL_1={de(u1,4)}$, $UL_2={de(u2,4)}$, $UL_P=\\sqrt{{UL_1^2+UL_2^2+2\\rho UL_1UL_2}}={de(ul,4)}$. Gegenprobe über die vier Ausfallzustände.", ind, 1e-12)

    @tpl()
    def mk_vrm_vasicek(r):
        pd = r.choice([0.5, 1, 2]) / 100; rho = r.choice([0.12, 0.15, 0.2, 0.24]); E = r.choice([100, 250]); lgd = 0.45
        wcdr = N((Ninv(pd) + sqrt(rho) * Ninv(0.999)) / sqrt(1 - rho)); cap = E * lgd * (wcdr - pd)
        cdf = lambda x: N((sqrt(1 - rho) * Ninv(x) - Ninv(pd)) / sqrt(rho)); q = bisect(lambda x: cdf(x) - 0.999, 1e-9, 1 - 1e-9); ind = E * lgd * (q - pd)
        return C('mk_vrm_vasicek', 'vrm10', f"Vasicek-Modell (ein Faktor): Portfolio {E} Mio. EUR, PD {pct(pd,1)}, Korrelation {de(rho,2)}, LGD 45 %. Kapital = EAD·LGD·(WCDR₉₉,₉ − PD). Wie hoch ist das Kapital (Mio. EUR)?",
                 cap, [E * lgd * wcdr, E * lgd * (N((Ninv(pd) + sqrt(rho) * Ninv(0.99)) / sqrt(1 - rho)) - pd), E * (wcdr - pd)], fx(3),
                 f"$WCDR=\\Phi\\left(\\frac{{\\Phi^{{-1}}(PD)+\\sqrt\\rho\\,\\Phi^{{-1}}(0{{,}}999)}}{{\\sqrt{{1-\\rho}}}}\\right)={de(wcdr*100,3)}\\%$ → Kapital ${de(cap,3)}$ Mio.", ind, 1e-6)

    @tpl()
    def mk_vrm_transition(r):
        a = r.choice([0.9, 0.92]); b = r.choice([0.85, 0.88]); pdA = r.choice([0.002, 0.005]); pdB = r.choice([0.02, 0.03, 0.05])
        M = [[a, 1 - a - pdA, pdA], [r.choice([0.05, 0.08]), 0, pdB], [0, 0, 1]]; M[1][1] = 1 - M[1][0] - pdB
        two = sum(M[0][k] * M[k][2] for k in range(3))
        ind = sum(M[0][i] * M[i][j] for i in range(3) for j in range(3) if j == 2)
        return C('mk_vrm_transition', 'vrm9', f"Einjahres-Migrationsmatrix (A, B, Ausfall D): A → A {de(M[0][0],2)}, A → B {de(M[0][1],3)}, A → D {de(pdA,3)}; B → A {de(M[1][0],2)}, B → B {de(M[1][1],2)}, B → D {de(pdB,2)}; D absorbierend. Zweijahres-Ausfallwahrscheinlichkeit eines A-Schuldners?",
                 two, [2 * pdA, 1 - (1 - pdA) ** 2, pdA + M[0][1] * pdB * 0.5], fp(3),
                 f"$P(D_2)=P_{{AA}}P_{{AD}}+P_{{AB}}P_{{BD}}+P_{{AD}}\\cdot1={de(two*100,3)}\\%$ – Migration nach B erhöht das Risiko deutlich über $2\\cdot PD_A$.", ind, 1e-14)

    @tpl()
    def mk_vrm_hazmarg(r):
        lam = r.choice([1, 1.5, 2, 3]) / 100; t = r.choice([3, 4, 5])
        mp = exp(-lam * (t - 1)) - exp(-lam * t)
        ind = simpson(lambda u: lam * exp(-lam * u), t - 1, t, 2000)
        return C('mk_vrm_hazmarg', 'vrm9', f"Konstante Ausfallintensität λ = {pct(lam,1)} p. a. Unbedingte Wahrscheinlichkeit, dass der Ausfall genau im Jahr {t} eintritt?",
                 mp, [lam, 1 - exp(-lam * t), lam * exp(-lam * t)], fp(4),
                 f"$P(t-1<\\tau\\le t)=e^{{-\\lambda(t-1)}}-e^{{-\\lambda t}}={de(mp*100,4)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_vrm_cva_simple(r):
        ee = [r.choice([2, 3, 4]), r.choice([3, 4, 5]), r.choice([2, 3])]; pd = [r.choice([1, 1.5]) / 100] * 3; R = 0.4; z = r.choice([0.02, 0.03])
        cva = sum((1 - R) * ee[i] * pd[i] * exp(-z * (i + 1)) for i in range(3))
        ind = (1 - R) * sum(e * p / exp(z * t) for t, (e, p) in enumerate(zip(ee, pd), start=1))
        return C('mk_vrm_cva_simple', 'vrm10', f"Ein Derivat hat erwartete positive Exposures von {ee[0]}, {ee[1]} und {ee[2]} Mio. EUR in den Jahren 1–3. Ausfallwahrscheinlichkeit des Kontrahenten je Jahr {pct(pd[0],1)} (unbedingt), Recovery 40 %, stetiger Diskontzins {pct(z,0)}. CVA (Mio. EUR)?",
                 cva, [sum(ee[i] * pd[i] for i in range(3)), cva / (1 - R), sum((1 - R) * ee[i] * pd[i] for i in range(3))], fx(4),
                 f"$CVA=(1-R)\\sum EE_t\\,PD_t\\,e^{{-zt}}={de(cva,4)}$ Mio.", ind, 1e-12)

    @tpl()
    def mk_vrm_country(r):
        # Länderrisiko: erwartete Verluste aus Staatsanleihe mit Spread
        y = r.choice([7, 8, 9.5]) / 100; rf = r.choice([3, 4]) / 100; R = r.choice([0.3, 0.4, 0.5])
        pd = 1 - (1 + rf) / (1 + y); pdr = pd / (1 - R)
        ind = bisect(lambda p: (1 - p * (1 - R)) * (1 + y) - (1 + rf), 0, 1)
        return C('mk_vrm_country', 'vrm9', f"Einjährige Staatsanleihe eines Schwellenlands rentiert {pct(y,1)}, eine risikolose Anleihe gleicher Währung {pct(rf,0)}. Erwartete Recovery {pct(R,0)}. Implizite risikoneutrale 1-Jahres-Ausfallwahrscheinlichkeit (Risikoneutralität: erwartete Auszahlung = risikolose Rendite)?",
                 pdr, [y - rf, (y - rf) / (1 - R), pd], fp(2),
                 f"$(1-PD(1-R))(1+y)=1+r_f$ → $PD=\\frac{{1-(1+r_f)/(1+y)}}{{1-R}}={de(pdr*100,2)}\\%$ (Faustformel $(y-r_f)/(1-R)$ = {de((y-rf)/(1-R)*100,2)} %).", ind, 1e-10)

    # ---------- OpRisk / Stress ----------
    @tpl()
    def mk_vrm_sma(r):
        bi = r.choice([0.8, 2.5, 12, 35, 40]) * 1e9; lc_mult = r.choice([0.6, 1.0, 1.4])
        def bic(x):
            return 0.12 * min(x, 1e9) + 0.15 * max(0, min(x, 30e9) - 1e9) + 0.18 * max(0, x - 30e9)
        B = bic(bi); LC = B * lc_mult; ilm = log(exp(1) - 1 + (LC / B) ** 0.8); orc = B * ilm if bi > 1e9 else B
        def bic2(x):
            s = 0.0
            for lo, hi, a in ((0, 1e9, 0.12), (1e9, 30e9, 0.15), (30e9, float('inf'), 0.18)):
                if x > lo: s += (min(x, hi) - lo) * a
            return s
        B2 = bic2(bi); ind = (B2 * log(math.e - 1 + (LC / B2) ** 0.8) if bi > 1e9 else B2)
        return C('mk_vrm_sma', 'vrm11', f"Standardansatz operationelles Risiko (Basel III): Business Indicator {de(bi/1e9,1)} Mrd. EUR (Koeffizienten 12 % bis 1 Mrd., 15 % bis 30 Mrd., 18 % darüber). Loss Component {de(LC/1e9,4)} Mrd. EUR. ILM = ln(e − 1 + (LC/BIC)^0,8), bei Bucket 1 ILM = 1. Kapitalanforderung (Mrd. EUR)?",
                 orc / 1e9, [B / 1e9 if abs(orc - B) > 1e6 else B * 1.1 / 1e9, 0.15 * bi / 1e9, LC / 1e9], fx(4),
                 f"$BIC={de(B/1e9,4)}$ Mrd. {'Bucket 1: ORC = BIC.' if bi <= 1e9 else f'$ILM={de(ilm,4)}$ → $ORC=BIC\\cdot ILM={de(orc/1e9,4)}$ Mrd.'}", ind / 1e9, 1e-9)

    @tpl()
    def mk_vrm_lda(r):
        lam = r.choice([5, 8, 12]); mu = r.choice([10, 11, 12]); s = r.choice([1, 1.5, 2])
        el = lam * exp(mu + s * s / 2)
        ind = lam * simpson(lambda z: exp(mu + s * z) * phi(z), -12, 12, 8000)
        return C('mk_vrm_lda', 'vrm11', f"Loss Distribution Approach: Schadenanzahl Poisson mit λ = {lam} pro Jahr, Schadenhöhe lognormal mit ln X ~ N({mu}; {de(s,1)}²). Erwarteter Jahresverlust (Tsd. EUR, X in EUR)?",
                 el / 1e3, [lam * exp(mu) / 1e3, lam * exp(mu + s * s) / 1e3, exp(mu + s * s / 2) / 1e3], fx(1),
                 f"$E[S]=\\lambda\\,E[X]=\\lambda e^{{\\mu+\\sigma^2/2}}={lam}\\cdot e^{{{de(mu+s*s/2,3)}}}={de(el/1e3,1)}$ Tsd. EUR.", ind / 1e3, 1e-3)

    @tpl()
    def mk_vrm_stress(r):
        B = r.choice([200, 300]); D = r.choice([4.5, 6.0, 7.5]); E = r.choice([100, 150]); be = r.choice([0.9, 1.1, 1.3]); dy = r.choice([100, 150, 200]) / 1e4; dm = -r.choice([15, 20, 30]) / 100; FX = r.choice([50, 80]); dfx = -r.choice([5, 10]) / 100
        loss = -(B * (-D * dy) + E * be * dm + FX * dfx)
        ind = float(-(F(B) * (-F(D) * F(dy)) + F(E) * F(be) * F(dm) + F(FX) * F(dfx)))
        return C('mk_vrm_stress', 'vrm12', f"Stressszenario: Zinsen +{de(dy*1e4,0)} bp, Aktien {de(dm*100,0)} %, Fremdwährung {de(dfx*100,0)} %. Portfolio: {B} Mio. Anleihen (mod. Duration {de(D,1)}), {E} Mio. Aktien (Beta {de(be,1)}), {FX} Mio. ungesicherte Fremdwährungsanlagen. Szenarioverlust in erster Näherung (Mio. EUR)?",
                 loss, [-(B * (-D * dy) + E * dm + FX * dfx), -(B * (-D * dy) + E * be * dm), B * D * dy], fx(2),
                 f"Anleihen ${de(B*D*dy,2)}$ + Aktien ${de(-E*be*dm,2)}$ + FX ${de(-FX*dfx,2)}$ = ${de(loss,2)}$ Mio. Verlust (lineare Näherung, ohne Konvexität und Korrelationseffekte – im Stresstest bewusst gleichzeitig angesetzt).", ind, 1e-9)

    @tpl()
    def mk_vrm_ewmacorr(r):
        lam = 0.94; s1, s2 = r.choice([1.0, 1.2]), r.choice([1.5, 1.8]); rho0 = r.choice([0.3, 0.5, 0.6]); x, y = r.choice([-2, 1.5, 2.5]), r.choice([-3, 2, 1])
        cov0 = rho0 * s1 * s2; cov = lam * cov0 + (1 - lam) * x * y; v1 = lam * s1 * s1 + (1 - lam) * x * x; v2 = lam * s2 * s2 + (1 - lam) * y * y; rho = cov / sqrt(v1 * v2)
        ind = float((F(lam) * F(rho0) * F(s1) * F(s2) + (1 - F(lam)) * F(x) * F(y))) / sqrt(float((F(lam) * F(s1) ** 2 + (1 - F(lam)) * F(x) ** 2) * (F(lam) * F(s2) ** 2 + (1 - F(lam)) * F(y) ** 2)))
        return C('mk_vrm_ewmacorr', 'vrm3', f"EWMA mit λ = 0,94: gestrige Schätzungen Vola A {de(s1,1)} %, Vola B {de(s2,1)} %, Korrelation {de(rho0,1)}. Heutige Renditen A {de(x,1)} %, B {de(y,1)} %. Neue Korrelationsschätzung?",
                 rho, [cov / (s1 * s2), lam * rho0 + (1 - lam) * (1 if x * y > 0 else -1), rho0], fx(4),
                 f"$\\text{{Cov}}={de(lam,2)}\\cdot{de(cov0,3)}+{de(1-lam,2)}\\cdot({de(x,1)})({de(y,1)})={de(cov,4)}$; $\\sigma_A^2={de(v1,4)}$, $\\sigma_B^2={de(v2,4)}$ → $\\rho={de(rho,4)}$.", ind, 1e-12)

    @tpl()
    def mk_vrm_cornish(r):
        z = Ninv(0.99); sk = r.choice([-0.8, -0.5, -0.3]); s = r.choice([1, 1.5]) / 100; V = r.choice([10, 50])
        zcf = z + (z * z - 1) * (-sk) / 6  # Verlustsicht: negative Schiefe der Renditen → schwerer Verlust-Tail
        var = zcf * s * V; ind = -(-z - (z * z - 1) * (-sk) / 6 + 0 * sk) * s * V
        q = -z; zret = q + (q * q - 1) * sk / 6; ind = -zret * s * V
        return C('mk_vrm_cornish', 'vrm3', f"Tagesrenditen mit Volatilität {de(s*100,1)} %, μ = 0, Schiefe {de(sk,1)}, keine Überschusskurtosis. 99-%-VaR für {V} Mio. EUR nach Cornish-Fisher (nur Schiefe-Term)?",
                 var, [z * s * V, (z - (z * z - 1) * (-sk) / 6) * s * V, (z + (z * z - 1) * (-sk) / 3) * s * V], fx(4),
                 f"Rendite-Quantil: $z_{{cf}}=z+\\frac{{(z^2-1)S}}{{6}}$ mit $z=-{de(z,4)}$, $S={de(sk,1)}$ → ${de(zret,4)}$. VaR $={de(-zret,4)}\\cdot{de(s*100,1)}\\%\\cdot{V}={de(var,4)}$ Mio. Negative Schiefe erhöht den VaR.", ind, 1e-12)

    for name, fn, n in T: produce(G, name, n, fn)
    return G
