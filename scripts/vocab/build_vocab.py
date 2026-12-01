"""Build frequency-ranked core vocabulary for every course from the sentence packs already in the app.

    python scripts/vocab/build_vocab.py <courses.json> <wiktionary-extract-dir> [out-dir=data/vocab] [translation-tables-dir] [panlex-dir]

* courses.json — produced by scripts/vocab/courses.mjs: [{id, name, packs: [...], chars, known: [...]}, ...]
* wiktionary-extract-dir — one <id>.tsv per course: headword \t pos \t gloss | gloss \t form-of lemmas
  (streamed from the kaikki.org English-Wiktionary extract; Wiktionary text is CC BY-SA 4.0 / GFDL).

For each course: count word frequencies in its real sentences (Tatoeba, FLORES-200, NLLB-Seed, scripture packs),
drop numbers, names and words the authored course already teaches, look each word up in Wiktionary (following
“form of” links to the lemma), and keep up to MAX_WORDS glossed words with the shortest real example sentence and
its English translation. Bands are estimates from frequency rank. Nothing is invented: words without a dictionary
entry are left out rather than guessed.
"""
import json, os, re, sys, time, unicodedata
from collections import Counter, defaultdict

MAX_WORDS = 5000
BANDS = [(500, 'A1'), (1200, 'A2'), (2500, 'B1'), (4000, 'B2'), (10 ** 9, 'C1')]
SEG_LANGS = {'zh', 'yue', 'ja', 'nan', 'th', 'lo', 'km', 'my', 'bo', 'dz', 'lzh', 'wuu', 'hak'}


def is_word_char(ch):
    cat = unicodedata.category(ch)
    return cat[0] in 'LM' or ch in "'’-‌‍"


def word_tokens(text):
    out, cur = [], []
    for ch in text:
        if is_word_char(ch): cur.append(ch)
        elif cur: out.append(''.join(cur)); cur = []
    if cur: out.append(''.join(cur))
    return [t.strip("'’-") for t in out if t.strip("'’-")]


def segment(text, heads, maxlen):
    """Greedy longest match against dictionary headwords, for scripts written without spaces."""
    out, i, n = [], 0, len(text)
    while i < n:
        ch = text[i]
        if not unicodedata.category(ch)[0] in 'LM': i += 1; continue
        for L in range(min(maxlen, n - i), 0, -1):
            w = text[i:i + L]
            if L == 1 or w in heads:
                out.append(w); i += L; break
    return out


EXAMPLES = {}   # (label, headword) -> [example, English] from Wiktionary usage examples
ROMAN = {}      # headword -> romanisation given in the translation tables


AUTHORED = {'name': 'LanguageForge', 'short': 'authored, awaiting native-speaker review',
            'source': 'a short list authored for LanguageForge (scripts/vocab/authored), awaiting native-speaker review, for words no open dictionary covers',
            'license': 'LanguageForge authored glosses (original work, awaiting native-speaker review)'}
AUTSHUMATO = {'name': 'Autshumato', 'short': 'CC BY 2.5 ZA',
              'source': 'Autshumato Multilingual Word and Phrase Translations (CTexT, North-West University, via SADiLaR)',
              'license': 'Autshumato word lists CC BY 2.5 South Africa'}


def load_dict(path, label='', d=None):
    """Load an extract. A label (e.g. 'Hindi') marks glosses taken from a related language's dictionary."""
    d = d if d is not None else defaultdict(list)
    if not os.path.exists(path): return d
    with open(path, encoding='utf-8') as f:
        for line in f:
            p = line.rstrip('\n').split('\t')
            if len(p) < 3: continue
            w, pos, gl = p[0], p[1], p[2]
            if label: gl = ' | '.join(f'({label}) {g}' for g in gl.split(' | '))
            forms = p[3].split(',') if len(p) > 3 and p[3] else []
            if len(p) > 4 and ' ⟶ ' in p[4] and (label, w) not in EXAMPLES: EXAMPLES[(label, w)] = p[4].split(' ⟶ ', 1)
            if len(p) > 5 and p[5] and not label: ROMAN.setdefault(w, p[5])
            d[w].append((pos, gl, forms))
            # aliases (marked with a 4th field) are used only when the exact headword has no entry of its own
            bare = strip_vowel_marks(w)                 # unvocalised Arabic/Hebrew text matches vocalised headwords as an equal
            if bare and bare != w: d[bare].append((pos, gl, forms))
            alias = {w.lower()} - {w, bare}
            if w[:1] == '-' and len(w) > 2: alias.add(w.lstrip('-'))   # verb stems listed as -root
            for a in alias:
                if a: d[a].append((pos, gl, forms, 'alias'))
    return d


