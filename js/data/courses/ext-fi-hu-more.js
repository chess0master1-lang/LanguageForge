// Finnish units 12–13 (possessive suffixes; the imperative) and Hungarian units 12–13 (cases for people and
// postpositions; telling the time and days). Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const fi = {
  units: [
    { n: 12, level: 'A2', title: 'Possessive suffixes: kirjani, kotonasi', goal: 'Say my, your, his and her the written-Finnish way.', can: ['Use minun kirjani, sinun kirjasi, hänen kirjansa', 'Add the suffix after a case: talossani, kotonaan', 'Know the spoken form: mun kirja'] },
    { n: 13, level: 'A2', title: 'The imperative: tule!, älä huoli!', goal: 'Give instructions, invitations and warnings.', can: ['Form tule!, odota!, menkää!', 'Say “don’t” with älä / älkää', 'Say “let’s” with mennään'] },
  ],
  vocab: [
    V('-ni', 'my (possessive suffix)', 'part', 'grammar', 12, {}), V('-si', 'your (possessive suffix, one person)', 'part', 'grammar', 12, {}),
    V('-nsa', 'his; her; their (possessive suffix)', 'part', 'grammar', 12, { forms: ['-nsä'] }), V('-mme', 'our (possessive suffix)', 'part', 'grammar', 12, {}),
    V('-nne', 'your (possessive suffix, plural or polite)', 'part', 'grammar', 12, {}), V('kotona', 'at home', 'adv', 'home', 12, {}),
    V('tulkaa', 'come! (plural or polite)', 'phrase', 'grammar', 13, {}), V('odota', 'wait! (one person)', 'phrase', 'grammar', 13, { forms: ['odottakaa'] }),
    V('älä', 'don’t (to one person)', 'v', 'grammar', 13, { forms: ['älkää'] }), V('älä huoli', 'don’t worry', 'phrase', 'emotions', 13, {}),
    V('mennään', 'let’s go (spoken); one goes', 'phrase', 'grammar', 13, {}), V('ole hyvä', 'please; here you are (to one person)', 'phrase', 'essentials', 13, { forms: ['olkaa hyvä'] }),
  ],
  grammar: [
    { id: 'fi-possessive-suffixes', u: 12, level: 'A2', title: 'Possessive suffixes', summary: 'minun kirjani, sinun kirjasi, hänen kirjansa, meidän kirjamme, teidän kirjanne, heidän kirjansa; the suffix comes after the case: talossani (in my house); spoken Finnish often says mun kirja instead.',
      body: ['Written Finnish marks the owner with a **suffix** on the noun, usually together with the genitive pronoun: *minun kirja**ni*** (my book), *sinun kirja**si***, *hänen kirja**nsa***, *meidän kirja**mme***, *teidän kirja**nne***, *heidän kirja**nsa***. The 1st and 2nd person pronoun can be dropped: *Kirjani on pöydällä.*', 'The suffix comes **after** a case ending: *talo**ssa**ni* (in my house), *kodi**sta**si* (from your home). In the 3rd person, after a case ending that ends in a vowel, the suffix is a lengthened vowel + n: *talossaan* (in his / her house), *kotonaan* (at his / her home).', 'Without *hänen*, the 3rd person suffix refers back to the subject: *Pekka luki kirjansa* (Pekka read his own book). *Pekka luki hänen kirjansa* means someone else’s.', 'Spoken Finnish usually drops the suffix and uses short pronouns: *mun kirja, sun koti*.'],
      examples: [['Missä avaimesi ovat? Ne ovat laukussani.', 'Where are your keys? In my bag.'], ['Liisa asuu vanhempiensa luona.', 'Liisa lives at her parents’ place.']],
      mistakes: [{ wrong: 'minun kirja (in writing)', right: 'minun kirjani', why: 'Standard written Finnish adds the possessive suffix; mun kirja is spoken.' }],
      drills: [{ p: 'my book: minun kirja___', a: ['ni'] }, { p: 'your book (one person): sinun kirja___', a: ['si'] }, { p: 'our home: meidän koti___', a: ['mme'] }] },
    { id: 'fi-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'One person: the present stem (puhun → puhu!, tulen → tule!); plural or polite: -kaa / -kää (puhukaa!, tulkaa!); don’t: älä / älkää + stem (älä puhu!, älkää puhuko!); let’s: the spoken passive (mennään!).',
      body: ['**To one person**: take the 1st person singular and drop *-n*: *puhun → Puhu!*, *tulen → Tule!*, *odotan → Odota!*, *menen → Mene!*', '**To several people or politely**: **-kaa / -kää** on the infinitive stem: *Puhukaa! Tulkaa sisään! Odottakaa hetki! Menkää!*', '**Don’t**: *älä* (one person) + the stem: *Älä huoli! Älä mene!*; *älkää* (plural) + **-ko / -kö**: *Älkää puhuko! Älkää menkö!*', '**Let’s**: everyday Finnish uses the passive: *Mennään! Syödään!* (the formal form is *menkäämme*). Soften requests with *voisitko …?* (could you …?).'],
      examples: [['Tule sisään ja istu alas!', 'Come in and sit down!'], ['Älä huoli, kaikki menee hyvin.', 'Don’t worry, everything will be fine.'], ['Mennään kahville!', 'Let’s go for coffee!']],
      mistakes: [{ wrong: 'Älä puhut!', right: 'Älä puhu!', why: 'After älä use the bare stem, without a personal ending.' }],
      drills: [{ p: 'Come! (one person): ___', a: ['tule', 'Tule'] }, { p: 'Come! (plural): ___', a: ['tulkaa', 'Tulkaa'] }, { p: 'Don’t worry: ___ huoli', a: ['älä', 'ala'] }, { p: 'Let’s go! ___', a: ['mennään', 'mennaan'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Visiting a friend', lines: [['A', 'Tervetuloa! Tule sisään.', 'Welcome! Come in.'], ['B', 'Kiitos! Missä voin jättää takkini?', 'Thanks! Where can I leave my coat?'], ['A', 'Laita se tuohon tuolille. Istu alas, keitän kahvia.', 'Put it there on the chair. Sit down, I’ll make some coffee.']],
      qs: [{ q: 'Where should B put the coat?', a: ['on the chair', 'chair', 'the chair'] }, { q: 'What will A make?', a: ['coffee', 'kahvia'] }] },
  ],
};

const hu = {
  units: [
    { n: 12, level: 'A2', title: 'With, at, to and from people; postpositions', goal: 'Say who you are with, whose place you are at, and where things are.', can: ['Use -val / -vel (Péterrel), -nál / -nél, -hoz / -hez / -höz, -tól / -től, -nak / -nek', 'Use the personal forms velem, nálad, hozzá, tőlünk, nekem', 'Use postpositions: az asztal alatt, a posta mellett, ebéd előtt'] },
    { n: 13, level: 'A2', title: 'Time, days and dates', goal: 'Tell the time and say when things happen.', can: ['Ask Hány óra van? and answer fél négy, negyed öt', 'Say at what time with -kor: háromkor', 'Say days: hétfőn, kedden, a hétvégén'] },
  ],
  vocab: [
    V('-val', 'with (suffix; -vel after front vowels; the v assimilates after consonants)', 'part', 'grammar', 12, { forms: ['-vel'] }), V('-nál', 'at (someone’s place)', 'part', 'grammar', 12, { forms: ['-nél'] }),
    V('-hoz', 'to (a person or place)', 'part', 'grammar', 12, { forms: ['-hez', '-höz'] }), V('-tól', 'from (a person or place)', 'part', 'grammar', 12, { forms: ['-től'] }),
    V('velem', 'with me', 'pron', 'grammar', 12, {}), V('nálam', 'at my place; on me', 'pron', 'grammar', 12, {}), V('alatt', 'under; during', 'prep', 'grammar', 12, {}), V('mellett', 'next to', 'prep', 'grammar', 12, {}),
    V('előtt', 'in front of; before', 'prep', 'grammar', 12, {}), V('után', 'after', 'prep', 'grammar', 12, {}), V('mögött', 'behind', 'prep', 'grammar', 12, {}),
    V('fél', 'half (fél négy = half past three)', 'num', 'time', 13, {}), V('negyed', 'quarter (negyed öt = quarter past four)', 'num', 'time', 13, {}), V('háromnegyed', 'three quarters (háromnegyed öt = quarter to five)', 'num', 'time', 13, {}),
    V('-kor', 'at (a time)', 'part', 'grammar', 13, {}), V('hétfőn', 'on Monday', 'adv', 'time', 13, {}), V('kedden', 'on Tuesday', 'adv', 'time', 13, {}), V('pénteken', 'on Friday', 'adv', 'time', 13, {}),
    V('hétvégén', 'at the weekend', 'adv', 'time', 13, {}), V('hánykor', 'at what time?', 'adv', 'time', 13, {}),
  ],
  grammar: [
    { id: 'hu-people-cases', u: 12, level: 'A2', title: 'Cases for people and postpositions', summary: '-val / -vel (with: autóval, Péterrel), -nál / -nél (at someone’s), -hoz / -hez / -höz (to someone), -tól / -től (from someone), -nak / -nek (to, for); with pronouns: velem, nálad, hozzá, tőlünk, nekem; postpositions follow the noun: az asztal alatt.',
      body: ['**-val / -vel** (with): after a vowel *autóval, kávéval*; after a consonant the *v* becomes that consonant: *busz → busszal, Péter → Péterrel, kés → késsel*.', 'People and places you go to: **-nál / -nél** (at): *a barátomnál* (at my friend’s); **-hoz / -hez / -höz** (to): *az orvoshoz* (to the doctor); **-tól / -től** (from): *Annától* (from Anna). **-nak / -nek** (to, for): *Péternek adok egy könyvet.*', 'With pronouns these become personal forms: *velem, veled, vele* (with me, you, him / her); *nálam* (at my place), *hozzád* (to you), *tőle* (from him / her), *nekem* (to / for me).', '**Postpositions** come after the noun: *az asztal alatt* (under the table), *a posta mellett* (next to the post office), *ebéd előtt / után* (before / after lunch), *a ház mögött* (behind the house). With pronouns they take personal endings: *mellettem* (next to me).'],
      examples: [['Péterrel megyek moziba.', 'I’m going to the cinema with Péter.'], ['Holnap orvoshoz megyek.', 'Tomorrow I’m going to the doctor.'], ['A bolt a posta mellett van.', 'The shop is next to the post office.']],
      mistakes: [{ wrong: 'Péterval', right: 'Péterrel', why: 'After a consonant the v of -val / -vel becomes that consonant, and Péter takes front-vowel -vel.' }],
      drills: [{ p: 'with Péter: Péter___', a: ['rel'] }, { p: 'by car: autó___', a: ['val'] }, { p: 'with me: ___', a: ['velem'] }, { p: 'under the table: az asztal ___', a: ['alatt'] }] },
    { id: 'hu-time', u: 13, level: 'A2', title: 'Telling the time and days', summary: 'Hány óra van? — Három óra van. fél négy = 3:30, negyed négy = 3:15, háromnegyed négy = 3:45; at = -kor (háromkor, fél ötkor); days take -n / -en / -on / -ön: hétfőn, kedden, szombaton; but vasárnap.',
      body: ['**What time is it?** *Hány óra van?* or *Mennyi az idő?* — *Három óra van* (it’s three o’clock).', 'Hungarian counts **towards the next hour**: *negyed négy* (a quarter of four = 3:15), *fél négy* (half of four = 3:30), *háromnegyed négy* (three quarters of four = 3:45). Minutes: *öt perccel múlt három* (five past three).', '**At** a time: **-kor**: *háromkor* (at three), *fél ötkor* (at half past four), *Hánykor?* (at what time?).', '**Days**: *hétfőn, kedden, szerdán, csütörtökön, pénteken, szombaton*, but *vasárnap* (on Sunday) takes no ending. *a hétvégén* (at the weekend), *jövő héten* (next week).'],
      examples: [['Hánykor kezdődik a film? Fél nyolckor.', 'What time does the film start? At half past seven.'], ['Kedden és csütörtökön úszni járok.', 'On Tuesdays and Thursdays I go swimming.']],
      mistakes: [{ wrong: 'fél három (meaning 3:30)', right: 'fél négy', why: 'Hungarian names the half hour after the coming hour: fél négy is 3:30.' }],
      drills: [{ p: '3:30: fél ___', a: ['négy', 'negy'] }, { p: 'at three: három___', a: ['kor'] }, { p: 'on Tuesday: ___', a: ['kedden'] }, { p: 'At what time? ___', a: ['hánykor', 'hanykor'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Making plans', lines: [['A', 'Ráérsz pénteken?', 'Are you free on Friday?'], ['B', 'Délután dolgozom, de este ráérek.', 'I’m working in the afternoon, but I’m free in the evening.'], ['A', 'Akkor menjünk moziba! A film fél nyolckor kezdődik.', 'Then let’s go to the cinema! The film starts at half past seven.'], ['B', 'Rendben, hétkor találkozunk a mozi előtt.', 'All right, we’ll meet at seven in front of the cinema.']],
      qs: [{ q: 'When does the film start?', a: ['7:30', 'half past seven', 'at half past seven', 'fél nyolckor'] }, { q: 'Where will they meet?', a: ['in front of the cinema', 'the cinema', 'at the cinema', 'outside the cinema'] }] },
  ],
};

export const EXT_FI_HU_MORE = { fi, hu };
