"""Re-estimate the bands of existing dictation packs (data/packs/slr_*.json, cv_*.json) with scripts/listening/bands.py
(length + word frequency) and refresh their notes and index entries. Usage: python -I scripts/listening/reband.py [codes]
Rows keep their ids and audio; only the band field, the pack's band counts and the note change. The deterministic exam
reserve in js/data/packs.js is a sixth per band, so moving clips between bands moves some into or out of the reserve."""
import glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bands import Bander, BANDS

codes = sys.argv[1:] or [os.path.basename(p)[:-5] for p in glob.glob('data/packs/slr_*.json') + glob.glob('data/packs/cv_*.json')]
touched = {}
for code in codes:
    path = f'data/packs/{code}.json'
    p = json.load(open(path, encoding='utf-8'))
    cid = code.split('_', 1)[1]
    b = Bander(cid, chars=bool(p.get('charTokens')))
    b.calibrate([r[1] for r in p['s']])
    moved = 0
    for r in p['s']:
        nb = b.band(r[1])
        if nb != r[3]: moved += 1; r[3] = nb
    p['s'].sort(key=lambda r: BANDS.index(r[3]))
    p['bands'] = {x: sum(1 for r in p['s'] if r[3] == x) for x in BANDS}
    import re
    p['note'] = re.sub(r'(Bands are estimates from [^.]*\. |Bands are estimates from sentence length\. )', '', p['note'])
    p['note'] = p['note'].replace('The source has no English translations', f'Bands are estimates from {b.basis()}, not a CEFR measurement. The source has no English translations', 1)
    json.dump(p, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    touched.setdefault('dictation-index.json' if code.startswith('slr_') else 'commonvoice-index.json', {})[code] = p['bands']
    print(code, 'moved', moved, p['bands'], flush=True)
for idx_name, packs in touched.items():
    idx_path = f'data/packs/{idx_name}'
    if not os.path.exists(idx_path): continue
    idx = json.load(open(idx_path, encoding='utf-8'))
    for e in idx['packs']:
        if e['code'] in packs: e['bands'] = packs[e['code']]
    json.dump(idx, open(idx_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
