import { V } from './_make.js';

// Serbian B2 → C1 depth (Latin script, Cyrillic in notes): connectors, argument structure, hedging and hearsay
// (navodno), polite disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting
// native-speaker review.
export const EXT_DEPTH_SR = {
  sr: {
    units: [
      { n: 25, level: 'B2', title: 'Iako, uprkos, da bih: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use iako and uprkos + dative', 'Use da / da bi for purpose', 'Use zato, naprotiv, osim toga'] },
      { n: 26, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use s jedne strane … s druge strane', 'Use po mom mišljenju, dakle, ukratko'] },
      { n: 27, level: 'C1', title: 'Verovatno, navodno, čini se: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use verovatno, valjda', 'Use navodno, čini se da and smatra se da'] },
      { n: 28, level: 'C1', title: 'Doduše … ali: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with doduše … ali', 'Disagree with ne slažem se potpuno'] },
    ],
    vocab: [
      V('uprkos', 'despite (+ dative)', 'prep', 'academic', 25, { note: 'упркос' }), V('naprotiv', 'on the contrary', 'adv', 'academic', 25, { note: 'напротив' }), V('osim toga', 'besides; moreover', 'phrase', 'academic', 25, { note: 'осим тога' }),
      V('s jedne strane', 'on the one hand', 'phrase', 'academic', 26, { note: 'с једне стране' }), V('s druge strane', 'on the other hand', 'phrase', 'academic', 26, { note: 'с друге стране' }), V('po mom mišljenju', 'in my opinion', 'phrase', 'academic', 26, { note: 'по мом мишљењу' }), V('ukratko', 'in short', 'adv', 'academic', 26, { note: 'укратко' }),
      V('verovatno', 'probably', 'adv', 'academic', 27, { note: 'вероватно' }), V('navodno', 'reportedly; allegedly', 'adv', 'academic', 27, { note: 'наводно' }), V('smatra se', 'it is considered', 'phrase', 'academic', 27, { note: 'сматра се' }),
      V('slagati se', 'to agree', 'v', 'academic', 28, { note: 'слагати се' }), V('prigovor', 'objection', 'n', 'academic', 28, { note: 'приговор' }),
    ],
    grammar: [
      { id: 'sr-depth-connectors', u: 25, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Iako je padala kiša, išli smo u šetnju (although it rained, we went for a walk); Uprkos kiši, utakmica je održana (despite the rain the match was held).',
        body: ['**Although**: *iako / mada*; **despite**: *uprkos* + dative (*uprkos kiši*).', '**Purpose**: *da* + present or *da bi* + conditional: *Ustajem rano da ne bih zakasnio*.', '**Linking**: *zato* (that is why), *naprotiv* (on the contrary), *osim toga* (moreover). In Cyrillic: *иако, упркос, зато*.'],
        examples: [['Iako je padala kiša, išli smo u šetnju.', 'Although it was raining, we went for a walk.'], ['Uprkos kiši, utakmica je održana.', 'Despite the rain, the match was held.'], ['Ustajem rano da ne bih zakasnio.', 'I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['iako', 'mada', 'иако'] }, { p: 'despite the rain: uprkos ___', a: ['kiši', 'киши'] }],
        mistakes: [{ wrong: 'Uprkos kiša, utakmica je održana.', right: 'Uprkos kiši, utakmica je održana.', why: 'Uprkos takes the dative: kiši.' }] },
      { id: 'sr-depth-argument', u: 26, level: 'C1', title: 'Structuring an argument', summary: 'Prvo, drugo; s jedne strane … s druge strane; po mom mišljenju; dakle; ukratko.',
        body: ['**Ordering**: *prvo, drugo, osim toga, na kraju* (finally).', '**Balancing**: *s jedne strane …, s druge strane …*.', '**Positioning**: *po mom mišljenju* (in my opinion), *na primer*, *dakle* (so), *ukratko* (in short).'],
        examples: [['S jedne strane veliki grad nudi posao, s druge strane život je tamo skup.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Po mom mišljenju obrazovanje je najvažnije.', 'In my opinion, education matters most.']],
        drills: [{ p: 'in short: ___', a: ['ukratko', 'укратко'] }, { p: 'on the other hand: s ___ strane', a: ['druge', 'друге'] }] },
      { id: 'sr-depth-hedging', u: 27, level: 'C1', title: 'Hedging and hearsay', summary: 'Verovatno (probably), valjda (I suppose); Navodno je veoma bogat (he is reportedly very rich); Čini se da … (it seems that …).',
        body: ['**Probability**: *sigurno* (surely), *verovatno* (probably), *valjda* (I suppose), *možda* (perhaps).', '**Hearsay**: *navodno* (reportedly, allegedly), common in news.', '**Formal distance**: *čini se da …*, *smatra se da …* (it is considered that).'],
        examples: [['Čini se da će sastanak biti odložen.', 'It seems the meeting will be postponed.'], ['Navodno je veoma bogat.', 'He is reportedly very rich.'], ['Smatra se da je ova crkva stara hiljadu godina.', 'This church is considered to be a thousand years old.']],
        drills: [{ p: 'reportedly: ___', a: ['navodno', 'наводно'] }, { p: 'probably: ___', a: ['verovatno', 'вероватно'] }] },
      { id: 'sr-depth-disagree', u: 28, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Doduše, skupo je, ali isplati se (admittedly it’s expensive, but it pays off); Ne slažem se potpuno s vama (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Doduše …, ali …*, *Imate pravo, međutim …*.', '**Disagree politely**: *Ne slažem se potpuno s vama*, *Ja to vidim malo drugačije*.', '**Steer the discussion**: *Vratimo se na temu* (let’s get back to the topic).'],
        examples: [['Doduše, skupo je, ali isplati se.', 'Admittedly it’s expensive, but it pays off.'], ['Ne slažem se potpuno s vama.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'admittedly: ___', a: ['doduše', 'додуше'] }, { p: 'I don’t agree: Ne ___ se', a: ['slažem', 'слажем'] }] },
    ],
    texts: [
      { title: 'Nastava na daljinu: mišljenje', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['S jedne strane, nastava na daljinu dala je učenicima na selu nove mogućnosti, s druge strane, nema svaka kuća dobar internet.', 'On the one hand, distance teaching gave village pupils new opportunities; on the other, not every house has good internet.'], ['Iako se iz video-snimaka može mnogo naučiti, učitelja ništa ne može zameniti.', 'Although much can be learned from videos, nothing can replace a teacher.'], ['Po mom mišljenju, dakle, najbolje je kombinovati oboje.', 'In my opinion, then, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
