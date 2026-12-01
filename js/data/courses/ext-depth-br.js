import { depthBlock } from './_depth.js';

// Breton B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_BR = depthBlock('br', 27, {
  conn: { label: 'Daoust ma, evit, neuze', can: ['Use daoust ma and daoust da', 'Use evit + infinitive / evit ma for purpose', 'Use neuze, er c’hontrol, ouzhpenn-se'],
    words: [ ['daoust da', 'despite', 'prep'], ['er c’hontrol', 'on the contrary', 'phrase'],],
    summary: 'Daoust ma oa glav, ez eomp da vale (although it was raining, we went for a walk); Daoust d’ar glav e voe c’hoariet ar match (despite the rain the match was played).',
    body: ['**Although**: *daoust ma* + clause; **despite**: *daoust da* + noun (*daoust d’ar glav*).', '**Purpose**: *evit* + infinitive or *evit ma* + clause: *Sevel a ran abred evit na vefen ket diwezhat*.', '**Linking**: *neuze* (so), *er c’hontrol* (on the contrary), *ouzhpenn-se* (moreover).'],
    ex: [['Daoust ma oa glav, ez eomp da vale.', 'Although it was raining, we went for a walk.'], ['Daoust d’ar glav e voe c’hoariet ar match.', 'Despite the rain, the match was played.'], ['Sevel a ran abred evit na vefen ket diwezhat.', 'I get up early so as not to be late.']],
    drills: [['although: daoust ___', ['ma']], ['moreover: ___', ['ouzhpenn-se']]] },
  arg: { can: ['Use en un tu … en tu all', 'Use d’am soñj, en ur ger'],
    words: [['en un tu', 'on the one hand', 'phrase'], ['en tu all', 'on the other hand', 'phrase'], ['d’am soñj', 'in my opinion', 'phrase'], ['en ur ger', 'in a word; in short', 'phrase']],
    summary: 'Da gentañ; en un tu … en tu all; d’am soñj; neuze; en ur ger.',
    body: ['**Ordering**: *da gentañ, d’an eil, ouzhpenn-se, a-benn ar fin* (finally).', '**Balancing**: *en un tu …, en tu all …*.', '**Positioning**: *d’am soñj* (in my opinion), *da skouer*, *neuze* (so), *en ur ger* (in a word).'],
    ex: [['En un tu, ar gêr vras a ginnig labour; en tu all, ker eo ar vuhez eno.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['D’am soñj, an deskadurezh eo an dra bouezusañ.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: d’am ___', ['soñj', 'sonj']], ['for example: da ___', ['skouer']]] },
  hedge: { label: 'Marteze, moarvat, war a seblant', can: ['Use marteze and moarvat', 'Use war a seblant and lavaret e vez'],
    words: [['marteze', 'perhaps', 'adv'], ['moarvat', 'probably; no doubt', 'adv'], ['war a seblant', 'apparently', 'phrase']],
    summary: 'Marteze (perhaps), moarvat (probably); War a seblant … (apparently …); Lavaret e vez … (it is said …).',
    body: ['**Probability**: *sur* (surely), *moarvat* (probably, no doubt), *marteze* (perhaps).', '**Seeming**: *war a seblant …*, *hevelep* (it seems).', '**Hearsay**: *lavaret e vez …* (it is said).'],
    ex: [['War a seblant e vo daleet an emvod.', 'Apparently the meeting will be postponed.'], ['Lavaret e vez eo mil vloaz an iliz-mañ.', 'It is said that this church is a thousand years old.']],
    drills: [['perhaps: ___', ['marteze']], ['probably: ___', ['moarvat']]] },
  dis: { label: 'Gwir eo … met', can: ['Concede with gwir eo … met', 'Disagree with n’on ket a-du penn-da-benn'],
    words: [['a-du', 'in agreement', 'adj']],
    summary: 'Gwir eo, ker eo, met talvoudus eo (true, it’s expensive, but it’s worthwhile); N’on ket a-du penn-da-benn (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Gwir eo …, met …*.', '**Disagree politely**: *N’on ket a-du penn-da-benn*, *Gwelet a ran an traoù un tammig disheñvel*.', '**Steer the discussion**: *Distroomp d’an danvez* (let’s get back to the subject).'],
    ex: [['Gwir eo, ker eo, met talvoudus eo.', 'True, it’s expensive, but it’s worthwhile.'], ['N’on ket a-du penn-da-benn ganit.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['a-du']], ['but: ___', ['met']]] },
  text: { title: 'Ar c’helenn a-bell: ur soñj', paras: [
    ['En un tu, ar c’helenn a-bell en deus roet tro d’ar skolidi war ar maez da zeskiñ; en tu all, n’eo ket mat ar c’hennask e pep ti.', 'On the one hand, distance teaching gave pupils in the countryside a chance to learn; on the other, the connection is not good in every house.'],
    ['Daoust ma c’haller deskiñ kalz diwar ar videoioù, netra ne erlerc’h ur c’helenner.', 'Although one can learn a lot from videos, nothing replaces a teacher.'],
    ['Neuze, d’am soñj, ar gwellañ eo kenaozañ an daou.', 'So, in my opinion, the best is to combine the two.']] },
});
