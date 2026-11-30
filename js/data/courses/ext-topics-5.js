// Health and weather units for twelve South Asian courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, describe symptoms and ask for medicine.'],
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

const bn = topics('bn', 16,
  { cat: 'health', title: 'আমার জ্বর হয়েছে: health', can: ['Say আমার মাথা ব্যথা করছে', 'Say আমার জ্বর / সর্দি / কাশি হয়েছে', 'Ask for ওষুধ'],
    words: [['মাথা', 'head', 'matha'], ['পেট', 'stomach; belly', 'pet'], ['দাঁত', 'tooth', 'dãt'], ['জ্বর', 'fever', 'jôr'], ['কাশি', 'cough', 'kashi'], ['সর্দি', 'a cold', 'sôrdi'], ['ব্যথা', 'pain', 'bytha'], ['ওষুধ', 'medicine', 'oshudh'], ['ওষুধের দোকান', 'pharmacy', 'oshudher dokan']],
    sum: 'আমার মাথা ব্যথা করছে (my head hurts); আমার পেট ব্যথা করছে; আমার জ্বর হয়েছে (I have a fever); আমার সর্দি / কাশি হয়েছে (I have a cold / cough).',
    body: ['**What hurts**: *আমার … ব্যথা করছে*: *আমার মাথা ব্যথা করছে*, *আমার পেট ব্যথা করছে*, *আমার দাঁত ব্যথা করছে*.', '**Illnesses** with *হয়েছে* (has happened): *আমার জ্বর হয়েছে* (fever), *আমার সর্দি হয়েছে* (a cold), *আমার কাশি হয়েছে* (a cough).', 'At the *ওষুধের দোকান* (pharmacy): *কাশির ওষুধ আছে?*'],
    ex: [['আমার মাথা ব্যথা করছে, আর জ্বরও হয়েছে।', 'amar matha bytha korche, ar jôro hoyeche. — My head hurts, and I have a fever too.'], ['কাশির ওষুধ আছে?', 'kashir oshudh ache? — Do you have cough medicine?']],
    drills: [{ p: 'I have a fever: আমার ___ হয়েছে', a: ['জ্বর', 'jôr', 'jor'] }, { p: 'medicine: ___', a: ['ওষুধ', 'oshudh', 'oshud'] }, { p: 'pain: ___', a: ['ব্যথা', 'bytha', 'byatha', 'betha'] }] },
  { cat: 'weather', title: 'আবহাওয়া কেমন? Weather', can: ['Say খুব গরম, ঠান্ডা, বৃষ্টি হচ্ছে', 'Name Bengal’s seasons', 'Ask আবহাওয়া কেমন?'],
    words: [['আবহাওয়া', 'weather', 'abhaowa'], ['রোদ', 'sunshine', 'rod'], ['বৃষ্টি', 'rain', 'brishti'], ['বাতাস', 'wind; air', 'batash'], ['গরম', 'hot; heat', 'gôrom'], ['ঠান্ডা', 'cold', 'ṭhanḍa'], ['গ্রীষ্ম', 'summer', 'grishmo'], ['বর্ষা', 'rainy season', 'bôrsha'], ['শীত', 'winter; cold', 'shit'], ['বসন্ত', 'spring', 'bôsonto']],
    sum: 'আবহাওয়া কেমন? — খুব গরম / ঠান্ডা; বৃষ্টি হচ্ছে (it’s raining), রোদ উঠেছে (the sun is out); seasons: গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত, বসন্ত.',
    body: ['**আবহাওয়া কেমন?** — *খুব গরম* (very hot), *ঠান্ডা* (cold), *রোদ উঠেছে* (the sun is out).', '*বৃষ্টি হচ্ছে* (it’s raining), *বাতাস বইছে* (the wind is blowing).', '**Seasons**: Bengal traditionally has six — *গ্রীষ্ম* (summer), *বর্ষা* (rains), *শরৎ*, *হেমন্ত* (late autumn), *শীত* (winter), *বসন্ত* (spring).'],
    ex: [['আজ খুব গরম।', 'aj khub gôrom. — It’s very hot today.'], ['বর্ষায় প্রায় প্রতিদিন বৃষ্টি হয়।', 'bôrshay prae protidin brishti hoy. — In the rainy season it rains almost every day.']],
    drills: [{ p: 'It’s raining: বৃষ্টি ___', a: ['হচ্ছে', 'hocche', 'hochhe'] }, { p: 'hot: ___', a: ['গরম', 'gôrom', 'gorom'] }, { p: 'winter: ___', a: ['শীত', 'shit', 'sheet'] }] });

