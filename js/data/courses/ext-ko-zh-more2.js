// Korean units 18–21 (must / may / mustn’t; requests, “don’t” and “let’s”; experience and trying; time and dates) and
// Chinese units 20–23 (time and dates; 请 / 别 / 吧 / 一下; duration; distance and directions). Romanisation follows
// each course’s existing style. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const ko = {
  units: [
    { n: 18, level: 'A2', title: 'Must, may, mustn’t', goal: 'Talk about obligation and permission.', can: ['Say must: -아/어야 해요', 'Ask may I?: -아/어도 돼요?', 'Say must not: -(으)면 안 돼요, and don’t have to: 안 -아/어도 돼요'] },
    { n: 19, level: 'A2', title: '-(으)세요, -지 마세요, -(으)ㄹ까요?', goal: 'Ask politely, say “don’t” and suggest doing things together.', can: ['Request with -(으)세요: 앉으세요', 'Say don’t with -지 마세요', 'Suggest with -(으)ㄹ까요?, -(으)ㅂ시다 and casual -자'] },
    { n: 20, level: 'B1', title: 'Have you ever…? Try it!', goal: 'Talk about experiences and trying things.', can: ['Say -(으)ㄴ 적이 있어요 / 없어요', 'Use -아/어 보다 (try)', 'Combine them: 가 본 적이 있어요'] },
    { n: 21, level: 'A1', title: '몇 시예요? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Use native numbers for hours and Sino numbers for minutes: 세 시 반', 'Say 오전 / 오후 and 에 for “at”', 'Give dates and days: 시월 십일, 월요일'] },
  ],
  vocab: [
    V('-아/어야 해요', 'must; have to', 'phrase', 'grammar', 18, { tr: '-a/eoya haeyo' }), V('-아/어도 돼요', 'may; it’s OK to', 'phrase', 'grammar', 18, { tr: '-a/eodo dwaeyo' }), V('-(으)면 안 돼요', 'must not', 'phrase', 'grammar', 18, { tr: '-(eu)myeon an dwaeyo' }),
    V('담배', 'cigarette; tobacco', 'n', 'health', 18, { tr: 'dambae' }), V('피우다', 'to smoke', 'v', 'health', 18, { tr: 'piuda' }),
    V('앉으세요', 'please sit down', 'phrase', 'grammar', 19, { tr: 'anjeuseyo' }), V('들어오세요', 'please come in', 'phrase', 'grammar', 19, { tr: 'deureooseyo' }), V('-지 마세요', 'please don’t', 'phrase', 'grammar', 19, { tr: '-ji maseyo' }),
    V('걱정하지 마세요', 'don’t worry', 'phrase', 'emotions', 19, { tr: 'geokjeonghaji maseyo' }), V('-(으)ㄹ까요?', 'shall we …? shall I …?', 'phrase', 'grammar', 19, { tr: '-(eu)lkkayo?' }), V('가자', 'let’s go (casual)', 'phrase', 'grammar', 19, { tr: 'gaja' }),
    V('-(으)ㄴ 적이 있다', 'to have (ever) done', 'phrase', 'grammar', 20, { tr: '-(eu)n jeogi itda' }), V('-아/어 보다', 'to try (doing)', 'phrase', 'grammar', 20, { tr: '-a/eo boda' }), V('처음', 'the first time; at first', 'n', 'time', 20, { tr: 'cheoeum' }),
    V('몇 시', 'what time', 'phrase', 'time', 21, { tr: 'myeot si' }), V('반', 'half (past)', 'n', 'time', 21, { tr: 'ban' }), V('분', 'minute', 'n', 'time', 21, { tr: 'bun' }), V('오전', 'a.m.; morning', 'n', 'time', 21, { tr: 'ojeon' }),
    V('오후', 'p.m.; afternoon', 'n', 'time', 21, { tr: 'ohu' }), V('월요일', 'Monday', 'n', 'time', 21, { tr: 'woryoil' }), V('금요일', 'Friday', 'n', 'time', 21, { tr: 'geumyoil' }), V('시월', 'October', 'n', 'time', 21, { tr: 'siwol' }),
  ],
  grammar: [
    { id: 'ko-must-may', u: 18, level: 'A2', title: 'Must, may and must not', summary: 'must: stem + -아/어야 해요 (or 돼요): 가야 해요; may: -아/어도 돼요: 앉아도 돼요?; must not: -(으)면 안 돼요: 찍으면 안 돼요; don’t have to: 안 -아/어도 돼요 / -지 않아도 돼요.',
      body: ['**Must**: stem + **-아/어야 해요** (or *-아/어야 돼요*): *가야 해요* (I have to go), *먹어야 돼요*, *해야 해요*.', '**May**: stem + **-아/어도 돼요**: *여기 앉아도 돼요?* (may I sit here?) — *네, 앉아도 돼요.*', '**Must not**: stem + **-(으)면 안 돼요** (lit. if you …, it’s not OK): *여기서 담배를 피우면 안 돼요.*', '**Don’t have to**: *안* + **-아/어도 돼요** or **-지 않아도 돼요**: *내일은 안 와도 돼요.*'],
      examples: [['내일 일찍 일어나야 해요.', 'naeil iljjik ireonaya haeyo — I have to get up early tomorrow.'], ['여기 앉아도 돼요?', 'yeogi anjado dwaeyo? — May I sit here?'], ['여기서 사진을 찍으면 안 돼요.', 'yeogiseo sajineul jjigeumyeon an dwaeyo — You must not take photos here.']],
      mistakes: [{ wrong: '가해야 해요', right: '가야 해요', why: 'Add -아/어야 to the stem: 가 + 아야 → 가야.' }],
      drills: [{ p: 'I must go: 가___ 해요', a: ['야', 'ya'] }, { p: 'May I sit here? 여기 앉아___ 돼요?', a: ['도', 'do'] }, { p: 'You must not smoke: 피우면 ___ 돼요', a: ['안', 'an'] }] },
    { id: 'ko-requests-lets', u: 19, level: 'A2', title: 'Requests, “don’t” and “let’s”', summary: 'Polite request: stem + -(으)세요 (앉으세요, 들어오세요); don’t: stem + -지 마세요 (걱정하지 마세요); shall we / shall I: -(으)ㄹ까요?; let’s: -(으)ㅂ시다 (not to seniors), -아/어요 in context, casual -자.',
      body: ['**Please do**: stem + **-(으)세요**: *앉으세요* (please sit), *들어오세요* (please come in), *가세요*. More deferential: *-(으)십시오* on signs and in announcements.', '**Please don’t**: stem + **-지 마세요**: *걱정하지 마세요* (don’t worry), *만지지 마세요* (don’t touch).', '**Shall we / shall I?**: **-(으)ㄹ까요?**: *같이 갈까요?* (shall we go together?), *창문을 열까요?* (shall I open the window?).', '**Let’s**: *-(으)ㅂ시다* (to equals or juniors; avoid with seniors), the polite *-아/어요* in context (*같이 가요!*), or casual **-자** with friends: *가자!*'],
      examples: [['들어오세요. 여기 앉으세요.', 'deureooseyo. yeogi anjeuseyo — Please come in. Have a seat here.'], ['걱정하지 마세요. 다 잘될 거예요.', 'geokjeonghaji maseyo. da jaldoel geoyeyo — Don’t worry. Everything will be fine.'], ['주말에 같이 영화 볼까요?', 'jumare gachi yeonghwa bolkkayo? — Shall we watch a film together at the weekend?']],
      mistakes: [{ wrong: '걱정 안 하세요 (meaning “don’t worry”)', right: '걱정하지 마세요', why: 'Negative requests use -지 마세요.' }],
      drills: [{ p: 'Please sit: 앉으___', a: ['세요', 'seyo'] }, { p: 'Don’t worry: 걱정하지 ___', a: ['마세요', 'maseyo'] }, { p: 'Shall we go together? 같이 갈___?', a: ['까요', 'kkayo'] }, { p: 'Let’s go (casual): 가___', a: ['자', 'ja'] }] },
    { id: 'ko-experience-try', u: 20, level: 'B1', title: 'Experience and trying', summary: 'Have ever: past modifier + 적이 있다 / 없다 (간 적이 있어요, 먹은 적이 없어요); try: stem + -아/어 보다 (입어 보세요); together: 가 본 적이 있어요? (have you ever been?).',
      body: ['**Experience**: verb + past modifier **-(으)ㄴ** + **적이 있어요 / 없어요**: *먹은 적이 있어요* (I have eaten it), *간 적이 없어요* (I have never been).', '**Try**: stem + **-아/어 보다**: *입어 보세요* (try it on), *먹어 볼게요* (I’ll try it), *한번 해 보세요* (give it a go).', 'They often combine: *한국에 가 본 적이 있어요?* (have you ever been to Korea?).'],
      examples: [['김치를 먹어 본 적이 있어요?', 'gimchireul meogeo bon jeogi isseoyo? — Have you ever tried kimchi?'], ['이 옷 한번 입어 보세요.', 'i ot hanbeon ibeo boseyo — Try this on.'], ['한국에 가 본 적이 없어요. 내년에 처음 가요.', 'hanguge ga bon jeogi eopseoyo. naenyeone cheoeum gayo — I’ve never been to Korea. I’m going for the first time next year.']],
      mistakes: [{ wrong: '가는 적이 있어요', right: '간 적이 있어요', why: 'Experience uses the past modifier -(으)ㄴ: 간 적.' }],
      drills: [{ p: 'Have you ever been? 가 본 적이 ___?', a: ['있어요', 'isseoyo'] }, { p: 'Try it on: 입어 ___', a: ['보세요', 'boseyo'] }, { p: 'I’ve never eaten it: 먹은 적이 ___', a: ['없어요', 'eopseoyo'] }] },
    { id: 'ko-time-dates', u: 21, level: 'A1', title: 'Time and dates', summary: 'Hours use native numbers (한 시, 두 시, 세 시, 네 시 … 열두 시); minutes use Sino numbers (십 분, 삼십 분 = 반); 오전 / 오후; 에 = at; dates use Sino numbers (시월 십일) with irregular 유월 and 시월; days 월요일 … 일요일.',
      body: ['**Hours**: native numbers, shortened before 시: *한 시, 두 시, 세 시, 네 시, 다섯 시 … 열한 시, 열두 시*. **Minutes**: Sino numbers + 분: *십 분, 이십오 분*; **반** = half past: *세 시 반*.', '*오전* (a.m.) and *오후* (p.m.) come first: *오후 세 시*. **At**: **에**: *세 시에 만나요.*', '**Dates**: Sino numbers + 월 + 일: *시월 십일* (10 October). June and October are irregular: *유월, 시월*.', '**Days**: *월요일, 화요일, 수요일, 목요일, 금요일, 토요일, 일요일*: *월요일에* (on Monday).'],
      examples: [['지금 몇 시예요? 세 시 반이에요.', 'jigeum myeot siyeyo? se si banieyo — What time is it now? It’s half past three.'], ['회의는 월요일 오전 열 시에 있어요.', 'hoeuineun woryoil ojeon yeol sie isseoyo — The meeting is on Monday at 10 a.m.'], ['제 생일은 시월 십일이에요.', 'je saengireun siwol sibirieyo — My birthday is on 10 October.']],
      mistakes: [{ wrong: '삼 시', right: '세 시', why: 'Hours use native Korean numbers: 세 시.' }, { wrong: '육월', right: '유월', why: 'June is irregular: 유월 (and October is 시월).' }],
      drills: [{ p: 'What time is it? 지금 몇 ___예요?', a: ['시', 'si'] }, { p: '3 o’clock: ___ 시', a: ['세', 'se'] }, { p: 'half past three: 세 시 ___', a: ['반', 'ban'] }, { p: 'October: ___', a: ['시월', 'siwol'] }] },
  ],
  dialogues: [
    { u: 19, level: 'A2', title: 'A visit', lines: [['A', '어서 오세요! 들어오세요.', 'eoseo oseyo! deureooseyo — Welcome! Please come in.'], ['B', '감사합니다. 신발 벗을까요?', 'gamsahamnida. sinbal beoseulkkayo? — Thank you. Shall I take my shoes off?'], ['A', '네, 여기 놓으세요. 차 한잔 드릴까요?', 'ne, yeogi noeuseyo. cha hanjan deurilkkayo? — Yes, leave them here. Shall I get you a cup of tea?']],
      qs: [{ q: 'What does B offer to do?', a: ['take off shoes', 'take their shoes off', 'take off their shoes', 'take shoes off'] }, { q: 'What does A offer?', a: ['tea', 'a cup of tea', 'some tea'] }] },
  ],
};

