"""Build LanguageForge reading packs from NLLB-Seed.

Usage:  python -I scripts/flores/build_seed.py <NLLB-Seed_dir> <out_dir> <spec.tsv>

<NLLB-Seed_dir> is the folder from https://dl.fbaipublicfiles.com/nllb/NLLB-Seed.zip: one <code>-eng_Latn/ folder per
language with two line-aligned files, <code> and eng_Latn.

spec.tsv uses the same columns as build_flores.py:
  flores_code  pack_code  name  script  dir  bcp47  char_tokens(0/1)  catalogue_id

Licence: NLLB-Seed is CC BY-SA 4.0 (NLLB Team, Meta AI, 2022; github.com/facebookresearch/flores/tree/main/nllb_seed).
Packs built here are adapted material and are therefore also CC BY-SA 4.0; every sentence keeps its source line.
NLLB-Seed holds about 6,000 professionally translated sentences per language from English Wikipedia articles on
core topics. Unlike FLORES-200 it did not go through a second quality-assurance pass. Bands are rank estimates.
"""
import json, os, re, sys
from collections import Counter

SRC, OUT, SPEC = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
# Letters plus combining marks (Devanagari matras, Thai vowels…), so words are not split at vowel signs.
WORD = re.compile(r"(?:[^\W\d_]|[̀-ͯ҃-҉֑-ׇؐ-ًؚ-ٰٟۖ-ܑۭܰ-݊ऀ-ःऺ-ॏ॑-ॗॢॣঁ-ঃ়-ৗৢৣਁ-ਃ਼-ੑੰੱઁ-ઃ઼-્ଁ-ଃ଼-ୗஂா-்ௗఀ-ఄా-ౖಁ-ಃ಼-ೖഀ-ഃ഻-ൗඁ-ඃ්-ෟัิ-ฺ็-๎ັິ-ຼ່-ໍཱ༹༘༙༵༷-྄ါ-ှၖ-ၙ឴-៓ᩕ-᩿᷀-᷿‌‍⃐-⃿︠-︯'’-])+", re.UNICODE)
BASE = 961_000_000


def tokens(text, chars):
    t = text.lower()
    return [ch for ch in t if ch.isalpha()] if chars else WORD.findall(t)


index = []
for spec in open(SPEC, encoding='utf8').read().splitlines():
    if not spec.strip() or spec.startswith('#'):
        continue
    fcode, code, name, script, direction, bcp47, chars, cat_id = spec.split('\t')
    chars = chars == '1'
    d = os.path.join(SRC, f'{fcode}-eng_Latn')
    if not os.path.isdir(d):
        d = os.path.join(SRC, f'eng_Latn-{fcode}')  # some folders are named English-first
    with open(os.path.join(d, fcode), encoding='utf8') as f:
        tl = [l.rstrip('\n').strip() for l in f]
    with open(os.path.join(d, 'eng_Latn'), encoding='utf8') as f:
        en = [l.rstrip('\n').strip() for l in f]
    assert len(tl) == len(en), f'{fcode}: line counts differ'
    pairs = [(BASE + i, t, e, f'NLLB-Seed {i + 1} (Wikipedia) · CC BY-SA 4.0 · NLLB Team, Meta AI') for i, (t, e) in enumerate(zip(tl, en)) if t and e and len(t) <= 400]
    freq = Counter()
    for _, t, _, _ in pairs:
        freq.update(tokens(t, chars))
    rank = {w: i + 1 for i, (w, _) in enumerate(freq.most_common())}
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
    # Encyclopaedia sentences: the easiest 15% are B1, the next 40% B2, the rest C1 (rank within the language).
    order = sorted(range(len(scored)), key=lambda i: (scored[i][0], i))
    band_of = {i: ('B1' if pos / len(order) < 0.15 else 'B2' if pos / len(order) < 0.55 else 'C1') for pos, i in enumerate(order)}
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
        'source': 'NLLB-Seed (NLLB Team, Meta AI, 2022)', 'license': 'CC BY-SA 4.0', 'part': 'Wikipedia reading',
        'note': f'{len(rows):,} sentences professionally translated from English Wikipedia articles on core topics (NLLB-Seed, CC BY-SA 4.0); encyclopaedia style, without a second quality-assurance pass.',
        's': rows, 'words': words,
    }
    with open(os.path.join(OUT, f'{code}.json'), 'w', encoding='utf8') as f:
        json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
    index.append({'code': code, 'id': cat_id, 'flores': fcode, 'name': name, 'script': script, 'dir': direction, 'bcp47': bcp47, 'n': len(rows), 'bands': pack['bands']})
    print(code, len(rows), pack['bands'], flush=True)

with open(os.path.join(OUT, 'seed-index.json'), 'w', encoding='utf8') as f:
    json.dump({'source': 'NLLB-Seed (2022 release), downloaded 2026-11-30 from dl.fbaipublicfiles.com', 'license': 'CC BY-SA 4.0', 'packs': index}, f, ensure_ascii=False, indent=0)
print('packs:', len(index))
