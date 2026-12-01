"""Build LanguageForge sentence packs from Tatoeba exports.

Usage:  python -I scripts/tatoeba/build_packs.py <download_dir> <out_dir> [code,code,…]

<download_dir> must contain (from https://downloads.tatoeba.org/exports/per_language/):
  sent/<code>.tsv.bz2    (<code>_sentences.tsv.bz2:  id, lang, text)
  links/<code>.tsv.bz2   (<code>-eng_links.tsv.bz2: id, eng_id)
  audio/<code>.tsv.bz2   (<code>_sentences_with_audio.tsv.bz2: id, audio_id, user, licence, url) — optional
  sent/eng.tsv.bz2, counts.tsv, iso6393.tab (SIL ISO 639-3 table)

Licence: Tatoeba sentences are CC BY 2.0 FR. Audio licences are per recording and are kept per sentence.
Difficulty bands are ESTIMATES from sentence length and corpus word frequency, not expert levelling.
"""
import bz2, json, os, random, re, sys, unicodedata
from collections import Counter, defaultdict

SRC, OUT = sys.argv[1], sys.argv[2]
# Optional third argument: a comma-separated list of codes to build (default: every language).
ONLY = set(sys.argv[3].split(',')) if len(sys.argv) > 3 and sys.argv[3] else None
os.makedirs(OUT, exist_ok=True)
CHAR_LANGS = {'cmn', 'yue', 'wuu', 'lzh', 'jpn', 'tha', 'lao', 'khm', 'mya', 'bod', 'hak', 'nan', 'gan', 'hsn', 'cjy', 'dzo'}
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
QUOTA = {'A1': 900, 'A2': 900, 'B1': 900, 'B2': 800, 'C1': 500}
# Letters plus combining marks (Devanagari matras, Thai vowels…), so words are not split at vowel signs.
WORD = re.compile(r"(?:[^\W\d_]|[̀-ͯ҃-҉֑-ׇؐ-ًؚ-ٰٟۖ-ܑۭܰ-݊ऀ-ःऺ-ॏ॑-ॗॢॣঁ-ঃ়-ৗৢৣਁ-ਃ਼-ੑੰੱઁ-ઃ઼-્ଁ-ଃ଼-ୗஂா-்ௗఀ-ఄా-ౖಁ-ಃ಼-ೖഀ-ഃ഻-ൗඁ-ඃ්-ෟัิ-ฺ็-๎ັິ-ຼ່-ໍཱ༹༘༙༵༷-྄ါ-ှၖ-ၙ឴-៓ᩕ-᩿᷀-᷿‌‍⃐-⃿︠-︯'’-])+", re.UNICODE)

names = {}
with open(os.path.join(SRC, 'iso6393.tab'), encoding='utf8') as f:
    next(f)
    for line in f:
        p = line.rstrip('\n').split('\t')
        names[p[0]] = p[6]
names.update({'ber': 'Berber (Tatoeba collective)', 'ara': 'Arabic (Standard)', 'cmn': 'Mandarin Chinese', 'yue': 'Cantonese', 'nob': 'Norwegian Bokmål', 'pes': 'Persian', 'swh': 'Swahili', 'zsm': 'Malay', 'lzh': 'Literary Chinese', 'kab': 'Kabyle'})

def read_bz(path):
    with bz2.open(path, 'rt', encoding='utf8', errors='replace') as h:
        for line in h:
            yield line.rstrip('\n').split('\t')

def script_of(texts):
    c = Counter()
    for t in texts[:400]:
        for ch in t:
            if not ch.isalpha():
                continue
            n = unicodedata.name(ch, '')
            for key, sc in (('ARABIC', 'arabic'), ('HEBREW', 'hebrew'), ('SYRIAC', 'syriac'), ('CYRILLIC', 'cyrillic'), ('GREEK', 'greek'), ('CJK', 'han'), ('HIRAGANA', 'japanese'), ('KATAKANA', 'japanese'), ('HANGUL', 'hangul'), ('DEVANAGARI', 'devanagari'), ('BENGALI', 'bengali'), ('GURMUKHI', 'gurmukhi'), ('GUJARATI', 'gujarati'), ('TAMIL', 'tamil'), ('TELUGU', 'telugu'), ('KANNADA', 'kannada'), ('MALAYALAM', 'malayalam'), ('THAI', 'thai'), ('LAO', 'lao'), ('KHMER', 'khmer'), ('MYANMAR', 'myanmar'), ('GEORGIAN', 'georgian'), ('ARMENIAN', 'armenian'), ('ETHIOPIC', 'ethiopic'), ('TIBETAN', 'tibetan'), ('THAANA', 'thaana'), ('TIFINAGH', 'tifinagh'), ('CHEROKEE', 'cherokee'), ('COPTIC', 'coptic'), ('SINHALA', 'sinhala'), ('LATIN', 'latin')):
                if n.startswith(key) or (key in ('CJK',) and 'CJK' in n):
                    c[sc] += 1
                    break
    if not c:
        return 'latin'
    top = c.most_common(1)[0][0]
    if top == 'han' and c['japanese'] > 0.05 * sum(c.values()):
        return 'japanese'
    return top

def tokens(text, code):
    t = text.lower()
    if code in CHAR_LANGS:
        return [ch for ch in t if ch.isalpha()]
    return WORD.findall(t)

