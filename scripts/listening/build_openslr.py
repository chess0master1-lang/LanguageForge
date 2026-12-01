"""Dictation packs (native read speech + transcript, no English) from Google's crowdsourced OpenSLR TTS corpora.

Usage:  python -I scripts/listening/build_openslr.py [course_id ...]

Sources (all CC BY-SA 4.0, openslr.org): SLR32 Sesotho / Setswana, SLR30 Sinhala, SLR44 Sundanese, SLR76 Basque.
These corpora have native-speaker recordings with transcripts but no English translations, so the packs are listening
(dictation) practice only: the app never shows a translation for them (js/core/exercises.js treats rows without English
as dictation-only and keeps them out of translation, speaking-prompt and placement pools).

tar.gz archives are streamed and abandoned once enough clips are found; zip archives are read with HTTP range requests,
so only the central directory and the chosen files are downloaded. Clips: 4–20 words, ≤ 15 s, spread across speakers,
converted with ffmpeg to 16 kHz mono 24 kbit/s MP3. Bands by sentence length (estimate).
Output: data/packs/slr_<id>.json, data/audio/openslr/<id>/<n>.mp3, data/packs/dictation-index.json.
"""
import io, json, os, re, ssl, subprocess, sys, tarfile, tempfile, urllib.request, zipfile
from collections import defaultdict

MIRROR = 'https://openslr.trmal.net/resources/'
SOURCES = {  # course id -> (resource, files, name, bcp47, script, dir)
    'st': ('SLR32', ['32/st_za.tar.gz'], 'Sesotho', 'st', 'Latn', 'ltr'),
    'tn': ('SLR32', ['32/tn_za.tar.gz'], 'Setswana', 'tn', 'Latn', 'ltr'),
    'si': ('SLR30', ['30/si_lk.tar.gz'], 'Sinhala', 'si', 'Sinh', 'ltr'),   # transcripts in 30/si_lk.lines.txt (see INDEX)
    'su': ('SLR44', ['44/su_id_female.zip', '44/su_id_male.zip'], 'Sundanese', 'su', 'Latn', 'ltr'),
    'eu': ('SLR76', ['76/eu_es_female.zip', '76/eu_es_male.zip'], 'Basque', 'eu', 'Latn', 'ltr'),
}
N = 60
INDEX = {'si': '30/si_lk.lines.txt'}   # transcripts published next to the archive (Festival format)
FLORES = {'st': 'flo_sot', 'tn': 'flo_tsn', 'si': 'flo_sin', 'su': 'flo_sun', 'eu': 'flo_eus'}   # for the language check
UA = {'User-Agent': 'LanguageForge-data-build/1.0 (open-source language-learning app)'}
CTX = ssl.create_default_context()
BASE = 980_000_000
WORD = re.compile(r'\w+', re.UNICODE)


class HttpFile(io.RawIOBase):
    """Seekable read-only file over HTTP range requests (enough for zipfile)."""
    def __init__(self, url):
        self.url, self.pos = url, 0
        r = urllib.request.urlopen(urllib.request.Request(url, method='HEAD', headers=UA), context=CTX, timeout=120)
        self.size = int(r.headers['Content-Length'])
    def seekable(self): return True
    def readable(self): return True
    def tell(self): return self.pos
    def seek(self, off, whence=0):
        self.pos = off if whence == 0 else self.pos + off if whence == 1 else self.size + off
        return self.pos
    def read(self, n=-1):
        if n is None or n < 0: n = self.size - self.pos
        if n == 0 or self.pos >= self.size: return b''
        end = min(self.size, self.pos + n) - 1
        req = urllib.request.Request(self.url, headers={**UA, 'Range': f'bytes={self.pos}-{end}'})
        data = urllib.request.urlopen(req, context=CTX, timeout=300).read()
        self.pos += len(data)
        return data
    def readinto(self, b):
        d = self.read(len(b)); b[:len(d)] = d; return len(d)


def parse_index(text):
    out = {}
    for fid, t in re.findall(r'^\( (\S+) "(.*)" \)\s*$', text, re.M):   # Festival: ( id " text " )
        out[fid] = t.strip()
    if out: return out
    for line in text.splitlines():
        parts = [p.strip() for p in line.split('\t') if p.strip()]
        if len(parts) >= 2: out[parts[0]] = parts[-1]
    return out


LANG = {}


def load_lang(cid):
    """Word sets for the language check: the course's FLORES sentences and their English side."""
    p = json.load(open(f'data/packs/{FLORES[cid]}.json', encoding='utf-8'))
    tl = {w.lower() for r in p['s'] for w in WORD.findall(r[1])}
    en = {w.lower() for r in p['s'] for w in WORD.findall(' '.join(r[2]))}
    LANG['tl'], LANG['en'] = tl - en, en - tl


def good(text):
    toks = [w.lower() for w in WORD.findall(text)]
    if not 4 <= len(toks) <= 20: return False
    if LANG:   # some corpora mix in English prompts: keep a sentence only if it reads as the language, not English
        tl = sum(w in LANG['tl'] for w in toks) / len(toks); en = sum(w in LANG['en'] for w in toks) / len(toks)
        if en >= 0.3 or tl < en: return False
    return True


def speaker_of(fid):
    p = fid.split('_')
    return p[1] if len(p) > 2 else fid


