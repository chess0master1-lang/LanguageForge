// Japanese units 19–22: time and dates; reasons (から, ので) and quoting (と おもう, と いう); the potential and
// “must / don’t have to”; “let’s” and intentions (ましょう, the volitional, つもり). Spacing and romanisation follow the
// course’s existing style. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const ja = {
  units: [
    { n: 19, level: 'A1', title: 'なんじですか: time and dates', goal: 'Tell the time and give days and dates.', can: ['Say さんじ はん, ごご しちじ じゅっぷん', 'Say days of the week and dates: じゅうがつ とおか', 'Use に for “at / on”: さんじに, げつようびに'] },
    { n: 20, level: 'A2', title: 'から・ので; と おもう・と いう', goal: 'Give reasons, say what you think and report what people said.', can: ['Give reasons with から and ので', 'Say …と おもいます (I think …)', 'Report speech with …と いって いました'] },
    { n: 21, level: 'A2', title: 'Can and must: はなせる, ～なければ なりません', goal: 'Say what you can, must and don’t have to do.', can: ['Form the potential: よめる, たべられる, できる', 'Say must: ～なければ なりません', 'Say don’t have to: ～なくても いいです'] },
    { n: 22, level: 'B1', title: '～ましょう, ～よう, つもり', goal: 'Invite, suggest and talk about plans.', can: ['Invite with ～ませんか and suggest with ～ましょう', 'Form the plain volitional: いこう, たべよう', 'Say plans with ～ようと おもって います and つもり'] },
  ],
  vocab: [
    V('なんじ', 'what time', 'n', 'time', 19, { tr: 'nanji' }), V('はん', 'half (past)', 'n', 'time', 19, { tr: 'han' }), V('ごぜん', 'a.m.; morning', 'n', 'time', 19, { tr: 'gozen' }), V('ごご', 'p.m.; afternoon', 'n', 'time', 19, { tr: 'gogo' }),
    V('ふん', 'minute(s)', 'n', 'time', 19, { tr: 'fun', forms: ['ぷん'] }), V('げつようび', 'Monday', 'n', 'time', 19, { tr: 'getsuyōbi' }), V('きんようび', 'Friday', 'n', 'time', 19, { tr: 'kin’yōbi' }), V('ついたち', 'the 1st (of the month)', 'n', 'time', 19, { tr: 'tsuitachi' }),
    V('ので', 'because; so (softer)', 'part', 'grammar', 20, { tr: 'node' }), V('と おもう', 'to think that …', 'phrase', 'grammar', 20, { tr: 'to omou' }), V('と いう', 'to say that …', 'phrase', 'grammar', 20, { tr: 'to iu' }),
    V('できる', 'can; to be able to', 'v', 'grammar', 21, { tr: 'dekiru' }), V('はなせる', 'can speak', 'v', 'grammar', 21, { tr: 'hanaseru' }), V('なければ なりません', 'must (after the ない stem)', 'phrase', 'grammar', 21, { tr: 'nakereba narimasen' }), V('なくても いい', 'don’t have to', 'phrase', 'grammar', 21, { tr: 'nakute mo ii' }),
    V('ましょう', 'let’s (polite)', 'part', 'grammar', 22, { tr: 'mashō' }), V('ませんか', 'won’t you …? (invitation)', 'part', 'grammar', 22, { tr: 'masen ka' }), V('いこう', 'let’s go (casual)', 'phrase', 'grammar', 22, { tr: 'ikō' }), V('つもり', 'intention; plan to', 'n', 'grammar', 22, { tr: 'tsumori' }),
  ],
  grammar: [
    { id: 'ja-time-dates', u: 19, level: 'A1', title: 'Time and dates', summary: '～じ (o’clock: よじ, しちじ, くじ), ～ふん / ～ぷん (minutes), はん (half past), ごぜん / ごご (a.m. / p.m.); に = at / on; days げつようび … にちようび; dates ～がつ ～にち with irregular ついたち, ふつか, みっか … とおか, はつか.',
      body: ['**Hours**: number + **じ**: *いちじ, にじ, さんじ*; irregular *よじ* (4), *しちじ* (7), *くじ* (9). **Minutes**: *ふん / ぷん*: *いっぷん, にふん, さんぷん, ごふん, じゅっぷん*. **はん** = half past: *さんじ はん*. *ごぜん* (a.m.), *ごご* (p.m.) come first: *ごご しちじ*.', '**At / on**: **に**: *さんじに おきます, げつようびに いきます*. (No に with *きょう, あした, まいにち*.)', '**Days**: *げつようび, かようび, すいようび, もくようび, きんようび, どようび, にちようび*.', '**Dates**: month *～がつ* (*しがつ* April, *しちがつ* July, *くがつ* September) + day *～にち*, with irregular days 1–10, 14, 20 and 24: *ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか, じゅうよっか, はつか, にじゅうよっか*.'],
      examples: [['いま なんじですか。さんじ はんです。', 'ima nanji desu ka. sanji han desu — What time is it now? It’s half past three.'], ['かいぎは げつようびの ごぜん じゅうじからです。', 'kaigi wa getsuyōbi no gozen jūji kara desu — The meeting is from 10 a.m. on Monday.'], ['わたしは じゅうがつ とおかに うまれました。', 'watashi wa jūgatsu tōka ni umaremashita — I was born on 10 October.']],
      mistakes: [{ wrong: 'よんじ', right: 'よじ', why: 'Four o’clock is irregular: よじ.' }, { wrong: 'いちにち (meaning the 1st)', right: 'ついたち', why: 'The 1st of the month is ついたち; いちにち means “one day”.' }],
      drills: [{ p: 'What time is it? ___ですか', a: ['なんじ', 'nanji'] }, { p: '3:30: さんじ ___', a: ['はん', 'han'] }, { p: '4 o’clock: ___', a: ['よじ', 'yoji'] }, { p: 'the 1st (of the month): ___', a: ['ついたち', 'tsuitachi'] }] },
    { id: 'ja-reasons-quoting', u: 20, level: 'A2', title: 'Reasons and quoting', summary: 'Reason + から / ので + result (な-adjectives and nouns: だから, なので); plain form + と おもいます = I think …; plain form + と いいました / と いって いました = said that …',
      body: ['**から** gives a reason, said by the speaker: *あついから、まどを あけます* (it’s hot, so I’ll open the window). It can follow polite forms too: *いそがしいですから*.', '**ので** sounds softer and more objective, good for excuses and requests: *あめが ふって いるので、うちに います*. Nouns and な-adjectives take **な**: *しずかなので, びょうきなので*.', '**と おもいます** (I think): plain form + と: *あしたは はれると おもいます*. Negative thought: *～ないと おもいます*.', '**と いう** reports speech: *たなかさんは こないと いって いました* (Tanaka said he isn’t coming).'],
      examples: [['あめが ふって いるので、うちに います。', 'ame ga futte iru node, uchi ni imasu — Because it’s raining, I’m staying home.'], ['あしたは はれると おもいます。', 'ashita wa hareru to omoimasu — I think it will be sunny tomorrow.'], ['たなかさんは きょう こないと いって いました。', 'Tanaka-san wa kyō konai to itte imashita — Tanaka said he isn’t coming today.']],
      mistakes: [{ wrong: 'しずかので', right: 'しずかなので', why: 'な-adjectives and nouns take な before ので.' }, { wrong: 'はれますと おもいます', right: 'はれると おもいます', why: 'Use the plain form before と おもう.' }],
      drills: [{ p: 'because it’s quiet: しずか___', a: ['なので', 'nanode', 'na node'] }, { p: 'I think it will rain: あめが ふる___ おもいます', a: ['と', 'to'] }, { p: 'because I’m busy: いそがしいです___', a: ['から', 'kara'] }] },
    { id: 'ja-potential-obligation', u: 21, level: 'A2', title: 'Potential, “must” and “don’t have to”', summary: 'Potential: group 1 -u → -eru (よむ → よめる), group 2 -られる (たべられる), する → できる, くる → こられる; the object often takes が; must: ない form − い + ければ なりません (いかなければ なりません); don’t have to: ～なくても いいです.',
      body: ['**Potential** (can): group 1 verbs change the final *-u* to *-eru*: *よむ → よめる, かく → かける, はなす → はなせる*. Group 2 add **られる**: *たべる → たべられる* (casually *たべれる*). Irregular: *する → できる, くる → こられる*. The object often takes **が**: *にほんごが はなせます*. Also: dictionary form + *ことが できます*.', '**Must**: take the ない form, drop い and add **ければ なりません** (or *いけません*): *いかない → いかなければ なりません*. Casual speech shortens it: *いかなきゃ*.', '**Don’t have to**: ない form − い + **くても いいです**: *こなくても いいです*.'],
      examples: [['にほんごが すこし はなせます。', 'nihongo ga sukoshi hanasemasu — I can speak a little Japanese.'], ['あしたは はやく おきなければ なりません。', 'ashita wa hayaku okinakereba narimasen — I have to get up early tomorrow.'], ['きょうは こなくても いいですよ。', 'kyō wa konakute mo ii desu yo — You don’t have to come today.']],
      mistakes: [{ wrong: 'いかないければ', right: 'いかなければ', why: 'Drop the final い of いかない before adding ければ.' }, { wrong: 'たべれます (in formal writing)', right: 'たべられます', why: 'Formal Japanese keeps ら in the potential of group 2 verbs.' }],
      drills: [{ p: 'can read: よ___', a: ['める', 'meru'] }, { p: 'can (do): ___', a: ['できる', 'dekiru'] }, { p: 'must go: いか___ なりません', a: ['なければ', 'nakereba'] }, { p: 'You don’t have to come: こなくても ___です', a: ['いい', 'ii'] }] },
    { id: 'ja-volitional', u: 22, level: 'B1', title: '“Let’s”, invitations and plans', summary: '～ませんか invites (たべませんか), ～ましょう suggests (たべましょう), ～ましょうか offers (もちましょうか); plain volitional: group 1 -u → -ō (いく → いこう), group 2 -よう (たべよう), しよう, こよう; plans: ～ようと おもって います, dictionary form + つもりです.',
      body: ['**Invite**: *～ませんか* (won’t you …?): *いっしょに たべませんか*. **Suggest**: *～ましょう* (let’s): *たべましょう*. **Offer**: *～ましょうか* (shall I …?): *にもつを もちましょうか*.', '**Plain volitional** (casual “let’s”): group 1 *-u → -ō*: *いく → いこう, よむ → よもう, かう → かおう*; group 2 *-る → -よう*: *たべよう, みよう*; *する → しよう, くる → こよう*.', '**Plans**: volitional + **と おもって います** (I’m thinking of …): *にほんへ いこうと おもって います*. Firmer: dictionary form + **つもりです** (I intend to): *らいねん けっこんする つもりです*.'],
      examples: [['いっしょに ひるごはんを たべませんか。いいですね、たべましょう。', 'issho ni hirugohan o tabemasen ka. ii desu ne, tabemashō — Shall we have lunch together? Good idea, let’s eat.'], ['らいねん にほんへ いこうと おもって います。', 'rainen Nihon e ikō to omotte imasu — I’m thinking of going to Japan next year.'], ['なつやすみは アルバイトを する つもりです。', 'natsuyasumi wa arubaito o suru tsumori desu — I plan to work part-time over the summer holidays.']],
      mistakes: [{ wrong: 'いきようと おもう', right: 'いこうと おもう', why: 'Group 1 verbs change -u to -ō: いく → いこう.' }],
      drills: [{ p: 'Let’s go (polite): いき___', a: ['ましょう', 'mashō', 'mashou'] }, { p: 'let’s go (casual): ___', a: ['いこう', 'ikō', 'ikou'] }, { p: 'I plan to do it: する ___です', a: ['つもり', 'tsumori'] }, { p: 'Won’t you eat with me? いっしょに たべ___か', a: ['ません', 'masen'] }] },
  ],
  dialogues: [
    { u: 19, level: 'A1', title: 'The next train', lines: [['A', 'すみません、つぎの でんしゃは なんじですか。', 'sumimasen, tsugi no densha wa nanji desu ka — Excuse me, what time is the next train?'], ['B', 'じゅうじ じゅうごふんです。', 'jūji jūgofun desu — It’s at 10:15.']],
      qs: [{ q: 'When is the next train?', a: ['10:15', 'at 10:15', 'ten fifteen', 'a quarter past ten'] }] },
    { u: 22, level: 'B1', title: 'Weekend plans', lines: [['A', 'こんしゅうまつ、なにを しますか。', 'konshūmatsu, nani o shimasu ka — What are you doing this weekend?'], ['B', 'まだ きめて いません。', 'mada kimete imasen — I haven’t decided yet.'], ['A', 'じゃあ、いっしょに えいがを みに いきませんか。', 'jā, issho ni eiga o mi ni ikimasen ka — Then shall we go and see a film together?'], ['B', 'いいですね。いきましょう！', 'ii desu ne. ikimashō! — Sounds good. Let’s go!']],
      qs: [{ q: 'What does A suggest?', a: ['seeing a film', 'see a film', 'going to see a film', 'a film', 'a movie', 'going to the movies'] }] },
  ],
};

export const EXT_JA_MORE2 = { ja };
