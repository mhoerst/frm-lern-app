"""Gemeinsame Hilfen für parametrisierte Rechenfragen.
Jede Frage trägt zwei unabhängig berechnete Werte (primär + Gegenprobe); nur bei Übereinstimmung
(Toleranz UND identische Anzeige-Rundung) wird sie übernommen, sonst landet sie in DROPPED."""
import random, hashlib, re
from math import exp, log, sqrt, comb, factorial, pi
from statistics import NormalDist
N = NormalDist().cdf
Ninv = NormalDist().inv_cdf
phi = NormalDist().pdf

DROPPED = []          # (template, Grund, Fragetext)
STATS = {}            # template -> {'ok':n,'dropped':n}

def de(x, d=2, grp=True):
    s = f"{abs(x):,.{d}f}"
    s = s.replace(',', '§').replace('.', ',').replace('§', '.') if grp else s.replace(',', '').replace('.', ',')
    if float(s.replace('.', '').replace(',', '.')) == 0: return s
    return ('−' if x < 0 else '') + s
def pct(x, d=2): return de(x * 100, d) + ' %'
def fx(d=2): return lambda v: de(v, d)
def fp(d=2): return lambda v: pct(v, d)
def fm(d=2, unit=''): return lambda v: de(v, d) + unit

def simpson(f, a, b, n=2000):
    h = (b - a) / n; s = f(a) + f(b)
    for i in range(1, n): s += f(a + i * h) * (4 if i % 2 else 2)
    return s * h / 3

def bsm_call(S, K, r, s, T, q=0.0):
    d1 = (log(S / K) + (r - q + s * s / 2) * T) / (s * sqrt(T)); d2 = d1 - s * sqrt(T)
    return S * exp(-q * T) * N(d1) - K * exp(-r * T) * N(d2)
def bsm_put(S, K, r, s, T, q=0.0):
    d1 = (log(S / K) + (r - q + s * s / 2) * T) / (s * sqrt(T)); d2 = d1 - s * sqrt(T)
    return K * exp(-r * T) * N(-d2) - S * exp(-q * T) * N(-d1)

def bisect(f, lo, hi, it=200):
    flo = f(lo)
    for _ in range(it):
        mid = (lo + hi) / 2; fm_ = f(mid)
        if (fm_ > 0) == (flo > 0): lo, flo = mid, fm_
        else: hi = mid
    return (lo + hi) / 2

def ternary_min(f, lo, hi, it=200):
    for _ in range(it):
        a = lo + (hi - lo) / 3; b = hi - (hi - lo) / 3
        if f(a) < f(b): hi = b
        else: lo = a
    return (lo + hi) / 2

def _fix_math(text):
    def fix(m):
        d, body = m.group(1), m.group(2)
        body = re.sub(r'(?<!\\)%', r'\\%', body)
        body = re.sub(r'(?<=\d),(?=\d)', '{,}', body)
        return d + body + d
    return re.sub(r'(\$\$?)(.+?)\1', fix, text, flags=re.S)

class Gen:
    """Sammelt Fragen eines Bereichs."""
    def __init__(self, area): self.area = area; self.items = []; self.seen = set()
    def add(self, tpl, topic, q, correct, wrongs, fmt, expl, indep, tol):
        """correct: Hauptrechnung, indep: unabhängige Gegenprobe, tol: absolute Toleranz."""
        st = STATS.setdefault(tpl, {'ok': 0, 'dropped': 0})
        if q in self.seen: return False
        if not abs(indep - correct) <= tol or fmt(indep) != fmt(correct):
            st['dropped'] += 1; DROPPED.append((tpl, f'Hauptrechnung {correct!r} ≠ Gegenprobe {indep!r}', q[:90])); return False
        rng = random.Random(hashlib.sha1(q.encode()).hexdigest())
        txt = [fmt(correct)]; 
        for w in list(wrongs) + [correct * f for f in (0.5, 2, 1.1, 0.9, 1.25, 0.8, 3, 0.25)]:
            t = fmt(w)
            if t not in txt and abs(w - correct) > 0: txt.append(t)
            if len(txt) == 4: break
        if len(txt) < 4:
            st['dropped'] += 1; DROPPED.append((tpl, 'Distraktoren nicht eindeutig', q[:90])); return False
        opts = txt[:]; rng.shuffle(opts); a = opts.index(txt[0]); right = txt[0]
        def check(indep=indep, correct=correct, fmt=fmt, opts=opts, a=a, tol=tol):
            return abs(indep - correct) <= tol and fmt(indep) == opts[a]
        self.items.append(dict(topic=topic, q=q, o=opts, a=a, e=_fix_math(expl), check=check, tpl=tpl))
        self.seen.add(q); st['ok'] += 1; return True

def run(gen, tpl, n, fn, tries=60):
    """Ruft fn(rng, i) bis n Fragen akzeptiert wurden."""
    rng = random.Random(tpl); got = 0; t = 0
    while got < n and t < tries:
        t += 1
        if fn(rng): got += 1
    return got
