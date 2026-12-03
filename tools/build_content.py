#!/usr/bin/env python3
"""Erzeugt public/js/data/content.js aus content/*.py und prüft alle Rechenfragen."""
import hashlib, json, re, sys, importlib.util, pathlib
VERIFY_ONLY = '--verify-only' in sys.argv
ROOT = pathlib.Path(__file__).resolve().parent.parent
CUR = (ROOT / 'public/js/curriculum.js').read_text()
UNIT_IDS = set(re.findall(r"id: '([a-z]+\d+)', area", CUR))

def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / 'content' / f'{name}.py')
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

def hid(prefix, text):
    return prefix + hashlib.sha1(text.encode()).hexdigest()[:10]

cards, questions, errors, checks, verified_new = [], [], [], 0, 0
new_q_by_area, new_c_by_area = {}, {}
calc_ids, mock_ids = set(), set()
for name in ['frm', 'qa', 'fmp', 'vrm', 'new_frm', 'new_qa', 'new_fmp', 'new_vrm', 'new_mock_frm', 'new_mock_qa', 'new_mock_fmp', 'new_mock_vrm']:
    m = load(name)
    for topic, front, back in m.CARDS:
        if name.startswith('new_'): new_c_by_area[m.AREA] = new_c_by_area.get(m.AREA, 0) + 1
        if topic not in UNIT_IDS: errors.append(f'unknown topic {topic}')
        cards.append({'id': hid('c_', front), 'area': m.AREA, 'topic': topic, 'front': front, 'back': back})
    for q in m.QUESTIONS:
        if name.startswith('new_'): new_q_by_area[m.AREA] = new_q_by_area.get(m.AREA, 0) + 1
        if q['topic'] not in UNIT_IDS: errors.append(f"unknown topic {q['topic']}")
        if len(q['o']) != 4 or len(set(q['o'])) != 4: errors.append('options: ' + q['q'][:60])
        if not 0 <= q['a'] < 4: errors.append('answer idx: ' + q['q'][:60])
        if 'check' in q:
            checks += 1
            if not q['check'](): errors.append('CHECK FAILED: ' + q['q'][:80])
            if name.startswith('new_'): verified_new += 1
        qid = hid('q_', q['q'])
        if 'check' in q: calc_ids.add(qid)
        if name.startswith('new_mock_'): mock_ids.add(qid)
        questions.append({'id': qid, 'area': m.AREA, 'topic': q['topic'], 'q': q['q'], 'options': q['o'], 'answer': q['a'], 'explanation': q['e']})

p2 = load('cards_p2'); p2_cards = []
sec_ids = {k for k, _ in p2.SECTIONS}
for sec, front, back in p2.CARDS:
    if sec not in sec_ids: errors.append(f'unknown p2 section {sec}')
    p2_cards.append({'id': hid('p_', front), 'section': sec, 'front': front, 'back': back})
if len({c['id'] for c in p2_cards}) != len(p2_cards): errors.append('duplicate p2 ids')
all_fronts = [c['front'] for c in cards] + [c['front'] for c in p2_cards]
if len(all_fronts) != len(set(all_fronts)): errors.append('duplicate card fronts')
gen = importlib.import_module('gen.core') if False else None
for coll in (cards, questions):
    ids = [x['id'] for x in coll]
    if len(ids) != len(set(ids)): errors.append('duplicate ids')
missing_cards = UNIT_IDS - {c['topic'] for c in cards}
missing_q = UNIT_IDS - {q['topic'] for q in questions}
if missing_cards: errors.append(f'units without cards: {sorted(missing_cards)}')
if missing_q: errors.append(f'units without questions: {sorted(missing_q)}')
sys.path.insert(0, str(ROOT / 'content'))
if len({q['q'] for q in questions}) != len(questions): errors.append('duplicate question texts')
from gen.core import DROPPED, STATS
from mockbuild import build_mocks, build_formulas
mocks, mock_report = build_mocks(questions, calc_ids, mock_ids, UNIT_IDS, CUR, errors)
formulas, formula_report = build_formulas(cards, UNIT_IDS, errors)
report = {'neue_rechenfragen_verifiziert': verified_new, 'verwerfen': [{'vorlage': t, 'grund': g, 'frage': q} for t, g, q in DROPPED],
          'vorlagen': STATS, 'neue_fragen_je_bereich': new_q_by_area, 'neue_karten_je_bereich': new_c_by_area, 'karten_gesamt': len(cards), 'fragen_gesamt': len(questions), 'part2_karten': len(p2_cards), 'mocks': mock_report, 'formelsammlung': formula_report}
(ROOT / 'content/verification_report.json').write_text(json.dumps(report, ensure_ascii=False, indent=1))
if errors:
    print('\n'.join(errors)); sys.exit(1)
if VERIFY_ONLY:
    print(f'VERIFY OK: {len(mocks)} Mocks, {len(formulas)} Formeln; {checks} Rechenprüfungen bestanden ({verified_new} davon neue, doppelt berechnete), {len(DROPPED)} wegen Prüfungsfehler verworfen'); sys.exit(0)
out = ROOT / 'public/js/data/content.js'
out.write_text('// Automatisch erzeugt aus content/*.py – nicht von Hand bearbeiten (npm run content)\n'
               f'export const CARDS = {json.dumps(cards, ensure_ascii=False, indent=0)};\n'
               f'export const QUESTIONS = {json.dumps(questions, ensure_ascii=False, indent=0)};\n')
(ROOT / 'public/js/data/part2.js').write_text('// Automatisch erzeugt (npm run content): Part-2-Vorschau Marktrisiko\n'
               f'export const PART2_SECTIONS = {json.dumps([{"id": k, "title": t} for k, t in p2.SECTIONS], ensure_ascii=False)};\n'
               f'export const PART2_CARDS = {json.dumps(p2_cards, ensure_ascii=False, indent=0)};\n')
(ROOT / 'public/js/data/mocks.js').write_text('// Automatisch erzeugt (npm run content): feste Mock-Prüfungen im FRM-Part-I-Format\n'
               f'export const MOCKS = {json.dumps(mocks, ensure_ascii=False, indent=0)};\n')
(ROOT / 'public/js/data/formulas.js').write_text('// Automatisch erzeugt (npm run content): Formelsammlung mit Beispielen und Kartenverknüpfung\n'
               f'export const FORMULAS = {json.dumps(formulas, ensure_ascii=False, indent=0)};\n')
print(f'{len(mocks)} Mocks à {len(mocks[0]["qs"])} Fragen, {len(formulas)} Formeln')
print(f'{len(cards)} Karten, {len(questions)} Fragen, {checks} Rechenprüfungen bestanden, {len(p2_cards)} Part-2-Karten → {out.relative_to(ROOT)}')
