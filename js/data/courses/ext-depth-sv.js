import { V } from './_make.js';

// Swedish B2 → C1 depth: reported speech, connectors, nominal style and participles, argument structure, hedging and
// polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_SV = {
  sv: {
    units: [
      { n: 25, level: 'B2', title: 'Han sa att…: reported speech', goal: 'Report what people said and asked.', can: ['Use att and shift the tense back', 'Report yes/no questions with om'] },
      { n: 26, level: 'B2', title: 'Trots att, även om, för att: connectors', goal: 'Link ideas: concession, condition and purpose.', can: ['Use trots att and även om', 'Use för att for purpose', 'Use däremot and dessutom'] },
      { n: 27, level: 'B2', title: 'Förklaring, möjlighet, växande: formal word building', goal: 'Build nouns and participles for formal writing.', can: ['Use -ning, -else and -het nouns', 'Use present participles in -ande / -ende'] },
      { n: 28, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use å ena sidan … å andra sidan', 'Use enligt min mening, alltså, sammanfattningsvis'] },
      { n: 29, level: 'C1', title: 'Troligen, verkar, anses: hedging', goal: 'Express degrees of certainty.', can: ['Use troligen, förmodligen, tydligen', 'Use det verkar som om, anses and lär'] },
      { n: 30, level: 'C1', title: 'Visserligen … men: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with visserligen … men', 'Disagree with jag håller inte riktigt med'] },
    ],
    vocab: [
      V('fråga om', 'to ask whether', 'v', 'grammar', 25), V('förklara', 'to explain', 'v', 'academic', 25), V('påstå', 'to claim', 'v', 'academic', 25), V('nyhet', 'piece of news', 'n', 'academic', 25),
      V('även om', 'even if; even though', 'conj', 'academic', 26), V('däremot', 'on the other hand; however', 'adv', 'academic', 26), V('dessutom', 'besides; moreover', 'adv', 'academic', 26),
      V('förklaring', 'explanation', 'n', 'academic', 27), V('möjlighet', 'possibility; opportunity', 'n', 'academic', 27), V('betydelse', 'meaning; importance', 'n', 'academic', 27), V('utveckling', 'development', 'n', 'academic', 27), V('växande', 'growing', 'adj', 'academic', 27),
      V('å ena sidan', 'on the one hand', 'phrase', 'academic', 28), V('å andra sidan', 'on the other hand', 'phrase', 'academic', 28), V('sammanfattningsvis', 'to sum up', 'adv', 'academic', 28), V('alltså', 'so; therefore', 'adv', 'academic', 28), V('argument', 'argument', 'n', 'academic', 28),
      V('troligen', 'probably', 'adv', 'academic', 29), V('förmodligen', 'presumably', 'adv', 'academic', 29), V('tydligen', 'apparently', 'adv', 'academic', 29), V('anses', 'is considered; is believed', 'v', 'academic', 29),
      V('visserligen', 'admittedly; it is true that', 'adv', 'academic', 30), V('hålla med', 'to agree', 'v', 'academic', 30), V('invändning', 'objection', 'n', 'academic', 30),
    ],
    grammar: [
      { id: 'sv-depth-reported', u: 25, level: 'B2', title: 'Reported speech: att, om and the tense shift', summary: 'Han sa att han skulle komma i morgon (he said he would come tomorrow); Hon frågade om jag talade svenska (she asked whether I spoke Swedish).',
        body: ['**att** introduces reported statements: *Han sa att …*, *Hon förklarade att …*.', '**Tense shifts back** after a past reporting verb: *kommer* → *skulle komma*, *talar* → *talade*.', '**Yes/no questions** take *om*; question words stay: *Jag vet inte var han bor*. Remember that *inte* comes before the verb in these clauses: *Hon sa att hon inte kunde komma*.'],
        examples: [['Han sa att han skulle komma i morgon.', 'He said that he would come tomorrow.'], ['Hon frågade om jag talade svenska.', 'She asked whether I spoke Swedish.'], ['Hon sa att hon inte kunde komma.', 'She said that she couldn’t come.']],
        drills: [{ p: 'She asked ___ I spoke Swedish.', a: ['om'] }, { p: 'He said he would come: Han sa att han ___ komma.', a: ['skulle'] }],
        mistakes: [{ wrong: 'Hon sa att hon kunde inte komma.', right: 'Hon sa att hon inte kunde komma.', why: 'In subordinate clauses inte goes before the verb.' }] },
      { id: 'sv-depth-connectors', u: 26, level: 'B2', title: 'Concession, condition and purpose', summary: 'Trots att det regnade gick vi ut (although it rained, we went out); även om (even if); för att (in order to).',
        body: ['**Although**: *trots att* + a fact; **even if**: *även om* + a possibility. When the clause comes first, the main clause starts with the verb: *Trots att det regnade **gick** vi ut*.', '**Purpose**: *för att* + infinitive: *Jag går upp tidigt för att inte komma för sent*.', '**Linking adverbs**: *däremot* (on the other hand), *dessutom* (moreover), *ändå* (still, anyway).'],
        examples: [['Trots att det regnade gick vi ut.', 'Although it was raining, we went out.'], ['Även om det blir dyrt ska vi resa.', 'Even if it gets expensive, we will travel.'], ['Jag går upp tidigt för att inte komma för sent.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___ att', a: ['trots'] }, { p: 'even if: ___ om', a: ['även'] }, { p: 'moreover: ___', a: ['dessutom'] }],
        mistakes: [{ wrong: 'Trots att det regnade vi gick ut.', right: 'Trots att det regnade gick vi ut.', why: 'After a fronted clause the verb comes second, before the subject.' }] },
      { id: 'sv-depth-nominal', u: 27, level: 'B2', title: 'Formal word building: nouns and participles', summary: 'förklara → förklaring, betyda → betydelse, möjlig → möjlighet; en växande stad (a growing city).',
        body: ['**-ning / -ing** names an action: *förklara → förklaring*, *utveckla → utveckling*.', '**-else** and **-het**: *betyda → betydelse*, *möjlig → möjlighet*, *säker → säkerhet*. Formal Swedish packs ideas into such nouns: *Utvecklingen av staden har gått snabbt*.', '**Present participle** in *-ande / -ende* works as an adjective: *en växande stad*, *ett leende barn* (a smiling child).'],
        examples: [['Utvecklingen av staden har gått snabbt.', 'The development of the city has been fast.'], ['Stockholm är en växande stad.', 'Stockholm is a growing city.']],
        drills: [{ p: 'förklara → (noun) ___', a: ['förklaring'] }, { p: 'möjlig → (noun) ___', a: ['möjlighet'] }, { p: 'växa → (participle) ___', a: ['växande'] }] },
      { id: 'sv-depth-argument', u: 28, level: 'C1', title: 'Structuring an argument', summary: 'För det första, för det andra; å ena sidan … å andra sidan; enligt min mening; alltså; sammanfattningsvis.',
        body: ['**Ordering**: *för det första, för det andra, dessutom, slutligen* (finally).', '**Balancing**: *å ena sidan …, å andra sidan …*.', '**Positioning**: *enligt min mening* (in my view), *till exempel*, *alltså* (so, therefore), *sammanfattningsvis* (to sum up).'],
        examples: [['Å ena sidan ger storstaden jobb, å andra sidan är det dyrt att bo där.', 'On the one hand the big city gives jobs; on the other, it is expensive to live there.'], ['Enligt min mening är utbildning viktigast.', 'In my view, education matters most.']],
        drills: [{ p: 'on the other hand: å ___ sidan', a: ['andra'] }, { p: 'to sum up: ___', a: ['sammanfattningsvis'] }] },
      { id: 'sv-depth-hedging', u: 29, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'Troligen (probably), förmodligen (presumably), tydligen (apparently); Det verkar som om … ; Kyrkan anses vara … ; Han lär vara rik (he is said to be rich).',
        body: ['**Probability**: *säkert* (surely), *troligen / förmodligen* (probably), *kanske* (perhaps), *knappast* (hardly).', '**Seeming**: *det verkar som om …*, *tydligen* (apparently, from what I hear).', '**Distance**: *anses vara* (is considered to be), *lär* + infinitive (is said to): *Han lär vara rik*.'],
        examples: [['Det verkar som om mötet skjuts upp.', 'It seems the meeting is being postponed.'], ['Kyrkan anses vara tusen år gammal.', 'The church is believed to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['troligen', 'förmodligen', 'antagligen'] }, { p: 'is considered to be: ___ vara', a: ['anses'] }] },
      { id: 'sv-depth-disagree', u: 30, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Visserligen är det dyrt, men det lönar sig (admittedly it’s expensive, but it pays off); Jag håller inte riktigt med (I don’t quite agree).',
        body: ['**Concede, then counter**: *Visserligen …, men …*, *Det ligger något i det, men …* (there is something in that, but …).', '**Disagree politely**: *Jag håller inte riktigt med*, *Jag ser det lite annorlunda* (I see it a little differently).', '**Steer the discussion**: *Om vi återgår till huvudfrågan …* (if we return to the main question …).'],
        examples: [['Visserligen är det dyrt, men det lönar sig.', 'Admittedly it’s expensive, but it pays off.'], ['Jag håller inte riktigt med dig.', 'I don’t quite agree with you.']],
        drills: [{ p: 'admittedly: ___', a: ['visserligen'] }, { p: 'I don’t agree: Jag håller inte ___', a: ['med'] }] },
    ],
    texts: [
      { title: 'Distansundervisning: en åsikt', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Å ena sidan har distansundervisningen gett elever på landsbygden nya möjligheter, å andra sidan har inte alla hem en bra internetuppkoppling.', 'On the one hand, distance teaching has given pupils in the countryside new opportunities; on the other, not every home has a good internet connection.'], ['Även om man kan lära sig mycket av videor kan ingenting ersätta en lärare.', 'Even though you can learn a lot from videos, nothing can replace a teacher.'], ['Enligt min mening är det alltså bäst att kombinera båda.', 'In my view, then, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
