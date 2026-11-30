// Health and weather units for ten African courses.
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

const zu = topics('zu', 14,
  { cat: 'health', title: 'Ngiyagula: health', can: ['Say ngiphethwe yikhanda / yisisu', 'Say ngiyagula, nginomkhuhlane', 'Ask for udokotela or umuthi'],
    words: [['ikhanda', 'head'], ['isisu', 'stomach; belly'], ['izinyo', 'tooth'], ['umkhuhlane', 'flu; fever'], ['ubuhlungu', 'pain'], ['isibhedlela', 'hospital'], ['ikhemisi', 'pharmacy']],
    sum: 'ngiphethwe yikhanda (I have a headache: “I’m held by the head”), ngiphethwe yisisu (stomach ache); ngiyagula (I’m ill); nginomkhuhlane (I have flu / a fever).',
    body: ['**What hurts**: *Ngiphethwe yi-* + body part: *Ngiphethwe yikhanda* (headache), *Ngiphethwe yisisu* (stomach ache), *Ngiphethwe yizinyo* (toothache).', '**Being ill**: *Ngiyagula* (I’m ill), *Nginomkhuhlane* (I have flu / a fever).', 'Places: *ikhemisi* (pharmacy), *isibhedlela* (hospital); *udokotela* (doctor), *umuthi* (medicine).'],
    ex: [['Ngiphethwe yikhanda futhi nginomkhuhlane.', 'I have a headache and I have the flu.'], ['Ngiyagula, ngifuna udokotela.', 'I’m ill, I need a doctor.']],
    drills: [{ p: 'I have a headache: Ngiphethwe ___', a: ['yikhanda'] }, { p: 'I’m ill: ___', a: ['ngiyagula', 'Ngiyagula'] }, { p: 'medicine: ___', a: ['umuthi'] }] },
  { cat: 'weather', title: 'Isimo sezulu: weather', can: ['Say kuyashisa, kuyabanda, liyana, kunomoya', 'Name the seasons', 'Ask Isimo sezulu sinjani?'],
    words: [['isimo sezulu', 'weather'], ['ilanga', 'sun; day'], ['imvula', 'rain'], ['iqhwa', 'snow; ice'], ['umoya', 'wind; air; spirit'], ['intwasahlobo', 'spring'], ['ihlobo', 'summer'], ['ikwindla', 'autumn'], ['ubusika', 'winter']],
    sum: 'Isimo sezulu sinjani? — Kuyashisa (it’s hot), kuyabanda (it’s cold), kufudumele (it’s warm); liyana (it’s raining), kunomoya (it’s windy); seasons: entwasahlobo, ehlobo, ekwindla, ebusika.',
    body: ['**Isimo sezulu sinjani?** — *Kuyashisa* (it’s hot), *kuyabanda* (it’s cold), *kufudumele* (it’s warm).', '*Liyana* (it’s raining: “the sky is raining”), *kunomoya* (it’s windy), *liyaduma* (it’s thundering).', '**Seasons** with the locative: *entwasahlobo, ehlobo, ekwindla, ebusika* (in spring … in winter).'],
    ex: [['Namuhla kuyabanda futhi liyana.', 'Today it’s cold and it’s raining.'], ['Ehlobo eThekwini kuyashisa kakhulu.', 'In summer it’s very hot in Durban.']],
    drills: [{ p: 'It’s hot: ___', a: ['kuyashisa', 'Kuyashisa'] }, { p: 'It’s raining: ___', a: ['liyana', 'Liyana'] }, { p: 'winter: ___', a: ['ubusika'] }] });

