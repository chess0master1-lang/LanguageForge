// “Work and jobs” units for twelve courses: asking what someone does, professions, “work as” and “work at”.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function work(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Ask and say what people do for a living and where they work.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'work', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-work`, u: n, level: 'A2', title: 'Jobs: what you do and where', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const sv = work('sv', 21, { title: 'Vad jobbar du med? Work', can: ['Ask Vad jobbar du med?', 'Say jag är lärare (no article)', 'Use jobba som / jobba på'],
  words: [['jobb', 'job'], ['arbete', 'work'], ['lärare', 'teacher'], ['sjuksköterska', 'nurse'], ['ingenjör', 'engineer'], ['kock', 'cook; chef'], ['säljare', 'salesperson'], ['kontor', 'office'], ['lön', 'salary; wages'], ['kollega', 'colleague']],
  sum: 'Vad jobbar du med? — Jag är lärare (no article with professions); jobba som (work as), jobba på + workplace (jobbar på ett sjukhus).',
  body: ['**Asking**: *Vad jobbar du med?* or *Vad har du för jobb?*', '**No article** with a profession: *Jag är lärare*, *Hon är ingenjör*.', '**Work as / at**: *Han jobbar som kock*, *Jag jobbar på ett kontor / ett sjukhus*.'],
  ex: [['Vad jobbar du med? — Jag är sjuksköterska och jobbar på ett sjukhus.', 'What do you do? I’m a nurse and work at a hospital.'], ['Hon jobbar som ingenjör i Göteborg.', 'She works as an engineer in Gothenburg.']],
  drills: [{ p: 'I’m a teacher: Jag är ___', a: ['lärare', 'larare'] }, { p: 'work as: jobba ___', a: ['som'] }, { p: 'I work at a hospital: Jag jobbar ___ ett sjukhus', a: ['på', 'pa'] }],
  mistakes: [{ wrong: 'Jag är en lärare.', right: 'Jag är lärare.', why: 'Swedish uses no article before a profession.' }] });

const nl = work('nl', 24, { title: 'Wat doe je voor werk? Work', can: ['Ask Wat doe je voor werk?', 'Say ik ben leraar (no article)', 'Use werken als / werken bij'],
  words: [['het werk', 'work'], ['de baan', 'job'], ['de leraar', 'teacher (m)'], ['de verpleegkundige', 'nurse'], ['de ingenieur', 'engineer'], ['de kok', 'cook; chef'], ['de verkoper', 'salesperson'], ['het kantoor', 'office'], ['het salaris', 'salary'], ['de collega', 'colleague']],
  sum: 'Wat doe je voor werk? — Ik ben leraar (no article); werken als (work as), werken bij + company (ik werk bij een bank), werken in + place (in een ziekenhuis).',
  body: ['**Asking**: *Wat doe je voor werk?* or *Wat is je beroep?*', '**No article** with a profession: *Ik ben leraar / lerares*, *Zij is verpleegkundige*.', '**Work as / for / in**: *Hij werkt als kok*, *Ik werk bij een bank*, *Ik werk in een ziekenhuis*.'],
  ex: [['Wat doe je voor werk? — Ik ben verpleegkundige en ik werk in een ziekenhuis.', 'What do you do? I’m a nurse and I work in a hospital.'], ['Hij werkt als kok in een restaurant.', 'He works as a cook in a restaurant.']],
  drills: [{ p: 'I’m a teacher (m): Ik ben ___', a: ['leraar'] }, { p: 'work as: werken ___', a: ['als'] }, { p: 'I work for a bank: Ik werk ___ een bank', a: ['bij'] }],
  mistakes: [{ wrong: 'Ik ben een leraar.', right: 'Ik ben leraar.', why: 'Dutch uses no article before a profession.' }] });

