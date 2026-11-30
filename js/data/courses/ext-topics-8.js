// Health and weather units for twelve more courses (Maltese, Luxembourgish, Frisian, Latin, Yiddish,
// Tajik, Uyghur, Pashto, Sorani, Kurmanji, Quechua, Bhojpuri).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, that you are ill, and ask for medicine or a doctor.'],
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

const mt = topics('mt', 14,
  { cat: 'health', title: 'Għandi d-deni: health', can: ['Say għandi uġigħ ta’ ras', 'Say għandi d-deni, għandi riħ', 'Ask at the spiżerija'],
    words: [['ras', 'head'], ['żaqq', 'stomach; belly'], ['sinna', 'tooth'], ['deni', 'fever'], ['sogħla', 'cough'], ['riħ', 'a cold; wind'], ['uġigħ', 'pain'], ['spiżerija', 'pharmacy'], ['sptar', 'hospital']],
    sum: 'għandi uġigħ ta’ ras (I have a headache), għandi uġigħ fiż-żaqq (stomach ache); għandi d-deni (I have a fever); għandi riħ (I have a cold); għandi s-sogħla (a cough).',
    body: ['**What hurts**: *Għandi uġigħ ta’ ras* (a headache), *Għandi uġigħ fiż-żaqq* (stomach ache), *Għandi uġigħ fis-snien* (toothache).', '**Symptoms** with *għandi* (I have): *Għandi d-deni, għandi riħ, għandi s-sogħla*.', 'At the *spiżerija* (pharmacy): *Għandek xi ħaġa għas-sogħla?*'],
    ex: [['Għandi uġigħ ta’ ras u għandi d-deni.', 'I have a headache and a fever.'], ['Għandek xi ħaġa għas-sogħla?', 'Do you have something for a cough?']],
    drills: [{ p: 'I have a fever: Għandi d-___', a: ['deni'] }, { p: 'doctor: ___', a: ['tabib'] }, { p: 'pharmacy: ___', a: ['spiżerija', 'spizerija'] }] },
  { cat: 'weather', title: 'Kif inhu t-temp? Weather', can: ['Say jagħmel is-sħana, jagħmel il-kesħa, qed tagħmel ix-xita', 'Name the seasons', 'Ask Kif inhu t-temp?'],
    words: [['temp', 'weather; time'], ['xemx', 'sun'], ['xita', 'rain'], ['sħana', 'heat'], ['kesħa', 'cold'], ['rebbiegħa', 'spring'], ['sajf', 'summer'], ['ħarifa', 'autumn'], ['xitwa', 'winter']],
    sum: 'Kif inhu t-temp? — Jagħmel is-sħana (it’s hot), jagħmel il-kesħa (it’s cold); qed tagħmel ix-xita (it’s raining); hemm ir-riħ (it’s windy); seasons: fir-rebbiegħa, fis-sajf, fil-ħarifa, fix-xitwa.',
    body: ['**Kif inhu t-temp?** — *Jagħmel is-sħana* (it’s hot), *jagħmel il-kesħa* (it’s cold), *hemm ix-xemx* (it’s sunny).', '*Qed tagħmel ix-xita* (it’s raining), *hemm ir-riħ* (it’s windy).', '**Seasons**: *fir-rebbiegħa, fis-sajf, fil-ħarifa, fix-xitwa*.'],
    ex: [['Illum qed tagħmel ix-xita.', 'Today it’s raining.'], ['Fis-sajf jagħmel ħafna sħana f’Malta.', 'In summer it’s very hot in Malta.']],
    drills: [{ p: 'rain: ___', a: ['xita'] }, { p: 'summer: ___', a: ['sajf'] }, { p: 'winter: ___', a: ['xitwa'] }] });

