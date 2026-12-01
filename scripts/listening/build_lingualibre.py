"""Native word recordings for core vocabulary, from Lingua Libre (Wikimedia Commons).

Usage:  python -I scripts/listening/build_lingualibre.py [course_id ...]

For each course below, lists Commons "Lingua Libre pronunciation-<code>" files, keeps those whose word is in
data/vocab/<id>.json (exact, then case-folded), one recording per word (preferring the speaker with most matches, for a
consistent voice), checks each file's licence on Commons (CC0, public domain, CC BY, CC BY-SA only), and converts it with
ffmpeg to 16 kHz mono MP3 with leading/trailing silence trimmed.

Output: data/audio/ll/<id>/<n>.mp3 and data/audio/ll/<id>.json = {word: [path, speaker, licence, 'Lingua Libre']}.
build_vocab.py attaches these to the core words, and the app plays them in word exercises.
Needs ffmpeg on PATH. Be polite to Wikimedia: one request at a time, Commons' transcoded MP3s rather than originals, back off on HTTP 429.
"""
import json, os, re, ssl, subprocess, sys, tempfile, time, urllib.parse, urllib.request
from collections import Counter
import urllib.error

COURSES = {  # course id -> Lingua Libre language code (ISO 639-3 as used in the Commons category name)
    'arb': 'ara', 'apc': 'apc', 'ajp': 'ajp', 'ary': 'ary', 'eu': 'eus', 'scn': 'scn', 'min': 'min', 'mg': 'mlg',
    'qu': 'que', 'kmr': 'kmr', 'br': 'bre', 'su': 'sun', 'rw': 'kin', 'nan': 'nan', 'ht': 'hat', 'sq': 'sqi',
    'gcf': 'gcf', 'tt': 'tat', 'lat': 'lat', 'ba': 'bak', 'bho': 'bho', 'san': 'san', 'pcm': 'pcm', 'bm': 'bam',
    'crh': 'crh', 'apd': 'apd', 'fj': 'fij', 'grc': 'grc', 'haw': 'haw',
}
CAP = 20
PAUSE = 25   # seconds between downloads: Wikimedia allows about two quick requests a minute, then answers 429
API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'LanguageForge-data-build/1.0 (open-source language-learning app; Lingua Libre word audio)'}
CTX = ssl.create_default_context()
# Other Commons pronunciation sets (not Lingua Libre): course → (category, filename regex whose group 1 is the word).
# Speaker comes from the file's Artist field. Licence is checked per file as for Lingua Libre.
OTHER_CATS = {
    'lat': ('Category:Latin pronunciation', r'^File:La-(?:cls|ecc|vul)-(.+)\.(?:ogg|oga|wav|mp3|flac)$'),
    'wo': ('Category:Wolof pronunciation', r'^File:Wo-(.+)\.(?:ogg|oga|wav|mp3|flac)$'),
    'grc': ('Category:Ancient Greek pronunciation', r'^File:Grc-([^,]+)\.(?:ogg|oga|wav|mp3|flac)$'),
}
TITLE = re.compile(r'^File:LL-Q\d+ \([^)]*\)-([^-]+)-(.+)\.(wav|ogg|oga|flac|mp3|webm)$', re.I)
OK_LICENCE = re.compile(r'^(CC0|Public domain|CC BY(-SA)? \d\.\d)', re.I)


def api(**params):
    params.update(format='json', formatversion=2)
    req = urllib.request.Request(API + '?' + urllib.parse.urlencode(params), headers=UA)
    for attempt in range(10):
        try:
            time.sleep(0.5)
            return json.load(urllib.request.urlopen(req, context=CTX, timeout=90))
        except urllib.error.HTTPError as e:
            time.sleep(int(e.headers.get('Retry-After') or 0) or 20 * (attempt + 1))
        except Exception:
            time.sleep(10 * (attempt + 1))
    raise RuntimeError('Commons API failed')


def members(code, category=None):
    out, cont = [], {}
    while True:
        d = api(action='query', list='categorymembers', cmtitle=category or f'Category:Lingua Libre pronunciation-{code}', cmtype='file', cmlimit=500, **cont)
        out += [m['title'] for m in d['query']['categorymembers']]
        if 'continue' not in d: return out
        cont = {'cmcontinue': d['continue']['cmcontinue']}


def strip_html(s):
    return re.sub(r'<[^>]+>', '', s or '').strip()


