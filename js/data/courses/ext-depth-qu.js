import { depthBlock } from './_depth.js';

// Southern Quechua (Cusco–Collao) B2 → C1 depth: connectors, argument, evidentials for hedging (-si, -chá), polite
// disagreement, with a C1 opinion text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_QU = depthBlock('qu', 20, {
  conn: { label: '-ptinpas, -naypaq, chayrayku', can: ['Use -ptin + -pas for “even though”', 'Use -na- + -paq for purpose', 'Use chayrayku, ichaqa, chaymantapas'],
    words: [ ['chaymantapas', 'and moreover', 'adv']],
    summary: 'Para chayamuchkaptinpas, purinanchikpaq lluqsirqanchik (even though it was raining, we went out to walk); Tutamanta hatarini mana qhipa kanaypaq (I get up early so as not to be late).',
    body: ['**Even though**: the switch-reference suffix *-pti-* + person + *-pas*: *chayamuchkaptinpas* (even while it was falling).', '**Purpose**: *-na-* + person + *-paq*: *kanaypaq* (so that I am), *purinanchikpaq* (for us to walk).', '**Linking**: *chayrayku* (that is why), *ichaqa* (but), *chaymantapas* (and moreover).'],
    ex: [['Para chayamuchkaptinpas, purinanchikpaq lluqsirqanchik.', 'Even though it was raining, we went out to walk.'], ['Ñuqaqa tutamanta hatarini mana qhipa kanaypaq.', 'I get up early so as not to be late.']],
    drills: [['that is why: ___', ['chayrayku']], ['but: ___', ['ichaqa']]] },
  arg: { can: ['Use huk ladumanta … huk ladumantataq', 'Use ñuqapaqqa (for me) and pisi rimaypi'],
    words: [['huk ladumanta', 'on one side', 'phrase'], ['ñuqapaqqa', 'for me; in my view', 'phrase']],
    summary: 'Ñawpaqta, chaymanta; huk ladumanta … huk ladumantataq; ñuqapaqqa; chayrayku; pisi rimaypi.',
    body: ['**Ordering**: *ñawpaqta* (first), *chaymanta* (then), *chaymantapas* (moreover), *tukukuypi* (finally).', '**Balancing**: *huk ladumanta …, huk ladumantataq …* (-taq marks the contrasting side).', '**Positioning**: *ñuqapaqqa* (for me), *chayrayku* (that is why), *pisi rimaypi* (in a few words).'],
    ex: [['Huk ladumanta hatun llaqtapi llamk’ay kan; huk ladumantataq chaypi kawsay ancha chaniyuq.', 'On the one hand there is work in the big city; on the other, life there is very expensive.'], ['Ñuqapaqqa yachay aswan allin.', 'For me, education is what matters most.']],
    drills: [['first: ___', ['ñawpaqta', 'nawpaqta']], ['for me: ___', ['ñuqapaqqa', 'nuqapaqqa']]] },
  hedge: { label: '-chá, -si, icha', title: '-chá, -si, icha: certainty and hearsay', can: ['Use the conjectural -chá', 'Use the reportative -si for hearsay', 'Contrast with the direct -mi'],
    words: [['-chá', 'probably (conjecture suffix)', 'part'], ['-si', 'reportedly (hearsay suffix)', 'part'], ['icha', 'or; perhaps', 'conj']],
    summary: 'Wasinpichá kachkan (he’s probably at home); Kay wasiqa waranqa watayuqsi (this house is reportedly a thousand years old).',
    body: ['**Quechua builds certainty into grammar**: *-mi* (I know it first-hand), *-chá* (I suppose, probably), *-si* (I was told, reportedly).', '**Choose the right one**: *Wasinpim kachkan* (he’s at home — I know), *Wasinpichá kachkan* (he’s probably at home), *Wasinpis kachkan* (they say he’s at home).', '**Academic register** uses *-si* when reporting sources and *-chá* to hedge a claim.'],
    ex: [['Wasinpichá kachkan.', 'He’s probably at home.'], ['Kay wasiqa waranqa watayuqsi.', 'This house is reportedly a thousand years old.']],
    drills: [['probably (suffix): wasinpi___ kachkan', ['chá', 'cha']], ['reportedly (suffix): waranqa watayuq___', ['si']]] },
  dis: { label: 'Chiqaqmi … ichaqa', can: ['Concede with chiqaqmi … ichaqa', 'Say you think differently: hukniraqta yuyani'],
    words: [['hukniraqta', 'differently', 'adv']],
    summary: 'Chiqaqmi chaniyuq, ichaqa allinmi (it’s true it’s expensive, but it’s good); Ñuqaqa hukniraqta yuyani (I see it differently).',
    body: ['**Concede, then counter**: *Chiqaqmi …, ichaqa …*.', '**Disagree politely**: *Ñuqaqa hukniraqta yuyani* (I think differently).', '**Steer the discussion**: *Kutirisun rimasqanchikman* (let’s return to what we were discussing).'],
    ex: [['Chiqaqmi chaniyuq, ichaqa allinmi.', 'It’s true it’s expensive, but it’s good.'], ['Ñuqaqa hukniraqta yuyani.', 'I see it differently.']],
    drills: [['true: ___mi', ['chiqaq']], ['differently: ___', ['hukniraqta']]] },
  text: { title: 'Internetpi yachay: yuyaynay', paras: [
    ['Huk ladumanta, internetpi yachayqa ayllukunapi yachaqkunaman yachanankupaq ñanta quykun; huk ladumantataq, manam llapan wasikunapichu allin internet kan.', 'On the one hand, learning online gave students in rural communities a way to learn; on the other, not every house has good internet.'],
    ['Videokunamanta achkata yachakuspapas, manam imapas yachachiqpa rantinta ruwanmanchu.', 'Even though one learns a lot from videos, nothing could take the teacher’s place.'],
    ['Chayrayku, ñuqapaqqa iskayninta hukllachinanchik aswan allin.', 'That is why, for me, it is best that we bring both together.']] },
});