def spread(cands):
    """Round-robin across speakers so the pack is not one voice."""
    by = defaultdict(list)
    for fid in sorted(cands): by[speaker_of(fid)].append(fid)
    out, lists = [], list(by.values())
    while lists and len(out) < N * 2:
        for l in lists:
            if l: out.append(l.pop(0))
        lists = [l for l in lists if l]
    return out


def from_tar(url, index=None):
    """Stream a tar.gz: keep wav bytes until the transcript index shows up, then stop once enough are chosen."""
    wavs = {}
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), context=CTX, timeout=300)
    with tarfile.open(fileobj=r, mode='r|gz') as tf:
        for m in tf:
            if not m.isfile(): continue
            base = os.path.basename(m.name)
            if base == 'line_index.tsv':
                index = parse_index(tf.extractfile(m).read().decode('utf-8'))
            elif base.endswith('.wav') and len(wavs) < 4000:
                wavs[base[:-4]] = tf.extractfile(m).read()
            if index:
                usable = [f for f in wavs if f in index and good(index[f])]
                if len(usable) >= N * 3 or (len(wavs) >= 4000 and usable): break
    if not index: raise RuntimeError(f'no line_index.tsv in {url}')
    return index, wavs


def from_zip(url, need):
    zf = zipfile.ZipFile(HttpFile(url))
    names = zf.namelist()
    idx_name = next(n for n in names if n.endswith('line_index.tsv'))
    index = parse_index(zf.read(idx_name).decode('utf-8'))
    wav_of = {os.path.basename(n)[:-4]: n for n in names if n.endswith('.wav')}
    chosen = spread([f for f in index if f in wav_of and good(index[f])])[:need]
    return index, {f: zf.read(wav_of[f]) for f in chosen}


def convert(data, dest):
    with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
        f.write(data); src = f.name
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-t', '15', '-ac', '1', '-ar', '16000', '-b:a', '24k', dest], capture_output=True)
    dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
    os.unlink(src)
    return r.returncode == 0 and dur and float(dur) <= 15


def band(text):
    n = len(WORD.findall(text))
    return 'A2' if n <= 6 else 'B1' if n <= 10 else 'B2' if n <= 14 else 'C1'


def build(cid):
    res, files, name, bcp47, script, direction = SOURCES[cid]
    index, wavs = {}, {}
    LANG.clear()
    if cid in FLORES: load_lang(cid)
    pre = None
    if cid in INDEX:
        pre = parse_index(urllib.request.urlopen(urllib.request.Request(MIRROR + INDEX[cid], headers=UA), context=CTX, timeout=120).read().decode('utf-8'))
    for f in files:
        url = MIRROR + f
        if f.endswith('.zip'):
            i, w = from_zip(url, (N * 2) // len(files))
        else:
            i, w = from_tar(url, pre)
        index.update(i); wavs.update(w)
    chosen = spread([f for f in wavs if f in index and good(index[f])])
    out_dir = f'data/audio/openslr/{cid}'
    os.makedirs(out_dir, exist_ok=True)
    src = f'OpenSLR {res} (Google crowdsourced {name} speech) · CC BY-SA 4.0'
    rows = []
    for fid in chosen:
        if len(rows) >= N: break
        path = f'{out_dir}/{len(rows)}.mp3'
        if not convert(wavs[fid], path): continue
        text = index[fid]
        rows.append([BASE + len(rows), text, [], band(text), [path, f'speaker {speaker_of(fid)}', 'CC BY-SA 4.0', f'OpenSLR {res}'], [], None, f'{fid} · {src}'])
    rows.sort(key=lambda r: ['A2', 'B1', 'B2', 'C1'].index(r[3]))
    bands = {b: sum(1 for r in rows if r[3] == b) for b in ['A1', 'A2', 'B1', 'B2', 'C1']}
    pack = {'code': f'slr_{cid}', 'name': name, 'script': script, 'dir': direction, 'charTokens': False, 'bcp47': bcp47,
            'totalPairs': len(rows), 'audioCount': len(rows), 'bands': bands, 'source': f'OpenSLR {res} — Google crowdsourced {name} speech corpus',
            'license': 'CC BY-SA 4.0', 'part': 'Dictation',
            'note': f'{len(rows)} native-speaker recordings with transcripts (OpenSLR {res}, CC BY-SA 4.0). The source has no English translations, so these are listen-and-write exercises only.',
            's': rows, 'words': []}
    with open(f'data/packs/slr_{cid}.json', 'w', encoding='utf-8') as f:
        json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
    idx_path = 'data/packs/dictation-index.json'
    idx = json.load(open(idx_path, encoding='utf-8')) if os.path.exists(idx_path) else {'source': 'OpenSLR crowdsourced speech corpora (Google), CC BY-SA 4.0', 'packs': []}
    idx['packs'] = [p for p in idx['packs'] if p['code'] != pack['code']] + [
        {'code': pack['code'], 'id': cid, 'name': name, 'script': script, 'dir': direction, 'bcp47': bcp47, 'n': len(rows), 'bands': bands, 'audio': len(rows)}]
    with open(idx_path, 'w', encoding='utf-8') as f:
        json.dump(idx, f, ensure_ascii=False, indent=0)
    print(cid, len(rows), bands, flush=True)


if __name__ == '__main__':
    for cid in sys.argv[1:] or list(SOURCES):
        try:
            build(cid)
        except Exception as e:
            print(cid, 'FAILED', repr(e), flush=True)
