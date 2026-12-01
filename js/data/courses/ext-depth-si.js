import { depthBlock } from './_depth.js';

// Sinhala B2 → C1 depth (connectors, argument, hedging with the hearsay particle lu, disagreement) with a C1 opinion
// text, in spoken style. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_SI = depthBlock('si', 21, {
  conn: { label: '-ත්, -න්න, ඒ නිසා', can: ['Use the concessive -at (even though)', 'Use the infinitive -nna for purpose', 'Use ē nisā, ēt, ē vagēma'],
    words: [ ['ඒත්', 'but', 'conj', 'ēt'], ['ඒ වගේම', 'likewise; moreover', 'phrase', 'ē vagēma']],
    summary: 'වැස්ස තිබුණත් අපි ඇවිදින්න ගියා (even though it was raining, we went for a walk); පරක්කු නොවෙන්න මම කලින් නැගිටිනවා (I get up early so as not to be late).',
    body: ['**Even though**: past form + *-ත්*: *තිබුණත්* (even though there was).', '**Purpose**: infinitive *-න්න*: *ඇවිදින්න* (to walk), *නොවෙන්න* (so as not to become).', '**Linking**: *ඒ නිසා* (so, that is why), *ඒත්* (but), *ඒ වගේම* (likewise, moreover).'],
    ex: [['වැස්ස තිබුණත් අපි ඇවිදින්න ගියා.', 'væssa tibuṇat api ævidinna giyā. — Even though it was raining, we went for a walk.'], ['පරක්කු නොවෙන්න මම කලින් නැගිටිනවා.', 'parakku novenna mama kalin nægiṭinavā. — I get up early so as not to be late.']],
    drills: [['that is why: ඒ ___', ['නිසා', 'nisā', 'nisa']], ['but: ___', ['ඒත්', 'ēt', 'eth']]] },
  arg: { can: ['Use eka pættakin … anek pætten', 'Use magē adahasa nam, keṭiyen'],
    words: [['එක පැත්තකින්', 'on the one hand', 'phrase', 'eka pættakin'], ['අනෙක් පැත්තෙන්', 'on the other hand', 'phrase', 'anek pætten'], ['මගේ අදහස නම්', 'in my opinion', 'phrase', 'magē adahasa nam'], ['කෙටියෙන්', 'in short', 'adv', 'keṭiyen']],
    summary: 'පළමුව, දෙවනුව; එක පැත්තකින් … අනෙක් පැත්තෙන්; මගේ අදහස නම්; ඒ නිසා; කෙටියෙන්.',
    body: ['**Ordering**: *පළමුව, දෙවනුව, ඒ වගේම, අන්තිමට* (finally).', '**Balancing**: *එක පැත්තකින් …, අනෙක් පැත්තෙන් …*.', '**Positioning**: *මගේ අදහස නම්* (in my opinion), *උදාහරණයක් විදියට*, *ඒ නිසා* (so), *කෙටියෙන්* (in short).'],
    ex: [['එක පැත්තකින් ලොකු නගරයේ රැකියා තියෙනවා, අනෙක් පැත්තෙන් එහේ ජීවත් වෙන්න වියදම් වැඩියි.', 'eka pættakin loku nagarayē rækiyā tiyenavā, anek pætten ehē jīvat venna viyadam væḍiyi. — On the one hand the big city has jobs; on the other, living there costs more.'], ['මගේ අදහස නම් අධ්‍යාපනය තමයි වැදගත්ම.', 'magē adahasa nam adhyāpanaya tamayi vædagatma. — In my opinion, education is the most important.']],
    drills: [['in short: ___', ['කෙටියෙන්', 'keṭiyen', 'ketiyen']], ['on the other hand: ___ පැත්තෙන්', ['අනෙක්', 'anek']]] },
  hedge: { label: 'සමහරවිට, වගේ, ලු', can: ['Use samaharaviṭa and … vagē', 'Report hearsay with the particle lu'],
    words: [['සමහරවිට', 'maybe; perhaps', 'adv', 'samaharaviṭa'], ['ලු', 'reportedly (hearsay particle)', 'part', 'lu']],
    summary: 'සමහරවිට (maybe); … වගේ (it seems …); … ලු (reportedly).',
    body: ['**Probability**: *අනිවාර්යයෙන්ම* (certainly), *සමහරවිට* (maybe).', '**Seeming**: … *වගේ* (it looks like).', '**Hearsay**: sentence-final *ලු* marks what others said: *අවුරුදු දාහක් ලු*.'],
    ex: [['රැස්වීම කල් දායි වගේ.', 'ræsvīma kal dāyi vagē. — It looks like the meeting will be postponed.'], ['මේ පන්සලට අවුරුදු දාහක් ලු.', 'mē pansalaṭa avurudu dāhak lu. — This temple is reportedly a thousand years old.']],
    drills: [['maybe: ___', ['සමහරවිට', 'samaharaviṭa', 'samaharavita']], ['reportedly (particle): ___', ['ලු', 'lu']]] },
  dis: { label: 'ඇත්ත … ඒත්', can: ['Concede with … bava ætta, ēt', 'Disagree with sampūrṇayen ekaṅga næhæ'],
    words: [['එකඟ', 'in agreement', 'adj', 'ekaṅga']],
    summary: 'මිල වැඩි බව ඇත්ත, ඒත් වටිනවා (it’s true the price is high, but it’s worth it); මම සම්පූර්ණයෙන් එකඟ නැහැ (I don’t fully agree).',
    body: ['**Concede, then counter**: *… බව ඇත්ත, ඒත් …*.', '**Disagree politely**: *මම සම්පූර්ණයෙන් එකඟ නැහැ*, *මම මේක ටිකක් වෙනස් විදියට දකිනවා*.', '**Steer the discussion**: *ප්‍රධාන කාරණයට ආපහු යමු* (let’s go back to the main point).'],
    ex: [['මිල වැඩි බව ඇත්ත, ඒත් වටිනවා.', 'mila væḍi bava ætta, ēt vaṭinavā. — It’s true the price is high, but it’s worth it.'], ['මම ඔයා එක්ක සම්පූර්ණයෙන් එකඟ නැහැ.', 'mama oyā ekka sampūrṇayen ekaṅga næhæ. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['එකඟ', 'ekaṅga', 'ekanga']], ['true: ___', ['ඇත්ත', 'ætta', 'aththa']]] },
  text: { title: 'අන්තර්ජාල අධ්‍යාපනය: අදහසක්', paras: [
    ['එක පැත්තකින් අන්තර්ජාල අධ්‍යාපනය ගම්වල ළමයින්ට ඉගෙන ගන්න අවස්ථාවක් දුන්නා, අනෙක් පැත්තෙන් හැම ගෙදරකම හොඳ අන්තර්ජාලය නැහැ.', 'eka pættakin antarjāla adhyāpanaya gamvala ḷamayinṭa igena ganna avasthāvak dunnā, anek pætten hæma gedarakama hoňda antarjālaya næhæ. — On the one hand, online learning gave village children a chance to study; on the other, not every home has good internet.'],
    ['වීඩියෝවලින් ගොඩක් දේවල් ඉගෙන ගන්න පුළුවන් වුණත්, ගුරුවරයාගේ තැන වෙන කිසිම දෙයකට ගන්න බැහැ.', 'vīḍiyōvalin goḍak dēval igena ganna puḷuvan vuṇat, guruvarayāgē tæna vena kisima deyakaṭa ganna bæhæ. — Even though a lot can be learned from videos, nothing else can take the teacher’s place.'],
    ['ඒ නිසා මගේ අදහස නම් දෙකම එකට ගන්න එක තමයි හොඳම.', 'ē nisā magē adahasa nam dekama ekaṭa ganna eka tamayi hoňdama. — So, in my opinion, taking both together is best.']] },
});
