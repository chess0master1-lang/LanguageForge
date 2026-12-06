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
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bands import BANDS, Bander, tokens

HOSTS = ['https://openslr.trmal.net/resources/', 'https://www.openslr.org/resources/']   # same files; the retry loop alternates
MIRROR = HOSTS[0]
SOURCES = {  # course id -> (resource, files, name, bcp47, script, dir)
    'st': ('SLR32', ['32/st_za.tar.gz'], 'Sesotho', 'st', 'Latn', 'ltr'),
    'tn': ('SLR32', ['32/tn_za.tar.gz'], 'Setswana', 'tn', 'Latn', 'ltr'),
    'si': ('SLR30', ['30/si_lk.tar.gz'], 'Sinhala', 'si', 'Sinh', 'ltr'),   # transcripts in 30/si_lk.lines.txt (see INDEX)
    'su': ('SLR44', ['44/su_id_female.zip', '44/su_id_male.zip'], 'Sundanese', 'su', 'Latn', 'ltr'),
    'eu': ('SLR76', ['76/eu_es_female.zip', '76/eu_es_male.zip'], 'Basque', 'eu', 'Latn', 'ltr'),
    # verified on openslr.org on 4 Dec 2026: all "High quality TTS" / "Crowdsourced high-quality" sets, CC BY-SA 4.0
    'af': ('SLR32', ['32/af_za.tar.gz'], 'Afrikaans', 'af', 'Latn', 'ltr'),
    'xh': ('SLR32', ['32/xh_za.tar.gz'], 'isiXhosa', 'xh', 'Latn', 'ltr'),
    'bn': ('SLR37', ['37/bn_bd.zip', '37/bn_in.zip'], 'Bengali', 'bn', 'Beng', 'ltr'),
    'jv': ('SLR41', ['41/jv_id_female.zip', '41/jv_id_male.zip'], 'Javanese', 'jv', 'Latn', 'ltr'),
    'km': ('SLR42', ['42/km_kh_male.zip'], 'Khmer', 'km', 'Khmr', 'ltr'),
    'ne': ('SLR43', ['43/ne_np_female.zip'], 'Nepali', 'ne', 'Deva', 'ltr'),   # not SLR54: its prompts are two- to four-word clippings, not sentences (6 Dec 2026)
    'gl': ('SLR77', ['77/gl_es_female.zip', '77/gl_es_male.zip'], 'Galician', 'gl', 'Latn', 'ltr'),
    'ml': ('SLR63', ['63/ml_in_female.zip', '63/ml_in_male.zip'], 'Malayalam', 'ml', 'Mlym', 'ltr'),
    'ta': ('SLR65', ['65/ta_in_female.zip', '65/ta_in_male.zip'], 'Tamil', 'ta', 'Taml', 'ltr'),
    'te': ('SLR66', ['66/te_in_female.zip', '66/te_in_male.zip'], 'Telugu', 'te', 'Telu', 'ltr'),
    'gu': ('SLR78', ['78/gu_in_female.zip', '78/gu_in_male.zip'], 'Gujarati', 'gu', 'Gujr', 'ltr'),
    'kn': ('SLR79', ['79/kn_in_female.zip', '79/kn_in_male.zip'], 'Kannada', 'kn', 'Knda', 'ltr'),
    'my': ('SLR80', ['80/my_mm_female.zip'], 'Burmese', 'my', 'Mymr', 'ltr'),
    'yo': ('SLR86', ['86/yo_ng_female.zip', '86/yo_ng_male.zip'], 'Yoruba', 'yo', 'Latn', 'ltr'),
    # SLR40 Zeroth-Korean: read speech with LibriSpeech-style transcripts (*.trans.txt) and FLAC audio; CC BY 4.0
    # (licence verified on openslr.org/40 on 6 Dec 2026). The 10 GB archive is streamed; only chosen clips are kept.
    'ko': ('SLR40', ['40/zeroth_korean.tar.gz'], 'Korean', 'ko', 'Hang', 'ltr'),
    # SLR160 Armenian Speech Crowdsourcing Data (Toloka recordings of Yerevan City Magazine texts), CC BY 4.0, verified
    # on openslr.org/160 on 6 Dec 2026; transcripts in pitched.jsonl ({"text", "audio_filepath"}) ahead of the audio.
    # SLR18 THCHS-30 (Tsinghua), Apache License 2.0, verified on openslr.org/18 on 6 Dec 2026: read Mandarin with
    # <id>.wav.trn transcripts (line 1: word-segmented characters). Lengths are counted in characters.
    'zh': ('SLR18', ['18/data_thchs30.tgz'], 'Chinese (Mandarin)', 'zh', 'Hans', 'ltr'),
    'hy': ('SLR160', ['160/armenian_speech_crowdsourcing_data.tar.gz'], 'Armenian', 'hy', 'Armn', 'ltr'),
}
LICENSE = {'ko': 'CC BY 4.0', 'hy': 'CC BY 4.0', 'zh': 'Apache-2.0'}   # default CC BY-SA 4.0 (Google crowdsourced sets)
DESCR = {'zh': 'THCHS-30 read Mandarin speech (Tsinghua University)', 'ko': 'Zeroth-Korean read-speech', 'hy': 'Armenian Speech Crowdsourcing Data: recordings of Yerevan City Magazine texts'}
ORIGIN = {}   # publisher shown in the attribution (default OpenSLR); set by the builders for other archives
READER = {'hy': 'crowdsourced native speaker'}   # corpora without speaker ids   # default: Google crowdsourced <name> speech
N = 150   # clips per language; chosen by estimated band (TARGET) so that A1–B1 examinations get their reserved sixth
TARGET = {'A1': 40, 'A2': 40, 'B1': 40, 'B2': 15, 'C1': 15}
CHARS = {'my', 'km', 'zh'}   # scripts without spaces between words: lengths counted in letters
# transcripts published next to the archive (Festival format, or one line_index tsv per speaker set)
FILE_INDEX = {'54/asr_nepali_0.zip': '54/utt_spk_text.tsv', '54/asr_nepali_1.zip': '54/utt_spk_text.tsv'}   # transcripts kept outside an archive
INDEX = {'si': ['30/si_lk.lines.txt'],
         'gl': ['77/line_index_female.tsv', '77/line_index_male.tsv'], 'ml': ['63/line_index_female.tsv', '63/line_index_male.tsv'],
         'ta': ['65/line_index_female.tsv', '65/line_index_male.tsv'], 'te': ['66/line_index_female.tsv', '66/line_index_male.tsv'],
         'gu': ['78/line_index_female.tsv', '78/line_index_male.tsv'], 'kn': ['79/line_index_female.tsv', '79/line_index_male.tsv'],
         'my': ['80/line_index_female.tsv'], 'yo': ['86/line_index_female.tsv', '86/line_index_male.tsv']}
