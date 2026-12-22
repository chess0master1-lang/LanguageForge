"""Minimal pairs: two frequent words that differ in one sound a learner can confuse, from Wiktionary transcriptions.

Usage: python -I scripts/curriculum/build_pairs.py <ipa_dir> [out_dir] [ids...]

A pair is kept only when all of this holds:
- both words are among the course's frequent words, with an English meaning of their own (not the same meaning twice);
- in the same kind of transcription they are equal except for one segment, or for the place of the stress;
- no transcription listed for one word is also listed for the other (that would be a merger for some speakers);
- the two sounds are neighbours (NEAR), or the same sound with another length, tone, nasality, aspiration or colouring;
- the contrast is not one that many speakers of the language do not make (MERGED);
- the transcriptions are for the accent the course teaches (ACCENT), or carry no accent label;
- where the spelling leaves vowels out, or one character has several readings, the transcription agrees with the romanization
  that belongs to the meaning shown.
Nothing is composed here: words, meanings and transcriptions are copied. Output: <out_dir>/<id>.json, licence CC BY-SA 4.0 / GFDL.
"""
import collections, json, os, re, sys, unicodedata
sys.stdout.reconfigure(encoding='utf-8')
IPA = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else 'data/pairs'; ONLY = set(sys.argv[3:])
MAX_CONTRASTS, MAX_PAIRS, MIN_PAIRS = 12, 6, 2
IGNORE = set('\u032a\u031a\u032f\u0329\u031e\u031f\u0320\u0308\u031c\u0339\u033d')   # fine phonetic detail, not a contrast
DETAIL = set('\u031d\u0325\u030a\u033a\u033b\u0324')   # predictable in most languages, a sound of its own in some: never offered as the contrast itself, except OWN
PREDICTABLE = {'da': '\u0325\u030a', 'ja': '\u0325\u030a', 'de': '\u0325\u030a'}
OWN = {'cs': ({'r'}, '\u031d'), 'is': (set('lnrmɲŋ'), '\u0325\u030a'), 'cy': (set('nrmŋ'), '\u0325\u030a'), 'my': (set('nmlŋɲw'), '\u0325\u030a')}
# The accent each course teaches (its `variety`), as Wiktionary labels it. Elsewhere: only transcriptions without an accent label.
ACCENT = {'ca': {'Central'}, 'fa': {'Iran', 'Tehrani'}, 'ga': {'Connacht'}, 'yi': {'YIVO'}, 'hy': {'Eastern-Armenian'}, 'vi': {'Hà-Nội'}, 'zh': {'Standard-Chinese'}, 'ko': {'SK-Standard'}, 'pt': {'Brazil'},
          'he': {'Modern-Israeli'}, 'lat': {'Classical-Latin'}, 'san': {'Classical-Sanskrit'}, 'id': {'Standard-Indonesian'}, 'tl': {'Standard-Tagalog'}, 'mn': {'Ulaanbaatar'}, 'afb': {'Kuwait'}, 'sme': {'Kautokeino'}}
UNLABELLED_TOO = {'yi', 'ga', 'id', 'tl', 'mn', 'afb', 'lat'}   # there an unlabelled transcription is the general one
NEUTRAL = {'standard', 'Standard', 'common', 'formal', 'literary', 'singular', 'plural', 'Hindi', 'Urdu', 'Gujarati', 'Sweden', 'Central-Sweden', 'Netherlands', 'Germany'}
ODD = {'colloquial', 'dialectal', 'regional', 'nonstandard', 'archaic', 'obsolete', 'letter', 'phoneme', 'rare', 'proscribed', 'unstressed', 'uncommon', 'Rio-de-Janeiro', 'Portugal'}
def taught(cid, tags):
    t = set(tags)
    if cid in ACCENT and t: return bool(t & ACCENT[cid]) and not t & ODD
    return t <= NEUTRAL and (cid not in ACCENT or cid in UNLABELLED_TOO)
