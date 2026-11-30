// Health and weather units for Southeast Asian and creole courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying you are ill', 'Say what hurts, that you are ill, and ask for medicine or a doctor.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const km = topics('km', 14,
  { cat: 'health', title: 'ខ្ញុំឈឺក្បាល: health', can: ['Say ឈឺក្បាល / ឈឺពោះ', 'Say ខ្ញុំគ្រុន, ខ្ញុំផ្តាសាយ', 'Ask for ថ្នាំ'],
    words: [['ក្បាល', 'head', 'kbal'], ['ពោះ', 'stomach; belly', 'pueh'], ['ធ្មេញ', 'tooth', 'thmenh'], ['គ្រុន', 'fever', 'krun'], ['ផ្តាសាយ', 'a cold', 'phtasay'], ['ឈឺ', 'to be ill; to hurt', 'chheu', 'v'], ['មន្ទីរពេទ្យ', 'hospital', 'montir pet']],
    sum: 'ឈឺ + body part: ឈឺក្បាល (headache), ឈឺពោះ (stomach ache), ឈឺធ្មេញ (toothache); ខ្ញុំគ្រុន (I have a fever); ខ្ញុំផ្តាសាយ (I have a cold); ខ្ញុំឈឺ (I’m ill).',
    body: ['**What hurts**: *ឈឺ* + body part: *ឈឺក្បាល*, *ឈឺពោះ*, *ឈឺធ្មេញ*.', '**Symptoms**: *ខ្ញុំគ្រុន* (I have a fever), *ខ្ញុំផ្តាសាយ* (I have a cold), *ខ្ញុំឈឺ* (I’m ill).', 'Get *ថ្នាំ* (medicine) from a *គ្រូពេទ្យ* (doctor) or the *មន្ទីរពេទ្យ* (hospital).'],
    ex: [['ខ្ញុំឈឺក្បាល ហើយគ្រុនទៀត។', 'khnhom chheu kbal, haeuy krun tiet. — I have a headache, and a fever too.'], ['មន្ទីរពេទ្យនៅឯណា?', 'montir pet nov aena? — Where is the hospital?']],
    drills: [{ p: 'headache: ឈឺ___', a: ['ក្បាល', 'kbal'] }, { p: 'medicine: ___', a: ['ថ្នាំ', 'thnam'] }, { p: 'fever: ___', a: ['គ្រុន', 'krun'] }] },
  { cat: 'weather', title: 'អាកាសធាតុ: weather', can: ['Say ក្តៅ, ត្រជាក់, ភ្លៀងធ្លាក់', 'Name the rainy and dry seasons', 'Ask about the weather'],
    words: [['អាកាសធាតុ', 'weather', 'akasathatu'], ['ភ្លៀង', 'rain', 'phliang'], ['ខ្យល់', 'wind', 'khyal'], ['ក្តៅ', 'hot', 'kdau', 'adj'], ['ត្រជាក់', 'cold', 'trochak', 'adj'], ['រដូវភ្លៀង', 'rainy season', 'rodov phliang'], ['រដូវប្រាំង', 'dry season', 'rodov prang']],
    sum: 'ក្តៅ (hot), ត្រជាក់ (cold); ភ្លៀងធ្លាក់ (it’s raining: “rain falls”); seasons: រដូវភ្លៀង (rainy season), រដូវប្រាំង (dry season).',
    body: ['**Temperature**: *ក្តៅ* (hot), *ត្រជាក់* (cold); *ក្តៅណាស់* (very hot).', '*ភ្លៀងធ្លាក់* (it’s raining), *ខ្យល់បក់* (the wind is blowing).', '**Seasons**: *រដូវភ្លៀង* (rainy season), *រដូវប្រាំង* (dry season).'],
    ex: [['ថ្ងៃនេះក្តៅណាស់។', 'thngai nih kdau nas. — It’s very hot today.'], ['ភ្លៀងធ្លាក់ហើយ។', 'phliang thleak haeuy. — It’s started raining.']],
    drills: [{ p: 'hot: ___', a: ['ក្តៅ', 'kdau'] }, { p: 'rain: ___', a: ['ភ្លៀង', 'phliang'] }, { p: 'cold: ___', a: ['ត្រជាក់', 'trochak', 'trachak'] }] });