def transcoded(url):
    """Commons' derived MP3 of an audio file (what Wikimedia asks automated clients to use instead of originals)."""
    url = url.split('?')[0]
    name = url.rsplit('/', 1)[1]
    return url.replace('/wikipedia/commons/', '/wikipedia/commons/transcoded/', 1) + '/' + name + '.mp3'


def fetch(url, dest):
    req = urllib.request.Request(transcoded(url), headers=UA)
    for attempt in range(4):
        try:
            time.sleep(PAUSE)
            data = urllib.request.urlopen(req, context=CTX, timeout=90).read()
            with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(url)[1]) as f:
                f.write(data); src = f.name
            trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'
            r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', trim, '-ac', '1', '-ar', '16000', '-b:a', '24k', dest], capture_output=True)
            os.unlink(src)
            return r.returncode == 0 and os.path.getsize(dest) > 500
        except urllib.error.HTTPError as e:
            if e.code == 404: return False
            time.sleep(60 if e.code == 429 else 5 * (attempt + 1))   # 429: back off, as Wikimedia asks
        except Exception:
            time.sleep(5 * (attempt + 1))
    return False


def build(cid, code):
    vocab_path = f'data/vocab/{cid}.json'
    if not os.path.exists(vocab_path): return
    words = [r[0] for r in json.load(open(vocab_path, encoding='utf-8'))['words']]
    want = {w: w for w in words}
    want_lc = {}
    for w in words: want_lc.setdefault(w.lower(), w)
    cands = {}   # vocab word -> [(speaker, title)]
    other = OTHER_CATS.get(cid)
    title_re = re.compile(other[1], re.I) if other else TITLE
    for t in members(code, other[0] if other else None):
        m = title_re.match(t)
        if not m: continue
        speaker, word = (m.group(1), m.group(2).strip()) if not other else ('', m.group(1).strip())
        w = want.get(word) or want_lc.get(word.lower())
        if w: cands.setdefault(w, []).append((speaker, t))
    by_speaker = Counter(s for lst in cands.values() for s, _ in lst)
    pick = {w: max(lst, key=lambda x: by_speaker[x[0]])[1] for w, lst in cands.items()}
    order = [w for w in words if w in pick][:CAP]       # most frequent words first
    info = {}
    titles = [pick[w] for w in order]
    for k in range(0, len(titles), 50):
        d = api(action='query', prop='imageinfo', iiprop='url|extmetadata', iiextmetadatafilter='LicenseShortName|Artist', titles='|'.join(titles[k:k + 50]))
        for p in d['query']['pages']:
            ii = (p.get('imageinfo') or [{}])[0]
            meta = ii.get('extmetadata', {})
            info[p['title']] = (ii.get('url'), strip_html(meta.get('LicenseShortName', {}).get('value')), strip_html(meta.get('Artist', {}).get('value')))
    out_dir = f'data/audio/ll/{cid}'
    os.makedirs(out_dir, exist_ok=True)
    jobs = []
    for i, w in enumerate(order):
        url, lic, artist = info.get(pick[w], (None, '', ''))
        if not url or not OK_LICENCE.match(lic): continue
        speaker = (artist or 'Commons contributor')[:60] if other else TITLE.match(pick[w]).group(1)
        jobs.append((w, url, f'{out_dir}/{i}.mp3', speaker, lic))
    ok = [os.path.exists(j[2]) and os.path.getsize(j[2]) > 500 or fetch(j[1], j[2]) for j in jobs]   # one at a time
    credit = f'{other[0].split(":")[1]} (Wikimedia Commons)' if other else 'Lingua Libre (Wikimedia Commons)'
    amap = {w: [path, speaker, lic, credit] for (w, _, path, speaker, lic), good in zip(jobs, ok) if good}
    with open(f'data/audio/ll/{cid}.json', 'w', encoding='utf-8') as f:
        json.dump(amap, f, ensure_ascii=False, separators=(',', ':'))
    print(cid, code, 'matched', len(pick), 'licensed', len(jobs), 'saved', len(amap), flush=True)


if __name__ == '__main__':
    todo = sys.argv[1:] or list(COURSES)
    for cid in todo:
        try:
            build(cid, COURSES.get(cid, cid))
        except Exception as e:   # keep going: one course's failure should not stop the others
            print(cid, 'FAILED', repr(e), flush=True)