const pl = work('pl', 25, { title: 'Gdzie pracujesz? Work', can: ['Ask Gdzie pracujesz? / Kim jesteś z zawodu?', 'Say jestem nauczycielem (instrumental)', 'Use pracować jako / pracować w'],
  words: [['praca', 'work; job'], ['zawód', 'profession'], ['pielęgniarka', 'nurse (f)'], ['inżynier', 'engineer'], ['kucharz', 'cook (m)'], ['sprzedawca', 'salesperson (m)'], ['biuro', 'office'], ['pensja', 'salary'], ['kolega z pracy', 'colleague (m)']],
  sum: 'być + instrumental: jestem nauczycielem / nauczycielką; pracować jako + nominative (pracuję jako inżynier); pracować w + locative (w szpitalu, w biurze).',
  body: ['**Asking**: *Gdzie pracujesz?* (where do you work?), *Kim jesteś z zawodu?* (what’s your profession?)', '**I am a …** takes the **instrumental**: *Jestem nauczycielem / nauczycielką*, *On jest inżynierem*.', '**Work as / in**: *Pracuję jako kucharz* (nominative after *jako*), *Pracuję w szpitalu / w biurze* (locative).'],
  ex: [['Gdzie pracujesz? — Pracuję w szpitalu, jestem pielęgniarką.', 'Where do you work? I work in a hospital; I’m a nurse.'], ['On pracuje jako inżynier w Krakowie.', 'He works as an engineer in Kraków.']],
  drills: [{ p: 'I’m a teacher (m): Jestem ___', a: ['nauczycielem'] }, { p: 'I work as an engineer: Pracuję ___ inżynier', a: ['jako'] }, { p: 'in an office: w ___', a: ['biurze'] }],
  mistakes: [{ wrong: 'Jestem nauczyciel.', right: 'Jestem nauczycielem.', why: 'After być a profession takes the instrumental.' }] });

const zh = work('zh', 28, { title: '你做什么工作? Work', can: ['Ask 你做什么工作？', 'Say 我在医院工作 (place before the verb)', 'Use 当 for “work as”'],
  words: [['护士', 'nurse', 'hùshi'], ['工程师', 'engineer', 'gōngchéngshī'], ['厨师', 'chef; cook', 'chúshī'], ['售货员', 'shop assistant', 'shòuhuòyuán'], ['公司', 'company', 'gōngsī'], ['办公室', 'office', 'bàngōngshì'], ['工资', 'salary; wages', 'gōngzī'], ['同事', 'colleague', 'tóngshì']],
  sum: '你做什么工作？— 我是护士; 在 + place + 工作 (我在医院工作: the place goes before the verb); 当 = work as (他当厨师).',
  body: ['**Asking**: *你做什么工作？* — *我是护士 / 老师 / 工程师*.', '**Where** with *在* before the verb: *我在医院工作*, *她在一家公司工作*.', '**Work as** with *当*: *他在饭店当厨师* (he works as a chef in a restaurant).'],
  ex: [['你做什么工作？— 我是护士，在医院工作。', 'Nǐ zuò shénme gōngzuò? — Wǒ shì hùshi, zài yīyuàn gōngzuò. — What do you do? I’m a nurse; I work at a hospital.'], ['我哥哥在一家公司当工程师。', 'Wǒ gēge zài yì jiā gōngsī dāng gōngchéngshī. — My older brother works as an engineer at a company.']],
  drills: [{ p: 'I work at a hospital: 我___医院工作', a: ['在', 'zài', 'zai'] }, { p: 'colleague: ___', a: ['同事', 'tóngshì', 'tongshi'] }, { p: 'work as a chef: ___厨师', a: ['当', 'dāng', 'dang'] }],
  mistakes: [{ wrong: '我工作在医院。', right: '我在医院工作。', why: 'A 在 place phrase goes before the verb.' }] });

const tr = work('tr', 20, { title: 'Ne iş yapıyorsunuz? Work', can: ['Ask Ne iş yapıyorsunuz?', 'Say öğretmenim, hemşireyim', 'Use -da çalışmak and olarak çalışmak'],
  words: [['iş', 'work; job'], ['meslek', 'profession'], ['öğretmen', 'teacher'], ['hemşire', 'nurse'], ['mühendis', 'engineer'], ['aşçı', 'cook'], ['satış elemanı', 'salesperson'], ['ofis', 'office'], ['maaş', 'salary'], ['iş arkadaşı', 'colleague']],
  sum: 'profession + personal ending: öğretmenim, hemşireyim, mühendisim; place + -da/-de çalışmak (hastanede çalışıyorum); olarak çalışmak = work as (mühendis olarak çalışıyor).',
  body: ['**Asking**: *Ne iş yapıyorsunuz?* or *Mesleğiniz ne?*', '**I am a …** with a personal ending: *Öğretmenim, hemşireyim, mühendisim*.', '**Where / as**: *Hastanede çalışıyorum* (locative), *Aşçı olarak çalışıyor* (works as a cook).'],
  ex: [['Ne iş yapıyorsunuz? — Hemşireyim, hastanede çalışıyorum.', 'What do you do? I’m a nurse; I work at a hospital.'], ['Ağabeyim bir şirkette mühendis olarak çalışıyor.', 'My older brother works as an engineer at a company.']],
  drills: [{ p: 'I’m a teacher: ___', a: ['öğretmenim', 'ogretmenim'] }, { p: 'works as an engineer: mühendis ___ çalışıyor', a: ['olarak'] }, { p: 'at the hospital: hastane___', a: ['de'] }] });

