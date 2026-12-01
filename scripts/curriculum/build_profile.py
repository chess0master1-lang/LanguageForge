"""“How this language works”: verified typological facts for every catalogue language, from WALS and Grambank (CC BY 4.0).

Usage: python -I scripts/curriculum/build_profile.py <typology_dir> [out_dir] [langs.json]
<typology_dir> holds the CLDF tables wals_{languages,values,parameters,codes}.csv and gb_{…}.csv
(github.com/cldf-datasets/wals, github.com/grambank/grambank). Languages are matched by Glottocode (catalogue entries
carry one), then ISO 639-3. Each fact keeps its source and the value exactly as the database codes it; the one-line
“why it matters” notes are written per WALS feature (not per language) so nothing language-specific is invented.
Output: <out_dir>/<id>.json → one “How <language> works” unit per course (js/data/packs.js).
"""
import csv, json, os, sys

TYPO = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else 'data/profile'
# WALS feature → (learner-facing label, why it matters)
WALS = {
    '81A': ('Basic word order', 'The order of subject, object and verb in a plain statement. Everything else in the sentence tends to follow from it.'),
    '85A': ('Prepositions or postpositions', 'Whether words like “in / on / with” come before the noun (prepositions) or after it (postpositions).'),
    '86A': ('Possessor and noun', 'Where “the teacher’s book” puts the possessor: before or after the thing possessed.'),
    '87A': ('Adjective and noun', 'Whether adjectives come before the noun (a red car) or after it (a car red).'),
    '88A': ('Demonstrative and noun', 'Where “this / that” sits relative to the noun.'),
    '89A': ('Numeral and noun', 'Where numbers sit relative to the noun.'),
    '90A': ('Relative clause and noun', 'Whether “the man who called” puts the clause after the noun or before it.'),
    '93A': ('Question words', 'Whether question words move to the start (What did you see?) or stay where the answer would be (You saw what?).'),
    '116A': ('Yes/no questions', 'How a statement becomes a yes/no question: a particle, word order, intonation or verb marking.'),
    '112A': ('Negation', 'What kind of word or affix makes a sentence negative.'),
    '143A': ('Negative and verb', 'Whether the negator comes before or after the verb.'),
    '30A': ('Grammatical genders', 'How many noun classes or genders agreement distinguishes (none, two, three, five or more).'),
    '31A': ('Type of gender system', 'Whether genders follow sex (masculine/feminine) or other criteria (animacy, shape, noun classes).'),
    '33A': ('Plural marking', 'How nouns show plural: a suffix, prefix, a separate word, tone, or nothing.'),
    '37A': ('Definite article', 'Whether the language has a word for “the”, uses a demonstrative instead, or has none.'),
    '38A': ('Indefinite article', 'Whether the language has a word for “a / an”, uses “one”, or has none.'),
    '49A': ('Cases', 'How many case forms nouns take (English has almost none; Finnish has fifteen).'),
    '51A': ('Where case is marked', 'Whether case appears as suffixes, prefixes, tone, or separate words.'),
    '98A': ('Alignment (case)', 'Whether the subject of “she sleeps” is marked like the subject of “she sees him” (nominative–accusative) or like its object (ergative–absolutive).'),
    '101A': ('Pronoun subjects', 'Whether the subject pronoun must be said (English: she goes) or the verb alone shows it (Spanish: va).'),
    '102A': ('Person marking on the verb', 'Whether the verb agrees with its subject, with both subject and object, or with neither.'),
    '65A': ('Perfective / imperfective', 'Whether the verb distinguishes completed from ongoing action by its form.'),
    '66A': ('Past tense', 'Whether the verb has a grammatical past tense, and how many degrees of remoteness.'),
    '67A': ('Future tense', 'Whether the verb has a grammatical future tense.'),
    '69A': ('Tense/aspect affixes', 'Whether tense and aspect are prefixes, suffixes, tone, or separate particles.'),
    '70A': ('Imperative', 'Whether commands have a dedicated verb form.'),
    '71A': ('Prohibitive', 'How “don’t …!” is formed: the normal negator with the imperative, or a special construction.'),
    '107A': ('Passive', 'Whether there is a passive construction (the letter was written).'),
    '117A': ('Having', 'How “I have a car” is expressed: a verb “have”, a locative (“at me is a car”), or another pattern.'),
    '119A': ('“Is” for things and places', 'Whether “she is a teacher” and “she is at home” use the same construction.'),
    '45A': ('Politeness in pronouns', 'Whether “you” has polite and familiar forms (French tu/vous), more levels, or none.'),
    '44A': ('Gender in pronouns', 'Whether pronouns distinguish he/she, and in which persons.'),
    '39A': ('Inclusive / exclusive “we”', 'Whether there are two words for “we”: one including the listener and one excluding them.'),
    '55A': ('Numeral classifiers', 'Whether counting needs a classifier word (Japanese: three *flat-things* paper).'),
    '26A': ('Prefixes or suffixes', 'Whether grammatical marking is mostly at the end of words, the beginning, or balanced.'),
    '20A': ('Fusion of endings', 'Whether endings stack one meaning each (agglutinative) or fuse several meanings into one (fusional).'),
    '13A': ('Tone', 'Whether pitch changes the meaning of words, and how complex the tone system is.'),
    '14A': ('Word stress', 'Whether stress always falls on the same syllable (and which), or must be learned per word.'),
    '1A': ('Consonant inventory', 'How many consonant sounds there are compared with the world average (about 22).'),
    '2A': ('Vowel inventory', 'How many distinct vowel qualities there are (average 5–6).'),
    '12A': ('Syllable structure', 'Whether syllables are simple (CV), moderately complex, or complex (English “strengths”).'),
}
GB_KEYWORDS = ['definite or specific articles', 'indefinite articles', 'gender distinction in independent 3rd person pronouns', 'productive plural marking', 'past tense', 'future tense', 'standard negation be marked by an affix', 'numeral classifier', 'politeness', 'honorific', 'inclusive/exclusive', 'reduplication', 'copula', 'passive', 'causative', 'tone', 'possessor', 'comparative', 'question particle', 'order of core argument', 'verb-final', 'verb-initial', 'adposition', 'case marking on nouns', 'agreement with the subject', 'agreement with the object', 'evidential']


