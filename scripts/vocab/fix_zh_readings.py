"""Keep only Mandarin in the Mandarin dictionary, core words and topic units.

    python -I scripts/vocab/fix_zh_readings.py <Unihan.zip> [--write]

Wiktionary's "Chinese" translation tables also hold Southern Min, Cantonese and Dungan rows, so 你好 was shown as "lí hó"
and bread as "мәмә". Every reading is checked against Unihan (Unicode licence) character by character. A wrong reading is
replaced by a verified one for the same word, or composed from Unihan when each character has one common reading; otherwise
it is left empty. Rows with no Chinese characters, and rows whose only reading is not Mandarin and whose word never occurs
in the Mandarin sentence packs, are dropped. Run after build_dict.py and build_topics.py.
"""
import json, re, sys, unicodedata, zipfile
sys.stdout.reconfigure(encoding='utf-8')
HAN = re.compile('[\u3400-\u9fff\uf900-\ufaff\U00020000-\U000323af〇]')
BANNED = re.compile('[\u0302\u030d\u030b\u0358\u0303\u0323\u207f0-9\u2070-\u209f\u00b9\u00b2\u00b3]|--')   # marks and digits pinyin never uses
TONE = re.compile('[\u0300\u0301\u0304\u030c]')
NEUTRAL = set('的了吗嗎吧呢啊呀着著过過们們子个個么麼啦嘛哦喔地得')
AUTHORED = {'朋友': 'péngyou', '名字': 'míngzi', '哥哥': 'gēge', '丈夫': 'zhàngfu', '葡萄酒': 'pútáojiǔ', '一': 'yī', '好': 'hǎo', '血': 'xuè', '嗯': 'ng', '还': 'hái',
            '地狱': 'dìyù', '教堂': 'jiàotáng', '音乐': 'yīnyuè', '行星': 'xíngxīng', '扇': 'shàn', '湖泊': 'húpō', '先生': 'xiānsheng', '你好': 'nǐ hǎo', '加拿大': 'Jiānádà',
            '澳大利亚': 'Àodàlìyà', '澳洲': 'Àozhōu', '法国': 'Fǎguó', '印度': 'Yìndù', '日本': 'Rìběn', '伦敦': 'Lúndūn', '巴黎': 'Bālí', '罗马': 'Luómǎ', '耶稣': 'Yēsū'}
TOPIC_WORDS = {'car': ['汽车', 'qìchē'], 'bird': ['鸟', 'niǎo'], 'language': ['语言', 'yǔyán'], 'radio': ['收音机', 'shōuyīnjī']}   # topics whose only dictionary word was Dungan

sounds, main, common = {}, {}, {}
with zipfile.ZipFile(sys.argv[1]) as z:
    for line in z.read('Unihan_Readings.txt').decode('utf-8').splitlines():
        if not line.startswith('U+'): continue
        u, field, val = line.split('\t'); ch = chr(int(u[2:], 16))
        if field == 'kMandarin': rs = val.split(); main[ch] = rs[0]
        elif field == 'kHanyuPinlu': rs = re.findall(r'([^\s(]+)\(', val); common[ch] = [r for r in rs if TONE.search(unicodedata.normalize('NFD', r))]
        elif field in ('kHanyuPinyin', 'kXHC1983', 'kTGHZ2013'): rs = [r for part in val.split() for r in part.split(':')[-1].split(',')]
        else: continue
        sounds.setdefault(ch, set()).update(unicodedata.normalize('NFC', r) for r in rs)


def bare(s):
    s = unicodedata.normalize('NFD', s.lower())
    return re.sub('[^a-zü]', '', unicodedata.normalize('NFC', TONE.sub('', s)))


def forms(w): return [f.strip() for f in w.split('/') if f.strip()]


