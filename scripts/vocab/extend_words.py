"""Replace a poor dictionary tail with frequent words from the course's own translated sentences.

    python -I scripts/vocab/extend_words.py brief <id> <dir> <packs,…> <courses.json> [min count=4]   → <dir>/new.tsv
    python -I scripts/vocab/extend_words.py apply <id> <packs,…> <wiktionary extracts> [--keep] [--write]

For a language whose PanLex source is an old scanned dictionary (Hausa, Shona), words that occur in no sentence and in no
Wiktionary entry are dropped: “part of a bird-snare” is not B1 vocabulary. scripts/vocab/authored/<id>.add.tsv
(word, pos, meaning; model-assisted from the aligned English, awaiting native-speaker review) adds frequent words the
dictionaries missed. All words with a frequency are then ranked again, so bands follow the sentences. With --keep (Luganda, whose dictionary words
are ordinary vocabulary) only entries without a meaning and second spellings of a listed word go (omwaaka beside omwaka).
"""
import collections, json, os, re, sys
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
mode, cid = sys.argv[1:3]; write = '--write' in sys.argv
packs = sys.argv[4 if mode == 'brief' else 3].split(',')
path = f'data/vocab/{cid}.json'; data = json.load(open(path, encoding='utf-8'))
count, upper, ex = collections.Counter(), collections.Counter(), collections.defaultdict(list)
for p in packs:
    for r in json.load(open(f'data/packs/{p}.json', encoding='utf-8'))['s']:
        for i, t in enumerate(B.word_tokens(r[1])):
            w = t.lower(); count[w] += 1; upper[w] += i > 0 and t != w
            if r[2]: ex[w].append((len(r[1]), r[1], r[2][0]))
if mode == 'brief':
    known = {k.lower() for c in json.load(open(sys.argv[5], encoding='utf-8')) if c['id'] == cid for k in c.get('known', [])} | {r[0] for r in data['words'] if r[4]}
    least = int(sys.argv[6]) if len(sys.argv) > 6 else 4; n = 0
    with open(f'{sys.argv[3]}/new.tsv', 'w', encoding='utf-8', newline='\n') as f:
        f.write('word\tcount\texample 1\tEnglish 1\texample 2\tEnglish 2\n')
        for w, c in count.most_common():
            if c < least or w in known or len(w) < 2 or upper[w] >= c / 2 or not ex[w]: continue
            s = sorted(set(ex[w])); s = [s[0], s[len(s) // 3]]; n += 1
            f.write('\t'.join([w, str(c)] + [x[:140] for e in s for x in e[1:]]) + '\n')
    print(cid, n, 'new words to judge')
    sys.exit()
own = {l.split('\t')[0].lower() for d in ('wikt', 'trans') for l in open(f'{sys.argv[4]}/{d}/{cid}.tsv', encoding='utf-8')}
keep = [r for r in data['words'] if r[4] or r[0].lower() in own]; print(cid, len(data['words']) - len(keep), 'dictionary-only words dropped', end=', ')
if '--keep' in sys.argv:
    squeeze = lambda w: re.sub(r'(.)', r'', w.lower())
    stem = lambda w: re.sub(r'^[aeo](?=[^aeiou])', '', squeeze(w))   # okulima and kulima, omwaaka and omwaka
    first = lambda g: {x for x in re.split(r'[;,] *', re.sub(r'\([^)]*\)', '', g).strip().lower()) if x}
    have_, keep = {}, []
    for r in sorted(data['words'], key=lambda r: (not r[4], r[0].lower() not in own, len(squeeze(r[0])) != len(r[0]), -len(r[0]))):
        k = stem(r[0]); empty = re.match(r'(base state|simple singular|simple plural|alternative form|.*\bform of)', r[1])
        if not r[4] and (empty or first(r[1]) & have_.get(k, set())): continue
        have_.setdefault(k, set()).update(first(r[1])); keep.append(r)
    ids = {id(r) for r in keep}; keep = [r for r in data['words'] if id(r) in ids]
    print('| --keep:', len(data['words']) - len(keep), 'dropped', end=', ')
gone = {r[0] for r in data['words']} - {r[0] for r in keep}; have = {r[0] for r in keep}; new = []
add = f'scripts/vocab/authored/{cid}.add.tsv'
for line in open(add, encoding='utf-8') if os.path.exists(add) else []:
    q = line.rstrip('\r\n').split('\t')
    if line[0] == '#' or len(q) < 3 or q[0] in have or not ex[q[0]]: continue
    e = min(ex[q[0]]); have.add(q[0]); new.append([q[0], q[2], q[1], '', count[q[0]], e[1], e[2], '', ''])
ranked = sorted([r for r in keep if r[4]] + new, key=lambda r: -r[4]) + [r for r in keep if not r[4]]
for i, r in enumerate(ranked): r[3] = next(b for n, b in B.BANDS if i < n)
data['words'] = ranked; print(len(new), 'added,', len(ranked), 'words', dict(collections.Counter(r[3] for r in ranked)))
if write:
    B.write_json(path, data)
    dp = f'data/dict/{cid}.json'; d = json.load(open(dp, encoding='utf-8'))
    for k in list(d['en']):
        d['en'][k] = [x for x in d['en'][k] if x[0] not in gone or x[2]]
        if not d['en'][k]: del d['en'][k]
    for r in new:
        for s in re.split('[;,]', re.sub(r'\([^)]*\)', '', r[1])):
            s = re.sub(r'^(to|a|an|the) ', '', s.strip().lower())
            if re.match(r"^[a-z][a-z '-]{0,30}$", s) and len(s.split()) <= 3 and len(d['en'].get(s, [])) < 3: d['en'].setdefault(s, []).append([r[0], r[2], '', ''])
    d['n'] = len(d['en']); B.write_json(dp, d)
    ip = 'data/vocab/index.json'; idx = json.load(open(ip, encoding='utf-8'))
    for x in idx:
        if x['id'] == cid: x['n'] = len(ranked)
    print('index entry', next(x for x in idx if x['id'] == cid)); B.write_json(ip, idx)
