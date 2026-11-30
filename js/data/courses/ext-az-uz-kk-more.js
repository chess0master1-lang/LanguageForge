// Azerbaijani, Uzbek and Kazakh units 12–13: the imperative and “let’s”; questions (the question particle and question
// words). Kazakh transliteration follows the course’s existing style. Authored for LanguageForge (original examples);
// pending native-speaker review.
import { V } from './_make.js';

const az = {
  units: [
    { n: 12, level: 'A2', title: 'Commands, “let’s” and buyurun', goal: 'Give instructions and suggest doing things together.', can: ['Use gəl!, otur! (sən) and gəlin!, oturun! (siz)', 'Say don’t with -ma / -mə: narahat olma', 'Say let’s with -aq / -ək: gedək!'] },
    { n: 13, level: 'A1', title: 'Questions: harada, niyə, necə', goal: 'Ask and answer everyday questions.', can: ['Use nə, kim, harada, nə vaxt, niyə, necə, neçə, hansı', 'Ask yes / no questions with intonation or -mı / -mi', 'Answer why with çünki'] },
  ],
  vocab: [
    V('gəl', 'come! (sən)', 'phrase', 'grammar', 12, { forms: ['gəlin'] }), V('otur', 'sit! (sən)', 'phrase', 'grammar', 12, { forms: ['oturun'] }), V('gedək', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('narahat olma', 'don’t worry (sən)', 'phrase', 'emotions', 12, { forms: ['narahat olmayın'] }), V('buyurun', 'please; here you are; come in', 'interj', 'essentials', 12, {}),
    V('harada', 'where', 'adv', 'grammar', 13, {}), V('nə vaxt', 'when', 'adv', 'grammar', 13, {}), V('niyə', 'why', 'adv', 'grammar', 13, {}), V('necə', 'how', 'adv', 'grammar', 13, {}),
    V('hansı', 'which', 'det', 'grammar', 13, {}), V('kim', 'who', 'pron', 'grammar', 13, {}), V('çünki', 'because', 'conj', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'az-imperative', u: 12, level: 'A2', title: 'The imperative and “let’s”', summary: 'sən: the stem (gəl!, otur!); siz: -ın / -in / -un / -ün (gəlin!, oturun!); don’t: -ma / -mə (getmə!, narahat olma!); let’s: -aq / -ək (gedək!); let him: -sın / -sin (gəlsin).',
      body: ['**sən** (informal): the bare stem: *Gəl! Otur! Bax! Yaz!*', '**siz** (plural or polite): **-ın / -in / -un / -ün** with vowel harmony: *Gəlin! Oturun! Baxın!* Invite with *Buyurun*: *Buyurun, oturun.*', '**Don’t**: *-ma / -mə* before the ending: *Getmə! Narahat olma!* (don’t worry), polite *Narahat olmayın.*', '**Let’s**: **-aq / -ək** (after a vowel *-yaq / -yək*): *Gedək! Oxuyaq!*; *Gedəkmi?* (shall we go?). **Let him / her**: *-sın / -sin*: *Gəlsin.*'],
      examples: [['Buyurun, içəri keçin, oturun!', 'Please come in and sit down!'], ['Narahat olma, hər şey yaxşı olacaq.', 'Don’t worry, everything will be fine.'], ['Gəl, kinoya gedək!', 'Come on, let’s go to the cinema!']],
      mistakes: [{ wrong: 'Gələk! (meaning “come!” to a friend)', right: 'Gəl!', why: 'The sən imperative is the bare stem; -ək means “let’s”.' }],
      drills: [{ p: 'Come! (siz): ___', a: ['gəlin', 'gelin', 'Gəlin'] }, { p: 'Let’s go: ___', a: ['gedək', 'gedek', 'Gedək'] }, { p: 'Don’t worry (sən): narahat ___', a: ['olma'] }] },
    { id: 'az-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Question words: nə, kim, harada, haradan, hara, nə vaxt, niyə, necə, neçə, hansı; yes / no questions: rising intonation, or the particle -mı / -mi / -mu / -mü on the verb (Gəlirsənmi?); because = çünki.',
      body: ['**Question words** stay where the answer would be: *Harada yaşayırsan?* (where do you live?) — *Bakıda yaşayıram.* Others: *nə* (what), *kim* (who), *haradan* (from where), *hara* (where to), *nə vaxt* (when), *niyə* (why), *necə* (how), *neçə* (how many), *hansı* (which).', '**Yes / no**: everyday speech uses rising intonation: *Çay içirsən?* The particle **-mı / -mi / -mu / -mü** marks the question more clearly, especially in writing: *Gəlirsənmi?*', 'Answer *niyə?* with **çünki** (because): *Çünki vaxtım yox idi.*'],
      examples: [['Harada yaşayırsan? Bakıda yaşayıram.', 'Where do you live? I live in Baku.'], ['Niyə gəlmədin? Çünki xəstə idim.', 'Why didn’t you come? Because I was ill.']],
      drills: [{ p: 'Where do you live? ___ yaşayırsan?', a: ['harada', 'Harada'] }, { p: 'Why? ___', a: ['niyə', 'niye', 'Niyə'] }, { p: 'because: ___', a: ['çünki', 'cunki'] }, { p: 'Which book? ___ kitab?', a: ['hansı', 'hansi', 'Hansı'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'Weekend plans', lines: [['A', 'Sabah nə edirsən?', 'What are you doing tomorrow?'], ['B', 'Heç nə. Niyə soruşursan?', 'Nothing. Why do you ask?'], ['A', 'Gəl, dənizə gedək!', 'Come on, let’s go to the sea!']],
      qs: [{ q: 'Where does A suggest going?', a: ['the sea', 'sea', 'to the sea', 'the seaside'] }] },
  ],
};

const uz = {
  units: [
    { n: 12, level: 'A2', title: 'Commands, “let’s” and marhamat', goal: 'Give instructions and suggest doing things together.', can: ['Use kel!, o\'tir! (sen) and keling!, o\'tiring! (siz)', 'Say don’t with -ma: xavotir olmang', 'Say let’s with -aylik: boraylik!'] },
    { n: 13, level: 'A1', title: 'Questions: -mi, qayerda, nega', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with -mi: Choy ichasizmi?', 'Use nima, kim, qayerda, qachon, nega, qanday, qaysi', 'Answer why with chunki'] },
  ],
  vocab: [
    V('kel', 'come! (sen)', 'phrase', 'grammar', 12, { forms: ['keling'] }), V('o\'tiring', 'please sit (siz)', 'phrase', 'grammar', 12, { forms: ['o\'tir'] }), V('boraylik', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('xavotir olmang', 'don’t worry (siz)', 'phrase', 'emotions', 12, { forms: ['xavotir olma'] }), V('marhamat', 'please; here you are; you’re welcome', 'interj', 'essentials', 12, {}),
    V('qayerda', 'where', 'adv', 'grammar', 13, {}), V('qachon', 'when', 'adv', 'grammar', 13, {}), V('nega', 'why', 'adv', 'grammar', 13, {}), V('qanday', 'how; what kind of', 'adv', 'grammar', 13, {}),
    V('qaysi', 'which', 'det', 'grammar', 13, {}), V('chunki', 'because', 'conj', 'grammar', 13, {}), V('-mi', 'question particle', 'part', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'uz-imperative', u: 12, level: 'A2', title: 'The imperative and “let’s”', summary: 'sen: the stem (kel!, o\'tir!); siz: -ing / -ng (keling!, o\'tiring!); don’t: -ma (kelma!, xavotir olmang!); let’s: -aylik / -ylik (boraylik!, ishlaylik!); let him: -sin (kelsin).',
      body: ['**sen** (informal): the bare stem: *Kel! O\'tir! Qara!*', '**siz** (plural or polite): **-ing** (after a vowel **-ng**): *Keling! O\'tiring! Qarang!* Invite with *Marhamat*: *Marhamat, o\'tiring.*', '**Don’t**: *-ma* before the ending: *Kelma! Xavotir olma!*, polite *Xavotir olmang!*', '**Let’s**: **-aylik** (after a vowel **-ylik**): *Boraylik! Ishlaylik!*; everyday speech also says *Ketdik!* (let’s go). **Let him / her**: *-sin*: *Kelsin.*'],
      examples: [['Marhamat, ichkariga kiring, o\'tiring!', 'Please come in and sit down!'], ['Xavotir olmang, hammasi yaxshi bo\'ladi.', 'Don’t worry, everything will be fine.'], ['Keling, choyxonaga boraylik!', 'Come on, let’s go to the teahouse!']],
      drills: [{ p: 'Come! (siz): ___', a: ['keling', 'Keling'] }, { p: 'Let’s go: ___', a: ['boraylik', 'Boraylik'] }, { p: 'Don’t worry (siz): xavotir ___', a: ['olmang'] }] },
    { id: 'uz-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Yes / no: -mi on the verb or noun (Choy ichasizmi? O\'qituvchimisiz?); question words: nima, kim, qayerda, qayerga, qachon, nega / nima uchun, qanday, nechta, qaysi; because = chunki.',
      body: ['**Yes / no**: add **-mi** to the word being asked about, usually the verb: *Choy ichasizmi?* (will you have tea?). With nouns it comes before the personal ending: *O\'qituvchimisiz?* (are you a teacher?).', '**Question words** stay where the answer would be: *Qayerda yashaysiz?* — *Toshkentda yashayman.* Others: *nima* (what), *kim* (who), *qayerga* (where to), *qachon* (when), *nega / nima uchun* (why), *qanday* (how), *nechta* (how many), *qaysi* (which).', 'Answer *nega?* with **chunki** (because): *Chunki vaqtim yo\'q edi.*'],
      examples: [['Qayerda yashaysiz? Toshkentda yashayman.', 'Where do you live? I live in Tashkent.'], ['Nega kelmadingiz? Chunki kasal edim.', 'Why didn’t you come? Because I was ill.']],
      drills: [{ p: 'Where do you live? ___ yashaysiz?', a: ['qayerda', 'Qayerda'] }, { p: 'Do you drink tea? Choy ichasiz___?', a: ['mi'] }, { p: 'because: ___', a: ['chunki', 'Chunki'] }, { p: 'When? ___', a: ['qachon', 'Qachon'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A guest', lines: [['A', 'Marhamat, kiring! Choy ichasizmi?', 'Please come in! Will you have some tea?'], ['B', 'Rahmat, ichaman.', 'Thank you, I will.']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'choy', 'some tea'] }] },
  ],
};

const kk = {
  units: [
    { n: 12, level: 'A2', title: 'Commands, “let’s” and кіріңіз', goal: 'Give instructions and suggest doing things together.', can: ['Use кел!, отыр! (сен) and келіңіз!, отырыңыз! (сіз)', 'Say don’t with -ма / -ме: уайымдама', 'Say let’s with -айық / -ейік: барайық!'] },
    { n: 13, level: 'A1', title: 'Questions: ма / ме, қайда, неге', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with ма / ме / ба / бе / па / пе', 'Use не, кім, қайда, қашан, неге, қалай, қай', 'Answer why with себебі'] },
  ],
  vocab: [
    V('кел', 'come! (сен)', 'phrase', 'grammar', 12, { tr: 'kel', forms: ['келіңіз'] }), V('отырыңыз', 'please sit (сіз)', 'phrase', 'grammar', 12, { tr: 'otyryñyz', forms: ['отыр'] }),
    V('барайық', 'let’s go', 'phrase', 'grammar', 12, { tr: 'baraiyq' }), V('уайымдама', 'don’t worry (сен)', 'phrase', 'emotions', 12, { tr: 'uaiymdama', forms: ['уайымдамаңыз'] }), V('кіріңіз', 'please come in (сіз)', 'phrase', 'essentials', 12, { tr: 'kiriñiz' }),
    V('қайда', 'where', 'adv', 'grammar', 13, { tr: 'qaida' }), V('қашан', 'when', 'adv', 'grammar', 13, { tr: 'qaşan' }), V('неге', 'why', 'adv', 'grammar', 13, { tr: 'nege' }), V('қалай', 'how', 'adv', 'grammar', 13, { tr: 'qalai' }),
    V('қай', 'which', 'det', 'grammar', 13, { tr: 'qai' }), V('себебі', 'because', 'conj', 'grammar', 13, { tr: 'sebebi' }),
  ],
  grammar: [
    { id: 'kk-imperative', u: 12, level: 'A2', title: 'The imperative and “let’s”', summary: 'сен: the stem (кел!, отыр!); сіз: -ыңыз / -іңіз (келіңіз!, отырыңыз!); don’t: -ма / -ме / -ба / -бе / -па / -пе (келме!, уайымдама!); let’s: -айық / -ейік (барайық!, кетейік!).',
      body: ['**сен** (informal): the bare stem: *Кел! Отыр! Қара!*', '**сіз** (polite): **-ыңыз / -іңіз** (after a vowel **-ңыз / -ңіз**): *Келіңіз! Отырыңыз! Кіріңіз!* (come in). **сендер** (plural, informal): *Келіңдер!*', '**Don’t**: the negative *-ма / -ме* (after some consonants *-ба / -бе / -па / -пе*): *Келме! Уайымдама!* (don’t worry), polite *Уайымдамаңыз.*', '**Let’s**: **-айық / -ейік** (after a vowel **-йық / -йік**): *Барайық! Кетейік!* Often with *Жүр* (come on): *Жүр, барайық!*'],
      examples: [['Кіріңіз, отырыңыз!', 'Kiriñiz, otyryñyz! — Please come in and sit down!'], ['Уайымдама, бәрі жақсы болады.', 'Uaiymdama, bäri jaqsy bolady. — Don’t worry, everything will be fine.'], ['Жүр, кафеге барайық!', 'Jür, kafege baraiyq! — Come on, let’s go to a café!']],
      drills: [{ p: 'Come! (сіз): ___', a: ['келіңіз', 'keliñiz', 'kelingiz'] }, { p: 'Let’s go: ___', a: ['барайық', 'baraiyq'] }, { p: 'Don’t worry (сен): ___', a: ['уайымдама', 'uaiymdama'] }] },
    { id: 'kk-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Yes / no: the particle ма / ме (after vowels and р, й, у, л), ба / бе (after м, н, ң, ж, з), па / пе (after voiceless consonants), written separately: Шай ішесіз бе?; question words: не, кім, қайда, қашан, неге, қалай, қанша, қай; because = себебі.',
      body: ['**Yes / no**: add the particle **ма / ме / ба / бе / па / пе**, written as a separate word and chosen by vowel harmony and the last sound: *Шай ішесіз бе?* (will you have tea?), *Сіз мұғалімсіз бе?* (are you a teacher?), *Бұл кітап па?* (is this a book?).', '**Question words** stay where the answer would be: *Қайда тұрасыз?* — *Алматыда тұрамын.* Others: *не* (what), *кім* (who), *қайдан* (from where), *қашан* (when), *неге* (why), *қалай* (how), *қанша* (how much), *қай* (which).', 'Answer *неге?* with **себебі** (because).'],
      examples: [['Қайда тұрасыз? Алматыда тұрамын.', 'Qaida tūrasyz? Almatyda tūramyn. — Where do you live? I live in Almaty.'], ['Неге келмедің? Себебі ауырып қалдым.', 'Nege kelmediñ? Sebebi auyryp qaldym. — Why didn’t you come? Because I fell ill.']],
      drills: [{ p: 'Where do you live? ___ тұрасыз?', a: ['қайда', 'qaida'] }, { p: 'Do you drink tea? Шай ішесіз ___?', a: ['бе', 'be'] }, { p: 'because: ___', a: ['себебі', 'sebebi'] }, { p: 'When? ___', a: ['қашан', 'qaşan', 'qashan'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A guest', lines: [['A', 'Кіріңіз! Шай ішесіз бе?', 'Kiriñiz! Şai işesiz be? — Come in! Will you have some tea?'], ['B', 'Рақмет, ішемін.', 'Raqmet, işemin. — Thank you, I will.']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'шай', 'şai', 'some tea'] }] },
  ],
};

export const EXT_AZ_UZ_KK_MORE = { az, uz, kk };