const lb = topics('lb', 14,
  { cat: 'health', title: 'Ech hu Kappwéi: health', can: ['Say ech hu Kappwéi / Bauchwéi', 'Say ech hu Féiwer, ech si verkaalt', 'Ask at the Apdikt'],
    words: [['Kapp', 'head'], ['Bauch', 'stomach; belly'], ['Zant', 'tooth'], ['Féiwer', 'fever'], ['Houscht', 'cough'], ['Wéi', 'pain; ache'], ['Medikament', 'medicine'], ['Apdikt', 'pharmacy'], ['Spidol', 'hospital']],
    sum: 'ech hu Kappwéi (I have a headache), Bauchwéi, Zännwéi; ech hu Féiwer (I have a fever); ech si verkaalt (I have a cold); ech hosten (I’m coughing).',
    body: ['**What hurts**: a compound with *-wéi*: *Ech hu Kappwéi, Bauchwéi, Zännwéi*.', '**Symptoms**: *Ech hu Féiwer, ech hosten*; a cold: *Ech si verkaalt*.', 'At the *Apdikt* (pharmacy): *Hutt Dir eppes géint Houscht?*'],
    ex: [['Ech hu Kappwéi an ech hu Féiwer.', 'I have a headache and a fever.'], ['Hutt Dir eppes géint Houscht?', 'Do you have something for a cough?']],
    drills: [{ p: 'I have a headache: Ech hu ___', a: ['Kappwéi', 'kappwéi', 'kappwei'] }, { p: 'I have a fever: Ech hu ___', a: ['Féiwer', 'féiwer', 'feiwer'] }, { p: 'I have a cold: Ech si ___', a: ['verkaalt'] }] },
  { cat: 'weather', title: 'Wéi ass d’Wieder? Weather', can: ['Say et ass waarm, et ass kal, et reent, et schneit', 'Name the seasons', 'Ask Wéi ass d’Wieder?'],
    words: [['Wieder', 'weather'], ['Sonn', 'sun'], ['Reen', 'rain'], ['Schnéi', 'snow'], ['Wand', 'wind'], ['waarm', 'warm', null, 'adj'], ['kal', 'cold', null, 'adj'], ['Fréijoer', 'spring'], ['Summer', 'summer'], ['Hierscht', 'autumn'], ['Wanter', 'winter']],
    sum: 'Wéi ass d’Wieder? — Et ass waarm / kal; et reent (it’s raining), et schneit (it’s snowing); seasons: am Fréijoer, am Summer, am Hierscht, am Wanter.',
    body: ['**Wéi ass d’Wieder?** — *Et ass waarm, et ass kal, d’Sonn schéngt* (the sun is shining).', '*Et reent* (it’s raining), *et schneit* (it’s snowing).', '**Seasons**: *am Fréijoer, am Summer, am Hierscht, am Wanter*.'],
    ex: [['Haut ass et kal an et schneit.', 'Today it’s cold and snowing.'], ['Am Summer ass et waarm.', 'In summer it’s warm.']],
    drills: [{ p: 'It’s raining: Et ___', a: ['reent'] }, { p: 'cold: ___', a: ['kal'] }, { p: 'in winter: am ___', a: ['Wanter', 'wanter'] }] });

const fy = topics('fy', 14,
  { cat: 'health', title: 'Ik ha pineholle: health', can: ['Say ik ha pineholle / myn holle docht sear', 'Say ik ha koarts, ik bin ferkâlden', 'Ask for the dokter'],
    words: [['holle', 'head'], ['búk', 'belly; stomach'], ['tosk', 'tooth'], ['koarts', 'fever'], ['hoast', 'cough'], ['pine', 'pain'], ['medisyn', 'medicine'], ['sikehûs', 'hospital']],
    sum: 'ik ha pineholle (I have a headache); myn holle docht sear (my head hurts); ik ha koarts (I have a fever); ik bin ferkâlden (I have a cold).',
    body: ['**What hurts**: *Ik ha pineholle* (a headache), *Ik ha pine yn myn búk* (stomach ache); or *Myn holle docht sear*.', '**Symptoms**: *Ik ha koarts, ik hoastje*; a cold: *Ik bin ferkâlden*.', 'Go to the *dokter* or the *sikehûs* (hospital).'],
    ex: [['Ik ha pineholle en koarts.', 'I have a headache and a fever.'], ['Myn holle docht sear.', 'My head hurts.']],
    drills: [{ p: 'I have a fever: Ik ha ___', a: ['koarts'] }, { p: 'I have a cold: Ik bin ___', a: ['ferkâlden', 'ferkalden'] }, { p: 'hospital: ___', a: ['sikehûs', 'sikehus'] }] },
  { cat: 'weather', title: 'Hoe is it waar? Weather', can: ['Say it is waarm, it is kâld, it reint, it sniet, it waait', 'Name the seasons', 'Ask Hoe is it waar?'],
    words: [['waar', 'weather'], ['sinne', 'sun'], ['rein', 'rain'], ['snie', 'snow'], ['wyn', 'wind'], ['waarm', 'warm', null, 'adj'], ['kâld', 'cold', null, 'adj'], ['maitiid', 'spring'], ['simmer', 'summer'], ['hjerst', 'autumn'], ['winter', 'winter']],
    sum: 'Hoe is it waar? — It is waarm / kâld; it reint (it’s raining), it sniet (it’s snowing), it waait (it’s windy); seasons: yn ’e maitiid, yn ’e simmer, yn ’e hjerst, yn ’e winter.',
    body: ['**Hoe is it waar?** — *It is waarm, it is kâld, de sinne skynt* (the sun is shining).', '*It reint* (it’s raining), *it sniet* (it’s snowing), *it waait* (it’s windy).', '**Seasons**: *yn ’e maitiid, yn ’e simmer, yn ’e hjerst, yn ’e winter*.'],
    ex: [['Hjoed is it kâld en it sniet.', 'Today it’s cold and snowing.'], ['Yn ’e simmer is it lang ljocht.', 'In summer it stays light for a long time.']],
    drills: [{ p: 'It’s raining: It ___', a: ['reint'] }, { p: 'cold: ___', a: ['kâld', 'kald'] }, { p: 'summer: ___', a: ['simmer'] }] });

