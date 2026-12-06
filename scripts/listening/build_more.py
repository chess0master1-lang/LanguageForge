"""Dictation packs from four archives already on disk or read by HTTP range, native read speech with transcripts:

    LF_TAUGHT=taught.json python -I scripts/listening/build_more.py <downloads dir> uk vi is lb

uk  Lada, studio recordings of Ukrainian literary sentences (zenodo.org/record/7396774, Apache-2.0)        lada/ogg.zip
vi  FPT Open Speech Data, Hanoi/Saigon travel phrases and news (Mendeley k9sxg2twv4 v4, CC BY 4.0)         fosd/fosd.zip
is  Samrómur Queries 21.12, crowdsourced questions (OpenSLR SLR116, CC BY 4.0)                             is116/metadata.tsv
lb  Lëtzebuerger Online Dictionnaire example sentences, the female voice only (data.public.lu, CC0; the male voice is
    CC BY-NC and not used)                                                                                 lod/iwwersiicht.csv
Licences read at the source on 6 Dec 2026. At A1 and A2 every word must be one the course teaches or lists (KNOWN), so
literary or technical prose does not pass as easy because it is short. REJECT holds sentences read and left out; the
selection is model-assisted and awaits native-speaker review.
"""
import csv, io, json, os, random, re, sys, zipfile
sys.stdout.reconfigure(encoding='utf-8')
DIR = sys.argv[1]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402

KNOWN = {'A1': 1, 'A2': 1, 'B1': 0.85, 'B2': 0.7, 'C1': 0}
POOL = {'A1': 60, 'A2': 60, 'B1': 60, 'B2': 24, 'C1': 24}
LOD = 'https://download.data.public.lu/resources/audioopname-vun-den-lod-beispillssatz-fraestemm-audio-recordings-of-the-lods-example-sentences-female-voice/20261105-143948/fraestemm.ogg.zip'
REJECT = {'vi': {'cô ấy biết', 'trả lời tôi biết', 'để nó cho tôi', 'anh có nhớ bóng đá', 'anh có trên tàu không', 'cảm ơn gặp anh sau', 'anh có bánh gì', 'vâng hai', 'tôi là người anh', 'tôi muốn chỉ ra',
                 'ba tháng cô ấy khá mới', 'anh lại y hệt như ba anh', 'trước tiên tôi phải được phép ứng cử', 'đặc điểm này buộc bạn phải tính đến', 'tôi muốn cho hấp cái này', 'anh đi mấy người', 'tôi giữ nó', 'chúng vẫn vào hai mắt của tôi', 'cái đầu tôi làm tôi rất đau', 'cô ấy anh ấy đã đi hai ngày trước', 'mà cũng không kịp bước chân anh', 'tôi biết anh bỏ tôi',
                 'nắm giữ những điều nền tảng là cái gì đó', 'và ý của tôi là không làm bất cứ điều gì', 'sống với em anh nhé', 'ông ta tưởng đây là một câu châm biếm thông minh hóa ra nó tố cáo'}}
# rejected while drawing, so the rest of the sample stays as read
LATE = {'va li va li của của tôi có tôi có quá nặng không nặng không', 'tìm ra thủ phạm tung tin bà già ăn thịt người', 'tôi cần để mới', 'tôi chỉ yêu loài vật', 'tôi thích dành thời gian của bạn',
        'khánh xốc nách chị loan kéo giật lùi về phía tường nhà bà', 'không thể lấy tiếng tư liệu vì nhân vật may ngắc ngứ trong giận dỗi', 'tôi xin lỗi trả trước chín mươi chín ngày là bắt buộc', 'tôi muốn gọi một cuộc đến',
        'cuối cùng thì anh có kịp thở không', 'một này giá bao nhiêu', 'tôi có tin xấu'}
