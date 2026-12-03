"""Stellt 4 zusätzliche, exklusive Mock-Prüfungen (Nr. 5–8) à 100 Fragen nach GARP-Gewichten zusammen (20/20/30/30).
Die Fragen kommen nur hier vor – nicht in der Fragenbank und nicht in den Mocks 1–4."""
import random, hashlib
from gen.core import _fix_math, DROPPED, STATS
from .util import MockGen
from . import calc_frm, calc_qa, calc_fmp, calc_vrm, concept_frm, concept_qa, concept_fmp, concept_vrm

N_EXAMS = 4
# je Prüfung: (Rechenfragen, Konzeptfragen) pro Bereich
QUOTA = {'FRM': (7, 13), 'QA': (12, 8), 'FMP': (17, 13), 'VRM': (19, 11)}
CALC = {'FRM': calc_frm, 'QA': calc_qa, 'FMP': calc_fmp, 'VRM': calc_vrm}
CONCEPT = {'FRM': concept_frm, 'QA': concept_qa, 'FMP': concept_fmp, 'VRM': concept_vrm}

def qid(text):
    return 'm_' + hashlib.sha1(text.encode()).hexdigest()[:10]

def concept_items(area):
    out = []
    for topic, q, right, wrongs, e in CONCEPT[area].QUESTIONS:
        opts = [right] + list(wrongs)
        rng = random.Random('mock-concept:' + q); rng.shuffle(opts)
        out.append(dict(topic=topic, q=q, o=opts, a=opts.index(right), e=e, tpl='concept'))
    return out

def deal(items, quota, key):
    """Reihum auf die Prüfungen verteilen (sortiert nach key), danach je Prüfung auf quota kürzen."""
    items = sorted(items, key=key)
    exams = [[] for _ in range(N_EXAMS)]
    for i, it in enumerate(items): exams[i % N_EXAMS].append(it)
    spare = [it for ex in exams for it in ex[quota:]]
    return [ex[:quota] for ex in exams], spare

def build():
    exams = [[] for _ in range(N_EXAMS)]
    pools = {}
    for area, (nc, nk) in QUOTA.items():
        G = MockGen(area); CALC[area].build(G)
        calc = [dict(it, kind='calc') for it in G.items]
        order = {t: i for i, t in enumerate(dict.fromkeys(it['tpl'] for it in calc))}
        dealt_c, spare_c = deal(calc, nc, key=lambda it: (order[it['tpl']], calc.index(it)))
        conc = [dict(it, kind='concept') for it in concept_items(area)]
        dealt_k, spare_k = deal(conc, nk, key=lambda it: (int(it['topic'][len(area):]) if it['topic'][len(area):].isdigit() else 0, conc.index(it)))
        pools[area] = {'rechen_erzeugt': len(calc), 'konzept_vorhanden': len(conc), 'reserve_rechen': len(spare_c), 'reserve_konzept': len(spare_k)}
        for e in range(N_EXAMS):
            for it in dealt_c[e] + dealt_k[e]: exams[e].append(dict(it, area=area))
    out = []
    for e, items in enumerate(exams):
        rng = random.Random(f'mock-order:{e}')
        rng.shuffle(items)
        # Interleaving: möglichst keine zwei Fragen desselben Themas direkt hintereinander
        for i in range(1, len(items)):
            if items[i]['topic'] == items[i - 1]['topic']:
                for j in range(i + 1, len(items)):
                    if items[j]['topic'] != items[i - 1]['topic'] and (i + 1 >= len(items) or items[j]['topic'] != items[i + 1]['topic']):
                        items[i], items[j] = items[j], items[i]; break
        qs = []
        for it in items:
            qs.append({'id': qid(it['q']), 'area': it['area'], 'topic': it['topic'], 'kind': it['kind'], 'q': _fix_math(it['q']),
                       'options': [_fix_math(o) for o in it['o']], 'answer': it['a'], 'explanation': _fix_math(it['e']),
                       '_check': it.get('check'), '_num': it.get('num'), '_tpl': it['tpl']})
        out.append({'id': f'x{e + 1}', 'title': f'Mock-Prüfung {e + 5}', 'exclusive': True, 'questions': qs})
    return out, pools
