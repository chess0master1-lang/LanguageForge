"""Check, transcribe and grade the hand-picked Commons recordings (picks.tsv), with faster-whisper (ASR_DEVICE=cuda for the graphics card).

    <venv python> scripts/speech/transcribe_picks.py <commons-cat dir> <work dir> <model dir> <ids…>   → <work>/<id>/<n>.json

Each file is fetched whole, turned into 16 kHz audio and kept only in the work directory; one shorter than listed is refused. The spoken language is
detected from the sound; a recording in another language is dropped later by build_speech.mjs.
"""
import json, os, re, subprocess, sys, time, urllib.parse, urllib.request
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.vad import get_speech_timestamps, VadOptions
cat, work, models, *ids = sys.argv[1:]
CODE = {'arb': 'ar', 'arz': 'ar', 'nb': 'no', 'yue': 'yue'}
META = {}


def archive(ref):   # "ia:<item>/<start of the file name>": public-domain course tapes on the Internet Archive
    item, start = ref[3:].split('/', 1)
    if item not in META: META[item] = json.load(urllib.request.urlopen(f'https://archive.org/metadata/{item}', timeout=60))
    f = next((f for f in META[item]['files'] if f['name'].startswith(start) and f['name'].lower().endswith('.mp3')), None)
    if f: return {'title': f['name'], 'sec': round(sum(float(v) * 60 ** k for k, v in enumerate(reversed(str(f.get('length') or 0).split(':'))))), 'url': f'https://archive.org/download/{item}/{urllib.parse.quote(f["name"])}', 'mime': 'audio/mpeg', 'lic': 'public domain', 'by': 'Foreign Service Institute (US Department of State)', 'page': f'https://archive.org/details/{item}'}


model = None
for cid in ids:
    files = json.load(open(f'{cat}/{cid}.json', encoding='utf-8')) if os.path.exists(f'{cat}/{cid}.json') else []; os.makedirs(f'{work}/{cid}', exist_ok=True)
    for line in open('scripts/speech/picks.tsv', encoding='utf-8'):
        q = line.rstrip('\n').split('\t')
        if q[0] != cid: continue
        x = archive(q[1]) if q[1].startswith('ia:') else next((f for f in files if f['title'][5:].startswith(q[1])), None)
        if not x: print(cid, 'not found', q[1], flush=True); continue
        name = re.sub(r'\W+', '_', q[1].split('/')[-1]); name = name[:50] if len(name) <= 50 or not q[1].startswith('ia:') else name[-50:]; out = f'{work}/{cid}/{name}.json'; wav = f'{work}/{cid}/{name}.wav'
        if os.path.exists(out): continue
        if not os.path.exists(wav):
            tmp, want = f'{work}/{cid}/download.tmp', min(1500, x['sec']) * 0.9
            for k in range(4):   # Commons limits how fast files may be fetched: one at a time, whole, and a long pause only when it says so
                time.sleep(30 if k == 0 else 600)
                r = subprocess.run(['curl', '-sSfL', '--max-time', '1800', '-A', 'LanguageForge-build/1.0 (educational; generic client)', '-o', tmp, x['url'].split('?')[0]], capture_output=True, text=True)
                if '429' not in r.stderr: break
            if r.returncode: print(cid, q[1], r.stderr[-160:], flush=True); continue
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-vn', '-t', '1500', '-ac', '1', '-ar', '16000', wav], capture_output=True); os.remove(tmp)
            if not os.path.exists(wav) or os.path.getsize(wav) / 32000 < want:
                print(cid, q[1], 'incomplete', flush=True)
                if os.path.exists(wav): os.remove(wav)
                continue
        model = model or WhisperModel('large-v3-turbo', device=os.environ.get('ASR_DEVICE', 'cpu'), compute_type='int8_float16' if os.environ.get('ASR_DEVICE') == 'cuda' else 'int8', cpu_threads=10, download_root=models, local_files_only=True)
        pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-f", "s16le", "-"], capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
        ia = q[1].startswith('ia:')   # course tapes open in English; the silence filter swallowed the first lines after it
        if ia:   # phrase by phrase, first five minutes: in one long pass the announcement cost the conversation its first half minute
            pcm = pcm[:300 * 16000]; clips = []
            for t in get_speech_timestamps(pcm, VadOptions(min_silence_duration_ms=500, speech_pad_ms=200)):
                f, e = t['start'] / 16000, t['end'] / 16000
                if clips and e - clips[-1][0] < 5: clips[-1][1] = e
                else: clips.append([f, e])
            segs, info = model.transcribe(pcm, language=CODE.get(cid, cid), beam_size=2, condition_on_previous_text=False, clip_timestamps=[v for c in clips for v in c])
        else: segs, info = model.transcribe(pcm, language=None, beam_size=2, vad_filter=True, condition_on_previous_text=False)
        rows = [[round(s.start, 1), round(s.end, 1), s.text.strip(), round(s.avg_logprob, 2)] for s in segs]
        json.dump({**x, 'kind': q[2], 'name': q[3], 'lang': info.language, 'p': round(info.language_probability, 3), 'want': CODE.get(cid, cid), 'segs': rows}, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
        words = sum(len(r[2].split()) for r in rows); talk = sum(r[1] - r[0] for r in rows)
        print(cid, q[3], info.language, round(info.language_probability, 2), 'words', words, 'speech', round(talk), 'of', x['sec'], 'wpm', round(words / max(talk, 1) * 60), flush=True)
