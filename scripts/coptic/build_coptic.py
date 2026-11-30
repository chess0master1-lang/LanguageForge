"""Build Bohairic and Sahidic sentence packs from Coptic SCRIPTORIUM CoNLL-U corpora.

Usage: python -I scripts/coptic/build_coptic.py <coptic_dir> <out_dir>
<coptic_dir> mirrors https://github.com/CopticScriptorium/corpora (only *_CONLLU folders needed).

Licensing: only corpora licensed CC BY 4.0, CC BY-SA (3.0/4.0), or public-domain text with CC BY 4.0
annotations are used. Excluded: the Sahidica New Testament (academic use only), CC BY-NC texts, and
any corpus without a stated licence. Licence and source are stored per sentence.
English translations come from the corpora ("text_en"); the project notes they may be misaligned in places.
"""
import json, os, re, sys
from collections import Counter, defaultdict

SRC, OUT = sys.argv[1], sys.argv[2]
LICENSE = {
    'bohairic.nt': 'CC BY-SA', 'bohairic.ot': 'CC BY-SA', 'bohairic.mark': 'Text public domain; annotations CC BY 4.0',
    'bohairic.1corinthians': 'Text public domain; annotations CC BY 4.0', 'bohairic-habakkuk': 'Text public domain; annotations CC BY 4.0',
    'bohairic-jonah': 'Text public domain; annotations CC BY 4.0', 'sahidic.ot': 'CC BY-SA 4.0', 'sahidic.ruth': 'CC BY-SA 4.0',
    'sahidic.jonah': 'CC BY-SA 4.0', 'johannes-canons': 'CC BY-SA 3.0',
}
EXCLUDE = ('sahidica', 'life-aphou', 'life-longinus', 'life-paul-tamma', 'life-phib', 'book-bartholomew', 'treebank')
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
QUOTA = {'A1': 700, 'A2': 900, 'B1': 1000, 'B2': 900, 'C1': 500}

def clean(t):
    t = t.replace('[', '').replace(']', '')
    t = re.sub(r'\s+([.,·:;!?])', r'\1', t)
    return re.sub(r'\s+', ' ', t).strip()

def parse(path):
    sent, out = None, []
    for line in open(path, encoding='utf8'):
        line = line.rstrip('\n')
        if line.startswith('# sent_id'):
            sent = {'id': line.split('=', 1)[1].strip(), 'en': None, 'text': None, 'words': [], 'cur': None}
        elif line.startswith('# text_en') and sent is not None:
            sent['en'] = line.split('=', 1)[1].strip() if '=' in line else None
        elif line.startswith('# text =') and sent is not None:
            sent['text'] = line.split('=', 1)[1].strip() if '=' in line else None
        elif not line.strip():
            if sent and sent['text']:
                out.append(sent)
            sent = None
        elif sent is not None and not line.startswith('#'):
            c = line.split('\t')
            if len(c) < 4:
                continue
            if '-' in c[0]:
                sent['cur'] = [c[1], []]
                sent['words'].append(sent['cur'])
                a, b = map(int, c[0].split('-'))
                sent['cur'].append(b)
            elif c[0].isdigit():
                tok = [c[1], c[2], c[3]]
                cur = sent['cur']
                if cur and int(c[0]) <= cur[2]:
                    cur[1].append(tok)
                else:
                    sent['words'].append([c[1], [tok], int(c[0])])
    return out

