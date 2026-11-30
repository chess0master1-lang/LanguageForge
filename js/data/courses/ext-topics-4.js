// Health and weather units for ten Turkic, Caucasian, Basque and Mongolian courses.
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

const az = topics('az', 15,
  { cat: 'health', title: 'Başım ağrıyır: health', can: ['Say başım ağrıyır / dişim ağrıyır', 'Say qızdırmam var, soyuqlamışam', 'Ask at the aptek'],
    words: [['baş', 'head'], ['qarın', 'belly; stomach'], ['diş', 'tooth'], ['qızdırma', 'fever'], ['öskürək', 'cough'], ['zökəm', 'a cold; runny nose'], ['ağrı', 'pain'], ['dərman', 'medicine'], ['aptek', 'pharmacy'], ['həkim', 'doctor']],
    sum: 'body part + possessive + ağrıyır: başım ağrıyır (my head hurts), dişim ağrıyır, qarnım ağrıyır; qızdırmam var (I have a fever); soyuqlamışam (I’ve caught a cold).',
    body: ['**What hurts**: the body part with a possessive ending + *ağrıyır*: *Başım ağrıyır*, *Dişim ağrıyır*, *Qarnım ağrıyır*.', '**Symptoms** with *var*: *Qızdırmam var* (I have a fever), *öskürəyim var* (I have a cough); a cold: *Soyuqlamışam*.', 'At the pharmacy: *Öskürək üçün dərmanınız var?*'],
    ex: [['Başım ağrıyır və qızdırmam var.', 'My head hurts and I have a fever.'], ['Öskürək üçün dərmanınız var?', 'Do you have medicine for a cough?']],
    drills: [{ p: 'My head hurts: Başım ___', a: ['ağrıyır', 'agriyir'] }, { p: 'I have a fever: ___ var', a: ['qızdırmam', 'qizdirmam'] }, { p: 'doctor: ___', a: ['həkim', 'hekim'] }] },
  { cat: 'weather', title: 'Hava necədir? Weather', can: ['Say hava istidir, hava soyuqdur, yağış yağır, qar yağır', 'Name the seasons (yaz = spring, yay = summer)', 'Ask Hava necədir?'],
    words: [['hava', 'weather; air'], ['günəş', 'sun'], ['yağış', 'rain'], ['qar', 'snow'], ['külək', 'wind'], ['isti', 'hot; warm', null, 'adj'], ['soyuq', 'cold', null, 'adj'], ['yaz', 'spring'], ['yay', 'summer'], ['payız', 'autumn'], ['qış', 'winter']],
    sum: 'Hava necədir? — Hava istidir / soyuqdur / günəşlidir; yağış yağır (it’s raining), qar yağır (it’s snowing), külək əsir (it’s windy); seasons: yazda, yayda, payızda, qışda.',
    body: ['**Hava necədir?** — *Hava istidir, hava soyuqdur, hava günəşlidir, hava buludludur* (cloudy).', '*Yağış yağır* (it’s raining), *qar yağır* (it’s snowing), *külək əsir* (it’s windy).', '**Seasons**: *yazda, yayda, payızda, qışda*. Careful: in Azerbaijani *yaz* is spring and *yay* is summer (in Turkish *yaz* is summer).'],
    ex: [['Bu gün hava soyuqdur və qar yağır.', 'Today it’s cold and snowing.'], ['Yayda Bakıda hava çox istidir.', 'In summer it’s very hot in Baku.']],
    drills: [{ p: 'It’s raining: Yağış ___', a: ['yağır', 'yagir'] }, { p: 'summer: ___', a: ['yay'] }, { p: 'spring: ___', a: ['yaz'] }] });

