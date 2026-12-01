import { depthBlock } from './_depth.js';

// Paraguayan Guarani B2 → C1 depth (connectors, argument, hedging with the reportative ndaje, disagreement) with a C1
// opinion text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_GN = depthBlock('gn', 30, {
  conn: { label: '-ramo jepe, haguã, upévare', can: ['Use -ramo jepe for “even though”', 'Use haguã for purpose', 'Use upévare, ha katu, avei'],
    words: [ ['haguã', 'in order to; so that', 'postp'],],
    summary: 'Okýramo jepe, roho roguata (even though it rained, we went walking); Apu’ã pya’e aguahẽ porã haguã (I get up early so as to arrive on time).',
    body: ['**Even though**: verb + *-ramo jepe*: *okýramo jepe* (even though it rains).', '**Purpose**: verb + *haguã*: *aguahẽ porã haguã* (to arrive on time).', '**Linking**: *upévare* (that is why), *ha katu* (but), *avei* (also).'],
    ex: [['Okýramo jepe, roho roguata.', 'Even though it rained, we went walking.'], ['Apu’ã pya’e aguahẽ porã haguã.', 'I get up early so as to arrive on time.']],
    drills: [['that is why: ___', ['upévare', 'upevare']], ['in order to: ___', ['haguã', 'hagua']]] },
  arg: { can: ['Present two sides with peteĩ hendápe … ambue hendápe', 'Use che aimo’ãme and mbykyhápe'],
    words: [['che aimo’ãme', 'in my opinion', 'phrase'], ['mbykyhápe', 'in short', 'adv']],
    summary: 'Peteĩha, mokõiha; peteĩ hendápe … ambue hendápe; che aimo’ãme; upévare; mbykyhápe.',
    body: ['**Ordering**: *peteĩha* (first), *mokõiha* (second), *avei* (also), *ipahápe* (finally).', '**Balancing**: *peteĩ hendápe …, ambue hendápe …* (on one side …, on the other …).', '**Positioning**: *che aimo’ãme* (in my opinion), *upévare* (that is why), *mbykyhápe* (in short).'],
    ex: [['Peteĩ hendápe táva guasúpe oĩ tembiapo; ambue hendápe upépe tekove hepy.', 'On the one hand there is work in the big city; on the other, life there is expensive.'], ['Che aimo’ãme, tekombo’e iñimportantevéva.', 'In my opinion, education is the most important.']],
    drills: [['in short: ___', ['mbykyhápe', 'mbykyhape']], ['finally: ___', ['ipahápe', 'ipahape']]] },
  hedge: { label: 'Ikatu, ha’ete, ndaje', can: ['Use ikatu (maybe) and ha’ete (it seems)', 'Report hearsay with ndaje'],
    words: [['ikatu', 'maybe; it is possible', 'adv'], ['ha’ete', 'it seems; it looks like', 'v'], ['ndaje', 'reportedly (hearsay particle)', 'part']],
    summary: 'Ikatu (maybe); Ha’ete … (it seems …); … ndaje (reportedly).',
    body: ['**Probability**: *añetehápe* (truly), *ikatu* (maybe).', '**Seeming**: *ha’ete …* (it looks like).', '**Hearsay**: the particle *ndaje* marks what others say: *Ko tupao oguereko ndaje su ary*.'],
    ex: [['Ha’ete ojeipe’áta pe aty.', 'It seems the meeting will be called off.'], ['Ko tupao oguereko ndaje su ary.', 'This church is reportedly a thousand years old.']],
    drills: [['reportedly (particle): ___', ['ndaje']], ['maybe: ___', ['ikatu']]] },
  dis: { label: 'Añete … ha katu', can: ['Concede with añete … ha katu', 'Disagree with che ndaipenséi upéicha'],
    words: [['añete', 'true; truly', 'adj']],
    summary: 'Añete hepy, ha katu ovale (true, it’s expensive, but it’s worth it); Che ndaipenséi upéicha (I don’t think so).',
    body: ['**Concede, then counter**: *Añete …, ha katu …*.', '**Disagree politely**: *Che ndaipenséi upéicha* (I don’t think so; with a Spanish-origin verb, common in jopara).', '**Steer the discussion**: *Jajevy ñe’ẽmbyrãme* (let’s go back to the topic).'],
    ex: [['Añete hepy, ha katu ovale.', 'True, it’s expensive, but it’s worth it.'], ['Che ndaipenséi upéicha.', 'I don’t think so.']],
    drills: [['true: ___', ['añete', 'anete']], ['but: ha ___', ['katu']]] },
  text: { title: 'Ñemoarandu internet rupive: che remiandu', paras: [
    ['Peteĩ hendápe, ñemoarandu internet rupive ome’ẽ temimbo’e okaraygua kuérape tape oñemoarandu haguã; ambue hendápe, ndaha’éi opaite óga oguerekóva internet porã.', 'On the one hand, online learning gave country students a way to study; on the other, not every house has good internet.'],
    ['Heta mba’e ikatúramo jepe ojeikuaa video rupive, mba’eve ndaikatúi omyengovia mbo’eharápe.', 'Even though much can be learned from videos, nothing can replace the teacher.'],
    ['Upévare, che aimo’ãme, iporãvéva ñambojoaju mokõivéva.', 'That is why, in my opinion, the best is to combine both.']] },
});
