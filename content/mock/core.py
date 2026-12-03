"""Kern für die vier festen Mock-Prüfungen.
Jede Rechenfrage wird zweimal unabhängig in Python berechnet (Hauptrechnung + Gegenprobe mit anderem
Rechenweg). Sie wird nur übernommen, wenn beide Werte innerhalb der Toleranz liegen UND auf dieselbe
angezeigte Antwort runden. Jede Prüfung wird mit Methode und beiden Werten protokolliert."""
import random, hashlib, re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from gen.core import de, pct, fx, fp, fm, simpson, bsm_call, bsm_put, bisect, ternary_min, _fix_math, N, Ninv, phi  # noqa: F401
from math import exp, log, sqrt, comb, factorial, pi  # noqa: F401

RECORDS = []   # Protokoll aller angenommenen Rechenfragen
DROPPED = []   # (Vorlage, Grund, Frage)

def money(d=2, unit=''):
    return lambda v: de(v, d) + unit

class MockGen:
    """Sammelt die Rechenfragen eines Bereichs (alle Vorlagen, mehrere Varianten je Vorlage)."""
    def __init__(self, area):
        self.area = area; self.items = []; self.seen = set()

    def add(self, tpl, topic, q, correct, wrongs, fmt, expl, indep, tol, method):
        if q in self.seen:
            return False
        if not (abs(indep - correct) <= tol) or fmt(indep) != fmt(correct):
            DROPPED.append((tpl, f'Hauptrechnung {correct!r} ≠ Gegenprobe {indep!r}', q[:90])); return False
        rng = random.Random(hashlib.sha1(('mock' + q).encode()).hexdigest())
        txt = [fmt(correct)]
        for w in list(wrongs) + [correct * f for f in (1.1, 0.9, 1.25, 0.8, 0.5, 2, 1.5, 0.67)]:
            t = fmt(w)
            if t not in txt and abs(w - correct) > 1e-12:
                txt.append(t)
            if len(txt) == 4:
                break
        if len(txt) < 4:
            DROPPED.append((tpl, 'Distraktoren nicht eindeutig', q[:90])); return False
        opts = txt[:]; rng.shuffle(opts); a = opts.index(txt[0])
        self.items.append(dict(topic=topic, q=_fix_math(q), o=opts, a=a, e=_fix_math(expl), tpl=tpl, kind='calc',
                               verify=dict(vorlage=tpl, hauptrechnung=correct, gegenprobe=indep, toleranz=tol, methode=method,
                                           antwort=opts[a], abweichung=abs(indep - correct))))
        self.seen.add(q); return True

def variants(gen, fn, n, seed, tries=400):
    """Erzeugt n akzeptierte Varianten einer Vorlage (deterministisch über seed)."""
    rng = random.Random('mock-' + seed); got = 0; t = 0
    while got < n and t < tries:
        t += 1
        before = len(gen.items)
        if fn(rng) and len(gen.items) > before:
            gen.items[-1]['variant'] = got; got += 1
    return got
