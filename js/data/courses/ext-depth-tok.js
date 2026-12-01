import { depthBlock } from './_depth.js';

// Toki Pona B2 → C1 depth: with about 120 words, "advanced" Toki Pona is about building precise meaning from simple
// parts: linking ideas, structuring a view, hedging and disagreeing kindly. Original examples authored for
// LanguageForge; awaiting review by an experienced speaker.
export const EXT_DEPTH_TOK = depthBlock('tok', 14, {
  conn: { label: 'taso, tan ni, … la', title: 'taso, tan ni, la: linking ideas', can: ['Use taso for contrast and concession', 'Use tan ni and la-clauses for cause and condition', 'Express purpose with tawa ni / wile'],
    words: [['tan ni', 'because of this; therefore', 'phrase'], ['tawa ni', 'for this purpose', 'phrase']],
    summary: 'telo li kama tan sewi. taso mi mute li tawa (rain was falling, but we went anyway); mi pali mute tawa ni: mi jo e mani (I work hard so that I have money).',
    body: ['**Concession**: say the fact, then *taso* (but): *telo li kama tan sewi. taso mi mute li tawa*.', '**Cause**: *tan ni* (because of this), or a *la* phrase for context: *telo li kama la, mi awen lon tomo* (when/if it rains, I stay home).', '**Purpose**: *tawa ni: …* or *wile*: *mi pali mute tawa ni: mi jo e mani*.'],
    ex: [['telo li kama tan sewi. taso mi mute li tawa.', 'Rain was falling. But we went anyway.'], ['mi pali mute tawa ni: mi jo e mani.', 'I work hard so that I have money.'], ['ona li pilin ike. tan ni la, ona li kama ala.', 'She felt unwell. Because of this, she didn’t come.']],
    drills: [['but: ___', ['taso']], ['because of this: tan ___', ['ni']]] },
  arg: { can: ['Order points with nanpa wan la, nanpa tu la', 'State a view with mi pilin e ni and conclude with tan ni la'],
    words: [['nanpa wan la', 'firstly', 'phrase'], ['mi pilin e ni', 'I think / feel that', 'phrase']],
    summary: 'nanpa wan la …, nanpa tu la …; mi pilin e ni: … (my view is this: …); tan ni la … (therefore …).',
    body: ['**Ordering**: *nanpa wan la …, nanpa tu la …, pini la …* (finally).', '**Balancing**: give the good side and the bad side: *ijo pona li ni: … ijo ike li ni: …*.', '**Positioning**: *mi pilin e ni: …* (my view is this), *tan ni la* (therefore).'],
    ex: [['ijo pona li ni: ma tomo suli li pana e pali. ijo ike li ni: ijo ale li jo e mani mute lon ni.', 'The good side: the big city gives work. The bad side: everything costs a lot there.'], ['mi pilin e ni: sona li suli mute.', 'My view is this: knowledge is very important.']],
    drills: [['firstly: nanpa ___ la', ['wan']], ['my view is this: mi pilin e ___', ['ni']]] },
  hedge: { label: 'ken la, jan li toki e ni', title: 'ken la, jan li toki: hedging', can: ['Use ken la for “maybe”', 'Report hearsay with jan li toki e ni'],
    words: [['ken la', 'maybe; perhaps', 'phrase']],
    summary: 'ken la, ona li lon tomo (maybe she’s at home); jan li toki e ni: ona li jo e mani mute (people say he has a lot of money).',
    body: ['**Possibility**: *ken la …* (maybe), *mi sona ala* (I don’t know).', '**Seeming**: *ni li lukin sama …* (this looks like …).', '**Hearsay**: *jan li toki e ni: …* (people say this: …).'],
    ex: [['ken la, ona li lon tomo.', 'Maybe she’s at home.'], ['jan li toki e ni: ona li jo e mani mute.', 'People say he has a lot of money.']],
    drills: [['maybe: ___ la', ['ken']], ['people say: jan li ___ e ni', ['toki']]] },
  dis: { label: 'lon … taso', title: 'lon … taso: disagreeing kindly', can: ['Concede with lon. taso …', 'Disagree with mi pilin ante'],
    words: [['mi pilin ante', 'I feel / think differently', 'phrase']],
    summary: 'lon, ni li jo e mani mute. taso ni li pona (true, it costs a lot, but it’s good); mi pilin ante (I see it differently).',
    body: ['**Concede, then counter**: *lon. taso …* (true. but …).', '**Disagree kindly**: *mi pilin ante*, *mi pilin ala sama sina*.', '**Steer the discussion**: *o kama sin tawa ijo suli* (let’s come back to the main thing).'],
    ex: [['lon, ni li jo e mani mute. taso ni li pona.', 'True, it costs a lot. But it’s good.'], ['mi pilin ante.', 'I see it differently.']],
    drills: [['I think differently: mi pilin ___', ['ante']], ['true: ___', ['lon']]] },
  text: { title: 'kama sona lon ilo: pilin mi', paras: [
    ['ijo pona li ni: jan lili lon ma lili li ken kama sona kepeken ilo. ijo ike li ni: tomo ale li jo ala e linja pona.', 'The good side: young people in small places can learn using devices. The bad side: not every house has a good connection.'],
    ['sina ken kama sona mute tan sitelen tawa. taso ijo ala li ken kama jan sona.', 'You can learn a lot from videos. But nothing can become a teacher.'],
    ['tan ni la, mi pilin e ni: o kepeken e ijo tu.', 'Therefore, my view is this: use both.']] },
});
