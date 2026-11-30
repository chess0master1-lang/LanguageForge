// Health, weather and clothes units for the larger European courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, describe symptoms and get help at the pharmacy or doctor’s.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
  clothes: ['Wearing, putting on and trying on clothes', 'Name clothes, say what you are wearing and shop for them.'],
};

// spec: { cat, title, can, words: [[t, gloss, tr?, pos?]], sum, body, ex, drills, mistakes? }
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

const de = topics('de', 26,
  { cat: 'health', title: 'Mir tut der Kopf weh: health', can: ['Say mir tut der Kopf weh / ich habe Kopfschmerzen', 'Say ich habe Fieber, ich bin erkältet', 'Ask at the Apotheke'],
    words: [['der Kopf', 'head'], ['der Bauch', 'stomach; belly'], ['der Zahn', 'tooth'], ['das Fieber', 'fever'], ['der Husten', 'cough'], ['die Erkältung', 'a cold'], ['der Schmerz', 'pain'], ['das Medikament', 'medicine'], ['die Apotheke', 'pharmacy'], ['der Arzt', 'doctor (m)']],
    sum: 'Mir tut der Kopf weh (singular), mir tun die Zähne weh (plural); ich habe Kopfschmerzen / Bauchschmerzen; ich habe Fieber; ich bin erkältet.',
    body: ['**What hurts** is the subject of *wehtun*; the person is in the **dative**: *Mir tut der Kopf weh*, *Mir tun die Füße weh*; *Tut dir etwas weh?*', 'Or a compound with *-schmerzen*: *Ich habe Kopfschmerzen, Bauchschmerzen, Zahnschmerzen*.', '**Symptoms**: *Ich habe Fieber, ich habe Husten*; a cold: *Ich bin erkältet*. At the pharmacy: *Haben Sie etwas gegen Kopfschmerzen?*'],
    ex: [['Mir tut der Bauch weh und ich habe Fieber.', 'My stomach hurts and I have a fever.'], ['Haben Sie etwas gegen Husten?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Mir tut der Kopf ___', a: ['weh'] }, { p: 'My feet hurt: Mir ___ die Füße weh', a: ['tun'] }, { p: 'I have a fever: Ich habe ___', a: ['Fieber', 'fieber'] }],
    mistakes: [{ wrong: 'Ich tue der Kopf weh', right: 'Mir tut der Kopf weh', why: 'The body part is the subject; the person who hurts is in the dative (mir).' }] },
  { cat: 'weather', title: 'Wie ist das Wetter? Weather', can: ['Say es ist warm, es ist kalt, es regnet, es schneit, es ist windig', 'Name the seasons', 'Ask Wie ist das Wetter?'],
    words: [['die Sonne', 'sun'], ['der Regen', 'rain'], ['der Schnee', 'snow'], ['der Wind', 'wind'], ['warm', 'warm', null, 'adj'], ['kalt', 'cold', null, 'adj'], ['der Frühling', 'spring'], ['der Sommer', 'summer'], ['der Herbst', 'autumn'], ['der Winter', 'winter']],
    sum: 'Wie ist das Wetter? — Es ist warm / kalt / sonnig / windig; es regnet, es schneit; seasons: im Frühling, im Sommer, im Herbst, im Winter.',
    body: ['**Wie ist das Wetter?** — *Es ist warm, es ist kalt, es ist sonnig, es ist bewölkt* (cloudy), *es ist windig*.', 'Weather verbs take *es*: *Es regnet* (it’s raining), *es schneit* (it’s snowing), *es donnert* (it’s thundering).', '**Seasons**: *im Frühling, im Sommer, im Herbst, im Winter*.'],
    ex: [['Heute ist es kalt und es schneit.', 'Today it’s cold and snowing.'], ['Im Sommer ist es in Wien oft heiß.', 'In summer it’s often hot in Vienna.']],
    drills: [{ p: 'It’s raining: Es ___', a: ['regnet'] }, { p: 'It’s snowing: Es ___', a: ['schneit'] }, { p: 'in winter: im ___', a: ['Winter', 'winter'] }] },
  { cat: 'clothes', title: 'Was ziehst du an? Clothes', can: ['Name everyday clothes', 'Say ich trage / ich ziehe … an', 'Ask Kann ich das anprobieren?'],
    words: [['das Hemd', 'shirt'], ['die Hose', 'trousers'], ['der Rock', 'skirt'], ['das Kleid', 'dress'], ['die Schuhe', 'shoes'], ['die Jacke', 'jacket'], ['der Mantel', 'coat'], ['der Hut', 'hat'], ['die Socken', 'socks'], ['die Größe', 'size']],
    sum: 'tragen (ich trage, du trägst, er trägt) = to wear; anziehen (separable: ich ziehe die Jacke an) = to put on; ausziehen = to take off; anprobieren = to try on.',
    body: ['**tragen** = to wear: *Ich trage eine Jacke*; it changes its vowel: *du trägst, sie trägt*.', '**anziehen / ausziehen** (put on / take off) are separable: *Ich ziehe den Mantel an*; imperative: *Zieh den Mantel an!*', 'In the shop: *Kann ich das anprobieren?* *Welche Größe haben Sie?* *Die Hose ist zu groß / zu klein.*'],
    ex: [['Heute trage ich einen Mantel, weil es kalt ist.', 'Today I’m wearing a coat because it’s cold.'], ['Kann ich die Hose anprobieren?', 'Can I try on the trousers?']],
    drills: [{ p: 'I’m wearing a jacket: Ich ___ eine Jacke', a: ['trage'] }, { p: 'She is wearing a dress: Sie ___ ein Kleid', a: ['trägt', 'tragt', 'traegt'] }, { p: 'Put your coat on: Zieh den Mantel ___!', a: ['an'] }] });

