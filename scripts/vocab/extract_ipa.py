"""IPA transcriptions (and Commons audio file names) for every course's core words, from kaikki's raw Wiktionary dump.

Usage: python -I scripts/vocab/extract_ipa.py <courses.json> <out_dir> [top_n=8000]
One stream over https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz. For each course language, every entry whose
headword is a core or taught word contributes its `sounds` (IPA strings with their tags, e.g. UK/US, and any Commons
audio file name). Output: <out_dir>/<id>.jsonl lines {"w", "ipa": [[ipa, tags], …], "audio": [file names]}.
Licence CC BY-SA 4.0 / GFDL. Used by scripts/curriculum/build_sounds.py for the “Sounds” reference unit.
"""
import gzip, json, os, re, ssl, sys, urllib.request

COURSES, OUT = sys.argv[1], sys.argv[2]
TOP = int(sys.argv[3]) if len(sys.argv) > 3 else 8000   # frequency ranks covered: 8,000 reaches the C1 band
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
    data = json.load(open(vp, encoding='utf-8')) if os.path.exists(vp) else {}
    rows = data.get('words', []) if isinstance(data, dict) else []
    words = {r[0] for r in rows[:TOP] if isinstance(r, list) and r}
    words |= set(c.get('known', []))
    want[cid] = words
    code_to.setdefault(CODE.get(cid, cid), []).append(cid)
WANT, LC = {c.encode() for c in code_to}, re.compile(rb'"lang_code": "([^"]+)"')
os.makedirs(OUT, exist_ok=True)
files = {cid: open(os.path.join(OUT, cid + '.jsonl'), 'w', encoding='utf-8') for cid in want}
seen = {cid: set() for cid in want}
req = urllib.request.Request(URL, headers={'User-Agent': 'LanguageForge-data-build/1.0 (open-source language app)'})
n = kept = 0
with urllib.request.urlopen(req, context=ssl.create_default_context(), timeout=900) as r:
    for raw in gzip.GzipFile(fileobj=r):
        n += 1
        if n % 1000000 == 0: print(n, kept, flush=True)
        if b'"sounds"' not in raw or b'"lang_code": "' not in raw: continue
        # the entry's own lang_code, not the first one in the line (translations and descendants carry theirs too)
        if not WANT.intersection(LC.findall(raw)): continue
        try: e = json.loads(raw)
        except ValueError: continue
        targets = code_to.get(e.get('lang_code', ''))
        if not targets: continue
        w = e.get('word', '')
        ipa = [[s['ipa'], [t for t in s.get('tags', []) if t not in ('IPA',)]] for s in e.get('sounds', []) if s.get('ipa')]
        audio = [s['audio'] for s in e.get('sounds', []) if s.get('audio')]
        if not ipa and not audio: continue
        line = json.dumps({'w': w, 'ipa': ipa[:4], 'audio': audio[:2]}, ensure_ascii=False) + '\n'
        for cid in targets:
            if w in want[cid] and w not in seen[cid]:
                seen[cid].add(w); files[cid].write(line); kept += 1
for f in files.values(): f.close()
print('done', n, kept, flush=True)
