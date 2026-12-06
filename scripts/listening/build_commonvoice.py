"""Dictation packs from Mozilla Common Voice archives the project owner downloaded (CC0 1.0).

    python -I scripts/listening/build_commonvoice.py <downloads_dir> [course ids...]

<downloads_dir> holds one sub-folder per course id (e.g. <downloads_dir>/sw/) containing the Common Voice
"Scripted Speech" archive for that language as downloaded (cv-corpus-<version>-<date>-<locale>.tar.gz, or the same
archive already extracted). Archives are read strictly as data with tarfile: nothing inside them is executed and
nothing is extracted to disk except the chosen clips, re-encoded by ffmpeg to 16 kHz mono 24 kbit/s MP3 under
data/audio/cv/<course>/.

Only validated clips (validated.tsv: at least two more up-votes than down-votes from Common Voice contributors) are
used, one clip per distinct sentence, round-robin across speakers. Bands are ESTIMATES from sentence length, as for the
OpenSLR dictation packs; the pack note says so. The source has no English translations, so the clips become
listen-and-write exercises only (part "Dictation"); a deterministic sixth is reserved for examinations by
js/data/packs.js. Output: data/packs/cv_<course>.json and data/packs/commonvoice-index.json; then run
`python -I scripts/tatoeba/make_index.py` to refresh js/data/pack-index.js.
"""
import csv, io, json, os, re, subprocess, sys, tarfile, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bands import Bander, tokens
from collections import defaultdict

BASE = 985_000_000          # row ids: distinct from Tatoeba (< 2e7), FLEURS (97e7) and OpenSLR (98e7) packs
WORD = re.compile(r'[^\W\d_]+', re.UNICODE)
CHAR_SCRIPTS = {'han', 'japanese', 'thai', 'myanmar', 'khmer', 'lao', 'tibetan'}   # no spaces between words
TARGET = {'A1': 60, 'A2': 60, 'B1': 60, 'B2': 30, 'C1': 30}   # clips per estimated band
MAX_SECONDS = 15
csv.field_size_limit(1 << 20)

REG = {l['id']: l for l in json.load(open('data/registry.json', encoding='utf-8'))['languages']}


BANDER = {}


def band(text, chars, cid=None):
    """Estimated band: the higher of the length estimate and the word-frequency estimate (scripts/listening/bands.py)."""
    b = BANDER.get(cid) or BANDER.setdefault(cid, Bander(cid, chars=chars))
    return b.band(text)


def good(text, script, chars):
    if not text or len(text) > 200 or re.search(r'\d|https?:|[<>{}\[\]|@#*_=~^`]', text): return False
    toks = tokens(text)
    if chars:
        if not 3 <= len([c for c in text if c.isalpha()]) <= 100: return False
    elif not 2 <= len(toks) <= 20: return False
    if script != 'latin' and re.search(r'[A-Za-z]{2,}', text): return False   # transliterations and English prompts
    return True


def archive_of(folder):
    for name in sorted(os.listdir(folder)):
        p = os.path.join(folder, name)
        if re.search(r'\.tar(\.gz|\.xz|\.bz2)?$|\.tgz$', name): return p, 'tar'
        if os.path.isdir(p): return p, 'dir'
    return None, None


def version_of(name):
    m = re.search(r'cv-corpus-([\w.]+?)-(\d{4}-\d{2}-\d{2})', name)
    return f'Common Voice {m.group(1)} ({m.group(2)})' if m else 'Common Voice'


def read_tsv(src, kind):
    """validated.tsv rows (dicts) and the clips/ path prefix inside the archive."""
    if kind == 'dir':
        for root, _, files in os.walk(src):
            if 'validated.tsv' in files:
                with open(os.path.join(root, 'validated.tsv'), encoding='utf-8', newline='') as f:
                    return list(csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE)), os.path.join(root, 'clips')
        raise FileNotFoundError('validated.tsv')
    with tarfile.open(src, 'r|*') as tf:
        for m in tf:
            if m.isfile() and m.name.endswith('/validated.tsv'):
                text = tf.extractfile(m).read().decode('utf-8', 'replace')
                return list(csv.DictReader(io.StringIO(text), delimiter='\t', quoting=csv.QUOTE_NONE)), m.name[:-len('validated.tsv')] + 'clips/'
    raise FileNotFoundError('validated.tsv')


def choose(rows, script, chars, cid=None):
    """One clip per sentence, speakers in round-robin, until each band has its target."""
    by_speaker, seen = defaultdict(list), set()
    for r in rows:
        text = (r.get('sentence') or '').strip()
        if not text or text in seen or not r.get('path') or not good(text, script, chars): continue
        seen.add(text)
        by_speaker[r.get('client_id') or '?'].append((r['path'], text))
    BANDER.setdefault(cid, Bander(cid, chars=chars)).calibrate([t for l in by_speaker.values() for _, t in l])
    want = dict(TARGET); chosen = []
    lists = sorted(by_speaker.values(), key=len, reverse=True)
    while lists and any(v > 0 for v in want.values()):
        for l in lists:
            while l:
                path, text = l.pop(0); b = band(text, chars, cid)
                if want[b] > 0 and BANDER[cid].gradable(text, b):
                    want[b] -= 1; chosen.append((path, text, b)); break
        lists = [l for l in lists if l]
    return chosen


