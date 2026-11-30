// Korean units 14–17 and Mandarin units 16–19: core grammar the courses did not yet teach explicitly.
// Korean romanisation follows the Revised Romanisation used in the course; Mandarin uses pinyin with tone marks.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const ko = {
  units: [
    { n: 14, level: 'A1', title: 'Two number systems & counters', goal: 'Count with native and Sino-Korean numbers and the right counters.', can: ['Use 하나, 둘, 셋 and 일, 이, 삼', 'Use counters 개, 명, 살, 시, 분, 원', 'Tell the time and say your age'] },
    { n: 15, level: 'A1', title: 'Saying no: 안, 못, -지 않아요', goal: 'Negate verbs and nouns.', can: ['Use 안 + verb (don’t)', 'Use 못 + verb (can’t)', 'Use 아니에요 with nouns'] },
    { n: 16, level: 'A2', title: 'Want, can & please', goal: 'Say what you want to do, what you can do, and ask politely.', can: ['Use -고 싶어요', 'Use -(으)ㄹ 수 있어요 / 없어요', 'Use -아/어 주세요'] },
    { n: 17, level: 'A2', title: 'Comparisons', goal: 'Compare and say “the most”.', can: ['Use 보다 and 더', 'Use 제일 / 가장', 'Use 만큼 for “as … as”'] },
  ],
  vocab: [
    V('하나', 'one (native)', 'num', 'numbers', 14, { tr: 'hana', forms: ['한'] }), V('둘', 'two (native)', 'num', 'numbers', 14, { tr: 'dul', forms: ['두'] }),
    V('셋', 'three (native)', 'num', 'numbers', 14, { tr: 'set', forms: ['세'] }), V('넷', 'four (native)', 'num', 'numbers', 14, { tr: 'net', forms: ['네'] }),
    V('다섯', 'five (native)', 'num', 'numbers', 14, { tr: 'daseot' }), V('일', 'one (Sino-Korean)', 'num', 'numbers', 14, { tr: 'il', id: 'il-sino' }),
    V('이', 'two (Sino-Korean)', 'num', 'numbers', 14, { tr: 'i', id: 'i-sino' }), V('삼', 'three (Sino-Korean)', 'num', 'numbers', 14, { tr: 'sam' }),
    V('개', 'counter for things', 'n', 'numbers', 14, { tr: 'gae' }), V('명', 'counter for people', 'n', 'numbers', 14, { tr: 'myeong' }),
    V('살', 'years old (with native numbers)', 'n', 'numbers', 14, { tr: 'sal' }), V('원', 'won (currency)', 'n', 'shopping', 14, { tr: 'won' }),
    V('안', 'not (before a verb)', 'adv', 'grammar', 15, { tr: 'an' }), V('못', 'cannot (before a verb)', 'adv', 'grammar', 15, { tr: 'mot' }),
    V('아니에요', 'is not (with nouns)', 'v', 'grammar', 15, { tr: 'anieyo' }), V('수영하다', 'to swim', 'v', 'leisure', 15, { tr: 'suyeonghada' }),
    V('운전하다', 'to drive', 'v', 'travel', 15, { tr: 'unjeonhada' }), V('맵다', 'to be spicy', 'adj', 'food', 15, { tr: 'maepda', forms: ['매워요'] }),
    V('-고 싶어요', 'want to (verb stem + 고 싶어요)', 'phrase', 'grammar', 16, { tr: '-go sipeoyo' }), V('-(으)ㄹ 수 있어요', 'can (verb stem + ㄹ 수 있어요)', 'phrase', 'grammar', 16, { tr: '-(eu)l su isseoyo' }),
    V('-아/어 주세요', 'please do … (for me)', 'phrase', 'grammar', 16, { tr: '-a/eo juseyo' }), V('도와주세요', 'please help me', 'phrase', 'grammar', 16, { tr: 'dowajuseyo' }),
    V('천천히', 'slowly', 'adv', 'essentials', 16, { tr: 'cheoncheonhi' }), V('여행하다', 'to travel', 'v', 'travel', 16, { tr: 'yeohaenghada' }),
    V('보다', 'than (particle)', 'part', 'grammar', 17, { tr: 'boda' }), V('더', 'more', 'adv', 'grammar', 17, { tr: 'deo' }), V('제일', 'the most', 'adv', 'grammar', 17, { tr: 'jeil' }),
    V('가장', 'the most (more formal)', 'adv', 'grammar', 17, { tr: 'gajang' }), V('만큼', 'as … as', 'part', 'grammar', 17, { tr: 'mankeum' }),
  ],
  grammar: [
    { id: 'ko-numbers-counters', u: 14, level: 'A1', title: 'Native and Sino-Korean numbers with counters', summary: 'Native numbers (하나, 둘, 셋…) count things, people, age and hours; Sino-Korean (일, 이, 삼…) count minutes, money, dates and phone numbers.',
      body: ['**Native**: 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열 (to 99). Before a counter, 하나 → **한**, 둘 → **두**, 셋 → **세**, 넷 → **네**, 스물 → **스무**: *사과 두 개* (two apples), *세 명* (three people), *스무 살* (twenty years old), *세 시* (three o’clock).', '**Sino-Korean**: 일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십, 백, 천, 만. Used for **minutes** (*삼십 분*), **money** (*오천 원*), dates (*칠월 사일*), floors and phone numbers.', 'So “3:30” is *세 시 삼십 분* — native hours, Sino-Korean minutes.'],
      examples: [['커피 두 잔 주세요.', 'keopi du jan juseyo — Two coffees, please.'], ['저는 스물다섯 살이에요.', 'jeoneun seumuldaseot sarieyo — I’m twenty-five.'], ['지금 세 시 삼십 분이에요.', 'jigeum se si samsip bunieyo — It’s 3:30 now.']],
      mistakes: [{ wrong: '둘 개', right: '두 개', why: 'Before a counter, 둘 shortens to 두.' }, { wrong: '삼 시', right: '세 시', why: 'Hours use native numbers.' }],
      drills: [{ p: 'two (things): ___ 개', a: ['두', 'du'] }, { p: 'three o’clock: ___ 시', a: ['세', 'se'] }, { p: 'five thousand won: 오___ 원', a: ['천', 'cheon'] }] },
    { id: 'ko-negation', u: 15, level: 'A1', title: 'Negation: 안, 못, -지 않다 and 아니다', summary: '안 + verb = don’t; 못 + verb = can’t; stem + 지 않아요 = don’t (more formal); noun + 이/가 아니에요 = is not.',
      body: ['**안** before the verb: *안 가요* (I don’t go), *안 매워요* (it’s not spicy). With 하다 verbs it goes before 하다: *수영 안 해요*.', '**못** = cannot (inability or circumstances): *못 가요* (I can’t go), *운전 못 해요* (I can’t drive).', '**-지 않아요** is a slightly more formal “don’t”: *가지 않아요*. **-지 못해요** = can’t.', 'Nouns: **이/가 아니에요**: *학생이 아니에요* (I’m not a student).'],
      examples: [['오늘은 학교에 안 가요.', 'oneureun hakgyoe an gayo — I’m not going to school today.'], ['저는 수영을 못 해요.', 'jeoneun suyeongeul mot haeyo — I can’t swim.'], ['이건 제 가방이 아니에요.', 'igeon je gabangi anieyo — This isn’t my bag.']],
      mistakes: [{ wrong: '안 수영해요', right: '수영 안 해요', why: 'With 하다 verbs, 안 goes before 하다.' }],
      drills: [{ p: 'I don’t go: ___ 가요', a: ['안', 'an'] }, { p: 'I can’t go: ___ 가요', a: ['못', 'mot'] }, { p: 'I’m not a student: 학생이 ___', a: ['아니에요', 'anieyo'] }] },
    { id: 'ko-want-can-please', u: 16, level: 'A2', title: '-고 싶다, -(으)ㄹ 수 있다, -아/어 주세요', summary: 'Want to: 가고 싶어요; can: 갈 수 있어요 / 없어요; please: 도와주세요.',
      body: ['**Want to**: stem + **-고 싶어요**: *먹고 싶어요* (I want to eat), *한국에 가고 싶어요*. For someone else: *-고 싶어해요*.', '**Can / can’t**: stem + **-(으)ㄹ 수 있어요 / 없어요**: *갈 수 있어요* (I can go), *읽을 수 없어요* (I can’t read).', '**Please do … for me**: stem + **-아/어 주세요**: *도와주세요* (please help me), *천천히 말해 주세요* (please speak slowly).'],
      examples: [['내년에 한국을 여행하고 싶어요.', 'naenyeone hangugeul yeohaenghago sipeoyo — I want to travel around Korea next year.'], ['천천히 말해 주세요.', 'cheoncheonhi malhae juseyo — Please speak slowly.']],
      drills: [{ p: 'I want to eat: 먹고 ___', a: ['싶어요', 'sipeoyo'] }, { p: 'I can go: 갈 수 ___', a: ['있어요', 'isseoyo'] }, { p: 'Please help me: 도와___', a: ['주세요', 'juseyo'] }] },
    { id: 'ko-comparisons', u: 17, level: 'A2', title: 'Comparisons: 보다, 더, 제일, 만큼', summary: 'A가 B보다 (더) 커요; 제일 / 가장 = the most; A는 B만큼 … = as … as.',
      body: ['**보다** attaches to what you compare against: *서울이 부산보다 커요* (Seoul is bigger than Busan). **더** (more) is optional but common: *더 비싸요*.', '**제일** (everyday) or **가장** (more formal) = the most: *제일 좋아하는 음식* (my favourite food).', '**만큼** = as … as: *동생이 저만큼 키가 커요* (my younger sibling is as tall as me).'],
      examples: [['기차가 버스보다 더 빨라요.', 'gichaga beoseuboda deo ppallayo — The train is faster than the bus.'], ['한국 음식 중에서 비빔밥을 제일 좋아해요.', 'hanguk eumsik jungeseo bibimbabeul jeil joahaeyo — Of Korean foods, I like bibimbap the most.']],
      drills: [{ p: 'than the bus: 버스___', a: ['보다', 'boda'] }, { p: 'the most (everyday): ___', a: ['제일', 'jeil'] }, { p: 'as … as me: 저___', a: ['만큼', 'mankeum'] }] },
  ],
  dialogues: [
    { u: 14, level: 'A1', title: 'At a café', lines: [['A', '아메리카노 두 잔 주세요.', 'amerikano du jan juseyo — Two Americanos, please.'], ['B', '네, 구천 원이에요.', 'ne, gucheon wonieyo — Yes, that’s 9,000 won.'], ['A', '카드로 해도 돼요?', 'kadeuro haedo dwaeyo — Can I pay by card?'], ['B', '네, 돼요.', 'ne, dwaeyo — Yes, you can.']],
      qs: [{ q: 'How many coffees does A order?', a: ['two', '2'] }, { q: 'How much is it?', a: ['9000 won', '9,000 won', 'nine thousand won', '9000'] }] },
    { u: 16, level: 'A2', title: 'Weekend plans', lines: [['A', '주말에 뭐 하고 싶어요?', 'jumare mwo hago sipeoyo — What do you want to do at the weekend?'], ['B', '바다에 가고 싶어요. 그런데 운전을 못 해요.', 'badae gago sipeoyo. geureonde unjeoneul mot haeyo — I want to go to the sea. But I can’t drive.'], ['A', '제가 운전할 수 있어요. 같이 가요!', 'jega unjeonhal su isseoyo. gachi gayo — I can drive. Let’s go together!']],
      qs: [{ q: 'Where does B want to go?', a: ['the sea', 'sea', 'to the sea', 'the beach', 'beach'] }, { q: 'Who can drive?', a: ['a', 'speaker a', 'the first speaker'] }] },
  ],
};

