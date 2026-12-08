"""Graded short-sentence packs, for courses with too few easy sentences on Tatoeba:

    python -I scripts/corpus/build_short.py [ids…]

scripts/corpus/short/<id>.tsv holds one sentence a line, chosen and graded by reading: band, sentence, English, source key
and, for FLORES, the sentence number. Lines starting with @ name the sources: @key, credit, licence. Sources are public-domain
course books, CC BY storybooks (names in the English follow the translation) and whole short sentences out of longer
FLORES-200 passages with the matching part of the English. Model-assisted selection, awaiting native-speaker review.
None of the sentences is a dictation clip of the course. Run scripts/tatoeba/make_index.py afterwards.
"""
import json, os, sys
from collections import Counter
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'listening'))
from bands import tokens   # noqa: E402
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'short')
LANGS = {'am': ('Amharic', 'ethiopic', 955_000_000), 'ky': ('Kyrgyz', 'cyrillic', 955_010_000)}
BANDS = ('A1', 'A2', 'B1', 'B2', 'C1')
for cid in sys.argv[1:] or LANGS:
    name, script, base = LANGS[cid]; src, rows = {}, []
    for line in open(f'{HERE}/{cid}.tsv', encoding='utf-8').read().splitlines():
        f = line.split('\t')
        if f[0].startswith('@'): src[f[0][1:]] = f[1:3]; continue
        credit, lic = src[f[3]]
        rows.append([base + len(rows), f[1], [f[2]], f[0], None, [], None, f'{credit}{f", sentence {f[4]}" if len(f) > 4 else ""} · {lic}'])
    rows.sort(key=lambda r: BANDS.index(r[3]))
    count = {b: sum(r[3] == b for r in rows) for b in BANDS}; lics = '; '.join(dict.fromkeys(l for _, l in src.values()))
    words = [[w, n] for w, n in Counter(t.lower() for r in rows for t in tokens(r[1]) if t[0].isalpha()).most_common(1500)]
    pack = {'code': f'sho_{cid}', 'name': name, 'script': script, 'dir': 'ltr', 'charTokens': False, 'bcp47': cid, 'totalPairs': len(rows), 'audioCount': 0, 'bands': count,
            'source': 'Short sentences from openly licensed books and FLORES-200', 'license': lics, 'part': 'Short sentences',
            'note': f'{len(rows)} short sentences chosen and graded one by one; the source of each is named. Selection model-assisted, awaiting native-speaker review.', 's': rows, 'words': words}
    json.dump(pack, open(f'data/packs/sho_{cid}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    ip = 'data/packs/short-index.json'
    idx = json.load(open(ip, encoding='utf-8')) if os.path.exists(ip) else {'source': 'Public-domain course books, African Storybook (CC BY) and FLORES-200 (CC BY-SA 4.0)', 'packs': []}
    idx['packs'] = sorted([p for p in idx['packs'] if p['id'] != cid] + [{k: pack[k] for k in ('code', 'name', 'script', 'dir', 'bcp47', 'bands')} | {'id': cid, 'n': len(rows), 'audio': 0}], key=lambda p: p['id'])
    json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print(cid, len(rows), count)
