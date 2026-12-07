"""Add C1 clips to an existing FLEURS pack without changing the rows it has:

    python -I scripts/listening/more_fleurs.py <clips> <course ids...>

New clips come from the same test split and must be at least as long as the pack's shortest C1 sentence (the pack's own estimate).
"""
import json, os, subprocess, sys, tarfile, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_fleurs as F   # noqa: E402
n, ids = int(sys.argv[1]), sys.argv[2:]
english = {}
for split in ('test', 'dev', 'train'):
    for r in F.tsv('en_us', split): english.setdefault(r[0], r[2])
for cid in ids:
    cfg = next(k for k, v in F.CONFIGS.items() if v == cid)
    p = f'data/packs/lis_{cid}.json'; pack = json.load(open(p, encoding='utf-8')); rows = pack['s']
    have = {r[0] - 970000000 for r in rows}; floor = min(len(r[1]) for r in rows if r[3] == 'C1')
    meta, new = {r[1]: r for r in F.tsv(cfg, 'test')}, []
    with urllib.request.urlopen(f'{F.BASE}{cfg}/audio/test.tar.gz', timeout=300) as r, tarfile.open(fileobj=r, mode='r|gz') as tar:
        for m in tar:
            if len(new) >= n: break
            info = meta.get(os.path.basename(m.name))
            if not m.isfile() or not info or int(info[0]) in have or info[0] not in english or len(info[2].strip()) < floor: continue
            if len(info) > 5 and info[5].isdigit() and int(info[5]) / 16000 > 20: continue
            path = f'data/audio/fleurs/{cid}/{info[0]}.mp3'
            if subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'pipe:0', '-ac', '1', '-ar', '16000', '-b:a', '20k', path], input=tar.extractfile(m).read()).returncode: continue
            have.add(int(info[0]))
            new.append([970000000 + int(info[0]), info[2].strip(), [english[info[0]]], 'C1', [path, 'FLEURS reader', 'CC BY 4.0'], [], None, f'FLEURS (Google) · CC BY 4.0 · FLORES sentence {info[0]}'])
    rows += new; k = len(rows)
    pack['bands'] = {b: sum(r[3] == b for r in rows) for b in ('A1', 'A2', 'B1', 'B2', 'C1')}
    pack['totalPairs'] = pack['audioCount'] = k; pack['note'] = f'{k} recordings' + pack['note'].split(' recordings', 1)[1]
    json.dump(pack, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    ip = 'data/packs/listen-index.json'; idx = json.load(open(ip, encoding='utf-8'))
    for x in idx['packs']:
        if x['id'] == cid: x.update(n=k, audio=k, bands=pack['bands'])
    json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(cid, '+', len(new), pack['bands'])
