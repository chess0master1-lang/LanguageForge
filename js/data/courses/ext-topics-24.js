// Everyday-topic units for Swahili (home, family, directions, school, nature, colours, people, phone, celebrations)
// and Catalan (family, school, nature, colours, people, phone, celebrations).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  home: ['Describing your home: there is, rooms, renting', 'Describe where you live: the rooms, the furniture and the rent.'],
  family: ['Family and relationships', 'Introduce your family and talk about relatives and marriage.'],
  directions: ['Asking the way', 'Ask where places are and follow simple directions.'],
  school: ['School and studying', 'Talk about school, classes, homework and exams.'],
  nature: ['Nature and animals', 'Name animals and features of the landscape.'],
  colours: ['Colours and describing things', 'Name colours and describe things.'],
  people: ['Describing people', 'Describe how people look: tall, short, young, old, hair and eyes.'],
  technology: ['Phone and internet', 'Call someone, send messages and give your number.'],
  culture: ['Celebrations and festivals', 'Wish people well and talk about birthdays, weddings and festivals.'],
};
const LEVEL = { colours: 'A1', technology: 'B1', culture: 'B1' };
const CAT = { directions: 'travel' };

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.key];
    const level = LEVEL[s.key] || 'A2';
    out.units.push({ n, level, title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', CAT[s.key] || s.key, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: n, level, title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const sw = topics('sw', 22,
  { key: 'home', title: 'Nyumbani: home', can: ['Name rooms and furniture', 'Say Kuna meza kubwa jikoni', 'Say Ninapanga nyumba'],
    words: [['chumba', 'room'], ['jiko', 'kitchen; stove'], ['chumba cha kulala', 'bedroom'], ['choo', 'toilet'], ['kitanda', 'bed'], ['dirisha', 'window'], ['kodi', 'rent']],
    sum: 'Kuna meza kubwa jikoni (there’s a big table in the kitchen); Nyumba yangu ina vyumba vitatu (my house has three rooms); Ninapanga nyumba (I rent a house).',
    body: ['**There is**: *kuna*: *Kuna meza kubwa jikoni* (*-ni* = in: *jiko* → *jikoni*).', '**Having rooms**: *Nyumba yangu ina vyumba vitatu* (*chumba* → *vyumba*, ki-/vi- class).', '**Renting**: *Ninapanga nyumba* (*kupanga* = to rent); *Kodi ni shilingi ngapi?* (how much is the rent?).'],
    ex: [['Nyumba yangu ina vyumba vitatu.', 'My house has three rooms.'], ['Kuna meza kubwa jikoni.', 'There’s a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['chumba'] }, { p: 'There is a big table: ___ meza kubwa', a: ['kuna', 'Kuna'] }, { p: 'rent: ___', a: ['kodi'] }] },
  { key: 'family', title: 'Familia yangu: family', can: ['Say Huyu ni mama yangu', 'Ask Una watoto wangapi?', 'Say Nimeoa / Nimeolewa'],
    words: [['bibi', 'grandmother'], ['babu', 'grandfather'], ['mume', 'husband'], ['mke', 'wife'], ['binamu', 'cousin'], ['familia', 'family']],
    sum: 'Huyu ni mama yangu (this is my mother); Una watoto wangapi? (how many children do you have?); Nina watoto wawili (I have two children); Nimeoa (I’m married, said by a man) / Nimeolewa (said by a woman).',
    body: ['**Introducing**: *Huyu ni* + person: *Huyu ni mama yangu*, *Huyu ni bibi yangu*.', '**Children**: *Una watoto wangapi?* — *Nina watoto wawili*.', '**Marriage** has two verbs: a man *anaoa* (marries), a woman *anaolewa* (is married): *Nimeoa* / *Nimeolewa*.'],
    ex: [['Huyu ni bibi yangu.', 'This is my grandmother.'], ['Nimeolewa na nina watoto wawili.', 'I’m married and I have two children.']],
    drills: [{ p: 'grandmother: ___', a: ['bibi'] }, { p: 'How many children do you have?: Una watoto ___?', a: ['wangapi'] }, { p: 'husband: ___', a: ['mume'] }] },
  { key: 'directions', title: 'Iko wapi? Directions', can: ['Ask … iko wapi?', 'Say Nenda moja kwa moja', 'Say geuka kulia / kushoto'],
    words: [['kulia', 'right; on the right', '', 'adv'], ['kushoto', 'left; on the left', '', 'adv'], ['moja kwa moja', 'straight ahead', '', 'adv'], ['kugeuka', 'to turn', '', 'v'], ['mbali', 'far', '', 'adv'], ['barabara', 'road']],
    sum: 'Kituo cha basi kiko wapi? (where is the bus stop?); Nenda moja kwa moja (go straight ahead); Geuka kulia / kushoto (turn right / left); karibu (near), mbali (far).',
    body: ['**Asking**: noun + *iko / kiko / liko wapi?* (agreeing with the noun): *Kituo cha basi kiko wapi?*, *Hoteli iko wapi?*', '**Directions**: *Nenda moja kwa moja*, *Geuka kulia*, *Geuka kushoto*; *kisha* = then.', '**Near and far**: *Iko karibu* (it’s near), *Iko mbali* (it’s far).'],
    ex: [['Kituo cha basi kiko wapi?', 'Where is the bus stop?'], ['Nenda moja kwa moja, kisha geuka kushoto.', 'Go straight ahead, then turn left.']],
    drills: [{ p: 'right: ___', a: ['kulia'] }, { p: 'far: ___', a: ['mbali'] }, { p: 'Where is the hotel?: Hoteli iko ___?', a: ['wapi'] }] },
  { key: 'school', title: 'Shuleni: school', can: ['Say Ninajifunza Kiswahili', 'Say Nina mtihani kesho', 'Name classroom things'],
    words: [['shule', 'school'], ['darasa', 'class; classroom'], ['kazi ya nyumbani', 'homework'], ['mtihani', 'exam'], ['kalamu', 'pen'], ['kuandika', 'to write', '', 'v'], ['kujifunza', 'to learn', '', 'v']],
    sum: 'Ninajifunza Kiswahili (I’m learning Swahili); Nina mtihani kesho (I have an exam tomorrow); shuleni (at school).',
    body: ['**Learning**: *kujifunza* (to teach oneself): *Ninajifunza Kiswahili*; to teach is *kufundisha*.', '**At school**: *shule* → *shuleni*; *darasani* (in class).', '**Exams and homework**: *Nina mtihani kesho*; *Ninafanya kazi ya nyumbani* (I’m doing homework).'],
    ex: [['Ninajifunza Kiswahili shuleni.', 'I’m learning Swahili at school.'], ['Nina mtihani kesho.', 'I have an exam tomorrow.']],
    drills: [{ p: 'school: ___', a: ['shule'] }, { p: 'exam: ___', a: ['mtihani'] }, { p: 'pen: ___', a: ['kalamu'] }] },
  { key: 'nature', title: 'Wanyama na mazingira: nature', can: ['Name animals', 'Name mountains, rivers and the sea', 'Say Niliona tembo'],
    words: [['mbwa', 'dog'], ['paka', 'cat'], ['ng’ombe', 'cow; cattle'], ['ndege', 'bird; aeroplane'], ['simba', 'lion'], ['tembo', 'elephant'], ['mlima', 'mountain'], ['mto', 'river'], ['bahari', 'sea; ocean']],
    sum: 'Niliona tembo na simba mbugani (I saw elephants and lions in the national park); Mlima Kilimanjaro ni mrefu sana (Mount Kilimanjaro is very high).',
    body: ['**Seeing**: *Niliona* + noun: *Niliona tembo na simba*; *mbuga* (savanna; national park) → *mbugani*.', '**Animal nouns** take *wa-* agreement whatever their class: *simba wakubwa* (big lions).', '**Landscape**: *mlima* (mountain), *mto* (river), *bahari* (sea); *ndege* means both bird and aeroplane.'],
    ex: [['Niliona tembo na simba mbugani.', 'I saw elephants and lions in the national park.'], ['Mlima Kilimanjaro ni mrefu sana.', 'Mount Kilimanjaro is very high.']],
    drills: [{ p: 'dog: ___', a: ['mbwa'] }, { p: 'mountain: ___', a: ['mlima'] }, { p: 'sea: ___', a: ['bahari'] }] },
  { key: 'colours', title: 'Rangi: colours', can: ['Name colours', 'Make colours agree: gari jekundu', 'Ask Rangi gani?'],
    words: [['rangi', 'colour'], ['-ekundu', 'red', '', 'adj'], ['-eusi', 'black', '', 'adj'], ['-eupe', 'white', '', 'adj'], ['buluu', 'blue', '', 'adj'], ['kijani', 'green', '', 'adj'], ['njano', 'yellow', '', 'adj']],
    sum: 'Some colours agree with the noun: gari jekundu (a red car), nyumba nyeupe (a white house), viatu vyeusi (black shoes); others never change: buluu, kijani, njano; Rangi gani? (what colour?).',
    body: ['**Agreeing colours**: *-ekundu*, *-eusi*, *-eupe* take the noun’s prefix: *gari jekundu*, *nyumba nyeupe*, *viatu vyeusi*.', '**Fixed colours** (nouns used as colours): *buluu*, *kijani* (“leaf”), *njano*: *shati la kijani* (a green shirt).', '**Asking**: *Ni rangi gani?* (what colour is it?).'],
    ex: [['Nina gari jekundu.', 'I have a red car.'], ['Nyumba yetu ni nyeupe.', 'Our house is white.']],
    drills: [{ p: 'colour: ___', a: ['rangi'] }, { p: 'a red car: gari ___', a: ['jekundu'] }, { p: 'green: ___', a: ['kijani'] }] },
  { key: 'people', title: 'Anaonekanaje? Describing people', can: ['Say Baba yangu ni mrefu', 'Say Ana nywele ndefu', 'Use -refu, -fupi, -zee'],
    words: [['-fupi', 'short', '', 'adj'], ['-zee', 'old (of people)', '', 'adj'], ['kijana', 'young person'], ['nywele', 'hair'], ['macho', 'eyes']],
    sum: 'Baba yangu ni mrefu (my father is tall); Ana nywele ndefu (she has long hair); Anaonekanaje? (what does he/she look like?).',
    body: ['**“Is” + description** with *ni* and agreement: *Baba yangu ni mrefu*, *Dada yangu ni mfupi* (my sister is short).', '**Hair and eyes**: *Ana nywele ndefu* (*-refu* → *ndefu* with n-class nouns), *Ana macho makubwa* (he has big eyes).', '**Age**: *mzee* (an elder, a respected old person); *kijana* (a young person).'],
    ex: [['Baba yangu ni mrefu sana.', 'My father is very tall.'], ['Dada yangu ana nywele ndefu.', 'My sister has long hair.']],
    drills: [{ p: 'tall (a person): m___', a: ['refu', 'mrefu'] }, { p: 'hair: ___', a: ['nywele'] }, { p: 'young person: ___', a: ['kijana'] }] },
  { key: 'technology', title: 'Simu na mtandao: phone and internet', can: ['Say Nitakupigia simu kesho', 'Say Nitumie ujumbe', 'Ask for a namba ya simu'],
    words: [['simu', 'phone'], ['ujumbe', 'message'], ['barua pepe', 'email'], ['mtandao', 'internet; network'], ['namba', 'number'], ['kutuma', 'to send', '', 'v']],
    sum: 'Nitakupigia simu kesho (I’ll call you tomorrow); Nitumie ujumbe (send me a message); Namba yako ya simu ni ipi? (what’s your phone number?).',
    body: ['**Calling**: *kupiga simu* (to “strike” the phone); *Nitakupigia simu* (I’ll call you: *-ku-* = you, *-i-* = for).', '**Messages**: *Nitumie ujumbe* (send me a message: *-ni-* = me); *barua pepe* (email: “wind letter”).', '**Numbers**: *Namba yako ya simu ni ipi?*; *Hakuna mtandao* (there’s no network).'],
    ex: [['Nitakupigia simu kesho.', 'I’ll call you tomorrow.'], ['Nitumie ujumbe ukifika.', 'Send me a message when you arrive.']],
    drills: [{ p: 'message: ___', a: ['ujumbe'] }, { p: 'email: barua ___', a: ['pepe'] }, { p: 'Send me a message: ___ ujumbe', a: ['nitumie', 'Nitumie'] }] },
  { key: 'culture', title: 'Sherehe: celebrations', can: ['Say Heri ya siku ya kuzaliwa!', 'Talk about harusi', 'Say Idi njema!'],
    words: [['sherehe', 'celebration; party'], ['siku ya kuzaliwa', 'birthday'], ['harusi', 'wedding'], ['zawadi', 'gift'], ['Krismasi', 'Christmas'], ['Idi', 'Eid']],
    sum: 'Heri ya siku ya kuzaliwa! (happy birthday!); Idi njema! (happy Eid!); Krismasi njema! (merry Christmas!); Tutaenda harusini (we’ll go to the wedding).',
    body: ['**Wishes**: *Heri ya siku ya kuzaliwa!*, *Krismasi njema!*, *Idi njema!*, *Heri ya mwaka mpya!* (happy new year!).', '**Weddings**: *harusi* → *harusini* (at the wedding); coastal weddings feature *taarab* music.', '**Gifts**: *zawadi*: *Nimekuletea zawadi* (I’ve brought you a gift).'],
    ex: [['Heri ya siku ya kuzaliwa!', 'Happy birthday!'], ['Tutaenda harusini Jumamosi.', 'We’ll go to the wedding on Saturday.']],
    drills: [{ p: 'gift: ___', a: ['zawadi'] }, { p: 'wedding: ___', a: ['harusi'] }, { p: 'Happy birthday!: ___ ya siku ya kuzaliwa!', a: ['heri', 'Heri'] }] });

const ca = topics('ca', 25,
  { key: 'family', title: 'La meva família: family', can: ['Say Aquesta és la meva mare', 'Ask Tens fills?', 'Say Estic casat / casada'],
    words: [['àvia', 'grandmother'], ['avi', 'grandfather'], ['marit', 'husband'], ['dona', 'wife; woman'], ['fill', 'son; child'], ['filla', 'daughter'], ['cosí', 'cousin'], ['casat', 'married', '', 'adj']],
    sum: 'Aquesta és la meva mare (this is my mother); Tens fills? (do you have children?); Tinc dos fills (I have two children); Estic casat / casada (I’m married).',
    body: ['**Introducing**: *Aquest és el meu pare*, *Aquesta és la meva àvia*.', '**Children**: *Tens fills?* — *Tinc dos fills* (*fills* covers sons and daughters).', '**Marriage**: *Estic casat* (man), *Estic casada* (woman); *el meu marit*, *la meva dona*.'],
    ex: [['Aquesta és la meva àvia.', 'This is my grandmother.'], ['Estic casada i tinc dos fills.', 'I’m married and I have two children.']],
    drills: [{ p: 'grandmother: ___', a: ['àvia', 'avia'] }, { p: 'married (man): ___', a: ['casat'] }, { p: 'Do you have children?: Tens ___?', a: ['fills'] }] },
  { key: 'school', title: 'A l’escola: school', can: ['Say Aprenc català', 'Say Demà tinc un examen', 'Name classroom things'],
    words: [['escola', 'school'], ['classe', 'class'], ['deures', 'homework'], ['examen', 'exam'], ['bolígraf', 'pen'], ['aprendre', 'to learn', '', 'v'], ['escriure', 'to write', '', 'v']],
    sum: 'Aprenc català a l’escola (I’m learning Catalan at school); Demà tinc un examen (tomorrow I have an exam); fer els deures (to do homework).',
    body: ['**Learning**: *aprendre* → *aprenc* (I learn), *aprens*, *aprèn*.', '**Homework** is plural: *Faig els deures* (I’m doing my homework).', '**Exams**: *Demà tinc un examen*; *aprovar* (to pass), *suspendre* (to fail).'],
    ex: [['Aprenc català a l’escola.', 'I’m learning Catalan at school.'], ['Demà tinc un examen.', 'Tomorrow I have an exam.']],
    drills: [{ p: 'homework: ___', a: ['deures'] }, { p: 'exam: ___', a: ['examen'] }, { p: 'I learn Catalan: ___ català', a: ['aprenc'] }] },
  { key: 'nature', title: 'La natura: nature', can: ['Name animals', 'Name mountains, rivers and the sea', 'Say M’agrada anar a la muntanya'],
    words: [['gos', 'dog'], ['gat', 'cat'], ['vaca', 'cow'], ['ocell', 'bird'], ['muntanya', 'mountain'], ['riu', 'river'], ['arbre', 'tree'], ['mar', 'sea']],
    sum: 'M’agrada anar a la muntanya (I like going to the mountains); He vist un ocell (I’ve seen a bird); el mar (the sea).',
    body: ['**Outings**: *anar a la muntanya* (to go to the mountains), *anar a la platja* (to the beach).', '**Seeing**: *He vist un ocell a l’arbre* (I’ve seen a bird in the tree).', '**Gender**: *el mar* is usually masculine, but poets and sailors also say *la mar*.'],
    ex: [['M’agrada anar a la muntanya els caps de setmana.', 'I like going to the mountains at weekends.'], ['He vist un ocell a l’arbre.', 'I’ve seen a bird in the tree.']],
    drills: [{ p: 'dog: ___', a: ['gos'] }, { p: 'bird: ___', a: ['ocell'] }, { p: 'sea: ___', a: ['mar'] }] },
  { key: 'colours', title: 'Els colors: colours', can: ['Name colours', 'Make colours agree: vermell / vermella', 'Ask De quin color és?'],
    words: [['color', 'colour'], ['vermell', 'red', '', 'adj'], ['negre', 'black', '', 'adj'], ['blanc', 'white', '', 'adj'], ['blau', 'blue', '', 'adj'], ['verd', 'green', '', 'adj'], ['groc', 'yellow', '', 'adj']],
    sum: 'Colours agree: un cotxe vermell, una camisa vermella; blanc → blanca, blau → blava, groc → groga; De quin color és? (what colour is it?).',
    body: ['**After the noun, agreeing**: *un cotxe vermell*, *una camisa vermella*, *uns pantalons negres*.', '**Spelling changes in the feminine**: *blanc → blanca*, *blau → blava*, *groc → groga*.', '**Asking**: *De quin color és?*'],
    ex: [['Tinc un cotxe vermell.', 'I have a red car.'], ['De quin color és la teva jaqueta?', 'What colour is your jacket?']],
    drills: [{ p: 'red: ___', a: ['vermell'] }, { p: 'colour: ___', a: ['color'] }, { p: 'a yellow shirt: una camisa ___', a: ['groga'] }] },
  { key: 'people', title: 'Com és? Describing people', can: ['Say El meu pare és alt', 'Say Té els cabells llargs', 'Use alt, baix, jove'],
    words: [['alt', 'tall', '', 'adj'], ['baix', 'short', '', 'adj'], ['jove', 'young', '', 'adj'], ['cabells', 'hair'], ['ulls', 'eyes'], ['ros', 'blond', '', 'adj']],
    sum: 'El meu pare és alt (my father is tall); Té els cabells llargs (she has long hair); Com és? (what is he/she like?).',
    body: ['**Description with ser**: *El meu pare és alt*, *La meva germana és jove*.', '**Hair and eyes with tenir**: *Té els cabells llargs* (hair is plural in Catalan), *Té els ulls blaus*.', '**Asking**: *Com és?* (what is he/she like?).'],
    ex: [['El meu pare és molt alt.', 'My father is very tall.'], ['La meva germana té els cabells llargs.', 'My sister has long hair.']],
    drills: [{ p: 'tall: ___', a: ['alt'] }, { p: 'short: ___', a: ['baix'] }, { p: 'eyes: ___', a: ['ulls'] }] },
  { key: 'technology', title: 'El mòbil i internet: phone and internet', can: ['Say Et trucaré demà', 'Say Envia’m un missatge', 'Ask Quin és el teu número?'],
    words: [['mòbil', 'mobile phone'], ['missatge', 'message'], ['correu electrònic', 'email'], ['número', 'number'], ['enviar', 'to send', '', 'v'], ['trucar', 'to phone', '', 'v']],
    sum: 'Et trucaré demà (I’ll call you tomorrow); Envia’m un missatge (send me a message); Quin és el teu número de telèfon? (what’s your phone number?).',
    body: ['**Calling**: *trucar* (to phone): *Et trucaré demà*.', '**Messages**: *Envia’m un missatge quan arribis* (send me a message when you arrive: subjunctive after *quan* for the future).', '**Numbers**: *Quin és el teu número de telèfon?*; *el correu electrònic* (email).'],
    ex: [['Et trucaré demà.', 'I’ll call you tomorrow.'], ['Envia’m un missatge quan arribis.', 'Send me a message when you arrive.']],
    drills: [{ p: 'message: ___', a: ['missatge'] }, { p: 'to phone: ___', a: ['trucar'] }, { p: 'Send me a message: ___’m un missatge', a: ['envia', 'Envia'] }] },
  { key: 'culture', title: 'Festes i tradicions: celebrations', can: ['Say Per molts anys!', 'Say Bon Nadal!', 'Talk about Sant Jordi and the castellers'],
    words: [['aniversari', 'birthday'], ['casament', 'wedding'], ['regal', 'gift'], ['Nadal', 'Christmas'], ['Sant Jordi', 'Saint George’s Day (23 April)'], ['castellers', 'castellers (human-tower builders)']],
    sum: 'Per molts anys! (happy birthday!); Bon Nadal! (merry Christmas!); Per Sant Jordi regalem llibres i roses (on Sant Jordi we give books and roses).',
    body: ['**Wishes**: *Per molts anys!* (happy birthday: “for many years”), *Bon Nadal!*, *Bon any nou!*', '**Sant Jordi** (23 April): people give each other books and roses.', '**Festes majors**: town festivals with *castellers* (human towers), *gegants* (giants) and *correfocs* (fire runs).'],
    ex: [['Per molts anys!', 'Happy birthday!'], ['Per Sant Jordi regalem llibres i roses.', 'On Sant Jordi we give books and roses.']],
    drills: [{ p: 'gift: ___', a: ['regal'] }, { p: 'Christmas: ___', a: ['Nadal', 'nadal'] }, { p: 'wedding: ___', a: ['casament'] }] });

export const EXT_TOPICS_24 = { sw, ca };