const it = topics('it', 25,
  { cat: 'health', title: 'Mi fa male la testa: health', can: ['Say mi fa male la testa / mi fanno male i denti', 'Say ho la febbre, ho il raffreddore', 'Ask at the farmacia'],
    words: [['la testa', 'head'], ['lo stomaco', 'stomach'], ['il dente', 'tooth'], ['la febbre', 'fever'], ['la tosse', 'cough'], ['il raffreddore', 'a cold'], ['il dolore', 'pain'], ['la medicina', 'medicine'], ['la farmacia', 'pharmacy'], ['il medico', 'doctor']],
    sum: 'mi fa male + singular (mi fa male la testa), mi fanno male + plural (mi fanno male i denti); ho mal di testa; ho la febbre / la tosse / il raffreddore.',
    body: ['**What hurts** is the subject of *fare male*: *Mi fa male la testa*, *Mi fanno male i denti*; *ti fa male? gli / le fa male?*', 'Or *avere mal di*: *Ho mal di testa, mal di pancia, mal di denti*.', '**Symptoms** with *avere*: *ho la febbre, ho la tosse, ho il raffreddore*. At the pharmacy: *Ha qualcosa per il mal di testa?*'],
    ex: [['Ho mal di testa e ho la febbre.', 'I have a headache and a fever.'], ['Ha qualcosa per la tosse?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Mi ___ male la testa', a: ['fa'] }, { p: 'My teeth hurt: Mi ___ male i denti', a: ['fanno'] }, { p: 'I have a fever: Ho la ___', a: ['febbre'] }],
    mistakes: [{ wrong: 'Mi fa male i denti', right: 'Mi fanno male i denti', why: 'The verb agrees with what hurts: i denti is plural → fanno.' }] },
  { cat: 'weather', title: 'Che tempo fa? Weather', can: ['Say fa caldo, fa freddo, piove, nevica, c’è vento', 'Name the seasons', 'Ask Che tempo fa?'],
    words: [['il sole', 'sun'], ['la pioggia', 'rain'], ['la neve', 'snow'], ['il vento', 'wind'], ['freddo', 'cold'], ['la primavera', 'spring'], ['l’estate', 'summer'], ['l’autunno', 'autumn'], ['l’inverno', 'winter']],
    sum: 'Che tempo fa? — Fa caldo / fa freddo / fa bel tempo; c’è il sole, c’è vento; piove (it’s raining), nevica (it’s snowing); seasons: in primavera, in estate, in autunno, in inverno.',
    body: ['**Che tempo fa?** — with *fare*: *Fa caldo, fa freddo, fa bel tempo, fa brutto tempo*.', '*Piove* (it’s raining), *nevica* (it’s snowing), *c’è il sole* (it’s sunny), *c’è vento* (it’s windy), *è nuvoloso* (it’s cloudy).', '**Seasons**: *in primavera, in estate, in autunno, in inverno*.'],
    ex: [['Oggi fa freddo e nevica in montagna.', 'Today it’s cold and it’s snowing in the mountains.'], ['In estate a Roma fa molto caldo.', 'In summer it’s very hot in Rome.']],
    drills: [{ p: 'It’s raining: ___', a: ['piove'] }, { p: 'It’s cold: Fa ___', a: ['freddo'] }, { p: 'It’s snowing: ___', a: ['nevica'] }] });

const pt = topics('pt', 24,
  { cat: 'health', title: 'Estou com dor de cabeça: health', can: ['Say estou com dor de cabeça / dói-me a cabeça', 'Say tenho febre, estou resfriado (BR) / constipado (PT)', 'Ask at the farmácia'],
    words: [['a cabeça', 'head'], ['a barriga', 'belly; stomach'], ['o dente', 'tooth'], ['a febre', 'fever'], ['a tosse', 'cough'], ['a gripe', 'flu'], ['a dor', 'pain'], ['o remédio', 'medicine'], ['a farmácia', 'pharmacy'], ['o médico', 'doctor']],
    sum: 'estou com dor de cabeça (I have a headache); dói-me a cabeça (Portugal) / minha cabeça está doendo (Brazil); tenho febre; estou resfriado (Brazil) / constipado (Portugal).',
    body: ['**What hurts**: *estou com dor de cabeça / de barriga / de dente*; with *doer* the body part is the subject: *Dói-me a cabeça, doem-me os pés* (Portugal), *Minha cabeça está doendo* (Brazil).', '**Symptoms**: *tenho febre, tenho tosse, estou com gripe*; a cold: *estou resfriado/a* (Brazil), *estou constipado/a* (Portugal). In Brazil *constipado* means constipated.', 'At the pharmacy: *Tem alguma coisa para dor de cabeça?*'],
    ex: [['Estou com dor de barriga e tenho febre.', 'I have a stomach ache and a fever.'], ['Tem alguma coisa para a tosse?', 'Do you have something for a cough?']],
    drills: [{ p: 'I have a fever: Tenho ___', a: ['febre'] }, { p: 'I have a headache: Estou com ___ de cabeça', a: ['dor'] }, { p: 'pharmacy: ___', a: ['farmácia', 'farmacia', 'a farmácia'] }] },
  { cat: 'weather', title: 'Como está o tempo? Weather', can: ['Say está calor, está frio, faz sol, chove, neva', 'Name the seasons', 'Ask Como está o tempo?'],
    words: [['o sol', 'sun'], ['a chuva', 'rain'], ['a neve', 'snow'], ['o vento', 'wind'], ['o calor', 'heat'], ['o frio', 'cold'], ['a primavera', 'spring'], ['o verão', 'summer'], ['o outono', 'autumn'], ['o inverno', 'winter']],
    sum: 'Como está o tempo? — Está calor / está frio / faz sol; chove, está chovendo (Brazil) / está a chover (Portugal); neva; seasons: na primavera, no verão, no outono, no inverno.',
    body: ['**Como está o tempo?** — *Está calor, está frio, faz sol, está nublado* (cloudy), *está ventando* (Brazil) / *está vento* (Portugal).', '*Chove* (it rains), *está chovendo* (Brazil) / *está a chover* (Portugal) = it’s raining; *neva* (it snows).', '**Seasons**: *na primavera, no verão, no outono, no inverno*.'],
    ex: [['Hoje está frio e chove muito.', 'Today it’s cold and it’s raining a lot.'], ['No verão faz muito calor no Rio.', 'In summer it’s very hot in Rio.']],
    drills: [{ p: 'It rains: ___', a: ['chove'] }, { p: 'It’s cold: Está ___', a: ['frio'] }, { p: 'in summer: no ___', a: ['verão', 'verao'] }] });