const xh = topics('xh', 14,
  { cat: 'health', title: 'Ndiyagula: health', can: ['Say ndiyagula, ndinomkhuhlane', 'Say ndiphethwe yintloko', 'Ask for ugqirha or iyeza'],
    words: [['intloko', 'head'], ['isisu', 'stomach; belly'], ['izinyo', 'tooth'], ['umkhuhlane', 'flu; fever'], ['isibhedlele', 'hospital']],
    sum: 'ndiyagula (I’m ill); ndinomkhuhlane (I have flu / a fever); ndiphethwe yintloko (I have a headache).',
    body: ['**Being ill**: *Ndiyagula* (I’m ill), *Ndinomkhuhlane* (I have flu / a fever).', '**Headache**: *Ndiphethwe yintloko*.', 'Places and people: *isibhedlele* (hospital), *ugqirha* (doctor), *iyeza* (medicine).'],
    ex: [['Ndiyagula, ndifuna ugqirha.', 'I’m ill, I need a doctor.'], ['Ndinomkhuhlane.', 'I have flu.']],
    drills: [{ p: 'I’m ill: ___', a: ['ndiyagula', 'Ndiyagula'] }, { p: 'doctor: ___', a: ['ugqirha'] }, { p: 'medicine: ___', a: ['iyeza'] }] },
  { cat: 'weather', title: 'Imozulu: weather', can: ['Say kuyashushu, kuyabanda, kuyanetha', 'Name the seasons', 'Ask Imozulu injani?'],
    words: [['imozulu', 'weather'], ['ilanga', 'sun; day'], ['imvula', 'rain'], ['umoya', 'wind; air'], ['intlakohlaza', 'spring'], ['ihlobo', 'summer'], ['ukwindla', 'autumn'], ['ubusika', 'winter']],
    sum: 'Imozulu injani? — Kuyashushu (it’s hot), kuyabanda (it’s cold); kuyanetha (it’s raining); kukho umoya (it’s windy); seasons: entlakohlaza, ehlotyeni, ekwindla, ebusika.',
    body: ['**Imozulu injani?** — *Kuyashushu* (it’s hot), *kuyabanda* (it’s cold).', '*Kuyanetha* (it’s raining), *kukho umoya* (it’s windy).', '**Seasons** with the locative: *entlakohlaza, ehlotyeni, ekwindla, ebusika* (in spring … in winter).'],
    ex: [['Namhlanje kuyabanda.', 'Today it’s cold.'], ['Ehlotyeni kuyashushu eKapa.', 'In summer it’s hot in Cape Town.']],
    drills: [{ p: 'It’s cold: ___', a: ['kuyabanda', 'Kuyabanda'] }, { p: 'It’s raining: ___', a: ['kuyanetha', 'Kuyanetha'] }, { p: 'winter: ___', a: ['ubusika'] }] });