const uk = work('uk', 20, { title: 'Ким ви працюєте? Work', can: ['Ask Ким ви працюєте?', 'Say я працюю лікарем (instrumental)', 'Use працювати в + locative'],
  words: [['робота', 'work; job', 'robota'], ['професія', 'profession', 'profesiia'], ['вчитель', 'teacher (m)', 'vchytel'], ['медсестра', 'nurse (f)', 'medsestra'], ['інженер', 'engineer', 'inzhener'], ['кухар', 'cook', 'kukhar'], ['продавець', 'salesperson', 'prodavets'], ['офіс', 'office', 'ofis'], ['зарплата', 'salary', 'zarplata'], ['колега', 'colleague', 'kolega']],
  sum: 'Ким ви працюєте? — працювати + instrumental = work as (я працюю вчителем / медсестрою); працювати в + locative (в лікарні, в офісі).',
  body: ['**Asking**: *Ким ви працюєте?* (literally “as whom do you work?”), *Де ви працюєте?* (where?)', '**Work as** takes the **instrumental**: *Я працюю вчителем*, *Вона працює медсестрою*, *Він працює інженером*.', '**Where**: *в лікарні, в офісі, в школі* (locative).'],
  ex: [['Ким ви працюєте? — Я працюю медсестрою в лікарні.', 'Kym vy pratsiuiete? — Ya pratsiuiu medsestroiu v likarni. — What do you work as? I work as a nurse in a hospital.'], ['Мій брат працює інженером.', 'Mii brat pratsiuie inzhenerom. — My brother works as an engineer.']],
  drills: [{ p: 'works as an engineer: працює ___', a: ['інженером', 'inzhenerom'] }, { p: 'colleague: ___', a: ['колега', 'kolega'] }, { p: 'salary: ___', a: ['зарплата', 'zarplata'] }] });

const el = work('el', 20, { title: 'Τι δουλειά κάνεις; Work', can: ['Ask Τι δουλειά κάνεις;', 'Say είμαι νοσοκόμα (no article)', 'Use δουλεύω σε'],
  words: [['δουλειά', 'work; job', 'doulia'], ['επάγγελμα', 'profession', 'epángelma'], ['δάσκαλος', 'teacher (m)', 'dáskalos'], ['νοσοκόμα', 'nurse (f)', 'nosokóma'], ['μηχανικός', 'engineer', 'michanikós'], ['μάγειρας', 'cook', 'mágiras'], ['πωλητής', 'salesperson', 'politís'], ['γραφείο', 'office; desk', 'grafío'], ['μισθός', 'salary', 'misthós'], ['συνάδελφος', 'colleague', 'sinádelfos']],
  sum: 'Τι δουλειά κάνεις; — Είμαι + profession, no article (είμαι δάσκαλος / δασκάλα); δουλεύω σε + place (σε ένα νοσοκομείο); δουλεύω ως = work as.',
  body: ['**Asking**: *Τι δουλειά κάνεις;* (informal), *Τι δουλειά κάνετε;* (polite).', '**No article** with a profession: *Είμαι νοσοκόμα*, *Ο αδερφός μου είναι μηχανικός*.', '**Where / as**: *Δουλεύω σε ένα γραφείο*, *Δουλεύει ως μάγειρας*.'],
  ex: [['Τι δουλειά κάνεις; — Είμαι νοσοκόμα, δουλεύω σε ένα νοσοκομείο.', 'Ti doulia kánis? — Íme nosokóma, doulévo se éna nosokomío. — What do you do? I’m a nurse; I work at a hospital.'], ['Ο αδερφός μου είναι μηχανικός.', 'O aderfós mou íne michanikós. — My brother is an engineer.']],
  drills: [{ p: 'What job do you do?: Τι ___ κάνεις;', a: ['δουλειά', 'doulia'] }, { p: 'colleague: ___', a: ['συνάδελφος', 'sinádelfos', 'sinadelfos'] }, { p: 'I work: ___', a: ['δουλεύω', 'doulévo', 'doulevo'] }] });

