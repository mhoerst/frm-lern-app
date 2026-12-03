"""Mock-Rechenfragen Financial Markets and Products (Hauptrechnung + unabhängige Gegenprobe)."""
from .util import *
import math, datetime

def build(G):
    C = G.add
    T = []
    def tpl(n=2):
        def deco(f): T.append((f.__name__, f, n)); return f
        return deco

    @tpl()
    def mk_fmp_mvhedge(r):
        sS = r.choice([0.8, 1.0, 1.2]) / 100; sF = r.choice([0.9, 1.1, 1.3]) / 100; rho = r.choice([0.8, 0.85, 0.9, 0.95]); Q = r.choice([2, 5, 8]) * 1_000_000; size = r.choice([42000, 50000, 100000])
        h = rho * sS / sF; n = h * Q / size
        cov = rho * sS * sF; ind = cov / (sF * sF) * Q / size
        return C('mk_fmp_mvhedge', 'fmp3', f"Eine Airline will {de(Q,0)} Gallonen Kerosin absichern, mit Heizöl-Futures (Kontraktgröße {de(size,0)} Gallonen). Tagesvolatilität Kerosin {de(sS*100,1)} %, Futures {de(sF*100,1)} %, Korrelation {de(rho,2)}. Optimale Kontraktzahl (ungerundet)?",
                 n, [Q / size, rho * Q / size, sS / sF * Q / size], fx(2),
                 f"$h^*=\\rho\\,\\sigma_S/\\sigma_F={de(h,4)}$, $N^*=h^*Q_A/Q_F={de(h,4)}\\cdot{de(Q,0)}/{de(size,0)}={de(n,2)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_betahedge(r):
        P = r.choice([20, 50, 80]) * 1e6; b = r.choice([1.1, 1.2, 1.4]); bt = r.choice([0.5, 0.6, 0.8, 0]); Fp = r.choice([4000, 4500, 5000]); mult = r.choice([50, 250])
        n = (bt - b) * P / (Fp * mult); ind = float((F(bt) - F(b)) * F(P) / (F(Fp) * F(mult)))
        return C('mk_fmp_betahedge', 'fmp3', f"Aktienportfolio {de(P/1e6,0)} Mio. EUR mit Beta {de(b,1)}. Ziel-Beta {de(bt,1)}. Indexfutures notieren bei {de(Fp,0)} Punkten, Multiplikator {mult} EUR. Wie viele Kontrakte (negativ = Verkauf, ungerundet)?",
                 n, [-b * P / (Fp * mult), (b - bt) * P / (Fp * mult), (bt - b) * P / Fp], fx(2),
                 f"$N=(\\beta^*-\\beta)\\,P/(F\\cdot m)=({de(bt,1)}-{de(b,1)})\\cdot{de(P,0)}/({de(Fp,0)}\\cdot{mult})={de(n,2)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_basis(r):
        F1 = r.choice([80, 85, 90]); S2 = F1 + r.choice([-6, -4, 3, 5]); b2 = r.choice([-1.5, -0.8, 0.6, 1.2]); F2 = S2 - b2
        eff = S2 + (F1 - F2); ind = F1 + b2
        return C('mk_fmp_basis', 'fmp3', f"Ein Produzent verkauft im März Futures zu {de(F1,2)} USD, um seinen Juli-Verkauf abzusichern. Im Juli schließt er die Futures zu {de(F2,2)} USD und verkauft physisch zum Kassakurs {de(S2,2)} USD. Effektiv erzielter Preis?",
                 eff, [S2, F1, S2 - (F1 - F2)], fx(2),
                 f"Effektivpreis $=S_2+(F_1-F_2)=F_1+b_2$ mit Basis $b_2=S_2-F_2={de(b2,2)}$ → ${de(eff,2)}$ USD.", ind, 1e-9)

    @tpl()
    def mk_fmp_fwd_div(r):
        S = r.choice([40, 50, 75]); r_ = r.choice([3, 4, 5]) / 100; T = r.choice([0.5, 0.75, 1]); D = r.choice([0.5, 0.8, 1.0]); t1 = T / 3; t2 = 2 * T / 3
        Fw = (S - D * exp(-r_ * t1) - D * exp(-r_ * t2)) * exp(r_ * T)
        ind = S * exp(r_ * T) - D * exp(r_ * (T - t1)) - D * exp(r_ * (T - t2))
        return C('mk_fmp_fwd_div', 'fmp4', f"Aktie zu {S} EUR zahlt nach {de(t1*12,0)} und {de(t2*12,0)} Monaten je {de(D,2)} EUR Dividende. Stetiger Zins {pct(r_,0)}. Fairer Forward-Preis für {de(T*12,0)} Monate?",
                 Fw, [S * exp(r_ * T), (S - 2 * D) * exp(r_ * T), S * exp(r_ * T) - 2 * D * exp(-r_ * T)], fx(3),
                 f"$F_0=(S_0-PV(D))e^{{rT}}$, $PV(D)={de(D*exp(-r_*t1)+D*exp(-r_*t2),4)}$ → $F_0={de(Fw,3)}$ EUR.", ind, 1e-9)

    @tpl()
    def mk_fmp_fxfwd(r):
        S = r.choice([1.08, 1.10, 1.12]); rd = r.choice([4, 4.5, 5]) / 100; rf = r.choice([2, 2.5, 3]) / 100; T = r.choice([0.5, 1, 2])
        Fw = S * exp((rd - rf) * T); ind = S * exp(rd * T) / exp(rf * T)
        return C('mk_fmp_fxfwd', 'fmp4', f"EUR/USD-Kassakurs {de(S,4)} USD je EUR. Stetige Zinsen: USD {pct(rd,1)}, EUR {pct(rf,1)}. Fairer {de(T,1)}-Jahres-Terminkurs (USD je EUR)?",
                 Fw, [S * exp((rf - rd) * T), S * (1 + (rd - rf) * T) * 1.002, S * exp((rd + rf) * T)], fx(4),
                 f"Gedeckte Zinsparität: $F=S\\,e^{{(r_{{USD}}-r_{{EUR}})T}}={de(S,4)}\\cdot e^{{{de(rd-rf,3)}\\cdot{de(T,1)}}}={de(Fw,4)}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_fwdvalue(r):
        S = r.choice([95, 100, 105, 110]); K = r.choice([98, 100, 102]); r_ = r.choice([2, 3, 4]) / 100; T = r.choice([0.25, 0.5, 0.75])
        F0 = S * exp(r_ * T); v = (F0 - K) * exp(-r_ * T); ind = S - K * exp(-r_ * T)
        return C('mk_fmp_fwdvalue', 'fmp4', f"Long-Forward auf eine dividendenlose Aktie mit Lieferpreis {K} EUR und Restlaufzeit {de(T*12,0)} Monate. Kurs heute {S} EUR, stetiger Zins {pct(r_,0)}. Wert des Forwards heute?",
                 v, [S - K, F0 - K, K * exp(-r_ * T) - S], fx(3),
                 f"$f=(F_0-K)e^{{-rT}}=S_0-Ke^{{-rT}}={S}-{K}e^{{-{de(r_,2)}\\cdot{de(T,2)}}}={de(v,3)}$ EUR.", ind, 1e-9)

    @tpl()
    def mk_fmp_commodity(r):
        S = r.choice([1800, 1900, 2000]); U = r.choice([4, 6, 8]); r_ = r.choice([3, 4, 5]) / 100; T = 1; y = r.choice([0, 0.01, 0.015])
        Fw = (S + U * exp(-r_ * 0.5)) * exp((r_ - y) * T)
        ind = S * exp((r_ - y) * T) + U * exp(r_ * 0.5) * exp(-y * T)
        return C('mk_fmp_commodity', 'fmp4', f"Gold notiert bei {de(S,0)} USD/oz. Lagerkosten {U} USD/oz, zahlbar in 6 Monaten. Stetiger Zins {pct(r_,0)}, Convenience Yield {pct(y,1)}. Fairer 1-Jahres-Forward?",
                 Fw, [(S + U) * exp(r_ * T), S * exp(r_ * T), (S + U * exp(-r_ * 0.5)) * exp(r_ * T) if y else (S + U * exp(-r_ * 0.5)) * exp(r_ * T) + U], fx(2),
                 f"$F=(S+PV(U))e^{{(r-y)T}}$ mit $PV(U)={de(U*exp(-r_*0.5),4)}$ → ${de(Fw,2)}$ USD.", ind, 1e-7)

    @tpl()
    def mk_fmp_fwdrate(r):
        r1 = r.choice([3, 3.5, 4]) / 100; r2 = r1 + r.choice([0.5, 0.8, 1, -0.4]) / 100; t1 = r.choice([1, 2]); t2 = t1 + r.choice([1, 2])
        f = ((1 + r2) ** t2 / (1 + r1) ** t1) ** (1 / (t2 - t1)) - 1
        d1 = (1 + r1) ** -t1; d2 = (1 + r2) ** -t2; ind = (d1 / d2) ** (1 / (t2 - t1)) - 1
        return C('mk_fmp_fwdrate', 'fmp5', f"Kassazinsen (jährliche Verzinsung): {t1} Jahr(e) {pct(r1,1)}, {t2} Jahre {pct(r2,1)}. Implizierter Forward-Zins p. a. von Jahr {t1} bis {t2}?",
                 f, [(r2 * t2 - r1 * t1) / (t2 - t1) * 0.99, r2 - r1, (r1 + r2) / 2], fp(3),
                 f"$(1+f)^{{{t2-t1}}}=(1+r_{{{t2}}})^{{{t2}}}/(1+r_{{{t1}}})^{{{t1}}}$ → $f={de(f*100,3)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_fmp_fra(r):
        Nn = r.choice([10, 20, 50]) * 1e6; K = r.choice([3, 3.5, 4]) / 100; L = K + r.choice([-0.6, -0.3, 0.4, 0.75]) / 100; tau = r.choice([0.25, 0.5])
        pay = Nn * (L - K) * tau / (1 + L * tau); ind = float(F(Nn) * (F(L) - F(K)) * F(tau) / (1 + F(L) * F(tau)))
        return C('mk_fmp_fra', 'fmp5', f"FRA (Käufer = zahlt fest): Nominal {de(Nn/1e6,0)} Mio. EUR, FRA-Satz {pct(K,2)}, Periode {de(tau*12,0)} Monate. Der Referenzzins wird mit {pct(L,2)} festgestellt; Ausgleich zu Periodenbeginn (abgezinst). Zahlung an den Käufer (EUR, negativ = Käufer zahlt)?",
                 pay, [Nn * (L - K) * tau, Nn * (L - K), Nn * (L - K) * tau / (1 + K * tau)], fx(2),
                 f"$N(L-K)\\tau/(1+L\\tau)={de(Nn,0)}\\cdot({de(L*100,2)}-{de(K*100,2)})\\%\\cdot{de(tau,2)}/(1+{de(L,4)}\\cdot{de(tau,2)})={de(pay,2)}$ EUR.", ind, 1e-6)

    def curve(r, n):
        z = r.choice([0.025, 0.03, 0.035]); sl = r.choice([0.002, 0.003, 0.004])
        return [exp(-(z + sl * (i - 1)) * i) for i in range(1, n + 1)]

    @tpl()
    def mk_fmp_swapval(r):
        n = r.choice([3, 4]); D = curve(r, n); K = r.choice([3, 3.5, 4]) / 100; Nn = 100
        Bfix = sum(K * Nn * d for d in D) + Nn * D[-1]; Bfl = Nn; v = Bfix - Bfl
        # FRA-Ansatz: Forward-Raten aus Diskontfaktoren, jede Periode bewerten
        prev = 1.0; ind = 0.0
        for d in D: fwd = prev / d - 1; ind += (K - fwd) * Nn * d; prev = d
        return C('mk_fmp_swapval', 'fmp6', f"Receiver-Swap (erhält fest {pct(K,1)} jährlich, zahlt variabel, gerade gefixt), Nominal 100 Mio., Restlaufzeit {n} Jahre. Diskontfaktoren: {'; '.join(de(d,4) for d in D)}. Wert des Swaps (Mio.)?",
                 v, [-v, sum(K * Nn * d for d in D), Bfix - Nn * D[-1]], fx(3),
                 f"Bond-Ansatz: $B_{{fix}}=\\sum K N D_i+N D_n={de(Bfix,3)}$, $B_{{var}}=100$ (direkt nach Fixing) → Wert ${de(v,3)}$ Mio. Gegenprobe über FRAs mit $f_i=D_{{i-1}}/D_i-1$ liefert dasselbe.", ind, 1e-9)

    @tpl()
    def mk_fmp_parswap(r):
        n = r.choice([3, 4, 5]); D = curve(r, n)
        s = (1 - D[-1]) / sum(D)
        def val(K):
            prev = 1.0; v = 0.0
            for d in D: v += (K - (prev / d - 1)) * d; prev = d
            return v
        ind = bisect(val, -0.1, 0.3)
        return C('mk_fmp_parswap', 'fmp6', f"Diskontfaktoren für 1 bis {n} Jahre: {'; '.join(de(d,4) for d in D)}. Par-Swapsatz eines {n}-jährigen Swaps mit jährlichen Festzahlungen?",
                 s, [(1 - D[-1]) / n, -log(D[-1]) / n, (1 - D[-1]) / sum(D[:-1])], fp(3),
                 f"$s=\\frac{{1-D_n}}{{\\sum D_i}}=\\frac{{1-{de(D[-1],4)}}}{{{de(sum(D),4)}}}={de(s*100,3)}\\%$.", ind, 1e-9)

    @tpl()
    def mk_fmp_ccyswap(r):
        S = r.choice([1.10, 1.15]); rU = r.choice([0.04, 0.045]); rE = r.choice([0.02, 0.025]); cU = r.choice([0.05, 0.04]); cE = r.choice([0.03, 0.02]); NU = 110; NE = 100; n = 3
        BU = sum(cU * NU * exp(-rU * t) for t in range(1, n + 1)) + NU * exp(-rU * n)
        BE = sum(cE * NE * exp(-rE * t) for t in range(1, n + 1)) + NE * exp(-rE * n)
        v = BU - S * BE  # erhält USD, zahlt EUR, in Mio. USD
        ind = 0.0
        for t in range(1, n + 1):
            Ft = S * exp((rU - rE) * t); cfU = cU * NU + (NU if t == n else 0); cfE = cE * NE + (NE if t == n else 0)
            ind += (cfU - cfE * Ft) * exp(-rU * t)
        return C('mk_fmp_ccyswap', 'fmp6', f"Währungsswap, Restlaufzeit 3 Jahre: Sie erhalten {pct(cU,0)} p. a. auf 110 Mio. USD und zahlen {pct(cE,0)} p. a. auf 100 Mio. EUR (jährlich, Nominaltausch am Ende). Stetige Zinsen flach: USD {pct(rU,1)}, EUR {pct(rE,1)}. Kassakurs {de(S,2)} USD/EUR. Wert für Sie (Mio. USD)?",
                 v, [BU - BE, BU / S - BE, S * BE - BU], fx(3),
                 f"$B_{{USD}}={de(BU,3)}$ Mio. USD, $B_{{EUR}}={de(BE,3)}$ Mio. EUR. Wert $=B_{{USD}}-S\\cdot B_{{EUR}}={de(v,3)}$ Mio. USD. Gegenprobe mit Terminkursen $F_t=S e^{{(r_U-r_E)t}}$: identisch.", ind, 1e-7)

    @tpl()
    def mk_fmp_ctd(r):
        bonds = [(r.choice([118, 121, 125]), r.choice([1.05, 1.07, 1.09])), (r.choice([135, 140, 144]), r.choice([1.22, 1.25, 1.27])), (r.choice([99, 101, 104]), r.choice([0.88, 0.9, 0.93]))]
        Fq = round(min(p / cf for p, cf in bonds) - r.choice([0.4, 0.8, 1.5]), 2)
        costs = [p - Fq * cf for p, cf in bonds]; best = min(costs)
        if sorted(costs)[1] - best < 0.05: return False
        ind = sorted(p - cf * Fq for p, cf in bonds)[0]
        return C('mk_fmp_ctd', 'fmp6', f"Bund-Future, quotierter Preis {de(Fq,2)}. Lieferbare Anleihen (Kurs; Konvertierungsfaktor): A ({bonds[0][0]}; {de(bonds[0][1],2)}), B ({bonds[1][0]}; {de(bonds[1][1],2)}), C ({bonds[2][0]}; {de(bonds[2][1],2)}). Kosten der günstigsten Lieferung (Kurs − Futurepreis × KF)?",
                 best, [max(costs), sorted(costs)[1], min(p / cf for p, cf in bonds) - Fq], fx(3),
                 f"Lieferkosten: A {de(costs[0],3)}, B {de(costs[1],3)}, C {de(costs[2],3)}. Cheapest-to-Deliver ist die Anleihe mit den niedrigsten Kosten: ${de(best,3)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_cashrec(r):
        Fq = r.choice([108, 112, 118]); cf = r.choice([0.92, 1.04, 1.13]); c = r.choice([4, 5, 6]); days = r.choice([45, 60, 90, 120]); per = 182
        ai = c / 2 * days / per; cash = Fq * cf + ai; ind = float(F(Fq) * F(cf) + Fr(c, 2) * Fr(days, per))
        return C('mk_fmp_cashrec', 'fmp6', f"Treasury-Bond-Future: Abrechnungspreis {Fq}, Konvertierungsfaktor {de(cf,2)}. Gelieferte Anleihe: Kupon {c} % (halbjährlich), seit dem letzten Kupon {days} von {per} Tagen vergangen. Erhaltener Betrag je 100 Nominal?",
                 cash, [Fq * cf, Fq + ai, Fq * cf + c * days / per], fx(3),
                 f"Barpreis $=F\\cdot KF+\\text{{Stückzins}}={de(Fq*cf,3)}+{de(c/2,1)}\\cdot{days}/{per}={de(cash,3)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_convadj(r):
        q = r.choice([96.0, 96.5, 97.0]); s = r.choice([0.008, 0.01, 0.012]); t1 = r.choice([4, 5, 6]); t2 = t1 + 0.25
        fut = (100 - q) / 100; fwd = fut - 0.5 * s * s * t1 * t2
        ind = float((100 - F(q)) / 100 - Fr(1, 2) * F(s) ** 2 * F(t1) * F(t2))
        return C('mk_fmp_convadj', 'fmp6', f"3-Monats-Zinsfuture, Kurs {de(q,2)} (Laufzeitbeginn in {t1} Jahren). Zinsvolatilität (Ho-Lee) σ = {de(s,3)}. Konvexitätsbereinigter Forward-Zins (beide Sätze stetig behandelt)?",
                 fwd, [fut, fut + 0.5 * s * s * t1 * t2, fut - s * s * t1 * t2], fp(3),
                 f"Futures-Satz $={de(fut*100,2)}\\%$. Forward $=$ Futures $-\\tfrac12\\sigma^2t_1t_2={de(fut*100,2)}\\%-{de(0.5*s*s*t1*t2*100,3)}\\%={de(fwd*100,3)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_fmp_durhedge(r):
        P = r.choice([10, 20, 50]) * 1e6; Dp = r.choice([6.5, 7.2, 8.0]); Fp = r.choice([95000, 102000, 110000]); Df = r.choice([5.5, 6.2, 9.1])
        n = P * Dp / (Fp * Df); ind = float(F(P) * F(Dp) / (F(Fp) * F(Df)))
        return C('mk_fmp_durhedge', 'fmp6', f"Ein Anleiheportfolio von {de(P/1e6,0)} Mio. EUR hat eine Duration von {de(Dp,1)}. Ein Zinsfuture-Kontrakt kostet {de(Fp,0)} EUR, die Duration des CTD beträgt {de(Df,1)}. Wie viele Kontrakte verkauft man für eine vollständige Duration-Absicherung (ungerundet)?",
                 n, [P / Fp, P * Df / (Fp * Dp), P * Dp / Fp], fx(2),
                 f"$N=\\frac{{P\\,D_P}}{{F_C\\,D_F}}=\\frac{{{de(P,0)}\\cdot{de(Dp,1)}}}{{{de(Fp,0)}\\cdot{de(Df,1)}}}={de(n,2)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_bullspread(r):
        K1 = r.choice([90, 95, 100]); K2 = K1 + r.choice([10, 15]); c1 = r.choice([8, 9, 10]); c2 = r.choice([2, 3, 4]); ST = r.choice([K1 - 5, K1 + 4, K1 + 7, K2 + 5])
        prof = max(ST - K1, 0) - max(ST - K2, 0) - (c1 - c2)
        ind = (-(c1 - c2) if ST <= K1 else (ST - K1 - (c1 - c2) if ST < K2 else K2 - K1 - (c1 - c2)))
        return C('mk_fmp_bullspread', 'fmp7', f"Bull Spread: Long Call K = {K1} (Prämie {c1}), Short Call K = {K2} (Prämie {c2}). Gewinn/Verlust je Aktie bei Fälligkeit, wenn der Kurs {ST} beträgt?",
                 prof, [max(ST - K1, 0) - (c1 - c2) if ST > K2 else prof + (c1 - c2), max(ST - K1, 0) - max(ST - K2, 0), K2 - K1 - (c1 + c2)], fx(2),
                 f"Auszahlung $\\max(S-{K1},0)-\\max(S-{K2},0)={max(ST-K1,0)-max(ST-K2,0)}$, abzüglich Nettoprämie {c1 - c2} → ${de(prof,2)}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_butterfly(r):
        K2 = r.choice([50, 60, 100]); w = r.choice([5, 10]); K1, K3 = K2 - w, K2 + w; c1, c2, c3 = r.choice([(12, 6.5, 3), (11, 6, 2.5), (9.5, 5, 2)]); ST = K2 + r.choice([-7, -3, 0, 2, 4, 8])
        net = c1 - 2 * c2 + c3; prof = max(ST - K1, 0) - 2 * max(ST - K2, 0) + max(ST - K3, 0) - net
        ind = max(0, w - abs(ST - K2)) - net
        return C('mk_fmp_butterfly', 'fmp7', f"Butterfly aus Calls: Long K = {K1} (Prämie {de(c1,1)}), 2 × Short K = {K2} (je {de(c2,1)}), Long K = {K3} (Prämie {de(c3,1)}). Gewinn bei Fälligkeit, wenn S_T = {ST}?",
                 prof, [prof + net, -net, w - net], fx(2),
                 f"Auszahlung $=\\max(0,{w}-|S_T-{K2}|)={max(0, w - abs(ST - K2))}$, Nettoprämie ${de(net,1)}$ → ${de(prof,2)}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_pcp(r):
        S = r.choice([48, 50, 52]); K = r.choice([50, 55]); T = r.choice([0.25, 0.5]); r_ = r.choice([3, 4, 5]) / 100; c = r.choice([2.5, 3.2, 4.1]); D = r.choice([0, 0.8])
        p = c + K * exp(-r_ * T) - (S - D * exp(-r_ * T / 2))
        ind = c - S + D / exp(r_ * T / 2) + K / exp(r_ * T)
        return C('mk_fmp_pcp', 'fmp7', f"Europäischer Call (K = {K}, T = {de(T*12,0)} Monate) kostet {de(c,2)}. Aktie {S}, stetiger Zins {pct(r_,0)}{f', Dividende {de(D,2)} in {de(T*6,1)} Monaten' if D else ', keine Dividende'}. Arbitragefreier Preis des Puts gleicher Ausstattung?",
                 p, [c + K - S, c - K * exp(-r_ * T) + S, c + K * exp(-r_ * T) - S if D else c + K - S + 0.5], fx(3),
                 f"Put-Call-Parität: $p=c+Ke^{{-rT}}-(S_0-PV(D))={de(p,3)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_lowerbound(r):
        S = r.choice([52, 55, 60]); K = r.choice([45, 50]); T = r.choice([0.5, 1]); r_ = r.choice([4, 5, 6]) / 100; D = r.choice([0, 1, 1.5])
        lb = max(S - D * exp(-r_ * T / 2) - K * exp(-r_ * T), 0)
        ind = max(0.0, S - K / exp(r_ * T) - D / exp(r_ * T / 2))
        return C('mk_fmp_lowerbound', 'fmp7', f"Untergrenze für einen europäischen Call: S = {S}, K = {K}, T = {de(T,1)} Jahre, stetiger Zins {pct(r_,0)}{f', Dividende {de(D,1)} nach {de(T/2,2)} Jahren' if D else ''}. Wie hoch ist die Untergrenze?",
                 lb, [S - K, S - K * exp(-r_ * T), S - D - K] if D else [S - K, S - K * exp(-r_ * T) - 1, K * exp(-r_ * T) - S + 10], fx(3),
                 f"$c\\ge\\max(S_0-PV(D)-Ke^{{-rT}},0)={de(lb,3)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_collar(r):
        S0 = r.choice([100, 80]); Kp = S0 - r.choice([10, 5]); Kc = S0 + r.choice([10, 15]); p = r.choice([2.5, 3]); c = r.choice([2, 3.5]); ST = r.choice([S0 - 20, S0 - 3, S0 + 8, S0 + 25])
        pl = min(max(ST, Kp), Kc) - S0 - p + c
        ind = (Kp if ST < Kp else (Kc if ST > Kc else ST)) - S0 + (c - p)
        return C('mk_fmp_collar', 'fmp7', f"Collar: Aktie gekauft zu {S0}, Long Put K = {Kp} (Prämie {de(p,1)}), Short Call K = {Kc} (Prämie {de(c,1)}). Gesamtgewinn je Aktie bei S_T = {ST}?",
                 pl, [ST - S0 - p + c, ST - S0, min(max(ST, Kp), Kc) - S0], fx(2),
                 f"Der Wert ist zwischen {Kp} und {Kc} gekappt: $\\min(\\max(S_T,{Kp}),{Kc})-{S0}-{de(p,1)}+{de(c,1)}={de(pl,2)}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_straddle(r):
        K = r.choice([40, 50, 60]); c = r.choice([3, 4, 4.5]); p = r.choice([2.5, 3, 3.5]); ST = K + r.choice([-12, -5, 2, 6, 11])
        pl = abs(ST - K) - (c + p); ind = max(ST - K, 0) + max(K - ST, 0) - c - p
        return C('mk_fmp_straddle', 'fmp7', f"Long Straddle mit K = {K}: Call-Prämie {de(c,1)}, Put-Prämie {de(p,1)}. Gewinn bei S_T = {ST}?",
                 pl, [abs(ST - K) - c, abs(ST - K), (c + p) - abs(ST - K)], fx(2),
                 f"$|S_T-K|-(c+p)={abs(ST-K)}-{de(c+p,1)}={de(pl,2)}$. Break-even bei ${de(K-c-p,1)}$ und ${de(K+c+p,1)}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_asian(r):
        path = [r.choice([96, 98, 100, 102]) + r.choice([-4, 0, 3, 6]) * i / 2 for i in range(1, 5)]; K = r.choice([98, 100, 102])
        avg = sum(path) / 4; pay = max(avg - K, 0); ind = max(float(sum(F(x) for x in path) / 4 - K), 0.0)
        if pay == 0: return False
        return C('mk_fmp_asian', 'fmp8', f"Asiatischer Call (arithmetisches Mittel, Average-Price), K = {K}. Beobachtete Kurse an den 4 Mittelungsterminen: {'; '.join(de(x,1) for x in path)}. Auszahlung?",
                 pay, [max(path[-1] - K, 0) if max(path[-1] - K, 0) != pay else pay + 1, max(max(path) - K, 0), avg - min(path)], fx(3),
                 f"Mittel $={de(avg,3)}$, Auszahlung $\\max(\\bar S-K,0)={de(pay,3)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_lookback(r):
        path = [100] + [100 + r.choice([-8, -5, -2, 3, 6, 9]) for _ in range(4)]; ST = path[-1]
        pay = ST - min(path); ind = max(ST - x for x in path)
        if pay == 0: return False
        return C('mk_fmp_lookback', 'fmp8', f"Floating-Lookback-Call: Auszahlung $S_T-S_{{min}}$. Kursverlauf: {'; '.join(str(x) for x in path)} (letzter Wert = Fälligkeit). Auszahlung?",
                 pay, [max(path) - min(path), max(ST - 100, 0) if max(ST - 100, 0) != pay else pay + 2, max(path) - ST], fx(1),
                 f"$S_T-\\min S={ST}-{min(path)}={pay}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_binary(r):
        S = 100; K = r.choice([95, 105, 110]); r_ = r.choice([0.03, 0.04]); s = r.choice([0.2, 0.25, 0.3]); T = r.choice([0.5, 1]); Q = 10
        d2 = (log(S / K) + (r_ - s * s / 2) * T) / (s * sqrt(T)); v = Q * exp(-r_ * T) * N(d2)
        m = log(S) + (r_ - s * s / 2) * T; ind = Q * exp(-r_ * T) * simpson(phi, (log(K) - m) / (s * sqrt(T)), 10, 6000)
        return C('mk_fmp_binary', 'fmp8', f"Cash-or-Nothing-Call zahlt 10 EUR, wenn die Aktie bei Fälligkeit über {K} liegt. S = 100, σ = {pct(s,0)}, r = {pct(r_,0)} (stetig), T = {de(T,1)} Jahre, keine Dividende. Preis nach Black-Scholes?",
                 v, [Q * N(d2), Q * exp(-r_ * T) * N(d2 + s * sqrt(T)), Q * exp(-r_ * T) * (1 - N(d2))], fx(3),
                 f"$Q\\,e^{{-rT}}N(d_2)$ mit $d_2={de(d2,4)}$ → ${de(v,3)}$ EUR.", ind, 1e-7)

    @tpl()
    def mk_fmp_yconv(r):
        y = r.choice([4, 5, 6, 7]) / 100; m = r.choice([2, 4, 12])
        rc = m * log(1 + y / m); ind = bisect(lambda x: exp(x) - (1 + y / m) ** m, 0, 1)
        lab = {2: 'halbjährlicher', 4: 'vierteljährlicher', 12: 'monatlicher'}[m]
        return C('mk_fmp_yconv', 'fmp5', f"Ein Zins von {pct(y,0)} p. a. bei {lab} Verzinsung entspricht welchem stetigen Zinssatz?",
                 rc, [y, log(1 + y), y / m * 12 / 12 * (1 - y / 2)], fp(4),
                 f"$r_c=m\\ln(1+R_m/m)={m}\\ln(1+{de(y,2)}/{m})={de(rc*100,4)}\\%$.", ind, 1e-10)

    @tpl()
    def mk_fmp_hazard(r):
        s = r.choice([120, 150, 200, 250]) / 1e4; R = r.choice([0.3, 0.4]); T = r.choice([3, 5])
        lam = s / (1 - R); pdT = 1 - exp(-lam * T)
        surv = 1.0
        for _ in range(T * 1000): surv *= (1 - lam / 1000)
        ind = 1 - surv
        return C('mk_fmp_hazard', 'fmp9', f"Eine Unternehmensanleihe handelt {de(s*1e4,0)} bp über der risikolosen Kurve. Erwartete Recovery {pct(R,0)}. Kumulierte risikoneutrale Ausfallwahrscheinlichkeit über {T} Jahre (konstante Ausfallintensität)?",
                 pdT, [s * T, 1 - exp(-s * T), lam], fp(2),
                 f"$\\lambda\\approx s/(1-R)={de(lam*100,3)}\\%$. $PD_T=1-e^{{-\\lambda T}}={de(pdT*100,2)}\\%$.", ind, 2e-5)

    @tpl()
    def mk_fmp_mortgage(r):
        L = r.choice([300000, 400000, 250000]); y = r.choice([3.6, 4.2, 4.8, 5.4]) / 100; n = r.choice([20, 25, 30]) * 12; i = y / 12
        pmt = L * i / (1 - (1 + i) ** -n); princ1 = pmt - L * i
        def bal(p):
            b = L
            for _ in range(n): b = b * (1 + i) - p
            return b
        pm2 = bisect(bal, 0, L); ind = pm2 - L * i
        return C('mk_fmp_mortgage', 'fmp10', f"Annuitätendarlehen über {de(L,0)} EUR, {pct(y,1)} p. a. (monatliche Verzinsung), Laufzeit {n//12} Jahre, monatliche Raten. Tilgungsanteil der ersten Rate (EUR)?",
                 princ1, [pmt, L / n, L * i], fx(2),
                 f"Rate $=L\\,i/(1-(1+i)^{{-n}})={de(pmt,2)}$ mit $i={de(i*100,4)}\\%$. Zinsanteil ${de(L*i,2)}$ → Tilgung ${de(princ1,2)}$ EUR.", ind, 1e-5)

    @tpl()
    def mk_fmp_smm(r):
        psa = r.choice([100, 150, 200, 250]); m = r.choice([12, 20, 36]); bal = r.choice([100, 200]) * 1e6; sched = r.choice([0.3, 0.5]) * 1e6
        cpr = min(0.06, 0.002 * m) * psa / 100; smm = 1 - (1 - cpr) ** (1 / 12); prep = smm * (bal - sched)
        smm2 = bisect(lambda x: (1 - x) ** 12 - (1 - cpr), 0, 0.5); ind = smm2 * (bal - sched)
        return C('mk_fmp_smm', 'fmp10', f"MBS-Pool, Monat {m}, Prepayment-Annahme {psa} % PSA. Restsaldo {de(bal/1e6,0)} Mio., planmäßige Tilgung diesen Monat {de(sched/1e6,1)} Mio. Erwartete vorzeitige Tilgung (Mio.)?",
                 prep / 1e6, [cpr / 12 * (bal - sched) / 1e6, smm * bal / 1e6, cpr * (bal - sched) / 1e6], fx(4),
                 f"CPR $=\\min(6\\%,0{{,}}2\\%\\cdot{m})\\cdot{psa}\\%={de(cpr*100,2)}\\%$, SMM $=1-(1-CPR)^{{1/12}}={de(smm*100,4)}\\%$. Prepayment $=SMM\\cdot(\\text{{Saldo}}-\\text{{planm. Tilgung}})={de(prep/1e6,4)}$ Mio.", ind / 1e6, 1e-9)

    @tpl()
    def mk_fmp_cross(r):
        eu = r.choice([1.0820, 1.0950, 1.1040]); uj = r.choice([148.20, 151.60, 155.30])
        x = eu * uj; ind = float(F(eu) * F(uj))
        return C('mk_fmp_cross', 'fmp9', f"EUR/USD = {de(eu,4)} (USD je EUR), USD/JPY = {de(uj,2)} (JPY je USD). Kreuzkurs EUR/JPY (JPY je EUR)?",
                 x, [uj / eu, eu / uj * 1e4, uj], fx(2),
                 f"$\\text{{JPY/EUR}}=\\text{{USD/EUR}}\\cdot\\text{{JPY/USD}}={de(eu,4)}\\cdot{de(uj,2)}={de(x,2)}$.", ind, 1e-9)

    @tpl()
    def mk_fmp_combined(r):
        prem = r.choice([500, 800, 1000]); loss = prem * r.choice([0.62, 0.68, 0.74]); exp_ = prem * r.choice([0.27, 0.3, 0.33]); div = prem * r.choice([0, 0.02]); inv = prem * r.choice([0.05, 0.06, 0.08])
        cr = (loss + exp_ + div) / prem; opr = cr - inv / prem; ind = float((F(loss) + F(exp_) + F(div) - F(inv)) / F(prem))
        return C('mk_fmp_combined', 'fmp1', f"Ein Schadenversicherer: verdiente Prämien {prem} Mio., Schäden inkl. Regulierung {de(loss,0)} Mio., Kosten {de(exp_,0)} Mio., Dividenden an Versicherungsnehmer {de(div,0)} Mio., Kapitalanlageergebnis {de(inv,0)} Mio. Operating Ratio?",
                 opr, [cr, (loss + exp_) / prem, opr - div / prem if div else cr + inv / prem], fp(1),
                 f"Combined Ratio (nach Dividenden) $={de(cr*100,1)}\\%$; Operating Ratio = Combined Ratio − Kapitalanlagequote $={de(opr*100,1)}\\%$. Unter 100 % = profitabel.", ind, 1e-12)

    @tpl()
    def mk_fmp_margin(r):
        F0 = r.choice([60, 75, 80]); n = r.choice([5, 10]); size = 1000; IM = r.choice([5000, 6000]); MM = r.choice([3500, 4000, 4500])
        if MM >= IM: return False
        call = F0 + (IM - MM) / (n * size)  # Short-Position: Nachschuss bei Anstieg
        p = F0
        while (IM - (p - F0) * n * size) >= MM - 1e-12: p = round(p + 1e-4, 4)
        ind = p - 1e-4 if abs(p - 1e-4 - call) < abs(p - call) else p
        return C('mk_fmp_margin', 'fmp2', f"Short {n} Futures-Kontrakte zu {F0} USD (je {size} Einheiten). Initial Margin {de(IM,0)} USD und Maintenance Margin {de(MM,0)} USD für die Gesamtposition. Ab welchem Futurepreis kommt der erste Margin Call?",
                 call, [F0 - (IM - MM) / (n * size), F0 + IM / (n * size), F0 + (IM - MM) / size], fx(2),
                 f"Short verliert bei steigendem Preis. Margin Call, wenn Verlust $>IM-MM={IM-MM}$ USD: $F=F_0+(IM-MM)/(n\\cdot{size})={de(call,2)}$.", ind, 2e-4)

    @tpl()
    def mk_fmp_accrued(r):
        c = r.choice([4, 5, 6]); y = 2026; last = datetime.date(y, r.choice([1, 3]), 15); nxt = datetime.date(y, last.month + 6, 15); sett = last + datetime.timedelta(days=r.choice([40, 75, 100, 130]))
        act = (sett - last).days; per = (nxt - last).days; ai = c / 2 * act / per
        d30 = (sett.year - last.year) * 360 + (sett.month - last.month) * 30 + (min(sett.day, 30) - min(last.day, 30)); ai30 = c / 2 * d30 / 180
        diff = ai - ai30
        ind_act = sum(1 for k in range(per) if last + datetime.timedelta(days=k) < sett); ind = c / 2 * ind_act / per - ai30
        return C('mk_fmp_accrued', 'fmp9', f"Anleihe mit {c} % Kupon (halbjährlich, Kupontermine 15.{last.month:02d}. und 15.{nxt.month:02d}.), Valuta {sett.day:02d}.{sett.month:02d}.{y}. Um wie viel ist der Stückzins (je 100) nach Actual/Actual höher als nach 30/360 (negativ = niedriger)?",
                 diff, [ai, ai30, c * act / 365 - ai30], fx(4),
                 f"Act/Act: ${act}/{per}$ Tage → ${de(ai,4)}$. 30/360: ${d30}/180$ → ${de(ai30,4)}$. Differenz ${de(diff,4)}$.", ind, 1e-12)

    @tpl()
    def mk_fmp_nav(r):
        assets = r.choice([500, 820, 1250]); liab = r.choice([10, 20, 35]); sh = r.choice([20, 40, 50]); fee = r.choice([0.5, 0.75, 1.25]) / 100; ret = r.choice([6, 8, 10]) / 100
        nav0 = (assets - liab) / sh; nav1 = nav0 * (1 + ret) * (1 - fee); net = nav1 / nav0 - 1
        ind = float((1 + F(ret)) * (1 - F(fee)) - 1)
        return C('mk_fmp_nav', 'fmp1', f"Investmentfonds: Vermögen {assets} Mio., Verbindlichkeiten {liab} Mio., {sh} Mio. Anteile. Im Jahr erzielt das Portfolio brutto {pct(ret,0)}; am Jahresende wird eine Verwaltungsgebühr von {pct(fee,2)} des NAV belastet. NAV je Anteil am Jahresende?",
                 nav1, [assets / sh * (1 + ret) * (1 - fee), nav0 * (1 + ret - fee), nav0 * (1 + ret)], fx(3),
                 f"NAV$_0=({assets}-{liab})/{sh}={de(nav0,3)}$. NAV$_1={de(nav0,3)}\\cdot{de(1+ret,2)}\\cdot{de(1-fee,4)}={de(nav1,3)}$ (Nettorendite {de(net*100,3)} %).", nav0 * (1 + ind), 1e-9)

    for name, fn, n in T: produce(G, name, n, fn)
    return G
