import { depthBlock } from './_depth.js';

// Basque B2 → C1 depth (connectors, argument, hedging with omen, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_EU = depthBlock('eu', 21, {
  conn: { label: '-n arren, gorabehera, -teko', can: ['Use verb + -(e)n arren and noun + gorabehera', 'Use -tzeko for purpose', 'Use beraz, aitzitik, gainera'],
    words: [['arren', 'although (after -n)', 'conj'], ['gorabehera', 'despite; regardless of', 'postp'], ['aitzitik', 'on the contrary', 'adv'],],
    summary: 'Euria ari zuen arren, paseatzera joan ginen (although it was raining, we went for a walk); Euria gorabehera, partida jokatu zen (despite the rain the match was played).',
    body: ['**Although**: finite verb + *-(e)n arren*: *ari zuen arren*; **despite**: noun + *gorabehera*.', '**Purpose**: verbal noun + *-ko*: *Goiz jaikitzen naiz berandu ez iristeko*.', '**Linking**: *beraz* (so), *aitzitik* (on the contrary), *gainera* (moreover).'],
    ex: [['Euria ari zuen arren, paseatzera joan ginen.', 'Although it was raining, we went for a walk.'], ['Euria gorabehera, partida jokatu zen.', 'Despite the rain, the match was played.'], ['Goiz jaikitzen naiz berandu ez iristeko.', 'I get up early so as not to arrive late.']],
    drills: [['although: … zuen ___', ['arren']], ['moreover: ___', ['gainera']]] },
  arg: { can: ['Use alde batetik … bestetik', 'Use nire ustez, beraz, laburbilduz'],
    words: [['alde batetik', 'on the one hand', 'phrase'], ['bestetik', 'on the other hand', 'adv'], ['nire ustez', 'in my opinion', 'phrase'], ['laburbilduz', 'to sum up', 'adv']],
    summary: 'Lehenik, bigarrenik; alde batetik … bestetik; nire ustez; beraz; laburbilduz.',
    body: ['**Ordering**: *lehenik, bigarrenik, gainera, azkenik* (finally).', '**Balancing**: *alde batetik …, bestetik …*.', '**Positioning**: *nire ustez* (in my opinion), *adibidez*, *beraz* (so), *laburbilduz* (to sum up).'],
    ex: [['Alde batetik, hiri handiak lana eskaintzen du; bestetik, bizitza garestia da han.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Nire ustez, hezkuntza da garrantzitsuena.', 'In my opinion, education matters most.']],
    drills: [['in my opinion: nire ___', ['ustez']], ['to sum up: ___', ['laburbilduz']]] },
  hedge: { label: 'Seguruenik, dirudienez, omen', can: ['Use seguruenik, agian', 'Use badirudi and the hearsay particle omen'],
    words: [['seguruenik', 'most probably', 'adv'], ['dirudienez', 'apparently', 'adv'], ['omen', 'reportedly (hearsay particle)', 'part']],
    summary: 'Seguruenik (most probably), agian (perhaps), dirudienez (apparently); Badirudi … (it seems …); Oso aberatsa omen da (he is reportedly very rich).',
    body: ['**Probability**: *ziur* (surely), *seguruenik* (most probably), *agian* (perhaps).', '**Seeming**: *badirudi …-(e)la*, *dirudienez* (apparently).', '**Hearsay**: the particle *omen* before the verb marks reported information: *Oso aberatsa omen da*.'],
    ex: [['Badirudi bilera atzeratuko dutela.', 'It seems they will postpone the meeting.'], ['Oso aberatsa omen da.', 'He is reportedly very rich.']],
    drills: [['perhaps: ___', ['agian']], ['reportedly (particle): ___', ['omen']]] },
  dis: { label: 'Egia da … baina', can: ['Concede with egia da … baina', 'Disagree with ez nago guztiz ados'],
    words: [['ados', 'in agreement', 'adj'], ['eragozpen', 'objection; obstacle', 'n']],
    summary: 'Egia da garestia dela, baina merezi du (it’s true it’s expensive, but it’s worth it); Ez nago guztiz ados zurekin (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Egia da …-(e)la, baina …*, *Arrazoi duzu, hala ere …*.', '**Disagree politely**: *Ez nago guztiz ados*, *Nik beste modu batera ikusten dut*.', '**Steer the discussion**: *Itzul gaitezen gaira* (let’s get back to the topic).'],
    ex: [['Egia da garestia dela, baina merezi du.', 'It’s true it’s expensive, but it’s worth it.'], ['Ez nago guztiz ados zurekin.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['ados']], ['but: ___', ['baina']]] },
  text: { title: 'Urrutiko irakaskuntza: iritzi bat', paras: [
    ['Alde batetik, urrutiko irakaskuntzak aukera berriak eman dizkie herrietako ikasleei; bestetik, etxe guztiek ez dute interneteko konexio ona.', 'On the one hand, distance teaching has given village pupils new opportunities; on the other, not every home has a good internet connection.'],
    ['Bideoetatik asko ikas daitekeen arren, ezerk ez du irakaslea ordezkatzen.', 'Although a lot can be learned from videos, nothing replaces the teacher.'],
    ['Beraz, nire ustez, onena biak uztartzea da.', 'So, in my opinion, the best thing is to combine both.']] },
});
