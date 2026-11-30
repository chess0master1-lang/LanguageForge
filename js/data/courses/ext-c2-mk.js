// C2 for Macedonian (unit 11): the three definite articles (-от, -ов, -он) for closeness, distance and attitude,
// formal reporting, proverbs, and switching register. Vocabulary and drill answers carry transliteration like the rest
// of the course. Authored for LanguageForge (original examples and texts); pending native-speaker review.
import { V } from './_make.js';

const mk = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: three articles, reporting and proverbs', goal: 'Use the three definite articles for closeness, distance and attitude, report at a distance in formal style, and use proverbs naturally.', can: ['Use the proximal and distal articles: човеков (this fellow here), куќана (that house over there), летово (this summer)', 'Report formally: според …, наводно, … е соопштено дека …', 'Use proverbs such as Ни лук јал, ни лук мирисал and Тивка вода брег рони'] },
  ],
  vocab: [
    V('според', 'according to', 'prep', 'academic', 11, { tr: 'spored' }), V('наводно', 'allegedly; supposedly', 'adv', 'academic', 11, { tr: 'navodno' }),
    V('соопштено', 'announced (е соопштено дека: it was announced that)', 'phrase', 'academic', 11, { tr: 'soopšteno', reg: 'formal' }), V('од една страна', 'on the one hand', 'phrase', 'academic', 11, { tr: 'od edna strana' }),
    V('од друга страна', 'on the other hand', 'phrase', 'academic', 11, { tr: 'od druga strana' }), V('сепак', 'nevertheless; still', 'adv', 'academic', 11, { tr: 'sepak' }),
    V('како резултат', 'as a result', 'phrase', 'academic', 11, { tr: 'kako rezultat' }), V('гласина', 'rumour', 'n', 'academic', 11, { tr: 'glasina', gen: 'f' }),
    V('извор', 'source', 'n', 'academic', 11, { tr: 'izvor', gen: 'm' }), V('летово', 'this summer', 'adv', 'academic', 11, { tr: 'letovo' }),
    V('вечерва', 'this evening', 'adv', 'academic', 11, { tr: 'večerva' }),
    V('ни лук јал, ни лук мирисал', 'to act as if one had nothing to do with it (lit. neither ate onion nor smelled onion)', 'phrase', 'idiom', 11, { tr: 'ni luk jal, ni luk mirisal' }),
    V('кој копа јама другиму, сам паѓа во неа', 'whoever digs a pit for another falls into it himself (proverb)', 'phrase', 'idiom', 11, { tr: 'koj kopa jama drugimu, sam paǵa vo nea' }),
    V('тивка вода брег рони', 'still waters run deep (lit. quiet water wears away the bank)', 'phrase', 'idiom', 11, { tr: 'tivka voda breg roni' }),
  ],
  grammar: [
    { id: 'mk-c2-articles', u: 11, level: 'C2', title: 'Three articles: -от, -ов, -он', summary: 'Macedonian has three definite articles: neutral -от (човекот, the man), proximal -ов (човеков, this man here) and distal -он (човекон, that man over there). Besides place, the proximal and distal forms carry attitude, warm or irritated: Што сака овој човеков? (what does this fellow want?).',
      body: ['**Neutral** -от / -та / -то / -те: *човекот, жената, детето, луѓето* (the man, the woman, the child, the people).',
        '**Proximal** -ов / -ва / -во / -ве for things near the speaker: *човеков* (this man here), *книгава* (this book here), *детево* (this child here). **Distal** -он / -на / -но / -не for things far away: *куќана на ридот* (that house over there on the hill).',
        '**Attitude**: proximal forms can sound affectionate or irritated, depending on tone: *Што сака овој човеков?* (what does this fellow want?), *Убаво е времево* (lovely weather we’re having).',
        '**Time** expressions use the proximal article: *летово* (this summer), *вечерва* (this evening), *годинава* (this year), *утрово* (this morning).'],
      examples: [['Што сака овој човеков?', 'What does this fellow want?'], ['Ја гледаш куќана на ридот?', 'Do you see that house over there on the hill?'], ['Летово ќе одиме во Охрид.', 'This summer we’re going to Ohrid.']],
      drills: [{ p: 'Proximal article, “this book here”: ___', a: ['книгава', 'knigava'] }, { p: 'Distal article, “that house over there”: ___', a: ['куќана', 'kuḱana', 'kukjana'] }, { p: '“This summer” (proximal): ___', a: ['летово', 'letovo'] }],
      mistakes: [{ wrong: 'Куќава на ридот (pointing far away)', right: 'Куќана на ридот', why: '-ва points to something near the speaker; for something far away use the distal -на.' }] },
    { id: 'mk-c2-reporting', u: 11, level: 'C2', title: 'Formal reporting and proverbs', summary: 'News and formal writing report with според (according to), наводно (allegedly), … е соопштено дека … (it was announced that …) and the l-form for unwitnessed events (Директорот поднел оставка). Proverbs carry an argument in a few words: Тивка вода брег рони.',
      body: ['**Reporting**: *Според министерството, цените пораснале* (according to the ministry, prices have risen); *Наводно, директорот поднел оставка* (allegedly, the director has resigned); *Е соопштено дека …* (it was announced that …). The l-form (*пораснале, поднел*) marks what the writer did not witness.',
        '**Proverbs**: *Ни лук јал, ни лук мирисал* (to act as if one had nothing to do with it), *Кој копа јама другиму, сам паѓа во неа* (whoever digs a pit for another falls into it), *Тивка вода брег рони* (still waters run deep).'],
      examples: [['Според министерството, цените пораснале.', 'According to the ministry, prices have risen.'], ['Наводно, директорот поднел оставка.', 'Allegedly, the director has resigned.'], ['Тивка вода брег рони.', 'Still waters run deep (lit. quiet water wears away the bank).']],
      drills: [{ p: '“According to the ministry”: ___ министерството', a: ['Според', 'според', 'Spored', 'spored'] }, { p: '“Allegedly”: ___, директорот поднел оставка', a: ['Наводно', 'наводно', 'Navodno', 'navodno'] }, { p: 'Proverb: Тивка вода брег ___', a: ['рони', 'roni'] }],
      mistakes: [{ wrong: 'Ни лук јадел, ни лук мирисал', right: 'Ни лук јал, ни лук мирисал', why: 'Proverbs keep their fixed, older forms.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'Зградана таму', lines: [
      ['A', 'Ја гледаш зградана таму? Наводно, ќе ја урнат.', 'Do you see that building over there? Supposedly they’re going to knock it down.'],
      ['B', 'Кој ти рече? Тоа е само гласина.', 'Who told you? That’s just a rumour.'],
      ['A', 'Според комшијата од третиот кат, општината веќе одлучила.', 'According to the neighbour on the third floor, the municipality has already decided.'],
      ['B', 'Тој комшијава? Тој секогаш знае сè, а после ни лук јал, ни лук мирисал.', 'That neighbour of ours? He always knows everything, and afterwards acts as if he had nothing to do with it.'],
      ['A', 'Сепак, тивка вода брег рони. Подобро е да прашаме во општината.', 'Still, still waters run deep. We’d better ask at the municipality.'],
      ['B', 'Важи, утре ќе одиме заедно.', 'OK, we’ll go together tomorrow.']],
      qs: [{ q: 'What is the rumour?', a: ['the building over there will be knocked down'] }, { q: 'Who is the source?', a: ['the neighbour on the third floor'] }, { q: 'Why is B sceptical about him?', a: ['he always knows everything and then denies any part in it'] }, { q: 'What do they decide?', a: ['to ask at the municipality together tomorrow'] }] },
  ],
  scenarios: [
    { title: 'Јавна расправа: Охрид и новите хотели', level: 'C2', setting: 'A public hearing in Ohrid about building new hotels on the lake shore.', goal: 'Weigh both sides, answer a doubtful claim, propose a condition and close politely.',
      turns: [
        { bot: ['Дали новите хотели на брегот се добри за Охрид?', 'Are the new hotels on the shore good for Ohrid?'], kw: [['од една страна', 'од друга страна', 'езерото']], model: ['Од една страна, хотелите носат работа и туристи. Од друга страна, езерото е кревко и е под заштита на УНЕСКО.', 'On the one hand, the hotels bring jobs and tourists. On the other hand, the lake is fragile and is protected by UNESCO.'] },
        { bot: ['Но наводно, хотелите не го загадуваат езерото.', 'But supposedly the hotels don’t pollute the lake.'], kw: [['сепак', 'според']], model: ['Сепак, според едно истражување, водата близу до брегот е сè позагадена.', 'Still, according to one study, the water near the shore is more and more polluted.'] },
        { bot: ['Што предлагате тогаш?', 'Then what do you propose?'], kw: [['предлагам', 'како резултат']], model: ['Предлагам нови хотели само со пречистителна станица. Како резултат, и туризмот и езерото ќе бидат заштитени.', 'I propose new hotels only with a water treatment plant. As a result, both tourism and the lake will be protected.'] },
        { bot: ['Ви благодариме за мислењето.', 'Thank you for your opinion.'], kw: [['благодарам', 'се надевам']], model: ['Јас благодарам. Се надевам дека ќе нè слушнете.', 'Thank you. I hope you will listen to us.'] },
      ] },
  ],
  texts: [
    { title: 'Зборовите што ги губиме', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Баба ми велеше „комшија“, „сокак“ и „ќепенк“. Внука ми вели „лајк“, „шер“ и „кул“.', 'My grandmother used to say “komšija”, “sokak” and “ḱepenk”. My granddaughter says “like”, “share” and “cool”.'],
        ['Секоја генерација позајмува зборови од јазикот што е на мода. Турцизмите некогаш звучеле модерно, а денес звучат старинско.', 'Every generation borrows words from whatever language is in fashion. Turkish loanwords once sounded modern; today they sound old-fashioned.'],
        ['Од една страна, јазикот мора да живее и да се менува. Од друга страна, кога ќе исчезне зборот, исчезнува и светот што го носел.', 'On the one hand, a language must live and change. On the other hand, when a word disappears, the world it carried disappears with it.'],
        ['Сепак, не верувам дека македонскиот е во опасност. Тивка вода брег рони: јазикот полека ги прифаќа новите зборови и ги прави свои.', 'Still, I don’t believe Macedonian is in danger. Still waters run deep: the language slowly takes in new words and makes them its own.'],
        ['Само да не заборавиме дека и „кул“ еден ден ќе звучи како „ќепенк“.', 'Let’s just not forget that one day “cool” too will sound like “ḱepenk”.']],
      qs: [{ q: 'Which words did the grandmother use?', a: ['komšija, sokak, ḱepenk (Turkish loanwords)'] }, { q: 'Which words does the granddaughter use?', a: ['English words: like, share, cool'] }, { q: 'What is lost when a word disappears, according to the writer?', a: ['the world it carried'] }, { q: 'What does the writer predict about “cool”?', a: ['it will one day sound as old-fashioned as ḱepenk'] }] },
    { title: 'Писмата од Торонто', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Дедо ми секое утро седеше на клупава пред куќата и го чекаше поштарот.', 'Every morning my grandfather sat on this bench in front of the house and waited for the postman.'],
        ['Брат му заминал за Торонто пред педесет години. Велат, таму отворил ресторан и се оженил со Италијанка.', 'His brother had left for Toronto fifty years before. They say he opened a restaurant there and married an Italian woman.'],
        ['Писмата доаѓаа ретко, а дедо ги чуваше во кутијава од чевли, врзани со црвен конец.', 'The letters came rarely, and Grandfather kept them in this shoebox, tied with a red thread.'],
        ['Денес кутијава е кај мене. Понекогаш ја отворам: мириса на хартија, на тутун и на нешто далечно што никогаш не го видов.', 'Today the box is with me. Sometimes I open it: it smells of paper, of tobacco and of something far away that I never saw.']],
      qs: [{ q: 'What did the grandfather do every morning?', a: ['sat on the bench and waited for the postman'] }, { q: 'What do people say about his brother?', a: ['he opened a restaurant in Toronto and married an Italian woman'] }, { q: 'Why are “заминал” and “отворил” in the l-form?', a: ['they report events the narrator did not witness'] }, { q: 'What do the proximal articles in “клупава” and “кутијава” suggest?', a: ['the narrator is close to these things, physically and emotionally'] }] },
  ],
  writing: [
    { id: 'mk-c2-kolumna', level: 'C2', prompt: 'Write a short column (150–200 words): should cars be banned from the centre of Skopje?', sub: 'Weigh both sides (од една страна / од друга страна), report a claim with според or наводно, use како резултат and сепак, include a proverb, and end with a clear position.', use: ['од една страна', 'од друга страна', 'сепак', 'како резултат'],
      model: ['Секоја зима Скопје се буди во смог. Според мерењата, воздухот во градов често е меѓу најзагадените во Европа. Од една страна, автомобилите не се единствениот виновник: голем дел од загадувањето доаѓа од греењето на дрва и јаглен. Од друга страна, сообраќајот во центарот секој ден е сè поголем, а паркиралиштата се преполни. Како резултат, луѓето дишат издувни гасови и губат часови во колона. Сепак, целосна забрана не е решение ако нема добар јавен превоз. Предлагам постепен пристап: прво зони без автомобили за викендите, потоа почести автобуси и безбедни велосипедски патеки. Тивка вода брег рони: малите чекори, ако се постојани, ќе го променат градов.',
        'Every winter Skopje wakes up in smog. According to measurements, the air in this city of ours is often among the most polluted in Europe. On the one hand, cars are not the only culprit: much of the pollution comes from heating with wood and coal. On the other hand, traffic in the centre grows every day and the car parks are overflowing. As a result, people breathe exhaust fumes and lose hours in traffic jams. Still, a total ban is no solution without good public transport. I propose a gradual approach: first car-free zones at weekends, then more frequent buses and safe cycle lanes. Still waters run deep: small steps, if they are steady, will change this city.'] },
    { id: 'mk-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the water company, then a message to a friend.', sub: 'There is no water on Friday 5 December from 08:00 to 16:00 because of repairs to the water mains. Version 1 is formal (Почитувани граѓани, ве известуваме дека …, како резултат, ви благодариме за разбирањето); version 2 is informal, with наводно and the l-form. Keep the facts identical.', use: ['како резултат', 'наводно'],
      model: ['1) Почитувани граѓани, ве известуваме дека поради поправка на водоводната мрежа во петок, 5 декември, од 08:00 до 16:00 часот нема да има вода. Како резултат, ве молиме однапред да обезбедите вода за пиење. Ви благодариме за разбирањето. Водоводното претпријатие  2) Здраво, Ана! Слушна ли? Во петокот од осум до четири немало да има вода, наводно поправаат цевки. Како резултат, ќе мора вечерва да наполниме кофи. Ајде дојди кај мене на кафе тој ден, ние имаме резервоар!',
        '1) Dear citizens, we inform you that owing to repairs to the water mains there will be no water on Friday 5 December from 08:00 to 16:00. As a result, we ask you to make sure you have drinking water in advance. Thank you for your understanding. The Water Company  2) Hi, Ana! Did you hear? Apparently there won’t be any water on Friday from eight to four; supposedly they’re fixing the pipes. So we’ll have to fill buckets this evening. Come over to mine for coffee that day, we’ve got a tank!'] },
  ],
};

export const EXT_C2_MK = { mk };
