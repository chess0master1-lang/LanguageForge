"""Write the transcripts nobody has read yet: python -I -X utf8 scripts/speech/unread.py <work dir> <id> … → <work dir>/<id>-transcripts.txt
Two readers go through that file and write <id>-review.json (see apply_review.py, which knows from its headings what was read)."""
import glob, json, sys
work, *ids = sys.argv[1:]
rows = [l.split('\t') for l in open('scripts/speech/picks.tsv', encoding='utf8').read().splitlines()]
for cid in ids:
    want = {c[3] for c in rows if len(c) > 4 and c[0] == cid and c[4] == 'unread'}; out = []; words = 0
    for f in sorted(glob.glob(f'{work}/{cid}/*.json')):
        d = json.load(open(f, encoding='utf8'))
        if d['name'] not in want: continue
        words += sum(len(s[2].split()) for s in d['segs']); out.append(f"## {d['name']} | {d['kind']}, {round(d['sec'])} s\n" + '\n'.join(f'{round(s[0])} {s[2]}' for s in d['segs']))
    open(f'{work}/{cid}-transcripts.txt', 'w', encoding='utf8', newline='\n').write('\n\n'.join(out) + '\n'); print(cid, len(out), 'of', len(want), 'transcribed,', words, 'words')