const lo = topics('lo', 14,
  { cat: 'health', title: 'ເຈັບຫົວ: health', can: ['Say ເຈັບຫົວ / ເຈັບທ້ອງ', 'Say ເປັນໄຂ້, ເປັນຫວັດ', 'Ask for ຢາ'],
    words: [['ຫົວ', 'head', 'hua'], ['ທ້ອງ', 'stomach; belly', 'thong'], ['ແຂ້ວ', 'tooth', 'khaeo'], ['ໄຂ້', 'fever', 'khai'], ['ຫວັດ', 'a cold', 'wat'], ['ເຈັບ', 'to hurt; to be ill', 'jep', 'v'], ['ໂຮງໝໍ', 'hospital', 'hong mo']],
    sum: 'ເຈັບ + body part: ເຈັບຫົວ (headache), ເຈັບທ້ອງ (stomach ache), ເຈັບແຂ້ວ (toothache); ເປັນໄຂ້ (have a fever), ເປັນຫວັດ (have a cold); ກິນຢາ (take medicine).',
    body: ['**What hurts**: *ເຈັບ* + body part: *ເຈັບຫົວ*, *ເຈັບທ້ອງ*, *ເຈັບແຂ້ວ*.', '**Illnesses** with *ເປັນ*: *ເປັນໄຂ້* (fever), *ເປັນຫວັດ* (a cold).', 'Medicine is “eaten”: *ກິນຢາ*. Asking: *ມີຢາແກ້ໄອບໍ່?* (is there cough medicine?)'],
    ex: [['ຂ້ອຍເຈັບຫົວ ແລະ ເປັນໄຂ້.', 'khoi jep hua lae pen khai. — I have a headache and a fever.'], ['ມີຢາແກ້ໄອບໍ່?', 'mi ya kae ai bo? — Is there cough medicine?']],
    drills: [{ p: 'headache: ເຈັບ___', a: ['ຫົວ', 'hua'] }, { p: 'medicine: ___', a: ['ຢາ', 'ya'] }, { p: 'to have a fever: ເປັນ___', a: ['ໄຂ້', 'khai'] }] },
  { cat: 'weather', title: 'ອາກາດ: weather', can: ['Say ຮ້ອນ, ໜາວ, ຝົນຕົກ', 'Name the seasons', 'Ask ອາກາດເປັນແນວໃດ?'],
    words: [['ອາກາດ', 'weather; air', 'akat'], ['ຝົນ', 'rain', 'fon'], ['ລົມ', 'wind', 'lom'], ['ຮ້ອນ', 'hot', 'hon', 'adj'], ['ໜາວ', 'cold', 'nao', 'adj'], ['ລະດູຝົນ', 'rainy season', 'ladu fon'], ['ລະດູແລ້ງ', 'dry season', 'ladu laeng'], ['ລະດູໜາວ', 'cool season', 'ladu nao']],
    sum: 'ອາກາດເປັນແນວໃດ? — ຮ້ອນ (hot), ໜາວ (cold); ຝົນຕົກ (it’s raining: “rain falls”); seasons: ລະດູຝົນ, ລະດູແລ້ງ, ລະດູໜາວ.',
    body: ['**ອາກາດເປັນແນວໃດ?** — *ຮ້ອນ* (hot), *ໜາວ* (cold), *ຮ້ອນຫຼາຍ* (very hot).', '*ຝົນຕົກ* (it’s raining), *ລົມພັດ* (the wind is blowing).', '**Seasons**: *ລະດູຝົນ* (rainy), *ລະດູແລ້ງ* (dry), *ລະດູໜາວ* (cool).'],
    ex: [['ມື້ນີ້ຮ້ອນຫຼາຍ.', 'mue ni hon lai. — It’s very hot today.'], ['ຝົນຕົກແລ້ວ.', 'fon tok laeo. — It’s started raining.']],
    drills: [{ p: 'hot: ___', a: ['ຮ້ອນ', 'hon'] }, { p: 'rain: ___', a: ['ຝົນ', 'fon'] }, { p: 'cold: ___', a: ['ໜາວ', 'nao'] }] });