const ta = topics('ta', 15,
  { cat: 'health', title: 'எனக்கு காய்ச்சல்: health', can: ['Say எனக்கு தலைவலி', 'Say எனக்கு காய்ச்சல் / சளி / இருமல்', 'Ask for மருந்து'],
    words: [['தலை', 'head', 'talai'], ['வயிறு', 'stomach; belly', 'vayiṟu'], ['பல்', 'tooth', 'pal'], ['காய்ச்சல்', 'fever', 'kāyccal'], ['இருமல்', 'cough', 'irumal'], ['சளி', 'a cold', 'caḷi'], ['வலி', 'pain', 'vali'], ['மருந்து', 'medicine', 'maruntu'], ['மருத்துவர்', 'doctor', 'maruttuvar']],
    sum: 'எனக்கு + symptom: எனக்கு தலைவலி (I have a headache), எனக்கு காய்ச்சல் (a fever), எனக்கு சளி (a cold); தலை வலிக்கிறது (my head hurts).',
    body: ['**Symptoms** with *எனக்கு* (to me): *எனக்கு தலைவலி* (headache), *எனக்கு வயிற்றுவலி* (stomach ache), *எனக்கு காய்ச்சல்* (fever), *எனக்கு சளி* (a cold).', '**What hurts** as a verb: *தலை வலிக்கிறது* (my head hurts).', 'Asking: *இருமலுக்கு மருந்து இருக்கிறதா?* (is there medicine for a cough?); see a *மருத்துவர்* (doctor).'],
    ex: [['எனக்கு தலைவலி, காய்ச்சலும் இருக்கிறது.', 'eṉakku talaivali, kāyccalum irukkiṟatu. — I have a headache, and a fever too.'], ['இருமலுக்கு மருந்து இருக்கிறதா?', 'irumalukku maruntu irukkiṟatā? — Is there medicine for a cough?']],
    drills: [{ p: 'fever: ___', a: ['காய்ச்சல்', 'kāyccal', 'kaaychal', 'kaychal'] }, { p: 'medicine: ___', a: ['மருந்து', 'maruntu', 'marundhu'] }, { p: 'pain: ___', a: ['வலி', 'vali'] }] },
  { cat: 'weather', title: 'வானிலை எப்படி? Weather', can: ['Say வெயில் அதிகம், குளிராக இருக்கிறது, மழை பெய்கிறது', 'Name the seasons', 'Ask வானிலை எப்படி இருக்கிறது?'],
    words: [['வானிலை', 'weather', 'vāṉilai'], ['வெயில்', 'sunshine; heat', 'veyil'], ['மழை', 'rain', 'maḻai'], ['காற்று', 'wind', 'kāṟṟu'], ['குளிர்', 'cold', 'kuḷir'], ['கோடைக்காலம்', 'summer', 'kōṭaikkālam'], ['மழைக்காலம்', 'rainy season', 'maḻaikkālam'], ['குளிர்காலம்', 'winter', 'kuḷirkālam']],
    sum: 'வானிலை எப்படி இருக்கிறது? — வெயில் அதிகம் (it’s very sunny and hot), குளிராக இருக்கிறது (it’s cold); மழை பெய்கிறது (it’s raining), காற்று அடிக்கிறது (it’s windy).',
    body: ['**வானிலை எப்படி இருக்கிறது?** — *வெயில் அதிகம்* (very sunny and hot), *குளிராக இருக்கிறது* (it’s cold).', '*மழை பெய்கிறது* (it’s raining), *காற்று அடிக்கிறது* (the wind is blowing).', '**Seasons**: *கோடைக்காலம்* (summer), *மழைக்காலம்* (rainy season), *குளிர்காலம்* (winter).'],
    ex: [['இன்று மழை பெய்கிறது.', 'iṉṟu maḻai peykiṟatu. — It’s raining today.'], ['கோடைக்காலத்தில் சென்னையில் வெயில் அதிகம்.', 'kōṭaikkālattil ceṉṉaiyil veyil atikam. — In summer it’s very hot in Chennai.']],
    drills: [{ p: 'rain: ___', a: ['மழை', 'maḻai', 'mazhai', 'malai'] }, { p: 'It’s raining: மழை ___', a: ['பெய்கிறது', 'peykiṟatu', 'peykiradhu', 'peygiradhu'] }, { p: 'cold: ___', a: ['குளிர்', 'kuḷir', 'kulir'] }] });

const te = topics('te', 14,
  { cat: 'health', title: 'నాకు జ్వరం ఉంది: health', can: ['Say నాకు తలనొప్పిగా ఉంది', 'Say నాకు జ్వరం ఉంది, నాకు జలుబు చేసింది', 'Ask for మందు'],
    words: [['తల', 'head', 'tala'], ['కడుపు', 'stomach; belly', 'kaḍupu'], ['పన్ను', 'tooth', 'pannu'], ['జ్వరం', 'fever', 'jvaraṁ'], ['దగ్గు', 'cough', 'daggu'], ['జలుబు', 'a cold', 'jalubu'], ['నొప్పి', 'pain', 'noppi'], ['మందు', 'medicine', 'mandu']],
    sum: 'నాకు + symptom + ఉంది: నాకు తలనొప్పిగా ఉంది (I have a headache), నాకు జ్వరం ఉంది (a fever); నాకు జలుబు చేసింది (I’ve caught a cold).',
    body: ['**Symptoms** with *నాకు … ఉంది* (to me … is): *నాకు తలనొప్పిగా ఉంది*, *నాకు కడుపు నొప్పిగా ఉంది*, *నాకు జ్వరం ఉంది*.', 'A cold “has happened”: *నాకు జలుబు చేసింది*; a cough: *నాకు దగ్గు ఉంది*.', 'Asking: *దగ్గుకి మందు ఉందా?* (is there medicine for a cough?)'],
    ex: [['నాకు తలనొప్పిగా ఉంది, జ్వరం కూడా ఉంది.', 'nāku talanoppigā undi, jvaraṁ kūḍā undi. — I have a headache and a fever too.'], ['దగ్గుకి మందు ఉందా?', 'daggu-ki mandu undā? — Is there medicine for a cough?']],
    drills: [{ p: 'fever: ___', a: ['జ్వరం', 'jvaraṁ', 'jvaram', 'jwaram'] }, { p: 'medicine: ___', a: ['మందు', 'mandu'] }, { p: 'cough: ___', a: ['దగ్గు', 'daggu'] }] },
  { cat: 'weather', title: 'వాతావరణం ఎలా ఉంది? Weather', can: ['Say ఎండగా ఉంది, చలిగా ఉంది, వర్షం పడుతోంది', 'Name the seasons', 'Ask వాతావరణం ఎలా ఉంది?'],
    words: [['వాతావరణం', 'weather', 'vātāvaraṇaṁ'], ['ఎండ', 'sunshine; heat', 'eṇḍa'], ['వర్షం', 'rain', 'varṣaṁ'], ['గాలి', 'wind; air', 'gāli'], ['చలి', 'cold', 'cali'], ['వేసవి', 'summer', 'vēsavi'], ['వర్షాకాలం', 'rainy season', 'varṣākālaṁ'], ['చలికాలం', 'winter', 'calikālaṁ']],
    sum: 'వాతావరణం ఎలా ఉంది? — ఎండగా ఉంది (it’s sunny and hot), చలిగా ఉంది (it’s cold); వర్షం పడుతోంది (it’s raining), గాలి వీస్తోంది (it’s windy).',
    body: ['**వాతావరణం ఎలా ఉంది?** — *ఎండగా ఉంది* (sunny and hot), *చలిగా ఉంది* (cold).', '*వర్షం పడుతోంది* (it’s raining), *గాలి వీస్తోంది* (the wind is blowing).', '**Seasons**: *వేసవి* (summer), *వర్షాకాలం* (rainy season), *చలికాలం* (winter).'],
    ex: [['ఈ రోజు చాలా ఎండగా ఉంది.', 'ī rōju cālā eṇḍagā undi. — It’s very hot and sunny today.'], ['వర్షం పడుతోంది, గొడుగు తీసుకో.', 'varṣaṁ paḍutōndi, goḍugu tīsukō. — It’s raining, take an umbrella.']],
    drills: [{ p: 'rain: ___', a: ['వర్షం', 'varṣaṁ', 'varsham'] }, { p: 'cold: ___', a: ['చలి', 'cali', 'chali'] }, { p: 'summer: ___', a: ['వేసవి', 'vēsavi', 'vesavi'] }] });