const lat = topics('lat', 14,
  { cat: 'health', title: 'Caput mihi dolet: health', can: ['Say caput mihi dolet', 'Say febri laboro, aegrotus sum', 'Call a medicus'],
    words: [['caput', 'head'], ['venter', 'belly; stomach'], ['dens', 'tooth'], ['febris', 'fever'], ['tussis', 'cough'], ['dolor', 'pain'], ['medicamentum', 'medicine'], ['aegrotus', 'sick; ill', null, 'adj']],
    sum: 'caput mihi dolet (my head hurts: dative of the person); dentes mihi dolent (plural); febri laboro (I suffer from a fever); aegrotus / aegrota sum (I am ill); tussio (I cough).',
    body: ['**What hurts** is the subject of *dolere*; the person is in the **dative**: *Caput mihi dolet*, *Dentes mihi dolent*.', '**Illness**: *Febri laboro* (I suffer from a fever, ablative), *Aegrotus / aegrota sum* (I am ill), *Tussio* (I cough).', 'Calling for help: *Medicum voca!* (call a doctor!)'],
    ex: [['Caput mihi dolet et febri laboro.', 'My head hurts and I have a fever.'], ['Medicum voca!', 'Call a doctor!']],
    drills: [{ p: 'My head hurts: Caput mihi ___', a: ['dolet'] }, { p: 'My teeth hurt: Dentes mihi ___', a: ['dolent'] }, { p: 'doctor: ___', a: ['medicus'] }] },
  { cat: 'weather', title: 'Pluit et ningit: weather', can: ['Use the impersonal verbs pluit, ningit, tonat', 'Name the seasons with the ablative of time', 'Say calor, frigus'],
    words: [['sol', 'sun'], ['pluvia', 'rain'], ['nix', 'snow'], ['ventus', 'wind'], ['calor', 'heat'], ['frigus', 'cold'], ['ver', 'spring'], ['aestas', 'summer'], ['autumnus', 'autumn'], ['hiems', 'winter']],
    sum: 'Weather verbs are impersonal: pluit (it rains), ningit (it snows), tonat (it thunders); frigus est (it is cold), calor est (it is hot); seasons in the ablative of time: vere, aestate, autumno, hieme.',
    body: ['**Impersonal weather verbs** have no subject: *Pluit* (it’s raining), *ningit* (it’s snowing), *tonat* (it’s thundering).', '**Heat and cold**: *Calor est* (it’s hot), *frigus est* (it’s cold); *ventus flat* (the wind blows).', '**Seasons** in the ablative of time: *vere, aestate, autumno, hieme* (in spring … in winter).'],
    ex: [['Hodie pluit et frigus est.', 'Today it’s raining and it’s cold.'], ['Aestate in Italia calor magnus est.', 'In summer there is great heat in Italy.']],
    drills: [{ p: 'It’s raining: ___', a: ['pluit'] }, { p: 'It’s snowing: ___', a: ['ningit'] }, { p: 'in winter: ___', a: ['hieme'] }] });

const yi = topics('yi', 16,
  { cat: 'health', title: 'מיר טוט וויי דער קאָפּ: health', can: ['Say מיר טוט וויי דער קאָפּ', 'Say איך האָב היץ, איך בין פֿאַרקילט', 'Ask for a דאָקטער'],
    words: [['קאָפּ', 'head', 'kop'], ['בויך', 'belly; stomach', 'boykh'], ['צאָן', 'tooth', 'tson'], ['היץ', 'fever; heat', 'hits'], ['הוסט', 'cough', 'hust'], ['ווייטיק', 'pain', 'veytik'], ['אַפּטייק', 'pharmacy', 'apteyk'], ['שפּיטאָל', 'hospital', 'shpitol']],
    sum: 'מיר טוט וויי דער קאָפּ (my head hurts: “to me does woe the head”); מיר טוט וויי דער בויך; איך האָב היץ (I have a fever); איך בין פֿאַרקילט (I have a cold).',
    body: ['**What hurts** is the subject; the person is in the dative: *מיר טוט וויי דער קאָפּ*, *מיר טוט וויי דער בויך*; plural: *מיר טוען וויי די פֿיס*.', '**Symptoms**: *איך האָב היץ* (I have a fever), *איך הוסט* (I’m coughing); a cold: *איך בין פֿאַרקילט*.', 'At the *אַפּטייק* (pharmacy) or the *שפּיטאָל* (hospital).'],
    ex: [['מיר טוט וויי דער קאָפּ, און איך האָב היץ.', 'mir tut vey der kop, un ikh hob hits. — My head hurts, and I have a fever.'], ['איך בין פֿאַרקילט.', 'ikh bin farkilt. — I have a cold.']],
    drills: [{ p: 'My head hurts: מיר טוט ___ דער קאָפּ', a: ['וויי', 'vey'] }, { p: 'doctor: ___', a: ['דאָקטער', 'dokter'] }, { p: 'I have a cold: איך בין ___', a: ['פֿאַרקילט', 'farkilt'] }] },
  { cat: 'weather', title: 'ווי איז דאָס וועטער? Weather', can: ['Say עס איז וואַרעם, עס איז קאַלט, עס רעגנט, עס שנייט', 'Name the seasons', 'Ask ווי איז דאָס וועטער?'],
    words: [['וועטער', 'weather', 'veter'], ['זון', 'sun', 'zun'], ['רעגן', 'rain', 'regn'], ['שניי', 'snow', 'shney'], ['ווינט', 'wind', 'vint'], ['וואַרעם', 'warm', 'varem', 'adj'], ['קאַלט', 'cold', 'kalt', 'adj'], ['פֿרילינג', 'spring', 'friling'], ['זומער', 'summer', 'zumer'], ['האַרבסט', 'autumn', 'harbst'], ['ווינטער', 'winter', 'vinter']],
    sum: 'ווי איז דאָס וועטער? — עס איז וואַרעם / קאַלט; עס רעגנט (it’s raining), עס שנייט (it’s snowing); seasons: אין פֿרילינג, אין זומער, אין האַרבסט, אין ווינטער.',
    body: ['**ווי איז דאָס וועטער?** — *עס איז וואַרעם, עס איז קאַלט, די זון שײַנט* (the sun is shining).', '*עס רעגנט* (it’s raining), *עס שנייט* (it’s snowing).', '**Seasons**: *אין פֿרילינג, אין זומער, אין האַרבסט, אין ווינטער*.'],
    ex: [['הײַנט איז קאַלט און עס שנייט.', 'haynt iz kalt un es shneyt. — Today it’s cold and snowing.'], ['אין זומער איז וואַרעם.', 'in zumer iz varem. — In summer it’s warm.']],
    drills: [{ p: 'It’s raining: עס ___', a: ['רעגנט', 'regnt'] }, { p: 'cold: ___', a: ['קאַלט', 'kalt'] }, { p: 'winter: ___', a: ['ווינטער', 'vinter'] }] });

