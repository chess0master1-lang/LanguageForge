"""Mandarin B1 dictation pack from AISHELL-3 (OpenSLR SLR93, Apache-2.0; Beijing Shell Shell Technology).

    python -I scripts/listening/build_aishell3.py <content.txt of the test set> [archive.tgz]

AISHELL-3 mixes everyday sentences with headlines, addresses, number strings, voice commands and clipped clauses, so nothing
is imported in bulk: candidates whose words (longest match against data/vocab/zh.json) reach B1 by frequency were listed,
and KEEP holds those read through and judged complete, natural sentences (model-assisted, awaiting native-speaker review).
Without an archive path the 19 GB archive is streamed and only these recordings are kept; bands come from bands.py.
"""
import json, os, sys, tarfile, urllib.request
sys.stdout.reconfigure(encoding='utf-8')
CONTENT, LOCAL = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402

KEEP = set('''06930075 07110099 07110230 07110393 07110501 07160005 07170248 07170382 07360149 07360267 08090110 07020497
11100385 10000193 10010076 11260031 11870075 11970157 12190329 13020238 13220460 13650249 14020405 14520239 17810231 18090352
18090418 18720369 19020414 08170333 08510381 08870190 10080388 11080007 11360343 13200317 13930129 18910370 18910433'''.split())
WORDS = {w[0] for w in json.load(open('data/vocab/zh.json', encoding='utf-8'))['words']}


def segment(t):
    out, i = [], 0
    while i < len(t):
        n = next(n for n in range(min(6, len(t) - i), 0, -1) if n == 1 or t[i:i + n] in WORDS)
        out.append(t[i:i + n]); i += n
    return ' '.join(out)


def from_tar(url, index=None):
    texts = {}
    for line in open(CONTENT, encoding='utf-8'):
        k, _, s = line.rstrip('\n').partition('\t')
        if k[3:-4] in KEEP: texts[k[:-4]] = t = ''.join(s.split()[::2]); B.SEGOF[t] = segment(t)
    wav = {}
    r = open(LOCAL, 'rb') if LOCAL else urllib.request.urlopen(urllib.request.Request(url, headers=B.UA), context=B.CTX, timeout=300)
    with r, tarfile.open(fileobj=r, mode='r|gz') as t:
        for m in t:
            k = os.path.basename(m.name)[:-4]
            if m.isfile() and m.name.endswith('.wav') and '/test/' in f'/{m.name}' and k in texts:
                wav[k] = t.extractfile(m).read(); print('  ', len(wav), k, flush=True)
                if len(wav) == len(texts): break
            elif m.name.lstrip('./').startswith('train/'): break
    return texts, wav


B.SOURCES['zh'] = ('SLR93', ['93/data_aishell3.tgz'], 'Chinese (Mandarin)', 'zh', 'Hans', 'ltr')
B.DESCR['zh'] = 'AISHELL-3 multi-speaker Mandarin speech, selected sentences'
B.from_tar, B.speaker_of = from_tar, lambda fid: fid[:7]
B.MIRROR = B.HOSTS[0]
B.build('zh')