VOWEL_MARKS = re.compile('[֑-ׇً-ْٰۡܰ-݊]')   # Hebrew niqqud, Arabic/Syriac harakat


def strip_vowel_marks(w):
    return VOWEL_MARKS.sub('', w)


# Related-language dictionaries used (and labelled) when a course’s own Wiktionary coverage is thin.
FALLBACK = {'bho': ('hi', 'Hindi'), 'mai': ('hi', 'Hindi'), 'pnb': ('ur', 'Urdu'), 'yue': ('zh', 'Mandarin'), 'nan': ('zh', 'Mandarin'),
            'acm': ('arb', 'MSA'), 'ars': ('arb', 'MSA'), 'acw': ('arb', 'MSA'), 'apd': ('arb', 'MSA'), 'ayl': ('arb', 'MSA'),
            'afb': ('arb', 'MSA'), 'ajp': ('arb', 'MSA'), 'apc': ('arb', 'MSA'), 'aeb': ('arb', 'MSA'), 'ary': ('arb', 'MSA'), 'arz': ('arb', 'MSA'),
            'hyw': ('hy', 'Eastern Armenian'), 'nno': ('nb', 'Bokmål'), 'scn': ('it', 'Italian'), 'vec': ('it', 'Italian'),
            'fur': ('it', 'Italian'), 'sc': ('it', 'Italian'), 'ast': ('es', 'Spanish'),
            'min': ('id', 'Indonesian'), 'gcf': ('fr', 'French'), 'mfe': ('fr', 'French'), 'kea': ('pt', 'Portuguese'), 'war': ('tl', 'Tagalog')}
DICT_TARGET = 5000   # courses with fewer corpus words are topped up with their own dictionary headwords to this size
CONTENT_POS = {'noun', 'verb', 'adj', 'adv', 'pron', 'prep', 'conj', 'num', 'intj', 'particle', 'postp', 'det', 'phrase'}
EN_STOP = {'to', 'a', 'an', 'the', 'of', 'or', 'and', 'in', 'on', 'one', 'who', 'that', 'which', 'with', 'for', 'be', 'is', 'it',
           'by', 'as', 'at', 'from', 'something', 'someone', 'used', 'form', 'plural', 'singular', 'alternative', 'spelling',
           'obsolete', 'archaic', 'dialectal', 'any', 'some', 'person', 'thing', 'kind', 'type'}


def english_ranks():
    """Rank English words by frequency in the English side of the largest sentence packs."""
    freq = Counter()
    for code in ['spa', 'fra', 'deu', 'ita', 'por', 'rus', 'tur', 'jpn', 'nld', 'pol']:
        p = os.path.join('data', 'packs', code + '.json')
        if not os.path.exists(p): continue
        for row in json.load(open(p, encoding='utf-8'))['s']:
            for en in row[2]: freq.update(re.findall(r'[a-z]+', en.lower()))
    return {w: i for i, (w, _) in enumerate(freq.most_common())}


def gloss_rank(gloss, ranks):
    """Lower = more basic meaning: the commonest content word of the first gloss, penalising long definitions."""
    g = re.sub(r'\([^)]*\)', ' ', gloss.split(' | ')[0].split(';')[0]).lower()
    words = [w for w in re.findall(r'[a-z]+', g) if w not in EN_STOP]
    if not words: return None
    return min(ranks.get(w, 10 ** 6) for w in words[:3]) + 400 * max(0, len(words) - 4)


SKIP_POS = {'fragment', 'name', 'proper noun', 'character', 'symbol', 'punct', 'romanization', 'abbrev', 'suffix', 'prefix', 'infix', 'affix', 'interfix'}


LETTER_NAME = re.compile(r'name of the [^)]*?(letter|character|digraph)|^(\([^)]*\) )?(the )?[a-z -]*letter\b'
                         r'|^(\([^)]*\) )?(the |a )?(hiragana|katakana) (syllable|letter|character)'
                         r'|\((Greek|Latin|Cyrillic|Hebrew|Arabic) letter\)'
                         r'|^[㐀-鿿豈-﫿]+(:|$)', re.I)   # “mu (Greek letter)”; a bare hanja/kanji spelling “割:” is a homograph   # “The hiragana syllable が”