const tg = topics('tg', 15,
  { cat: 'health', title: 'Сарам дард мекунад: health', can: ['Say сарам дард мекунад', 'Say таб дорам, шамол хӯрдам', 'Ask where the дорухона is'],
    words: [['сар', 'head', 'sar'], ['шикам', 'belly; stomach', 'shikam'], ['дандон', 'tooth', 'dandon'], ['таб', 'fever', 'tab'], ['сулфа', 'cough', 'sulfa'], ['дард', 'pain', 'dard'], ['дорухона', 'pharmacy', 'dorukhona'], ['беморхона', 'hospital', 'bemorkhona']],
    sum: 'body part + possessive + дард мекунад: сарам дард мекунад (my head hurts), дандонам дард мекунад; таб дорам (I have a fever); шамол хӯрдам (I caught a cold).',
    body: ['**What hurts**: body part + *-ам* (my) + *дард мекунад*: *Сарам дард мекунад*, *Шикамам дард мекунад*, *Дандонам дард мекунад*.', '**Symptoms**: *Таб дорам* (I have a fever), *сулфа мекунам* (I’m coughing); a cold: *Шамол хӯрдам*.', 'Places: *дорухона* (pharmacy), *беморхона* (hospital); *духтур* (doctor).'],
    ex: [['Сарам дард мекунад ва таб дорам.', 'Saram dard mekunad va tab doram. — My head hurts and I have a fever.'], ['Дорухона дар куҷост?', 'Dorukhona dar kujost? — Where is the pharmacy?']],
    drills: [{ p: 'I have a fever: ___ дорам', a: ['таб', 'tab'] }, { p: 'medicine: ___', a: ['дору', 'doru'] }, { p: 'doctor: ___', a: ['духтур', 'dukhtur'] }] },
  { cat: 'weather', title: 'Обу ҳаво чӣ хел аст? Weather', can: ['Say ҳаво гарм аст, ҳаво хунук аст, борон меборад, барф меборад', 'Name the seasons', 'Ask Обу ҳаво чӣ хел аст?'],
    words: [['обу ҳаво', 'weather', 'obu havo'], ['офтоб', 'sun', 'oftob'], ['борон', 'rain', 'boron'], ['барф', 'snow', 'barf'], ['гарм', 'hot; warm', 'garm', 'adj'], ['хунук', 'cold', 'khunuk', 'adj'], ['баҳор', 'spring', 'bahor'], ['тобистон', 'summer', 'tobiston'], ['тирамоҳ', 'autumn', 'tiramoh'], ['зимистон', 'winter', 'zimiston']],
    sum: 'Обу ҳаво чӣ хел аст? — Ҳаво гарм / хунук аст; борон меборад (it’s raining), барф меборад (it’s snowing), шамол мевазад (it’s windy); seasons: баҳор, тобистон, тирамоҳ, зимистон.',
    body: ['**Обу ҳаво чӣ хел аст?** — *Ҳаво гарм аст, ҳаво хунук аст, ҳаво офтобӣ аст* (sunny).', '*Борон меборад* (it’s raining), *барф меборад* (it’s snowing), *шамол мевазад* (the wind is blowing).', '**Seasons**: *баҳор, тобистон, тирамоҳ, зимистон*; “in” = *дар*: *дар зимистон*.'],
    ex: [['Имрӯз ҳаво хунук аст ва барф меборад.', 'Imrūz havo khunuk ast va barf meborad. — Today it’s cold and snowing.'], ['Тобистон дар Душанбе ҳаво гарм аст.', 'Tobiston dar Dushanbe havo garm ast. — In summer it’s hot in Dushanbe.']],
    drills: [{ p: 'It’s raining: Борон ___', a: ['меборад', 'meborad'] }, { p: 'cold: ___', a: ['хунук', 'khunuk'] }, { p: 'winter: ___', a: ['зимистон', 'zimiston'] }] });

