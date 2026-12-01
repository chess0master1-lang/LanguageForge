import { depthBlock } from './_depth.js';

// Yoruba B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text, with full tone marks.
// Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_YO = depthBlock('yo', 21, {
  conn: { label: 'Bó tilẹ̀ jẹ́ pé, láìka … sí, kí', can: ['Use bó tilẹ̀ jẹ́ pé and láìka … sí', 'Use kí … má baà for “so as not to”', 'Use nítorí náà, ṣùgbọ́n, yàtọ̀ sí ìyẹn'],
    words: [ ['láìka … sí', 'despite; regardless of', 'phrase'],],
    summary: 'Bó tilẹ̀ jẹ́ pé òjò ń rọ̀, a ṣì lọ rìn (although it was raining, we still went for a walk); Láìka òjò sí, wọ́n ṣe ìdíje náà (despite the rain they held the match).',
    body: ['**Although**: *bó tilẹ̀ jẹ́ pé …*, often with *ṣì* (still); **despite**: *láìka … sí*.', '**Purpose**: *kí* + clause; *kí … má baà* (so as not to): *kí n má baà pẹ́*.', '**Linking**: *nítorí náà* (therefore), *ṣùgbọ́n* (but), *yàtọ̀ sí ìyẹn* (besides that).'],
    ex: [['Bó tilẹ̀ jẹ́ pé òjò ń rọ̀, a ṣì lọ rìn.', 'Although it was raining, we still went for a walk.'], ['Láìka òjò sí, wọ́n ṣe ìdíje náà.', 'Despite the rain, they held the match.'], ['Mo máa ń jí ní kùtùkùtù kí n má baà pẹ́.', 'I get up early so as not to be late.']],
    drills: [['therefore: nítorí ___', ['náà', 'naa']], ['but: ___', ['ṣùgbọ́n', 'sugbon']]] },
  arg: { can: ['Use ní ọ̀nà kan … ní ọ̀nà mìíràn', 'Use lójú tèmi, ní kúkúrú'],
    words: [['ní ọ̀nà kan', 'on the one hand', 'phrase'], ['ní ọ̀nà mìíràn', 'on the other hand', 'phrase'], ['lójú tèmi', 'in my view', 'phrase']],
    summary: 'Àkọ́kọ́, èkejì; ní ọ̀nà kan … ní ọ̀nà mìíràn; lójú tèmi; nítorí náà; ní kúkúrú.',
    body: ['**Ordering**: *àkọ́kọ́, èkejì, yàtọ̀ sí ìyẹn, ní ìparí* (finally).', '**Balancing**: *ní ọ̀nà kan …, ní ọ̀nà mìíràn …*.', '**Positioning**: *lójú tèmi* (in my view), *fún àpẹẹrẹ*, *nítorí náà* (therefore), *ní kúkúrú* (in short).'],
    ex: [['Ní ọ̀nà kan, ìlú ńlá ní iṣẹ́; ní ọ̀nà mìíràn, ìgbé ayé wọ́n níbẹ̀.', 'On the one hand the big city has work; on the other, life there is expensive.'], ['Lójú tèmi, ẹ̀kọ́ ni ohun tó ṣe pàtàkì jù.', 'In my view, education is the most important thing.']],
    drills: [['in my view: lójú ___', ['tèmi', 'temi']], ['first: ___', ['àkọ́kọ́', 'akoko']]] },
  hedge: { label: 'Bóyá, ó dà bí pé, wọ́n ní', can: ['Use bóyá (perhaps)', 'Use ó dà bí pé and wọ́n ní'],
    words: [['bóyá', 'perhaps', 'adv'], ['ó dà bí pé', 'it seems that', 'phrase'], ['wọ́n ní', 'they say', 'phrase']],
    summary: 'Bóyá (perhaps); Ó dà bí pé … (it seems that …); Wọ́n ní … (they say …).',
    body: ['**Probability**: *dájúdájú* (certainly), *bóyá* (perhaps).', '**Seeming**: *ó dà bí pé …*.', '**Hearsay**: *wọ́n ní …* (they say), *gẹ́gẹ́ bí wọ́n ṣe sọ* (as they said).'],
    ex: [['Ó dà bí pé wọ́n máa sún ìpàdé náà síwájú.', 'It seems they will postpone the meeting.'], ['Wọ́n ní ṣọ́ọ̀ṣì yìí ti pé ẹgbẹ̀rún ọdún.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['bóyá', 'boya']], ['they say: wọ́n ___', ['ní', 'ni']]] },
  dis: { label: 'Òótọ́ ni … ṣùgbọ́n', can: ['Concede with òótọ́ ni pé … ṣùgbọ́n', 'Disagree with mi ò fara mọ́ ọ pátápátá'],
    words: [['fara mọ́', 'to agree with; to accept', 'v']],
    summary: 'Òótọ́ ni pé ó wọ́n, ṣùgbọ́n ó tọ́ sí i (it’s true it’s expensive, but it’s worth it); Mi ò fara mọ́ ọ pátápátá (I don’t fully agree with it).',
    body: ['**Concede, then counter**: *Òótọ́ ni pé …, ṣùgbọ́n …*.', '**Disagree politely**: *Mi ò fara mọ́ ọ pátápátá*, *Èrò tèmi yàtọ̀ díẹ̀*.', '**Steer the discussion**: *Ẹ jẹ́ ká padà sí kókó ọ̀rọ̀* (let’s return to the main point).'],
    ex: [['Òótọ́ ni pé ó wọ́n, ṣùgbọ́n ó tọ́ sí i.', 'It’s true it’s expensive, but it’s worth it.'], ['Mi ò fara mọ́ ọ pátápátá.', 'I don’t fully agree with it.']],
    drills: [['it’s true: ___ ni', ['òótọ́', 'ooto']], ['completely: ___', ['pátápátá', 'patapata']]] },
  text: { title: 'Ẹ̀kọ́ orí ẹ̀rọ ayélujára: èrò kan', paras: [
    ['Ní ọ̀nà kan, ẹ̀kọ́ orí ẹ̀rọ ayélujára fún àwọn akẹ́kọ̀ọ́ ìgbèríko ní àǹfààní láti kẹ́kọ̀ọ́; ní ọ̀nà mìíràn, kì í ṣe gbogbo ilé ló ní ẹ̀rọ ayélujára tó dára.', 'On the one hand, online learning gave rural students a chance to study; on the other, not every home has good internet.'],
    ['Bó tilẹ̀ jẹ́ pé a lè kọ́ ọ̀pọ̀lọpọ̀ nǹkan láti inú fídíò, kò sí ohun tó lè rọ́pò olùkọ́.', 'Although we can learn many things from videos, nothing can replace a teacher.'],
    ['Nítorí náà, lójú tèmi, ó dára jù láti da àwọn méjèèjì pọ̀.', 'Therefore, in my view, it is best to combine the two.']] },
});
