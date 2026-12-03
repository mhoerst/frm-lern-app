"""Mock-Rechenfragen Foundations of Risk Management (Hauptrechnung + unabhängige Gegenprobe)."""
from .util import *

def build(G):
    C = G.add
    T = []
    def tpl(n=2):
        def deco(f): T.append((f.__name__, f, n)); return f
        return deco

    @tpl()
    def mk_frm_capm(r):
        sa = r.choice([18, 22, 25, 30, 35]) / 100; sm = r.choice([14, 15, 16, 18]) / 100; rho = r.choice([0.45, 0.55, 0.6, 0.7, 0.8])
        rf = r.choice([2, 2.5, 3, 3.5]) / 100; erm = r.choice([7, 8, 8.5, 9]) / 100
        beta = rho * sa / sm; er = rf + beta * (erm - rf)
        cov = rho * sa * sm; ind = float(F(rf) + Fr(cov) / Fr(sm * sm) * (F(erm) - F(rf)))
        return C('mk_frm_capm', 'frm5', f"Aktie X: Volatilität {pct(sa,0)}, Korrelation mit dem Marktportfolio {de(rho,2)}. Marktvolatilität {pct(sm,0)}, erwartete Marktrendite {pct(erm,1)}, risikoloser Zins {pct(rf,1)}. Welche Rendite verlangt das CAPM für X?",
                 er, [rf + rho * (erm - rf), rf + sa / sm * (erm - rf), rf + beta * erm], fp(2),
                 f"Erst das Beta: $\\beta=\\rho\\,\\sigma_X/\\sigma_M={de(rho,2)}\\cdot{de(sa*100,0)}/{de(sm*100,0)}={de(beta,4)}$. Dann CAPM: $E[R]=r_f+\\beta(E[R_M]-r_f)={de(rf*100,1)}\\%+{de(beta,4)}\\cdot{de((erm-rf)*100,1)}\\%={de(er*100,2)}\\%$. Typischer Fehler: Korrelation statt Beta verwenden.", ind, 1e-12)

    @tpl()
    def mk_frm_jensen(r):
        rp = r.choice([9, 10.5, 11, 12.4, 13]) / 100; rf = r.choice([2, 3, 4]) / 100; rm = r.choice([7, 8, 9, 10]) / 100; b = r.choice([0.8, 0.9, 1.1, 1.2, 1.35])
        a = rp - (rf + b * (rm - rf)); ind = float((F(rp) - F(rf)) - F(b) * (F(rm) - F(rf)))
        return C('mk_frm_jensen', 'frm7', f"Ein Fonds erzielte {pct(rp,1)} Rendite bei einem Beta von {de(b,2)}. Der Markt brachte {pct(rm,0)}, der risikolose Zins lag bei {pct(rf,0)}. Wie hoch ist Jensens Alpha?",
                 a, [rp - b * rm, rp - rm, (rp - rf) / b - (rm - rf)], fp(2),
                 f"$\\alpha_J=R_P-[r_f+\\beta(R_M-r_f)]={de(rp*100,1)}\\%-[{de(rf*100,0)}\\%+{de(b,2)}\\cdot{de((rm-rf)*100,0)}\\%]={de(a*100,2)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_frm_m2(r):
        rp = r.choice([10, 11, 12, 14]) / 100; sp = r.choice([20, 24, 25, 28]) / 100; sm = r.choice([15, 16, 18]) / 100; rf = r.choice([2, 3]) / 100; rm = r.choice([8, 9]) / 100
        m2 = rf + (rp - rf) / sp * sm
        w = sm / sp; ind = w * rp + (1 - w) * rf
        return C('mk_frm_m2', 'frm7', f"Portfolio P: Rendite {pct(rp,0)}, Volatilität {pct(sp,0)}. Markt: Rendite {pct(rm,0)}, Volatilität {pct(sm,0)}. Risikoloser Zins {pct(rf,0)}. Wie hoch ist die M²-Rendite (P per Beimischung der risikolosen Anlage auf Marktvolatilität skaliert)?",
                 m2, [rf + (rp - rf) / sm * sp, m2 - rm, rp * sm / sp], fp(2),
                 f"$M^2=r_f+\\frac{{R_P-r_f}}{{\\sigma_P}}\\sigma_M={de(rf*100,0)}\\%+\\frac{{{de((rp-rf)*100,0)}\\%}}{{{de(sp*100,0)}\\%}}\\cdot{de(sm*100,0)}\\%={de(m2*100,2)}\\%$. Gleichwertig: ${de(w,4)}$ in P, Rest risikolos. Vergleich mit dem Markt ({pct(rm,0)}): M² {'über' if m2 > rm else 'unter'} Marktrendite.", ind, 1e-12)

    @tpl()
    def mk_frm_ir(r):
        rp = r.choice([9, 10, 11]) / 100; rb = r.choice([8, 8.5, 9.5]) / 100; sp = r.choice([16, 18, 20]) / 100; sb = r.choice([15, 16, 17]) / 100; rho = r.choice([0.9, 0.92, 0.95, 0.97])
        te = sqrt(sp * sp + sb * sb - 2 * rho * sp * sb); ir = (rp - rb) / te
        S = [[sp * sp, rho * sp * sb], [rho * sp * sb, sb * sb]]; w = [1, -1]
        te2 = sqrt(sum(w[i] * S[i][j] * w[j] for i in range(2) for j in range(2))); ind = (rp - rb) / te2
        return C('mk_frm_ir', 'frm7', f"Fonds: Rendite {pct(rp,1)}, Volatilität {pct(sp,0)}. Benchmark: Rendite {pct(rb,1)}, Volatilität {pct(sb,0)}. Korrelation Fonds/Benchmark {de(rho,2)}. Wie hoch ist die Information Ratio?",
                 ir, [(rp - rb) / abs(sp - sb) if sp != sb else (rp - rb) / sp, (rp - rb) / sqrt(sp * sp + sb * sb), (rp - rb) / sp], fx(3),
                 f"Tracking Error: $TE=\\sqrt{{\\sigma_P^2+\\sigma_B^2-2\\rho\\sigma_P\\sigma_B}}={de(te*100,3)}\\%$. $IR=(R_P-R_B)/TE={de((rp-rb)*100,1)}\\%/{de(te*100,3)}\\%={de(ir,3)}$.", ind, 1e-12)

    @tpl()
    def mk_frm_sortino(r):
        rets = [r.choice([-6, -4, -3, -2, -1, 1, 2, 3, 5, 6, 8, 10]) for _ in range(6)]; mar = r.choice([0, 1, 2])
        if not any(x < mar for x in rets): return False
        n = len(rets); mean = sum(rets) / n
        dd = sqrt(sum(min(0, x - mar) ** 2 for x in rets) / n); so = (mean - mar) / dd
        neg = [x - mar for x in rets if x < mar]; dd2 = sqrt(float(sum(F(v) ** 2 for v in neg) / n)); ind = float(Fr(sum(rets), n) - mar) / dd2
        sd = sqrt(sum((x - mean) ** 2 for x in rets) / n)
        return C('mk_frm_sortino', 'frm7', f"Jahresrenditen eines Fonds (in %): {'; '.join(de(x,0) for x in rets)}. Mindestrendite (MAR) {mar} %. Die Downside-Deviation wird über alle {n} Jahre gemittelt: $\\sqrt{{\\tfrac1n\\sum\\min(0,R_t-MAR)^2}}$. Wie hoch ist die Sortino Ratio?",
                 so, [(mean - mar) / sd, mean / dd, (mean - mar) / sqrt(sum(min(0, x - mar) ** 2 for x in rets) / len(neg))], fx(3),
                 f"Mittelwert ${de(mean,4)}\\%$. Nur Renditen unter MAR zählen: Downside-Deviation $={de(dd,4)}\\%$. Sortino $=({de(mean,4)}-{mar})/{de(dd,4)}={de(so,3)}$.", ind, 1e-9)

    @tpl()
    def mk_frm_treynor(r):
        ra, ba = r.choice([10, 11, 12]) / 100, r.choice([0.9, 1.1, 1.3]); rb_, bb = r.choice([9, 9.5, 13]) / 100, r.choice([0.7, 0.8, 1.5]); rf = r.choice([2, 3]) / 100
        ta, tb = (ra - rf) / ba, (rb_ - rf) / bb; d = ta - tb
        ind = float((F(ra) - F(rf)) / F(ba) - (F(rb_) - F(rf)) / F(bb))
        return C('mk_frm_treynor', 'frm7', f"Fonds A: Rendite {pct(ra,0)}, Beta {de(ba,1)}. Fonds B: Rendite {pct(rb_,1)}, Beta {de(bb,1)}. Risikoloser Zins {pct(rf,0)}. Um wie viele Prozentpunkte liegt die Treynor Ratio von A über der von B (negativ = darunter)?",
                 d * 100, [(ra / ba - rb_ / bb) * 100, (ra - rb_) * 100, ((ra - rf) * ba - (rb_ - rf) * bb) * 100], fm(2, ' Pp.'),
                 f"$T_A=({de(ra*100,0)}-{de(rf*100,0)})/{de(ba,1)}={de(ta*100,3)}\\%$, $T_B=({de(rb_*100,1)}-{de(rf*100,0)})/{de(bb,1)}={de(tb*100,3)}\\%$. Differenz ${de(d*100,2)}$ Pp.", ind * 100, 1e-10)

    @tpl()
    def mk_frm_portvol(r):
        w = r.choice([0.3, 0.4, 0.6, 0.7]); s1 = r.choice([12, 15, 20]) / 100; s2 = r.choice([25, 30, 35]) / 100; rho = r.choice([-0.2, 0.1, 0.3, 0.5])
        v = sqrt(w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2 + 2 * w * (1 - w) * rho * s1 * s2)
        import itertools
        ws = [w, 1 - w]; ss = [s1, s2]; ind = sqrt(sum(ws[i] * ws[j] * ss[i] * ss[j] * (1 if i == j else rho) for i, j in itertools.product(range(2), repeat=2)))
        return C('mk_frm_portvol', 'frm5', f"Portfolio aus {pct(w,0)} Anleihenfonds (σ = {pct(s1,0)}) und {pct(1-w,0)} Aktienfonds (σ = {pct(s2,0)}), Korrelation {de(rho,1)}. Volatilität des Portfolios?",
                 v, [w * s1 + (1 - w) * s2, sqrt(w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2), sqrt(w * s1 * s1 + (1 - w) * s2 * s2)], fp(2),
                 f"$\\sigma_P=\\sqrt{{w_1^2\\sigma_1^2+w_2^2\\sigma_2^2+2w_1w_2\\rho\\sigma_1\\sigma_2}}={de(v*100,2)}\\%$. Nur bei $\\rho=1$ wäre es der gewichtete Durchschnitt.", ind, 1e-12)

    @tpl()
    def mk_frm_minvar(r):
        s1 = r.choice([10, 12, 15]) / 100; s2 = r.choice([20, 22, 25, 30]) / 100; rho = r.choice([-0.3, 0, 0.2, 0.4])
        w = (s2 * s2 - rho * s1 * s2) / (s1 * s1 + s2 * s2 - 2 * rho * s1 * s2)
        ind = ternary_min(lambda x: x * x * s1 * s1 + (1 - x) ** 2 * s2 * s2 + 2 * x * (1 - x) * rho * s1 * s2, -2, 3)
        return C('mk_frm_minvar', 'frm5', f"Zwei Anlagen: σ₁ = {pct(s1,0)}, σ₂ = {pct(s2,0)}, Korrelation {de(rho,1)}. Welcher Anteil in Anlage 1 minimiert die Portfoliovarianz?",
                 w, [s2 / (s1 + s2), s2 * s2 / (s1 * s1 + s2 * s2) * (1 if rho else 0.9), 1 - w], fp(1),
                 f"$w_1^*=\\frac{{\\sigma_2^2-\\rho\\sigma_1\\sigma_2}}{{\\sigma_1^2+\\sigma_2^2-2\\rho\\sigma_1\\sigma_2}}={de(w*100,1)}\\%$.", ind, 1e-6)

    @tpl()
    def mk_frm_apt(r):
        er = r.choice([7, 8, 9]) / 100; b1 = r.choice([0.8, 1.2, 1.5]); b2 = r.choice([-0.5, 0.4, 0.6]); f1e, f1 = 0.02, r.choice([0.5, 1, 3, 3.5]) / 100; f2e, f2 = 0.03, r.choice([2, 4, 5]) / 100; e = r.choice([-1, 0, 0.5, 1]) / 100
        R = er + b1 * (f1 - f1e) + b2 * (f2 - f2e) + e
        ind = float(F(er) + F(b1) * (F(f1) - F(f1e)) + F(b2) * (F(f2) - F(f2e)) + F(e))
        return C('mk_frm_apt', 'frm6', f"Zwei-Faktor-Modell: erwartete Rendite einer Aktie {pct(er,0)}. Sensitivität BIP-Faktor {de(b1,1)} (erwartet 2 %, tatsächlich {pct(f1,1)}), Sensitivität Inflationsfaktor {de(b2,1)} (erwartet 3 %, tatsächlich {pct(f2,0)}). Firmenspezifischer Schock {pct(e,1)}. Realisierte Rendite?",
                 R, [er + b1 * f1 + b2 * f2 + e, er + b1 * (f1 - f1e) + b2 * (f2 - f2e), er + b1 * (f1e - f1) + b2 * (f2e - f2) + e], fp(2),
                 f"Nur Überraschungen zählen: $R=E[R]+\\beta_1(F_1-E F_1)+\\beta_2(F_2-E F_2)+\\varepsilon={de(R*100,2)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_frm_el_ccf(r):
        lim = r.choice([10, 20, 25, 50]); drawn = lim * r.choice([0.4, 0.5, 0.6, 0.7]); ccf = r.choice([0.5, 0.6, 0.75]); pd = r.choice([0.8, 1.5, 2, 3]) / 100; lgd = r.choice([0.35, 0.45, 0.6])
        ead = drawn + ccf * (lim - drawn); el = pd * lgd * ead
        ind = float(F(pd) * F(lgd) * (F(drawn) + F(ccf) * (F(lim) - F(drawn))))
        return C('mk_frm_el_ccf', 'frm1', f"Kreditlinie {de(lim,0)} Mio. EUR, davon {de(drawn,1)} Mio. gezogen. CCF für den ungezogenen Teil {pct(ccf,0)}, PD {pct(pd,1)}, LGD {pct(lgd,0)}. Erwarteter Verlust (Tsd. EUR)?",
                 el * 1000, [pd * lgd * drawn * 1000, pd * lgd * lim * 1000, pd * (1 - lgd) * ead * 1000], fx(1),
                 f"$EAD={de(drawn,1)}+{de(ccf,2)}\\cdot{de(lim-drawn,1)}={de(ead,2)}$ Mio. $EL=PD\\cdot LGD\\cdot EAD={de(el*1000,1)}$ Tsd. EUR.", ind * 1000, 1e-9)

    @tpl()
    def mk_frm_tranche(r):
        a = r.choice([3, 5, 7, 10]) / 100; d = a + r.choice([3, 5, 8, 10]) / 100; L = r.choice([4, 6, 8, 9, 11, 12, 14]) / 100
        loss = min(max(L - a, 0), d - a) / (d - a)
        if L <= a or L >= d: ind = 0.0 if L <= a else 1.0
        else: ind = float((F(L) - F(a)) / (F(d) - F(a)))
        return C('mk_frm_tranche', 'frm4', f"Ein Verbriefungspool verliert {pct(L,0)} seines Nominals. Die Mezzanine-Tranche hat Attachment {pct(a,0)} und Detachment {pct(d,0)}. Welcher Anteil des Tranchennominals geht verloren?",
                 loss, [min(L / (d - a), 1) if L / (d - a) != loss else L, L, max(0, (L - a)) if L - a != loss else (d - L) / (d - a)], fp(1),
                 f"Tranchenverlust $=\\min(\\max(L-A,0),D-A)/(D-A)$ mit $L={de(L*100,0)}\\%$, $A={de(a*100,0)}\\%$, $D={de(d*100,0)}\\%$ → ${de(loss*100,1)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_frm_raroc(r):
        loan = r.choice([50, 100, 200]); spread = r.choice([1.5, 2, 2.5]) / 100; cost = r.choice([0.4, 0.5, 0.6]) / 100; pd = r.choice([0.5, 1, 1.5]) / 100; lgd = r.choice([0.4, 0.5]); ec = loan * r.choice([6, 8, 10]) / 100; rf = r.choice([2, 3]) / 100
        el = pd * lgd * loan; num_ = loan * spread - loan * cost - el + ec * rf; ra = num_ / ec
        ind = float((F(loan) * F(spread) - F(loan) * F(cost) - F(pd) * F(lgd) * F(loan) + F(ec) * F(rf)) / F(ec))
        return C('mk_frm_raroc', 'frm7', f"Kredit {loan} Mio. EUR: Zinsmarge {pct(spread,1)}, Betriebskosten {pct(cost,1)} des Volumens, PD {pct(pd,1)}, LGD {pct(lgd,0)}. Ökonomisches Kapital {de(ec,0)} Mio., das risikolos zu {pct(rf,0)} angelegt wird. RAROC?",
                 ra, [(loan * spread - loan * cost - el) / ec, (loan * spread - loan * cost + ec * rf) / ec, num_ / loan], fp(2),
                 f"Erträge ${de(loan*spread,2)}$ − Kosten ${de(loan*cost,2)}$ − EL ${de(el,2)}$ + Kapitalertrag ${de(ec*rf,2)}$ = ${de(num_,2)}$ Mio. $RAROC={de(num_,2)}/{de(ec,0)}={de(ra*100,2)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_frm_cml(r):
        rf = r.choice([2, 3]) / 100; erm = r.choice([8, 9, 10]) / 100; sm = r.choice([15, 16, 20]) / 100; target = r.choice([8, 10, 12, 24, 25]) / 100
        er = rf + (erm - rf) / sm * target; w = target / sm; ind = w * erm + (1 - w) * rf
        return C('mk_frm_cml', 'frm5', f"Kapitalmarktlinie: r_f = {pct(rf,0)}, Marktportfolio E[R] = {pct(erm,0)}, σ = {pct(sm,0)}. Welche erwartete Rendite hat ein effizientes Portfolio mit {pct(target,0)} Volatilität?",
                 er, [rf + (erm - rf) * target, erm * target / sm, rf + (erm - rf) / target * sm], fp(2),
                 f"$E[R]=r_f+\\frac{{E[R_M]-r_f}}{{\\sigma_M}}\\sigma={de(er*100,2)}\\%$ (entspricht {de(w*100,1)} % im Marktportfolio{', also mit Kredit gehebelt' if w > 1 else ''}).", ind, 1e-12)

    @tpl()
    def mk_frm_taxhedge(r):
        lo, hi = r.choice([(2, 10), (4, 12), (0, 8), (3, 9)]); th = r.choice([5, 6, 7]); t1 = r.choice([20, 25]) / 100; t2 = r.choice([35, 40, 45]) / 100
        if not lo < th < hi: return False
        tax = lambda x: t1 * min(x, th) + t2 * max(x - th, 0)
        mid = (lo + hi) / 2; saving = 0.5 * (tax(lo) + tax(hi)) - tax(mid)
        def tax2(x):
            s = 0.0; prev = 0
            for lim, rate in ((th, t1), (1e9, t2)):
                part = max(0, min(x, lim) - prev); s += part * rate; prev = lim
            return s
        ind = 0.5 * (tax2(lo) + tax2(hi)) - tax2(mid)
        return C('mk_frm_taxhedge', 'frm2', f"Ein Unternehmen erzielt mit je 50 % Wahrscheinlichkeit {lo} oder {hi} Mio. EUR Gewinn vor Steuern. Steuersatz {pct(t1,0)} bis {th} Mio., darüber {pct(t2,0)}. Ein kostenloses Hedging fixiert den Gewinn auf {de(mid,0)} Mio. Wie stark sinkt die erwartete Steuerlast (Mio. EUR)?",
                 saving, [tax(mid) * 0 + (t2 - t1) * (hi - mid), 0.5 * (tax(lo) + tax(hi)), (t2 - t1) * (hi - th)], fx(2),
                 f"Ohne Hedge: $\\tfrac12({de(tax(lo),2)}+{de(tax(hi),2)})={de(0.5*(tax(lo)+tax(hi)),2)}$. Mit Hedge: Steuer auf {de(mid,0)} Mio. $={de(tax(mid),2)}$. Ersparnis ${de(saving,2)}$ Mio. – konvexe Steuerfunktion als Hedging-Motiv.", ind, 1e-9)

    @tpl(1)
    def mk_frm_cvar_ec(r):
        # Expected-Shortfall-basiertes Kapital vs. VaR bei diskreter Verlustverteilung (Risikoappetit)
        probs = [0.90, 0.06, 0.03, 0.01]; losses = [0, r.choice([5, 8, 10]), r.choice([20, 25, 30]), r.choice([60, 80, 100])]
        # 97,5%-ES: Mittel der schlechtesten 2,5 %
        tail = 0.025; rem = tail; s = 0
        for p, l in sorted(zip(probs, losses), key=lambda x: -x[1]):
            take = min(p, rem); s += take * l; rem -= take
            if rem <= 1e-15: break
        es = s / tail
        ind = float((F(0.01) * losses[3] + F(0.015) * losses[2]) / F(0.025))
        return C('mk_frm_cvar_ec', 'frm1', f"Jahresverlustverteilung einer Geschäftseinheit: 0 Mio. (90 %), {losses[1]} Mio. (6 %), {losses[2]} Mio. (3 %), {losses[3]} Mio. (1 %). Expected Shortfall zum Niveau 97,5 %?",
                 es, [losses[2], (losses[2] * 0.03 + losses[3] * 0.01) / 0.04, losses[3]], fx(1),
                 f"Die schlechtesten 2,5 %: 1 % mit {losses[3]} Mio. und 1,5 % mit {losses[2]} Mio. $ES=(0{{,}}01\\cdot{losses[3]}+0{{,}}015\\cdot{losses[2]})/0{{,}}025={de(es,1)}$ Mio.", ind, 1e-9)

    @tpl(1)
    def mk_frm_beta_lev(r):
        bu = r.choice([0.6, 0.8, 0.9]); de_ = r.choice([0.5, 1, 1.5]); t = r.choice([0.25, 0.3])
        bl = bu * (1 + (1 - t) * de_); ind = float(F(bu) + F(bu) * (1 - F(t)) * F(de_))
        return C('mk_frm_beta_lev', 'frm5', f"Asset-Beta (unverschuldet) einer Branche {de(bu,1)}. Ein Unternehmen hat eine Verschuldung D/E = {de(de_,1)}, Steuersatz {pct(t,0)}. Eigenkapital-Beta nach Hamada?",
                 bl, [bu * (1 + de_), bu / (1 + (1 - t) * de_), bu * (1 + t * de_)], fx(3),
                 f"$\\beta_L=\\beta_U[1+(1-t)D/E]={de(bu,1)}\\cdot[1+{de(1-t,2)}\\cdot{de(de_,1)}]={de(bl,3)}$.", ind, 1e-12)

    for name, fn, n in T: produce(G, name, n, fn)
    return G
