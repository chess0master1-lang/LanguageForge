"""Transcribe a lesson recording piece by piece, for tracks that switch language every few words (one long pass skips phrases):

    <asr python> -I scripts/listening/transcribe_pieces.py <lang> <models dir> <out dir> <tracks…>

Pieces are the stretches between pauses of 0.3 s. Output is the JSON cut_sentences.py reads, each piece as one "word".
"""
import json, os, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
lang, models, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); R = 16000
m = WhisperModel('large-v3', device='cuda', compute_type='int8_float16', download_root=models)
for f in sys.argv[4:]:
    p = f'{out}/{os.path.basename(f)}.json'
    if os.path.exists(p): continue
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
    h = R // 100; e = np.convolve(np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)), np.ones(3) / 3, 'same'); lo, hi = np.percentile(e, 10), np.percentile(e, 90)
    loud = np.flatnonzero(e >= max(lo * 2, lo + (hi - lo) * 0.08)); parts = [g for g in np.split(loud, np.flatnonzero(np.diff(loud) > 30) + 1) if len(g) > 15]; segs = []
    for g in parts:
        a, b = g[0] / 100, (g[-1] + 1) / 100
        if b - a > 25: continue
        y = np.concatenate([np.zeros(R // 4, np.float32), x[max(0, int((a - 0.05) * R)):int((b + 0.1) * R)], np.zeros(R // 2, np.float32)])
        t = ' '.join(s.text.strip() for s in m.transcribe(y, language=lang, condition_on_previous_text=False, without_timestamps=True, temperature=0, max_new_tokens=100)[0])
        segs.append(dict(s=a, e=b, t=t, w=[[a, b, t, 1]]))
    json.dump(dict(duration=len(x) / R, segs=segs), open(p, 'w', encoding='utf-8'), ensure_ascii=False); print(os.path.basename(f), len(segs), flush=True)