const uz = topics('uz', 15,
  { cat: 'health', title: 'Boshim og\'riyapti: health', can: ['Say boshim og\'riyapti / tishim og\'riyapti', 'Say isitmam bor, shamollab qoldim', 'Ask at the dorixona'],
    words: [['bosh', 'head'], ['qorin', 'belly; stomach'], ['tish', 'tooth'], ['isitma', 'fever'], ['yo\'tal', 'cough'], ['shamollash', 'a cold'], ['og\'riq', 'pain'], ['dori', 'medicine'], ['dorixona', 'pharmacy'], ['shifokor', 'doctor']],
    sum: 'body part + possessive + og\'riyapti: boshim og\'riyapti (my head hurts), tishim og\'riyapti; isitmam bor (I have a fever); shamollab qoldim (I’ve caught a cold).',
    body: ['**What hurts**: the body part with a possessive ending + *og\'riyapti*: *Boshim og\'riyapti*, *Tishim og\'riyapti*, *Qornim og\'riyapti*.', '**Symptoms** with *bor*: *Isitmam bor* (I have a fever), *yo\'talim bor* (I have a cough); a cold: *Shamollab qoldim*.', 'At the pharmacy (*dorixona*): *Yo\'talga qarshi dori bormi?*'],
    ex: [['Boshim og\'riyapti, isitmam ham bor.', 'My head hurts and I also have a fever.'], ['Yo\'talga qarshi dori bormi?', 'Do you have medicine for a cough?']],
    drills: [{ p: 'My head hurts: Boshim ___', a: ['og\'riyapti', 'ogriyapti'] }, { p: 'I have a fever: ___ bor', a: ['isitmam'] }, { p: 'pharmacy: ___', a: ['dorixona'] }] },
  { cat: 'weather', title: 'Havo qanday? Weather', can: ['Say havo issiq, havo sovuq, yomg\'ir yog\'yapti, qor yog\'yapti', 'Name the seasons', 'Ask Havo qanday?'],
    words: [['havo', 'weather; air'], ['quyosh', 'sun'], ['yomg\'ir', 'rain'], ['qor', 'snow'], ['shamol', 'wind'], ['issiq', 'hot; warm', null, 'adj'], ['sovuq', 'cold', null, 'adj'], ['bahor', 'spring'], ['yoz', 'summer'], ['kuz', 'autumn'], ['qish', 'winter']],
    sum: 'Havo qanday? — Havo issiq / sovuq / ochiq (clear); yomg\'ir yog\'yapti (it’s raining), qor yog\'yapti (it’s snowing), shamol esyapti (it’s windy); seasons: bahorda, yozda, kuzda, qishda.',
    body: ['**Havo qanday?** — *Havo issiq, havo sovuq, havo ochiq* (clear), *havo bulutli* (cloudy).', '*Yomg\'ir yog\'yapti* (it’s raining), *qor yog\'yapti* (it’s snowing), *shamol esyapti* (it’s windy).', '**Seasons**: *bahorda, yozda, kuzda, qishda*.'],
    ex: [['Bugun havo sovuq, qor yog\'yapti.', 'Today it’s cold and snowing.'], ['Yozda Toshkentda havo juda issiq.', 'In summer it’s very hot in Tashkent.']],
    drills: [{ p: 'It’s snowing: Qor ___', a: ['yog\'yapti', 'yogyapti'] }, { p: 'cold: ___', a: ['sovuq'] }, { p: 'winter: ___', a: ['qish'] }] });

const kk = topics('kk', 15,
  { cat: 'health', title: 'Басым ауырады: health', can: ['Say басым ауырады / тісім ауырады', 'Say мен ауырып қалдым', 'Ask where the дәріхана is'],
    words: [['бас', 'head', 'bas'], ['іш', 'belly; stomach', 'ish'], ['тіс', 'tooth', 'tis'], ['жөтел', 'cough', 'jötel'], ['тұмау', 'a cold; flu', 'tūmau'], ['ауру', 'illness; pain', 'auru'], ['дәрі', 'medicine', 'däri'], ['дәріхана', 'pharmacy', 'därihana'], ['аурухана', 'hospital', 'auruhana']],
    sum: 'body part + possessive + ауырады: басым ауырады (my head hurts), тісім ауырады, ішім ауырады; right now: басым ауырып тұр; мен ауырып қалдым (I’ve fallen ill).',
    body: ['**What hurts**: the body part with a possessive ending + *ауырады*: *Басым ауырады*, *Тісім ауырады*, *Ішім ауырады*; happening now: *Басым ауырып тұр*.', '**Being ill**: *Мен ауырып қалдым* (I’ve fallen ill); *тұмау* is a cold or flu, *жөтел* a cough.', 'Places: *дәріхана* (pharmacy), *аурухана* (hospital); *дәрігер* (doctor).'],
    ex: [['Басым ауырып тұр.', 'Basym auyryp tūr. — My head is aching.'], ['Дәріхана қайда?', 'Därihana qaida? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: Басым ___', a: ['ауырады', 'auyrady'] }, { p: 'medicine: ___', a: ['дәрі', 'däri', 'dari'] }, { p: 'doctor: ___', a: ['дәрігер', 'däriger', 'dariger'] }] },
  { cat: 'weather', title: 'Ауа райы қандай? Weather', can: ['Say күн жылы, күн суық, жаңбыр жауып тұр, қар жауып тұр', 'Name the seasons', 'Ask Ауа райы қандай?'],
    words: [['ауа райы', 'weather', 'aua raiy'], ['жаңбыр', 'rain', 'jañbyr'], ['қар', 'snow', 'qar'], ['жел', 'wind', 'jel'], ['жылы', 'warm', 'jyly', 'adj'], ['суық', 'cold', 'suyq', 'adj'], ['ыстық', 'hot', 'ystyq', 'adj'], ['көктем', 'spring', 'köktem'], ['жаз', 'summer', 'jaz'], ['күз', 'autumn', 'küz'], ['қыс', 'winter', 'qys']],
    sum: 'Ауа райы қандай? — Күн жылы / суық / ыстық; жаңбыр жауып тұр (it’s raining), қар жауып тұр (it’s snowing), жел соғып тұр (it’s windy); seasons: көктемде, жазда, күзде, қыста.',
    body: ['**Ауа райы қандай?** — weather often uses *күн* (day; sun): *Күн жылы* (it’s warm), *күн суық* (it’s cold), *күн ыстық* (it’s hot).', '*Жаңбыр жауып тұр* (it’s raining), *қар жауып тұр* (it’s snowing), *жел соғып тұр* (it’s windy).', '**Seasons**: *көктемде, жазда, күзде, қыста* (in spring … in winter).'],
    ex: [['Бүгін күн суық, қар жауып тұр.', 'Bügin kün suyq, qar jauyp tūr. — Today it’s cold and snowing.'], ['Жазда Алматыда күн ыстық.', 'Jazda Almatyda kün ystyq. — In summer it’s hot in Almaty.']],
    drills: [{ p: 'It’s snowing: Қар жауып ___', a: ['тұр', 'tūr', 'tur'] }, { p: 'cold: ___', a: ['суық', 'suyq', 'suyk'] }, { p: 'in winter: ___', a: ['қыста', 'qysta', 'kysta'] }] });