const zh = {
  units: [
    { n: 20, level: 'A1', title: '几点了? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say 三点半, 差五分四点, 下午两点', 'Put time words before the verb: 我七点起床', 'Give dates big to small: 1998年10月12号, 星期一'] },
    { n: 21, level: 'A2', title: '请, 别, 吧, 一下', goal: 'Ask politely, say “don’t” and suggest.', can: ['Use 请 for polite requests: 请进, 请坐', 'Say don’t with 别 / 不要', 'Soften with 一下 and suggest with 吧'] },
    { n: 22, level: 'A2', title: 'How long? 多长时间', goal: 'Say how long something lasted or has been going on.', can: ['Put duration after the verb: 睡了十个小时', 'Say “have been … for”: 学了两年了', 'Use 从…到… and 已经…了'] },
    { n: 23, level: 'A2', title: '离, 往, 拐: directions', goal: 'Ask for and give directions and distances.', can: ['Ask …怎么走?', 'Give directions: 往前走, 往左拐', 'Say distance with 离: 我家离公司不远'] },
  ],
  vocab: [
    V('分', 'minute', 'n', 'time', 20, { tr: 'fēn' }), V('半', 'half', 'num', 'time', 20, { tr: 'bàn' }), V('一刻', 'a quarter (of an hour)', 'n', 'time', 20, { tr: 'yí kè' }), V('差', 'to (before the hour); lacking', 'v', 'time', 20, { tr: 'chà' }),
    V('号', 'day of the month (spoken)', 'n', 'time', 20, { tr: 'hào' }), V('上午', 'morning; a.m.', 'n', 'time', 20, { tr: 'shàngwǔ' }), V('下午', 'afternoon; p.m.', 'n', 'time', 20, { tr: 'xiàwǔ' }),
    V('请进', 'please come in', 'phrase', 'grammar', 21, { tr: 'qǐng jìn' }), V('请坐', 'please sit down', 'phrase', 'grammar', 21, { tr: 'qǐng zuò' }), V('别', 'don’t', 'adv', 'grammar', 21, { tr: 'bié' }),
    V('担心', 'to worry', 'v', 'emotions', 21, { tr: 'dānxīn' }), V('一下', '(after a verb) a bit; quickly', 'phrase', 'grammar', 21, { tr: 'yíxià' }), V('麻烦', 'trouble; to bother (someone)', 'v', 'grammar', 21, { tr: 'máfan' }),
    V('多长时间', 'how long', 'phrase', 'time', 22, { tr: 'duō cháng shíjiān' }), V('小时', 'hour', 'n', 'time', 22, { tr: 'xiǎoshí' }), V('从', 'from', 'prep', 'grammar', 22, { tr: 'cóng' }),
    V('离', '(distance) from', 'prep', 'travel', 23, { tr: 'lí' }), V('往', 'towards', 'prep', 'travel', 23, { tr: 'wǎng' }), V('拐', 'to turn', 'v', 'travel', 23, { tr: 'guǎi' }), V('左', 'left', 'n', 'travel', 23, { tr: 'zuǒ' }),
    V('右', 'right', 'n', 'travel', 23, { tr: 'yòu' }), V('对面', 'opposite', 'n', 'travel', 23, { tr: 'duìmiàn' }), V('旁边', 'next to; beside', 'n', 'travel', 23, { tr: 'pángbiān' }), V('怎么走', 'how do I get there?', 'phrase', 'travel', 23, { tr: 'zěnme zǒu' }),
  ],
  grammar: [
    { id: 'zh-time-dates', u: 20, level: 'A1', title: 'Time and dates', summary: '点 (o’clock; 两点 for 2:00), 分 (minutes), 半 (half), 一刻 / 三刻 (quarter / three quarters), 差 (to: 差五分四点); 上午 / 下午 / 晚上 first; time words before the verb; dates big to small: 1998年10月12号, 星期一 … 星期天.',
      body: ['**Clock time**: number + **点**: *一点, 两点* (not 二点), *三点*. Minutes: *三点十分*. **半** = half past: *三点半*. **一刻** = a quarter: *三点一刻* (3:15), *三点三刻* (3:45). **差** = to: *差五分四点* (five to four).', 'Part of the day comes first: *上午十点, 下午三点半, 晚上八点*.', '**Time words go before the verb** (and usually after the subject): *我七点起床* (I get up at seven).', '**Dates** go from big to small: *1998年10月12号* (日 in writing). Days: *星期一 … 星期六, 星期天 / 星期日*. Questions: *今天几号? 今天星期几? 现在几点?*'],
      examples: [['现在几点？下午三点半。', 'Xiànzài jǐ diǎn? Xiàwǔ sān diǎn bàn. — What time is it now? Half past three in the afternoon.'], ['我们星期一上午十点开会。', 'Wǒmen xīngqīyī shàngwǔ shí diǎn kāihuì. — We have a meeting at 10 a.m. on Monday.'], ['我是1998年10月12号出生的。', 'Wǒ shì yī jiǔ jiǔ bā nián shí yuè shí’èr hào chūshēng de. — I was born on 12 October 1998.']],
      mistakes: [{ wrong: '二点', right: '两点', why: 'Two o’clock is 两点.' }, { wrong: '我起床七点', right: '我七点起床', why: 'Time words come before the verb.' }],
      drills: [{ p: '3:30: 三点___', a: ['半', 'bàn', 'ban'] }, { p: '2 o’clock: ___点', a: ['两', 'liǎng', 'liang'] }, { p: 'What day of the week is it? 今天星期___?', a: ['几', 'jǐ', 'ji'] }, { p: 'the 12th: 十二___', a: ['号', 'hào', 'hao', '日'] }] },
    { id: 'zh-requests', u: 21, level: 'A2', title: 'Requests, “don’t” and suggestions', summary: '请 + verb = please (请进, 请坐); 别 / 不要 + verb = don’t (别担心); verb + 一下 or a doubled verb softens (等一下, 试试); 吧 suggests (我们走吧); 麻烦你… = could I trouble you to …',
      body: ['**请** + verb is a polite request or invitation: *请进* (please come in), *请坐* (please sit), *请问* (may I ask …).', '**别** or **不要** + verb = don’t: *别担心* (don’t worry), *不要抽烟* (no smoking).', 'Bare verbs can sound abrupt. Soften them with **一下** (*等一下, 看一下*) or by doubling the verb (*试试, 尝尝*). **麻烦你…** asks a favour: *麻烦你说慢一点儿*.', '**吧** at the end makes a suggestion: *我们走吧* (let’s go), *你先吃吧* (go ahead and eat first).'],
      examples: [['请进，请坐！', 'Qǐng jìn, qǐng zuò! — Please come in and sit down!'], ['别担心，一切都会好的。', 'Bié dānxīn, yíqiè dōu huì hǎo de. — Don’t worry, everything will be fine.'], ['麻烦你说慢一点儿。', 'Máfan nǐ shuō màn yìdiǎnr. — Could you speak a little more slowly, please?']],
      mistakes: [{ wrong: '不担心 (meaning “don’t worry”)', right: '别担心', why: 'Telling someone not to do something uses 别 or 不要.' }],
      drills: [{ p: 'Please sit: 请___', a: ['坐', 'zuò', 'zuo'] }, { p: 'Don’t worry: ___担心', a: ['别', 'bié', 'bie', '不要'] }, { p: 'Let’s go: 我们走___', a: ['吧', 'ba'] }, { p: 'Wait a moment: 等___', a: ['一下', 'yíxià', 'yixia'] }] },
    { id: 'zh-duration', u: 22, level: 'A2', title: 'Duration', summary: 'Duration comes after the verb: 睡了十个小时; with an object, repeat the verb (学中文学了两年) or put the duration before the object (学了两年中文); a second 了 means it is still going on (学了两年了); 多长时间 / 多久 = how long; 从…到… = from … to; 已经…了 = already.',
      body: ['**Duration follows the verb**: *我睡了十个小时* (I slept for ten hours). With an object, either repeat the verb (*我学中文学了两年*) or put the duration before the object (*我学了两年中文*).', 'A **second 了** at the end means the action is still going on: *我学了两年中文了* (I’ve been learning Chinese for two years now). *已经* (already) often comes with it.', '**How long?** *多长时间?* or *多久?*: *你等了多长时间?*', '**从 … 到 …** = from … to / until: *从九点到五点*.'],
      examples: [['你学中文学了多长时间了？我已经学了两年了。', 'Nǐ xué Zhōngwén xuéle duō cháng shíjiān le? Wǒ yǐjīng xuéle liǎng nián le. — How long have you been learning Chinese? I’ve been learning for two years now.'], ['我每天从九点工作到五点。', 'Wǒ měitiān cóng jiǔ diǎn gōngzuò dào wǔ diǎn. — I work from nine to five every day.'], ['昨天我睡了十个小时。', 'Zuótiān wǒ shuìle shí ge xiǎoshí. — Yesterday I slept for ten hours.']],
      mistakes: [{ wrong: '我两年学中文', right: '我学了两年中文', why: 'Duration comes after the verb, not before it.' }],
      drills: [{ p: 'How long? 多长___?', a: ['时间', 'shíjiān', 'shijian'] }, { p: 'already: ___', a: ['已经', 'yǐjīng', 'yijing'] }, { p: 'I slept ten hours: 我睡了十个___', a: ['小时', 'xiǎoshí', 'xiaoshi'] }, { p: 'from nine to five: ___九点到五点', a: ['从', 'cóng', 'cong'] }] },
    { id: 'zh-directions', u: 23, level: 'A2', title: 'Directions and distance', summary: '…怎么走? = how do I get to …?; 往 + direction + verb: 往前走, 往左拐, 往右拐; location words: 对面, 旁边, 前面, 后面; distance: A 离 B 很近 / 不远.',
      body: ['**Ask the way**: *请问，…怎么走?* (excuse me, how do I get to …?).', '**Give directions** with **往** (towards) + direction + verb: *一直往前走* (go straight ahead), *往左拐* (turn left), *往右拐* (turn right). *到红绿灯* = at the traffic lights.', '**Location words** follow the reference point: *银行在超市对面* (the bank is opposite the supermarket), *在邮局旁边* (next to the post office).', '**Distance**: A **离** B + adjective: *我家离公司不远* (my home isn’t far from the office). Not *从*.'],
      examples: [['请问，地铁站怎么走？', 'Qǐngwèn, dìtiězhàn zěnme zǒu? — Excuse me, how do I get to the subway station?'], ['一直往前走，到红绿灯往左拐。', 'Yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ guǎi. — Go straight ahead and turn left at the traffic lights.'], ['我家离公司不远，走路十分钟。', 'Wǒ jiā lí gōngsī bù yuǎn, zǒulù shí fēnzhōng. — My home isn’t far from the office: ten minutes on foot.']],
      mistakes: [{ wrong: '我家从学校很近', right: '我家离学校很近', why: 'Distance from a place uses 离, not 从.' }],
      drills: [{ p: 'turn left: 往___拐', a: ['左', 'zuǒ', 'zuo'] }, { p: 'My home is close to school: 我家___学校很近', a: ['离', 'lí', 'li'] }, { p: 'How do I get there? 怎么___?', a: ['走', 'zǒu', 'zou'] }, { p: 'opposite: ___', a: ['对面', 'duìmiàn', 'duimian'] }] },
  ],
  dialogues: [
    { u: 23, level: 'A2', title: 'Asking the way', lines: [['A', '请问，地铁站怎么走？', 'Qǐngwèn, dìtiězhàn zěnme zǒu? — Excuse me, how do I get to the subway station?'], ['B', '一直往前走，到红绿灯往左拐，就在银行对面。', 'Yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ guǎi, jiù zài yínháng duìmiàn. — Go straight ahead, turn left at the lights, and it’s right opposite the bank.'], ['A', '远吗？', 'Yuǎn ma? — Is it far?'], ['B', '不远，走路五分钟。', 'Bù yuǎn, zǒulù wǔ fēnzhōng. — Not far, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights', 'at the lights'] }, { q: 'What is the station opposite?', a: ['the bank', 'bank', 'a bank'] }] },
  ],
};

export const EXT_KO_ZH_MORE2 = { ko, zh };
