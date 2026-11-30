// Health and weather units for nine more Latin-script courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, describe symptoms and get help at the pharmacy or doctor’s.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) });
  });
  return out;
}

const hu = topics('hu', 15,
  { cat: 'health', title: 'Fáj a fejem: health', can: ['Say fáj a fejem / fáj a hasam', 'Say lázam van, megfáztam', 'Ask at the gyógyszertár'],
    words: [['fej', 'head'], ['has', 'belly; stomach'], ['láz', 'fever'], ['köhögés', 'cough'], ['nátha', 'a cold'], ['fájdalom', 'pain'], ['gyógyszer', 'medicine'], ['gyógyszertár', 'pharmacy'], ['orvos', 'doctor']],
    sum: 'fáj a + body part with a possessive ending: fáj a fejem (my head hurts), fáj a hasam, fáj a fogam; lázam van (I have a fever); megfáztam (I’ve caught a cold).',
    body: ['**What hurts**: *fáj* + the body part with a possessive ending: *Fáj a fejem*, *Fáj a hasam*, *Fáj a fogam*; *Fáj a fejed?*', '**Symptoms**: *Lázam van* (I have a fever), *köhögök* (I’m coughing); a cold: *Megfáztam* or *Náthás vagyok*.', 'At the pharmacy: *Van valami fejfájás ellen?*'],
    ex: [['Fáj a hasam, és lázam van.', 'My stomach hurts and I have a fever.'], ['Van valami köhögés ellen?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Fáj a ___', a: ['fejem'] }, { p: 'I have a fever: ___ van', a: ['lázam', 'lazam'] }, { p: 'doctor: ___', a: ['orvos'] }] },
  { cat: 'weather', title: 'Milyen az idő? Weather', can: ['Say meleg van, hideg van, esik az eső, esik a hó, fúj a szél', 'Name the seasons', 'Ask Milyen az idő?'],
    words: [['eső', 'rain'], ['hó', 'snow'], ['szél', 'wind'], ['meleg', 'warm', null, 'adj'], ['hideg', 'cold', null, 'adj'], ['tavasz', 'spring'], ['nyár', 'summer'], ['ősz', 'autumn'], ['tél', 'winter']],
    sum: 'Milyen az idő? — Meleg van / hideg van; süt a nap (the sun is shining), esik az eső (it’s raining), esik a hó (it’s snowing), fúj a szél (it’s windy); seasons: tavasszal, nyáron, ősszel, télen.',
    body: ['**Milyen az idő?** — *Meleg van, hideg van, szép idő van* (it’s nice).', '*Süt a nap* (the sun is shining), *esik az eső* (it’s raining), *esik a hó* (it’s snowing), *fúj a szél* (it’s windy).', '**Seasons**: *tavasszal, nyáron, ősszel, télen* (in spring … in winter).'],
    ex: [['Ma hideg van, és esik a hó.', 'Today it’s cold and snowing.'], ['Nyáron Budapesten nagyon meleg van.', 'In summer it’s very hot in Budapest.']],
    drills: [{ p: 'It’s raining: Esik az ___', a: ['eső', 'eso'] }, { p: 'It’s cold: ___ van', a: ['hideg'] }, { p: 'in winter: ___', a: ['télen', 'telen'] }] });