print('loading English…', flush=True)
eng = {p[0]: p[2] for p in read_bz(os.path.join(SRC, 'sent', 'eng.tsv.bz2')) if len(p) >= 3}
counts = dict(l.split('\t') for l in open(os.path.join(SRC, 'counts.tsv'), encoding='utf8').read().splitlines() if l)
index = []
for fname in sorted(os.listdir(os.path.join(SRC, 'sent'))):
    code = fname.split('.')[0]
    if code == 'eng' or int(counts.get(code, 0)) < 30 or (ONLY and code not in ONLY):
        continue
    rnd = random.Random(42)
    sents = {p[0]: p[2].strip() for p in read_bz(os.path.join(SRC, 'sent', fname)) if len(p) >= 3 and p[2].strip()}
    links = defaultdict(list)
    lpath = os.path.join(SRC, 'links', f'{code}.tsv.bz2')
    if not os.path.exists(lpath):
        continue
    for p in read_bz(lpath):
        if len(p) >= 2 and p[0] in sents and p[1] in eng:
            links[p[0]].append(p[1])
    if len(links) < 30:
        continue
    audio = {}
    apath = os.path.join(SRC, 'audio', f'{code}.tsv.bz2')
    if os.path.exists(apath):
        for p in read_bz(apath):
            if len(p) >= 4 and p[3].strip() and p[0] in links and p[0] not in audio:
                audio[p[0]] = [int(p[1]), p[2], p[3]]
    # word frequency over the whole language corpus
    freq = Counter()
    for t in sents.values():
        freq.update(tokens(t, code))
    rank = {w: i + 1 for i, (w, _) in enumerate(freq.most_common())}
    by_eng = defaultdict(set)
    for sid, es in links.items():
        for e in es:
            by_eng[e].add(sid)
    k = 1.8 if code in CHAR_LANGS else 1.0
    pools = defaultdict(list)
    seen_text = set()
    for sid, es in links.items():
        text = sents[sid]
        if text in seen_text or len(text) > 220:
            continue
        seen_text.add(text)
        toks = tokens(text, code)
        if not toks:
            continue
        mx = max(rank.get(w, 10 ** 6) for w in toks)
        n = len(toks)
        if n <= 6 * k and mx <= 600: band = 'A1'
        elif n <= 9 * k and mx <= 2000: band = 'A2'
        elif n <= 13 * k and mx <= 5000: band = 'B1'
        elif n <= 20 * k and mx <= 12000: band = 'B2'
        else: band = 'C1'
        pools[band].append(sid)
    chosen = []
    # Large corpora get bigger packs, weighted toward the advanced bands.
    # Mid-size corpora (>=10k pairs) get larger B1-C1 bands. Quotas only ever grow, so existing sentences (and learners' cards) are kept.
    # 2026-11-30: tiers raised so large corpora give full courses (hundreds of units). Every tier is at least the
    # previous one, and selection is a seeded prefix, so every sentence in an older pack stays in the new one.
    n_links = len(links)
    quota = ({'A1': 3000, 'A2': 5000, 'B1': 7000, 'B2': 7000, 'C1': 6000} if n_links >= 150000
             else {'A1': 2200, 'A2': 3800, 'B1': 5000, 'B2': 5000, 'C1': 4000} if n_links >= 80000
             else {'A1': 1500, 'A2': 2500, 'B1': 3500, 'B2': 3500, 'C1': 3000} if n_links >= 50000
             else {'A1': 1200, 'A2': 2000, 'B1': 2600, 'B2': 2600, 'C1': 1600} if n_links >= 20000
             else {'A1': 1000, 'A2': 1500, 'B1': 1800, 'B2': 1800, 'C1': 1200} if n_links >= 10000 else QUOTA)
    for b in BANDS:
        pool = pools[b]
        rnd.shuffle(pool)
        pool.sort(key=lambda s: 0 if s in audio else 1)  # prefer native audio, stable within groups
        for sid in pool[:quota[b]]:
            chosen.append((b, sid))
    rows = []
    for b, sid in chosen:
        es = list(dict.fromkeys(eng[e] for e in links[sid]))[:3]
        alts = sorted({sents[o] for e in links[sid] for o in by_eng[e] if o != sid and o in sents})[:4]
        row = [int(sid), sents[sid], es, b]
        row.append(audio.get(sid))
        if alts:
            row.append(alts)
        rows.append(row)
    texts = [r[1] for r in rows]
    sc = script_of(texts)
    chosen_ids = {r[1]: i for i, r in enumerate(rows)}
    words = []
    for w, c in freq.most_common(2500):
        if not any(ch.isalpha() for ch in w):
            continue
        ex = next((i for i, r in enumerate(rows) if w in tokens(r[1], code)), None)
        words.append([w, c] + ([ex] if ex is not None else []))
        if len(words) >= 2000:
            break
    pack = {
        'code': code, 'name': names.get(code, code), 'script': sc, 'dir': 'rtl' if sc in ('arabic', 'hebrew', 'syriac', 'thaana') else 'ltr',
        'charTokens': code in CHAR_LANGS, 'totalPairs': len(links), 'audioCount': sum(1 for r in rows if r[4]),
        'bands': {b: sum(1 for r in rows if r[3] == b) for b in BANDS},
        'source': 'Tatoeba (tatoeba.org)', 'license': 'Sentences: CC BY 2.0 FR. Audio: licence shown per recording.',
        's': rows, 'words': words,
    }
    with open(os.path.join(OUT, f'{code}.json'), 'w', encoding='utf8') as f:
        json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
    index.append({k2: pack[k2] for k2 in ('code', 'name', 'script', 'dir', 'totalPairs', 'audioCount', 'bands')} | {'selected': len(rows)})
    print(code, len(rows), pack['bands'], 'audio', pack['audioCount'], flush=True)

index.sort(key=lambda x: -x['totalPairs'])
with open(os.path.join(OUT, 'index.json'), 'w', encoding='utf8') as f:
    json.dump({'generated': 'Tatoeba exports of 2026-11-28', 'license': 'CC BY 2.0 FR', 'packs': index}, f, ensure_ascii=False, indent=0)
print('packs:', len(index))