def clean(g):
    g = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', g)          # [[target|text]] -> text
    g = re.sub(r'\[\[[^\]]*$', '', g).replace(']]', '')               # a link cut off by truncation
    g = re.sub(r'\[\[([^\][]*)\]', r'\1', g).replace('[[', '')          # half-closed links: “to go [[forward],”
    g = re.sub(r'<[^>]*(>|$)', '', g)                                   # HTML tags and tags cut off (“10<s”)
    g = g.replace('_((', ' (').replace('))', ')')                    # Swahili “class_((IX))” -> “class (IX)”
    g = re.sub(r'\{\{[^}]*\}\}', '', g)
    g = re.sub(r'^(\[[^\]]*\]\s*;?\s*)+', '', g)                         # leading usage tags like “[with prepositional]”
    # drop parts written in rare scripts (PanLex lists some English expressions in Deseret)
    g = '; '.join(x for x in g.split('; ') if not any(ord(ch) > 0xFFFF for ch in x))
    return re.sub(r'\s+', ' ', g).strip(' ;')


TONE_MARKS = {'\u0300', '\u0301', '\u0302', '\u0304', '\u030c', '\u030b', '\u030f'}   # grave, acute, circumflex, macron, caron…


def tone_key(w):
    """A comparison key that ignores tone marks (Igbo gịnị̄ = gịnị) but keeps letters such as ị, ñ, ö."""
    return unicodedata.normalize('NFC', ''.join(ch for ch in unicodedata.normalize('NFD', w.lower()) if ch not in TONE_MARKS))


def script_of(word):
    for ch in word:
        if unicodedata.category(ch)[0] == 'L':
            name = unicodedata.name(ch, '')
            return 'CJK' if name.startswith(('CJK', 'HIRAGANA', 'KATAKANA')) else name.split(' ')[0]
    return ''


ABBREV = re.compile(r'^(\([^)]*\) )?(initialism|abbreviation|acronym|clipping|contraction) of\b', re.I)
NAME_SENSE = re.compile(r'^(\([^)]*\) )?(an? )((male|female|unisex|common) )*(given name|surname|place name|placename)\b', re.I)   # “A female given name.” (not “surname, family name”)
ROMAN_OF = re.compile(r'^(\([^)]*\) )?romani[sz]ation of (\S+)', re.I)
MISSPELL = re.compile(r'^(\([^)]*\) )?((common |rare |deliberate )?misspelling of\b|n/a\b)', re.I)   # a misspelling is not a meaning to learn
SPELLING_OF = re.compile(r'^(\([^)]*\) )?(obsolete|archaic|dated|nonstandard|alternative|rare|eye[- ]dialect) (spelling|form) of\b', re.I)
USAGE_NOTE = re.compile(r'(only used|used|the \w+ (direct|indirect|subject|object)|the inanimate|indicates|denotes|denoting|expresses)\b', re.I)
# characters who appear in thousands of Tatoeba sentences; a token found almost only alongside one of them in the English is that name
TATOEBA_NAMES = re.compile(r'\b(Tom|Mary|John|Alice|Sami|Layla|Fadil|Mennad|Baya|Ziri|Rima|Yanni|Dania|Skura|Salima|Rami|Ken|Jim|Mike|Bob|Jack)\b')


def roman_target(g, d):
    """“romanization of ꦩꦠꦼꦤꦶ” → that word's meaning when the dictionary has it, else nothing."""
    m = ROMAN_OF.match(g)
    if not m: return g
    t = [e for e in d.get(m.group(2).strip(';,.'), []) if not ROMAN_OF.match(clean(e[1].split(' | ')[0]))]
    return clean(t[0][1].split(' | ')[0]) if t else None


PREFER = {}          # word → English headwords it is listed as a translation of (translation tables)
TRANS_GLOSSES = set()   # glosses that came from the translation tables themselves: never promoted
RANK_BY_TRANS = {'arb', 'fa', 'ur'}   # checked: unvocalised Arabic homographs (حرب “war”), Persian, Urdu; not Hebrew (חג, הן got worse)
RESOLVED_ALT = set()   # glosses that came from an “X form of Y” pointer
ALT_OF = re.compile(r'^(\([^)]*\) )?((nuqtaless|alternative|archaic|obsolete|dated|nonstandard|informal|uncommon|less common|rare|eye[- ]dialect) )?'
                    r'(form|spelling|variant) of (\S+)\s*(\([^)]*\))?\s*$', re.I)


