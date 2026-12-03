"""Mock-Rechenfragen Quantitative Analysis (Hauptrechnung + unabhängige Gegenprobe)."""
from .util import *

def build(G):
    C = G.add
    T = []
    def tpl(n=2):
        def deco(f): T.append((f.__name__, f, n)); return f
        return deco

    @tpl()
    def mk_qa_bayes(r):
        p = r.choice([2, 3, 5, 8]) / 100; sens = r.choice([80, 85, 90, 95]) / 100; spec = r.choice([85, 90, 92, 95]) / 100
        post = sens * p / (sens * p + (1 - spec) * (1 - p))
        M = 1_000_000; d = F(p) * M; tp = d * F(sens); fpos = (M - d) * (1 - F(spec)); ind = float(tp / (tp + fpos))
        return C('mk_qa_bayes', 'qa1', f"Ein Frühwarnmodell markiert Kreditnehmer als ausfallgefährdet. {pct(p,0)} der Kreditnehmer fallen tatsächlich aus. Von den Ausfällen markiert das Modell {pct(sens,0)}, von den Nicht-Ausfällen markiert es fälschlich {pct(1-spec,0)}. Wie wahrscheinlich ist ein Ausfall, wenn ein Kreditnehmer markiert wurde?",
                 post, [sens, sens * p, 1 - spec], fp(1),
                 f"Bayes: $P(A|M)=\\frac{{P(M|A)P(A)}}{{P(M|A)P(A)+P(M|\\bar A)P(\\bar A)}}=\\frac{{{de(sens,2)}\\cdot{de(p,2)}}}{{{de(sens,2)}\\cdot{de(p,2)}+{de(1-spec,2)}\\cdot{de(1-p,2)}}}={de(post*100,1)}\\%$. Bei seltenen Ereignissen dominieren die Fehlalarme.", ind, 1e-12)

    @tpl()
    def mk_qa_bayes3(r):
        pri = r.choice([(0.2, 0.5, 0.3), (0.25, 0.5, 0.25), (0.1, 0.6, 0.3)]); lik = r.choice([(0.7, 0.4, 0.1), (0.6, 0.35, 0.15), (0.8, 0.5, 0.2)])
        post = pri[0] * lik[0] / sum(a * b for a, b in zip(pri, lik))
        ind = float(F(pri[0]) * F(lik[0]) / sum((F(a) * F(b) for a, b in zip(pri, lik)), Fr(0)))
        return C('mk_qa_bayes3', 'qa1', f"Fondsmanager sind gut ({pct(pri[0],0)}), durchschnittlich ({pct(pri[1],0)}) oder schwach ({pct(pri[2],0)}). Die Wahrscheinlichkeit, den Index in einem Jahr zu schlagen, beträgt {pct(lik[0],0)}, {pct(lik[1],0)} bzw. {pct(lik[2],0)}. Ein Manager hat den Index geschlagen. Wahrscheinlichkeit, dass er gut ist?",
                 post, [pri[0] * lik[0], lik[0], pri[0] * lik[0] / (pri[0] * lik[0] + pri[1] * lik[1])], fp(1),
                 f"$P(\\text{{gut}}|\\text{{schlägt}})=\\frac{{{de(pri[0],2)}\\cdot{de(lik[0],2)}}}{{\\sum_i P(i)P(\\text{{schlägt}}|i)}}={de(post*100,1)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_qa_binom(r):
        n = r.choice([10, 12, 15, 20]); p = r.choice([2, 3, 5, 8]) / 100; k = r.choice([2, 3])
        v = 1 - sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k))
        dist = [1.0]
        for _ in range(n):
            nd = [0.0] * (len(dist) + 1)
            for i, x in enumerate(dist): nd[i] += x * (1 - p); nd[i + 1] += x * p
            dist = nd
        ind = sum(dist[k:])
        return C('mk_qa_binom', 'qa3', f"Ein Portfolio enthält {n} unabhängige Kredite mit je {pct(p,0)} Ausfallwahrscheinlichkeit. Wie groß ist die Wahrscheinlichkeit von mindestens {k} Ausfällen?",
                 v, [comb(n, k) * p ** k * (1 - p) ** (n - k), 1 - sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k + 1)), n * p / k], fp(2),
                 f"$P(X\\ge {k})=1-\\sum_{{i=0}}^{{{k-1}}}\\binom{{{n}}}{{i}}p^i(1-p)^{{{n}-i}}={de(v*100,2)}\\%$.", ind, 1e-12)

    @tpl()
    def mk_qa_poisson(r):
        lam = r.choice([1.5, 2, 2.5, 3, 4]); k = r.choice([1, 2, 3])
        v = sum(exp(-lam) * lam ** i / factorial(i) for i in range(k + 1))
        term = exp(-lam); s = term
        for i in range(1, k + 1): term *= lam / i; s += term
        return C('mk_qa_poisson', 'qa3', f"Operationelle Verlustereignisse treten im Mittel {de(lam,1)}-mal pro Quartal auf (Poisson). Wahrscheinlichkeit für höchstens {k} Ereignisse im nächsten Quartal?",
                 v, [exp(-lam) * lam ** k / factorial(k), 1 - v, sum(exp(-lam) * lam ** i / factorial(i) for i in range(k))], fp(2),
                 f"$P(X\\le{k})=\\sum_{{i=0}}^{{{k}}}e^{{-\\lambda}}\\lambda^i/i!={de(v*100,2)}\\%$ mit $\\lambda={de(lam,1)}$.", s, 1e-12)

    @tpl()
    def mk_qa_discrete_sd(r):
        xs = [r.choice([-20, -10, -5]), 0, r.choice([5, 8, 10]), r.choice([15, 20, 25])]; ps = r.choice([(0.1, 0.3, 0.4, 0.2), (0.15, 0.25, 0.4, 0.2), (0.05, 0.35, 0.4, 0.2)])
        mu = sum(x * p for x, p in zip(xs, ps)); v = sqrt(sum(p * (x - mu) ** 2 for x, p in zip(xs, ps)))
        ex2 = sum(F(p) * x * x for x, p in zip(xs, ps)); m = sum(F(p) * x for x, p in zip(xs, ps)); ind = sqrt(float(ex2 - m * m))
        return C('mk_qa_discrete_sd', 'qa2', f"Rendite eines Projekts (in %): {xs[0]} mit {pct(ps[0],0)}, 0 mit {pct(ps[1],0)}, {xs[2]} mit {pct(ps[2],0)}, {xs[3]} mit {pct(ps[3],0)}. Standardabweichung der Rendite (in %)?",
                 v, [sqrt(sum(p * x * x for x, p in zip(xs, ps))), sum(p * abs(x - mu) for x, p in zip(xs, ps)), v * v / 10], fx(2),
                 f"$\\mu={de(mu,2)}$, $\\sigma^2=E[X^2]-\\mu^2={de(float(ex2),2)}-{de(mu,2)}^2={de(v*v,3)}$, $\\sigma={de(v,2)}$.", ind, 1e-9)

    @tpl()
    def mk_qa_jointcorr(r):
        # gemeinsame Verteilung X,Y in {-1,1}
        a, b, c = r.choice([(0.35, 0.15, 0.1), (0.3, 0.2, 0.15), (0.4, 0.1, 0.1), (0.25, 0.25, 0.2)]); d = round(1 - a - b - c, 2)
        cells = {(1, 1): a, (1, -1): b, (-1, 1): c, (-1, -1): d}
        ex = sum(x * p for (x, y), p in cells.items()); ey = sum(y * p for (x, y), p in cells.items()); exy = sum(x * y * p for (x, y), p in cells.items())
        vx = 1 - ex * ex; vy = 1 - ey * ey; rho = (exy - ex * ey) / sqrt(vx * vy)
        ind = sum(p * (x - ex) * (y - ey) for (x, y), p in cells.items()) / sqrt(sum(p * (x - ex) ** 2 for (x, y), p in cells.items()) * sum(p * (y - ey) ** 2 for (x, y), p in cells.items()))
        return C('mk_qa_jointcorr', 'qa4', f"X und Y nehmen je die Werte +1 oder −1 an. P(+1,+1) = {de(a,2)}, P(+1,−1) = {de(b,2)}, P(−1,+1) = {de(c,2)}, P(−1,−1) = {de(d,2)}. Korrelation von X und Y?",
                 rho, [exy, exy - ex * ey, (exy - ex * ey) / (vx + vy)], fx(3),
                 f"$E[X]={de(ex,2)}$, $E[Y]={de(ey,2)}$, $E[XY]={de(exy,2)}$. $\\text{{Cov}}={de(exy-ex*ey,4)}$, $\\sigma_X^2=1-E[X]^2$, $\\sigma_Y^2=1-E[Y]^2$ → $\\rho={de(rho,3)}$.", ind, 1e-12)

    @tpl()
    def mk_qa_ci(r):
        n = r.choice([64, 100, 144, 225]); xb = r.choice([0.8, 1.1, 1.4]); s = r.choice([4, 5, 6]); c = r.choice([0.95, 0.99])
        z = Ninv(0.5 + c / 2); hi = xb + z * s / sqrt(n)
        z2 = bisect(lambda x: N(x) - N(-x) - c, 0, 6); ind = xb + z2 * s / sqrt(n)
        return C('mk_qa_ci', 'qa5', f"Aus {n} Monatsrenditen eines Hedgefonds: Mittelwert {de(xb,1)} %, Stichproben-Standardabweichung {s} %. Obergrenze des {pct(c,0)}-Konfidenzintervalls für die mittlere Monatsrendite (Normalapproximation, in %)?",
                 hi, [xb + Ninv(c) * s / sqrt(n), xb + z * s / n, xb + z * s], fx(3),
                 f"$\\bar x+z_{{{de((1-c)/2,3)}}}\\,s/\\sqrt n={de(xb,1)}+{de(z,4)}\\cdot{s}/{int(sqrt(n))}={de(hi,3)}$. Zweiseitig: $z={de(z,3)}$, nicht ${de(Ninv(c),3)}$.", ind, 1e-7)

    @tpl()
    def mk_qa_pvalue(r):
        xb = r.choice([0.3, 0.4, 0.5, 0.6]); s = r.choice([2, 2.5, 3]); n = r.choice([100, 121, 144]); 
        z = xb / (s / sqrt(n)); p = 2 * (1 - N(z))
        ind = 2 * simpson(phi, z, 12, 6000)
        return C('mk_qa_pvalue', 'qa5', f"Test H₀: μ = 0 gegen H₁: μ ≠ 0. Stichprobe n = {n}, Mittelwert {de(xb,1)} %, Standardabweichung {de(s,1)} %. p-Wert (Normalapproximation)?",
                 p, [1 - N(z), 2 * (1 - N(xb / s)), 1 - p], fp(2),
                 f"$z=\\bar x/(s/\\sqrt n)={de(z,4)}$. Zweiseitig: $p=2(1-\\Phi(z))={de(p*100,2)}\\%$.", ind, 1e-8)

    @tpl()
    def mk_qa_ols(r):
        xs = [1, 2, 3, 4, 5]; b0 = r.choice([0.5, 1, 1.5]); b1 = r.choice([0.6, 0.8, 1.2]); noise = [r.choice([-0.4, -0.2, 0, 0.2, 0.4]) for _ in xs]
        ys = [round(b0 + b1 * x + e, 1) for x, e in zip(xs, noise)]
        mx = sum(xs) / 5; my = sum(ys) / 5; beta = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
        n = 5; sxy = n * sum(F(x) * F(y) for x, y in zip(xs, ys)) - sum(F(x) for x in xs) * sum(F(y) for y in ys); sxx = n * sum(F(x) ** 2 for x in xs) - sum(F(x) for x in xs) ** 2
        ind = float(sxy / sxx)
        return C('mk_qa_ols', 'qa6', f"OLS-Regression von Y auf X mit den Datenpunkten (X; Y): {'; '.join(f'({x}; {de(y,1)})' for x, y in zip(xs, ys))}. Geschätzte Steigung β̂?",
                 beta, [sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((y - my) ** 2 for y in ys), my / mx, (ys[-1] - ys[0]) / 4 if abs((ys[-1] - ys[0]) / 4 - beta) > 1e-9 else beta * 1.15], fx(3),
                 f"$\\hat\\beta=\\frac{{\\sum(x-\\bar x)(y-\\bar y)}}{{\\sum(x-\\bar x)^2}}$ mit $\\bar x=3$, $\\bar y={de(my,2)}$ → $\\hat\\beta={de(beta,3)}$.", ind, 1e-12)

    @tpl()
    def mk_qa_r2(r):
        b = r.choice([0.8, 1.1, 1.3]); sx = r.choice([15, 18, 20]) / 100; sy = r.choice([25, 30, 35]) / 100
        r2 = (b * sx / sy) ** 2; cov = b * sx * sx; rho = cov / (sx * sy); ind = rho * rho
        return C('mk_qa_r2', 'qa6', f"Regression der Aktienrendite auf die Marktrendite: β̂ = {de(b,1)}. Volatilität Markt {pct(sx,0)}, Volatilität Aktie {pct(sy,0)}. Welches R² hat die Regression?",
                 r2, [b * sx / sy, b * b * sx / sy, 1 - r2], fp(1),
                 f"$R^2=\\rho^2=(\\beta\\sigma_M/\\sigma_A)^2=({de(b,1)}\\cdot{de(sx*100,0)}/{de(sy*100,0)})^2={de(r2*100,1)}\\%$. Der Rest ist idiosynkratisches Risiko.", ind, 1e-12)

    @tpl()
    def mk_qa_tstat(r):
        b = r.choice([0.42, 0.55, 0.31, 0.18]); se = r.choice([0.12, 0.15, 0.2]); n = r.choice([40, 60, 120]); h0 = r.choice([0, 0, 0.5])
        t = (b - h0) / se; ind = float((F(b) - F(h0)) / F(se))
        return C('mk_qa_tstat', 'qa7', f"Regression mit n = {n}: Koeffizient b̂ = {de(b,2)}, Standardfehler {de(se,2)}. t-Statistik für H₀: β = {de(h0,1)}?",
                 t, [b / se if h0 else b / se * 1.25, (b - h0) / (se * sqrt(n)), (b - h0) / se ** 2], fx(3),
                 f"$t=(\\hat b-\\beta_0)/SE=({de(b,2)}-{de(h0,1)})/{de(se,2)}={de(t,3)}$. Kritischer Wert zweiseitig 5 % ≈ 1,96–2,0.", ind, 1e-12)

    @tpl()
    def mk_qa_adjr2(r):
        r2 = r.choice([0.42, 0.55, 0.63, 0.71]); n = r.choice([30, 40, 60]); k = r.choice([3, 4, 5])
        a = 1 - (1 - r2) * (n - 1) / (n - k - 1)
        tss = 100.0; rss = (1 - r2) * tss; ind = 1 - (rss / (n - k - 1)) / (tss / (n - 1))
        return C('mk_qa_adjr2', 'qa7', f"Multiple Regression mit n = {n} Beobachtungen und k = {k} Regressoren (plus Konstante), R² = {de(r2,2)}. Bereinigtes R²?",
                 a, [1 - (1 - r2) * (n - 1) / (n - k), r2 * (n - k - 1) / (n - 1), 1 - (1 - r2) * n / (n - k - 1)], fx(4),
                 f"$\\bar R^2=1-(1-R^2)\\frac{{n-1}}{{n-k-1}}=1-{de(1-r2,2)}\\cdot\\frac{{{n-1}}}{{{n-k-1}}}={de(a,4)}$.", ind, 1e-12)

    @tpl()
    def mk_qa_fstat(r):
        n = r.choice([50, 64, 80]); k = r.choice([2, 3, 4]); tss = r.choice([200, 250, 400]); ess = tss * r.choice([0.2, 0.3, 0.45])
        rss = tss - ess; Fs = (ess / k) / (rss / (n - k - 1)); r2 = ess / tss; ind = (r2 / k) / ((1 - r2) / (n - k - 1))
        return C('mk_qa_fstat', 'qa7', f"Regression mit n = {n}, k = {k} Regressoren: TSS = {de(tss,0)}, ESS = {de(ess,0)}. F-Statistik für H₀: alle Steigungen = 0?",
                 Fs, [ess / rss, (ess / k) / (rss / n), (ess / (k + 1)) / (rss / (n - k - 1))], fx(3),
                 f"$RSS=TSS-ESS={de(rss,0)}$. $F=\\frac{{ESS/k}}{{RSS/(n-k-1)}}=\\frac{{{de(ess,0)}/{k}}}{{{de(rss,0)}/{n-k-1}}}={de(Fs,3)}$.", ind, 1e-9)

    @tpl()
    def mk_qa_ar1(r):
        c = r.choice([0.5, 0.8, 1.2]); ph = r.choice([0.4, 0.6, 0.75, 0.9]); y = r.choice([1, 2, 5, 8]); h = r.choice([2, 3])
        mu = c / (1 - ph); f = mu + ph ** h * (y - mu)
        x = y
        for _ in range(h): x = c + ph * x
        return C('mk_qa_ar1', 'qa8', f"AR(1)-Prozess $Y_t={de(c,1)}+{de(ph,2)}\\,Y_{{t-1}}+\\varepsilon_t$. Aktueller Wert $Y_T={y}$. Prognose für $Y_{{T+{h}}}$?",
                 f, [c + ph * y, mu, c + ph ** h * y], fx(4),
                 f"Langfristiger Mittelwert $\\mu=c/(1-\\phi)={de(mu,4)}$. $E[Y_{{T+h}}]=\\mu+\\phi^h(Y_T-\\mu)={de(f,4)}$.", x, 1e-12)

    @tpl()
    def mk_qa_ar1var(r):
        ph = r.choice([0.3, 0.5, 0.7, 0.8]); s = r.choice([1, 1.5, 2])
        v = s * s / (1 - ph * ph); ind = sum(s * s * ph ** (2 * i) for i in range(4000))
        return C('mk_qa_ar1var', 'qa8', f"Kovarianzstationärer AR(1): $Y_t=\\phi Y_{{t-1}}+\\varepsilon_t$ mit $\\phi={de(ph,1)}$, $\\sigma_\\varepsilon={de(s,1)}$. Unbedingte Varianz von $Y_t$?",
                 v, [s * s / (1 - ph), s / (1 - ph * ph), s * s * (1 + ph * ph)], fx(4),
                 f"$\\gamma_0=\\sigma_\\varepsilon^2/(1-\\phi^2)={de(s*s,2)}/{de(1-ph*ph,2)}={de(v,4)}$.", ind, 1e-9)

    @tpl()
    def mk_qa_garch_fc(r):
        om = r.choice([2, 3, 4]) * 1e-6; al = r.choice([0.06, 0.08, 0.1]); be = r.choice([0.88, 0.9]); s0 = r.choice([1.2, 1.5, 2.0]) / 100; k = r.choice([5, 10, 20])
        if al + be >= 0.995: return False
        VL = om / (1 - al - be); v = VL + (al + be) ** k * (s0 * s0 - VL)
        x = s0 * s0
        for _ in range(k): x = om + (al + be) * x
        return C('mk_qa_garch_fc', 'qa9', f"GARCH(1,1): ω = {de(om*1e6,0)}·10⁻⁶, α = {de(al,2)}, β = {de(be,2)}. Heutige Tagesvolatilität {de(s0*100,1)} %. Erwartete Tagesvolatilität in {k} Tagen (in %)?",
                 sqrt(v) * 100, [sqrt(VL) * 100, sqrt(s0 * s0 * (al + be) ** k) * 100, sqrt(VL + (al + be) * (s0 * s0 - VL)) * 100], fx(4),
                 f"$V_L=\\omega/(1-\\alpha-\\beta)$ → $\\sigma_L={de(sqrt(VL)*100,4)}\\%$. $E[\\sigma^2_{{t+k}}]=V_L+(\\alpha+\\beta)^k(\\sigma_t^2-V_L)$ → $\\sigma={de(sqrt(v)*100,4)}\\%$.", sqrt(x) * 100, 1e-9)

    @tpl()
    def mk_qa_lognorm(r):
        S = 100; mu = r.choice([0.06, 0.08, 0.1]); s = r.choice([0.2, 0.25, 0.3]); K = r.choice([90, 110, 120]); T = 1
        p = N((log(S / K) + (mu - s * s / 2) * T) / (s * sqrt(T)))
        m = log(S) + (mu - s * s / 2) * T; ind = simpson(lambda z: phi(z), (log(K) - m) / (s * sqrt(T)), 10, 6000)
        return C('mk_qa_lognorm', 'qa3', f"Aktienkurs heute 100, geometrische Brownsche Bewegung mit Drift μ = {pct(mu,0)} p. a. und σ = {pct(s,0)}. Wahrscheinlichkeit, dass der Kurs in einem Jahr über {K} liegt?",
                 p, [N((log(S / K) + (mu + s * s / 2) * T) / (s * sqrt(T))), N((log(S / K) + mu * T) / (s * sqrt(T))), 1 - p], fp(2),
                 f"$\\ln S_T\\sim N(\\ln S_0+(\\mu-\\sigma^2/2)T,\\ \\sigma^2T)$ → $P(S_T>K)=\\Phi\\left(\\frac{{\\ln(S_0/K)+(\\mu-\\sigma^2/2)T}}{{\\sigma\\sqrt T}}\\right)={de(p*100,2)}\\%$.", ind, 1e-8)

    @tpl()
    def mk_qa_skew(r):
        xs = [r.choice([-8, -6, -5]), r.choice([-1, 0]), r.choice([1, 2]), r.choice([2, 3]), r.choice([3, 4])]
        n = 5; m = sum(xs) / n; m2 = sum((x - m) ** 2 for x in xs) / n; m3 = sum((x - m) ** 3 for x in xs) / n; sk = m3 / m2 ** 1.5
        e1 = Fr(sum(xs), n); e2 = Fr(sum(x * x for x in xs), n); e3 = Fr(sum(x ** 3 for x in xs), n)
        c3 = e3 - 3 * e1 * e2 + 2 * e1 ** 3; c2 = e2 - e1 ** 2; ind = float(c3) / float(c2) ** 1.5
        return C('mk_qa_skew', 'qa2', f"Fünf Monatsrenditen (in %): {'; '.join(de(x,0) for x in xs)}. Schiefe (Populationsformel $m_3/m_2^{{3/2}}$)?",
                 sk, [m3 / m2, -sk, m3 / m2 ** 2], fx(3),
                 f"$\\bar x={de(m,2)}$, $m_2={de(m2,4)}$, $m_3={de(m3,4)}$ → Schiefe $={de(sk,3)}$ (negativ: langer linker Rand).", ind, 1e-9)

    @tpl()
    def mk_qa_mcse(r):
        s = r.choice([8, 10, 12, 15]); n0 = r.choice([1000, 2500, 4000]); target = r.choice([0.1, 0.15, 0.2])
        need = (s / target) ** 2; ind = bisect(lambda n: s / sqrt(n) - target, 1, 1e9)
        return C('mk_qa_mcse', 'qa10', f"Eine Monte-Carlo-Bewertung liefert pro Pfad Auszahlungen mit Standardabweichung {s} EUR. Mit {n0} Pfaden ist der Standardfehler {de(s/sqrt(n0),3)} EUR. Wie viele Pfade braucht man (mindestens) für einen Standardfehler von {de(target,2)} EUR?",
                 need, [s / target, n0 * s / target / 10, (s / target) ** 2 * 1.96 ** 2], fx(0),
                 f"$SE=\\sigma/\\sqrt n$ → $n=(\\sigma/SE)^2=({s}/{de(target,2)})^2={de(need,0)}$. Halbierter Fehler kostet viermal so viele Pfade.", ind, 1e-3)

    @tpl()
    def mk_qa_sumnorm(r):
        m1, s1 = r.choice([(1, 4), (2, 5), (0.5, 3)]); m2, s2 = r.choice([(1, 3), (0.5, 4), (1.5, 6)]); rho = r.choice([-0.4, 0, 0.3, 0.6]); L = r.choice([-5, -8, -10])
        m = m1 + m2; s = sqrt(s1 * s1 + s2 * s2 + 2 * rho * s1 * s2); p = N((L - m) / s)
        ind = simpson(phi, -12, (L - m) / s, 6000)
        return C('mk_qa_sumnorm', 'qa4', f"Zwei Geschäftsbereiche: Jahresergebnis A ~ N({de(m1,1)}; {s1}²), B ~ N({de(m2,1)}; {s2}²) in Mio. EUR, Korrelation {de(rho,1)}. Wahrscheinlichkeit, dass das Gesamtergebnis unter {de(L,0)} Mio. liegt?",
                 p, [N((L - m) / (s1 + s2)), N((L - m) / sqrt(s1 * s1 + s2 * s2)), N(L / s)], fp(2),
                 f"$\\mu={de(m,1)}$, $\\sigma=\\sqrt{{\\sigma_A^2+\\sigma_B^2+2\\rho\\sigma_A\\sigma_B}}={de(s,4)}$. $P=\\Phi(({de(L,0)}-{de(m,1)})/{de(s,4)})={de(p*100,2)}\\%$.", ind, 1e-8)

    @tpl()
    def mk_qa_jointdef(r):
        pa = r.choice([2, 3, 5]) / 100; pb = r.choice([4, 6, 8]) / 100; rho = r.choice([0.1, 0.2, 0.3])
        j = pa * pb + rho * sqrt(pa * (1 - pa) * pb * (1 - pb))
        vA = pa * (1 - pa); vB = pb * (1 - pb); cov = rho * sqrt(vA) * sqrt(vB); ind = cov + pa * pb
        return C('mk_qa_jointdef', 'qa4', f"Ausfallindikatoren zweier Unternehmen: PD_A = {pct(pa,0)}, PD_B = {pct(pb,0)}, Korrelation der Ausfallindikatoren {de(rho,1)}. Wahrscheinlichkeit, dass beide ausfallen?",
                 j, [pa * pb, rho * pa * pb, rho * sqrt(pa * pb)], fp(3),
                 f"$P(A\\cap B)=p_Ap_B+\\rho\\sqrt{{p_A(1-p_A)p_B(1-p_B)}}={de(j*100,3)}\\%$ (Unabhängigkeit wäre nur {de(pa*pb*100,2)} %).", ind, 1e-14)

    @tpl()
    def mk_qa_autocorrvar(r):
        s = r.choice([1, 1.2, 1.5, 2]); rho = r.choice([0.1, 0.2, -0.1, 0.3]); h = 2
        v = s * sqrt(2 + 2 * rho)
        S = [[s * s, rho * s * s], [rho * s * s, s * s]]; ind = sqrt(sum(S[i][j] for i in range(2) for j in range(2)))
        return C('mk_qa_autocorrvar', 'qa9', f"Tagesrenditen mit Volatilität {de(s,1)} % und Autokorrelation erster Ordnung {de(rho,1)}. Volatilität der 2-Tages-Rendite (in %)?",
                 v, [s * sqrt(2), 2 * s, s * sqrt(2 * (1 + 2 * rho))], fx(4),
                 f"$\\text{{Var}}(r_1+r_2)=2\\sigma^2+2\\rho\\sigma^2$ → $\\sigma_2={de(s,1)}\\sqrt{{2+2\\cdot{de(rho,1)}}}={de(v,4)}\\%$. Die Wurzel-Zeit-Regel gilt nur ohne Autokorrelation.", ind, 1e-12)

    @tpl()
    def mk_qa_samplesize(r):
        s = r.choice([2, 3, 4]); E = r.choice([0.25, 0.4, 0.5]); c = r.choice([0.95, 0.99])
        z = Ninv(0.5 + c / 2); n = (z * s / E) ** 2; nn = __import__('math').ceil(n)
        ind = __import__('math').ceil(bisect(lambda m: z * s / sqrt(m) - E, 1, 1e7) - 1e-6)
        return C('mk_qa_samplesize', 'qa5', f"Die mittlere Tagesrendite (σ = {s} %) soll mit einem {pct(c,0)}-Konfidenzintervall der halben Breite {de(E,2)} % geschätzt werden. Mindestens benötigte Stichprobengröße?",
                 nn, [__import__('math').ceil((Ninv(c) * s / E) ** 2), __import__('math').ceil(z * s / E), __import__('math').ceil((z * s / (2 * E)) ** 2)], fx(0),
                 f"$n\\ge (z\\sigma/E)^2=({de(z,3)}\\cdot{s}/{de(E,2)})^2={de(n,2)}$ → aufrunden auf {nn}.", ind, 0.5)

    @tpl()
    def mk_qa_bic(r):
        n = r.choice([100, 120, 200]); rss1 = r.choice([50, 60, 80]); k1 = 2; k2 = r.choice([4, 5]); rss2 = rss1 * r.choice([0.9, 0.93, 0.95, 0.97])
        bic = lambda rss, k: n * log(rss / n) + k * log(n)
        d = bic(rss2, k2) - bic(rss1, k1); ind = n * (log(rss2) - log(rss1)) + (k2 - k1) * log(n)
        return C('mk_qa_bic', 'qa8', f"Zwei Zeitreihenmodelle auf n = {n} Beobachtungen: Modell A mit {k1} Parametern (RSS = {rss1}), Modell B mit {k2} Parametern (RSS = {de(rss2,1)}). BIC = n·ln(RSS/n) + k·ln(n). Wie groß ist BIC(B) − BIC(A)?",
                 d, [n * log(rss2 / rss1) + 2 * (k2 - k1), n * log(rss2 / rss1), (k2 - k1) * log(n)], fx(3),
                 f"$\\Delta BIC=n\\ln(RSS_B/RSS_A)+(k_B-k_A)\\ln n={de(n*log(rss2/rss1),3)}+{de((k2-k1)*log(n),3)}={de(d,3)}$. {'Positiv → A bevorzugt (kleiner ist besser).' if d > 0 else 'Negativ → B bevorzugt.'}", ind, 1e-9)

    @tpl()
    def mk_qa_chi2(r):
        n = r.choice([21, 25, 31]); s = r.choice([1.8, 2.2, 2.5]); s0 = 2.0
        st = (n - 1) * s * s / (s0 * s0); ind = float((n - 1) * F(s) ** 2 / F(s0) ** 2)
        return C('mk_qa_chi2', 'qa5', f"Test, ob die Volatilität eines Fonds 2,0 % beträgt: n = {n} Monatsrenditen, Stichproben-Standardabweichung {de(s,1)} %. Wert der χ²-Teststatistik?",
                 st, [n * s * s / (s0 * s0), (n - 1) * s / s0, (n - 1) * s0 * s0 / (s * s)], fx(3),
                 f"$\\chi^2=(n-1)s^2/\\sigma_0^2={n-1}\\cdot{de(s*s,2)}/4={de(st,3)}$ mit $n-1={n-1}$ Freiheitsgraden.", ind, 1e-12)

    for name, fn, n in T: produce(G, name, n, fn)
    return G
