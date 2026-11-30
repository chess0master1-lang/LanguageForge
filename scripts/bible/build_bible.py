"""Build verse-aligned scripture packs (original language + English) from scrollmapper/bible_databases CSVs.

Usage: python -I scripts/bible/build_bible.py <csv_dir> <out_dir>

Texts used (licences per scrollmapper source README, checked 2026-11-29):
  WLC (Hebrew)            Public Domain           -> bib_hbo
  StatResGNT (Koine Greek) CC BY 4.0 (STEPBible)  -> bib_grc
  Peshitta (Syriac)       Public Domain           -> bib_syc
  VulgClementine (Latin)  Public Domain           -> bib_lat
  Wulfila (Gothic)        Public Domain           -> bib_got
  CSlElizabeth (Church Slavonic) Public Domain    -> bib_chu
English: BSB (Berean Standard Bible), CC0.
Excluded: Byzantine text and TR (CC BY-NC-SA).
"""
import csv, json, os, re, sys, random
from collections import Counter, defaultdict

SRC, OUT = sys.argv[1], sys.argv[2]
TEXTS = [
    ('bib_hbo', 'WLC', 'Biblical Hebrew (Westminster Leningrad Codex)', 'hebrew', 'rtl', 'Public Domain'),
    ('bib_grc', 'StatResGNT', 'Koine Greek (STEPBible Statistical Restoration GNT)', 'greek', 'ltr', 'CC BY 4.0 (STEPBible)'),
    ('bib_syc', 'Peshitta', 'Classical Syriac (Peshitta)', 'syriac', 'rtl', 'Public Domain'),
    ('bib_lat', 'VulgClementine', 'Latin (Clementine Vulgate)', 'latin', 'ltr', 'Public Domain'),
    ('bib_got', 'Wulfila', 'Gothic (Wulfila Bible)', 'gothic', 'ltr', 'Public Domain'),
    ('bib_chu', 'CSlElizabeth', 'Church Slavonic (Elizabeth Bible)', 'cyrillic', 'ltr', 'Public Domain'),
]
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
QUOTA = {'A1': 500, 'A2': 900, 'B1': 1100, 'B2': 1000, 'C1': 500}
CANT = re.compile('[֑-ֽ֯׀׃-׆]')  # Hebrew cantillation & punctuation marks (vowel points kept)

def load(name):
    rows = {}
    for r in csv.reader(open(os.path.join(SRC, f'{name}.csv'), encoding='utf8')):
        if len(r) < 4 or r[0] == 'Book' or not r[3].strip():
            continue
        rows[(r[0], r[1], r[2])] = r[3].strip()
    return rows

def clean(t, code):
    t = t.replace('˚', '').replace('¶', '')
    if code == 'bib_hbo':
        t = CANT.sub('', t).replace('׃', '').replace('־', '־')
    t = re.sub(r'\s+', ' ', t).strip()
    return t

eng = load('BSB')
index_path = os.path.join(OUT, 'index.json')
index = json.load(open(index_path, encoding='utf8'))
index['packs'] = [p for p in index['packs'] if not p['code'].startswith('bib_')]
for code, name, title, script, direction, lic in TEXTS:
    src = load(name)
    rnd = random.Random(7)
    pairs = []
    for key, t in src.items():
        if key not in eng or '....' in t or '…' in t or t.count('·') >= 2 or (code == 'bib_got' and '(' in t):
            continue
        t = clean(t, code)
        if not t:
            continue
        pairs.append((key, t, eng[key]))
    word = re.compile(r'[\w֐-׿܀-ݏ\U00010330-\U0001034F]+', re.UNICODE)
    toks = lambda s: word.findall(s.lower())
    freq = Counter(w for _, t, _ in pairs for w in toks(t))
    rank = {w: i + 1 for i, (w, _) in enumerate(freq.most_common())}
    pools = defaultdict(list)
    for key, t, en in pairs:
        ws = toks(t)
        n = len(ws)
        if n < 2 or n > 45:
            continue
        mx = max(rank.get(w, 10 ** 6) for w in ws)
        if n <= 7 and mx <= 600: b = 'A1'
        elif n <= 11 and mx <= 1800: b = 'A2'
        elif n <= 17 and mx <= 4500: b = 'B1'
        elif n <= 28: b = 'B2'
        else: b = 'C1'
        pools[b].append((key, t, en))
    rows = []
    base = {'bib_hbo': 920, 'bib_grc': 930, 'bib_syc': 940, 'bib_lat': 950, 'bib_got': 960, 'bib_chu': 970}[code] * 1_000_000
    for b in BANDS:
        pool = pools[b]
        rnd.shuffle(pool)
        for key, t, en in pool[:QUOTA[b]]:
            ref = f'{key[0]} {key[1]}:{key[2]}'
            rows.append([base + len(rows), t, [en], b, None, [], None, f'{ref} · {name} ({lic}) · English: BSB (CC0)'])
    words = [[w, c] for w, c in freq.most_common(2000)]
    pack = {'code': code, 'name': title, 'script': script, 'dir': direction, 'charTokens': False, 'totalPairs': len(pairs), 'audioCount': 0,
            'bands': {b: sum(1 for r in rows if r[3] == b) for b in BANDS}, 'source': f'{name} via scrollmapper/bible_databases', 'license': f'{lic}; English BSB CC0',
            'textual': True, 's': rows, 'words': words}
    json.dump(pack, open(os.path.join(OUT, f'{code}.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    index['packs'].append({'code': code, 'name': title, 'script': script, 'dir': direction, 'totalPairs': len(pairs), 'audioCount': 0, 'bands': pack['bands'], 'selected': len(rows)})
    print(code, len(rows), pack['bands'], 'of', len(pairs), 'aligned verses')
json.dump(index, open(index_path, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