INFLECTED_OF = re.compile(r'^(.{0,60}?\binflected form of) (-?\w+)\s*$')


def alt_target(g, d):
    """“nuqtaless form of तरफ़” (nothing else) → “तरफ़: side, direction” when the dictionary has that word's meaning.
    “mi class (IV) inflected form of -ako” → “mi class (IV) inflected form of -ako — -ako: your”."""
    mi = INFLECTED_OF.match(g)
    if mi:
        for e in d.get(mi.group(2), []):
            if e[0] in SKIP_POS - {'suffix', 'prefix'}: continue
            first = clean(e[1].split(' | ')[0])
            # a stem like -a is both “of” and a verb ending: never attach a grammatical-ending sense as the meaning
            if first and not INFLECTED_OF.match(first) and not ALT_OF.match(first) and not re.search(r'\b(ending|suffix|affix|marker|inflection)\b', first, re.I):
                return f'{g} — {mi.group(2)}: {first}'
        return g
    m = ALT_OF.match(g)
    if not m: return g
    target = m.group(5).strip(';,.')
    nfd = unicodedata.normalize('NFD', target)
    # tone marks sit on vowels (and syllabic r): cȑći → crći keeps the letter ć; Arabic شابّ → شاب drops every mark
    tone_free = unicodedata.normalize('NFC', ''.join(ch for i, ch in enumerate(nfd) if not (unicodedata.category(ch) == 'Mn' and i and nfd[i - 1] in 'aeiouAEIOUrR')))
    plain = unicodedata.normalize('NFC', ''.join(ch for ch in nfd if unicodedata.category(ch) != 'Mn'))
    for e in d.get(target, []) or d.get(tone_free, []) or d.get(plain, []):
        if e[0] in SKIP_POS: continue
        first = clean(e[1].split(' | ')[0])
        if first and not ALT_OF.match(first) and not SPELLING_OF.match(first):
            RESOLVED_ALT.add(f'{target}: {first}')
            return f'{target}: {first}'
    return g


