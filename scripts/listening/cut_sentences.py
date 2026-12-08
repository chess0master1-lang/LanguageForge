"""Find printed sentences in long lesson recordings and cut each one out at the pauses around it.

    <asr python> -I scripts/listening/cut_sentences.py <transcripts dir> <audio dir> <sentences.tsv> <out dir> [least match 0.8]

sentences.tsv: band, sentence as printed in the lesson, and optionally the track. Transcripts are word-timed JSON from faster-whisper
(track.mp3.json: segs[].w = [start, end, word, probability]); they only locate a sentence, the printed text is what learners see.
A match needs a pause (quiet for 0.15 s) on both sides. Every occurrence that qualifies is written as <n>_<k>.wav, best first, with
found.json; verify.py then listens to the cut clips again. Needs numpy and ffmpeg.
"""
import difflib, glob, json, os, re, subprocess, sys, unicodedata
import numpy as np
sys.stdout.reconfigure(encoding='utf-8')
tr, au, tsv, out = sys.argv[1:5]; least = float(sys.argv[5]) if len(sys.argv) > 5 else 0.8
R = 16000


def norm(s):
    s = unicodedata.normalize('NFD', s.lower()); return ''.join(c for c in s if c.isalnum())


def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768


want = [l.split('\t') for l in open(tsv, encoding='utf-8').read().split('\n') if l.strip()]
T = {}
for f in glob.glob(f'{tr}/*.json'):
    d = json.load(open(f, encoding='utf-8')); name = os.path.basename(f)[:-5]
    T[name] = [(w[0], w[1], norm(w[2]), w[3]) for s in d['segs'] for w in s['w'] if norm(w[2])]
QUIET = {}


def quiet(name):
    """Start and end of every stretch of at least 0.15 s below a level set between the track's noise floor and its speech."""
    if name not in QUIET:
        x = pcm(f'{au}/{name}'); h = R // 100; e = np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)); e = np.convolve(e, np.ones(3) / 3, 'same')
        lo, hi = np.percentile(e, 10), np.percentile(e, 90); q = e < max(lo * 2, lo + (hi - lo) * 0.08); runs, a = [], None
        for i, v in enumerate([*q, False]):
            if v and a is None: a = i
            elif not v and a is not None:
                if i - a >= 15: runs.append((a / 100, i / 100))
                a = None
        QUIET[name] = (x, [(0, 0.01), *runs, (len(x) / R, len(x) / R)])
    return QUIET[name]


os.makedirs(out, exist_ok=True); found = []
for n, row in enumerate(want, 1):
    band, text = row[0], row[1]; t = norm(text); hits = []
    for name, ws in T.items():
        if len(row) > 2 and row[2] and name.rsplit('.', 1)[0] != row[2]: continue
        k = len(text.split())
        for i in range(len(ws)):
            s = ''
            for j in range(i, min(len(ws), i + k + 4)):
                s += ws[j][2]
                if len(s) > len(t) * 1.35: break
                if len(s) < len(t) * 0.7: continue
                m = difflib.SequenceMatcher(None, s, t, False)
                if m.quick_ratio() >= least and m.ratio() >= least: hits.append((m.ratio(), name, ws[i][0], ws[j][1]))
    hits.sort(key=lambda h: -h[0]); kept = []
    for r, name, a, b in hits:
        if any(n2 == name and a < b2 and b > a2 for _, n2, a2, b2, *_ in kept): continue
        x, runs = quiet(name)
        mid = (a + b) / 2
        left = min((q for q in runs if q[1] < mid), key=lambda q: abs(q[1] - a)); right = min((q for q in runs if q[0] > mid), key=lambda q: abs(q[0] - b))
        if abs(left[1] - a) > 0.6 or abs(right[0] - b) > 0.6: continue
        A, B = max(left[0], left[1] - 0.15), min(right[1], right[0] + 0.2); kept.append((r, name, a, b, A, B))
        if len(kept) == 4: break
    for k, (r, name, a, b, A, B) in enumerate(kept, 1):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(R), '-ac', '1', '-i', '-', f'{out}/{n}_{k}.wav'], input=(quiet(name)[0][int(A * R):int(B * R)] * 32767).astype(np.int16).tobytes(), check=True)
    found.append(dict(n=n, band=band, text=text, hits=[[f'{n}_{k}', round(h[0], 2), h[1], round(h[4], 2), round(h[5], 2)] for k, h in enumerate(kept, 1)]))
json.dump(found, open(f'{out}/found.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(want), 'sentences', sum(bool(f['hits']) for f in found), 'found; not found:', *[f['text'] for f in found if not f['hits']], sep=' | ')
