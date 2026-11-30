// “Work and jobs” units for twenty-one European courses: asking what someone does, “work as” and “work at”.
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

const ro = work('ro', 19, { title: 'Cu ce te ocupi? Work', can: ['Ask Cu ce te ocupi?', 'Say sunt profesor (no article)', 'Use lucrez ca / lucrez la'],
  words: [['muncă', 'work'], ['serviciu', 'job'], ['meserie', 'trade; profession'], ['asistentă', 'nurse (f)'], ['inginer', 'engineer'], ['bucătar', 'cook'], ['vânzător', 'salesperson'], ['birou', 'office; desk'], ['salariu', 'salary'], ['coleg', 'colleague']],
  sum: 'Cu ce te ocupi? — Sunt profesor / profesoară (no article); lucrez ca (work as); lucrez la + workplace (la un spital, la o bancă).',
  body: ['**Asking**: *Cu ce te ocupi?* or *Ce meserie ai?*', '**No article** with a profession: *Sunt profesor*, *Ea este asistentă*.', '**Work as / at**: *Lucrează ca bucătar*, *Lucrez la un spital / la o bancă*.'],
  ex: [['Cu ce te ocupi? — Sunt asistentă și lucrez la un spital.', 'What do you do? I’m a nurse and I work at a hospital.'], ['Fratele meu lucrează ca inginer.', 'My brother works as an engineer.']],
  drills: [{ p: 'work as: lucrez ___ inginer', a: ['ca'] }, { p: 'I work at a hospital: lucrez ___ un spital', a: ['la'] }, { p: 'salary: ___', a: ['salariu'] }],
  mistakes: [{ wrong: 'Sunt un profesor.', right: 'Sunt profesor.', why: 'Romanian uses no article before a profession.' }] });

const ca = work('ca', 20, { title: 'A què et dediques? Work', can: ['Ask A què et dediques?', 'Say sóc infermera (no article)', 'Use treballar de / treballar a'],
  words: [['la feina', 'work; job'], ['l’ofici', 'trade; profession'], ['el mestre', 'teacher (primary)'], ['la infermera', 'nurse (f)'], ['l’enginyer', 'engineer'], ['el cuiner', 'cook'], ['el venedor', 'salesperson'], ['l’oficina', 'office'], ['el sou', 'salary'], ['el company de feina', 'colleague']],
  sum: 'A què et dediques? — Sóc infermera (ser + profession, no article); treballar de (work as): treballa de cuiner; treballar a + place (treballo a l’hospital).',
  body: ['**Asking**: *A què et dediques?* or *De què treballes?*', '**No article** with a profession: *Sóc mestre*, *És enginyera*.', '**Work as / at**: *Treballa de cuiner*, *Treballo a una oficina / a l’hospital*.'],
  ex: [['A què et dediques? — Sóc infermera i treballo a l’hospital.', 'What do you do? I’m a nurse and I work at the hospital.'], ['El meu germà treballa d’enginyer.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as a cook: Treballa ___ cuiner', a: ['de'] }, { p: 'salary: el ___', a: ['sou'] }, { p: 'I’m a nurse: ___ infermera', a: ['sóc', 'soc', 'Sóc'] }],
  mistakes: [{ wrong: 'Sóc una infermera.', right: 'Sóc infermera.', why: 'Catalan uses no article before a profession.' }] });

