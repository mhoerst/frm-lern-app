from .core import *
import heapq

def price(cf, y, m=1):  # cf: list of (t, amount)
    return sum(a / (1 + y / m) ** (t * m) for t, a in cf)
def bond(c, T, y, m=2, face=100):
    n = int(T * m); return [((i + 1) / m, c / m * face / 100 + (face if i + 1 == n else 0)) for i in range(n)]

def build(G):
    C = G.add
    def t_var1(r):
        V = r.choice([10, 25, 50, 100]); s = r.choice([0.8, 1.0, 1.5, 2.0]) / 100; c = r.choice([0.95, 0.99]); h = r.choice([1, 5, 10])
        v = Ninv(c) * s * sqrt(h) * V
        x = bisect(lambda z: N(z) - c, 0, 6); ind = x * s * sqrt(h) * V
        return C('vrm_var1', 'vrm2', f"Portfolio {de(V,0)} Mio. EUR, Tagesvolatilität {de(s*100,1)} %, μ = 0, Normalverteilung. {h}-Tages-VaR zum Niveau {pct(c,0)} (in Mio. EUR)?",
                 v, [Ninv(c) * s * h * V, Ninv(c) * s * V, Ninv(0.5 + c / 2) * s * sqrt(h) * V], fx(3), r"$VaR=z_c\,\sigma\sqrt h\,V$.", ind, 1e-7)
    def t_var2(r):
        w = [r.choice([20, 30, 40, 50]) for _ in range(2)]; s = [r.choice([1, 1.5, 2]) / 100 for _ in range(2)]; rho = r.choice([-0.3, 0, 0.5, 0.9]); c = 0.99
        v = Ninv(c) * sqrt((w[0] * s[0]) ** 2 + (w[1] * s[1]) ** 2 + 2 * rho * w[0] * w[1] * s[0] * s[1])
        S = [[s[0] ** 2, rho * s[0] * s[1]], [rho * s[0] * s[1], s[1] ** 2]]
        ind = Ninv(c) * sqrt(sum(w[i] * S[i][j] * w[j] for i in range(2) for j in range(2)))
        return C('vrm_var2', 'vrm2', f"Zwei Positionen: {w[0]} und {w[1]} Mio. EUR, Tagesvolatilitäten {de(s[0]*100,1)} % und {de(s[1]*100,1)} %, Korrelation {de(rho,1)}. 1-Tages-VaR 99 % (Delta-Normal, in Mio. EUR)?",
                 v, [Ninv(c) * (w[0] * s[0] + w[1] * s[1]), Ninv(c) * sqrt((w[0] * s[0]) ** 2 + (w[1] * s[1]) ** 2), Ninv(c) * sqrt((w[0] * s[0]) ** 2 + (w[1] * s[1]) ** 2 + 2 * rho * w[0] * w[1] * s[0] * s[1]) * 0.8], fx(3), r"$VaR=z\sqrt{w'\Sigma w}$.", ind, 1e-9)
    def t_es(r):
        V = r.choice([10, 20, 40]); s = r.choice([1, 1.5, 2]) / 100; c = r.choice([0.975, 0.99])
        z = Ninv(c); v = phi(z) / (1 - c) * s * V
        ind = simpson(lambda u: u * phi(u), z, 9, 4000) / (1 - c) * s * V
        return C('vrm_es', 'vrm1', f"Verluste normalverteilt (μ = 0), Tagesvolatilität {de(s*100,1)} %, Position {V} Mio. EUR. {pct(c,1)}-Expected-Shortfall (1 Tag, Mio. EUR)?",
                 v, [z * s * V, phi(z) * s * V, phi(z) / c * s * V], fx(3), r"$ES=\sigma\,\varphi(z_c)/(1-c)$.", ind, 1e-6)
    def t_hist(r):
        k = r.choice([2, 3, 5]); n = k * 100 // 1 if False else r.choice([200, 300, 500]); c = 1 - k / n
        losses = [round(r.uniform(0.1, 3.0), 2) for _ in range(n)]; losses.sort(reverse=True)
        v = losses[k]
        ind = heapq.nlargest(k + 1, losses)[-1]
        return C('vrm_hist', 'vrm2', f"Historische Simulation mit {n} Tagesverlusten. Konvention: Beim {pct(c,2)}-VaR liegen genau {k} Verluste über dem VaR. Die größten Verluste (in Mio.): {', '.join(de(x,2) for x in losses[:k+2])} … Wie hoch ist der VaR?",
                 v, [losses[k - 1], losses[k + 1], sum(losses[:k]) / k], fx(2), r"Der VaR ist der $(k+1)$-größte Verlust, wenn $k$ Verluste darüber liegen.", ind, 1e-9)
    def t_hes(r):
        k = r.choice([3, 4, 5]); losses = sorted([round(r.uniform(1, 5), 1) for _ in range(k)], reverse=True)
        n = k * r.choice([20, 40]); c = 1 - k / n
        return C('vrm_hes', 'vrm1', f"Von {n} historischen Tagesverlusten sind die {k} größten (Mio.): {', '.join(de(x,1) for x in losses)}. Expected Shortfall zum Niveau {pct(c,1)} (Mittel der Verluste jenseits des VaR)?",
                 sum(losses) / k, [min(losses), max(losses), sum(losses) / (k + 1)], fx(2), r"Durchschnitt der $k$ Verluste im Tail.", sum(sorted(losses)[::-1][:k]) / k if False else float(__import__('fractions').Fraction(round(sum(losses) * 10), 10 * k)), 1e-9)
    def t_ewmavol(r):
        lam = 0.94; s0 = r.choice([1.0, 1.3, 2.0]); x = r.choice([-3, -2, 1, 2.5, 4])
        v = sqrt(lam * s0 * s0 + (1 - lam) * x * x)
        w = [(1 - lam) * lam ** i for i in range(300)]; ind = sqrt(lam * s0 * s0 + w[0] * x * x)
        return C('vrm_ewma', 'vrm3', f"RiskMetrics-EWMA (λ = 0,94). Volatilität gestern {de(s0,1)} %, heutige Rendite {de(x,1)} %. Neue Volatilitätsschätzung (in %)?",
                 v, [sqrt(lam * s0 * s0), abs(x), sqrt((1 - lam) * s0 * s0 + lam * x * x)], fx(3), r"$\sigma_t^2=0{,}94\,\sigma_{t-1}^2+0{,}06\,r_t^2$.", ind, 1e-9)
    def t_btest(r):
        n = r.choice([250, 500]); c = r.choice([0.95, 0.99]); k = r.choice([3, 5, 8, 10]) if c == 0.99 else r.choice([18, 22])
        p = 1 - c; v = 1 - sum(comb(n, i) * p**i * (1 - p)**(n - i) for i in range(k))
        dp = [1.0] + [0.0] * n
        for _ in range(n): dp = [dp[i] * (1 - p) + (dp[i - 1] * p if i else 0) for i in range(n + 1)]
        return C('vrm_btest', 'vrm3', f"Backtest: {n} Tage, {pct(c,0)}-VaR (Ausnahme-Wahrscheinlichkeit {pct(1-c,0)} je Tag, unabhängig). Wahrscheinlichkeit für mindestens {k} Ausnahmen, wenn das Modell korrekt ist?",
                 v, [1 - dp[k], p * n / k, comb(n, k) * p**k * (1 - p)**(n - k) * 1.0], fp(2), r"Binomial: $P(X\ge k)=1-\sum_{i<k}\binom ni p^i(1-p)^{n-i}$.", sum(dp[k:]), 1e-9)
    def t_bprice(r):
        c = r.choice([3, 4, 5, 6]); T = r.choice([3, 5, 10]); y = r.choice([2, 3, 4, 5, 6]) / 100
        a = c / 2; n = 2 * T; i = y / 2; v = a * (1 - (1 + i) ** -n) / i + 100 * (1 + i) ** -n
        ind = price(bond(c, T, y), y, 2)
        return C('vrm_bprice', 'vrm4', f"Anleihe: {c} % Kupon halbjährlich, Restlaufzeit {T} Jahre, Nominal 100, Rendite {pct(y,0)} p. a. (halbjährlich gerechnet). Preis?",
                 v, [100 - (y * 100 - c) * 0 + c * T / 10, 100 * (1 + (c / 100 - y) * T), a * n + 100], fx(3), r"Barwert der Kupons plus Barwert des Nominals bei $y/2$ pro Periode.", ind, 1e-9)
    def t_ytm(r):
        c = r.choice([4, 5, 6]); T = r.choice([2, 3, 5]); y0 = r.choice([3, 4.5, 6.5, 7]) / 100
        P = round(price(bond(c, T, y0), y0, 2), 2); cf = bond(c, T, 0)
        v = bisect(lambda y: price(cf, y, 2) - P, 0.0001, 0.5)
        y = 0.05
        for _ in range(60):
            f = price(cf, y, 2) - P; h = 1e-6; d = (price(cf, y + h, 2) - price(cf, y - h, 2)) / (2 * h); y -= f / d
        return C('vrm_ytm', 'vrm4', f"Anleihe mit {c} % Kupon (halbjährlich), {T} Jahre Restlaufzeit, Preis {de(P,2)} (Nominal 100). Rendite p. a. (halbjährlich gerechnet, auf Basis der Bond-Formel)?",
                 v, [c / 100, (c + (100 - P) / T) / ((100 + P) / 2) * 1.0, c / P], fp(2), r"Gleichung $P=\sum CF_i/(1+y/2)^i$ numerisch lösen.", y, 5e-5)
    def t_dur(r):
        c = r.choice([2, 4, 6]); T = r.choice([3, 5, 7]); y = r.choice([3, 4, 5]) / 100; cf = bond(c, T, y); P = price(cf, y, 2)
        v = sum(t * a / (1 + y / 2) ** (2 * t) for t, a in cf) / P
        h = 1e-6; ind = -(price(cf, y + h, 2) - price(cf, y - h, 2)) / (2 * h) / P * (1 + y / 2)
        return C('vrm_dur', 'vrm5', f"Anleihe {c} % Kupon (halbjährlich), {T} Jahre, Rendite {pct(y,0)}. Macaulay-Duration in Jahren?",
                 v, [float(T), v / (1 + y / 2), T * (1 - c / 100)], fx(3), r"$D_{Mac}=\sum t\,PV(CF_t)/P$.", ind, 1e-5)
    def t_dv01(r):
        c = r.choice([3, 5]); T = r.choice([5, 10, 30]); y = r.choice([3, 4, 5]) / 100; cf = bond(c, T, y); P = price(cf, y, 2)
        Dm = sum(t * a / (1 + y / 2) ** (2 * t) for t, a in cf) / P / (1 + y / 2); N_ = r.choice([10, 50]) * 1e6
        v = Dm * P / 100 * 0.0001 * N_
        ind = (price(cf, y - 0.00005, 2) - price(cf, y + 0.00005, 2)) / 100 * N_
        return C('vrm_dv01', 'vrm5', f"Nominal {de(N_/1e6,0)} Mio. EUR, {c} %-Kupon (halbjährlich), {T} Jahre, Rendite {pct(y,0)}. DV01 der Position (EUR je Basispunkt)?",
                 v, [Dm * P / 100 * 0.01 * N_, Dm * N_ * 0.0001, Dm * P * 0.0001 * N_], fx(0), r"$DV01=D_{mod}\cdot P\cdot 0{,}0001$ (hier auf das Nominal skaliert).", ind, N_ * 1e-6 * 1.5)
    def t_dc(r):
        c = r.choice([3, 4, 5]); T = r.choice([5, 10]); y = r.choice([3, 4, 5]) / 100; dy = r.choice([-0.01, 0.005, 0.01]); cf = bond(c, T, y); P = price(cf, y, 2)
        Dm = sum(t * a / (1 + y / 2) ** (2 * t) for t, a in cf) / P / (1 + y / 2)
        Cv = sum(t * (t + 0.5) * a / (1 + y / 2) ** (2 * t + 2) for t, a in cf) / P
        v = P * (-Dm * dy + 0.5 * Cv * dy * dy)
        h = 1e-4; d1 = (price(cf, y + h, 2) - price(cf, y - h, 2)) / (2 * h); d2 = (price(cf, y + h, 2) - 2 * P + price(cf, y - h, 2)) / h**2
        ind = d1 * dy + 0.5 * d2 * dy * dy
        return C('vrm_dc', 'vrm5', f"{c} %-Anleihe (halbjährlich), {T} Jahre, Rendite {pct(y,0)}. Preisänderung (je 100 Nominal) nach Duration-Konvexitäts-Näherung bei einer Renditeänderung um {de(dy*100,2)} Prozentpunkte?",
                 v, [-P * Dm * dy, P * (-Dm * dy - 0.5 * Cv * dy * dy), price(cf, y + dy, 2) - P + 0.5], fx(3), r"$\Delta P\approx P(-D_{mod}\Delta y+\tfrac12 C\,\Delta y^2)$.", ind, 2e-4)
    def t_boot(r):
        p1 = r.choice([1, 2, 3]) / 100; p2 = p1 + r.choice([0.5, 1, 1.5]) / 100
        v = ((1 + p2 / 1) / (1 - p2 * (1 / (1 + p1)))) ** 0.5 - 1
        # Nullkupon 2J aus Par-Sätzen (jährlich): 100 = c/(1+s1) + (100+c)/(1+s2)^2
        s1 = p1; ind = bisect(lambda s2: p2 * 100 / (1 + s1) + (100 + p2 * 100) / (1 + s2) ** 2 - 100, 0.0001, 0.5)
        return C('vrm_boot', 'vrm4', f"Par-Renditen (jährlicher Kupon): 1 Jahr {pct(p1,1)}, 2 Jahre {pct(p2,1)}. Wie hoch ist der 2-Jahres-Nullkuponsatz (Spot Rate)?",
                 v, [p2, (p1 + p2) / 2, (1 + p2) ** 2 / (1 + p1) - 1], fp(3), r"$1=\frac{c}{1+s_1}+\frac{1+c}{(1+s_2)^2}$ nach $s_2$ auflösen.", ind, 1e-8)
    def t_bin1(r):
        S = r.choice([40, 50, 100]); K = S; u = r.choice([1.1, 1.15, 1.2]); d = 1 / u; rr = r.choice([2, 3, 4]) / 100; T = 1
        p = (exp(rr * T) - d) / (u - d); v = exp(-rr * T) * (p * max(S * u - K, 0) + (1 - p) * max(S * d - K, 0))
        Su, Sd = S * u, S * d; fu, fd = max(Su - K, 0), max(Sd - K, 0); De = (fu - fd) / (Su - Sd); B = (fu - De * Su) * exp(-rr * T); ind = De * S + B
        return C('vrm_bin1', 'vrm6', f"Einperioden-Binomialbaum: S₀ = {S}, u = {de(u,2)}, d = 1/u, Zins {pct(rr,0)} stetig, T = 1. Preis eines europäischen Calls mit K = {K}?",
                 v, [exp(-rr) * (0.5 * fu + 0.5 * fd), fu * p, (fu + fd) / 2], fx(3), r"$c=e^{-rT}[p f_u+(1-p)f_d]$, $p=\frac{e^{rT}-d}{u-d}$.", ind, 1e-9)
    def t_bin2(r):
        S = r.choice([50, 100]); K = S + r.choice([-5, 0, 5]); u = r.choice([1.1, 1.2]); d = 1 / u; rr = r.choice([3, 5]) / 100; dt_ = 0.5
        p = (exp(rr * dt_) - d) / (u - d); disc = exp(-rr * dt_)
        fuu, fud, fdd = max(S * u * u - K, 0), max(S - K, 0), max(S * d * d - K, 0)
        fu = disc * (p * fuu + (1 - p) * fud); fd = disc * (p * fud + (1 - p) * fdd); v = disc * (p * fu + (1 - p) * fd)
        ind = exp(-2 * rr * dt_) * sum(comb(2, k) * p**k * (1 - p)**(2 - k) * max(S * u**k * d**(2 - k) - K, 0) for k in range(3))
        return C('vrm_bin2', 'vrm6', f"Zweiperioden-Binomialbaum (je 0,5 Jahre): S₀ = {S}, u = {de(u,2)}, d = 1/u, Zins {pct(rr,0)} stetig. Europäischer Call, K = {K}. Preis?",
                 v, [exp(-rr) * fuu * p * p, disc * (p * fu + (1 - p) * fd) * 1.1, exp(-rr) * (fuu + fud + fdd) / 3], fx(3), r"Zweimal rückwärts induzieren (oder Pfadsumme mit Binomialgewichten).", ind, 1e-9)
    def t_bsm(r):
        S = r.choice([50, 100]); K = S + r.choice([-10, 0, 10]); rr = r.choice([2, 4, 5]) / 100; s = r.choice([0.2, 0.25, 0.3, 0.4]); T = r.choice([0.5, 1]); put = r.random() < 0.4
        f = bsm_put if put else bsm_call; v = f(S, K, rr, s, T)
        pay = (lambda x: max(K - x, 0)) if put else (lambda x: max(x - K, 0))
        ind = exp(-rr * T) * simpson(lambda z: pay(S * exp((rr - s * s / 2) * T + s * sqrt(T) * z)) * exp(-z * z / 2) / sqrt(2 * pi), -9, 9, 6000)
        o = f(S, K, rr, s * 1.2, T)
        return C('vrm_bsm', 'vrm7', f"BSM: S = {S}, K = {K}, r = {pct(rr,0)}, σ = {pct(s,0)}, T = {de(T,1)}, keine Dividenden. Preis des europäischen {'Puts' if put else 'Calls'}?",
                 v, [o, f(S, K, rr, s, T * 2), max((K - S) if put else (S - K), 0) + 0.7], fx(2), r"Closed-Form-BSM mit $d_1,d_2$.", ind, 6e-3)
    def t_delta(r):
        S = r.choice([50, 100]); K = S + r.choice([-5, 0, 5]); rr = 0.03; s = r.choice([0.2, 0.3]); T = r.choice([0.5, 1])
        d1 = (log(S / K) + (rr + s * s / 2) * T) / (s * sqrt(T)); v = N(d1)
        h = 1e-4; ind = (bsm_call(S + h, K, rr, s, T) - bsm_call(S - h, K, rr, s, T)) / (2 * h)
        return C('vrm_delta', 'vrm8', f"Call: S = {S}, K = {K}, r = 3 %, σ = {pct(s,0)}, T = {de(T,1)}. Delta?",
                 v, [N(d1 - s * sqrt(T)), 1 - v, N(d1) * S], fx(3), r"$\Delta_{call}=N(d_1)$.", ind, 5e-6)
    def t_gamma(r):
        S = r.choice([50, 100]); K = S; rr = 0.03; s = r.choice([0.2, 0.3]); T = r.choice([0.5, 1])
        d1 = (log(S / K) + (rr + s * s / 2) * T) / (s * sqrt(T)); v = phi(d1) / (S * s * sqrt(T))
        h = 0.01; ind = (bsm_call(S + h, K, rr, s, T) - 2 * bsm_call(S, K, rr, s, T) + bsm_call(S - h, K, rr, s, T)) / h**2
        return C('vrm_gamma', 'vrm8', f"At-the-money-Call: S = K = {S}, r = 3 %, σ = {pct(s,0)}, T = {de(T,1)}. Gamma (je Währungseinheit Kursänderung)?",
                 v, [phi(d1) / (s * sqrt(T)), phi(d1) * S * sqrt(T), N(d1) / (S * s * sqrt(T))], fx(4), r"$\Gamma=\varphi(d_1)/(S\sigma\sqrt T)$.", ind, 2e-4)
    def t_vega(r):
        S = r.choice([50, 100]); K = S + r.choice([-5, 0]); rr = 0.03; s = r.choice([0.2, 0.3]); T = r.choice([0.5, 1])
        d1 = (log(S / K) + (rr + s * s / 2) * T) / (s * sqrt(T)); v = S * phi(d1) * sqrt(T) / 100
        h = 1e-5; ind = (bsm_call(S, K, rr, s + h, T) - bsm_call(S, K, rr, s - h, T)) / (2 * h) / 100
        return C('vrm_vega', 'vrm8', f"Call: S = {S}, K = {K}, r = 3 %, σ = {pct(s,0)}, T = {de(T,1)}. Vega pro 1 %-Punkt Volatilität?",
                 v, [S * phi(d1) * sqrt(T), phi(d1) / (S * s * sqrt(T)), S * N(d1) * sqrt(T) / 100], fx(3), r"$\mathcal V=S\varphi(d_1)\sqrt T$ (hier pro 1 %-Punkt).", ind, 1e-5)
    def t_dh(r):
        n = r.choice([10, 20, 50]) * 1000; S = 100; K = r.choice([95, 100, 105]); s = r.choice([0.2, 0.3]); T = 0.5; rr = 0.03
        d1 = (log(S / K) + (rr + s * s / 2) * T) / (s * sqrt(T)); v = -n * N(d1)
        h = 1e-4; ind = -n * (bsm_call(S + h, K, rr, s, T) - bsm_call(S - h, K, rr, s, T)) / (2 * h)
        return C('vrm_dh', 'vrm8', f"Short-Position in {de(n,0)} Calls (S = {S}, K = {K}, σ = {pct(s,0)}, T = 0,5, r = 3 %). Wie viele Aktien (positiv = kaufen) sind für Delta-Neutralität nötig?",
                 -v, [v, n * N(d1 - s * sqrt(T)), n * (1 - N(d1))], fx(0), r"Short-Call: Delta $-n\Delta$ ⇒ $n\,N(d_1)$ Aktien kaufen.", -ind, n * 1e-5 + 1)
    def t_gh(r):
        G0 = r.choice([-3000, -5000, -8000]); D0 = r.choice([2000, 4000]); gT = r.choice([0.04, 0.05, 0.06]); dT = r.choice([0.5, 0.6]); gO = r.choice([0.02, 0.03]) 
        # Handelsposition: Gamma G0, Delta D0; Instrument T: gamma gT, delta dT; Aktie: delta 1
        wT = -G0 / gT; wS = -(D0 + wT * dT)
        # Gegenprobe: lineares 2×2-System per Cramer
        a, b, c_, d = gT, 0.0, dT, 1.0; e, f = -G0, -D0; det = a * d - b * c_
        x = (e * d - b * f) / det; y = (a * f - c_ * e) / det
        return C('vrm_gh', 'vrm8', f"Portfolio mit Gamma {de(G0,0)} und Delta {de(D0,0)}. Handelbare Option: Gamma {de(gT,2)}, Delta {de(dT,1)} je Stück; Aktie: Delta 1, Gamma 0. Wie viele Optionen sind für Gamma-Neutralität nötig?",
                 wT, [-wT, wT * dT, -G0 / dT], fx(0), r"$n_T=-\Gamma_P/\Gamma_T$; danach Delta mit Aktien nachjustieren.", x, 1e-6)
    def t_vas(r):
        pd = r.choice([0.5, 1, 2, 3]) / 100; rho = r.choice([0.1, 0.15, 0.2, 0.3]); c = r.choice([0.99, 0.999])
        v = N((Ninv(pd) + sqrt(rho) * Ninv(c)) / sqrt(1 - rho))
        def cdf_dr(x):  # P(Ausfallrate ≤ x) über Faktorverteilung
            m = (Ninv(pd) - sqrt(1 - rho) * Ninv(x)) / sqrt(rho); return 1 - N(m)
        ind = bisect(lambda x: cdf_dr(x) - c, 1e-9, 1 - 1e-9)
        return C('vrm_vas', 'vrm10', f"Vasicek-Modell: PD = {pct(pd,1)}, Asset-Korrelation ρ = {de(rho,2)}. Worst-Case-Ausfallrate zum Konfidenzniveau {pct(c,1)}?",
                 v, [N(Ninv(pd) + sqrt(rho) * Ninv(c)), pd * (1 + rho), N((Ninv(pd) + rho * Ninv(c)) / sqrt(1 - rho))], fp(2), r"$WCDR=N\!\left(\frac{N^{-1}(PD)+\sqrt\rho\,N^{-1}(c)}{\sqrt{1-\rho}}\right)$.", ind, 1e-8)
    def t_cap(r):
        pd = r.choice([1, 2]) / 100; rho = 0.15; lgd = r.choice([0.4, 0.45, 0.6]); ead = r.choice([10, 50]) * 1e6
        w = N((Ninv(pd) + sqrt(rho) * Ninv(0.999)) / sqrt(1 - rho)); v = lgd * ead * (w - pd) / 1e3
        cdf = lambda x: 1 - N((Ninv(pd) - sqrt(1 - rho) * Ninv(x)) / sqrt(rho)); w2 = bisect(lambda x: cdf(x) - 0.999, 1e-9, 1 - 1e-9); ind = lgd * ead * w2 / 1e3 - lgd * ead * pd / 1e3
        return C('vrm_cap', 'vrm10', f"Kredit EAD {de(ead/1e6,0)} Mio., LGD {pct(lgd,0)}, PD {pct(pd,0)}, ρ = 0,15. Kapitalbedarf = LGD·EAD·(WCDR₉₉,₉ − PD) in Tsd. EUR?",
                 v, [lgd * ead * w / 1e3, lgd * ead * pd / 1e3, lgd * ead * (w + pd) / 1e3], fx(0), r"Kapital deckt unerwarteten Verlust: WCDR minus PD.", ind, 0.5)
    def t_mig(r):
        a = r.choice([0.85, 0.9, 0.92]); b = r.choice([0.03, 0.05]); d_ = r.choice([0.01, 0.02]); c1 = round(1 - a - b - d_, 4)
        if c1 < 0: return False
        M = [[a, b, 1 - a - b], [0.1, 0.8, 0.1], [0, 0, 1]]  # A, B, D(abs.)
        v = sum(M[0][k] * M[k][2] for k in range(3))
        ind = M[0][0] * M[0][2] + M[0][1] * M[1][2] + M[0][2] * 1
        return C('vrm_mig', 'vrm9', f"Rating-Migration pro Jahr: A→A {pct(a,0)}, A→B {pct(b,0)}, A→Default {pct(1-a-b,0)}; B→A 10 %, B→B 80 %, B→Default 10 %; Default absorbierend. Kumulierte 2-Jahres-Ausfallwahrscheinlichkeit eines A-Schuldners?",
                 v, [(1 - a - b) * 2, 1 - a * a, 1 - a - b + b * 0.1], fp(2), r"Matrixprodukt $M^2$, Eintrag (A, Default).", ind, 1e-12)
    def t_surv(r):
        ps = [r.choice([0.5, 1, 1.5, 2, 3]) / 100 for _ in range(3)]
        v = 1 - (1 - ps[0]) * (1 - ps[1]) * (1 - ps[2])
        surv = 1.0
        for p in ps: surv *= 1 - p
        # alternative: Summe marginaler Ausfälle (bedingt auf Überleben)
        s_, tot = 1.0, 0.0
        for p in ps: tot += s_ * p; s_ *= (1 - p)
        return C('vrm_surv', 'vrm9', f"Bedingte jährliche Ausfallwahrscheinlichkeiten (gegeben Überleben bis dahin): {', '.join(pct(p,1) for p in ps)}. Kumulierte 3-Jahres-PD?",
                 v, [sum(ps), 1 - surv * 0.97, ps[0] * 3], fp(3), r"$1-\prod(1-pd_i)$.", tot, 1e-12)
    def t_hazard(r):
        s = r.choice([100, 150, 200, 300]) / 1e4; R = r.choice([0.3, 0.4, 0.5]); T = r.choice([3, 5])
        lam = s / (1 - R); v = 1 - exp(-lam * T); ind = 1 - (lambda x: x)(exp(-(s / (1 - R)) * T))
        return C('vrm_hazard', 'vrm9', f"Credit Spread {de(s*1e4,0)} bp, Recovery {pct(R,0)}. Vereinfachte konstante Hazard-Rate ⇒ kumulierte Ausfallwahrscheinlichkeit über {T} Jahre?",
                 v, [s * T, 1 - exp(-s * T), lam * T], fp(2), r"$\lambda\approx s/(1-R)$, $PD=1-e^{-\lambda T}$.", ind, 1e-12)
    def t_op(r):
        lam = r.choice([5, 10, 20]); m = r.choice([9, 10, 11]); s = r.choice([0.8, 1.0, 1.2])
        mean = exp(m + s * s / 2); v = lam * mean / 1e6
        ind = lam * simpson(lambda z: exp(m + s * z) * exp(-z * z / 2) / sqrt(2 * pi), -9, 9, 4000) / 1e6
        return C('vrm_op', 'vrm11', f"Operationelle Verluste: Häufigkeit Poisson mit λ = {lam} pro Jahr, Schadenhöhe lognormal (ln-Mittel {m}, ln-Standardabweichung {de(s,1)}). Erwarteter Jahresverlust (Mio. EUR)?",
                 v, [lam * exp(m) / 1e6, lam * exp(m + s * s) / 1e6, exp(m + s * s / 2) / 1e6], fx(3), r"$E[L]=\lambda\,E[X]$, $E[X]=e^{\mu+\sigma^2/2}$.", ind, 1e-5 * lam)
    def t_bia(r):
        gi = [r.choice([120, 150, -20, 200, 180, 90]) for _ in range(3)]
        pos = [g for g in gi if g > 0]
        if not pos: return False
        v = 0.15 * sum(pos) / len(pos); ind = 0.15 * (sum(max(g, 0) for g in gi) / sum(1 for g in gi if g > 0))
        return C('vrm_bia', 'vrm11', f"Basic Indicator Approach (15 %): Bruttoerträge der letzten drei Jahre (Mio.): {', '.join(str(g) for g in gi)}. Kapitalbedarf (nur positive Jahre gehen in den Durchschnitt ein)?",
                 v, [0.15 * sum(gi) / 3, 0.15 * sum(pos) / 3, 0.15 * max(gi)], fx(2), r"$0{,}15\cdot$ Durchschnitt der positiven Jahre.", ind, 1e-9)
    def t_comp(r):
        w = [r.choice([30, 50, 70]), r.choice([20, 40])]; s = [0.01, 0.02]; rho = r.choice([0.2, 0.5]); z = Ninv(0.99)
        cov = [[s[0]**2, rho*s[0]*s[1]], [rho*s[0]*s[1], s[1]**2]]
        sp = sqrt(sum(w[i] * cov[i][j] * w[j] for i in range(2) for j in range(2))); v = z * w[0] * (cov[0][0] * w[0] + cov[0][1] * w[1]) / sp
        h = 1e-5
        def var(a): return z * sqrt(a * a * cov[0][0] * 1 + w[1] ** 2 * cov[1][1] + 2 * a * w[1] * cov[0][1])
        ind = w[0] * (var(w[0] + h) - var(w[0] - h)) / (2 * h)
        return C('vrm_comp', 'vrm2', f"Portfolio aus Position 1 ({w[0]} Mio., σ = 1 % täglich) und Position 2 ({w[1]} Mio., σ = 2 %), ρ = {de(rho,1)}. Komponenten-VaR (99 %, 1 Tag, Mio.) von Position 1?",
                 v, [z * w[0] * s[0], z * sp * w[0] / (w[0] + w[1]), z * sp / 2], fx(3), r"Euler: $VaR_i=w_i\,\partial VaR/\partial w_i=z\,w_i(\Sigma w)_i/\sigma_p$.", ind, 1e-6)
    def t_lvar(r):
        V = r.choice([20, 50]); s = r.choice([1, 2]) / 100; sp = r.choice([0.2, 0.4, 0.6]) / 100
        var = Ninv(0.99) * s * V; v = var + 0.5 * V * sp
        return C('vrm_lvar', 'vrm3', f"Position {V} Mio., Tagesvolatilität {pct(s,0)}, 99 %-1-Tages-VaR (Normal). Relativer Bid-Ask-Spread {pct(sp,1)}. Liquiditätsadjustierter VaR (VaR + halber Spread, Mio.)?",
                 v, [var + V * sp, var, var + 0.5 * sp], fx(3), r"$LVaR=VaR+\tfrac12\,V\cdot\text{Spread}$.", var + V * sp / 2, 1e-9)
    def t_cva(r):
        ee = [r.choice([2, 4, 6]) for _ in range(3)]; pd = [r.choice([1, 1.5, 2]) / 100 for _ in range(3)]; lgd = r.choice([0.5, 0.6]); rr = r.choice([2, 3]) / 100
        v = lgd * sum(e * 1e6 * p / (1 + rr) ** (i + 1) for i, (e, p) in enumerate(zip(ee, pd))) / 1e3
        ind = sum(lgd * ee[i] * 1e3 * pd[i] * (1 + rr) ** -(i + 1) for i in range(3))
        return C('vrm_cva', 'vrm9', f"CVA-Näherung: erwartetes Exposure in Jahr 1–3: {', '.join(str(e) for e in ee)} Mio.; marginale PDs: {', '.join(pct(p,1) for p in pd)}; LGD {pct(lgd,0)}; Diskontsatz {pct(rr,0)} p. a. (jährlich). CVA in Tsd. EUR?",
                 v, [lgd * sum(e * 1e3 * p for e, p in zip(ee, pd)), sum(e * 1e3 * p / (1 + rr) ** (i + 1) for i, (e, p) in enumerate(zip(ee, pd))), v * 1.15], fx(1), r"$CVA\approx LGD\sum EE_i\,PD_i\,DF_i$.", ind, 1e-6)

    for n, f in [(4, t_var1), (4, t_var2), (3, t_es), (3, t_hist), (3, t_hes), (3, t_ewmavol), (3, t_btest), (4, t_bprice), (3, t_ytm), (4, t_dur), (4, t_dv01), (4, t_dc), (3, t_boot),
                 (3, t_bin1), (3, t_bin2), (5, t_bsm), (3, t_delta), (3, t_gamma), (3, t_vega), (3, t_dh), (3, t_gh), (4, t_vas), (3, t_cap), (3, t_mig), (3, t_surv), (3, t_hazard),
                 (3, t_op), (3, t_bia), (3, t_comp), (3, t_lvar), (3, t_cva)]:
        run(G, f.__name__, max(1, round(n * 1.2)), f, tries=250)
