// Dutch units 14–16, Swedish units 12–14 and Indonesian units 12–13: core grammar the courses did not yet teach.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const nl = {
  units: [
    { n: 14, level: 'A1', title: 'Mijn, jouw & geen', goal: 'Use possessives and choose geen or niet.', can: ['Use mijn, jouw / je, zijn, haar, ons / onze, jullie, hun', 'Use geen for “no / not a”', 'Use niet everywhere else'] },
    { n: 15, level: 'A2', title: 'Commands & reflexive verbs', goal: 'Give instructions and use verbs with zich.', can: ['Form the imperative: Kom! Wacht even!', 'Use zich wassen, zich vergissen, zich herinneren', 'Choose me / je / zich / ons'] },
    { n: 16, level: 'A2', title: 'Comparisons & diminutives', goal: 'Compare things and use the very Dutch -je.', can: ['Say groter dan, het grootst', 'Use beter, best, meer, meest', 'Form -je, -tje, -pje, -etje'] },
  ],
  vocab: [
    V('mijn', 'my', 'det', 'grammar', 14, {}), V('jouw', 'your (informal)', 'det', 'grammar', 14, { forms: ['je'] }), V('zijn', 'his; its (possessive)', 'det', 'grammar', 14, { id: 'zijn-possessive' }),
    V('haar', 'her (possessive)', 'det', 'grammar', 14, {}), V('ons', 'our (with het-words)', 'det', 'grammar', 14, { forms: ['onze'] }), V('hun', 'their', 'det', 'grammar', 14, {}),
    V('geen', 'no; not a', 'det', 'grammar', 14, {}), V('de fiets', 'bicycle', 'n', 'travel', 14, { gen: 'c' }),
    V('zich wassen', 'to wash (oneself)', 'v', 'home', 15, {}), V('zich vergissen', 'to be mistaken', 'v', 'opinion', 15, {}), V('zich herinneren', 'to remember', 'v', 'emotions', 15, {}),
    V('zich haasten', 'to hurry', 'v', 'time', 15, {}), V('wacht even', 'wait a moment', 'phrase', 'essentials', 15, {}), V('kom binnen', 'come in', 'phrase', 'essentials', 15, {}),
    V('groter dan', 'bigger than', 'phrase', 'grammar', 16, {}), V('het grootst', 'the biggest', 'phrase', 'grammar', 16, {}), V('beter', 'better', 'adj', 'grammar', 16, { forms: ['best'] }),
    V('meer', 'more', 'adv', 'grammar', 16, { forms: ['meest'] }), V('het huisje', 'little house; cottage', 'n', 'home', 16, { gen: 'n' }), V('het biertje', 'a (small) beer', 'n', 'food', 16, { gen: 'n' }),
    V('het kopje', 'cup', 'n', 'food', 16, { gen: 'n' }),
  ],
  grammar: [
    { id: 'nl-possessive-geen', u: 14, level: 'A1', title: 'Possessives and geen vs niet', summary: 'mijn, jouw / je, zijn, haar, ons / onze, jullie, hun; geen = no / not a (for nouns with een or no article), niet for everything else.',
      body: ['Possessives: **mijn, jouw** (unstressed **je**), **uw** (formal), **zijn, haar, ons / onze, jullie, hun**. *ons* goes with het-words (*ons huis*), *onze* with de-words and plurals (*onze fiets, onze kinderen*).', '**geen** replaces *een* or no article: *Ik heb een fiets → Ik heb geen fiets*; *Ik heb tijd → Ik heb geen tijd*.', '**niet** negates verbs, adjectives and nouns with *de / het* or a possessive: *Ik kom niet. Dat is niet mijn fiets.*'],
      examples: [['Onze kinderen hebben geen fiets.', 'Our children don’t have a bike.'], ['Is dat jouw jas? Nee, dat is niet mijn jas.', 'Is that your coat? No, that’s not my coat.']],
      mistakes: [{ wrong: 'Ik heb niet tijd.', right: 'Ik heb geen tijd.', why: 'Nouns without an article are negated with geen.' }, { wrong: 'ons fiets', right: 'onze fiets', why: 'fiets is a de-word: onze.' }],
      drills: [{ p: 'I have no time: Ik heb ___ tijd', a: ['geen'] }, { p: 'our bike (de-word): ___ fiets', a: ['onze'] }, { p: 'our house (het-word): ___ huis', a: ['ons'] }] },
    { id: 'nl-imperative-reflexive', u: 15, level: 'A2', title: 'The imperative and reflexive verbs', summary: 'Imperative = the stem: Kom! Wacht! Formal: Komt u binnen. Reflexive: ik was me, jij wast je, hij wast zich, wij wassen ons.',
      body: ['**Imperative**: the verb stem, for one person or many: *Kom! Wacht even! Doe de deur dicht!* Polite: *Komt u binnen* or with *alstublieft*.', '**Reflexive pronouns**: *me, je, zich, ons, je, zich* (formal *zich / u*): *ik vergis me, jij vergist je, hij vergist zich, wij vergissen ons*.', 'Some verbs are always reflexive (*zich vergissen, zich herinneren, zich haasten*); others can be used either way (*wassen / zich wassen*).'],
      examples: [['Haast je, de trein vertrekt zo!', 'Hurry up, the train is leaving soon!'], ['Ik herinner me die zomer nog goed.', 'I still remember that summer well.']],
      mistakes: [{ wrong: 'Komt!', right: 'Kom!', why: 'The informal imperative is just the stem.' }],
      drills: [{ p: 'Wait a moment! ___ even!', a: ['Wacht', 'wacht'] }, { p: 'I am mistaken: Ik vergis ___', a: ['me', 'mij'] }, { p: 'He remembers: Hij herinnert ___', a: ['zich'] }] },
    { id: 'nl-comparison-diminutive', u: 16, level: 'A2', title: 'Comparisons and diminutives', summary: 'groot → groter → het grootst; goed → beter → best; diminutives with -je, -tje, -pje, -etje are always het-words.',
      body: ['**Comparative**: add **-er** (after -r: **-der**): *groot → groter, duur → duurder*. Use **dan**: *Amsterdam is groter dan Utrecht*. **Superlative**: **-st**: *het grootst, de mooiste stad*.', 'Irregular: *goed → beter → best, veel → meer → meest, weinig → minder → minst, graag → liever → liefst*.', '**Diminutives** make things small, friendly or casual and are everywhere in Dutch: *huis → huisje, boom → boompje, bier → biertje, bal → balletje*. They are always **het**-words: *het huisje*. *Even* (just, a moment) softens requests: *Kun je even helpen?*'],
      examples: [['Deze fiets is beter dan mijn oude, maar ook duurder.', 'This bike is better than my old one, but also more expensive.'], ['Zullen we een biertje drinken op het terras?', 'Shall we have a beer on the terrace?']],
      mistakes: [{ wrong: 'gooder', right: 'beter', why: 'goed has the irregular comparative beter.' }, { wrong: 'de huisje', right: 'het huisje', why: 'All diminutives are het-words.' }],
      drills: [{ p: 'bigger than: ___ dan', a: ['groter'] }, { p: 'better: ___', a: ['beter'] }, { p: 'little house: het ___', a: ['huisje'] }, { p: 'more expensive (duur): ___', a: ['duurder'] }] },
  ],
  dialogues: [
    { u: 14, level: 'A1', title: 'Whose bike?', lines: [['A', 'Is dit jouw fiets?', 'Is this your bike?'], ['B', 'Nee, dat is niet mijn fiets. Ik heb geen fiets.', 'No, that’s not my bike. I don’t have a bike.'], ['A', 'Hoe kom je dan naar je werk?', 'So how do you get to work?'], ['B', 'Met de tram. Het is niet ver.', 'By tram. It isn’t far.']],
      qs: [{ q: 'Does B have a bike?', a: ['no'] }, { q: 'How does B get to work?', a: ['by tram', 'tram', 'the tram'] }] },
  ],
};