FLORES = {'st': 'flo_sot', 'tn': 'flo_tsn', 'si': 'flo_sin', 'su': 'flo_sun', 'eu': 'flo_eus', 'af': 'flo_afr', 'xh': 'flo_xho', 'bn': 'flo_ben',
          'jv': 'flo_jav', 'km': 'flo_khm', 'ne': 'flo_npi', 'gl': 'flo_glg', 'ml': 'flo_mal', 'ta': 'flo_tam', 'te': 'flo_tel', 'gu': 'flo_guj',
          'kn': 'flo_kan', 'my': 'flo_mya', 'yo': 'flo_yor', 'ko': 'flo_kor', 'hy': 'flo_hye'}   # for the language check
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
    tl = {w.lower() for r in p['s'] for w in tokens(r[1])}
    en = {w.lower() for r in p['s'] for w in tokens(' '.join(r[2]))}
    LANG['tl'], LANG['en'] = tl - en, en - tl


CID = ['']


def good(text):
    if re.search(r'\d', text): return False   # numerals written as digits have no single spoken form to dictate
    toks = [w.lower() for w in tokens(text)]
    if CID[0] in CHARS:
        return 3 <= len([c for c in text if c.isalpha()]) <= 100
    if not 2 <= len(toks) <= 20: return False
    if LANG:   # some corpora mix in English prompts: keep a sentence only if it reads as the language, not English
        tl = sum(w in LANG['tl'] for w in toks) / len(toks); en = sum(w in LANG['en'] for w in toks) / len(toks)
        if en >= 0.3 or tl < en: return False
    return True