ZH_TONE = {'˥˥': '1 (mā)', '˧˥': '2 (má)', '˨˩˦': '3 (mǎ)', '˥˩': '4 (mà)'}
TONES = str.maketrans('¹²³⁴⁵', '˩˨˧˦˥')
NEAR = {frozenset(p.split()) for p in ('''i ɪ,i e,ɪ e,ɪ ɛ,e ɛ,ɛ æ,æ a,a ɑ,a ʌ,ʌ ɑ,æ ʌ,æ ɑ,u ʊ,u o,ʊ o,ʊ ɔ,o ɔ,ɔ ɑ,ɔ ɒ,ɒ ɑ,ɒ a,a ɛ,a ɔ,y u,y i,y ø,ø o,ø e,ø œ,œ ɔ,œ ɛ,ʏ ʊ,ʏ ɪ,ʏ œ,ɨ i,ɨ u,ɨ ɛ,
ɨ e,ɘ i,ɘ ɛ,ɘ e,ɯ u,ɯ i,ɤ o,ɤ ɯ,ɤ ə,ə a,ə e,ə ɛ,ə ʌ,ɐ a,ʉ u,ʉ y,ʉ ø,ɵ o,ɵ u,ɵ ʊ,ɑ ɔ,ɑ o,p b,t d,k ɡ,c ɟ,k q,q ɢ,f v,s z,ʃ ʒ,ʂ ʐ,ɕ ʑ,x ɣ,χ ʁ,ħ ʕ,t͡s d͡z,t͡ʃ d͡ʒ,t͡ɕ d͡ʑ,t͡ʂ d͡ʐ,ʈ ɖ,θ ð,θ s,θ t,θ f,ð d,ð z,x h,
χ h,ħ h,ħ x,ħ χ,ʕ ʔ,x k,χ q,ɣ ɡ,ʁ ɡ,s ʃ,s ʂ,s ɕ,ʂ ɕ,ʃ ɕ,ʃ ʂ,z ʒ,z ʐ,z ʑ,t͡ʃ ʃ,d͡ʒ ʒ,t͡ʂ t͡ɕ,d͡ʐ d͡ʑ,t͡s s,d͡z z,t͡s t͡ʃ,t͡s t͡ɕ,t͡s t͡ʂ,t͡s t,t͡ʃ t,ʈ t,ɖ d,ɳ n,ɭ l,ɽ ɾ,ɽ ɖ,r l,ɾ l,ɾ r,ɹ l,ʁ l,ɹ r,ʎ l,ʎ j,ɲ n,ɲ ŋ,ŋ n,m n,ŋ m,v w,v b,β b,
f p,f h,ɸ h,ɬ l,ɬ s,ɬ ʃ,ɓ b,ɗ d,ɠ ɡ,j d͡ʒ,c k,ɟ ɡ,c t͡ʃ''').replace('\n', '').split(',')}
MERGED = {'fr': 'e ɛ,a ɑ,ɛ̃ œ̃,o ɔ,ø œ,ø ə', 'es': 's θ,ʎ ʝ,ʎ j', 'de': 'eː ɛː', 'it': 'e ɛ,o ɔ,s z,t͡s d͡z', 'nl': 'f v,s z,x ɣ', 'ko': 'e ɛ,e̞ ɛ', 'th': 'r l,ɾ l', 'en': 'ɔ ɑ,ɒ ɑ,ɔː ɑː,ɒ ɔː', 'ca': 'ʎ j', 'gl': 's θ',
          'lo': 'r l,ɾ l', 'pt': 'ʁ ɾ', 'ro': 'ɨ i', 'eu': 's z', 'hu': 'e ɛ', 'pl': 'ɔ̃ ɔ', 'uk': 'e ɪ,ɛ ɪ', 'be': 'e ɛ', 'ru': 'e ɪ,i ɪ,ɪ i,a ɐ,ɐ ə,e ɛ'}
BAD = re.compile(r'\b(vulgar|offensive|slur|fuck|shit|penis|vagina|whore|slut|cunt|bitch|dick|cock|faggot|nigg|rape|semen|testicle|prostitut|anus|arse|genital|pubic|pubes|copulat|faec|fece|excrement|defecat|urin|piss|fart|bastard|nipple|teat|idiot|moron|brothel|derogatory|pejorative|insult|vulgar|sex|breast|turd|dung|stupid person)\w*\b|\bass(es|hole)?\b', re.I)
FORM = re.compile(r'\b(form|singular|plural|participle|genitive|dative|accusative|nominative|imperative|indicative|subjunctive|tense|person|infinitive|spelling|synonym|abbreviation) (\w+ )?of\b|^(plural|singular|inflection|(first|second|third)-person|feminine|masculine|genitive|dative|accusative|past|present|alternative|misspelling|abbreviation|initialism|obsolete|archaic|letter|surname|a (male|female) given|also (a|the|an|first|second|third|past|present|used)?\b)', re.I)
VOWELS = set('iɪeɛæaɑʌuʊoɔɒyøœʏɨɘɯɤəɐʉɵ')
SKIP = {'sw': {'nyoko'}}   # an insult in everyday use
CONTENT = {'noun', 'verb', 'adj', 'adv', 'num'}