const mr = topics('mr', 15,
  { cat: 'health', title: 'मला ताप आला आहे: health', can: ['Say माझे डोके दुखत आहे', 'Say मला ताप आला आहे, मला सर्दी झाली आहे', 'Ask for औषध'],
    words: [['डोके', 'head', 'ḍoke'], ['पोट', 'stomach; belly', 'poṭ'], ['दात', 'tooth', 'dāt'], ['ताप', 'fever', 'tāp'], ['खोकला', 'cough', 'khoklā'], ['सर्दी', 'a cold', 'sardī'], ['औषध', 'medicine', 'auṣadh'], ['दवाखाना', 'clinic', 'davākhānā']],
    sum: 'माझे डोके दुखत आहे (my head hurts); माझे पोट दुखत आहे; मला ताप आला आहे (I have a fever); मला सर्दी झाली आहे (I’ve caught a cold).',
    body: ['**What hurts**: *माझे … दुखत आहे*: *माझे डोके दुखत आहे*, *माझे पोट दुखत आहे*, *माझा दात दुखत आहे*.', '**Symptoms** with *मला*: *मला ताप आला आहे* (a fever “has come” to me), *मला सर्दी झाली आहे* (a cold), *मला खोकला आहे* (a cough).', 'Asking: *खोकल्यासाठी औषध आहे का?*; a clinic is a *दवाखाना*.'],
    ex: [['माझे डोके दुखत आहे आणि मला ताप आला आहे.', 'māze ḍoke dukhat āhe āṇi malā tāp ālā āhe. — My head hurts and I have a fever.'], ['खोकल्यासाठी औषध आहे का?', 'khoklyāsāṭhī auṣadh āhe kā? — Is there medicine for a cough?']],
    drills: [{ p: 'I have a fever: मला ___ आला आहे', a: ['ताप', 'tāp', 'taap', 'tap'] }, { p: 'medicine: ___', a: ['औषध', 'auṣadh', 'aushadh'] }, { p: 'cough: ___', a: ['खोकला', 'khoklā', 'khokla'] }] },
  { cat: 'weather', title: 'हवामान कसे आहे? Weather', can: ['Say खूप ऊन आहे, थंडी आहे, पाऊस पडत आहे', 'Name the seasons', 'Ask हवामान कसे आहे?'],
    words: [['हवामान', 'weather', 'havāmān'], ['ऊन', 'sunshine', 'ūn'], ['पाऊस', 'rain', 'pāūs'], ['वारा', 'wind', 'vārā'], ['थंडी', 'cold', 'thaṇḍī'], ['उन्हाळा', 'summer', 'unhāḷā'], ['पावसाळा', 'monsoon', 'pāvsāḷā'], ['हिवाळा', 'winter', 'hivāḷā']],
    sum: 'हवामान कसे आहे? — खूप ऊन आहे (it’s very sunny), थंडी आहे (it’s cold); पाऊस पडत आहे (it’s raining), वारा सुटला आहे (the wind has picked up); seasons: उन्हाळा, पावसाळा, हिवाळा.',
    body: ['**हवामान कसे आहे?** — *खूप ऊन आहे* (very sunny), *थंडी आहे* (it’s cold), *गरम होत आहे* (it’s getting hot).', '*पाऊस पडत आहे* (it’s raining), *वारा सुटला आहे* (the wind has picked up).', '**Seasons**: *उन्हाळा* (summer), *पावसाळा* (monsoon), *हिवाळा* (winter); “in” = *-त*: *पावसाळ्यात*.'],
    ex: [['आज खूप थंडी आहे.', 'āj khūp thaṇḍī āhe. — It’s very cold today.'], ['पावसाळ्यात मुंबईत खूप पाऊस पडतो.', 'pāvsāḷyāt mumbaīt khūp pāūs paḍto. — In the monsoon it rains a lot in Mumbai.']],
    drills: [{ p: 'rain: ___', a: ['पाऊस', 'pāūs', 'paus', 'paaus'] }, { p: 'cold: ___', a: ['थंडी', 'thaṇḍī', 'thandi'] }, { p: 'winter: ___', a: ['हिवाळा', 'hivāḷā', 'hivala', 'hivaala'] }] });

const gu = topics('gu', 14,
  { cat: 'health', title: 'મને તાવ છે: health', can: ['Say મારું માથું દુખે છે', 'Say મને તાવ છે, મને શરદી થઈ છે', 'Ask for દવા'],
    words: [['માથું', 'head', 'māthuṁ'], ['પેટ', 'stomach; belly', 'peṭ'], ['દાંત', 'tooth', 'dānt'], ['તાવ', 'fever', 'tāv'], ['ઉધરસ', 'cough', 'udharas'], ['શરદી', 'a cold', 'shardī'], ['દુખાવો', 'pain', 'dukhāvo'], ['દવાખાનું', 'clinic', 'davākhānuṁ']],
    sum: 'મારું માથું દુખે છે (my head hurts); મારું પેટ દુખે છે; મને તાવ છે (I have a fever); મને શરદી થઈ છે (I’ve caught a cold).',
    body: ['**What hurts**: *મારું … દુખે છે*: *મારું માથું દુખે છે*, *મારું પેટ દુખે છે*.', '**Symptoms** with *મને*: *મને તાવ છે* (a fever), *મને ઉધરસ છે* (a cough), *મને શરદી થઈ છે* (I’ve caught a cold).', 'Asking: *ઉધરસની દવા છે?*; a clinic is a *દવાખાનું*.'],
    ex: [['મારું માથું દુખે છે અને મને તાવ છે.', 'māruṁ māthuṁ dukhe che ane mane tāv che. — My head hurts and I have a fever.'], ['ઉધરસની દવા છે?', 'udharasnī davā che? — Is there cough medicine?']],
    drills: [{ p: 'I have a fever: મને ___ છે', a: ['તાવ', 'tāv', 'tav', 'taav'] }, { p: 'medicine: ___', a: ['દવા', 'davā', 'dava'] }, { p: 'My head hurts: મારું માથું ___ છે', a: ['દુખે', 'dukhe'] }] },
  { cat: 'weather', title: 'હવામાન કેવું છે? Weather', can: ['Say ગરમી છે, ઠંડી છે, વરસાદ પડે છે', 'Name the seasons', 'Ask હવામાન કેવું છે?'],
    words: [['હવામાન', 'weather', 'havāmān'], ['તડકો', 'sunshine', 'taḍko'], ['વરસાદ', 'rain', 'varsād'], ['પવન', 'wind', 'pavan'], ['ગરમી', 'heat', 'garmī'], ['ઠંડી', 'cold', 'ṭhaṇḍī'], ['ઉનાળો', 'summer', 'unāḷo'], ['ચોમાસું', 'monsoon', 'chomāsuṁ'], ['શિયાળો', 'winter', 'shiyāḷo']],
    sum: 'હવામાન કેવું છે? — ગરમી છે (it’s hot), ઠંડી છે (it’s cold), તડકો છે (it’s sunny); વરસાદ પડે છે (it’s raining); seasons: ઉનાળો, ચોમાસું, શિયાળો.',
    body: ['**હવામાન કેવું છે?** — weather nouns with *છે*: *ગરમી છે*, *ઠંડી છે*, *તડકો છે*.', '*વરસાદ પડે છે* (it’s raining), *પવન છે* (it’s windy).', '**Seasons**: *ઉનાળો* (summer), *ચોમાસું* (monsoon), *શિયાળો* (winter); “in” = *-માં*: *ચોમાસામાં*.'],
    ex: [['આજે બહુ ગરમી છે.', 'āje bahu garmī che. — It’s very hot today.'], ['ચોમાસામાં ખૂબ વરસાદ પડે છે.', 'chomāsāmāṁ khūb varsād paḍe che. — In the monsoon it rains a lot.']],
    drills: [{ p: 'rain: ___', a: ['વરસાદ', 'varsād', 'varsad'] }, { p: 'cold: ___', a: ['ઠંડી', 'ṭhaṇḍī', 'thandi'] }, { p: 'winter: ___', a: ['શિયાળો', 'shiyāḷo', 'shiyalo'] }] });

