import { depthBlock } from './_depth.js';

// Maltese B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MT = depthBlock('mt', 21, {
  conn: { label: 'Għalkemm, minkejja, biex', can: ['Use għalkemm and minkejja', 'Use biex for purpose', 'Use għalhekk, għall-kuntrarju, barra minn hekk'],
    words: [ ['minkejja', 'despite', 'prep'],],
    summary: 'Għalkemm kienet ix-xita, ħrigna nimxu (although it was raining, we went for a walk); Minkejja x-xita, il-logħba saret (despite the rain the match took place).',
    body: ['**Although**: *għalkemm* + clause; **despite**: *minkejja* + noun.', '**Purpose**: *biex* + imperfect: *Inqum kmieni biex ma nasalx tard*.', '**Linking**: *għalhekk* (that is why), *għall-kuntrarju* (on the contrary), *barra minn hekk* (moreover).'],
    ex: [['Għalkemm kienet ix-xita, ħrigna nimxu.', 'Although it was raining, we went for a walk.'], ['Minkejja x-xita, il-logħba saret.', 'Despite the rain, the match took place.'], ['Inqum kmieni biex ma nasalx tard.', 'I get up early so as not to arrive late.']],
    drills: [['although: ___', ['għalkemm']], ['so that: ___', ['biex']]] },
  arg: { can: ['Use minn naħa … min-naħa l-oħra', 'Use fil-fehma tiegħi, fil-qosor'],
    words: [['minn naħa', 'on the one hand', 'phrase'], ['min-naħa l-oħra', 'on the other hand', 'phrase'], ['fil-fehma tiegħi', 'in my opinion', 'phrase'], ['fil-qosor', 'in short', 'phrase']],
    summary: 'L-ewwel nett; minn naħa … min-naħa l-oħra; fil-fehma tiegħi; għalhekk; fil-qosor.',
    body: ['**Ordering**: *l-ewwel nett, it-tieni, barra minn hekk, fl-aħħar* (finally).', '**Balancing**: *minn naħa …, min-naħa l-oħra …*.', '**Positioning**: *fil-fehma tiegħi* (in my opinion), *pereżempju*, *għalhekk* (therefore), *fil-qosor* (in short).'],
    ex: [['Minn naħa, il-belt il-kbira toffri x-xogħol; min-naħa l-oħra, il-ħajja hemm għalja.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Fil-fehma tiegħi, l-edukazzjoni hija l-iktar importanti.', 'In my opinion, education matters most.']],
    drills: [['in short: fil-___', ['qosor']], ['first of all: l-ewwel ___', ['nett']]] },
  hedge: { label: 'Probabbilment, forsi, jidher li', can: ['Use probabbilment, forsi', 'Use jidher li and jingħad li'],
    words: [['probabbilment', 'probably', 'adv'], ['forsi', 'perhaps', 'adv'], ['jidher li', 'it seems that', 'phrase'], ['jingħad li', 'it is said that', 'phrase']],
    summary: 'Probabbilment (probably), forsi (perhaps); Jidher li … (it seems that …); Jingħad li … (it is said that …).',
    body: ['**Probability**: *żgur* (surely), *probabbilment* (probably), *forsi* (perhaps).', '**Seeming**: *jidher li …*.', '**Hearsay and distance**: *jingħad li …*, *skont ma jgħidu* (from what they say).'],
    ex: [['Jidher li l-laqgħa se tiġi posposta.', 'It seems the meeting will be postponed.'], ['Jingħad li din il-knisja għandha elf sena.', 'This church is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['forsi']], ['it seems that: ___ li', ['jidher']]] },
  dis: { label: 'Veru li … imma', can: ['Concede with veru li … imma', 'Disagree with ma naqbilx għal kollox'],
    words: [['naqbel', 'I agree', 'v'], ['oġġezzjoni', 'objection', 'n']],
    summary: 'Veru li hija għalja, imma tiswa (it’s true it’s expensive, but it’s worth it); Ma naqbilx għal kollox miegħek (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Veru li …, imma …*, *Għandek raġun, iżda …*.', '**Disagree politely**: *Ma naqbilx għal kollox*, *Jien narah ftit differenti*.', '**Steer the discussion**: *Ejja nerġgħu lura għas-suġġett* (let’s get back to the subject).'],
    ex: [['Veru li hija għalja, imma tiswa.', 'It’s true it’s expensive, but it’s worth it.'], ['Ma naqbilx għal kollox miegħek.', 'I don’t entirely agree with you.']],
    drills: [['I agree: ___', ['naqbel']], ['but: ___', ['imma', 'iżda']]] },
  text: { title: 'It-tagħlim mill-bogħod: opinjoni', paras: [
    ['Minn naħa, it-tagħlim mill-bogħod ta opportunitajiet ġodda lill-istudenti fl-irħula; min-naħa l-oħra, mhux kull dar għandha internet tajjeb.', 'On the one hand, distance learning gave new opportunities to students in the villages; on the other, not every home has good internet.'],
    ['Għalkemm wieħed jista’ jitgħallem ħafna mill-vidjows, xejn ma jieħu post l-għalliem.', 'Although one can learn a lot from videos, nothing takes the teacher’s place.'],
    ['Għalhekk, fil-fehma tiegħi, l-aħjar ħaġa hi li ngħaqqdu t-tnejn.', 'Therefore, in my opinion, the best thing is to combine the two.']] },
});