const gl = work('gl', 18, { title: 'A que te dedicas? Work', can: ['Ask A que te dedicas?', 'Say son enfermeira (no article)', 'Use traballar de / traballar en'],
  words: [['o emprego', 'job; employment'], ['o mestre', 'teacher (primary)'], ['a enfermeira', 'nurse (f)'], ['o enxeñeiro', 'engineer'], ['o cociñeiro', 'cook'], ['o vendedor', 'salesperson'], ['a oficina', 'office'], ['o soldo', 'salary'], ['o compañeiro de traballo', 'colleague']],
  sum: 'A que te dedicas? — Son enfermeira (ser + profession, no article); traballar de (work as): traballa de cociñeiro; traballar en + place (traballo nun hospital).',
  body: ['**Asking**: *A que te dedicas?* or *En que traballas?*', '**No article** with a profession: *Son mestre*, *É enxeñeira*.', '**Work as / in**: *Traballa de cociñeiro*, *Traballo nun hospital / nunha oficina*.'],
  ex: [['A que te dedicas? — Son enfermeira e traballo nun hospital.', 'What do you do? I’m a nurse and I work in a hospital.'], ['O meu irmán traballa de enxeñeiro.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as a cook: Traballa ___ cociñeiro', a: ['de'] }, { p: 'salary: o ___', a: ['soldo'] }, { p: 'I work in a hospital: Traballo ___ hospital', a: ['nun'] }] });

const sk = work('sk', 20, { title: 'Čo robíš? Work', can: ['Ask Čo robíš? / Akú máš prácu?', 'Say som učiteľ / učiteľka', 'Use pracovať ako / pracovať v'],
  words: [['práca', 'work; job'], ['zamestnanie', 'employment; job'], ['učiteľ', 'teacher (m)'], ['zdravotná sestra', 'nurse'], ['inžinier', 'engineer'], ['kuchár', 'cook'], ['predavač', 'salesperson'], ['kancelária', 'office'], ['plat', 'salary'], ['kolega', 'colleague']],
  sum: 'Čo robíš? — Som učiteľ / učiteľka; pracovať ako (work as); pracovať v + locative (v nemocnici, v kancelárii).',
  body: ['**Asking**: *Čo robíš?* or *Akú máš prácu?*', '**I am a …**: *Som učiteľ / učiteľka*, *Je inžinier*.', '**Work as / in**: *Pracuje ako kuchár*, *Pracujem v nemocnici / v kancelárii*.'],
  ex: [['Čo robíš? — Som zdravotná sestra, pracujem v nemocnici.', 'What do you do? I’m a nurse; I work in a hospital.'], ['Môj brat pracuje ako inžinier.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Pracuje ___ inžinier', a: ['ako'] }, { p: 'in an office: v ___', a: ['kancelárii', 'kancelarii'] }, { p: 'salary: ___', a: ['plat'] }] });

const hr = work('hr', 20, { title: 'Što radiš? Work', can: ['Ask Što radiš? / Čime se baviš?', 'Say ja sam inženjer', 'Use raditi kao / raditi u'],
  words: [['posao', 'job; work'], ['učitelj', 'teacher (m)'], ['medicinska sestra', 'nurse'], ['inženjer', 'engineer'], ['kuhar', 'cook'], ['prodavač', 'salesperson'], ['ured', 'office'], ['plaća', 'salary'], ['kolega', 'colleague']],
  sum: 'Što radiš? — Ja sam inženjer (nominative); raditi kao (work as); raditi u + locative (u bolnici, u uredu).',
  body: ['**Asking**: *Što radiš?* or *Čime se baviš?*', '**I am a …**: *Ja sam učitelj / učiteljica*, *On je inženjer*.', '**Work as / in**: *Radi kao kuhar*, *Radim u bolnici / u uredu*.'],
  ex: [['Što radiš? — Ja sam medicinska sestra, radim u bolnici.', 'What do you do? I’m a nurse; I work in a hospital.'], ['Moj brat radi kao inženjer.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Radi ___ inženjer', a: ['kao'] }, { p: 'in an office: u ___', a: ['uredu'] }, { p: 'salary: ___', a: ['plaća', 'placa'] }] });