const pa = topics('pa', 15,
  { cat: 'health', title: 'ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ: health', can: ['Say ਮੇਰੇ ਸਿਰ ਵਿੱਚ ਦਰਦ ਹੈ', 'Say ਮੈਨੂੰ ਬੁਖ਼ਾਰ / ਜ਼ੁਕਾਮ / ਖੰਘ ਹੈ', 'Ask for ਦਵਾਈ'],
    words: [['ਸਿਰ', 'head', 'sir'], ['ਢਿੱਡ', 'stomach; belly', 'ḍhiḍḍ'], ['ਦੰਦ', 'tooth', 'dand'], ['ਬੁਖ਼ਾਰ', 'fever', 'bukhār'], ['ਖੰਘ', 'cough', 'khaṅgh'], ['ਜ਼ੁਕਾਮ', 'a cold', 'zukām'], ['ਦਰਦ', 'pain', 'dard'], ['ਦਵਾਈ', 'medicine', 'davāī']],
    sum: 'ਮੇਰੇ ਸਿਰ ਵਿੱਚ ਦਰਦ ਹੈ (I have a headache: “pain in my head”); ਮੇਰਾ ਸਿਰ ਦੁਖਦਾ ਹੈ (my head hurts); ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ (I have a fever); ਮੈਨੂੰ ਜ਼ੁਕਾਮ ਹੈ (I have a cold).',
    body: ['**What hurts**: *ਮੇਰੇ … ਵਿੱਚ ਦਰਦ ਹੈ*: *ਮੇਰੇ ਸਿਰ ਵਿੱਚ ਦਰਦ ਹੈ*, *ਮੇਰੇ ਢਿੱਡ ਵਿੱਚ ਦਰਦ ਹੈ*; or *ਮੇਰਾ ਸਿਰ ਦੁਖਦਾ ਹੈ*.', '**Symptoms** with *ਮੈਨੂੰ … ਹੈ*: *ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ*, *ਮੈਨੂੰ ਖੰਘ ਹੈ*, *ਮੈਨੂੰ ਜ਼ੁਕਾਮ ਹੈ*.', 'Asking: *ਖੰਘ ਦੀ ਦਵਾਈ ਹੈ?*'],
    ex: [['ਮੇਰੇ ਸਿਰ ਵਿੱਚ ਦਰਦ ਹੈ ਅਤੇ ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ।', 'mere sir vicc dard hai ate mainū̃ bukhār hai. — I have a headache and a fever.'], ['ਖੰਘ ਦੀ ਦਵਾਈ ਹੈ?', 'khaṅgh dī davāī hai? — Is there cough medicine?']],
    drills: [{ p: 'I have a fever: ਮੈਨੂੰ ___ ਹੈ', a: ['ਬੁਖ਼ਾਰ', 'ਬੁਖਾਰ', 'bukhār', 'bukhar'] }, { p: 'medicine: ___', a: ['ਦਵਾਈ', 'davāī', 'davai'] }, { p: 'pain: ___', a: ['ਦਰਦ', 'dard'] }] },
  { cat: 'weather', title: 'ਮੌਸਮ ਕਿਹੋ ਜਿਹਾ ਹੈ? Weather', can: ['Say ਗਰਮੀ ਹੈ, ਠੰਢ ਹੈ, ਮੀਂਹ ਪੈ ਰਿਹਾ ਹੈ', 'Name the seasons', 'Ask ਮੌਸਮ ਕਿਹੋ ਜਿਹਾ ਹੈ?'],
    words: [['ਮੌਸਮ', 'weather; season', 'mausam'], ['ਧੁੱਪ', 'sunshine', 'dhupp'], ['ਮੀਂਹ', 'rain', 'mī̃h'], ['ਹਵਾ', 'wind; air', 'havā'], ['ਗਰਮੀ', 'heat', 'garmī'], ['ਠੰਢ', 'cold', 'ṭhaṇḍh'], ['ਗਰਮੀਆਂ', 'summer', 'garmīā̃'], ['ਸਰਦੀਆਂ', 'winter', 'sardīā̃'], ['ਬਰਸਾਤ', 'rainy season', 'barsāt']],
    sum: 'ਮੌਸਮ ਕਿਹੋ ਜਿਹਾ ਹੈ? — ਗਰਮੀ ਹੈ (it’s hot), ਠੰਢ ਹੈ (it’s cold), ਧੁੱਪ ਹੈ (it’s sunny); ਮੀਂਹ ਪੈ ਰਿਹਾ ਹੈ (it’s raining); seasons: ਗਰਮੀਆਂ, ਸਰਦੀਆਂ, ਬਰਸਾਤ.',
    body: ['**ਮੌਸਮ ਕਿਹੋ ਜਿਹਾ ਹੈ?** — weather nouns with *ਹੈ*: *ਗਰਮੀ ਹੈ*, *ਠੰਢ ਹੈ*, *ਧੁੱਪ ਹੈ*.', '*ਮੀਂਹ ਪੈ ਰਿਹਾ ਹੈ* (it’s raining), *ਹਵਾ ਚੱਲ ਰਹੀ ਹੈ* (the wind is blowing).', '**Seasons**: *ਗਰਮੀਆਂ ਵਿੱਚ* (in summer), *ਸਰਦੀਆਂ ਵਿੱਚ* (in winter), *ਬਰਸਾਤ* (rainy season).'],
    ex: [['ਅੱਜ ਬਹੁਤ ਠੰਢ ਹੈ।', 'ajj bahut ṭhaṇḍh hai. — It’s very cold today.'], ['ਸਰਦੀਆਂ ਵਿੱਚ ਧੁੱਪ ਚੰਗੀ ਲੱਗਦੀ ਹੈ।', 'sardīā̃ vicc dhupp caṅgī laggdī hai. — In winter the sunshine feels nice.']],
    drills: [{ p: 'It’s raining: ਮੀਂਹ ਪੈ ਰਿਹਾ ___', a: ['ਹੈ', 'hai'] }, { p: 'cold: ___', a: ['ਠੰਢ', 'ṭhaṇḍh', 'thand', 'thandh'] }, { p: 'summer: ___', a: ['ਗਰਮੀਆਂ', 'garmīā̃', 'garmian', 'garmiyan'] }] });

