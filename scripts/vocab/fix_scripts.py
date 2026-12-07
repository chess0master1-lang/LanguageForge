"""Put dictionary, core-word and topic data of some courses into the script the course teaches.

    python -I scripts/vocab/fix_scripts.py [--write]

Wiktionary's Serbo-Croatian and Punjabi tables give both scripts. Croatian and Bosnian words in Cyrillic are converted to
Latin and Serbian words in Latin to Cyrillic (the alphabets correspond letter for letter); tone and length marks, which are
not written in ordinary text, are removed. Western Punjabi (Shahmukhi) rows in Gurmukhi have no reliable mechanical
conversion and are dropped. In Croatian and Bosnian an ekavian form (medved) is dropped when its ijekavian form (medvjed)
is known and the app's sentences never use it. Serbian core words keep their script, which is that of their example. Rows that become duplicates are merged. Run after build_dict.py and build_topics.py.
"""
import json, os, re, sys, unicodedata
sys.stdout.reconfigure(encoding='utf-8')
C2L = dict(zip('абвгдђежзијклљмнњопрстћуфхцчџш', 'a b v g d đ e ž z i j k l lj m n nj o p r s t ć u f h c č dž š'.split()))
L2C = {v: k for k, v in C2L.items()}
CYR, GUR = re.compile('[\u0400-\u04ff]'), re.compile('[\u0a00-\u0a7f]')
SPLIT = ('nadživ', 'podžanr', 'odživ', 'nadžnj', 'injekc', 'konjunk', 'tanjug', 'vanjezi')   # d+ž and n+j across a morpheme boundary


def plain(s):   # ordinary spelling: keep č ć ž š đ, drop the dictionary's accent marks
    out = ''
    for ch in unicodedata.normalize('NFD', s):
        if unicodedata.combining(ch) and not (ch == '\u030c' and out[-1:].lower() in ('c', 's', 'z') or ch == '\u0301' and out[-1:].lower() == 'c' and out): continue
        out += ch
    return unicodedata.normalize('NFC', out)


def cyr_plain(s): return ''.join(c for c in unicodedata.normalize('NFD', s.replace('й', 'ј').replace('ћ', '\ue000').replace('ђ', '\ue001')) if not unicodedata.combining(c)).replace('\ue000', 'ћ').replace('\ue001', 'ђ')


def to_latin(s):
    return ''.join((C2L[c.lower()].capitalize() if c.isupper() else C2L[c]) if c.lower() in C2L else c for c in cyr_plain(s))


def to_cyr(s):
    s = plain(s)
    if any(x in s.lower() for x in SPLIT) or re.search('[qwxyQWXY]', s): return s
    out, i = '', 0
    while i < len(s):
        for n in (2, 1):
            k = s[i:i + n].lower()
            if len(k) == n and k in L2C: out += L2C[k].upper() if s[i].isupper() else L2C[k]; i += n; break
        else: out += s[i]; i += 1
    return out


def conv(cid, w):
    if cid in ('hr', 'bos'):
        n = to_latin(w) if CYR.search(w) else w
        return None if CYR.search(n) else n   # a stray Russian letter: not convertible
    if cid == 'sr': return to_cyr(cyr_plain(w)) if CYR.search(w) and re.search('[a-zÀ-ɏ]', w) else w if CYR.search(w) else to_cyr(w)   # also Latin look-alikes inside Cyrillic words
    return None if GUR.search(w) else w


for cid in ('hr', 'bos', 'pnb'):   # sr: scripts/tatoeba/latinise_sr.py (the course is in Latin)
    stats, sample, ek = {}, [], []
    words = json.load(open(f'data/vocab/{cid}.json', encoding='utf-8'))['words']
    used = {w[0] for w in words if w[4]}   # attested in the course's own sentences
    known = used | {conv(cid, r[0]) for rs in json.load(open(f'data/dict/{cid}.json', encoding='utf-8'))['en'].values() for r in rs if conv(cid, r[0])}

    def ekavian(w):
        return cid in ('hr', 'bos') and w not in used and w not in ('greška', 'teško', 'nekad') and any(w[:m.start()] + x + w[m.end():] in known for m in re.finditer('e', w) if w[m.start() - 1:m.start()] != 'j' for x in ('je', 'ije'))

    for kind in ('dict', 'vocab', 'topics'):
        p = f'data/{kind}/{cid}.json'
        if not os.path.exists(p): continue
        d = json.load(open(p, encoding='utf-8')); ch = dr = 0

        def run(rows, get, put):
            global ch, dr
            out, seen = [], set()
            for r in rows:
                w = get(r); n = conv(cid, w)
                if n is None or n in seen: dr += 1; continue
                if ekavian(plain(n)): dr += 1; ek.append(n); continue
                if n != w:
                    ch += 1; put(r, n)
                    if len(sample) < 400: sample.append(f'{w}→{n}')
                seen.add(n); out.append(r)
            return out

        def put_row(r, n):
            r[0] = n
            if kind == 'dict' and len(r) > 3: r[3] = ''
            if kind == 'vocab' and 'romanisation' in d['fields'] and len(r) > d['fields'].index('romanisation'): r[d['fields'].index('romanisation')] = ''

        if kind == 'dict':
            d['en'] = {en: rows for en, rs in d['en'].items() if (rows := run(rs, lambda r: r[0], put_row))}; d['n'] = len(d['en'])
        elif kind == 'vocab':
            if cid != 'sr': d['words'] = run(d['words'], lambda r: r[0], put_row)
        else:
            for u in d['units']: u['words'] = run(u['words'], lambda w: w['t'], lambda w, n: w.update({'t': n, 'tr': None} if 'tr' in w else {'t': n}))
        stats[kind] = (ch, dr)
        if '--write' in sys.argv and (ch or dr):
            with open(p, 'w', encoding='utf-8', newline='') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    print(cid, 'converted/dropped', stats); print('   ekavian', len(ek), ' '.join(ek[::max(1, len(ek) // 70)])); print('  ', ' '.join(sample[::max(1, len(sample) // 40)]))