const sr = work('sr', 20, { title: 'Šta radiš? Work', can: ['Ask Šta radiš? / Čime se baviš?', 'Say ja sam inženjer', 'Use raditi kao / raditi u'],
  words: [['posao', 'job; work'], ['učitelj', 'teacher (m)'], ['medicinska sestra', 'nurse'], ['inženjer', 'engineer'], ['kuvar', 'cook'], ['prodavac', 'salesperson'], ['kancelarija', 'office'], ['plata', 'salary'], ['kolega', 'colleague']],
  sum: 'Šta radiš? — Ja sam inženjer (nominative); raditi kao (work as); raditi u + locative (u bolnici, u kancelariji).',
  body: ['**Asking**: *Šta radiš?* or *Čime se baviš?*', '**I am a …**: *Ja sam učitelj / učiteljica*, *On je inženjer*.', '**Work as / in**: *Radi kao kuvar*, *Radim u bolnici / u kancelariji*.'],
  ex: [['Šta radiš? — Ja sam medicinska sestra, radim u bolnici.', 'What do you do? I’m a nurse; I work in a hospital.'], ['Moj brat radi kao inženjer.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Radi ___ inženjer', a: ['kao'] }, { p: 'in an office: u ___', a: ['kancelariji'] }, { p: 'salary: ___', a: ['plata'] }] });

const sl = work('sl', 19, { title: 'Kaj si po poklicu? Work', can: ['Ask Kaj si po poklicu?', 'Say sem učitelj / učiteljica', 'Use delati kot / delati v'],
  words: [['delo', 'work'], ['učitelj', 'teacher (m)'], ['medicinska sestra', 'nurse'], ['inženir', 'engineer'], ['kuhar', 'cook'], ['prodajalec', 'salesperson'], ['pisarna', 'office'], ['plača', 'salary'], ['sodelavec', 'colleague']],
  sum: 'Kaj si po poklicu? — Sem učitelj / učiteljica; delati kot (work as); delati v + locative (v bolnišnici, v pisarni).',
  body: ['**Asking**: *Kaj si po poklicu?* or *Kje delaš?*', '**I am a …**: *Sem učitelj / učiteljica*, *Je inženir*.', '**Work as / in**: *Dela kot kuhar*, *Delam v bolnišnici / v pisarni*.'],
  ex: [['Kaj si po poklicu? — Sem medicinska sestra, delam v bolnišnici.', 'What’s your profession? I’m a nurse; I work in a hospital.'], ['Moj brat dela kot inženir.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Dela ___ inženir', a: ['kot'] }, { p: 'in an office: v ___', a: ['pisarni'] }, { p: 'colleague: ___', a: ['sodelavec'] }] });

const bg = work('bg', 20, { title: 'Какво работиш? Work', can: ['Ask Какво работиш?', 'Say учител съм (no article)', 'Use работя като / работя в'],
  words: [['работа', 'work; job', 'rabota'], ['професия', 'profession', 'profesiya'], ['учител', 'teacher (m)', 'uchitel'], ['медицинска сестра', 'nurse', 'meditsinska sestra'], ['инженер', 'engineer', 'inzhener'], ['готвач', 'cook', 'gotvach'], ['продавач', 'salesperson', 'prodavach'], ['офис', 'office', 'ofis'], ['заплата', 'salary', 'zaplata'], ['колега', 'colleague', 'kolega']],
  sum: 'Какво работиш? — Учител съм / учителка съм (no article); работя като (work as); работя в + place (в болница, в офис).',
  body: ['**Asking**: *Какво работиш?* (informal), *Какво работите?* (polite).', '**No article** with a profession: *Учител съм*, *Тя е инженер*.', '**Work as / in**: *Работи като готвач*, *Работя в болница / в офис*.'],
  ex: [['Какво работиш? — Медицинска сестра съм, работя в болница.', 'Kakvo rabotish? — Meditsinska sestra sam, rabotya v bolnitsa. — What do you do? I’m a nurse; I work in a hospital.'], ['Брат ми работи като инженер.', 'Brat mi raboti kato inzhener. — My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Работи ___ инженер', a: ['като', 'kato'] }, { p: 'salary: ___', a: ['заплата', 'zaplata'] }, { p: 'colleague: ___', a: ['колега', 'kolega'] }] });

