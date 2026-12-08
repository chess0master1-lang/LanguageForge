"""New words beyond the 5,000 core words: data/vocab-more/<id>.json.

    python -I scripts/vocab/add_words.py <courses.json> <extract root> [ids…]   (courses.json from courses.mjs)

The core list is capped at 5,000 rows and holds many inflected forms (brindar beside brindan). Here a row is a new word
family: the dictionary form, its meaning, and a real translated sentence from the course's packs in which the word occurs
(in any form). Families the course or the core list already teaches are skipped, names too. Commonest first, until the
course reaches TARGET families; nothing is added without a sentence, so some languages end below it. The commonest new
words fill each level's own shortfall (data/readiness.json), the rest are C1. Run readiness.mjs without data/vocab-more first.
"""
import json, os, re, sys, unicodedata
from collections import Counter
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
TARGET, LIMIT = 7500, 60   # a commoner form that is not listed is a function word or a form taught in grammar, not a C1 word
courses = {c['id']: c for c in json.load(open(sys.argv[1], encoding='utf-8'))}; root = sys.argv[2]
ids = sys.argv[3:]
BADGLOSS = re.compile(r'\b(vulgar|offensive|slur|obsolete|archaic|dated|rare|surname|given name|abbreviation|initialism|acronym|misspelling|letter of|alternative (form|spelling)|prostitut|penis|vagina|fuck|shit)\b|^a form of|^(first|second|third)-person|^(plural|singular|inflection|genitive|dative|accusative|past participle|present participle|gerund|feminine|masculine|neuter) ', re.I)
TONE = re.compile('[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]'); PINYIN = re.compile("^[a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜüńňǹ' ’]+$")
READY = {l['id']: l['levels'] for l in json.load(open('data/readiness.json', encoding='utf-8'))['languages']}
GOAL = {'A1': 500, 'A2': 1200, 'B1': 2500, 'B2': 4500}


def bare(w):
    """Dictionary stress marks and vowel points are not part of ordinary spelling: коро́ткий → короткий, مِن → من."""
    return re.sub('[ً-ْٰ]', '', unicodedata.normalize('NFC', re.sub('(?<=[Ѐ-ӿ])[̀́]', '', unicodedata.normalize('NFC', w))))


os.makedirs('data/vocab-more', exist_ok=True)
for cid in ids:
    c = courses[cid]; data = json.load(open(f'data/vocab/{cid}.json', encoding='utf-8'))
    B.ROMAN.clear(); B.EXAMPLES.clear()
    own = B.load_dict(f'{root}/wikt/{cid}.tsv'); B.load_dict(f'{root}/trans/{cid}.tsv', '', own)
    have = {k.lower() for k in c.get('known', [])}
    for r in data['words']: have |= {r[0].lower(), (r[7] or r[0]).lower()}
    families = len({k.lower() for k in c.get('known', [])} | {(r[7] or r[0]).lower() for r in data['words']})
    seg = cid in B.SEG_LANGS or c.get('chars'); heads = set(own) if seg else None; maxlen = min(6, max(map(len, heads), default=1)) if seg else 0
    freq, up, mid, named, ex = Counter(), Counter(), Counter(), Counter(), {}
    for code in c['packs']:
        p = f'data/packs/{code}.json'
        if not os.path.exists(p): continue
        for row in json.load(open(p, encoding='utf-8'))['s']:
            text, en = row[1], row[2]
            if not en or not text: continue
            nm = bool(B.TATOEBA_NAMES.search(' '.join(en)))
            for k, t in enumerate(B.segment(text, heads, maxlen) if seg else B.word_tokens(text)):
                w = t if seg else t.lower()
                if any(ch.isdigit() for ch in w): continue
                freq[w] += 1; named[w] += nm
                if k and not seg: mid[w] += 1; up[w] += t[:1] != t[:1].lower()
                s = abs(len(text) - 60) + (0 if len(text) <= 150 else 300)
                if w not in ex or s < ex[w][0]: ex[w] = (s, text, en[0])
    script = Counter(B.script_of(w) for w, _ in freq.most_common(400) if B.script_of(w)).most_common(1)[0][0]
    rows, why = [], Counter()
    for w, n in freq.most_common():
        if n > LIMIT: continue
        if families + len(rows) >= TARGET: break
        if seg and n < 2: continue   # one occurrence may be a wrong cut
        if w in have or len(w) < (2 if seg else 3) or B.script_of(w) != script or unicodedata.category(w[0])[0] == 'M': continue
        if cid != 'de' and cid != 'lb' and mid[w] and up[w] > 0.5 * mid[w]: continue
        if n >= 2 and named[w] >= 0.9 * n: continue
        g = B.gloss_for(w, own)
        if not g: why['no entry'] += 1; continue
        lemma = g[2] or w
        plain = bare(lemma)
        if lemma.lower() in have or plain.lower() in have: continue
        if g[2]:
            g = B.gloss_for(lemma, own)
            if not g or g[2]: why['no lemma entry'] += 1; continue
        first = re.split(r'[;(]', g[0])[0].strip()
        if not first or BADGLOSS.search(g[0]) or B.ABBREV.match(g[0]) or (re.match(r'[A-Z]', first) and g[1] in ('', 'noun', 'name')) or g[1] in ('name', 'letter', 'character', 'suffix', 'prefix', 'symbol', 'particle'): why['meaning'] += 1; continue
        if len(ex[w][1]) > 260: continue
        have |= {w, lemma.lower(), plain.lower()}; roman = B.ROMAN.get(lemma, ''); lemma = plain
        if cid == 'zh' and not (PINYIN.match(roman) and TONE.search(roman)): continue   # Hokkien and other readings
        if cid in ('de', 'lb') and g[1] == 'noun' and lemma[:1].islower() and (mid[w] == 0 or up[w] > 0.5 * mid[w] or lemma.capitalize() in own): lemma = lemma.capitalize()
        rows.append([lemma, g[0], g[1], 'C1', n, ex[w][1], ex[w][2][:200], '', roman])
    i = 0; extra = 0
    for L, want in GOAL.items():
        need = max(0, want + 40 - READY.get(cid, {}).get(L, {'words': want})['words'] - extra)
        for r in rows[i:i + need]: r[3] = L
        i += need; extra += need
    if len(rows) < 60: print(cid, 'families', families, 'only', len(rows)); continue
    B.write_json(f'data/vocab-more/{cid}.json', {'id': cid, 'credit': 'Wiktionary (CC BY-SA 4.0)', 'fields': data['fields'][:9], 'words': rows})
    print(cid, 'families', families, '+', len(rows), '| freq', rows[0][4], '→', rows[-1][4], '|', '; '.join(f'{r[0]}: {r[1][:35]}' for r in rows[5::max(1, len(rows) // 7)]), dict(why), flush=True)
