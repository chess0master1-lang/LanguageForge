"""Graded sentence packs from openly licensed children's storybooks:

    python -I scripts/corpus/build_stories.py <downloads>/storybooks <id> --review <out dir>   # candidates to read
    python -I scripts/corpus/build_stories.py <downloads>/storybooks [ids…]                    # build the reviewed languages

Sources, read as data from their public repositories (licences checked 6 Dec 2026): Pratham Books (global-asp/pb-source,
CC BY 4.0 or public domain), African Storybook (global-asp/asp-source) and its volunteer translations (global-asp/global-asp),
with page recordings from global-asp/gsn-audio (GitLab) and gasp-audio. A story's licence is in its own file; a recording
follows its story. Only CC BY and public-domain stories are used, never CC BY-NC.

A story is aligned with the English story of the same number only when both have the same number of pages; a page becomes
sentence pairs when both sides have the same number of sentences, and otherwise stays one row. A recorded page stays one row
when it was read as A1 or A2 (only A1 where stories.json says cutA2); otherwise its recording is cut at the reader's pauses (cuts) where that is safe. Recorded titles
are rows too.

Every sentence is read before it is used (scripts/corpus/stories/<id>.tsv: row id, band or X). X marks a pair whose English
does not say the same thing, a fragment or an error. The core-word lists come from news and encyclopaedia text, where
'grandmother' and 'banana' are rare, so a frequency estimate would call these children's sentences B1; the reader judges the
band from the sentence itself. Model-assisted, awaiting native-speaker review. A language without a review file is not built.
"""
import json, os, re, statistics, subprocess, sys, tarfile, unicodedata
from collections import Counter, defaultdict
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'listening'))
from bands import Bander, tokens, abugida   # noqa: E402

DIR = sys.argv[1]
REVIEW = '--review' in sys.argv
IDS = [a for a in sys.argv[2:] if not a.startswith('--')]
HERE = os.path.dirname(os.path.abspath(__file__))
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
NAMES = {'pb-source': 'Pratham Books', 'asp-source': 'African Storybook', 'global-asp': 'Global African Storybook Project'}
# catalogue id -> [(collection, folder)], recordings (repository, folder)
LANGS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'stories.json'), encoding='utf-8'))
BASE = {'pb-source': 940_000_000, 'asp-source': 942_000_000, 'global-asp': 944_000_000}
MIN_ROWS = 60
SENT = re.compile(r'(?<=[.!?。！？।॥؟۔።…])["”’\'»)]*\s+')


def parse(md):
    blocks = [b.strip() for b in re.split(r'^##[ \t]*$', md.replace('\r', ''), flags=re.M)]
    meta = dict(re.findall(r'^\* ([A-Za-z ]+): *(.*)$', blocks[-1], re.M))
    title = re.sub(r'^#\s*', '', blocks[0]).strip()
    return {'title': ' '.join(title.split()), 'pages': [' '.join(b.split()) for b in blocks[1:-1]], 'meta': meta, 'lic': meta.get('License', '').strip('[] ')}


def load(coll):
    out = defaultdict(dict)
    with tarfile.open(f'{DIR}/{coll}.tar.gz') as tf:
        for m in tf:
            p = m.name.split('/')
            if m.isfile() and len(p) == 3 and re.match(r'\d{4}_.*\.md$', p[2]):
                out[p[1]][p[2][:4]] = parse(tf.extractfile(m).read().decode('utf-8'))
    return out


DATA = {c: load(c) for c in NAMES}
DATA['global-asp']['en'] = DATA['asp-source']['en']   # same numbering
FREE = re.compile(r'^(CC-BY|CC BY|CC-BY 4\.0|Public Domain|PD|CC0)$', re.I)


def lic_of(coll, s): return 'public domain' if re.match('public|pd', s['lic'], re.I) else 'CC0' if s['lic'].upper() == 'CC0' else 'CC BY 4.0' if coll == 'pb-source' else 'CC BY (3.0 or 4.0)'   # African Storybook stories carry either version


def sentences(t): return [s.strip() for s in SENT.split(t) if s.strip()]


def recordings(cid, num):
    for repo, folder in LANGS[cid].get('audio', []):
        base = f'{DIR}/{repo}/{folder}'
        d = next((x for x in sorted(os.listdir(base)) if x[:4] == num), None) if os.path.isdir(base) else None
        if d and os.path.isdir(f'{base}/{d}/mp3'): return f'{base}/{d}/mp3'
    return None