const ug = topics('ug', 14,
  { cat: 'health', title: 'بېشىم ئاغرىۋاتىدۇ: health', can: ['Say بېشىم ئاغرىۋاتىدۇ', 'Say قىزىتمام بار, زۇكام بولۇپ قالدىم', 'Ask where the دورىخانا is'],
    words: [['باش', 'head', 'bash'], ['قورساق', 'belly; stomach', 'qorsaq'], ['چىش', 'tooth', 'chish'], ['قىزىتما', 'fever', 'qizitma'], ['يۆتەل', 'cough', 'yötel'], ['ئاغرىق', 'pain', 'aghriq'], ['دورىخانا', 'pharmacy', 'dorixana'], ['دوختۇرخانا', 'hospital', 'doxturxana']],
    sum: 'body part + possessive + ئاغرىۋاتىدۇ: بېشىم ئاغرىۋاتىدۇ (my head hurts), چىشىم ئاغرىۋاتىدۇ; قىزىتمام بار (I have a fever); زۇكام بولۇپ قالدىم (I’ve caught a cold).',
    body: ['**What hurts**: the body part with a possessive ending + *ئاغرىۋاتىدۇ*: *بېشىم ئاغرىۋاتىدۇ*, *قورسىقىم ئاغرىۋاتىدۇ*, *چىشىم ئاغرىۋاتىدۇ*.', '**Symptoms** with *بار*: *قىزىتمام بار* (I have a fever); a cold: *زۇكام بولۇپ قالدىم*.', 'Places: *دورىخانا* (pharmacy), *دوختۇرخانا* (hospital).'],
    ex: [['بېشىم ئاغرىۋاتىدۇ، قىزىتمام بار.', 'béshim aghriwatidu, qizitmam bar. — My head hurts and I have a fever.'], ['دورىخانا نەدە؟', 'dorixana nede? — Where is the pharmacy?']],
    drills: [{ p: 'I have a fever: ___ بار', a: ['قىزىتمام', 'qizitmam'] }, { p: 'medicine: ___', a: ['دورا', 'dora'] }, { p: 'doctor: ___', a: ['دوختۇر', 'doxtur', 'dokhtur'] }] },
  { cat: 'weather', title: 'ھاۋا قانداق؟ Weather', can: ['Say ھاۋا ئىسسىق, ھاۋا سوغۇق, يامغۇر يېغىۋاتىدۇ, قار يېغىۋاتىدۇ', 'Name the seasons', 'Ask ھاۋا قانداق؟'],
    words: [['ھاۋا', 'weather; air', 'hawa'], ['قۇياش', 'sun', 'quyash'], ['يامغۇر', 'rain', 'yamghur'], ['قار', 'snow', 'qar'], ['شامال', 'wind', 'shamal'], ['ئىسسىق', 'hot', 'issiq', 'adj'], ['سوغۇق', 'cold', 'soghuq', 'adj'], ['باھار', 'spring', 'bahar'], ['ياز', 'summer', 'yaz'], ['كۈز', 'autumn', 'küz'], ['قىش', 'winter', 'qish']],
    sum: 'ھاۋا قانداق؟ — ھاۋا ئىسسىق / سوغۇق; يامغۇر يېغىۋاتىدۇ (it’s raining), قار يېغىۋاتىدۇ (it’s snowing); seasons: باھاردا، يازدا، كۈزدە، قىشتا.',
    body: ['**ھاۋا قانداق؟** — *ھاۋا ئىسسىق* (hot), *ھاۋا سوغۇق* (cold), *ھاۋا ئوچۇق* (clear).', '*يامغۇر يېغىۋاتىدۇ* (it’s raining), *قار يېغىۋاتىدۇ* (it’s snowing), *شامال چىقىۋاتىدۇ* (the wind is up).', '**Seasons** in the locative: *باھاردا، يازدا، كۈزدە، قىشتا*.'],
    ex: [['بۈگۈن ھاۋا سوغۇق، قار يېغىۋاتىدۇ.', 'bügün hawa soghuq, qar yéghiwatidu. — Today it’s cold and snowing.'], ['يازدا ئۈرۈمچىدە ھاۋا ئىسسىق.', 'yazda ürümchide hawa issiq. — In summer it’s hot in Ürümqi.']],
    drills: [{ p: 'It’s snowing: قار ___', a: ['يېغىۋاتىدۇ', 'yéghiwatidu', 'yeghiwatidu'] }, { p: 'cold: ___', a: ['سوغۇق', 'soghuq'] }, { p: 'winter: ___', a: ['قىش', 'qish'] }] });