const ne = topics('ne', 15,
  { cat: 'health', title: 'मलाई ज्वरो आयो: health', can: ['Say मेरो टाउको दुख्यो', 'Say मलाई ज्वरो आयो, मलाई रुघा लाग्यो', 'Ask for औषधि'],
    words: [['टाउको', 'head', 'ṭāuko'], ['पेट', 'stomach; belly', 'peṭ'], ['दाँत', 'tooth', 'dā̃t'], ['ज्वरो', 'fever', 'jvaro'], ['खोकी', 'cough', 'khokī'], ['रुघा', 'a cold', 'rughā'], ['औषधि', 'medicine', 'auṣadhi'], ['औषधि पसल', 'pharmacy', 'auṣadhi pasal']],
    sum: 'मेरो टाउको दुख्यो (my head hurts); मेरो पेट दुख्यो; मलाई ज्वरो आयो (I have a fever); मलाई रुघा लाग्यो (I’ve caught a cold).',
    body: ['**What hurts**: *मेरो … दुख्यो*: *मेरो टाउको दुख्यो*, *मेरो पेट दुख्यो*.', '**Symptoms** with *मलाई*: *मलाई ज्वरो आयो* (a fever came to me), *मलाई रुघा लाग्यो* (a cold struck me), *मलाई खोकी लाग्यो* (a cough).', 'At the *औषधि पसल* (pharmacy): *खोकीको औषधि छ?*'],
    ex: [['मेरो टाउको दुख्यो र मलाई ज्वरो आयो।', 'mero ṭāuko dukhyo ra malāī jvaro āyo. — My head hurts and I have a fever.'], ['खोकीको औषधि छ?', 'khokīko auṣadhi cha? — Is there cough medicine?']],
    drills: [{ p: 'I have a fever: मलाई ___ आयो', a: ['ज्वरो', 'jvaro', 'jwaro'] }, { p: 'medicine: ___', a: ['औषधि', 'auṣadhi', 'aushadhi'] }, { p: 'cough: ___', a: ['खोकी', 'khokī', 'khoki'] }] },
  { cat: 'weather', title: 'मौसम कस्तो छ? Weather', can: ['Say गर्मी छ, जाडो छ, पानी पर्दैछ, हिउँ पर्दैछ', 'Name the seasons', 'Ask मौसम कस्तो छ?'],
    words: [['मौसम', 'weather; season', 'mausam'], ['घाम', 'sunshine', 'ghām'], ['हिउँ', 'snow', 'hiũ'], ['हावा', 'wind; air', 'hāvā'], ['गर्मी', 'heat', 'garmī'], ['जाडो', 'cold; winter', 'jāḍo'], ['बर्खा', 'rainy season', 'barkhā'], ['हिउँद', 'winter', 'hiũd']],
    sum: 'मौसम कस्तो छ? — गर्मी छ (it’s hot), जाडो छ (it’s cold), घाम लागेको छ (it’s sunny); पानी पर्दैछ (it’s raining: “water is falling”), हिउँ पर्दैछ (it’s snowing).',
    body: ['**मौसम कस्तो छ?** — *गर्मी छ* (hot), *जाडो छ* (cold), *घाम लागेको छ* (the sun is out).', 'Rain is “water falling”: *पानी पर्दैछ*; *हिउँ पर्दैछ* (it’s snowing); *हावा चलिरहेको छ* (the wind is blowing).', '**Seasons**: *बर्खा* (rainy season), *हिउँद* (winter); “in” = *-मा*: *बर्खामा*.'],
    ex: [['आज धेरै जाडो छ।', 'āja dherai jāḍo cha. — It’s very cold today.'], ['बर्खामा धेरै पानी पर्छ।', 'barkhāmā dherai pānī parcha. — In the rainy season it rains a lot.']],
    drills: [{ p: 'It’s cold: ___ छ', a: ['जाडो', 'jāḍo', 'jado', 'jaado'] }, { p: 'snow: ___', a: ['हिउँ', 'hiũ', 'hiu'] }, { p: 'It’s raining: पानी ___', a: ['पर्दैछ', 'pardaicha', 'pardaichha'] }] });

