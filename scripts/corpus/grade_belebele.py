"""Grade Belebele passages in the languages whose own sentence bands could not be matched.

    python -I scripts/corpus/grade_belebele.py [zho_Hans.jsonl]

build_belebele.py splits passages on Western sentence marks, so Thai, Burmese, Armenian, the Indic languages and others fell
back to B2 for every passage. Belebele passages are parallel translations (same source link), so such a passage takes the
median level it has in the languages that were graded: an estimate carried over, not a measurement of this language.
With a jsonl file it also adds Mandarin Chinese, which has no FLORES sentence pack. Then rebuild the recorded passages
(scripts/listening/build_passages.py) of the languages printed.
"""
import collections, glob, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
docs = {f.replace(os.sep, '/').split('/')[-1][:-5]: json.load(open(f, encoding='utf-8')) for f in glob.glob('data/belebele/*.json')}
if len(sys.argv) > 1:
    groups = collections.OrderedDict()
    for line in open(sys.argv[1], encoding='utf-8'):
        if line.strip(): r = json.loads(line); groups.setdefault(r['flores_passage'].strip(), []).append(r)
    ps = []
    for text, qs in groups.items():
        items = []
        for q in sorted(qs, key=lambda x: int(x['question_number'])):
            ch = [q[f'mc_answer{i}'] for i in (1, 2, 3, 4)]
            if q['question'] and all(ch) and len(set(ch)) == 4: items.append({'q': q['question'], 'choices': ch, 'a': ch[int(q['correct_answer_num']) - 1]})
        link = qs[0]['link']
        if items: ps.append({'id': f'bb{len(ps) + 1}', 'level': 'B2', 'title': re.sub(r'\s*\(.*?\)\s*$', '', link.rsplit('/', 1)[-1].replace('_', ' '))[:90], 'url': link, 'text': text, 'qs': items})
    docs['zh'] = {**{k: docs['es'][k] for k in ('source', 'license')}, 'id': 'zh', 'n': len(ps), 'questions': sum(len(p['qs']) for p in ps), 'passages': ps}
ungraded = [c for c, d in docs.items() if max(collections.Counter(p['level'] for p in d['passages']).values()) > 0.9 * len(d['passages'])]
votes = collections.defaultdict(list)
for c, d in docs.items():
    if c not in ungraded:
        for p in d['passages']: votes[p['url']].append(BANDS.index(p['level']))
for c in sorted(ungraded):
    d = docs[c]
    for p in d['passages']:
        v = sorted(votes.get(p['url'], []))
        if v: p['level'] = BANDS[v[len(v) // 2]]
    d['levels'] = 'carried over from the parallel passages of graded languages'
    with open(f'data/belebele/{c}.json', 'w', encoding='utf-8', newline='') as f: json.dump({k: d[k] for k in ('id', 'source', 'license', 'levels', 'n', 'questions', 'passages')}, f, ensure_ascii=False, separators=(',', ':'))
    print(c, dict(collections.Counter(p['level'] for p in d['passages'])))
