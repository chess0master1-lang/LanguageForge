"""Inflection (“Forms”) units from Wiktionary paradigm tables (scripts/vocab/extract_forms.py output).

Usage: python -I scripts/curriculum/build_paradigms.py <forms_dir> [out_dir]

For each course: the most frequent headwords (core-word rank) that have an inflection table are grouped by part of speech
into units of up to 8 words. Each word keeps its table exactly as Wiktionary records it (form + tags), and the unit's
drills ask the learner to produce a form from its tags (“hablar — first-person singular present indicative → ?”), graded
against the recorded form(s). Tags are rendered in plain words (1st person singular, present, …). Levels by frequency
rank of the headword: A1 (top 300), A2 (to 1,000), B1 (to 2,500), B2 (rest).
Output: <out_dir>/<id>.json → “Forms” units (js/data/packs.js). Licence CC BY-SA 4.0 / GFDL (English Wiktionary).
"""
import json, os, re, sys
from collections import defaultdict

FORMS, OUT = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else 'data/paradigms')
PER_UNIT, MAX_WORDS, MAX_FORMS = 8, 96, 40
TAG = {'first-person': '1st person', 'second-person': '2nd person', 'third-person': '3rd person', 'singular': 'singular', 'plural': 'plural',
       'present': 'present', 'past': 'past', 'future': 'future', 'imperfect': 'imperfect', 'preterite': 'preterite', 'perfect': 'perfect', 'pluperfect': 'pluperfect',
       'indicative': 'indicative', 'subjunctive': 'subjunctive', 'conditional': 'conditional', 'imperative': 'imperative', 'infinitive': 'infinitive', 'participle': 'participle', 'gerund': 'gerund',
       'nominative': 'nominative', 'accusative': 'accusative', 'genitive': 'genitive', 'dative': 'dative', 'ablative': 'ablative', 'locative': 'locative', 'instrumental': 'instrumental', 'vocative': 'vocative',
       'masculine': 'masculine', 'feminine': 'feminine', 'neuter': 'neuter', 'definite': 'definite', 'indefinite': 'indefinite', 'comparative': 'comparative', 'superlative': 'superlative',
       'formal': 'formal', 'informal': 'informal', 'polite': 'polite', 'negative': 'negative', 'positive': 'positive', 'active': 'active', 'passive': 'passive', 'reflexive': 'reflexive',
       'dual': 'dual', 'construct': 'construct state', 'possessive': 'possessive', 'oblique': 'oblique', 'direct': 'direct', 'honorific': 'honorific', 'familiar': 'familiar', 'inclusive': 'inclusive', 'exclusive': 'exclusive',
       'strong': 'strong', 'weak': 'weak', 'mixed': 'mixed', 'attributive': 'attributive', 'predicative': 'predicative', 'stem': 'stem', 'short': 'short form', 'long': 'long form'}
SKIP = {'error-unrecognized-form', 'error-unknown-tag', 'multiword-construction', 'rare', 'archaic', 'obsolete', 'dated', 'alternative', 'misspelling', 'nonstandard', 'colloquial'}


def label(tags):
    ts = [TAG[t] for t in tags if t in TAG]
    return ' '.join(ts) if ts else None


os.makedirs(OUT, exist_ok=True)
total_units = total_words = 0
for f in sorted(os.listdir(FORMS)):
    if not f.endswith('.jsonl'): continue
    cid = f[:-6]
    vp = f'data/vocab/{cid}.json'
    vocab = json.load(open(vp, encoding='utf-8'))['words'] if os.path.exists(vp) else []
    rank = {r[0]: i for i, r in enumerate(vocab)}
    core_pos = {r[0]: r[2] for r in vocab}
    core_gloss = {r[0]: r[1] for r in vocab}
    FUNC = {'prep', 'postp', 'conj', 'particle', 'det', 'article', 'adv', 'pron', 'num', 'intj'}
    entries, seen = [], set()
    for line in open(os.path.join(FORMS, f), encoding='utf-8'):
        e = json.loads(line)
        if e['w'] in seen or e['pos'] not in ('verb', 'noun', 'adj', 'pron', 'det'): continue
        cp = core_pos.get(e['w'], '')
        # the paradigm must belong to the word the learner knows: Arabic على is a preposition (not the verb عَلَا), Swahili hizi
        # “these” (not the verb -hizi). Core-word POS comes from the course dictionary; '' and 'word' are unknown.
        if cp and cp not in ('word', e['pos']) and not (cp in ('noun', 'name') and e['pos'] == 'noun'): continue
        if e['pos'] == 'verb' and e['w'] in core_gloss and not re.match(r'(\([^)]*\) )?to \w', core_gloss[e['w']]): continue   # the FIRST sense must be a verb sense   # the learner's word is not a verb (Swahili hizi “these”, tuna “we have”)
        non_latin = any(ord(ch) > 0x24F for ch in e['w'])
        forms = []
        for form, tags in e['forms']:
            if set(tags) & SKIP or form == e['w'] and len(tags) < 2: continue
            if form in ('-', '—', '–') or (non_latin and all(ord(ch) < 0x250 for ch in form)): continue   # placeholders; romanisations of a non-Latin word
            lab = label(tags)
            if lab and len(form) <= 40: forms.append([form, lab])
        # one form per label (Wiktionary may list several spellings): keep all spellings as accepted answers
        by = defaultdict(list)
        for form, lab in forms:
            if form not in by[lab]: by[lab].append(form)
        if len(by) < 3: continue
        seen.add(e['w'])
        entries.append({'w': e['w'], 'pos': e['pos'], 'ipa': e.get('ipa', ''), 'rank': rank.get(e['w'], 10 ** 6), 'forms': [[lab, fs[:3]] for lab, fs in list(by.items())[:MAX_FORMS]]})
    entries.sort(key=lambda e: e['rank'])
    entries = entries[:MAX_WORDS]
    if not entries: continue
    units = []
    for pos in ('verb', 'noun', 'adj', 'pron', 'det'):
        es = [e for e in entries if e['pos'] == pos]
        for k in range(0, len(es), PER_UNIT):
            chunk = es[k:k + PER_UNIT]
            r = chunk[0]['rank']
            level = 'A1' if r < 300 else 'A2' if r < 1000 else 'B1' if r < 2500 else 'B2'
            units.append({'id': f'{pos}{k // PER_UNIT + 1}', 'level': level, 'pos': pos, 'words': chunk})
    with open(os.path.join(OUT, cid + '.json'), 'w', encoding='utf-8') as out:
        json.dump({'id': cid, 'source': 'Inflection tables from English Wiktionary (via kaikki.org / wiktextract), as recorded there', 'license': 'CC BY-SA 4.0 and GFDL', 'units': units}, out, ensure_ascii=False, separators=(',', ':'))
    total_units += len(units); total_words += len(entries)
    print(cid, len(units), 'units', len(entries), 'words', flush=True)
print('total', total_units, 'units', total_words, 'words')
