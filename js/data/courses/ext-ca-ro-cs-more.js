// Catalan, Romanian and Czech units 12–13: possessives and the imperative.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const ca = {
  units: [
    { n: 12, level: 'A1', title: 'El meu, la teva: possessives', goal: 'Say whose something is.', can: ['Use el meu / la meva / els meus / les meves', 'Keep the article, even with family: el meu pare', 'Use de + person to make “his / her” clear'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions, advice and polite requests.', can: ['Form parla!, menja!, vine!, fes!', 'Use vostè forms: parli!, vingui!', 'Use no + subjunctive for “don’t” and attach pronouns: digues-me'] },
  ],
  vocab: [
    V('el meu', 'my; mine (m)', 'det', 'grammar', 12, { forms: ['la meva', 'els meus', 'les meves'] }), V('el teu', 'your; yours (m)', 'det', 'grammar', 12, { forms: ['la teva', 'els teus', 'les teves'] }),
    V('el seu', 'his; her; your (vostè); their (m)', 'det', 'grammar', 12, { forms: ['la seva', 'els seus', 'les seves'] }), V('el nostre', 'our; ours (m)', 'det', 'grammar', 12, { forms: ['la nostra', 'els nostres', 'les nostres'] }),
    V('vine', 'come! (tu)', 'phrase', 'grammar', 13, {}), V('fes', 'do! make! (tu)', 'phrase', 'grammar', 13, {}), V('digues', 'say! tell! (tu)', 'phrase', 'grammar', 13, {}),
    V('no et preocupis', 'don’t worry (tu)', 'phrase', 'emotions', 13, {}), V('seguiu recte', 'go straight on (vosaltres)', 'phrase', 'travel', 13, {}),
  ],
  grammar: [
    { id: 'ca-possessives', u: 12, level: 'A1', title: 'Possessives', summary: 'el meu / la meva / els meus / les meves, el teu…, el seu…, el nostre…, el vostre…; the article stays, even with family: el meu pare.',
      body: ['Possessives agree with the thing owned and keep the **article**: *el meu cotxe, la meva casa, els meus amics, les meves germanes*.', 'Forms: *meu / meva*, *teu / teva*, *seu / seva* (his, her, your formal, their), *nostre / nostra*, *vostre / vostra*.', 'Unlike Italian, the article stays with family: *el meu pare, la meva mare*. To avoid ambiguity with *seu*, use *de* + person: *la casa d’ella*.'],
      examples: [['La meva germana viu a Girona amb el seu marit.', 'My sister lives in Girona with her husband.'], ['Aquest llibre és meu.', 'This book is mine.']],
      mistakes: [{ wrong: 'meva mare', right: 'la meva mare', why: 'Catalan keeps the article before the possessive.' }],
      drills: [{ p: 'my house: la ___ casa', a: ['meva'] }, { p: 'my friends (m): els ___ amics', a: ['meus'] }, { p: 'our city: la ___ ciutat', a: ['nostra'] }] },
    { id: 'ca-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'tu: parla!, menja!, dorm!; irregular vine!, fes!, digues!; vostè uses the subjunctive: parli!; negative: no + subjunctive: no parlis!; pronouns follow positive commands: digues-me.',
      body: ['**tu**: usually like the 3rd person present: *parla!, menja!, dorm!*. Irregular: *vine!* (come), *fes!* (do), *digues!* (say), *vés!* (go), *sigues!* (be).', '**vosaltres**: *-eu / -iu*: *parleu!, mengeu!, dormiu!*. **vostè / vostès** use the present subjunctive: *parli!, vingui!, parlin!*', '**Negative**: *no* + subjunctive for all persons: *no parlis!, no et preocupis!*', 'Pronouns follow positive commands with a hyphen: *digues-me, fes-ho, porta’l*; they go before negative ones: *no m’ho diguis*.'],
      examples: [['Vine aquí i seu una estona!', 'Come here and sit for a while!'], ['No et preocupis, tot anirà bé.', 'Don’t worry, everything will be fine.']],
      drills: [{ p: 'Come! (tu): ___', a: ['vine', 'Vine'] }, { p: 'Don’t speak! (tu): no ___', a: ['parlis'] }, { p: 'Tell me! (tu): digues-___', a: ['me'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Perdoni, on és l’estació?', 'Excuse me, where is the station?'], ['B', 'Segueixi recte i giri a la dreta al semàfor.', 'Go straight on and turn right at the traffic lights.'], ['A', 'És lluny?', 'Is it far?'], ['B', 'No, cinc minuts a peu.', 'No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn right?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

const ro = {
  units: [
    { n: 12, level: 'A1', title: 'Meu, mea & al meu: possessives', goal: 'Say whose something is.', can: ['Use fratele meu, casa mea, prietenii mei, casele mele', 'Use lui, ei, lor (never change)', 'Use al / a / ai / ale: un prieten al meu, cartea e a mea'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions and requests.', can: ['Form citește!, vino!, fă!, du-te!', 'Use the voi form for politeness: citiți!', 'Use nu + infinitive for “don’t” (tu)'] },
  ],
  vocab: [
    V('meu', 'my (m sg, after the noun)', 'det', 'grammar', 12, { forms: ['mea', 'mei', 'mele'] }), V('tău', 'your (m sg, after the noun)', 'det', 'grammar', 12, { forms: ['ta', 'tăi', 'tale'] }),
    V('nostru', 'our (m sg)', 'det', 'grammar', 12, { forms: ['noastră', 'noștri', 'noastre'] }), V('lui', 'his (invariable)', 'det', 'grammar', 12, {}), V('ei', 'her (invariable)', 'det', 'grammar', 12, {}),
    V('al', 'possessive article (m sg)', 'det', 'grammar', 12, { forms: ['a', 'ai', 'ale'] }),
    V('vino', 'come! (tu)', 'phrase', 'grammar', 13, { forms: ['veniți'] }), V('du-te', 'go! (tu)', 'phrase', 'grammar', 13, { forms: ['duceți-vă'] }), V('fă', 'do! (tu)', 'phrase', 'grammar', 13, { forms: ['faceți'] }),
    V('nu-ți face griji', 'don’t worry (tu)', 'phrase', 'emotions', 13, {}), V('așteaptă', 'wait! (tu)', 'phrase', 'grammar', 13, { forms: ['așteptați'] }),
  ],
  grammar: [
    { id: 'ro-possessives', u: 12, level: 'A1', title: 'Possessives and the possessive article', summary: 'After the definite noun: fratele meu, casa mea, prietenii mei, casele mele; lui / ei / lor never change; elsewhere use al / a / ai / ale: un prieten al meu, cartea e a mea.',
      body: ['Possessives follow the noun with its **attached definite article**: *fratele meu* (my brother), *casa mea* (my house), *prietenii mei* (my friends), *casele mele* (my houses). Same for *tău / ta / tăi / tale* and *nostru / noastră / noștri / noastre*.', '**lui** (his), **ei** (her), **lor** (their) never change: *casa lui, fratele ei, copiii lor*.', 'When the possessive does not directly follow a definite noun, add the **possessive article** *al* (m sg), *a* (f sg), *ai* (m pl), *ale* (f pl): *un prieten al meu* (a friend of mine), *Cartea este a mea* (the book is mine).'],
      examples: [['Sora mea locuiește la Cluj cu soțul ei.', 'My sister lives in Cluj with her husband.'], ['Mașina asta este a noastră.', 'This car is ours.']],
      mistakes: [{ wrong: 'mea casa', right: 'casa mea', why: 'The possessive follows the noun.' }, { wrong: 'un prieten meu', right: 'un prieten al meu', why: 'After an indefinite noun, add the possessive article al.' }],
      drills: [{ p: 'my house: casa ___', a: ['mea'] }, { p: 'my friends: prietenii ___', a: ['mei'] }, { p: 'a friend of mine: un prieten ___ meu', a: ['al'] }, { p: 'The book is mine: Cartea este ___ mea', a: ['a'] }] },
    { id: 'ro-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'tu: often like the 3rd person present (citește!, așteaptă!) or irregular (vino!, fă!, du-te!, zi!); voi = present voi form (citiți!); negative tu: nu + infinitive (nu pleca!).',
      body: ['**tu**: many verbs use the 3rd person singular present: *citește!* (read), *așteaptă!* (wait), *lucrează!*; others use the 2nd person: *scrie!, dormi!*. Irregular: *vino!* (come), *fă!* (do), *du-te!* (go), *zi!* (say), *fii!* (be).', '**voi** (plural and polite): the present voi form: *citiți!, veniți!, faceți!, așteptați!*', '**Negative tu**: *nu* + infinitive: *nu pleca!, nu citi!, nu-ți face griji!* Negative voi: *nu plecați!*', 'Pronouns attach with a hyphen: *spune-mi!* (tell me), *dă-mi!* (give me).'],
      examples: [['Vino aici și spune-mi ce s-a întâmplat!', 'Come here and tell me what happened!'], ['Nu-ți face griji, totul va fi bine.', 'Don’t worry, everything will be fine.']],
      drills: [{ p: 'Come! (tu): ___', a: ['vino', 'Vino'] }, { p: 'Don’t leave! (tu): nu ___', a: ['pleca'] }, { p: 'Wait! (voi): ___', a: ['așteptați', 'asteptati'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Whose bag?', lines: [['A', 'A cui este geanta asta?', 'Whose is this bag?'], ['B', 'Este a mea. Mulțumesc!', 'It’s mine. Thank you!']],
      qs: [{ q: 'Whose bag is it?', a: ['b’s', 'mine', 'speaker b’s', 'the second speaker’s'] }] },
  ],
};

const cs = {
  units: [
    { n: 12, level: 'A1', title: 'Můj, tvůj & svůj', goal: 'Say whose something is, including svůj.', can: ['Use můj / moje / mé, tvůj, náš, váš', 'Use jeho, její, jejich (never change)', 'Use svůj when the owner is the subject'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions and polite requests.', can: ['Form dělej!, mluv!, čti!, pojď!', 'Add -te for vy: dělejte!', 'Use the imperfective in negative commands: nedělej to!'] },
  ],
  vocab: [
    V('můj', 'my (m)', 'det', 'grammar', 12, { forms: ['moje', 'má', 'mé', 'moji'] }), V('tvůj', 'your (informal, m)', 'det', 'grammar', 12, { forms: ['tvoje', 'tvá', 'tvé'] }),
    V('náš', 'our (m)', 'det', 'grammar', 12, { forms: ['naše', 'naši'] }), V('jeho', 'his', 'det', 'grammar', 12, {}), V('její', 'her', 'det', 'grammar', 12, {}), V('jejich', 'their', 'det', 'grammar', 12, {}),
    V('svůj', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { forms: ['svoje', 'svá', 'své'] }),
    V('pojď', 'come! (ty)', 'phrase', 'grammar', 13, { forms: ['pojďte'] }), V('mluv', 'speak! (ty)', 'phrase', 'grammar', 13, { forms: ['mluvte'] }), V('dělej', 'do! (ty)', 'phrase', 'grammar', 13, { forms: ['dělejte'] }),
    V('posaďte se', 'sit down, please (vy)', 'phrase', 'grammar', 13, {}), V('neboj se', 'don’t be afraid; don’t worry (ty)', 'phrase', 'emotions', 13, {}),
  ],
  grammar: [
    { id: 'cs-possessives', u: 12, level: 'A1', title: 'Possessives and svůj', summary: 'můj / moje / mé agree with the noun; jeho, její, jejich never change; svůj refers back to the subject.',
      body: ['**můj, tvůj, náš, váš** agree with the noun: *můj bratr, moje (má) sestra, moje (mé) auto, moji přátelé*. Both long (*moje*) and short (*má, mé*) feminine and neuter forms are used; the short ones are more formal.', '**jeho** (his), **její** (her; declines like an adjective), **jejich** (their) do not agree with the owner’s noun in gender: *jeho sestra, jeho auto*.', '**svůj** = one’s own, referring to the subject: *Petr prodal svoje auto* (Petr sold his own car).'],
      examples: [['To je moje sestra a její manžel.', 'This is my sister and her husband.'], ['Jana miluje svou práci.', 'Jana loves her (own) job.']],
      mistakes: [{ wrong: 'Petr prodal jeho auto. (meaning his own)', right: 'Petr prodal svoje auto.', why: 'When the owner is the subject, use svůj.' }],
      drills: [{ p: 'my sister: ___ sestra', a: ['moje', 'má', 'ma'] }, { p: 'his car: ___ auto', a: ['jeho'] }, { p: 'She loves her own job: Miluje ___ práci', a: ['svou', 'svoji'] }] },
    { id: 'cs-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'From the 3rd person plural stem: dělaj-í → dělej!, mluv-í → mluv!, čt-ou → čti!; plural / polite -te; negative commands usually imperfective: nedělej to!',
      body: ['Take the 3rd person plural and drop the ending: *dělají → dělej!, mluví → mluv!, píšou → piš!, čtou → čti!* (a vowel is added after consonant clusters). Irregular: *pojď!* (come), *buď!* (be), *jez!* (eat).', 'Add **-te** for *vy* (plural and polite): *dělejte!, mluvte!, čtěte!, pojďte!*', 'Negative commands normally use the **imperfective** verb: *Nedělej to! Neboj se! Nezapomeňte!*', 'Politeness: *Posaďte se, prosím.*'],
      examples: [['Pojď sem a posaď se!', 'Come here and sit down!'], ['Mluvte prosím pomaleji.', 'Please speak more slowly.']],
      drills: [{ p: 'Come! (ty): ___', a: ['pojď', 'pojd'] }, { p: 'Speak! (vy): ___', a: ['mluvte'] }, { p: 'Don’t worry (ty): ___ se', a: ['neboj'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Family photo', lines: [['A', 'Kdo je to na fotce?', 'Who is that in the photo?'], ['B', 'To je můj bratr a jeho děti.', 'That’s my brother and his children.']],
      qs: [{ q: 'Who is in the photo?', a: ['b’s brother and his children', 'brother and his children', 'his brother and children', 'brother'] }] },
  ],
};

export const EXT_CA_RO_CS_MORE = { ca, ro, cs };
