"""Baut die festen Mock-Prüfungen und die Formelsammlung (wird von tools/build_content.py aufgerufen)."""
import re, random, hashlib
from math import floor
from formulas import FORMULAS

WEIGHTS = {'FRM': 20, 'QA': 20, 'FMP': 30, 'VRM': 30}   # Fragen je Mock (100 gesamt)
N_MOCKS = 4

def _units(cur):
    return re.findall(r"id: '([a-z]+\d+)', area: '(\w+)', effort: ([\d.]+)", cur)

def _lr(total, shares):
    """Largest-Remainder-Verteilung von total auf shares (Dict id -> Gewicht)."""
    s = sum(shares.values()); raw = {k: total * v / s for k, v in shares.items()}
    out = {k: floor(x) for k, x in raw.items()}; rest = total - sum(out.values())
    for k in sorted(raw, key=lambda k: raw[k] - out[k], reverse=True)[:rest]: out[k] += 1
    return out

def build_mocks(questions, calc_ids, mock_ids, unit_ids, cur, errors):
    effort = {u: (a, float(e)) for u, a, e in _units(cur)}
    by_unit = {}
    for q in questions: by_unit.setdefault(q['topic'], []).append(q)
    selected = {}   # area -> geordnete Liste ausgewählter Fragen (Unit für Unit, innerhalb abwechselnd Rechen-/Konzeptfrage)
    for area, per in WEIGHTS.items():
        need = per * N_MOCKS
        units = {u: e for u, (a, e) in effort.items() if a == area}
        quota = _lr(need, units)
        # Kapazitätsgrenzen: Überhang auf Units mit freien Fragen umverteilen (nach Aufwand)
        for _ in range(20):
            over = {u: quota[u] - len(by_unit.get(u, [])) for u in units if quota[u] > len(by_unit.get(u, []))}
            if not over: break
            extra = sum(over.values())
            for u in over: quota[u] -= over[u]
            free = {u: units[u] for u in units if len(by_unit.get(u, [])) > quota[u]}
            add = _lr(extra, free)
            for u, k in add.items(): quota[u] += k
        order = []
        for u in sorted(units, key=lambda u: int(re.sub(r'\D', '', u))):
            pool = sorted(by_unit.get(u, []), key=lambda q: hashlib.sha1((q['id'] + 'mock').encode()).hexdigest())
            calc = [q for q in pool if q['id'] in calc_ids]; conc = [q for q in pool if q['id'] not in calc_ids]
            # neue Mock-Fragen zuerst, damit sie sicher eingesetzt werden
            calc.sort(key=lambda q: q['id'] not in mock_ids)
            seq = []
            want_calc = round(quota[u] * min(0.5, len(calc) / max(1, len(pool)) + 0.15))
            ci, ki = 0, 0
            while len(seq) < quota[u]:
                take_calc = (ci < len(calc) and (len([x for x in seq if x['id'] in calc_ids]) < want_calc or ki >= len(conc)))
                if take_calc: seq.append(calc[ci]); ci += 1
                elif ki < len(conc): seq.append(conc[ki]); ki += 1
                else: seq.append(calc[ci]); ci += 1
            # abwechselnd anordnen, damit die Verteilung auf 4 Mocks gleichmäßig Rechen-/Konzeptfragen trifft
            c_ = [x for x in seq if x['id'] in calc_ids]; k_ = [x for x in seq if x['id'] not in calc_ids]
            mixed = []
            while c_ or k_:
                if c_: mixed.append(c_.pop(0))
                if k_: mixed.append(k_.pop(0))
            order.extend(mixed)
        if len(order) != need: errors.append(f'mock selection {area}: {len(order)} != {need}')
        selected[area] = order
    mocks = [{'id': f'm{i + 1}', 'title': f'Mock-Prüfung {i + 1}', 'qs': []} for i in range(N_MOCKS)]
    for area, order in selected.items():
        # Rechenfragen und Konzeptfragen getrennt reihum verteilen (Zähler läuft durch), damit jede Prüfung gleich viele Rechenfragen bekommt
        ptr = 0
        for group in ([q for q in order if q['id'] in calc_ids], [q for q in order if q['id'] not in calc_ids]):
            for q in group:
                mocks[ptr % N_MOCKS]['qs'].append(q['id']); ptr += 1
    qmap = {q['id']: q for q in questions}
    for i, mk in enumerate(mocks):
        rnd = random.Random(f'frm-mock-{i}'); rnd.shuffle(mk['qs'])
        if len(mk['qs']) != 100: errors.append(f"mock {mk['id']} hat {len(mk['qs'])} Fragen")
        cnt = {}
        for qid in mk['qs']: cnt[qmap[qid]['area']] = cnt.get(qmap[qid]['area'], 0) + 1
        if cnt != WEIGHTS: errors.append(f"mock {mk['id']} Gewichte {cnt}")
    all_ids = [q for mk in mocks for q in mk['qs']]
    if len(all_ids) != len(set(all_ids)): errors.append('Mocks überschneiden sich')
    rep = {'anzahl': len(mocks), 'fragen_je_mock': 100, 'fragen_gesamt': len(all_ids), 'ueberschneidungen': len(all_ids) - len(set(all_ids)), 'dauer_min': 240,
           'je_mock': [{'id': mk['id'], 'bereiche': {a: sum(qmap[x]['area'] == a for x in mk['qs']) for a in WEIGHTS},
                        'rechenfragen': sum(x in calc_ids for x in mk['qs']), 'neue_mock_fragen': sum(x in mock_ids for x in mk['qs']),
                        'themen': len({qmap[x]['topic'] for x in mk['qs']})} for mk in mocks]}
    return mocks, rep