const ps = topics('ps', 14,
  { cat: 'health', title: 'سر مې درد کوي: health', can: ['Say سر مې درد کوي', 'Say تبه لرم, ټوخی لرم', 'Ask where the روغتون is'],
    words: [['سر', 'head', 'sar'], ['ګېډه', 'belly; stomach', 'geḍa'], ['غاښ', 'tooth', 'ğāx̌'], ['تبه', 'fever', 'taba'], ['ټوخی', 'cough', 'ṭuxay'], ['درد', 'pain', 'dard'], ['روغتون', 'hospital', 'roğtun']],
    sum: 'body part + مې + درد کوي: سر مې درد کوي (my head hurts: “head my pain does”); تبه لرم (I have a fever); ټوخی لرم (I have a cough).',
    body: ['**What hurts**: body part + *مې* (my) + *درد کوي*: *سر مې درد کوي*, *ګېډه مې درد کوي*, *غاښ مې درد کوي*.', '**Symptoms** with *لرم* (I have): *تبه لرم* (fever), *ټوخی لرم* (cough).', 'Get *درمل* (medicine) from a *ډاکټر* at the *روغتون* (hospital).'],
    ex: [['سر مې درد کوي او تبه لرم.', 'sar me dard kawi aw taba laram. — My head hurts and I have a fever.'], ['روغتون چېرته دی؟', 'roğtun čērta day? — Where is the hospital?']],
    drills: [{ p: 'I have a fever: ___ لرم', a: ['تبه', 'taba'] }, { p: 'medicine: ___', a: ['درمل', 'darmal'] }, { p: 'hospital: ___', a: ['روغتون', 'roğtun', 'roghtun'] }] },
  { cat: 'weather', title: 'هوا څنګه ده؟ Weather', can: ['Say هوا ګرمه ده, هوا سړه ده, باران اوري, واوره اوري', 'Name the seasons', 'Ask هوا څنګه ده؟'],
    words: [['هوا', 'weather; air', 'hawā'], ['لمر', 'sun', 'lmar'], ['باران', 'rain', 'bārān'], ['واوره', 'snow', 'wāwra'], ['باد', 'wind', 'bād'], ['پسرلی', 'spring', 'psarlay'], ['اوړی', 'summer', 'oṛay'], ['منی', 'autumn', 'manay'], ['ژمی', 'winter', 'žəmay']],
    sum: 'هوا څنګه ده؟ — هوا ګرمه ده (it’s hot), هوا سړه ده (it’s cold); باران اوري (it’s raining), واوره اوري (it’s snowing); seasons: پسرلی، اوړی، منی، ژمی.',
    body: ['**هوا څنګه ده؟** — *هوا ګرمه ده* (hot), *هوا سړه ده* (cold); *هوا* is feminine, so the adjectives take *-ه*.', 'Rain and snow “fall”: *باران اوري*, *واوره اوري*.', '**Seasons**: *پسرلی* (spring), *اوړی* (summer), *منی* (autumn), *ژمی* (winter); “in winter” = *په ژمي کې*.'],
    ex: [['نن هوا سړه ده او واوره اوري.', 'nən hawā saṛa da aw wāwra wari. — Today it’s cold and snowing.'], ['په ژمي کې ډېره واوره اوري.', 'pa žəmi ke ḍēra wāwra wari. — In winter it snows a lot.']],
    drills: [{ p: 'rain: ___', a: ['باران', 'bārān', 'baran'] }, { p: 'snow: ___', a: ['واوره', 'wāwra', 'wawra'] }, { p: 'winter: ___', a: ['ژمی', 'žəmay', 'zhamay', 'zhemay'] }] });

const ckb = topics('ckb', 14,
  { cat: 'health', title: 'سەرم دێشێت: health', can: ['Say سەرم دێشێت', 'Say تام هەیە, هەڵامەتم', 'Ask where the نەخۆشخانە is'],
    words: [['سەر', 'head', 'ser'], ['سک', 'belly; stomach', 'sik'], ['ددان', 'tooth', 'didan'], ['تا', 'fever', 'ta'], ['کۆکە', 'cough', 'koke'], ['ئازار', 'pain', 'azar'], ['نەخۆشخانە', 'hospital', 'nexoşxane']],
    sum: 'body part + possessive + دێشێت: سەرم دێشێت (my head hurts), ددانم دێشێت; تام هەیە (I have a fever); هەڵامەتم (I have a cold).',
    body: ['**What hurts**: body part + *-م* (my) + *دێشێت*: *سەرم دێشێت*, *سکم دێشێت*, *ددانم دێشێت*.', '**Symptoms**: *تام هەیە* (I have a fever), *کۆکەم هەیە* (I have a cough); a cold: *هەڵامەتم*.', 'Get *دەرمان* (medicine) from a *دکتۆر* at the *نەخۆشخانە* (hospital).'],
    ex: [['سەرم دێشێت و تام هەیە.', 'serim dêşêt û tam heye. — My head hurts and I have a fever.'], ['نەخۆشخانە لە کوێیە؟', 'nexoşxane le kwêye? — Where is the hospital?']],
    drills: [{ p: 'My head hurts: سەرم ___', a: ['دێشێت', 'dêşêt', 'deshet'] }, { p: 'medicine: ___', a: ['دەرمان', 'derman'] }, { p: 'hospital: ___', a: ['نەخۆشخانە', 'nexoşxane', 'nexoshxane'] }] },
  { cat: 'weather', title: 'کەش و هەوا چۆنە؟ Weather', can: ['Say گەرمە, ساردە, باران دەبارێت, بەفر دەبارێت', 'Name the seasons', 'Ask کەش و هەوا چۆنە؟'],
    words: [['کەش و هەوا', 'weather', 'keş û hewa'], ['خۆر', 'sun', 'xor'], ['باران', 'rain', 'baran'], ['بەفر', 'snow', 'befr'], ['گەرم', 'hot; warm', 'germ', 'adj'], ['سارد', 'cold', 'sard', 'adj'], ['بەهار', 'spring', 'behar'], ['هاوین', 'summer', 'hawîn'], ['پاییز', 'autumn', 'payîz'], ['زستان', 'winter', 'zistan']],
    sum: 'کەش و هەوا چۆنە؟ — گەرمە (it’s hot), ساردە (it’s cold); باران دەبارێت (it’s raining), بەفر دەبارێت (it’s snowing); seasons: بەهار، هاوین، پاییز، زستان.',
    body: ['**کەش و هەوا چۆنە؟** — *گەرمە* (it’s hot), *ساردە* (it’s cold), *خۆرە* (it’s sunny).', 'Rain and snow “fall”: *باران دەبارێت*, *بەفر دەبارێت*.', '**Seasons**: *بەهار, هاوین, پاییز, زستان*; “in summer” = *لە هاویندا*.'],
    ex: [['ئەمڕۆ ساردە و بەفر دەبارێت.', 'emro sarde û befr debarêt. — Today it’s cold and snowing.'], ['لە هاویندا هەولێر زۆر گەرمە.', 'le hawînda Hewlêr zor germe. — In summer Erbil is very hot.']],
    drills: [{ p: 'It’s raining: باران ___', a: ['دەبارێت', 'debarêt', 'debaret'] }, { p: 'cold: ___', a: ['سارد', 'sard'] }, { p: 'winter: ___', a: ['زستان', 'zistan'] }] });