const id = topics('id', 16,
  { cat: 'health', title: 'Saya sakit kepala: health', can: ['Say saya sakit kepala / kepala saya sakit', 'Say saya demam, saya batuk, saya pilek', 'Ask at the apotek'],
    words: [['kepala', 'head'], ['perut', 'stomach; belly'], ['gigi', 'tooth'], ['demam', 'fever'], ['batuk', 'cough'], ['pilek', 'a cold; runny nose'], ['obat', 'medicine'], ['apotek', 'pharmacy'], ['dokter', 'doctor']],
    sum: 'saya sakit kepala / sakit perut / sakit gigi (I have a headache …); kepala saya sakit (my head hurts); saya demam, saya batuk, saya pilek.',
    body: ['**What hurts**: *sakit* + body part: *Saya sakit kepala, sakit perut, sakit gigi*; or *Kepala saya sakit*.', '**Symptoms**: *Saya demam* (I have a fever), *saya batuk* (I have a cough), *saya pilek* (I have a cold).', 'At the pharmacy: *Ada obat sakit kepala?* (Do you have headache medicine?)'],
    ex: [['Saya sakit perut dan demam.', 'I have a stomach ache and a fever.'], ['Ada obat batuk?', 'Do you have cough medicine?']],
    drills: [{ p: 'I have a headache: Saya sakit ___', a: ['kepala'] }, { p: 'I have a fever: Saya ___', a: ['demam'] }, { p: 'medicine: ___', a: ['obat'] }] },
  { cat: 'weather', title: 'Bagaimana cuacanya? Weather', can: ['Say panas, dingin, hujan, cerah, berawan', 'Talk about musim hujan and musim kemarau', 'Ask Bagaimana cuacanya?'],
    words: [['cuaca', 'weather'], ['matahari', 'sun'], ['hujan', 'rain; to rain'], ['angin', 'wind'], ['panas', 'hot', null, 'adj'], ['dingin', 'cold', null, 'adj'], ['cerah', 'clear; sunny', null, 'adj'], ['berawan', 'cloudy', null, 'adj'], ['musim hujan', 'rainy season'], ['musim kemarau', 'dry season']],
    sum: 'Bagaimana cuacanya? — Panas / dingin / cerah / berawan; sedang hujan (it’s raining); seasons: musim hujan (rainy season), musim kemarau (dry season).',
    body: ['**Bagaimana cuacanya?** — *Panas, dingin, cerah* (clear), *berawan* (cloudy), *berangin* (windy).', '*Sedang hujan* or *hujan turun* (it’s raining); *hujan deras* (heavy rain).', '**Seasons**: Indonesia has *musim hujan* (rainy season) and *musim kemarau* (dry season).'],
    ex: [['Hari ini cuacanya panas sekali.', 'Today the weather is very hot.'], ['Pada musim hujan, hampir setiap sore hujan.', 'In the rainy season it rains almost every afternoon.']],
    drills: [{ p: 'weather: ___', a: ['cuaca'] }, { p: 'It’s raining: Sedang ___', a: ['hujan'] }, { p: 'dry season: musim ___', a: ['kemarau'] }] });

const ms = topics('ms', 15,
  { cat: 'health', title: 'Saya sakit kepala: health', can: ['Say saya sakit kepala / kepala saya sakit', 'Say saya demam, saya batuk, saya selesema', 'Ask at the farmasi'],
    words: [['kepala', 'head'], ['perut', 'stomach; belly'], ['gigi', 'tooth'], ['demam', 'fever'], ['batuk', 'cough'], ['selesema', 'a cold'], ['ubat', 'medicine'], ['farmasi', 'pharmacy'], ['doktor', 'doctor']],
    sum: 'saya sakit kepala / sakit perut / sakit gigi; kepala saya sakit (my head hurts); saya demam, saya batuk, saya selesema.',
    body: ['**What hurts**: *sakit* + body part: *Saya sakit kepala, sakit perut, sakit gigi*; or *Kepala saya sakit*.', '**Symptoms**: *Saya demam* (I have a fever), *saya batuk* (I have a cough), *saya selesema* (I have a cold).', 'At the pharmacy: *Ada ubat sakit kepala?* Malay uses *ubat* and *doktor* where Indonesian has *obat* and *dokter*.'],
    ex: [['Saya sakit perut dan demam.', 'I have a stomach ache and a fever.'], ['Ada ubat batuk?', 'Do you have cough medicine?']],
    drills: [{ p: 'I have a headache: Saya sakit ___', a: ['kepala'] }, { p: 'medicine: ___', a: ['ubat'] }, { p: 'I have a cold: Saya ___', a: ['selesema'] }] },
  { cat: 'weather', title: 'Bagaimana cuaca hari ini? Weather', can: ['Say panas, sejuk, hujan, cerah, mendung', 'Talk about musim hujan and musim kemarau', 'Ask Bagaimana cuaca hari ini?'],
    words: [['cuaca', 'weather'], ['matahari', 'sun'], ['hujan', 'rain; to rain'], ['angin', 'wind'], ['panas', 'hot', null, 'adj'], ['sejuk', 'cold; cool', null, 'adj'], ['cerah', 'clear; sunny', null, 'adj'], ['mendung', 'overcast', null, 'adj'], ['musim hujan', 'rainy season'], ['musim kemarau', 'dry season']],
    sum: 'Bagaimana cuaca hari ini? — Panas / sejuk / cerah / mendung; hujan (it’s raining); hujan lebat (heavy rain); seasons: musim hujan, musim kemarau.',
    body: ['**Bagaimana cuaca hari ini?** — *Panas, sejuk* (cold; Malay), *cerah* (clear), *mendung* (overcast), *berangin* (windy).', '*Hujan* (it’s raining), *hujan lebat* (heavy rain).', '**Seasons**: *musim hujan* (rainy season), *musim kemarau* (dry season); the north-east monsoon is *musim tengkujuh*.'],
    ex: [['Hari ini panas sekali.', 'Today it’s very hot.'], ['Petang ini hujan lebat.', 'This afternoon there’s heavy rain.']],
    drills: [{ p: 'cold (weather): ___', a: ['sejuk'] }, { p: 'It’s raining: ___', a: ['hujan'] }, { p: 'overcast: ___', a: ['mendung'] }] });