const et = work('et', 20, { title: 'Mis tööd sa teed? Work', can: ['Ask Mis tööd sa teed?', 'Say ma olen õpetaja', 'Use töötama + -na (as) and + -s (in)'],
  words: [['töö', 'work; job'], ['amet', 'profession; post'], ['õpetaja', 'teacher'], ['medõde', 'nurse'], ['insener', 'engineer'], ['kokk', 'cook'], ['müüja', 'salesperson'], ['kontor', 'office'], ['palk', 'salary'], ['kolleeg', 'colleague']],
  sum: 'Mis tööd sa teed? — Ma olen õpetaja; töötama + essive -na (work as): töötab insenerina; töötama + inessive (haiglas, kontoris).',
  body: ['**Asking**: *Mis tööd sa teed?* or *Kellena sa töötad?* (as what do you work?)', '**I am a …**: *Ma olen õpetaja*, *Ta on insener*.', '**As / in**: essive *-na*: *Ta töötab kokana*; inessive *-s*: *Ma töötan haiglas / kontoris*.'],
  ex: [['Mis tööd sa teed? — Ma olen medõde ja töötan haiglas.', 'What do you do? I’m a nurse and I work in a hospital.'], ['Mu vend töötab insenerina.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Ta töötab ___', a: ['insenerina'] }, { p: 'in an office: ___', a: ['kontoris'] }, { p: 'salary: ___', a: ['palk'] }] });

const lv = work('lv', 19, { title: 'Par ko tu strādā? Work', can: ['Ask Par ko tu strādā?', 'Say es esmu skolotājs / skolotāja', 'Use strādāt par + accusative'],
  words: [['profesija', 'profession'], ['skolotājs', 'teacher (m)'], ['medmāsa', 'nurse'], ['inženieris', 'engineer'], ['pavārs', 'cook'], ['pārdevējs', 'salesperson'], ['birojs', 'office'], ['alga', 'salary'], ['kolēģis', 'colleague']],
  sum: 'Par ko tu strādā? — Es esmu skolotājs / skolotāja; strādāt par + accusative (work as): strādā par inženieri; strādāt + locative (slimnīcā, birojā).',
  body: ['**Asking**: *Par ko tu strādā?* (as what do you work?), *Kur tu strādā?* (where?)', '**I am a …**: *Es esmu skolotāja*, *Viņš ir inženieris*.', '**As / in**: *Viņš strādā par pavāru*, *Es strādāju slimnīcā / birojā*.'],
  ex: [['Par ko tu strādā? — Es esmu medmāsa, strādāju slimnīcā.', 'What do you work as? I’m a nurse; I work in a hospital.'], ['Mans brālis strādā par inženieri.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: strādā ___ inženieri', a: ['par'] }, { p: 'in an office: ___', a: ['birojā', 'biroja'] }, { p: 'salary: ___', a: ['alga'] }] });

const lt = work('lt', 20, { title: 'Kuo dirbi? Work', can: ['Ask Kuo dirbi?', 'Say esu mokytojas / mokytoja', 'Use dirbti + instrumental'],
  words: [['darbas', 'work; job'], ['profesija', 'profession'], ['mokytojas', 'teacher (m)'], ['slaugytoja', 'nurse (f)'], ['inžinierius', 'engineer'], ['virėjas', 'cook'], ['pardavėjas', 'salesperson'], ['biuras', 'office'], ['atlyginimas', 'salary'], ['kolega', 'colleague']],
  sum: 'Kuo dirbi? — Esu mokytojas / mokytoja; dirbti + instrumental (work as): dirba inžinieriumi; dirbti + locative (ligoninėje, biure).',
  body: ['**Asking**: *Kuo dirbi?* (as what do you work?), *Kur dirbi?* (where?)', '**I am a …**: *Esu mokytoja*, *Jis yra inžinierius*.', '**As / in**: instrumental *Dirba virėju*; locative *Dirbu ligoninėje / biure*.'],
  ex: [['Kuo dirbi? — Esu slaugytoja, dirbu ligoninėje.', 'What do you work as? I’m a nurse; I work in a hospital.'], ['Mano brolis dirba inžinieriumi.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: dirba ___', a: ['inžinieriumi', 'inzinieriumi'] }, { p: 'in an office: ___', a: ['biure'] }, { p: 'salary: ___', a: ['atlyginimas'] }] });

