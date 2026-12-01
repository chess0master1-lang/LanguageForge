import { depthBlock } from './_depth.js';

// West Frisian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_FY = depthBlock('fy', 21, {
  conn: { label: 'Hoewol’t, nettsjinsteande, sadat', can: ['Use hoewol’t and nettsjinsteande', 'Use sadat and om … te for purpose', 'Use dêrom and boppedat'],
    words: [['hoewol’t', 'although', 'conj'], ['nettsjinsteande', 'despite', 'prep'],],
    summary: 'Hoewol’t it reinde, binne wy te kuierjen gien (although it rained, we went for a walk); Nettsjinsteande de rein gie de wedstriid troch (despite the rain the match went ahead).',
    body: ['**Although**: *hoewol’t* sends the verb to the end; **despite**: *nettsjinsteande* + noun.', '**Purpose**: *sadat* + clause or *om … te* + infinitive: *Ik kom ier oerein, sadat ik net te let kom*.', '**Linking**: *dêrom* (that is why), *mar* (but), *boppedat* (moreover).'],
    ex: [['Hoewol’t it reinde, binne wy te kuierjen gien.', 'Although it was raining, we went for a walk.'], ['Nettsjinsteande de rein gie de wedstriid troch.', 'Despite the rain, the match went ahead.'], ['Ik kom ier oerein, sadat ik net te let kom.', 'I get up early so that I won’t be late.']],
    drills: [['that is why: ___', ['dêrom', 'derom']], ['so that: ___', ['sadat']]] },
  arg: { can: ['Use oan de iene kant … oan de oare kant', 'Use neffens my, dus, koartsein'],
    words: [['oan de iene kant', 'on the one hand', 'phrase'], ['oan de oare kant', 'on the other hand', 'phrase'], ['neffens my', 'in my opinion', 'phrase'], ['koartsein', 'in short', 'adv']],
    summary: 'Yn it foarste plak; oan de iene kant … oan de oare kant; neffens my; dus; koartsein.',
    body: ['**Ordering**: *yn it foarste plak, twad, boppedat, as lêste* (finally).', '**Balancing**: *oan de iene kant …, oan de oare kant …*.', '**Positioning**: *neffens my* (in my opinion), *bygelyks*, *dus* (so), *koartsein* (in short).'],
    ex: [['Oan de iene kant biedt de grutte stêd wurk, oan de oare kant is it libben dêr djoer.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Neffens my is it ûnderwiis it wichtichste.', 'In my opinion, education matters most.']],
    drills: [['in my opinion: ___ my', ['neffens']], ['in short: ___', ['koartsein']]] },
  hedge: { label: 'Wierskynlik, blykber, soe', can: ['Use wierskynlik, miskien', 'Use blykber and reportative soe'],
    words: [['wierskynlik', 'probably', 'adv'], ['blykber', 'apparently', 'adv']],
    summary: 'Wierskynlik (probably), miskien (perhaps), blykber (apparently); It liket derop dat … ; Hy soe tige ryk wêze (he is said to be very rich).',
    body: ['**Probability**: *wis* (surely), *wierskynlik* (probably), *miskien* (perhaps).', '**Seeming**: *it liket derop dat …*, *blykber* (apparently).', '**Hearsay**: *soe* + infinitive, as in Dutch *zou*: *Hy soe tige ryk wêze*.'],
    ex: [['It liket derop dat de gearkomste útsteld wurdt.', 'It looks as though the meeting is being postponed.'], ['Hy soe tige ryk wêze.', 'He is said to be very rich.']],
    drills: [['probably: ___', ['wierskynlik']], ['apparently: ___', ['blykber']]] },
  dis: { label: 'Wol … mar', can: ['Concede with it is wol … mar', 'Disagree with ik bin it net hielendal mei dy iens'],
    words: [['iens', 'in agreement', 'adj'], ['beswier', 'objection', 'n']],
    summary: 'It is wol djoer, mar it is it wurdich (it is expensive, granted, but it’s worth it); Ik bin it net hielendal mei dy iens (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *It is wol …, mar …*, *Do hast gelyk, mar …*.', '**Disagree politely**: *Ik bin it net hielendal mei dy iens*, *Ik sjoch it wat oars*.', '**Steer the discussion**: *Lit ús weromgean nei it ûnderwerp* (let’s go back to the topic).'],
    ex: [['It is wol djoer, mar it is it wurdich.', 'It is expensive, granted, but it’s worth it.'], ['Ik bin it net hielendal mei dy iens.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['iens']], ['objection: ___', ['beswier']]] },
  text: { title: 'Ôfstânsûnderwiis: in miening', paras: [
    ['Oan de iene kant hat ôfstânsûnderwiis learlingen op it plattelân nije mooglikheden jûn, oan de oare kant hat net elk hûs goed ynternet.', 'On the one hand, distance learning has given pupils in the countryside new opportunities; on the other, not every house has good internet.'],
    ['Hoewol’t je in protte leare kinne fan fideo’s, kin neat in learaar ferfange.', 'Although you can learn a lot from videos, nothing can replace a teacher.'],
    ['Neffens my is it dus it bêste om beide te kombinearjen.', 'In my opinion, it is therefore best to combine both.']] },
});