const yo = topics('yo', 14,
  { cat: 'health', title: 'Ara mi kò yá: health', can: ['Say orí ń fọ́ mi, inú ń run mí', 'Say ibà ń ṣe mí, ara mi kò yá', 'Ask for oògùn or a dókítà'],
    words: [['orí', 'head'], ['inú', 'stomach; inside'], ['eyín', 'tooth'], ['ibà', 'fever; malaria'], ['ikọ́', 'cough'], ['ilé ìwòsàn', 'hospital']],
    sum: 'orí ń fọ́ mi (I have a headache: “head is splitting me”); inú ń run mí (stomach ache); ibà ń ṣe mí (I have a fever); ara mi kò yá (I’m not well); mo ń wúkọ́ (I’m coughing).',
    body: ['**What hurts** is the subject and *mi* the object: *Orí ń fọ́ mi* (headache), *Inú ń run mí* (stomach ache), *Eyín ń dùn mí* (toothache).', '**Illness** “is doing” you: *Ibà ń ṣe mí* (I have a fever); *Ara mi kò yá* (I’m not well); coughing: *Mo ń wúkọ́*.', 'Get *oògùn* (medicine) from the *dókítà* or the *ilé ìwòsàn* (hospital).'],
    ex: [['Orí ń fọ́ mi, ibà sì ń ṣe mí.', 'I have a headache, and I have a fever too.'], ['Ara mi kò yá, mo fẹ́ lọ sí ilé ìwòsàn.', 'I’m not well; I want to go to the hospital.']],
    drills: [{ p: 'I have a fever: ___ ń ṣe mí', a: ['ibà', 'iba'] }, { p: 'medicine: ___', a: ['oògùn', 'oogun'] }, { p: 'I have a headache: Orí ń ___ mi', a: ['fọ́', 'fo'] }] },
  { cat: 'weather', title: 'Ojú ọjọ́: weather', can: ['Say òjò ń rọ̀, oòrùn mú, òtútù mú', 'Name the rainy and dry seasons', 'Ask Báwo ni ojú ọjọ́ ṣe rí?'],
    words: [['ojú ọjọ́', 'weather'], ['oòrùn', 'sun'], ['òjò', 'rain'], ['afẹ́fẹ́', 'wind; air'], ['òtútù', 'cold'], ['ooru', 'heat'], ['ìgbà òjò', 'rainy season'], ['ìgbà ẹ̀ẹ̀rùn', 'dry season'], ['ọyẹ́', 'harmattan']],
    sum: 'Báwo ni ojú ọjọ́ ṣe rí? — Oòrùn mú (the sun is hot), òtútù mú (it’s cold); òjò ń rọ̀ (it’s raining); seasons: ìgbà òjò (rainy season), ìgbà ẹ̀ẹ̀rùn (dry season), ọyẹ́ (harmattan).',
    body: ['**Báwo ni ojú ọjọ́ ṣe rí?** — *Oòrùn mú* (the sun is hot), *Òtútù mú* (it’s cold), *Ooru mú* (it’s hot and stuffy).', '*Òjò ń rọ̀* (it’s raining), *afẹ́fẹ́ ń fẹ́* (the wind is blowing).', '**Seasons**: *ìgbà òjò* (rainy season), *ìgbà ẹ̀ẹ̀rùn* (dry season); *ọyẹ́* is the dusty harmattan.'],
    ex: [['Òjò ń rọ̀ lónìí.', 'It’s raining today.'], ['Oòrùn mú gan-an ní Èkó.', 'The sun is very hot in Lagos.']],
    drills: [{ p: 'It’s raining: Òjò ń ___', a: ['rọ̀', 'ro'] }, { p: 'rain: ___', a: ['òjò', 'ojo'] }, { p: 'cold: ___', a: ['òtútù', 'otutu'] }] });

const ha = topics('ha', 14,
  { cat: 'health', title: 'Ba ni da lafiya: health', can: ['Say kaina yana ciwo', 'Say ina da zazzaɓi, ina tari', 'Ask for magani or a likita'],
    words: [['kai', 'head'], ['ciki', 'stomach; belly; inside'], ['haƙori', 'tooth'], ['zazzaɓi', 'fever'], ['tari', 'cough'], ['ciwo', 'pain; illness'], ['magani', 'medicine'], ['likita', 'doctor'], ['asibiti', 'hospital']],
    sum: 'kaina yana ciwo (my head hurts); cikina yana ciwo (my stomach hurts); ina da zazzaɓi (I have a fever); ina tari (I’m coughing); ba ni da lafiya (I’m not well).',
    body: ['**What hurts**: body part + *-na* (my) + *yana ciwo*: *Kaina yana ciwo*, *Cikina yana ciwo*, *Haƙorina yana ciwo*.', '**Symptoms**: *Ina da zazzaɓi* (I have a fever), *ina tari* (I’m coughing); *Ba ni da lafiya* (I’m not well).', 'Get *magani* (medicine) from a *likita* (doctor) or the *asibiti* (hospital).'],
    ex: [['Kaina yana ciwo, kuma ina da zazzaɓi.', 'My head hurts, and I have a fever.'], ['Ba ni da lafiya, zan je asibiti.', 'I’m not well; I’ll go to the hospital.']],
    drills: [{ p: 'My head hurts: Kaina yana ___', a: ['ciwo'] }, { p: 'medicine: ___', a: ['magani'] }, { p: 'doctor: ___', a: ['likita'] }] },
  { cat: 'weather', title: 'Yanayi: weather', can: ['Say akwai zafi, akwai sanyi, ana ruwa', 'Name damina, rani and hunturu', 'Ask Yaya yanayi yake?'],
    words: [['yanayi', 'weather'], ['ruwan sama', 'rain'], ['iska', 'wind; air'], ['zafi', 'heat'], ['sanyi', 'cold'], ['damina', 'rainy season'], ['rani', 'hot dry season'], ['hunturu', 'cool harmattan season']],
    sum: 'Yaya yanayi yake? — Akwai zafi (it’s hot), akwai sanyi (it’s cold); ana ruwa / ana ruwan sama (it’s raining); seasons: damina (rainy season), rani (hot dry season), hunturu (cool season).',
    body: ['**Yaya yanayi yake?** — *Akwai zafi* (it’s hot), *akwai sanyi* (it’s cold), *akwai iska* (it’s windy).', '*Ana ruwa* or *ana ruwan sama* (it’s raining).', '**Seasons**: *damina* (rainy season), *rani* (hot dry season), *hunturu* (cool harmattan season).'],
    ex: [['Yau akwai zafi sosai.', 'It’s very hot today.'], ['Da damina ana ruwa kusan kullum.', 'In the rainy season it rains almost every day.']],
    drills: [{ p: 'heat: ___', a: ['zafi'] }, { p: 'It’s raining: Ana ___', a: ['ruwa'] }, { p: 'rainy season: ___', a: ['damina'] }] });