def convert(data, dest):
    with tempfile.NamedTemporaryFile(delete=False, suffix='.mp3') as f:
        f.write(data); src = f.name
    dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
    ok = False
    try:
        if dur and 0.5 <= float(dur) <= MAX_SECONDS:
            ok = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-ac', '1', '-ar', '16000', '-b:a', '24k', dest], capture_output=True).returncode == 0
    except ValueError:
        ok = False
    os.unlink(src)
    return ok


def clip_bytes(src, kind, prefix, names):
    """{clip name: bytes} for the wanted clips, read from the archive as data."""
    out = {}
    if kind == 'dir':
        for n in names:
            p = os.path.join(prefix, n)
            if os.path.isfile(p): out[n] = open(p, 'rb').read()
        return out
    wanted = {prefix + n: n for n in names}
    with tarfile.open(src, 'r|*') as tf:
        for m in tf:
            if m.name in wanted and m.isfile():
                out[wanted[m.name]] = tf.extractfile(m).read()
                if len(out) == len(wanted): break
    return out


def build(downloads, cid):
    folder = os.path.join(downloads, cid)
    src, kind = archive_of(folder)
    if not src: print(cid, 'no archive in', folder, flush=True); return
    lang = REG.get(cid) or {}
    script, name = lang.get('script', 'latin'), lang.get('name', cid)
    chars = script in CHAR_SCRIPTS
    rows, prefix = read_tsv(src, kind)
    chosen = choose(rows, script, chars, cid)
    version = version_of(os.path.basename(src) if kind == 'tar' else prefix)
    data = clip_bytes(src, kind, prefix, [c[0] for c in chosen])
    out_dir = f'data/audio/cv/{cid}'
    os.makedirs(out_dir, exist_ok=True)
    speakers = {}
    for r in rows: speakers.setdefault(r.get('path'), (r.get('client_id') or '?')[:8])
    packrows = []
    for path, text, b in chosen:
        if path not in data: continue
        dest = f'{out_dir}/{len(packrows)}.mp3'
        if not convert(data[path], dest): continue
        packrows.append([BASE + len(packrows), text, [], b, [dest, f'speaker {speakers.get(path, "?")}', 'CC0 1.0', version], [], None, f'{path} · {version}'])
    order = ['A1', 'A2', 'B1', 'B2', 'C1']
    packrows.sort(key=lambda r: order.index(r[3]))
    bands = {b: sum(1 for r in packrows if r[3] == b) for b in order}
    bcp47 = lang.get('iso') or cid
    pack = {'code': f'cv_{cid}', 'name': name, 'script': script, 'dir': 'rtl' if script in ('arabic', 'hebrew', 'syriac') else 'ltr', 'charTokens': chars, 'bcp47': bcp47,
            'totalPairs': len(packrows), 'audioCount': len(packrows), 'bands': bands, 'source': f'Mozilla {version} — crowd-sourced read speech, validated by contributors',
            'license': 'CC0 1.0', 'part': 'Dictation',
            'note': f'{len(packrows)} native-speaker recordings with transcripts (Mozilla {version}, CC0). Bands are estimates from {BANDER[cid].basis()}, not a CEFR measurement. The source has no English translations, so these are listen-and-write exercises only.',
            's': packrows, 'words': []}
    with open(f'data/packs/cv_{cid}.json', 'w', encoding='utf-8') as f:
        json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
    idx_path = 'data/packs/commonvoice-index.json'
    idx = json.load(open(idx_path, encoding='utf-8')) if os.path.exists(idx_path) else {'source': 'Mozilla Common Voice (CC0 1.0), archives downloaded by the project owner after accepting the dataset terms', 'packs': []}
    idx['packs'] = [p for p in idx['packs'] if p['code'] != pack['code']] + [
        {'code': pack['code'], 'id': cid, 'name': name, 'script': script, 'dir': pack['dir'], 'bcp47': bcp47, 'n': len(packrows), 'bands': bands, 'audio': len(packrows)}]
    with open(idx_path, 'w', encoding='utf-8') as f:
        json.dump(idx, f, ensure_ascii=False, indent=0)
    print(cid, len(packrows), bands, version, flush=True)


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    downloads = sys.argv[1]
    ids = sys.argv[2:] or sorted(d for d in os.listdir(downloads) if os.path.isdir(os.path.join(downloads, d)))
    for cid in ids:
        try:
            build(downloads, cid)
        except Exception as e:
            print(cid, 'FAILED', repr(e), flush=True)
