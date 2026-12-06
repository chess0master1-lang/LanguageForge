"""Everyday meanings for the Mandarin and Cantonese core words, from CC-CEDICT (MDBG, CC BY-SA 4.0).

    python -I scripts/vocab/fix_han_glosses.py <cedict.txt.gz> <Unihan.zip> [--write]

Wiktionary lists the senses of a Chinese character by etymology, so the first one is often archaic or dialectal: 太 was
taught as “soybean”, 喝 as “to shout”, 每 as “lush”. Order of authority: the authored overrides
(scripts/vocab/authored/<id>.override.tsv), then CC-CEDICT under the character's usual reading (the row's pinyin, or Unihan
kMandarin), then the existing gloss. The English → Chinese dictionary loses the entries that came from a replaced sense and
that CC-CEDICT does not confirm, and gains the new ones. Run after build_vocab.py and build_dict.py, before fix_zh_readings.py.
"""
import gzip, json, re, sys, unicodedata, zipfile
from collections import defaultdict
sys.stdout.reconfigure(encoding='utf-8')
WRITE = '--write' in sys.argv
MARK = {'1': '\u0304', '2': '\u0301', '3': '\u030c', '4': '\u0300'}
SKIP = re.compile(r'^(CL:|(old |erhua |Japanese )?variant of|see |see also|surname|abbr\. for|used in|Taiwan pr|also pr|also written|equivalent to|same as|\((dialect|old|archaic|literary|classical|Tw|slang|vulgar|coll|loanword|Internet|chemistry|physics|math|music)[^)]*\)|.*\bKangxi\b)')
SENSE = re.compile(r"^[a-z][a-z '-]{0,30}$")


def accent(syl):
    syl = syl.replace('u:', 'ü'); t = syl[-1:]
    if not t.isdigit(): return syl
    s = syl[:-1]
    if t not in MARK: return s
    i = next((s.lower().index(v) for v in ('a', 'e', 'ou') if v in s.lower()), None)
    if i is None: i = max((j for j, c in enumerate(s.lower()) if c in 'iouü'), default=len(s) - 1)
    return unicodedata.normalize('NFC', s[:i + 1] + MARK[t] + s[i + 1:])


def short_senses(gloss):   # as in build_dict.py
    for part in re.split(r';|,', gloss):
        part = re.sub(r'^(to|a|an|the)\s+', '', re.sub(r'\([^)]*\)', '', part.split(' — ')[-1]).strip().lower())
        if part and SENSE.match(part) and len(part.split()) <= 3: yield part


ced = defaultdict(list)
for line in gzip.open(sys.argv[1], 'rt', encoding='utf-8'):
    m = re.match(r'(\S+) (\S+) \[([^\]]*)\] /(.*)/\s*$', line)
    if not m: continue
    trad, simp, py, senses = m.groups()
    row = (''.join(accent(x) for x in py.split()), senses.split('/'))
    for w in {trad, simp}: ced[w].append(row)
usual, freq = {}, {}
with zipfile.ZipFile(sys.argv[2]) as z:
    for line in z.read('Unihan_Readings.txt').decode('utf-8').splitlines():
        if not line.startswith('U+'): continue
        u, field, val = line.split('\t')
        if field == 'kMandarin': usual[chr(int(u[2:], 16))] = val.split()[0]
        elif field == 'kHanyuPinlu': freq[chr(int(u[2:], 16))] = {unicodedata.normalize('NFC', a): int(n) for a, n in re.findall(r'([^\s(]+)\((\d+)\)', val)}


# strings the word splitter cut out of sentences, not words (都|知道 → 都知 “armpit”), and slurs or vulgar slang
DROP = set('我去 都知 在人 有好 来的 來的 一杯 大了 一小 中有 他家 拍的 的当 的當 為我 为我 这不 這不 陰陽人 阴阳人 中的 那是 到了 也不 不出 不上 的話 在地 一分 会说 會說 死了 嘅嘢 唔到了 我说 我說 小的 可不 不愛 不爱 在生 最適 一把 一部 一本 露露 的水 我父 国大 國大 被逮 一係 屌 屌你'.split()) - {'的話'}
LEAD = re.compile(r'^\((bound form|pronoun|adjective|adverb|specifier|prefix|suffix|coverb|attributive|formal|particle|noun|verb|of [^)]*)[^)]*\)\s*')
NOTE = re.compile(r'\s*\((Classifier|CL)[^)]*\)')


def tidy(senses):
    out = []
    for s in senses:
        if SKIP.match(s) or s.startswith(('(onom', '(phonetic', '(archaic')) or s.endswith('(archaic)'): continue
        s = '; '.join(x for x in re.sub(r';?\s*CL:.*$', '', re.sub(r'\s*\(CL:[^)]*\)', '', s)).split('; ') if not re.search('[㐀-鿿]', x))
        s = LEAD.sub('', s).strip()
        if s and s not in out and s.count('(') == s.count(')') and not re.search('fuck|vulgar|meso-', s): out.append(s)
    return out


