// Health, weather, travel, work, free-time, home, feelings and clothes units for Cantonese.
// Words and constructions are standard Hong Kong Cantonese; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, describe symptoms and ask for medicine.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
  travel: ['Getting around: transport and hotels', 'Take transport, ask the way and check in.'],
  work: ['Jobs: what you do and where', 'Ask and say what people do for a living and where they work.'],
  leisure: ['Hobbies: play, like, how often', 'Talk about hobbies, what you like doing and how often you do it.'],
  home: ['Describing your home: there is, rooms, renting', 'Describe where you live: the rooms, the furniture and the rent.'],
  emotions: ['Saying how you feel', 'Say how you feel, ask what’s wrong and say what you are afraid of.'],
  clothes: ['Wearing, putting on and taking off', 'Name clothes and say what you are wearing.'],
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

const yue = topics('yue', 14,
  { cat: 'health', title: '我頭痛: health', can: ['Say 我頭痛, 我肚痛', 'Say 我發燒, 我咳', 'Say 去睇醫生, 食藥'],
    words: [['頭', 'head', 'tau4'], ['肚', 'belly; stomach', 'tou5'], ['牙', 'tooth', 'ngaa4'], ['喉嚨', 'throat', 'hau4 lung4'], ['發燒', 'to have a fever', 'faat3 siu1', 'v'], ['咳', 'to cough', 'kat1', 'v']],
    sum: 'body part + 痛: 我頭痛 (I have a headache), 我肚痛 (my stomach hurts); 我發燒 (I have a fever); 睇醫生 (see a doctor); 食藥 (take medicine: “eat medicine”).',
    body: ['**What hurts**: body part + *痛*: *頭痛*, *肚痛*, *牙痛*, *喉嚨痛*.', '**Symptoms**: *發燒* (fever), *咳* (cough), *流鼻水* (runny nose).', '**The doctor**: going to the doctor is *睇醫生* (“see doctor”); medicine is “eaten”: *食藥*.'],
    ex: [['我頭痛，仲有啲發燒。', 'ngo5 tau4 tung3, zung6 jau5 di1 faat3 siu1. — I have a headache and a bit of a fever.'], ['你要去睇醫生。', 'nei5 jiu3 heoi3 tai2 ji1 sang1. — You need to see a doctor.']],
    drills: [{ p: 'headache: 頭___', a: ['痛', 'tung3', 'tung'] }, { p: 'to have a fever: ___', a: ['發燒', 'faat3 siu1', 'faat siu', 'fat siu'] }, { p: 'see a doctor: ___醫生', a: ['睇', 'tai2', 'tai'] }] },
  { cat: 'weather', title: '今日天氣點呀? Weather', can: ['Ask 今日天氣點呀?', 'Say 好熱, 好凍, 落緊雨', 'Talk about 打風 (typhoons)'],
    words: [['天氣', 'weather', 'tin1 hei3'], ['落雨', 'to rain', 'lok6 jyu5', 'v'], ['熱', 'hot', 'jit6', 'adj'], ['凍', 'cold', 'dung3', 'adj'], ['風', 'wind', 'fung1'], ['打風', 'a typhoon strikes', 'daa2 fung1', 'v'], ['遮', 'umbrella', 'ze1']],
    sum: '今日天氣點呀? (how’s the weather today?) — 好熱 (very hot), 好凍 (very cold); 落緊雨 (it’s raining); 打風 (a typhoon is hitting).',
    body: ['**Asking**: *今日天氣點呀?* — *好熱*, *好凍*, *好大風* (very windy).', '**Rain** with the progressive *緊*: *落緊雨* (it’s raining); take a *遮* (umbrella).', '**Typhoons**: *打風* (a typhoon strikes); *八號風球* (typhoon signal no. 8) closes schools and offices.'],
    ex: [['今日好熱呀！', 'gam1 jat6 hou2 jit6 aa3! — It’s really hot today!'], ['出面落緊雨，記得帶遮。', 'ceot1 min6 lok6 gan2 jyu5, gei3 dak1 daai3 ze1. — It’s raining outside; remember to take an umbrella.']],
    drills: [{ p: 'It’s raining: 落緊___', a: ['雨', 'jyu5', 'jyu'] }, { p: 'cold: ___', a: ['凍', 'dung3', 'dung'] }, { p: 'umbrella: ___', a: ['遮', 'ze1', 'ze'] }] },
  { cat: 'travel', title: '搭地鐵: travel', can: ['Say 搭地鐵, 搭巴士', 'Ask 去 … 點行呀?', 'Say 我想訂房'],
    words: [['機場', 'airport', 'gei1 coeng4'], ['護照', 'passport', 'wu6 ziu3'], ['酒店', 'hotel', 'zau2 dim3'], ['地鐵', 'MTR; metro', 'dei6 tit3'], ['巴士', 'bus', 'baa1 si2'], ['行李', 'luggage', 'hang4 lei5']],
    sum: '搭 + vehicle (take): 搭地鐵, 搭巴士, 搭飛機; 去機場點行呀? (how do I get to the airport?); 我想訂房 (I’d like to book a room).',
    body: ['**Taking transport**: *搭* + vehicle: *搭地鐵*, *搭巴士*, *搭飛機* (fly).', '**Directions**: *去 … 點行呀?* (how do I get to …?); *喺邊度落車?* (where do I get off?).', '**At the hotel**: *我想訂房* (I’d like to book a room); *我有預訂* (I have a reservation).'],
    ex: [['去機場點行呀？', 'heoi3 gei1 coeng4 dim2 haang4 aa3? — How do I get to the airport?'], ['我哋搭地鐵去啦。', 'ngo5 dei6 daap3 dei6 tit3 heoi3 laa1. — Let’s take the MTR there.']],
    drills: [{ p: 'take the MTR: ___地鐵', a: ['搭', 'daap3', 'daap'] }, { p: 'passport: ___', a: ['護照', 'wu6 ziu3', 'wu ziu'] }, { p: 'airport: ___', a: ['機場', 'gei1 coeng4', 'gei coeng'] }] },
  { cat: 'work', title: '你做咩工作㗎? Work', can: ['Ask 你做咩工作㗎?', 'Say 我做老師', 'Say 我喺寫字樓返工'],
    words: [['工作', 'job; work', 'gung1 zok3'], ['老師', 'teacher', 'lou5 si1'], ['護士', 'nurse', 'wu6 si6'], ['寫字樓', 'office', 'se2 zi6 lau4'], ['公司', 'company', 'gung1 si1'], ['老闆', 'boss', 'lou5 baan2']],
    sum: '你做咩工作㗎? (what work do you do?); 做 + job: 我做老師 (I’m a teacher); 喺 … 返工: 我喺寫字樓返工 (I work in an office).',
    body: ['**Asking**: *你做咩工作㗎?* or *你做邊行㗎?* (what line are you in?).', '**Saying your job** with *做*: *我做老師*, *我做護士*.', '**Where**: *喺 … 返工*: *我喺寫字樓返工*; finishing work is *放工*.'],
    ex: [['我做老師。', 'ngo5 zou6 lou5 si1. — I’m a teacher.'], ['我喺中環一間公司返工。', 'ngo5 hai2 zung1 waan4 jat1 gaan1 gung1 si1 faan1 gung1. — I work at a company in Central.']],
    drills: [{ p: 'I’m a teacher: 我___老師', a: ['做', 'zou6', 'zou'] }, { p: 'office: ___', a: ['寫字樓', 'se2 zi6 lau4', 'se zi lau'] }, { p: 'boss: ___', a: ['老闆', 'lou5 baan2', 'lou baan'] }] },
  { cat: 'leisure', title: '得閒做咩? Hobbies', can: ['Ask 你得閒做咩呀?', 'Say 我鍾意行山', 'Say 一個禮拜一次'],
    words: [['得閒', 'free; not busy', 'dak1 haan4', 'adj'], ['鍾意', 'to like', 'zung1 ji3', 'v'], ['行山', 'to go hiking', 'haang4 saan1', 'v'], ['睇戲', 'to watch a film', 'tai2 hei3', 'v'], ['踢波', 'to play football', 'tek3 bo1', 'v'], ['游水', 'to swim', 'jau4 seoi2', 'v']],
    sum: '你得閒做咩呀? (what do you do when you’re free?); 鍾意 + verb: 我鍾意行山 (I like hiking); 一個禮拜一次 (once a week).',
    body: ['**Free time**: *你得閒做咩呀?*', '**Liking**: *鍾意* + verb: *我鍾意行山*, *我鍾意睇戲*; football is “kicked”: *踢波*.', '**How often**: *日日* (every day), *一個禮拜一次* (once a week), *間中* (now and then).'],
    ex: [['我鍾意行山。', 'ngo5 zung1 ji3 haang4 saan1. — I like hiking.'], ['我一個禮拜踢一次波。', 'ngo5 jat1 go3 lai5 baai3 tek3 jat1 ci3 bo1. — I play football once a week.']],
    drills: [{ p: 'to like: ___', a: ['鍾意', 'zung1 ji3', 'zung ji', 'jung yi'] }, { p: 'go hiking: ___山', a: ['行', 'haang4', 'haang'] }, { p: 'watch a film: 睇___', a: ['戲', 'hei3', 'hei'] }] },
  { cat: 'home', title: '我屋企: home', can: ['Name rooms and furniture', 'Use 有 and classifiers 間, 張', 'Say 我租屋住'],
    words: [['房', 'room; bedroom', 'fong2'], ['廚房', 'kitchen', 'cyu4 fong2'], ['廁所', 'toilet; bathroom', 'ci3 so2'], ['床', 'bed', 'cong4'], ['窗', 'window', 'coeng1'], ['租金', 'rent', 'zou1 gam1']],
    sum: '有 = there is / has: 廚房有張大枱 (there’s a big table in the kitchen); 我屋企有兩間房 (my home has two bedrooms); 我租屋住 (I rent my flat).',
    body: ['**There is / has**: *有*: *我屋企有兩間房*, *廚房有張大枱*.', '**Classifiers**: *間* for rooms (*兩間房*), *張* for flat things such as tables and beds (*一張床*).', '**Renting**: *我租屋住*; *租金幾多錢?* (how much is the rent?).'],
    ex: [['我屋企有兩間房。', 'ngo5 uk1 kei2 jau5 loeng5 gaan1 fong2. — My home has two bedrooms.'], ['我租屋住，租金好貴。', 'ngo5 zou1 uk1 zyu6, zou1 gam1 hou2 gwai3. — I rent my flat, and the rent is very expensive.']],
    drills: [{ p: 'kitchen: ___', a: ['廚房', 'cyu4 fong2', 'cyu fong'] }, { p: 'two rooms: 兩___房', a: ['間', 'gaan1', 'gaan'] }, { p: 'I rent my flat: 我___屋住', a: ['租', 'zou1', 'zou'] }] },
  { cat: 'emotions', title: '咩事呀? Feelings', can: ['Say 我好開心, 我好攰', 'Say 我驚狗', 'Ask 咩事呀?'],
    words: [['開心', 'happy', 'hoi1 sam1', 'adj'], ['唔開心', 'unhappy; upset', 'm4 hoi1 sam1', 'adj'], ['攰', 'tired', 'gui6', 'adj'], ['嬲', 'angry', 'nau1', 'adj'], ['驚', 'to be afraid of', 'geng1', 'v'], ['狗', 'dog', 'gau2']],
    sum: '好 + feeling: 我好開心 (I’m very happy), 我好攰 (I’m very tired), 佢好嬲 (she’s very angry); 驚 + thing: 我驚狗 (I’m afraid of dogs); 咩事呀? (what’s wrong?).',
    body: ['**好 + feeling**: *我好開心*, *我好攰*, *佢好嬲*; a plain statement needs *好* or another adverb.', '**Afraid of**: *驚* + thing: *我驚狗*.', '**Asking**: *咩事呀?* (what’s the matter?), *你冇事吖嘛?* (are you OK?).'],
    ex: [['今日我好攰。', 'gam1 jat6 ngo5 hou2 gui6. — I’m very tired today.'], ['我細個好驚狗。', 'ngo5 sai3 go3 hou2 geng1 gau2. — As a child I was very afraid of dogs.']],
    drills: [{ p: 'happy: ___', a: ['開心', 'hoi1 sam1', 'hoi sam'] }, { p: 'I’m afraid of dogs: 我___狗', a: ['驚', 'geng1', 'geng'] }, { p: 'tired: ___', a: ['攰', 'gui6', 'gui'] }] },
  { cat: 'clothes', title: '著衫: clothes', can: ['Choose 著 or 戴', 'Say 入屋要除鞋', 'Ask 可唔可以試吓?'],
    words: [['衫', 'clothes; top', 'saam1'], ['褲', 'trousers', 'fu3'], ['裙', 'skirt; dress', 'kwan4'], ['鞋', 'shoes', 'haai4'], ['帽', 'hat', 'mou2'], ['外套', 'jacket; coat', 'ngoi6 tou3'], ['碼', 'size', 'maa5']],
    sum: '著 (wear clothes and shoes): 著衫, 著鞋; 戴 (wear on the head or face): 戴帽; 除 (take off): 除鞋; 可唔可以試吓? (can I try it on?).',
    body: ['**著** for clothes and shoes: *著衫*, *著褲*, *著鞋*.', '**戴** for things on your head or face: *戴帽*, *戴眼鏡* (glasses).', '**除** to take off: *入屋要除鞋*; in a shop: *可唔可以試吓?*, *有冇大啲嘅碼?* (do you have a bigger size?).'],
    ex: [['今日好凍，記得著多件衫。', 'gam1 jat6 hou2 dung3, gei3 dak1 zoek3 do1 gin6 saam1. — It’s cold today; remember to put on an extra layer.'], ['入屋要除鞋。', 'jap6 uk1 jiu3 ceoi4 haai4. — Take off your shoes when you go inside.']],
    drills: [{ p: 'wear a hat: ___帽', a: ['戴', 'daai3', 'daai'] }, { p: 'wear clothes: ___衫', a: ['著', 'zoek3', 'zoek', 'jeuk'] }, { p: 'take off shoes: ___鞋', a: ['除', 'ceoi4', 'ceoi', 'cheui'] }] });

export const EXT_TOPICS_14 = { yue };