def build_formulas(cards, unit_ids, errors):
    out = []; per_unit = {}; ncard_links = 0
    for i, f in enumerate(FORMULAS):
        if f['unit'] not in unit_ids: errors.append(f"Formel {f['name']}: unbekannte Einheit {f['unit']}")
        if f['val'] is not None:
            if f['alt'] is None or not abs(f['val'] - f['alt']) <= f['tol']: errors.append(f"Formel {f['name']}: Beispiel {f['val']!r} ≠ Gegenprobe {f['alt']!r}")
        if len(f['vars']) == 0 or not f['example'] or not f['tex']: errors.append(f"Formel {f['name']}: unvollständig")
        if f['example'].count('$') % 2 or f['tex'].count('$'): errors.append(f"Formel {f['name']}: $-Zeichen")
        area = f['unit'].rstrip('0123456789').upper()
        cand = []
        for c in cards:
            if c['area'] != area: continue
            txt = (c['front'] + ' ' + c['back']).lower()
            hits = sum(k.lower() in c['front'].lower() for k in f['kw']) * 3 + sum(k.lower() in txt for k in f['kw'])
            if hits: cand.append((-(hits + (2 if c['topic'] == f['unit'] else 0)), c['id']))
        cand.sort(); ids = [cid for _, cid in cand[:4]]
        if not ids: errors.append(f"Formel {f['name']}: keine passende Karte (Stichwörter {f['kw']})")
        ncard_links += len(ids)
        per_unit[f['unit']] = per_unit.get(f['unit'], 0) + 1
        out.append({'id': 'f' + hashlib.sha1(f['name'].encode()).hexdigest()[:8], 'unit': f['unit'], 'area': area, 'name': f['name'], 'tex': f['tex'],
                    'vars': f['vars'], 'example': f['example'], 'cards': ids})
    if len({x['id'] for x in out}) != len(out): errors.append('Formel-IDs doppelt')
    missing = unit_ids - set(per_unit)
    rep = {'formeln': len(out), 'je_bereich': {a: sum(x['area'] == a for x in out) for a in ('FRM', 'QA', 'FMP', 'VRM')}, 'mit_gerechnetem_beispiel_und_gegenprobe': sum(1 for f in FORMULAS if f['val'] is not None),
           'kartenverknuepfungen': ncard_links, 'einheiten_ohne_formel': sorted(missing)}
    return out, rep