def seconds(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip()
    return float(r) if r else 0


def cuts(f, parts):
    """Where to cut a page recording into its sentences: [(start, end)…], or None unless the reader paused clearly between
    every two sentences. The pauses must be the longest ones in the clip and each piece must last about as long as its share of the text."""
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'silencedetect=noise=-35dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    total = seconds(f); gaps = [(float(b) - float(d), float(b)) for b, d in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)', e)]
    inner = [g for g in gaps if g[0] > 0.3 and g[1] < total - 0.3]; k = len(parts) - 1
    by = sorted(inner, key=lambda g: g[0] - g[1])
    if len(by) < k or (len(by) > k and by[k][1] - by[k][0] > 0.8 * (by[k - 1][1] - by[k - 1][0])): return None
    use = sorted(by[:k]); start = gaps[0][1] if gaps and gaps[0][0] <= 0.05 else 0; stop = gaps[-1][0] if gaps and gaps[-1][1] >= total - 0.05 else total
    seg = list(zip([start] + [g[1] for g in use], [g[0] for g in use] + [stop]))
    speech, text = sum(b - a for a, b in seg), sum(map(len, parts))
    if any(b - a < 0.5 or not 0.65 < ((b - a) / speech) / (len(t) / text) < 1.55 for (a, b), t in zip(seg, parts)): return None
    return [(max(0, a - 0.12), min(total, b + 0.15)) for a, b in seg]