const ml = topics('ml', 14,
  { cat: 'health', title: 'എനിക്ക് പനിയുണ്ട്: health', can: ['Say എനിക്ക് തലവേദനയുണ്ട്', 'Say എനിക്ക് പനിയുണ്ട്, ജലദോഷമുണ്ട്', 'Ask for മരുന്ന്'],
    words: [['തല', 'head', 'tala'], ['വയറ്', 'stomach; belly', 'vayaṟ'], ['പല്ല്', 'tooth', 'pall'], ['പനി', 'fever', 'pani'], ['ചുമ', 'cough', 'cuma'], ['ജലദോഷം', 'a cold', 'jaladōṣaṁ'], ['വേദന', 'pain', 'vēdana'], ['മരുന്ന്', 'medicine', 'marunn']],
    sum: 'എനിക്ക് + symptom + ഉണ്ട്: എനിക്ക് തലവേദനയുണ്ട് (I have a headache), എനിക്ക് പനിയുണ്ട് (a fever), എനിക്ക് ജലദോഷമുണ്ട് (a cold).',
    body: ['**Symptoms** with *എനിക്ക് … ഉണ്ട്* (to me … there is): *എനിക്ക് തലവേദനയുണ്ട്*, *എനിക്ക് വയറുവേദനയുണ്ട്*, *എനിക്ക് പനിയുണ്ട്*.', 'Two symptoms with *-ഉം … -ഉം*: *തലവേദനയും പനിയും ഉണ്ട്*.', 'Asking: *ചുമയ്ക്കുള്ള മരുന്ന് ഉണ്ടോ?*'],
    ex: [['എനിക്ക് തലവേദനയും പനിയും ഉണ്ട്.', 'enikk talavēdanayuṁ paniyuṁ uṇṭ. — I have a headache and a fever.'], ['ചുമയ്ക്കുള്ള മരുന്ന് ഉണ്ടോ?', 'cumaykkuḷḷa marunn uṇṭō? — Is there medicine for a cough?']],
    drills: [{ p: 'fever: ___', a: ['പനി', 'pani'] }, { p: 'medicine: ___', a: ['മരുന്ന്', 'marunn', 'marunnu'] }, { p: 'pain: ___', a: ['വേദന', 'vēdana', 'vedana'] }] },
  { cat: 'weather', title: 'കാലാവസ്ഥ എങ്ങനെയുണ്ട്? Weather', can: ['Say ചൂടാണ്, തണുപ്പാണ്, മഴ പെയ്യുന്നു', 'Name the seasons', 'Ask കാലാവസ്ഥ എങ്ങനെയുണ്ട്?'],
    words: [['കാലാവസ്ഥ', 'weather', 'kālāvastha'], ['വെയിൽ', 'sunshine', 'veyil'], ['മഴ', 'rain', 'maḻa'], ['കാറ്റ്', 'wind', 'kāṟṟ'], ['ചൂട്', 'heat', 'cūṭ'], ['തണുപ്പ്', 'cold', 'taṇupp'], ['മഴക്കാലം', 'rainy season', 'maḻakkālaṁ'], ['വേനൽക്കാലം', 'summer', 'vēnalkkālaṁ']],
    sum: 'കാലാവസ്ഥ എങ്ങനെയുണ്ട്? — ചൂടാണ് (it’s hot), തണുപ്പാണ് (it’s cold); മഴ പെയ്യുന്നു (it’s raining), കാറ്റ് വീശുന്നു (the wind is blowing).',
    body: ['**കാലാവസ്ഥ എങ്ങനെയുണ്ട്?** — *ചൂടാണ്* (it’s hot), *തണുപ്പാണ്* (it’s cold).', '*മഴ പെയ്യുന്നു* (it’s raining), *കാറ്റ് വീശുന്നു* (the wind is blowing).', '**Seasons**: *വേനൽക്കാലം* (summer), *മഴക്കാലം* (rainy season).'],
    ex: [['ഇന്ന് നല്ല ചൂടാണ്.', 'inn nalla cūṭāṇ. — It’s really hot today.'], ['മഴക്കാലത്ത് കേരളത്തിൽ ധാരാളം മഴ പെയ്യും.', 'maḻakkālatt kēraḷattil dhārāḷaṁ maḻa peyyuṁ. — In the rainy season it rains a lot in Kerala.']],
    drills: [{ p: 'rain: ___', a: ['മഴ', 'maḻa', 'mazha'] }, { p: 'heat: ___', a: ['ചൂട്', 'cūṭ', 'chood', 'choodu'] }, { p: 'cold: ___', a: ['തണുപ്പ്', 'taṇupp', 'thanupp', 'thanuppu'] }] });

const kn = topics('kn', 14,
  { cat: 'health', title: 'ನನಗೆ ಜ್ವರ ಇದೆ: health', can: ['Say ನನಗೆ ತಲೆನೋವು ಇದೆ', 'Say ನನಗೆ ಜ್ವರ ಇದೆ, ನನಗೆ ನೆಗಡಿ ಆಗಿದೆ', 'Ask for ಔಷಧಿ'],
    words: [['ತಲೆ', 'head', 'tale'], ['ಹೊಟ್ಟೆ', 'stomach; belly', 'hoṭṭe'], ['ಹಲ್ಲು', 'tooth', 'hallu'], ['ಜ್ವರ', 'fever', 'jvara'], ['ಕೆಮ್ಮು', 'cough', 'kemmu'], ['ನೆಗಡಿ', 'a cold', 'negaḍi'], ['ನೋವು', 'pain', 'nōvu'], ['ಔಷಧಿ', 'medicine', 'auṣadhi']],
    sum: 'ನನಗೆ + symptom + ಇದೆ: ನನಗೆ ತಲೆನೋವು ಇದೆ (I have a headache), ನನಗೆ ಜ್ವರ ಇದೆ (a fever); ನನಗೆ ನೆಗಡಿ ಆಗಿದೆ (I’ve caught a cold).',
    body: ['**Symptoms** with *ನನಗೆ … ಇದೆ* (to me … there is): *ನನಗೆ ತಲೆನೋವು ಇದೆ*, *ನನಗೆ ಹೊಟ್ಟೆನೋವು ಇದೆ*, *ನನಗೆ ಜ್ವರ ಇದೆ*.', 'A cold “has happened”: *ನನಗೆ ನೆಗಡಿ ಆಗಿದೆ*; a cough: *ನನಗೆ ಕೆಮ್ಮು ಇದೆ*.', 'Asking: *ಕೆಮ್ಮಿಗೆ ಔಷಧಿ ಇದೆಯಾ?*'],
    ex: [['ನನಗೆ ತಲೆನೋವು ಇದೆ, ಜ್ವರ ಕೂಡ ಇದೆ.', 'nanage talenōvu ide, jvara kūḍa ide. — I have a headache and a fever too.'], ['ಕೆಮ್ಮಿಗೆ ಔಷಧಿ ಇದೆಯಾ?', 'kemmige auṣadhi ideyā? — Is there medicine for a cough?']],
    drills: [{ p: 'fever: ___', a: ['ಜ್ವರ', 'jvara', 'jwara'] }, { p: 'pain: ___', a: ['ನೋವು', 'nōvu', 'novu'] }, { p: 'medicine: ___', a: ['ಔಷಧಿ', 'auṣadhi', 'aushadhi'] }] },
  { cat: 'weather', title: 'ಹವಾಮಾನ ಹೇಗಿದೆ? Weather', can: ['Say ಬಿಸಿಲು ಇದೆ, ಚಳಿ ಇದೆ, ಮಳೆ ಬರುತ್ತಿದೆ', 'Name the seasons', 'Ask ಹವಾಮಾನ ಹೇಗಿದೆ?'],
    words: [['ಹವಾಮಾನ', 'weather', 'havāmāna'], ['ಬಿಸಿಲು', 'sunshine; heat', 'bisilu'], ['ಮಳೆ', 'rain', 'maḷe'], ['ಗಾಳಿ', 'wind; air', 'gāḷi'], ['ಚಳಿ', 'cold', 'caḷi'], ['ಬೇಸಿಗೆ', 'summer', 'bēsige'], ['ಮಳೆಗಾಲ', 'rainy season', 'maḷegāla'], ['ಚಳಿಗಾಲ', 'winter', 'caḷigāla']],
    sum: 'ಹವಾಮಾನ ಹೇಗಿದೆ? — ಬಿಸಿಲು ಇದೆ (it’s sunny and hot), ಚಳಿ ಇದೆ (it’s cold); ಮಳೆ ಬರುತ್ತಿದೆ (it’s raining: “rain is coming”).',
    body: ['**ಹವಾಮಾನ ಹೇಗಿದೆ?** — *ಬಿಸಿಲು ಇದೆ* (sunny and hot), *ಚಳಿ ಇದೆ* (cold).', 'Rain “comes”: *ಮಳೆ ಬರುತ್ತಿದೆ* (it’s raining); *ಗಾಳಿ ಬೀಸುತ್ತಿದೆ* (the wind is blowing).', '**Seasons**: *ಬೇಸಿಗೆ* (summer), *ಮಳೆಗಾಲ* (rainy season), *ಚಳಿಗಾಲ* (winter).'],
    ex: [['ಇವತ್ತು ತುಂಬಾ ಬಿಸಿಲು ಇದೆ.', 'ivattu tumbā bisilu ide. — It’s very sunny and hot today.'], ['ಮಳೆ ಬರುತ್ತಿದೆ, ಕೊಡೆ ತೆಗೆದುಕೊಳ್ಳಿ.', 'maḷe baruttide, koḍe tegedukoḷḷi. — It’s raining, take an umbrella.']],
    drills: [{ p: 'rain: ___', a: ['ಮಳೆ', 'maḷe', 'male'] }, { p: 'cold: ___', a: ['ಚಳಿ', 'caḷi', 'chali'] }, { p: 'summer: ___', a: ['ಬೇಸಿಗೆ', 'bēsige', 'besige'] }] });

