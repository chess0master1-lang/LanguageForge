"""One pass over kaikki's raw English-Wiktionary dump for a set of languages: entries, English translation tables,
inflection tables and IPA, in the formats the other builders read.

Usage: python -I scripts/vocab/extract_language.py <codes.json> <out_root>
<codes.json>: {"course id": ["kaikki lang codes", …], …}. Writes
  <out_root>/wikt/<id>.tsv   entries (word, pos, glosses ' | ', form-of targets, example, romanisation)
  <out_root>/trans/<id>.tsv  rows from English entries' translation tables (word, English pos, "english (sense)", '', '', roman)
  <out_root>/forms/<id>.jsonl inflection tables {"w","pos","forms":[[form,[tags]]],"ipa"}
  <out_root>/ipa/<id>.jsonl   {"w","ipa":[[ipa,[tags]]],"audio":[…]}
Licence: CC BY-SA 4.0 / GFDL (English Wiktionary). Per-language caps keep the output bounded.
"""
import gzip, json, os, ssl, sys, urllib.request
from collections import defaultdict

CODES, ROOT = sys.argv[1], sys.argv[2]
URL = 'https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz'
SKIP_TAGS = {'obsolete', 'archaic'}
FORM_SKIP = {'table-tags', 'inflection-template', 'class', 'romanization', 'canonical'}
CAP = {'wikt': 400000, 'trans': 200000, 'forms': 20000, 'ipa': 30000}
cmap = json.load(open(CODES, encoding='utf-8'))
code_to = defaultdict(list)
for cid, codes in cmap.items():
    for c in codes: code_to[c].append(cid)
files, counts = {}, defaultdict(int)
for kind in CAP:
    os.makedirs(os.path.join(ROOT, kind), exist_ok=True)
    ext = '.jsonl' if kind in ('forms', 'ipa') else '.tsv'
    for cid in cmap: files[(kind, cid)] = open(os.path.join(ROOT, kind, cid + ext), 'w', encoding='utf-8')


def emit(kind, cid, line):
    if counts[(kind, cid)] >= CAP[kind]: return
    files[(kind, cid)].write(line); counts[(kind, cid)] += 1


def roman(e):
    for f in e.get('forms', []):
        if 'romanization' in f.get('tags', []) and f.get('form'): return f['form']
    return ''


req = urllib.request.Request(URL, headers={'User-Agent': 'LanguageForge-data-build/1.0 (open-source language app)'})
n = 0
with urllib.request.urlopen(req, context=ssl.create_default_context(), timeout=900) as r:
    for raw in gzip.GzipFile(fileobj=r):
        n += 1
        if n % 1000000 == 0: print(n, sum(counts.values()), flush=True)
        is_en = b'"lang_code": "en"' in raw
        if not is_en:
            i = raw.find(b'"lang_code": "')
            if i < 0: continue
            i += 14
            targets = code_to.get(raw[i: raw.find(b'"', i)].decode('utf-8', 'ignore'))
            if not targets: continue
        elif b'"translations"' not in raw: continue
        try: e = json.loads(raw)
        except ValueError: continue
        if is_en:
            if e.get('lang_code') != 'en': continue
            for t in e.get('translations', []):
                tg = code_to.get(t.get('code') or t.get('lang_code'))
                if not tg or not t.get('word'): continue
                sense = t.get('sense', '')
                head = e.get('word', '')
                if not head or head.startswith('-'): continue
                gl = f"{head} ({sense})" if sense else head
                line = '\t'.join(x.replace('\t', ' ').replace('\n', ' ') for x in [t['word'], e.get('pos', ''), gl, '', '', t.get('roman', '') or '']) + '\n'
                for cid in tg: emit('trans', cid, line)
            continue
        w, pos = e.get('word', ''), e.get('pos', '')
        if not w or pos in ('romanization', 'soft-redirect'): continue
        glosses, formof, example = [], [], ''
        for s in e.get('senses', []):
            if set(s.get('tags', [])) & SKIP_TAGS: continue
            g = (s.get('glosses') or [''])[-1].strip()
            if not g: continue
            for f in (s.get('form_of') or []) + (s.get('alt_of') or []):
                if f.get('word'): formof.append(f['word'])
            glosses.append(g)
            if not example:
                for x in s.get('examples', []):
                    en = x.get('english') or x.get('translation')
                    if en and x.get('text') and len(x['text']) < 80: example = f"{x['text']} ⟶ {en}"; break
        if glosses:
            row = [w, pos, ' | '.join(dict.fromkeys(glosses))[:600], ','.join(dict.fromkeys(formof))[:200], example, roman(e)]
            line = '\t'.join(x.replace('\t', ' ').replace('\n', ' ') for x in row) + '\n'
            for cid in targets: emit('wikt', cid, line)
        forms = [[f['form'], [t for t in f.get('tags', []) if t not in FORM_SKIP]] for f in e.get('forms', []) if f.get('form') and f.get('tags') and not (set(f['tags']) & FORM_SKIP)]
        ipa = [[s['ipa'], [t for t in s.get('tags', []) if t != 'IPA']] for s in e.get('sounds', []) if s.get('ipa')]
        audio = [s['audio'] for s in e.get('sounds', []) if s.get('audio')]
        if len(forms) >= 3:
            line = json.dumps({'w': w, 'pos': pos, 'forms': forms[:80], 'ipa': ipa[0][0] if ipa else ''}, ensure_ascii=False) + '\n'
            for cid in targets: emit('forms', cid, line)
        if ipa or audio:
            line = json.dumps({'w': w, 'ipa': ipa[:4], 'audio': audio[:2]}, ensure_ascii=False) + '\n'
            for cid in targets: emit('ipa', cid, line)
for f in files.values(): f.close()
print('done', n, dict((k, v) for k, v in counts.items() if v)[:0] if False else sum(counts.values()), flush=True)