def build(cid):
    rp = f'{HERE}/stories/{cid}.tsv'
    judged = dict(l.rstrip('\n').split('\t')[:2] for l in open(rp, encoding='utf-8') if l.strip()) if os.path.exists(rp) else {}
    if not REVIEW and not judged: return
    cfg = LANGS[cid]; stories, why, seen_titles = [], Counter(), set()
    for coll, folder in cfg['from']:
        for num, s in sorted(DATA[coll].get(folder, {}).items()):
            en = DATA[coll]['en'].get(num)
            if not FREE.match(s['lic']) or (en and not FREE.match(en['lic'])): why['licence'] += 1; continue
            if not en or len(en['pages']) != len(s['pages']) or not all(s['pages']): why['not aligned'] += 1; continue
            key = re.sub(r'\W', '', en['title'].lower())
            if key in seen_titles: why['duplicate'] += 1; continue   # the same story from two collections
            seen_titles.add(key); stories.append((coll, num, s, en, recordings(cid, num) if coll != 'pb-source' else None))
    if not stories: print(cid, 'no usable story', dict(why)); return
    sample = ' '.join(p for _, _, s, _, _ in stories for p in s['pages'])
    chars = bool(cfg.get('chars'))
    ratio = statistics.median(len(a) / len(b) for _, _, s, e, _ in stories for a, b in zip(s['pages'], e['pages']) if b)
    fits = lambda a, b: b and 0.45 < len(a) / len(b) / ratio < 2.2
    good = []
    for st in stories:   # a story whose pages mostly do not match the English page for page is a different version
        ok = sum(1 for a, b in zip(st[2]['pages'], st[3]['pages']) if fits(a, b))
        if ok / len(st[2]['pages']) >= 0.8: good.append(st)
        else: why['page lengths differ'] += 1
    rows, seen = [], set()
    b = Bander(cid, chars=chars)
    b.calibrate([x for _, _, s, _, _ in good for p in s['pages'] for x in sentences(p)])
    letters = chars or abugida(sample)
    short = lambda t: (len([c for c in t if c.isalpha()]) <= 75) if letters else len(tokens(t)) <= 20
    long_enough = lambda t: (len([c for c in t if c.isalpha()]) >= 4) if letters else len(tokens(t)) >= 2
    clips = []
    for coll, num, s, en, rec in good:
        by = s['meta'].get('Text', '').strip(); tr = s['meta'].get('Translation', '').strip()
        lic = lic_of(coll, s)
        src = f'{NAMES[coll]}, “{s["title"]}” by {by or "unknown author"}' + (f', translated by {tr}' if tr and tr != '-' else '') + f' · {lic}'
        files = sorted(f for f in os.listdir(rec) if re.match(r'\d\d\.mp3$', f)) if rec else []
        if files and len(files) != len(s['pages']) + 1: files = []; why['recording not aligned'] += 1
        if files:
            title = s['title']; key = re.sub(r'\W', '', title.lower())
            if key not in seen and long_enough(title) and fits(title, en['title']):
                seen.add(key); row = [947_000_000 + int(num), title, [en['title']], 'A2', None, [], None, src]
                rows.append(row); clips.append((row, f'{rec}/{files[0]}', None, lic))
        for i, (p, e) in enumerate(zip(s['pages'], en['pages'])):
            if not fits(p, e): continue
            if files and judged and judged.get(str(BASE[coll] + int(num) * 400 + i * 8)) not in (('A1',) if cfg.get('cutA2') else ('A1', 'A2')):
                ps, es = sentences(p), sentences(e)
                seg = cuts(f'{rec}/{files[i + 1]}', ps) if 1 < len(ps) == len(es) <= 7 else None
                if seg:
                    for j, (x, y) in enumerate(zip(ps, es)):
                        key = re.sub(r'\W', '', x.lower())
                        if key in seen or not short(x) or not long_enough(x): continue
                        seen.add(key); row = [946_000_000 + int(num) * 400 + i * 8 + j, x, [y], b.band(x), None, [], None, src]
                        rows.append(row); clips.append((row, f'{rec}/{files[i + 1]}', seg[j], lic))
                    if any(judged.get(str(946_000_000 + int(num) * 400 + i * 8 + j)) in BANDS for j in range(len(ps))): continue   # the page is used in pieces
            ps, es = sentences(p), sentences(e)
            parts = [(p, e)] if files or len(ps) != len(es) or not all(fits(x, y) for x, y in zip(ps, es)) else list(zip(ps, es))
            for j, (x, y) in enumerate(parts):
                key = re.sub(r'\W', '', x.lower())
                if key in seen or not short(x) or not long_enough(x) or re.search(r'https?:|\[|\*|_|\|', x): continue
                seen.add(key)
                row = [BASE[coll] + int(num) * 100 * 4 + i * 8 + min(j, 7), x, [y], b.band(x), None, [], None, src]
                if files: clips.append((row, f'{rec}/{files[i + 1]}', None, lic))
                rows.append(row)
    rows = list({r[0]: r for r in rows}.values())
    if REVIEW:
        rows = [r for r in rows if str(r[0]) not in judged]   # only what nobody has read yet
        rows = [r for r in rows if b.length_band(r[1]) in ('A1', 'A2', 'B1') or any(c[0] is r for c in clips)]
        with open(f'{sys.argv[-1]}/{cid}.in.tsv', 'w', encoding='utf-8', newline='') as f: f.writelines(f'{r[0]}\t{r[1]}\t{r[2][0]}\t{r[7]}\n' for r in rows)
        print(cid, len(rows), 'to read,', len(clips), 'recorded'); return
    rows = [r for r in rows if judged.get(str(r[0])) in BANDS]
    for r in rows: r[3] = judged[str(r[0])]
    kept = {r[0] for r in rows}; clips = [c for c in clips if c[0][0] in kept]
    if clips:
        rate = {}
        for row, f, seg, _ in clips: rate[row[0]] = seg[1] - seg[0] if seg else seconds(f)
        med = statistics.median(rate[r[0]] / len(r[1]) for r, *_ in clips)
        out = f'data/audio/stories/{cid}'; os.makedirs(out, exist_ok=True)
        for f in os.listdir(out): os.remove(f'{out}/{f}')
        n = 0
        for row, f, seg, lic in clips:
            t = rate[row[0]]
            if not 0.5 < t <= 20 or not 0.45 < (t / len(row[1])) / med < 2.6: why['recording length'] += 1; continue
            path = f'{out}/{row[0] - 940_000_000}.mp3'
            r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *(['-ss', f'{seg[0]:.2f}', '-t', f'{t:.2f}'] if seg else []), '-i', f, '-map', '0:a', '-map_metadata', '-1', '-ac', '1', '-ar', '22050', '-b:a', '32k', path], capture_output=True)
            if r.returncode: continue
            row[4] = [path, cfg['reader'], lic, 'Global African Storybook Project']; n += 1
    if len(rows) < MIN_ROWS: print(cid, 'too few rows', len(rows), dict(why)); return
    rows.sort(key=lambda r: BANDS.index(r[3]))
    count = {x: sum(r[3] == x for r in rows) for x in BANDS}; heard = {x: sum(r[3] == x and bool(r[4]) for r in rows) for x in BANDS}
    audio = sum(heard.values()); names = ' and '.join(dict.fromkeys(NAMES[c] for c, *_ in good))
    words = [[w, n] for w, n in Counter(t.lower() for r in rows for t in (r[1] if chars else tokens(r[1])) if t.strip() and t[0].isalpha()).most_common(1500)]
    lics = ' / '.join(sorted({r[7].rsplit(' · ', 1)[1] for r in rows}))
    pack = {'code': f'sto_{cid}', 'name': cfg['name'], 'script': cfg['script'], 'dir': cfg.get('dir', 'ltr'), 'charTokens': chars, 'bcp47': cfg['bcp47'], 'totalPairs': len(rows), 'audioCount': audio,
            'bands': count, 'source': f'{names} — openly licensed children’s stories', 'license': lics, 'part': 'Stories',
            'note': f'{len(rows)} sentences and short pages from {len(good)} storybooks ({lics}), with the English of the same story' + (f'; {audio} pages read aloud' if audio else '') + '. Author and translator are named on each sentence. The English is the matching page, so it can be freer than a literal translation. Bands and pairings were checked sentence by sentence with model assistance and await native-speaker review.',
            's': rows, 'words': words}
    json.dump(pack, open(f'data/packs/sto_{cid}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    ip = 'data/packs/stories-index.json'
    idx = json.load(open(ip, encoding='utf-8')) if os.path.exists(ip) else {'source': 'Pratham Books, African Storybook and Global African Storybook Project (CC BY 4.0 or public domain)', 'packs': []}
    idx['packs'] = sorted([p for p in idx['packs'] if p['code'] != pack['code']] + [{k: pack[k] for k in ('code', 'name', 'script', 'dir', 'bcp47', 'bands')} | {'id': cid, 'n': len(rows), 'audio': audio}], key=lambda p: p['id'])
    json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(cid, len(rows), count, 'recorded', heard if audio else 0, 'left out', dict(why), flush=True)


for cid in (IDS[:-1] if REVIEW else IDS) or LANGS: build(cid)
