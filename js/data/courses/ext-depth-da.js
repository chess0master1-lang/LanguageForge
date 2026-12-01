import { V } from './_make.js';

// Danish B2 → C1 depth: reported speech, connectors, formal word building and participles, argument structure,
// hedging and polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting
// native-speaker review.
export const EXT_DEPTH_DA = {
  da: {
    units: [
      { n: 24, level: 'B2', title: 'Han sagde, at…: reported speech', goal: 'Report what people said and asked.', can: ['Use at and shift the tense back', 'Report yes/no questions with om'] },
      { n: 25, level: 'B2', title: 'Selvom, på trods af, for at: connectors', goal: 'Link ideas: concession and purpose.', can: ['Use selvom and på trods af', 'Use for at for purpose', 'Use derimod and desuden'] },
      { n: 26, level: 'B2', title: 'Forklaring, mulighed, voksende: formal word building', goal: 'Build nouns and participles for formal writing.', can: ['Use -ing and -hed nouns', 'Use present participles in -ende'] },
      { n: 27, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use på den ene side … på den anden side', 'Use efter min mening, altså, kort sagt'] },
      { n: 28, level: 'C1', title: 'Sandsynligvis, åbenbart: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use sandsynligvis, formentlig, åbenbart', 'Use det ser ud til, at and anses for'] },
      { n: 29, level: 'C1', title: 'Ganske vist … men: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with ganske vist … men', 'Disagree with jeg er ikke helt enig'] },
    ],
    vocab: [
      V('forklare', 'to explain', 'v', 'academic', 24), V('påstå', 'to claim', 'v', 'academic', 24), V('nyhed', 'piece of news', 'n', 'academic', 24),
      V('på trods af', 'despite', 'prep', 'academic', 25), V('derimod', 'on the other hand; however', 'adv', 'academic', 25), V('desuden', 'besides; moreover', 'adv', 'academic', 25),
      V('forklaring', 'explanation', 'n', 'academic', 26), V('mulighed', 'possibility; opportunity', 'n', 'academic', 26), V('udvikling', 'development', 'n', 'academic', 26), V('voksende', 'growing', 'adj', 'academic', 26),
      V('på den ene side', 'on the one hand', 'phrase', 'academic', 27), V('på den anden side', 'on the other hand', 'phrase', 'academic', 27), V('altså', 'so; therefore', 'adv', 'academic', 27), V('kort sagt', 'in short', 'phrase', 'academic', 27),
      V('sandsynligvis', 'probably', 'adv', 'academic', 28), V('formentlig', 'presumably', 'adv', 'academic', 28), V('åbenbart', 'apparently', 'adv', 'academic', 28), V('efter sigende', 'reportedly', 'phrase', 'academic', 28),
      V('enig', 'in agreement', 'adj', 'academic', 29), V('indvending', 'objection', 'n', 'academic', 29),
    ],
    grammar: [
      { id: 'da-depth-reported', u: 24, level: 'B2', title: 'Reported speech: at, om and the tense shift', summary: 'Han sagde, at han ville komme i morgen (he said he would come tomorrow); Hun spurgte, om jeg talte dansk (she asked whether I spoke Danish).',
        body: ['**at** introduces reported statements: *Han sagde, at …*, *Hun forklarede, at …*.', '**Tense shifts back** after a past reporting verb: *kommer* → *ville komme*, *taler* → *talte*.', '**Yes/no questions** take *om*; question words stay: *Jeg ved ikke, hvor han bor*. In these clauses *ikke* comes before the verb: *Hun sagde, at hun ikke kunne komme*.'],
        examples: [['Han sagde, at han ville komme i morgen.', 'He said that he would come tomorrow.'], ['Hun spurgte, om jeg talte dansk.', 'She asked whether I spoke Danish.'], ['Hun sagde, at hun ikke kunne komme.', 'She said that she couldn’t come.']],
        drills: [{ p: 'She asked ___ I spoke Danish.', a: ['om'] }, { p: 'He said that…: Han sagde, ___ …', a: ['at'] }],
        mistakes: [{ wrong: 'Hun sagde, at hun kunne ikke komme.', right: 'Hun sagde, at hun ikke kunne komme.', why: 'In subordinate clauses ikke goes before the verb.' }] },
      { id: 'da-depth-connectors', u: 25, level: 'B2', title: 'Concession and purpose', summary: 'Selvom det regnede, gik vi ud (even though it rained, we went out); på trods af (despite); for at (in order to).',
        body: ['**Even though / even if**: *selvom*; **despite**: *på trods af* + noun. After a fronted clause the verb comes next: *Selvom det regnede, **gik** vi ud*.', '**Purpose**: *for at* + infinitive: *Jeg står tidligt op for ikke at komme for sent*.', '**Linking adverbs**: *derimod* (on the other hand), *desuden* (moreover), *alligevel* (still, anyway).'],
        examples: [['Selvom det regnede, gik vi ud.', 'Even though it was raining, we went out.'], ['På trods af regnen blev kampen spillet.', 'Despite the rain, the match was played.'], ['Jeg står tidligt op for ikke at komme for sent.', 'I get up early so as not to be late.']],
        drills: [{ p: 'even though: ___', a: ['selvom'] }, { p: 'despite: på trods ___', a: ['af'] }, { p: 'moreover: ___', a: ['desuden'] }],
        mistakes: [{ wrong: 'Selvom det regnede, vi gik ud.', right: 'Selvom det regnede, gik vi ud.', why: 'After a fronted clause the verb comes second, before the subject.' }] },
      { id: 'da-depth-nominal', u: 26, level: 'B2', title: 'Formal word building: nouns and participles', summary: 'forklare → forklaring, udvikle → udvikling, mulig → mulighed; en voksende by (a growing town).',
        body: ['**-ing** names an action: *forklare → forklaring*, *udvikle → udvikling*.', '**-hed** makes nouns from adjectives: *mulig → mulighed*, *sikker → sikkerhed*.', '**Present participle** in *-ende* works as an adjective: *en voksende by*, *et smilende barn* (a smiling child).'],
        examples: [['Udviklingen af byen er gået hurtigt.', 'The development of the town has been fast.'], ['Aarhus er en voksende by.', 'Aarhus is a growing town.']],
        drills: [{ p: 'forklare → (noun) ___', a: ['forklaring'] }, { p: 'mulig → (noun) ___', a: ['mulighed'] }, { p: 'vokse → (participle) ___', a: ['voksende'] }] },
      { id: 'da-depth-argument', u: 27, level: 'C1', title: 'Structuring an argument', summary: 'For det første, for det andet; på den ene side … på den anden side; efter min mening; altså; kort sagt.',
        body: ['**Ordering**: *for det første, for det andet, desuden, til sidst* (finally).', '**Balancing**: *på den ene side …, på den anden side …*.', '**Positioning**: *efter min mening* (in my view), *for eksempel*, *altså* (so, therefore), *kort sagt* (in short).'],
        examples: [['På den ene side giver storbyen arbejde, på den anden side er det dyrt at bo der.', 'On the one hand the big city gives work; on the other, it is expensive to live there.'], ['Efter min mening er uddannelse vigtigst.', 'In my view, education matters most.']],
        drills: [{ p: 'in short: kort ___', a: ['sagt'] }, { p: 'on the other hand: på den ___ side', a: ['anden'] }] },
      { id: 'da-depth-hedging', u: 28, level: 'C1', title: 'Hedging and hearsay', summary: 'Sandsynligvis (probably), formentlig (presumably), åbenbart (apparently), efter sigende (reportedly); Det ser ud til, at … ; Kirken anses for at være …',
        body: ['**Probability**: *sikkert* (surely), *sandsynligvis / formentlig* (probably), *måske* (perhaps), *næppe* (hardly).', '**Seeming**: *det ser ud til, at …*, *åbenbart* (apparently).', '**Hearsay and distance**: *efter sigende* (reportedly), *anses for at være* (is considered to be).'],
        examples: [['Det ser ud til, at mødet bliver udsat.', 'It looks as though the meeting is being postponed.'], ['Kirken anses for at være tusind år gammel.', 'The church is considered to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['sandsynligvis', 'formentlig'] }, { p: 'apparently: ___', a: ['åbenbart', 'abenbart'] }] },
      { id: 'da-depth-disagree', u: 29, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Det er ganske vist dyrt, men det kan betale sig (admittedly it’s expensive, but it pays off); Jeg er ikke helt enig (I don’t entirely agree).',
        body: ['**Concede, then counter**: *ganske vist …, men …*, *Der er noget om det, men …* (there is something in that, but …).', '**Disagree politely**: *Jeg er ikke helt enig*, *Jeg ser det lidt anderledes*.', '**Steer the discussion**: *Lad os vende tilbage til hovedspørgsmålet* (let’s return to the main question).'],
        examples: [['Det er ganske vist dyrt, men det kan betale sig.', 'Admittedly it’s expensive, but it pays off.'], ['Jeg er ikke helt enig med dig.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly: ganske ___', a: ['vist'] }, { p: 'I don’t agree: Jeg er ikke ___', a: ['enig'] }] },
    ],
    texts: [
      { title: 'Fjernundervisning: en holdning', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['På den ene side har fjernundervisning givet elever i landdistrikterne nye muligheder, på den anden side har ikke alle hjem godt internet.', 'On the one hand, distance teaching has given pupils in rural areas new opportunities; on the other, not every home has good internet.'], ['Selvom man kan lære meget af videoer, kan intet erstatte en lærer.', 'Even though you can learn a lot from videos, nothing can replace a teacher.'], ['Efter min mening er det altså bedst at kombinere begge dele.', 'In my view, then, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