const ky = topics('ky', 14,
  { cat: 'health', title: 'Башым ооруп жатат: health', can: ['Say башым ооруп жатат / тишим ооруп жатат', 'Say мен ооруп калдым', 'Ask where the дарыкана is'],
    words: [['баш', 'head', 'bash'], ['ич', 'belly; stomach', 'ich'], ['тиш', 'tooth', 'tish'], ['жөтөл', 'cough', 'jötöl'], ['тумоо', 'a cold', 'tumoo'], ['оору', 'illness; pain', 'ooru'], ['дарыкана', 'pharmacy', 'darykana'], ['оорукана', 'hospital', 'oorukana']],
    sum: 'body part + possessive + ооруп жатат: башым ооруп жатат (my head hurts), тишим ооруп жатат, ичим ооруп жатат; мен ооруп калдым (I’ve fallen ill).',
    body: ['**What hurts**: the body part with a possessive ending + *ооруп жатат*: *Башым ооруп жатат*, *Тишим ооруп жатат*, *Ичим ооруп жатат*.', '**Being ill**: *Мен ооруп калдым* (I’ve fallen ill); *тумоо* is a cold, *жөтөл* a cough.', 'Places: *дарыкана* (pharmacy), *оорукана* (hospital).'],
    ex: [['Башым ооруп жатат.', 'Bashym oorup jatat. — My head hurts.'], ['Дарыкана кайда?', 'Darykana kayda? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: Башым ооруп ___', a: ['жатат', 'jatat'] }, { p: 'medicine: ___', a: ['дары', 'dary', 'dari'] }, { p: 'pharmacy: ___', a: ['дарыкана', 'darykana'] }] },
  { cat: 'weather', title: 'Аба ырайы кандай? Weather', can: ['Say жылуу, суук, жамгыр жаап жатат, кар жаап жатат', 'Name the seasons (жаз = spring, жай = summer)', 'Ask Аба ырайы кандай?'],
    words: [['аба ырайы', 'weather', 'aba yrayy'], ['жамгыр', 'rain', 'jamgyr'], ['кар', 'snow', 'kar'], ['шамал', 'wind', 'shamal'], ['жылуу', 'warm', 'jyluu', 'adj'], ['суук', 'cold', 'suuk', 'adj'], ['ысык', 'hot', 'ysyk', 'adj'], ['жаз', 'spring', 'jaz'], ['жай', 'summer', 'jay'], ['күз', 'autumn', 'küz'], ['кыш', 'winter', 'kysh']],
    sum: 'Аба ырайы кандай? — Жылуу / суук / ысык; жамгыр жаап жатат (it’s raining), кар жаап жатат (it’s snowing), шамал согуп жатат (it’s windy); seasons: жазда, жайда, күздө, кышта.',
    body: ['**Аба ырайы кандай?** — *Жылуу* (warm), *суук* (cold), *ысык* (hot).', '*Жамгыр жаап жатат* (it’s raining), *кар жаап жатат* (it’s snowing), *шамал согуп жатат* (it’s windy).', '**Seasons**: *жазда, жайда, күздө, кышта*. In Kyrgyz *жаз* is spring and *жай* is summer (in Kazakh *жаз* is summer).'],
    ex: [['Бүгүн суук, кар жаап жатат.', 'Bügün suuk, kar jaap jatat. — Today it’s cold and snowing.'], ['Жайда Бишкекте ысык.', 'Jayda Bishkekte ysyk. — In summer it’s hot in Bishkek.']],
    drills: [{ p: 'It’s snowing: Кар жаап ___', a: ['жатат', 'jatat'] }, { p: 'cold: ___', a: ['суук', 'suuk'] }, { p: 'summer: ___', a: ['жай', 'jay', 'jai'] }] });

