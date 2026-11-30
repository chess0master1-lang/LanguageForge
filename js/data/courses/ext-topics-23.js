// Family, directions, school, nature, colours, people, phone and celebrations units for Welsh and Irish (plus home for Irish).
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

const cy = topics('cy', 23,
  { key: 'family', title: 'Dyma fy nheulu: family', can: ['Say Dyma fy nhad', 'Ask Oes plant gyda ti?', 'Say Dw i’n briod'],
    words: [['mam-gu', 'grandmother (South Wales)'], ['nain', 'grandmother (North Wales)'], ['tad-cu', 'grandfather (South Wales)'], ['taid', 'grandfather (North Wales)'], ['gŵr', 'husband; man'], ['gwraig', 'wife; woman'], ['plentyn', 'child'], ['priod', 'married', '', 'adj']],
    sum: 'Dyma fy nhad (this is my father: fy + nasal mutation); Oes plant gyda ti? (do you have children?); Mae dau o blant gyda fi (I have two children); Dw i’n briod (I’m married).',
    body: ['**Introducing**: *Dyma* + person: *Dyma fy mam*, *Dyma fy nhad* (*tad* → *nhad*: nasal mutation after *fy*).', '**Children**: *Oes plant gyda ti?* (South) / *Oes gen ti blant?* (North) — *Mae dau o blant gyda fi*.', '**Grandparents** differ by region: *mam-gu* and *tad-cu* in the south, *nain* and *taid* in the north; married: *Dw i’n briod*.'],
    ex: [['Dyma fy nhad-cu a fy mam-gu.', 'This is my grandfather and my grandmother.'], ['Dw i’n briod ac mae dau o blant gyda fi.', 'I’m married and I have two children.']],
    drills: [{ p: 'grandmother (South Wales): mam-___', a: ['gu', 'mam-gu'] }, { p: 'my father: fy ___', a: ['nhad'] }, { p: 'married: ___', a: ['priod'] }] },
  { key: 'directions', title: 'Ble mae’r orsaf? Directions', can: ['Ask Ble mae’r …?', 'Say Ewch yn syth ymlaen', 'Say ar y dde, ar y chwith'],
    words: [['ar y dde', 'on the right', '', 'adv'], ['ar y chwith', 'on the left', '', 'adv'], ['syth ymlaen', 'straight on', '', 'adv'], ['troi', 'to turn', '', 'v'], ['agos', 'near', '', 'adj'], ['pell', 'far', '', 'adj'], ['heol', 'road']],
    sum: 'Ble mae’r orsaf? (where is the station?); Ewch yn syth ymlaen (go straight on); Trowch i’r dde / i’r chwith (turn right / left); agos (near), pell (far).',
    body: ['**Asking**: *Ble mae’r …?*: *Ble mae’r orsaf?*, *Ble mae’r banc?*', '**Directions**: *Ewch yn syth ymlaen*, *Trowch i’r dde*, *Trowch i’r chwith*; after *a* (and), *troi* takes the aspirate mutation: *a throwch*.', '**Near and far**: *Mae e’n agos* (it’s near), *Mae e’n bell* (it’s far: *pell* → *bell* after *yn*).'],
    ex: [['Ble mae’r orsaf, os gwelwch yn dda?', 'Where is the station, please?'], ['Ewch yn syth ymlaen a throwch i’r chwith.', 'Go straight on and turn left.']],
    drills: [{ p: 'on the right: ar y ___', a: ['dde'] }, { p: 'far: ___', a: ['pell'] }, { p: 'Where is the station?: ___ mae’r orsaf?', a: ['ble', 'Ble'] }] },
  { key: 'school', title: 'Yn yr ysgol: school', can: ['Say Dw i’n dysgu Cymraeg', 'Say Mae arholiad gyda fi yfory', 'Name classroom things'],
    words: [['ysgol', 'school'], ['dosbarth', 'class'], ['gwaith cartref', 'homework'], ['arholiad', 'exam'], ['beiro', 'pen'], ['ysgrifennu', 'to write', '', 'v']],
    sum: 'Dw i’n dysgu Cymraeg (I’m learning Welsh); Mae arholiad gyda fi yfory (I have an exam tomorrow); gwaith cartref (homework).',
    body: ['**Learning and teaching** are one verb: *dysgu*: *Dw i’n dysgu Cymraeg*; *Mae hi’n dysgu plant* (she teaches children).', '**Exams**: *Mae arholiad gyda fi yfory*; *pasio’r arholiad* (to pass the exam).', '**In class**: *beiro* (pen), *ysgrifennu* (to write): *Ysgrifennwch eich enw* (write your name).'],
    ex: [['Dw i’n dysgu Cymraeg yn yr ysgol.', 'I’m learning Welsh at school.'], ['Mae arholiad gyda fi yfory.', 'I have an exam tomorrow.']],
    drills: [{ p: 'school: ___', a: ['ysgol'] }, { p: 'exam: ___', a: ['arholiad'] }, { p: 'homework: gwaith ___', a: ['cartref'] }] },
  { key: 'nature', title: 'Byd natur: nature', can: ['Name animals', 'Name mountains, rivers and the sea', 'Say Gwelais i …'],
    words: [['cath', 'cat'], ['dafad', 'sheep'], ['buwch', 'cow'], ['aderyn', 'bird'], ['mynydd', 'mountain'], ['afon', 'river'], ['coeden', 'tree'], ['môr', 'sea']],
    sum: 'Mae llawer o ddefaid ar y mynydd (there are lots of sheep on the mountain); Gwelais i farcud coch (I saw a red kite); mynydd, afon, môr.',
    body: ['**Lots of**: *llawer o* + soft mutation: *llawer o ddefaid* (*defaid*, sheep).', '**Seeing**: *Gwelais i* + soft-mutated object: *Gwelais i farcud coch* (*barcud* → *farcud*).', '**Landscape**: *mynydd* (mountain), *afon* (river), *môr* (sea): Yr Wyddfa is the highest mountain in Wales.'],
    ex: [['Mae llawer o ddefaid ar y mynydd.', 'There are lots of sheep on the mountain.'], ['Gwelais i farcud coch uwchben yr afon.', 'I saw a red kite above the river.']],
    drills: [{ p: 'sheep (one): ___', a: ['dafad'] }, { p: 'mountain: ___', a: ['mynydd'] }, { p: 'sea: ___', a: ['môr', 'mor'] }] },
  { key: 'colours', title: 'Lliwiau: colours', can: ['Name colours', 'Put colours after the noun', 'Mutate after feminine nouns: ffrog las'],
    words: [['lliw', 'colour'], ['coch', 'red', '', 'adj'], ['du', 'black', '', 'adj'], ['gwyn', 'white', '', 'adj'], ['glas', 'blue', '', 'adj'], ['gwyrdd', 'green', '', 'adj'], ['melyn', 'yellow', '', 'adj']],
    sum: 'Colours follow the noun: car coch (a red car); after a feminine noun they mutate: ffrog las (a blue dress: glas → las); Pa liw yw e? (what colour is it?).',
    body: ['**After the noun**: *car coch*, *tŷ gwyn* (a white house).', '**Feminine nouns** soft-mutate the adjective: *ffrog* (dress, feminine) → *ffrog las*, *ffrog goch*.', '**Asking**: *Pa liw yw e?* (*lliw* → *liw* after *pa*).'],
    ex: [['Mae car coch gyda fi.', 'I have a red car.'], ['Mae hi’n gwisgo ffrog las.', 'She’s wearing a blue dress.']],
    drills: [{ p: 'red: ___', a: ['coch'] }, { p: 'colour: ___', a: ['lliw'] }, { p: 'a blue dress: ffrog ___', a: ['las'] }] },
  { key: 'people', title: 'Sut un yw e? Describing people', can: ['Say Mae fy nhad yn dal', 'Say Mae gwallt hir gyda hi', 'Put hen before the noun'],
    words: [['tal', 'tall', '', 'adj'], ['byr', 'short', '', 'adj'], ['ifanc', 'young', '', 'adj'], ['hen', 'old', '', 'adj'], ['gwallt', 'hair'], ['llygaid', 'eyes']],
    sum: 'Mae fy nhad yn dal (my father is tall: tal → dal after yn); Mae gwallt hir gyda hi (she has long hair); hen comes before the noun: hen ddyn (an old man).',
    body: ['**“Is” + description**: *yn* + soft mutation: *Mae fy nhad yn dal*, *Mae hi’n ifanc* (she is young).', '**Hair and eyes**: *Mae gwallt hir gyda hi* (she has long hair), *Mae llygaid glas gyda fe* (he has blue eyes).', '**hen** comes before the noun and mutates it: *hen ddyn* (an old man), *hen dŷ* (an old house).'],
    ex: [['Mae fy nhad yn dal iawn.', 'My father is very tall.'], ['Mae gwallt hir gyda fy chwaer.', 'My sister has long hair.']],
    drills: [{ p: 'tall: ___', a: ['tal'] }, { p: 'My father is tall: Mae fy nhad yn ___', a: ['dal'] }, { p: 'hair: ___', a: ['gwallt'] }] },
  { key: 'technology', title: 'Ffôn a’r we: phone and internet', can: ['Say Wna i dy ffonio di yfory', 'Say Anfona neges ata i', 'Ask Beth yw dy rif ffôn di?'],
    words: [['ffôn', 'phone'], ['neges', 'message'], ['ebost', 'email'], ['rhyngrwyd', 'internet'], ['rhif', 'number'], ['anfon', 'to send', '', 'v']],
    sum: 'Wna i dy ffonio di yfory (I’ll phone you tomorrow); Anfona neges ata i (send me a message); Beth yw dy rif ffôn di? (what’s your phone number?).',
    body: ['**Phoning**: *ffonio*: *Wna i dy ffonio di yfory* (I’ll phone you tomorrow).', '**Messages**: *Anfona neges ata i* (send me a message); *ebost* (email).', '**Numbers**: *Beth yw dy rif ffôn di?* (*rhif* → *rif* after *dy*).'],
    ex: [['Wna i dy ffonio di yfory.', 'I’ll phone you tomorrow.'], ['Anfona neges ata i pan fyddi di’n cyrraedd.', 'Send me a message when you arrive.']],
    drills: [{ p: 'message: ___', a: ['neges'] }, { p: 'to send: ___', a: ['anfon'] }, { p: 'What’s your phone number?: Beth yw dy ___ ffôn di?', a: ['rif'] }] },
  { key: 'culture', title: 'Dathlu: celebrations', can: ['Say Pen-blwydd hapus!', 'Say Nadolig Llawen!', 'Talk about the Eisteddfod'],
    words: [['pen-blwydd', 'birthday'], ['priodas', 'wedding'], ['anrheg', 'gift'], ['Nadolig', 'Christmas'], ['eisteddfod', 'eisteddfod (festival of music and poetry)'], ['Dydd Gŵyl Dewi', 'St David’s Day (1 March)']],
    sum: 'Pen-blwydd hapus! (happy birthday!); Nadolig Llawen! (merry Christmas!); Blwyddyn Newydd Dda! (happy new year!); the Eisteddfod.',
    body: ['**Wishes**: *Pen-blwydd hapus!*, *Nadolig Llawen!*, *Blwyddyn Newydd Dda!*', '**The Eisteddfod**: the *Eisteddfod Genedlaethol* (National Eisteddfod) is a week-long festival of music, poetry and competition, held in a different place each year.', '**St David’s Day** (*Dydd Gŵyl Dewi*, 1 March): children wear daffodils or leeks.'],
    ex: [['Pen-blwydd hapus!', 'Happy birthday!'], ['Dw i’n mynd i’r Eisteddfod Genedlaethol eleni.', 'I’m going to the National Eisteddfod this year.']],
    drills: [{ p: 'gift: ___', a: ['anrheg'] }, { p: 'wedding: ___', a: ['priodas'] }, { p: 'Happy birthday!: Pen-blwydd ___!', a: ['hapus'] }] });