const vi = topics('vi', 15,
  { cat: 'health', title: 'Tôi bị đau đầu: health', can: ['Say tôi bị đau đầu / đau bụng / đau răng', 'Say tôi bị sốt, bị ho, bị cảm', 'Ask at the nhà thuốc'],
    words: [['đầu', 'head'], ['bụng', 'stomach; belly'], ['răng', 'tooth'], ['sốt', 'fever'], ['ho', 'cough'], ['cảm', 'a cold'], ['đau', 'pain; to hurt'], ['thuốc', 'medicine'], ['nhà thuốc', 'pharmacy'], ['bác sĩ', 'doctor']],
    sum: 'tôi bị + symptom: tôi bị đau đầu (I have a headache), đau bụng, đau răng; tôi bị sốt, bị ho, bị cảm.',
    body: ['**bị** marks something bad that happens to you: *Tôi bị đau đầu* (I have a headache), *Tôi bị đau bụng*, *Tôi bị đau răng*.', '**Symptoms**: *Tôi bị sốt* (fever), *Tôi bị ho* (cough), *Tôi bị cảm* (a cold).', 'At the pharmacy (*nhà thuốc*): *Có thuốc ho không?* (Do you have cough medicine?)'],
    ex: [['Tôi bị đau bụng và bị sốt.', 'I have a stomach ache and a fever.'], ['Chị có thuốc đau đầu không?', 'Do you (to a woman) have headache medicine?']],
    drills: [{ p: 'I have a headache: Tôi bị đau ___', a: ['đầu', 'dau'] }, { p: 'I have a fever: Tôi bị ___', a: ['sốt', 'sot'] }, { p: 'medicine: ___', a: ['thuốc', 'thuoc'] }] },
  { cat: 'weather', title: 'Thời tiết thế nào? Weather', can: ['Say trời nóng, trời lạnh, trời mưa, trời nắng, có gió', 'Name the seasons', 'Ask Thời tiết thế nào?'],
    words: [['thời tiết', 'weather'], ['mưa', 'rain; to rain'], ['gió', 'wind'], ['nắng', 'sunshine; sunny'], ['nóng', 'hot', null, 'adj'], ['lạnh', 'cold', null, 'adj'], ['mùa xuân', 'spring'], ['mùa hè', 'summer'], ['mùa thu', 'autumn'], ['mùa đông', 'winter']],
    sum: 'Thời tiết thế nào? — Trời nóng / lạnh / nắng; trời mưa (it’s raining), có gió (it’s windy); seasons: mùa xuân, mùa hè, mùa thu, mùa đông (the south has mùa mưa and mùa khô).',
    body: ['**Thời tiết thế nào?** — *Trời nóng, trời lạnh, trời nắng* (sunny), *trời nhiều mây* (cloudy). *Trời* (sky) is the usual subject.', '*Trời mưa* (it’s raining), *có gió* (it’s windy).', '**Seasons**: the north has *mùa xuân, mùa hè, mùa thu, mùa đông*; the south has *mùa mưa* (rainy) and *mùa khô* (dry).'],
    ex: [['Hôm nay trời lạnh và có gió.', 'Today it’s cold and windy.'], ['Mùa hè ở Hà Nội rất nóng.', 'In summer it’s very hot in Hanoi.']],
    drills: [{ p: 'It’s raining: Trời ___', a: ['mưa', 'mua'] }, { p: 'It’s cold: Trời ___', a: ['lạnh', 'lanh'] }, { p: 'summer: mùa ___', a: ['hè', 'he'] }] });

