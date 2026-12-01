import { depthBlock } from './_depth.js';

// Latin B2 → C1 depth (connectors, argument and rhetoric, hedging with dicitur / videtur, disagreement) with a C1
// prose passage. Original examples authored for LanguageForge; awaiting expert review.
export const EXT_DEPTH_LAT = depthBlock('lat', 21, {
  conn: { label: 'Quamquam, etsi, ut / ne', can: ['Use quamquam (indicative) and quamvis (subjunctive)', 'Use ut / ne + subjunctive for purpose', 'Use itaque, contra, praeterea'],
    words: [ ['quamvis', 'however much; although (+ subjunctive)', 'conj'], ['etsi', 'even if; although', 'conj'],],
    summary: 'Quamquam pluebat, ambulatum ivimus (although it was raining, we went for a walk); Mane surgo ne sero adveniam (I get up early so as not to arrive late).',
    body: ['**Although**: *quamquam* + indicative states a fact; *quamvis* + subjunctive concedes a possibility; *etsi* (even if).', '**Purpose**: *ut* + subjunctive, negative *ne*: *Mane surgo ne sero adveniam*.', '**Linking**: *itaque / igitur* (therefore), *contra* (on the contrary), *praeterea* (moreover), *tamen* (nevertheless).'],
    ex: [['Quamquam pluebat, ambulatum ivimus.', 'Although it was raining, we went for a walk.'], ['Etsi pluebat, ludus tamen actus est.', 'Even though it was raining, the game was nevertheless held.'], ['Mane surgo ne sero adveniam.', 'I get up early so as not to arrive late.']],
    drills: [['so that … not: ___ + subjunctive', ['ne']], ['moreover: ___', ['praeterea']]],
    mistake: ['Mane surgo ut non sero adveniam.', 'Mane surgo ne sero adveniam.', 'Negative purpose clauses use ne, not ut non.'] },
  arg: { can: ['Use primum … deinde … postremo', 'Use ex una parte … ex altera, mea sententia, ut breviter dicam'],
    words: [['ex una parte', 'on the one hand', 'phrase'], ['ex altera parte', 'on the other hand', 'phrase'], ['mea sententia', 'in my opinion', 'phrase'], ['ut breviter dicam', 'to put it briefly', 'phrase']],
    summary: 'Primum … deinde … postremo; ex una parte … ex altera parte; mea sententia; itaque; ut breviter dicam.',
    body: ['**Ordering**: *primum, deinde, praeterea, postremo* (finally).', '**Balancing**: *ex una parte …, ex altera parte …*; also *cum … tum …* (both … and especially).', '**Positioning**: *mea sententia* (in my opinion), *exempli gratia*, *itaque* (therefore), *ut breviter dicam* (to put it briefly).'],
    ex: [['Ex una parte urbs magna opus praebet, ex altera parte vita ibi cara est.', 'On the one hand a great city offers work; on the other, life there is expensive.'], ['Mea sententia eruditio maximi momenti est.', 'In my opinion, learning is of the greatest importance.']],
    drills: [['in my opinion: mea ___', ['sententia']], ['finally: ___', ['postremo']]] },
  hedge: { label: 'Fortasse, ut videtur, dicitur', can: ['Use fortasse and haud scio an', 'Use dicitur / videtur + infinitive (personal construction)'],
    words: [['fortasse', 'perhaps', 'adv'], ['ut videtur', 'as it seems', 'phrase'], ['dicitur', 'is said (to)', 'v'], ['fertur', 'is reported (to)', 'v']],
    summary: 'Fortasse (perhaps); haud scio an (I rather think); Templum mille annos natum esse dicitur (the temple is said to be a thousand years old).',
    body: ['**Probability**: *certe* (surely), *fortasse* (perhaps), *haud scio an* (“I don’t know whether not” = I rather think).', '**Seeming**: *videtur* + infinitive, personal: *Dives esse videtur* (he seems to be rich); *ut videtur* (as it seems).', '**Hearsay**: *dicitur / fertur* + infinitive, personal: *Templum hoc mille annos natum esse dicitur*.'],
    ex: [['Templum hoc mille annos natum esse dicitur.', 'This temple is said to be a thousand years old.'], ['Dives esse videtur.', 'He seems to be rich.']],
    drills: [['perhaps: ___', ['fortasse', 'forsitan']], ['is said to be: esse ___', ['dicitur', 'fertur']]] },
  dis: { label: 'Concedo … sed', can: ['Concede with concedo quidem … sed', 'Disagree with tibi non omnino assentior'],
    words: [['concedo', 'I grant; I concede', 'v'], ['assentior', 'I agree', 'v']],
    summary: 'Concedo quidem rem caram esse, sed operae pretium est (I grant it is expensive, but it is worth the effort); Tibi non omnino assentior (I do not entirely agree with you).',
    body: ['**Concede, then counter**: *Concedo quidem …, sed …*; *Sit ita sane, tamen …* (granted, yet …).', '**Disagree politely**: *Tibi non omnino assentior*, *Aliter sentio* (I think otherwise).', '**Steer the discussion**: *Sed ad rem redeamus* (but let us return to the matter).'],
    ex: [['Concedo quidem rem caram esse, sed operae pretium est.', 'I grant that it is expensive, but it is worth the effort.'], ['Tibi non omnino assentior.', 'I do not entirely agree with you.']],
    drills: [['I agree: ___', ['assentior']], ['let us return to the matter: ad rem ___', ['redeamus']]] },
  text: { title: 'De doctrina per rete: sententia', paras: [
    ['Ex una parte doctrina per rete discipulis rusticis novas occasiones dedit; ex altera parte non omnis domus bono conexu utitur.', 'On the one hand, learning through the network gave country pupils new opportunities; on the other, not every home has a good connection.'],
    ['Quamquam ex pelliculis multa disci possunt, nihil tamen magistrum supplet.', 'Although much can be learned from videos, nothing replaces a teacher.'],
    ['Itaque mea sententia optimum est utrumque coniungere.', 'Therefore, in my opinion, it is best to combine both.']] },
});
