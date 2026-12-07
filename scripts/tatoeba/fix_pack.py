"""Apply reviewed corrections to a sentence pack and to the course files that quote it:

    python -I scripts/tatoeba/fix_pack.py <pack code> [--write]

scripts/tatoeba/fixes/<code>.json holds {"fix": {sentence id: corrected text}, "words": {misspelt word: standard form}, "drop": [sentence ids]}. Without --write it lists the
dropped sentences and the misspelt words the course files still use. Word counts are recounted; sentence ids stay, so saved
progress keeps its place; run scripts/tatoeba/mark_gone.mjs and make_index.py afterwards. Safe to run again after build_packs.py has rebuilt the pack.
"""
import collections, glob, itertools, json, re, sys, unicodedata
sys.stdout.reconfigure(encoding='utf-8')
code, write = sys.argv[1], '--write' in sys.argv
path = f'data/packs/{code}.json'; pack = json.load(open(path, encoding='utf-8')); F = json.load(open(f'scripts/tatoeba/fixes/{code}.json', encoding='utf-8'))
fix = {int(k): v for k, v in F['fix'].items()}; drop = set(F['drop']); bare = lambda t: t.strip(' .!?।|')
words = lambda t: set(re.findall(r"[^\W\d_](?:[\w\u0A80-\u0AFF]|[\u0300-\u036F])*", t)); old, new = {}, set()
for r in pack['s']:
    if r[0] in fix and fix[r[0]] != r[1]: old[bare(r[1])] = bare(fix[r[0]])
gone = {bare(r[1]): r[0] for r in pack['s'] if r[0] in drop}
cid = {'guj': 'gu', 'cym': 'cy'}[code]
files = {f: open(f, encoding='utf-8', newline='').read() for f in glob.glob(f'js/data/courses/ext-*-{cid}*.js') + glob.glob(f'data/culture-units/{cid}.json')}
keep = [r for r in pack['s'] if r[0] not in drop]
for r in keep: r[1] = fix.get(r[0], r[1])
left = {w for r in keep for w in words(r[1])}; bad = {w for t in [*old, *gone] for w in words(t)} - left
for f, t in files.items():
    for a, b in sorted(old.items(), key=lambda x: -len(x[0])):
        if len(a.split()) > 1: t = t.replace(a, b)
    for a, i in gone.items():
        if len(a.split()) > 1 and a in t: print('dropped but quoted', f, i, a)
    for w, v in F.get('words', {}).items(): t = re.sub(rf'(?<![\w઀-૿]){re.escape(w)}(?![\w઀-૿])', v, t)
    used = sorted(w for w in bad if re.search(rf'(?<![\w\u0A80-\u0AFF]){re.escape(w)}(?![\w\u0A80-\u0AFF])', t))
    if used: print('old words in', f, used)
    if write and t != files[f]: open(f, 'w', encoding='utf-8', newline='').write(t)
print(len(old), 'corrected,', len(gone), 'dropped,', len(keep), 'left')
if write:
    count = collections.Counter(w for r in keep for w in words(r[1])); first = {}
    for i, r in enumerate(keep):
        for w in words(r[1]): first.setdefault(w, i)
    pack['s'] = keep; pack['words'] = [[w, c, first[w]] for w, c in count.most_common(2000)]
    pack['bands'] = {b: sum(r[3] == b for r in keep) for b in pack['bands']}
    json.dump(pack, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