def read(path):
    return list(csv.DictReader(open(path, encoding='utf-8')))


_wl = read(os.path.join(TYPO, 'wals_languages.csv'))
_nvals = {}
for r in read(os.path.join(TYPO, 'wals_values.csv')): _nvals[r['Language_ID']] = _nvals.get(r['Language_ID'], 0) + 1
# several WALS entries can share a Glottocode (Spanish and Canary Islands Spanish are both stan1288): keep the best-described one
wals_lang, wals_iso = {}, {}
for r in sorted(_wl, key=lambda r: _nvals.get(r['ID'], 0)):
    if r.get('Glottocode'): wals_lang[r['Glottocode']] = r
    if r.get('ISO639P3code'): wals_iso[r['ISO639P3code']] = r
wals_codes = {r['ID']: r['Name'] for r in read(os.path.join(TYPO, 'wals_codes.csv'))}
wals_vals = {}
for r in read(os.path.join(TYPO, 'wals_values.csv')):
    if r['Parameter_ID'] in WALS: wals_vals.setdefault(r['Language_ID'], {})[r['Parameter_ID']] = wals_codes.get(r['Code_ID'], r['Value'])
gb_params = {r['ID']: r['Name'] for r in read(os.path.join(TYPO, 'gb_parameters.csv'))}
gb_pick = {pid: name for pid, name in gb_params.items() if any(k in name.lower() for k in GB_KEYWORDS)}
gb_vals = {}
for r in read(os.path.join(TYPO, 'gb_values.csv')):
    if r['Parameter_ID'] in gb_pick and r['Value'] in ('0', '1'): gb_vals.setdefault(r['Language_ID'], {})[r['Parameter_ID']] = r['Value']
gb_iso = {r['ISO639P3code']: r['ID'] for r in read(os.path.join(TYPO, 'gb_languages.csv')) if r.get('ISO639P3code')}

# the catalogue as the app sees it (id, name, iso, glottocode from Glottolog), dumped by:
#   node -e "… CATALOG.filter(l=>!l.via&&!l.parent).map(l=>({id,name,iso,glottocode}))" > <langs.json>   (3rd argument)
LANGS = sys.argv[3] if len(sys.argv) > 3 else 'data/catalog_langs.json'
langs = [(l['id'], l['name'], l.get('iso'), l.get('glottocode')) for l in json.load(open(LANGS, encoding='utf-8'))]
gmap = {}
os.makedirs(OUT, exist_ok=True)
done = 0
for cid, name, iso, glot in langs:
    glot = glot or gmap.get(cid)
    wl = (wals_lang.get(glot) if glot else None) or wals_iso.get(iso)
    facts = []
    if wl:
        for pid, val in wals_vals.get(wl['ID'], {}).items():
            label, why = WALS[pid]
            facts.append({'src': 'WALS', 'feature': label, 'value': val, 'why': why, 'ref': f'WALS {pid} ({wl["Name"]})'})
    gl = glot if glot in gb_vals else gb_iso.get(iso)
    if gl and gl in gb_vals:
        for pid, v in gb_vals[gl].items():
            facts.append({'src': 'Grambank', 'feature': gb_pick[pid], 'value': 'yes' if v == '1' else 'no', 'why': '', 'ref': f'Grambank {pid}'})
    if len(facts) < 4: continue
    order = list(WALS)
    facts.sort(key=lambda f: (0 if f['src'] == 'WALS' else 1, order.index(next((p for p, (l, _) in WALS.items() if l == f['feature']), '999A')) if f['src'] == 'WALS' else 0))
    with open(os.path.join(OUT, cid + '.json'), 'w', encoding='utf-8') as f:
        json.dump({'id': cid, 'name': name, 'source': 'WALS Online (Dryer & Haspelmath, eds., 2013) and Grambank (Skirgård et al., 2023)', 'license': 'CC BY 4.0', 'facts': facts}, f, ensure_ascii=False, separators=(',', ':'))
    done += 1
print('profiles', done, 'of', len(langs))
