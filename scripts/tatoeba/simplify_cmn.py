"""Put the Mandarin course's sentences and word lists into simplified characters, the script the course teaches.

    python -I scripts/tatoeba/simplify_cmn.py <Unihan.zip> [--write]

Tatoeba's Mandarin sentences come in both scripts, so about half the pack was in traditional characters. Each character is
mapped with Unihan's kSimplifiedVariant (Unicode licence); the few that depend on the word (著, 乾, 瞭, 藉, 覆 …) follow the
lists below. Sentence ids, English, audio and levels stay; sentences that become identical to another are dropped. Core
words listed in both scripts are merged into one row. Safe to run again after a rebuild; run
mark_gone.mjs and make_index.py afterwards.
"""
import collections, json, re, sys, zipfile
sys.stdout.reconfigure(encoding='utf-8')
write = '--write' in sys.argv
# characters whose Unihan value is a rare extension-block form, or that Unihan leaves unchanged
T = {'線': '线', '嚐': '尝', '崙': '仑', '瀰': '弥', '讚': '赞', '鍊': '炼', '閒': '闲', '餵': '喂', '妳': '你', '牠': '它', '祂': '他', '佔': '占', '週': '周', '裡': '里', '裏': '里',
     '著': '着', '乾': '干', '復': '复', '徵': '征', '夥': '伙', '瞭': '了', '藉': '借', '餘': '余', '箇': '个', '麽': '么', '臺': '台', '姊': '姐', '慾': '欲', '衹': '只', '祇': '只', '噹': '当', '彆': '别'}
WORDS = [(re.compile('著(?=名|作[權权品都]?|稱|称)(?<!味著)|(?<=[名顯显原專专巨土])著'), '著'), (re.compile('乾(?=坤|隆)'), '乾'), (re.compile('瞭(?=望)'), '瞭'), (re.compile('(?<=慰)藉'), '藉'),
         (re.compile('(?<=[反回答])覆'), '复'), (re.compile('甚(?=[麼麽么])'), '什')]
KEEP = {}
with zipfile.ZipFile(sys.argv[1]) as z:
    for line in z.read('Unihan_Variants.txt').decode('utf-8').splitlines():
        p = line.split('\t')
        if len(p) == 3 and p[1] == 'kSimplifiedVariant':
            c = chr(int(p[0][2:], 16)); v = [chr(int(x[2:], 16)) for x in p[2].split()]
            if c not in v and c not in T: T[c] = v[0]


def simp(t):
    hold = {}
    for rx, to in WORDS:
        for m in rx.finditer(t): hold[m.start()] = to
    return ''.join(hold.get(i) or T.get(c, c) for i, c in enumerate(t))


def dump(path, obj):
    if write:
        with open(path, 'w', encoding='utf-8', newline='\n') as f: json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))


path = 'data/packs/cmn.json'; pack = json.load(open(path, encoding='utf-8'))
seen, keep, changed = set(), [], 0
for r in sorted(pack['s'], key=lambda r: not r[4]):   # a recorded sentence wins over its unrecorded twin
    t = simp(r[1]); changed += t != r[1]
    if t in seen: r[1] = None; continue
    seen.add(t); r[1] = t
    if len(r) > 5 and r[5]: r[5] = [a for a in dict.fromkeys(map(simp, r[5])) if a != t]
keep = [r for r in pack['s'] if r[1]]
print('sentences', len(pack['s']), 'rewritten', changed, 'dropped as duplicates', len(pack['s']) - len(keep))
pack['s'] = keep; pack['bands'] = {b: sum(r[3] == b for r in keep) for b in pack['bands']}
count = collections.Counter()
for w, n, *_ in pack['words']: count[simp(w)] += n
first = {}
for i, r in enumerate(keep):
    for w in count:
        if w not in first and w in r[1]: first[w] = i
pack['words'] = [[w, n, first[w]] for w, n in count.most_common() if w in first]
dump(path, pack)

path = 'data/vocab/zh.json'; data = json.load(open(path, encoding='utf-8')); rows = {}
for r in data['words']:
    w = simp(r[0]); r[1] = simp(r[1]); r[5] = simp(r[5]); r[7] = simp(r[7])
    if w in rows: rows[w][4] += r[4]; continue   # the commoner spelling's row (already in frequency order) keeps its meaning and level
    r[0] = w; rows[w] = r
for line in open('scripts/vocab/authored/zh.override.tsv', encoding='utf-8'):   # the reviewed meaning of the simplified spelling
    q = line.strip().split(chr(9))
    if len(q) >= 3 and q[0] in rows and q[2] != '-' and line[0] != '#': rows[q[0]][1] = q[2]
print('core words', len(data['words']), '→', len(rows)); data['words'] = list(rows.values()); dump(path, data)

path = 'data/dict/zh.json'; data = json.load(open(path, encoding='utf-8'))
for k, rs in data['en'].items():
    out = {}
    for r in rs:
        r[0] = ' / '.join(dict.fromkeys(simp(x.strip()) for x in r[0].split('/'))); out.setdefault(r[0], r)
    data['en'][k] = list(out.values())
dump(path, data)

def one(x): return ' / '.join(dict.fromkeys(simp(a.strip()) for a in x.split('/')))   # “理論 /理论” → “理论”


for path in ('data/topics/zh.json', 'data/patterns/zh.json', 'data/prosody/zh.json', 'data/culture-units/zh.json'):
    data = json.load(open(path, encoding='utf-8'))
    def walk(x):
        if isinstance(x, str): return x if x.startswith('http') else simp(x)
        if isinstance(x, list): return [walk(v) for v in x]
        if isinstance(x, dict): return {k: v if k in ('src', 'source', 'license') else walk(v) for k, v in x.items()}
        return x
    new = walk(data)
    for u in new.get('units', []) if 'topics' in path else []:
        for w in u['words']: w['t'] = one(w['t'])
    print(path, 'changed' if new != data else 'same'); dump(path, new)
left = {c for r in keep for c in r[1] if c in T and c not in '著乾瞭藉'}
print('traditional characters left:', ''.join(sorted(left)) or 'none'); print('著:', ' / '.join(r[1][max(0, i - 2):i + 3] for r in keep for i, c in enumerate(r[1]) if c in '著藉'))
