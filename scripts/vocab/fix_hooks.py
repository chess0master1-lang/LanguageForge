"""Write Hausa hooked letters (ɓ ɗ ƙ) where the source sentences leave them out: karfi → ƙarfi.

    python -I scripts/vocab/fix_hooks.py [--write]

Many Tatoeba and FLORES contributors type Hausa on a plain keyboard. scripts/vocab/authored/ha.hooks.tsv lists only words
whose plain spelling is no word of its own (kara, baki, kasa and the like are left alone). Whole words only; capitals kept.
Safe to run again after a rebuild of the packs.
"""
import json, re, sys
sys.stdout.reconfigure(encoding='utf-8')
pairs = dict(l.rstrip('\r\n').split('\t')[:2] for l in open('scripts/vocab/authored/ha.hooks.tsv', encoding='utf-8') if l[0] != '#' and '\t' in l)
rx = re.compile(r"(?<![\w'’/_-])(" + '|'.join(sorted(map(re.escape, pairs), key=len, reverse=True)) + r")(?![\w’/_-]|'\w)", re.I)


def one(m):
    w, h = m[0], pairs[m[0].lower()]
    if w == 'Hadi' or m.string[m.start() - 8:m.end() + 2] == '**cikin dari**': return w   # a man's name; the note that quotes the plain spelling
    return h.upper() if w.isupper() and len(w) > 1 else h[0].upper() + h[1:] if w[0].isupper() else h


def fix(t): return rx.sub(one, t)


total = 0
for code in ('hau', 'flo_hau', 'lis_ha', 'slr_ha'):
    p = f'data/packs/{code}.json'; d = json.load(open(p, encoding='utf-8')); n = 0
    for r in d['s']:
        t = fix(r[1]); n += t != r[1]; r[1] = t
        if len(r) > 5 and r[5]: r[5] = [fix(a) for a in r[5]]
    seen = {}
    for w, c, *rest in d.get('words') or []: seen.setdefault(fix(w), [0, *rest])[0] += c
    if seen: d['words'] = sorted(([w, *v] for w, v in seen.items()), key=lambda v: -v[1])
    total += n; print(code, n, 'sentences')
    if '--write' in sys.argv:
        with open(p, 'w', encoding='utf-8', newline='') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
p = 'data/vocab/ha.json'; d = json.load(open(p, encoding='utf-8')); n = 0
for r in d['words']: t = fix(r[5]); n += t != r[5]; r[5] = t
print('core-word examples', n)
if '--write' in sys.argv:
    with open(p, 'w', encoding='utf-8', newline='') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
TEXT = ['js/data/courses/ha.js', 'js/data/courses/ext-depth-ha.js', 'js/data/courses/ext-adv-ha.js', *(f'js/data/courses/ext-adv-ha-{k}.js' for k in (2, 3, 4)), 'data/topics/ha.json', 'data/patterns/ha.json', 'data/culture-units/ha.json']
for p in TEXT:
    t = open(p, encoding='utf-8', newline='').read(); found = [m[0] for m in rx.finditer(t)]
    print(p, len(found), ' '.join(sorted(set(found))[:400 if '--list' in sys.argv else 12]))
    if '--write' in sys.argv and found: open(p, 'w', encoding='utf-8', newline='').write(fix(t))
