"""Inflection paradigms from kaikki's raw English-Wiktionary dump, for every course language.

Usage: python -I scripts/vocab/extract_forms.py <courses.json> <out_dir>
Streams https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz once. For each course language it keeps the
`forms` tables (form + tags, as Wiktionary gives them) of entries whose headword is among the course's core words or
taught words (data/vocab/<id>.json), so the output stays bounded. Output: <out_dir>/<id>.jsonl, one line per entry:
{"w": headword, "pos": pos, "forms": [[form, [tags…]], …], "ipa": first IPA if any}.
Licence: CC BY-SA 4.0 / GFDL (English Wiktionary). The paradigm units built from this (build_paradigms.py) show the
tables as Wiktionary records them and drill the learner on producing forms; nothing is invented.
"""
import gzip, json, os, ssl, sys, urllib.request

COURSES, OUT = sys.argv[1], sys.argv[2]
URL = 'https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz'
CODE = {'lat': 'la', 'san': 'sa', 'fao': 'fo', 'ina': 'ia', 'ido': 'io', 'ile': 'ie', 'nno': 'nn', 'hr': 'sh', 'sr': 'sh', 'bos': 'sh',
        'hmn': 'mww', 'nah': 'nhn', 'grc': 'grc', 'arb': 'ar', 'zh': 'zh', 'yue': 'yue'}
courses = json.load(open(COURSES, encoding='utf-8'))
want, code_to = {}, {}
for c in courses:
    cid = c['id']
    vp = f'data/vocab/{cid}.json'
    words = {r[0] for r in json.load(open(vp, encoding='utf-8'))['words'][:4000]} if os.path.exists(vp) else set()
    words |= {w for w in c.get('known', [])}
    want[cid] = words
    code_to.setdefault(CODE.get(cid, cid), []).append(cid)
os.makedirs(OUT, exist_ok=True)
files = {cid: open(os.path.join(OUT, cid + '.jsonl'), 'w', encoding='utf-8') for cid in want}
SKIP_TAGS = {'table-tags', 'inflection-template', 'class', 'romanization', 'canonical'}
req = urllib.request.Request(URL, headers={'User-Agent': 'LanguageForge-data-build/1.0 (open-source language app)'})
n = kept = 0
with urllib.request.urlopen(req, context=ssl.create_default_context(), timeout=900) as r:
    for raw in gzip.GzipFile(fileobj=r):
        n += 1
        if n % 1000000 == 0: print(n, kept, flush=True)
        targets = code_to.get(raw[raw.find(b'"lang_code": "') + 14: raw.find(b'"', raw.find(b'"lang_code": "') + 14)].decode('utf-8', 'ignore')) if b'"lang_code": "' in raw else None
        if not targets or b'"forms"' not in raw: continue
        try: e = json.loads(raw)
        except ValueError: continue
        w = e.get('word', '')
        forms = [[f['form'], [t for t in f.get('tags', []) if t not in SKIP_TAGS]] for f in e.get('forms', []) if f.get('form') and f.get('tags') and not (set(f['tags']) & SKIP_TAGS)]
        if len(forms) < 3: continue
        ipa = next((s['ipa'] for s in e.get('sounds', []) if s.get('ipa')), '')
        line = json.dumps({'w': w, 'pos': e.get('pos', ''), 'forms': forms[:80], 'ipa': ipa}, ensure_ascii=False) + '\n'
        for cid in targets:
            if w in want[cid]:
                files[cid].write(line); kept += 1
for f in files.values(): f.close()
print('done', n, kept, flush=True)
