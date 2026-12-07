"""Recorded listening passages for a course whose language Belebele does not cover (Galician, Cantonese, Luxembourgish …):

    python -I scripts/listening/flores_passages.py <id> <reference id> <reference FLORES pack> <own FLORES pack> <out dir> [Belebele jsonl with the questions]
    python -I scripts/listening/flores_passages.py <id> --install <out dir>

A Belebele passage is a run of FLORES-200 sentences, so the same run in the course's own FLORES translation is the same
passage, professionally translated. Step 1 picks passages whose every sentence is recorded in FLEURS and writes <id>.in.json:
the passage in the language with Belebele's human-written questions in the reference language. Someone translates the
questions into <id>.json ({passage id: [{q, choices[4], a}, …]}); step 2 checks them against the source (same number of
questions, four different choices, the same choice right) and writes data/belebele/<id>.json with own: true, which the app
shows as “questions translated for this course, awaiting native-speaker review”. Then run build_passages.py <id>.
"""
import json, sys
from collections import Counter
sys.stdout.reconfigure(encoding='utf-8')
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_passages import norm, tsv   # noqa: E402
from build_fleurs import CONFIGS   # noqa: E402
WANT = {'B1': 7, 'B2': 11, 'C1': 11}
load = lambda p: json.load(open(p, encoding='utf-8'))
cid = sys.argv[1]
if sys.argv[2] == '--install':
    src, done, out = load(f'{sys.argv[3]}/{cid}.in.json'), load(f'{sys.argv[3]}/{cid}.json'), []
    for p in src['passages']:
        qs = done.get(p['id'])
        if not qs: print('not translated', p['id']); continue
        assert len(qs) == len(p['qs']), p['id']
        for q, r in zip(qs, p['qs']):
            assert q['q'].strip() and len(set(q['choices'])) == 4 and q['choices'].index(q['a']) == r['choices'].index(r['a']), (p['id'], q['q'])
        out.append({**{k: p[k] for k in ('id', 'level', 'title', 'url', 'text')}, 'qs': [{k: q[k] for k in ('q', 'choices', 'a')} for q in qs], 'own': True})
    if '--human' in sys.argv:   # questions used as published, checked against the passage
        for p in out: del p['own']
    d = {'id': cid, 'own': '--human' not in sys.argv, 'source': 'FLORES-200 passages as read in FLEURS (Google, 2022) with the Belebele questions (Meta AI, 2023)' if '--human' in sys.argv else 'FLORES-200 passages (NLLB Team, Meta AI, 2022) with Belebele questions (Meta AI, 2023) translated for this course with model assistance, awaiting native-speaker review',
         'license': 'CC BY-SA 4.0', 'n': len(out), 'questions': sum(len(p['qs']) for p in out), 'passages': out}
    json.dump(d, open(f'data/belebele/{cid}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(cid, len(out), 'passages', d['questions'], 'questions'); sys.exit()
ref, rp, op, out = sys.argv[2:6]
own = {r[0]: r for r in load(f'data/packs/{op}.json')['s']}
refs = sorted((r[0], norm(r[1])) for r in load(f'data/packs/{rp}.json')['s'])
if cid == 'yue':   # FLEURS reads another translation than the FLORES pack: take its own transcripts, matched by FLEURS sentence number
    num = {norm(c[2]): c[0] for s in ('test', 'dev', 'train') for c in tsv({v: k for k, v in CONFIGS.items()}[ref], s) if len(c) > 2}
    yt = {c[0]: c[2] for s in ('test', 'dev', 'train') for c in tsv('yue_hant_hk', s) if len(c) > 2}
    own = {i: [i, yt[num[s]], own[i][2]] for i, s in refs if i in own and num.get(s) in yt}
tp = f'data/texts/{cid}.json'; shown = {p[0] for t in (load(tp)['texts'] if os.path.exists(tp) else []) for p in t['paras']}
rec = {norm(c[2]) for s in ('test', 'dev', 'train') for c in tsv({v: k for k, v in CONFIGS.items()}[cid], s) if len(c) > 2}
joiner = '' if cid == 'yue' else ' '; got, spare = {L: [] for L in WANT}, {L: [] for L in WANT}
for p in load(f'data/belebele/{ref}.json')['passages']:
    t = norm(p['text']); ids = [i for i, s in refs if len(s) > 5 and s in t]
    if p['level'] not in WANT or len(ids) < 2 or sum(len(s) for i, s in refs if i in ids) < 0.97 * len(t) or ids != list(range(ids[0], ids[0] + len(ids))) or any(i not in own for i in ids): continue
    if any(norm(own[i][1]) not in rec for i in ids): continue
    row = {'id': p['id'], 'level': p['level'], 'title': p['title'], 'url': p['url'], 'text': joiner.join(own[i][1] for i in ids), 'english': ' '.join(own[i][2][0] for i in ids), 'reference': p['text'], 'qs': p['qs']}
    (spare if any(own[i][1] in shown for i in ids) else got)[p['level']].append(row)
if len(sys.argv) > 6:   # Belebele itself has the questions in this written language (Traditional Chinese for Cantonese): use them as they are
    near = {}
    for q in map(json.loads, open(sys.argv[6], encoding='utf-8')): near.setdefault(q['link'], {}).setdefault(q['flores_passage'], []).append(q)
    once = Counter(p['url'] for p in load(f'data/belebele/{ref}.json')['passages'])
    def human(r):
        if once[r['url']] != 1 or len(near.get(r['url'], {})) != 1: return None   # one passage from this article, so the match is certain
        (text, qs), = near[r['url']].items(); out = []
        for q in sorted(qs, key=lambda q: int(q['question_number'])):
            ch = [q[f'mc_answer{i}'] for i in (1, 2, 3, 4)]
            if len(set(ch)) == 4: out.append({'q': q['question'], 'choices': ch, 'a': ch[int(q['correct_answer_num']) - 1]})
        return {**r, 'reference': text, 'qs': out} if out else None
    for d in (got, spare):
        for L in d: d[L] = [x for x in map(human, d[L]) if x]
res = [r for L, k in WANT.items() for r in (got[L] + spare[L])[:k]]   # passages the course does not already show with English come first
json.dump({'id': cid, 'reference': ref, 'passages': res}, open(f'{out}/{cid}.in.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(cid, {L: (len(got[L]), len(spare[L])) for L in WANT}, 'written', len(res), 'questions', sum(len(r['qs']) for r in res))