const nl = topics('nl', 20,
  { cat: 'health', title: 'Ik heb hoofdpijn: health', can: ['Say ik heb hoofdpijn / mijn rug doet pijn', 'Say ik heb koorts, ik ben verkouden', 'Ask at the apotheek'],
    words: [['het hoofd', 'head'], ['de buik', 'stomach; belly'], ['de tand', 'tooth'], ['de koorts', 'fever'], ['de hoest', 'cough'], ['de verkoudheid', 'a cold'], ['de pijn', 'pain'], ['het medicijn', 'medicine'], ['de apotheek', 'pharmacy'], ['de dokter', 'doctor']],
    sum: 'ik heb hoofdpijn / buikpijn / kiespijn; mijn … doet pijn (mijn rug doet pijn); ik heb koorts; ik ben verkouden.',
    body: ['**What hurts**: a compound with *-pijn*: *Ik heb hoofdpijn, buikpijn, keelpijn, kiespijn* (toothache); or *Mijn … doet pijn*: *Mijn rug doet pijn*.', '**Symptoms**: *Ik heb koorts, ik hoest*; a cold: *Ik ben verkouden*.', 'At the pharmacy: *Heeft u iets tegen hoofdpijn?*'],
    ex: [['Ik heb buikpijn en koorts.', 'I have a stomach ache and a fever.'], ['Heeft u iets tegen hoest?', 'Do you have something for a cough?']],
    drills: [{ p: 'I have a headache: Ik heb ___', a: ['hoofdpijn'] }, { p: 'My back hurts: Mijn rug doet ___', a: ['pijn'] }, { p: 'I have a cold: Ik ben ___', a: ['verkouden'] }] },
  { cat: 'weather', title: 'Wat voor weer is het? Weather', can: ['Say het is warm, het is koud, het regent, het sneeuwt, het waait', 'Name the seasons', 'Ask Wat voor weer is het?'],
    words: [['de zon', 'sun'], ['de regen', 'rain'], ['de sneeuw', 'snow'], ['de wind', 'wind'], ['warm', 'warm', null, 'adj'], ['koud', 'cold', null, 'adj'], ['de lente', 'spring'], ['de zomer', 'summer'], ['de herfst', 'autumn'], ['de winter', 'winter']],
    sum: 'Wat voor weer is het? — Het is warm / koud / zonnig; het regent, het sneeuwt, het waait (it’s windy); seasons: in de lente, in de zomer, in de herfst, in de winter.',
    body: ['**Wat voor weer is het?** — *Het is warm, het is koud, het is zonnig, het is bewolkt* (cloudy).', '*Het regent* (it’s raining), *het sneeuwt* (it’s snowing), *het waait* (it’s windy).', '**Seasons**: *in de lente, in de zomer, in de herfst, in de winter*.'],
    ex: [['Vandaag is het koud en het sneeuwt.', 'Today it’s cold and snowing.'], ['In de zomer is het lang licht.', 'In summer it stays light for a long time.']],
    drills: [{ p: 'It’s raining: Het ___', a: ['regent'] }, { p: 'It’s windy: Het ___', a: ['waait'] }, { p: 'in autumn: in de ___', a: ['herfst'] }] });

const sv = topics('sv', 17,
  { cat: 'health', title: 'Jag har ont i huvudet: health', can: ['Say jag har ont i huvudet / jag har huvudvärk', 'Say jag har feber, jag är förkyld', 'Ask at the apotek'],
    words: [['huvud', 'head'], ['mage', 'stomach'], ['tand', 'tooth'], ['feber', 'fever'], ['hosta', 'cough'], ['förkylning', 'a cold'], ['smärta', 'pain'], ['medicin', 'medicine'], ['apotek', 'pharmacy'], ['läkare', 'doctor']],
    sum: 'jag har ont i + the body part (jag har ont i huvudet, i magen); jag har huvudvärk / tandvärk; jag har feber; jag är förkyld.',
    body: ['**What hurts**: *Jag har ont i* + the definite body part: *Jag har ont i huvudet, i magen, i halsen*; or *Jag har huvudvärk / tandvärk*.', '**Symptoms**: *Jag har feber, jag hostar*; a cold: *Jag är förkyld*.', 'At the pharmacy: *Har ni något mot huvudvärk?*'],
    ex: [['Jag har ont i magen och har feber.', 'My stomach hurts and I have a fever.'], ['Har ni något mot hosta?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Jag har ___ i huvudet', a: ['ont'] }, { p: 'I have a cold: Jag är ___', a: ['förkyld', 'forkyld'] }, { p: 'I have a fever: Jag har ___', a: ['feber'] }] },
  { cat: 'weather', title: 'Hur är vädret? Weather', can: ['Say det är varmt, det är kallt, det regnar, det snöar, det blåser', 'Name the seasons', 'Ask Hur är vädret?'],
    words: [['väder', 'weather'], ['sol', 'sun'], ['regn', 'rain'], ['snö', 'snow'], ['vind', 'wind'], ['varm', 'warm', null, 'adj'], ['kall', 'cold', null, 'adj'], ['sommar', 'summer'], ['höst', 'autumn'], ['vinter', 'winter']],
    sum: 'Hur är vädret? — Det är varmt / kallt / soligt; det regnar, det snöar, det blåser (it’s windy); seasons: på våren, på sommaren, på hösten, på vintern.',
    body: ['**Hur är vädret?** — *Det är varmt, det är kallt, det är soligt, det är molnigt* (cloudy).', '*Det regnar* (it’s raining), *det snöar* (it’s snowing), *det blåser* (it’s windy).', '**Seasons**: *på våren, på sommaren, på hösten, på vintern*.'],
    ex: [['I dag är det kallt och det snöar.', 'Today it’s cold and snowing.'], ['På sommaren är det ljust hela natten i norr.', 'In summer it’s light all night in the north.']],
    drills: [{ p: 'It’s raining: Det ___', a: ['regnar'] }, { p: 'It’s snowing: Det ___', a: ['snöar', 'snoar'] }, { p: 'in winter: på ___', a: ['vintern'] }] });