const ig = topics('ig', 14,
  { cat: 'health', title: 'Ahụ adịghị m mma: health', can: ['Say isi na-awa m', 'Say ahụ na-ekpo m ọkụ, ahụ adịghị m mma', 'Ask for ọgwụ or a dọkịta'],
    words: [['isi', 'head'], ['afọ', 'stomach; belly'], ['eze', 'tooth'], ['ụkwara', 'cough'], ['ụlọ ọgwụ', 'hospital']],
    sum: 'isi na-awa m (I have a headache: “my head is splitting me”); ahụ na-ekpo m ọkụ (I have a fever: “my body is hot”); ahụ adịghị m mma (I’m not well).',
    body: ['**Headache**: *Isi na-awa m* (literally “my head is splitting me”).', '**Fever**: *Ahụ na-ekpo m ọkụ* (my body is hot); *Ahụ adịghị m mma* (I’m not well); *ụkwara* is a cough.', 'Get *ọgwụ* (medicine) from a *dọkịta* or the *ụlọ ọgwụ* (hospital).'],
    ex: [['Isi na-awa m.', 'I have a headache.'], ['Ahụ adịghị m mma, achọrọ m ịhụ dọkịta.', 'I’m not well; I want to see a doctor.']],
    drills: [{ p: 'medicine: ___', a: ['ọgwụ', 'ogwu'] }, { p: 'doctor: ___', a: ['dọkịta', 'dokita'] }, { p: 'I have a headache: Isi na-___ m', a: ['awa'] }] },
  { cat: 'weather', title: 'Ihu igwe: weather', can: ['Say mmiri na-ezo, oyi na-atụ, anwụ na-acha', 'Name the rainy and dry seasons', 'Ask Kedu ka ihu igwe dị taa?'],
    words: [['ihu igwe', 'weather'], ['anwụ', 'sunshine; sun'], ['mmiri ozuzo', 'rain'], ['ikuku', 'wind; air'], ['oyi', 'cold'], ['okpomọkụ', 'heat'], ['udu mmiri', 'rainy season'], ['ọkọchị', 'dry season'], ['uguru', 'harmattan']],
    sum: 'Kedu ka ihu igwe dị taa? — Okpomọkụ dị (it’s hot), oyi na-atụ (it’s cold), anwụ na-acha (the sun is shining); mmiri na-ezo (it’s raining); seasons: udu mmiri, ọkọchị, uguru.',
    body: ['**Kedu ka ihu igwe dị taa?** — *Okpomọkụ dị* (it’s hot), *oyi na-atụ* (it’s cold), *anwụ na-acha* (the sun is shining).', '*Mmiri na-ezo* (it’s raining: “water is falling”), *ikuku na-efe* (the wind is blowing).', '**Seasons**: *udu mmiri* (rainy season), *ọkọchị* (dry season), *uguru* (harmattan).'],
    ex: [['Mmiri na-ezo taa.', 'It’s raining today.'], ['N’oge uguru, oyi na-atụ n’abalị.', 'In the harmattan it’s cold at night.']],
    drills: [{ p: 'It’s raining: Mmiri na-___', a: ['ezo'] }, { p: 'cold: ___', a: ['oyi'] }, { p: 'dry season: ___', a: ['ọkọchị', 'okochi'] }] });

