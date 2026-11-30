// “Work and jobs” units for eighteen more courses: asking what someone does, “work as” and “work in”.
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

const ur = work('ur', 21, { title: 'آپ کیا کام کرتے ہیں؟ Work', can: ['Ask آپ کیا کام کرتے ہیں؟', 'Say میں نرس ہوں', 'Use … میں کام کرنا'],
  words: [['کام', 'work', 'kām'], ['نوکری', 'job', 'naukrī'], ['استاد', 'teacher', 'ustād'], ['نرس', 'nurse', 'nars'], ['انجینئر', 'engineer', 'injīniyar'], ['باورچی', 'cook', 'bāwarchī'], ['دکاندار', 'shopkeeper', 'dukāndār'], ['دفتر', 'office', 'daftar'], ['تنخواہ', 'salary', 'tankhwāh']],
  sum: 'آپ کیا کام کرتے ہیں؟ — میں + profession + ہوں (میں نرس ہوں); … میں کام کرنا (work in): میں ہسپتال میں کام کرتی ہوں.',
  body: ['**Asking**: *آپ کیا کام کرتے ہیں؟* (to a man), *کرتی ہیں* (to a woman).', '**I am a …**: *میں استاد ہوں*, *وہ انجینئر ہے*.', '**Where**: *… میں کام کرنا*: *میں دفتر میں کام کرتا ہوں*, *وہ ہسپتال میں کام کرتی ہے*.'],
  ex: [['آپ کیا کام کرتے ہیں؟ — میں نرس ہوں، ہسپتال میں کام کرتی ہوں۔', 'āp kyā kām karte haĩ? — maĩ nars hũ, haspatāl mẽ kām kartī hũ. — What do you do? I’m a nurse; I work in a hospital.'], ['میرا بھائی انجینئر ہے۔', 'merā bhāī injīniyar hai. — My brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['کام', 'kām', 'kaam', 'kam'] }, { p: 'office: ___', a: ['دفتر', 'daftar'] }, { p: 'salary: ___', a: ['تنخواہ', 'tankhwāh', 'tankhwah'] }] });

const bn = work('bn', 20, { title: 'আপনি কী করেন? Work', can: ['Ask আপনি কী করেন?', 'Say আমি নার্স (no verb)', 'Use হিসেবে (as) and -এ কাজ করি (in)'],
  words: [['কাজ', 'work', 'kaj'], ['চাকরি', 'job', 'chakri'], ['শিক্ষক', 'teacher', 'shikkhok'], ['নার্স', 'nurse', 'nars'], ['ইঞ্জিনিয়ার', 'engineer', 'inginiyar'], ['রাঁধুনি', 'cook', 'rãdhuni'], ['দোকানদার', 'shopkeeper', 'dokandar'], ['অফিস', 'office', 'ophis'], ['বেতন', 'salary', 'beton'], ['সহকর্মী', 'colleague', 'shohokormi']],
  sum: 'আপনি কী করেন? — আমি + profession, no verb (আমি নার্স); … -এ কাজ করি (work in): হাসপাতালে কাজ করি; হিসেবে (as): ইঞ্জিনিয়ার হিসেবে কাজ করে.',
  body: ['**Asking**: *আপনি কী করেন?* (polite), *তুমি কী করো?* (familiar).', '**I am a …** with no verb: *আমি শিক্ষক*, *সে ইঞ্জিনিয়ার*.', '**Where / as**: *অফিসে কাজ করি*, *হাসপাতালে কাজ করি*; *রাঁধুনি হিসেবে কাজ করে*.'],
  ex: [['আপনি কী করেন? — আমি নার্স, হাসপাতালে কাজ করি।', 'apni ki koren? — ami nars, haspatale kaj kori. — What do you do? I’m a nurse; I work in a hospital.'], ['আমার ভাই ইঞ্জিনিয়ার হিসেবে কাজ করে।', 'amar bhai inginiyar hishebe kaj kore. — My brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['কাজ', 'kaj'] }, { p: 'works as an engineer: ইঞ্জিনিয়ার ___ কাজ করে', a: ['হিসেবে', 'hishebe'] }, { p: 'salary: ___', a: ['বেতন', 'beton'] }] });

const fa = work('fa', 21, { title: 'شغلت چیه؟ Work', can: ['Ask شغلت چیه؟', 'Say پرستارم, معلمم', 'Use در … کار می‌کنم and به عنوان'],
  words: [['کار', 'work', 'kār'], ['شغل', 'job; occupation', 'shoghl'], ['معلم', 'teacher', 'moallem'], ['پرستار', 'nurse', 'parastār'], ['مهندس', 'engineer', 'mohandes'], ['آشپز', 'cook', 'āshpaz'], ['فروشنده', 'salesperson', 'forushande'], ['اداره', 'office (government)', 'edāre'], ['حقوق', 'salary', 'hoquq'], ['همکار', 'colleague', 'hamkār']],
  sum: 'شغلت چیه؟ (colloquial) / شغل شما چیست؟ — profession + -am: معلمم, پرستارم; در … کار می‌کنم (I work in); به عنوان (as): به عنوان مهندس کار می‌کند.',
  body: ['**Asking**: *شغلت چیه؟* (colloquial), *شغل شما چیست؟* (formal).', '**I am a …** with *-am*: *معلمم*, *پرستارم*, *مهندسم*.', '**Where / as**: *در بیمارستان کار می‌کنم*; *به عنوان آشپز کار می‌کند*.'],
  ex: [['شغلت چیه؟ — پرستارم، در بیمارستان کار می‌کنم.', 'shoghlet chie? — parastāram, dar bimārestān kār mikonam. — What’s your job? I’m a nurse; I work in a hospital.'], ['برادرم به عنوان مهندس کار می‌کند.', 'barādaram be onvān-e mohandes kār mikonad. — My brother works as an engineer.']],
  drills: [{ p: 'job: ___', a: ['شغل', 'shoghl'] }, { p: 'colleague: ___', a: ['همکار', 'hamkār', 'hamkar'] }, { p: 'as an engineer: به ___ مهندس', a: ['عنوان', 'onvān', 'onvan'] }] });

const sw = work('sw', 20, { title: 'Unafanya kazi gani? Work', can: ['Ask Unafanya kazi gani?', 'Say mimi ni mwalimu', 'Use kama (as) and -ni (at)'],
  words: [['kazi', 'work; job'], ['mwalimu', 'teacher'], ['muuguzi', 'nurse'], ['mhandisi', 'engineer'], ['mpishi', 'cook'], ['muuzaji', 'seller; salesperson'], ['ofisi', 'office'], ['mshahara', 'salary'], ['mfanyakazi', 'worker; employee']],
  sum: 'Unafanya kazi gani? — Mimi ni mwalimu (ni = am / is); nafanya kazi + place + -ni (hospitalini, ofisini); kama (as): anafanya kazi kama mhandisi.',
  body: ['**Asking**: *Unafanya kazi gani?* or *Kazi yako ni nini?*', '**I am a …** with *ni*: *Mimi ni mwalimu*, *Yeye ni muuguzi*.', '**Where / as**: *Nafanya kazi hospitalini* (the locative *-ni*), *Anafanya kazi kama mpishi*.'],
  ex: [['Unafanya kazi gani? — Mimi ni muuguzi, nafanya kazi hospitalini.', 'What work do you do? I’m a nurse; I work at a hospital.'], ['Kaka yangu anafanya kazi kama mhandisi.', 'My brother works as an engineer.']],
  drills: [{ p: 'works as an engineer: anafanya kazi ___ mhandisi', a: ['kama'] }, { p: 'salary: ___', a: ['mshahara'] }, { p: 'at the hospital: hospitali___', a: ['ni'] }] });

const ms = work('ms', 19, { title: 'Apa pekerjaan awak? Work', can: ['Ask Apa pekerjaan awak?', 'Say saya jururawat', 'Use bekerja di / bekerja sebagai'],
  words: [['pekerjaan', 'job; occupation'], ['kerja', 'work'], ['jururawat', 'nurse'], ['jurutera', 'engineer'], ['tukang masak', 'cook'], ['jurujual', 'salesperson'], ['pejabat', 'office'], ['gaji', 'salary'], ['rakan sekerja', 'colleague']],
  sum: 'Apa pekerjaan awak? — Saya + job, no “to be” (saya jururawat); bekerja di + place; bekerja sebagai (work as).',
  body: ['**Asking**: *Apa pekerjaan awak?* or *Awak kerja apa?*', '**I am a …**: *Saya guru*, *Dia jurutera*. Many job words start with *juru-* (expert): *jururawat, jurutera, jurujual*.', '**Where / as**: *Saya bekerja di pejabat*, *Dia bekerja sebagai tukang masak*.'],
  ex: [['Apa pekerjaan awak? — Saya jururawat, saya bekerja di hospital.', 'What’s your job? I’m a nurse; I work at a hospital.'], ['Abang saya bekerja sebagai jurutera.', 'My older brother works as an engineer.']],
  drills: [{ p: 'work as: bekerja ___ jurutera', a: ['sebagai'] }, { p: 'office: ___', a: ['pejabat'] }, { p: 'salary: ___', a: ['gaji'] }] });

const tl = work('tl', 19, { title: 'Ano ang trabaho mo? Work', can: ['Ask Ano ang trabaho mo?', 'Say nars ako, guro ako', 'Use nagtatrabaho sa / bilang'],
  words: [['trabaho', 'work; job'], ['guro', 'teacher'], ['nars', 'nurse'], ['inhinyero', 'engineer'], ['kusinero', 'cook'], ['tindero', 'seller; shopkeeper'], ['opisina', 'office'], ['sahod', 'salary; wages'], ['katrabaho', 'colleague; co-worker']],
  sum: 'Ano ang trabaho mo? — job + ako (nars ako = I’m a nurse); nagtatrabaho sa (work at); bilang (as): nagtatrabaho bilang inhinyero.',
  body: ['**Asking**: *Ano ang trabaho mo?*', '**I am a …**: the job comes first: *Guro ako*, *Nars siya*.', '**Where / as**: *Nagtatrabaho ako sa ospital*, *Nagtatrabaho siya bilang kusinero*.'],
  ex: [['Ano ang trabaho mo? — Nars ako, nagtatrabaho ako sa ospital.', 'What’s your job? I’m a nurse; I work at a hospital.'], ['Nagtatrabaho ang kuya ko bilang inhinyero.', 'My older brother works as an engineer.']],
  drills: [{ p: 'works as an engineer: nagtatrabaho ___ inhinyero', a: ['bilang'] }, { p: 'salary: ___', a: ['sahod'] }, { p: 'colleague: ___', a: ['katrabaho'] }] });

const cy = work('cy', 20, { title: 'Beth yw dy waith di? Work', can: ['Ask Beth yw dy waith di?', 'Say dw i’n nyrs, mae e’n beiriannydd (yn softens)', 'Use gweithio fel / gweithio mewn'],
  words: [['swydd', 'job; post'], ['athro', 'teacher (m)'], ['athrawes', 'teacher (f)'], ['nyrs', 'nurse'], ['peiriannydd', 'engineer'], ['cogydd', 'cook'], ['swyddfa', 'office'], ['cyflog', 'salary; wage'], ['ysbyty', 'hospital']],
  sum: 'Beth yw dy waith di? — Dw i’n nyrs; yn before a noun softens it: peiriannydd → mae e’n beiriannydd, cogydd → mae hi’n gogydd; gweithio fel (work as); gweithio mewn (work in a).',
  body: ['**Asking**: *Beth yw dy waith di?* (*dy* softens *gwaith* → *waith*).', '**I am a …** with *yn*, which softens the noun: *Dw i’n athro*, *Mae e’n beiriannydd*, *Mae hi’n gogydd*.', '**As / in**: *Mae e’n gweithio fel cogydd*, *Dw i’n gweithio mewn ysbyty / mewn swyddfa*.'],
  ex: [['Beth yw dy waith di? — Dw i’n nyrs, dw i’n gweithio mewn ysbyty.', 'What’s your job? I’m a nurse; I work in a hospital.'], ['Mae fy mrawd yn beiriannydd.', 'My brother is an engineer.']],
  drills: [{ p: 'He’s an engineer: Mae e’n ___', a: ['beiriannydd'] }, { p: 'work as a cook: gweithio ___ cogydd', a: ['fel'] }, { p: 'in a hospital: ___ ysbyty', a: ['mewn'] }] });

const ga = work('ga', 20, { title: 'Cén post atá agat? Work', can: ['Ask Cén post atá agat?', 'Say is múinteoir mé (copula)', 'Use ag obair mar / ag obair in'],
  words: [['post', 'job; post'], ['múinteoir', 'teacher'], ['altra', 'nurse'], ['innealtóir', 'engineer'], ['cócaire', 'cook'], ['díoltóir', 'seller; salesperson'], ['oifig', 'office'], ['tuarastal', 'salary'], ['comhghleacaí', 'colleague']],
  sum: 'Cén post atá agat? — Is + profession + mé (is múinteoir mé = I’m a teacher: the copula, not tá); ag obair in (working in): ag obair in ospidéal; mar (as): ag obair mar innealtóir.',
  body: ['**Asking**: *Cén post atá agat?* or *Cén obair a dhéanann tú?*', '**I am a …** uses the **copula** *is*: *Is múinteoir mé*, *Is altra í*, *Is innealtóir é*.', '**As / in**: *Tá sé ag obair mar chócaire* (mar lenites), *Bím ag obair in ospidéal*.'],
  ex: [['Cén post atá agat? — Is altra mé, bím ag obair in ospidéal.', 'What job do you have? I’m a nurse; I work in a hospital.'], ['Tá mo dheartháir ag obair mar innealtóir.', 'My brother works as an engineer.']],
  drills: [{ p: 'I’m a teacher: Is múinteoir ___', a: ['mé', 'me'] }, { p: 'working as an engineer: ag obair ___ innealtóir', a: ['mar'] }, { p: 'salary: ___', a: ['tuarastal'] }],
  mistakes: [{ wrong: 'Tá mé múinteoir.', right: 'Is múinteoir mé.', why: 'Saying what someone is (a profession) uses the copula is, not tá.' }] });

const eo = work('eo', 19, { title: 'Kio estas via profesio? Work', can: ['Ask Kio estas via profesio?', 'Build jobs with -isto and places with -ejo', 'Use labori kiel / labori en'],
  words: [['profesio', 'profession'], ['instruisto', 'teacher'], ['flegistino', 'nurse (f)'], ['inĝeniero', 'engineer'], ['kuiristo', 'cook'], ['vendisto', 'salesperson'], ['oficejo', 'office'], ['salajro', 'salary'], ['kolego', 'colleague']],
  sum: '-isto makes a profession from a verb or noun (instrui → instruisto, kuiri → kuiristo, vendi → vendisto); -ejo makes a place (oficejo, lernejo); labori kiel (work as); labori en (work in).',
  body: ['**Asking**: *Kio estas via profesio?* or *Kie vi laboras?*', '**Word-building**: *-isto* (professional): *kuiri → kuiristo*, *vendi → vendisto*; *-ino* makes it feminine: *flegisto → flegistino*; *-ejo* (place): *oficejo, lernejo*.', '**As / in**: *Li laboras kiel kuiristo*, *Mi laboras en hospitalo*.'],
  ex: [['Kio estas via profesio? — Mi estas flegistino kaj laboras en hospitalo.', 'What’s your profession? I’m a nurse and work in a hospital.'], ['Mia frato laboras kiel inĝeniero.', 'My brother works as an engineer.']],
  drills: [{ p: 'cook (from kuiri): ___', a: ['kuiristo'] }, { p: 'work as: labori ___', a: ['kiel'] }, { p: 'salesperson (from vendi): ___', a: ['vendisto'] }] });

const az = work('az', 18, { title: 'Nə işləyirsiniz? Work', can: ['Ask Nə işləyirsiniz?', 'Say müəlliməm, mühəndisəm', 'Use -da işləmək and kimi'],
  words: [['iş', 'work; job'], ['peşə', 'profession'], ['müəllim', 'teacher'], ['tibb bacısı', 'nurse'], ['mühəndis', 'engineer'], ['aşpaz', 'cook'], ['satıcı', 'salesperson'], ['ofis', 'office'], ['maaş', 'salary'], ['iş yoldaşı', 'colleague']],
  sum: 'Nə işləyirsiniz? — profession + personal ending: müəlliməm, mühəndisəm; place + -da / -də işləmək (xəstəxanada işləyirəm); kimi (as): mühəndis kimi işləyir.',
  body: ['**Asking**: *Nə işləyirsiniz?* or *Peşəniz nədir?*', '**I am a …** with an ending: *Müəlliməm, mühəndisəm, tibb bacısıyam*.', '**Where / as**: *Xəstəxanada işləyirəm*, *Aşpaz kimi işləyir*.'],
  ex: [['Nə işləyirsiniz? — Tibb bacısıyam, xəstəxanada işləyirəm.', 'What do you do? I’m a nurse; I work in a hospital.'], ['Qardaşım mühəndis kimi işləyir.', 'My brother works as an engineer.']],
  drills: [{ p: 'I’m a teacher: ___', a: ['müəlliməm', 'muellimem'] }, { p: 'works as an engineer: mühəndis ___ işləyir', a: ['kimi'] }, { p: 'salary: ___', a: ['maaş', 'maas'] }] });

const uz = work('uz', 18, { title: 'Kim bo\'lib ishlaysiz? Work', can: ['Ask Kim bo\'lib ishlaysiz?', 'Say o\'qituvchiman, hamshiraman', 'Use -da ishlamoq and bo\'lib'],
  words: [['kasb', 'profession'], ['o\'qituvchi', 'teacher'], ['hamshira', 'nurse'], ['muhandis', 'engineer'], ['oshpaz', 'cook'], ['sotuvchi', 'salesperson'], ['maosh', 'salary'], ['hamkasb', 'colleague']],
  sum: 'Kim bo\'lib ishlaysiz? — profession + -man (I am): o\'qituvchiman; place + -da ishlamoq (kasalxonada ishlayman); bo\'lib (as): muhandis bo\'lib ishlaydi.',
  body: ['**Asking**: *Kim bo\'lib ishlaysiz?* (as what do you work?), *Qayerda ishlaysiz?* (where?)', '**I am a …** with *-man*: *O\'qituvchiman, hamshiraman, muhandisman*.', '**Where / as**: *Kasalxonada ishlayman*, *Oshpaz bo\'lib ishlaydi*.'],
  ex: [['Kim bo\'lib ishlaysiz? — Hamshiraman, kasalxonada ishlayman.', 'What do you work as? I’m a nurse; I work in a hospital.'], ['Akam muhandis bo\'lib ishlaydi.', 'My older brother works as an engineer.']],
  drills: [{ p: 'works as an engineer: muhandis ___ ishlaydi', a: ['bo\'lib', 'bolib'] }, { p: 'salary: ___', a: ['maosh'] }, { p: 'I’m a teacher: ___', a: ['o\'qituvchiman', 'oqituvchiman'] }] });

const ka = work('ka', 17, { title: 'სად მუშაობ? Work', can: ['Ask სად მუშაობ?', 'Say მასწავლებელი ვარ', 'Use -ში ვმუშაობ and -ად (as)'],
  words: [['სამუშაო', 'work; job', 'samushao'], ['პროფესია', 'profession', 'p\'ropesia'], ['მასწავლებელი', 'teacher', 'masts\'avlebeli'], ['ექთანი', 'nurse', 'ektani'], ['ინჟინერი', 'engineer', 'inzhineri'], ['მზარეული', 'cook', 'mzareuli'], ['გამყიდველი', 'salesperson', 'gamq\'idveli'], ['ოფისი', 'office', 'opisi'], ['ხელფასი', 'salary', 'khelpasi'], ['კოლეგა', 'colleague', 'k\'olega']],
  sum: 'profession + ვარ (I am): მასწავლებელი ვარ; -ში ვმუშაობ (I work in): საავადმყოფოში ვმუშაობ; -ად (as): ინჟინრად მუშაობს.',
  body: ['**Asking**: *სად მუშაობ?* (where do you work?), *რა პროფესიის ხარ?* (what’s your profession?)', '**I am a …**: *მასწავლებელი ვარ*, *ის ინჟინერია*.', '**In / as**: *ოფისში ვმუშაობ*; the adverbial *-ად* means “as”: *მზარეულად მუშაობს*.'],
  ex: [['სად მუშაობ? — ექთანი ვარ, საავადმყოფოში ვმუშაობ.', 'Sad mushaob? — Ektani var, saavadmq\'oposhi vmushaob. — Where do you work? I’m a nurse; I work in a hospital.'], ['ჩემი ძმა ინჟინრად მუშაობს.', 'Chemi dzma inzhinrad mushaobs. — My brother works as an engineer.']],
  drills: [{ p: 'salary: ___', a: ['ხელფასი', 'khelpasi'] }, { p: 'I’m a teacher: მასწავლებელი ___', a: ['ვარ', 'var'] }, { p: 'colleague: ___', a: ['კოლეგა', 'k\'olega', 'kolega'] }] });

const hy = work('hy', 17, { title: 'Որտե՞ղ ես աշխատում: work', can: ['Ask Որտե՞ղ ես աշխատում։', 'Say ուսուցիչ եմ', 'Use -ում (in) and որպես (as)'],
  words: [['աշխատանք', 'work; job', 'ashkhatank'], ['մասնագիտություն', 'profession', 'masnagitutyun'], ['ուսուցիչ', 'teacher', 'usutsich'], ['բուժքույր', 'nurse', 'buzhkuyr'], ['ինժեներ', 'engineer', 'inzhener'], ['խոհարար', 'cook', 'khoharar'], ['վաճառող', 'salesperson', 'vacharogh'], ['գրասենյակ', 'office', 'grasenyak'], ['աշխատավարձ', 'salary', 'ashkhatavardz'], ['գործընկեր', 'colleague', 'gortsynker']],
  sum: 'profession + եմ (I am): ուսուցիչ եմ; աշխատում եմ + -ում (հիվանդանոցում = in a hospital); որպես (as): որպես ինժեներ է աշխատում.',
  body: ['**Asking**: *Որտե՞ղ ես աշխատում։* (where?), *Ի՞նչ մասնագիտություն ունես։* (what profession?)', '**I am a …**: *Ուսուցիչ եմ*, *Նա ինժեներ է*.', '**In / as**: *Գրասենյակում եմ աշխատում*; *Որպես խոհարար է աշխատում*.'],
  ex: [['Որտե՞ղ ես աշխատում։ — Բուժքույր եմ, հիվանդանոցում եմ աշխատում։', 'Vortegh es ashkhatum? — Buzhkuyr em, hivandanotsum em ashkhatum. — Where do you work? I’m a nurse; I work in a hospital.'], ['Եղբայրս որպես ինժեներ է աշխատում։', 'Yeghbayrs vorpes inzhener e ashkhatum. — My brother works as an engineer.']],
  drills: [{ p: 'as an engineer: ___ ինժեներ', a: ['որպես', 'vorpes'] }, { p: 'salary: ___', a: ['աշխատավարձ', 'ashkhatavardz'] }, { p: 'I’m a teacher: ուսուցիչ ___', a: ['եմ', 'em'] }] });

const eu = work('eu', 17, { title: 'Zertan egiten duzu lan? Work', can: ['Ask Zertan egiten duzu lan?', 'Say irakaslea naiz', 'Use -(e)an lan egin and gisa (as)'],
  words: [['lanbidea', 'profession'], ['irakaslea', 'teacher'], ['erizaina', 'nurse'], ['ingeniaria', 'engineer'], ['sukaldaria', 'cook'], ['saltzailea', 'salesperson'], ['bulegoa', 'office'], ['soldata', 'salary'], ['lankidea', 'colleague']],
  sum: 'Zertan egiten duzu lan? — profession with -a + naiz: irakaslea naiz; lan egin + inessive (ospitalean lan egiten dut); gisa / bezala (as): ingeniari gisa lan egiten du.',
  body: ['**Asking**: *Zertan egiten duzu lan?* (what do you work at?), *Non egiten duzu lan?* (where?)', '**I am a …**: the noun keeps its article *-a*: *Irakaslea naiz*, *Erizaina da*.', '**In / as**: *Bulegoan lan egiten dut*; *Sukaldari gisa lan egiten du* (as a cook).'],
  ex: [['Zertan egiten duzu lan? — Erizaina naiz, ospitalean lan egiten dut.', 'What do you work as? I’m a nurse; I work in a hospital.'], ['Nire anaiak ingeniari gisa lan egiten du.', 'My brother works as an engineer.']],
  drills: [{ p: 'I’m a teacher: Irakaslea ___', a: ['naiz'] }, { p: 'salary: ___', a: ['soldata'] }, { p: 'colleague: ___', a: ['lankidea'] }] });

const ta = work('ta', 18, { title: 'என்ன வேலை செய்கிறீர்கள்? Work', can: ['Ask நீங்கள் என்ன வேலை செய்கிறீர்கள்?', 'Say நான் ஆசிரியர்', 'Use -இல் வேலை (in) and -ஆக (as)'],
  words: [['வேலை', 'work; job', 'vēlai'], ['ஆசிரியர்', 'teacher', 'āciriyar'], ['செவிலியர்', 'nurse', 'ceviliyar'], ['பொறியாளர்', 'engineer', 'poṟiyāḷar'], ['சமையல்காரர்', 'cook', 'camaiyalkārar'], ['விற்பனையாளர்', 'salesperson', 'viṟpaṉaiyāḷar'], ['அலுவலகம்', 'office', 'aluvalakam'], ['சம்பளம்', 'salary', 'campaḷam'], ['சக ஊழியர்', 'colleague', 'caka ūḻiyar']],
  sum: 'நீங்கள் என்ன வேலை செய்கிறீர்கள்? — நான் + profession, no verb (நான் ஆசிரியர்); -இல் வேலை செய்கிறேன் (work in): மருத்துவமனையில்; -ஆக (as): பொறியாளராக வேலை செய்கிறார்.',
  body: ['**Asking**: *நீங்கள் என்ன வேலை செய்கிறீர்கள்?*', '**I am a …** with no verb: *நான் ஆசிரியர்*, *அவர் பொறியாளர்*.', '**In / as**: *அலுவலகத்தில் வேலை செய்கிறேன்*; *சமையல்காரராக வேலை செய்கிறார்*.'],
  ex: [['நீங்கள் என்ன வேலை செய்கிறீர்கள்? — நான் செவிலியர், மருத்துவமனையில் வேலை செய்கிறேன்.', 'nīṅkaḷ eṉṉa vēlai ceykiṟīrkaḷ? — nāṉ ceviliyar, maruttuvamaṉaiyil vēlai ceykiṟēṉ. — What work do you do? I’m a nurse; I work in a hospital.'], ['என் அண்ணன் பொறியாளராக வேலை செய்கிறார்.', 'eṉ aṇṇaṉ poṟiyāḷarāka vēlai ceykiṟār. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['வேலை', 'vēlai', 'velai'] }, { p: 'salary: ___', a: ['சம்பளம்', 'campaḷam', 'sambalam', 'sampalam'] }, { p: 'office: ___', a: ['அலுவலகம்', 'aluvalakam'] }] });

const te = work('te', 17, { title: 'ఏం పని చేస్తారు? Work', can: ['Ask మీరు ఏం పని చేస్తారు?', 'Say నేను నర్సుని', 'Use -లో పని (in) and -గా (as)'],
  words: [['ఉద్యోగం', 'job', 'udyōgaṁ'], ['ఉపాధ్యాయుడు', 'teacher (m)', 'upādhyāyuḍu'], ['నర్సు', 'nurse', 'narsu'], ['ఇంజనీర్', 'engineer', 'in̄janīr'], ['వంటవాడు', 'cook (m)', 'vaṇṭavāḍu'], ['ఆఫీసు', 'office', 'āphīsu'], ['జీతం', 'salary', 'jītaṁ'], ['సహోద్యోగి', 'colleague', 'sahōdyōgi']],
  sum: 'మీరు ఏం పని చేస్తారు? — నేను + profession (నేను నర్సుని); -లో పని చేస్తాను (work in): ఆసుపత్రిలో; -గా (as): ఇంజనీర్‌గా పని చేస్తాడు.',
  body: ['**Asking**: *మీరు ఏం పని చేస్తారు?*', '**I am a …**: *నేను నర్సుని*, *అతను ఇంజనీర్*.', '**In / as**: *ఆఫీసులో పని చేస్తాను*; *వంటవాడిగా పని చేస్తాడు*.'],
  ex: [['మీరు ఏం పని చేస్తారు? — నేను నర్సుని, ఆసుపత్రిలో పని చేస్తాను.', 'mīru ēṁ pani cēstāru? — nēnu narsuni, āsupatrilō pani cēstānu. — What work do you do? I’m a nurse; I work in a hospital.'], ['మా అన్నయ్య ఇంజనీర్‌గా పని చేస్తాడు.', 'mā annayya in̄janīrgā pani cēstāḍu. — My older brother works as an engineer.']],
  drills: [{ p: 'work: ___', a: ['పని', 'pani'] }, { p: 'salary: ___', a: ['జీతం', 'jītaṁ', 'jitam', 'jeetham'] }, { p: 'job: ___', a: ['ఉద్యోగం', 'udyōgaṁ', 'udyogam'] }] });

const mr = work('mr', 18, { title: 'तुम्ही काय काम करता? Work', can: ['Ask तुम्ही काय काम करता?', 'Say मी शिक्षक आहे', 'Use -त काम (in) and म्हणून (as)'],
  words: [['काम', 'work', 'kām'], ['नोकरी', 'job', 'nokrī'], ['शिक्षक', 'teacher', 'śikṣak'], ['परिचारिका', 'nurse', 'paricārikā'], ['अभियंता', 'engineer', 'abhiyantā'], ['स्वयंपाकी', 'cook', 'svayampākī'], ['दुकानदार', 'shopkeeper', 'dukāndār'], ['कार्यालय', 'office', 'kāryālay'], ['पगार', 'salary', 'pagār'], ['सहकारी', 'colleague', 'sahakārī']],
  sum: 'तुम्ही काय काम करता? — मी + profession + आहे; …-त काम करतो / करते (work in): रुग्णालयात काम करते; म्हणून (as): अभियंता म्हणून काम करतो.',
  body: ['**Asking**: *तुम्ही काय काम करता?*', '**I am a …**: *मी शिक्षक आहे*, *ती परिचारिका आहे*.', '**In / as**: *कार्यालयात काम करतो*; *स्वयंपाकी म्हणून काम करतो*.'],
  ex: [['तुम्ही काय काम करता? — मी परिचारिका आहे, रुग्णालयात काम करते.', 'tumhī kāy kām kartā? — mī paricārikā āhe, rugṇālayāt kām karte. — What do you do? I’m a nurse; I work in a hospital.'], ['माझा भाऊ अभियंता म्हणून काम करतो.', 'mājhā bhāū abhiyantā mhaṇūn kām karto. — My brother works as an engineer.']],
  drills: [{ p: 'as an engineer: अभियंता ___ काम करतो', a: ['म्हणून', 'mhaṇūn', 'mhanun'] }, { p: 'salary: ___', a: ['पगार', 'pagār', 'pagar'] }, { p: 'work: ___', a: ['काम', 'kām', 'kam', 'kaam'] }] });

const ne = work('ne', 18, { title: 'के काम गर्नुहुन्छ? Work', can: ['Ask तपाईं के काम गर्नुहुन्छ?', 'Say म शिक्षक हुँ', 'Use -मा काम गर्छु'],
  words: [['जागिर', 'job', 'jāgir'], ['शिक्षक', 'teacher', 'śikṣak'], ['नर्स', 'nurse', 'nars'], ['इन्जिनियर', 'engineer', 'injiniyar'], ['भान्से', 'cook', 'bhānse'], ['पसले', 'shopkeeper', 'pasale'], ['कार्यालय', 'office', 'kāryālaya'], ['तलब', 'salary', 'talab'], ['सहकर्मी', 'colleague', 'sahakarmī']],
  sum: 'तपाईं के काम गर्नुहुन्छ? — म + profession + हुँ (म शिक्षक हुँ); …-मा काम गर्छु (work in): अस्पतालमा काम गर्छु.',
  body: ['**Asking**: *तपाईं के काम गर्नुहुन्छ?* (polite).', '**I am a …**: *म शिक्षक हुँ*, *उहाँ इन्जिनियर हुनुहुन्छ* (honorific).', '**Where**: *कार्यालयमा काम गर्छु*, *अस्पतालमा काम गर्छु*.'],
  ex: [['तपाईं के काम गर्नुहुन्छ? — म नर्स हुँ, अस्पतालमा काम गर्छु।', 'tapāī̃ ke kām garnuhuncha? — ma nars hũ, aspatālmā kām garchu. — What do you do? I’m a nurse; I work in a hospital.'], ['मेरो दाइ इन्जिनियर हुनुहुन्छ।', 'mero dāi injiniyar hunuhuncha. — My older brother is an engineer.']],
  drills: [{ p: 'work: ___', a: ['काम', 'kām', 'kam', 'kaam'] }, { p: 'salary: ___', a: ['तलब', 'talab'] }, { p: 'I’m a teacher: म शिक्षक ___', a: ['हुँ', 'hũ', 'hu'] }] });

export const EXT_WORK_3 = { ur, bn, fa, sw, ms, tl, cy, ga, eo, az, uz, ka, hy, eu, ta, te, mr, ne };