const he = work('he', 20, { title: 'במה אתה עובד? Work', can: ['Ask במה אתה עובד? / במה את עובדת?', 'Say אני מורה (no article, no verb)', 'Use עובד ב- and עובד כ-'],
  words: [['עבודה', 'work; job', 'avoda'], ['מקצוע', 'profession', 'miktso’a'], ['מורה', 'teacher', 'more'], ['מהנדס', 'engineer', 'mehandes'], ['טבח', 'cook', 'tabakh'], ['מוכר', 'salesperson', 'mokher'], ['משרד', 'office', 'misrad'], ['משכורת', 'salary', 'maskoret'], ['עמית', 'colleague', 'amit']],
  sum: 'אני + profession, no article and no verb in the present: אני מורה; עובד / עובדת ב- (at): עובדת בבית חולים; עובד כ- (as): עובד כטבח.',
  body: ['**Asking**: *במה אתה עובד?* (to a man), *במה את עובדת?* (to a woman).', '**I am a …**: *אני מורה*, *אני מהנדסת* — no article, no verb.', '**At / as**: *אני עובדת בבית חולים* (at), *הוא עובד כטבח* (as a cook).'],
  ex: [['במה את עובדת? — אני אחות, אני עובדת בבית חולים.', 'ba-me at ovedet? — ani akhot, ani ovedet be-veit kholim. — What do you work as? I’m a nurse; I work in a hospital.'], ['אחי עובד כמהנדס.', 'akhi oved ke-mehandes. — My brother works as an engineer.']],
  drills: [{ p: 'works as an engineer: עובד ___מהנדס', a: ['כ', 'ke'] }, { p: 'office: ___', a: ['משרד', 'misrad'] }, { p: 'salary: ___', a: ['משכורת', 'maskoret'] }] });