const tl = topics('tl', 15,
  { cat: 'health', title: 'Masakit ang ulo ko: health', can: ['Say masakit ang ulo ko / ang tiyan ko', 'Say may lagnat ako, may ubo ako, may sipon ako', 'Ask at the botika'],
    words: [['ulo', 'head'], ['tiyan', 'stomach; belly'], ['ngipin', 'tooth'], ['lagnat', 'fever'], ['ubo', 'cough'], ['sipon', 'a cold; runny nose'], ['masakit', 'painful; it hurts', null, 'adj'], ['gamot', 'medicine'], ['botika', 'pharmacy'], ['doktor', 'doctor']],
    sum: 'masakit ang + body part + ko (masakit ang ulo ko = my head hurts); may lagnat / ubo / sipon ako (I have a fever / cough / cold).',
    body: ['**What hurts**: *Masakit ang … ko*: *Masakit ang ulo ko*, *Masakit ang tiyan ko*; *Masakit ba ang ulo mo?*', '**Symptoms** with *may … ako*: *May lagnat ako, may ubo ako, may sipon ako*.', 'At the pharmacy (*botika*): *May gamot po ba kayo para sa ubo?*'],
    ex: [['Masakit ang tiyan ko at may lagnat ako.', 'My stomach hurts and I have a fever.'], ['May gamot po ba kayo para sa ubo?', 'Do you have medicine for a cough?']],
    drills: [{ p: 'My head hurts: Masakit ang ___ ko', a: ['ulo'] }, { p: 'I have a fever: May ___ ako', a: ['lagnat'] }, { p: 'medicine: ___', a: ['gamot'] }] },
  { cat: 'weather', title: 'Kumusta ang panahon? Weather', can: ['Say mainit, malamig, umuulan, maaraw, mahangin', 'Talk about tag-init and tag-ulan', 'Ask Kumusta ang panahon?'],
    words: [['panahon', 'weather; season; time'], ['ulan', 'rain'], ['hangin', 'wind; air'], ['mainit', 'hot', null, 'adj'], ['malamig', 'cold', null, 'adj'], ['maaraw', 'sunny', null, 'adj'], ['maulap', 'cloudy', null, 'adj'], ['bagyo', 'typhoon; storm'], ['tag-ulan', 'rainy season'], ['tag-init', 'hot (dry) season']],
    sum: 'Kumusta ang panahon? — Mainit / malamig / maaraw / maulap / mahangin; umuulan (it’s raining); seasons: tag-init (hot season), tag-ulan (rainy season).',
    body: ['**Kumusta ang panahon?** — *Mainit, malamig, maaraw* (sunny), *maulap* (cloudy), *mahangin* (windy).', '*Umuulan* (it’s raining), *uulan* (it will rain), *may bagyo* (there’s a typhoon).', '**Seasons**: *tag-init* (hot, dry season) and *tag-ulan* (rainy season).'],
    ex: [['Umuulan ngayon at malamig.', 'It’s raining now and cold.'], ['Mainit na mainit kapag tag-init.', 'It’s really hot in the hot season.']],
    drills: [{ p: 'It’s raining: ___', a: ['umuulan'] }, { p: 'It’s hot: ___', a: ['mainit'] }, { p: 'typhoon: ___', a: ['bagyo'] }] });

