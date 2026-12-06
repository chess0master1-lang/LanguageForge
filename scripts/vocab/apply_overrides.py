"""Apply scripts/vocab/authored/<id>.override.tsv to the installed core words without rebuilding them.

    python -I scripts/vocab/apply_overrides.py <id> …

For each listed word: replace part of speech and gloss in data/vocab/<id>.json, take the word out of data/dict/<id>.json
entries that came only from its old gloss, and add it under its new short meanings. A gloss of “-” drops the word (a
fragment or a slur). Same result as a rebuild with build_vocab.py and build_dict.py for these words. (zh, yue:
fix_han_glosses.py does this itself.)
"""
import json, re, sys
sys.stdout.reconfigure(encoding='utf-8')
SENSE = re.compile(r"^[a-z][a-z '-]{0,30}$")


def senses(gloss):   # as in build_dict.py
    for part in re.split(r';|,', gloss):
        part = re.sub(r'^(to|a|an|the)\s+', '', re.sub(r'\([^)]*\)', '', part.split(' — ')[-1]).strip().lower())
        if part and SENSE.match(part) and len(part.split()) <= 3: yield part


for cid in sys.argv[1:]:
    over = {}
    for line in open(f'scripts/vocab/authored/{cid}.override.tsv', encoding='utf-8'):
        p = line.rstrip('\r\n').split('\t')
        if len(p) >= 3 and not line.startswith('#'): over[p[0]] = p
    vp, dp = f'data/vocab/{cid}.json', f'data/dict/{cid}.json'
    V, D = json.load(open(vp, encoding='utf-8')), json.load(open(dp, encoding='utf-8'))
    en, changed, dropped = D['en'], 0, 0
    for r in list(V['words']):
        o = over.get(r[0])
        if not o or (o[2] == r[1] and o[1] == r[2]): continue
        new = set() if o[2] == '-' else set(senses(o[2]))
        for h in set(senses(r[1])) - new:
            if h in en:
                en[h] = [x for x in en[h] if x[0] != r[0] or x[2]]   # rows with a sense note come from the translation tables
                if not en[h]: del en[h]
        if o[2] == '-': V['words'].remove(r); dropped += 1; continue
        for h in new:
            if h in en and len(en[h]) < 3 and all(x[0] != r[0] for x in en[h]): en[h].append([r[0], o[1], '', r[8] if len(r) > 8 else ''])
        r[2], r[1] = o[1], o[2]; changed += 1
    D['n'] = len(en)
    ix = json.load(open('data/vocab/index.json', encoding='utf-8'))
    for e in ix:
        if e['id'] == cid: e['n'] = len(V['words'])
    for p, d in ((vp, V), (dp, D), ('data/vocab/index.json', ix)):
        with open(p, 'w', encoding='utf-8') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':') if p != 'data/vocab/index.json' else None)
    print(cid, 'changed', changed, 'dropped', dropped)