def seg(s):
    """Transcription → (segments, index of the segment that opens the stressed syllable) or None when it is partial or lists alternatives."""
    s = s.strip().strip('/[]')
    if not s or re.search(r'[()~,…*0-9⁽⁾|‖]|(^|\s)-|-(\s|$)|\s', s): return None
    out, stress, tie = [], -1, False
    s = unicodedata.normalize('NFD', s.translate(TONES)).replace('.', '')
    s = re.sub(r'(\w)([ˈˌ]?)\1([\u0361\u035c])(\w)', r'\2\1\3\4ː', s)   # a long affricate written t.t͡s
    for ch in s:
        if ch == 'ˈ': stress = len(out); continue
        if ch in 'ˌ.‿-' or ch in IGNORE or ch in PREDICTABLE.get(CID, ''): continue
        if ch in '\u0361\u035c':
            if out: out[-1] += '\u0361'; tie = True
            continue
        if tie: out[-1] += ch; tie = False
        elif out and (unicodedata.combining(ch) or unicodedata.category(ch) in ('Lm', 'Sk')): out[-1] += ch
        elif unicodedata.combining(ch) or unicodedata.category(ch) in ('Lm', 'Sk'): return None
        elif out and out[-1] == ch and not unicodedata.combining(ch): out[-1] += 'ː'   # a double consonant written twice
        else: out.append(ch.replace('g', 'ɡ'))
    return (tuple(out), stress) if len(out) > 1 else None
def split(x):
    m = re.match(r'^(.\u0361.|.)(.*)$', x, re.S); return m.group(1), m.group(2)
def close(a, b, cid):
    if any(frozenset(unicodedata.normalize('NFD', p).split()) == frozenset((a, b)) for p in MERGED.get(cid, '').split(',') if p): return False
    (x, dx), (y, dy) = split(a), split(b)
    if x == y and (odd := {c for c in set(dx) ^ set(dy) if c in DETAIL}):
        letters, marks = OWN.get(cid, ((), '')); return x in letters and odd <= set(marks) and len(set(dx) ^ set(dy)) == 1
    return dx != dy if x == y else dx == dy and frozenset((x, y)) in NEAR
def name(a, b):
    (x, dx), (y, dy) = split(a), split(b)
    tone = '[˥˦˧˨˩]+'
    if (m := re.findall(tone, dx)) and m == re.findall(tone, dy): dx, dy = re.sub(tone, '', dx), re.sub(tone, '', dy); a, b = x + dx, y + dy   # the same tone on both: leave it out of the name
    if x == y and ('ː' in dx) != ('ː' in dy) and dx.replace('ː', '') == dy.replace('ː', ''): return f'short and long {x}'
    if x == y and re.sub(r'[˥˦˧˨˩\u0300-\u030f\u1dc4-\u1dc7]', '', dx) == re.sub(r'[˥˦˧˨˩\u0300-\u030f\u1dc4-\u1dc7]', '', dy) and re.search('[˥˦˧˨˩]', dx + dy): return 'tones ' + ' and '.join(ZH_TONE.get(t, t) if CID == 'zh' else t for t in [''.join(re.findall('[˥˦˧˨˩]', d)) or 'none' for d in (dx, dy)])
    return f'{a} and {b}'

def senses(gloss, limit=60):
    """The first meanings that fit: a rare noun alone would hide the frequent word spelled the same."""
    out = ''
    for x in (re.sub(r'\s*\([^)]*\)', '', p).strip() or p.strip() for p in str(gloss).split(';')):
        if x and x not in out.split('; '):
            if out and len(out) + len(x) + 2 > limit: break
            out = f'{out}; {x}' if out else x
    return out
def plain(ipa, one):
    """A transcription without fine detail, to see whether two words can sound the same."""
    s = unicodedata.normalize('NFD', ipa.strip('/[]').translate(TONES)); s = ''.join(c for c in s if c not in IGNORE and c not in DETAIL and c not in 'ˌ.‿-' and not (one and c == 'ˈ'))
    return re.sub('ː(?=ˀ)', '', s).replace('g', 'ɡ')
