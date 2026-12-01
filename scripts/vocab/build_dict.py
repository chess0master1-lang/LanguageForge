"""English → language dictionaries for every course (data/dict/<id>.json), for “How do I say …?” search in the app.

Usage: python -I scripts/vocab/build_dict.py <trans_dir> [vocab_dir] [out_dir]

Sources, both English Wiktionary (CC BY-SA 4.0 / GFDL):
  1. translation tables (<trans_dir>/<id>.tsv: target word, pos, “english (sense)”, …, romanisation) — English word → translations
  2. the course's core words (data/vocab/<id>.json): each short sense of a gloss (“house; home” → house, home) points back to the word
Language → English needs nothing new: the app's Vocabulary Vault already searches the course's words and looks up any other
word live on Wiktionary.

Output: {"id", "source", "license", "n", "en": {english: [[word, pos, sense, romanisation], …]}} — at most 3 words per
English entry (words whose main meaning it is first, then by frequency); the 8,000 most frequent English words, at most MAX_EN entries.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_vocab import english_ranks   # English word frequency from the app's own English sentences

TRANS = sys.argv[1]
COURSES = os.environ.get('LF_COURSES', '')   # courses.json from scripts/vocab/courses.mjs: the words each course teaches
VOCAB = sys.argv[2] if len(sys.argv) > 2 else 'data/vocab'
OUT = sys.argv[3] if len(sys.argv) > 3 else 'data/dict'
MAX_EN, PER = 6000, 3
SENSE = re.compile(r'^[a-z][a-z \'-]{0,30}$')   # a plain English word or short phrase


def short_senses(gloss):
    for part in re.split(r';|,', gloss):
        part = re.sub(r'\([^)]*\)', '', part.split(' — ')[-1]).strip().lower()
        part = re.sub(r'^(to|a|an|the)\s+', '', part)
        if part and SENSE.match(part) and len(part.split()) <= 3: yield part


os.makedirs(OUT, exist_ok=True)
EN_RANK = english_ranks()


def basic(h):   # how basic an English entry is: its rarest word decides (“look after” is as rare as “after”)
    return max(EN_RANK.get(w, 10 ** 6) for w in h.split())


index = json.load(open(os.path.join(VOCAB, 'index.json'), encoding='utf-8'))
TAUGHT = {c['id']: set(c.get('known', [])) for c in json.load(open(COURSES, encoding='utf-8'))} if COURSES else {}
total = 0
for entry in index:
    cid = entry['id']
    en = {}

    def add(head, row):
        lst = en.setdefault(head, [])
        if all(r[0] != row[0] for r in lst): lst.append(row)

    vpath0 = os.path.join(VOCAB, cid + '.json')
    rank = {r[0]: i for i, r in enumerate(json.load(open(vpath0, encoding='utf-8'))['words'])} if os.path.exists(vpath0) else {}
    tpath = os.path.join(TRANS, cid + '.tsv')
    if os.path.exists(tpath):
        for line in open(tpath, encoding='utf-8'):
            p = line.rstrip('\n').split('\t')
            if len(p) < 3 or not p[0] or not p[2]: continue
            head = re.sub(r'^(to|a|an|the)\s+', '', p[2].split(' (')[0].split(';')[0].strip().lower())
            sense = (re.search(r'\(([^)]*)\)', p[2]) or [None, ''])[1][:40]
            if head and SENSE.match(head): add(head, [p[0], p[1], sense, p[5] if len(p) > 5 else ''])
    vpath = os.path.join(VOCAB, cid + '.json')
    words = json.load(open(vpath, encoding='utf-8'))['words'] if os.path.exists(vpath) else []
    first = {r[0]: next(short_senses(r[1]), '') for r in words}   # each word's main meaning
    taught = TAUGHT.get(cid, set())   # words the course itself teaches come first (Hindi पानी, Russian дом)
    for r in words:   # frequency order: common words first within each English entry
        if ' — ' in r[1] or 'form of' in r[1]: continue   # inflected forms (ando, andaba) are not dictionary answers
        for head in short_senses(r[1]):
            add(head, [r[0], r[2], '', r[8] if len(r) > 8 else ''])
    # most useful English entries first: shortest, then alphabetical; cap the size
    keep = sorted(en, key=lambda h: (basic(h), len(h), h))[:MAX_EN]
    for h in keep:   # the words learners meet most often first (core-word frequency), rare synonyms last
        en[h] = sorted(en[h], key=lambda r: (0 if r[0] in taught else 1, 0 if first.get(r[0]) == h else 1, rank.get(r[0], 10 ** 6)))[:PER]   # eau before pleurer for “water”
    out = {'id': cid, 'source': 'English Wiktionary translation tables and the course’s core-word meanings (via kaikki.org / wiktextract)',
           'license': 'Wiktionary text CC BY-SA 4.0 and GFDL', 'n': len(keep), 'en': {h: en[h] for h in sorted(keep)}}
    with open(os.path.join(OUT, cid + '.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    total += len(keep)
    print(cid, len(keep), flush=True)
print('total English entries', total)
