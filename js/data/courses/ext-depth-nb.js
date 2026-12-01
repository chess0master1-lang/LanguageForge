import { V } from './_make.js';

// Norwegian (Bokmål) B2 → C1 depth: reported speech, connectors, formal word building and participles, argument
// structure, hedging and polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples);
// awaiting native-speaker review.
export const EXT_DEPTH_NB = {
  nb: {
    units: [
      { n: 25, level: 'B2', title: 'Han sa at…: reported speech', goal: 'Report what people said and asked.', can: ['Use at and shift the tense back', 'Report yes/no questions with om'] },
      { n: 26, level: 'B2', title: 'Selv om, til tross for, for å: connectors', goal: 'Link ideas: concession and purpose.', can: ['Use selv om and til tross for at', 'Use for å for purpose', 'Use derimot and dessuten'] },
      { n: 27, level: 'B2', title: 'Forklaring, mulighet, voksende: formal word building', goal: 'Build nouns and participles for formal writing.', can: ['Use -ing and -het nouns', 'Use present participles in -ende'] },
      { n: 28, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use på den ene siden … på den andre siden', 'Use etter min mening, altså, kort sagt'] },
      { n: 29, level: 'C1', title: 'Sannsynligvis, visstnok: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use sannsynligvis, antakelig, visstnok', 'Use det virker som om and regnes som'] },
      { n: 30, level: 'C1', title: 'Riktignok … men: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with riktignok … men', 'Disagree with jeg er ikke helt enig'] },
    ],
    vocab: [
      V('forklare', 'to explain', 'v', 'academic', 25), V('påstå', 'to claim', 'v', 'academic', 25), V('nyhet', 'piece of news', 'n', 'academic', 25),
      V('til tross for', 'despite', 'prep', 'academic', 26), V('derimot', 'on the other hand; however', 'adv', 'academic', 26), V('dessuten', 'besides; moreover', 'adv', 'academic', 26),
      V('forklaring', 'explanation', 'n', 'academic', 27), V('mulighet', 'possibility; opportunity', 'n', 'academic', 27), V('utvikling', 'development', 'n', 'academic', 27), V('voksende', 'growing', 'adj', 'academic', 27),
      V('på den ene siden', 'on the one hand', 'phrase', 'academic', 28), V('på den andre siden', 'on the other hand', 'phrase', 'academic', 28), V('altså', 'so; therefore', 'adv', 'academic', 28), V('kort sagt', 'in short', 'phrase', 'academic', 28),
      V('sannsynligvis', 'probably', 'adv', 'academic', 29), V('antakelig', 'presumably', 'adv', 'academic', 29), V('visstnok', 'reportedly; supposedly', 'adv', 'academic', 29),
      V('enig', 'in agreement', 'adj', 'academic', 30), V('innvending', 'objection', 'n', 'academic', 30),
    ],
    grammar: [
      { id: 'nb-depth-reported', u: 25, level: 'B2', title: 'Reported speech: at, om and the tense shift', summary: 'Han sa at han skulle komme i morgen (he said he would come tomorrow); Hun spurte om jeg snakket norsk (she asked whether I spoke Norwegian).',
        body: ['**at** introduces reported statements: *Han sa at …*, *Hun forklarte at …*.', '**Tense shifts back** after a past reporting verb: *kommer* → *skulle komme*, *snakker* → *snakket*.', '**Yes/no questions** take *om*; question words stay: *Jeg vet ikke hvor han bor*. In these clauses *ikke* comes before the verb: *Hun sa at hun ikke kunne komme*.'],
        examples: [['Han sa at han skulle komme i morgen.', 'He said that he would come tomorrow.'], ['Hun spurte om jeg snakket norsk.', 'She asked whether I spoke Norwegian.'], ['Hun sa at hun ikke kunne komme.', 'She said that she couldn’t come.']],
        drills: [{ p: 'She asked ___ I spoke Norwegian.', a: ['om'] }, { p: 'He said he would come: Han sa at han ___ komme.', a: ['skulle'] }],
        mistakes: [{ wrong: 'Hun sa at hun kunne ikke komme.', right: 'Hun sa at hun ikke kunne komme.', why: 'In subordinate clauses ikke goes before the verb.' }] },
      { id: 'nb-depth-connectors', u: 26, level: 'B2', title: 'Concession and purpose', summary: 'Selv om det regnet, gikk vi ut (even though it rained, we went out); til tross for (despite); for å (in order to).',
        body: ['**Even though / even if**: *selv om*; **despite**: *til tross for* + noun, or *til tross for at* + clause. After a fronted clause the verb comes next: *Selv om det regnet, **gikk** vi ut*.', '**Purpose**: *for å* + infinitive: *Jeg står opp tidlig for ikke å komme for sent*.', '**Linking adverbs**: *derimot* (on the other hand), *dessuten* (moreover), *likevel* (still, anyway).'],
        examples: [['Selv om det regnet, gikk vi ut.', 'Even though it was raining, we went out.'], ['Til tross for regnet ble kampen spilt.', 'Despite the rain, the match was played.'], ['Jeg står opp tidlig for ikke å komme for sent.', 'I get up early so as not to be late.']],
        drills: [{ p: 'even though: ___ om', a: ['selv'] }, { p: 'in order to: ___ å', a: ['for'] }, { p: 'moreover: ___', a: ['dessuten'] }],
        mistakes: [{ wrong: 'Selv om det regnet, vi gikk ut.', right: 'Selv om det regnet, gikk vi ut.', why: 'After a fronted clause the verb comes second, before the subject.' }] },
      { id: 'nb-depth-nominal', u: 27, level: 'B2', title: 'Formal word building: nouns and participles', summary: 'forklare → forklaring, utvikle → utvikling, mulig → mulighet; en voksende by (a growing town).',
        body: ['**-ing** names an action: *forklare → forklaring*, *utvikle → utvikling*.', '**-het** makes nouns from adjectives: *mulig → mulighet*, *sikker → sikkerhet*.', '**Present participle** in *-ende* works as an adjective: *en voksende by*, *et smilende barn* (a smiling child).'],
        examples: [['Utviklingen av byen har gått raskt.', 'The development of the town has been fast.'], ['Tromsø er en voksende by.', 'Tromsø is a growing town.']],
        drills: [{ p: 'forklare → (noun) ___', a: ['forklaring'] }, { p: 'mulig → (noun) ___', a: ['mulighet'] }, { p: 'vokse → (participle) ___', a: ['voksende'] }] },
      { id: 'nb-depth-argument', u: 28, level: 'C1', title: 'Structuring an argument', summary: 'For det første, for det andre; på den ene siden … på den andre siden; etter min mening; altså; kort sagt.',
        body: ['**Ordering**: *for det første, for det andre, dessuten, til slutt* (finally).', '**Balancing**: *på den ene siden …, på den andre siden …*.', '**Positioning**: *etter min mening* (in my view), *for eksempel*, *altså* (so, therefore), *kort sagt* (in short).'],
        examples: [['På den ene siden gir storbyen jobb, på den andre siden er det dyrt å bo der.', 'On the one hand the big city gives jobs; on the other, it is expensive to live there.'], ['Etter min mening er utdanning viktigst.', 'In my view, education matters most.']],
        drills: [{ p: 'in short: kort ___', a: ['sagt'] }, { p: 'in my view: etter min ___', a: ['mening'] }] },
      { id: 'nb-depth-hedging', u: 29, level: 'C1', title: 'Hedging and hearsay', summary: 'Sannsynligvis (probably), antakelig (presumably), visstnok (reportedly); Det virker som om … ; Kirken regnes som tusen år gammel.',
        body: ['**Probability**: *sikkert* (surely), *sannsynligvis / antakelig* (probably), *kanskje* (perhaps), *neppe* (hardly).', '**Seeming**: *det virker som om …*, *tilsynelatende* (apparently).', '**Hearsay and distance**: *visstnok* (reportedly), *regnes som / anses som* (is considered).'],
        examples: [['Det virker som om møtet blir utsatt.', 'It seems the meeting is being postponed.'], ['Han er visstnok veldig rik.', 'He is reportedly very rich.']],
        drills: [{ p: 'probably: ___', a: ['sannsynligvis', 'antakelig'] }, { p: 'reportedly: ___', a: ['visstnok'] }] },
      { id: 'nb-depth-disagree', u: 30, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Riktignok er det dyrt, men det lønner seg (admittedly it’s expensive, but it pays off); Jeg er ikke helt enig (I don’t entirely agree).',
        body: ['**Concede, then counter**: *Riktignok …, men …*, *Det er noe i det, men …* (there is something in that, but …).', '**Disagree politely**: *Jeg er ikke helt enig*, *Jeg ser det litt annerledes*.', '**Steer the discussion**: *Hvis vi går tilbake til hovedspørsmålet …*.'],
        examples: [['Riktignok er det dyrt, men det lønner seg.', 'Admittedly it’s expensive, but it pays off.'], ['Jeg er ikke helt enig med deg.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly: ___', a: ['riktignok'] }, { p: 'I don’t agree: Jeg er ikke ___', a: ['enig'] }] },
    ],
    texts: [
      { title: 'Fjernundervisning: en mening', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['På den ene siden har fjernundervisning gitt elever i distriktene nye muligheter, på den andre siden har ikke alle hjem godt internett.', 'On the one hand, distance teaching has given pupils in rural areas new opportunities; on the other, not every home has good internet.'], ['Selv om man kan lære mye av videoer, kan ingenting erstatte en lærer.', 'Even though you can learn a lot from videos, nothing can replace a teacher.'], ['Etter min mening er det altså best å kombinere begge deler.', 'In my view, then, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