const sw = topics('sw', 16,
  { cat: 'health', title: 'Kichwa kinaniuma: health', can: ['Say kichwa kinaniuma / tumbo linaniuma', 'Say nina homa, nina kikohozi, nina mafua', 'Ask at the duka la dawa'],
    words: [['kichwa', 'head'], ['tumbo', 'stomach; belly'], ['jino', 'tooth'], ['homa', 'fever'], ['kikohozi', 'cough'], ['mafua', 'a cold; flu'], ['maumivu', 'pain'], ['dawa', 'medicine'], ['duka la dawa', 'pharmacy'], ['daktari', 'doctor']],
    sum: 'body part + agreement + -na-ni-uma (it is hurting me): kichwa kinaniuma, tumbo linaniuma, jino linaniuma; nina homa / kikohozi / mafua.',
    body: ['**What hurts**: the body part + its agreement prefix + *-na-ni-uma*: *Kichwa kinaniuma* (my head hurts), *Tumbo linaniuma*, *Jino linaniuma*.', '**Symptoms** with *nina* (I have): *Nina homa* (fever), *nina kikohozi* (cough), *nina mafua* (a cold).', 'At the pharmacy (*duka la dawa*): *Una dawa ya kikohozi?*'],
    ex: [['Tumbo linaniuma na nina homa.', 'My stomach hurts and I have a fever.'], ['Una dawa ya kikohozi?', 'Do you have cough medicine?']],
    drills: [{ p: 'I have a fever: Nina ___', a: ['homa'] }, { p: 'medicine: ___', a: ['dawa'] }, { p: 'doctor: ___', a: ['daktari'] }] },
  { cat: 'weather', title: 'Hali ya hewa: weather', can: ['Say kuna joto, kuna baridi, mvua inanyesha, kuna jua, kuna upepo', 'Talk about masika, vuli and kiangazi', 'Ask Hali ya hewa ikoje?'],
    words: [['hali ya hewa', 'weather'], ['jua', 'sun'], ['mvua', 'rain'], ['upepo', 'wind'], ['joto', 'heat; warmth'], ['baridi', 'cold'], ['mawingu', 'clouds'], ['masika', 'long rains (season)'], ['vuli', 'short rains (season)'], ['kiangazi', 'dry season']],
    sum: 'Hali ya hewa ikoje? — Kuna joto / baridi / jua / upepo / mawingu; mvua inanyesha (it’s raining); seasons: masika (long rains), vuli (short rains), kiangazi (dry season).',
    body: ['**Hali ya hewa ikoje?** — with *kuna* (there is): *Kuna joto* (it’s hot), *kuna baridi* (it’s cold), *kuna jua* (it’s sunny), *kuna upepo* (it’s windy), *kuna mawingu* (it’s cloudy).', '*Mvua inanyesha* (it’s raining), *mvua itanyesha* (it will rain).', '**Seasons** in East Africa: *masika* (long rains), *vuli* (short rains), *kiangazi* (dry season).'],
    ex: [['Leo kuna joto sana.', 'Today it’s very hot.'], ['Mvua inanyesha tangu asubuhi.', 'It has been raining since morning.']],
    drills: [{ p: 'It’s raining: Mvua ___', a: ['inanyesha'] }, { p: 'It’s cold: Kuna ___', a: ['baridi'] }, { p: 'sun: ___', a: ['jua'] }] });

const eo = topics('eo', 15,
  { cat: 'health', title: 'Mia kapo doloras: health', can: ['Say mia kapo doloras / miaj dentoj doloras', 'Say mi havas febron, mi estas malvarmumita', 'Ask at the apoteko'],
    words: [['kapo', 'head'], ['stomako', 'stomach'], ['dento', 'tooth'], ['febro', 'fever'], ['tuso', 'cough'], ['malvarmumo', 'a cold'], ['doloro', 'pain'], ['apoteko', 'pharmacy']],
    sum: 'mia kapo doloras (my head hurts), miaj dentoj doloras; mi havas febron (accusative -n); mi estas malvarmumita (I have a cold); mi tusas (I’m coughing).',
    body: ['**What hurts** is the subject of *dolori*: *Mia kapo doloras*, *Miaj dentoj doloras*; *Ĉu via kapo doloras?*', '**Symptoms** with *havi* + accusative: *Mi havas febron, mi havas kapdoloron*; *mi tusas* (I’m coughing); a cold: *Mi estas malvarmumita*.', 'At the pharmacy: *Ĉu vi havas ion kontraŭ kapdoloro?*'],
    ex: [['Mia stomako doloras, kaj mi havas febron.', 'My stomach hurts and I have a fever.'], ['Ĉu vi havas ion kontraŭ tuso?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Mia kapo ___', a: ['doloras'] }, { p: 'I have a fever: Mi havas ___', a: ['febron'] }, { p: 'doctor: ___', a: ['kuracisto'] }],
    mistakes: [{ wrong: 'Mi havas febro.', right: 'Mi havas febron.', why: 'The object of havi takes the accusative -n.' }] },
  { cat: 'weather', title: 'Kia estas la vetero? Weather', can: ['Say estas varme, estas malvarme, pluvas, neĝas, blovas vento', 'Name the seasons', 'Ask Kia estas la vetero?'],
    words: [['vetero', 'weather'], ['suno', 'sun'], ['pluvo', 'rain'], ['neĝo', 'snow'], ['vento', 'wind'], ['varma', 'warm', null, 'adj'], ['malvarma', 'cold', null, 'adj'], ['printempo', 'spring'], ['somero', 'summer'], ['aŭtuno', 'autumn'], ['vintro', 'winter']],
    sum: 'Kia estas la vetero? — Estas varme / malvarme (adverb -e); pluvas (it’s raining), neĝas (it’s snowing), blovas vento (it’s windy); seasons as adverbs: printempe, somere, aŭtune, vintre.',
    body: ['**Kia estas la vetero?** — weather uses an *-e* adverb with no subject: *Estas varme, estas malvarme, estas sune*.', 'Weather verbs have no subject: *Pluvas* (it’s raining), *neĝas* (it’s snowing); *blovas vento* (the wind is blowing).', '**Seasons** as adverbs: *printempe, somere, aŭtune, vintre* (in spring … in winter).'],
    ex: [['Hodiaŭ estas malvarme kaj neĝas.', 'Today it’s cold and snowing.'], ['Somere estas varme ĉe la maro.', 'In summer it’s warm at the seaside.']],
    drills: [{ p: 'It’s raining: ___', a: ['pluvas'] }, { p: 'It’s cold: Estas ___', a: ['malvarme'] }, { p: 'in winter: ___', a: ['vintre'] }] });

