"""Cantonese “Sounds” data: Hong Kong/Guangzhou IPA and Jyutping for the most frequent core words (Wiktionary files
Cantonese under Chinese, so scripts/vocab/extract_ipa.py finds nothing for it).

    python -I scripts/vocab/ipa_yue.py      → data/pronunciation/yue.json (48 words, same shape as build_sounds.py)

One small request per word to kaikki.org. A word is used only when all its entries give one standard Cantonese reading, so a
learner never drills an ambiguous character; words the course marks as written Chinese are skipped.
"""
import json, re, subprocess, sys, time, urllib.parse, urllib.request
sys.stdout.reconfigure(encoding='utf-8')
UA = {'User-Agent': 'LanguageForge-data-build/1.0 (open-source language app)'}
rows = []
# the course's own taught words first (authored meanings), then its core words
js = "globalThis.localStorage={getItem:()=>null,setItem(){}};import('./js/data/courses/index.js').then(m=>console.log(JSON.stringify(m.COURSES.yue.vocab.filter(v=>!v.sentence&&['A1','A2'].includes(v.lvl)&&/^[㐀-鿿]{1,3}$/u.test(v.t)).map(v=>[v.t,v.g]))))"
taught = json.loads(subprocess.run(['node', '-e', js], capture_output=True, encoding='utf-8').stdout)
for r in taught + json.load(open('data/vocab/yue.json', encoding='utf-8'))['words'][:400]:
    w, g = r[0], r[1]
    if len(rows) >= 48: break
    if any(x['w'] == w for x in rows) or 'written' in g.lower() or re.search(r'surname|particle', g[:40], re.I): continue
    url = 'https://kaikki.org/dictionary/Chinese/meaning/' + urllib.parse.quote(f'{w[0]}/{w[:2]}/{w}.jsonl')
    try: entries = [json.loads(x) for x in urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read().decode().splitlines() if x]
    except Exception as e: print(w, e); continue
    time.sleep(0.3)
    jy, ipa = [], []
    for s in (s for e in entries for s in e.get('sounds', [])):
        t = s.get('tags', [])
        if 'Cantonese' not in t or 'Guangzhou' not in t: continue
        if 'Jyutping' in t and s.get('zh_pron') and s['zh_pron'] not in jy: jy.append(s['zh_pron'])
        if 'Sinological-IPA' in t and s.get('ipa') and s['ipa'] not in ipa: ipa.append(s['ipa'])
    if len(jy) != 1 or len(ipa) != 1 or re.search('[⁻,/ ]-|⁻', jy[0]): print('skip', w, jy, ipa); continue
    if any(x['ipa'][0][0] == ipa[0] for x in rows): continue   # homophones: the transcription must name one word
    rows.append({'w': w, 'g': g[:60], 'ipa': [[ipa[0], [f'Jyutping {jy[0]}']]], 'audio': []})
    print(w, jy[0], ipa[0], g[:50])
assert len(rows) == 48, len(rows)
units = [{'id': f's{k // 16 + 1}', 'level': 'A1' if k == 0 else 'A2', 'words': rows[k:k + 16]} for k in range(0, 48, 16)]
with open('data/pronunciation/yue.json', 'w', encoding='utf-8') as f:
    json.dump({'id': 'yue', 'source': 'IPA and Jyutping (Guangzhou, Hong Kong) from English Wiktionary (via kaikki.org / wiktextract), as recorded', 'license': 'CC BY-SA 4.0 and GFDL', 'units': units}, f, ensure_ascii=False, separators=(',', ':'))
