import { depthBlock } from './_depth.js';

// Scots B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Scots spelling varies by
// region and writer; these forms follow common modern usage. Original examples authored for LanguageForge; awaiting
// native-speaker review.
export const EXT_DEPTH_SCO = depthBlock('sco', 14, {
  conn: { label: 'Though, for aw, sae', can: ['Use though and for aw (despite)', 'Use sae as no tae for purpose', 'Use sae and forby'],
    words: [['for aw', 'despite; for all', 'phrase'],],
    summary: 'Though it wis rainin, we gaed oot for a dauner (although it was raining, we went out for a stroll); For aw the rain, the gemme went aheid (despite the rain the game went ahead).',
    body: ['**Although**: *though* + clause; **despite**: *for aw* + noun (*for aw the rain*).', '**Purpose**: *sae as no tae* + verb: *Ah get up early sae as no tae be late*.', '**Linking**: *sae* (so), *but* (however), *forby* (besides, moreover).'],
    ex: [['Though it wis rainin, we gaed oot for a dauner.', 'Although it was raining, we went out for a stroll.'], ['For aw the rain, the gemme went aheid.', 'Despite the rain, the game went ahead.'], ['Ah get up early sae as no tae be late.', 'I get up early so as not to be late.']],
    drills: [['despite: for ___', ['aw']], ['besides, moreover: ___', ['forby']]] },
  arg: { can: ['Use on the ae haun … on the ither haun', 'Use tae ma mind, in short'],
    words: [['on the ae haun', 'on the one hand', 'phrase'], ['on the ither haun', 'on the other hand', 'phrase'], ['tae ma mind', 'in my opinion', 'phrase']],
    summary: 'First aff; on the ae haun … on the ither haun; tae ma mind; sae; in short.',
    body: ['**Ordering**: *first aff, syne* (then), *forby, at the hinner end* (finally).', '**Balancing**: *on the ae haun …, on the ither haun …*.', '**Positioning**: *tae ma mind* (in my opinion), *for example*, *sae* (so), *in short*.'],
    ex: [['On the ae haun, the muckle toun gies ye wark; on the ither haun, it’s dear tae bide there.', 'On the one hand the big town gives you work; on the other, it’s expensive to live there.'], ['Tae ma mind, learnin is the maist important thing.', 'In my opinion, education is the most important thing.']],
    drills: [['on the one hand: on the ___ haun', ['ae']], ['in my opinion: tae ma ___', ['mind']]] },
  hedge: { label: 'Mibbe, likely, A doot', can: ['Use mibbe and likely', 'Use A doot (I suspect) and they say'],
    words: [['mibbe', 'maybe', 'adv'], ['A doot', 'I suspect; I’m afraid that', 'phrase']],
    summary: 'Mibbe (maybe), likely (probably); A doot he’s no comin (I suspect he isn’t coming); They say … (reportedly).',
    body: ['**Probability**: *shair* (sure), *likely* (probably), *mibbe* (maybe).', '**Suspicion**: *A doot* means “I suspect, I fear” — not “I doubt”: *A doot it’ll rain*.', '**Hearsay**: *they say …*, *by aw accoonts* (by all accounts).'],
    ex: [['A doot the meetin’ll be pit aff.', 'I suspect the meeting will be postponed.'], ['They say the kirk is a thoosand year auld.', 'They say the church is a thousand years old.']],
    drills: [['maybe: ___', ['mibbe']], ['I suspect: A ___', ['doot']]] },
  dis: { label: 'Aye … but', can: ['Concede with aye, … but', 'Disagree with Ah’m no sae shair aboot that'],
    words: [['agree wi', 'to agree with', 'v']],
    summary: 'Aye, it’s dear, but it’s worth it (yes, it’s expensive, but it’s worth it); Ah’m no sae shair aboot that (I’m not so sure about that).',
    body: ['**Concede, then counter**: *Aye, …, but …*, *Ye’re richt there, but …*.', '**Disagree politely**: *Ah’m no sae shair aboot that*, *Ah dinnae agree wi ye aw the wey*.', '**Steer the discussion**: *Let’s get back tae the pynt*.'],
    ex: [['Aye, it’s dear, but it’s worth it.', 'Yes, it’s expensive, but it’s worth it.'], ['Ah dinnae agree wi ye aw the wey.', 'I don’t agree with you all the way.']],
    drills: [['I’m not so sure: Ah’m no sae ___', ['shair', 'sure']], ['all the way: aw the ___', ['wey']]] },
  text: { title: 'Learnin at hame: a view', paras: [
    ['On the ae haun, learnin online gied bairns in the kintra new chances; on the ither haun, no ilka hoose has guid internet.', 'On the one hand, learning online gave children in the countryside new chances; on the other, not every house has good internet.'],
    ['Though ye can learn a lot fae videos, naethin can tak the place o a teacher.', 'Although you can learn a lot from videos, nothing can take the place of a teacher.'],
    ['Sae, tae ma mind, it’s best tae pit the twa thegither.', 'So, in my opinion, it is best to combine the two.']] },
});