const si = topics('si', 14,
  { cat: 'health', title: 'මගේ ඔළුව රිදෙනවා: health', can: ['Say මගේ ඔළුව රිදෙනවා', 'Say මට උණ තියෙනවා', 'Ask for බෙහෙත්'],
    words: [['ඔළුව', 'head', 'oḷuva'], ['බඩ', 'stomach; belly', 'baḍa'], ['දත', 'tooth', 'data'], ['උණ', 'fever', 'uṇa'], ['කැස්ස', 'cough', 'kæssa']],
    sum: 'මගේ ඔළුව රිදෙනවා (my head hurts); මගේ බඩ රිදෙනවා (my stomach hurts); මට උණ තියෙනවා (I have a fever); මට කැස්ස තියෙනවා (I have a cough).',
    body: ['**What hurts**: *මගේ … රිදෙනවා*: *මගේ ඔළුව රිදෙනවා*, *මගේ බඩ රිදෙනවා*, *මගේ දත රිදෙනවා*.', '**Symptoms** with *මට … තියෙනවා* (to me … there is): *මට උණ තියෙනවා*, *මට කැස්ස තියෙනවා*.', 'See a *දොස්තර* (doctor) and get *බෙහෙත්* (medicine).'],
    ex: [['මගේ ඔළුව රිදෙනවා.', 'magē oḷuva ridenavā. — My head hurts.'], ['මට උණ තියෙනවා.', 'maṭa uṇa tiyenavā. — I have a fever.']],
    drills: [{ p: 'My head hurts: මගේ ඔළුව ___', a: ['රිදෙනවා', 'ridenavā', 'ridenava'] }, { p: 'medicine: ___', a: ['බෙහෙත්', 'behet'] }, { p: 'fever: ___', a: ['උණ', 'uṇa', 'una'] }] },
  { cat: 'weather', title: 'කාලගුණය කොහොමද? Weather', can: ['Say රස්නෙයි, සීතලයි, වැස්ස වහිනවා', 'Ask කාලගුණය කොහොමද?'],
    words: [['කාලගුණය', 'weather', 'kālaguṇaya'], ['වැස්ස', 'rain', 'væssa'], ['අව්ව', 'sunshine', 'avva'], ['සුළඟ', 'wind', 'suḷaňga'], ['රස්නෙ', 'heat', 'rasne'], ['සීතල', 'cold', 'sītala']],
    sum: 'කාලගුණය කොහොමද? — රස්නෙයි (it’s hot), සීතලයි (it’s cold); වැස්ස වහිනවා (it’s raining).',
    body: ['**කාලගුණය කොහොමද?** — *රස්නෙයි* (it’s hot), *සීතලයි* (it’s cold).', 'Rain “pours”: *වැස්ස වහිනවා* (it’s raining).', 'Sri Lanka’s seasons are the monsoons rather than four seasons.'],
    ex: [['අද හරි රස්නෙයි.', 'ada hari rasnei. — It’s really hot today.'], ['වැස්ස වහිනවා.', 'væssa vahinavā. — It’s raining.']],
    drills: [{ p: 'rain: ___', a: ['වැස්ස', 'væssa', 'wessa', 'vessa'] }, { p: 'cold: ___', a: ['සීතල', 'sītala', 'seethala', 'sitala'] }, { p: 'It’s raining: වැස්ස ___', a: ['වහිනවා', 'vahinavā', 'vahinava'] }] });