const fi = work('fi', 19, { title: 'Mitä teet työksesi? Work', can: ['Ask Mitä teet työksesi?', 'Say olen opettaja', 'Use työskennellä + -na (as) and + -ssa (in)'],
  words: [['työ', 'work'], ['työpaikka', 'job; workplace'], ['opettaja', 'teacher'], ['sairaanhoitaja', 'nurse'], ['insinööri', 'engineer'], ['kokki', 'cook'], ['myyjä', 'salesperson'], ['toimisto', 'office'], ['palkka', 'salary'], ['työkaveri', 'colleague']],
  sum: 'Mitä teet työksesi? — Olen opettaja; työskennellä + essive -na/-nä (work as): työskentelee insinöörinä; olla töissä + inessive (sairaalassa, toimistossa).',
  body: ['**Asking**: *Mitä teet työksesi?* (what do you do for work?)', '**I am a …**: *Olen opettaja*, *Hän on insinööri*.', '**As / at**: essive *-na/-nä*: *Hän työskentelee kokkina*; *Olen töissä sairaalassa / toimistossa*.'],
  ex: [['Mitä teet työksesi? — Olen sairaanhoitaja, olen töissä sairaalassa.', 'What do you do for work? I’m a nurse; I work at a hospital.'], ['Veljeni työskentelee insinöörinä.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: työskentelee ___', a: ['insinöörinä', 'insinoorina'] }, { p: 'in an office: ___', a: ['toimistossa'] }, { p: 'salary: ___', a: ['palkka'] }] });

const da = work('da', 19, { title: 'Hvad arbejder du med? Work', can: ['Ask Hvad arbejder du med?', 'Say jeg er lærer (no article)', 'Use arbejde som / arbejde på'],
  words: [['job', 'job'], ['lærer', 'teacher'], ['sygeplejerske', 'nurse'], ['ingeniør', 'engineer'], ['kok', 'cook; chef'], ['sælger', 'salesperson'], ['kontor', 'office'], ['løn', 'salary; wages'], ['kollega', 'colleague']],
  sum: 'Hvad arbejder du med? — Jeg er lærer (no article); arbejde som (work as); arbejde på + workplace (på et hospital, på et kontor).',
  body: ['**Asking**: *Hvad arbejder du med?* or *Hvad laver du?*', '**No article** with a profession: *Jeg er lærer*, *Hun er ingeniør*.', '**Work as / at**: *Han arbejder som kok*, *Jeg arbejder på et hospital*.'],
  ex: [['Hvad laver du? — Jeg er sygeplejerske og arbejder på et hospital.', 'What do you do? I’m a nurse and work at a hospital.'], ['Hun arbejder som ingeniør i Aarhus.', 'She works as an engineer in Aarhus.']],
  drills: [{ p: 'I’m a teacher: Jeg er ___', a: ['lærer', 'laerer'] }, { p: 'work as: arbejde ___', a: ['som'] }, { p: 'at a hospital: arbejder ___ et hospital', a: ['på', 'pa'] }],
  mistakes: [{ wrong: 'Jeg er en lærer.', right: 'Jeg er lærer.', why: 'Danish uses no article before a profession.' }] });

