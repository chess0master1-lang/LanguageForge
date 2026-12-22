"""Inflection paradigms from kaikki's raw English-Wiktionary dump, for every course language.

`--dict` also takes the words of data/dict/<id>.json and keeps up to 400 forms of each (for scripts/vocab/build_forms.mjs).

Usage: python -I scripts/vocab/extract_forms.py [--dict] <courses.json> <out_dir> [local copy of raw-wiktextract-data.jsonl.gz]
Streams https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz once. For each course language it keeps the
`forms` tables (form + tags, as Wiktionary gives them) of entries whose headword is among the course's core words or
taught words (data/vocab/<id>.json), so the output stays bounded. Output: <out_dir>/<id>.jsonl, one line per entry:
{"w": headword, "pos": pos, "forms": [[form, [tags…]], …], "ipa": first IPA if any}.
Licence: CC BY-SA 4.0 / GFDL (English Wiktionary). The paradigm units built from this (build_paradigms.py) show the
tables as Wiktionary records them and drill the learner on producing forms; nothing is invented.
"""
import gzip, json, os, re, ssl, sys, unicodedata, urllib.request

DICT = '--dict' in sys.argv
if DICT: sys.argv.remove('--dict')
bare = lambda s: unicodedata.normalize('NFC', re.sub('(?<=[аеиоуыэюяіїєАЕИОУЫЭЮЯІЇЄ])[\u0300\u0301]', '', unicodedata.normalize('NFD', s)))   # headwords carry no stress marks

COURSES, OUT = sys.argv[1], sys.argv[2]
URL = 'https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz'
CODE = {'lat': 'la', 'san': 'sa', 'fao': 'fo', 'ina': 'ia', 'ido': 'io', 'ile': 'ie', 'nno': 'nn', 'hr': 'sh', 'sr': 'sh', 'bos': 'sh',
        'hmn': 'mww', 'nah': 'nhn', 'grc': 'grc', 'arb': 'ar', 'zh': 'zh', 'yue': 'yue',
        # ISO 639-3 course ids whose Wiktionary language code is two letters
        'abk': 'ab', 'arg': 'an', 'ava': 'av', 'bis': 'bi', 'cha': 'ch', 'chu': 'cu', 'chv': 'cv', 'cor': 'kw', 'div': 'dv',
        'glv': 'gv', 'kas': 'ks', 'lua': 'lu', 'oji': 'oj', 'oss': 'os', 'roh': 'rm', 'sme': 'se', 'wln': 'wa'}
courses = json.load(open(COURSES, encoding='utf-8'))
want, code_to = {}, {}
for c in courses:
    cid = c['id']
    vp = f'data/vocab/{cid}.json'
    words = {r[0] for r in json.load(open(vp, encoding='utf-8'))['words'][:4000]} if os.path.exists(vp) else set()
    words |= {w for w in c.get('known', [])}
    dp = f'data/dict/{cid}.json'
    if DICT and os.path.exists(vp): words |= {r[0] for r in json.load(open(vp, encoding='utf-8'))['words']}
    if DICT and os.path.exists(dp): words |= {bare(r[0]) for rows in json.load(open(dp, encoding='utf-8'))['en'].values() for r in rows if ' ' not in r[0]}
    want[cid] = words
    code_to.setdefault(CODE.get(cid, cid), []).append(cid)
os.makedirs(OUT, exist_ok=True)
files = {cid: open(os.path.join(OUT, cid + '.jsonl'), 'w', encoding='utf-8') for cid in want}
SKIP_TAGS = {'table-tags', 'inflection-template', 'class', 'romanization', 'canonical'}
WANT, LC = {c.encode() for c in code_to}, re.compile(rb'"lang_code": "([^"]+)"')
req = urllib.request.Request(URL, headers={'User-Agent': 'LanguageForge-data-build/1.0 (open-source language app)'})
n = kept = 0
with (open(sys.argv[3], 'rb') if len(sys.argv) > 3 else urllib.request.urlopen(req, context=ssl.create_default_context(), timeout=900)) as r:
    for raw in gzip.GzipFile(fileobj=r):
        n += 1
        if n % 1000000 == 0: print(n, kept, flush=True)
        # the entry's own lang_code, not the first one in the line (translations and descendants carry theirs too)
        if b'"forms"' not in raw or WANT.isdisjoint(LC.findall(raw)): continue
        try: e = json.loads(raw)
        except ValueError: continue
        targets = code_to.get(e.get('lang_code', ''))
        if not targets: continue
        w = e.get('word', '')
        forms = [[f['form'], [t for t in f.get('tags', []) if t not in SKIP_TAGS]] for f in e.get('forms', []) if f.get('form') and f.get('tags') and not (set(f['tags']) & SKIP_TAGS)]
        if len(forms) < (1 if DICT else 3): continue
        ipa = next((s['ipa'] for s in e.get('sounds', []) if s.get('ipa')), '')
        line = json.dumps({'w': w, 'pos': e.get('pos', ''), 'forms': forms[:400 if DICT else 80], 'ipa': ipa}, ensure_ascii=False) + '\n'
        for cid in targets:
            if w in want[cid]:
                files[cid].write(line); kept += 1
for f in files.values(): f.close()
print('done', n, kept, flush=True)
