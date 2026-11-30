// “Work and jobs” units for seventeen African, Southeast Asian and Pacific courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function work(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Ask and say what people do for a living and where they work.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'work', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-work`, u: n, level: 'A2', title: 'Jobs: what you do and where', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const zu = work('zu', 17, { title: 'Usebenza kuphi? Work', can: ['Ask Usebenza kuphi?', 'Say ngingunesi (I’m a nurse)', 'Use ngisebenza e-… and njenge-'],
  words: [['uthisha', 'teacher'], ['unesi', 'nurse'], ['unjiniyela', 'engineer'], ['umpheki', 'cook'], ['umthengisi', 'seller'], ['ihhovisi', 'office'], ['iholo', 'salary; wages']],
  sum: 'Usebenza kuphi? (where do you work?) — ngi- + copula: ngingunesi (I’m a nurse), ngingumpheki (I’m a cook); ngisebenza + locative (esibhedlela = at the hospital); njenge- (as): usebenza njengonjiniyela.',
  body: ['**Asking**: *Usebenza kuphi?* (where?), *Wenzani?* (what do you do?)', '**I am a …** with the copula: *Ngingunesi, ngingumpheki, ngingumthengisi*.', '**Where / as**: *Ngisebenza esibhedlela / ehhovisi*; *Usebenza njengonjiniyela*.'],
  ex: [['Usebenza kuphi? — Ngingunesi, ngisebenza esibhedlela.', 'Where do you work? I’m a nurse; I work at the hospital.'], ['Umfowethu usebenza njengonjiniyela.', 'My brother works as an engineer.']],
  drills: [{ p: 'work; job: ___', a: ['umsebenzi'] }, { p: 'I work at the hospital: ___ esibhedlela', a: ['ngisebenza', 'Ngisebenza'] }, { p: 'salary: ___', a: ['iholo'] }] });

const xh = work('xh', 17, { title: 'Usebenza phi? Work', can: ['Ask Usebenza phi?', 'Say ndingumongikazi (I’m a nurse)', 'Use ndisebenza e-… and njenge-'],
  words: [['utitshala', 'teacher'], ['umongikazi', 'nurse'], ['injineli', 'engineer'], ['umpheki', 'cook'], ['umthengisi', 'seller'], ['iofisi', 'office'], ['umvuzo', 'salary; wages']],
  sum: 'Usebenza phi? (where do you work?) — ndi- + copula: ndingumongikazi (I’m a nurse), ndingutitshala (I’m a teacher); ndisebenza + locative (esibhedlele = at the hospital); njenge- (as).',
  body: ['**Asking**: *Usebenza phi?* (where?), *Wenza ntoni?* (what do you do?)', '**I am a …** with the copula: *Ndingumongikazi, ndingutitshala*.', '**Where / as**: *Ndisebenza esibhedlele*; *Usebenza njengenjineli*.'],
  ex: [['Usebenza phi? — Ndingumongikazi, ndisebenza esibhedlele.', 'Where do you work? I’m a nurse; I work at the hospital.'], ['Ubhuti wam usebenza njengenjineli.', 'My older brother works as an engineer.']],
  drills: [{ p: 'work; job: ___', a: ['umsebenzi'] }, { p: 'I work at the hospital: ___ esibhedlele', a: ['ndisebenza', 'Ndisebenza'] }, { p: 'teacher: ___', a: ['utitshala'] }] });

