import { depthBlock } from './_depth.js';

// Nigerian Pidgin B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Spelling follows
// common Naijá usage; it varies by writer. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_PCM = depthBlock('pcm', 20, {
  conn: { label: 'Even though, despite say, make', can: ['Use even though … still and despite say', 'Use make for purpose', 'Use so and on top of dat'],
    words: [['despite say', 'despite the fact that', 'phrase'], ['on top of dat', 'moreover; besides', 'phrase']],
    summary: 'Even though rain dey fall, we still waka go (even though it was raining, we still walked there); I dey wake early make I no late (I get up early so I won’t be late).',
    body: ['**Although**: *even though …, (still) …*; **despite**: *despite say* + clause.', '**Purpose**: *make* + clause: *I dey wake early make I no late*.', '**Linking**: *so* (so), *but* (but), *on top of dat* (moreover).'],
    ex: [['Even though rain dey fall, we still waka go.', 'Even though it was raining, we still walked there.'], ['Despite say rain fall, dem still play di match.', 'Despite the rain, they still played the match.'], ['I dey wake early make I no late.', 'I get up early so that I won’t be late.']],
    drills: [['so that: ___ I no late', ['make']], ['moreover: on top of ___', ['dat', 'that']]] },
  arg: { can: ['Use for one side … for di oda side', 'Use as I see am and for short'],
    words: [['for one side', 'on the one hand', 'phrase'], ['for di oda side', 'on the other hand', 'phrase'], ['as I see am', 'in my view', 'phrase']],
    summary: 'First, second; for one side … for di oda side; as I see am; so; for short.',
    body: ['**Ordering**: *first, second, on top of dat, last last* (finally).', '**Balancing**: *for one side …, for di oda side …*.', '**Positioning**: *as I see am / for my own opinion* (in my view), *like*, *so*, *for short* (in short).'],
    ex: [['For one side, big city get work; for di oda side, life dey cost for dia.', 'On the one hand the big city has work; on the other, life is expensive there.'], ['As I see am, education na di main tin.', 'As I see it, education is the main thing.']],
    drills: [['finally: last ___', ['last']], ['in my view: as I see ___', ['am']]] },
  hedge: { label: 'Maybe, e be like say, dem talk say', can: ['Use maybe and e be like say', 'Report hearsay with dem talk say'],
    words: [['e be like say', 'it seems that', 'phrase'], ['dem talk say', 'they say that', 'phrase']],
    summary: 'Maybe; E be like say … (it seems that …); Dem talk say … (they say that …).',
    body: ['**Probability**: *sure* (surely), *maybe*, *I no too sure* (I’m not so sure).', '**Seeming**: *e be like say …*.', '**Hearsay**: *dem talk say …*, *I hear say …*.'],
    ex: [['E be like say dem go shift di meeting.', 'It seems they will postpone the meeting.'], ['Dem talk say dis church don reach one thousand years.', 'They say this church is a thousand years old.']],
    drills: [['it seems that: e be like ___', ['say']], ['they say that: dem ___ say', ['talk']]] },
  dis: { label: 'True true … but', can: ['Concede with true true … but', 'Disagree with I no too agree'],
    words: [['agree', 'to agree', 'v']],
    summary: 'True true, e cost, but e worth am (true, it’s expensive, but it’s worth it); I no too agree wit you (I don’t really agree with you).',
    body: ['**Concede, then counter**: *True true …, but …*, *You get point, but …*.', '**Disagree politely**: *I no too agree wit you*, *I see am anoda way*.', '**Steer the discussion**: *Make we go back to di main matter*.'],
    ex: [['True true, e cost, but e worth am.', 'True, it’s expensive, but it’s worth it.'], ['I no too agree wit you.', 'I don’t really agree with you.']],
    drills: [['true: true ___', ['true']], ['let us go back: ___ we go back', ['make']]] },
  text: { title: 'Online school: wetin I tink', paras: [
    ['For one side, online school give pikin wey dey village chance to learn; for di oda side, no be every house get beta network.', 'On the one hand, online school gave children in villages a chance to learn; on the other, not every house has good network.'],
    ['Even though person fit learn plenty from video, notin fit replace teacher.', 'Even though one can learn a lot from videos, nothing can replace a teacher.'],
    ['So, as I see am, di best na to join di two togeda.', 'So, as I see it, the best thing is to combine the two.']] },
});
