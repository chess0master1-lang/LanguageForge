import { depthBlock } from './_depth.js';

// Mongolian (Khalkha, Cyrillic) B2 → C1 depth (connectors, argument, hedging with гэнэ, disagreement) with a C1 opinion
// text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MN = depthBlock('mn', 21, {
  conn: { label: 'Ч, үл харгалзан, тулд', can: ['Use -сан ч (even though) and -ыг үл харгалзан (despite)', 'Use -хын тулд for purpose', 'Use tiimees, kharin ch, üünees gadna'],
    words: [['үл харгалзан', 'despite; regardless of', 'phrase', 'ül khargalzan'], ['тулд', 'in order to (after -хын)', 'postp', 'tuld'], ['үүнээс гадна', 'besides; moreover', 'phrase', 'üünees gadna']],
    summary: 'Бороо орж байсан ч бид зугаалахаар гарсан (even though it was raining, we went out for a walk); Би хоцрохгүйн тулд эрт босдог (I get up early so as not to be late).',
    body: ['**Even though**: verb + *-сан ч*; **despite**: *-ыг / -ийг үл харгалзан*.', '**Purpose**: *-хын тулд* (in order to), negative *-хгүйн тулд*: *хоцрохгүйн тулд*.', '**Linking**: *тиймээс* (therefore), *харин ч* (on the contrary, rather), *үүнээс гадна* (moreover).'],
    ex: [['Бороо орж байсан ч бид зугаалахаар гарсан.', 'Boroo orj baisan ch bid zugaalakhaar garsan. — Even though it was raining, we went out for a walk.'], ['Бороо орсныг үл харгалзан тоглолт болсон.', 'Boroo orsnyg ül khargalzan togloolt bolson. — Despite the rain, the match took place.'], ['Би хоцрохгүйн тулд эрт босдог.', 'Bi khotsrokhgüin tuld ert bosdog. — I get up early so as not to be late.']],
    drills: [['therefore: ___', ['тиймээс', 'tiimees']], ['in order to: -хын ___', ['тулд', 'tuld']]] },
  arg: { can: ['Use neg talaas … nögöö talaas', 'Use minii bodloor, tovchkhondoo'],
    words: [['нэг талаас', 'on the one hand', 'phrase', 'neg talaas'], ['нөгөө талаас', 'on the other hand', 'phrase', 'nögöö talaas'], ['миний бодлоор', 'in my opinion', 'phrase', 'minii bodloor'], ['товчхондоо', 'in short', 'adv', 'tovchkhondoo']],
    summary: 'Нэгдүгээрт, хоёрдугаарт; нэг талаас … нөгөө талаас; миний бодлоор; тиймээс; товчхондоо.',
    body: ['**Ordering**: *нэгдүгээрт, хоёрдугаарт, үүнээс гадна, эцэст нь* (finally).', '**Balancing**: *нэг талаас …, нөгөө талаас …*.', '**Positioning**: *миний бодлоор* (in my opinion), *жишээлбэл*, *тиймээс* (therefore), *товчхондоо* (in short).'],
    ex: [['Нэг талаас, том хот ажлын байр санал болгодог, нөгөө талаас, тэнд амьдрал үнэтэй.', 'Neg talaas, tom khot ajlyn bair sanal bolgodog, nögöö talaas, tend amidral ünetei. — On the one hand a big city offers jobs; on the other, life there is expensive.'], ['Миний бодлоор боловсрол хамгийн чухал.', 'Minii bodloor bolovsrol khamgiin chukhal. — In my opinion, education matters most.']],
    drills: [['in my opinion: миний ___', ['бодлоор', 'bodloor']], ['on the other hand: ___ талаас', ['нөгөө', 'nögöö', 'nogoo']]] },
  hedge: { label: 'Магадгүй, бололтой, гэнэ', can: ['Use magadgüi and bololtoi', 'Report hearsay with the particle gene'],
    words: [['магадгүй', 'perhaps', 'adv', 'magadgüi'], ['бололтой', 'apparently; it seems', 'adv', 'bololtoi'], ['гэнэ', 'reportedly (hearsay particle)', 'part', 'gene']],
    summary: 'Магадгүй (perhaps); … бололтой (it seems …); … гэнэ (reportedly …).',
    body: ['**Probability**: *гарцаагүй* (certainly), *магадгүй* (perhaps).', '**Seeming**: verb + *бололтой*: *хойшлогдох бололтой*.', '**Hearsay**: sentence-final *гэнэ* (reportedly), *гэж ярьдаг* (people say).'],
    ex: [['Хурал хойшлогдох бололтой.', 'Khural khoishlogdokh bololtoi. — It seems the meeting will be postponed.'], ['Энэ сүм мянган жилийн настай гэнэ.', 'Ene süm myangan jiliin nastai gene. — This temple is reportedly a thousand years old.']],
    drills: [['perhaps: ___', ['магадгүй', 'magadgüi', 'magadgui']], ['reportedly (particle): ___', ['гэнэ', 'gene']]] },
  dis: { label: 'Үнэн … гэхдээ', can: ['Concede with ünen … gekhdee', 'Disagree with büren sanal niilekhgüi baina'],
    words: [['санал нийлэх', 'to agree', 'v', 'sanal niilekh'], ['эсэргүүцэл', 'objection; opposition', 'n', 'esergüütsel']],
    summary: 'Үнэн, үнэтэй, гэхдээ үнэ цэнэтэй (true, it’s expensive, but it’s worthwhile); Би тантай бүрэн санал нийлэхгүй байна (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Үнэн, …, гэхдээ …*, *Таны зөв, гэвч …*.', '**Disagree politely**: *Би бүрэн санал нийлэхгүй байна*, *Би үүнийг арай өөрөөр харж байна*.', '**Steer the discussion**: *Гол сэдэв рүүгээ буцъя* (let’s go back to the main topic).'],
    ex: [['Үнэн, үнэтэй, гэхдээ үнэ цэнэтэй.', 'Ünen, ünetei, gekhdee üne tsenetei. — True, it’s expensive, but it’s worthwhile.'], ['Би тантай бүрэн санал нийлэхгүй байна.', 'Bi tantai büren sanal niilekhgüi baina. — I don’t entirely agree with you.']],
    drills: [['but: ___', ['гэхдээ', 'gekhdee']], ['true: ___', ['үнэн', 'ünen', 'unen']]] },
  text: { title: 'Зайны сургалт: санал бодол', paras: [
    ['Нэг талаас, зайны сургалт хөдөөгийн сурагчдад шинэ боломж олгосон, нөгөө талаас, айл бүрт сайн интернэт байдаггүй.', 'Neg talaas, zainy surgalt khödöögiin suragchdad shine bolomj olgoson, nögöö talaas, ail bürt sain internet baidaggüi. — On the one hand, distance learning gave rural pupils new opportunities; on the other, not every household has good internet.'],
    ['Видеоноос олон зүйл сурч болох ч багшийг юу ч орлохгүй.', 'Videonoos olon züil surch bolokh ch bagshiig yuu ch orlokhgüi. — Even though much can be learned from videos, nothing replaces the teacher.'],
    ['Тиймээс миний бодлоор хоёуланг нь хослуулах нь хамгийн зөв.', 'Tiimees minii bodloor khoyoulang ni khosluulakh ni khamgiin zöv. — Therefore, in my opinion, combining both is best.']] },
});