ROM = [('ḵ', 'x'), ('kh', 'x'), ('x', 'x'), ('χ', 'x'), ('ḥ', 'H'), ('ħ', 'H'), ('sh', 'S'), ('š', 'S'), ('ʃ', 'S'), ('ch', 'C'), ('č', 'C'), ('t͡ʃ', 'C'), ('tʃ', 'C'), ('d͡ʒ', 'J'), ('dʒ', 'J'), ('j', 'J'), ('ǧ', 'J'), ('ž', 'J'), ('ʒ', 'J'), ('t͡s', 'c'), ('ts', 'c'),
       ('ṯ', 'T'), ('θ', 'T'), ('ḏ', 'D'), ('ð', 'D'), ('ẓ', 'D'), ('gh', 'G'), ('ḡ', 'G'), ('ġ', 'G'), ('ɣ', 'G'), ('ɡ', 'g'), ('ʁ', 'r'), ('ʀ', 'r'), ('ɾ', 'r'), ('ɽ', 'r'), ('ɹ', 'r'), ('ʋ', 'w'), ('v', 'w'), ('ʈ', 't'), ('ɖ', 'd'), ('ɳ', 'n'), ('ŋ', 'n'), ('ɫ', 'l')]
def skeleton(s, ipa):
    """Consonants and vowel classes, comparable between a romanization and a transcription."""
    s = unicodedata.normalize('NFC', s.strip('/[]').lower())
    if ipa: s = s.replace('j', 'y')
    else: s = s.replace('g͟h', 'gh')
    for a, b in ROM: s = s.replace(a, b)
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if not unicodedata.combining(c))
    s = re.sub('[ʔʕʿʾʼ\'’ˈˌ.ː:ˤˠʰʱʷʲ‿()\\- ]', '', s)
    for cs, v in (('aæɑɐʌəä', 'a'), ('ieɪɛ', 'i'), ('uoʊɔɵ', 'u')): s = re.sub(f'[{cs}]+', v, s)
    return re.sub(r'(.)\1+', r'\1', s.replace('uw', 'u').replace('iy', 'i'))
ABJAD = re.compile('[\u0590-\u05ff\u0600-\u08ff\u0700-\u074f]'); VOWELLED = {'ckb', 'ug', 'ks'}   # these write their vowels
PINYIN = {'\u0304': '˥˥', '\u0301': '˧˥', '\u030c': '˨˩˦', '\u0300': '˥˩'}
def syllable(ipa): s = ipa.strip('/[]').translate(TONES); return re.sub('[˥˦˧˨˩]', '', s), ''.join(re.findall('[˥˦˧˨˩]', s))
def one_reading(cid, var, words):
    """Drops words whose transcription may belong to another word written the same."""
    if cid == 'zh':
        base = {w: ''.join(c for c in unicodedata.normalize('NFD', words[w][2]) if c not in PINYIN) for w in var}; usual = collections.defaultdict(collections.Counter)
        single = {w: syllable(v[0][1]) for w, v in var.items() if len({x[1] for x in v}) == 1 and len(w) == 1}
        for w, (s, _) in single.items(): usual[base[w]][s] += 1
        tone = {w: next((PINYIN[c] for c in unicodedata.normalize('NFD', words[w][2]) if c in PINYIN), '') for w in single}
        return {w: var[w] for w, (s, t) in single.items() if t and t == tone[w] and usual[base[w]].most_common(1)[0][0] == s}
    out = {}
    for w, v in var.items():
        if cid not in VOWELLED and ABJAD.search(w):
            sk = {skeleton(x[1], True) for x in v}
            verbs = [p.strip().startswith('to ') for p in words[w][3].split(';') if p.strip()]
            if any(verbs) != all(verbs): continue   # a verb and a noun spelled alike: they are read differently
            if not words[w][2] or sk != {skeleton(words[w][2], False)}: continue
        out[w] = v
    return out

