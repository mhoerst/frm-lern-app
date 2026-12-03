from .core import *
import datetime as dt

def build(G):
    C = G.add
    def t_fwd(r):
        S = r.choice([50, 80, 100, 120]); rr = r.choice([2, 3, 4, 5]) / 100; T = r.choice([0.5, 1, 1.5, 2])
        v = S * exp(rr * T); n = 10**6; ind = S * (1 + rr / n) ** (n * T)
        return C('fmp_fwd', 'fmp4', f"Aktie ohne Dividenden, Kurs {S}, stetiger Zins {pct(rr,0)}, Laufzeit {de(T,1)} Jahre. Fairer Forward-Preis?",
                 v, [S * (1 + rr * T) * 1.0 + 0.3, S * exp(-rr * T), S * exp(rr)], fx(2), r"$F_0=S_0e^{rT}$.", ind, 5e-4)
    def t_fwdinc(r):
        S = r.choice([60, 90, 120]); rr = r.choice([3, 4, 5]) / 100; T = r.choice([1, 1.5]); I = r.choice([1, 2, 3]); t1 = 0.5
        v = (S - I * exp(-rr * t1)) * exp(rr * T); ind = S * exp(rr * T) - I * exp(rr * (T - t1))
        return C('fmp_fwdinc', 'fmp4', f"Aktie {S}, zahlt in 6 Monaten {I} Dividende. Zins (stetig) {pct(rr,0)}, Forward auf {de(T,1)} Jahre. Fairer Forward-Preis?",
                 v, [S * exp(rr * T), (S - I) * exp(rr * T) * 1.0 + 0.0001, S * exp(rr * T) + I], fx(2), r"$F_0=(S_0-PV(I))e^{rT}$.", ind, 1e-9)
    def t_fwdq(r):
        S = r.choice([1000, 2000, 4000]); rr = r.choice([3, 4, 5]) / 100; q = r.choice([1, 2, 3]) / 100; T = r.choice([0.25, 0.5, 1])
        v = S * exp((rr - q) * T); ind = S * exp(-q * T) * exp(rr * T)
        return C('fmp_fwdq', 'fmp4', f"Aktienindex bei {de(S,0)}, Dividendenrendite {pct(q,0)}, Zins {pct(rr,0)} (beide stetig). {de(T,2)}-Jahres-Future: fairer Preis?",
                 v, [S * exp((rr + q) * T), S * exp(rr * T), S * (1 + (rr - q))], fx(2), r"$F_0=S_0e^{(r-q)T}$.", ind, 1e-7)
    def t_fx(r):
        S = r.choice([1.05, 1.10, 1.25, 0.90]); rd = r.choice([3, 4, 5]) / 100; rf = r.choice([0.5, 1, 2]) / 100; T = r.choice([0.5, 1, 2])
        v = S * exp((rd - rf) * T); ind = S * exp(rd * T) / exp(rf * T)
        return C('fmp_fx', 'fmp4', f"Kassakurs {de(S,2)} (USD je EUR), USD-Zins {pct(rd,0)}, EUR-Zins {pct(rf,1)} (stetig). Fairer {de(T,1)}-Jahres-Terminkurs?",
                 v, [S * exp((rf - rd) * T), S * exp(rd * T), S * (1 + rd - rf) + 0.01], fx(4), r"$F_0=S_0e^{(r_{USD}-r_{EUR})T}$.", ind, 1e-9)
    def t_carry(r):
        S = r.choice([70, 90, 110]); rr = r.choice([3, 4, 5]) / 100; u = r.choice([1, 2, 3]) / 100; y = r.choice([0, 1, 2]) / 100; T = r.choice([0.5, 1])
        v = S * exp((rr + u - y) * T); n = 10**6; ind = S * (1 + (rr + u - y) / n) ** (n * T)
        return C('fmp_carry', 'fmp4', f"Rohstoff: Kassa {S}, Zins {pct(rr,0)}, Lagerkosten {pct(u,0)}, Convenience Yield {pct(y,0)} (alle p. a., stetig). {de(T,1)}-Jahres-Future?",
                 v, [S * exp((rr - u - y) * T), S * exp((rr + u + y) * T), S * exp(rr * T)], fx(2), r"$F_0=S_0e^{(r+u-y)T}$.", ind, 1e-3)
    def t_fvalue(r):
        S = r.choice([100, 120]); K = r.choice([95, 100, 105, 110]); rr = r.choice([3, 4, 5]) / 100; T = r.choice([0.5, 1])
        v = S - K * exp(-rr * T); ind = (S * exp(rr * T) - K) * exp(-rr * T)
        return C('fmp_fvalue', 'fmp3', f"Long-Forward auf eine dividendenlose Aktie mit Lieferpreis K = {K}, Restlaufzeit {de(T,1)} Jahre, Kurs {S}, Zins {pct(rr,0)}. Wert des Forwards heute?",
                 v, [S - K, (S - K) * exp(-rr * T), S * exp(rr * T) - K], fx(2), r"$f=S_0-Ke^{-rT}$.", ind, 1e-9)
    def t_cont(r):
        Rm = r.choice([4, 5, 6, 8]) / 100; m = r.choice([1, 2, 4, 12])
        v = m * log(1 + Rm / m)
        Rc = bisect(lambda x: exp(x) - (1 + Rm / m) ** m, 0.0, 0.5)  # exp(Rc)=(1+Rm/m)^m
        return C('fmp_cont', 'fmp5', f"Zinssatz {pct(Rm,0)} p. a. mit {'jährlicher' if m==1 else str(m)+'-maliger'} Verzinsung pro Jahr. Äquivalenter stetiger Zinssatz?",
                 v, [Rm, m * log(1 + Rm), exp(Rm) - 1], fp(3), r"$R_c=m\ln(1+R_m/m)$.", Rc, 1e-9)
    def t_fwdrate(r):
        t1, t2 = r.choice([(1, 2), (1, 3), (2, 3), (2, 5)]); R1 = r.choice([2, 3, 4]) / 100; R2 = R1 + r.choice([0.5, 1, 1.5]) / 100
        v = (R2 * t2 - R1 * t1) / (t2 - t1); ind = -log(exp(-R2 * t2) / exp(-R1 * t1)) / (t2 - t1)
        return C('fmp_fwdrate', 'fmp5', f"Stetige Nullkuponsätze: {t1}-Jahres {pct(R1,1)}, {t2}-Jahres {pct(R2,1)}. Implizite Forward-Rate zwischen Jahr {t1} und {t2}?",
                 v, [(R2 + R1) / 2, R2 - R1, (R2 * t2 - R1 * t1) / t2], fp(3), r"$f=\frac{R_2T_2-R_1T_1}{T_2-T_1}$.", ind, 1e-9)
    def t_fra(r):
        Rk = r.choice([3, 3.5, 4]) / 100; Rm = Rk + r.choice([-0.5, 0.5, 1]) / 100; tau = r.choice([0.25, 0.5]); Nn = r.choice([5, 10, 20]) * 1e6
        v = Nn * (Rm - Rk) * tau / (1 + Rm * tau); ind = Nn * (1 + Rm * tau) / (1 + Rm * tau) * 0 + (Nn * (1 + Rm * tau) - Nn * (1 + Rk * tau)) / (1 + Rm * tau)
        return C('fmp_fra', 'fmp5', f"Long-FRA (Zahler des Festsatzes) {pct(Rk,1)}, Nominal {de(Nn/1e6,0)} Mio. EUR, Periode {de(tau,2)} Jahre. Der Referenzsatz bei Fixing beträgt {pct(Rm,1)}. Zahlung zu Periodenbeginn (EUR)?",
                 v, [Nn * (Rm - Rk) * tau, Nn * (Rm - Rk), -v], fx(0), r"Diskontierter Zinsunterschied: $N(R_M-R_K)\tau/(1+R_M\tau)$.", ind, 1e-3)
    def t_fut(r):
        p0 = r.choice([96.5, 97.0, 98.2]); dp = r.choice([-0.25, -0.1, 0.15, 0.3]); k = r.choice([5, 10, 20])
        v = dp * 100 * 25 * k
        d_rate = -(dp) / 100  # Zinsänderung in Prozentpunkten/100 (Preis = 100 − Zins)
        ind = -d_rate * k * 1e6 * 0.25  # Long gewinnt bei Zinsrückgang: Nominal × Δ Zins × 3/12
        return C('fmp_fut', 'fmp6', f"{k} gekaufte 3-Monats-Zinsfutures (Nominal 1 Mio. je Kontrakt, 25 USD je Basispunkt). Der Future-Preis ändert sich von {de(p0,2)} auf {de(p0+dp,2)}. Ergebnis in USD?",
                 v, [-v, v * 4, dp * 100 * k * 100], fx(0), r"1 Basispunkt Preisänderung = 25 USD je Kontrakt; Long gewinnt bei steigendem Preis (fallendem Zins).", ind, 1e-6)
    def t_swap(r):
        n = r.choice([2, 3, 4]); rs = sorted(r.sample([2, 2.5, 3, 3.5, 4, 4.5, 5], n))
        P = [exp(-rs[i] / 100 * (i + 1)) for i in range(n)]
        v = (1 - P[-1]) / sum(P)
        val = lambda c: (1 - P[-1]) - c * sum(P); ind = bisect(val, 0, 0.5)
        return C('fmp_swap', 'fmp6', f"Jährliche Zahlungen, Nullkuponsätze (stetig) für 1…{n} Jahre: {', '.join(pct(x/100,1) for x in rs)}. Faire Swap-Rate (par) für {n} Jahre?",
                 v, [rs[-1] / 100, sum(rs) / n / 100, (1 - P[-1]) / n], fp(3), r"$c=\frac{1-P(0,T_n)}{\sum P(0,T_i)}$ (Annualität im Nenner).", ind, 1e-9)
    def t_swapv(r):
        N_ = 100.0; c = r.choice([3, 4, 5]) / 100; R = r.choice([2, 3, 4, 5]) / 100; fl = r.choice([3, 3.5, 4]) / 100
        P = lambda s: exp(-R * s); T = [0.5, 1.0, 1.5]
        Bfix = sum(N_ * c / 2 * P(x) for x in T) + N_ * P(1.5)
        Bfl = (N_ + N_ * fl / 2) * P(0.5)
        # Gegenprobe: Cashflows des Swaps einzeln (Fixed empfangen, Floating zahlen; Floater nach dem 1. Termin = Nominal)
        flows = [(0.5, N_ * c / 2 - N_ * fl / 2), (1.0, N_ * c / 2), (1.5, N_ * c / 2)]
        ind = sum(cf * P(t) for t, cf in flows) + (N_ * P(1.5) - N_ * P(0.5))
        return C('fmp_swapv', 'fmp6', f"Receive-Fixed-Swap, Nominal 100, Restlaufzeit 1,5 Jahre, halbjährliche Zahlung, Festsatz {pct(c,0)}. Die nächste variable Zahlung ist bereits zu {pct(fl,1)} p. a. fixiert. Flache stetige Zinskurve {pct(R,0)}. Wert für den Fixed-Empfänger? (Floater = Nominal + Kupon beim nächsten Termin)",
                 Bfix - Bfl, [Bfl - Bfix, Bfix - 100, 100 - Bfl], fx(3), r"Fixed-Empfänger: $V=B_{fix}-B_{fl}$.", ind, 1e-9)
    def t_bill(r):
        d = r.choice([3, 4, 5]) / 100; t = r.choice([90, 120, 180])
        P = 100 * (1 - d * t / 360); v = 365 * d / (360 - d * t); ind = (100 / P - 1) * 365 / t
        return C('fmp_bill', 'fmp6', f"T-Bill mit {t} Tagen Restlaufzeit, Diskontrate (Bank Discount Yield) {pct(d,0)}. Bond-Equivalent-Yield (365 Tage)?",
                 v, [d, d * 365 / 360, (100 / P - 1) * 360 / t], fp(3), r"Preis $=100(1-dt/360)$; $BEY=(100/P-1)\cdot365/t$.", ind, 1e-9)
    def t_accr(r):
        c = r.choice([4, 5, 6]); d0 = dt.date(2026, 3, 15); d1 = dt.date(2026, 9, 15); s = dt.date(2026, r.choice([5, 6, 7]), r.choice([1, 10, 20]))
        num = (s - d0).days; den = (d1 - d0).days; v = c / 2 * num / den
        ind = c / 2 * (s - d0).days / (d1 - d0).days
        ind = (c / 2) * (dt.date.toordinal(s) - dt.date.toordinal(d0)) / (dt.date.toordinal(d1) - dt.date.toordinal(d0))
        return C('fmp_accr', 'fmp9', f"Anleihe mit {c} % Kupon, halbjährlich; letzter Kupon am 15.03.2026, nächster am 15.09.2026 (Act/Act). Aufgelaufene Zinsen (je 100 Nominal) am {s.strftime('%d.%m.%Y')}?",
                 v, [c / 2, c * num / 365, c / 2 * num / 180], fx(3), rf"$\frac{{c}}{{2}}\cdot\frac{{{num}}}{{{den}}}$ (tatsächliche Tage).", ind, 1e-9)
    def t_pcp(r):
        S = r.choice([40, 50, 100]); K = S + r.choice([-5, 0, 5]); rr = r.choice([3, 4, 5]) / 100; T = r.choice([0.5, 1]); s = r.choice([0.2, 0.3])
        c = bsm_call(S, K, rr, s, T); c = round(c, 2)
        v = c + K * exp(-rr * T) - S
        sig = bisect(lambda x: bsm_call(S, K, rr, x, T) - c, 0.01, 2.0); ind = bsm_put(S, K, rr, sig, T)
        return C('fmp_pcp', 'fmp7', f"Europäischer Call (K = {K}, T = {de(T,1)}) kostet {de(c,2)}; Kurs {S}, Zins {pct(rr,0)} stetig, keine Dividenden. Preis des Puts mit gleichem K und T?",
                 v, [c + K - S, c - S + K * exp(rr * T), c + S - K * exp(-rr * T)], fx(2), r"$p=c+Ke^{-rT}-S_0$.", ind, 6e-3)
    def t_bull(r):
        K1 = r.choice([90, 100]); K2 = K1 + r.choice([10, 20]); c1 = r.choice([8, 10, 12]); c2 = r.choice([2, 3, 4]); ST = r.choice([85, 95, 105, 115, 125, 135])
        v = max(ST - K1, 0) - max(ST - K2, 0) - (c1 - c2)
        ind = (max(ST - K1, 0) - c1) + (-(max(ST - K2, 0)) + c2)
        return C('fmp_bull', 'fmp7', f"Bull Call Spread: Long Call K = {K1} (Prämie {c1}), Short Call K = {K2} (Prämie {c2}). Gewinn/Verlust pro Aktie bei S_T = {ST}?",
                 v, [max(ST - K1, 0) - c1, max(ST - K1, 0) - max(ST - K2, 0), -v], fx(0), r"Payoffs beider Beine addieren, Nettoprämie abziehen.", ind, 1e-9)
    def t_strad(r):
        K = r.choice([50, 80, 100]); c = r.choice([4, 5, 6]); p = r.choice([3, 4, 5])
        v = K + c + p; grid = [K + c + p + d for d in [i * 0.01 for i in range(-300, 301)]]
        prof = lambda S: abs(S - K) - (c + p)
        ind = min(g for g in [K + x * 0.01 for x in range(0, 4000)] if prof(g) >= -1e-9)
        return C('fmp_strad', 'fmp7', f"Long Straddle (Call und Put, K = {K}) mit Prämien {c} und {p}. Oberer Break-even-Kurs?",
                 v, [K + c, K + p, K + (c + p) / 2], fx(2), r"$K+c+p$ (unten $K-c-p$).", ind, 0.011)
    def t_pprot(r):
        S = r.choice([100, 50]); K = S - r.choice([5, 10]); p = r.choice([2, 3, 4])
        v = -(S + p - K); ind = min(max(K - x * 0.5, 0) + x * 0.5 - S - p for x in range(0, 2000)) * 1
        ind = min((max(K - s, 0) + s) - (S + p) for s in [i * 0.5 for i in range(0, 600)])
        return C('fmp_pprot', 'fmp7', f"Protective Put: Aktie zu {S} gekauft, Put mit K = {K} für {p}. Maximaler Verlust je Aktie bis Verfall?",
                 v, [-p, -(S - K), -S], fx(0), r"Untergrenze: $K-(S_0+p)$.", ind, 1e-9)
    def t_futh(r):
        P = r.choice([20, 50]) * 1e6; b = r.choice([0.8, 1.2, 1.4]); tb = r.choice([0, 0.5, 1.0]); A = r.choice([200, 250, 300]) * 1e3
        if tb == b: return False
        v = (tb - b) * P / A
        f = lambda n: P * b * 0.01 + n * A * 0.01 - P * tb * 0.01; ind = bisect(f, -5000, 5000) if f(-5000) * f(5000) < 0 else v
        return C('fmp_futh', 'fmp3', f"Aktienportfolio {de(P/1e6,0)} Mio. EUR, Beta {de(b,1)}. Zielbeta {de(tb,1)}. Futures-Kontraktwert {de(A/1e3,0)} Tsd. EUR (Beta 1). Anzahl Kontrakte (negativ = verkaufen)?",
                 v, [-v, (tb - b) * P / A * b, tb * P / A], fx(1), r"$N=(\beta^*-\beta)\,P/A$.", ind, 1e-4)
    def t_basis(r):
        S1 = r.choice([100, 110]); F1 = S1 + r.choice([2, 3]); S2 = S1 + r.choice([-8, -4, 5, 9]); F2 = S2 + r.choice([0.5, 1, 1.5])
        v = S2 + F1 - F2; ind = S2 + (F1 - F2)
        cf = S2 + (F1 - F2)
        return C('fmp_basis', 'fmp3', f"Short-Hedge: Heute Spot {S1}, Future {F1}. Bei Auflösung Spot {S2}, Future {F2}. Effektiv realisierter Verkaufspreis?",
                 v, [S2, F1, S2 + F2 - F1], fx(2), r"$S_2+F_1-F_2=F_1+b_2$.", cf, 1e-9)
    def t_margin(r):
        im = r.choice([4000, 5000]); mm = im * 0.75; ch = [r.choice([-60, -40, 20, -30, 50]) for _ in range(3)]; size = 50; n = 2
        bal = im * n; cum = 0
        for x in ch: cum += x * size * n
        v = (bal + cum)
        v = v if v >= mm * n else v
        ind = sum([bal] + [x * size * n for x in ch])
        return C('fmp_margin', 'fmp2', f"Long-Futures, {n} Kontrakte à {size} Einheiten, Einschuss {de(im,0)} EUR je Kontrakt. Preisänderungen an drei Tagen: {', '.join(('+' if x>0 else '')+str(x) for x in ch)}. Margin-Kontostand nach Tag 3 (ohne Auffüllen/Entnahme)?",
                 v, [bal - cum, bal + cum / size, bal + sum(ch)], fx(0), r"Tägliche Abrechnung: Konto $=$ Einschuss $+\sum \Delta F\cdot$ Größe $\cdot N$.", ind, 1e-9)
    def t_cross(r):
        a = r.choice([1.05, 1.10, 1.18]); b = r.choice([1.20, 1.28, 1.35]); v = a / b; ind = 1 / (b / a)
        return C('fmp_cross', 'fmp9', f"EUR/USD = {de(a,2)} (USD je EUR), GBP/USD = {de(b,2)} (USD je GBP). Wie viele GBP kostet 1 EUR (Kreuzkurs EUR/GBP)?",
                 v, [b / a, a * b, 1 - (b - a)], fx(4), r"EUR/GBP $=\frac{EUR/USD}{GBP/USD}$.", ind, 1e-12)
    def t_smm(r):
        cpr = r.choice([6, 8, 10, 12, 15, 20]) / 100; v = 1 - (1 - cpr) ** (1 / 12)
        ind = bisect(lambda s: (1 - s) ** 12 - (1 - cpr), 0, 0.5)
        return C('fmp_smm', 'fmp10', f"Ein Hypothekenpool hat eine CPR von {pct(cpr,0)}. Wie hoch ist die monatliche Prepayment-Rate (SMM)?",
                 v, [cpr / 12, 1 - (1 - cpr) ** 12, cpr * 12], fp(3), r"$SMM=1-(1-CPR)^{1/12}$.", ind, 1e-9)
    def t_psa(r):
        psa = r.choice([100, 150, 200, 300]); mth = r.choice([6, 12, 18, 24, 36]); v = 0.06 * min(mth, 30) / 30 * psa / 100
        ind = 0.06 * psa / 100 * (mth / 30 if mth < 30 else 1)
        return C('fmp_psa', 'fmp10', f"{psa} % PSA: CPR im {mth}. Monat?",
                 v, [0.06 * psa / 100 * mth / 30, 0.06, 0.002 * mth], fp(2), r"100 % PSA: CPR steigt 0,2 %-Punkte pro Monat bis 6 % ab Monat 30; skaliert mit PSA/100.", ind, 1e-12)
    def t_mort(r):
        L = r.choice([200, 300, 400]) * 1e3; rate = r.choice([3, 4, 5, 6]) / 100; yrs = r.choice([15, 20, 30]); i = rate / 12; n = yrs * 12
        v = L * i / (1 - (1 + i) ** -n)
        def endbal(pm):
            b = L
            for _ in range(n): b = b * (1 + i) - pm
            return b
        ind = bisect(endbal, 1, L)
        return C('fmp_mort', 'fmp10', f"Annuitätendarlehen {de(L,0)} EUR, {pct(rate,0)} p. a. nominal (monatlich verzinst), {yrs} Jahre. Monatsrate?",
                 v, [L * rate / 12 + L / n, L / n, L * i / (1 - (1 + rate) ** -yrs) / 12], fx(2), r"$A=L\,i/(1-(1+i)^{-n})$, $i=r/12$.", ind, 5e-3)
    def t_bal(r):
        L = 300e3; rate = r.choice([4, 5, 6]) / 100; n = 360; k = r.choice([60, 120, 180]); i = rate / 12; pm = L * i / (1 - (1 + i) ** -n)
        v = L * ((1 + i) ** n - (1 + i) ** k) / ((1 + i) ** n - 1); b = L
        for _ in range(k): b = b * (1 + i) - pm
        return C('fmp_bal', 'fmp10', f"30-jähriges Darlehen über 300.000 EUR, {pct(rate,0)} p. a. nominal, monatliche Annuität. Restschuld nach {k} Zahlungen?",
                 v, [L * (1 - k / n), L - pm * k, L * (1 - k / n) * 1.12], fx(0), r"$B_k=L\frac{(1+i)^n-(1+i)^k}{(1+i)^n-1}$.", b, 1e-3)
    def t_asian(r):
        path = [r.choice([95, 100, 105, 110, 90, 120]) for _ in range(4)]; K = r.choice([95, 100, 102])
        v = max(sum(path) / 4 - K, 0); ind = max(__import__('statistics').mean(path) - K, 0)
        if v == 0: return False
        return C('fmp_asian', 'fmp8', f"Asiatischer Call (arithmetischer Durchschnitt) mit K = {K}. Beobachtete Kurse: {', '.join(map(str,path))}. Auszahlung?",
                 v, [max(path[-1] - K, 0), max(max(path) - K, 0), max(min(path) - K, 0) + 1], fx(2), r"$\max(\bar S-K,0)$.", ind, 1e-9)
    def t_lookb(r):
        path = [r.choice([88, 95, 100, 105, 112, 120]) for _ in range(5)]
        v = max(path) - path[-1]
        if v == 0: return False
        ind = max(path) - path[-1]
        return C('fmp_lookb', 'fmp8', f"Floating-Strike-Lookback-Put (Auszahlung: Höchstkurs − Schlusskurs). Kurse: {', '.join(map(str,path))}. Auszahlung?",
                 v, [path[-1] - min(path), max(path) - min(path), max(path[0] - path[-1], 0) + 1], fx(0), r"$\max_t S_t-S_T$.", ind, 1e-9)
    def t_bound(r):
        S = r.choice([50, 80]); K = r.choice([45, 50, 60]); rr = r.choice([3, 4, 5]) / 100; T = r.choice([1, 2]); D = r.choice([0, 1, 2])
        v = max(S - D * exp(-rr * 0.5) - K * exp(-rr * T), 0); ind = max([0, (S - D * exp(-rr * 0.5)) - K * exp(-rr * T)])
        return C('fmp_bound', 'fmp7', f"Untere Schranke eines europäischen Calls: S = {S}, K = {K}, T = {T} Jahre, Zins {pct(rr,0)} stetig, Dividende {D} in 6 Monaten. Wert?",
                 v, [max(S - K, 0), S - K * exp(-rr * T), S - D - K * exp(-rr * T)], fx(2), r"$\max(S-PV(D)-Ke^{-rT},0)$.", ind, 1e-9)

    for n, f in [(3, t_fwd), (3, t_fwdinc), (3, t_fwdq), (4, t_fx), (3, t_carry), (3, t_fvalue), (4, t_cont), (4, t_fwdrate), (4, t_fra), (4, t_fut), (4, t_swap), (4, t_swapv), (3, t_bill),
                 (3, t_accr), (4, t_pcp), (4, t_bull), (3, t_strad), (3, t_pprot), (4, t_futh), (3, t_basis), (3, t_margin), (3, t_cross), (3, t_smm), (3, t_psa), (4, t_mort), (3, t_bal), (3, t_asian), (2, t_lookb), (3, t_bound)]:
        run(G, f.__name__, max(1, round(n * 1.25)), f, tries=250)