const yo = work('yo', 17, { title: 'Iṣẹ́ wo lò ń ṣe? Work', can: ['Ask Iṣẹ́ wo lò ń ṣe?', 'Say Olùkọ́ ni mí', 'Use mo ń ṣiṣẹ́ ní … and gẹ́gẹ́ bí'],
  words: [['olùkọ́', 'teacher'], ['nọ́ọ̀sì', 'nurse'], ['onímọ̀-ẹ̀rọ', 'engineer'], ['oníṣòwò', 'trader'], ['ọ́fíìsì', 'office'], ['owó oṣù', 'monthly salary']],
  sum: 'Iṣẹ́ wo lò ń ṣe? (what work do you do?) — X ni mí (I am X): Olùkọ́ ni mí; mo ń ṣiṣẹ́ ní … (I work at …): ní ilé ìwòsàn; gẹ́gẹ́ bí (as); owó oṣù = salary (“month money”).',
  body: ['**Asking**: *Iṣẹ́ wo lò ń ṣe?*', '**I am a …**: the job comes first: *Olùkọ́ ni mí*, *Nọ́ọ̀sì ni*.', '**Where / as**: *Mo ń ṣiṣẹ́ ní ọ́fíìsì*; *Ó ń ṣiṣẹ́ gẹ́gẹ́ bí onímọ̀-ẹ̀rọ*.'],
  ex: [['Iṣẹ́ wo lò ń ṣe? — Nọ́ọ̀sì ni mí, mo ń ṣiṣẹ́ ní ilé ìwòsàn.', 'What work do you do? I’m a nurse; I work at a hospital.'], ['Ẹ̀gbọ́n mi ń ṣiṣẹ́ gẹ́gẹ́ bí onímọ̀-ẹ̀rọ.', 'My older sibling works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['iṣẹ́', 'ise'] }, { p: 'I’m a teacher: Olùkọ́ ___ mí', a: ['ni'] }, { p: 'salary: owó ___', a: ['oṣù', 'osu'] }] });

const ha = work('ha', 17, { title: 'Wane aiki kake yi? Work', can: ['Ask Wane aiki kake yi?', 'Say ni malami ne', 'Use ina aiki a …'],
  words: [['malami', 'teacher'], ['injiniya', 'engineer'], ['ɗan kasuwa', 'trader; businessman'], ['ofis', 'office'], ['albashi', 'salary'], ['abokin aiki', 'colleague']],
  sum: 'Wane aiki kake yi? (to a man) / kike yi? (to a woman) — Ni malami ne (I’m a teacher: ne for men, ce for women); ina aiki a … (I work at …): ina aiki a asibiti.',
  body: ['**Asking**: *Wane aiki kake yi?* (man), *kike yi?* (woman).', '**I am a …**: *Ni malami ne*, *Ni malama ce* (woman teacher), *Shi injiniya ne*.', '**Where**: *Ina aiki a asibiti / a ofis*; *ɗan kasuwa ne* (he’s a trader).'],
  ex: [['Wane aiki kake yi? — Ni malami ne, ina aiki a makaranta.', 'What work do you do? I’m a teacher; I work at a school.'], ['Ɗan’uwana injiniya ne.', 'My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['aiki'] }, { p: 'I’m a teacher (m): Ni malami ___', a: ['ne'] }, { p: 'salary: ___', a: ['albashi'] }] });

const ig = work('ig', 17, { title: 'Kedu ọrụ ị na-arụ? Work', can: ['Ask Kedu ọrụ ị na-arụ?', 'Say abụ m onye nkuzi', 'Use m na-arụ ọrụ na …'],
  words: [['onye nkuzi', 'teacher'], ['nọọsụ', 'nurse'], ['injinia', 'engineer'], ['onye ahịa', 'trader'], ['ụlọ ọrụ', 'office; workplace'], ['ụgwọ ọnwa', 'monthly salary']],
  sum: 'Kedu ọrụ ị na-arụ? (what work do you do?) — Abụ m onye nkuzi (I’m a teacher); m na-arụ ọrụ na … (I work at …); X bụ injinia (X is an engineer); ụgwọ ọnwa = salary (“month payment”).',
  body: ['**Asking**: *Kedu ọrụ ị na-arụ?*', '**I am a …**: *Abụ m onye nkuzi*, *Abụ m nọọsụ*; he / she is: *Ọ bụ injinia*.', '**Where**: *M na-arụ ọrụ n’ụlọ ọgwụ* (at the hospital), *n’ụlọ ọrụ* (at the office).'],
  ex: [['Kedu ọrụ ị na-arụ? — Abụ m nọọsụ, m na-arụ ọrụ n’ụlọ ọgwụ.', 'What work do you do? I’m a nurse; I work at a hospital.'], ['Nwanne m nwoke bụ injinia.', 'My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['ọrụ', 'oru'] }, { p: 'teacher: onye ___', a: ['nkuzi'] }, { p: 'salary: ụgwọ ___', a: ['ọnwa', 'onwa'] }] });

const so = work('so', 17, { title: 'Maxaad ka shaqaysaa? Work', can: ['Ask Maxaad ka shaqaysaa?', 'Say waxaan ahay macallin', 'Use waxaan ka shaqeeyaa …'],
  words: [['macallin', 'teacher'], ['kalkaaliye', 'nurse; assistant'], ['injineer', 'engineer'], ['ganacsade', 'trader; businessperson'], ['xafiis', 'office'], ['mushahar', 'salary']],
  sum: 'Maxaad ka shaqaysaa? (what do you work at?) — Waxaan ahay macallin (I am a teacher); waxaan ka shaqeeyaa … (I work at …): isbitaalka; X waa injineer (X is an engineer).',
  body: ['**Asking**: *Maxaad ka shaqaysaa?*', '**I am a …**: *Waxaan ahay macallin / kalkaaliye*; he is: *Waa injineer*.', '**Where**: *Waxaan ka shaqeeyaa isbitaalka / xafiiska*.'],
  ex: [['Maxaad ka shaqaysaa? — Waxaan ahay kalkaaliye, waxaan ka shaqeeyaa isbitaalka.', 'What do you work as? I’m a nurse; I work at the hospital.'], ['Walaalkay waa injineer.', 'My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['shaqo'] }, { p: 'I am a teacher: Waxaan ___ macallin', a: ['ahay'] }, { p: 'office: ___', a: ['xafiis'] }] });

const ny = work('ny', 16, { title: 'Mumagwira ntchito yanji? Work', can: ['Ask Mumagwira ntchito yanji?', 'Say ndine mphunzitsi', 'Use ndimagwira ntchito ku …'],
  words: [['mphunzitsi', 'teacher'], ['namwino', 'nurse'], ['injiniya', 'engineer'], ['wamalonda', 'trader'], ['ofesi', 'office'], ['malipiro', 'wages; pay']],
  sum: 'Mumagwira ntchito yanji? (what work do you do?) — Ndine mphunzitsi (I’m a teacher); ndimagwira ntchito ku … (I work at …): kuchipatala; X ndi injiniya (X is an engineer).',
  body: ['**Asking**: *Mumagwira ntchito yanji?*', '**I am a …**: *Ndine mphunzitsi*, *Ndine namwino*; he is: *Ndi injiniya*.', '**Where**: *Ndimagwira ntchito kuchipatala / kuofesi*.'],
  ex: [['Mumagwira ntchito yanji? — Ndine namwino, ndimagwira ntchito kuchipatala.', 'What work do you do? I’m a nurse; I work at the hospital.'], ['Mchimwene wanga ndi injiniya.', 'My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['ntchito'] }, { p: 'I’m a teacher: ___ mphunzitsi', a: ['ndine', 'Ndine'] }, { p: 'wages: ___', a: ['malipiro'] }] });

const sn = work('sn', 16, { title: 'Unoita basa rei? Work', can: ['Ask Unoita basa rei?', 'Say ndiri mudzidzisi', 'Use ndinoshanda ku …'],
  words: [['mudzidzisi', 'teacher'], ['mukoti', 'nurse'], ['injiniya', 'engineer'], ['mutengesi', 'seller'], ['hofisi', 'office'], ['mubhadharo', 'pay; salary']],
  sum: 'Unoita basa rei? (what work do you do?) — Ndiri mudzidzisi (I’m a teacher); ndinoshanda ku … (I work at …): kuchipatara; X injiniya (X is an engineer).',
  body: ['**Asking**: *Unoita basa rei?*', '**I am a …**: *Ndiri mudzidzisi*, *Ndiri mukoti*.', '**Where**: *Ndinoshanda kuchipatara / kuhofisi*.'],
  ex: [['Unoita basa rei? — Ndiri mukoti, ndinoshanda kuchipatara.', 'What work do you do? I’m a nurse; I work at the hospital.'], ['Mukoma wangu injiniya.', 'My older brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['basa'] }, { p: 'I work at the hospital: ___ kuchipatara', a: ['ndinoshanda', 'Ndinoshanda'] }, { p: 'I’m a teacher: ___ mudzidzisi', a: ['ndiri', 'Ndiri'] }] });

const mg = work('mg', 17, { title: 'Inona no asanao? Work', can: ['Ask Inona no asanao?', 'Say mpampianatra aho', 'Use miasa ao amin’ny … aho'],
  words: [['mpampianatra', 'teacher'], ['injeniera', 'engineer'], ['mpahandro', 'cook'], ['mpivarotra', 'seller; trader'], ['birao', 'office'], ['karama', 'salary']],
  sum: 'Inona no asanao? (what’s your job?) — Mpampianatra aho (I’m a teacher: subject last); miasa ao amin’ny … aho (I work at …); mp- marks the person who does something (mpampianatra: one who teaches).',
  body: ['**Asking**: *Inona no asanao?*', '**I am a …** with the subject last: *Mpampianatra aho*, *Injeniera izy*. *mp-* makes the doer: *mivarotra* (to sell) → *mpivarotra* (seller).', '**Where**: *Miasa ao amin’ny birao aho*, *Miasa any amin’ny hopitaly izy*.'],
  ex: [['Inona no asanao? — Mpampianatra aho, miasa ao amin’ny sekoly.', 'What’s your job? I’m a teacher; I work at a school.'], ['Injeniera ny rahalahiko.', 'My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['asa'] }, { p: 'teacher: ___', a: ['mpampianatra'] }, { p: 'salary: ___', a: ['karama'] }] });

const am = work('am', 17, { title: 'ሥራህ ምንድን ነው? Work', can: ['Ask ሥራህ / ሥራሽ ምንድን ነው?', 'Say መምህር ነኝ', 'Use … ውስጥ እሠራለሁ'],
  words: [['መምህር', 'teacher', 'memhir'], ['ነርስ', 'nurse', 'ners'], ['መሐንዲስ', 'engineer', 'mehandis'], ['ነጋዴ', 'trader', 'negade'], ['ቢሮ', 'office', 'biro'], ['ደመወዝ', 'salary', 'demewoz']],
  sum: 'ሥራህ ምንድን ነው? (to a man) / ሥራሽ … (to a woman) — መምህር ነኝ (I’m a teacher); … ውስጥ እሠራለሁ (I work in …): ሆስፒታል ውስጥ; X መሐንዲስ ነው (X is an engineer).',
  body: ['**Asking**: *ሥራህ ምንድን ነው?* (man), *ሥራሽ ምንድን ነው?* (woman).', '**I am a …**: *መምህር ነኝ*, *ነርስ ነኝ*; he is: *መሐንዲስ ነው*.', '**Where**: *ሆስፒታል ውስጥ እሠራለሁ*, *ቢሮ ውስጥ ይሠራል*.'],
  ex: [['ሥራሽ ምንድን ነው? — ነርስ ነኝ፣ ሆስፒታል ውስጥ እሠራለሁ።', 'sirash mindin new? — ners negn, hospital wist iseralehu. — What’s your (f) job? I’m a nurse; I work in a hospital.'], ['ወንድሜ መሐንዲስ ነው።', 'wendime mehandis new. — My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['ሥራ', 'ስራ', 'sira'] }, { p: 'I work: ___', a: ['እሠራለሁ', 'እሰራለሁ', 'iseralehu'] }, { p: 'salary: ___', a: ['ደመወዝ', 'demewoz'] }] });

const km = work('km', 17, { title: 'អ្នកធ្វើការអ្វី? Work', can: ['Ask អ្នកធ្វើការអ្វី?', 'Say ខ្ញុំជាគ្រូបង្រៀន', 'Use ធ្វើការនៅ …'],
  words: [['គ្រូបង្រៀន', 'teacher', 'kru bangrien'], ['គិលានុបដ្ឋាក', 'nurse', 'kilanubatthak'], ['វិស្វករ', 'engineer', 'visvakar'], ['ចុងភៅ', 'cook', 'chong phov'], ['ការិយាល័យ', 'office', 'kariyalay'], ['ប្រាក់ខែ', 'monthly salary', 'prak khae']],
  sum: 'អ្នកធ្វើការអ្វី? (what work do you do?) — ខ្ញុំជាគ្រូបង្រៀន (I am a teacher: ជា links nouns); ធ្វើការនៅ … (work at …); ប្រាក់ខែ = salary (“month money”).',
  body: ['**Asking**: *អ្នកធ្វើការអ្វី?* or *អ្នកធ្វើការនៅឯណា?* (where?)', '**I am a …** with *ជា*: *ខ្ញុំជាគ្រូបង្រៀន*, *គាត់ជាវិស្វករ*.', '**Where**: *ធ្វើការនៅមន្ទីរពេទ្យ / នៅការិយាល័យ*.'],
  ex: [['អ្នកធ្វើការអ្វី? — ខ្ញុំជាគ្រូបង្រៀន ធ្វើការនៅសាលា។', 'neak thveu kar avey? — khnhom chea kru bangrien, thveu kar nov sala. — What work do you do? I’m a teacher; I work at a school.'], ['បងប្រុសខ្ញុំជាវិស្វករ។', 'bong pros khnhom chea visvakar. — My older brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['ការងារ', 'kar ngear', 'karngear'] }, { p: 'I am a teacher: ខ្ញុំ___គ្រូបង្រៀន', a: ['ជា', 'chea'] }, { p: 'salary: ___', a: ['ប្រាក់ខែ', 'prak khae'] }] });

const lo = work('lo', 17, { title: 'ເຮັດວຽກຫຍັງ? Work', can: ['Ask ເຈົ້າເຮັດວຽກຫຍັງ?', 'Say ຂ້ອຍເປັນຄູ', 'Use ເຮັດວຽກຢູ່ …'],
  words: [['ຄູ', 'teacher', 'khu'], ['ພະຍາບານ', 'nurse', 'phayaban'], ['ວິສະວະກອນ', 'engineer', 'visavakon'], ['ຫ້ອງການ', 'office', 'hong kan'], ['ເງິນເດືອນ', 'salary', 'ngoen duean']],
  sum: 'ເຈົ້າເຮັດວຽກຫຍັງ? (what work do you do?) — ຂ້ອຍເປັນຄູ (I am a teacher: ເປັນ links nouns); ເຮັດວຽກຢູ່ … (work at …).',
  body: ['**Asking**: *ເຈົ້າເຮັດວຽກຫຍັງ?* or *ເຮັດວຽກຢູ່ໃສ?* (where?)', '**I am a …** with *ເປັນ*: *ຂ້ອຍເປັນຄູ*, *ລາວເປັນພະຍາບານ*.', '**Where**: *ເຮັດວຽກຢູ່ໂຮງໝໍ / ຢູ່ຫ້ອງການ*.'],
  ex: [['ເຈົ້າເຮັດວຽກຫຍັງ? — ຂ້ອຍເປັນຄູ ເຮັດວຽກຢູ່ໂຮງຮຽນ.', 'chao het viak nyang? — khoi pen khu, het viak yu hong hian. — What work do you do? I’m a teacher; I work at a school.'], ['ອ້າຍຂ້ອຍເປັນວິສະວະກອນ.', 'ai khoi pen visavakon. — My older brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['ວຽກ', 'viak', 'wiak'] }, { p: 'I am a teacher: ຂ້ອຍ___ຄູ', a: ['ເປັນ', 'pen'] }, { p: 'salary: ___', a: ['ເງິນເດືອນ', 'ngoen duean', 'ngoen deuan'] }] });

const my = work('my', 17, { title: 'ဘာအလုပ် လုပ်လဲ: work', can: ['Ask ဘာအလုပ် လုပ်လဲ', 'Say ဆရာပါ', 'Use … မှာ အလုပ်လုပ်တယ်'],
  words: [['အလုပ်', 'work; job', 'a-louk'], ['ဆရာ', 'teacher (m)', 'hsaya'], ['သူနာပြု', 'nurse', 'thu na pyu'], ['အင်ဂျင်နီယာ', 'engineer', 'in-gyin-ni-ya'], ['ကုန်သည်', 'trader', 'koun the'], ['လစာ', 'salary', 'la sa']],
  sum: 'ဘာအလုပ် လုပ်လဲ (what work do you do?) — ဆရာပါ (I’m a teacher: noun + ပါ, politely); … မှာ အလုပ်လုပ်တယ် (I work at …); a female teacher is ဆရာမ.',
  body: ['**Asking**: *ဘာအလုပ် လုပ်လဲ* or *ဘယ်မှာ အလုပ်လုပ်လဲ* (where?)', '**I am a …**: *ဆရာပါ*, *သူနာပြုပါ*; *ဆရာ* (m), *ဆရာမ* (f).', '**Where**: *ဆေးရုံမှာ အလုပ်လုပ်တယ်*, *ရုံးမှာ အလုပ်လုပ်တယ်*.'],
  ex: [['ဘာအလုပ် လုပ်လဲ။ — သူနာပြုပါ၊ ဆေးရုံမှာ အလုပ်လုပ်တယ်။', 'ba a-louk louk le? — thu na pyu ba, hse yon hma a-louk louk te. — What work do you do? I’m a nurse; I work at a hospital.'], ['အစ်ကို အင်ဂျင်နီယာပါ။', 'a-ko in-gyin-ni-ya ba. — My older brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['အလုပ်', 'a-louk', 'alouk'] }, { p: 'office: ___', a: ['ရုံး', 'youn', 'yone'] }, { p: 'salary: ___', a: ['လစာ', 'la sa', 'lasa'] }] });

const tpi = work('tpi', 17, { title: 'Yu wokim wanem wok? Work', can: ['Ask Yu wokim wanem wok?', 'Say mi tisa', 'Use mi wok long … and olsem'],
  words: [['tisa', 'teacher'], ['nes', 'nurse'], ['injinia', 'engineer'], ['kuk', 'cook'], ['ofis', 'office'], ['wanwok', 'co-worker']],
  sum: 'Yu wokim wanem wok? (what work do you do?) — Mi tisa (no verb needed); mi wok long … (I work at …): long haus sik; olsem (as): em i wok olsem injinia.',
  body: ['**Asking**: *Yu wokim wanem wok?*', '**I am a …**: *Mi tisa*, *Em i nes*.', '**Where / as**: *Mi wok long ofis*, *Em i wok olsem kuk*; a co-worker is a *wanwok*.'],
  ex: [['Yu wokim wanem wok? — Mi nes, mi wok long haus sik.', 'What work do you do? I’m a nurse; I work at the hospital.'], ['Brata bilong mi em i wok olsem injinia.', 'My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['wok'] }, { p: 'I work at the hospital: Mi wok ___ haus sik', a: ['long'] }, { p: 'co-worker: ___', a: ['wanwok'] }] });

const ceb = work('ceb', 17, { title: 'Unsa imong trabaho? Work', can: ['Ask Unsa imong trabaho?', 'Say magtutudlo ko', 'Use nagtrabaho ko sa … and isip'],
  words: [['magtutudlo', 'teacher'], ['nars', 'nurse'], ['inhenyero', 'engineer'], ['kusinero', 'cook'], ['opisina', 'office'], ['suweldo', 'salary']],
  sum: 'Unsa imong trabaho? (what’s your job?) — Magtutudlo ko (I’m a teacher: job first, then ko); nagtrabaho ko sa … (I work at …); isip (as): nagtrabaho isip inhenyero.',
  body: ['**Asking**: *Unsa imong trabaho?*', '**I am a …**: *Magtutudlo ko*, *Nars siya*.', '**Where / as**: *Nagtrabaho ko sa opisina*, *Nagtrabaho siya isip kusinero*.'],
  ex: [['Unsa imong trabaho? — Nars ko, nagtrabaho ko sa ospital.', 'What’s your job? I’m a nurse; I work at the hospital.'], ['Ang akong igsoon nagtrabaho isip inhenyero.', 'My sibling works as an engineer.']],
  drills: [{ p: 'works as an engineer: nagtrabaho ___ inhenyero', a: ['isip'] }, { p: 'salary: ___', a: ['suweldo'] }, { p: 'teacher: ___', a: ['magtutudlo'] }] });

const jv = work('jv', 18, { title: 'Kerjane apa? Work', can: ['Ask Kerjane apa? / Nyambut damel menapa?', 'Say aku perawat', 'Use nyambut gawe ing …'],
  words: [['gawean', 'work; job'], ['perawat', 'nurse'], ['insinyur', 'engineer'], ['bakul', 'seller; trader'], ['kantor', 'office'], ['bayaran', 'pay; salary']],
  sum: 'Kerjane apa? (ngoko) / Nyambut damel menapa? (krama) — aku perawat (no verb); aku nyambut gawe ing … (I work at …); dadi (be, become): kangmasku dadi insinyur.',
  body: ['**Asking**: *Kerjane apa?* (ngoko), *Panjenengan nyambut damel menapa?* (krama).', '**I am a …**: *Aku guru*, *Aku perawat*; *dadi* = to be / become a: *Dheweke dadi insinyur*.', '**Where**: *Aku nyambut gawe ing kantor*.'],
  ex: [['Kerjane apa? — Aku perawat, nyambut gawe ing rumah sakit.', 'What’s your job? I’m a nurse; I work at the hospital.'], ['Kangmasku dadi insinyur.', 'My older brother is an engineer.']],
  drills: [{ p: 'work; job: ___', a: ['gawean'] }, { p: 'I work: aku nyambut ___', a: ['gawe'] }, { p: 'office: ___', a: ['kantor'] }] });

const su = work('su', 18, { title: 'Damel di mana? Work', can: ['Ask Damel di mana?', 'Say abdi perawat', 'Use damel di …'],
  words: [['pagawéan', 'work; job'], ['perawat', 'nurse'], ['insinyur', 'engineer'], ['padagang', 'trader'], ['kantor', 'office'], ['gajih', 'salary'], ['damel', 'to work (polite)', null, 'v']],
  sum: 'Damel di mana? (where do you work? — polite) — abdi perawat (no verb); abdi damel di … (I work at …); gawé is the everyday verb, damel the polite one.',
  body: ['**Asking**: *Damel di mana?* (polite), *Gawé di mana?* (familiar).', '**I am a …**: *Abdi guru*, *Abdi perawat*.', '**Where**: *Abdi damel di kantor / di rumah sakit*.'],
  ex: [['Damel di mana? — Abdi perawat, damel di rumah sakit.', 'Where do you work? I’m a nurse; I work at the hospital.'], ['Lanceuk abdi insinyur.', 'My older sibling is an engineer.']],
  drills: [{ p: 'to work (polite): ___ di mana?', a: ['damel', 'Damel'] }, { p: 'salary: ___', a: ['gajih'] }, { p: 'office: ___', a: ['kantor'] }] });

export const EXT_WORK_5 = { zu, xh, yo, ha, ig, so, ny, sn, mg, am, km, lo, my, tpi, ceb, jv, su };