def speaker_of(fid):
    p = fid.split('_')
    if CID[0] == 'zh': return p[0]   # THCHS-30: <speaker>_<n>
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
    """Stream a tar.gz: keep audio until enough usable clips are known, then stop. Transcripts come from a
    line_index.tsv or from LibriSpeech-style <chapter>.trans.txt files ("<id> <text>" per line) met along the way.
    Short sentences (the A1–A2 candidates) are rare in read-speech corpora, so streaming continues until there
    are enough of them too."""
    wavs, index, nlong, held = {}, dict(index or {}), [0], [0]
    short = lambda t: len(tokens(t)) <= 6
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), context=CTX, timeout=300)
    with tarfile.open(fileobj=r, mode='r|gz') as tf:
        for m in tf:
            if not m.isfile(): continue
            base = os.path.basename(m.name)
            if base.startswith('._'): continue   # macOS metadata, not audio
            if base.endswith('.jsonl'):
                for line in tf.extractfile(m).read().decode('utf-8').splitlines():
                    try: o = json.loads(line)
                    except ValueError: continue
                    if o.get('text') and o.get('audio_filepath'): index[os.path.splitext(os.path.basename(o['audio_filepath']))[0]] = o['text'].strip()
            elif base == 'line_index.tsv':
                index.update(parse_index(tf.extractfile(m).read().decode('utf-8')))
            elif base.endswith('.wav.trn'):
                first = tf.extractfile(m).read().decode('utf-8', 'replace').splitlines()[:1]
                if first and not first[0].startswith(('.', '/')):   # train/dev/test copies point back to data/
                    index[base[:-8]] = disp = re.sub(r'(?<=[　-鿿])\s+(?=[　-鿿])', '', first[0].strip())
                    SEGOF[disp] = first[0].strip()   # the word-segmented form, for the frequency estimate
            elif base.endswith('.trans.txt'):
                for line in tf.extractfile(m).read().decode('utf-8').splitlines():
                    k, _, t = line.strip().partition(' ')
                    if k and t: index[k] = t.strip()
            elif base.endswith(('.wav', '.flac')) and len(wavs) < 8000 and held[0] < 1_500_000_000:
                fid = os.path.splitext(base)[0]
                t = index.get(fid)
                if t is not None and not good(t): continue
                if t is not None and not short(t):
                    if nlong[0] >= POOL.get(CID[0], N * 3): continue
                    nlong[0] += 1
                wavs[fid] = tf.extractfile(m).read(); held[0] += len(wavs[fid])
                if not index or len(wavs) % 200: continue
                usable = [f for f in wavs if f in index and good(index[f])]
                nshort = sum(1 for f in usable if short(index[f]))
                print(f'  {len(wavs)} clips kept, {len(usable)} usable, {nshort} short', flush=True)
                if (len(usable) >= POOL.get(CID[0], N * 3) and nshort >= 200) or ((len(wavs) >= 8000 or held[0] >= 1_500_000_000) and usable): break
    if not index: raise RuntimeError(f'no transcripts in {url}')
    return index, wavs