TOPIC = {'uk': r'юродств|Мойсе|Янкел|брондз|чорт|прецін|чінук|зо мною|алеж|неділь|волоці|афішув|одно з|дак |кат|вбив|вби́|смерт|помст|крив|кров|жид|москал|ляха|німц|зброя|труп|помер|вмер|повіс|помру|заріза|стріл|стрел|битися|,\.|́|зідх|ости\b|исти\b|ріжниц|невжеж|аджеж|ґ|діямант|\bтай\b|користи|мізкова|оддалік|охітк|Мойш|еміненц|не довго жити|пистол|пістол|лихо|лиха|боягуз|душ |оповіж|виряджа|Ну, та той|там таке|отоща|ворог|війн', 'vi': 'bắn|tra tấn|thuốc nổ|tên lửa|quân nhật|dội nước sôi|chủ tịch|tĩnh mạch|khu vục| tại$| rằng$|chậm ba$|có cháy|chưa chưa|gom nhặt|chết|giết|máu|ma túy|tự tử|khiêu|gợi cảm|sex|tình dục|hiếp|mại dâm|bom|súng|đạn|hành hạ|gehos|atsuji|đảng|khiêu|bao vây|mật gấu|của$|với$|lâu$| ra$|tráng a pao|vừa mất|nhóp nhép|luân hồi|di chúc| ,',
         'is': 'drep|dráp|morð|kynlíf|nauðg|dauð|dáinn|sjálfsv|Vísindavef|spurning|svar|typpi|hóra|helvít|andskot', 'lb': 'ëmbruecht|Mord|doud|Doud|Krich|Sex|sex|Drog|Nazi|hänkt|Bomm|Scheiss|Aarsch|fléie gelooss|Kusch'}


def uk():
    z = zipfile.ZipFile(f'{DIR}/lada/ogg.zip')
    names = {os.path.basename(n): n for n in z.namelist() if n.startswith('dataset_lada/accept/') and n.endswith('.ogg')}
    out = {}
    for line in z.read('dataset_lada/accept/metadata.jsonl').decode('utf-8').splitlines():
        r = json.loads(line); t = re.sub(r'^[—–-]\s*', '', r['orig_text_wo_stress']).strip()
        if r['file'] in names and re.match(r"^[А-ЯЄІЇҐ][^—–:;«»\"()]*[.!?…]$", t): out[r['file'][:-4]] = t
    return out, lambda f: z.read(names[f + '.ogg'])


VI_TALK = re.compile(r'\b(tôi|anh|chị|cô|em|bạn|ông|bà|chúng ta|xin|vâng|cảm ơn|cám ơn|bao nhiêu|ở đâu|mấy giờ|khi nào|cái gì|làm ơn|hãy)\b')


def vi():
    z = zipfile.ZipFile(f'{DIR}/fosd/fosd.zip')
    names = {n[4:]: n for n in z.namelist() if n.endswith('.mp3')}
    t = next(n for n in z.namelist() if n.lower().endswith('.txt')); out = {}
    for line in z.read(t).decode('utf-8-sig').splitlines():
        p = line.split('|')
        if len(p) < 3 or p[0] not in names or '-N' in p[1] or ' ' in p[2].strip(): continue   # one spoken segment only
        s = ' '.join(p[1].split())
        if s.islower() and (VI_TALK.search(s) or len(s.split()) > 13): out[p[0][:-4]] = s
    return out, lambda f: z.read(names[f + '.mp3'])


def is_():
    z = zipfile.ZipFile(B.HttpFile('https://www.openslr.org/resources/116/samromur_queries_21.12.zip'))
    names = {os.path.basename(n): n for n in z.namelist() if n.endswith('.flac')}; out = {}
    for r in csv.DictReader(open(f'{DIR}/is116/metadata.tsv', encoding='utf-8'), delimiter='\t', quoting=csv.QUOTE_NONE):
        if r['is_valid'] == '1' and r['empty'] == '0' and r['filename'] in names and re.match(r'^(?![^\W\d_]+, (hv|get|er ))[^\W\d_][^.:;"()]*\?$', r['sentence']): out[r['filename'][:-5]] = r['sentence']
    return out, lambda f: z.read(names[f + '.flac'])


