"""Apply the reviewed corrections of English sides (fixes/english.json) to the sentence data. Run again after a pack is rebuilt.

    python -I scripts/tatoeba/fix_english.py [--check]

Only the listed row changes, and only while its sentence is still the one that was reviewed. --check changes nothing and fails when a correction is missing.
"""
import json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..'); check = '--check' in sys.argv
fixes = json.load(open(os.path.join(here, 'fixes', 'english.json'), encoding='utf-8')); open_, dec = 0, json.JSONDecoder()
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
print(open_, 'missing' if check else 'corrected'); sys.exit(1 if check and open_ else 0)
