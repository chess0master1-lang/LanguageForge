"""Write a review sheet for a language's core-word meanings, or check the finished review.

    python -I scripts/vocab/review_brief.py brief <id> <dir> [words=1200]    → <dir>/words.tsv, <dir>/PROMPT.md
    python -I scripts/vocab/review_brief.py check <id> <dir>                 checks <dir>/override.tsv

The dictionary merge can put a rare homograph first (Tagalog nakita “handsaw” instead of “saw”). A reviewer reads the most
frequent words with their example sentence and writes override rows only for the ones that are wrong, rare-first or
unreadable. Copy the checked file to scripts/vocab/authored/<id>.override.tsv and run apply_overrides.py.
"""
import json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
mode, cid, out = sys.argv[1:4]
data = json.load(open(f'data/vocab/{cid}.json', encoding='utf-8'))['words']
rows = [r for r in data if r[4] > 0][:int(sys.argv[4]) if len(sys.argv) > 4 else 1200]
if mode == 'brief':
    os.makedirs(out, exist_ok=True)
    with open(f'{out}/words.tsv', 'w', encoding='utf-8', newline='\n') as f:
        f.write('word\tpos\tmeaning shown to the learner\texample\tEnglish of the example\n')
        for r in rows: f.write('\t'.join(str(x).replace('\t', ' ')[:n] for x, n in zip((r[0], r[2], r[1], r[5], r[6]), (60, 12, 110, 130, 130))) + '\n')
    open(f'{out}/PROMPT.md', 'w', encoding='utf-8', newline='\n').write(f"""# Review the core-word meanings: {cid}

{out}/words.tsv lists the {len(rows)} most frequent words of the course, most frequent first, with the meaning learners see now, an
example and its translation. The meanings were merged from dictionaries by a script, so some lead with a rare homograph, an
obscure sense, another word's meaning or grammar jargon with no meaning.

Read every row. Where the meaning does not open with what the word usually means today, write one line in {out}/override.tsv:

    word<TAB>pos<TAB>meaning

- meaning: plain English, commonest sense first, at most about 60 characters, two or three senses at most, separated by "; "
  (near-synonyms by ", "). Inflected forms: translate them and name the base form: "they went (from -enda)".
  Function words: give the English equivalent, then a short use note in brackets.
- pos: noun, verb, adj, adv, pron, det, prep, conj, particle, num, intj, phrase (or the one given).
- A meaning of "-" removes the word: use it for name fragments, misspellings, foreign words and slurs only.
- Leave out rows that are already right. Copy the word exactly as in words.tsv; one line per word.
- Judge by general usage and the example. Write only what you are sure of; if unsure, leave the row alone and list it in your report.

Check from the repository root: `python -I scripts/vocab/review_brief.py check {cid} {out}`. Change nothing in the repository.
""")
    print(cid, len(rows), 'words →', out)
else:
    known, seen, bad = {r[0] for r in data}, set(), []
    for n, line in enumerate(open(f'{out}/override.tsv', encoding='utf-8'), 1):
        if line.startswith('#') or not line.strip(): continue
        p = line.rstrip('\r\n').split('\t')
        if len(p) != 3: bad.append(f'{n}: needs three columns'); continue
        if p[0] not in known: bad.append(f'{n}: {p[0]} is not a core word')
        if p[0] in seen: bad.append(f'{n}: {p[0]} twice')
        if not p[2] or len(p[2]) > 90: bad.append(f'{n}: {p[0]} meaning empty or over 90 characters')
        if re.search(r'[“”]|\bform of\b(?! [\w-])', p[2]): bad.append(f'{n}: {p[0]} plain text only')
        seen.add(p[0])
    print('\n'.join(bad[:40])); print(cid, 'FAIL' if bad else 'PASS', len(seen), 'rows,', sum(1 for l in open(f'{out}/override.tsv', encoding='utf-8') if l.rstrip().endswith('\t-')), 'removed')