const cy = topics('cy', 16,
  { cat: 'health', title: 'Mae annwyd arna i: health', can: ['Say mae fy mhen i’n brifo', 'Say mae annwyd / gwres / peswch arna i', 'Ask at the fferyllfa'],
    words: [['pen', 'head'], ['stumog', 'stomach'], ['dant', 'tooth'], ['gwres', 'temperature; fever'], ['peswch', 'cough'], ['annwyd', 'a cold'], ['poen', 'pain'], ['fferyllfa', 'pharmacy']],
    sum: 'mae fy mhen i’n brifo (my head hurts; fy → nasal mutation); illnesses are “on” you: mae annwyd arna i (I have a cold), mae gwres arna i, mae peswch arna i.',
    body: ['**What hurts**: *Mae … yn brifo*: *Mae fy mhen i’n brifo* (*fy* causes nasal mutation: pen → mhen). A headache: *Mae pen tost gyda fi* (south), *Mae gen i gur pen* (north).', '**Illnesses are “on” you** with *ar*: *Mae annwyd arna i* (I have a cold), *Mae gwres arna i* (I have a temperature), *Mae peswch arna i*.', 'At the pharmacy (*fferyllfa*): *Oes moddion peswch gyda chi?*'],
    ex: [['Mae annwyd arna i ac mae fy mhen i’n brifo.', 'I have a cold and my head hurts.'], ['Oes moddion peswch gyda chi?', 'Do you have cough medicine?']],
    drills: [{ p: 'I have a cold: Mae ___ arna i', a: ['annwyd'] }, { p: 'my head (fy + pen): fy ___', a: ['mhen'] }, { p: 'doctor: ___', a: ['meddyg'] }] },
  { cat: 'weather', title: 'Sut mae’r tywydd? Weather', can: ['Say mae hi’n braf, mae hi’n oer, mae hi’n bwrw glaw, mae hi’n bwrw eira', 'Name the seasons', 'Ask Sut mae’r tywydd?'],
    words: [['tywydd', 'weather'], ['haul', 'sun'], ['glaw', 'rain'], ['eira', 'snow'], ['gwynt', 'wind'], ['oer', 'cold', null, 'adj'], ['cynnes', 'warm', null, 'adj'], ['gwanwyn', 'spring'], ['haf', 'summer'], ['hydref', 'autumn'], ['gaeaf', 'winter']],
    sum: 'Sut mae’r tywydd? — Mae hi’n braf / oer / gynnes / wyntog (yn → soft mutation); mae hi’n bwrw glaw (it’s raining), mae hi’n bwrw eira (it’s snowing); seasons: yn y gwanwyn, yn yr haf, yn yr hydref, yn y gaeaf.',
    body: ['**Sut mae’r tywydd?** — weather uses *hi*: *Mae hi’n braf* (it’s fine), *mae hi’n oer*; *yn* softens the adjective: *cynnes → gynnes, gwyntog → wyntog*.', '*Mae hi’n bwrw glaw* (it’s raining), *mae hi’n bwrw eira* (it’s snowing).', '**Seasons**: *yn y gwanwyn, yn yr haf, yn yr hydref, yn y gaeaf*.'],
    ex: [['Mae hi’n oer heddiw ac mae hi’n bwrw eira.', 'It’s cold today and it’s snowing.'], ['Yn yr haf mae hi’n braf ar lan y môr.', 'In summer it’s fine at the seaside.']],
    drills: [{ p: 'It’s raining: Mae hi’n bwrw ___', a: ['glaw'] }, { p: 'It’s cold: Mae hi’n ___', a: ['oer'] }, { p: 'winter: ___', a: ['gaeaf'] }] });

