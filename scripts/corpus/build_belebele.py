"""Reading-comprehension units from Belebele (Meta AI, 2023; CC BY-SA 4.0): FLORES passages with four-option questions
written in the language itself, for 122 languages.

Usage: python -I scripts/corpus/build_belebele.py <belebele_data_dir> [out_dir]
<belebele_data_dir> holds <flores_code>.jsonl files (fields: link, question_number, flores_passage, question,
mc_answer1–4, correct_answer_num, dialect). Languages are matched to catalogue ids through data/packs/flores-index.json
(the FLORES code of each pack). Level = the band of the passage's sentences in the FLORES pack (median), else B2.
Output: <out_dir>/<id>.json {passages: [{id, level, title, text, qs: [{q, choices, a}]}]} → “Comprehension” units
(js/data/packs.js), each passage a lesson of multiple-choice questions in the language, and exam reading sections.
"""
import json, os, sys, re
from collections import defaultdict

SRC = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else 'data/belebele'
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
idx = json.load(open('data/packs/flores-index.json', encoding='utf-8'))
by_code = {}
for p in idx['packs']:
    by_code.setdefault(p['flores'], p)   # first pack per FLORES code (the catalogue language it created or extended)
os.makedirs(OUT, exist_ok=True)
total_p = total_q = 0
for f in sorted(os.listdir(SRC)):
    if not f.endswith('.jsonl'): continue
    code = f[:-6]
    pack = by_code.get(code)
    if not pack: continue
    rows = [json.loads(l) for l in open(os.path.join(SRC, f), encoding='utf-8') if l.strip()]
    sent_band = {}
    pp = f"data/packs/{pack['code']}.json"
    if os.path.exists(pp):
        for r in json.load(open(pp, encoding='utf-8'))['s']: sent_band[r[1].strip()] = r[3]
    groups = defaultdict(list)
    for r in rows: groups[r['flores_passage'].strip()].append(r)
    passages = []
    for text, qs in groups.items():
        bands = [sent_band[s] for s in re.split(r'(?<=[.!?。！？])\s+', text) if s.strip() in sent_band]
        level = sorted(bands, key=BANDS.index)[len(bands) // 2] if bands else 'B2'
        link = qs[0].get('link', '')
        title = re.sub(r'\s*\(.*?\)\s*$', '', link.rsplit('/', 1)[-1].replace('_', ' '))[:90] if link else text[:50]
        items = []
        for q in sorted(qs, key=lambda x: int(x.get('question_number', 0))):
            choices = [q.get(f'mc_answer{i}', '') for i in (1, 2, 3, 4)]
            try: a = choices[int(q['correct_answer_num']) - 1]
            except (ValueError, IndexError, KeyError): continue
            if not q.get('question') or not all(choices) or len(set(choices)) < 4: continue
            items.append({'q': q['question'], 'choices': choices, 'a': a})
        if items: passages.append({'id': f"bb{len(passages) + 1}", 'level': level, 'title': title, 'url': link, 'text': text, 'qs': items})
    if not passages: continue
    with open(os.path.join(OUT, f"{pack['id']}.json"), 'w', encoding='utf-8') as out:
        json.dump({'id': pack['id'], 'source': 'Belebele (Bandarkar et al., Meta AI, 2023): FLORES-200 passages with multiple-choice comprehension questions', 'license': 'CC BY-SA 4.0', 'n': len(passages), 'questions': sum(len(p['qs']) for p in passages), 'passages': passages}, out, ensure_ascii=False, separators=(',', ':'))
    total_p += len(passages); total_q += sum(len(p['qs']) for p in passages)
    print(pack['id'], len(passages), 'passages', flush=True)
print('total', total_p, 'passages', total_q, 'questions')
