"""Setzt die Fragen je Bereich zusammen: Konzeptfragen + verifizierte Rechenfragen, gekürzt auf die Zielzahl (20/20/30/30)."""
from .core import Gen, DROPPED, STATS
from . import calc_frm, calc_qa, calc_fmp, calc_vrm, concept_q
TARGET = {'FRM': 100, 'QA': 100, 'FMP': 150, 'VRM': 150}
_cache = {}

def questions(area):
    if area in _cache: return _cache[area]
    G = Gen(area)
    {'FRM': calc_frm, 'QA': calc_qa, 'FMP': calc_fmp, 'VRM': calc_vrm}[area].build(G)
    calc = G.items
    concept = [dict(topic=t, q=q, o=[c] + w, a=0, e=e, tpl='concept') for t, q, c, w, e in getattr(concept_q, area)]
    import random
    for c in concept:
        rng = random.Random(c['q']); correct = c['o'][0]; rng.shuffle(c['o']); c['a'] = c['o'].index(correct)
    need = max(0, TARGET[area] - len(concept))
    if len(calc) > need:  # reihum aus den Vorlagen entfernen, damit alle Themen erhalten bleiben
        by = {}
        for it in calc: by.setdefault(it['tpl'], []).append(it)
        keep = []; i = 0
        while len(keep) < need:
            for k in list(by):
                if i < len(by[k]) and len(keep) < need: keep.append(by[k][i])
            i += 1
        calc = [it for it in calc if it in keep]
    _cache[area] = concept + calc
    return _cache[area]