const sv = {
  units: [
    { n: 12, level: 'A1', title: 'Min, din & ingen', goal: 'Use possessives (including sin) and negate nouns.', can: ['Use min / mitt / mina and din / ditt / dina', 'Choose sin or hans / hennes', 'Use inte and ingen / inget / inga'] },
    { n: 13, level: 'A2', title: 'Commands & reflexive verbs', goal: 'Give instructions and use verbs with sig.', can: ['Form the imperative: Kom! Vänta! Läs!', 'Use sig: tvätta sig, känna sig, skynda sig', 'Choose mig / dig / sig / oss / er'] },
    { n: 14, level: 'A2', title: 'Comparing adverbs & “the most”', goal: 'Compare actions and things.', can: ['Use mer / mest and -are / -ast', 'Use bra → bättre → bäst', 'Use lika … som'] },
  ],
  vocab: [
    V('min', 'my (en-words)', 'det', 'grammar', 12, { forms: ['mitt', 'mina'] }), V('din', 'your (en-words)', 'det', 'grammar', 12, { forms: ['ditt', 'dina'] }),
    V('sin', 'his / her / their own (en-words)', 'det', 'grammar', 12, { forms: ['sitt', 'sina'] }), V('hans', 'his (someone else’s)', 'det', 'grammar', 12, {}),
    V('hennes', 'her (someone else’s)', 'det', 'grammar', 12, {}), V('vår', 'our (en-words)', 'det', 'grammar', 12, { forms: ['vårt', 'våra'] }),
    V('ingen', 'no; not any (en-words)', 'det', 'grammar', 12, { forms: ['inget', 'inga'] }), V('cykel', 'bicycle', 'n', 'travel', 12, {}),
    V('tvätta sig', 'to wash (oneself)', 'v', 'home', 13, {}), V('känna sig', 'to feel (oneself)', 'v', 'emotions', 13, {}), V('skynda sig', 'to hurry', 'v', 'time', 13, {}),
    V('sätta sig', 'to sit down', 'v', 'essentials', 13, {}), V('vänta lite', 'wait a bit', 'phrase', 'essentials', 13, {}), V('kom in', 'come in', 'phrase', 'essentials', 13, {}),
    V('snabbare', 'faster', 'adv', 'grammar', 14, { forms: ['snabbast'] }), V('mer', 'more', 'adv', 'grammar', 14, { forms: ['mest'] }),
    V('lika … som', 'as … as', 'phrase', 'grammar', 14, {}), V('än', 'than', 'conj', 'grammar', 14, {}),
  ],
  grammar: [
    { id: 'sv-possessive-sin-ingen', u: 12, level: 'A1', title: 'Possessives, sin vs hans, and ingen', summary: 'min / mitt / mina agree with the noun; sin refers back to the subject (Han tar sin cykel — his own), hans to someone else; ingen / inget / inga = no.',
      body: ['**min, din, sin, vår, er** agree with the thing owned: *min cykel* (en), *mitt hus* (ett), *mina barn* (plural). *hans, hennes, deras* never change.', '**sin / sitt / sina** means “his / her / their **own**”, referring back to the subject of the same clause: *Erik tar sin cykel* (Erik takes his own bike). *Erik tar hans cykel* means someone else’s bike.', '**Negation**: *inte* for verbs and most words; **ingen / inget / inga** for nouns: *Jag har ingen bil. Det finns inget kaffe. Vi har inga barn.*'],
      examples: [['Anna ringer sin mamma varje dag.', 'Anna calls her (own) mother every day.'], ['Vi har ingen bil, men vi har två cyklar.', 'We don’t have a car, but we have two bikes.']],
      mistakes: [{ wrong: 'Erik tar hans cykel. (meaning his own)', right: 'Erik tar sin cykel.', why: 'When the owner is the subject, use sin.' }, { wrong: 'Jag har inte bil.', right: 'Jag har ingen bil.', why: 'Negate the noun with ingen.' }],
      drills: [{ p: 'my house (ett-word): ___ hus', a: ['mitt'] }, { p: 'Anna calls her own mother: Anna ringer ___ mamma', a: ['sin'] }, { p: 'We have no children: Vi har ___ barn', a: ['inga'] }] },
    { id: 'sv-imperative-reflexive', u: 13, level: 'A2', title: 'The imperative and reflexive verbs', summary: 'Imperative = the infinitive without -a, or the whole infinitive if it ends in another vowel: Vänta! Läs! Bo! Reflexive: jag skyndar mig, du skyndar dig, han skyndar sig.',
      body: ['**Imperative**: verbs in -a keep it (*Vänta! Titta!*); others drop the -a: *läsa → Läs!, skriva → Skriv!, komma → Kom!*. Short verbs keep the whole form: *Bo! Gå! Se!*', '**Reflexive pronouns**: *mig, dig, sig, oss, er, sig*: *jag känner mig trött, vi skyndar oss, de sätter sig*.', 'Softeners: *Vänta lite! Kom in, är du snäll.*'],
      examples: [['Skynda dig, bussen går om fem minuter!', 'Hurry up, the bus leaves in five minutes!'], ['Jag känner mig mycket bättre idag.', 'I feel much better today.']],
      drills: [{ p: 'Read! (läsa): ___!', a: ['Läs', 'läs'] }, { p: 'I feel tired: Jag känner ___ trött', a: ['mig'] }, { p: 'They sit down: De sätter ___', a: ['sig'] }] },
    { id: 'sv-comparison', u: 14, level: 'A2', title: 'Comparing: -are / -ast, mer / mest, lika … som', summary: 'snabb → snabbare → snabbast; long words: mer / mest; irregular bra → bättre → bäst; equal: lika … som; than: än.',
      body: ['Add **-are** and **-ast**: *snabb → snabbare → snabbast, billig → billigare → billigast*. Use **än** (than): *Tåget är snabbare än bussen*.', 'Long words and participles use **mer / mest**: *mer intressant, mest känd*.', 'Irregular: *bra → bättre → bäst, gammal → äldre → äldst, stor → större → störst, liten → mindre → minst*.', 'Equal: **lika … som**: *Hon är lika lång som sin bror.*'],
      examples: [['Det är billigare att ta tåget än att flyga.', 'It’s cheaper to take the train than to fly.'], ['Stockholm är Sveriges största stad.', 'Stockholm is Sweden’s biggest city.']],
      mistakes: [{ wrong: 'braare', right: 'bättre', why: 'bra has the irregular comparative bättre.' }],
      drills: [{ p: 'faster than: ___ än', a: ['snabbare'] }, { p: 'better: ___', a: ['bättre'] }, { p: 'as tall as: ___ lång som', a: ['lika'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Lost bike', lines: [['A', 'Har du sett min cykel?', 'Have you seen my bike?'], ['B', 'Nej. Tog Erik inte sin cykel i morse?', 'No. Didn’t Erik take his own bike this morning?'], ['A', 'Jo, men han har ingen lampa på sin, så han tog kanske min.', 'Yes, but he has no light on his, so maybe he took mine.']],
      qs: [{ q: 'What is A looking for?', a: ['a bike', 'bike', 'the bike', 'her bike', 'his bike', 'my bike'] }, { q: 'What does Erik’s bike not have?', a: ['a light', 'light', 'a lamp', 'lamp'] }] },
  ],
};

const id = {
  units: [
    { n: 12, level: 'A2', title: 'Already, not yet & classifiers', goal: 'Mark time with aspect words and count with classifiers.', can: ['Use sudah, belum, sedang, akan, baru saja', 'Answer “not yet” with belum', 'Count with orang, buah, ekor, lembar'] },
    { n: 13, level: 'B1', title: 'Reduplication & -nya', goal: 'Use doubling and the many jobs of -nya.', can: ['Use doubled nouns for variety and plurality: buku-buku', 'Use doubled verbs and adjectives: jalan-jalan, pelan-pelan', 'Use -nya for “his / her / the” and in nominalisation'] },
  ],
  vocab: [
    V('belum', 'not yet', 'adv', 'grammar', 12, {}), V('baru saja', 'just (now)', 'adv', 'grammar', 12, {}), V('orang', 'person; classifier for people', 'n', 'numbers', 12, {}),
    V('buah', 'fruit; general classifier for things', 'n', 'numbers', 12, {}), V('ekor', 'tail; classifier for animals', 'n', 'numbers', 12, {}), V('lembar', 'sheet; classifier for flat things', 'n', 'numbers', 12, {}),
    V('jalan-jalan', 'to stroll; to go out', 'v', 'leisure', 13, {}), V('pelan-pelan', 'slowly; carefully', 'adv', 'essentials', 13, {}), V('anak-anak', 'children', 'n', 'family', 13, {}),
    V('sayur-sayuran', 'vegetables (of various kinds)', 'n', 'food', 13, {}), V('rumahnya', 'his / her house; the house', 'n', 'grammar', 13, {}), V('rupanya', 'apparently', 'adv', 'opinion', 13, {}),
  ],
  grammar: [
    { id: 'id-aspect-classifiers', u: 12, level: 'A2', title: 'Aspect words and classifiers', summary: 'Indonesian has no tenses: sudah (already), belum (not yet), sedang (now), akan (will), baru saja (just). Classifiers: dua orang guru, tiga ekor kucing, sebuah mobil.',
      body: ['Time is shown with words, not verb endings: **sudah** (already, completed), **belum** (not yet), **sedang** (in progress), **akan** (future), **baru saja** (just), **masih** (still).', 'Answering “Sudah …?”: *Sudah* (yes, already) or *Belum* (not yet) — never just *tidak*: *Sudah makan? — Belum.*', '**Classifiers** come between the number and the noun: *dua orang guru* (two teachers), *tiga ekor kucing* (three cats), *lima lembar kertas* (five sheets of paper), *sebuah mobil* (a car; *se-* = one). In speech *buah* is often dropped or replaced: *dua mobil*.'],
      examples: [['Saya sudah makan, tapi adik saya belum.', 'I’ve already eaten, but my younger sibling hasn’t yet.'], ['Di rumah kami ada dua ekor kucing.', 'There are two cats at our house.']],
      mistakes: [{ wrong: 'Sudah makan? — Tidak.', right: 'Sudah makan? — Belum.', why: 'The natural “not yet” answer is belum.' }],
      drills: [{ p: 'Have you eaten? — Not yet: ___', a: ['Belum', 'belum'] }, { p: 'two cats: dua ___ kucing', a: ['ekor'] }, { p: 'I am eating (now): Saya ___ makan', a: ['sedang'] }] },
    { id: 'id-reduplication-nya', u: 13, level: 'B1', title: 'Reduplication and -nya', summary: 'Doubling shows plurality or variety (buku-buku), casual or repeated action (jalan-jalan) and manner (pelan-pelan); -nya means his / her / its and also “the”, and turns words into nouns.',
      body: ['**Nouns**: doubling marks plurality or variety when it is not clear from context: *buku-buku* (books), *anak-anak* (children); with *-an* it means kinds: *sayur-sayuran* (various vegetables). After a number, do not double: *tiga buku*.', '**Verbs and adjectives**: *jalan-jalan* (stroll, go out for fun), *lihat-lihat* (look around), *pelan-pelan* (slowly), *baik-baik* (well, carefully).', '**-nya**: his / her / its (*rumahnya* — his or her house); “the” for something known (*Mobilnya rusak* — the car is broken); and it makes nouns from adjectives and verbs (*tingginya* — its height). *Rupanya* = apparently.'],
      examples: [['Hari Minggu kami jalan-jalan ke pantai.', 'On Sunday we went out to the beach.'], ['Rupanya rumahnya jauh dari kantor.', 'Apparently his house is far from the office.']],
      mistakes: [{ wrong: 'tiga buku-buku', right: 'tiga buku', why: 'After a number, don’t double the noun.' }],
      drills: [{ p: 'children: anak-___', a: ['anak'] }, { p: 'his house: rumah___', a: ['nya'] }, { p: 'slowly: pelan-___', a: ['pelan'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'Have you eaten?', lines: [['A', 'Sudah makan?', 'Have you eaten?'], ['B', 'Belum. Saya baru saja pulang dari kantor.', 'Not yet. I’ve only just come home from the office.'], ['A', 'Ayo makan bersama. Saya sedang masak nasi goreng.', 'Come and eat with us. I’m cooking fried rice.'], ['B', 'Wah, terima kasih!', 'Oh, thank you!']],
      qs: [{ q: 'Has B eaten?', a: ['no', 'not yet'] }, { q: 'What is A cooking?', a: ['fried rice', 'nasi goreng'] }] },
  ],
};

export const EXT_NL_SV_ID_MORE = { nl, sv, id };
