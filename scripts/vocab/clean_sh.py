"""Drop dialect, archaic and other-standard words from the dictionary tails of Croatian, Bosnian and Serbian.

    python -I scripts/vocab/clean_sh.py <labels.json> [--write]

Wiktionary treats the three as one language (code sh), so its lists mix Kajkavian, Chakavian and Torlakian words, obsolete
words and words of the neighbouring standard into each course. <labels.json> is {word: [[pos, [labels], gloss], …]} from the raw
extract. A row goes only if it occurs in no sentence (frequency 0) and every sense is labelled as dialect, archaic, vulgar,
or as belonging only to another country's standard or yat reflex. Dictionary rows go with it. Run build_prosody afterwards.
"""
import json, sys
sys.path.insert(0, 'scripts/vocab')
import build_vocab as B
sys.stdout.reconfigure(encoding='utf-8')
L = json.load(open(sys.argv[1], encoding='utf-8')); write = '--write' in sys.argv
BAD = set('Torlakian Kajkavian Chakavian Burgenland Ikavian obsolete archaic dated dialectal misspelling nonstandard proscribed slur offensive vulgar'.split())
LAND = {'hr': 'Croatia', 'sr': 'Serbia', 'bos': 'Bosnia'}; ALL = {'Croatia', 'Serbia', 'Bosnia', 'Montenegro'}


def bad(cid, tags):
    t = set(tags); land = t & ALL
    if t & BAD or ('regional' in t and not land) or (land and LAND[cid] not in land): return True
    yat = t & {'Ekavian', 'Ijekavian'}
    return bool(yat) and ('Ekavian' if cid == 'sr' else 'Ijekavian') not in yat


for cid in LAND:
    path = f'data/vocab/{cid}.json'; d = json.load(open(path, encoding='utf-8')); keep, gone = [], []
    for r in d['words']:
        s = L.get(r[0]) or []
        (gone if not r[4] and s and all(bad(cid, x[1]) for x in s) else keep).append(r)
    print(cid, len(d['words']), '→', len(keep), '|', '; '.join(f'{r[0]}={r[1][:24]}' for r in gone[::max(1, len(gone) // 30)]))
    if not write: continue
    d['words'] = keep; B.write_json(path, d); out = {r[0] for r in gone}
    dp = f'data/dict/{cid}.json'; x = json.load(open(dp, encoding='utf-8'))
    x['en'] = {k: v for k, v in ((k, [r for r in v if r[0] not in out]) for k, v in x['en'].items()) if v}; x['n'] = len(x['en']); B.write_json(dp, x)