const nb = work('nb', 20, { title: 'Hva jobber du med? Work', can: ['Ask Hva jobber du med?', 'Say jeg er lærer (no article)', 'Use jobbe som / jobbe på'],
  words: [['arbeid', 'work'], ['jobb', 'job'], ['lærer', 'teacher'], ['sykepleier', 'nurse'], ['ingeniør', 'engineer'], ['kokk', 'cook; chef'], ['selger', 'salesperson'], ['kontor', 'office'], ['lønn', 'salary; wages'], ['kollega', 'colleague']],
  sum: 'Hva jobber du med? — Jeg er lærer (no article); jobbe som (work as); jobbe på + workplace (på et sykehus, på et kontor).',
  body: ['**Asking**: *Hva jobber du med?* or *Hva gjør du?*', '**No article** with a profession: *Jeg er lærer*, *Hun er ingeniør*.', '**Work as / at**: *Han jobber som kokk*, *Jeg jobber på et sykehus*.'],
  ex: [['Hva jobber du med? — Jeg er sykepleier og jobber på et sykehus.', 'What do you do? I’m a nurse and work at a hospital.'], ['Hun jobber som ingeniør i Bergen.', 'She works as an engineer in Bergen.']],
  drills: [{ p: 'I’m a teacher: Jeg er ___', a: ['lærer', 'laerer'] }, { p: 'work as: jobbe ___', a: ['som'] }, { p: 'at a hospital: jobber ___ et sykehus', a: ['på', 'pa'] }],
  mistakes: [{ wrong: 'Jeg er en lærer.', right: 'Jeg er lærer.', why: 'Norwegian uses no article before a profession.' }] });

const is = work('is', 19, { title: 'Við hvað vinnur þú? Work', can: ['Ask Við hvað vinnur þú?', 'Say ég er kennari', 'Use vinna sem / vinna á'],
  words: [['starf', 'job; profession'], ['kennari', 'teacher'], ['hjúkrunarfræðingur', 'nurse'], ['verkfræðingur', 'engineer'], ['kokkur', 'cook'], ['sölumaður', 'salesperson'], ['skrifstofa', 'office'], ['laun', 'salary; wages'], ['samstarfsmaður', 'colleague']],
  sum: 'Við hvað vinnur þú? — Ég er kennari (no article); vinna sem (work as); vinna á + dative (á sjúkrahúsi, á skrifstofu).',
  body: ['**Asking**: *Við hvað vinnur þú?* or *Hvað gerir þú?*', '**No article** with a profession: *Ég er kennari*, *Hún er verkfræðingur*.', '**Work as / at**: *Hann vinnur sem kokkur*, *Ég vinn á sjúkrahúsi / á skrifstofu*.'],
  ex: [['Við hvað vinnur þú? — Ég er hjúkrunarfræðingur og vinn á sjúkrahúsi.', 'What do you do? I’m a nurse and work at a hospital.'], ['Bróðir minn vinnur sem verkfræðingur.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: vinnur ___ verkfræðingur', a: ['sem'] }, { p: 'teacher: ___', a: ['kennari'] }, { p: 'salary: ___', a: ['laun'] }] });

const af = work('af', 19, { title: 'Wat is jou werk? Work', can: ['Ask Wat is jou werk?', 'Say ek is ’n onderwyser (with ’n)', 'Use werk as / werk by'],
  words: [['pos', 'job; position'], ['onderwyser', 'teacher'], ['verpleegster', 'nurse'], ['ingenieur', 'engineer'], ['kok', 'cook; chef'], ['verkoopsman', 'salesperson'], ['kantoor', 'office'], ['salaris', 'salary'], ['kollega', 'colleague']],
  sum: 'Wat is jou werk? — Ek is ’n onderwyser (Afrikaans uses ’n with professions); werk as (work as); werk by + company (by ’n bank), werk in + place (in ’n hospitaal).',
  body: ['**Asking**: *Wat is jou werk?* or *Wat doen jy vir ’n lewe?*', '**With ’n**: unlike Dutch, Afrikaans normally says *Ek is ’n onderwyser*, *Sy is ’n verpleegster*.', '**Work as / for / in**: *Hy werk as kok*, *Ek werk by ’n bank*, *Sy werk in ’n hospitaal*.'],
  ex: [['Wat is jou werk? — Ek is ’n verpleegster en ek werk in ’n hospitaal.', 'What do you do? I’m a nurse and I work in a hospital.'], ['My broer werk as ingenieur.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: werk ___ ingenieur', a: ['as'] }, { p: 'salary: ___', a: ['salaris'] }, { p: 'teacher: ___', a: ['onderwyser'] }] });

