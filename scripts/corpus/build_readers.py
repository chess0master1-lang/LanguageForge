"""Whole stories to read, with English page by page and questions: data/stories/<id>.json.

    python -I scripts/corpus/build_readers.py <downloads>/storybooks

African Storybook stories (CC BY) and their published volunteer translations (global-asp), sources as in build_stories.py.
A translation is used only when its own licence and the English one are open (never NC), it has the same number of pages,
and the text is not left in English. Levels and questions come from readers.tsv, written once and shared by all languages.
"""
import json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from story_lib import FREE, load   # noqa: E402
R = sys.argv[1]; A, G = load(f'{R}/asp-source.tar.gz'), load(f'{R}/global-asp.tar.gz')
PLAN = {}
for line in open(f'{HERE}/readers.tsv', encoding='utf-8'):
    if line[0] == '#' or not line.strip(): continue
    num, level, *qs = line.rstrip('\n').split('\t')
    PLAN[num] = (level, [{'q': q.split(' = ')[0], 'a': [a.strip() for a in q.split(' = ')[1].split(' / ')]} for q in qs])
SKIP = {'adx', 'bo', 'khg', 'mnw', 'rki', 'zza', 'lgg-official', 'ha-ne', 'ps', 'prs', 'en'}   # several varieties or no course
FOLDER = {'arb': 'ar', 'prs': 'prs'}
ids = [f[:-5] for f in os.listdir('data/vocab') if f.endswith('.json') and f != 'index.json']
os.makedirs('data/stories', exist_ok=True)
for cid in sorted(ids):
    f = FOLDER.get(cid, cid)
    if f in SKIP or (cid == 'ar'): continue
    texts = []
    for num, (level, qs) in PLAN.items():
        if (cid, num) == ('ha', '0110'): continue   # retold, not a page-by-page translation
        en = A['en'][num]
        for coll, name in ((G, 'Global African Storybook Project'), (A, 'African Storybook')):
            s = coll.get(f, {}).get(num)
            if not s or not FREE.match(s['lic']) or not FREE.match(en['lic']): continue
            if len(s['pages']) != len(en['pages']) or not all(s['pages']): continue
            if sum(a == b for a, b in zip(s['pages'], en['pages'])) > 1: continue
            m = s['meta']; by = f"{m.get('Text', en['meta'].get('Text', ''))}; translated by {m['Translation']}" if m.get('Translation') else m.get('Text', en['meta'].get('Text', ''))
            texts.append({'id': f'story{num}', 'title': en['title'].replace("'", '’'), 'level': level, 'kind': 'Story', 'source': f'{name}: {by}'.strip(': '), 'license': 'CC BY (3.0 or 4.0)',
                          'paras': [[a, b] for a, b in zip(s['pages'], en['pages'])], 'qs': qs}); break
    if len(texts) < 3: continue
    with open(f'data/stories/{cid}.json', 'w', encoding='utf-8', newline='\n') as h: json.dump({'id': cid, 'n': len(texts), 'texts': texts}, h, ensure_ascii=False, separators=(',', ':'))
    print(cid, len(texts), {L: sum(len(p[0].split()) for t in texts if t['level'] == L for p in t['paras']) for L in ('A1', 'A2', 'B1', 'B2')}, texts[0]['paras'][0][0][:60], '|', texts[-1]['paras'][0][0][:60])
