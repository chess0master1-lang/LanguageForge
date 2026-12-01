"""Build LanguageForge reading packs from FLORES-200 (dev + devtest splits).

Usage:  python -I scripts/flores/build_flores.py <flores200_dataset_dir> <out_dir> <spec.tsv>

<flores200_dataset_dir> is the folder from https://dl.fbaipublicfiles.com/nllb/flores200_dataset.tar.gz
(dev/<code>.dev, devtest/<code>.devtest, metadata_dev.tsv, metadata_devtest.tsv; every file has the same sentences
in the same order, so line i of zul_Latn.dev translates line i of eng_Latn.dev).

spec.tsv, one pack per line:  flores_code  pack_code  name  script  dir  bcp47  char_tokens(0/1)  catalogue_id

Licence: FLORES-200 is CC BY-SA 4.0 (NLLB Team, Meta AI, 2022; github.com/facebookresearch/flores). The packs
built here are adapted material and are therefore also CC BY-SA 4.0; every sentence keeps its source line.
The sentences are professional translations of English Wikinews, Wikijunior and Wikivoyage sentences, so they are
mostly news and encyclopaedia style. Difficulty bands are ESTIMATES from length and word frequency.
"""
import json, os, re, sys
from collections import Counter

SRC, OUT, SPEC = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
# Letters plus combining marks (Devanagari matras, Thai vowels…), so words are not split at vowel signs.
WORD = re.compile(r"(?:[^\W\d_]|[̀-ͯ҃-҉֑-ׇؐ-ًؚ-ٰٟۖ-ܑۭܰ-݊ऀ-ःऺ-ॏ॑-ॗॢॣঁ-ঃ়-ৗৢৣਁ-ਃ਼-ੑੰੱઁ-ઃ઼-્ଁ-ଃ଼-ୗஂா-்ௗఀ-ఄా-ౖಁ-ಃ಼-ೖഀ-ഃ഻-ൗඁ-ඃ්-ෟัิ-ฺ็-๎ັິ-ຼ່-ໍཱ༹༘༙༵༷-྄ါ-ှၖ-ၙ឴-៓ᩕ-᩿᷀-᷿‌‍⃐-⃿︠-︯'’-])+", re.UNICODE)
BASE = {'dev': 960_000_000, 'devtest': 960_001_000}


def lines(split, code):
    with open(os.path.join(SRC, split, f'{code}.{split}'), encoding='utf8') as f:
        return [l.rstrip('\n').strip() for l in f]


def meta(split):
    with open(os.path.join(SRC, f'metadata_{split}.tsv'), encoding='utf8') as f:
        rows = [l.rstrip('\n').split('\t') for l in f]
    head = rows[0]
    return [dict(zip(head, r)) for r in rows[1:]]


def tokens(text, chars):
    t = text.lower()
    return [ch for ch in t if ch.isalpha()] if chars else WORD.findall(t)


eng = {s: lines(s, 'eng_Latn') for s in BASE}
doms = {s: [m.get('domain', '') for m in meta(s)] for s in BASE}
index = []
for spec in open(SPEC, encoding='utf8').read().splitlines():
    if not spec.strip() or spec.startswith('#'):
        continue
    fcode, code, name, script, direction, bcp47, chars, cat_id = spec.split('\t')
    chars = chars == '1'
    pairs = []
    for s in BASE:
        tl = lines(s, fcode)
        assert len(tl) == len(eng[s]), f'{fcode} {s}: line count differs from English'
        for i, (t, e) in enumerate(zip(tl, eng[s])):
            if t and e and len(t) <= 400:
                pairs.append((BASE[s] + i, t, e, f'FLORES-200 {s} {i + 1} ({doms[s][i] or "wiki"}) · CC BY-SA 4.0 · NLLB Team, Meta AI'))
    freq = Counter()
    for _, t, _, _ in pairs:
        freq.update(tokens(t, chars))
    rank = {w: i + 1 for i, (w, _) in enumerate(freq.most_common())}
    # FLORES is uniformly news/encyclopaedia text (roughly B1–C1 for any language), and absolute length thresholds
    # do not transfer across scripts, so bands are assigned by rank within the language: the easiest 15% of
    # sentences (short, frequent words) are B1, the next 40% B2 and the rest C1. Still an automatic estimate.
    scored, seen = [], set()
    for sid, t, e, src in pairs:
        if t in seen:
            continue
        seen.add(t)
        toks = tokens(t, chars)
        if not toks:
            continue
        mx = max(rank.get(w, 10 ** 6) for w in toks)
        scored.append((len(toks) + 4 * (mx / max(len(rank), 1)), sid, t, e, src))
    order = sorted(range(len(scored)), key=lambda i: (scored[i][0], i))
    band_of = {}
    for pos, i in enumerate(order):
        q = pos / max(len(order), 1)
        band_of[i] = 'B1' if q < 0.15 else 'B2' if q < 0.55 else 'C1'
    rows = [[sid, t, [e], band_of[i], None, [], None, src] for i, (_, sid, t, e, src) in enumerate(scored)]
    words = []
    for w, c in freq.most_common(2500):
        if not any(ch.isalpha() for ch in w):
            continue
        ex = next((i for i, r in enumerate(rows) if w in tokens(r[1], chars)), None)
        words.append([w, c] + ([ex] if ex is not None else []))
        if len(words) >= 2000:
            break
    pack = {
        'code': code, 'name': name, 'script': script, 'dir': direction, 'charTokens': chars, 'bcp47': bcp47,
        'totalPairs': len(pairs), 'audioCount': 0, 'bands': {b: sum(1 for r in rows if r[3] == b) for b in BANDS},
        'source': 'FLORES-200 (NLLB Team, Meta AI, 2022)', 'license': 'CC BY-SA 4.0', 'part': 'Reading',
        'note': f'{len(rows):,} sentences professionally translated from English Wikinews, Wikijunior and Wikivoyage (FLORES-200, CC BY-SA 4.0); mostly news and encyclopaedia style.',
        's': rows, 'words': words,
    }
    with open(os.path.join(OUT, f'{code}.json'), 'w', encoding='utf8') as f:
        json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
    index.append({'code': code, 'id': cat_id, 'flores': fcode, 'name': name, 'script': script, 'dir': direction, 'bcp47': bcp47, 'n': len(rows), 'bands': pack['bands']})
    print(code, len(rows), pack['bands'], flush=True)

with open(os.path.join(OUT, 'flores-index.json'), 'w', encoding='utf8') as f:
    json.dump({'source': 'FLORES-200 dataset (2022 release), downloaded 2026-11-30 from dl.fbaipublicfiles.com', 'license': 'CC BY-SA 4.0', 'packs': index}, f, ensure_ascii=False, indent=0)
print('packs:', len(index))
