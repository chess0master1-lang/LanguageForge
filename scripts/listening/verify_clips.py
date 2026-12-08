"""Listen to cut clips again with faster-whisper and keep, per sentence, the clip that matches its text best.

    <asr python> -I scripts/listening/verify_clips.py <lang> <dir with found.json> <models dir>

Writes checked.json: n, band, text, clip, what was heard, match, seconds, dB between speech and the quiet edges. Read it before picking:
the recogniser can normalise a wrong ending, so a clip is accepted only when text, match and length all look right.
"""
import difflib, json, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding='utf-8')
lang, d, models = sys.argv[1:4]; m = WhisperModel('large-v3', device='cuda', compute_type='int8_float16', download_root=models)
norm = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
res = []
for f in json.load(open(f'{d}/found.json', encoding='utf-8')):
    best = None
    for clip, r, track, a, b in f['hits']:
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{d}/{clip}.wav', '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
        heard = ' '.join(s.text.strip() for s in m.transcribe(np.concatenate([np.zeros(4800, np.float32), x, np.zeros(8000, np.float32)]), language=lang, condition_on_previous_text=False, beam_size=5)[0])
        q = difflib.SequenceMatcher(None, norm(heard), norm(f['text']), False).ratio()
        h = 160; e = np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)) + 1e-6; db = 20 * np.log10(np.percentile(e, 90) / np.percentile(e, 5))
        c = dict(n=f['n'], band=f['band'], text=f['text'], clip=clip, heard=heard, match=round(q, 2), sec=round(len(x) / 16000, 1), db=round(float(db)), track=track, at=a)
        if best is None or (c['match'], c['db']) > (best['match'], best['db']): best = c
        if q >= 0.99: break
    if best: res.append(best); print(best['n'], best['band'], best['match'], best['sec'], best['db'], best['text'], '' if best['match'] >= 0.99 else '← ' + best['heard'], sep=' · ', flush=True)
json.dump(res, open(f'{d}/checked.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
