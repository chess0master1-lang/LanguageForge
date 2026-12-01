"""Graded reading texts from FLORES-200: consecutive sentences of one source article, with their English translations.

Usage:  python -I scripts/corpus/build_texts.py <flores200_dataset_dir> [out_dir]

FLORES-200 (CC BY-SA 4.0, NLLB Team / Meta AI) keeps 3+ consecutive sentences per Wikinews / Wikijunior / Wikivoyage
article, in order; metadata_dev.tsv and metadata_devtest.tsv give each sentence's source URL, domain and topic. The
app's flo_<code>.json packs keep those sentences with ids BASE+line (dev 960_000_000, devtest 960_001_000), so a pack can
be regrouped into short passages. Each passage: 3–8 sentences, level = the hardest sentence's band (B1/B2/C1, estimates),
title = the article title from its URL, two comprehension checks (“what does this sentence mean?”, graded against the
reference translation with paraphrase tolerance). Up to 60 passages per language, spread across levels.
Output: <out_dir>/<catalogue id>.json → attached as course.texts by js/data/packs.js (Immersion, Read lessons).
"""
import json, os, re, sys, urllib.parse
from collections import defaultdict

SRC = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else 'data/texts'
BASE = {'dev': 960_000_000, 'devtest': 960_001_000}
PER_LEVEL, MAX_SENT, MIN_SENT = 20, 8, 3
meta = {}
for split in ('dev', 'devtest'):
    lines = open(os.path.join(SRC, f'metadata_{split}.tsv'), encoding='utf-8').read().splitlines()[1:]
    for i, line in enumerate(lines):
        url, domain, topic = line.split('\t')[:3]
        meta[BASE[split] + i] = (url, domain, topic)


def title_of(url):
    t = urllib.parse.unquote(url.rsplit('/', 1)[-1]).replace('_', ' ')
    t = re.sub(r'\s*\(.*?\)\s*$', '', t)
    return t[:90]


idx = json.load(open('data/packs/flores-index.json', encoding='utf-8'))
os.makedirs(OUT, exist_ok=True)
total = 0
for p in idx['packs']:
    pack = json.load(open(f"data/packs/{p['code']}.json", encoding='utf-8'))
    rows = sorted(pack['s'], key=lambda r: r[0])
    groups = defaultdict(list)
    for r in rows:
        m = meta.get(r[0])
        if m: groups[(m[0], r[0] // 1000)].append((r, m))   # same article, same split
    passages = []
    for (url, _), items in groups.items():
        items.sort(key=lambda x: x[0][0])
        for k in range(0, len(items), MAX_SENT):
            chunk = items[k:k + MAX_SENT]
            if len(chunk) < MIN_SENT: continue
            bands = [c[0][3] for c in chunk]
            level = sorted(bands, key=lambda b: ['A1', 'A2', 'B1', 'B2', 'C1'].index(b))[len(bands) // 2]   # median sentence band
            domain, topic = chunk[0][1][1], chunk[0][1][2]
            short = sorted(chunk, key=lambda c: len(c[0][2][0]))[:2]   # two shortest sentences as comprehension checks
            qs = [{'q': f'What does this sentence mean? “{c[0][1]}”', 'a': [c[0][2][0]]} for c in short]
            passages.append({'id': f"flo{chunk[0][0][0]}", 'title': title_of(url), 'level': level, 'kind': {'wikinews': 'News', 'wikijunior': 'Wikijunior', 'wikivoyage': 'Travel'}.get(domain, 'Article'),
                             'topic': topic, 'url': url, 'source': 'FLORES-200 (NLLB Team, Meta AI, 2022) — professional translations of ' + domain,
                             'license': 'CC BY-SA 4.0', 'paras': [[c[0][1], c[0][2][0]] for c in chunk], 'qs': qs})
    out, seen = [], defaultdict(int)
    for t in sorted(passages, key=lambda t: (-min(len(t['paras']), 6), t['title'])):   # prefer fuller passages
        if seen[t['level']] >= PER_LEVEL: continue
        seen[t['level']] += 1; out.append(t)
    out.sort(key=lambda t: (['B1', 'B2', 'C1'].index(t['level']), t['title']))
    with open(os.path.join(OUT, f"{p['id']}.json"), 'w', encoding='utf-8') as f:
        json.dump({'id': p['id'], 'source': 'FLORES-200 (NLLB Team, Meta AI, 2022), regrouped into passages by source article', 'license': 'CC BY-SA 4.0', 'n': len(out), 'texts': out}, f, ensure_ascii=False, separators=(',', ':'))
    total += len(out)
    print(p['id'], len(out), dict(seen), flush=True)
print('total passages', total)