const my = topics('my', 14,
  { cat: 'health', title: 'ခေါင်းကိုက်တယ်: health', can: ['Say ခေါင်းကိုက်တယ် / ဗိုက်နာတယ်', 'Say ဖျားတယ်, အအေးမိတယ်', 'Ask where the ဆေးရုံ is'],
    words: [['ခေါင်း', 'head', 'gaung'], ['ဗိုက်', 'stomach; belly', 'baik'], ['ဖျား', 'to have a fever', 'hpya', 'v'], ['ချောင်းဆိုး', 'to cough', 'chaung hso', 'v'], ['ဆေးရုံ', 'hospital', 'hse yon']],
    sum: 'body part + ကိုက်တယ် / နာတယ်: ခေါင်းကိုက်တယ် (I have a headache), ဗိုက်နာတယ် (stomach ache), သွားကိုက်တယ် (toothache); ဖျားတယ် (I have a fever); အအေးမိတယ် (I’ve caught a cold).',
    body: ['**What hurts**: body part + *ကိုက်တယ်* (aches) or *နာတယ်* (hurts): *ခေါင်းကိုက်တယ်*, *ဗိုက်နာတယ်*, *သွားကိုက်တယ်*.', '**Symptoms**: *ဖျားတယ်* (I have a fever), *ချောင်းဆိုးတယ်* (I’m coughing), *အအေးမိတယ်* (I’ve caught a cold).', 'Get *ဆေး* (medicine) from a *ဆရာဝန်* (doctor) at the *ဆေးရုံ* (hospital).'],
    ex: [['ခေါင်းကိုက်ပြီး ဖျားနေတယ်။', 'gaung kaik pi hpya ne de. — I have a headache and a fever.'], ['ဆေးရုံ ဘယ်မှာလဲ။', 'hse yon be hma le? — Where is the hospital?']],
    drills: [{ p: 'medicine: ___', a: ['ဆေး', 'hse'] }, { p: 'I have a fever: ___တယ်', a: ['ဖျား', 'hpya'] }, { p: 'doctor: ___', a: ['ဆရာဝန်', 'hsaya wun', 'hsayawun'] }] },
  { cat: 'weather', title: 'ရာသီဥတု: weather', can: ['Say ပူတယ်, အေးတယ်, မိုးရွာနေတယ်', 'Name the three seasons', 'Ask ရာသီဥတု ဘယ်လိုလဲ။'],
    words: [['ရာသီဥတု', 'weather', 'ya thi u du'], ['မိုး', 'rain', 'mo'], ['လေ', 'wind; air', 'lei'], ['ပူ', 'hot', 'pu', 'adj'], ['အေး', 'cold', 'ei', 'adj'], ['နွေ', 'hot season', 'nwe'], ['မိုးရာသီ', 'rainy season', 'mo ya thi'], ['ဆောင်း', 'cool season', 'hsaung']],
    sum: 'ရာသီဥတု ဘယ်လိုလဲ။ — ပူတယ် (it’s hot), အေးတယ် (it’s cold); မိုးရွာနေတယ် (it’s raining); seasons: နွေ (hot), မိုး (rainy), ဆောင်း (cool).',
    body: ['**ရာသီဥတု ဘယ်လိုလဲ။** — *ပူတယ်* (it’s hot), *အေးတယ်* (it’s cold).', '*မိုးရွာနေတယ်* (it’s raining), *လေတိုက်နေတယ်* (the wind is blowing).', '**Seasons**: *နွေ* (hot season), *မိုး* (rainy season), *ဆောင်း* (cool season).'],
    ex: [['ဒီနေ့ အရမ်းပူတယ်။', 'di ne a-yan pu de. — It’s really hot today.'], ['မိုးရွာနေတယ်။', 'mo ywa ne de. — It’s raining.']],
    drills: [{ p: 'hot: ___တယ်', a: ['ပူ', 'pu'] }, { p: 'rain: ___', a: ['မိုး', 'mo'] }, { p: 'cold: ___တယ်', a: ['အေး', 'ei'] }] });

