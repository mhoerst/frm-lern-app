#!/usr/bin/env python3
"""Erzeugt public/js/data/content.js aus content/*.py und prüft alle Rechenfragen."""
import hashlib, json, re, sys, importlib.util, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
CUR = (ROOT / 'public/js/curriculum.js').read_text()
UNIT_IDS = set(re.findall(r"id: '([a-z]+\d+)', area", CUR))

def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / 'content' / f'{name}.py')
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

def hid(prefix, text):
    return prefix + hashlib.sha1(text.encode()).hexdigest()[:10]

cards, questions, errors, checks = [], [], [], 0
for name in ['frm', 'qa', 'fmp', 'vrm']:
    m = load(name)
    for topic, front, back in m.CARDS:
        if topic not in UNIT_IDS: errors.append(f'unknown topic {topic}')
        cards.append({'id': hid('c_', front), 'area': m.AREA, 'topic': topic, 'front': front, 'back': back})
    for q in m.QUESTIONS:
        if q['topic'] not in UNIT_IDS: errors.append(f"unknown topic {q['topic']}")
        if len(q['o']) != 4 or len(set(q['o'])) != 4: errors.append('options: ' + q['q'][:60])
        if not 0 <= q['a'] < 4: errors.append('answer idx: ' + q['q'][:60])
        if 'check' in q:
            checks += 1
            if not q['check'](): errors.append('CHECK FAILED: ' + q['q'][:80])
        questions.append({'id': hid('q_', q['q']), 'area': m.AREA, 'topic': q['topic'], 'q': q['q'], 'options': q['o'], 'answer': q['a'], 'explanation': q['e']})

for coll in (cards, questions):
    ids = [x['id'] for x in coll]
    if len(ids) != len(set(ids)): errors.append('duplicate ids')
missing_cards = UNIT_IDS - {c['topic'] for c in cards}
missing_q = UNIT_IDS - {q['topic'] for q in questions}
if missing_cards: errors.append(f'units without cards: {sorted(missing_cards)}')
if missing_q: errors.append(f'units without questions: {sorted(missing_q)}')
if errors:
    print('\n'.join(errors)); sys.exit(1)
out = ROOT / 'public/js/data/content.js'
out.write_text('// Automatisch erzeugt aus content/*.py – nicht von Hand bearbeiten (npm run content)\n'
               f'export const CARDS = {json.dumps(cards, ensure_ascii=False, indent=0)};\n'
               f'export const QUESTIONS = {json.dumps(questions, ensure_ascii=False, indent=0)};\n')
print(f'{len(cards)} Karten, {len(questions)} Fragen, {checks} Rechenprüfungen bestanden → {out.relative_to(ROOT)}')