const pl = topics('pl', 21,
  { cat: 'health', title: 'Boli mnie głowa: health', can: ['Say boli mnie głowa / bolą mnie zęby', 'Say mam gorączkę, jestem przeziębiony', 'Ask at the apteka'],
    words: [['głowa', 'head'], ['brzuch', 'stomach; belly'], ['ząb', 'tooth'], ['gorączka', 'fever'], ['kaszel', 'cough'], ['katar', 'runny nose; a cold'], ['ból', 'pain'], ['lek', 'medicine'], ['apteka', 'pharmacy'], ['lekarz', 'doctor']],
    sum: 'boli mnie + singular (boli mnie głowa), bolą mnie + plural (bolą mnie zęby); mam gorączkę / kaszel / katar; jestem przeziębiony (-a).',
    body: ['**What hurts** is the subject; the person is in the accusative: *Boli mnie głowa*, *Bolą mnie zęby*; *boli cię? boli go? boli ją?*', '**Symptoms** with *mieć* + accusative: *mam gorączkę, mam kaszel, mam katar*; a cold: *jestem przeziębiony / przeziębiona*.', 'At the pharmacy: *Czy ma pan / pani coś na ból głowy?*'],
    ex: [['Boli mnie brzuch i mam gorączkę.', 'My stomach hurts and I have a fever.'], ['Czy ma pani coś na kaszel?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: ___ mnie głowa', a: ['boli', 'Boli'] }, { p: 'My teeth hurt: ___ mnie zęby', a: ['bolą', 'bola', 'Bolą'] }, { p: 'I have a fever: Mam ___', a: ['gorączkę', 'goraczke'] }],
    mistakes: [{ wrong: 'Mam gorączka', right: 'Mam gorączkę', why: 'mieć takes the accusative: gorączka → gorączkę.' }] },
  { cat: 'weather', title: 'Jaka jest pogoda? Weather', can: ['Say jest ciepło, jest zimno, pada deszcz, pada śnieg, wieje wiatr', 'Name the seasons', 'Ask Jaka jest pogoda?'],
    words: [['pogoda', 'weather'], ['słońce', 'sun'], ['deszcz', 'rain'], ['śnieg', 'snow'], ['wiatr', 'wind'], ['ciepło', 'warm (it is warm)', null, 'adv'], ['zimno', 'cold (it is cold)', null, 'adv'], ['wiosna', 'spring'], ['lato', 'summer'], ['jesień', 'autumn'], ['zima', 'winter']],
    sum: 'Jaka jest pogoda? — Jest ciepło / zimno / słonecznie; pada deszcz (it’s raining), pada śnieg (it’s snowing), wieje wiatr (it’s windy); seasons: wiosną, latem, jesienią, zimą.',
    body: ['**Jaka jest pogoda?** — *Jest ciepło, jest zimno, jest słonecznie, jest pochmurno* (cloudy).', '*Pada deszcz* (it’s raining), *pada śnieg* (it’s snowing), *wieje wiatr* (it’s windy).', '**Seasons** in the instrumental: *wiosną, latem, jesienią, zimą* (in spring … in winter).'],
    ex: [['Dzisiaj jest zimno i pada śnieg.', 'Today it’s cold and snowing.'], ['Latem w Gdańsku jest ciepło.', 'In summer it’s warm in Gdańsk.']],
    drills: [{ p: 'It’s raining: Pada ___', a: ['deszcz'] }, { p: 'It’s cold: Jest ___', a: ['zimno'] }, { p: 'in winter: ___', a: ['zimą', 'zima'] }] });

const cs = topics('cs', 17,
  { cat: 'health', title: 'Bolí mě hlava: health', can: ['Say bolí mě hlava / bolí mě zuby', 'Say mám horečku, jsem nachlazený', 'Ask at the lékárna'],
    words: [['hlava', 'head'], ['břicho', 'stomach; belly'], ['zub', 'tooth'], ['horečka', 'fever'], ['kašel', 'cough'], ['rýma', 'runny nose; a cold'], ['bolest', 'pain'], ['lék', 'medicine'], ['lékárna', 'pharmacy'], ['lékař', 'doctor']],
    sum: 'bolí mě hlava / bolí mě zuby (bolí for both singular and plural); mám horečku / kašel / rýmu; jsem nachlazený (-á).',
    body: ['**What hurts** is the subject; the person is in the accusative: *Bolí mě hlava*, *Bolí mě zuby* (*bolet* has *bolí* for they too); *bolí tě? bolí ho? bolí ji?*', '**Symptoms** with *mít*: *mám horečku, mám kašel, mám rýmu*; a cold: *jsem nachlazený / nachlazená*.', 'At the pharmacy: *Máte něco na bolest hlavy?*'],
    ex: [['Bolí mě břicho a mám horečku.', 'My stomach hurts and I have a fever.'], ['Máte něco na kašel?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: ___ mě hlava', a: ['bolí', 'boli', 'Bolí'] }, { p: 'I have a fever: Mám ___', a: ['horečku', 'horecku'] }, { p: 'pharmacy: ___', a: ['lékárna', 'lekarna'] }] },
  { cat: 'weather', title: 'Jaké je počasí? Weather', can: ['Say je teplo, je zima, prší, sněží, fouká vítr', 'Name the seasons', 'Ask Jaké je počasí?'],
    words: [['počasí', 'weather'], ['slunce', 'sun'], ['déšť', 'rain'], ['sníh', 'snow'], ['vítr', 'wind'], ['teplo', 'warm (it is warm)', null, 'adv'], ['chladno', 'chilly; cold', null, 'adv'], ['jaro', 'spring'], ['léto', 'summer'], ['podzim', 'autumn'], ['zima', 'winter; (it is) cold']],
    sum: 'Jaké je počasí? — Je teplo / je zima / je slunečno; prší (it’s raining), sněží (it’s snowing), fouká vítr (it’s windy); seasons: na jaře, v létě, na podzim, v zimě.',
    body: ['**Jaké je počasí?** — *Je teplo, je zima* (it’s cold), *je slunečno, je zataženo* (overcast).', '*Prší* (it’s raining), *sněží* (it’s snowing), *fouká vítr* (it’s windy).', '**Seasons**: *na jaře, v létě, na podzim, v zimě*.'],
    ex: [['Dnes je zima a sněží.', 'Today it’s cold and snowing.'], ['V létě je v Praze teplo.', 'In summer it’s warm in Prague.']],
    drills: [{ p: 'It’s raining: ___', a: ['prší', 'prsi'] }, { p: 'It’s snowing: ___', a: ['sněží', 'snezi'] }, { p: 'in summer: v ___', a: ['létě', 'lete'] }] });

