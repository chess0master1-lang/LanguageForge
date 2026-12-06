"""Swedish, Norwegian Bokmål and Danish dictation packs from the NST ASR databases (National Library of Norway,
Språkbanken sbr-56, sbr-54, sbr-55; CC0, verified on nb.no on 6 Dec 2026): native speakers reading newspaper and everyday
sentences.

    python -I scripts/listening/build_nst.py <dir with sv/m.tar.gz, no/m.tar.gz, da/m.tar.gz (the ADB metadata)> [sv nb da]

The audio archives (10–30 GB) are streamed and abandoned once POOL is full. Kept: whole sentences (capital letter,
final punctuation), no digits, spelling or word lists, no noise or damage flag on the recording. Bands come from bands.py.
REJECT lists prompts read and left out (fragments, unsuitable topics); the selection is model-assisted and awaits
native-speaker review.
"""
import json, os, re, sys, tarfile, time, urllib.request
sys.stdout.reconfigure(encoding='utf-8')
DIR, WANT = sys.argv[1], sys.argv[2:] or ['sv', 'nb', 'da']
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402

BASE = 'https://www.nb.no/sbfil/talegjenkjenning/16kHz_2020/'
SETS = {'sv': ('sbr-56', 'se_2020/lydfiler_16_1.tar.gz', 'Swedish', 'sv', 'flo_swe'),
        'nb': ('sbr-54', 'no_2020/lydfiler_16_1_a.tar.gz no_2020/lydfiler_16_1_b.tar.gz no_2020/lydfiler_16_1_c.tar.gz no_2020/lydfiler_16_1_d.tar.gz', 'Norwegian Bokmål', 'no', 'flo_nob'),
        'da': ('sbr-55', 'dk_2020/lydfiler_16_1.tar.gz', 'Danish', 'da', 'flo_dan')}
SPEAKERS = 2000   # at most; streaming stops as soon as POOL is full (A1-length sentences are rare in sv and nb: 44 and 53 in all)
EACH = {'A1': 3, 'A2': 2, 'B1': 2, 'B2': 1, 'C1': 1}        # candidates per reader
POOL = {'A1': 32, 'A2': 60, 'B1': 60, 'B2': 24, 'C1': 24}   # candidates per band
KNOWN = {'A1': 1, 'A2': 1, 'B1': 0.85, 'B2': 0.7, 'C1': 0}  # share of words on the course's 5,000-word list: newspaper prose is short but not easy
TOPIC = re.compile(r'(?i)mord|drap|dræb|drept|dräp|död|død|våld|vold|selvm|själv?mord|tok sitt liv|tog sit liv|bomb|krig|knark|narko|sex|porno|neger|zigen|sigøj|sigøy|testar? en|tester en')
SENTENCE = re.compile(r'^[A-ZÅÄÖÆØ][^.!?:;"»«()/\_]*[a-zåäöæøé][.!?]$')
REJECT = set()


class Stream:
    """Sequential download that reconnects where it stopped: the server closes long transfers early."""
    def __init__(self, url):
        self.url, self.pos, self.r = url, 0, None
        self.size = int(urllib.request.urlopen(urllib.request.Request(url, method='HEAD', headers=B.UA), context=B.CTX, timeout=120).headers['Content-Length'])
    def read(self, n):
        for attempt in range(8):
            if self.pos >= self.size: return b''
            try:
                if self.r is None: self.r = urllib.request.urlopen(urllib.request.Request(self.url, headers={**B.UA, 'Range': f'bytes={self.pos}-'}), context=B.CTX, timeout=120)
                d = self.r.read(min(n, self.size - self.pos))
                if d: self.pos += len(d); return d
            except OSError as e: print('  reconnect', self.pos, repr(e), flush=True)
            self.r = None; time.sleep(2 * attempt)
        raise RuntimeError(f'stopped at {self.pos} of {self.size}')


def metadata(cid):
    out = {}
    with tarfile.open(f'{DIR}/{SETS[cid][3]}/m.tar.gz') as t:
        for m in t:
            if not m.name.endswith('.json'): continue
            d = json.loads(t.extractfile(m).read())
            for r in d.get('val_recordings', []):
                text = ' '.join(r['text'].split())
                if SENTENCE.match(text) and text not in REJECT and not TOPIC.search(text) and all(r.get(k, '0') == '0' for k in ('DST', 'NOI', 'SND', 'SPC', 'UTT')):
                    out[f"{d['pid']}_{os.path.splitext(r['file'])[0]}".lower()] = text
    return out


def from_tar(url, index=None):
    index = metadata(B.CID[0]); print(B.CID[0], len(index), 'sentences', flush=True)
    B.INDEX_TEXTS[:] = list(index.values()); B.BANDER[0] = None
    wavs, took, texts, pool = {}, {}, set(), dict(POOL)
    def members():
        for part in SETS[B.CID[0]][1].split():
            with tarfile.open(fileobj=Stream(BASE + part), mode='r|gz') as t:
                for m in t: yield t, m
    for t, m in members():
        k = re.sub(r'-[12]$', '', os.path.splitext(os.path.basename(m.name))[0].lower())   # channel suffix
        if not m.isfile() or k not in index or index[k] in texts or not B.good(index[k]): continue
        if not any(pool.values()): break
        s = speaker(k); b = B.band(index[k])
        if s not in took:
            if len(took) >= SPEAKERS: break
            took[s] = dict(EACH); print('  reader', len(took), s, pool, flush=True)
        if took[s][b] <= 0 or pool[b] <= 0 or B.BANDER[0].known_share(index[k]) < KNOWN[b] or not B.usable_clip(index[k], b): continue
        took[s][b] -= 1; pool[b] -= 1; texts.add(index[k]); wavs[k] = t.extractfile(m).read()
    return index, wavs


def speaker(fid): return fid.split('-')[0]


B.from_tar, B.speaker_of, B.MIRROR = from_tar, speaker, ''
for cid in WANT:
    res, f, name, code, flores = SETS[cid]
    B.SOURCES[cid] = (res, [f], name, cid, 'Latn', 'ltr')
    B.LICENSE[cid], B.DESCR[cid], B.ORIGIN[cid], B.FLORES[cid] = 'CC0', 'NST speech database, National Library of Norway', 'Språkbanken', flores
    B.build(cid)