def ok(word, tr):
    d = unicodedata.normalize('NFD', tr)
    if BANNED.search(d): return False
    w = forms(word)[0]
    han = HAN.findall(w)
    if not han: return False
    if re.search('[A-Za-z]', w): return not re.search('-', tr)
    if len(han) == 1: return unicodedata.normalize('NFC', tr.strip().lower()) in sounds.get(han[0], ()) and (bool(TONE.search(d)) or han[0] in NEUTRAL)
    if not TONE.search(d): return False
    s, at = bare(tr), {0}
    for c in han:
        rs = {bare(r) for r in sounds.get(c, ())} | ({'r'} if c in '儿兒' else set())
        at = {i + len(r) for i in at for r in rs if r and s.startswith(r, i)}
    return len(s) in at


def clean(word, tr):
    if not tr or ok(word, tr): return tr
    return ', '.join(a.strip() for a in re.split('[,;/]', tr) if a.strip() and ok(word, a.strip()))


def compose(word):
    w = forms(word)[-1]
    if w in AUTHORED: return AUTHORED[w]
    out = ''
    for c in w:
        if not HAN.match(c) or c not in main or len(common.get(c, [])) > 1: return ''
        out += ("'" if out and bare(main[c])[0] in 'aoe' else '') + main[c]
    return out


dct = json.load(open('data/dict/zh.json', encoding='utf-8')); voc = json.load(open('data/vocab/zh.json', encoding='utf-8')); top = json.load(open('data/topics/zh.json', encoding='utf-8'))
corpus = '\n'.join(r[1] for r in json.load(open('data/packs/cmn.json', encoding='utf-8'))['s'])
good = {}
for rows in dct['en'].values():
    for r in rows:
        if len(r) > 3 and r[3] and ok(r[0], r[3]):
            for f in forms(r[0]): good.setdefault(f, r[3])
log = {}


def fix(word, tr):
    """(new reading, keep?)"""
    if not HAN.search(word): return '', False
    c = clean(word, tr)
    if c or not tr: return c, True
    n = next((AUTHORED[f] for f in forms(word) if f in AUTHORED), '') or next((good[f] for f in forms(word) if f in good), '') or compose(word)
    keep = any(f in corpus for f in forms(word))
    log[word] = f'{tr} → {n or "(none)"}' if keep else f'{tr} dropped'
    return n, keep


dropped = 0
for en in list(dct['en']):
    rows = []
    for r in dct['en'][en]:
        n, keep = fix(r[0], r[3] if len(r) > 3 else '')
        if not keep: dropped += 1; continue
        if len(r) > 3: r[3] = n
        rows.append(r)
    if rows: dct['en'][en] = rows
    else: del dct['en'][en]
dct['n'] = len(dct['en'])
ti = voc['fields'].index('romanisation')
if ti is not None:
    for w in voc['words']:
        if len(w) > ti and w[ti] and HAN.search(w[0]): w[ti] = fix(w[0], w[ti])[0]
tdrop = []
for u in top['units']:
    ws = []
    for w in u['words']:
        n, keep = fix(w['t'], w.get('tr') or '')
        if not keep:
            alt = next((r for r in dct['en'].get(w['g'], []) if r[0] not in [x['t'] for x in u['words']]), None)
            if not alt and w['g'] in TOPIC_WORDS and TOPIC_WORDS[w['g']][0] not in [x['t'] for x in u['words']]: alt = [TOPIC_WORDS[w['g']][0], '', '', TOPIC_WORDS[w['g']][1]]
            tdrop.append(f"{u['id']}: {w['g']} {w['t']} → {alt[0] if alt else 'dropped'}")
            if not alt: continue
            w = {**w, 't': forms(alt[0])[-1], 'tr': alt[3], 'ex': None, 'band': None}
        elif w.get('tr'): w['tr'] = n
        ws.append(w)
    u['words'] = ws
print('dictionary rows dropped', dropped, '| entries', dct['n']); print('changed', len(log)); print('\n'.join(f'{k}: {v}' for k, v in log.items())); print('topics:', ' | '.join(tdrop))
if '--write' in sys.argv:
    for p, d in (('data/dict/zh.json', dct), ('data/vocab/zh.json', voc), ('data/topics/zh.json', top)):
        with open(p, 'w', encoding='utf-8', newline='') as f: json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