const tr = topics('tr', 17,
  { cat: 'health', title: 'Başım ağrıyor: health', can: ['Say başım ağrıyor / dişim ağrıyor', 'Say ateşim var, nezle oldum', 'Ask at the eczane'],
    words: [['baş', 'head'], ['mide', 'stomach'], ['diş', 'tooth'], ['ateş', 'fever; fire'], ['öksürük', 'cough'], ['nezle', 'a cold'], ['ağrı', 'pain; ache'], ['ilaç', 'medicine'], ['eczane', 'pharmacy'], ['doktor', 'doctor']],
    sum: 'body part + possessive + ağrıyor: başım ağrıyor (my head hurts), midem ağrıyor, dişim ağrıyor; ateşim var (I have a fever); nezle oldum (I’ve caught a cold).',
    body: ['**What hurts**: the body part with a possessive ending + *ağrıyor*: *Başım ağrıyor*, *Midem ağrıyor*, *Dişim ağrıyor*; *Başın ağrıyor mu?*', '**Symptoms** with *var*: *Ateşim var, öksürüğüm var*; a cold: *Nezle oldum* or *Soğuk algınlığım var*.', 'At the pharmacy: *Baş ağrısı için bir şeyiniz var mı?*'],
    ex: [['Başım ağrıyor ve ateşim var.', 'My head hurts and I have a fever.'], ['Öksürük için bir şeyiniz var mı?', 'Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Başım ___', a: ['ağrıyor', 'agriyor'] }, { p: 'I have a fever: ___ var', a: ['ateşim', 'atesim'] }, { p: 'pharmacy: ___', a: ['eczane'] }] },
  { cat: 'weather', title: 'Hava nasıl? Weather', can: ['Say hava sıcak, hava soğuk, yağmur yağıyor, kar yağıyor', 'Name the seasons', 'Ask Hava nasıl?'],
    words: [['hava', 'weather; air'], ['güneş', 'sun'], ['yağmur', 'rain'], ['kar', 'snow'], ['rüzgâr', 'wind'], ['sıcak', 'hot; warm', null, 'adj'], ['soğuk', 'cold', null, 'adj'], ['ilkbahar', 'spring'], ['yaz', 'summer'], ['sonbahar', 'autumn'], ['kış', 'winter']],
    sum: 'Hava nasıl? — Hava sıcak / soğuk / güneşli / bulutlu; yağmur yağıyor (it’s raining), kar yağıyor (it’s snowing), rüzgâr esiyor (it’s windy); seasons: ilkbaharda, yazın, sonbaharda, kışın.',
    body: ['**Hava nasıl?** — *Hava sıcak, hava soğuk, hava güneşli, hava bulutlu* (cloudy).', '*Yağmur yağıyor* (it’s raining), *kar yağıyor* (it’s snowing), *rüzgâr esiyor* (it’s windy).', '**Seasons**: *ilkbaharda, yazın, sonbaharda, kışın* (in spring … in winter).'],
    ex: [['Bugün hava soğuk ve kar yağıyor.', 'Today it’s cold and snowing.'], ['Yazın İzmir’de hava çok sıcak.', 'In summer it’s very hot in İzmir.']],
    drills: [{ p: 'It’s raining: Yağmur ___', a: ['yağıyor', 'yagiyor'] }, { p: 'It’s cold: Hava ___', a: ['soğuk', 'soguk'] }, { p: 'in winter: ___', a: ['kışın', 'kisin'] }] });

