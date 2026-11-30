// Spanish units 30–32 (negation and indefinites; the accidental se; diminutives) and French units 27–28 (numbers
// 60–100; indefinites and tout). Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const es = {
  units: [
    { n: 30, level: 'A2', title: 'Nadie, nada, nunca: negation', goal: 'Say nobody, nothing, never and neither the Spanish way.', can: ['Use algo / nada, alguien / nadie, algún / ningún, siempre / nunca, también / tampoco', 'Use double negation: No veo a nadie', 'Drop no when the negative word comes first: Nadie vino'] },
    { n: 31, level: 'B1', title: 'Se me olvidó: the accidental se', goal: 'Talk about things that happen by accident.', can: ['Say se me olvidó, se me cayó, se nos acabó', 'Make the verb agree with the thing: se me olvidaron las llaves', 'Use it to soften blame'] },
    { n: 32, level: 'A2', title: 'Cafecito, casita: diminutives', goal: 'Use -ito and -illo for smallness, affection and politeness.', can: ['Form -ito / -ita and -cito: casita, cafecito', 'Keep the sound: poco → poquito', 'Soften requests: un momentito'] },
  ],
  vocab: [
    V('alguien', 'someone', 'pron', 'grammar', 30, {}), V('tampoco', 'neither; not … either', 'adv', 'grammar', 30, {}), V('ningún', 'no; not any (m)', 'det', 'grammar', 30, { forms: ['ninguna', 'ninguno'] }), V('algún', 'some; any (m)', 'det', 'grammar', 30, { forms: ['alguna', 'alguno'] }),
    V('se me olvidó', 'I forgot (by accident)', 'phrase', 'grammar', 31, {}), V('acabarse', 'to run out', 'v', 'grammar', 31, {}), V('caerse', 'to fall; (se me cayó) to drop', 'v', 'grammar', 31, {}), V('ocurrirse', 'to occur to (an idea)', 'v', 'grammar', 31, {}),
    V('un poquito', 'a little bit', 'phrase', 'grammar', 32, {}), V('un momentito', 'just a moment', 'phrase', 'grammar', 32, {}), V('ahorita', 'right now (Mexico); in a bit', 'adv', 'time', 32, {}), V('casita', 'little house; cottage', 'n', 'home', 32, { gen: 'f' }),
  ],
  grammar: [
    { id: 'es-negation-indefinites', u: 30, level: 'A2', title: 'Negation and indefinites', summary: 'algo / nada, alguien / nadie, algún / ningún, siempre / nunca, también / tampoco; double negation is required after no (No veo a nadie); if the negative word comes first, drop no (Nadie vino. Nunca llueve).',
      body: ['**Pairs**: *algo / nada* (something / nothing), *alguien / nadie* (someone / no one), *algún, alguna / ningún, ninguna* (some / no), *siempre / nunca* (always / never), *también / tampoco* (also / neither).', '**Double negation** is normal and required: *No veo a nadie* (I don’t see anyone), *No hay nada* (there isn’t anything), *No voy nunca* (I never go).', 'If the negative word comes **before** the verb, drop *no*: *Nadie vino. Nunca llueve aquí. Yo tampoco lo sé.*', '*alguno / ninguno* shorten before a masculine singular noun: *algún día, ningún problema*; *ninguno* is almost never plural.'],
      examples: [['No conozco a nadie en esta ciudad.', 'I don’t know anyone in this city.'], ['¿Quieres algo? No, no quiero nada, gracias.', 'Do you want something? No, I don’t want anything, thanks.'], ['A mí tampoco me gusta.', 'I don’t like it either.']],
      mistakes: [{ wrong: 'No veo a alguien.', right: 'No veo a nadie.', why: 'After no, use the negative word nadie (double negation).' }, { wrong: 'ningunos problemas', right: 'ningún problema', why: 'ninguno is almost always singular and shortens to ningún before a masculine noun.' }],
      drills: [{ p: 'I don’t see anyone: No veo a ___', a: ['nadie'] }, { p: 'There’s nothing: No hay ___', a: ['nada'] }, { p: 'Me neither: Yo ___', a: ['tampoco'] }, { p: 'no problem: ___ problema', a: ['ningún', 'ningun'] }] },
    { id: 'es-accidental-se', u: 31, level: 'B1', title: 'The accidental se', summary: 'Unplanned events: se + indirect pronoun + verb agreeing with the thing: Se me olvidó la llave, Se me olvidaron las llaves, Se nos acabó la leche, Se le cayeron los platos; it takes the blame off the person.',
      body: ['For things that happen **by accident**, Spanish uses *se* + an **indirect object pronoun** (*me, te, le, nos, os, les*) + the verb, which agrees with the **thing**: *Se me olvidó la llave* (I forgot the key; lit. the key forgot itself on me).', 'Common verbs: *olvidarse* (forget), *caerse* (drop), *romperse* (break), *perderse* (lose), *acabarse* (run out), *quedarse* (leave behind), *ocurrirse* (occur to).', 'The verb is plural with plural things: *Se me olvidaron las llaves. Se le cayeron los platos.* *se* always comes first: *se me*, never *me se*.', 'It sounds less like blame than *Olvidé la llave*, which is why it is so common in apologies.'],
      examples: [['Se me olvidó el móvil en casa.', 'I left my phone at home (by accident).'], ['Se nos acabó la leche.', 'We’ve run out of milk.'], ['¿Se te ocurre alguna idea?', 'Can you think of any idea?']],
      mistakes: [{ wrong: 'Se me olvidó las llaves.', right: 'Se me olvidaron las llaves.', why: 'The verb agrees with the thing forgotten: plural llaves → olvidaron.' }, { wrong: 'Me se cayó.', right: 'Se me cayó.', why: 'se always comes first.' }],
      drills: [{ p: 'I forgot the key: Se ___ olvidó la llave', a: ['me'] }, { p: 'We ran out of milk: Se ___ acabó la leche', a: ['nos'] }, { p: 'I forgot the keys: Se me ___ las llaves', a: ['olvidaron'] }] },
    { id: 'es-diminutives', u: 32, level: 'A2', title: 'Diminutives', summary: '-ito / -ita (casita, perrito) for smallness, affection or politeness; after -e, -n, -r: -cito (cafecito, ratoncito); spelling keeps the sound (poco → poquito); -illo is common in Spain; diminutives soften requests: un momentito.',
      body: ['**-ito / -ita** adds smallness, affection or politeness: *casa → casita, perro → perrito, abuela → abuelita*.', 'After **-e, -n, -r** use **-cito / -cita**: *café → cafecito, ratón → ratoncito, mujer → mujercita*. Spelling keeps the sound: *poco → poquito, chico → chiquito*.', '**-illo / -illa** is common in Spain: *chico → chiquillo*; it also forms new words: *ventanilla* (ticket window).', 'Diminutives soften requests and set a friendly tone: *¿Me esperas un momentito? Espera un poquito.* In Mexico *ahorita* means “right now” (or, with a smile, “in a while”).'],
      examples: [['¿Nos tomamos un cafecito?', 'Shall we have a little coffee?'], ['Espérame un momentito, ya voy.', 'Wait for me a moment, I’m coming.'], ['Vivimos en una casita junto al mar.', 'We live in a little house by the sea.']],
      mistakes: [{ wrong: 'pocito', right: 'poquito', why: 'c becomes qu before i to keep the k sound.' }],
      drills: [{ p: 'little house: cas___', a: ['ita'] }, { p: 'little coffee: cafe___', a: ['cito'] }, { p: 'a little bit: un ___', a: ['poquito'] }] },
  ],
  dialogues: [
    { u: 31, level: 'B1', title: 'Locked out', lines: [['A', '¿Qué te pasa?', 'What’s wrong?'], ['B', 'Se me olvidaron las llaves dentro y no puedo entrar.', 'I left my keys inside by accident and I can’t get in.'], ['A', 'Tranquilo, yo tengo una copia. Espérame un momentito.', 'Don’t worry, I have a spare. Wait a moment.']],
      qs: [{ q: 'What did B forget?', a: ['the keys', 'keys', 'his keys', 'their keys'] }, { q: 'How will A help?', a: ['a spare key', 'with a spare', 'a copy', 'a spare'] }] },
  ],
};