def build(dialect, roots):
    rows_by_src = defaultdict(list)
    lemma_freq, lemma_pos = Counter(), {}
    for root in roots:
        for dp, _, files in os.walk(root):
            for f in sorted(files):
                if not f.endswith('.conllu'):
                    continue
                corpus = os.path.relpath(dp, SRC).split(os.sep)[0]
                if any(x in dp for x in EXCLUDE):
                    continue
                lic = LICENSE.get(corpus, 'CC BY 4.0')
                for s in parse(os.path.join(dp, f)):
                    for w in s['words']:
                        for form, lemma, upos in w[1]:
                            if upos != 'PUNCT':
                                lemma_freq[lemma] += 1
                                lemma_pos.setdefault(lemma, upos)
                    if not s['en'] or '...' in s['en'] or '…' in s['en'] or len(re.findall(r'[A-Za-z]{2,}', s['en'])) < 2:
                        continue
                    rows_by_src[corpus].append((s, lic))
    rank = {l: i + 1 for i, (l, _) in enumerate(lemma_freq.most_common())}
    pools = defaultdict(list)
    for corpus, items in rows_by_src.items():
        for s, lic in items:
            words = [w for w in s['words'] if not all(t[2] == 'PUNCT' for t in w[1])]
            n = len(words)
            if n < 2 or n > 40:
                continue
            mx = max((rank.get(t[1], 10 ** 6) for w in words for t in w[1] if t[2] != 'PUNCT'), default=10 ** 6)
            if n <= 6 and mx <= 400: b = 'A1'
            elif n <= 10 and mx <= 1200: b = 'A2'
            elif n <= 16 and mx <= 3000: b = 'B1'
            elif n <= 26: b = 'B2'
            else: b = 'C1'
            pools[b].append((corpus, s, lic))
    rows, seen = [], set()
    base = 900_000_000 if dialect == 'boh' else 910_000_000
    for b in BANDS:
        # round-robin across source texts for variety
        by = defaultdict(list)
        for item in pools[b]:
            by[item[0]].append(item)
        order = sorted(by)
        taken = 0
        while taken < QUOTA[b] and any(by.values()):
            for corpus in order:
                if by[corpus] and taken < QUOTA[b]:
                    _, s, lic = by[corpus].pop(0)
                    text = clean(s['text'])
                    if text in seen:
                        continue
                    seen.add(text)
                    morph = [[w[0], [[t[0], t[1] if t[1] != t[0] else '', t[2]] for t in w[1] if t[2] != 'PUNCT']] for w in s['words'] if any(t[2] != 'PUNCT' for t in w[1])]
                    rows.append([base + len(rows), text, [s['en']], b, None, [], morph, f"{corpus} · {s['id'].split('_')[-1]} · {lic}"])
                    taken += 1
    words = [[l, c, lemma_pos.get(l, '')] for l, c in lemma_freq.most_common(2000)]
    return rows, words, sum(len(v) for v in rows_by_src.values())

os.makedirs(OUT, exist_ok=True)
index_path = os.path.join(OUT, 'index.json')
index = json.load(open(index_path, encoding='utf8'))
index['packs'] = [p for p in index['packs'] if not p['code'].startswith('cop_')]
for dialect, name in (('boh', 'Bohairic Coptic'), ('sah', 'Sahidic Coptic')):
    roots = [os.path.join(SRC, d) for d in os.listdir(SRC) if (d.startswith('bohairic') if dialect == 'boh' else not d.startswith('bohairic'))]
    rows, words, total = build(dialect, roots)
    code = f'cop_{dialect}'
    pack = {'code': code, 'name': name, 'script': 'coptic', 'dir': 'ltr', 'charTokens': False, 'totalPairs': total, 'audioCount': 0,
            'bands': {b: sum(1 for r in rows if r[3] == b) for b in BANDS},
            'source': 'Coptic SCRIPTORIUM (copticscriptorium.org)', 'license': 'Per sentence: CC BY 4.0 / CC BY-SA / public-domain text with CC BY 4.0 annotations',
            'textual': True, 's': rows, 'words': words}
    json.dump(pack, open(os.path.join(OUT, f'{code}.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    index['packs'].append({'code': code, 'name': name, 'script': 'coptic', 'dir': 'ltr', 'totalPairs': total, 'audioCount': 0, 'bands': pack['bands'], 'selected': len(rows)})
    print(code, len(rows), pack['bands'], 'from', total, 'translated sentences')
json.dump(index, open(index_path, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