const ga = topics('ga', 22,
  { key: 'home', title: 'Sa bhaile: home', can: ['Name rooms and furniture', 'Say Tá bord mór sa chistin', 'Say Tá árasán ar cíos agam'],
    words: [['seomra', 'room'], ['cistin', 'kitchen'], ['seomra leapa', 'bedroom'], ['seomra folctha', 'bathroom'], ['leaba', 'bed'], ['cathaoir', 'chair'], ['fuinneog', 'window'], ['cíos', 'rent']],
    sum: 'Tá bord mór sa chistin (there’s a big table in the kitchen: sa + lenition); Tá trí sheomra leapa sa teach (there are three bedrooms in the house); ar cíos (rented).',
    body: ['**There is / are**: *Tá* + noun + place: *Tá bord mór sa chistin* (*sa* lenites: *cistin* → *chistin*).', '**Counting rooms**: *trí sheomra leapa* (numbers 3–6 lenite a singular noun).', '**Renting**: *Tá árasán ar cíos agam* (I rent a flat); *Cé mhéad an cíos?* (how much is the rent?).'],
    ex: [['Tá bord mór sa chistin.', 'There’s a big table in the kitchen.'], ['Tá trí sheomra leapa sa teach.', 'There are three bedrooms in the house.']],
    drills: [{ p: 'kitchen: ___', a: ['cistin'] }, { p: 'window: ___', a: ['fuinneog'] }, { p: 'rent: ___', a: ['cíos', 'cios'] }] },
  { key: 'family', title: 'Mo theaghlach: family', can: ['Say Seo í mo mháthair', 'Ask An bhfuil páistí agat?', 'Say Táim pósta'],
    words: [['seanmháthair', 'grandmother'], ['seanathair', 'grandfather'], ['fear céile', 'husband'], ['bean chéile', 'wife'], ['páiste', 'child'], ['col ceathrar', 'cousin'], ['pósta', 'married', '', 'adj']],
    sum: 'Seo í mo mháthair (this is my mother); An bhfuil páistí agat? (do you have children?); Tá beirt pháistí agam (I have two children); Táim pósta (I’m married).',
    body: ['**Introducing**: *Seo í mo mháthair* (this is my mother), *Seo é m’athair* (this is my father); *mo* lenites.', '**Children**: *An bhfuil páistí agat?* — *Tá beirt pháistí agam* (*beirt* is used for two people and lenites).', '**Marriage**: *Táim pósta*; *m’fhear céile* (my husband), *mo bhean chéile* (my wife).'],
    ex: [['Seo í mo sheanmháthair.', 'This is my grandmother.'], ['Táim pósta agus tá beirt pháistí agam.', 'I’m married and I have two children.']],
    drills: [{ p: 'grandmother: ___', a: ['seanmháthair', 'seanmhathair'] }, { p: 'I’m married: Táim ___', a: ['pósta', 'posta'] }, { p: 'Do you have children?: An bhfuil páistí ___?', a: ['agat'] }] },
  { key: 'directions', title: 'Cá bhfuil …? Directions', can: ['Ask Cá bhfuil an stáisiún?', 'Say Téigh díreach ar aghaidh', 'Say cas ar dheis, cas ar chlé'],
    words: [['ar dheis', 'on the right; to the right', '', 'adv'], ['ar chlé', 'on the left; to the left', '', 'adv'], ['díreach ar aghaidh', 'straight ahead', '', 'adv'], ['cas', 'turn', '', 'v'], ['gar', 'near', '', 'adj'], ['i bhfad', 'far', '', 'adv'], ['bóthar', 'road']],
    sum: 'Cá bhfuil an stáisiún? (where is the station?); Téigh díreach ar aghaidh (go straight ahead); Cas ar dheis / ar chlé (turn right / left); gar do (near), i bhfad (far).',
    body: ['**Asking**: *Cá bhfuil …?*: *Cá bhfuil an stáisiún?*, *Cá bhfuil an banc?*', '**Directions**: *Téigh díreach ar aghaidh*, *Cas ar dheis*, *Cas ar chlé*.', '**Near and far**: *Tá sé gar don bhaile* (it’s near the town), *Tá sé i bhfad ó seo* (it’s far from here).'],
    ex: [['Cá bhfuil an stáisiún, le do thoil?', 'Where is the station, please?'], ['Téigh díreach ar aghaidh agus cas ar chlé.', 'Go straight ahead and turn left.']],
    drills: [{ p: 'on the right: ar ___', a: ['dheis'] }, { p: 'turn: ___', a: ['cas'] }, { p: 'Where is …?: Cá ___ …?', a: ['bhfuil'] }] },
  { key: 'school', title: 'Ar scoil: school', can: ['Say Táim ag foghlaim Gaeilge', 'Say Tá scrúdú agam amárach', 'Name classroom things'],
    words: [['scoil', 'school'], ['rang', 'class'], ['obair bhaile', 'homework'], ['scrúdú', 'exam'], ['peann', 'pen'], ['foghlaim', 'to learn; learning', '', 'v']],
    sum: 'Táim ag foghlaim Gaeilge (I’m learning Irish); Tá scrúdú agam amárach (I have an exam tomorrow); obair bhaile (homework).',
    body: ['**Learning**: *Táim ag foghlaim Gaeilge*; teaching is *múineadh*: *Tá sí ag múineadh* (she is teaching).', '**Exams** are “at” you: *Tá scrúdú agam amárach*.', '**In class**: *peann* (pen), *scríobh* (write): *Scríobh d’ainm* (write your name).'],
    ex: [['Táim ag foghlaim Gaeilge ar scoil.', 'I’m learning Irish at school.'], ['Tá scrúdú agam amárach.', 'I have an exam tomorrow.']],
    drills: [{ p: 'school: ___', a: ['scoil'] }, { p: 'exam: ___', a: ['scrúdú', 'scrudu'] }, { p: 'homework: obair ___', a: ['bhaile'] }] },
  { key: 'nature', title: 'An dúlra: nature', can: ['Name animals', 'Name mountains, rivers and the sea', 'Say Chonaic mé …'],
    words: [['bó', 'cow'], ['caora', 'sheep'], ['éan', 'bird'], ['sliabh', 'mountain'], ['abhainn', 'river'], ['crann', 'tree'], ['farraige', 'sea']],
    sum: 'Tá a lán caorach ar an sliabh (there are a lot of sheep on the mountain); Chonaic mé éan mór (I saw a big bird); sliabh, abhainn, farraige.',
    body: ['**A lot of**: *a lán* + genitive: *a lán caorach* (a lot of sheep).', '**Seeing**: *Chonaic mé* + noun: *Chonaic mé éan mór*.', '**Landscape**: *sliabh* (mountain), *abhainn* (river), *farraige* (sea); many place names begin with *Sliabh* or *Abhainn*.'],
    ex: [['Tá a lán caorach ar an sliabh.', 'There are a lot of sheep on the mountain.'], ['Chonaic mé éan mór cois na habhann.', 'I saw a big bird beside the river.']],
    drills: [{ p: 'sheep: ___', a: ['caora'] }, { p: 'tree: ___', a: ['crann'] }, { p: 'sea: ___', a: ['farraige'] }] },
  { key: 'colours', title: 'Dathanna: colours', can: ['Name colours', 'Put colours after the noun', 'Lenite after feminine nouns: léine ghorm'],
    words: [['dath', 'colour'], ['dearg', 'red', '', 'adj'], ['dubh', 'black', '', 'adj'], ['bán', 'white', '', 'adj'], ['gorm', 'blue', '', 'adj'], ['glas', 'green (of nature); grey', '', 'adj'], ['buí', 'yellow', '', 'adj']],
    sum: 'Colours follow the noun: carr dearg (a red car); after a feminine noun they lenite: léine ghorm (a blue shirt); Cén dath atá air? (what colour is it?).',
    body: ['**After the noun**: *carr dearg*, *teach bán* (a white house).', '**Feminine nouns lenite** the adjective: *léine* (shirt) → *léine ghorm*, *léine dhearg*.', '**Green**: *glas* for nature (grass, fields); *uaine* for bright, artificial green.'],
    ex: [['Tá carr dearg agam.', 'I have a red car.'], ['Tá léine ghorm uirthi.', 'She’s wearing a blue shirt.']],
    drills: [{ p: 'red: ___', a: ['dearg'] }, { p: 'colour: ___', a: ['dath'] }, { p: 'a blue shirt: léine ___', a: ['ghorm'] }] },
  { key: 'people', title: 'Cén chuma atá air? Describing people', can: ['Say Tá m’athair ard', 'Say Tá gruaig fhada uirthi', 'Use óg, sean, ard, íseal'],
    words: [['ard', 'tall; high', '', 'adj'], ['íseal', 'short; low', '', 'adj'], ['óg', 'young', '', 'adj'], ['gruaig', 'hair'], ['súile', 'eyes'], ['dathúil', 'handsome; good-looking', '', 'adj']],
    sum: 'Tá m’athair ard (my father is tall); Tá gruaig fhada uirthi (she has long hair: hair is “on” her); Tá súile gorma aige (he has blue eyes).',
    body: ['**“Is” + description**: *Tá m’athair ard*, *Tá sí óg* (she is young).', '**Hair is “on” you**: *Tá gruaig fhada uirthi* (*gruaig* is feminine, so *fada* → *fhada*); eyes are “at” you: *Tá súile gorma aige*.', '**sean** comes before the noun and lenites it: *seanfhear* (an old man).'],
    ex: [['Tá m’athair an-ard.', 'My father is very tall.'], ['Tá gruaig fhada ar mo dheirfiúr.', 'My sister has long hair.']],
    drills: [{ p: 'tall: ___', a: ['ard'] }, { p: 'young: ___', a: ['óg', 'og'] }, { p: 'hair: ___', a: ['gruaig'] }] },
  { key: 'technology', title: 'An fón agus an t-idirlíon: phone and internet', can: ['Say Glaofaidh mé ort amárach', 'Say Seol teachtaireacht chugam', 'Ask Cad é d’uimhir fóin?'],
    words: [['fón', 'phone'], ['teachtaireacht', 'message'], ['ríomhphost', 'email'], ['idirlíon', 'internet'], ['uimhir', 'number'], ['seol', 'to send', '', 'v']],
    sum: 'Glaofaidh mé ort amárach (I’ll call you tomorrow); Seol teachtaireacht chugam (send me a message); Cad é d’uimhir fóin? (what’s your phone number?).',
    body: ['**Calling** “on” someone: *Glaofaidh mé ort amárach* (*glaoch ar* = to call).', '**Messages**: *Seol teachtaireacht chugam* (send a message to me); *ríomhphost* (email: “computer post”).', '**Numbers**: *Cad é d’uimhir fóin?*; the internet is *an t-idirlíon*.'],
    ex: [['Glaofaidh mé ort amárach.', 'I’ll call you tomorrow.'], ['Seol teachtaireacht chugam nuair a shroicheann tú.', 'Send me a message when you arrive.']],
    drills: [{ p: 'message: ___', a: ['teachtaireacht'] }, { p: 'email: ___', a: ['ríomhphost', 'riomhphost'] }, { p: 'to send: ___', a: ['seol'] }] },
  { key: 'culture', title: 'Ceiliúradh: celebrations', can: ['Say Lá breithe sona duit!', 'Say Nollaig shona!', 'Talk about Lá Fhéile Pádraig'],
    words: [['lá breithe', 'birthday'], ['bainis', 'wedding'], ['bronntanas', 'gift'], ['Nollaig', 'Christmas'], ['Lá Fhéile Pádraig', 'St Patrick’s Day'], ['Oíche Shamhna', 'Halloween']],
    sum: 'Lá breithe sona duit! (happy birthday!); Nollaig shona! (happy Christmas!); Athbhliain faoi mhaise! (happy new year!).',
    body: ['**Wishes**: *Lá breithe sona duit!*, *Nollaig shona!*, *Athbhliain faoi mhaise!*', '**Festivals**: *Lá Fhéile Pádraig* (17 March) brings parades, music and dancing; *Oíche Shamhna* (Halloween) grew from the old festival of Samhain.', '**Weddings**: a *bainis* traditionally has music and dancing late into the night.'],
    ex: [['Lá breithe sona duit!', 'Happy birthday!'], ['Bíonn ceol agus damhsa ann Lá Fhéile Pádraig.', 'There’s music and dancing on St Patrick’s Day.']],
    drills: [{ p: 'gift: ___', a: ['bronntanas'] }, { p: 'wedding: ___', a: ['bainis'] }, { p: 'Happy birthday!: Lá breithe ___ duit!', a: ['sona'] }] });

export const EXT_TOPICS_23 = { cy, ga };
