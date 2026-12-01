import { V } from './_make.js';

// Croatian B2 → C1 depth: connectors, argument structure, hedging and hearsay (navodno), polite disagreement, with a
// C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_HR = {
  hr: {
    units: [
      { n: 25, level: 'B2', title: 'Iako, unatoč, da bih: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use iako and unatoč + dative', 'Use da / kako bi for purpose', 'Use zato, naprotiv, osim toga'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use s jedne strane … s druge strane', 'Use po mom mišljenju, dakle, ukratko'] },
      { n: 27, level: 'C1', title: 'Vjerojatno, navodno, čini se: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use vjerojatno, valjda', 'Use navodno, čini se da and smatra se da'] },
      { n: 28, level: 'C1', title: 'Doduše … ali: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with doduše … ali', 'Disagree with ne slažem se posve'] },
    ],
    vocab: [
      V('unatoč', 'despite (+ dative)', 'prep', 'academic', 25), V('naprotiv', 'on the contrary', 'adv', 'academic', 25), V('osim toga', 'besides; moreover', 'phrase', 'academic', 25),
      V('s jedne strane', 'on the one hand', 'phrase', 'academic', 26), V('s druge strane', 'on the other hand', 'phrase', 'academic', 26), V('po mom mišljenju', 'in my opinion', 'phrase', 'academic', 26), V('ukratko', 'in short', 'adv', 'academic', 26),
      V('vjerojatno', 'probably', 'adv', 'academic', 27), V('navodno', 'reportedly; allegedly', 'adv', 'academic', 27), V('smatra se', 'it is considered', 'phrase', 'academic', 27),
      V('slagati se', 'to agree', 'v', 'academic', 28), V('prigovor', 'objection', 'n', 'academic', 28),
    ],
    grammar: [
      { id: 'hr-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Iako je padala kiša, išli smo u šetnju (although it rained, we went for a walk); Unatoč kiši utakmica je održana (despite the rain the match was held).',
        body: ['**Although**: *iako / premda*; **despite**: *unatoč* + dative (*unatoč kiši*).', '**Purpose**: *da* + present (*Ustajem rano da ne zakasnim*) or *kako bi* + conditional (*kako ne bih zakasnio*).', '**Linking**: *zato* (that is why), *naprotiv* (on the contrary), *osim toga* (moreover).'],
        examples: [['Iako je padala kiša, išli smo u šetnju.', 'Although it was raining, we went for a walk.'], ['Unatoč kiši utakmica je održana.', 'Despite the rain, the match was held.'], ['Ustajem rano da ne zakasnim.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['iako', 'premda'] }, { p: 'despite the rain: unatoč ___', a: ['kiši'] }],
        mistakes: [{ wrong: 'Unatoč kiša utakmica je održana.', right: 'Unatoč kiši utakmica je održana.', why: 'Unatoč takes the dative: kiši.' }] },
      { id: 'hr-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'Prvo, drugo; s jedne strane … s druge strane; po mom mišljenju; dakle; ukratko.',
        body: ['**Ordering**: *prvo, drugo, osim toga, na kraju* (finally).', '**Balancing**: *s jedne strane …, s druge strane …*.', '**Positioning**: *po mom mišljenju* (in my opinion), *na primjer*, *dakle* (so), *ukratko* (in short).'],
        examples: [['S jedne strane veliki grad nudi posao, s druge strane život je ondje skup.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Po mom mišljenju obrazovanje je najvažnije.', 'In my opinion, education matters most.']],
        drills: [{ p: 'in short: ___', a: ['ukratko'] }, { p: 'on the other hand: s ___ strane', a: ['druge'] }] },
      { id: 'hr-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'Vjerojatno (probably), valjda (I suppose); Navodno je vrlo bogat (he is reportedly very rich); Čini se da … (it seems that …).',
        body: ['**Probability**: *sigurno* (surely), *vjerojatno* (probably), *valjda* (I suppose), *možda* (perhaps).', '**Hearsay**: *navodno* (reportedly, allegedly), common in news.', '**Formal distance**: *čini se da …*, *smatra se da …* (it is considered that).'],
        examples: [['Čini se da će sastanak biti odgođen.', 'It seems the meeting will be postponed.'], ['Navodno je vrlo bogat.', 'He is reportedly very rich.'], ['Smatra se da je ova crkva stara tisuću godina.', 'This church is considered to be a thousand years old.']],
        drills: [{ p: 'reportedly: ___', a: ['navodno'] }, { p: 'it seems that: čini se ___', a: ['da'] }] },
      { id: 'hr-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Doduše, skupo je, ali isplati se (admittedly it’s expensive, but it pays off); Ne slažem se posve s vama (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Doduše …, ali …*, *Imate pravo, međutim …*.', '**Disagree politely**: *Ne slažem se posve s vama*, *Ja to vidim malo drukčije*.', '**Steer the discussion**: *Vratimo se na temu* (let’s get back to the topic).'],
        examples: [['Doduše, skupo je, ali isplati se.', 'Admittedly it’s expensive, but it pays off.'], ['Ne slažem se posve s vama.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly: ___', a: ['doduše'] }, { p: 'I don’t agree: Ne ___ se', a: ['slažem'] }] },
    ],
    texts: [
      { title: 'Nastava na daljinu: mišljenje', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['S jedne strane nastava na daljinu dala je učenicima na selu nove mogućnosti, s druge strane nema svaki dom dobar internet.', 'On the one hand, distance teaching gave pupils in villages new opportunities; on the other, not every home has good internet.'], ['Iako se iz videa može mnogo naučiti, učitelja ništa ne može zamijeniti.', 'Although much can be learned from videos, nothing can replace a teacher.'], ['Po mom mišljenju, dakle, najbolje je kombinirati oboje.', 'In my opinion, then, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
