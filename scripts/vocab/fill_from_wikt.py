"""Add frequent sentence words that Wiktionary explains but the core list lacks; then rank all words again.

    python -I scripts/vocab/fill_from_wikt.py <id> <packs,…> <wiktionary extracts> <most words> [--write]

For a list that lost words in a cleanup (Serbian, after its two scripts were merged). A word needs two occurrences in the
translated sentences, must not be a name (capitalised inside sentences) and gets the Wiktionary meaning and its shortest sentence.
"""
import collections, json, sys
sys.path.insert(0, 'scripts/vocab'); sys.path.insert(0, 'scripts/tatoeba')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
cid, packs, root, most = sys.argv[1], sys.argv[2].split(','), sys.argv[3], int(sys.argv[4])
path = f'data/vocab/{cid}.json'; d = json.load(open(path, encoding='utf-8'))
own = B.load_dict(f'{root}/wikt/{cid}.tsv'); count, upper, ex = collections.Counter(), collections.Counter(), {}
for p in packs:
    for r in json.load(open(f'data/packs/{p}.json', encoding='utf-8'))['s']:
        for i, t in enumerate(B.word_tokens(r[1])):
            w = t.lower(); count[w] += 1; upper[w] += i > 0 and t != w
            if r[2] and len(r[1]) > 12 and (w not in ex or len(r[1]) < len(ex[w][0])): ex[w] = (r[1], r[2][0])
have = {r[0].lower() for r in d['words']}; new = []
for w, c in count.most_common():
    if len(d['words']) + len(new) >= most or c < 2: break
    if w in have or len(w) < 3 or upper[w] >= c / 2 or w not in own or w not in ex: continue
    g = B.gloss_for(w, own)
    if g: new.append([w, g[0], g[1], '', c, *ex[w], g[2] or '', ''])
rows = sorted([r for r in d['words'] if r[4]] + new, key=lambda r: -r[4]) + [r for r in d['words'] if not r[4]]
for i, r in enumerate(rows): r[3] = next(b for n, b in B.BANDS if i < n)
print(cid, len(d['words']), '+', len(new), '→', len(rows), dict(collections.Counter(r[3] for r in rows)), '|', '; '.join(f'{r[0]}={r[1][:30]}' for r in new[::max(1, len(new) // 25)]))
if '--write' in sys.argv: d['words'] = rows; B.write_json(path, d)