const jv = topics('jv', 15,
  { cat: 'health', title: 'Aku mriyang: health', can: ['Say sirahku lara / sirah kula sakit', 'Say aku mriyang, aku watuk, aku pilek', 'Ask for obat'],
    words: [['sirah', 'head'], ['weteng', 'stomach; belly'], ['untu', 'tooth'], ['mriyang', 'fever; feverish'], ['watuk', 'cough'], ['pilek', 'a cold'], ['lara', 'ill; painful (ngoko)', null, 'adj'], ['obat', 'medicine']],
    sum: 'sirahku lara (my head hurts, ngoko) / sirah kula sakit (krama); aku mriyang (I have a fever); aku watuk (I have a cough), aku pilek (I have a cold).',
    body: ['**What hurts**: *Sirahku lara* (ngoko), *Sirah kula sakit* (krama); *wetengku lara* (stomach ache).', '**Symptoms**: *Aku mriyang* (fever), *aku watuk* (cough), *aku pilek* (a cold).', 'Asking politely: *Wonten obat watuk?* (is there cough medicine?)'],
    ex: [['Sirahku lara lan aku mriyang.', 'My head hurts and I have a fever.'], ['Wonten obat watuk?', 'Is there cough medicine? (polite)']],
    drills: [{ p: 'I have a fever: Aku ___', a: ['mriyang'] }, { p: 'medicine: ___', a: ['obat'] }, { p: 'My head hurts: Sirahku ___', a: ['lara'] }] },
  { cat: 'weather', title: 'Hawane piye? Weather', can: ['Say panas, adhem, udan', 'Name the rainy and dry seasons', 'Ask Hawane piye?'],
    words: [['hawa', 'weather; air'], ['srengenge', 'sun'], ['udan', 'rain; to rain'], ['angin', 'wind'], ['panas', 'hot', null, 'adj'], ['adhem', 'cold; cool', null, 'adj'], ['mangsa rendheng', 'rainy season'], ['mangsa ketiga', 'dry season']],
    sum: 'Hawane piye? — Panas (hot), adhem (cold); udan (it’s raining), udan deres (heavy rain); seasons: mangsa rendheng (rainy season), mangsa ketiga (dry season).',
    body: ['**Hawane piye?** — *Panas* (hot), *adhem* (cold, cool), *sumuk* (muggy).', '*Udan* (it’s raining), *udan deres* (heavy rain).', '**Seasons**: *mangsa rendheng* (rainy season), *mangsa ketiga* (dry season).'],
    ex: [['Dina iki panas banget.', 'It’s very hot today.'], ['Saiki udan deres.', 'It’s raining hard now.']],
    drills: [{ p: 'It’s raining: ___', a: ['udan'] }, { p: 'cold: ___', a: ['adhem'] }, { p: 'hot: ___', a: ['panas'] }] });

const su = topics('su', 15,
  { cat: 'health', title: 'Sirah abdi nyeri: health', can: ['Say sirah abdi nyeri', 'Say abdi panas tiris, abdi batuk, abdi pileg', 'Ask for ubar'],
    words: [['sirah', 'head'], ['beuteung', 'stomach; belly'], ['huntu', 'tooth'], ['panas tiris', 'fever (with chills)'], ['batuk', 'cough'], ['pileg', 'a cold'], ['nyeri', 'painful; it hurts', null, 'adj']],
    sum: 'sirah abdi nyeri (my head hurts); beuteung abdi nyeri (my stomach hurts); abdi panas tiris (I have a fever); abdi batuk, abdi pileg.',
    body: ['**What hurts**: body part + *abdi* (my, polite) + *nyeri*: *Sirah abdi nyeri*, *Beuteung abdi nyeri*.', '**Symptoms**: *Abdi panas tiris* (fever), *abdi batuk* (cough), *abdi pileg* (a cold).', 'Asking: *Aya ubar batuk?* (is there cough medicine?)'],
    ex: [['Sirah abdi nyeri.', 'My head hurts.'], ['Aya ubar batuk?', 'Is there cough medicine?']],
    drills: [{ p: 'My head hurts: Sirah abdi ___', a: ['nyeri'] }, { p: 'medicine: ___', a: ['ubar'] }, { p: 'cough: ___', a: ['batuk'] }] },
  { cat: 'weather', title: 'Kumaha hawana? Weather', can: ['Say panas, tiis, hujan', 'Name the rainy and dry seasons', 'Ask Kumaha hawana?'],
    words: [['hawa', 'weather; air'], ['panonpoé', 'sun'], ['hujan', 'rain; to rain'], ['angin', 'wind'], ['panas', 'hot', null, 'adj'], ['tiis', 'cold; cool', null, 'adj'], ['usum hujan', 'rainy season'], ['usum halodo', 'dry season']],
    sum: 'Kumaha hawana? — Panas (hot), tiis (cold); hujan (it’s raining); seasons: usum hujan (rainy season), usum halodo (dry season).',
    body: ['**Kumaha hawana?** — *Panas* (hot), *tiis* (cold, cool).', '*Hujan* (it’s raining), *hujan gedé* (heavy rain).', '**Seasons**: *usum hujan* (rainy season), *usum halodo* (dry season).'],
    ex: [['Ayeuna hujan gedé.', 'It’s raining hard now.'], ['Di Bandung hawana tiis.', 'In Bandung the weather is cool.']],
    drills: [{ p: 'rain: ___', a: ['hujan'] }, { p: 'cold: ___', a: ['tiis'] }, { p: 'dry season: usum ___', a: ['halodo'] }] });

