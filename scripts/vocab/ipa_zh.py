"""Mandarin “Sounds” data and core-word pinyin, each IPA paired with the pinyin it transcribes.

    python -I scripts/vocab/ipa_zh.py <raw-wiktextract-data.jsonl.gz | cached sounds.jsonl> <Unihan.zip> [--write]

Chinese Wiktionary entries hold every reading of a character and every variety of Chinese, so build_sounds.py gave 有 the
reading yòu and 说 the reading tuō. Here a transcription is used only when it stands under “Standard Chinese” next to the
pinyin of the core word. Single characters whose stored pinyin is not their most frequent reading (Unihan kHanyuPinlu) are
listed for review; FIX holds the reviewed ones (model-assisted, awaiting native-speaker review). Missing readings are filled when Wiktionary has one only.
Run after scripts/tatoeba/simplify_cmn.py. Output: data/pronunciation/zh.json (48 words), data/vocab/zh.json (readings).
"""
import gzip, json, re, sys, unicodedata, zipfile
from collections import defaultdict
sys.stdout.reconfigure(encoding='utf-8')
FIX = {'都': 'dōu', '说': 'shuō', '他们': 'tāmen', '着': 'zhe', '为': 'wèi', '还': 'hái', '啊': 'a', '台': 'tái', '长': 'zhǎng', '卡': 'kǎ', '数': 'shù', '达': 'dá', '朝': 'cháo', '切': 'qiè', '万': 'wàn',
       '倒': 'dào', '弹': 'dàn', '盛': 'shèng', '干': 'gàn', '血': 'xuè', '率': 'lǜ', '呀': 'ya'}
norm = lambda p: re.sub(r"[\s'’-]", '', unicodedata.normalize('NFC', re.split(r'[(,，]', p)[0])).lower()
S, common = {}, {}
with zipfile.ZipFile(sys.argv[2]) as z:
    for line in z.read('Unihan_Variants.txt').decode('utf-8').splitlines():
        p = line.split('\t')
        if len(p) == 3 and p[1] == 'kSimplifiedVariant':
            v = [chr(int(x[2:], 16)) for x in p[2].split()]
            if chr(int(p[0][2:], 16)) not in v: S[chr(int(p[0][2:], 16))] = v[0]
    for line in z.read('Unihan_Readings.txt').decode('utf-8').splitlines():
        p = line.split('\t')
        if len(p) == 3 and p[1] == 'kHanyuPinlu': common[chr(int(p[0][2:], 16))] = [(norm(a), int(b)) for a, b in re.findall(r'([^\s(]+)\((\d+)\)', p[2])]


def entries():
    if not sys.argv[1].endswith('.gz'):
        for line in open(sys.argv[1], encoding='utf-8'):
            e = json.loads(line); yield e['w'], e['s']
        return
    with gzip.open(sys.argv[1]) as f:
        for raw in f:
            if b'"lang_code": "zh"' in raw and b'"sounds"' in raw:
                e = json.loads(raw)
                if e.get('lang_code') == 'zh': yield e['word'], e['sounds']


data = json.load(open('data/vocab/zh.json', encoding='utf-8')); rows = data['words']; want = {r[0] for r in rows}
read = defaultdict(dict)   # simplified word → {pinyin: (pinyin as written, IPA)}
for w, sounds in entries():
    w = ''.join(S.get(c, c) for c in w)
    if w not in want: continue
    cur = None
    for s in sounds:
        tags = s.get('tags', [])
        if 'Standard-Chinese' not in tags: continue
        if 'Pinyin' in tags: cur = s.get('zh_pron')
        elif s.get('ipa') and cur and 'Sinological-IPA' in tags: read[w].setdefault(norm(cur), (re.split(r' ?[(,，]', cur)[0], s['ipa'])); cur = None
filled = 0
for r in rows:
    if r[0] in FIX: r[8] = FIX[r[0]]
    elif not r[8] and len(read[r[0]]) == 1: r[8] = next(iter(read[r[0]].values()))[0].replace('-', ''); filled += 1
odd = [(r[0], r[8], common[r[0]][:3], r[1][:40]) for r in rows[:1500] if len(r[0]) == 1 and r[8] and common.get(r[0]) and norm(r[8]) != common[r[0]][0][0] and r[0] not in FIX]
print('readings filled', filled, 'still empty', sum(not r[8] for r in rows), '| not the most frequent reading:', len(odd))
for o in odd: print('  ', *o)
out = []
for r in rows:
    hit = read[r[0]].get(norm(r[8])) if r[8] else None
    if hit and not any(x['w'] == r[0] for x in out): out.append({'w': r[0], 'g': re.sub(r'\s*\(Classifier:.*?\)', '', r[1])[:60], 'ipa': [[hit[1], [f'pinyin {r[8]}']]], 'audio': []})
    if len(out) == 48: break
for o in out: print(o['w'], o['ipa'][0], end=' · ')
if '--write' in sys.argv and len(out) == 48:
    json.dump(data, open('data/vocab/zh.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
    json.dump({'id': 'zh', 'source': 'Standard Chinese IPA and pinyin from English Wiktionary (via kaikki.org / wiktextract), as recorded', 'license': 'CC BY-SA 4.0 and GFDL',
               'units': [{'id': f's{k // 16 + 1}', 'level': 'A1' if k == 0 else 'A2', 'words': out[k:k + 16]} for k in range(0, 48, 16)]}, open('data/pronunciation/zh.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