const ru = topics('ru', 24,
  { cat: 'health', title: 'У меня болит голова: health', can: ['Say у меня болит голова / болят зубы', 'Say у меня температура, я простудился', 'Ask at the аптека'],
    words: [['голова', 'head', 'golova'], ['живот', 'stomach; belly', 'zhivot'], ['зуб', 'tooth', 'zub'], ['температура', 'temperature; fever', 'temperatura'], ['кашель', 'cough', 'kashel’'], ['насморк', 'runny nose', 'nasmork'], ['боль', 'pain', 'bol’'], ['лекарство', 'medicine', 'lekarstvo'], ['аптека', 'pharmacy', 'apteka'], ],
    sum: 'у меня болит + singular (у меня болит голова), болят + plural (у меня болят зубы); у меня температура / насморк; я простудился (-лась) = I’ve caught a cold.',
    body: ['**What hurts**: *у меня* + *болит* (singular) / *болят* (plural) + the body part: *У меня болит голова*, *у меня болят зубы*; *у тебя что-нибудь болит?*', '**Symptoms**: *у меня температура, у меня кашель, у меня насморк*; a cold: *я простудился / простудилась*.', 'At the pharmacy: *У вас есть что-нибудь от головной боли?*'],
    ex: [['У меня болит живот, и у меня температура.', 'U menya bolit zhivot, i u menya temperatura — My stomach hurts and I have a fever.'], ['У вас есть что-нибудь от кашля?', 'U vas yest’ chto-nibud’ ot kashlya? — Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: У меня ___ голова', a: ['болит', 'bolit'] }, { p: 'My teeth hurt: У меня ___ зубы', a: ['болят', 'bolyat'] }, { p: 'pharmacy: ___', a: ['аптека', 'apteka'] }] },
  { cat: 'weather', title: 'Какая погода? Weather', can: ['Say тепло, холодно, идёт дождь, идёт снег, дует ветер', 'Name the seasons', 'Ask Какая сегодня погода?'],
    words: [['погода', 'weather', 'pogoda'], ['солнце', 'sun', 'solntse'], ['дождь', 'rain', 'dozhd’'], ['снег', 'snow', 'sneg'], ['ветер', 'wind', 'veter'], ['тепло', 'warm (it is warm)', 'teplo', 'adv'], ['холодно', 'cold (it is cold)', 'kholodno', 'adv'], ['весна', 'spring', 'vesna'], ['лето', 'summer', 'leto'], ['осень', 'autumn', 'osen’'], ['зима', 'winter', 'zima']],
    sum: 'Какая сегодня погода? — Тепло / холодно / солнечно; идёт дождь (it’s raining), идёт снег (it’s snowing), дует ветер (it’s windy); seasons: весной, летом, осенью, зимой.',
    body: ['**Какая сегодня погода?** — *Тепло, холодно, жарко* (hot), *солнечно, пасмурно* (overcast).', '*Идёт дождь* (it’s raining), *идёт снег* (it’s snowing), *дует ветер* (it’s windy).', '**Seasons** in the instrumental: *весной, летом, осенью, зимой* (in spring … in winter).'],
    ex: [['Сегодня холодно и идёт снег.', 'Segodnya kholodno i idyot sneg — Today it’s cold and snowing.'], ['Летом в Москве тепло.', 'Letom v Moskve teplo — In summer it’s warm in Moscow.']],
    drills: [{ p: 'It’s raining: Идёт ___', a: ['дождь', 'dozhd', 'dozhd’'] }, { p: 'It’s cold: ___', a: ['холодно', 'kholodno'] }, { p: 'in winter: ___', a: ['зимой', 'zimoy', 'zimoi'] }] });

const uk = topics('uk', 17,
  { cat: 'health', title: 'У мене болить голова: health', can: ['Say у мене болить голова / болять зуби', 'Say у мене температура, я застудився', 'Ask at the аптека'],
    words: [['голова', 'head', 'holova'], ['живіт', 'stomach; belly', 'zhyvit'], ['зуб', 'tooth', 'zub'], ['температура', 'temperature; fever', 'temperatura'], ['кашель', 'cough', 'kashel'], ['нежить', 'runny nose', 'nezhyt'], ['біль', 'pain', 'bil'], ['ліки', 'medicine', 'liky'], ['аптека', 'pharmacy', 'apteka'], ['лікар', 'doctor', 'likar']],
    sum: 'у мене болить + singular (у мене болить голова), болять + plural (у мене болять зуби); у мене температура / нежить; я застудився (-лася) = I’ve caught a cold.',
    body: ['**What hurts**: *у мене* + *болить* (singular) / *болять* (plural) + the body part: *У мене болить голова*, *у мене болять зуби*.', '**Symptoms**: *у мене температура, у мене кашель, у мене нежить*; a cold: *я застудився / застудилася*.', 'At the pharmacy: *У вас є щось від головного болю?*'],
    ex: [['У мене болить живіт, і в мене температура.', 'U mene bolyt zhyvit, i v mene temperatura. — My stomach hurts and I have a fever.'], ['У вас є щось від кашлю?', 'U vas ye shchos vid kashliu? — Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: У мене ___ голова', a: ['болить', 'bolyt'] }, { p: 'My teeth hurt: У мене ___ зуби', a: ['болять', 'boliat', 'bolyat'] }, { p: 'pharmacy: ___', a: ['аптека', 'apteka'] }] },
  { cat: 'weather', title: 'Яка погода? Weather', can: ['Say тепло, холодно, іде дощ, іде сніг, дме вітер', 'Name the seasons', 'Ask Яка сьогодні погода?'],
    words: [['погода', 'weather', 'pohoda'], ['сонце', 'sun', 'sontse'], ['дощ', 'rain', 'doshch'], ['сніг', 'snow', 'snih'], ['вітер', 'wind', 'viter'], ['тепло', 'warm (it is warm)', 'teplo', 'adv'], ['холодно', 'cold (it is cold)', 'kholodno', 'adv'], ['весна', 'spring', 'vesna'], ['літо', 'summer', 'lito'], ['осінь', 'autumn', 'osin'], ['зима', 'winter', 'zyma']],
    sum: 'Яка сьогодні погода? — Тепло / холодно / сонячно; іде дощ (it’s raining), іде сніг (it’s snowing), дме вітер (it’s windy); seasons: навесні, влітку, восени, взимку.',
    body: ['**Яка сьогодні погода?** — *Тепло, холодно, спекотно* (hot), *сонячно, хмарно* (cloudy).', '*Іде дощ* (it’s raining), *іде сніг* (it’s snowing), *дме вітер* (it’s windy).', '**Seasons**: *навесні, влітку, восени, взимку* (in spring … in winter).'],
    ex: [['Сьогодні холодно і йде сніг.', 'Sohodni kholodno i yde snih. — Today it’s cold and snowing.'], ['Влітку в Одесі тепло.', 'Vlitku v Odesi teplo. — In summer it’s warm in Odesa.']],
    drills: [{ p: 'It’s raining: Іде ___', a: ['дощ', 'doshch'] }, { p: 'It’s cold: ___', a: ['холодно', 'kholodno'] }, { p: 'in winter: ___', a: ['взимку', 'vzymku'] }] });