def from_zip(url, nfiles, index=None):
    zf = zipfile.ZipFile(HttpFile(url))
    names = zf.namelist()
    if index is None:
        idx_name = next(n for n in names if n.endswith('line_index.tsv'))
        index = parse_index(zf.read(idx_name).decode('utf-8'))
    wav_of = {os.path.splitext(os.path.basename(n))[0]: n for n in names if n.endswith(('.wav', '.flac'))}
    # calibrate the frequency estimate on this archive's own transcripts (never on a previous language's)
    INDEX_TEXTS[:] = list(index.values()); BANDER[0] = None
    # band-aware: short sentences are rare in read-speech corpora, so each band draws its own share of the index
    by = defaultdict(list)
    for f in index:
        if f in wav_of and good(index[f]) and usable_clip(index[f], band(index[f])): by[band(index[f])].append(f)
    chosen = []
    for b, q in TARGET.items(): chosen += spread(by[b])[:-(-q * 2 // nfiles)]
    return index, {f: zf.read(wav_of[f]) for f in chosen}


def convert(data, dest):
    with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
        f.write(data); src = f.name
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-t', '15', '-ac', '1', '-ar', '16000', '-b:a', '24k', dest], capture_output=True)
    dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
    os.unlink(src)
    return r.returncode == 0 and dur and float(dur) <= 15


BANDER = [None]
INDEX_TEXTS = []   # transcripts of the corpus being built, for calibrate()


POOL = {'zh': 1500}   # candidate clips to hold before stopping (default N * 3); larger where few survive the estimate
SEGOF = {}        # display text -> word-segmented transcript (THCHS-30), so unspaced Chinese gets a frequency estimate
WORDB = [None]


def band(text):
    """Estimated band: the higher of the length estimate and the word-frequency estimate (scripts/listening/bands.py)."""
    if BANDER[0] is None or BANDER[0].cid != CID[0]:
        BANDER[0] = Bander(CID[0], chars=CID[0] in CHARS); BANDER[0].cid = CID[0]; BANDER[0].calibrate(INDEX_TEXTS)
    if text in SEGOF:   # characters for length, segmented words for frequency, the same beginner floor as elsewhere
        if WORDB[0] is None or WORDB[0].cid != CID[0]:
            WORDB[0] = Bander(CID[0]); WORDB[0].cid = CID[0]; WORDB[0].calibrate(list(SEGOF.values()))
        seg = SEGOF[text]
        i = BANDS.index(BANDER[0].length_band(text)); fb = WORDB[0].frequency_band(seg)
        if fb: i = max(i, BANDS.index(fb))
        # the list covers too little of this corpus for unknown words to raise a band, so a sentence whose words are
        # mostly off the list (literary or technical vocabulary) is not called B1 on length alone: it starts at B2
        if WORDB[0].level and WORDB[0].known_share(seg) < 0.5: i = max(i, BANDS.index('B2'))
        return BANDS[i]
    return BANDER[0].band(text)


ENGLISH = {'the', 'it', "it's", 'was', 'is', 'had', 'of', 'and', 'two', 'six', 'seven', 'eight', 'nine', 'four', 'five', 'he', 'she', 'you', 'they', 'with', 'his', 'her', 'that', 'this'}


# SLR43 mixes sentences with captions (“town in southern Russia”). A Nepali sentence ends in its finite verb, so a clip
# must end in one; relative clauses standing alone (जसले …, जुन …) are captions too.
NE_FINITE = re.compile(r'(^|\s)(\S*(छ|छन्|छु|छौं|छौँ|थियो|थिए|थिइन्|दैन|दैनन्|नुहोस्|न्थ्यो|न्थे)|\S{2,}यो|हो|हुन्|हुँ|होइन|होइनन्|भए|भइन्|गरे|गरिन्|गए|आए|दिए|लिए|पाए|बनाए)[।?!. ]*$')
NE_CAPTION = re.compile(r'(^|\s)(जसले|जसमा|जसको|जसलाई|जुन)\s')


def usable_clip(text, b):
    """Not an English prompt, not a magazine byline (Yerevan City Magazine: “Text: …”, “Photo: …”), and gradable (bands.py)."""
    toks = re.findall(r"[\w']+", text.lower())
    if sum(t in ENGLISH for t in toks) >= max(2, len(toks) / 3): return False
    if CID[0] == 'ne' and (not NE_FINITE.search(text) or NE_CAPTION.search(text)): return False
    if re.match('(Տեքստը|Լուսանկար|Լուս)[^ ]*՝', text): return False
    return text in SEGOF or BANDER[0].gradable(text, b)


def basis():
    return f'character length and word frequency of the segmented transcript ({WORDB[0].basis()})' if WORDB[0] is not None and WORDB[0].cid == CID[0] else BANDER[0].basis()


def build(cid):
    res, files, name, bcp47, script, direction = SOURCES[cid]
    index, wavs = {}, {}
    LANG.clear(); CID[0] = cid
    origin = ORIGIN.get(cid, 'OpenSLR')
    if cid in FLORES: load_lang(cid)
    pre = None
    if cid in INDEX:
        pre = {}
        for f in INDEX[cid]:
            pre.update(parse_index(urllib.request.urlopen(urllib.request.Request(MIRROR + f, headers=UA), context=CTX, timeout=120).read().decode('utf-8')))
        INDEX_TEXTS[:] = list(pre.values()); BANDER[0] = None   # calibrate the frequency estimate on this corpus
    file_idx = {}
    for f in files:
        url = MIRROR + f
        fi = pre
        if f in FILE_INDEX:
            if FILE_INDEX[f] not in file_idx:
                file_idx[FILE_INDEX[f]] = parse_index(urllib.request.urlopen(urllib.request.Request(MIRROR + FILE_INDEX[f], headers=UA), context=CTX, timeout=300).read().decode('utf-8'))
            fi = file_idx[FILE_INDEX[f]]
            INDEX_TEXTS[:] = list(fi.values()); BANDER[0] = None
        if f.endswith('.zip'):
            i, w = from_zip(url, len(files), fi)
        else:
            i, w = from_tar(url, pre)
        index.update(i); wavs.update(w)
    INDEX_TEXTS[:] = list(index.values()); BANDER[0] = None
    chosen = spread([f for f in wavs if f in index and good(index[f])])
    out_dir = f'data/audio/openslr/{cid}'
    os.makedirs(out_dir, exist_ok=True)
    lic = LICENSE.get(cid, 'CC BY-SA 4.0'); descr = DESCR.get(cid, f'Google crowdsourced {name} speech')
    src = f'{origin} {res} ({descr}) · {lic}'
    rows, want = [], dict(TARGET)
    seen = set()   # one recording per sentence: corpora with many readers of one prompt would repeat it across lessons and exams
    for fid in chosen:
        if len(rows) >= N: break
        if index[fid] in seen: continue
        b = band(index[fid])
        if want[b] <= 0 or not usable_clip(index[fid], b): continue
        path = f'{out_dir}/{len(rows)}.mp3'
        if not convert(wavs[fid], path): continue
        text = index[fid]
        want[b] -= 1; seen.add(index[fid])
        rows.append([BASE + len(rows), text, [], b, [path, READER.get(cid) or f'speaker {speaker_of(fid)}', lic, f'{origin} {res}'], [], None, f'{fid} · {src}'])
    rows.sort(key=lambda r: ['A1', 'A2', 'B1', 'B2', 'C1'].index(r[3]))
    bands = {b: sum(1 for r in rows if r[3] == b) for b in ['A1', 'A2', 'B1', 'B2', 'C1']}
    pack = {'code': f'slr_{cid}', 'name': name, 'script': script, 'dir': direction, 'charTokens': cid in CHARS, 'bcp47': bcp47,
            'totalPairs': len(rows), 'audioCount': len(rows), 'bands': bands, 'source': f'{origin} {res} — {descr} corpus',
            'license': lic, 'part': 'Dictation',
            'note': f'{len(rows)} native-speaker recordings with transcripts ({origin} {res}, {lic}). Bands are estimates from {basis()}, not a CEFR measurement. The source has no English translations, so these are listen-and-write exercises only.',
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
    import time
    for cid in sys.argv[1:] or list(SOURCES):
        for attempt in range(4):   # bounded retries: the mirror resets long streams now and then; hosts alternate
            MIRROR = HOSTS[attempt % len(HOSTS)]
            try:
                build(cid); break
            except Exception as e:
                print(cid, 'FAILED', f'attempt {attempt + 1}/4', MIRROR, repr(e), flush=True)
                time.sleep(30 * (attempt + 1))