const ceb = topics('ceb', 14,
  { cat: 'health', title: 'Sakit akong ulo: health', can: ['Say sakit akong ulo / tiyan', 'Say naa koy hilanat, ubo, sip-on', 'Ask for tambal'],
    words: [['ulo', 'head'], ['tiyan', 'stomach; belly'], ['ngipon', 'tooth'], ['hilanat', 'fever'], ['ubo', 'cough'], ['sip-on', 'a cold; runny nose'], ['ospital', 'hospital']],
    sum: 'sakit akong ulo (my head hurts); sakit akong tiyan; naa koy hilanat (I have a fever); naa koy ubo / sip-on (I have a cough / cold).',
    body: ['**What hurts**: *Sakit akong* + body part: *Sakit akong ulo*, *Sakit akong tiyan*, *Sakit akong ngipon*.', '**Symptoms** with *naa koy* (I have): *Naa koy hilanat, naa koy ubo, naa koy sip-on*.', 'Asking: *Naa moy tambal sa ubo?* (do you have medicine for a cough?)'],
    ex: [['Sakit akong ulo ug naa koy hilanat.', 'My head hurts and I have a fever.'], ['Naa moy tambal sa ubo?', 'Do you have medicine for a cough?']],
    drills: [{ p: 'I have a fever: Naa koy ___', a: ['hilanat'] }, { p: 'medicine: ___', a: ['tambal'] }, { p: 'My head hurts: Sakit akong ___', a: ['ulo'] }] },
  { cat: 'weather', title: 'Unsa ang panahon? Weather', can: ['Say init kaayo, tugnaw, nag-uwan', 'Name ting-init and ting-ulan', 'Ask Unsa ang panahon?'],
    words: [['panahon', 'weather; time'], ['ulan', 'rain'], ['hangin', 'wind; air'], ['init', 'hot; heat', null, 'adj'], ['tugnaw', 'cold', null, 'adj'], ['bagyo', 'typhoon'], ['ting-ulan', 'rainy season'], ['ting-init', 'hot season']],
    sum: 'Unsa ang panahon? — Init kaayo (very hot), tugnaw (cold); nag-uwan (it’s raining); seasons: ting-init (hot season), ting-ulan (rainy season).',
    body: ['**Unsa ang panahon?** — *Init kaayo* (very hot), *tugnaw* (cold), *mahangin* (windy).', '*Nag-uwan* (it’s raining), *naay bagyo* (there’s a typhoon).', '**Seasons**: *ting-init* (hot season), *ting-ulan* (rainy season).'],
    ex: [['Nag-uwan karon.', 'It’s raining now.'], ['Init kaayo karong adlawa.', 'It’s very hot today.']],
    drills: [{ p: 'It’s raining: ___', a: ['nag-uwan', 'naguwan'] }, { p: 'hot: ___', a: ['init'] }, { p: 'typhoon: ___', a: ['bagyo'] }] });