const tt = topics('tt', 14,
  { cat: 'health', title: 'Башым авырта: health', can: ['Say башым авырта / тешем авырта', 'Name common symptoms', 'Ask where the даруханә is'],
    words: [['баш', 'head', 'baş'], ['теш', 'tooth', 'teş'], ['йөтәл', 'cough', 'yötäl'], ['авыру', 'illness; pain', 'awıru'], ['даруханә', 'pharmacy', 'daruxanä'], ['хастаханә', 'hospital', 'xastaxanä']],
    sum: 'body part + possessive + авырта: башым авырта (my head hurts), тешем авырта; мин авырыйм (I’m ill).',
    body: ['**What hurts**: the body part with a possessive ending + *авырта*: *Башым авырта*, *Тешем авырта*.', '**Being ill**: *Мин авырыйм* (I’m ill); *йөтәл* is a cough.', 'Places: *даруханә* (pharmacy), *хастаханә* (hospital); *табиб* (doctor).'],
    ex: [['Башым авырта.', 'Başım awırta. — My head hurts.'], ['Даруханә кайда?', 'Daruxanä qayda? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: Башым ___', a: ['авырта', 'awırta', 'avyrta', 'awirta'] }, { p: 'medicine: ___', a: ['дару', 'daru'] }, { p: 'pharmacy: ___', a: ['даруханә', 'daruxanä', 'daruxana', 'darukhana'] }] },
  { cat: 'weather', title: 'Һава торышы нинди? Weather', can: ['Say җылы, салкын, яңгыр ява, кар ява', 'Name the seasons', 'Ask Һава торышы нинди?'],
    words: [['һава торышы', 'weather', 'hawa torışı'], ['яңгыр', 'rain', 'yañğır'], ['кар', 'snow', 'qar'], ['җил', 'wind', 'cil'], ['җылы', 'warm', 'cılı', 'adj'], ['салкын', 'cold; cool', 'salqın', 'adj'], ['яз', 'spring', 'yaz'], ['җәй', 'summer', 'cäy'], ['көз', 'autumn', 'köz'], ['кыш', 'winter', 'qış']],
    sum: 'Һава торышы нинди? — Җылы / салкын; яңгыр ява (it’s raining), кар ява (it’s snowing), җил исә (it’s windy); seasons: язын, җәен, көзен, кышын.',
    body: ['**Һава торышы нинди?** — *Җылы* (warm), *салкын* (cold, cool), *эссе* (hot).', '*Яңгыр ява* (it’s raining), *кар ява* (it’s snowing), *җил исә* (the wind is blowing).', '**Seasons** as adverbs: *язын, җәен, көзен, кышын* (in spring … in winter).'],
    ex: [['Бүген салкын, кар ява.', 'Bügen salqın, qar yawa. — Today it’s cold and snowing.'], ['Җәен Казанда җылы.', 'Cäyen Qazanda cılı. — In summer it’s warm in Kazan.']],
    drills: [{ p: 'It’s raining: Яңгыр ___', a: ['ява', 'yawa', 'yava'] }, { p: 'warm: ___', a: ['җылы', 'cılı', 'jyly', 'cili'] }, { p: 'in winter: ___', a: ['кышын', 'qışın', 'kyshyn', 'qisin'] }] });

