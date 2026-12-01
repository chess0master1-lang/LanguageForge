import { depthBlock } from './_depth.js';

// Norwegian Nynorsk B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_NNO = depthBlock('nno', 14, {
  conn: { label: 'Sjølv om, trass i, for å', can: ['Use sjølv om and trass i', 'Use for å for purpose', 'Use difor, derimot, dessutan'],
    words: [ ['trass i', 'despite', 'prep'],],
    summary: 'Sjølv om det regna, gjekk vi ut (even though it rained, we went out); Trass i regnet vart kampen spela (despite the rain the match was played).',
    body: ['**Even though**: *sjølv om*; **despite**: *trass i* + noun. After a fronted clause the verb comes next: *Sjølv om det regna, **gjekk** vi ut*.', '**Purpose**: *for å* + infinitive: *Eg står opp tidleg for ikkje å kome for seint*.', '**Linking**: *difor* (that is why), *derimot* (on the other hand), *dessutan* (moreover).'],
    ex: [['Sjølv om det regna, gjekk vi ut.', 'Even though it was raining, we went out.'], ['Trass i regnet vart kampen spela.', 'Despite the rain, the match was played.'], ['Eg står opp tidleg for ikkje å kome for seint.', 'I get up early so as not to be late.']],
    drills: [['even though: ___ om', ['sjølv']], ['despite: trass ___', ['i']]],
    mistake: ['Sjølv om det regna, vi gjekk ut.', 'Sjølv om det regna, gjekk vi ut.', 'After a fronted clause the verb comes second, before the subject.'] },
  arg: { can: ['Use på den eine sida … på den andre sida', 'Use etter mi meining, altså, kort sagt'],
    words: [['på den eine sida', 'on the one hand', 'phrase'], ['på den andre sida', 'on the other hand', 'phrase'], ['etter mi meining', 'in my opinion', 'phrase'], ['kort sagt', 'in short', 'phrase']],
    summary: 'For det første, for det andre; på den eine sida … på den andre sida; etter mi meining; altså; kort sagt.',
    body: ['**Ordering**: *for det første, for det andre, dessutan, til slutt* (finally).', '**Balancing**: *på den eine sida …, på den andre sida …*.', '**Positioning**: *etter mi meining* (in my opinion), *til dømes* (for example), *altså* (so), *kort sagt* (in short).'],
    ex: [['På den eine sida gjev storbyen arbeid, på den andre sida er det dyrt å bu der.', 'On the one hand the big city gives work; on the other, it is expensive to live there.'], ['Etter mi meining er utdanning viktigast.', 'In my opinion, education matters most.']],
    drills: [['for example: til ___', ['dømes']], ['in my opinion: etter mi ___', ['meining']]] },
  hedge: { label: 'Truleg, visstnok, det verkar', can: ['Use truleg, kanskje', 'Use visstnok and det verkar som om'],
    words: [['truleg', 'probably', 'adv'], ['visstnok', 'reportedly; supposedly', 'adv'], ['det verkar som om', 'it seems as if', 'phrase']],
    summary: 'Truleg (probably), kanskje (perhaps), visstnok (reportedly); Det verkar som om … (it seems as if …).',
    body: ['**Probability**: *sikkert* (surely), *truleg* (probably), *kanskje* (perhaps), *neppe* (hardly).', '**Seeming**: *det verkar som om …*.', '**Hearsay and distance**: *visstnok* (reportedly), *vert rekna som* (is regarded as).'],
    ex: [['Det verkar som om møtet vert utsett.', 'It seems the meeting is being postponed.'], ['Han er visstnok svært rik.', 'He is reportedly very rich.']],
    drills: [['probably: ___', ['truleg']], ['reportedly: ___', ['visstnok']]] },
  dis: { label: 'Rett nok … men', can: ['Concede with rett nok … men', 'Disagree with eg er ikkje heilt einig'],
    words: [['rett nok', 'admittedly', 'phrase'], ['einig', 'in agreement', 'adj'], ['innvending', 'objection', 'n']],
    summary: 'Rett nok er det dyrt, men det løner seg (admittedly it’s expensive, but it pays off); Eg er ikkje heilt einig (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Rett nok …, men …*, *Det er noko i det, men …*.', '**Disagree politely**: *Eg er ikkje heilt einig*, *Eg ser det litt annleis*.', '**Steer the discussion**: *Lat oss gå attende til hovudspørsmålet*.'],
    ex: [['Rett nok er det dyrt, men det løner seg.', 'Admittedly it’s expensive, but it pays off.'], ['Eg er ikkje heilt einig med deg.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['einig']], ['admittedly: rett ___', ['nok']]] },
  text: { title: 'Fjernundervisning: ei meining', paras: [
    ['På den eine sida har fjernundervisning gjeve elevar i distrikta nye moglegheiter, på den andre sida har ikkje alle heimar godt internett.', 'On the one hand, distance teaching has given pupils in rural areas new opportunities; on the other, not every home has good internet.'],
    ['Sjølv om ein kan lære mykje av videoar, kan ingenting erstatte ein lærar.', 'Even though one can learn a lot from videos, nothing can replace a teacher.'],
    ['Etter mi meining er det altså best å kombinere begge delar.', 'In my opinion, then, it is best to combine both.']] },
});
