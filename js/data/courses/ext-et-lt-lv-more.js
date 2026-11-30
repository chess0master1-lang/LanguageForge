// Estonian, Lithuanian and Latvian units 12–13: possessives (with oma / savo / savs) and the imperative.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const et = {
  units: [
    { n: 12, level: 'A1', title: 'Minu, sinu, oma: possessives', goal: 'Say whose something is.', can: ['Use minu / mu, sinu / su, tema, meie, teie, nende', 'Use oma for one’s own', 'Use names in the genitive: Mari kott'] },
    { n: 13, level: 'A2', title: 'The imperative: tule!, ära muretse!', goal: 'Give instructions, invitations and warnings.', can: ['Form tule!, oota!, mine!, istu!', 'Add -ge / -ke for teie: tulge!, oodake!', 'Say don’t with ära / ärge and let’s with lähme!'] },
  ],
  vocab: [
    V('minu', 'my; mine', 'det', 'grammar', 12, { forms: ['mu'] }), V('sinu', 'your (informal)', 'det', 'grammar', 12, { forms: ['su'] }), V('nende', 'their', 'det', 'grammar', 12, {}),
    V('oma', 'one’s own (refers to the subject)', 'det', 'grammar', 12, {}),
    V('tule', 'come! (sina)', 'phrase', 'grammar', 13, { forms: ['tulge'] }), V('oota', 'wait! (sina)', 'phrase', 'grammar', 13, { forms: ['oodake'] }), V('mine', 'go! (sina)', 'phrase', 'grammar', 13, { forms: ['minge'] }),
    V('ära muretse', 'don’t worry', 'phrase', 'emotions', 13, { forms: ['ärge muretsege'] }), V('lähme', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'et-possessives', u: 12, level: 'A1', title: 'Possessives and oma', summary: 'Owners are genitive pronouns that never change: minu (mu) raamat, sinu (su) kott, tema, meie, teie, nende; oma = one’s own, referring to the subject; names in the genitive: Mari kott.',
      body: ['Estonian uses the **genitive** of the pronoun, which never changes: *minu raamat* (my book), *sinu kott, tema maja, meie linn, teie auto, nende lapsed*. Short forms are common in speech: *mu ema, su isa, ta vend*.', '**oma** (one’s own) refers back to the subject: *Mari armastab oma tööd* (Mari loves her job). *tema tööd* would be someone else’s.', 'Names and nouns use the genitive too: *Mari kott* (Mari’s bag), *isa auto* (Dad’s car).'],
      examples: [['Minu õde elab Tartus oma mehega.', 'My sister lives in Tartu with her husband.'], ['Kas see on sinu kott? Ei, see on Mari kott.', 'Is this your bag? No, it’s Mari’s bag.']],
      mistakes: [{ wrong: 'Mari armastab tema tööd. (meaning her own)', right: 'Mari armastab oma tööd.', why: 'When the owner is the subject, use oma.' }],
      drills: [{ p: 'my book: ___ raamat', a: ['minu', 'mu'] }, { p: 'She loves her own job: Ta armastab ___ tööd', a: ['oma'] }, { p: 'their children: ___ lapsed', a: ['nende'] }] },
    { id: 'et-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'sina: the present stem (tulen → tule!, ootan → oota!, istun → istu!; irregular mine!, ole!); teie: -ge / -ke (tulge!, oodake!, minge!); don’t: ära / ärge (ära muretse!, ärge muretsege!); let’s: lähme!, teeme!',
      body: ['**sina** (one person): the present stem without *-n*: *tulen → Tule!*, *ootan → Oota!*, *istun → Istu!*, *loen → Loe!* Irregular: *Mine!* (go), *Ole!* (be).', '**teie** (plural and polite): **-ge / -ke**: *Tulge! Oodake! Istuge! Minge! Olge!* Add *palun*: *Tulge palun sisse.*', '**Don’t**: *ära* + the sina form: *Ära muretse! Ära mine!*; *ärge* + the -ge form: *Ärge muretsege!*', '**Let’s**: everyday speech uses forms like *Lähme!* (let’s go) and *Teeme!* (let’s do it); writing has *-gem / -kem*: *tehkem*.'],
      examples: [['Tule sisse ja istu maha!', 'Come in and sit down!'], ['Ära muretse, kõik saab korda.', 'Don’t worry, everything will be fine.'], ['Lähme kohvile!', 'Let’s go for coffee!']],
      mistakes: [{ wrong: 'Ära muretsed!', right: 'Ära muretse!', why: 'After ära use the bare imperative, without a personal ending.' }],
      drills: [{ p: 'Come! (sina): ___', a: ['tule', 'Tule'] }, { p: 'Come! (teie): ___', a: ['tulge', 'Tulge'] }, { p: 'Don’t worry: ___ muretse', a: ['ära', 'ara', 'Ära'] }, { p: 'Let’s go: ___', a: ['lähme', 'lahme'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Vabandage, kuidas ma bussijaama saan?', 'Excuse me, how do I get to the bus station?'], ['B', 'Minge otse ja keerake foori juures vasakule.', 'Go straight on and turn left at the traffic lights.'], ['A', 'Kas see on kaugel?', 'Is it far?'], ['B', 'Ei, ainult viis minutit jala.', 'No, only five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot', 'only five minutes'] }] },
  ],
};

const lt = {
  units: [
    { n: 12, level: 'A1', title: 'Mano, tavo, savo: possessives', goal: 'Say whose something is.', can: ['Use mano, tavo, jo, jos, mūsų, jūsų, jų', 'Use savo for one’s own', 'Use names in the genitive: Rūtos krepšys'] },
    { n: 13, level: 'A2', title: 'The imperative: ateik!, nesijaudink!', goal: 'Give instructions, invitations and warnings.', can: ['Form eik!, dirbk!, ateik!, palauk!', 'Add -ite for jūs and -ime for “let’s”: eikite!, eikime!', 'Say don’t with ne-: nesijaudink!'] },
  ],
  vocab: [
    V('tavo', 'your (informal)', 'det', 'grammar', 12, {}), V('jo', 'his', 'det', 'grammar', 12, {}), V('jos', 'her', 'det', 'grammar', 12, {}), V('mūsų', 'our', 'det', 'grammar', 12, {}),
    V('jų', 'their', 'det', 'grammar', 12, {}), V('savo', 'one’s own (refers to the subject)', 'det', 'grammar', 12, {}),
    V('ateik', 'come! (tu)', 'phrase', 'grammar', 13, { forms: ['ateikite'] }), V('palauk', 'wait! (tu)', 'phrase', 'grammar', 13, { forms: ['palaukite'] }),
    V('nesijaudink', 'don’t worry (tu)', 'phrase', 'emotions', 13, { forms: ['nesijaudinkite'] }), V('eikime', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'lt-possessives', u: 12, level: 'A1', title: 'Possessives and savo', summary: 'Owners are genitive pronouns that never change: mano, tavo, jo, jos, mūsų, jūsų, jų; savo = one’s own, referring to the subject; names in the genitive: Rūtos krepšys.',
      body: ['Lithuanian uses the **genitive** of the pronoun before the noun, and it never changes: *mano knyga* (my book), *tavo namas, jo sesuo, jos brolis, mūsų miestas, jūsų mašina, jų vaikai*.', '**savo** (one’s own) refers back to the subject: *Jonas myli savo žmoną* (his own wife). *jo žmoną* would be another man’s wife.', 'Names and nouns use the genitive too: *Rūtos krepšys* (Rūta’s bag), *tėvo automobilis* (father’s car).'],
      examples: [['Mano sesuo gyvena Kaune su savo vyru.', 'My sister lives in Kaunas with her husband.'], ['Ar tai tavo krepšys? Ne, tai Rūtos krepšys.', 'Is this your bag? No, it’s Rūta’s bag.']],
      mistakes: [{ wrong: 'Jonas myli jo žmoną. (meaning his own)', right: 'Jonas myli savo žmoną.', why: 'When the owner is the subject, use savo.' }],
      drills: [{ p: 'my sister: ___ sesuo', a: ['mano'] }, { p: 'her brother: ___ brolis', a: ['jos'] }, { p: 'He loves his own wife: Jis myli ___ žmoną', a: ['savo'] }] },
    { id: 'lt-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'Infinitive stem + -k (tu): eiti → eik!, dirbti → dirbk!, kalbėti → kalbėk!; -kite (jūs): eikite!; -kime (let’s): eikime!; reflexive -s: sėskis!, sėskitės!; don’t: ne- (neik!, nesijaudink!).',
      body: ['Drop **-ti** from the infinitive and add **-k** (tu): *eiti → Eik!*, *dirbti → Dirbk!*, *kalbėti → Kalbėk!*, *ateiti → Ateik!* (come), *palaukti → Palauk!* (wait).', 'Add **-kite** for *jūs* (plural and polite): *Eikite! Ateikite! Palaukite!*; and **-kime** for *let’s*: *Eikime! Važiuokime!*', 'Reflexive verbs end in *-s*: *sėstis → Sėskis!* (sit down), *Sėskitės!*', '**Don’t**: *ne-* in front: *Neik! Nesijaudink!* (don’t worry). Add *prašau* (please): *Prašau, sėskitės.*'],
      examples: [['Ateik čia ir sėskis!', 'Come here and sit down!'], ['Nesijaudink, viskas bus gerai.', 'Don’t worry, everything will be fine.'], ['Eikime išgerti kavos!', 'Let’s go for a coffee!']],
      drills: [{ p: 'Come! (tu): ___', a: ['ateik', 'Ateik'] }, { p: 'Wait! (jūs): ___', a: ['palaukite', 'Palaukite'] }, { p: 'Don’t worry: ___', a: ['nesijaudink', 'Nesijaudink'] }, { p: 'Let’s go: ___', a: ['eikime', 'Eikime'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Atsiprašau, kaip nueiti iki stoties?', 'Excuse me, how do I get to the station?'], ['B', 'Eikite tiesiai ir prie šviesoforo pasukite į kairę.', 'Go straight on and turn left at the traffic lights.'], ['A', 'Ar toli?', 'Is it far?'], ['B', 'Ne, penkios minutės pėsčiomis.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

const lv = {
  units: [
    { n: 12, level: 'A1', title: 'Mans, tavs, savs: possessives', goal: 'Say whose something is.', can: ['Use mans / mana, tavs / tava (they agree)', 'Use viņa, viņas, mūsu, jūsu, viņu (they never change)', 'Use savs for one’s own'] },
    { n: 13, level: 'A2', title: 'The imperative: nāc!, neuztraucies!', goal: 'Give instructions, invitations and warnings.', can: ['Use nāc!, ej!, gaidi!, sēdies!', 'Add -iet for jūs: nāciet!, gaidiet!', 'Say don’t with ne- and let’s with ejam!'] },
  ],
  vocab: [
    V('mans', 'my; mine (m)', 'det', 'grammar', 12, { forms: ['mana', 'mani', 'manas'] }), V('tavs', 'your (informal, m)', 'det', 'grammar', 12, { forms: ['tava', 'tavi', 'tavas'] }),
    V('viņas', 'her (owner)', 'det', 'grammar', 12, {}), V('mūsu', 'our', 'det', 'grammar', 12, {}), V('savs', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { forms: ['sava', 'savu'] }),
    V('nāc', 'come! (tu)', 'phrase', 'grammar', 13, { forms: ['nāciet'] }), V('gaidi', 'wait! (tu)', 'phrase', 'grammar', 13, { forms: ['gaidiet'] }),
    V('neuztraucies', 'don’t worry (tu)', 'phrase', 'emotions', 13, { forms: ['neuztraucieties'] }), V('ejam', 'let’s go', 'phrase', 'grammar', 13, { forms: ['iesim'] }),
  ],
  grammar: [
    { id: 'lv-possessives', u: 12, level: 'A1', title: 'Possessives and savs', summary: 'mans / mana and tavs / tava agree with the noun; viņa (his), viņas (her), mūsu, jūsu, viņu (their) never change; savs = one’s own, referring to the subject.',
      body: ['**mans** (my) and **tavs** (your) agree with the thing owned like adjectives: *mans brālis, mana māsa, mani draugi, manas grāmatas*.', '**viņa** (his), **viņas** (her), **mūsu** (our), **jūsu** (your, plural), **viņu** (their) are genitives and never change: *viņa māja, mūsu pilsēta*.', '**savs** (one’s own) refers back to the subject: *Jānis mīl savu sievu* (his own wife). *viņa sievu* would be another man’s wife.', 'Names use the genitive: *Annas soma* (Anna’s bag).'],
      examples: [['Mana māsa dzīvo Liepājā ar savu vīru.', 'My sister lives in Liepāja with her husband.'], ['Vai šī ir tava soma? Nē, tā ir Annas soma.', 'Is this your bag? No, it’s Anna’s bag.']],
      mistakes: [{ wrong: 'Jānis mīl viņa sievu. (meaning his own)', right: 'Jānis mīl savu sievu.', why: 'When the owner is the subject, use savs.' }],
      drills: [{ p: 'my sister: ___ māsa', a: ['mana'] }, { p: 'my brother: ___ brālis', a: ['mans'] }, { p: 'He loves his own wife: Viņš mīl ___ sievu', a: ['savu'] }] },
    { id: 'lv-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'tu: the present tu-form (nāc!, ej!, gaidi!, sēdies!); jūs: -iet (nāciet!, ejiet!, gaidiet!, sēdieties!); don’t: ne- (neuztraucies!, neej!); let’s: the we-form (ejam!, iesim!); lūdzu = please.',
      body: ['**tu** (one person): the present tu-form: *Nāc!* (come), *Ej!* (go), *Gaidi!* (wait), *Sēdies!* (sit down).', '**jūs** (plural and polite): **-iet**, reflexive **-ieties**: *Nāciet! Ejiet! Gaidiet! Sēdieties!*', '**Don’t**: *ne-* in front: *Neuztraucies!* (don’t worry), *Neej!*', '**Let’s**: the we-form: *Ejam!* or *Iesim!* (let’s go). *Lai* + 3rd person: *Lai viņš nāk* (let him come). Add *lūdzu*: *Lūdzu, sēdieties!*'],
      examples: [['Nāc iekšā un apsēdies!', 'Come in and sit down!'], ['Neuztraucies, viss būs labi.', 'Don’t worry, everything will be fine.'], ['Ejam uz kafejnīcu!', 'Let’s go to a café!']],
      drills: [{ p: 'Come! (tu): ___', a: ['nāc', 'nac', 'Nāc'] }, { p: 'Wait! (jūs): ___', a: ['gaidiet', 'Gaidiet'] }, { p: 'Don’t worry: ___', a: ['neuztraucies', 'Neuztraucies'] }, { p: 'Let’s go: ___', a: ['ejam', 'iesim', 'Ejam'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Atvainojiet, kā nokļūt līdz stacijai?', 'Excuse me, how do I get to the station?'], ['B', 'Ejiet taisni un pie luksofora pagriezieties pa kreisi.', 'Go straight on and turn left at the traffic lights.'], ['A', 'Vai tas ir tālu?', 'Is it far?'], ['B', 'Nē, piecas minūtes kājām.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

export const EXT_ET_LT_LV_MORE = { et, lt, lv };
