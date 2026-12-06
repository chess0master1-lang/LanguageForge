"""Keep obscene words and slurs out of the core-word lists learners are drilled on. Run after build_vocab.py.

    python -I scripts/vocab/strip_vulgar.py [--write]

A word whose first sense is obscene or a slur leaves data/vocab/<id>.json; a later sense of that kind is cut from the
gloss and the word stays. Neutral words for the body and for prostitution stay, and the dictionaries (data/dict) keep
every entry, so a learner can still look up what they hear. Words in an authored override were read and are not touched.
"""
import glob, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
BAD = re.compile(r"\w*fuck\w*|\b(?:bull|chicken)?\s?shit(?:s|ty|ting|head|s)?\b|\bcunt\w*|\btwats?\b|\bwank(?:er|ers|ing)?\b|\bblowjobs?\b|\b(?:ass|arse)holes?\b|\bdickheads?\b|"
                 r"\bwhores?\b|\bslut\w*|\bniggers?\b|\bdick \(penis|\bdick, |, dick\b|\bblow job\b|\bfellat\w*|\bboner\b|\btits\b|\bpussy\b(?!.*\bcat\b)|(?<!to )\bbitch(?:es)?\b(?!.*(?:dog|canine))|\bfaggots?\b(?!.*(?:bundle|stick|wood|twig))|\bfag\b(?![ -]end)|"
                 r"\bprick\b(?=.*(?:penis|dislik|unpleasant|person))", re.I)
DOG = re.compile(r'female (?:dog|canine|wolf|fox)|she-wolf|dog', re.I)
CUM = re.compile(r'\bcum \(slang|, cum\b(?! —)|^(?:to )?cum$', re.I)          # translation tables list it first under ordinary verbs (come, finish)
BARE = re.compile(r'^(?:an? |the |human )?(?:penis|vagina|vulva|dick|cock)\.?$', re.I)   # slang second sense of bird, box, cap
# what is left would make a vulgar word look neutral: the whole word goes
TABLE = re.compile(r'^(?:fuck \(to put in|get fucked \(go away|nigger \(black person)', re.I)   # stray translation-table rows ahead of the real meaning
MASK = re.compile(r'\b(?:penis|vagina|vulva|genital\w*|testicles?|prostitute|piss|erection|to mate|sex|sexual\w*|coitus|orgasm|negro|dark-skinned|copulat\w*|anus|butt|buttocks|ass|arse|feces|faeces|defecat\w*|excrement|poop?|crap|damn\w*|expression of|bastard|idiot)\b', re.I)
FORM = re.compile(r'^also (?!a form)[^—]* of .*— .*(?:cunt|fuck|shit|whore)', re.I)


def split(g):
    out, depth, cur = [], 0, ''
    for ch in g:
        depth += (ch == '(') - (ch == ')')
        if ch == ';' and depth <= 0: out.append(cur.strip()); cur = ''; depth = 0
        else: cur += ch
    return [s for s in out + [cur.strip()] if s]


LEMMA = re.compile(r'\bof [^;—]*— [^:;]*: |— [^:;]*: |\b(?:of|form of) \S+$')   # quoted headwords are not English: Danish slut (end), fag (subject)


def bad(s):
    s = LEMMA.sub('', s)
    return bool(BAD.search(s)) and not (re.search(r'\bbitch\b', s, re.I) and DOG.search(s) and not re.search('whore|slut|fuck', s, re.I))


def clean(g):
    """New gloss, or None when the word should leave the list."""
    g = re.sub(r'^bullshit, |, bullshit(?=[,;]|$)', '', re.sub(r'(— [^:;]+: )bullshit, ', r'\1', g))   # plain words for nonsense
    g = re.sub(r'^faggot [\(]([^()]*(?:stick|wood)[^()]*)[\)]', r'\1', g).replace('faggot-wood', 'firewood')   # the old word for a bundle
    ss = split(g)
    while len(ss) > 1 and TABLE.match(ss[0]) and not bad(ss[1]): ss = ss[1:]; g = '; '.join(ss)
    if ss and bad(ss[0]): return None
    if any(FORM.match(s) for s in ss) or any(bad(s) for s in ss) and MASK.search(ss[0]) or MASK.search(ss[0]) and any(re.match('dick|cock|pussy', s, re.I) for s in ss[1:]): return None
    keep = [s for i, s in enumerate(ss) if not bad(s) and not CUM.search(s) and not (i and BARE.match(s))]
    return None if not keep else g if len(keep) == len(ss) else '; '.join(keep)


if __name__ == '__main__':
    ix = json.load(open('data/vocab/index.json', encoding='utf-8')); cut = trim = 0
    for e in ix:
        p = f'data/vocab/{e["id"]}.json'; o = f'scripts/vocab/authored/{e["id"]}.override.tsv'
        read = {l.split('\t')[0] for l in open(o, encoding='utf-8')} if os.path.exists(o) else set()
        V = json.load(open(p, encoding='utf-8')); words, n = [], 0
        for r in V['words']:
            g = r[1] if r[0] in read or not r[1] else clean(r[1])
            if g == r[1]: words.append(r); continue
            n += 1
            if g is None: cut += 1; print('cut ', e['id'], r[0], '|', r[1][:100])
            else: trim += 1; print('trim', e['id'], r[0], '|', r[1][:100], '→', g[:60]); r[1] = g; words.append(r)
        if n and '--write' in sys.argv:
            V['words'] = words; e['n'] = len(words)
            with open(p, 'w', encoding='utf-8') as f: json.dump(V, f, ensure_ascii=False, separators=(',', ':'))
    if '--write' in sys.argv:
        with open('data/vocab/index.json', 'w', encoding='utf-8') as f: json.dump(ix, f, ensure_ascii=False)
    print('words cut', cut, 'glosses trimmed', trim)
