import { depthBlock } from './_depth.js';

// Jamaican Patois B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Spelling follows
// common informal usage, not the Cassidy–JLU system. Original examples authored for LanguageForge; awaiting
// native-speaker review.
export const EXT_DEPTH_JAM = depthBlock('jam', 21, {
  conn: { label: 'Even though, despite, so', can: ['Use even though … still', 'Use so + clause for purpose', 'Use suh and pon top a dat'],
    words: [['pon top a dat', 'moreover; on top of that', 'phrase'], ['suh', 'so; therefore', 'conj']],
    summary: 'Even though it did a rain, wi still go walk (even though it was raining, we still went for a walk); Mi get up early so mi nuh late (I get up early so I’m not late).',
    body: ['**Although**: *even though …, still …*; **despite**: *despite* + noun.', '**Purpose**: *so* + clause: *Mi get up early so mi nuh late*.', '**Linking**: *suh* (so), *but*, *pon top a dat* (moreover).'],
    ex: [['Even though it did a rain, wi still go walk.', 'Even though it was raining, we still went for a walk.'], ['Despite di rain, dem still play di match.', 'Despite the rain, they still played the match.'], ['Mi get up early so mi nuh late.', 'I get up early so that I’m not late.']],
    drills: [['moreover: pon top a ___', ['dat']], ['so, therefore: ___', ['suh', 'so']]] },
  arg: { can: ['Use pon one side … pon di adda side', 'Use to mi mind and inna short'],
    words: [['pon one side', 'on the one hand', 'phrase'], ['pon di adda side', 'on the other hand', 'phrase'], ['to mi mind', 'in my opinion', 'phrase']],
    summary: 'Fus ting; pon one side … pon di adda side; to mi mind; suh; inna short.',
    body: ['**Ordering**: *fus ting, second ting, pon top a dat, last ting*.', '**Balancing**: *pon one side …, pon di adda side …*.', '**Positioning**: *to mi mind* (in my opinion), *like*, *suh* (so), *inna short* (in short).'],
    ex: [['Pon one side, di big city have work; pon di adda side, life expensive deh.', 'On the one hand the big city has work; on the other, life is expensive there.'], ['To mi mind, education a di main ting.', 'In my opinion, education is the main thing.']],
    drills: [['first thing: ___ ting', ['fus', 'first']], ['in my opinion: to mi ___', ['mind']]] },
  hedge: { label: 'Maybe, it look like, dem seh', can: ['Use maybe and it look like', 'Report hearsay with dem seh'],
    words: [['it look like', 'it seems', 'phrase'], ['dem seh', 'they say', 'phrase']],
    summary: 'Maybe; It look like … (it seems …); Dem seh … (they say …).',
    body: ['**Probability**: *fi true* (for sure), *maybe*.', '**Seeming**: *it look like …*.', '**Hearsay**: *dem seh …*, *mi hear seh …* (I hear that).'],
    ex: [['It look like dem a go put off di meeting.', 'It looks like they are going to postpone the meeting.'], ['Dem seh dis church one tousan year ole.', 'They say this church is a thousand years old.']],
    drills: [['they say: dem ___', ['seh', 'say']], ['it seems: it look ___', ['like']]] },
  dis: { label: 'A true … but', can: ['Concede with a true seh … but', 'Disagree with mi nuh too agree'],
    words: [['agree wid', 'to agree with', 'v']],
    summary: 'A true seh it dear, but it worth it (it’s true it’s expensive, but it’s worth it); Mi nuh too agree wid yuh (I don’t really agree with you).',
    body: ['**Concede, then counter**: *A true seh …, but …*, *Yuh have a point, but …*.', '**Disagree politely**: *Mi nuh too agree wid yuh*, *Mi see it different*.', '**Steer the discussion**: *Mek wi go back to di main ting*.'],
    ex: [['A true seh it dear, but it worth it.', 'It’s true it’s expensive, but it’s worth it.'], ['Mi nuh too agree wid yuh.', 'I don’t really agree with you.']],
    drills: [['it’s true that: a true ___', ['seh', 'say']], ['let’s: ___ wi go back', ['mek', 'make']]] },
  text: { title: 'School pon di computer: wa mi tink', paras: [
    ['Pon one side, online school gi pickney inna country part a chance fi learn; pon di adda side, nuh every yaad have good internet.', 'On the one hand, online school gave children in country areas a chance to learn; on the other, not every home has good internet.'],
    ['Even though yuh can learn nuff from video, nutten cyaan tek di place a teacher.', 'Even though you can learn a lot from videos, nothing can take the place of a teacher.'],
    ['Suh, to mi mind, di bes ting a fi put di two togedda.', 'So, in my opinion, the best thing is to put the two together.']] },
});
