"""“Sounds” reference units: IPA for the most frequent words, from Wiktionary (scripts/vocab/extract_ipa.py output).

Usage: python -I scripts/curriculum/build_sounds.py <ipa_dir> [out_dir]

For each course: the 48 most frequent core words that have an IPA transcription on Wiktionary, in frequency order, with
the transcription(s) and tags (UK/US, dialect) exactly as recorded, split into units of 16. Drills ask the learner to
read a transcription and give the word (recognition of IPA), graded against the word. Where Wiktionary names a Commons
audio file, its name is kept so a later step can fetch it under its own licence.
Output: <out_dir>/<id>.json → “Sounds” units via js/data/packs.js. Licence CC BY-SA 4.0 / GFDL.
"""
import json, os, sys

IPA, OUT = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else 'data/pronunciation')
MAX_WORDS, PER = 48, 16
os.makedirs(OUT, exist_ok=True)
total = 0
for f in sorted(os.listdir(IPA)):
    if not f.endswith('.jsonl'): continue
    cid = f[:-6]
    vp = f'data/vocab/{cid}.json'
    if not os.path.exists(vp): continue
    words = json.load(open(vp, encoding='utf-8'))['words']
    rank = {r[0]: i for i, r in enumerate(words)}
    gloss = {r[0]: r[1] for r in words}
    rows = []
    for line in open(os.path.join(IPA, f), encoding='utf-8'):
        e = json.loads(line)
        if e['w'] not in rank or not e['ipa']: continue
        ipas = [[i, [t for t in tags if t in ('UK', 'US', 'Received-Pronunciation', 'General-American', 'Australia', 'Canada', 'Brazil', 'Portugal', 'Latin-America', 'Spain', 'Classical', 'Ecclesiastical', 'standard', 'colloquial', 'Mandarin', 'Cantonese')]] for i, tags in e['ipa'] if i and len(i) <= 40]
        if not ipas: continue
        rows.append({'w': e['w'], 'g': gloss[e['w']][:60], 'ipa': ipas[:2], 'audio': e.get('audio', [])[:1], 'rank': rank[e['w']]})
    rows.sort(key=lambda r: r['rank'])
    rows = rows[:MAX_WORDS]
    if len(rows) < 8: continue
    units = [{'id': f's{k // PER + 1}', 'level': 'A1' if k == 0 else 'A2', 'words': [{k2: v for k2, v in r.items() if k2 != 'rank'} for r in rows[k:k + PER]]} for k in range(0, len(rows), PER)]
    with open(os.path.join(OUT, cid + '.json'), 'w', encoding='utf-8') as out:
        json.dump({'id': cid, 'source': 'IPA transcriptions from English Wiktionary (via kaikki.org / wiktextract), as recorded', 'license': 'CC BY-SA 4.0 and GFDL', 'units': units}, out, ensure_ascii=False, separators=(',', ':'))
    total += len(units)
    print(cid, len(units), len(rows), flush=True)
print('total sound units', total)