def short(old):
    """An unmatched Wiktionary gloss: its first two senses, without classifier notes."""
    if 'transcription' in old or 'used in' in old.lower()[:10]: return 'used in names and foreign words'
    return '; '.join([x.strip() for x in NOTE.sub('', old).split(';') if x.strip()][:2])


def gloss(w, roman):
    rows = [(p, tidy(s)) for p, s in ced.get(w, []) if p and not p[0].isupper()]
    rows = [(p, s) for p, s in rows if s]
    if not rows and len(w) > 1: rows = [(p, t) for p, t in ((p, tidy(s)) for p, s in ced.get(w, [])) if t]   # names: 欧洲 Europe, 加拿大 Canada
    if not rows: return None
    nf = lambda s: unicodedata.normalize('NFC', re.sub(r"[\s'’-]", '', s.lower()))
    want = [nf(x) for x in re.split('[,;/]', roman or '') if x.strip()]
    if len(w) == 1:   # frequency first: a row's own reading can belong to a rare homograph
        f = freq.get(w, {})
        want = [k for k, _ in sorted(f.items(), key=lambda x: -x[1])] + ([usual[w]] if w in usual else []) + want
    rows.sort(key=lambda r: want.index(r[0]) if r[0] in want else 99)
    text = ''
    for s in rows[0][1][:5]:
        if text and len(text) + len(s) > 80: break
        text += ('; ' if text else '') + s
    return text if len(text) <= 120 else text[:120].rsplit('; ', 1)[0].rsplit(' (', 1)[0]


for cid in ('zh', 'yue'):
    vp, dp = f'data/vocab/{cid}.json', f'data/dict/{cid}.json'
    V, D = json.load(open(vp, encoding='utf-8')), json.load(open(dp, encoding='utf-8'))
    over = {}
    for line in open(f'scripts/vocab/authored/{cid}.override.tsv', encoding='utf-8'):
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3 and not line.startswith('#'): over[p[0]] = p
    n = {'authored': 0, 'cedict': 0, 'kept': 0}; left = []
    gone = {r[0] for r in V['words']} & DROP
    V['words'] = [r for r in V['words'] if r[0] not in DROP]
    for h in list(D['en']):
        D['en'][h] = [x for x in D['en'][h] if x[0] not in DROP]
        if not D['en'][h]: del D['en'][h]
    for r in V['words']:
        old = r[1]
        if r[0] in over: r[2], new = over[r[0]][1], over[r[0]][2]; n['authored'] += 1
        else:
            new = gloss(r[0], r[8] if cid == 'zh' and len(r) > 8 else '')
            n['cedict' if new else 'kept'] += 1
            if not new: new = short(old); left.append(f'{r[0]} {new[:60]}')
        r[1] = new
        if new == old: continue
        fresh = set(short_senses(new)); known = {x for _, s in ced.get(r[0], []) for y in s for x in short_senses(y)} | fresh
        for h in set(short_senses(old)) - known:
            if h in D['en']:
                D['en'][h] = [x for x in D['en'][h] if x[0] != r[0]]
                if not D['en'][h]: del D['en'][h]
        for h in fresh:
            if h in D['en'] and len(D['en'][h]) < 3 and all(r[0] not in x[0].split(' /') for x in D['en'][h]): D['en'][h].append([r[0], r[2], '', r[8] if len(r) > 8 else ''])
    D['n'] = len(D['en'])
    if 'CC-CEDICT' not in V['source']:
        V['source'] += '; everyday meanings from CC-CEDICT (MDBG)'; V['license'] = 'CC-CEDICT (MDBG) CC BY-SA 4.0; ' + V['license']; V['credit'] = 'CC-CEDICT · ' + V['credit']
        D['source'] += '; meanings checked against CC-CEDICT (MDBG)'; D['license'] = D['license'] + '; CC-CEDICT CC BY-SA 4.0'
    print(cid, n, 'dropped', len(gone), 'dictionary entries', D['n'])
    print('  sample:', ' | '.join(f'{r[0]} {r[1][:45]}' for r in V['words'][:330] if r[0] not in over))
    print('  kept:', ' | '.join(left[:230]))
    if WRITE:
        for p, d in ((vp, V), (dp, D)):
            with open(p, 'w', encoding='utf-8') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
        ix = json.load(open('data/vocab/index.json', encoding='utf-8'))
        for e in ix:
            if e['id'] == cid: e['n'] = len(V['words'])
        with open('data/vocab/index.json', 'w', encoding='utf-8') as f: json.dump(ix, f, ensure_ascii=False, separators=(',', ':'))
