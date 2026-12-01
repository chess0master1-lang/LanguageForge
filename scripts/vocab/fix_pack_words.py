"""Recount the `words` list of packs whose script uses combining vowel signs (Indic, Sinhala…): the original
builders split words at those signs. Counts come from the pack's own sentences; format [word, count, first row]."""
import json, glob, os, re, sys
from collections import Counter
sys.path.insert(0, os.path.dirname(__file__))
from build_vocab import word_tokens
SCRIPTS = {'devanagari', 'bengali', 'gurmukhi', 'gujarati', 'oriya', 'odia', 'tamil', 'telugu', 'kannada', 'malayalam', 'sinhala'}
for path in sorted(glob.glob('data/packs/*.json')):
    if path.endswith('-index.json'): continue
    with open(path, encoding='utf-8') as f: pack = json.load(f)
    if pack.get('charTokens') or pack.get('script') not in SCRIPTS: continue
    freq, first = Counter(), {}
    for i, r in enumerate(pack['s']):
        for t in word_tokens(r[1].lower()):
            freq[t] += 1; first.setdefault(t, i)
    old = len(pack.get('words', []))
    pack['words'] = [[w, n, first[w]] for w, n in freq.most_common(2000)]
    with open(path, 'w', encoding='utf-8') as f: json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
    print(os.path.basename(path), old, '->', len(pack['words']), pack['words'][:3])
