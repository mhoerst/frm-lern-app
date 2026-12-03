from .core import *
import statistics as st
from fractions import Fraction as F

def build(G):
    C = G.add
    def t_bayes(r):
        pr = r.choice([0.5, 1, 2, 5]) / 100; se = r.choice([90, 95, 98]) / 100; sp = r.choice([90, 95, 97]) / 100
        v = se * pr / (se * pr + (1 - sp) * (1 - pr))
        n = 10**6; tp = F(round(pr * n)) * F(round(se * 100), 100); fp_ = (n - F(round(pr * n))) * (1 - F(round(sp * 100), 100)); ind = float(tp / (tp + fp_))
        return C('qa_bayes', 'qa1', f"Ein Betrugsfilter markiert {pct(se,0)} der betrügerischen und {pct(1-sp,0)} der korrekten Transaktionen. Betrugsquote: {pct(pr,1)}. Wie hoch ist die Wahrscheinlichkeit, dass eine markierte Transaktion tatsächlich Betrug ist?",
                 v, [se, se * pr, 1 - (1 - sp)], fp(1), r"$P(B\mid M)=\frac{P(M\mid B)P(B)}{P(M\mid B)P(B)+P(M\mid \neg B)P(\neg B)}$.", ind, 1e-9)
    def t_binom(r):
        n = r.choice([10, 12, 15, 20]); p = r.choice([0.05, 0.1, 0.2, 0.3]); k = r.randint(1, 4)
        v = comb(n, k) * p**k * (1 - p)**(n - k)
        dp = [1.0] + [0.0] * n
        for _ in range(n):
            dp = [(dp[i] * (1 - p) if i < len(dp) else 0) + (dp[i - 1] * p if i > 0 else 0) for i in range(n + 1)]
        return C('qa_binom', 'qa3', f"Von {n} unabhängigen Krediten fällt jeder mit Wahrscheinlichkeit {pct(p,0)} aus. Wahrscheinlichkeit für genau {k} Ausfälle?",
                 v, [p**k, comb(n, k) * p**k, 1 - v], fp(2), rf"$\binom{{{n}}}{{{k}}}p^{{{k}}}(1-p)^{{{n-k}}}$.", dp[k], 1e-9)
    def t_binom_ge(r):
        n = r.choice([10, 12, 20]); p = r.choice([0.05, 0.1, 0.15]); k = r.randint(1, 3)
        v = 1 - sum(comb(n, i) * p**i * (1 - p)**(n - i) for i in range(k))
        dp = [1.0] + [0.0] * n
        for _ in range(n): dp = [(dp[i] * (1 - p)) + (dp[i - 1] * p if i else 0) for i in range(n + 1)]
        return C('qa_binom_ge', 'qa3', f"{n} unabhängige Anleihen, Ausfallwahrscheinlichkeit je {pct(p,0)}. Wahrscheinlichkeit für mindestens {k} Ausfälle?",
                 v, [comb(n, k) * p**k * (1 - p)**(n - k), 1 - (1 - p) ** n if k > 1 else p, p * n / 10], fp(2), r"Gegenereignis: $1-P(X\le k-1)$.", sum(dp[k:]), 1e-9)
    def t_pois(r):
        lam = r.choice([1, 2, 3, 4.5]); k = r.randint(0, 5)
        v = exp(-lam) * lam**k / factorial(k); p = exp(-lam)
        for i in range(1, k + 1): p *= lam / i
        return C('qa_pois', 'qa3', f"Die Zahl der Betriebsstörungen pro Jahr ist Poisson-verteilt mit λ = {de(lam,1)}. Wahrscheinlichkeit für genau {k} Störungen?",
                 v, [lam**k / factorial(k), exp(-lam), lam / (lam + k + 1)], fp(2), r"$P(X=k)=e^{-\lambda}\lambda^k/k!$.", p, 1e-12)
    def t_normp(r):
        mu = r.choice([0, 2, 5, 10]); s = r.choice([1, 2, 4]); a = mu + r.choice([-1, -0.5, 0]) * s; b = mu + r.choice([0.5, 1, 1.5, 2]) * s
        v = N((b - mu) / s) - N((a - mu) / s)
        ind = simpson(lambda x: exp(-(x - mu) ** 2 / (2 * s * s)) / (s * sqrt(2 * pi)), a, b)
        return C('qa_normp', 'qa3', f"X ~ N({de(mu,0)}; {de(s*s,0)}). Wahrscheinlichkeit, dass {de(a,1)} < X < {de(b,1)}?",
                 v, [N((b - mu) / s), 1 - v, N(b - mu) - N(a - mu)], fp(1), r"Standardisieren: $P(z_a<Z<z_b)=\Phi(z_b)-\Phi(z_a)$.", ind, 1e-6)
    def t_normq(r):
        mu = r.choice([4, 6, 8]) / 100; s = r.choice([10, 15, 20]) / 100; c = r.choice([0.9, 0.95, 0.99])
        v = mu + Ninv(c) * s; ind = bisect(lambda x: N((x - mu) / s) - c, -5, 5)
        return C('qa_normq', 'qa3', f"Jahresrenditen ~ N({pct(mu,0)}; σ = {pct(s,0)}). Welche Rendite wird mit {pct(c,0)} Wahrscheinlichkeit nicht überschritten (Quantil)?",
                 v, [mu + Ninv(c) * s * s, mu - Ninv(c) * s, mu + Ninv(c)], fp(1), r"$x=\mu+z_c\sigma$.", ind, 1e-9)
    def t_ci(r):
        xb = r.choice([5, 7, 8, 10]); s = r.choice([2, 3, 4]); n = r.choice([25, 36, 64, 100]); z = Ninv(0.975)
        v = xb + z * s / sqrt(n); ind = xb + z * sqrt(s * s / n)
        return C('qa_ci', 'qa5', f"Stichprobe n = {n}, Mittelwert {de(xb,0)}, Standardabweichung {de(s,0)}. Obere Grenze des 95 %-Konfidenzintervalls (z = 1,96, exakt gerechnet)?",
                 v, [xb + z * s, xb + z * s / n, xb + 1.645 * s / sqrt(n)], fx(3), r"$\bar X+z_{0{,}975}\,s/\sqrt n$.", ind, 1e-9)
    def t_tstat(r):
        x = [r.randint(2, 12) for _ in range(8)]; mu0 = r.choice([4, 5, 6])
        m = sum(x) / 8; s = sqrt(sum((a - m) ** 2 for a in x) / 7); v = (m - mu0) / (s / sqrt(8)); ind = (st.fmean(x) - mu0) / (st.stdev(x) / 8 ** 0.5)
        return C('qa_tstat', 'qa5', f"Stichprobe (n = 8): {', '.join(str(a) for a in x)}. t-Statistik für H₀: μ = {mu0}?",
                 v, [(m - mu0) / (s / 8), (m - mu0) / s, (m - mu0) / (sqrt(sum((a - m) ** 2 for a in x) / 8) / sqrt(8))], fx(2), r"$t=\frac{\bar x-\mu_0}{s/\sqrt n}$, $s$ mit $n-1$.", ind, 1e-9)
    def t_ztest(r):
        xb = r.choice([0.8, 1.2, 1.5]); s = r.choice([4, 5, 6]); n = r.choice([100, 144, 225]); z = xb * sqrt(n) / s
        v = 2 * (1 - N(abs(z))); ind = 2 * simpson(lambda x: exp(-x * x / 2) / sqrt(2 * pi), abs(z), 12, 4000)
        return C('qa_ztest', 'qa5', f"Mittlere Tagesrendite einer Strategie in n = {n} Tagen: {de(xb,1)} bp bei Standardabweichung {de(s,0)} bp. Zweiseitiger p-Wert für H₀: μ = 0 (Normalapproximation)?",
                 v, [1 - N(abs(z)), N(abs(z)), 2 * (1 - N(abs(z) / 2))], fp(2), rf"$z={de(z,3)}$, $p=2(1-\Phi(|z|))$.", ind, 1e-6)
    def t_disc(r):
        xs = [r.choice([-10, -5, 0, 5, 10, 20]) for _ in range(4)]
        if len(set(xs)) < 4: return False
        ps = r.choice([[0.1, 0.2, 0.3, 0.4], [0.4, 0.3, 0.2, 0.1], [0.25, 0.25, 0.25, 0.25], [0.2, 0.3, 0.4, 0.1]])
        mu = sum(p * x for p, x in zip(ps, xs)); v = sum(p * x * x for p, x in zip(ps, xs)) - mu * mu; ind = sum(p * (x - mu) ** 2 for p, x in zip(ps, xs))
        return C('qa_disc', 'qa2', "Diskrete Rendite X mit Werten " + ", ".join(str(x) for x in xs) + " (in %) und Wahrscheinlichkeiten " + ", ".join(pct(p,0) for p in ps) + ". Varianz (in %²)?",
                 v, [sum(p * x * x for p, x in zip(ps, xs)), sqrt(v), mu], fx(2), r"$\mathrm{Var}=E[X^2]-E[X]^2$.", ind, 1e-9)
    def t_corr(r):
        x = [r.randint(1, 12) for _ in range(6)]; y = [round(a * r.choice([0.5, 1, 1.5]) + r.randint(-3, 3), 1) for a in x]
        if len(set(x)) < 3 or len(set(y)) < 3: return False
        mx, my = sum(x) / 6, sum(y) / 6
        v = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sqrt(sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y)); ind = st.correlation(x, y)
        return C('qa_corr', 'qa4', f"Beobachtungen X: {', '.join(str(a) for a in x)}; Y: {', '.join(de(b,1) for b in y)}. Stichprobenkorrelation?",
                 v, [v * v, v / 2, -v if v else 0.1], fx(2), r"$\rho=\frac{\sum(x-\bar x)(y-\bar y)}{\sqrt{\sum(x-\bar x)^2\sum(y-\bar y)^2}}$.", ind, 1e-9)
    def t_varlin(r):
        a = r.choice([1, 2, 3]); b = r.choice([-2, -1, 2, 3]); sx = r.choice([2, 3, 4]); sy = r.choice([1, 2, 5]); rho = r.choice([-0.5, 0.2, 0.6])
        v = a * a * sx * sx + b * b * sy * sy + 2 * a * b * rho * sx * sy
        cov = [[sx * sx, rho * sx * sy], [rho * sx * sy, sy * sy]]; w = [a, b]; ind = sum(w[i] * cov[i][j] * w[j] for i in range(2) for j in range(2))
        return C('qa_varlin', 'qa4', f"σ(X) = {sx}, σ(Y) = {sy}, Korrelation {de(rho,1)}. Var({a}X {'+' if b>0 else '−'} {abs(b)}Y)?",
                 v, [a * a * sx * sx + b * b * sy * sy, (a * sx + b * sy) ** 2, a * a * sx * sx + b * b * sy * sy - 2 * a * b * rho * sx * sy], fx(2), r"$a^2\sigma_X^2+b^2\sigma_Y^2+2ab\,\rho\sigma_X\sigma_Y$.", ind, 1e-9)
    def t_ols(r):
        x = [1, 2, 3, 4, 5, 6][:r.choice([5, 6])]; b0 = r.choice([1, 2, 3]); b1 = r.choice([0.5, 1.5, 2, -1]); y = [round(b0 + b1 * a + r.choice([-1, -0.5, 0, 0.5, 1]), 1) for a in x]
        n = len(x); mx, my = sum(x) / n, sum(y) / n
        v = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sum((a - mx) ** 2 for a in x); ind = st.linear_regression(x, y).slope
        return C('qa_ols', 'qa6', f"Regression y auf x mit Daten x = {', '.join(map(str,x))} und y = {', '.join(de(b,1) for b in y)}. OLS-Steigung?",
                 v, [my / mx, st.correlation(x, y), v * v], fx(3), r"$\hat\beta_1=\mathrm{Cov}(x,y)/\mathrm{Var}(x)$.", ind, 1e-9)
    def t_r2(r):
        x = [1, 2, 3, 4, 5, 6]; y = [round(2 + r.choice([0.5, 1, 2]) * a + r.choice([-1.5, -1, 0, 1, 1.5]), 1) for a in x]
        rho = st.correlation(x, y); v = rho * rho; fit = st.linear_regression(x, y); my = sum(y) / 6
        ssr = sum((b - (fit.intercept + fit.slope * a)) ** 2 for a, b in zip(x, y)); tss = sum((b - my) ** 2 for b in y); ind = 1 - ssr / tss
        return C('qa_r2', 'qa6', f"Regression mit x = 1…6 und y = {', '.join(de(b,1) for b in y)}. Bestimmtheitsmaß R²?",
                 v, [rho, 1 - v, sqrt(v) / 2], fx(3), r"Einfache Regression: $R^2=\rho_{xy}^2=1-SSR/TSS$.", ind, 1e-9)
    def t_adjr2(r):
        n = r.choice([30, 40, 60, 100]); k = r.choice([2, 3, 5]); r2 = r.choice([0.4, 0.55, 0.7, 0.85])
        v = 1 - (1 - r2) * (n - 1) / (n - k - 1); tss = 100.0; ssr = (1 - r2) * tss; ind = 1 - (ssr / (n - k - 1)) / (tss / (n - 1))
        return C('qa_adjr2', 'qa7', f"Multiple Regression mit n = {n} Beobachtungen, k = {k} Regressoren, R² = {de(r2,2)}. Korrigiertes R²?",
                 v, [r2, 1 - (1 - r2) * (n - 1) / (n - k), 1 - (1 - r2) * n / (n - k - 1)], fx(4), r"$\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}$.", ind, 1e-9)
    def t_ewma(r):
        lam = r.choice([0.94, 0.97, 0.9]); s0 = r.choice([1.0, 1.2, 1.5]); rs = [r.choice([-2, -1, 0.5, 1.5, 2.5]) for _ in range(3)]
        v = s0 * s0
        for x in rs: v = lam * v + (1 - lam) * x * x
        ind = lam**3 * s0 * s0 + (1 - lam) * sum(lam ** (2 - i) * rs[i] ** 2 for i in range(3)); v = sqrt(v); ind = sqrt(ind)
        return C('qa_ewma', 'qa9', f"EWMA mit λ = {de(lam,2)}. Anfangs-Tagesvolatilität {de(s0,1)} %. Tagesrenditen der nächsten drei Tage (in %): {', '.join(de(x,1) for x in rs)}. Geschätzte Volatilität nach Tag 3 (in %)?",
                 v, [sqrt(lam * s0 * s0 + (1 - lam) * rs[-1] ** 2), sqrt(sum(x * x for x in rs) / 3), abs(rs[-1])], fx(3), r"$\sigma_n^2=\lambda\sigma_{n-1}^2+(1-\lambda)r_{n-1}^2$ dreimal anwenden.", ind, 1e-9)
    def t_garch(r):
        om = r.choice([0.000002, 0.000004]); al = r.choice([0.06, 0.08]); be = r.choice([0.88, 0.9]); s0 = r.choice([1.5, 2.0, 0.8]); k = r.choice([5, 10, 20])
        vl = om / (1 - al - be); v = sqrt((vl + (al + be) ** k * ((s0 / 100) ** 2 - vl)) ) * 100
        x = (s0 / 100) ** 2
        for _ in range(k): x = om + (al + be) * x if False else x + (al + be - 1) * (x - vl)
        ind = sqrt(x) * 100
        return C('qa_garch', 'qa9', f"GARCH(1,1): ω = {om:.6f}, α = {de(al,2)}, β = {de(be,2)}. Aktuelle Tagesvolatilität {de(s0,1)} %. Prognose der Tagesvolatilität in {k} Tagen (in %)?",
                 v, [sqrt(vl) * 100, s0, sqrt(vl + (al + be) * ((s0 / 100) ** 2 - vl)) * 100], fx(2), r"$E[\sigma^2_{n+k}]=V_L+(\alpha+\beta)^k(\sigma_n^2-V_L)$, $V_L=\omega/(1-\alpha-\beta)$.", ind, 1e-7)
    def t_ar1(r):
        c = r.choice([1, 2, 3]); ph = r.choice([0.5, 0.7, 0.8, 0.9]); s = r.choice([1, 2])
        v = c / (1 - ph); x = 0.0
        for _ in range(3000): x = c + ph * x
        return C('qa_ar1', 'qa8', f"AR(1)-Prozess $y_t = {c} + {de(ph,1)}\\,y_{{t-1}} + \\varepsilon_t$. Langfristiger Mittelwert?",
                 v, [c * ph, c / (1 + ph), c / ph], fx(2), r"$\mu=c/(1-\phi)$.", x, 1e-6)
    def t_ar1v(r):
        ph = r.choice([0.5, 0.6, 0.8, 0.9]); s = r.choice([1, 2, 3])
        v = s * s / (1 - ph * ph); x = 0.0
        for _ in range(4000): x = ph * ph * x + s * s
        return C('qa_ar1v', 'qa8', f"AR(1) mit φ = {de(ph,1)} und Innovationsvarianz σ² = {s*s}. Unbedingte Varianz?",
                 v, [s * s / (1 - ph), s * s / (1 - ph) ** 2, s * s * (1 + ph)], fx(2), r"$\mathrm{Var}(y)=\sigma^2/(1-\phi^2)$.", x, 1e-6)
    def t_ma1(r):
        th = r.choice([0.3, 0.5, 0.8, -0.4, -0.6]); s2 = 1.0
        g0 = s2 * (1 + th * th); g1 = th * s2; v = th / (1 + th * th); ind = g1 / g0
        return C('qa_ma1', 'qa8', f"MA(1)-Prozess $y_t=\\varepsilon_t+{de(th,1)}\\,\\varepsilon_{{t-1}}$. Autokorrelation erster Ordnung?",
                 v, [th, th * th, th / (1 + th) if th != -1 else 0.1], fx(3), r"$\rho_1=\theta/(1+\theta^2)$, ab Lag 2 gleich null.", ind, 1e-12)
    def t_n(r):
        z = Ninv(0.975); s = r.choice([10, 15, 20]); E = r.choice([1, 2, 3])
        v = (z * s / E) ** 2; n = 1
        while z * s / sqrt(n) > E: n += 1
        return C('qa_n', 'qa5', f"Wie viele Beobachtungen braucht man mindestens, damit der Halbwert eines 95 %-Konfidenzintervalls höchstens {E} beträgt (σ = {s}, z = 1,96, aufgerundet)?",
                 float(-(-v // 1)), [float(round(z * s / E)), float(s * s / (E * E)), float(round(v / 2))], fx(0), r"$n\ge(z\sigma/E)^2$, aufrunden.", float(n), 0.5)
    def t_logret(r):
        p0 = r.choice([80, 100, 120]); ps = [round(p0 * r.choice([0.95, 1.03, 1.06, 0.98, 1.1]), 2)]
        for _ in range(3): ps.append(round(ps[-1] * r.choice([0.93, 1.02, 1.05, 1.08]), 2))
        v = sum(log(b / a) for a, b in zip([p0] + ps[:-1], ps)); ind = log(ps[-1] / p0)
        return C('qa_logret', 'qa9', f"Kurse: {de(p0,0)}, {', '.join(de(p,2) for p in ps)}. Kumulierte stetige (Log-)Rendite über alle vier Perioden?",
                 v, [ps[-1] / p0 - 1, sum(b / a - 1 for a, b in zip([p0] + ps[:-1], ps)) / 4, log(ps[-1] / p0) / 4], fp(2), r"Log-Renditen sind additiv: $\ln(P_T/P_0)$.", ind, 1e-9)
    def t_lognorm(r):
        s0 = r.choice([50, 100]); m = r.choice([0.04, 0.06, 0.08]); s = r.choice([0.2, 0.3, 0.4])
        v = s0 * exp(m + s * s / 2)
        ind = simpson(lambda z: s0 * exp(m + s * z) * exp(-z * z / 2) / sqrt(2 * pi), -9, 9, 4000)
        return C('qa_lognorm', 'qa3', f"ln(S_T/S₀) ~ N({de(m,2)}; {de(s*s,2)}) (Varianz), S₀ = {s0}. Erwartungswert von S_T?",
                 v, [s0 * exp(m), s0 * (1 + m), s0 * exp(m - s * s / 2)], fx(2), r"$E[S_T]=S_0e^{\mu+\sigma^2/2}$ (Lognormalverteilung).", ind, 1e-6)
    def t_cheb(r):
        k = r.choice([2, 2.5, 3, 4]); v = 1 / (k * k)
        return C('qa_cheb', 'qa2', f"Nach Tschebyschow: Höchstens welcher Anteil einer beliebigen Verteilung (endliche Varianz) liegt mehr als {de(k,1)} Standardabweichungen vom Mittelwert entfernt?",
                 v, [2 * (1 - N(k)), 1 / k, 1 / (k * k * 2)], fp(1), r"$P(|X-\mu|\ge k\sigma)\le 1/k^2$.", float(F(1) / F(round(k * k * 4), 4)), 1e-12)

    for n, f in [(4, t_bayes), (4, t_binom), (3, t_binom_ge), (4, t_pois), (4, t_normp), (3, t_normq), (3, t_ci), (3, t_tstat), (3, t_ztest), (3, t_disc), (3, t_corr), (3, t_varlin),
                 (3, t_ols), (3, t_r2), (3, t_adjr2), (3, t_ewma), (3, t_garch), (3, t_ar1), (3, t_ar1v), (3, t_ma1), (3, t_n), (3, t_logret), (3, t_lognorm), (2, t_cheb)]:
        run(G, f.__name__, n, f, tries=250)