const tk = topics('tk', 14,
  { cat: 'health', title: 'Başym agyrýar: health', can: ['Say başym agyrýar / dişim agyrýar', 'Name common symptoms', 'Ask where the dermanhana is'],
    words: [['baş', 'head'], ['diş', 'tooth'], ['gyzzyrma', 'fever'], ['agyry', 'pain'], ['dermanhana', 'pharmacy'], ['hassahana', 'hospital']],
    sum: 'body part + possessive + agyrýar: başym agyrýar (my head hurts), dişim agyrýar.',
    body: ['**What hurts**: the body part with a possessive ending + *agyrýar*: *Başym agyrýar*, *Dişim agyrýar*.', '**Symptoms**: *gyzzyrma* (fever), *agyry* (pain).', 'Places: *dermanhana* (pharmacy), *hassahana* (hospital); *lukman* (doctor).'],
    ex: [['Başym agyrýar.', 'My head hurts.'], ['Dermanhana nirede?', 'Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: Başym ___', a: ['agyrýar', 'agyryar'] }, { p: 'medicine: ___', a: ['derman'] }, { p: 'doctor: ___', a: ['lukman'] }] },
  { cat: 'weather', title: 'Howa nähili? Weather', can: ['Say howa yssy, howa sowuk, ýagyş ýagýar, gar ýagýar', 'Name the seasons', 'Ask Howa nähili?'],
    words: [['howa', 'weather; air'], ['ýagyş', 'rain'], ['gar', 'snow'], ['şemal', 'wind'], ['yssy', 'hot', null, 'adj'], ['sowuk', 'cold', null, 'adj'], ['tomus', 'summer'], ['güýz', 'autumn'], ['gyş', 'winter']],
    sum: 'Howa nähili? — Howa yssy / sowuk; ýagyş ýagýar (it’s raining), gar ýagýar (it’s snowing), şemal öwüsýär (it’s windy); seasons: ýazda, tomusda, güýzde, gyşda.',
    body: ['**Howa nähili?** — *Howa yssy* (hot), *howa sowuk* (cold).', '*Ýagyş ýagýar* (it’s raining), *gar ýagýar* (it’s snowing), *şemal öwüsýär* (the wind is blowing).', '**Seasons**: *ýazda, tomusda, güýzde, gyşda* (in spring … in winter).'],
    ex: [['Bu gün howa sowuk, gar ýagýar.', 'Today it’s cold and snowing.'], ['Tomusda Aşgabatda howa örän yssy.', 'In summer it’s very hot in Ashgabat.']],
    drills: [{ p: 'It’s raining: Ýagyş ___', a: ['ýagýar', 'yagyar'] }, { p: 'cold: ___', a: ['sowuk'] }, { p: 'summer: ___', a: ['tomus'] }] });

const ka = topics('ka', 14,
  { cat: 'health', title: 'თავი მტკივა: health', can: ['Say თავი მტკივა / კბილი მტკივა', 'Say სიცხე მაქვს, გაციებული ვარ', 'Ask where the აფთიაქი is'],
    words: [['თავი', 'head', 'tavi'], ['მუცელი', 'belly; stomach', 'mutseli'], ['კბილი', 'tooth', 'k\'bili'], ['სიცხე', 'fever; heat', 'sitskhe'], ['ხველა', 'cough', 'khvela'], ['გაციება', 'a cold', 'gatsieba'], ['ტკივილი', 'pain', 't\'k\'ivili'], ['წამალი', 'medicine', 'ts\'amali'], ['აფთიაქი', 'pharmacy', 'aptiaki'], ['ექიმი', 'doctor', 'ekimi']],
    sum: 'body part + მტკივა (it hurts me): თავი მტკივა (my head hurts), კბილი მტკივა; სიცხე მაქვს (I have a fever); გაციებული ვარ (I have a cold).',
    body: ['**What hurts** is the subject; the person is marked in the verb: *თავი მტკივა* (my head hurts), *მუცელი მტკივა*; *გტკივა?* (does it hurt you?).', '**Symptoms**: *სიცხე მაქვს* (I have a fever), *ხველა მაქვს* (I have a cough); a cold: *გაციებული ვარ*.', 'Places: *აფთიაქი* (pharmacy); *ექიმი* (doctor), *წამალი* (medicine).'],
    ex: [['თავი მტკივა და სიცხე მაქვს.', 'Tavi mt\'k\'iva da sitskhe makvs. — My head hurts and I have a fever.'], ['აფთიაქი სად არის?', 'Aptiaki sad aris? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: თავი ___', a: ['მტკივა', 'mt\'k\'iva', 'mtkiva'] }, { p: 'I have a fever: სიცხე ___', a: ['მაქვს', 'makvs'] }, { p: 'medicine: ___', a: ['წამალი', 'ts\'amali', 'tsamali'] }] },
  { cat: 'weather', title: 'როგორი ამინდია? Weather', can: ['Say ცხელა, ცივა, წვიმს, თოვს, ქარია', 'Name the seasons', 'Ask როგორი ამინდია?'],
    words: [['ამინდი', 'weather', 'amindi'], ['მზე', 'sun', 'mze'], ['წვიმა', 'rain', 'ts\'vima'], ['თოვლი', 'snow', 'tovli'], ['ქარი', 'wind', 'kari'], ['გაზაფხული', 'spring', 'gazapkhuli'], ['ზაფხული', 'summer', 'zapkhuli'], ['შემოდგომა', 'autumn', 'shemodgoma'], ['ზამთარი', 'winter', 'zamtari']],
    sum: 'როგორი ამინდია? — ცხელა (it’s hot), ცივა (it’s cold), თბილა (it’s warm); წვიმს (it’s raining), თოვს (it’s snowing), ქარია (it’s windy); seasons: გაზაფხულზე, ზაფხულში, შემოდგომაზე, ზამთარში.',
    body: ['**როგორი ამინდია?** — one-word answers: *ცხელა* (it’s hot), *ცივა* (it’s cold), *თბილა* (it’s warm).', '*წვიმს* (it’s raining), *თოვს* (it’s snowing), *ქარია* (it’s windy), *მზიანი დღეა* (it’s a sunny day).', '**Seasons**: *გაზაფხულზე, ზაფხულში, შემოდგომაზე, ზამთარში*.'],
    ex: [['დღეს ცივა და თოვს.', 'Dghes tsiva da tovs. — Today it’s cold and snowing.'], ['ზაფხულში თბილისში ცხელა.', 'Zapkhulshi Tbilisshi tskhela. — In summer it’s hot in Tbilisi.']],
    drills: [{ p: 'It’s raining: ___', a: ['წვიმს', 'ts\'vims', 'tsvims'] }, { p: 'It’s cold: ___', a: ['ცივა', 'tsiva'] }, { p: 'in winter: ___', a: ['ზამთარში', 'zamtarshi'] }] });