const kmr = topics('kmr', 14,
  { cat: 'health', title: 'Serê min diêşe: health', can: ['Say serê min diêşe', 'Say taya min heye, ez serma bûme', 'Ask where the nexweşxane is'],
    words: [['ser', 'head'], ['zik', 'belly; stomach'], ['diran', 'tooth'], ['ta', 'fever'], ['kuxik', 'cough'], ['êş', 'pain'], ['nexweşxane', 'hospital']],
    sum: 'body part + ê min + diêşe: serê min diêşe (my head hurts), zikê min diêşe; taya min heye (I have a fever); ez serma bûme (I’ve caught a cold).',
    body: ['**What hurts**: body part + *-ê min* (my) + *diêşe*: *Serê min diêşe*, *Zikê min diêşe*, *Diranê min diêşe*.', '**Symptoms**: *Taya min heye* (I have a fever), *kuxika min heye* (I have a cough); a cold: *Ez serma bûme*.', 'Get *derman* from a *bijîşk* (doctor) at the *nexweşxane* (hospital).'],
    ex: [['Serê min diêşe û taya min heye.', 'My head hurts and I have a fever.'], ['Nexweşxane li ku ye?', 'Where is the hospital?']],
    drills: [{ p: 'My head hurts: Serê min ___', a: ['diêşe', 'dieşe', 'dieshe'] }, { p: 'medicine: ___', a: ['derman'] }, { p: 'doctor: ___', a: ['bijîşk', 'bijisk'] }] },
  { cat: 'weather', title: 'Hewa çawa ye? Weather', can: ['Say germ e, sar e, baran dibare, berf dibare', 'Name the seasons', 'Ask Hewa çawa ye?'],
    words: [['hewa', 'weather; air'], ['baran', 'rain'], ['berf', 'snow'], ['ba', 'wind'], ['germ', 'hot; warm', null, 'adj'], ['sar', 'cold', null, 'adj'], ['bihar', 'spring'], ['havîn', 'summer'], ['payîz', 'autumn'], ['zivistan', 'winter']],
    sum: 'Hewa çawa ye? — Germ e (it’s hot), sar e (it’s cold); baran dibare (it’s raining), berf dibare (it’s snowing); seasons: bihar, havîn, payîz, zivistan.',
    body: ['**Hewa çawa ye?** — *Germ e* (hot), *sar e* (cold), *tav e* (it’s sunny).', 'Rain and snow “fall”: *Baran dibare*, *berf dibare*; *ba tê* (the wind is blowing).', '**Seasons**: *bihar, havîn, payîz, zivistan*; “in summer” = *havînê* or *di havînê de*.'],
    ex: [['Îro sar e û berf dibare.', 'Today it’s cold and snowing.'], ['Havînê li Amedê pir germ e.', 'In summer it’s very hot in Diyarbakır.']],
    drills: [{ p: 'It’s raining: Baran ___', a: ['dibare'] }, { p: 'It’s cold: ___ e', a: ['sar'] }, { p: 'winter: ___', a: ['zivistan'] }] });