const or = topics('or', 14,
  { cat: 'health', title: 'ମୋତେ ଜ୍ୱର ହୋଇଛି: health', can: ['Say ମୋ ମୁଣ୍ଡ ବିନ୍ଧୁଛି', 'Say ମୋତେ ଜ୍ୱର ହୋଇଛି', 'Ask for ଔଷଧ'],
    words: [['ମୁଣ୍ଡ', 'head', 'muṇḍa'], ['ପେଟ', 'stomach; belly', 'peṭa'], ['ଦାନ୍ତ', 'tooth', 'dānta'], ['ଜ୍ୱର', 'fever', 'jwara'], ['କାଶ', 'cough', 'kāsa']],
    sum: 'ମୋ ମୁଣ୍ଡ ବିନ୍ଧୁଛି (my head aches); ମୋ ପେଟ ବିନ୍ଧୁଛି (my stomach aches); ମୋତେ ଜ୍ୱର ହୋଇଛି (I have a fever); ମୋତେ କାଶ ହୋଇଛି (I have a cough).',
    body: ['**What hurts**: *ମୋ … ବିନ୍ଧୁଛି*: *ମୋ ମୁଣ୍ଡ ବିନ୍ଧୁଛି*, *ମୋ ପେଟ ବିନ୍ଧୁଛି*.', '**Illnesses** with *ମୋତେ … ହୋଇଛି* (has happened to me): *ମୋତେ ଜ୍ୱର ହୋଇଛି*, *ମୋତେ କାଶ ହୋଇଛି*.', 'See a *ଡାକ୍ତର* (doctor) and get *ଔଷଧ* (medicine).'],
    ex: [['ମୋ ମୁଣ୍ଡ ବିନ୍ଧୁଛି।', 'mo muṇḍa bindhuchi. — My head aches.'], ['ମୋତେ ଜ୍ୱର ହୋଇଛି।', 'mote jwara hoichi. — I have a fever.']],
    drills: [{ p: 'fever: ___', a: ['ଜ୍ୱର', 'jwara', 'jvara'] }, { p: 'medicine: ___', a: ['ଔଷଧ', 'auṣadha', 'aushadha'] }, { p: 'doctor: ___', a: ['ଡାକ୍ତର', 'ḍāktara', 'daktara', 'daktar'] }] },
  { cat: 'weather', title: 'ପାଣିପାଗ କେମିତି ଅଛି? Weather', can: ['Say ବହୁତ ଗରମ, ଥଣ୍ଡା, ବର୍ଷା ହେଉଛି', 'Name the seasons', 'Ask ପାଣିପାଗ କେମିତି ଅଛି?'],
    words: [['ପାଣିପାଗ', 'weather', 'pāṇipāga'], ['ବର୍ଷା', 'rain', 'barṣā'], ['ପବନ', 'wind', 'pabana'], ['ଖରା', 'sunshine; heat', 'kharā'], ['ଗରମ', 'hot', 'garama', 'adj'], ['ଥଣ୍ଡା', 'cold', 'thaṇḍā', 'adj'], ['ଖରାଦିନ', 'summer', 'kharādina'], ['ବର୍ଷାଦିନ', 'rainy season', 'barṣādina'], ['ଶୀତଦିନ', 'winter', 'śītadina']],
    sum: 'ପାଣିପାଗ କେମିତି ଅଛି? — ବହୁତ ଗରମ (very hot), ଥଣ୍ଡା (cold); ବର୍ଷା ହେଉଛି (it’s raining); seasons: ଖରାଦିନ, ବର୍ଷାଦିନ, ଶୀତଦିନ.',
    body: ['**ପାଣିପାଗ କେମିତି ଅଛି?** — *ବହୁତ ଗରମ* (very hot), *ଥଣ୍ଡା* (cold), *ଖରା* (sunshine, heat).', '*ବର୍ଷା ହେଉଛି* (it’s raining).', '**Seasons**: *ଖରାଦିନ* (summer), *ବର୍ଷାଦିନ* (rainy season), *ଶୀତଦିନ* (winter).'],
    ex: [['ଆଜି ବହୁତ ଗରମ।', 'āji bahuta garama. — It’s very hot today.'], ['ବର୍ଷା ହେଉଛି।', 'barṣā heuchi. — It’s raining.']],
    drills: [{ p: 'rain: ___', a: ['ବର୍ଷା', 'barṣā', 'barsha', 'barsa'] }, { p: 'hot: ___', a: ['ଗରମ', 'garama', 'garam'] }, { p: 'winter: ___', a: ['ଶୀତଦିନ', 'śītadina', 'sitadina', 'shitadina'] }] });

const as = topics('as', 14,
  { cat: 'health', title: 'মোৰ জ্বৰ হৈছে: health', can: ['Say মোৰ মূৰ বিষাইছে', 'Say মোৰ জ্বৰ হৈছে', 'Ask for দৰব'],
    words: [['মূৰ', 'head', 'mur'], ['পেট', 'stomach; belly', 'pet'], ['দাঁত', 'tooth', 'dat'], ['জ্বৰ', 'fever', 'zor'], ['কাহ', 'cough', 'kah']],
    sum: 'মোৰ মূৰ বিষাইছে (my head hurts); মোৰ পেট বিষাইছে (my stomach hurts); মোৰ জ্বৰ হৈছে (I have a fever); মোৰ কাহ হৈছে (I have a cough).',
    body: ['**What hurts**: *মোৰ … বিষাইছে*: *মোৰ মূৰ বিষাইছে*, *মোৰ পেট বিষাইছে*, *মোৰ দাঁত বিষাইছে*.', '**Illnesses** with *হৈছে* (has happened): *মোৰ জ্বৰ হৈছে*, *মোৰ কাহ হৈছে*.', 'See a *ডাক্তৰ* (doctor) and get *দৰব* (medicine).'],
    ex: [['মোৰ মূৰ বিষাইছে।', 'mor mur bixaise. — My head hurts.'], ['মোৰ জ্বৰ হৈছে।', 'mor zor hoise. — I have a fever.']],
    drills: [{ p: 'fever: ___', a: ['জ্বৰ', 'zor', 'jor'] }, { p: 'medicine: ___', a: ['দৰব', 'dorob'] }, { p: 'doctor: ___', a: ['ডাক্তৰ', 'daktor'] }] },
  { cat: 'weather', title: 'বতৰ কেনে? Weather', can: ['Say বৰ গৰম, ঠাণ্ডা, বৰষুণ দিছে', 'Name the seasons', 'Ask বতৰ কেনে?'],
    words: [['বতৰ', 'weather', 'botor'], ['বৰষুণ', 'rain', 'boroxun'], ['বতাহ', 'wind', 'botah'], ['গৰম', 'hot', 'gorom', 'adj'], ['ঠাণ্ডা', 'cold', 'thanda', 'adj'], ['বাৰিষা', 'rainy season', 'barixa'], ['জাৰকাল', 'winter', 'zarkal']],
    sum: 'বতৰ কেনে? — বৰ গৰম (very hot), ঠাণ্ডা (cold); বৰষুণ দিছে (it’s raining); seasons: বাৰিষা (rainy season), জাৰকাল (winter).',
    body: ['**বতৰ কেনে?** — *বৰ গৰম* (very hot), *ঠাণ্ডা* (cold).', '*বৰষুণ দিছে* (it’s raining), *বতাহ বলিছে* (the wind is blowing).', '**Seasons**: *বাৰিষা* (rainy season), *জাৰকাল* (winter).'],
    ex: [['আজি বৰ গৰম।', 'aji bor gorom. — It’s very hot today.'], ['বৰষুণ দিছে।', 'boroxun dise. — It’s raining.']],
    drills: [{ p: 'rain: ___', a: ['বৰষুণ', 'boroxun', 'borosun'] }, { p: 'hot: ___', a: ['গৰম', 'gorom', 'garam'] }, { p: 'cold: ___', a: ['ঠাণ্ডা', 'thanda'] }] });

export const EXT_TOPICS_5 = { bn, ta, te, mr, gu, pa, ne, ml, kn, si, or, as };
