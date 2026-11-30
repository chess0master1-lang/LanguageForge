// Gap-fill topic units: clothes for Telugu, Nepali, Levantine and Egyptian Arabic; travel for Armenian; feelings for Levantine Arabic.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  travel: ['Getting around: transport and hotels', 'Take transport, ask the way and check in.'],
  emotions: ['Saying how you feel', 'Say how you feel, ask what’s wrong and say what you are afraid of.'],
  clothes: ['Wearing, putting on and taking off', 'Name clothes, including traditional dress, and say what you are wearing.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    const gid = s.cat === 'emotions' ? `${id}-topic-feelings` : `${id}-topic-${s.cat}`;
    out.grammar.push({ id: gid, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const te = topics('te', 20,
  { cat: 'clothes', title: 'బట్టలు: clothes', can: ['Name everyday and Telugu clothes', 'Choose వేసుకోవడం or కట్టుకోవడం', 'Say చెప్పులు బయట వదలండి'],
    words: [['బట్టలు', 'clothes', 'baṭṭalu'], ['చొక్కా', 'shirt', 'cokkā'], ['ప్యాంటు', 'trousers', 'pyāṇṭu'], ['చీర', 'sari', 'cīra'], ['పంచె', 'pancha (dhoti)', 'pan̄ce'], ['చెప్పులు', 'sandals; footwear', 'ceppulu'], ['టోపీ', 'hat; cap', 'ṭōpī']],
    sum: 'వేసుకోవడం (put on: shirts, trousers): నేను చొక్కా వేసుకున్నాను (I’ve put on a shirt); కట్టుకోవడం (tie on: sari, pancha): ఆమె చీర కట్టుకుంది (she’s wearing a sari).',
    body: ['**Two “wear” verbs**: *వేసుకోవడం* for shirts and trousers (*చొక్కా వేసుకున్నాను*), *కట్టుకోవడం* (tie on) for the sari and pancha (*చీర కట్టుకుంది*).', '**Footwear** stays outside homes and temples: *చెప్పులు బయట వదలండి*.', '**Dress**: women wear the *చీర*; men often wear a white *పంచె* at festivals.'],
    ex: [['ఈ రోజు ఆమె పట్టు చీర కట్టుకుంది.', 'ī rōju āme paṭṭu cīra kaṭṭukundi. — Today she’s wearing a silk sari.'], ['చెప్పులు బయట వదలండి.', 'ceppulu bayaṭa vadalaṇḍi. — Please leave your sandals outside.']],
    drills: [{ p: 'shirt: ___', a: ['చొక్కా', 'cokkā', 'chokka', 'cokka'] }, { p: 'sari: ___', a: ['చీర', 'cīra', 'cheera', 'chira'] }, { p: 'She’s wearing a sari: ఆమె చీర ___', a: ['కట్టుకుంది', 'kaṭṭukundi', 'kattukundi'] }] });

const ne = topics('ne', 22,
  { cat: 'clothes', title: 'लुगा: clothes', can: ['Name everyday and Nepali clothes', 'Say म ज्याकेट लगाउँछु', 'Say जुत्ता फुकाल्नुहोस्'],
    words: [['लुगा', 'clothes', 'lugā'], ['कमिज', 'shirt', 'kamij'], ['पाइन्ट', 'trousers', 'pāinṭ'], ['सारी', 'sari', 'sārī'], ['जुत्ता', 'shoes', 'juttā'], ['ढाका टोपी', 'Dhaka topi (Nepali cap)', 'ḍhākā ṭopī'], ['दौरा सुरुवाल', 'daura suruwal (men’s traditional dress)', 'daurā suruwāl']],
    sum: 'लगाउनु (put on; wear): म ज्याकेट लगाउँछु (I’ll put on a jacket); फुकाल्नु (take off): जुत्ता फुकाल्नुहोस् (please take off your shoes).',
    body: ['**Wearing**: *लगाउनु*: *म कमिज लगाउँछु*, *टोपी लगाउनु*.', '**Taking off**: *फुकाल्नु*: *जुत्ता फुकाल्नुहोस्* (please take off your shoes).', '**National dress**: men’s *दौरा सुरुवाल* with a *ढाका टोपी*; women often wear a *सारी* or a *कुर्ता*.'],
    ex: [['आज जाडो छ, म ज्याकेट लगाउँछु।', 'āja jāḍo cha, ma jyākeṭ lagāũchu. — It’s cold today; I’ll put on a jacket.'], ['कृपया जुत्ता फुकाल्नुहोस्।', 'kṛpayā juttā phukālnuhos. — Please take off your shoes.']],
    drills: [{ p: 'shoes: ___', a: ['जुत्ता', 'juttā', 'jutta'] }, { p: 'clothes: ___', a: ['लुगा', 'lugā', 'luga'] }, { p: 'Please take off your shoes: जुत्ता ___', a: ['फुकाल्नुहोस्', 'phukālnuhos', 'phukalnuhos'] }] });

const hy = topics('hy', 21,
  { cat: 'travel', title: 'Ինչպե՞ս հասնեմ: travel', can: ['Ask Ինչպե՞ս հասնեմ …', 'Say ավտոբուսով, գնացքով', 'Buy a տոմս'],
    words: [['օդանավակայան', 'airport', 'odanavakayan'], ['անձնագիր', 'passport', 'andznagir'], ['հյուրանոց', 'hotel', 'hyuranots'], ['ավտոբուս', 'bus', 'avtobus'], ['գնացք', 'train', 'gnatsk'], ['տոմս', 'ticket', 'toms'], ['ճամպրուկ', 'suitcase', 'champruk']],
    sum: 'Ինչպե՞ս հասնեմ … (how do I get to …?); the instrumental -ով (by): ավտոբուսով, գնացքով; Մեկ տոմս մինչև Գյումրի (one ticket to Gyumri).',
    body: ['**Asking the way**: *Ինչպե՞ս հասնեմ օդանավակայան* (how do I get to the airport?).', '**By transport** with the instrumental *-ով*: *ավտոբուսով*, *գնացքով*, *մետրոյով*.', '**Tickets and hotels**: *Մեկ տոմս մինչև Գյումրի, խնդրում եմ*; *Ես սենյակ եմ ամրագրել* (I have booked a room).'],
    ex: [['Ինչպե՞ս հասնեմ օդանավակայան։', 'Inchpes hasnem odanavakayan? — How do I get to the airport?'], ['Մեկ տոմս մինչև Գյումրի, խնդրում եմ։', 'Mek toms minchev Gyumri, khndrum em. — One ticket to Gyumri, please.']],
    drills: [{ p: 'passport: ___', a: ['անձնագիր', 'andznagir'] }, { p: 'ticket: ___', a: ['տոմս', 'toms'] }, { p: 'by bus: ավտոբուս___', a: ['ով', 'ov'] }] });

const apc = topics('apc', 30,
  { cat: 'emotions', title: 'شو صار؟ Feelings', can: ['Say أنا مبسوط, أنا زعلان', 'Say أنا خايف من الكلاب', 'Ask شو صار؟ شو بك؟'],
    words: [['مبسوط', 'happy; pleased', 'mabsūṭ', 'adj'], ['زعلان', 'upset; sad', 'zaʿlān', 'adj'], ['معصّب', 'angry; worked up', 'mʿaṣṣab', 'adj'], ['خايف', 'afraid', 'khāyef', 'adj'], ['قلقان', 'worried', 'ʾalʾān', 'adj'], ['كلب', 'dog', 'kalb']],
    sum: 'أنا مبسوط / مبسوطة (I’m happy); أنا زعلان (I’m upset); أنا خايف من الكلاب (I’m afraid of dogs); شو صار؟ (what happened?); شو بك؟ (what’s wrong?).',
    body: ['**Feelings as adjectives**, with no “to be”: *أنا مبسوط*, *هي زعلانة* (she’s upset); add *-ة* for a woman.', '**Afraid of**: *خايف من*: *أنا خايف من الكلاب*.', '**Asking**: *شو صار؟* (what happened?), *شو بك؟* (what’s wrong? to a man), *ليش زعلان؟* (why are you upset?).'],
    ex: [['اليوم أنا كتير مبسوط.', 'il-yōm ana ktīr mabsūṭ — Today I’m very happy.'], ['أنا خايفة من الكلاب.', 'ana khāyfe min il-klāb — I’m afraid of dogs.']],
    drills: [{ p: 'happy: ___', a: ['مبسوط', 'mabsūṭ', 'mabsut'] }, { p: 'I’m afraid of dogs: أنا خايف ___ الكلاب', a: ['من', 'min'] }, { p: 'What happened?: شو ___؟', a: ['صار', 'ṣār', 'sar'] }] },
  { cat: 'clothes', title: 'لبس وشلح: clothes', can: ['Say لبست كنزة', 'Say اشلح كندرتك', 'Ask فيني جرّبها؟'],
    words: [['جاكيت', 'jacket', 'jākēt'], ['فستان', 'dress', 'fustān'], ['كنزة', 'sweater; jumper', 'kanze'], ['كلسات', 'socks', 'kalsāt'], ['صندل', 'sandals', 'ṣandal'], ['برنيطة', 'hat', 'burnēṭa']],
    sum: 'لبس (put on; wear): لبست كنزة (I put on a jumper); لابس = wearing; شلح (take off): اشلح كندرتك (take off your shoes); فيني جرّبها؟ (can I try it on?).',
    body: ['**Wearing**: *لبس / يلبس*: *لبست كنزة*; *لابس* = wearing: *هو لابس جاكيت*.', '**Taking off**: *شلح*: *اشلح كندرتك* (take off your shoes).', '**In the shop**: *فيني جرّبها؟* (can I try it on?), *شو قياسك؟* (what’s your size?).'],
    ex: [['لبست كنزة لأنو الدني برد.', 'lbist kanze laʾinno id-dinye bard — I put on a jumper because it’s cold.'], ['فيني جرّب هالفستان؟', 'fīni jarrib hal-fustān? — Can I try on this dress?']],
    drills: [{ p: 'dress: ___', a: ['فستان', 'fustān', 'fustan'] }, { p: 'socks: ___', a: ['كلسات', 'kalsāt', 'kalsat'] }, { p: 'Can I try it on?: فيني ___ها؟', a: ['جرّب', 'جرب', 'jarrib'] }] });

const arz = topics('arz', 45,
  { cat: 'clothes', title: 'لبس وقلع: clothes', can: ['Say لبست الجاكتة', 'Say اقلع الجزمة', 'Ask ممكن أقيسها؟'],
    words: [['جاكتة', 'jacket', 'jakitta'], ['بلوزة', 'blouse', 'bilūza'], ['جيبة', 'skirt', 'jība'], ['طاقية', 'cap', 'ṭaʾiyya'], ['شبشب', 'slippers; flip-flops', 'shibshib'], ['جلابية', 'galabeya (long robe)', 'gallabiyya'], ['شراب', 'socks', 'shurāb']],
    sum: 'لبس (put on; wear): لبست الجاكتة (I put on the jacket); لابس = wearing; قلع (take off): اقلع الجزمة (take off your shoes); ممكن أقيسها؟ (can I try it on?).',
    body: ['**Wearing**: *لبس / يلبس*: *لبست الجاكتة*; *لابس / لابسة* = wearing: *هي لابسة جيبة*.', '**Taking off**: *قلع*: *اقلع الجزمة*, *اقلع الجاكتة*.', '**In the shop**: *ممكن أقيسها؟* (can I try it on?), *مقاسك كام؟* (what’s your size?).'],
    ex: [['لبست الجاكتة عشان الجو برد.', 'libist il-jakitta ʿashān ig-gaww bard — I put on the jacket because it’s cold.'], ['ممكن أقيس البنطلون ده؟', 'mumkin aʾīs il-banṭalōn da? — Can I try on these trousers?']],
    drills: [{ p: 'skirt: ___', a: ['جيبة', 'jība', 'jiba', 'giba'] }, { p: 'Take off your shoes: ___ الجزمة', a: ['اقلع', 'iʾlaʿ', 'ila3', 'ilaa'] }, { p: 'slippers: ___', a: ['شبشب', 'shibshib'] }] });

export const EXT_TOPICS_15 = { te, ne, hy, apc, arz };
