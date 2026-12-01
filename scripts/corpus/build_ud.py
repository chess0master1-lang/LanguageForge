"""Build a LanguageForge reading pack from a Universal Dependencies treebank that carries English translations.

Usage:  python -I scripts/corpus/build_ud.py <out_dir> <code> <catalogue_id> <name> <bcp47> <source> <part> <conllu>...

Every sentence needs a `# text_en =` (or `# text[eng] =`) comment (the English translation shipped with the treebank). The sentence text is
`# text_orthographic` when present (punctuated standard spelling), else `# text`. Only sentences of 3–35 words are kept.
Bands are estimates from sentence length and word rank: the easiest 15% are A1, then 20% A2, 25% B1, 25% B2, 15% C1.

The pack keeps the treebank's licence (record it in <source>); every sentence keeps a source line with its sent_id.
First use: UD_Naija-NSC (Nigerian Pidgin, spoken; NaijaSynCor, Caron et al.; CC BY-SA 4.0).
"""
import json, os, re, sys
from collections import Counter

OUT, CODE, CAT_ID, NAME, BCP47, SOURCE, PART = sys.argv[1:8]
FILES = sys.argv[8:]
LICENSE = 'CC BY-SA 4.0'
BASE = 985_000_000
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
CUTS = [(0.15, 'A1'), (0.35, 'A2'), (0.60, 'B1'), (0.85, 'B2'), (1.01, 'C1')]
FRAGMENT = re.compile(r"\w-(\.\.\.|…|\s|$)|~")
WORD = re.compile(r"(?:[^\W\d_]|['’-])+", re.UNICODE)


def tokens(text):
    return [w.strip("'’-") for w in WORD.findall(text.lower()) if w.strip("'’-")]


def sentences(path):
    meta = {}
    for line in open(path, encoding='utf8'):
        line = line.rstrip('\n')
        if line.startswith('# '):
            k, _, v = line[2:].partition(' = ')
            meta[k.strip()] = v.strip()
        elif not line.strip():
            if meta: yield meta
            meta = {}
    if meta: yield meta


pairs, seen = [], set()
for path in FILES:
    for m in sentences(path):
        t = m.get('text_orthographic') or m.get('text', '')
        e = m.get('text_en') or m.get('text[eng]', '')   # both conventions for the English translation
        n = len(tokens(t))
        if not e or not (3 <= n <= 35) or t.lower() in seen: continue
        if FRAGMENT.search(t) or FRAGMENT.search(e): continue   # cut-off words in speech ("ch-...")
        seen.add(t.lower())
        pairs.append((BASE + len(pairs), t, e, f"{m.get('sent_id', '')} · {SOURCE}"))

freq = Counter(w for _, t, _, _ in pairs for w in tokens(t))
rank = {w: i + 1 for i, (w, _) in enumerate(freq.most_common())}
score = [len(tokens(t)) + 4 * (max(rank[w] for w in tokens(t)) / len(rank)) for _, t, _, _ in pairs]
order = sorted(range(len(pairs)), key=lambda i: (score[i], i))
band = {}
for pos, i in enumerate(order):
    band[i] = next(b for cut, b in CUTS if pos / len(order) < cut)
rows = [[sid, t, [e], band[i], None, [], None, src] for i, (sid, t, e, src) in enumerate(pairs)]
words = []
for w, c in freq.most_common(2500):
    ex = next((i for i, r in enumerate(rows) if w in tokens(r[1])), None)
    words.append([w, c] + ([ex] if ex is not None else []))
pack = {
    'code': CODE, 'name': NAME, 'script': 'Latn', 'dir': 'ltr', 'charTokens': False, 'bcp47': BCP47,
    'totalPairs': len(pairs), 'audioCount': 0, 'bands': {b: sum(1 for r in rows if r[3] == b) for b in BANDS},
    'source': SOURCE, 'license': LICENSE, 'part': PART,
    'note': f'{len(rows):,} real sentences with the English translations shipped in the treebank ({SOURCE}). Bands are automatic estimates.',
    's': rows, 'words': words[:2000],
}
os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, f'{CODE}.json'), 'w', encoding='utf8') as f:
    json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
idx_path = os.path.join(OUT, 'corpus-index.json')
idx = json.load(open(idx_path, encoding='utf8')) if os.path.exists(idx_path) else {'source': 'Universal Dependencies treebanks with English translations', 'packs': []}
idx['packs'] = [p for p in idx['packs'] if p['code'] != CODE] + [
    {'code': CODE, 'id': CAT_ID, 'name': NAME, 'script': 'Latn', 'dir': 'ltr', 'bcp47': BCP47, 'n': len(rows), 'bands': pack['bands']}]
with open(idx_path, 'w', encoding='utf8') as f:
    json.dump(idx, f, ensure_ascii=False, indent=0)
print(CODE, len(rows), pack['bands'])