const fr = {
  units: [
    { n: 27, level: 'A1', title: 'Soixante-dix, quatre-vingts: numbers 60–100', goal: 'Count from 60 to 100 the French way.', can: ['Say soixante-dix, soixante et onze, quatre-vingts, quatre-vingt-dix', 'Know when quatre-vingts keeps its s', 'Recognise septante and nonante in Belgium and Switzerland'] },
    { n: 28, level: 'A2', title: 'Quelqu’un, quelque chose, tout', goal: 'Talk about someone, something, nothing, each and all.', can: ['Use quelqu’un / personne, quelque chose / rien, quelque part / nulle part', 'Say quelque chose d’intéressant', 'Use chaque, chacun and tout / toute / tous / toutes'] },
  ],
  vocab: [
    V('soixante-dix', 'seventy', 'num', 'numbers', 27, {}), V('quatre-vingts', 'eighty', 'num', 'numbers', 27, {}), V('quatre-vingt-dix', 'ninety', 'num', 'numbers', 27, {}),
    V('septante', 'seventy (Belgium, Switzerland)', 'num', 'numbers', 27, {}), V('nonante', 'ninety (Belgium, Switzerland)', 'num', 'numbers', 27, {}),
    V('quelque part', 'somewhere', 'adv', 'grammar', 28, {}), V('nulle part', 'nowhere', 'adv', 'grammar', 28, {}), V('chaque', 'each; every (+ singular)', 'det', 'grammar', 28, {}), V('chacun', 'each one', 'pron', 'grammar', 28, { forms: ['chacune'] }),
  ],
  grammar: [
    { id: 'fr-numbers-60-100', u: 27, level: 'A1', title: 'Numbers 60–100', summary: '60 soixante, 70 soixante-dix (60 + 10), 71 soixante et onze, 80 quatre-vingts (4 × 20), 81 quatre-vingt-un (no et, no s), 90 quatre-vingt-dix, 99 quatre-vingt-dix-neuf, 100 cent; Belgium and Switzerland: septante, nonante (Switzerland often huitante).',
      body: ['**70–79** count on from 60: *soixante-dix* (70), *soixante et onze* (71), *soixante-douze* (72) … *soixante-dix-neuf* (79).', '**80** is four twenties: *quatre-vingts* (with **s**). From 81 the *s* drops and there is no *et*: *quatre-vingt-un, quatre-vingt-deux*.', '**90–99**: *quatre-vingt-dix* (90), *quatre-vingt-onze* … *quatre-vingt-dix-neuf* (99). **100** *cent*, **200** *deux cents*, but *deux cent un*.', 'In Belgium and Switzerland: *septante* (70), *nonante* (90); in much of Switzerland also *huitante* (80).'],
      examples: [['Ça fait quatre-vingt-quinze euros.', 'That comes to ninety-five euros.'], ['Ma grand-mère a soixante-dix-huit ans.', 'My grandmother is seventy-eight.']],
      mistakes: [{ wrong: 'quatre-vingts-deux', right: 'quatre-vingt-deux', why: 'quatre-vingts keeps its s only when nothing follows.' }, { wrong: 'soixante-onze', right: 'soixante et onze', why: '71 takes et, like 21, 31, 41, 51 and 61.' }],
      drills: [{ p: '70: soixante-___', a: ['dix'] }, { p: '80: quatre-___', a: ['vingts'] }, { p: '71: soixante ___ onze', a: ['et'] }, { p: '90: quatre-vingt-___', a: ['dix'] }] },
    { id: 'fr-indefinites', u: 28, level: 'A2', title: 'Indefinites and tout', summary: 'quelqu’un / personne (ne … personne), quelque chose / rien (ne … rien), quelque part / nulle part; + de before an adjective (quelque chose d’intéressant); chaque + singular, chacun alone; tout / toute / tous / toutes (tous les jours, toute la journée).',
      body: ['**Pairs**: *quelqu’un / personne* (someone / no one), *quelque chose / rien* (something / nothing), *quelque part / nulle part* (somewhere / nowhere). In negatives: *ne … personne, ne … rien, ne … nulle part*: *Je ne vois personne.*', 'With an adjective add **de** (masculine, no agreement): *quelque chose d’intéressant, rien de grave, personne d’autre*.', '**chaque** + singular noun: *chaque jour*; **chacun / chacune** stands alone: *Chacun a son avis.*', '**tout / toute / tous / toutes** agree with the noun: *tout le temps, toute la journée, tous les jours, toutes les semaines*; *tout* alone = everything: *Tout va bien.*'],
      examples: [['Il y a quelqu’un ? Non, il n’y a personne.', 'Is anyone there? No, there’s no one.'], ['J’ai appris quelque chose d’intéressant aujourd’hui.', 'I learned something interesting today.'], ['Je fais du sport tous les jours.', 'I do sport every day.']],
      mistakes: [{ wrong: 'quelque chose intéressant', right: 'quelque chose d’intéressant', why: 'After quelque chose / rien / personne, add de before an adjective.' }, { wrong: 'chaque jours', right: 'chaque jour', why: 'chaque is followed by a singular noun.' }],
      drills: [{ p: 'I see no one: Je ne vois ___', a: ['personne'] }, { p: 'something interesting: quelque chose ___’intéressant', a: ['d'] }, { p: 'every day: ___ les jours', a: ['tous'] }, { p: 'all day: ___ la journée', a: ['toute'] }] },
  ],
  dialogues: [
    { u: 27, level: 'A1', title: 'At the market', lines: [['A', 'C’est combien, les fraises ?', 'How much are the strawberries?'], ['B', 'Quatre-vingt-dix centimes la barquette.', 'Ninety cents a punnet.'], ['A', 'J’en prends deux, s’il vous plaît.', 'I’ll take two, please.']],
      qs: [{ q: 'How much is one punnet?', a: ['90 cents', 'ninety cents', '0.90'] }, { q: 'How many does A buy?', a: ['two', '2'] }] },
  ],
};

export const EXT_ES_FR_MORE3 = { es, fr };