const qu = topics('qu', 13,
  { cat: 'health', title: 'Umay nanan: health', can: ['Say umay nanan (my head hurts)', 'Say unqusqa kani (I’m ill)', 'Ask for hampi'],
    words: [['uma', 'head'], ['wiksa', 'belly; stomach'], ['kiru', 'tooth'], ['nanay', 'pain; to hurt'], ['uhu', 'cough'], ['hampiq', 'healer; doctor'], ['unquy', 'illness; to be ill']],
    sum: 'body part + -y (my) + nanan: umay nanan (my head hurts), wiksay nanan (my stomach hurts); unqusqa kani (I’m ill).',
    body: ['**What hurts**: body part + *-y* (my) + *nanan* (it hurts): *Umay nanan*, *Wiksay nanan*, *Kiruy nanan*.', '**Being ill**: *Unqusqa kani* (I’m ill); *uhu* is a cough.', 'Get *hampi* (medicine) from a *hampiq* (healer, doctor).'],
    ex: [['Umay nanan.', 'My head hurts.'], ['Unqusqa kani.', 'I’m ill.']],
    drills: [{ p: 'medicine: ___', a: ['hampi'] }, { p: 'head: ___', a: ['uma'] }, { p: 'My head hurts: Umay ___', a: ['nanan'] }] },
  { cat: 'weather', title: 'Paramushan: weather', can: ['Say paramushan (it’s raining)', 'Say chiri, ruphay, wayra'],
    words: [['para', 'rain'], ['wayra', 'wind; air'], ['inti', 'sun'], ['chiri', 'cold'], ['ruphay', 'heat of the sun; to burn']],
    sum: 'Paramushan (it’s raining); chiri kashan (it’s cold); ruphay (the sun’s heat); wayra (wind).',
    body: ['**Rain**: *para* is rain; *Paramushan* means “it is raining”.', '**Cold and heat**: *Chiri kashan* (it’s cold), *ruphay* (the sun’s heat), *Inti ruphashan* (the sun is burning).', 'In the Andes the year is roughly the rainy season (about November–March) and the dry, cold season.'],
    ex: [['Kunan paramushan.', 'It’s raining today.'], ['Chiri kashan.', 'It’s cold.']],
    drills: [{ p: 'It’s raining: ___', a: ['paramushan'] }, { p: 'cold: ___', a: ['chiri'] }, { p: 'wind: ___', a: ['wayra'] }] });

const bho = topics('bho', 14,
  { cat: 'health', title: 'हमरा बुखार बा: health', can: ['Say हमार माथा दुखाता', 'Say हमरा बुखार बा', 'Ask for दवाई'],
    words: [['माथा', 'head', 'māthā'], ['पेट', 'stomach; belly', 'peṭ'], ['दाँत', 'tooth', 'dā̃t'], ['बुखार', 'fever', 'bukhār'], ['खाँसी', 'cough', 'khā̃sī'], ['सर्दी', 'a cold', 'sardī']],
    sum: 'हमार माथा दुखाता (my head hurts); हमार पेट दुखाता; हमरा बुखार बा (I have a fever); हमरा सर्दी बा (I have a cold).',
    body: ['**What hurts**: *हमार … दुखाता*: *हमार माथा दुखाता*, *हमार पेट दुखाता*.', '**Symptoms** with *हमरा … बा*: *हमरा बुखार बा*, *हमरा सर्दी बा*, *हमरा खाँसी बा*.', 'Ask for *दवाई* (medicine).'],
    ex: [['हमार माथा दुखाता।', 'hamār māthā dukhātā. — My head hurts.'], ['हमरा बुखार बा।', 'hamrā bukhār bā. — I have a fever.']],
    drills: [{ p: 'fever: ___', a: ['बुखार', 'bukhār', 'bukhar'] }, { p: 'medicine: ___', a: ['दवाई', 'davāī', 'davai'] }, { p: 'cough: ___', a: ['खाँसी', 'khā̃sī', 'khansi'] }] },
  { cat: 'weather', title: 'मौसम कइसन बा? Weather', can: ['Say गरमी बा, जाड़ा बा, बरखा होता', 'Ask मौसम कइसन बा?'],
    words: [['मौसम', 'weather; season', 'mausam'], ['बरखा', 'rain; rainy season', 'barkhā'], ['घाम', 'sunshine', 'ghām'], ['गरमी', 'heat; summer', 'garmī'], ['जाड़ा', 'cold; winter', 'jāṛā']],
    sum: 'मौसम कइसन बा? — गरमी बा (it’s hot), जाड़ा बा (it’s cold); बरखा होता (it’s raining).',
    body: ['**मौसम कइसन बा?** — weather nouns with *बा*: *गरमी बा* (it’s hot), *जाड़ा बा* (it’s cold).', '*बरखा होता* (it’s raining); *घाम* is sunshine.', '**Seasons**: *गरमी* (summer), *बरखा* (rains), *जाड़ा* (winter).'],
    ex: [['आज बहुत जाड़ा बा।', 'āj bahut jāṛā bā. — It’s very cold today.'], ['बरखा होता।', 'barkhā hotā. — It’s raining.']],
    drills: [{ p: 'cold (weather): ___', a: ['जाड़ा', 'jāṛā', 'jara', 'jada'] }, { p: 'rain: ___', a: ['बरखा', 'barkhā', 'barkha'] }, { p: 'heat: ___', a: ['गरमी', 'garmī', 'garmi'] }] });

export const EXT_TOPICS_8 = { mt, lb, fy, lat, yi, tg, ug, ps, ckb, kmr, qu, bho };