const so = topics('so', 14,
  { cat: 'health', title: 'Madax xanuun: health', can: ['Say madax xanuun baa i haya', 'Say qandho ayaan qabaa', 'Ask for dawo or a dhakhtar'],
    words: [['madax', 'head'], ['calool', 'stomach; belly'], ['ilig', 'tooth'], ['qandho', 'fever'], ['qufac', 'cough'], ['xanuun', 'pain'], ['dawo', 'medicine'], ['isbitaal', 'hospital']],
    sum: 'madax xanuun baa i haya (I have a headache: “head pain has me”); calool xanuun baa i haya (stomach ache); qandho ayaan qabaa (I have a fever).',
    body: ['**What hurts**: body part + *xanuun baa i haya* (pain has me): *Madax xanuun baa i haya*, *Calool xanuun baa i haya*, *Ilig xanuun baa i haya*.', '**Symptoms**: *Qandho ayaan qabaa* (I have a fever); *qufac* is a cough.', 'Get *dawo* (medicine) from a *dhakhtar* (doctor) or the *isbitaal* (hospital).'],
    ex: [['Madax xanuun baa i haya.', 'I have a headache.'], ['Qandho ayaan qabaa.', 'I have a fever.']],
    drills: [{ p: 'fever: ___', a: ['qandho'] }, { p: 'medicine: ___', a: ['dawo'] }, { p: 'doctor: ___', a: ['dhakhtar'] }] },
  { cat: 'weather', title: 'Roob iyo kulayl: weather', can: ['Say roob baa da’aya, waa kulayl, waa qabow', 'Name the four Somali seasons'],
    words: [['roob', 'rain'], ['dabayl', 'wind'], ['kulayl', 'heat'], ['qabow', 'cold'], ['gu’', 'main rainy season (spring)'], ['xagaa', 'summer dry season'], ['dayr', 'short rainy season (autumn)'], ['jiilaal', 'winter dry season']],
    sum: 'Roob baa da’aya (it’s raining); waa kulayl (it’s hot), waa qabow (it’s cold); seasons: gu’ (main rains), xagaa (summer dry season), dayr (short rains), jiilaal (harsh dry season).',
    body: ['**Weather**: *Waa kulayl* (it’s hot), *waa qabow* (it’s cold), *dabayl baa jirta* (it’s windy).', '*Roob baa da’aya* (it’s raining).', '**Seasons**: *gu’* (main rains, around April–June), *xagaa* (summer dry season), *dayr* (short rains), *jiilaal* (the harsh dry season).'],
    ex: [['Maanta waa kulayl.', 'Today it’s hot.'], ['Roob baa da’aya.', 'It’s raining.']],
    drills: [{ p: 'rain: ___', a: ['roob'] }, { p: 'It’s hot: Waa ___', a: ['kulayl'] }, { p: 'It’s cold: Waa ___', a: ['qabow'] }] });