const zh = {
  units: [
    { n: 16, level: 'A1', title: 'Saying no: 不 and 没', goal: 'Choose the right negation.', can: ['Use 不 for the present, future, habits and adjectives', 'Use 没(有) for the past and for 有', 'Say 不是 and 没有'] },
    { n: 17, level: 'A1', title: '的: possession and description', goal: 'Say whose and what kind.', can: ['Say 我的书, 老师的车', 'Drop 的 with close relationships: 我妈妈', 'Describe with 很好的朋友'] },
    { n: 18, level: 'A2', title: 'Can, may, want: 会, 能, 可以, 想, 要', goal: 'Choose the right modal verb.', can: ['Use 会 for learned skills', 'Use 能 and 可以 for ability and permission', 'Use 想 and 要 for wishes and intentions'] },
    { n: 19, level: 'B1', title: '得, 地 and 还是 / 或者', goal: 'Describe how actions are done and ask “or” questions.', can: ['Use verb + 得 + comment: 他跑得很快', 'Use adverb + 地 + verb: 认真地学习', 'Use 还是 in questions and 或者 in statements'] },
  ],
  vocab: [
    V('喝酒', 'to drink alcohol', 'v', 'food', 16, { tr: 'hē jiǔ' }), V('抽烟', 'to smoke', 'v', 'health', 16, { tr: 'chōuyān' }),
    V('的', 'possessive / descriptive particle', 'part', 'grammar', 17, { tr: 'de', id: 'de-possessive' }), V('老师', 'teacher', 'n', 'work', 17, { tr: 'lǎoshī' }),
    V('朋友', 'friend', 'n', 'family', 17, { tr: 'péngyou' }), V('衣服', 'clothes', 'n', 'shopping', 17, { tr: 'yīfu' }), V('漂亮', 'pretty', 'adj', 'essentials', 17, { tr: 'piàoliang' }),
    V('能', 'can (ability, circumstances)', 'v', 'grammar', 18, { tr: 'néng' }),
    V('可以', 'may; can (permission)', 'v', 'grammar', 18, { tr: 'kěyǐ' }),
    V('开车', 'to drive', 'v', 'travel', 18, { tr: 'kāichē' }), V('游泳', 'to swim', 'v', 'leisure', 18, { tr: 'yóuyǒng' }),
    V('地', 'adverbial particle (-ly)', 'part', 'grammar', 19, { tr: 'de', id: 'de-adverbial' }),
    V('还是', 'or (in questions)', 'conj', 'grammar', 19, { tr: 'háishi' }), V('或者', 'or (in statements)', 'conj', 'grammar', 19, { tr: 'huòzhě' }),
    V('认真', 'serious; conscientious', 'adj', 'school', 19, { tr: 'rènzhēn' }), V('跑', 'to run', 'v', 'leisure', 19, { tr: 'pǎo' }), V('慢', 'slow', 'adj', 'essentials', 19, { tr: 'màn' }),
  ],
  grammar: [
    { id: 'zh-bu-mei', u: 16, level: 'A1', title: '不 or 没', summary: '不 negates the present, the future, habits, wishes and adjectives; 没(有) negates completed past actions and the verb 有.',
      body: ['**不 bù**: *我不喝酒* (I don’t drink alcohol), *明天我不去* (I’m not going tomorrow), *不贵* (not expensive), *不是* (is not). Before a 4th tone 不 is pronounced **bú**: *不是 bú shì, 不去 bú qù*.', '**没(有) méi(yǒu)**: past completed actions — *我昨天没去* (I didn’t go yesterday) — and 有 — *我没有车* (I don’t have a car). With 没, drop 了: *我没吃*, not *我没吃了*.', 'Never say 不有.'],
      examples: [['我不抽烟，也不喝酒。', 'Wǒ bù chōuyān, yě bù hē jiǔ. — I don’t smoke and I don’t drink.'], ['他昨天没来上课。', 'Tā zuótiān méi lái shàngkè. — He didn’t come to class yesterday.']],
      mistakes: [{ wrong: '我不有时间。', right: '我没有时间。', why: '有 is always negated with 没.' }, { wrong: '我没吃了。', right: '我没吃。', why: 'With 没, drop 了.' }],
      drills: [{ p: 'I don’t have a car: 我___有车', a: ['没', 'méi', 'mei'] }, { p: 'I don’t drink alcohol: 我___喝酒', a: ['不', 'bù', 'bu'] }, { p: 'He didn’t come yesterday: 他昨天___来', a: ['没', 'méi', 'mei'] }] },
    { id: 'zh-de-possession', u: 17, level: 'A1', title: '的: possession and description', summary: '我的书 (my book), 老师的车 (the teacher’s car), 很好的朋友 (a very good friend); 的 is often dropped with family and close ties: 我妈妈.',
      body: ['**Possession**: owner + **的** + thing: *我的书, 老师的车, 中国的首都*.', 'With pronouns and **close relationships** 的 is usually dropped: *我妈妈* (my mum), *我们公司* (our company), *他朋友*.', '**Description**: adjective phrase + **的** + noun: *很漂亮的衣服* (very pretty clothes). Single-syllable adjectives often skip it: *好人, 大房子*.', 'The noun can be left out when clear: *这本书是我的* (this book is mine).'],
      examples: [['这是我朋友的手机。', 'Zhè shì wǒ péngyou de shǒujī. — This is my friend’s phone.'], ['她买了一件很漂亮的衣服。', 'Tā mǎile yí jiàn hěn piàoliang de yīfu. — She bought a very pretty piece of clothing.']],
      drills: [{ p: 'my book: 我___书', a: ['的', 'de'] }, { p: 'This book is mine: 这本书是我___', a: ['的', 'de'] }] },
    { id: 'zh-modals', u: 18, level: 'A2', title: 'Modal verbs: 会, 能, 可以, 想, 要', summary: '会 = can (learned skill); 能 = can (ability or circumstances); 可以 = may (permission); 想 = would like to; 要 = want, will, must.',
      body: ['**会 huì**: a learned skill — *我会游泳* (I can swim); also “will probably”: *明天会下雨*.', '**能 néng**: physical ability or circumstances — *我今天不能来* (I can’t come today).', '**可以 kěyǐ**: permission — *我可以坐这儿吗？* (May I sit here?). In speech it often overlaps with 能.', '**想 xiǎng**: would like to — *我想喝咖啡*. **要 yào**: stronger want / intention / “must”: *我要去北京* (I’m going to / want to go to Beijing). Negative of 要 (must) is *不用* (needn’t).'],
      examples: [['你会开车吗？——会，可是今天不能开，我喝了酒。', 'Nǐ huì kāichē ma? Huì, kěshì jīntiān bù néng kāi, wǒ hēle jiǔ. — Can you drive? Yes, but I can’t today: I’ve been drinking.'], ['这儿可以拍照吗？', 'Zhèr kěyǐ pāizhào ma? — May I take photos here?']],
      mistakes: [{ wrong: '我能说中文 (for a learned skill)', right: '我会说中文', why: 'Learned skills like languages use 会.' }],
      drills: [{ p: 'I can swim (skill): 我___游泳', a: ['会', 'huì', 'hui'] }, { p: 'May I sit here? 我___坐这儿吗？', a: ['可以', 'kěyǐ', 'keyi'] }, { p: 'I’d like to drink coffee: 我___喝咖啡', a: ['想', 'xiǎng', 'xiang'] }] },
    { id: 'zh-de-di-haishi', u: 19, level: 'B1', title: '得 and 地; 还是 or 或者', summary: 'verb + 得 + comment (他跑得很快); adverb + 地 + verb (认真地学习); 还是 = “or” in questions, 或者 = “or” in statements.',
      body: ['**得** after a verb introduces how well / how it is done: *他跑得很快* (he runs fast), *你说得很好* (you speak well). With an object, repeat the verb: *他说中文说得很好*.', '**地** turns an adjective into an adverb before a verb: *认真地学习* (study conscientiously), *慢慢地走* (walk slowly).', 'The three particles 的, 得, 地 are all pronounced **de**.', '**还是** offers a choice in a question: *你喝茶还是咖啡？* **或者** is “or” in statements: *我们可以坐地铁或者打车*.'],
      examples: [['她汉语说得非常流利。', 'Tā Hànyǔ shuō de fēicháng liúlì. — She speaks Chinese very fluently.'], ['你想今天去还是明天去？', 'Nǐ xiǎng jīntiān qù háishi míngtiān qù? — Do you want to go today or tomorrow?']],
      mistakes: [{ wrong: '你喝茶或者咖啡？', right: '你喝茶还是咖啡？', why: 'Questions offering a choice use 还是.' }],
      drills: [{ p: 'He runs fast: 他跑___很快', a: ['得', 'de'] }, { p: 'study conscientiously: 认真___学习', a: ['地', 'de'] }, { p: 'Tea or coffee? 你喝茶___咖啡？', a: ['还是', 'háishi', 'haishi'] }] },
  ],
  dialogues: [
    { u: 16, level: 'A1', title: 'A drink?', lines: [['A', '你喝酒吗？', 'Nǐ hē jiǔ ma? — Do you drink alcohol?'], ['B', '我不喝酒。我喝茶。', 'Wǒ bù hē jiǔ. Wǒ hē chá. — I don’t drink alcohol. I drink tea.'], ['A', '你昨天去酒吧了吗？', 'Nǐ zuótiān qù jiǔbā le ma? — Did you go to the bar yesterday?'], ['B', '没去，我在家看书。', 'Méi qù, wǒ zài jiā kàn shū. — No, I stayed home and read.']],
      qs: [{ q: 'What does B drink?', a: ['tea', 'chá'] }, { q: 'What did B do yesterday?', a: ['read at home', 'stayed home and read', 'read', 'stayed at home'] }] },
    { u: 18, level: 'A2', title: 'Can you drive?', lines: [['A', '你会开车吗？', 'Nǐ huì kāichē ma? — Can you drive?'], ['B', '会。你想去哪儿？', 'Huì. Nǐ xiǎng qù nǎr? — Yes. Where would you like to go?'], ['A', '我要去机场。你今天能送我吗？', 'Wǒ yào qù jīchǎng. Nǐ jīntiān néng sòng wǒ ma? — I need to go to the airport. Can you take me today?'], ['B', '可以，没问题。', 'Kěyǐ, méi wèntí. — Sure, no problem.']],
      qs: [{ q: 'Where does A need to go?', a: ['the airport', 'airport', 'to the airport'] }, { q: 'Will B take A?', a: ['yes', 'kěyǐ'] }] },
  ],
};

export const EXT_KO_ZH_MORE = { ko, zh };
