"""Put the Serbian course into one script: Latin, the script the course teaches and asks learners to type.

    python -I scripts/tatoeba/latinise_sr.py [--write]

Tatoeba's Serbian sentences are two thirds Cyrillic, so word lists held words twice and one lesson mixed both scripts.
Serbian Cyrillic maps to Latin letter for letter. Sentence packs (srp, flo_srp, lis_sr), core words, dictionary, topics,
patterns, paradigms, prosody and the factory-written course blocks are converted; sentences that become identical are dropped
(the recorded one stays). Reading passages (data/belebele, data/texts) stay in Cyrillic: at B1 and above learners read both
alphabets, as readers in Serbia do. Hand-written notes that show Cyrillic beside Latin stay. Safe to run again after a rebuild;
run mark_gone.mjs and make_index.py afterwards.
"""
import collections, glob, json, os, re, sys, unicodedata
sys.stdout.reconfigure(encoding='utf-8')
write = '--write' in sys.argv
M = dict(zip('абвгдђежзијклљмнњопрстћуфхцчџш', 'a b v g d đ e ž z i j k l lj m n nj o p r s t ć u f h c č dž š'.split()))
M.update({k.upper(): v[0].upper() + v[1:] for k, v in list(M.items())})
CYR = re.compile('[Ѐ-ӿ]')


def lat(t):
    if not CYR.search(t): return t
    t = re.sub('(?<=[Ѐ-ӿ])[̀́̄̏̑]', '', unicodedata.normalize('NFD', t).replace('й', 'й')) if re.search('[̀́̄̏̑]', unicodedata.normalize('NFD', t)) else t
    t = unicodedata.normalize('NFC', t); out = []
    for i, c in enumerate(t):
        v = M.get(c, c)
        if len(v) == 2 and c.isupper() and (t[i + 1:i + 2].isupper() or (i and t[i - 1].isupper() and not t[i + 1:i + 2].isalpha())): v = v.upper()
        out.append(v)
    return ''.join(out)


def walk(x):
    if isinstance(x, str): return x if x.startswith('http') else lat(x)
    if isinstance(x, list): return [walk(v) for v in x]
    if isinstance(x, dict): return {lat(k): walk(v) for k, v in x.items()}
    return x


load = lambda p: json.load(open(p, encoding='utf-8'))
def dump(p, d):
    if write:
        with open(p, 'w', encoding='utf-8', newline='\n') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))


for code in ('srp', 'flo_srp', 'lis_sr'):
    p = f'data/packs/{code}.json'; d = load(p); seen = set(); n = len(d['s'])
    for r in sorted(d['s'], key=lambda r: not (len(r) > 4 and r[4])):
        t = lat(r[1])
        if t in seen: r[1] = None; continue
        seen.add(t); r[1] = t
        if len(r) > 5 and r[5]: r[5] = [a for a in dict.fromkeys(map(lat, r[5])) if a != t]
    d['s'] = [r for r in d['s'] if r[1]]; d['script'] = 'latin'; d['bands'] = {b: sum(r[3] == b for r in d['s']) for b in d['bands']}
    if d.get('bcp47'): d['bcp47'] = 'sr-Latn'
    if d.get('words'):
        c, first = collections.Counter(), {}
        for w, k, *_ in d['words']: c[lat(w)] += k
        for i, r in enumerate(d['s']):
            for w in re.findall(r"[\w'’-]+", r[1].lower()): first.setdefault(w, i)
        d['words'] = [[w, k, first[w.lower()]] for w, k in c.most_common() if w.lower() in first]
    print(code, n, '→', len(d['s']), d['bands'], 'left', sorted({x for r in d['s'] for x in CYR.findall(r[1])})); dump(p, d)

p = 'data/vocab/sr.json'; d = load(p); rows = {}
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B   # noqa: E402
for r in d['words']:
    r[0], r[1], r[5], r[7] = lat(r[0]), lat(r[1]), lat(r[5]), lat(r[7] or ''); r[8] = ''
    if r[0] in rows: rows[r[0]][4] += r[4]; continue
    rows[r[0]] = r
freq = sorted((r for r in rows.values() if r[4]), key=lambda r: -r[4]) + [r for r in rows.values() if not r[4]]
for i, r in enumerate(freq): r[3] = next(b for n, b in B.BANDS if i < n)
print('core words', len(d['words']), '→', len(freq)); d['words'] = freq; dump(p, d)

p = 'data/dict/sr.json'; d = load(p)
for k, rs in d['en'].items():
    out = {}
    for r in rs: r[:] = walk(r); r[0] = ' / '.join(dict.fromkeys(x.strip() for x in r[0].split('/'))); out.setdefault(r[0], r)
    d['en'][k] = list(out.values())
dump(p, d)
for k in ('topics', 'patterns', 'paradigms', 'culture-units', 'prosody'):
    p = f'data/{k}/sr.json'
    if os.path.exists(p): dump(p, walk(load(p)))
for p in glob.glob('js/data/courses/ext-adv-sr*.js'):
    s = open(p, encoding='utf-8', newline='').read()
    t = '\n'.join(l if re.search('yrillic|ćirilic|ћирилиц', l) else lat(l) for l in s.split('\n'))
    print(p, 'lines changed', sum(a != b for a, b in zip(s.split('\n'), t.split('\n'))), 'kept', sum(bool(CYR.search(l)) for l in t.split('\n')))
    if write: open(p, 'w', encoding='utf-8', newline='').write(t)
