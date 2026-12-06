"""Estimated CEFR band for a dictation sentence (OpenSLR, Common Voice): the higher of a length estimate and a word-frequency
estimate from the course's core-word list (data/vocab/<id>.json, 5,000 words banded by corpus frequency). An ESTIMATE for
sorting practice material, never a CEFR measurement of the clip; packs that use it say so in their note.

    from bands import Bander; b = Bander('gl', chars=False); b.band('Bo día, como estás?')  → 'A1'
"""
import json, os, re, unicodedata

WORD = re.compile(r'[^\W\d_]+', re.UNICODE)


def tokens(text):
    """Words as runs of letters AND combining marks (vowel signs, viramas, tone marks) plus ZWJ/ZWNJ. Python's word
    class treats combining marks as separators, which splits Indic, Southeast Asian and other words into fragments."""
    out, cur = [], ''
    for ch in text:
        if unicodedata.category(ch)[0] in 'LM' or ch in '‌‍': cur += ch
        elif cur: out.append(cur); cur = ''
    if cur: out.append(cur)
    return out



ABUGIDA = [(0x0900, 0x0DFF), (0x0E00, 0x0EFF), (0x1000, 0x109F), (0x1200, 0x139F), (0x1780, 0x17FF), (0x1B00, 0x1BFF), (0xA980, 0xA9DF)]


def abugida(text):
    """True when most letters are in Brahmic, Southeast Asian or Ethiopic blocks: there the letter count (vowel signs
    are combining marks, not letters) approximates syllables, a fairer length measure than words."""
    ls = [ord(c) for c in text if unicodedata.category(c)[0] == 'L']
    return bool(ls) and sum(any(a <= c <= b for a, b in ABUGIDA) for c in ls) / len(ls) > 0.5


BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
TAUGHT = json.load(open(os.environ['LF_TAUGHT'], encoding='utf-8')) if os.environ.get('LF_TAUGHT') else {}   # scripts/listening/taught.mjs
LEN_WORDS = [(5, 'A1'), (8, 'A2'), (11, 'B1'), (15, 'B2')]        # words
LEN_CHARS = [(15, 'A1'), (25, 'A2'), (40, 'B1'), (60, 'B2')]      # letters, scripts without word spaces


class Bander:
    def __init__(self, cid, chars=False, root='.'):
        self.chars = chars
        self.level = {}
        p = os.path.join(root, 'data', 'vocab', f'{cid}.json')
        if os.path.exists(p):
            for w in json.load(open(p, encoding='utf-8'))['words']:
                self.level.setdefault(w[0].lower(), w[3])
        self.taught = bool(TAUGHT.get(cid))
        if cid == 'vi':   # tokens are syllables: grade the parts of listed compounds too
            for w, b in list(self.level.items()):
                for t in tokens(w): self.level.setdefault(t, b)
        for w, b in TAUGHT.get(cid, {}).items():   # the list leaves out what the course teaches (jag, är, inte): the easiest words
            if b in BANDS and BANDS.index(b) < BANDS.index(self.level.get(w, 'C1')) or w not in self.level: self.level[w] = b if b in BANDS else 'C1'
        self.coverage = None
        self.unknown_counts = True
        self.has_list = bool(self.level) and not chars   # letter-counted scripts have no word boundaries to look up; calibrate() may switch this off

    def length_band(self, text):
        if self.chars or abugida(text):   # letters ≈ syllables; word counts mislead for long agglutinated words
            n = len([c for c in text if c.isalpha()]); table = LEN_CHARS
        else:
            n = len(tokens(text)); table = LEN_WORDS
        for lim, b in table:
            if n <= lim: return b
        return 'C1'

    def calibrate(self, texts):
        """Use the word list only where it covers the material: mean share of tokens it knows ≥ 0.5 over the pack's
        sentences (lists are built from the course's own sentence packs, so inflection-rich or differently tokenised
        corpora can fall below that; then length alone is used and the note says so)."""
        if not self.level or self.chars: self.has_list = False; return self.has_list
        cov = []
        for t in texts:
            toks = [x.lower() for x in tokens(t)]
            if toks: cov.append(sum(x in self.level for x in toks) / len(toks))
        self.coverage = sum(cov) / len(cov) if cov else 0
        self.has_list = self.coverage >= 0.25   # below that the list says too little about this corpus
        self.unknown_counts = self.coverage >= 0.5   # where the list covers less, unknown tokens are mostly inflected forms, not rare words
        return self.has_list

    def frequency_band(self, text):
        """Band below which 85% of the sentence's listed words fall (the list bands words by corpus frequency); a sentence
        whose words are mostly outside the 5,000 most frequent moves up one band. Names and unlisted inflections are
        otherwise ignored. None when the list is unusable or the sentence has fewer than two listed words."""
        if not self.has_list: return None
        toks = [t.lower() for t in tokens(text)]
        known = sorted(BANDS.index(self.level[t]) for t in toks if t in self.level)
        if len(known) < 2: return None
        i = known[max(0, -(-85 * len(known) // 100) - 1)]
        if self.unknown_counts and (len(toks) - len(known)) / len(toks) >= 0.5: i = min(i + 1, len(BANDS) - 1)
        return BANDS[i]

    def known_share(self, text):
        toks = [t.lower() for t in tokens(text)]
        return sum(t in self.level for t in toks) / len(toks) if toks else 0

    def band(self, text):
        lb = self.length_band(text); fb = self.frequency_band(text)
        i = max(BANDS.index(lb), BANDS.index(fb) if fb else 0)
        # beginner bands need evidence: a clip whose words are mostly not on the frequency list (rare words, names,
        # unlisted inflections) is not called A1–A2 on length alone; it starts at B1
        if self.level and not self.chars and self.known_share(text) < 0.5: i = max(i, BANDS.index('B1'))
        return BANDS[i]

    def gradable(self, text, band):
        """False for a clip of beginner length (at most five words) whose estimate is B1 or higher. Its words are only
        missing from the list or rare; two or three such words are not B1 listening, and nothing shows they are A1 either,
        so the clip is left out. Scripts measured in letters (chars) have no word list and are graded by length alone."""
        return self.chars or BANDS.index(band) < BANDS.index('B1') or self.length_band(text) != 'A1'

    def basis(self):
        if not self.has_list: return 'sentence length only (the core-word list covers too little of this corpus)'
        return f'sentence length and word frequency (core-word list{" and taught words" if self.taught else ""}, {round(100 * self.coverage)}% token coverage)' if self.coverage is not None else 'sentence length and word frequency (core-word list)'
