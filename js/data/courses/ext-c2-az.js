// C2 for Azerbaijani (unit 11): distance and irony (imiş, guya, deyəsən, the -ıb perfect), formal reporting and notice
// style, proverbs (atalar sözləri). Authored for LanguageForge (original examples and texts); pending native-speaker review.
import { V } from './_make.js';

const az = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: distance, irony and proverbs', goal: 'Keep claims at a distance, signal doubt or surprise, use proverbs naturally, and write polished formal Azerbaijani.', can: ['Use imiş, guya and deyəsən for hearsay, irony and guesses: Guya o, işdən çıxıb; Belə imiş!', 'Report formally and write notices: … bildirilib, məlumata görə, nəzərinizə çatdırırıq ki …', 'Use proverbs such as Dost dar gündə tanınar and Damla-damla göl olar'] },
  ],
  vocab: [
    V('guya', 'supposedly; allegedly', 'adv', 'academic', 11), V('deyəsən', 'it seems; I suppose', 'adv', 'academic', 11),
    V('imiş', 'apparently; it turns out (with nouns and adjectives)', 'adv', 'academic', 11), V('bildirilib', 'it has been reported', 'phrase', 'academic', 11, { reg: 'formal' }),
    V('məlumata görə', 'according to information', 'phrase', 'academic', 11, { reg: 'formal' }), V('nəzərinizə çatdırırıq', 'we hereby inform you (formal notices)', 'phrase', 'academic', 11, { reg: 'formal' }),
    V('bir tərəfdən', 'on the one hand', 'phrase', 'academic', 11), V('digər tərəfdən', 'on the other hand', 'phrase', 'academic', 11),
    V('buna baxmayaraq', 'nevertheless', 'phrase', 'academic', 11), V('nəticədə', 'as a result', 'adv', 'academic', 11),
    V('şayiə', 'rumour', 'n', 'academic', 11), V('mənbə', 'source', 'n', 'academic', 11),
    V('dost dar gündə tanınar', 'a friend in need is a friend indeed (lit. a friend is known on a hard day)', 'phrase', 'idiom', 11),
    V('ağıllı düşmən ağılsız dostdan yaxşıdır', 'a clever enemy is better than a foolish friend (proverb)', 'phrase', 'idiom', 11),
    V('damla-damla göl olar', 'many drops make a lake (proverb)', 'phrase', 'idiom', 11),
  ],
  grammar: [
    { id: 'az-c2-distance', u: 11, level: 'C2', title: 'Distance and irony: imiş, guya, deyəsən and the -ıb perfect', summary: 'Azerbaijani keeps claims at a distance in several ways: imiş with nouns and adjectives (O, həkim imiş = so he’s a doctor), guya for doubtful claims (Guya o, işdən çıxıb = supposedly he has quit), deyəsən for guesses (Deyəsən, yağış yağacaq), and the -ıb perfect for things learned second-hand (O, gəlib = he has come, I hear).',
      body: ['**imiş** (and the suffix *-mış*) marks hearsay or a discovery: *O, həkim imiş* (so he’s a doctor; it turns out he’s a doctor), *Belə imiş!* (so that’s how it is!), *Su olmayacaqmış* (there won’t be any water, they say).',
        '**guya** casts doubt: *Guya o, işdən çıxıb* (supposedly he has quit his job). It often signals that the speaker does not believe it.',
        '**deyəsən** marks a guess: *Deyəsən, axşam yağış yağacaq* (it looks as if it will rain this evening).',
        '**Formal reporting**: *… bildirilib* (it has been reported that …), *məlumata görə* (according to information), *nazirliyin məlumatına görə* (according to the ministry).'],
      examples: [['Guya o, işdən çıxıb.', 'Supposedly he has quit his job.'], ['Deyəsən, axşam yağış yağacaq.', 'It looks as if it will rain this evening.'], ['Nazirliyin məlumatına görə, qiymətlər artıb.', 'According to the ministry, prices have risen.']],
      drills: [{ p: '“Supposedly he has quit”: ___ o, işdən çıxıb', a: ['Guya', 'guya'] }, { p: '“It looks as if it will rain”: ___, yağış yağacaq', a: ['Deyəsən', 'deyəsən', 'deyesen'] }, { p: '“So that’s how it is!”: Belə ___!', a: ['imiş', 'imis'] }],
      mistakes: [{ wrong: 'Mən həkim imişəm. (stating your own job)', right: 'Mən həkiməm.', why: 'imiş presents something as heard or discovered; about a fact you simply know, use the plain form.' }] },
    { id: 'az-c2-register', u: 11, level: 'C2', title: 'Proverbs and formal notices', summary: 'Proverbs (atalar sözləri) carry an argument in a few words: Dost dar gündə tanınar, Ağıllı düşmən ağılsız dostdan yaxşıdır, Damla-damla göl olar. Formal notices have fixed formulas: Hörmətli sakinlər!, Nəzərinizə çatdırırıq ki …, Narahatçılığa görə üzr istəyirik.',
      body: ['**Proverbs** use the aorist and are quoted exactly: *Dost dar gündə tanınar* (a friend is known on a hard day), *Ağıllı düşmən ağılsız dostdan yaxşıdır* (a clever enemy is better than a foolish friend), *Damla-damla göl olar* (drop by drop a lake is made).',
        '**Notices** open with *Hörmətli sakinlər!* (Dear residents!), announce with *Nəzərinizə çatdırırıq ki, …* (we hereby inform you that …), give the reason with *… ilə əlaqədar* (in connection with …) and close with *Narahatçılığa görə üzr istəyirik* (we apologise for the inconvenience).'],
      examples: [['Dost dar gündə tanınar.', 'A friend in need is a friend indeed.'], ['Ağıllı düşmən ağılsız dostdan yaxşıdır.', 'A clever enemy is better than a foolish friend.'], ['Nəzərinizə çatdırırıq ki, sabah su olmayacaq.', 'Please note that there will be no water tomorrow.']],
      drills: [{ p: 'Proverb: Dost dar gündə ___', a: ['tanınar', 'taninar'] }, { p: 'Proverb: Damla-damla göl ___', a: ['olar'] }, { p: 'Notice: Nəzərinizə ___ ki, …', a: ['çatdırırıq', 'catdiririq'] }],
      mistakes: [{ wrong: 'Dost dar gündə tanınır.', right: 'Dost dar gündə tanınar.', why: 'Proverbs keep their fixed aorist form (-ar / -ər).' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'Elvin milyonçu olub?', lines: [
      ['A', 'Eşitmisən? Guya Elvin milyonçu olub!', 'Have you heard? Elvin has supposedly become a millionaire!'],
      ['B', 'Elvin? O, həmişə borc pul istəyirdi. Deyəsən, bu da şayiədir.', 'Elvin? He was always asking to borrow money. I suspect this is just a rumour too.'],
      ['A', 'Yox, deyirlər, onun tətbiqini böyük bir şirkət alıb.', 'No, they say a big company has bought his app.'],
      ['B', 'Belə imiş! Onda gərək ona zəng edim. Dost dar gündə tanınar, amma yaxşı gündə də unutmaq olmaz.', 'So that’s how it is! Then I should call him. A friend in need is a friend indeed, but you mustn’t forget friends on good days either.'],
      ['A', 'Hə, hə. Sən də birdən-birə onun ən yaxın dostu oldun!', 'Yeah, right. Suddenly you’re his best friend!'],
      ['B', 'Zarafat edirəm. Amma təbrik etmək lazımdır, deyəsən.', 'I’m joking. But I suppose we should congratulate him.']],
      qs: [{ q: 'What is the rumour about Elvin?', a: ['he has become a millionaire'] }, { q: 'Why is B doubtful at first?', a: ['Elvin was always borrowing money'] }, { q: 'What has supposedly happened?', a: ['a big company bought his app'] }, { q: 'What does A tease B about?', a: ['suddenly becoming Elvin’s best friend'] }] },
  ],
  scenarios: [
    { title: 'Bələdiyyə iclası: park, yoxsa ticarət mərkəzi?', level: 'C2', setting: 'A municipal meeting in Ganja about building a shopping centre on the site of a park.', goal: 'Weigh both sides, challenge a doubtful claim, propose an alternative and close politely.',
      turns: [
        { bot: ['Parkın yerində ticarət mərkəzi tikilməsi barədə nə düşünürsünüz?', 'What do you think about building a shopping centre where the park is?'], kw: [['bir tərəfdən', 'digər tərəfdən', 'park']], model: ['Bir tərəfdən, ticarət mərkəzi yeni iş yerləri yaradar. Digər tərəfdən, uşaqların oynamağa başqa yeri yoxdur.', 'On the one hand, a shopping centre would create new jobs. On the other hand, the children have nowhere else to play.'] },
        { bot: ['Guya sakinlərin çoxu bu layihəni dəstəkləyir.', 'Supposedly most residents support this project.'], kw: [['sorğu', 'görə', 'əksəriyyəti']], model: ['Bu, doğru deyil. Bizim sorğumuza görə, sakinlərin əksəriyyəti parkın qalmasını istəyir.', 'That isn’t true. According to our survey, most residents want the park to stay.'] },
        { bot: ['Bəs sizin təklifiniz nədir?', 'So what is your proposal?'], kw: [['təklif', 'nəticədə', 'boş']], model: ['Təklifim budur: ticarət mərkəzini şəhərin kənarındakı boş ərazidə tikmək. Nəticədə həm park qalar, həm də iş yerləri açılar.', 'My proposal is this: build the shopping centre on the empty land at the edge of town. As a result, the park would stay and the jobs would still be created.'] },
        { bot: ['Təşəkkür edirik, fikriniz qeydə alındı.', 'Thank you, your view has been noted.'], kw: [['təşəkkür', 'ümid']], model: ['Mən də təşəkkür edirəm. Ümid edirəm ki, sakinlərin səsi eşidiləcək.', 'Thank you too. I hope the residents’ voice will be heard.'] },
      ] },
  ],
  texts: [
    { title: 'Bir stəkan çay', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Azərbaycanda qonaq gələndə ilk sual belədir: «Çay içərsiniz?» Cavab heç vaxt «yox» olmamalıdır.', 'In Azerbaijan, when a guest arrives, the first question is: “Will you have tea?” The answer should never be “no”.'],
        ['Çay armudu stəkanda, mürəbbə və qənd ilə verilir. Deyirlər, armudu stəkan çayı uzun müddət isti saxlayırmış.', 'Tea is served in a pear-shaped glass, with jam and sugar lumps. They say the pear-shaped glass keeps the tea hot for a long time.'],
        ['Bir tərəfdən, çay sadəcə içki deyil, söhbətə dəvətdir. Digər tərəfdən, müasir şəhərdə insanlar tələsir və çayı plastik stəkanda, yolda içirlər.', 'On the one hand, tea is not just a drink but an invitation to talk. On the other hand, in the modern city people are in a hurry and drink their tea from plastic cups on the go.'],
        ['Buna baxmayaraq, çayxanalar hələ də doludur. Orada kişilər nərd oynayır, siyasət və futbol haqqında mübahisə edirlər.', 'Nevertheless, the teahouses are still full. There men play backgammon and argue about politics and football.'],
        ['Deyəsən, nə qədər tələssək də, bir stəkan çaya həmişə vaxt taparıq.', 'It seems that however much of a hurry we are in, we will always find time for a glass of tea.']],
      qs: [{ q: 'What is the first question asked of a guest?', a: ['will you have tea'] }, { q: 'How is tea served?', a: ['in a pear-shaped glass with jam and sugar lumps'] }, { q: 'What is changing in the modern city?', a: ['people drink tea in a hurry from plastic cups'] }, { q: 'What happens in the teahouses?', a: ['men play backgammon and argue about politics and football'] }] },
    { title: 'Nənəmin bağı', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Nənəm hər yaz bağda pomidor əkərdi. Deyərdi ki, öz əlinlə əkdiyin pomidorun dadı başqa olur.', 'Every spring my grandmother used to plant tomatoes in the garden. She would say that tomatoes you plant with your own hands taste different.'],
        ['Biz şəhərə köçəndən sonra bağ satıldı. Nənəm heç nə demədi, amma o yaz çox susqun idi.', 'After we moved to the city, the garden was sold. Grandmother said nothing, but that spring she was very quiet.'],
        ['Bir gün eyvanda bir neçə saksı gördüm. İçində kiçik pomidor tingləri var imiş.', 'One day I noticed a few flowerpots on the balcony. It turned out there were little tomato seedlings in them.'],
        ['Nənəm gülümsədi: «Bağ getdi, amma əllərim qalıb.» Həmin yay ən dadlı pomidorları eyvanda yedik.', 'Grandmother smiled: “The garden is gone, but my hands are still here.” That summer we ate the tastiest tomatoes, grown on the balcony.']],
      qs: [{ q: 'What did Grandmother plant every spring?', a: ['tomatoes'] }, { q: 'What happened to the garden?', a: ['it was sold after the family moved to the city'] }, { q: 'What did the narrator find on the balcony?', a: ['flowerpots with tomato seedlings'] }, { q: 'Which form shows the narrator’s discovery?', a: ['var imiş'] }] },
  ],
  writing: [
    { id: 'az-c2-meqale', level: 'C2', prompt: 'Write a short column (150–200 words): is it better to build your life in Baku or in the regions?', sub: 'Weigh both sides (bir tərəfdən / digər tərəfdən), report a doubtful claim with guya, use nəticədə and buna baxmayaraq, include a proverb, and end with a clear position.', use: ['bir tərəfdən', 'digər tərəfdən', 'buna baxmayaraq', 'nəticədə'],
      model: ['Hər il minlərlə gənc rayonlardan Bakıya köçür. Guya paytaxtda həyat daha asandır. Bir tərəfdən, bu, qismən doğrudur: Bakıda universitetlər, iş yerləri və mədəniyyət mərkəzləri daha çoxdur. Digər tərəfdən, kirayə qiymətləri çox bahadır, şəhər səs-küylü və sıxdır. Nəticədə bir çox gənc maaşının yarısını mənzilə verir. Buna baxmayaraq, mən rayonlarda gələcəyi görürəm. İnternet sayəsində artıq bir çox işi istənilən yerdən görmək olar. Əgər rayonlarda yaxşı məktəblər və xəstəxanalar olsa, gənclər evlərindən uzaqlaşmazdı. Damla-damla göl olar: geri qayıdan hər gənc doğma kəndini bir az da canlandırar.',
        'Every year thousands of young people move from the regions to Baku. Supposedly life is easier in the capital. On the one hand, this is partly true: Baku has more universities, jobs and cultural centres. On the other hand, rents are very high, and the city is noisy and crowded. As a result, many young people spend half their salary on a flat. Nevertheless, I see the future in the regions. Thanks to the internet, much work can now be done from anywhere. If the regions had good schools and hospitals, young people would not leave home. Many drops make a lake: every young person who comes back brings their home village a little more to life.'] },
    { id: 'az-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the housing office, then a message to a friend.', sub: 'There is no water in the building on Wednesday 10 December from 10:00 to 18:00 because the pipes are being replaced. Version 1 is formal (Hörmətli sakinlər!, nəzərinizə çatdırırıq ki, … ilə əlaqədar, nəticədə, üzr istəyirik); version 2 is informal, with -mış and deyəsən. Keep the facts identical.', use: ['nəzərinizə çatdırırıq', 'nəticədə', 'deyəsən'],
      model: ['1) Hörmətli sakinlər! Nəzərinizə çatdırırıq ki, boruların dəyişdirilməsi ilə əlaqədar 10 dekabr, çərşənbə günü saat 10:00-dan 18:00-dək binada su olmayacaq. Nəticədə həmin gün üçün suyu əvvəlcədən ehtiyat kimi yığmağınız xahiş olunur. Narahatçılığa görə üzr istəyirik. Mənzil-İstismar Sahəsi  2) Salam, Leyla! Eşitmisən? Çərşənbə günü səhər ondan axşam altıya qədər su olmayacaqmış, boruları dəyişirlər. Deyəsən, axşamdan vedrələri doldurmaq lazımdır. Gəl, o gün bizdə çay içək, bizim çəndə su var!',
        '1) Dear residents! We hereby inform you that, owing to the replacement of the pipes, there will be no water in the building on Wednesday 10 December from 10:00 to 18:00. As a result, you are requested to store water in advance for that day. We apologise for the inconvenience. The Housing Office  2) Hi, Leyla! Have you heard? Apparently there’ll be no water on Wednesday from ten in the morning till six in the evening; they’re replacing the pipes. I guess we need to fill the buckets the night before. Come and have tea at ours that day, our tank has water!'] },
  ],
};

export const EXT_C2_AZ = { az };
