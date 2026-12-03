#!/usr/bin/env python3
"""Erzeugt public/js/data/mocks_extra.js: Mock-Prüfungen 5–8 (je 100 eigene Fragen, die sonst nirgends vorkommen)
und prüft jede Rechenfrage doppelt (Hauptrechnung vs. unabhängige Gegenprobe).
Aufruf: python3 tools/build_mocks.py [--verify-only]"""
import json, sys, pathlib, re, collections
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'content'))
from mock.assemble import build, QUOTA
from gen.core import DROPPED
VERIFY_ONLY = '--verify-only' in sys.argv
CUR = (ROOT / 'public/js/curriculum.js').read_text()
UNIT_IDS = set(re.findall(r"id: '([a-z]+\d+)', area", CUR))
WEIGHT = {'FRM': 0.20, 'QA': 0.20, 'FMP': 0.30, 'VRM': 0.30}

exams, pools = build()
errors = []
# Fragenbank-Texte laden, um Überschneidungen auszuschließen
bank_txt = (ROOT / 'public/js/data/content.js').read_text()
bank_q = {q['q'] for q in json.loads(re.search(r'export const QUESTIONS = (\[.*?\]);\n', bank_txt, re.S).group(1))}
shape = lambda t: re.sub(r'[\d.,]+', '#', t)
bank_shape = {shape(t) for t in bank_q}
all_ids, all_q = [], []
checks = 0; max_abs = 0.0; max_rel = 0.0; per_tpl = collections.Counter()
print('Prüfung   Fragen  FRM  QA  FMP  VRM  | Rechen  Konzept | Themen')
for ex in exams:
    qs = ex['questions']
    by_area = collections.Counter(q['area'] for q in qs)
    kinds = collections.Counter(q['kind'] for q in qs)
    topics = len({q['topic'] for q in qs})
    print(f"{ex['id']:<9} {len(qs):>6}  {by_area['FRM']:>3} {by_area['QA']:>3} {by_area['FMP']:>4} {by_area['VRM']:>4}  | {kinds['calc']:>6} {kinds['concept']:>8} | {topics}/{len(UNIT_IDS)}")
    if len(qs) != 100: errors.append(f"{ex['id']}: {len(qs)} statt 100 Fragen")
    for a, w in WEIGHT.items():
        if by_area[a] != round(100 * w): errors.append(f"{ex['id']}: {a} {by_area[a]} statt {round(100*w)}")
    for q in qs:
        all_ids.append(q['id']); all_q.append(q['q'])
        if q['topic'] not in UNIT_IDS: errors.append('unbekanntes Thema ' + q['topic'])
        if len(q['options']) != 4 or len(set(q['options'])) != 4: errors.append('Optionen: ' + q['q'][:60])
        if not 0 <= q['answer'] < 4: errors.append('Antwortindex: ' + q['q'][:60])
        if q['q'] in bank_q: errors.append('identisch mit Fragenbank: ' + q['q'][:60])
        if q['kind'] == 'calc':
            checks += 1; per_tpl[q['_tpl']] += 1
            n = q['_num']
            if not q['_check'](): errors.append('PRÜFUNG FEHLGESCHLAGEN: ' + q['q'][:80])
            d = abs(n['haupt'] - n['gegenprobe']); max_abs = max(max_abs, d)
            if abs(n['haupt']) > 1e-12: max_rel = max(max_rel, d / abs(n['haupt']))
            if n['anzeige'] != q['options'][q['answer']].replace('{,}', ','): errors.append('Anzeige ≠ richtige Option: ' + q['q'][:60])
if len(set(all_ids)) != len(all_ids): errors.append('doppelte IDs')
if len(set(all_q)) != len(all_q): errors.append('doppelte Fragetexte')
total = sum(len(e['questions']) for e in exams)
print(f"Gesamt: {total} Fragen in {len(exams)} Prüfungen, {checks} Rechenfragen doppelt nachgerechnet "
      f"(Hauptrechnung vs. unabhängige Gegenprobe, max. Abweichung {max_abs:.2e} absolut / {max_rel:.2e} relativ), "
      f"{len([d for d in DROPPED if d[0].startswith('mk_')])} Kandidaten wegen Abweichung/Mehrdeutigkeit verworfen, "
      f"{len(per_tpl)} Rechenvorlagen, Überschneidung mit Fragenbank (Mocks 1–4 sind Teil davon): {sum(1 for q in all_q if q in bank_q)} identisch, "
      f"{sum(1 for q in all_q if shape(q) in bank_shape)} mit gleichem Wortlaut bis auf Zahlen")
report = {'pruefungen': [{'id': e['id'], 'fragen': len(e['questions']), 'je_bereich': dict(collections.Counter(q['area'] for q in e['questions'])),
                          'rechen': sum(q['kind'] == 'calc' for q in e['questions']), 'konzept': sum(q['kind'] == 'concept' for q in e['questions'])} for e in exams],
          'rechenfragen_geprueft': checks, 'max_abweichung_absolut': max_abs, 'max_abweichung_relativ': max_rel,
          'verworfen': [{'vorlage': t, 'grund': g, 'frage': q} for t, g, q in DROPPED if t.startswith('mk_')],
          'vorlagen': dict(per_tpl), 'pools': pools, 'quoten_je_pruefung': {a: {'rechen': c, 'konzept': k} for a, (c, k) in QUOTA.items()}}
(ROOT / 'content/mock_extra_report.json').write_text(json.dumps(report, ensure_ascii=False, indent=1))
if errors:
    print('\n'.join(errors)); sys.exit(1)
if VERIFY_ONLY:
    print('MOCK VERIFY OK'); sys.exit(0)
clean = [{'id': e['id'], 'title': e['title'], 'exclusive': True, 'questions': [{k: v for k, v in q.items() if not k.startswith('_')} for q in e['questions']]} for e in exams]
out = ROOT / 'public/js/data/mocks_extra.js'
out.write_text('// Automatisch erzeugt (npm run mocks) – Mock-Prüfungen 5–8: exklusive Fragen, Rechenfragen doppelt geprüft\n'
               f'export const EXTRA_MOCKS = {json.dumps(clean, ensure_ascii=False, indent=0)};\n')
print(f'→ {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)')
