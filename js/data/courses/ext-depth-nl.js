import { V } from './_make.js';

// Dutch B2 → C1 depth: cause and result (doordat / omdat), nominal style, argument structure, hedging and hearsay
// (schijnen, zou), polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples);
// awaiting native-speaker review.
export const EXT_DEPTH_NL = {
  nl: {
    units: [
      { n: 27, level: 'B2', title: 'Doordat of omdat? Cause and result', goal: 'Distinguish cause, reason and result.', can: ['Use doordat for causes and omdat for reasons', 'Use zodat, daardoor and dus'] },
      { n: 28, level: 'B2', title: 'Ontwikkeling, mogelijkheid: formal nouns', goal: 'Build nouns for formal writing.', can: ['Use -ing and -heid nouns', 'Use het + infinitive as a noun'] },
      { n: 29, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use enerzijds … anderzijds', 'Use naar mijn mening, kortom'] },
      { n: 30, level: 'C1', title: 'Waarschijnlijk, schijnen, zou: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use waarschijnlijk, vermoedelijk, blijkbaar', 'Use schijnen te and reportative zou'] },
      { n: 31, level: 'C1', title: 'Weliswaar … maar: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with weliswaar … maar', 'Disagree with ik ben het niet helemaal met je eens'] },
    ],
    vocab: [
      V('doordat', 'because (cause, not a motive)', 'conj', 'academic', 27), V('daardoor', 'as a result; because of that', 'adv', 'academic', 27), V('zodat', 'so that (result)', 'conj', 'academic', 27), V('oorzaak', 'cause', 'n', 'academic', 27), V('gevolg', 'consequence', 'n', 'academic', 27),
      V('ontwikkeling', 'development', 'n', 'academic', 28), V('mogelijkheid', 'possibility', 'n', 'academic', 28), V('veiligheid', 'safety; security', 'n', 'academic', 28), V('verklaring', 'explanation; statement', 'n', 'academic', 28),
      V('enerzijds', 'on the one hand', 'adv', 'academic', 29), V('anderzijds', 'on the other hand', 'adv', 'academic', 29), V('ten eerste', 'firstly', 'phrase', 'academic', 29), V('kortom', 'in short', 'adv', 'academic', 29), V('naar mijn mening', 'in my opinion', 'phrase', 'academic', 29),
      V('waarschijnlijk', 'probably', 'adv', 'academic', 30), V('vermoedelijk', 'presumably', 'adv', 'academic', 30), V('blijkbaar', 'apparently', 'adv', 'academic', 30), V('schijnen', 'to be said to; to seem', 'v', 'academic', 30),
      V('het eens zijn', 'to agree', 'v', 'academic', 31), V('bezwaar', 'objection', 'n', 'academic', 31),
    ],
    grammar: [
      { id: 'nl-depth-cause', u: 27, level: 'B2', title: 'Cause and result: doordat, omdat, zodat', summary: 'Doordat het regende, ging de wedstrijd niet door (because it rained, the match didn’t go ahead); Ik blijf thuis omdat ik ziek ben (I’m staying home because I’m ill).',
        body: ['**omdat** gives a reason or motive; **doordat** gives a cause without intention (weather, accidents, processes): *Doordat de trein vertraging had, kwam ik te laat*.', '**Result**: *zodat* (so that, as a result) sends the verb to the end; *daardoor* and *dus* are adverbs and invert: *Het regende, daardoor ging de wedstrijd niet door*.', '**Naming**: *de oorzaak* (cause), *het gevolg* (consequence): *als gevolg van* (as a result of).'],
        examples: [['Doordat het regende, ging de wedstrijd niet door.', 'Because it rained, the match didn’t go ahead.'], ['Ik blijf thuis omdat ik ziek ben.', 'I’m staying home because I’m ill.'], ['De trein had vertraging, zodat ik te laat kwam.', 'The train was delayed, so I was late.']],
        drills: [{ p: 'cause without intention: ___ het regende', a: ['doordat'] }, { p: 'so that (result): ___', a: ['zodat'] }],
        mistakes: [{ wrong: 'Omdat het regende, ging de wedstrijd niet door.', right: 'Doordat het regende, ging de wedstrijd niet door.', why: 'Rain is a cause, not a motive; careful Dutch uses doordat (omdat is common in speech).' }] },
      { id: 'nl-depth-nominal', u: 28, level: 'B2', title: 'Formal nouns: -ing, -heid, het + infinitive', summary: 'ontwikkelen → ontwikkeling, mogelijk → mogelijkheid; Het lezen van boeken (reading books).',
        body: ['**-ing** names an action or result: *ontwikkelen → ontwikkeling*, *verklaren → verklaring*. These are *de*-words.', '**-heid** makes nouns from adjectives: *mogelijk → mogelijkheid*, *veilig → veiligheid*.', '**het + infinitive** turns any verb into a noun: *Het lezen van boeken is goed voor je*.'],
        examples: [['De ontwikkeling van de stad is snel gegaan.', 'The development of the city has been fast.'], ['Het lezen van boeken is goed voor je.', 'Reading books is good for you.']],
        drills: [{ p: 'mogelijk → (noun) ___', a: ['mogelijkheid'] }, { p: 'ontwikkelen → (noun) ___', a: ['ontwikkeling'] }] },
      { id: 'nl-depth-argument', u: 29, level: 'C1', title: 'Structuring an argument', summary: 'Ten eerste, ten tweede; enerzijds … anderzijds; naar mijn mening; dus; kortom.',
        body: ['**Ordering**: *ten eerste, ten tweede, bovendien* (moreover), *ten slotte* (finally).', '**Balancing**: *enerzijds …, anderzijds …* (also *aan de ene kant … aan de andere kant*).', '**Positioning**: *naar mijn mening / volgens mij* (in my view), *bijvoorbeeld*, *dus* (so), *kortom* (in short).'],
        examples: [['Enerzijds biedt de grote stad werk, anderzijds is het leven er duur.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Naar mijn mening is onderwijs het belangrijkst.', 'In my opinion, education matters most.']],
        drills: [{ p: 'on the other hand: ___', a: ['anderzijds'] }, { p: 'in short: ___', a: ['kortom'] }] },
      { id: 'nl-depth-hedging', u: 30, level: 'C1', title: 'Hedging and hearsay', summary: 'Waarschijnlijk (probably), blijkbaar (apparently); Hij schijnt rijk te zijn (he is said to be rich); De kerk zou duizend jaar oud zijn (the church is said to be a thousand years old).',
        body: ['**Probability**: *zeker* (surely), *waarschijnlijk / vermoedelijk* (probably), *misschien* (perhaps), *nauwelijks* (hardly).', '**Seeming**: *het lijkt erop dat …*, *blijkbaar* (apparently).', '**Hearsay**: *schijnen te* + infinitive (*Hij schijnt rijk te zijn*) and *zou* + infinitive, as in news reports: *De kerk zou duizend jaar oud zijn*.'],
        examples: [['Het lijkt erop dat de vergadering wordt uitgesteld.', 'It looks as though the meeting is being postponed.'], ['Hij schijnt rijk te zijn.', 'He is said to be rich.'], ['De kerk zou duizend jaar oud zijn.', 'The church is said to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['waarschijnlijk', 'vermoedelijk'] }, { p: 'He is said to be rich: Hij ___ rijk te zijn.', a: ['schijnt'] }] },
      { id: 'nl-depth-disagree', u: 31, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Het is weliswaar duur, maar het loont (admittedly it’s expensive, but it pays off); Ik ben het niet helemaal met je eens (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *weliswaar …, maar …*, *Daar zit wat in, maar …* (there’s something in that, but …).', '**Disagree politely**: *Ik ben het niet helemaal met je / u eens*, *Ik zie het iets anders*.', '**Steer the discussion**: *Laten we teruggaan naar de kern van de zaak* (let’s get back to the heart of the matter).'],
        examples: [['Het is weliswaar duur, maar het loont.', 'Admittedly it’s expensive, but it pays off.'], ['Ik ben het niet helemaal met u eens.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly: ___', a: ['weliswaar'] }, { p: 'I don’t agree: Ik ben het niet met je ___', a: ['eens'] }] },
    ],
    texts: [
      { title: 'Afstandsonderwijs: een mening', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Enerzijds heeft afstandsonderwijs leerlingen op het platteland nieuwe mogelijkheden gegeven, anderzijds heeft niet elk huis goed internet.', 'On the one hand, distance learning has given pupils in the countryside new opportunities; on the other, not every home has good internet.'], ['Hoewel je veel kunt leren van video’s, kan niets een leraar vervangen.', 'Although you can learn a lot from videos, nothing can replace a teacher.'], ['Kortom: naar mijn mening is het het beste om beide te combineren.', 'In short: in my opinion it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