def lb():
    z = zipfile.ZipFile(B.HttpFile(LOD))
    names = {os.path.basename(n): n for n in z.namelist() if n.endswith('.ogg')}; out = {}
    for r in csv.DictReader(open(f'{DIR}/lod/iwwersiicht.csv', encoding='utf-8-sig'), delimiter='\t', quoting=csv.QUOTE_NONE):
        t = r['text'].strip()
        if r['voice'] == 'Fraestëmm' and r['example_id'] + '.ogg' in names and len(t.split()) >= 3 and r['attributes'] in ('', 'EGS') and not re.search(r'[…()]', t):
            out[r['example_id']] = t[0].upper() + t[1:] + ('' if t[-1] in '.!?' else '.')   # the dictionary prints examples without capital or full stop
    return out, lambda f: z.read(names[f + '.ogg'])


SETS = {'uk': (uk, 'record 7396774', 'Ukrainian', 'Cyrl', 'Apache-2.0', 'Zenodo', 'Lada: Ukrainian text-to-speech dataset, Yehor Smoliakov and others', 'flo_ukr', 'Lada'),
        'vi': (vi, 'k9sxg2twv4', 'Vietnamese', 'Latn', 'CC BY 4.0', 'Mendeley Data', 'FPT Open Speech Dataset, FPT Corporation', 'flo_vie', 'native speaker'),
        'is': (is_, 'SLR116', 'Icelandic', 'Latn', 'CC BY 4.0', 'OpenSLR', 'Samrómur Queries, Reykjavik University', 'flo_isl', None),
        'lb': (lb, 'LOD', 'Luxembourgish', 'Latn', 'CC0', 'data.public.lu', 'Lëtzebuerger Online Dictionnaire, Zenter fir d’Lëtzebuerger Sprooch', 'flo_ltz', 'LOD female voice')}

LB_CLAUSE = re.compile(r'(Ech|Du|Hien|Hatt|Si|Mir|Dir|Et|Dat|Wou|Wat|Wéi|Wien|Hues|Bass|Kanns|Komm) ')   # three words that form a sentence, not a phrase


def from_tar(url, index=None):
    cid = B.CID[0]
    index, get = SETS[cid][0]()
    bad = re.compile(TOPIC[cid], re.I if cid != 'lb' else 0)
    index = {f: t for f, t in index.items() if not bad.search(t) and t not in REJECT.get(cid, ())}
    B.INDEX_TEXTS[:] = list(index.values()); B.BANDER[0] = None
    pool, keep, seen, n = dict(POOL), [], set(), {b: 0 for b in POOL}
    for f in random.Random(7).sample(sorted(index), len(index)):
        t = index[f]
        if t in seen or t in LATE or not B.good(t): continue
        b = B.band(t)
        if cid == 'lb' and b == 'A1' and len(t.split()) < 4 and not LB_CLAUSE.match(t): continue
        if b == 'C1' and len(t.split()) < 8: continue   # short with one rare word is not C1 listening
        if B.BANDER[0].known_share(t) < KNOWN[b] or not B.usable_clip(t, b): continue
        n[b] += 1
        if pool[b] > 0: pool[b] -= 1; seen.add(t); keep.append(f)
    print(cid, len(index), 'sentences; usable by band', n, flush=True)
    return index, {f: get(f) for f in keep}


if __name__ == '__main__':
    B.from_tar, B.MIRROR = from_tar, ''
    for cid in sys.argv[2:]:
        _, res, name, script, lic, origin, descr, flores, reader = SETS[cid]
        B.SOURCES[cid] = (res, ['archive'], name, cid, script, 'ltr')
        B.LICENSE[cid], B.DESCR[cid], B.ORIGIN[cid], B.FLORES[cid] = lic, descr, origin, flores
        if reader: B.READER[cid] = reader
        B.speaker_of = (lambda f: f.split('-')[0]) if cid == 'is' else (lambda f: f)
        B.build(cid)
