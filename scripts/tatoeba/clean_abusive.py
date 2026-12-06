"""Remove abusive lines from the data learners are drilled on.

    python -I scripts/tatoeba/clean_abusive.py [--write]

Tatoeba holds slurs, sexual violence and strong swearing, and the packs turned some of it into beginner sentences. A row
goes when its English contains a slur, strong obscenity or sexual insult, at any level; sentences about rape go at A1–B1
and stay at B2–C1, where news and law vocabulary is taught. ROWS lists lines whose English hides an ethnic slur. Examples
in core words and topics are emptied, the word stays. Run after build_packs, then
mark_gone.mjs (placeholders that keep every other sentence where it was) before committing, then make_index.py.
"""
import glob, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
ANY = re.compile(r"\b(nigger\w*|niggas?|kikes?|faggots?|fags?|trann(y|ies)|retards?|cunts?|mother-?fuck\w*|\w*fuck\w*|whores?|sluts?|wetbacks?|ragheads?|towelheads?|gooks?)\b", re.I)
EARLY = re.compile(r'\b(rap(e|ed|es|ing|ists?))\b', re.I)
ROWS = {8289633}   # Burmese proverb with slurs for Indians and Arakanese


def bad(english, band): return bool(ANY.search(english) or (band in ('A1', 'A2', 'B1', None) and EARLY.search(english)))


def save(p, d):
    if '--write' in sys.argv:
        with open(p, 'w', encoding='utf-8', newline='') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))


gone, files, kept_types = 0, 0, {}
for p in sorted(glob.glob('data/packs/*.json')):
    d = json.load(open(p, encoding='utf-8'))
    if not isinstance(d, dict) or not isinstance(d.get('s'), list): continue
    out = [r for r in d['s'] if r[0] in ROWS or bad(' / '.join(x for x in (r[2] or []) if isinstance(x, str)), r[3])]
    if not out: continue
    ids = {id(r) for r in out}; d['s'] = [r for r in d['s'] if id(r) not in ids]; gone += len(out); files += 1
    for r in out:
        if isinstance(d.get('bands'), dict) and d['bands'].get(r[3]): d['bands'][r[3]] -= 1
        if isinstance(d.get('audioCount'), int) and len(r) > 4 and r[4]: d['audioCount'] -= 1
    save(p, d)
print('packs', files, 'rows removed', gone)
ex = 0
for p in sorted(glob.glob('data/vocab/*.json')):
    d = json.load(open(p, encoding='utf-8')); f = d.get('fields') or [] if isinstance(d, dict) else []
    if 'example' not in f: continue
    a, b, n = f.index('example'), f.index('exampleEn'), 0
    for w in d['words']:
        if len(w) > b and isinstance(w[b], str) and bad(w[b], None): w[a] = w[b] = ''; n += 1
    if n: ex += n; save(p, d)
for p in sorted(glob.glob('data/topics/*.json')):
    d = json.load(open(p, encoding='utf-8')); n = 0
    for u in d.get('units', []) if isinstance(d, dict) else []:
        for w in u['words']:
            if w.get('ex') and bad(str(w['ex'][1]), None): w['ex'] = None; w['band'] = None; n += 1
    if n: ex += n; save(p, d)
print('examples emptied', ex)