const hy = topics('hy', 14,
  { cat: 'health', title: 'Գլուխս ցավում է: health', can: ['Say գլուխս ցավում է / ատամս ցավում է', 'Say ջերմություն ունեմ, մրսել եմ', 'Ask for դեղ at the դեղատուն'],
    words: [['գլուխ', 'head', 'glukh'], ['փոր', 'belly; stomach', 'por'], ['ատամ', 'tooth', 'atam'], ['ջերմություն', 'fever; temperature', 'jermutyun'], ['հազ', 'cough', 'haz'], ['ցավ', 'pain', 'tsav'], ['դեղ', 'medicine', 'degh'], ['դեղատուն', 'pharmacy', 'deghatun'], ['բժիշկ', 'doctor', 'bzhishk']],
    sum: 'body part + possessive -ս + ցավում է: գլուխս ցավում է (my head hurts), ատամս ցավում է; ջերմություն ունեմ (I have a fever); մրսել եմ (I’ve caught a cold).',
    body: ['**What hurts**: the body part with *-ս* (my) + *ցավում է*: *Գլուխս ցավում է*, *Ատամս ցավում է*, *Փորս ցավում է*.', '**Symptoms**: *Ջերմություն ունեմ* (I have a fever), *հազում եմ* (I’m coughing); a cold: *Մրսել եմ*.', 'At the pharmacy (*դեղատուն*): *Հազի դեղ ունե՞ք։*'],
    ex: [['Գլուխս ցավում է, և ջերմություն ունեմ։', 'Glukhs tsavum e, yev jermutyun unem. — My head hurts and I have a fever.'], ['Հազի դեղ ունե՞ք։', 'Hazi degh unek? — Do you have cough medicine?']],
    drills: [{ p: 'My head hurts: Գլուխս ___ է', a: ['ցավում', 'tsavum'] }, { p: 'medicine: ___', a: ['դեղ', 'degh'] }, { p: 'doctor: ___', a: ['բժիշկ', 'bzhishk'] }] },
  { cat: 'weather', title: 'Ինչպիսի՞ եղանակ է: weather', can: ['Say տաք է, ցուրտ է, անձրև է գալիս, ձյուն է գալիս', 'Name the seasons', 'Ask Ինչպիսի՞ եղանակ է։'],
    words: [['եղանակ', 'weather', 'yeghanak'], ['արև', 'sun', 'arev'], ['անձրև', 'rain', 'andzrev'], ['ձյուն', 'snow', 'dzyun'], ['քամի', 'wind', 'kami'], ['տաք', 'warm', 'tak', 'adj'], ['ցուրտ', 'cold', 'tsurt', 'adj'], ['գարուն', 'spring', 'garun'], ['ամառ', 'summer', 'amar'], ['աշուն', 'autumn', 'ashun'], ['ձմեռ', 'winter', 'dzmer']],
    sum: 'Ինչպիսի՞ եղանակ է։ — Տաք է / շոգ է (hot) / ցուրտ է; անձրև է գալիս (it’s raining), ձյուն է գալիս (it’s snowing), քամի է (it’s windy); seasons: գարնանը, ամռանը, աշնանը, ձմռանը.',
    body: ['**Ինչպիսի՞ եղանակ է։** — *Տաք է* (warm), *շոգ է* (hot), *ցուրտ է* (cold), *արևոտ է* (sunny).', 'Rain and snow “come”: *Անձրև է գալիս*, *ձյուն է գալիս*; *քամի է* (it’s windy).', '**Seasons**: *գարնանը, ամռանը, աշնանը, ձմռանը* (in spring … in winter).'],
    ex: [['Այսօր ցուրտ է, և ձյուն է գալիս։', 'Aysor tsurt e, yev dzyun e galis. — Today it’s cold and snowing.'], ['Ամռանը Երևանում շատ շոգ է։', 'Amranə Yerevanum shat shog e. — In summer it’s very hot in Yerevan.']],
    drills: [{ p: 'It’s raining: Անձրև է ___', a: ['գալիս', 'galis'] }, { p: 'It’s cold: ___ է', a: ['ցուրտ', 'tsurt'] }, { p: 'winter: ___', a: ['ձմեռ', 'dzmer'] }] });