def gloss_for(word, d):
    entries = d.get(word) or d.get(word.lower()) or []
    exact = [e for e in entries if len(e) < 4]
    entries = exact or entries                       # an exact headword beats a case-folded / unvocalised alias
    entries = [e for e in entries if e[0] not in SKIP_POS and not LETTER_NAME.search(clean(e[1].split(' | ')[0]))
               and not ABBREV.match(clean(e[1].split(' | ')[0]))]
    if not entries: return None
    lemma_entries = [e for e in entries if not e[2]]
    # short function words (в, में, de…): rare noun senses such as abbreviations or onomatopoeia go last
    # (not in Arabic or Hebrew script, where unvocalised three-letter words are mostly ordinary nouns: حرب “war”)
    if len(word) <= 3 and script_of(word) not in ('ARABIC', 'HEBREW') and any(e[0] not in ('noun', 'name', '') for e in lemma_entries):
        lemma_entries = [e for e in lemma_entries if e[0] not in ('noun', 'name', '')]
    if len(word) <= 4:   # function words first: على “on” before the verb “to climb”
        FUNC = ('prep', 'postp', 'pron', 'conj', 'particle', 'det', 'article')
        latin = script_of(word) not in ('CJK', 'HANGUL')   # particle-first is for Japanese / Korean / Chinese particles only
        lemma_entries.sort(key=lambda e: 0 if e[0] in ('particle', 'postp', 'suffix') and not latin else 1 if e[0] in FUNC else 2)   # Japanese の: particle first (not Spanish que)   # Japanese の: particle before pronoun
    lemma_entries.sort(key=lambda e: 2 if SPELLING_OF.match(clean(e[1].split(' | ')[0])) and e[0] not in ('prep', 'postp', 'pron', 'conj', 'particle', 'det', 'article') else 1 if (USAGE_NOTE.match(clean(e[1].split(' | ')[0])) and e[0] not in ('particle', 'postp', 'suffix')) or '(And not)' in e[1] else 0)   # a particle's “indicates …” is its meaning
    heads = PREFER.get(word) or PREFER.get(strip_vowel_marks(word) or word)
    if heads:   # dictionary senses that match an English word this word translates come first
        # a sense that STARTS with the English word (وقت “time (…)”), not one that merely mentions it (“… especially time”)
        starts = lambda g, pos: any(p == pos and re.match(r'(to |a |an |the )?' + re.escape(h) + r'($|\W)', clean(g).lower()) for h, p in heads)   # same part of speech: وقت noun “time”, not verb “to time”
        def lead(e):   # that sense first within its entry
            if e[1] in TRANS_GLOSSES: return e
            gs = e[1].split(' | ')
            hit = [g for g in gs if starts(g, e[0])]
            return ((e[0], ' | '.join(hit + [g for g in gs if g not in hit])) + tuple(e[2:])) if hit else e
        lemma_entries = [lead(e) for e in lemma_entries]
        # a verbal noun is stored as “verbal noun of وَقَتَ | time”: when its sense matches, it is a meaning, not just a form
        promoted = [lead((e[0], e[1], [])) for e in entries if e[2] and e[1] not in TRANS_GLOSSES and any(starts(g, e[0]) for g in e[1].split(' | '))]
        lemma_entries = promoted + lemma_entries
        lemma_entries.sort(key=lambda e: 0 if e[1] not in TRANS_GLOSSES and starts(e[1].split(' | ')[0], e[0]) else 1)
    form_entries = [e for e in entries if e[2] and not all(MISSPELL.match(clean(g)) for g in e[1].split(' | '))]
    # one meaning per part of speech first (so على gives “on” as well as the verb), then further senses
    glosses, seen_pos = [], set()
    for rnd in (0, 1):
        for e in lemma_entries:
            gs = [clean(g) for g in e[1].split(' | ') if clean(g) and not LETTER_NAME.search(clean(g)) and not MISSPELL.match(clean(g)) and not NAME_SENSE.match(clean(g))]
            gs = [alt_target(roman_target(x, d) or '', d) for x in gs]
            gs = [x for x in gs if x]
            gs.sort(key=lambda x: 2 if SPELLING_OF.match(x) else 1 if USAGE_NOTE.match(x) or '(And not)' in x else 0)   # meanings before usage notes and spelling variants
            if not gs: continue
            if rnd == 0 and e[0] not in seen_pos: seen_pos.add(e[0]); g = gs[0]
            elif rnd == 1: g = next((x for x in gs if x not in glosses), None)
            else: continue
            if g and g.lower() not in {x.lower() for x in glosses}: glosses.append(g)
    lemma, pos = None, (lemma_entries or entries)[0][0]
    if form_entries:
        lemma = form_entries[0][2][0]
        stem_ok = SKIP_POS - {'suffix', 'prefix'}   # a lemma may be a stem: Swahili yako → -ako “your”
        base = [e for e in d.get(lemma, []) if len(e) < 4 and not e[2] and e[0] not in stem_ok] or \
               [e for e in d.get(lemma, []) if not e[2] and e[0] not in stem_ok]
        fg = [clean(g) for e in form_entries for g in e[1].split(' | ') if clean(g) and not MISSPELL.match(clean(g))]
        if base:
            lg = clean(base[0][1].split(' | ')[0])
            # one inflection → name it; several (e.g. Hindi है = 2nd and 3rd person) → don't single one out
            what = fg[0] if len(set(fg)) == 1 else 'a form of'
            note = f'{what} — {lemma}: {lg}'
            FUNC_POS = ('prep', 'postp', 'pron', 'conj', 'particle', 'det', 'article')
            be_have = len(word) <= 4 and re.match(r'(to )?(be|have)\b', lg, re.I)   # French est “is”, a “has” before “east”, “she”
            alt_only = glosses and (SPELLING_OF.match(glosses[0]) or ALT_OF.match(glosses[0]) or glosses[0] in RESOLVED_ALT)   # German mir: “dative of ich” before “alternative form of wir”
            if glosses and (be_have or alt_only or len(word) <= 4 and form_entries[0][0] in FUNC_POS and lemma_entries and lemma_entries[0][0] not in FUNC_POS):
                glosses = [note, 'also ' + glosses[0]]   # short function word first: Darija ديال “of” before a rare noun sense
            else:
                glosses = [glosses[0], 'also ' + note] if glosses else [note]   # e.g. Russian том: “volume; also a form of тот”
        elif not glosses: glosses = fg[:1]
        if not lemma_entries: pos = form_entries[0][0]
    glosses = [x for x in glosses if len(word) > 2 or x.strip(' .').lower() != word.lower()]   # “n = N”: a letter, not a meaning (cognates like Pidgin “people” stay)
    if not glosses: return None
    text = '; '.join(glosses[:2])
    if len(text) > 120: text = text[:117].rstrip() + '…'
    return text, pos, lemma if not lemma_entries else None


