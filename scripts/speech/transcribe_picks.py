"""Check, transcribe and grade the hand-picked Commons recordings (picks.tsv), with faster-whisper (ASR_DEVICE=cuda for the graphics card).

    <venv python> scripts/speech/transcribe_picks.py <commons-cat dir> <work dir> <model dir> <ids…>   → <work>/<id>/<n>.json

Audio is streamed through ffmpeg into a temporary 16 kHz file and kept only in the work directory. The spoken language is
detected from the sound; a recording in another language is dropped later by build_speech.mjs.
"""
import json, os, re, subprocess, sys, time, urllib.parse, urllib.request
import numpy as np
from faster_whisper import WhisperModel
cat, work, models, *ids = sys.argv[1:]
CODE = {'arb': 'ar', 'arz': 'ar', 'nb': 'no', 'yue': 'yue'}
META = {}


def archive(ref):   # "ia:<item>/<start of the file name>": public-domain course tapes on the Internet Archive
    item, start = ref[3:].split('/', 1)
    if item not in META: META[item] = json.load(urllib.request.urlopen(f'https://archive.org/metadata/{item}', timeout=60))
    f = next((f for f in META[item]['files'] if f['name'].startswith(start) and f['name'].lower().endswith('.mp3')), None)
    if f: return {'title': f['name'], 'sec': round(float(f.get('length') or 0)), 'url': f'https://archive.org/download/{item}/{urllib.parse.quote(f["name"])}', 'mime': 'audio/mpeg', 'lic': 'public domain', 'by': 'Foreign Service Institute (US Department of State)', 'page': f'https://archive.org/details/{item}'}


model = None
for cid in ids:
    files = json.load(open(f'{cat}/{cid}.json', encoding='utf-8')); os.makedirs(f'{work}/{cid}', exist_ok=True)
    for line in open('scripts/speech/picks.tsv', encoding='utf-8'):
        q = line.rstrip('\n').split('\t')
        if q[0] != cid: continue
        x = archive(q[1]) if q[1].startswith('ia:') else next((f for f in files if f['title'][5:].startswith(q[1])), None)
        if not x: print(cid, 'not found', q[1], flush=True); continue
        name = re.sub(r'\W+', '_', q[1].split('/')[-1])[:50]; out = f'{work}/{cid}/{name}.json'; wav = f'{work}/{cid}/{name}.wav'
        if os.path.exists(out): continue
        if not os.path.exists(wav):
            for k in range(4):   # Commons limits how fast files may be fetched: one at a time, and a long pause when it says so
                time.sleep(30 if k == 0 else 600)
                r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-user_agent', 'LanguageForge-build/1.0 (educational; generic client)', '-i', x['url'].split('?')[0], '-vn', '-t', '1500', '-ac', '1', '-ar', '16000', wav], capture_output=True, text=True)
                if '429' not in r.stderr: break
            if r.returncode: print(cid, q[1], r.stderr[-160:], flush=True); continue
        model = model or WhisperModel('large-v3-turbo', device=os.environ.get('ASR_DEVICE', 'cpu'), compute_type='int8_float16' if os.environ.get('ASR_DEVICE') == 'cuda' else 'int8', cpu_threads=10, download_root=models, local_files_only=True)
        pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-f", "s16le", "-"], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
        segs, info = model.transcribe(pcm, language=None, beam_size=2, vad_filter=True, condition_on_previous_text=False)
        rows = [[round(s.start, 1), round(s.end, 1), s.text.strip(), round(s.avg_logprob, 2)] for s in segs]
        json.dump({**x, 'kind': q[2], 'name': q[3], 'lang': info.language, 'p': round(info.language_probability, 3), 'want': CODE.get(cid, cid), 'segs': rows}, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
        words = sum(len(r[2].split()) for r in rows); talk = sum(r[1] - r[0] for r in rows)
        print(cid, q[3], info.language, round(info.language_probability, 2), 'words', words, 'speech', round(talk), 'of', x['sec'], 'wpm', round(words / max(talk, 1) * 60), flush=True)