const eu = topics('eu', 14,
  { cat: 'health', title: 'Buruko mina dut: health', can: ['Say buruko mina dut / burua min dut', 'Say sukarra dut, hotzeria dut', 'Ask at the farmazia'],
    words: [['burua', 'the head'], ['sabela', 'the belly; stomach'], ['hortza', 'the tooth'], ['sukarra', 'fever'], ['eztula', 'cough'], ['hotzeria', 'a cold'], ['mina', 'pain'], ['farmazia', 'pharmacy']],
    sum: 'buruko mina dut (I have a headache), sabeleko mina dut; or burua min dut; sukarra dut (I have a fever), eztula dut, hotzeria dut (I have a cold).',
    body: ['**What hurts**: *-ko mina* + *dut*: *Buruko mina dut* (I have a headache), *Sabeleko mina dut*, *Hortzeko mina dut*; or *Burua min dut*.', '**Symptoms** with *dut* (I have): *Sukarra dut, eztula dut, hotzeria dut*; with two things the verb is plural: *Buruko mina eta sukarra ditut*.', 'At the pharmacy: *Ba al duzu zerbait eztularentzat?*'],
    ex: [['Buruko mina eta sukarra ditut.', 'I have a headache and a fever.'], ['Ba al duzu zerbait eztularentzat?', 'Do you have something for a cough?']],
    drills: [{ p: 'I have a fever: Sukarra ___', a: ['dut'] }, { p: 'I have a headache: Buruko ___ dut', a: ['mina'] }, { p: 'doctor: ___', a: ['medikua', 'medikoa'] }] },
  { cat: 'weather', title: 'Zer eguraldi dago? Weather', can: ['Say bero dago, hotz dago, euria ari du, elurra ari du', 'Name the seasons', 'Ask Zer eguraldi dago?'],
    words: [['eguraldia', 'the weather'], ['eguzkia', 'the sun'], ['euria', 'rain'], ['elurra', 'snow'], ['haizea', 'wind'], ['bero', 'hot', null, 'adj'], ['hotz', 'cold', null, 'adj'], ['udaberria', 'spring'], ['uda', 'summer'], ['udazkena', 'autumn'], ['negua', 'winter']],
    sum: 'Zer eguraldi dago? — Bero dago / hotz dago / eguzkia dago; euria ari du (it’s raining), elurra ari du (it’s snowing), haizea dabil (it’s windy); seasons: udaberrian, udan, udazkenean, neguan.',
    body: ['**Zer eguraldi dago?** — *Bero dago* (it’s hot), *hotz dago* (it’s cold), *eguzkia dago* (it’s sunny), *eguraldi ona dago* (the weather is good).', '*Euria ari du* (it’s raining), *elurra ari du* (it’s snowing), *haizea dabil* (it’s windy).', '**Seasons** in the inessive: *udaberrian, udan, udazkenean, neguan*.'],
    ex: [['Gaur hotz dago eta elurra ari du.', 'Today it’s cold and snowing.'], ['Udan bero egiten du Bilbon.', 'In summer it’s hot in Bilbao.']],
    drills: [{ p: 'It’s raining: Euria ari ___', a: ['du'] }, { p: 'It’s cold: ___ dago', a: ['hotz'] }, { p: 'in winter: ___', a: ['neguan'] }] });