const hi = work('hi', 20, { title: 'आप क्या काम करते हैं? Work', can: ['Ask आप क्या काम करते हैं?', 'Say मैं नर्स हूँ', 'Use … में काम करना'],
  words: [['काम', 'work', 'kām'], ['नौकरी', 'job', 'naukrī'], ['अध्यापक', 'teacher', 'adhyāpak'], ['नर्स', 'nurse', 'nars'], ['इंजीनियर', 'engineer', 'iñjīniyar'], ['रसोइया', 'cook', 'rasoiyā'], ['दुकानदार', 'shopkeeper', 'dukāndār'], ['दफ़्तर', 'office', 'daftar'], ['तनख़्वाह', 'salary', 'tankhvāh'], ['सहकर्मी', 'colleague', 'sahkarmī']],
  sum: 'आप क्या काम करते हैं? — मैं + profession + हूँ (मैं नर्स हूँ); … में काम करना (work in): मैं अस्पताल में काम करती हूँ.',
  body: ['**Asking**: *आप क्या काम करते हैं?* (to a man), *करती हैं* (to a woman).', '**I am a …**: *मैं अध्यापक हूँ*, *वह इंजीनियर है*.', '**Where**: *… में काम करना*: *मैं दफ़्तर में काम करता हूँ*, *वह अस्पताल में काम करती है*.'],
  ex: [['आप क्या काम करते हैं? — मैं नर्स हूँ, अस्पताल में काम करती हूँ।', 'āp kyā kām karte haiṃ? — maiṃ nars hūṃ, aspatāl meṃ kām kartī hūṃ. — What do you do? I’m a nurse; I work in a hospital.'], ['मेरे भाई इंजीनियर हैं।', 'mere bhāī iñjīniyar haiṃ. — My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['काम', 'kām', 'kaam', 'kam'] }, { p: 'office: ___', a: ['दफ़्तर', 'दफ्तर', 'daftar'] }, { p: 'I (f) work: काम ___ हूँ', a: ['करती', 'kartī', 'karti'] }] });

const vi = work('vi', 18, { title: 'Bạn làm nghề gì? Work', can: ['Ask Bạn làm nghề gì?', 'Say tôi là y tá', 'Use làm việc ở and làm + job'],
  words: [['công việc', 'work; job'], ['nghề', 'occupation'], ['giáo viên', 'teacher'], ['y tá', 'nurse'], ['kỹ sư', 'engineer'], ['đầu bếp', 'chef; cook'], ['nhân viên bán hàng', 'salesperson'], ['văn phòng', 'office'], ['lương', 'salary'], ['đồng nghiệp', 'colleague']],
  sum: 'Bạn làm nghề gì? — Tôi là + job (tôi là y tá); làm việc ở + place (tôi làm việc ở bệnh viện); làm + job = work as (anh ấy làm kỹ sư).',
  body: ['**Asking**: *Bạn làm nghề gì?* (what’s your occupation?)', '**I am a …**: *Tôi là giáo viên*, *Chị ấy là y tá*.', '**Where / as**: *Tôi làm việc ở văn phòng*, *Anh ấy làm kỹ sư*.'],
  ex: [['Bạn làm nghề gì? — Tôi là y tá, tôi làm việc ở bệnh viện.', 'What do you do? I’m a nurse; I work at a hospital.'], ['Anh trai tôi làm kỹ sư.', 'My older brother works as an engineer.']],
  drills: [{ p: 'occupation: ___', a: ['nghề', 'nghe'] }, { p: 'I work at a hospital: Tôi làm việc ___ bệnh viện', a: ['ở', 'o'] }, { p: 'salary: ___', a: ['lương', 'luong'] }] });

const th = work('th', 18, { title: 'คุณทำงานอะไร: work', can: ['Ask คุณทำงานอะไร', 'Say ผมเป็นครู', 'Use ทำงานที่ + place'],
  words: [['งาน', 'work; job', 'ngaan'], ['อาชีพ', 'occupation', 'aa-chîip'], ['พยาบาล', 'nurse', 'phá-yaa-baan'], ['วิศวกร', 'engineer', 'wít-sà-wá-gon'], ['พนักงานขาย', 'salesperson', 'phá-nák-ngaan khǎai'], ['ออฟฟิศ', 'office', 'óf-fít'], ['เงินเดือน', 'salary', 'ngoen-duean'], ['เพื่อนร่วมงาน', 'colleague', 'phûean rûam ngaan']],
  sum: 'คุณทำงานอะไร — ผม / ฉัน + เป็น + job (ผมเป็นครู); ทำงานที่ + place (ทำงานที่โรงพยาบาล).',
  body: ['**Asking**: *คุณทำงานอะไร* or *คุณมีอาชีพอะไร*.', '**I am a …** with *เป็น*: *ผมเป็นครู*, *เขาเป็นวิศวกร*.', '**Where**: *ทำงานที่* + place: *ทำงานที่ออฟฟิศ*, *ทำงานที่โรงพยาบาล*.'],
  ex: [['คุณทำงานอะไรครับ — ฉันเป็นพยาบาล ทำงานที่โรงพยาบาลค่ะ', 'khun tham-ngaan à-rai khráp? — chǎn pen phá-yaa-baan, tham-ngaan thîi rohng-phá-yaa-baan khâ — What do you do? I’m a nurse; I work at a hospital.'], ['พี่ชายผมเป็นวิศวกร', 'phîi-chaai phǒm pen wít-sà-wá-gon — My older brother is an engineer.']],
  drills: [{ p: 'I’m a teacher: ผม___ครู', a: ['เป็น', 'pen'] }, { p: 'salary: ___', a: ['เงินเดือน', 'ngoen-duean', 'ngoen duean', 'ngern duen'] }, { p: 'work at the hospital: ทำงาน___โรงพยาบาล', a: ['ที่', 'thîi', 'thii', 'tee'] }] });

const id = work('id', 19, { title: 'Apa pekerjaan Anda? Work', can: ['Ask Apa pekerjaan Anda?', 'Say saya perawat (no “to be”)', 'Use bekerja di / bekerja sebagai'],
  words: [['pekerjaan', 'job; occupation'], ['kerja', 'work'], ['perawat', 'nurse'], ['insinyur', 'engineer'], ['koki', 'cook; chef'], ['pelayan toko', 'shop assistant'], ['kantor', 'office'], ['gaji', 'salary'], ['rekan kerja', 'colleague']],
  sum: 'Apa pekerjaan Anda? — Saya + job, no “to be” (saya perawat); bekerja di + place (bekerja di rumah sakit); bekerja sebagai = work as.',
  body: ['**Asking**: *Apa pekerjaan Anda?* or *Kerja di mana?* (where do you work?)', '**I am a …**: *Saya perawat*, *Dia insinyur*.', '**Where / as**: *Saya bekerja di kantor*, *Dia bekerja sebagai koki*.'],
  ex: [['Apa pekerjaan Anda? — Saya perawat, saya bekerja di rumah sakit.', 'What do you do? I’m a nurse; I work at a hospital.'], ['Kakak saya bekerja sebagai insinyur.', 'My older sibling works as an engineer.']],
  drills: [{ p: 'work as: bekerja ___ insinyur', a: ['sebagai'] }, { p: 'salary: ___', a: ['gaji'] }, { p: 'work at an office: bekerja ___ kantor', a: ['di'] }] });

export const EXT_WORK_1 = { sv, nl, pl, zh, tr, uk, el, he, hi, vi, th, id };
