"""Fetch the recordings of chosen FLEURS sentences (CC BY 4.0), every reader of each:

    python -I scripts/listening/fetch_fleurs.py <out dir> <course id>=<sentence id,sentence id…> …

Downloads the split archives (resuming after a dropped connection), keeps only the wanted clips and deletes the archive: <out>/<course>/<sentence id>_<reader number>.wav. build_studio.py
uses them for B1 clips chosen by reading each sentence, where a course's pack lis_<id> and its recorded passages do not have it.
"""
import os, subprocess, sys, tarfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_fleurs as F   # noqa: E402
out = sys.argv[1]
for a in sys.argv[2:]:
    cid, ids = a.split('='); ids = set(ids.split(',')); cfg = next(k for k, v in F.CONFIGS.items() if v == cid)
    os.makedirs(f'{out}/{cid}', exist_ok=True); n = {}
    for split in ('test', 'dev', 'train'):
        want = {r[1]: r[0] for r in F.tsv(cfg, split) if r[0] in ids}; left = len(want)
        if not want: continue
        tmp = f'{out}/{cid}-{split}.tar.gz'; url = f'{F.BASE}{cfg}/audio/{split}.tar.gz'
        if not any(subprocess.run(['curl', '-sfL', '--retry', '5', '-C', '-', '-o', tmp, url]).returncode == 0 for _ in range(20)): raise SystemExit(f'download failed: {url}')
        with tarfile.open(tmp, mode='r|gz') as tar:
            for m in tar:
                i = want.get(os.path.basename(m.name))
                if not i or not m.isfile(): continue
                n[i] = n.get(i, 0) + 1; left -= 1
                with open(f'{out}/{cid}/{i}_{n[i]}.wav', 'wb') as h: h.write(tar.extractfile(m).read())
                if not left: break
        os.remove(tmp)
    print(cid, len(n), 'sentences', sum(n.values()), 'clips', 'missing', sorted(ids - set(n)), flush=True)
