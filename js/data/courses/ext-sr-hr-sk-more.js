// Serbian, Croatian and Slovak units 12–13: possessives (with svoj and possessive adjectives from names) and the
// imperative. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const sr = {
  units: [
    { n: 12, level: 'A1', title: 'Moj, tvoj, svoj; Markov, Anin', goal: 'Say whose something is.', can: ['Use moj / moja / moje, tvoj, njegov, njen, naš, vaš, njihov', 'Use svoj when the owner is the subject', 'Make possessive adjectives from names: Markov auto, Anina knjiga'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions, invitations and warnings.', can: ['Form čitaj!, radi!, piši!, dođi!', 'Say don’t with ne brini! and nemoj da …', 'Say let’s with hajde da … and čitajmo!'] },
  ],
  vocab: [
    V('moj', 'my (m)', 'det', 'grammar', 12, { forms: ['moja', 'moje', 'moji'] }), V('tvoj', 'your (m, informal)', 'det', 'grammar', 12, { forms: ['tvoja', 'tvoje', 'tvoji'] }),
    V('njegov', 'his', 'det', 'grammar', 12, { forms: ['njegova', 'njegovo'] }), V('njen', 'her', 'det', 'grammar', 12, { forms: ['njena', 'njeno'] }),
    V('njihov', 'their', 'det', 'grammar', 12, { forms: ['njihova', 'njihovo'] }), V('svoj', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { forms: ['svoja', 'svoje', 'svoju'] }),
    V('dođi', 'come! (ti)', 'phrase', 'grammar', 13, { forms: ['dođite'] }), V('čekaj', 'wait! (ti)', 'phrase', 'grammar', 13, { forms: ['čekajte'] }),
    V('ne brini', 'don’t worry (ti)', 'phrase', 'emotions', 13, { forms: ['ne brinite'] }), V('nemoj', 'don’t (+ da + present)', 'phrase', 'grammar', 13, { forms: ['nemojte'] }),
  ],
  grammar: [
    { id: 'sr-possessives', u: 12, level: 'A1', title: 'Possessives, svoj and possessive adjectives', summary: 'moj / moja / moje agree with the thing owned; njegov (his), njen (her), njihov (their); svoj refers back to the subject; names give possessive adjectives: Markov auto, Anina knjiga.',
      body: ['Possessives agree with the **thing owned** in gender, number and case: *moj brat, moja sestra, moje selo, moji prijatelji*; *tvoj, naš, vaš* in the same way.', 'The 3rd person depends on the owner: **njegov** (his), **njen** (her; also *njezin*), **njihov** (their), then agrees with the thing: *njegova sestra, njen auto*.', '**svoj** (one’s own) refers back to the subject: *Marko voli svoju ženu* (his own wife). *Marko voli njegovu ženu* would be another man’s wife.', 'Names and family words make **possessive adjectives**: *-ov / -ev* for most masculine nouns, *-in* for nouns in -a: *Markov auto* (Marko’s car), *Anina knjiga* (Ana’s book), *mamin rođendan* (Mum’s birthday).'],
      examples: [['Moja sestra živi u Novom Sadu sa svojim mužem.', 'My sister lives in Novi Sad with her husband.'], ['Da li je ovo tvoja torba? Nije, to je Anina torba.', 'Is this your bag? No, it’s Ana’s bag.']],
      mistakes: [{ wrong: 'Marko voli njegovu ženu. (meaning his own)', right: 'Marko voli svoju ženu.', why: 'When the owner is the subject, use svoj.' }],
      drills: [{ p: 'my sister: ___ sestra', a: ['moja'] }, { p: 'his car: ___ auto', a: ['njegov'] }, { p: 'He loves his own wife: Voli ___ ženu', a: ['svoju'] }, { p: 'Ana’s book: ___ knjiga', a: ['Anina', 'anina'] }] },
    { id: 'sr-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'From the they-form of the present: čitaju → čitaj!, rade → radi!, pišu → piši!, dođu → dođi!; plural / polite -te; let’s -mo (čitajmo!) or hajde da …; don’t: ne + imperfective (ne brini!) or nemoj da + present.',
      body: ['Take the **they-form** of the present: after a vowel + *-ju* the imperative ends in **-j**: *čitaju → čitaj!, igraju → igraj!*; otherwise in **-i**: *rade → radi!, pišu → piši!, dođu → dođi!*', 'Add **-te** for *vi* (plural and polite): *čitajte!, radite!, dođite!*; and **-mo** for *let’s*: *čitajmo! radimo!* Everyday speech also says *Hajde da idemo!* or just *Idemo!*', '**Don’t**: *ne* + an imperfective imperative: *Ne brini! Ne diraj!*, or *nemoj / nemojte da* + present: *Nemoj da kasniš!* (Croatian prefers *nemoj kasniti*).', 'Politeness: *Izvolite* (here you are; go ahead), *Sedite, molim vas* (please sit down).'],
      examples: [['Dođi ovamo i sedi!', 'Come here and sit down!'], ['Ne brini, sve će biti u redu.', 'Don’t worry, everything will be fine.'], ['Nemoj da kasniš sutra!', 'Don’t be late tomorrow!']],
      mistakes: [{ wrong: 'Ne dođi!', right: 'Nemoj da dolaziš!', why: 'Negative commands normally use the imperfective verb or nemoj.' }],
      drills: [{ p: 'Come! (ti): ___', a: ['dođi', 'dodji', 'dodi'] }, { p: 'Read! (vi): ___', a: ['čitajte', 'citajte'] }, { p: 'Don’t worry: ne ___', a: ['brini'] }, { p: 'Don’t be late: ___ da kasniš', a: ['nemoj'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Izvinite, kako da stignem do stanice?', 'Excuse me, how do I get to the station?'], ['B', 'Idite pravo, pa skrenite levo kod semafora.', 'Go straight on, then turn left at the traffic lights.'], ['A', 'Da li je daleko?', 'Is it far?'], ['B', 'Nije, pet minuta peške.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

const hr = {
  units: [
    { n: 12, level: 'A1', title: 'Moj, tvoj, svoj; Markov, Anin', goal: 'Say whose something is.', can: ['Use moj / moja / moje, tvoj, njegov, njezin, naš, vaš, njihov', 'Use svoj when the owner is the subject', 'Make possessive adjectives from names: Markova jakna, Anina knjiga'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions, invitations and warnings.', can: ['Form čitaj!, radi!, piši!, dođi!', 'Say don’t with ne brini! and nemoj + infinitive', 'Say let’s with hajdemo and čitajmo!'] },
  ],
  vocab: [
    V('moj', 'my (m)', 'det', 'grammar', 12, { forms: ['moja', 'moje', 'moji'] }), V('tvoj', 'your (m, informal)', 'det', 'grammar', 12, { forms: ['tvoja', 'tvoje', 'tvoji'] }),
    V('njegov', 'his', 'det', 'grammar', 12, { forms: ['njegova', 'njegovo'] }), V('njezin', 'her', 'det', 'grammar', 12, { forms: ['njezina', 'njezino', 'njen'] }),
    V('njihov', 'their', 'det', 'grammar', 12, { forms: ['njihova', 'njihovo'] }), V('svoj', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { forms: ['svoja', 'svoje', 'svoju'] }),
    V('dođi', 'come! (ti)', 'phrase', 'grammar', 13, { forms: ['dođite'] }), V('čekaj', 'wait! (ti)', 'phrase', 'grammar', 13, { forms: ['čekajte'] }),
    V('ne brini', 'don’t worry (ti)', 'phrase', 'emotions', 13, { forms: ['ne brinite'] }), V('nemoj', 'don’t (+ infinitive)', 'phrase', 'grammar', 13, { forms: ['nemojte'] }), V('hajdemo', 'let’s go; come on', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'hr-possessives', u: 12, level: 'A1', title: 'Possessives, svoj and possessive adjectives', summary: 'moj / moja / moje agree with the thing owned; njegov (his), njezin or njen (her), njihov (their); svoj refers back to the subject; names give possessive adjectives: Markova jakna, Anina knjiga.',
      body: ['Possessives agree with the **thing owned**: *moj brat, moja sestra, moje selo, moji prijatelji*; *tvoj, naš, vaš* in the same way.', 'The 3rd person depends on the owner: **njegov** (his), **njezin** or **njen** (her; *njezin* is the standard Croatian choice), **njihov** (their).', '**svoj** refers back to the subject: *Ivana voli svoj posao* (her own job). *Ivana voli njezin posao* means another woman’s job.', 'Possessive adjectives from names: *-ov / -ev* and *-in*: *Markova jakna* (Marko’s jacket), *Anina knjiga* (Ana’s book), *mamin rođendan*.'],
      examples: [['Moja sestra živi u Splitu sa svojim mužem.', 'My sister lives in Split with her husband.'], ['Je li ovo tvoja torba? Nije, to je Anina torba.', 'Is this your bag? No, it’s Ana’s bag.']],
      mistakes: [{ wrong: 'Ivana voli njezin posao. (meaning her own)', right: 'Ivana voli svoj posao.', why: 'When the owner is the subject, use svoj.' }],
      drills: [{ p: 'my sister: ___ sestra', a: ['moja'] }, { p: 'her book: ___ knjiga', a: ['njezina', 'njena'] }, { p: 'She loves her own job: Voli ___ posao', a: ['svoj'] }, { p: 'Ana’s book: ___ knjiga', a: ['Anina', 'anina'] }] },
    { id: 'hr-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'From the they-form of the present: čitaju → čitaj!, rade → radi!, pišu → piši!, dođu → dođi!; plural / polite -te; let’s -mo (čitajmo!) or hajdemo; don’t: ne + imperfective (ne brini!) or nemoj + infinitive (nemoj kasniti!).',
      body: ['Take the **they-form** of the present: after a vowel + *-ju* the imperative ends in **-j**: *čitaju → čitaj!*; otherwise in **-i**: *rade → radi!, pišu → piši!, dođu → dođi!*', 'Add **-te** for *vi*: *čitajte!, radite!, dođite!*; add **-mo** for *let’s*: *čitajmo!, idemo!* or *Hajdemo na kavu!*', '**Don’t**: *ne* + an imperfective imperative: *Ne brini! Ne diraj!*, or *nemoj / nemojte* + **infinitive**: *Nemoj kasniti!* (Serbian prefers *nemoj da kasniš*).', 'Politeness: *Izvolite* (here you are; go ahead), *Sjednite, molim vas* (please sit down).'],
      examples: [['Dođi ovamo i sjedni!', 'Come here and sit down!'], ['Ne brini, sve će biti u redu.', 'Don’t worry, everything will be fine.'], ['Hajdemo na kavu!', 'Let’s go for a coffee!']],
      drills: [{ p: 'Come! (ti): ___', a: ['dođi', 'dodji', 'dodi'] }, { p: 'Work! (vi): ___', a: ['radite'] }, { p: 'Don’t worry: ne ___', a: ['brini'] }, { p: 'Don’t be late: nemoj ___', a: ['kasniti'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Whose jacket?', lines: [['A', 'Čija je ovo jakna?', 'Whose jacket is this?'], ['B', 'Markova je. Zaboravio ju je jučer.', 'It’s Marko’s. He forgot it yesterday.']],
      qs: [{ q: 'Whose jacket is it?', a: ['marko’s', 'marko\'s', 'marko', 'markos'] }, { q: 'When did he forget it?', a: ['yesterday'] }] },
  ],
};

const sk = {
  units: [
    { n: 12, level: 'A1', title: 'Môj, tvoj, svoj', goal: 'Say whose something is.', can: ['Use môj / moja / moje, tvoj, náš, váš', 'Use jeho, jej, ich (never change)', 'Use svoj when the owner is the subject; Anina taška'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions, invitations and warnings.', can: ['Form rob!, čítaj!, píš!, poď!', 'Add -te for vy and -me for “let’s”: poďte!, poďme!', 'Use the imperfective for “don’t”: nerob to!, neboj sa!'] },
  ],
  vocab: [
    V('môj', 'my (m)', 'det', 'grammar', 12, { forms: ['moja', 'moje', 'moji'] }), V('tvoj', 'your (m, informal)', 'det', 'grammar', 12, { forms: ['tvoja', 'tvoje'] }),
    V('jeho', 'his', 'det', 'grammar', 12, {}), V('jej', 'her', 'det', 'grammar', 12, {}), V('ich', 'their', 'det', 'grammar', 12, {}),
    V('svoj', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { forms: ['svoja', 'svoje', 'svoju'] }),
    V('poď', 'come! (ty)', 'phrase', 'grammar', 13, { forms: ['poďte'] }), V('počkaj', 'wait! (ty)', 'phrase', 'grammar', 13, { forms: ['počkajte'] }),
    V('poďme', 'let’s go', 'phrase', 'grammar', 13, {}), V('nerob to', 'don’t do that (ty)', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'sk-possessives', u: 12, level: 'A1', title: 'Possessives and svoj', summary: 'môj / moja / moje agree with the noun; jeho, jej, ich never change; svoj refers back to the subject; names give possessive adjectives: Petrov, Anina.',
      body: ['**môj, tvoj, náš, váš** agree with the thing owned: *môj brat, moja sestra, moje auto, moji priatelia*.', '**jeho** (his), **jej** (her), **ich** (their) never change: *jeho sestra, jej auto, ich deti*.', '**svoj** (one’s own) refers back to the subject: *Peter predal svoje auto* (his own car); *Peter predal jeho auto* means someone else’s.', 'Names give possessive adjectives: *Petrov brat* (Peter’s brother), *Anina taška* (Anna’s bag).'],
      examples: [['Moja sestra býva v Košiciach so svojím manželom.', 'My sister lives in Košice with her husband.'], ['Je to tvoja taška? Nie, to je Anina taška.', 'Is that your bag? No, it’s Anna’s bag.']],
      mistakes: [{ wrong: 'Peter predal jeho auto. (meaning his own)', right: 'Peter predal svoje auto.', why: 'When the owner is the subject, use svoj.' }],
      drills: [{ p: 'my sister: ___ sestra', a: ['moja'] }, { p: 'his car: ___ auto', a: ['jeho'] }, { p: 'She loves her own job: Miluje ___ prácu', a: ['svoju'] }] },
    { id: 'sk-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'From the they-form: robia → rob!, čítajú → čítaj!, píšu → píš!, spia → spi!; irregular poď! (come), choď! (go); -te for vy, -me for let’s (robte!, poďme!); don’t: ne + imperfective (nerob to!, neboj sa!).',
      body: ['Take the **they-form** of the present and drop the ending: *robia → Rob!*, *čítajú → Čítaj!*, *píšu → Píš!*; after consonant clusters add **-i**: *spia → Spi!* Irregular: *poď!* (come), *choď!* (go), *buď!* (be), *jedz!* (eat).', 'Add **-te** for *vy* (plural and polite): *robte!, čítajte!, poďte!*; add **-me** for *let’s*: *poďme!, čítajme!*', '**Don’t**: *ne-* + usually an imperfective verb: *Nerob to! Neboj sa! Nehovor nikomu!*', 'Politeness: *Sadnite si, prosím* (please sit down); *Nech sa páči* (here you are; go ahead).'],
      examples: [['Poď sem a sadni si!', 'Come here and sit down!'], ['Neboj sa, všetko bude v poriadku.', 'Don’t worry, everything will be fine.'], ['Poďme na kávu!', 'Let’s go for a coffee!']],
      drills: [{ p: 'Come! (ty): ___', a: ['poď', 'pod'] }, { p: 'Wait! (vy): ___', a: ['počkajte', 'pockajte'] }, { p: 'Let’s go: ___', a: ['poďme', 'podme'] }, { p: 'Don’t worry: ___ sa', a: ['neboj'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Prepáčte, ako sa dostanem na stanicu?', 'Excuse me, how do I get to the station?'], ['B', 'Choďte rovno a pri semafore odbočte doľava.', 'Go straight on and turn left at the traffic lights.'], ['A', 'Je to ďaleko?', 'Is it far?'], ['B', 'Nie, päť minút pešo.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

export const EXT_SR_HR_SK_MORE = { sr, hr, sk };
