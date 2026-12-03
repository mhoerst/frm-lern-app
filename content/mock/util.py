"""Hilfen für Mock-Rechenfragen: eigener Zufalls-Seed je Vorlage, Fraction-Gegenproben."""
import random
from fractions import Fraction as Fr
from gen.core import *  # noqa: F401,F403  (de, pct, fx, fp, N, Ninv, phi, simpson, bisect, bsm_call, bsm_put, ternary_min, Gen)

def produce(G, tpl, n, fn, tries=200):
    """Ruft fn(rng) bis n Fragen akzeptiert wurden (Seed 'mock:'+tpl, unabhängig von der Fragenbank)."""
    rng = random.Random('mock:' + tpl); got = 0; t = 0
    while got < n and t < tries:
        t += 1
        try:
            ok = fn(rng)
        except (ZeroDivisionError, ValueError):
            ok = False
        if ok: got += 1
    return got

def F(x):
    """Dezimalzahl exakt als Bruch (über die String-Darstellung, keine Binärrundung)."""
    return Fr(str(x))

class MockGen(Gen):
    """Gen mit Protokoll der beiden Rechenwege (für den Prüfbericht)."""
    def add(self, tpl, topic, q, correct, wrongs, fmt, expl, indep, tol):
        n = len(self.items)
        ok = super().add(tpl, topic, q, correct, wrongs, fmt, expl, indep, tol)
        if ok and len(self.items) > n:
            self.items[-1]['num'] = {'haupt': correct, 'gegenprobe': indep, 'toleranz': tol, 'anzeige': fmt(correct)}
        return ok
