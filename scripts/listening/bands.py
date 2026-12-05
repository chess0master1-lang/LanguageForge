"""Estimated CEFR band for a dictation sentence (OpenSLR, Common Voice): the higher of a length estimate and a word-frequency
estimate from the course's core-word list (data/vocab/<id>.json, 5,000 words banded by corpus frequency). An ESTIMATE for
sorting practice material, never a CEFR measurement of the clip; packs that use it say so in their note.

    from bands import Bander; b = Bander('gl', chars=False); b.band('Bo día, como estás?')  → 'A1'
"""
import json, os, re

WORD = re.compile(r'[^\W\d_]+', re.UNICODE)
BANDS = ['A1', 'A2', 'B1', 'B2', 'C1']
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
        self.coverage = None
        self.has_list = bool(self.level) and not chars   # letter-counted scripts have no word boundaries to look up; calibrate() may switch this off

    def length_band(self, text):
        if self.chars:
            n = len([c for c in text if c.isalpha()]); table = LEN_CHARS
        else:
            n = len(WORD.findall(text)); table = LEN_WORDS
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
            toks = [x.lower() for x in WORD.findall(t)]
            if toks: cov.append(sum(x in self.level for x in toks) / len(toks))
        self.coverage = sum(cov) / len(cov) if cov else 0
        self.has_list = self.coverage >= 0.5
        return self.has_list

    def frequency_band(self, text):
        """Band below which 85% of the sentence's listed words fall (the list bands words by corpus frequency); a sentence
        whose words are mostly outside the 5,000 most frequent moves up one band. Names and unlisted inflections are
        otherwise ignored. None when the list is unusable or the sentence has fewer than two listed words."""
        if not self.has_list: return None
        toks = [t.lower() for t in WORD.findall(text)]
        known = sorted(BANDS.index(self.level[t]) for t in toks if t in self.level)
        if len(known) < 2: return None
        i = known[max(0, -(-85 * len(known) // 100) - 1)]
        if (len(toks) - len(known)) / len(toks) >= 0.5: i = min(i + 1, len(BANDS) - 1)
        return BANDS[i]

    def band(self, text):
        lb = self.length_band(text); fb = self.frequency_band(text)
        if fb is None: return lb
        return BANDS[max(BANDS.index(lb), BANDS.index(fb))]

    def basis(self):
        return 'sentence length and word frequency (core-word list)' if self.has_list else 'sentence length'