def write_json(path, obj):
    """Write via a temp file and retry: on Windows a reader (dev server, virus scanner) can briefly lock the target."""
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f: json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
    for attempt in range(20):
        try:
            os.replace(tmp, path); return
        except OSError:
            time.sleep(0.5)
    raise OSError(f'could not replace {path}')


def main():
    courses_path, wikt_dir = sys.argv[1], sys.argv[2]
    out_dir = sys.argv[3] if len(sys.argv) > 3 else 'data/vocab'
    trans_dir = sys.argv[4] if len(sys.argv) > 4 else None
    panlex_dir = sys.argv[5] if len(sys.argv) > 5 else None   # PanLex (CC0) meanings joined to English, for thin languages
    autsh_dir = sys.argv[6] if len(sys.argv) > 6 else None    # Autshumato word lists (CTexT, NWU; CC BY 2.5 ZA), South African languages
    os.makedirs(out_dir, exist_ok=True)
    courses = json.load(open(courses_path, encoding='utf-8'))
    index = []
    ranks = english_ranks()
    for c in courses:
        cid = c['id']
        EXAMPLES.clear(); ROMAN.clear()
        own = load_dict(os.path.join(wikt_dir, cid + '.tsv'))
        # English-Wiktionary translation tables; not for Chinese / Japanese, whose own entries are rich and whose
        # table rows lead with English-side senses (用 “in (indicating language)”)
        if trans_dir and cid not in ('zh', 'yue', 'ja'): load_dict(os.path.join(trans_dir, cid + '.tsv'), '', own)
        PREFER.clear(); TRANS_GLOSSES.clear()
        tpath = os.path.join(trans_dir, cid + '.tsv') if trans_dir else ''
        if cid in RANK_BY_TRANS and tpath and os.path.exists(tpath):
            for line in open(tpath, encoding='utf-8'):
                q = line.rstrip('\n').split('\t')
                if len(q) < 3 or not q[2]: continue
                TRANS_GLOSSES.add(q[2])
                head = q[2].split(' (')[0].split(';')[0].strip().lower()
                if 2 <= len(head) <= 40:
                    PREFER.setdefault(q[0], set()).add((head, q[1]))
                    bare = strip_vowel_marks(q[0])
                    if bare and bare != q[0]: PREFER.setdefault(bare, set()).add((head, q[1]))
        used = ['Wiktionary'] if own else []
        n0 = len(own)
        if panlex_dir: load_dict(os.path.join(panlex_dir, 'joined_' + cid + '.tsv'), '', own)
        if len(own) > n0: used.append('PanLex')
        # extra word lists: joined_<id>.tsv, credited by joined_<id>.credit.json {name, source, license} (default: Autshumato)
        autsh_file = os.path.join(autsh_dir, 'joined_' + cid + '.tsv') if autsh_dir else ''
        extra = None
        if autsh_file and os.path.exists(autsh_file):
            load_dict(autsh_file, '', own)
            cred = autsh_file[:-4] + '.credit.json'
            extra = json.load(open(cred, encoding='utf-8')) if os.path.exists(cred) else AUTSHUMATO
            used.append(extra['name'])
        # authored lists (scripts/vocab/authored/<id>.tsv, awaiting native-speaker review): only words with no entry of their own
        authored = load_dict(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'authored', cid + '.tsv'))
        added = [w for w in authored if not w.startswith('#') and w not in own]
        for w in added: own[w] = authored[w]
        if added: used.append(AUTHORED['name'])
        # authored overrides (scripts/vocab/authored/<id>.override.tsv): replace poor dictionary glosses for listed words
        override = load_dict(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'authored', cid + '.override.tsv'))
        for w in [w for w in override if not w.startswith('#')]: own[w] = override[w]
        if override and AUTHORED['name'] not in used: used.append(AUTHORED['name'])
        if cid in ('zh', 'yue'):   # Chinese single-character words are tagged “character” in Wiktionary: they are words here
            for k in own: own[k] = [(('hanzi',) + e[1:]) if e[0] == 'character' else e for e in own[k]]
        d = defaultdict(list, {k: list(v) for k, v in own.items()})
        if cid in FALLBACK:
            fb, label = FALLBACK[cid]
            load_dict(os.path.join(wikt_dir, fb + '.tsv'), label, d)
        seg =cid in SEG_LANGS or c.get('chars')
        heads = set(d.keys()) if seg else None
        maxlen = min(6, max((len(h) for h in heads), default=1)) if seg else 0
        known = {k.lower() for k in c.get('known', [])}
        freq, upper, mid, ex = Counter(), Counter(), Counter(), {}
        sfreq, with_name = Counter(), Counter()   # sentences containing a token, and those whose English names a Tatoeba character
        for code in c['packs']:
            p = os.path.join('data', 'packs', code + '.json')
            if not os.path.exists(p): continue
            pack = json.load(open(p, encoding='utf-8'))
            for row in pack['s']:
                text, en, band = row[1], row[2], row[3]
                toks = segment(text, heads, maxlen) if seg else word_tokens(text)
                named = bool(en) and bool(TATOEBA_NAMES.search(' '.join(en)))
                for lt in {t if seg else t.lower() for t in toks}:
                    sfreq[lt] += 1
                    if named: with_name[lt] += 1
                for k, t in enumerate(toks):
                    if any(ch.isdigit() for ch in t): continue
                    lt = t if seg else t.lower()
                    freq[lt] += 1
                    if not seg and k > 0:
                        mid[lt] += 1
                        if t[:1].isupper() and t[:1] != t[:1].lower(): upper[lt] += 1
                    # keep the shortest sentence (by characters) as the example, preferring 20–90 characters
                    score = abs(len(text) - 45) + (0 if 12 <= len(text) <= 120 else 200) + (0 if en else 1000)   # dictation rows have no English
                    if lt not in ex or score < ex[lt][0]: ex[lt] = (score, text, '; '.join(en)[:160])
        for (label, w), (t, en) in EXAMPLES.items():
            if not label and w not in ex: ex[w] = (999, t, en)
        cs = Counter(script_of(w) for w in (list(known)[:300] or [w for w, _ in freq.most_common(300)]) if script_of(w))   # taught words first: Levantine packs mix in Arabizi
        corpus_script = cs.most_common(1)[0][0] if cs else ''
        words = []
        for w, n in freq.most_common():
            if len(words) >= MAX_WORDS: break
            if n < 2 or w in known: continue
            if unicodedata.category(w[0])[0] == 'M': continue          # a bare vowel sign or tone mark (Burmese း)
            if not seg and mid[w] and upper[w] > 0.6 * mid[w]: continue   # mostly capitalised mid-sentence → a name
            if sfreq[w] >= 3 and with_name[w] >= 0.9 * sfreq[w]: continue   # Arabic سامي, Hebrew תום, Thai ทอม: Tatoeba names
            if corpus_script and corpus_script != 'LATIN' and script_of(w) == 'LATIN': continue   # English “mouse” inside Arabic text
            if not seg and len(w) < 2 and not w.isalpha(): continue
            if seg and w.isascii(): continue
            if cid in ('th', 'km') and len(w) == 1 and w not in {'ณ'}: continue   # a lone Thai/Khmer consonant is a segmentation fragment   # Latin letters inside Chinese / Japanese / Thai text are not words of the language
            # own dictionary first; a related language’s labelled entry only for longer words (short function words are false friends)
            g = gloss_for(w, own) or (gloss_for(w, d) if cid in FALLBACK and len(w) >= 4 else None)
            if not g: continue
            gloss, pos, lemma = g
            if ABBREV.match(gloss) or (seg and len(w) == 1 and pos in ('', 'letter')): continue
            words.append([w, gloss, pos, n, ex[w][1], ex[w][2], lemma or ''])
        corpus_words = len(words)
        if len(words) < DICT_TARGET:
            # Top up with the language’s own dictionary headwords, most basic English meanings first (freq = 0).
            have = {r[0] for r in words} | known
            have_keys = {tone_key(x) for x in have}
            # the course's script, from its taught words or its corpus, so stray English/other-script entries are skipped
            sample = list(known)[:300] or [w for w, _ in freq.most_common(300)] or list(own)[:300]
            scripts = Counter(script_of(w) for w in sample if script_of(w))
            main_script = scripts.most_common(1)[0][0] if scripts else ''
            alphabet = {ch for w2 in list(freq)[:20000] + list(known) for ch in w2.lower()} | set("'’-")
            cand = []
            for w, entries in own.items():
                if w in have or ' ' in w or w[:1] == '-' or any(ch.isdigit() for ch in w) or (w != w.lower() and w.lower() in own): continue
                if tone_key(w) in have_keys: continue   # same word as one already listed, differing only in tone marks
                if main_script and script_of(w) != main_script: continue
                # only letters the language’s own texts use (drops phonetic transcriptions and OCR slips)
                if len(alphabet) > 25 and any(ch not in alphabet for ch in w.lower()): continue
                lemmas = [e for e in entries if not e[2] and (e[0] in CONTENT_POS or not e[0])]
                if not lemmas: continue
                first = clean(lemmas[0][1].split(' | ')[0])
                if re.match(r'^[A-Z][a-z]+(?:[ ;,][A-Z][a-z]+)*$', first): continue   # proper names (Angola, Estonia)
                r = gloss_rank(lemmas[0][1], ranks)
                if r is not None: cand.append((r, w))
            for r, w in sorted(cand):
                if len(words) >= DICT_TARGET: break
                if tone_key(w) in have_keys: continue
                g = gloss_for(w, own)
                if not g: continue
                have_keys.add(tone_key(w))
                e = EXAMPLES.get(('', w))
                words.append([w, g[0], g[1], 0, e[0] if e else '', e[1] if e else '', g[2] or ''])
        for i, row in enumerate(words):
            row.insert(3, next(b for lim, b in BANDS if i < lim))
            row.append(ROMAN.get(row[0], ''))
        # native word recordings (scripts/listening/build_lingualibre.py): [path, speaker, licence, source] as a 10th field
        amap_path = os.path.join('data', 'audio', 'll', cid + '.json')
        amap = json.load(open(amap_path, encoding='utf-8')) if os.path.exists(amap_path) else {}
        if amap:
            for row in words: row.append(amap.get(row[0]))
        srcs = {'Wiktionary': {'short': 'CC BY-SA 4.0', 'source': 'English Wiktionary (entries and translation tables, via kaikki.org / wiktextract)', 'license': 'Wiktionary text CC BY-SA 4.0 and GFDL'},
                'PanLex': {'short': 'CC0', 'source': 'PanLex (Hugging Face mirror cointegrated/panlex-meanings)', 'license': 'PanLex data CC0 1.0 as published in its snapshots'},
                AUTHORED['name']: AUTHORED, **({extra['name']: extra} if extra else {})}
        credit = ' · '.join(used) + ' (' + ' / '.join(dict.fromkeys(srcs[u]['short'] for u in used)) + ')' if used else ''
        source = 'Word frequencies from the app’s sentence packs; meanings from ' + '; '.join(srcs[u]['source'] for u in used)
        license = '; '.join([srcs[u]['license'] for u in used]
                            + ['example sentences keep their pack licences (Tatoeba CC BY 2.0 FR, FLORES-200 / NLLB-Seed / UD CC BY-SA 4.0)'])
        if cid in FALLBACK: source += f'; some longer words carry a labelled meaning from {FALLBACK[cid][1]} Wiktionary'
        out = {'id': cid, 'source': source, 'license': license, 'credit': credit,
               'fields': ['word', 'gloss', 'pos', 'band', 'freq (0 = ranked by dictionary, not corpus)', 'example', 'exampleEn', 'lemma', 'romanisation'] + (['audio [path, speaker, licence, source]'] if amap else []), 'words': words}
        write_json(os.path.join(out_dir, cid + '.json'), out)
        index.append({'id': cid, 'n': len(words), 'corpus': corpus_words, 'dict': len(own), 'tokens': sum(freq.values())})
        print(cid, len(words), 'corpus', corpus_words, 'dict', len(own), flush=True)
    write_json(os.path.join(out_dir, 'index.json'), index)


if __name__ == '__main__':
    main()
