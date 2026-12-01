"""Uyghur dictation pack from THUYG-20 (OpenSLR SLR22; CSLT, Tsinghua University & Xinjiang University; Apache 2.0).

Usage:  python -I scripts/listening/build_thuyg.py     (needs ffmpeg)

The archive puts ~2 GB of recordings first and the transcripts (data_thuyg20/trans/trans.*) last, so recordings are
kept on disk (a bounded sample) while streaming, and matched to transcripts at the end. Transcripts are in Uyghur Latin
code; the corpus's own letter table (CODE below) gives Uyghur Arabic script, the script of the course. No English exists,
so the pack is dictation only (en: []), like the other OpenSLR packs. 60 clips, 4–20 words, spread across speakers.
"""
import json, os, re, subprocess, sys, tarfile, tempfile, urllib.request, ssl
from collections import defaultdict

URL = 'https://openslr.trmal.net/resources/22/data_thuyg20.tar.gz'
N, KEEP, BASE = 60, 2500, 981_000_000
UA = {'User-Agent': 'LanguageForge-data-build/1.0 (open-source language-learning app)'}
WORD = re.compile(r'\w+', re.UNICODE)
SRC = 'THUYG-20 (OpenSLR SLR22; CSLT, Tsinghua University & Xinjiang University) · Apache 2.0'

# The corpus writes Uyghur in a one-letter-per-letter ASCII code; this is its table (resource/latin_to_uyghur/auyghur.code,
# Apache 2.0), applied here as data.
CODE = {'a': 1575, 'A': 1749, 'e': 1744, 'i': 1609, 'o': 1608, 'O': 1734, 'u': 1735, 'U': 1736, 'v': 1574, 'w': 1739, 'r': 1585,
        'y': 1610, 'N': 1709, 'h': 1726, 'd': 1583, 'J': 1688, 'g': 1711, 'j': 1580, 'l': 1604, 'z': 1586, 'G': 1594, 'b': 1576,
        'n': 1606, 'm': 1605, 'c': 1670, 't': 1578, 'p': 1662, 's': 1587, 'f': 1601, 'H': 1582, 'q': 1602, 'k': 1603, 'x': 1588,
        ',': 1548, '?': 1567, ';': 1563}


def to_arabic(text):
    return ''.join(chr(CODE[ch]) if ch in CODE else ch for ch in text)


tmp = tempfile.mkdtemp(prefix='thuyg_')
kept, trans = {}, {}
r = urllib.request.urlopen(urllib.request.Request(URL, headers=UA), context=ssl.create_default_context(), timeout=900)
with tarfile.open(fileobj=r, mode='r|gz') as tf:
    for m in tf:
        if not m.isfile(): continue
        base = os.path.basename(m.name)
        if base.endswith('.wav') and len(kept) < KEEP:
            path = os.path.join(tmp, base)
            with open(path, 'wb') as f: f.write(tf.extractfile(m).read())
            kept[base[:-4]] = path
        elif '/trans/' in m.name:
            for line in tf.extractfile(m).read().decode('utf-8').splitlines():
                parts = line.strip().split(None, 1)
                if len(parts) == 2: trans[parts[0]] = parts[1]
print('kept', len(kept), 'transcripts', len(trans), flush=True)

cands = [k for k in kept if k in trans and 4 <= len(WORD.findall(trans[k])) <= 20]
by = defaultdict(list)
for k in sorted(cands): by[k.split('_')[0]].append(k)
order, lists = [], list(by.values())
while lists and len(order) < N * 2:
    for l in lists:
        if l: order.append(l.pop(0))
    lists = [l for l in lists if l]

arabic = [to_arabic(trans[k]) for k in order]

out_dir = 'data/audio/openslr/ug'
os.makedirs(out_dir, exist_ok=True)
rows = []
for k, text in zip(order, arabic):
    if len(rows) >= N: break
    text = text.strip()
    if not text: continue
    dest = f'{out_dir}/{len(rows)}.mp3'
    ok = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', kept[k], '-t', '15', '-ac', '1', '-ar', '16000', '-b:a', '24k', dest], capture_output=True).returncode == 0
    if not ok: continue
    n = len(WORD.findall(text))
    band = 'A2' if n <= 6 else 'B1' if n <= 10 else 'B2' if n <= 14 else 'C1'
    rows.append([BASE + len(rows), text, [], band, [dest, f'speaker {k.split("_")[0]}', 'Apache-2.0', 'THUYG-20 (OpenSLR SLR22)'], [], None, f'{k} · {SRC}'])
rows.sort(key=lambda r: ['A2', 'B1', 'B2', 'C1'].index(r[3]))
bands = {b: sum(1 for r in rows if r[3] == b) for b in ['A1', 'A2', 'B1', 'B2', 'C1']}
pack = {'code': 'slr_ug', 'name': 'Uyghur', 'script': 'arabic', 'dir': 'rtl', 'charTokens': False, 'bcp47': 'ug',
        'totalPairs': len(rows), 'audioCount': len(rows), 'bands': bands, 'source': 'THUYG-20 — free Uyghur speech database (CSLT, Tsinghua University & Xinjiang University; OpenSLR SLR22)',
        'license': 'Apache-2.0', 'part': 'Dictation',
        'note': f'{len(rows)} native-speaker recordings with transcripts (THUYG-20, Apache 2.0), converted from Uyghur Latin to Arabic script with the corpus’s own converter. No English translations exist, so these are listen-and-write exercises only.',
        's': rows, 'words': []}
with open('data/packs/slr_ug.json', 'w', encoding='utf-8') as f:
    json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
idx_path = 'data/packs/dictation-index.json'
idx = json.load(open(idx_path, encoding='utf-8'))
idx['packs'] = [p for p in idx['packs'] if p['code'] != 'slr_ug'] + [
    {'code': 'slr_ug', 'id': 'ug', 'name': 'Uyghur', 'script': 'arabic', 'dir': 'rtl', 'bcp47': 'ug', 'n': len(rows), 'bands': bands, 'audio': len(rows)}]
with open(idx_path, 'w', encoding='utf-8') as f:
    json.dump(idx, f, ensure_ascii=False, indent=0)
print('ug', len(rows), bands, flush=True)
