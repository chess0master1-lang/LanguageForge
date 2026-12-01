import { depthBlock } from './_depth.js';

// Hausa B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_HA = depthBlock('ha', 21, {
  conn: { label: 'Ko da yake, duk da, don kada', can: ['Use ko da yake and duk da', 'Use don / domin for purpose (don kada = so as not to)', 'Use saboda haka, amma, ban da haka'],
    words: [ ['duk da', 'despite', 'prep'], ['ban da haka', 'besides that; moreover', 'phrase']],
    summary: 'Ko da yake ana ruwan sama, mun fita yawo (although it was raining, we went for a walk); Duk da ruwan sama, an yi wasan (despite the rain the match took place).',
    body: ['**Although**: *ko da yake* + clause; **despite**: *duk da* + noun.', '**Purpose**: *don / domin* + subjunctive; *don kada* (so as not to): *Ina tashi da wuri don kada in makara*.', '**Linking**: *saboda haka* (therefore), *amma* (but), *ban da haka* (moreover).'],
    ex: [['Ko da yake ana ruwan sama, mun fita yawo.', 'Although it was raining, we went for a walk.'], ['Duk da ruwan sama, an yi wasan.', 'Despite the rain, the match took place.'], ['Ina tashi da wuri don kada in makara.', 'I get up early so as not to be late.']],
    drills: [['despite: duk ___', ['da']], ['so as not to: don ___', ['kada']]] },
  arg: { can: ['Use a gefe guda … a gefe guda kuma', 'Use a ganina, a takaice'],
    words: [['a gefe guda', 'on the one hand', 'phrase'], ['a ganina', 'in my view', 'phrase'], ['a takaice', 'in short', 'phrase']],
    summary: 'Na farko, na biyu; a gefe guda … a gefe guda kuma; a ganina; saboda haka; a takaice.',
    body: ['**Ordering**: *na farko, na biyu, ban da haka, a ƙarshe* (finally).', '**Balancing**: *a gefe guda …, a gefe guda kuma …*.', '**Positioning**: *a ganina* (in my view), *misali*, *saboda haka* (therefore), *a takaice* (in short).'],
    ex: [['A gefe guda, babban birni yana ba da aiki; a gefe guda kuma, rayuwa a can tana da tsada.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['A ganina, ilimi shi ne mafi muhimmanci.', 'In my view, education is the most important.']],
    drills: [['in my view: a ___', ['ganina']], ['in short: a ___', ['takaice']]] },
  hedge: { label: 'Watakila, da alama, an ce', can: ['Use watakila (perhaps)', 'Use da alama and an ce'],
    words: [['watakila', 'perhaps', 'adv'], ['da alama', 'it seems; apparently', 'phrase'], ['an ce', 'it is said', 'phrase']],
    summary: 'Watakila (perhaps); Da alama … (it seems …); An ce … (it is said …).',
    body: ['**Probability**: *lallai* (surely), *watakila* (perhaps).', '**Seeming**: *da alama …*.', '**Hearsay**: *an ce …* (it is said), *wai* (reportedly, so they say).'],
    ex: [['Da alama za a dage taron.', 'It seems the meeting will be postponed.'], ['An ce wannan masallaci ya kai shekara dubu.', 'It is said that this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['watakila']], ['it is said: an ___', ['ce']]] },
  dis: { label: 'Gaskiya ne … amma', can: ['Concede with gaskiya ne … amma', 'Disagree with ban yarda gaba ɗaya ba'],
    words: [['yarda', 'to agree; to accept', 'v']],
    summary: 'Gaskiya ne yana da tsada, amma yana da amfani (it’s true it’s expensive, but it’s useful); Ban yarda da kai gaba ɗaya ba (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Gaskiya ne …, amma …*.', '**Disagree politely**: *Ban yarda gaba ɗaya ba*, *Ni ina ganin abin daban kaɗan*.', '**Steer the discussion**: *Mu koma kan batun* (let’s get back to the matter).'],
    ex: [['Gaskiya ne yana da tsada, amma yana da amfani.', 'It’s true it’s expensive, but it’s useful.'], ['Ban yarda da kai gaba ɗaya ba.', 'I don’t entirely agree with you.']],
    drills: [['to agree: ___', ['yarda']], ['but: ___', ['amma']]] },
  text: { title: 'Karatu ta intanet: ra’ayi', paras: [
    ['A gefe guda, karatu ta intanet ya ba ɗaliban karkara damar yin karatu; a gefe guda kuma, ba kowane gida ne ke da intanet mai kyau ba.', 'On the one hand, studying online gave rural students a chance to learn; on the other, not every home has good internet.'],
    ['Ko da yake ana iya koyon abubuwa da yawa daga bidiyo, babu abin da zai maye gurbin malami.', 'Although many things can be learned from videos, nothing can take the teacher’s place.'],
    ['Saboda haka, a ganina, mafi kyau shi ne a haɗa su biyun.', 'Therefore, in my view, the best is to combine the two.']] },
});
