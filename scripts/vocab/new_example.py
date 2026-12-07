"""Give core words another example sentence: the stored one is unsuitable or only contains the word inside a longer one.

    python -I scripts/vocab/new_example.py <id> <packs,…> <word> …
    python -I scripts/vocab/new_example.py <id> <packs,…> --grim     (A1–A2 words taught with a killing or an insult)

Takes the shortest sentence of the packs (at least three words) that has the word as a whole word and is not the old one or
about violence, death or sex; empties the example when there is none (--grim keeps it).
"""
import json, re, sys
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
cid, packs, words = sys.argv[1], sys.argv[2].split(','), set(sys.argv[3:])
HARD = re.compile(r'\b(kill\w*|dead|die[sd]?|death|suicide|murder\w*|sex\w*|damn\w*|fart\w*|idiot\w*|stupid|bastard\w*|hate[sd]?|penis|drunk|shoot|shot|punch\w*|war)\b', re.I)
GRIM = re.compile(r"\b(kill(s|ed|ing)?|murder\w*|suicide|corpses?|bastards?|idiots?|hanged|stabbed|massacre\w*|torture\w*|beheaded|shot (him|her|me|himself|herself))\b", re.I)
TOPIC = re.compile('kill|murder|death|die|blood|crime|dead|war|idiot|fool', re.I)   # the word itself is about it
path = f'data/vocab/{cid}.json'; data = json.load(open(path, encoding='utf-8')); grim = '--grim' in words
if grim: words = {r[0] for r in data['words'] if r[3] in ('A1', 'A2') and GRIM.search(r[6] or '') and not TOPIC.search(r[1])}
if not words: sys.exit()
sents = sorted(((r[1], r[2][0]) for p in packs for r in json.load(open(f'data/packs/{p}.json', encoding='utf-8'))['s'] if r[2]), key=lambda s: len(s[0]))
for r in data['words']:
    if r[0] not in words: continue
    new = next(((t, e) for t, e in sents if t != r[5] and not HARD.search(e) and len(t.split()) > 2 and r[0] in B.word_tokens(t.lower())), ('', ''))
    if grim and not new[0]: continue
    print(cid, r[0], '|', r[6], '→', *new); r[5], r[6] = new
B.write_json(path, data)