const ga = topics('ga', 16,
  { cat: 'health', title: 'Tá slaghdán orm: health', can: ['Say tá tinneas cinn orm / tá pian i mo bholg', 'Say tá slaghdán / fiabhras / casacht orm', 'Ask at the cógaslann'],
    words: [['ceann', 'head'], ['bolg', 'stomach; belly'], ['fiacail', 'tooth'], ['fiabhras', 'fever'], ['casacht', 'cough'], ['slaghdán', 'a cold'], ['pian', 'pain'], ['cógas', 'medicine'], ['cógaslann', 'pharmacy']],
    sum: 'illnesses are “on” you with ar: tá tinneas cinn orm (I have a headache), tá slaghdán orm (a cold), tá fiabhras orm, tá casacht orm; tá pian i mo bholg (mo lenites).',
    body: ['**Illness is “on” you** with *ar*: *Tá tinneas cinn orm* (I have a headache), *Tá slaghdán orm* (a cold), *Tá fiabhras orm* (a fever), *Tá casacht orm*; *An bhfuil slaghdán ort?*', '**Pain in a body part**: *Tá pian i mo bholg* (*mo* lenites: bolg → bholg), *Tá pian i mo dhroim* (back).', 'At the pharmacy (*cógaslann*): ask for *cógas* (medicine) or go to the *dochtúir*.'],
    ex: [['Tá slaghdán orm agus tá tinneas cinn orm.', 'I have a cold and a headache.'], ['Tá pian i mo bholg.', 'I have a pain in my stomach.']],
    drills: [{ p: 'I have a cold: Tá ___ orm', a: ['slaghdán', 'slaghdan'] }, { p: 'I have a fever: Tá fiabhras ___', a: ['orm'] }, { p: 'doctor: ___', a: ['dochtúir', 'dochtuir'] }] },
  { cat: 'weather', title: 'An aimsir: weather', can: ['Say tá sé fuar, tá sé te, tá sé ag cur báistí, tá sé gaofar', 'Name the seasons', 'Ask about the weather in your dialect'],
    words: [['aimsir', 'weather'], ['grian', 'sun'], ['báisteach', 'rain'], ['sneachta', 'snow'], ['gaoth', 'wind'], ['fuar', 'cold', null, 'adj'], ['te', 'hot; warm', null, 'adj'], ['earrach', 'spring'], ['samhradh', 'summer'], ['fómhar', 'autumn'], ['geimhreadh', 'winter']],
    sum: 'Cén chaoi a bhfuil an aimsir? (Connacht) / Conas atá an aimsir? (Munster) / Cad é mar atá an aimsir? (Ulster) — Tá sé fuar / te / gaofar; tá sé ag cur báistí (it’s raining), ag cur sneachta (snowing); seasons: san earrach, sa samhradh, san fhómhar, sa gheimhreadh.',
    body: ['**Asking**: *Cén chaoi a bhfuil an aimsir?* (Connacht), *Conas atá an aimsir?* (Munster), *Cad é mar atá an aimsir?* (Ulster).', '*Tá sé fuar, tá sé te, tá sé gaofar* (windy); *tá sé ag cur báistí* (it’s raining), *tá sé ag cur sneachta* (it’s snowing); *tá an ghrian ag taitneamh* (the sun is shining).', '**Seasons**: *san earrach, sa samhradh, san fhómhar, sa gheimhreadh*; habitual weather uses *bíonn*: *Bíonn sé fuar sa gheimhreadh*.'],
    ex: [['Tá sé fuar inniu agus tá sé ag cur sneachta.', 'It’s cold today and it’s snowing.'], ['Sa samhradh bíonn sé te uaireanta.', 'In summer it’s sometimes hot.']],
    drills: [{ p: 'It’s cold: Tá sé ___', a: ['fuar'] }, { p: 'It’s raining: Tá sé ag cur ___', a: ['báistí', 'baisti'] }, { p: 'summer: ___', a: ['samhradh'] }] });

export const EXT_TOPICS_2 = { hu, id, ms, vi, tl, sw, eo, cy, ga };