const el = topics('el', 18,
  { cat: 'health', title: 'Με πονάει το κεφάλι μου: health', can: ['Say με πονάει το κεφάλι μου / με πονάνε τα δόντια μου', 'Say έχω πυρετό, είμαι κρυωμένος', 'Ask at the φαρμακείο'],
    words: [['κεφάλι', 'head', 'kefáli'], ['στομάχι', 'stomach', 'stomáchi'], ['δόντι', 'tooth', 'dónti'], ['πυρετός', 'fever', 'piretós'], ['βήχας', 'cough', 'víchas'], ['κρυολόγημα', 'a cold', 'kriológima'], ['πόνος', 'pain', 'pónos'], ['φάρμακο', 'medicine', 'fármako'], ['φαρμακείο', 'pharmacy', 'farmakío'], ['γιατρός', 'doctor', 'yatrós']],
    sum: 'με πονάει + singular (με πονάει το κεφάλι μου), με πονάνε + plural (με πονάνε τα δόντια μου); έχω πυρετό; είμαι κρυωμένος (-η) = I have a cold.',
    body: ['**What hurts** is the subject; the person is the object pronoun *με*: *Με πονάει το κεφάλι μου*, *Με πονάνε τα δόντια μου*; *σε πονάει;*', '**Symptoms** with *έχω*: *έχω πυρετό, έχω βήχα*; a cold: *είμαι κρυωμένος / κρυωμένη*.', 'At the pharmacy: *Έχετε κάτι για τον πονοκέφαλο;*'],
    ex: [['Με πονάει το στομάχι μου και έχω πυρετό.', 'Me ponái to stomáchi mou ke écho piretó. — My stomach hurts and I have a fever.'], ['Έχετε κάτι για τον βήχα;', 'Échete káti ya ton vícha? — Do you have something for a cough?']],
    drills: [{ p: 'My head hurts: Με ___ το κεφάλι μου', a: ['πονάει', 'ponái', 'ponai'] }, { p: 'I have a fever: Έχω ___', a: ['πυρετό', 'piretó', 'pireto'] }, { p: 'pharmacy: ___', a: ['φαρμακείο', 'farmakío', 'farmakio'] }] },
  { cat: 'weather', title: 'Τι καιρό κάνει; Weather', can: ['Say κάνει ζέστη, κάνει κρύο, βρέχει, χιονίζει, φυσάει', 'Name the seasons', 'Ask Τι καιρό κάνει;'],
    words: [['καιρός', 'weather', 'kerós'], ['ήλιος', 'sun', 'ílios'], ['βροχή', 'rain', 'vrochí'], ['χιόνι', 'snow', 'chióni'], ['αέρας', 'wind; air', 'aéras'], ['ζέστη', 'heat', 'zésti'], ['κρύο', 'cold', 'krío'], ['άνοιξη', 'spring', 'ánixi'], ['καλοκαίρι', 'summer', 'kalokéri'], ['φθινόπωρο', 'autumn', 'fthinóporo'], ['χειμώνας', 'winter', 'chimónas']],
    sum: 'Τι καιρό κάνει; — Κάνει ζέστη / κρύο; έχει ήλιο; βρέχει (it’s raining), χιονίζει (it’s snowing), φυσάει (it’s windy); seasons: την άνοιξη, το καλοκαίρι, το φθινόπωρο, τον χειμώνα.',
    body: ['**Τι καιρό κάνει;** — *Κάνει ζέστη* (it’s hot), *κάνει κρύο* (it’s cold), *έχει ήλιο* (it’s sunny), *έχει συννεφιά* (it’s cloudy).', '*Βρέχει* (it’s raining), *χιονίζει* (it’s snowing), *φυσάει* (it’s windy).', '**Seasons** in the accusative: *την άνοιξη, το καλοκαίρι, το φθινόπωρο, τον χειμώνα*.'],
    ex: [['Σήμερα κάνει κρύο και χιονίζει.', 'Símera káni krío ke chionízi. — Today it’s cold and snowing.'], ['Το καλοκαίρι κάνει πολλή ζέστη στην Αθήνα.', 'To kalokéri káni polí zésti stin Athína. — In summer it’s very hot in Athens.']],
    drills: [{ p: 'It’s raining: ___', a: ['βρέχει', 'vréchi', 'vrechi'] }, { p: 'It’s cold: Κάνει ___', a: ['κρύο', 'krío', 'krio'] }, { p: 'summer: ___', a: ['καλοκαίρι', 'kalokéri', 'kalokeri'] }] });