const ht = topics('ht', 15,
  { cat: 'health', title: 'Tèt mwen fè m mal: health', can: ['Say tèt mwen fè m mal / vant mwen fè m mal', 'Say mwen gen lafyèv, mwen gen grip', 'Ask for medikaman'],
    words: [['tèt', 'head'], ['vant', 'stomach; belly'], ['dan', 'tooth'], ['lafyèv', 'fever'], ['tous', 'cough'], ['grip', 'flu; a cold'], ['doulè', 'pain'], ['lopital', 'hospital'], ['famasi', 'pharmacy']],
    sum: 'tèt mwen fè m mal (my head hurts: “my head does me harm”); vant mwen fè m mal; mwen gen lafyèv (I have a fever); mwen gen grip (I have flu / a cold); mwen gen tous (a cough).',
    body: ['**What hurts**: body part + *mwen fè m mal*: *Tèt mwen fè m mal*, *Vant mwen fè m mal*, *Dan mwen fè m mal*.', '**Symptoms** with *mwen gen*: *Mwen gen lafyèv, mwen gen grip, mwen gen tous*.', 'At the *famasi* (pharmacy): *Èske ou gen medikaman pou tous?*'],
    ex: [['Tèt mwen fè m mal epi mwen gen lafyèv.', 'My head hurts and I have a fever.'], ['Èske ou gen medikaman pou tous?', 'Do you have medicine for a cough?']],
    drills: [{ p: 'My head hurts: Tèt mwen fè m ___', a: ['mal'] }, { p: 'I have a fever: Mwen gen ___', a: ['lafyèv', 'lafyev'] }, { p: 'doctor: ___', a: ['doktè', 'dokte'] }] },
  { cat: 'weather', title: 'Ki jan tan an ye? Weather', can: ['Say li fè cho, li fè frèt, lapli ap tonbe', 'Name the rainy and hurricane seasons', 'Ask Ki jan tan an ye?'],
    words: [['tan', 'weather; time'], ['solèy', 'sun'], ['lapli', 'rain'], ['van', 'wind'], ['cho', 'hot', null, 'adj'], ['frèt', 'cold', null, 'adj'], ['siklòn', 'hurricane'], ['sezon lapli', 'rainy season']],
    sum: 'Ki jan tan an ye? — Li fè cho (it’s hot), li fè frèt (it’s cold); lapli ap tonbe (it’s raining); sezon lapli (rainy season), sezon siklòn (hurricane season).',
    body: ['**Ki jan tan an ye?** — *Li fè cho* (it’s hot), *li fè frèt* (it’s cold), *gen solèy* (it’s sunny).', '*Lapli ap tonbe* (it’s raining), *gen van* (it’s windy).', '**Seasons**: *sezon lapli* (rainy season), *sezon siklòn* (hurricane season, roughly June–November).'],
    ex: [['Jodi a li fè cho anpil.', 'Today it’s very hot.'], ['Lapli ap tonbe.', 'It’s raining.']],
    drills: [{ p: 'It’s raining: Lapli ap ___', a: ['tonbe'] }, { p: 'It’s hot: Li fè ___', a: ['cho'] }, { p: 'hurricane: ___', a: ['siklòn', 'siklon'] }] });

const tpi = topics('tpi', 14,
  { cat: 'health', title: 'Mi sik: health', can: ['Say het bilong mi i pen', 'Say mi sik, mi gat fiva, mi kus', 'Ask for marasin or the haus sik'],
    words: [['het', 'head'], ['bel', 'stomach; belly'], ['tit', 'tooth'], ['fiva', 'fever'], ['sik', 'sick; illness', null, 'adj'], ['pen', 'pain; to hurt'], ['haus sik', 'hospital']],
    sum: 'het bilong mi i pen (my head hurts); bel bilong mi i pen (my stomach hurts); mi sik (I’m sick); mi gat fiva (I have a fever); mi kus (I’m coughing).',
    body: ['**What hurts**: body part + *bilong mi i pen*: *Het bilong mi i pen*, *Bel bilong mi i pen*, *Tit bilong mi i pen*.', '**Being ill**: *Mi sik* (I’m sick), *Mi gat fiva* (I have a fever), *Mi kus* (I’m coughing).', 'Get *marasin* (medicine) from the *dokta* at the *haus sik* (hospital).'],
    ex: [['Het bilong mi i pen na mi gat fiva.', 'My head hurts and I have a fever.'], ['Mi sik, mi laik go long haus sik.', 'I’m sick; I want to go to the hospital.']],
    drills: [{ p: 'I’m sick: Mi ___', a: ['sik'] }, { p: 'medicine: ___', a: ['marasin'] }, { p: 'hospital: haus ___', a: ['sik'] }] },
  { cat: 'weather', title: 'Ren na san: weather', can: ['Say ren i pundaun, san i hat, i kol', 'Name the rainy and dry seasons'],
    words: [['ren', 'rain'], ['san', 'sun'], ['win', 'wind'], ['hat', 'hot', null, 'adj'], ['kol', 'cold', null, 'adj'], ['taim bilong ren', 'rainy season'], ['taim bilong san', 'dry season']],
    sum: 'Ren i pundaun (it’s raining: “rain falls down”); san i hat (the sun is hot); i kol (it’s cold); taim bilong ren (rainy season), taim bilong san (dry season).',
    body: ['**Weather**: *San i hat* (the sun is hot), *i kol* (it’s cold), *win i strong* (the wind is strong).', '*Ren i pundaun* (it’s raining).', '**Seasons**: *taim bilong ren* (rainy season), *taim bilong san* (dry season).'],
    ex: [['Ren i pundaun nau.', 'It’s raining now.'], ['Tude san i hat tumas.', 'Today the sun is very hot.']],
    drills: [{ p: 'rain: ___', a: ['ren'] }, { p: 'It’s raining: Ren i ___', a: ['pundaun'] }, { p: 'hot: ___', a: ['hat'] }] });

export const EXT_TOPICS_7 = { km, lo, my, jv, su, ceb, ht, tpi };