const sq = work('sq', 17, { title: 'Çfarë pune bën? Work', can: ['Ask Çfarë pune bën?', 'Say jam mësues / mësuese', 'Use punoj si / punoj në'],
  words: [['profesion', 'profession'], ['mësues', 'teacher (m)'], ['infermiere', 'nurse (f)'], ['inxhinier', 'engineer'], ['kuzhinier', 'cook'], ['shitës', 'salesperson'], ['zyrë', 'office'], ['rrogë', 'salary'], ['koleg', 'colleague']],
  sum: 'Çfarë pune bën? — Jam mësues / mësuese (no article); punoj si (work as); punoj në + place (në spital, në zyrë).',
  body: ['**Asking**: *Çfarë pune bën?* (informal), *Çfarë pune bëni?* (polite).', '**No article** with a profession: *Jam mësuese*, *Ai është inxhinier*.', '**Work as / in**: *Punon si kuzhinier*, *Punoj në spital / në zyrë*.'],
  ex: [['Çfarë pune bën? — Jam infermiere, punoj në spital.', 'What do you do? I’m a nurse; I work in a hospital.'], ['Vëllai im punon si inxhinier.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: punon ___ inxhinier', a: ['si'] }, { p: 'in an office: në ___', a: ['zyrë', 'zyre'] }, { p: 'salary: ___', a: ['rrogë', 'rroge'] }] });

const mk = work('mk', 19, { title: 'Што работиш? Work', can: ['Ask Што работиш?', 'Say јас сум учител', 'Use работам како / работам во'],
  words: [['работа', 'work; job', 'rabota'], ['професија', 'profession', 'profesija'], ['учител', 'teacher (m)', 'učitel'], ['медицинска сестра', 'nurse', 'medicinska sestra'], ['инженер', 'engineer', 'inžener'], ['готвач', 'cook', 'gotvač'], ['продавач', 'salesperson', 'prodavač'], ['канцеларија', 'office', 'kancelarija'], ['плата', 'salary', 'plata'], ['колега', 'colleague', 'kolega']],
  sum: 'Што работиш? — Јас сум учител / учителка (no article); работам како (work as); работам во + place (во болница, во канцеларија).',
  body: ['**Asking**: *Што работиш?* (informal), *Што работите?* (polite).', '**No article** with a profession: *Јас сум учител*, *Таа е инженер*.', '**Work as / in**: *Работи како готвач*, *Работам во болница / во канцеларија*.'],
  ex: [['Што работиш? — Јас сум медицинска сестра, работам во болница.', 'Što rabotiš? — Jas sum medicinska sestra, rabotam vo bolnica. — What do you do? I’m a nurse; I work in a hospital.'], ['Брат ми работи како инженер.', 'Brat mi raboti kako inžener. — My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Работи ___ инженер', a: ['како', 'kako'] }, { p: 'I work in a hospital: Работам ___ болница', a: ['во', 'vo'] }, { p: 'salary: ___', a: ['плата', 'plata'] }] });

const be = work('be', 19, { title: 'Кім ты працуеш? Work', can: ['Ask Кім ты працуеш?', 'Say я працую настаўнікам (instrumental)', 'Use працаваць у + locative'],
  words: [['праца', 'work; job', 'praca'], ['прафесія', 'profession', 'prafiesija'], ['настаўнік', 'teacher (m)', 'nastaŭnik'], ['медсястра', 'nurse (f)', 'miedsiastra'], ['інжынер', 'engineer', 'inžynier'], ['кухар', 'cook', 'kuchar'], ['прадавец', 'salesperson', 'pradaviec'], ['офіс', 'office', 'ofis'], ['заробак', 'salary; earnings', 'zarobak'], ['калега', 'colleague', 'kaliega']],
  sum: 'Кім ты працуеш? — працаваць + instrumental = work as (я працую настаўнікам / медсястрой); працаваць у + locative (у бальніцы, у офісе).',
  body: ['**Asking**: *Кім ты працуеш?* (literally “as whom do you work?”), *Дзе ты працуеш?* (where?)', '**Work as** takes the **instrumental**: *Я працую настаўнікам*, *Яна працуе медсястрой*, *Ён працуе інжынерам*.', '**Where**: *у бальніцы, у офісе, у школе* (locative).'],
  ex: [['Кім ты працуеш? — Я працую медсястрой у бальніцы.', 'Kim ty pracuješ? — Ja pracuju miedsiastroj u balnicy. — What do you work as? I work as a nurse in a hospital.'], ['Мой брат працуе інжынерам.', 'Moj brat pracuje inžyneram. — My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: працуе ___', a: ['інжынерам', 'inžyneram', 'inzhyneram'] }, { p: 'salary: ___', a: ['заробак', 'zarobak'] }, { p: 'colleague: ___', a: ['калега', 'kaliega', 'kalega'] }] });

