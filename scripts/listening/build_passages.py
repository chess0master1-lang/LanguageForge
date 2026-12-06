"""Recorded listening passages: Belebele comprehension passages read aloud sentence by sentence in FLEURS.

    python -I scripts/listening/build_passages.py <course-ids,comma|all> [B1=6] [B2=12] [C1=12]

Belebele (Meta AI, CC BY-SA 4.0) passages are made of FLORES-200 sentences, and FLEURS (Google, CC BY 4.0) has native
speakers reading those same sentences. A passage whose every sentence has a FLEURS recording becomes a listening
passage: the recordings are joined in passage order with a short pause and the passage's human-written Belebele
questions are asked about what was heard (js/core/exercises.js mcqComprehension). Passages are taken from the END of
each level's list, so the reading units cut from the start of the list keep their numbers and contents
(js/data/packs.js). Nothing is downloaded to disk except the clips used: the FLEURS archives are streamed and read as
data. Output: data/audio/fleurs-pass/<course>/<passage>.mp3 and data/belebele-audio/<course>.json.
"""
import io, json, os, re, subprocess, sys, tarfile, unicodedata, urllib.request

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_fleurs import BASE, CONFIGS   # noqa: E402

PAUSE = 0.6   # seconds of silence between sentences
SR = 16000


def norm(s):
    """Letters, marks and digits only: FLEURS and Belebele differ in spacing and punctuation (Thai, Chinese, Burmese)."""
    return ''.join(c for c in unicodedata.normalize('NFKC', s).lower() if unicodedata.category(c)[0] in 'LMN')


def tsv(cfg, split):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(f'{BASE}{cfg}/{split}.tsv', timeout=120) as r:
                return [line.split('\t') for line in r.read().decode('utf-8').splitlines() if line]
        except Exception as e:
            print('  tsv retry', cfg, split, e, flush=True)
    return []


def plan(cid, cfg, want):
    """Choose passages (from the end of each level) whose sentences are all recorded; return passage plans and needed files."""
    rec = {}   # normalised sentence -> list of (split, file name, gender)
    for split in ('test', 'dev', 'train'):
        for c in tsv(cfg, split):
            if len(c) > 2: rec.setdefault(norm(c[2]), []).append((split, c[1], c[6] if len(c) > 6 else ''))
    b = json.load(open(f'data/belebele/{cid}.json', encoding='utf-8'))
    chosen = []
    for level, k in want.items():
        ps = [p for p in b['passages'] if p['level'] == level]
        got = 0
        for p in reversed(ps):
            if got >= k: break
            t = norm(p['text'])
            hits = sorted(((t.find(s), s) for s in rec if len(s) > 5 and s in t), key=lambda x: x[0])
            # sentences in passage order, non-overlapping, covering the passage
            seq, end = [], 0
            for pos, s in hits:
                if pos >= end: seq.append(s); end = pos + len(s)
            if sum(len(s) for s in seq) < 0.97 * len(t): continue
            # one reader per sentence; prefer one gender throughout so the passage sounds like one voice where possible
            genders = [g for s in seq for (_, _, g) in rec[s]]
            g0 = max(set(genders), key=genders.count) if genders else ''
            files = []
            for s in seq:
                opts = sorted(rec[s], key=lambda r: (r[2] != g0, r[0] != 'test', r[0] != 'dev'))
                files.append(opts[0][:2])
            chosen.append({'id': p['id'], 'level': level, 'files': files, 'n': len(seq)})
            got += 1
    return chosen


def build(cid, cfg, want):
    chosen = plan(cid, cfg, want)
    if not chosen: print(cid, 'no fully recorded passages', flush=True); return None
    need = {}
    for c in chosen:
        for split, name in c['files']: need.setdefault(split, set()).add(name)
    pcm = {}
    for split, names in need.items():
        left = set(names)
        for attempt in range(3):
            if not left: break
            try:
                with urllib.request.urlopen(f'{BASE}{cfg}/audio/{split}.tar.gz', timeout=300) as r, tarfile.open(fileobj=r, mode='r|gz') as tar:
                    for m in tar:
                        if not left: break
                        name = os.path.basename(m.name)
                        if not m.isfile() or name not in left: continue
                        wav = tar.extractfile(m).read()
                        p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', str(SR), '-f', 's16le', 'pipe:1'], input=wav, capture_output=True)
                        if p.returncode == 0 and p.stdout: pcm[name] = p.stdout; left.discard(name)
            except Exception as e:
                print('  archive retry', cfg, split, e, flush=True)
        print(f'  {cid} {split}: {len(names) - len(left)}/{len(names)} clips', flush=True)
    outdir = os.path.join('data', 'audio', 'fleurs-pass', cid); os.makedirs(outdir, exist_ok=True)
    silence = b'\x00\x00' * int(SR * PAUSE)
    out = {}
    for c in chosen:
        if not all(name in pcm for _, name in c['files']): continue
        raw = silence.join(pcm[name] for _, name in c['files'])
        path = os.path.join(outdir, c['id'] + '.mp3')
        p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', '-b:a', '24k', path], input=raw)
        if p.returncode != 0: continue
        out[c['id']] = {'audio': path.replace(os.sep, '/'), 'secs': round(len(raw) / 2 / SR, 1), 'sentences': c['n'], 'level': c['level']}
    if not out: return None
    data = {'id': cid, 'fleurs': cfg, 'source': 'FLEURS (Google, 2022) recordings of the FLORES-200 sentences of Belebele (Meta AI, 2023) passages, joined in passage order',
            'license': 'Audio CC BY 4.0 (FLEURS); passages and questions CC BY-SA 4.0 (Belebele)', 'n': len(out), 'passages': out}
    os.makedirs('data/belebele-audio', exist_ok=True)
    with open(f'data/belebele-audio/{cid}.json', 'w', encoding='utf-8') as f: json.dump(data, f, ensure_ascii=False, indent=1)
    levels = {L: sum(v['level'] == L for v in out.values()) for L in want}
    print(cid, len(out), 'passages', levels, flush=True)
    return out


def main():
    ids = sys.argv[1] if len(sys.argv) > 1 else 'all'
    nums = [int(x) for x in sys.argv[2:5]] + [6, 12, 12][len(sys.argv[2:5]):]
    want = dict(zip(('B1', 'B2', 'C1'), nums))
    by_course = {cid: cfg for cfg, cid in CONFIGS.items()}
    todo = sorted(by_course) if ids == 'all' else ids.split(',')
    for cid in todo:
        cfg = by_course.get(cid)
        if not cfg or not os.path.exists(f'data/belebele/{cid}.json'): print('skip', cid, flush=True); continue
        try: build(cid, cfg, want)
        except Exception as e: print('error', cid, e, flush=True)


if __name__ == '__main__':
    main()
