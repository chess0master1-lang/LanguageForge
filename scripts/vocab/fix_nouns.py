"""Nouns for the core words of languages that write them with a capital (German, Luxembourgish, Low German …).

    python -I scripts/vocab/fix_nouns.py <extract_root> <nouns.jsonl> [--write] <ids…>

build_vocab.py took a word that is capitalised inside a sentence for a name, so the German list had 21 nouns in 5,000 and
not Haus or Geld; elsewhere nouns were listed in lower case. Here every capitalised token of the course's sentences that
Wiktionary has as a common noun is counted and placed by frequency among the existing rows, with “(das) house” when the
entry gives one gender; a lower-case row whose only dictionary headword is the capitalised noun gets its capital. Words the
course teaches itself, reviewed meanings and all other rows stay; the list keeps at most 5,000 words.
<extract_root>: output of extract_language.py. <nouns.jsonl>: {"l": language code, "w": noun, "t": gender tags, "f": form-of}.
"""
import json, os, re, sys
from collections import Counter, defaultdict
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
root, nouns, write = sys.argv[1], sys.argv[2], '--write' in sys.argv
ids = [a for a in sys.argv[3:] if not a.startswith('--')]
ART = {'de': {'masculine': 'der', 'feminine': 'die', 'neuter': 'das'}, 'lb': {'masculine': 'den', 'feminine': 'd’', 'neuter': 'd’'}}
courses = {c['id']: c for c in json.load(open(os.environ['LF_COURSES'], encoding='utf-8'))}
sex = defaultdict(set); lemma_noun = set()
for line in open(nouns, encoding='utf-8'):
    e = json.loads(line); c = {'nds-de': 'nds'}.get(e['l'], e['l'])
    if not e['f']: lemma_noun.add((c, e['w'])); sex[(c, e['w'])] |= set(e['t']) & {'masculine', 'feminine', 'neuter'}
for cid in ids:
    path = f'data/vocab/{cid}.json'; data = json.load(open(path, encoding='utf-8')); rows = data['words']; c = courses[cid]
    heads = defaultdict(list)   # exact headwords only, no lower-case aliases
    forms = defaultdict(list)
    for kind in ('wikt', 'trans'):
        for line in open(f'{root}/{kind}/{cid}.tsv', encoding='utf-8'):
            p = line.rstrip('\n').split('\t')
            if len(p) > 2: heads[p[0]].append((p[1], p[2], p[3].split(',') if len(p) > 3 and p[3] else []))
            if kind == 'wikt' and len(p) > 2 and p[1] == 'noun': forms[p[0]].append(bool(len(p) > 3 and p[3]))
    common = {w for w, es in heads.items() if w[:1].isupper() and w[1:] == w[1:].lower() and len(w) > 2 and any(e[0] == 'noun' for e in es)}
    known = {re.sub(r"^(der|die|das|den|dat|d'|d’)\s*", '', k, flags=re.I) for k in c['known']}; low = {k.lower() for k in known}
    op = f'scripts/vocab/authored/{cid}.override.tsv'
    over = {q[0]: q[2] for q in (l.strip().split(chr(9)) for l in open(op, encoding='utf-8')) if len(q) > 2} if os.path.exists(op) else {}
    raised = 0; have = {r[0] for r in rows}
    for r in rows:
        C = r[0][:1].upper() + r[0][1:]
        if r[0] != C and C in common and r[0] not in heads and r[2] in ('noun', 'word', ''): r[0] = C; raised += 1
    count, seen, named, ex = Counter(), Counter(), Counter(), {}
    for code in c['packs']:
        if not os.path.exists(f'data/packs/{code}.json'): continue
        for row in json.load(open(f'data/packs/{code}.json', encoding='utf-8'))['s']:
            en = row[2]; toks = B.word_tokens(row[1]); who = bool(en) and bool(B.TATOEBA_NAMES.search(' '.join(en)))
            starts = {t for t in re.findall(r'(?:^|[.!?:„“"«»]\s*)(\w+)', row[1])}
            for t in set(toks) & common:
                seen[t] += 1; named[t] += who
                if t in starts and t.lower() in heads: continue   # “Leben …” at the start may be the verb
                count[t] += toks.count(t)
                score = abs(len(row[1]) - 35) + (0 if en else 1000)
                if t not in ex or score < ex[t][0]: ex[t] = (score, row[1], '; '.join(en)[:160])
    have = {r[0] for r in rows}; new = []
    for w, n in count.most_common():
        if n < 2 or w in have or w.lower() in low or seen[w] >= 3 and named[w] >= .9 * seen[w]: continue
        es = [e for e in heads[w] if e[0] == 'noun']
        if forms.get(w) and all(forms[w]): es = [e for e in es if e[2]]   # Eier is the plural of Ei, whatever else a translation table lists
        if any(e[0] == 'name' for e in heads[w]) and heads[w][0][0] == 'name': continue   # Boston, Japan; also Bill, Marie
        g = (over[w], 'noun', None) if w in over else B.gloss_for(w, defaultdict(list, {**{l: [x for x in heads[l] if x[0] == 'noun'] for e in es for l in e[2] if l in heads}, w: es}))
        if not g: continue
        s = sex[(cid, w)]; art = ART.get(cid, {}).get(next(iter(s))) if len(s) == 1 and (cid, w) in lemma_noun and not g[2] and w not in over else None
        new.append([w, (f'({art}) ' if art else '') + g[0], 'noun', '', n, ex[w][1], ex[w][2], g[2] or '', ''] + [None] * (len(data['fields']) - 9))
    for r in rows:   # articles for the nouns that were there already
        s = sex[(cid, r[0])]; art = ART.get(cid, {}).get(next(iter(s))) if len(s) == 1 and r[2] == 'noun' and not r[7] and (cid, r[0]) in lemma_noun else None
        if art and not r[1].startswith('(') and r[0] not in over: r[1] = f'({art}) {r[1]}'
    for r in new + (rows if cid == 'de' else []):   # “difference; difference (quality of …)” says it once; plain names for cases that share a form
        if r[0] in over: continue
        r[1] = re.sub(r'^nominative/accusative(/genitive|/dative)?(/dative)? plural of', 'plural of', r[1])
        m = re.match(r'(\([^)]*\) )?([^;(]+?)( \([^)]*\))?; (.*)$', r[1])
        if m and re.match(re.escape(m[2].split(',')[0].strip()) + r' \(', m[4]) and ' — ' not in r[1]: r[1] = r[1][:m.start(4)].rstrip('; ')
    rows = [r for r in rows if not (cid == 'de' and r[2] == 'noun' and len(r[0]) < 3)]   # h, m, kg are abbreviations
    merged = sorted(rows + new, key=lambda r: -r[4])[:5000] if new else rows
    for i, r in enumerate(merged): r[3] = next(b for lim, b in B.BANDS if i < lim)
    print(f'{cid}: {len(rows)} → {len(merged)}; nouns {sum(r[2] == "noun" for r in rows)} → {sum(r[2] == "noun" for r in merged)}; capital restored {raised}; new {len(new)} | '
          + '; '.join(f'{r[0]} {r[4]} {r[1][:38]}' for r in new[:60:2]))
    data['words'] = merged
    if write: B.write_json(path, data)
