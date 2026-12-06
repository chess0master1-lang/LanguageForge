"""Apply the clip rules of build_openslr.usable_clip to the shipped OpenSLR packs without downloading anything again.

    python -I scripts/listening/regrade.py      then: node scripts/listening/reindex.mjs
Clips that fail are dropped from the pack; bands are otherwise unchanged.
"""
import glob, json, os, sys
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402

for f in sorted(glob.glob('data/packs/slr_*.json')):
    p = json.load(open(f, encoding='utf-8')); cid = os.path.basename(f)[4:-5]
    B.CID[0] = cid; B.BANDER[0] = B.Bander(cid, chars=cid in B.CHARS)
    rows = [r for r in p['s'] if B.usable_clip(r[1], r[3])]
    if len(rows) == len(p['s']): continue
    dropped, p['s'] = len(p['s']) - len(rows), rows
    p['totalPairs'] = p['audioCount'] = len(rows); p['bands'] = {b: sum(r[3] == b for r in rows) for b in B.BANDS}
    p['note'] = p['note'].replace(p['note'].split(' ')[0], str(len(rows)), 1)
    with open(f, 'w', encoding='utf-8') as h: json.dump(p, h, ensure_ascii=False, separators=(',', ':'))
    print(cid, 'dropped', dropped, p['bands'])