COMMON = {'the', 'and', 'for', 'with', 'one', 'not', 'that', 'something', 'someone', 'person'}
def content(g): return set(re.findall(r'\w{3,}', g.lower())) - COMMON
os.makedirs(OUT, exist_ok=True); done = []
for f in sorted(os.listdir(IPA)):
    cid = CID = f[:-6]; vp = f'data/vocab/{cid}.json'
    if not f.endswith('.jsonl') or (ONLY and cid not in ONLY) or not os.path.exists(vp): continue
    words = {}; data = json.load(open(vp, encoding='utf-8'))
    if not isinstance(data, dict): continue   # an index, not a word list
    for i, r in enumerate(data['words']):
        g = senses(r[1])
        if cid == 'ja' and len(r[0]) == 1 and '\u4e00' <= r[0] <= '\u9fff': continue   # one character, several readings: a voice may choose another one
        if r[0] in words or r[0] in SKIP.get(cid, ()) or not g or len(g) > 60 or any(FORM.search(p.strip()) for p in str(r[1]).split(';')) or BAD.search(r[1]) or not re.search(r'\w', r[0]) or r[0] != r[0].strip() or ' ' in r[0]: continue
        words[r[0]] = (i + (0 if r[2] in CONTENT else 1500), g, r[8] if len(r) > 8 else '', str(r[1]))
    var, sound = {}, {}
    for line in open(os.path.join(IPA, f), encoding='utf-8'):
        e = json.loads(line)
        if e['w'] not in words or not e['ipa']: continue
        for ipa, tags in e['ipa']:
            if ipa[:1] in '/[': sound.setdefault(e['w'], []).append(ipa)
            if ipa[:1] in '/[' and taught(cid, tags): var.setdefault(e['w'], []).append((ipa[0], ipa, seg(ipa)))
    var = one_reading(cid, var, words)
    if not var: continue
    kind = '/' if sum(any(k == '/' for k, _, _ in v) for v in var.values()) > len(var) / 2 else '['
    first, every = {}, {}
    for w, v in var.items():
        same = [(i, s) for k, i, s in v if k == kind]
        if not same or any(s is None for _, s in same): continue
        first[w] = same[0]; every[w] = {s for _, s in same}
    heard = {w: {plain(i, sum(c in VOWELS for c in first[w][0]) < 2) for _, i, _ in var[w]} for w in first}
    slots, bare = collections.defaultdict(list), collections.defaultdict(list)
    for w, (_, (s, st)) in first.items():
        bare[s].append(w)
        for i in range(len(s)): slots[(s[:i], s[i + 1:], st)].append((s[i], w))
    found = collections.defaultdict(list)
    def add(key, label, a, b):
        ga, gb = words[a][1], words[b][1]
        if a.lower() == b.lower() or ga.lower() == gb.lower() or every[a] & every[b] or heard[a] & heard[b] or content(ga) & content(gb): return
        if any(x[0] == y[0] for x in every[a] for y in every[b]) and key != 'stress': return
        # scripts that leave short vowels out: a voice may read another word when only a short vowel differs
        if re.search('[\u0590-\u05ff\u0600-\u08ff]', a) and key != 'stress' and all(split(k)[0] in VOWELS for k in key.split()) and 'ː' not in key: return
        found[label].append((key, (words[a][0] + words[b][0], a, b)))
    for ws in slots.values():
        for i in range(len(ws)):
            for j in range(i + 1, len(ws)):
                (x, a), (y, b) = ws[i], ws[j]
                if x != y and close(x, y, cid):
                    if x > y: x, y, a, b = y, x, b, a
                    add(f'{x} {y}', name(x, y), a, b)
    for ws in bare.values():
        for i in range(len(ws)):
            for j in range(i + 1, len(ws)):
                if {first[ws[i]][1][1], first[ws[j]][1][1]}.isdisjoint({-1}) and first[ws[i]][1][1] != first[ws[j]][1][1]: add('stress', 'where the stress falls', ws[i], ws[j])
    rows = []
    for label, both in found.items():   # one row per name, whatever vowel carries the tone
        key = collections.Counter(k for k, _ in both).most_common(1)[0][0]; ps = [p for _, p in both]
        used, keep = collections.Counter(), []
        for _, a, b in sorted(ps):
            if used[a] or used[b]: continue
            used[a] += 1; used[b] += 1; keep.append((a, b))
            if len(keep) == MAX_PAIRS: break
        if len(keep) >= MIN_PAIRS: rows.append((-len(keep), sum(words[a][0] + words[b][0] for a, b in keep) / len(keep), key, label, keep))
    rows.sort()
    if not rows: continue
    out = {'id': cid, 'source': 'Words and IPA transcriptions from English Wiktionary (via kaikki.org / wiktextract)', 'license': 'CC BY-SA 4.0 and GFDL', 'contrasts': [
        {'key': key, 'name': label, 'pairs': [[a, b, words[a][1], words[b][1], first[a][0], first[b][0], *([words[a][2], words[b][2]] if words[a][2] and words[b][2] else [])] for a, b in keep]} for _, _, key, label, keep in rows[:MAX_CONTRASTS]]}
    json.dump(out, open(os.path.join(OUT, f'{cid}.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
    done.append((cid, len(out['contrasts']), sum(len(c['pairs']) for c in out['contrasts'])))
print(len(done), 'languages,', sum(x[1] for x in done), 'contrasts,', sum(x[2] for x in done), 'pairs'); print(' '.join(f'{a}:{b}/{c}' for a, b, c in done))
