import { depthBlock } from './_depth.js';

// Sundanese B2 → C1 depth (connectors, argument, hedging with cenah, disagreement) with a C1 opinion text, in everyday
// (loma) register. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_SU = depthBlock('su', 21, {
  conn: { label: 'Sanajan, sangkan, ku kituna', can: ['Use sanajan … tetep', 'Use sangkan / supaya for purpose', 'Use ku kituna, sabalikna, salian ti éta'],
    words: [['sangkan', 'so that', 'conj'], ['sabalikna', 'on the contrary', 'adv'],],
    summary: 'Sanajan hujan, urang tetep ulin (even though it was raining, we still went out); Kuring hudang isuk-isuk sangkan teu telat (I get up early so as not to be late).',
    body: ['**Although**: *sanajan …, tetep …*.', '**Purpose**: *sangkan / supaya* + clause: *Kuring hudang isuk-isuk sangkan teu telat*.', '**Linking**: *ku kituna* (therefore), *sabalikna* (on the contrary), *salian ti éta* (moreover).'],
    ex: [['Sanajan hujan, urang tetep ulin.', 'Even though it was raining, we still went out.'], ['Sanajan hujan, pertandinganana tetep dilaksanakeun.', 'Despite the rain, the match still went ahead.'], ['Kuring hudang isuk-isuk sangkan teu telat.', 'I get up early so as not to be late.']],
    drills: [['so that: ___', ['sangkan', 'supaya']], ['therefore: ku ___', ['kituna']]] },
  arg: { can: ['Use di hiji sisi … di sisi séjén', 'Use numutkeun kuring, singgetna'],
    words: [['di hiji sisi', 'on the one hand', 'phrase'], ['di sisi séjén', 'on the other hand', 'phrase'], ['numutkeun kuring', 'in my opinion', 'phrase'], ['singgetna', 'in short', 'adv']],
    summary: 'Kahiji, kadua; di hiji sisi … di sisi séjén; numutkeun kuring; jadi; singgetna.',
    body: ['**Ordering**: *kahiji, kadua, salian ti éta, pamungkas* (finally).', '**Balancing**: *di hiji sisi …, di sisi séjén …*.', '**Positioning**: *numutkeun kuring* (in my opinion), *contona*, *jadi* (so), *singgetna* (in short).'],
    ex: [['Di hiji sisi, kota gedé nyadiakeun pagawéan; di sisi séjén, hirup di dinya mahal.', 'On the one hand the big city provides work; on the other, life there is expensive.'], ['Numutkeun kuring, pendidikan téh nu pangpentingna.', 'In my opinion, education is the most important.']],
    drills: [['in my opinion: ___ kuring', ['numutkeun']], ['in short: ___', ['singgetna']]] },
  hedge: { label: 'Meureun, sigana, cenah', can: ['Use meureun and sigana', 'Report hearsay with cenah'],
    words: [['meureun', 'perhaps; probably', 'adv'], ['sigana', 'it seems', 'adv'], ['cenah', 'reportedly; they say', 'part']],
    summary: 'Meureun (perhaps); Sigana … (it seems …); … cenah (… so they say).',
    body: ['**Probability**: *pasti* (surely), *meureun* (perhaps, probably).', '**Seeming**: *sigana …*.', '**Hearsay**: *cenah* (reportedly, so they say).'],
    ex: [['Sigana rapatna rék diundur.', 'It seems the meeting will be postponed.'], ['Cenah masjid ieu umurna geus sarébu taun.', 'Reportedly this mosque is a thousand years old.']],
    drills: [['reportedly: ___', ['cenah']], ['it seems: ___', ['sigana']]] },
  dis: { label: 'Bener … tapi', can: ['Concede with bener … tapi', 'Disagree with kuring teu pati satuju'],
    words: [['satuju', 'to agree', 'v']],
    summary: 'Bener mahal, tapi sapadan (true, it’s expensive, but worth it); Kuring teu pati satuju (I don’t really agree).',
    body: ['**Concede, then counter**: *Bener …, tapi …*.', '**Disagree politely**: *Kuring teu pati satuju*, *Kuring boga pamadegan séjén*.', '**Steer the discussion**: *Hayu urang balik deui kana jejer* (let’s get back to the topic).'],
    ex: [['Bener mahal, tapi sapadan.', 'True, it’s expensive, but worth it.'], ['Kuring teu pati satuju jeung anjeun.', 'I don’t really agree with you.']],
    drills: [['to agree: ___', ['satuju']], ['but: ___', ['tapi']]] },
  text: { title: 'Diajar daring: pamadegan', paras: [
    ['Di hiji sisi, diajar daring méré kasempetan ka barudak di lembur; di sisi séjén, henteu unggal imah boga internét nu alus.', 'On the one hand, online learning gave village children a chance; on the other, not every house has good internet.'],
    ['Sanajan loba nu bisa diajar tina vidéo, euweuh nu bisa ngagantikeun guru.', 'Although much can be learned from videos, nothing can replace a teacher.'],
    ['Jadi, numutkeun kuring, nu pangalusna nyaéta ngahijikeun duanana.', 'So, in my opinion, the best is to combine both.']] },
});