const ny = topics('ny', 13,
  { cat: 'health', title: 'Ndikudwala: health', can: ['Say ndikudwala, mutu ukundiwawa', 'Say ndili ndi malungo', 'Ask for mankhwala or the chipatala'],
    words: [['mutu', 'head'], ['mimba', 'stomach; belly'], ['dzino', 'tooth'], ['malungo', 'malaria; fever'], ['chifuwa', 'cough; chest'], ['chipatala', 'hospital']],
    sum: 'ndikudwala (I’m ill); mutu ukundiwawa (my head hurts); ndili ndi malungo (I have malaria / a fever); ndikutsokomola (I’m coughing).',
    body: ['**Being ill**: *Ndikudwala* (I’m ill); *Ndili ndi malungo* (I have malaria / a fever).', '**What hurts**: *Mutu ukundiwawa* (my head hurts); coughing: *ndikutsokomola*.', 'Get *mankhwala* (medicine) at the *chipatala* (hospital) from a *dokotala*.'],
    ex: [['Ndikudwala, ndikufuna kupita kuchipatala.', 'I’m ill; I want to go to the hospital.'], ['Ndili ndi malungo.', 'I have malaria.']],
    drills: [{ p: 'medicine: ___', a: ['mankhwala'] }, { p: 'hospital: ___', a: ['chipatala'] }, { p: 'I’m ill: ___', a: ['ndikudwala', 'Ndikudwala'] }] },
  { cat: 'weather', title: 'Nyengo: weather', can: ['Say kukutentha, kukuzizira, kukugwa mvula', 'Name the hot and rainy seasons', 'Ask Nyengo ili bwanji?'],
    words: [['nyengo', 'weather; season'], ['dzuwa', 'sun'], ['mvula', 'rain'], ['mphepo', 'wind'], ['chilimwe', 'hot dry season'], ['dzinja', 'rainy season']],
    sum: 'Nyengo ili bwanji? — Kukutentha (it’s hot), kukuzizira (it’s cold); kukugwa mvula (it’s raining); seasons: chilimwe (hot dry season), dzinja (rainy season).',
    body: ['**Nyengo ili bwanji?** — *Kukutentha* (it’s hot), *kukuzizira* (it’s cold).', '*Kukugwa mvula* (it’s raining: “rain is falling”), *kuli mphepo* (it’s windy).', '**Seasons**: *chilimwe* (hot dry season), *dzinja* (rainy season).'],
    ex: [['Lero kukuzizira.', 'Today it’s cold.'], ['Kukugwa mvula.', 'It’s raining.']],
    drills: [{ p: 'rain: ___', a: ['mvula'] }, { p: 'It’s hot: ___', a: ['kukutentha', 'Kukutentha'] }, { p: 'wind: ___', a: ['mphepo'] }] });

const sn = topics('sn', 13,
  { cat: 'health', title: 'Ndiri kurwara: health', can: ['Say ndiri kurwara', 'Say musoro wangu uri kurwadza', 'Ask for mushonga or a chiremba'],
    words: [['musoro', 'head'], ['dumbu', 'stomach; belly'], ['zino', 'tooth'], ['chikosoro', 'cough'], ['chipatara', 'hospital']],
    sum: 'ndiri kurwara (I’m ill); musoro wangu uri kurwadza (my head hurts); ndine chikosoro (I have a cough).',
    body: ['**Being ill**: *Ndiri kurwara* (I’m ill).', '**What hurts**: *Musoro wangu uri kurwadza* (my head hurts); *ndine chikosoro* (I have a cough).', 'Get *mushonga* (medicine) from a *chiremba* (doctor) at the *chipatara* (hospital).'],
    ex: [['Ndiri kurwara, ndinoda kuenda kuchipatara.', 'I’m ill; I want to go to the hospital.'], ['Musoro wangu uri kurwadza.', 'My head hurts.']],
    drills: [{ p: 'medicine: ___', a: ['mushonga'] }, { p: 'doctor: ___', a: ['chiremba'] }, { p: 'I’m ill: Ndiri ___', a: ['kurwara'] }] },
  { cat: 'weather', title: 'Kunze kwakadii? Weather', can: ['Say kunopisa, kunotonhora, mvura iri kunaya', 'Name zhizha, chando and chirimo', 'Ask Kunze kwakadii?'],
    words: [['zuva', 'sun; day'], ['mhepo', 'wind'], ['zhizha', 'rainy summer season'], ['chando', 'cold; winter'], ['chirimo', 'hot season before the rains']],
    sum: 'Kunze kwakadii? — Kunopisa (it’s hot), kunotonhora (it’s cold); mvura iri kunaya (it’s raining); seasons: zhizha (rainy summer), chando (winter), chirimo (hot season before the rains).',
    body: ['**Kunze kwakadii?** (how is it outside?) — *Kunopisa* (it’s hot), *kunotonhora* (it’s cold).', '*Mvura iri kunaya* (it’s raining), *kune mhepo* (it’s windy).', '**Seasons**: *zhizha* (rainy summer), *chando* (winter), *chirimo* (the hot season before the rains).'],
    ex: [['Nhasi kunotonhora.', 'Today it’s cold.'], ['Mvura iri kunaya.', 'It’s raining.']],
    drills: [{ p: 'rain: ___', a: ['mvura'] }, { p: 'It’s hot: ___', a: ['kunopisa', 'Kunopisa'] }, { p: 'winter: ___', a: ['chando'] }] });

