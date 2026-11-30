// C2 for Uzbek (unit 11): hearsay with emish / -mish, realisation with ekan, formal reporting, proverbs (maqollar) and
// Alisher Navoi. The Navoi lines are public-domain classical text with original LanguageForge translations; everything
// else is original text, pending native-speaker review.
import { V } from './_make.js';

const uz = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: hearsay, realisation and proverbs', goal: 'Pass on what others say, mark what you have just realised, use proverbs naturally, and write polished formal Uzbek.', can: ["Report hearsay with emish / -mish and realisation with ekan: U kelarmish; U o'qituvchi ekan", "Report formally: … ma'lum qilindi, … deb xabar berildi, hisobotga ko'ra", "Use proverbs such as Sabr tagi — sariq oltin and quote Alisher Navoi"] },
  ],
  vocab: [
    V('emish', 'they say; reportedly (hearsay)', 'adv', 'academic', 11), V('ekan', 'it turns out; so (realisation)', 'adv', 'academic', 11),
    V("ma'lum qilindi", 'it was announced', 'phrase', 'academic', 11, { reg: 'formal' }), V('deb xabar berildi', 'it was reported that', 'phrase', 'academic', 11, { reg: 'formal' }),
    V("ko'ra", 'according to (after -ga: hisobotga ko‘ra)', 'prep', 'academic', 11, { reg: 'formal' }), V('bir tomondan', 'on the one hand', 'phrase', 'academic', 11),
    V('ikkinchi tomondan', 'on the other hand', 'phrase', 'academic', 11), V('shunga qaramay', 'nevertheless; despite this', 'phrase', 'academic', 11),
    V('natijada', 'as a result', 'adv', 'academic', 11), V('mish-mish', 'rumour; gossip', 'n', 'academic', 11, { reg: 'informal' }),
    V('manba', 'source', 'n', 'academic', 11), V('sabr tagi — sariq oltin', 'patience pays off (lit. the bottom of patience is yellow gold)', 'phrase', 'idiom', 11),
    V("mehmon otangdan ulug'", 'a guest is greater than your father (proverb)', 'phrase', 'idiom', 11), V("bir bolaga yetti qo'shni ota-ona", 'it takes a neighbourhood to raise a child (lit. seven neighbours are parents to one child)', 'phrase', 'idiom', 11),
    V("bilagi zo'r birni yiqar, bilimi zo'r mingni yiqar", 'knowledge beats strength (lit. the strong-armed fells one, the strong-minded fells a thousand)', 'phrase', 'idiom', 11),
    V("ko'z tegmasin", 'touch wood (lit. may no evil eye touch it)', 'phrase', 'idiom', 11),
  ],
  grammar: [
    { id: 'uz-c2-hearsay', u: 11, level: 'C2', title: 'Hearsay and realisation: emish / -mish and ekan', summary: "Beyond -ibdi (a discovered result), Uzbek keeps claims at a distance with emish / -mish (hearsay: Ertaga yomg'ir yog'armish = they say it will rain tomorrow) and marks realisation with ekan (U o'qituvchi ekan = so he's a teacher; it turns out he's a teacher). Formal writing reports with … ma'lum qilindi and …ga ko'ra.",
      body: ["**emish / -mish** passes on hearsay: *U kasal emish* (he is ill, they say), *Ertaga yomg'ir yog'armish* (it will rain tomorrow, they say), *Direktor ketgan emish* (the director has supposedly left). With irony it signals doubt: *U juda aqlli emish!* (he's supposedly very clever!).",
        "**ekan** marks realisation, or a report you accept: *U o'qituvchi ekan* (so he is a teacher), *Siz ham shu yerda ekansiz!* (so you're here too!), *Kech bo'lib qolgan ekan* (it turned out to be late).",
        "**Formal reporting**: *… ma'lum qilindi* (it was announced that …), *… deb xabar berildi* (it was reported that …), *hisobotga ko'ra* (according to the report), *aytishlaricha* (according to what people say)."],
      examples: [["Ertaga yomg'ir yog'armish.", 'They say it will rain tomorrow.'], ["U o'qituvchi ekan.", 'So he is a teacher (it turns out).'], ["Hisobotga ko'ra, narxlar oshgan.", 'According to the report, prices have risen.']],
      drills: [{ p: 'Hearsay, “he is ill, they say”: U kasal ___', a: ['emish'] }, { p: "Realisation, “so he's a teacher”: U o'qituvchi ___", a: ['ekan'] }, { p: '“According to the report”: hisobotga ___', a: ["ko'ra", 'kora'] }],
      mistakes: [{ wrong: 'Men kasal emish. (about how you feel)', right: 'Men kasalman.', why: 'emish passes on what others say; about your own state use the plain form.' }] },
    { id: 'uz-c2-maqol', u: 11, level: 'C2', title: 'Proverbs (maqollar) and Navoi', summary: "Uzbek speech is rich in proverbs: Sabr tagi — sariq oltin (patience pays off), Mehmon otangdan ulug' (a guest is greater than your father), Bir bolaga yetti qo'shni ota-ona (seven neighbours are parents to one child). Lines of Alisher Navoi are quoted in speeches.",
      body: ["**Patience and knowledge**: *Sabr tagi — sariq oltin* (the bottom of patience is yellow gold), *Bilagi zo'r birni yiqar, bilimi zo'r mingni yiqar* (the strong-armed fells one, the strong-minded fells a thousand).",
        "**Hospitality and community**: *Mehmon otangdan ulug'* (a guest is greater than your father), *Bir bolaga yetti qo'shni ota-ona* (it takes a whole neighbourhood to raise a child).",
        "**Navoi** (15th century) is quoted in old Uzbek: *Odamiy ersang, demagil odamiy / Oniki, yo'q xalq g'amidin g'ami* (if you are human, do not call human one who has no care for the people's sorrow). *ersang* is modern *bo'lsang*; *demagil* is *dema*."],
      examples: [['Sabr tagi — sariq oltin.', 'Patience pays off (lit. the bottom of patience is yellow gold).'], ["Bilagi zo'r birni yiqar, bilimi zo'r mingni yiqar.", 'Strength of arm defeats one; strength of mind defeats a thousand.'], ["Mehmon otangdan ulug'.", 'A guest is greater than your father.']],
      drills: [{ p: 'Patience pays off: Sabr tagi — sariq ___', a: ['oltin'] }, { p: 'A guest is greater than your father: Mehmon otangdan ___', a: ["ulug'", 'ulug'] }, { p: "Strength of mind: bilimi zo'r ___ yiqar", a: ['mingni'] }],
      mistakes: [{ wrong: 'Sabr tagi — sariq kumush', right: 'Sabr tagi — sariq oltin', why: 'Proverbs are fixed: the reward of patience is oltin (gold).' }] },
  ],
  dialogues: [
    { level: 'C2', title: "Mahalladagi mish-mish", lines: [
      ['A', "Eshitdingizmi? Mahallamizdan katta yo'l o'tarmish.", 'Have you heard? They say a big road is going to go through our neighbourhood.'],
      ['B', "Kim aytdi? Bu shunchaki mish-mish bo'lsa kerak.", 'Who said so? It must just be gossip.'],
      ['A', "Hokimiyatdan bir odam kelib, uylarni o'lchab ketibdi.", 'Apparently a man from the district office came and measured the houses.'],
      ['B', "Shunaqa ekan-da! Unda oqsoqoldan so'rash kerak.", 'So that’s how it is! Then we should ask the mahalla elder.'],
      ['A', "To'g'ri. Shoshilmaylik, sabr tagi — sariq oltin.", 'Right. Let’s not rush; patience pays off.'],
      ['B', "Ertaga ertalab birga boramiz. Ko'z tegmasin, hozircha uylarimiz joyida.", 'We’ll go together tomorrow morning. Touch wood, our houses are still standing for now.']],
      qs: [{ q: 'What is the rumour?', a: ['a big road will go through the neighbourhood'] }, { q: 'What did the man from the district office apparently do?', a: ['measured the houses'] }, { q: 'Whom will they ask?', a: ['the mahalla elder (oqsoqol)'] }, { q: 'Which form shows that A only heard about the road?', a: ["o'tarmish (-mish, hearsay)"] }] },
  ],
  scenarios: [
    { title: "Ota-onalar majlisi: maktabda telefon", level: 'C2', setting: 'A parents’ meeting at a school in Tashkent about phones in lessons. The head teacher asks for your view.', goal: 'Weigh both sides, answer a claim you doubt, propose a rule and close politely.',
      turns: [
        { bot: ['Bolalar darsda telefon ishlatmasligi kerak, deb hisoblaysizmi?', 'Do you think children should not use phones in lessons?'], kw: [['bir tomondan', 'ikkinchi tomondan', 'telefon']], model: ["Bir tomondan, telefon diqqatni chalg'itadi. Ikkinchi tomondan, u ba'zan o'qishga yordam beradi.", 'On the one hand, the phone is a distraction. On the other hand, it sometimes helps with studying.'] },
        { bot: ["Ammo aytishlaricha, bolalar kun bo'yi o'yin o'ynarmish.", 'But they say children play games all day long.'], kw: [['shunga qaramay', "ko'ra"]], model: ["Ba'zilari shunday. Shunga qaramay, maktab hisobotiga ko'ra, telefon bilan ishlaydigan darslarda baholar pasaymagan.", 'Some do. Nevertheless, according to the school’s report, marks have not fallen in lessons that use phones.'] },
        { bot: ['Unda nima taklif qilasiz?', 'Then what do you propose?'], kw: [['taklif', "o'qituvchi", 'natijada']], model: ["Taklifim shuki, telefonlar faqat o'qituvchi ruxsat berganda ishlatilsin. Natijada ham tartib, ham foyda bo'ladi.", 'My proposal is that phones be used only when the teacher allows it. As a result, there will be both order and benefit.'] },
        { bot: ['Rahmat, fikringiz qabul qilindi.', 'Thank you, your view has been noted.'], kw: [['rahmat', 'umid']], model: ['Sizga ham rahmat. Umid qilamanki, bolalar uchun eng yaxshi qaror qabul qilinadi.', 'Thank you too. I hope the best decision for the children will be made.'] },
      ] },
  ],
  texts: [
    { title: "Bir bolaga yetti qo'shni", level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [["O'zbekistonda bir maqol bor: «Bir bolaga yetti qo'shni ota-ona». Mahallada hamma bir-birini taniydi va bolalarga hamma qaraydi.", 'In Uzbekistan there is a proverb: “Seven neighbours are parents to one child.” In the mahalla everyone knows everyone, and everyone keeps an eye on the children.'],
        ["Bir tomondan, bu juda chiroyli an'ana. Ota-onalar ishda bo'lganda ham, bola yolg'iz qolmaydi.", 'On the one hand, it is a beautiful tradition. Even when the parents are at work, the child is never alone.'],
        ["Ikkinchi tomondan, mahallada sir saqlash qiyin. Kimdir kech qaytsa, ertasi kuni butun ko'cha bilarmish.", 'On the other hand, it is hard to keep a secret in the mahalla. If someone comes home late, the whole street knows by the next day, or so they say.'],
        ["Shunga qaramay, men bu an'anani yo'qotmaslik kerak deb o'ylayman. Shahar kattalashgani sari odamlar yolg'izlashmoqda.", 'Nevertheless, I think we must not lose this tradition. As cities grow, people are growing lonelier.'],
        ["Balki yechim oddiydir: qo'shniga salom bering, lekin uning derazasiga qaramang.", 'Perhaps the answer is simple: greet your neighbour, but don’t look through their window.']],
      qs: [{ q: 'What does the proverb say about raising children?', a: ['seven neighbours are parents to one child'] }, { q: 'What is the advantage of the mahalla?', a: ['children are never left alone'] }, { q: 'What is the disadvantage?', a: ['it is hard to keep a secret'] }, { q: 'What balance does the writer propose?', a: ['greet your neighbour but respect their privacy'] }] },
    { title: 'Alisher Navoiy: ikki parcha', level: 'C2', kind: 'Poems (Alisher Navoi, 15th century)', source: "Alisher Navoi, a couplet and a ruba'i (15th century; public domain), in modern Uzbek Latin transliteration; translation by LanguageForge", license: 'Public domain text; original translation',
      paras: [["Odamiy ersang, demagil odamiy / Oniki, yo'q xalq g'amidin g'ami.", 'If you are human, do not call human / one who has no care for the people’s sorrow.'],
        ["Har kimki vafo qilsa, vafo topqusidur, / Har kimki jafo qilsa, jafo topqusidur,", 'Whoever is faithful will find faithfulness, / whoever is cruel will find cruelty;'],
        ["Yaxshi kishi ko'rmagay yomonlig' hargiz, / Har kimki yomon bo'lsa, jazo topqusidur.", 'a good person will never meet with evil; / whoever is evil will find punishment.']],
      qs: [{ q: 'Whom does Navoi refuse to call human?', a: ['someone who does not care about the people’s sorrow'] }, { q: 'What will the faithful find?', a: ['faithfulness'] }, { q: 'What will the evil find?', a: ['punishment'] }, { q: 'What are “ersang” and “topqusidur” in modern Uzbek?', a: ["bo'lsang; topadi"] }] },
  ],
  writing: [
    { id: 'uz-c2-maqola', level: 'C2', prompt: 'Write a short column (150–200 words): should young Uzbeks go abroad to work?', sub: 'Weigh both sides (bir tomondan / ikkinchi tomondan), report a claim with emish or aytishlaricha, use natijada and shunga qaramay, include a proverb, and end with a clear position.', use: ['bir tomondan', 'ikkinchi tomondan', 'shunga qaramay', 'natijada'],
      model: ["Har yili minglab yoshlar ish izlab chet elga ketmoqda. Aytishlaricha, u yerda maosh bir necha barobar ko'p emish. Bir tomondan, bu haqiqat: ko'plab oilalar chet eldan yuborilgan pul hisobiga uy quradi, farzandlarini o'qitadi. Ikkinchi tomondan, yoshlar oiladan uzoqda og'ir sharoitda ishlaydi, ba'zilari aldanib, pulsiz qaytadi. Natijada qishloqlarda faqat keksalar va bolalar qolmoqda. Shunga qaramay, men hech kimni ketishdan to'xtatmoqchi emasman. Davlat va tadbirkorlar bu yerda ham yaxshi ish o'rinlari yaratsa, ko'pchilik o'z yurtida qolishni afzal ko'radi. Sabr tagi — sariq oltin: o'zgarish birdaniga bo'lmaydi, lekin u albatta keladi.",
        'Every year thousands of young people go abroad looking for work. They say wages there are several times higher. On the one hand, this is true: many families build houses and educate their children with money sent from abroad. On the other hand, young people work far from their families in hard conditions, and some are cheated and come home with nothing. As a result, only the elderly and children are left in the villages. Nevertheless, I do not want to stop anyone from leaving. If the state and entrepreneurs create good jobs here too, most people will prefer to stay in their own country. Patience pays off: change does not come all at once, but it will surely come.'] },
    { id: 'uz-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the mahalla committee, then a message to a friend.', sub: "The gas supply is off on Thursday 4 December from 9:00 to 17:00 for pipe repairs. Version 1 is formal (E'lon, … munosabati bilan, ma'lum qilamiz, natijada, uzr so'raymiz); version 2 is informal, with emish and ekan. Keep the facts identical.", use: ['natijada', 'emish', 'ekan'],
      model: ["1) E'lon. Hurmatli mahalla aholisi! Gaz quvurlarini ta'mirlash munosabati bilan 4-dekabr, payshanba kuni soat 9:00 dan 17:00 gacha gaz ta'minoti to'xtatilishini ma'lum qilamiz. Natijada bu vaqt ichida gaz plitalaridan foydalanib bo'lmaydi. Noqulayliklar uchun uzr so'raymiz. Mahalla qo'mitasi  2) Salom, Dilnoza! Payshanba kuni ertalab to'qqizdan kechki beshgacha gaz bo'lmas emish, quvurlarni ta'mirlasharmish. Natijada ovqatni oldinroq pishirib qo'yish kerak ekan. O'sha kuni bizga choyga kel, bizda elektr choynak bor!",
        '1) Notice. Dear residents of the mahalla! We hereby announce that, owing to repairs to the gas pipes, the gas supply will be cut on Thursday 4 December from 9:00 to 17:00. As a result, gas stoves cannot be used during this time. We apologise for the inconvenience. The Mahalla Committee  2) Hi, Dilnoza! Apparently there’ll be no gas on Thursday from nine in the morning to five in the evening; they’re repairing the pipes. So it turns out we need to cook early. Come round for tea that day, we’ve got an electric kettle!'] },
  ],
};

export const EXT_C2_UZ = { uz };
