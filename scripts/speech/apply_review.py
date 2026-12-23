"""Apply a transcript review: python -I -X utf8 scripts/speech/apply_review.py <work dir> <id> [title to leave out …]
<work dir>/<id>-review.json = {out: {title: why}, titles: {old: new}, heard: [[misheard, said]], words: {title: [[word, meaning]]}}.
Left-out recordings leave picks.tsv, and their transcripts move to <work dir>/<id>-out (nothing is deleted); corrections go to heard.json, key words to words.json."""
import glob, json, os, re, sys
work, cid, *more = sys.argv[1:]
r = json.load(open(f'{work}/{cid}-review.json', encoding='utf8')); out = set(r.get('out', {})) | set(more); names = r.get('titles', {})
os.makedirs(f'{work}/{cid}-out', exist_ok=True); found = set(); text = ''
for f in glob.glob(f'{work}/{cid}/*.json'):
    d = json.load(open(f, encoding='utf8'))
    if d['name'] in out: found.add(d['name']); os.replace(f, f'{work}/{cid}-out/{os.path.basename(f)}'); continue
    if d['name'] in names: d['name'] = names[d['name']]; json.dump(d, open(f, 'w', encoding='utf8'), ensure_ascii=False)
    text += '\n'.join(s[2] for s in d['segs'] if s[2]) + '\n'
read = set(re.findall(r'^## (.*?) \|', open(f'{work}/{cid}-transcripts.txt', encoding='utf8').read(), re.M))   # the headings the readers had before them
p = 'scripts/speech/picks.tsv'; b = open(p, encoding='utf8', newline='').read(); nl = '\r\n' if '\r\n' in b else '\n'; kept = []
for l in b.split(nl):
    c = l.split('\t')
    if c[0] == cid and len(c) > 3:
        if c[3] in out: continue
        if c[3] in read: c = c[:4]   # a fifth column "unread" keeps a recording out of the app (build_picks.mjs)
        c[3] = names.get(c[3], c[3]); l = '\t'.join(c)
    kept.append(l)
open(p, 'w', encoding='utf8', newline='').write(nl.join(kept))
def merge(p, new):
    d = json.load(open(p, encoding='utf8')); d[cid] = new(d.get(cid)); json.dump(d, open(p, 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=1); return len(d[cid])
seen = lambda old: {a for a, _ in old or []}
h = merge('scripts/speech/heard.json', lambda old: (old or []) + [x for x in r.get('heard', []) if x[0] in text and x[0] not in seen(old)])
w = merge('scripts/speech/words.json', lambda old: {k: v for k, v in {**(old or {}), **{names.get(k, k): v for k, v in r.get('words', {}).items()}}.items() if k not in out})
print(cid, 'left out', len(found), 'not found', sorted(out - found), '| corrections', h, '| word lists', w)
