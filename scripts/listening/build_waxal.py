"""Dictation packs from WAXAL read speech (Google Research with Makerere University, Media Trust, Loud and Clear and others;
huggingface.co/datasets/google/WaxalNLP, the <lang>_tts sets used here are CC BY-SA 4.0, not gated):

    python -I scripts/listening/build_waxal.py <downloads dir> [ids…]

<downloads>/waxal/<code>.json lists every row [split, row index, id, speaker, gender, text]; it is fetched when missing, and only
the chosen clips are downloaded. Every sentence and its band is chosen by reading (waxal_picks.json), because some transcripts
have spelling slips or wrong sums. Model-assisted, awaiting native-speaker review. Rows already in a pack keep their ids.
"""
import json, os, subprocess, sys, time, urllib.request
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402
LANGS = {'sw': ('swa', 'Swahili'), 'ha': ('hau', 'Hausa'), 'lg': ('lug', 'Luganda')}
API = 'https://datasets-server.huggingface.co/rows?dataset=google%2FWaxalNLP&config={}_tts&split={}&offset={}&length={}'
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
SRC = 'WAXAL (Google Research and partners) · CC BY-SA 4.0'


def get(url, parse=True):
    for k in range(8):
        try:
            d = urllib.request.urlopen(url, timeout=60).read()
            return json.loads(d) if parse else d
        except OSError: time.sleep(3 * (k + 1))
    raise SystemExit(f'no answer: {url[:120]}')


def rows(code, down):
    p = f'{down}/waxal/{code}.json'
    if not os.path.exists(p):
        out = []
        for split in ('train', 'validation', 'test'):
            off, total = 0, 1
            while off < total:
                d = get(API.format(code, split, off, 100)); total = d['num_rows_total']; off += 100
                out += [[split, r['row_idx'], r['row']['id'], r['row']['speaker_id'], r['row']['gender'], r['row']['text'].strip()] for r in d['rows']]
        os.makedirs(f'{down}/waxal', exist_ok=True); json.dump(out, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
    return json.load(open(p, encoding='utf-8'))


def trim(clip):
    """Cut the silence before and after the sentence (up to ten seconds in some clips), leaving a short margin."""
    cut = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.25'
    return subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-af', f'{cut},areverse,{cut},areverse', '-f', 'wav', 'pipe:1'], input=clip, capture_output=True).stdout


def tidy(t):   # spacing and the final stop only; the words stay as recorded
    t = ' '.join(t.split()).rstrip('.')
    return t if t[-1] in '?!' else t + '.'


if __name__ == '__main__':
    down, picks = sys.argv[1], json.load(open('scripts/listening/waxal_picks.json', encoding='utf-8'))
    for cid in sys.argv[2:] or picks:
        code, name = LANGS[cid]; where = {}
        for r in rows(code, down): where.setdefault(tidy(r[5]), r)
        path = f'data/packs/slr_{cid}.json'; os.makedirs(f'data/audio/openslr/{cid}', exist_ok=True)
        pack = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {'s': []}
        have = {r[1] for r in pack['s']}; n = max([r[0] - B.BASE for r in pack['s']] or [0])
        for band, texts in picks[cid].items():
            for t in map(tidy, texts):
                if t in have: continue
                split, i, rid, spk, gender, _ = where[t]
                clip = get(get(API.format(code, split, i, 1))['rows'][0]['row']['audio'][0]['src'], False)
                mp3 = f'data/audio/openslr/{cid}/{n + 1}.mp3'
                if not B.convert(trim(clip), mp3): print('  no clip', t); continue
                n += 1; have.add(t)
                pack['s'].append([B.BASE + n, t, [], band, [mp3, f'speaker {spk}', 'CC BY-SA 4.0', 'WAXAL'], [], None, f'{rid} · {SRC}'])
        s = sorted(pack['s'], key=lambda r: BANDS.index(r[3])); bands = {b: sum(r[3] == b for r in s) for b in BANDS}
        pack = {'code': f'slr_{cid}', 'name': name, 'script': 'Latn', 'dir': 'ltr', 'charTokens': False, 'bcp47': cid, 'totalPairs': len(s), 'audioCount': len(s), 'bands': bands,
                'source': 'WAXAL read speech — Google Research and partners', 'license': 'CC BY-SA 4.0', 'part': 'Dictation',
                'note': f'{len(s)} native-speaker recordings with transcripts (WAXAL, CC BY-SA 4.0; silence at the ends removed). Bands are judged from the sentence (model-assisted, awaiting native-speaker review), not a CEFR measurement. The source has no English translations, so these are listen-and-write exercises only.',
                's': s, 'words': []}
        json.dump(pack, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        ip = 'data/packs/dictation-index.json'; idx = json.load(open(ip, encoding='utf-8'))
        idx['packs'] = sorted([x for x in idx['packs'] if x['code'] != pack['code']] + [{'code': pack['code'], 'id': cid, 'name': name, 'script': 'Latn', 'dir': 'ltr', 'bcp47': cid, 'n': len(s), 'bands': bands, 'audio': len(s)}], key=lambda x: x['code'])
        json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        print(cid, len(s), bands, flush=True)