const es = topics('es', 33,
  { cat: 'weather', title: '¿Qué tiempo hace? Weather', can: ['Say hace calor, hace frío, llueve, nieva, hace viento', 'Name the seasons', 'Ask ¿Qué tiempo hace?'],
    words: [['el sol', 'sun'], ['la lluvia', 'rain'], ['la nieve', 'snow'], ['el viento', 'wind'], ['el calor', 'heat'], ['el frío', 'cold'], ['la primavera', 'spring'], ['el verano', 'summer'], ['el otoño', 'autumn'], ['el invierno', 'winter']],
    sum: '¿Qué tiempo hace? — Hace calor / frío / sol / viento / buen tiempo; llueve (it’s raining), nieva (it’s snowing), está nublado; seasons: en primavera, en verano, en otoño, en invierno.',
    body: ['**¿Qué tiempo hace?** — with *hacer* + noun: *Hace calor, hace frío, hace sol, hace viento, hace buen / mal tiempo*.', '*Llueve / está lloviendo* (it’s raining), *nieva / está nevando* (it’s snowing), *está nublado* (it’s cloudy).', '**Seasons**: *en primavera, en verano, en otoño, en invierno*.'],
    ex: [['Hoy hace frío y nieva en la sierra.', 'Today it’s cold and it’s snowing in the mountains.'], ['En verano hace mucho calor en Sevilla.', 'In summer it’s very hot in Seville.']],
    drills: [{ p: 'It’s raining: ___', a: ['llueve', 'Llueve'] }, { p: 'It’s hot: Hace ___', a: ['calor'] }, { p: 'It’s snowing: ___', a: ['nieva', 'Nieva'] }],
    mistakes: [{ wrong: 'Hoy es caliente.', right: 'Hoy hace calor.', why: 'Hot weather is hacer + the noun calor; caliente describes things (el café está caliente).' }] },
  { cat: 'clothes', title: '¿Qué llevas? Clothes', can: ['Name everyday clothes', 'Say llevo … / me pongo …', 'Ask ¿Me lo puedo probar?'],
    words: [['la camisa', 'shirt'], ['los pantalones', 'trousers'], ['la falda', 'skirt'], ['el vestido', 'dress'], ['los zapatos', 'shoes'], ['la chaqueta', 'jacket'], ['el abrigo', 'coat'], ['el sombrero', 'hat'], ['la camiseta', 'T-shirt'], ['los calcetines', 'socks']],
    sum: 'llevar = to wear (llevo una chaqueta); ponerse = to put on (me pongo el abrigo; ponte el abrigo); quitarse = to take off; probarse = to try on (¿me lo puedo probar?).',
    body: ['**llevar** = to wear: *Llevo una chaqueta*, *¿Qué llevas hoy?*', '**ponerse / quitarse** (put on / take off) are reflexive: *Me pongo el abrigo*, *Ponte el abrigo*, *Quítate los zapatos*. Spanish uses the article, not a possessive: *me pongo el abrigo* (not *mi abrigo*).', 'In the shop: *¿Me lo puedo probar?* *¿Qué talla usa?* (clothes size), *¿Qué número calza?* (shoe size).'],
    ex: [['Hoy llevo abrigo porque hace frío.', 'Today I’m wearing a coat because it’s cold.'], ['¿Puedo probarme estos pantalones?', 'Can I try on these trousers?']],
    drills: [{ p: 'I’m wearing a jacket: ___ una chaqueta', a: ['llevo', 'Llevo'] }, { p: 'Put on your coat: ___ el abrigo', a: ['ponte', 'Ponte'] }, { p: 'Can I try it on? ¿Me lo puedo ___?', a: ['probar'] }] });

const fr = topics('fr', 29,
  { cat: 'weather', title: 'Quel temps fait-il ? Weather', can: ['Say il fait chaud, il fait froid, il pleut, il neige, il y a du vent', 'Name the seasons', 'Ask Quel temps fait-il ?'],
    words: [['le soleil', 'sun'], ['la pluie', 'rain'], ['la neige', 'snow'], ['le vent', 'wind'], ['chaud', 'hot; warm', null, 'adj'], ['froid', 'cold', null, 'adj'], ['le printemps', 'spring'], ['l’été', 'summer'], ['l’automne', 'autumn'], ['l’hiver', 'winter']],
    sum: 'Quel temps fait-il ? — Il fait chaud / froid / beau / mauvais; il pleut, il neige, il y a du vent; seasons: au printemps, en été, en automne, en hiver.',
    body: ['**Il fait** + adjective: *il fait chaud, il fait froid, il fait beau* (nice), *il fait mauvais* (bad).', '*Il pleut* (it’s raining), *il neige* (it’s snowing), *il y a du vent / du soleil / des nuages*.', '**Seasons**: *au printemps*, but *en été, en automne, en hiver*.'],
    ex: [['Aujourd’hui, il fait froid et il neige.', 'Today it’s cold and snowing.'], ['En été, il fait très chaud à Marseille.', 'In summer it’s very hot in Marseille.']],
    drills: [{ p: 'It’s raining: Il ___', a: ['pleut'] }, { p: 'It’s cold: Il fait ___', a: ['froid'] }, { p: 'in spring: ___ printemps', a: ['au'] }],
    mistakes: [{ wrong: 'en printemps', right: 'au printemps', why: 'Spring is the one season that takes au; the others take en.' }] },
  { cat: 'clothes', title: 'Qu’est-ce que tu portes ? Clothes', can: ['Name everyday clothes', 'Say je porte … / je mets …', 'Ask Je peux l’essayer ?'],
    words: [['la chemise', 'shirt'], ['le pantalon', 'trousers'], ['la jupe', 'skirt'], ['la robe', 'dress'], ['les chaussures', 'shoes'], ['la veste', 'jacket'], ['le manteau', 'coat'], ['le chapeau', 'hat'], ['le tee-shirt', 'T-shirt'], ['les chaussettes', 'socks']],
    sum: 'porter = to wear (je porte une veste); mettre = to put on (je mets mon manteau; mets ton manteau !); enlever = to take off; essayer = to try on (je peux l’essayer ?).',
    body: ['**porter** = to wear: *Je porte une veste*, *Qu’est-ce que tu portes ce soir ?*', '**mettre / enlever** (put on / take off): *Je mets mon manteau*, *Mets ton manteau !*, *Enlève tes chaussures*.', 'In the shop: *Je peux l’essayer ?* *Vous faites quelle taille ?* (clothes size), *Vous chaussez du combien ?* (shoe size). *Le pantalon* is singular in French.'],
    ex: [['Aujourd’hui, je porte un manteau parce qu’il fait froid.', 'Today I’m wearing a coat because it’s cold.'], ['Je peux essayer ce pantalon ?', 'Can I try on these trousers?']],
    drills: [{ p: 'I’m wearing a jacket: Je ___ une veste', a: ['porte'] }, { p: 'Put on your coat: ___ ton manteau !', a: ['mets', 'Mets'] }, { p: 'Can I try it on? Je peux l’___ ?', a: ['essayer'] }] });

export const EXT_TOPICS_EU2 = { de, it, pt, nl, sv, pl, cs, tr, ru, uk, el, es, fr };