const cs = work('cs', 20, { title: 'Co děláš? Work', can: ['Ask Co děláš? / Jakou máš práci?', 'Say jsem učitel / učitelka', 'Use pracovat jako / pracovat v'],
  words: [['práce', 'work; job'], ['zaměstnání', 'employment; job'], ['učitel', 'teacher (m)'], ['zdravotní sestra', 'nurse'], ['inženýr', 'engineer'], ['kuchař', 'cook'], ['prodavač', 'salesperson'], ['kancelář', 'office'], ['plat', 'salary'], ['kolega', 'colleague']],
  sum: 'Co děláš? — Jsem učitel / učitelka; pracovat jako (work as); pracovat v + locative (v nemocnici, v kanceláři).',
  body: ['**Asking**: *Co děláš?* or *Jakou máš práci?*', '**I am a …**: *Jsem učitel / učitelka*, *Je inženýr*.', '**Work as / in**: *Pracuje jako kuchař*, *Pracuju v nemocnici / v kanceláři*.'],
  ex: [['Co děláš? — Jsem zdravotní sestra, pracuju v nemocnici.', 'What do you do? I’m a nurse; I work in a hospital.'], ['Můj bratr pracuje jako inženýr.', 'My brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: Pracuje ___ inženýr', a: ['jako'] }, { p: 'in an office: v ___', a: ['kanceláři', 'kancelari'] }, { p: 'salary: ___', a: ['plat'] }] });

const hu = work('hu', 18, { title: 'Mivel foglalkozol? Work', can: ['Ask Mivel foglalkozol?', 'Say tanár vagyok (no article)', 'Use -ként (as) and -ban/-ben (in)'],
  words: [['munka', 'work'], ['állás', 'job; position'], ['foglalkozás', 'occupation'], ['tanár', 'teacher'], ['ápoló', 'nurse'], ['mérnök', 'engineer'], ['szakács', 'cook'], ['eladó', 'salesperson'], ['iroda', 'office'], ['fizetés', 'salary'], ['kolléga', 'colleague']],
  sum: 'Mivel foglalkozol? — Tanár vagyok (no article); -ként = as (mérnökként dolgozik); dolgozik + -ban/-ben (kórházban, irodában).',
  body: ['**Asking**: *Mivel foglalkozol?* or *Mi a foglalkozásod?*', '**No article** with a profession: *Tanár vagyok*, *Ő mérnök*.', '**As / in**: *Szakácsként dolgozik*, *Kórházban / irodában dolgozom*.'],
  ex: [['Mivel foglalkozol? — Ápoló vagyok, kórházban dolgozom.', 'What do you do? I’m a nurse; I work in a hospital.'], ['A bátyám mérnökként dolgozik.', 'My older brother works as an engineer.']],
  drills: [{ p: 'He works as an engineer: ___ dolgozik', a: ['mérnökként', 'mernokkent'] }, { p: 'in an office: ___', a: ['irodában', 'irodaban'] }, { p: 'salary: ___', a: ['fizetés', 'fizetes'] }] });

export const EXT_WORK_2 = { ro, ca, gl, sk, hr, sr, sl, bg, et, lv, lt, fi, da, nb, is, af, sq, mk, be, cs, hu };