const mn = topics('mn', 14,
  { cat: 'health', title: 'Толгой өвдөж байна: health', can: ['Say толгой өвдөж байна / шүд өвдөж байна', 'Say халуурч байна, ханиад хүрсэн', 'Ask where the эмийн сан is'],
    words: [['толгой', 'head', 'tolgoi'], ['гэдэс', 'belly; stomach', 'gedes'], ['шүд', 'tooth', 'shüd'], ['ханиалга', 'cough', 'khanialga'], ['ханиад', 'a cold', 'khaniad'], ['өвчин', 'illness', 'övchin'], ['эмийн сан', 'pharmacy', 'emiin san'], ['эмнэлэг', 'hospital', 'emneleg']],
    sum: 'body part + өвдөж байна (is hurting): толгой өвдөж байна (my head hurts), шүд өвдөж байна; халуурч байна (I have a fever); ханиад хүрсэн (I’ve caught a cold).',
    body: ['**What hurts**: the body part + *өвдөж байна*: *Толгой өвдөж байна*, *Шүд өвдөж байна*, *Гэдэс өвдөж байна*.', '**Symptoms**: *Халуурч байна* (I have a fever), *ханиалгаж байна* (I’m coughing); a cold: *Ханиад хүрсэн*.', 'Places: *эмийн сан* (pharmacy), *эмнэлэг* (hospital); *эмч* (doctor).'],
    ex: [['Толгой өвдөж байна, бас халуурч байна.', 'Tolgoi övdöj baina, bas khaluurch baina. — My head hurts and I have a fever.'], ['Эмийн сан хаана байна вэ?', 'Emiin san khaana baina ve? — Where is the pharmacy?']],
    drills: [{ p: 'My head hurts: Толгой ___ байна', a: ['өвдөж', 'övdöj', 'ovdoj'] }, { p: 'medicine: ___', a: ['эм', 'em'] }, { p: 'doctor: ___', a: ['эмч', 'emch'] }] },
  { cat: 'weather', title: 'Цаг агаар ямар байна? Weather', can: ['Say дулаан байна, хүйтэн байна, бороо орж байна, цас орж байна', 'Name the seasons', 'Ask Цаг агаар ямар байна?'],
    words: [['цаг агаар', 'weather', 'tsag agaar'], ['бороо', 'rain', 'boroo'], ['цас', 'snow', 'tsas'], ['салхи', 'wind', 'salkhi'], ['дулаан', 'warm', 'dulaan', 'adj'], ['хүйтэн', 'cold', 'khüiten', 'adj'], ['хавар', 'spring', 'khavar'], ['зун', 'summer', 'zun'], ['намар', 'autumn', 'namar'], ['өвөл', 'winter', 'övöl']],
    sum: 'Цаг агаар ямар байна? — Дулаан / хүйтэн / халуун байна; бороо орж байна (it’s raining), цас орж байна (it’s snowing), салхитай байна (it’s windy); seasons: хавар, зун, намар, өвөл.',
    body: ['**Цаг агаар ямар байна?** — *Дулаан байна* (warm), *хүйтэн байна* (cold), *халуун байна* (hot).', 'Rain and snow “enter”: *бороо орж байна*, *цас орж байна*; *салхитай байна* (it’s windy).', '**Seasons** work as time words on their own: *Өвөл хүйтэн* (in winter it’s cold), *зун дулаан*.'],
    ex: [['Өнөөдөр хүйтэн байна, цас орж байна.', 'Önöödör khüiten baina, tsas orj baina. — Today it’s cold and snowing.'], ['Өвөл Улаанбаатарт маш хүйтэн.', 'Övöl Ulaanbaatart mash khüiten. — In winter it’s very cold in Ulaanbaatar.']],
    drills: [{ p: 'It’s snowing: Цас орж ___', a: ['байна', 'baina'] }, { p: 'cold: ___', a: ['хүйтэн', 'khüiten', 'khuiten'] }, { p: 'winter: ___', a: ['өвөл', 'övöl', 'ovol'] }] });

export const EXT_TOPICS_4 = { az, uz, kk, ky, tt, tk, ka, hy, eu, mn };
