"""Apply the reviewed corrections of English sides (fixes/english.json) to the sentence data. Run again after a pack is rebuilt.

    python -I scripts/tatoeba/fix_english.py [--check]

Only the listed row changes, and only while its sentence is still the one that was reviewed. The same sentence copied into the pattern and everyday units or used as a word's example is corrected too;
`"patterns": false` takes it out of the pattern units, where its corrected English no longer shows the pattern. --check changes nothing and fails when a correction is missing.
"""
import json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..'); check = '--check' in sys.argv
fixes = json.load(open(os.path.join(here, 'fixes', 'english.json'), encoding='utf-8')); open_, dec = 0, json.JSONDecoder()
COPIES = {'cat': 'ca', 'deu': 'de', 'est': 'et', 'ita': 'it', 'pol': 'pl', 'tur': 'tr', 'npi': 'ne', 'vie': 'vi', 'es': 'es'}   # pack code -> course files
for f, rows in fixes.items():
    if f == 'note': continue
    p = os.path.join(root, f); s = old = open(p, encoding='utf-8', newline='').read()
    for i, x in rows.items():
        spots = [m.start() for m in re.finditer(rf'\[\s*{i}\s*,\s*"', s)]
        if len(spots) != 1: sys.exit(f'{f} {i}: found {len(spots)} times')
        row, end = dec.raw_decode(s, spots[0])
        if row[1] != x['t']: sys.exit(f'{f} {i}: the sentence has changed, review it again: {row[1]}')
        new = [*row]; new[2] = x['en']
        if 'alts' in x and len(new) > 5: new[5] = x['alts']
        if new != row: open_ += 1; s = s[:spots[0]] + json.dumps(new, ensure_ascii=False, separators=(',', ':')) + s[end:]
    if s != old and not check: open(p, 'w', encoding='utf-8', newline='').write(s)
    code = COPIES.get(os.path.splitext(os.path.basename(f))[0]) or sys.exit(f'{f}: add its course to COPIES')
    for d in ('patterns', 'everyday', 'vocab', 'vocab-more'):
        p = os.path.join(root, 'data', d, f'{code}.json')
        if not os.path.exists(p) or os.path.normpath(p) == os.path.normpath(os.path.join(root, f)): continue
        s = old = open(p, encoding='utf-8', newline='').read()
        for i, x in rows.items():
            if d in ('patterns', 'everyday'):
                for m in reversed(list(re.finditer(rf'\[\s*{i}\s*,\s*"', s))):
                    a = m.start(); row, end = dec.raw_decode(s, a)
                    if row[1] != x['t']: continue
                    if d == 'patterns' and x.get('patterns') is False:
                        cut = re.compile(r'\s*,').match(s, end); a, end = (a, cut.end()) if cut else (s.rindex(',', 0, a), end); open_ += 1; s = s[:a] + s[end:]; continue
                    new = [*row]; new[2] = x['en']
                    if 'alts' in x and len(new) > 5: new[5] = x['alts']
                    if new != row: open_ += 1; s = s[:a] + json.dumps(new, ensure_ascii=False, separators=(',', ':')) + s[end:]
            else:
                def example(m):
                    global open_
                    if json.loads(m[2]) in x['en']: return m[0]
                    open_ += 1; return m[1] + json.dumps(x['en'][0], ensure_ascii=False)
                s = re.sub('(' + re.escape(json.dumps(x['t'], ensure_ascii=False)) + r'\s*,\s*)("(?:[^"\\]|\\.)*")', example, s)
        json.loads(s)
        if s != old and not check: open(p, 'w', encoding='utf-8', newline='').write(s)
print(open_, 'missing' if check else 'corrected'); sys.exit(1 if check and open_ else 0)