const mg = topics('mg', 14,
  { cat: 'health', title: 'Marary aho: health', can: ['Say marary ny lohako', 'Say marary aho, manavy aho, mikohaka aho', 'Ask for fanafody or a dokotera'],
    words: [['loha', 'head'], ['kibo', 'stomach; belly'], ['nify', 'tooth'], ['tazo', 'fever; malaria'], ['kohaka', 'cough'], ['hopitaly', 'hospital']],
    sum: 'marary ny lohako (my head hurts: “my head is ill”); marary ny kiboko; marary aho (I’m ill); manavy aho (I have a fever); mikohaka aho (I’m coughing).',
    body: ['**What hurts**: *Marary ny* + body part + *-ko* (my): *Marary ny lohako*, *Marary ny kiboko*, *Marary ny nifiko*.', '**Being ill**: *Marary aho* (I’m ill), *Manavy aho* (I have a fever), *Mikohaka aho* (I’m coughing).', 'Asking: *Misy fanafody ve ho an’ny kohaka?*'],
    ex: [['Marary ny lohako ary manavy aho.', 'My head hurts and I have a fever.'], ['Misy fanafody ve ho an’ny kohaka?', 'Is there medicine for a cough?']],
    drills: [{ p: 'I’m ill: ___ aho', a: ['marary', 'Marary'] }, { p: 'medicine: ___', a: ['fanafody'] }, { p: 'doctor: ___', a: ['dokotera'] }] },
  { cat: 'weather', title: 'Ny toetr’andro: weather', can: ['Say mafana, mangatsiaka, avy ny orana', 'Name the two seasons', 'Ask Manao ahoana ny toetr’andro?'],
    words: [['toetr’andro', 'weather'], ['masoandro', 'sun'], ['orana', 'rain'], ['rivotra', 'wind'], ['mafana', 'hot', null, 'adj'], ['mangatsiaka', 'cold', null, 'adj'], ['fahavaratra', 'hot rainy season'], ['ririnina', 'cool dry season']],
    sum: 'Manao ahoana ny toetr’andro? — Mafana (it’s hot), mangatsiaka (it’s cold); avy ny orana (it’s raining: “the rain comes”); seasons: fahavaratra (hot rainy season), ririnina (cool dry season).',
    body: ['**Manao ahoana ny toetr’andro?** — *Mafana* (hot), *mangatsiaka* (cold), *mamirapiratra ny masoandro* (the sun is shining).', '*Avy ny orana* (it’s raining), *mifofofofo ny rivotra* (the wind is blowing).', '**Seasons**: *fahavaratra* (hot rainy season), *ririnina* (cool dry season).'],
    ex: [['Mafana be androany.', 'It’s very hot today.'], ['Avy ny orana.', 'It’s raining.']],
    drills: [{ p: 'It’s cold: ___', a: ['mangatsiaka'] }, { p: 'rain: ___', a: ['orana'] }, { p: 'hot: ___', a: ['mafana'] }] });

