"""Take other languages' words and meanings out of the installed core words and dictionaries.

    python -I scripts/vocab/fix_leaks.py <extract_root> [--write] [ids…]

Until 7 December 2026 the Wiktionary extractor read the first lang_code in a line, which can belong to a descendant or a
translation, so French “agir” was filed under Haitian Creole. <extract_root> is the output of the corrected
extract_language.py: wikt/ and trans/ (the language's own entries) and leak/ (the entries that had been misfiled).
A core word is touched only when its meaning opens with a misfiled entry's meaning and with none of the language's own:
it gets its own meaning when the language has the word, and is dropped when it does not. Reviewed, authored, PanLex and
CC-CEDICT meanings match no misfiled entry and stay. Dictionary rows that came from a removed meaning go with it.
Bands and the order of the list stay. Run build_topics.py and build_paradigms.py afterwards.
"""
import json, os, re, sys
from collections import defaultdict
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
root, write = sys.argv[1], '--write' in sys.argv
ids = [a for a in sys.argv[2:] if not a.startswith('--')] or sorted(f[:-5] for f in os.listdir('data/vocab') if f.endswith('.json') and f != 'index.json')
SENSE = re.compile(r"^[a-z][a-z '-]{0,30}$")


def senses(gloss):   # as in build_dict.py
    for part in re.split(r';|,', gloss):
        part = re.sub(r'^(to|a|an|the)\s+', '', re.sub(r'\([^)]*\)', '', part.split(' — ')[-1]).strip().lower())
        if part and SENSE.match(part) and len(part.split()) <= 3: yield part


key = lambda g: re.sub(r'[\s.;…]+$', '', g.lower())[:40]


def opens(gloss, entries):
    """Does the stored meaning open with one of these entries' senses (or name one of their lemmas)?"""
    g = gloss.lower()
    for e in entries:
        for s in e[1].split(' | '):
            k = key(B.clean(s))
            if k and re.match(re.escape(k) + (r'($|\W)' if len(k) < 40 else ''), g): return True
        if any(f' — {f.lower()}: ' in g for f in e[2]): return True
    return False


def supported(gloss, entries):
    """A short reviewed meaning (“he; it”) counts as the language's own when any of its entries mentions it."""
    first = re.sub(r'^(to|a|an|the) ', '', re.split(r'[;,(:]', re.sub(r'^\([^)]*\) ', '', gloss))[0].strip().lower())
    return bool(first) and any(re.search(r'(?<!\w)' + re.escape(first) + r'(?!\w)', e[1].lower()) for e in entries)


by_hand = defaultdict(dict)   # reviewed meanings for words met in real sentences
for line in open('scripts/vocab/authored/leaks.tsv', encoding='utf-8'):
    q = line.rstrip('\n').split('\t')
    if len(q) == 3: by_hand[q[0]][q[1]] = q[2]
total = defaultdict(int)
for cid in ids:
    path = f'data/vocab/{cid}.json'; data = json.load(open(path, encoding='utf-8'))
    leak = B.load_dict(f'{root}/leak/{cid}.tsv')
    if not leak: continue
    B.ROMAN.clear(); B.EXAMPLES.clear()
    own = B.load_dict(f'{root}/wikt/{cid}.tsv'); B.load_dict(f'{root}/trans/{cid}.tsv', '', own)
    over = f'scripts/vocab/authored/{cid}.override.tsv'
    reviewed = {x.split('	')[0] for x in open(over, encoding='utf-8')} if os.path.exists(over) else set()
    get = lambda d, w: d.get(w) or d.get(w.lower()) or []
    keep, dropped, changed, old = [], [], [], []
    for r in data['words']:
        w, gloss = r[0], r[1]
        if not get(leak, w) or not opens(gloss, get(leak, w)) or opens(gloss, get(own, w)) or supported(gloss, get(own, w)) or w in reviewed or gloss == by_hand[cid].get(w): keep.append(r); continue
        new = B.gloss_for(w, own) if get(own, w) else None
        hand = by_hand[cid].get(w)
        if hand: new = None if hand == '-' else (hand, new[1] if new else r[2], new[2] if new else '')
        old.append((w, gloss))
        if new:
            r = list(r); r[1], r[2] = new[0], new[1]; r[7] = new[2] or ''
            changed.append((w, gloss, new[0])); keep.append(r)
        else: dropped.append((w, gloss, r[4]))
    if not old: continue
    total['languages'] += 1; total['dropped'] += len(dropped); total['changed'] += len(changed)
    corpus = [d for d in dropped if d[2]]
    print(f'{cid}: {len(data["words"])} words, dropped {len(dropped)} ({len(corpus)} from sentences), new meaning {len(changed)} | '
          + '; '.join(f'{w} “{g[:30]}”' for w, g, _ in (corpus[:4] + dropped[:4])) + ' | ' + '; '.join(f'{w}: {a[:30]} → {b[:30]}' for w, a, b in changed[:4]))
    if '--corpus' in sys.argv:
        for w, g, n in corpus: print(f'  - {cid} {w} {n} “{g[:60]}”' + (' OWN ' + get(own, w)[0][1][:50] if get(own, w) else ''))
        for w, a, b in changed: print(f'  ~ {cid} {next(r[4] for r in data["words"] if r[0] == w)} {w}: {a[:50]} → {b[:50]}')
    if not write: continue
    data['words'] = keep; B.write_json(path, data)
    dp = f'data/dict/{cid}.json'
    if os.path.exists(dp):
        d = json.load(open(dp, encoding='utf-8')); now = {r[0]: r[1] for r in keep}
        trans = {(e.split('\t')[0], e.split('\t')[2].split(' (')[0].lower()) for e in open(f'{root}/trans/{cid}.tsv', encoding='utf-8')}
        for w, gloss in old:
            for s in senses(gloss):
                if (w, s) in trans or s in set(senses(now.get(w, ''))): continue   # the translation tables give it too
                rows = [x for x in d['en'].get(s, []) if x[0] != w]
                if rows: d['en'][s] = rows
                else: d['en'].pop(s, None)
        d['n'] = len(d['en']); B.write_json(dp, d)
print(dict(total))

# Topic units take their words from the dictionary: a word it no longer lists gives way to the dictionary's word, or goes.
swapped = gone = cut = 0
for f in sorted(os.listdir('data/topics')):
    cid = f[:-5]
    if not f.endswith('.json') or cid not in ids or not os.path.exists(f'data/dict/{f}'): continue
    t = json.load(open(f'data/topics/{f}', encoding='utf-8')); en = json.load(open(f'data/dict/{f}', encoding='utf-8'))['en']; hit = False
    known = {x[0] for rows in en.values() for x in rows}
    for u in t['units']:
        keep = []
        for w in u['words']:
            if w['t'] in known: keep.append(w); continue
            hit = True; have = {x['t'] for x in u['words']}
            new = next((x for x in en.get(re.sub(r'^to ', '', w['g']), []) if x[0] not in have and (not w['g'].startswith('to ') or x[1] == 'verb')), None)
            if new: keep.append({**w, 't': new[0], 'pos': new[1], 'tr': new[3] if len(new) > 3 else '', 'ex': None, 'band': None}); swapped += 1
            else: gone += 1
        u['words'] = keep
    cut += sum(len(u['words']) < 8 for u in t['units']); t['units'] = [u for u in t['units'] if len(u['words']) >= 8]
    if hit and write: B.write_json(f'data/topics/{f}', t)
print('topic words replaced', swapped, 'removed', gone, 'units below eight words removed', cut)
