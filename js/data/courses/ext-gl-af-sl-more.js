// Galician, Afrikaans and Slovene units 12–13: possessives and the imperative.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const gl = {
  units: [
    { n: 12, level: 'A1', title: 'O meu, a túa: possessives', goal: 'Say whose something is.', can: ['Use o meu / a miña / os meus / as miñas', 'Keep the article: a miña casa, o meu pai', 'Say un amigo meu and este libro é meu'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions, advice and polite requests.', can: ['Form fala!, ven!, fai!, vai!', 'Form vós commands: falade!, vinde!', 'Use non + subjunctive for “don’t” and attach pronouns: dime!'] },
  ],
  vocab: [
    V('o meu', 'my; mine (m)', 'det', 'grammar', 12, { forms: ['a miña', 'os meus', 'as miñas'] }), V('o teu', 'your; yours (m, tu)', 'det', 'grammar', 12, { forms: ['a túa', 'os teus', 'as túas'] }),
    V('o seu', 'his; her; your (vostede); their (m)', 'det', 'grammar', 12, { forms: ['a súa', 'os seus', 'as súas'] }), V('o noso', 'our; ours (m)', 'det', 'grammar', 12, { forms: ['a nosa', 'os nosos', 'as nosas'] }),
    V('ven', 'come! (tu)', 'phrase', 'grammar', 13, { forms: ['vinde'] }), V('fai', 'do! make! (tu)', 'phrase', 'grammar', 13, { forms: ['facede'] }), V('dime', 'tell me (tu)', 'phrase', 'grammar', 13, {}),
    V('agarda', 'wait! (tu)', 'phrase', 'grammar', 13, { forms: ['agardade'] }), V('non te preocupes', 'don’t worry (tu)', 'phrase', 'emotions', 13, {}),
  ],
  grammar: [
    { id: 'gl-possessives', u: 12, level: 'A1', title: 'Possessives', summary: 'o meu / a miña / os meus / as miñas, o teu / a túa, o seu / a súa, o noso / a nosa, o voso / a vosa; the article stays: a miña casa; after the noun: un amigo meu; alone: é meu.',
      body: ['Possessives agree with the **thing owned** and normally keep the **article**: *o meu irmán, a miña casa, os meus amigos, as miñas fillas*.', 'Forms: *meu / miña*, *teu / túa*, *seu / súa* (his, her, your formal, their), *noso / nosa*, *voso / vosa*.', 'After the noun: *un amigo meu* (a friend of mine); alone: *Este libro é meu* (this book is mine).'],
      examples: [['A miña irmá vive en Vigo co seu home.', 'My sister lives in Vigo with her husband.'], ['Este libro é teu? Non, é meu.', 'Is this book yours? No, it’s mine.']],
      mistakes: [{ wrong: 'miña casa', right: 'a miña casa', why: 'Galician normally keeps the article before the possessive.' }],
      drills: [{ p: 'my house: a ___ casa', a: ['miña', 'mina'] }, { p: 'your house (tu): a ___ casa', a: ['túa', 'tua'] }, { p: 'our friends: os ___ amigos', a: ['nosos'] }] },
    { id: 'gl-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'tu: like the 3rd person present (fala!, come!); irregular ven!, fai!, di!, vai!; vós: infinitive − r + de (falade!, vinde!, ide!); vostede and all negatives use the subjunctive (fale!, non fales!); pronouns attach to positive commands: dime!',
      body: ['**tu**: like the 3rd person singular present: *fala!, come!, abre!* Irregular: *ven!* (come), *fai!* (do), *di!* (say), *vai!* (go), *sé!* (be).', '**vós**: drop the *-r* of the infinitive and add **-de**: *falade!, comede!, abride!, vinde!, facede!*; *ir* gives *ide!*', '**vostede / vostedes** and every **negative** use the present subjunctive: *fale!, veña!; non fales!, non te preocupes!*', 'Pronouns attach to positive commands: *dime!, fálalle!, séntate!*; they go before negative ones: *non mo digas*.'],
      examples: [['Ven aquí e séntate!', 'Come here and sit down!'], ['Non te preocupes, todo vai saír ben.', 'Don’t worry, everything will turn out fine.'], ['Dime a verdade!', 'Tell me the truth!']],
      drills: [{ p: 'Come! (tu): ___', a: ['ven', 'Ven'] }, { p: 'Speak! (vós): ___', a: ['falade'] }, { p: 'Don’t speak! (tu): non ___', a: ['fales'] }, { p: 'Tell me! ___', a: ['dime', 'Dime'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Desculpe, onde está a estación?', 'Excuse me, where is the station?'], ['B', 'Siga recto e xire á dereita no semáforo.', 'Go straight on and turn right at the traffic lights.'], ['A', 'Está lonxe?', 'Is it far?'], ['B', 'Non, a cinco minutos a pé.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn right?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

const af = {
  units: [
    { n: 12, level: 'A1', title: 'My, jou, sy, haar; Jan se motor', goal: 'Say whose something is.', can: ['Use my, jou, sy, haar, ons, julle, hulle, u', 'Say Jan se motor (Jan’s car)', 'Say mine, yours: myne, joune, syne, hare'] },
    { n: 13, level: 'A2', title: 'Commands, moenie and kom ons', goal: 'Give instructions and suggestions politely.', can: ['Use the stem: Kom! Sit! Wag!', 'Say don’t with moenie … nie', 'Say let’s with kom ons …'] },
  ],
  vocab: [
    V('se', 'possessive marker (’s): Jan se motor', 'part', 'grammar', 12, {}), V('myne', 'mine', 'pron', 'grammar', 12, {}), V('joune', 'yours', 'pron', 'grammar', 12, {}),
    V('syne', 'his (standing alone)', 'pron', 'grammar', 12, {}), V('hare', 'hers', 'pron', 'grammar', 12, {}), V('wie se', 'whose', 'phrase', 'grammar', 12, {}),
    V('moenie', 'don’t (… nie)', 'v', 'grammar', 13, {}), V('kom ons', 'let’s', 'phrase', 'grammar', 13, {}), V('wees stil', 'be quiet', 'phrase', 'grammar', 13, {}),
    V('moenie bekommerd wees nie', 'don’t worry', 'phrase', 'emotions', 13, {}),
  ],
  grammar: [
    { id: 'af-possessives', u: 12, level: 'A1', title: 'Possessives and se', summary: 'my, jou, sy (his), haar (her), ons, julle, hulle, u never change; names and nouns use se: Jan se motor, die man se huis; standing alone: myne, joune, syne, hare, ons s’n.',
      body: ['Possessive words never change: **my** (my), **jou** (your), **sy** (his), **haar** (her), **ons** (our), **julle** (your, plural), **hulle** (their), **u** (your, polite).', 'With names and nouns, use **se** after the owner: *Jan se motor* (Jan’s car), *die man se huis*, *my ma se kombuis* (my mum’s kitchen).', 'Standing alone (mine, yours): **myne, joune, syne, hare**, and *ons s’n, julle s’n, hulle s’n, Anna s’n*: *Dié boek is myne.*'],
      examples: [['My suster woon saam met haar man in Pretoria.', 'My sister lives with her husband in Pretoria.'], ['Is dit Jan se motor? Nee, dit is myne.', 'Is that Jan’s car? No, it’s mine.']],
      mistakes: [{ wrong: 'Jan’s motor', right: 'Jan se motor', why: 'Afrikaans shows possession with se, not ’s.' }],
      drills: [{ p: 'Jan’s car: Jan ___ motor', a: ['se'] }, { p: 'This book is mine: Dié boek is ___', a: ['myne'] }, { p: 'her husband: ___ man', a: ['haar'] }] },
    { id: 'af-imperative', u: 13, level: 'A2', title: 'Commands, moenie and kom ons', summary: 'The command is the verb stem: Kom! Sit! Wag! Wees stil!; soften with asseblief; don’t = moenie … nie (Moenie laat wees nie!); let’s = kom ons … (Kom ons gaan!).',
      body: ['The command form is the **verb stem**: *Kom! Sit! Wag! Luister!*; *wees* for “be”: *Wees stil!* (be quiet).', 'Soften with **asseblief** (please) or ask: *Kom asseblief in. Kan jy my help? Sal jy asseblief die deur toemaak?*', '**Don’t**: **moenie** + verb + **nie**: *Moenie bekommerd wees nie!* (don’t worry), *Moenie laat wees nie!* (don’t be late).', '**Let’s**: **kom ons** + verb: *Kom ons gaan!* (more formal: *Laat ons …*).'],
      examples: [['Kom binne en sit asseblief!', 'Come in and please sit down!'], ['Moenie bekommerd wees nie, alles sal regkom.', 'Don’t worry, everything will be fine.'], ['Kom ons gaan see toe!', 'Let’s go to the seaside!']],
      mistakes: [{ wrong: 'Moenie laat wees!', right: 'Moenie laat wees nie!', why: 'Negative commands with moenie close with nie.' }],
      drills: [{ p: 'Don’t be late: ___ laat wees nie', a: ['moenie'] }, { p: 'Let’s go: ___ ons gaan', a: ['kom', 'Kom'] }, { p: 'Be quiet! ___ stil!', a: ['wees', 'Wees'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Whose bag?', lines: [['A', 'Wie se sak is dit?', 'Whose bag is this?'], ['B', 'Dit is Anna s’n. Sy het dit hier vergeet.', 'It’s Anna’s. She forgot it here.']],
      qs: [{ q: 'Whose bag is it?', a: ['anna’s', 'anna\'s', 'anna', 'annas'] }] },
  ],
};

const sl = {
  units: [
    { n: 12, level: 'A1', title: 'Moj, tvoj, svoj; Anin', goal: 'Say whose something is.', can: ['Use moj / moja / moje, tvoj, njegov, njen, naš, vaš, njihov', 'Use svoj when the owner is the subject', 'Use najin / vajin for two owners and possessive adjectives: Anina torba'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions, invitations and warnings.', can: ['Form delaj!, govori!, beri!, pridi!, pojdi!', 'Add -te for vi and -mo for “let’s”: pojdimo!', 'Say don’t with ne + imperfective: ne skrbi!'] },
  ],
  vocab: [
    V('moj', 'my (m)', 'det', 'grammar', 12, { forms: ['moja', 'moje', 'moji'] }), V('tvoj', 'your (m, informal)', 'det', 'grammar', 12, { forms: ['tvoja', 'tvoje'] }),
    V('njegov', 'his', 'det', 'grammar', 12, { forms: ['njegova', 'njegovo'] }), V('njen', 'her', 'det', 'grammar', 12, { forms: ['njena', 'njeno'] }),
    V('svoj', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { forms: ['svoja', 'svoje', 'svojo'] }), V('najin', 'our (of us two)', 'det', 'grammar', 12, { forms: ['najina', 'najino'] }),
    V('pridi', 'come! (ti)', 'phrase', 'grammar', 13, { forms: ['pridite'] }), V('pojdi', 'go! (ti)', 'phrase', 'grammar', 13, { forms: ['pojdite'] }), V('pojdimo', 'let’s go', 'phrase', 'grammar', 13, {}),
    V('počakaj', 'wait! (ti)', 'phrase', 'grammar', 13, { forms: ['počakajte'] }), V('ne skrbi', 'don’t worry (ti)', 'phrase', 'emotions', 13, {}),
  ],
  grammar: [
    { id: 'sl-possessives', u: 12, level: 'A1', title: 'Possessives and svoj', summary: 'moj / moja / moje agree with the thing owned; njegov, njen, njihov depend on the owner; svoj refers back to the subject; dual owners: najin, vajin; names give possessive adjectives: Anina torba.',
      body: ['Possessives agree with the **thing owned**: *moj brat, moja sestra, moje mesto*; *tvoj, naš, vaš* likewise.', 'The 3rd person depends on the owner: **njegov** (his), **njen** (her), **njihov** (their); for exactly two owners Slovene has **najin** (ours, of us two) and **vajin** (yours, of you two).', '**svoj** refers back to the subject, and Slovene uses it consistently: *Peter ima rad svojo ženo* (his own wife). *njegovo ženo* would be another man’s wife.', 'Possessive adjectives from names: *Anina torba* (Ana’s bag), *Petrov avto* (Peter’s car).'],
      examples: [['Moja sestra živi v Mariboru s svojim možem.', 'My sister lives in Maribor with her husband.'], ['Ali je to tvoja torba? Ne, to je Anina torba.', 'Is this your bag? No, it’s Ana’s bag.']],
      mistakes: [{ wrong: 'Peter ima rad njegovo ženo. (meaning his own)', right: 'Peter ima rad svojo ženo.', why: 'When the owner is the subject, use svoj.' }],
      drills: [{ p: 'my sister: ___ sestra', a: ['moja'] }, { p: 'his car: ___ avto', a: ['njegov'] }, { p: 'She loves her own job: Ima rada ___ službo', a: ['svojo'] }] },
    { id: 'sl-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'delati → delaj!, govoriti → govori!, brati → beri!, priti → pridi!, iti → pojdi!; -te for vi (pridite!), -mo for let’s (pojdimo!), -ta for two people; don’t: ne + imperfective (ne skrbi!).',
      body: ['Verbs whose present stem ends in a vowel + *-j* take **-j**: *delati → Delaj!*; most others take **-i**: *govoriti → Govori!, brati (berem) → Beri!* Irregular: *priti → Pridi!* (come), *iti → Pojdi!* (go), *jesti → Jej!* (eat).', 'Add **-te** for *vi* (plural and polite): *Delajte! Pridite!*; **-mo** for *let’s*: *Pojdimo! Delajmo!*; and **-ta** for two people: *Pridita!*', '**Don’t**: *ne* + usually an imperfective verb: *Ne skrbi! Ne hodi tja!* (don’t go there).', 'Politeness: *Izvolite* (here you are; please go ahead), *Sedite, prosim* (please sit down).'],
      examples: [['Pridi sem in se usedi!', 'Come here and sit down!'], ['Ne skrbi, vse bo v redu.', 'Don’t worry, everything will be fine.'], ['Pojdimo na kavo!', 'Let’s go for a coffee!']],
      drills: [{ p: 'Come! (ti): ___', a: ['pridi', 'Pridi'] }, { p: 'Wait! (vi): ___', a: ['počakajte', 'pockajte'] }, { p: 'Let’s go: ___', a: ['pojdimo', 'Pojdimo'] }, { p: 'Don’t worry: ne ___', a: ['skrbi'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Oprostite, kako pridem do postaje?', 'Excuse me, how do I get to the station?'], ['B', 'Pojdite naravnost in pri semaforju zavijte levo.', 'Go straight on and turn left at the traffic lights.'], ['A', 'Je daleč?', 'Is it far?'], ['B', 'Ne, pet minut peš.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

export const EXT_GL_AF_SL_MORE = { gl, af, sl };
