from .core import *
import statistics as st
from fractions import Fraction as F

def build(G):
    C = lambda *a, **k: G.add(*a, **k)

    def t_capm(r):
        rf = r.choice([1.5, 2, 2.5, 3, 3.5]) / 100; rm = r.choice([7, 8, 9, 10, 11]) / 100; b = r.choice([0.6, 0.8, 1.2, 1.4, 1.5, 1.7])
        v = rf + b * (rm - rf); ind = rf * (1 - b) + b * rm
        return C('frm_capm', 'frm5', f"Risikofreier Zins {pct(rf,1)}, erwartete Marktrendite {pct(rm,1)}, Beta einer Aktie {de(b,1)}. Erwartete Rendite nach CAPM?",
                 v, [b * rm, rf + b * rm, rm + b * rf], fp(2), rf"$E(R)=r_f+\beta\,(E(R_m)-r_f)={pct(rf,1)}+{de(b,1)}\cdot{pct(rm-rf,1)}$ = {pct(v)}.", ind, 1e-9)
    def t_sharpe(r):
        rf = r.choice([1, 2, 3]) / 100; mu = r.choice([6, 8, 9, 11, 12]) / 100; s = r.choice([10, 12, 15, 18, 20]) / 100
        v = (mu - rf) / s; ind = float(F(round((mu - rf) * 1e6), 10**6) / F(round(s * 1e6), 10**6))
        return C('frm_sharpe', 'frm7', f"Ein Fonds erzielt im Schnitt {pct(mu,0)} p. a. bei einer Volatilität von {pct(s,0)}; der risikofreie Zins beträgt {pct(rf,0)}. Sharpe Ratio?",
                 v, [mu / s, (mu - rf) / s ** 2 / 10, (mu - rf) * s], fx(3), rf"$SR=\frac{{R_p-r_f}}{{\sigma_p}}=\frac{{{de((mu-rf)*100,1)}\,\%}}{{{de(s*100,1)}\,\%}}$ = {de(v,3)}.", ind, 1e-6)
    def t_treynor(r):
        rf = r.choice([1, 2, 3]) / 100; mu = r.choice([7, 8, 9, 10, 12]) / 100; b = r.choice([0.7, 0.9, 1.1, 1.3, 1.6])
        v = (mu - rf) / b; ind = (mu - rf) * (1 / b)
        return C('frm_treynor', 'frm7', f"Portfolio: Rendite {pct(mu,0)}, Beta {de(b,1)}, risikofreier Zins {pct(rf,0)}. Treynor Ratio?",
                 v, [(mu - rf) * b, mu / b, (mu - rf) / b ** 2], fp(2), rf"$T=\frac{{R_p-r_f}}{{\beta_p}}=\frac{{{pct(mu-rf,0)}}}{{{de(b,1)}}}$ = {pct(v)}.", ind, 1e-9)
    def t_jensen(r):
        rf = r.choice([1, 2, 3]) / 100; rm = r.choice([8, 9, 10]) / 100; b = r.choice([0.8, 1.1, 1.3, 1.5]); rp = r.choice([8, 9, 10, 11, 12, 13]) / 100
        v = rp - (rf + b * (rm - rf)); ind = (rp - rf) - b * (rm - rf)
        if abs(v) < 1e-9: return False
        return C('frm_jensen', 'frm7', f"Portfolio mit Beta {de(b,1)} erzielt {pct(rp,0)}. Markt {pct(rm,0)}, risikofreier Zins {pct(rf,0)}. Jensens Alpha?",
                 v, [rp - rm, rp - b * rm, (rp - rf) / b], fp(2), rf"$\alpha=R_p-[r_f+\beta(R_m-r_f)]={pct(rp,0)}-{pct(rf+b*(rm-rf),2)}$ = {pct(v)}.", ind, 1e-9)
    def t_ir(r):
        act = r.choice([1.5, 2, 2.5, 3, 4]) / 100; te = r.choice([2, 3, 4, 5]) / 100
        v = act / te
        return C('frm_ir', 'frm7', f"Ein aktiver Manager schlägt seine Benchmark im Schnitt um {pct(act,1)} p. a.; der Tracking Error beträgt {pct(te,0)}. Information Ratio?",
                 v, [act * te * 100, act / (te ** 2) / 10, te / act], fx(2), rf"$IR=\frac{{\text{{aktive Rendite}}}}{{\text{{Tracking Error}}}}=\frac{{{pct(act,1)}}}{{{pct(te,0)}}}$ = {de(v,2)}.", float(F(round(act * 1e4), 10**4) / F(round(te * 1e4), 10**4)), 1e-9)
    def t_te(r):
        x = [round(r.uniform(-3, 4), 1) for _ in range(6)]
        m = sum(x) / 6; v = sqrt(sum((a - m) ** 2 for a in x) / 5); ind = st.stdev(x)
        return C('frm_te', 'frm7', "Monatliche aktive Renditen (Portfolio − Benchmark) in %: " + "; ".join(de(a, 1) for a in x) + ". Tracking Error als Stichproben-Standardabweichung (pro Monat, in %)?",
                 v, [sqrt(sum((a - m) ** 2 for a in x) / 6), m, sqrt(sum(a * a for a in x) / 6)], fx(2), r"Mittelwert bestimmen, Abweichungen quadrieren, durch $n-1=5$ teilen, Wurzel ziehen.", ind, 1e-9)
    def t_m2(r):
        rf = r.choice([2, 3]) / 100; rp = r.choice([9, 10, 12, 14]) / 100; sp = r.choice([15, 20, 25]) / 100; sm = r.choice([10, 12]) / 100
        v = rf + (rp - rf) / sp * sm; w = sm / sp; ind = w * rp + (1 - w) * rf
        return C('frm_m2', 'frm7', f"Portfolio: Rendite {pct(rp,0)}, Volatilität {pct(sp,0)}. Markt-Volatilität {pct(sm,0)}, risikofreier Zins {pct(rf,0)}. Modigliani-M² (Rendite des auf Marktrisiko skalierten Portfolios)?",
                 v, [rp, rf + (rp - rf) * sp / sm, rp * sm / sp], fp(2), rf"$M^2=r_f+SR_p\cdot\sigma_m={pct(rf,0)}+{de((rp-rf)/sp,3)}\cdot{pct(sm,0)}$ = {pct(v)}.", ind, 1e-9)
    def t_pvol(r):
        s1 = r.choice([10, 15, 20, 25]) / 100; s2 = r.choice([5, 8, 12, 18]) / 100; rho = r.choice([-0.5, 0, 0.3, 0.5, 0.8]); w = r.choice([0.3, 0.4, 0.6, 0.7])
        v = sqrt(w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2 + 2 * w * (1 - w) * rho * s1 * s2)
        S = [[s1 * s1, rho * s1 * s2], [rho * s1 * s2, s2 * s2]]; ww = [w, 1 - w]
        ind = sqrt(sum(ww[i] * S[i][j] * ww[j] for i in range(2) for j in range(2)))
        return C('frm_pvol', 'frm5', f"Zwei Anlagen: Volatilitäten {pct(s1,0)} und {pct(s2,0)}, Korrelation {de(rho,1)}. Gewicht der ersten Anlage {pct(w,0)}. Portfoliovolatilität?",
                 v, [w * s1 + (1 - w) * s2, sqrt(w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2), sqrt(w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2 - 2 * w * (1 - w) * rho * s1 * s2)], fp(2),
                 r"$\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho\sigma_1\sigma_2$, dann Wurzel.", ind, 1e-9)
    def t_minvar(r):
        s1 = r.choice([12, 18, 25, 30]) / 100; s2 = r.choice([6, 8, 10, 14]) / 100; rho = r.choice([-0.2, 0, 0.25, 0.4])
        v = (s2 * s2 - rho * s1 * s2) / (s1 * s1 + s2 * s2 - 2 * rho * s1 * s2)
        var = lambda w: w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2 + 2 * w * (1 - w) * rho * s1 * s2
        ind = ternary_min(var, -1, 2)
        return C('frm_minvar', 'frm5', f"Zwei Risikoanlagen mit σ₁ = {pct(s1,0)}, σ₂ = {pct(s2,0)} und Korrelation {de(rho,2)}. Welcher Anteil in Anlage 1 minimiert die Portfoliovarianz?",
                 v, [s2 / (s1 + s2), 1 - v, s2 * s2 / (s1 * s1 + s2 * s2)], fp(1), r"$w_1^*=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$.", ind, 1e-7)
    def t_beta(r):
        rho = r.choice([0.5, 0.6, 0.7, 0.8, 0.9]); si = r.choice([20, 25, 30, 35]) / 100; sm = r.choice([12, 15, 18]) / 100
        v = rho * si / sm; cov = rho * si * sm; ind = cov / (sm * sm)
        return C('frm_beta', 'frm5', f"Eine Aktie hat Volatilität {pct(si,0)}, der Markt {pct(sm,0)}, die Korrelation beträgt {de(rho,1)}. Beta der Aktie?",
                 v, [rho * si * sm / sm * 1, rho * sm / si, si / sm], fx(2), r"$\beta=\frac{\mathrm{Cov}(R_i,R_m)}{\sigma_m^2}=\rho\,\frac{\sigma_i}{\sigma_m}$.", ind, 1e-9)
    def t_el(r):
        pd = r.choice([0.5, 1, 2, 3, 5]) / 100; rec = r.choice([30, 40, 50, 60]) / 100; ead = r.choice([2, 5, 10, 20, 50]) * 1e6
        v = pd * (1 - rec) * ead / 1e3
        ind = (pd * (1 - rec) * ead + (1 - pd) * 0) / 1e3
        ind = sum(p * l for p, l in [(pd, ead * (1 - rec)), (1 - pd, 0)]) / 1e3
        return C('frm_el', 'frm1', f"Kredit über {de(ead/1e6,0)} Mio. EUR, 1-Jahres-Ausfallwahrscheinlichkeit {pct(pd,1)}, Recovery Rate {pct(rec,0)}. Erwarteter Verlust (in Tsd. EUR)?",
                 v, [pd * ead / 1e3, (1 - rec) * ead / 1e3, pd * rec * ead / 1e3], fm(1), r"$EL=PD\cdot LGD\cdot EAD$ mit $LGD=1-\text{Recovery}$.", ind, 1e-6)
    def t_ul(r):
        pd = r.choice([1, 2, 4, 5]) / 100; lgd = r.choice([40, 50, 60, 75]) / 100; ead = r.choice([5, 10, 25]) * 1e6
        v = ead * lgd * sqrt(pd * (1 - pd)) / 1e3
        mu = pd * ead * lgd; var = pd * (ead * lgd - mu) ** 2 + (1 - pd) * (0 - mu) ** 2; ind = sqrt(var) / 1e3
        return C('frm_ul', 'frm1', f"Einzelkredit: EAD {de(ead/1e6,0)} Mio. EUR, LGD {pct(lgd,0)} (deterministisch), PD {pct(pd,0)}. Unerwarteter Verlust (Standardabweichung des Verlusts, Tsd. EUR)?",
                 v, [ead * lgd * pd / 1e3, ead * lgd * (pd * (1 - pd)) / 1e3, ead * sqrt(pd) / 1e3], fm(1), r"$UL=EAD\cdot LGD\cdot\sqrt{PD(1-PD)}$ (Bernoulli-Verlust).", ind, 1e-6)
    def t_hedge(r):
        ss = r.choice([20, 25, 30]) / 100; sf = r.choice([18, 22, 28]) / 100; rho = r.choice([0.7, 0.8, 0.9, 0.95]); QA = r.choice([20, 40, 60]) * 1e6; QF = r.choice([2, 4, 5]) * 1e5
        h = rho * ss / sf; v = h * QA / QF
        var = lambda n: (QA * ss) ** 2 + (n * QF * sf) ** 2 - 2 * n * QF * QA * rho * ss * sf
        ind = ternary_min(var, 0, 1000)
        return C('frm_hedge', 'frm2', f"Ein Exposure von {de(QA/1e6,0)} Mio. EUR soll mit Futures (Kontraktwert {de(QF/1e3,0)} Tsd. EUR) varianzminimal abgesichert werden. σ(Spot) = {pct(ss,0)}, σ(Future) = {pct(sf,0)}, ρ = {de(rho,2)}. Wie viele Kontrakte (gerundet auf 0,1)?",
                 v, [QA / QF, rho * QA / QF, ss / sf * QA / QF], fm(1), r"$h^*=\rho\,\sigma_S/\sigma_F$; $N^*=h^*\,Q_A/Q_F$.", ind, 0.02)
    def t_raroc(r):
        rev = r.choice([8, 10, 12, 15]) * 1e6; cost = r.choice([3, 4, 5]) * 1e6; el = r.choice([0.5, 1, 1.5]) * 1e6; cap = r.choice([40, 50, 60, 80]) * 1e6
        v = (rev - cost - el) / cap; ind = float(F(int(rev - cost - el), int(cap)))
        return C('frm_raroc', 'frm7', f"Geschäftsbereich: Erträge {de(rev/1e6,0)} Mio., Kosten {de(cost/1e6,0)} Mio., erwarteter Verlust {de(el/1e6,1)} Mio., ökonomisches Kapital {de(cap/1e6,0)} Mio. EUR. RAROC?",
                 v, [(rev - cost) / cap, (rev - el) / cap, (rev - cost - el) / (cap + el)], fp(2), r"$RAROC=\frac{\text{Ertrag}-\text{Kosten}-EL}{\text{ökonomisches Kapital}}$.", ind, 1e-9)
    def t_apt(r):
        rf = r.choice([2, 3]) / 100; b1 = r.choice([0.5, 1.2, 1.5]); b2 = r.choice([-0.4, 0.3, 0.8]); l1 = r.choice([4, 5, 6]) / 100; l2 = r.choice([1, 2, 3]) / 100
        v = rf + b1 * l1 + b2 * l2; ind = rf + sum(b * l for b, l in zip([b1, b2], [l1, l2]))
        return C('frm_apt', 'frm6', f"Zwei-Faktor-APT: r_f = {pct(rf,0)}, Faktorprämien {pct(l1,0)} und {pct(l2,0)}, Sensitivitäten {de(b1,1)} und {de(b2,1)}. Erwartete Rendite?",
                 v, [b1 * l1 + b2 * l2, rf + (b1 + b2) * l1, rf + b1 * l2 + b2 * l1], fp(2), r"$E(R)=r_f+\sum_k\beta_k\lambda_k$.", ind, 1e-9)
    def t_pbeta(r):
        w = [r.choice([0.2, 0.3, 0.4]) for _ in range(2)]; w.append(round(1 - sum(w), 2)); bs = [r.choice([0.6, 0.9, 1.1, 1.4, 1.8]) for _ in range(3)]
        if w[2] <= 0: return False
        v = sum(a * b for a, b in zip(w, bs)); m = 0.10
        ind = sum(a * (b * m) for a, b in zip(w, bs)) / m
        return C('frm_pbeta', 'frm5', "Portfolio aus drei Aktien mit Gewichten " + ", ".join(pct(a,0) for a in w) + " und Betas " + ", ".join(de(b,1) for b in bs) + ". Portfolio-Beta?",
                 v, [sum(bs) / 3, sum(bs), max(bs)], fx(2), r"Beta ist linear: $\beta_p=\sum w_i\beta_i$.", ind, 1e-9)

    for n, f in [(5, t_capm), (5, t_sharpe), (4, t_treynor), (4, t_jensen), (4, t_ir), (4, t_te), (4, t_m2), (5, t_pvol), (4, t_minvar), (4, t_beta), (5, t_el), (4, t_ul), (4, t_hedge), (3, t_raroc), (3, t_apt), (3, t_pbeta)]:
        run(G, f.__name__, max(1, round(n * 1.2)), f, tries=250)