const am = topics('am', 14,
  { cat: 'health', title: 'ራሴን ያመኛል: health', can: ['Say ራሴን ያመኛል / ሆዴን ያመኛል', 'Say ትኩሳት አለብኝ, ታምሜአለሁ', 'Ask for መድኃኒት or a ሐኪም'],
    words: [['ራስ', 'head', 'ras'], ['ሆድ', 'stomach; belly', 'hod'], ['ጥርስ', 'tooth', 'tirs'], ['ትኩሳት', 'fever', 'tikusat'], ['ሳል', 'cough', 'sal'], ['ህመም', 'pain; illness', 'himem'], ['ሆስፒታል', 'hospital', 'hospital']],
    sum: 'ራሴን ያመኛል (my head hurts); ሆዴን ያመኛል (my stomach hurts); ትኩሳት አለብኝ (I have a fever); ታምሜአለሁ (I’m ill).',
    body: ['**What hurts**: body part + *-ēn* (my, as object) + *ያመኛል* (it hurts me): *ራሴን ያመኛል*, *ሆዴን ያመኛል*, *ጥርሴን ያመኛል*.', '**Symptoms** with *አለብኝ* (I have, of a problem): *ትኩሳት አለብኝ*, *ሳል አለብኝ*; *ታምሜአለሁ* (I’m ill).', 'Seeing a doctor: *ሐኪም ማየት እፈልጋለሁ* (I want to see a doctor).'],
    ex: [['ራሴን ያመኛል፣ ትኩሳትም አለብኝ።', 'rasen yamenyal, tikusatim allebign. — My head hurts, and I have a fever too.'], ['ሐኪም ማየት እፈልጋለሁ።', 'hakim mayet ifeligalehu. — I want to see a doctor.']],
    drills: [{ p: 'I have a fever: ___ አለብኝ', a: ['ትኩሳት', 'tikusat'] }, { p: 'medicine: ___', a: ['መድኃኒት', 'መድሃኒት', 'medhanit'] }, { p: 'doctor: ___', a: ['ሐኪም', 'ሀኪም', 'hakim'] }] },
  { cat: 'weather', title: 'አየሩ እንዴት ነው? Weather', can: ['Say ሞቃት ነው, ብርድ ነው, ዝናብ እየዘነበ ነው', 'Name ክረምት and በጋ', 'Ask አየሩ እንዴት ነው?'],
    words: [['አየር', 'air; weather', 'ayer'], ['ፀሐይ', 'sun', 'tsehay'], ['ዝናብ', 'rain', 'zinab'], ['ነፋስ', 'wind', 'nefas'], ['ሙቀት', 'heat', 'muqet'], ['ብርድ', 'cold', 'bird'], ['ክረምት', 'main rainy season', 'kiremt'], ['በጋ', 'dry season', 'bega']],
    sum: 'አየሩ እንዴት ነው? — ሞቃት ነው (it’s hot), ብርድ ነው (it’s cold); ዝናብ እየዘነበ ነው (it’s raining); seasons: ክረምት (the main rainy season, roughly June–September), በጋ (dry season).',
    body: ['**አየሩ እንዴት ነው?** — *ሞቃት ነው* (it’s hot), *ብርድ ነው* (it’s cold), *ፀሐይ ወጥቷል* (the sun is out).', '*ዝናብ እየዘነበ ነው* (it’s raining), *ነፋስ ይነፍሳል* (the wind blows).', '**Seasons**: *ክረምት* (the main rainy season, roughly June–September), *በጋ* (dry season).'],
    ex: [['ዛሬ ብርድ ነው።', 'zare bird new. — It’s cold today.'], ['በክረምት ብዙ ዝናብ ይዘንባል።', 'bekiremt bizu zinab yizenbal. — In the rainy season it rains a lot.']],
    drills: [{ p: 'rain: ___', a: ['ዝናብ', 'zinab'] }, { p: 'It’s cold: ___ ነው', a: ['ብርድ', 'bird'] }, { p: 'rainy season: ___', a: ['ክረምት', 'kiremt'] }] });

export const EXT_TOPICS_6 = { zu, xh, yo, ha, ig, so, ny, sn, mg, am };
