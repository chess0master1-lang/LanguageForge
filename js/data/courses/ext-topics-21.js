// Directions, school, nature and colour units for Scottish Gaelic; family, food, directions, school, nature and colour units for Guarani.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  family: ['Family and relationships', 'Introduce your family and talk about relatives and marriage.'],
  food: ['Food and cooking', 'Say what you are cooking, what you like to eat and name local dishes.'],
  directions: ['Asking the way', 'Ask where places are and follow simple directions.'],
  school: ['School and studying', 'Talk about school, classes, homework and tests.'],
  nature: ['Nature and animals', 'Name animals and features of the landscape.'],
  colours: ['Colours and describing things', 'Name colours and describe things.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.key];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const gd = topics('gd', 20,
  { key: 'directions', cat: 'travel', title: 'Càite a bheil …? Directions', can: ['Ask Càite a bheil am banca?', 'Say Rach dìreach air adhart', 'Say air an làimh dheis / chlì'],
    words: [['air an làimh dheis', 'on the right', '', 'adv'], ['air an làimh chlì', 'on the left', '', 'adv'], ['dìreach air adhart', 'straight ahead', '', 'adv'], ['tionndaidh', 'turn', '', 'v'], ['faisg', 'near', '', 'adj'], ['fada air falbh', 'far away', '', 'adv'], ['rathad', 'road'], ['sràid', 'street']],
    sum: 'Càite a bheil am banca? (where is the bank?); Rach dìreach air adhart (go straight ahead); tionndaidh gu do làimh dheis / chlì (turn right / left); faisg (near), fada air falbh (far away).',
    body: ['**Asking**: *Càite a bheil …?*: *Càite a bheil am banca?*, *Càite a bheil an stèisean?*', '**Directions**: *Rach dìreach air adhart*, *tionndaidh gu do làimh dheis* (turn right), *tionndaidh gu do làimh chlì* (turn left); the shop is *air an làimh dheis* (on the right).', '**Near and far**: *Tha e faisg* (it’s near), *Tha e fada air falbh* (it’s far away).'],
    ex: [['Càite a bheil am banca?', 'Where is the bank?'], ['Rach dìreach air adhart, agus tionndaidh gu do làimh chlì.', 'Go straight ahead, and turn left.']],
    drills: [{ p: 'on the right: air an làimh ___', a: ['dheis'] }, { p: 'straight ahead: dìreach air ___', a: ['adhart'] }, { p: 'near: ___', a: ['faisg'] }] },
  { key: 'school', cat: 'school', title: 'Anns an sgoil: school', can: ['Say Tha mi ag ionnsachadh Gàidhlig', 'Say Tha deuchainn agam a-màireach', 'Name classroom things'],
    words: [['sgoil', 'school'], ['clas', 'class'], ['obair-dachaigh', 'homework'], ['deuchainn', 'exam; test'], ['peann', 'pen'], ['sgrìobh', 'write', '', 'v'], ['ionnsaich', 'learn', '', 'v']],
    sum: 'Tha mi ag ionnsachadh Gàidhlig (I’m learning Gaelic); Tha deuchainn agam a-màireach (I have an exam tomorrow); obair-dachaigh (homework).',
    body: ['**Learning**: *ionnsaich* → *Tha mi ag ionnsachadh Gàidhlig* (I’m learning Gaelic).', '**Exams** are something you “have at you”: *Tha deuchainn agam a-màireach*.', '**In class**: *peann* (pen), *sgrìobh* (write): *Sgrìobh d’ ainm* (write your name).'],
    ex: [['Tha mi ag ionnsachadh Gàidhlig anns an sgoil.', 'I’m learning Gaelic at school.'], ['Tha deuchainn agam a-màireach.', 'I have an exam tomorrow.']],
    drills: [{ p: 'school: ___', a: ['sgoil'] }, { p: 'exam: ___', a: ['deuchainn'] }, { p: 'homework: ___', a: ['obair-dachaigh'] }] },
  { key: 'nature', cat: 'nature', title: 'Nàdar is beathaichean: nature', can: ['Name animals', 'Name lochs, rivers and the sea', 'Say Chunnaic mi …'],
    words: [['cat', 'cat'], ['bò', 'cow'], ['caora', 'sheep'], ['eun', 'bird'], ['iolaire', 'eagle'], ['loch', 'loch; lake'], ['abhainn', 'river'], ['craobh', 'tree'], ['muir', 'sea']],
    sum: 'Chunnaic mi iolaire (I saw an eagle); Tha mòran chaorach air a’ bheinn (there are many sheep on the mountain); loch, abhainn, muir.',
    body: ['**Seeing**: *Chunnaic mi* + noun: *Chunnaic mi iolaire*, *Chunnaic mi eun mòr*.', '**Many**: *mòran* + genitive plural: *mòran chaorach* (many sheep).', '**Landscape**: *loch* (lake), *abhainn* (river), *muir* (sea), *beinn* (mountain).'],
    ex: [['Tha mòran chaorach air a’ bheinn.', 'There are many sheep on the mountain.'], ['Chunnaic mi iolaire faisg air an loch.', 'I saw an eagle near the loch.']],
    drills: [{ p: 'sheep: ___', a: ['caora'] }, { p: 'tree: ___', a: ['craobh'] }, { p: 'river: ___', a: ['abhainn'] }] },
  { key: 'colours', cat: 'colours', title: 'Dathan: colours', can: ['Name colours', 'Put colours after the noun', 'Lenite after feminine nouns: lèine ghorm'],
    words: [['dath', 'colour'], ['dearg', 'red', '', 'adj'], ['dubh', 'black', '', 'adj'], ['geal', 'white', '', 'adj'], ['gorm', 'blue', '', 'adj'], ['uaine', 'green', '', 'adj'], ['buidhe', 'yellow', '', 'adj']],
    sum: 'Colours follow the noun: càr dearg (a red car); after a feminine noun they lenite: lèine ghorm (a blue shirt); Dè an dath a th’ air? (what colour is it?).',
    body: ['**After the noun**: *càr dearg* (a red car), *taigh geal* (a white house).', '**Feminine nouns lenite** the adjective: *lèine* (shirt, feminine) → *lèine ghorm*, *lèine dhubh*.', '**Asking**: *Dè an dath a th’ air?* (what colour is it?).'],
    ex: [['Tha càr dearg agam.', 'I have a red car.'], ['Tha lèine ghorm air.', 'He’s wearing a blue shirt.']],
    drills: [{ p: 'red: ___', a: ['dearg'] }, { p: 'colour: ___', a: ['dath'] }, { p: 'a blue shirt: lèine ___', a: ['ghorm'] }] });

const gn = topics('gn', 17,
  { key: 'family', cat: 'family', title: "Che ogaygua: family", can: ["Say Kóva che sy", "Ask Mbovy ne memby?", "Say che ména, che rembireko"],
    words: [["jarýi", "grandmother"], ["tamói", "grandfather"], ["ména", "husband"], ["tembireko", "wife"], ["memby", "child (of a woman)"], ["ta'ýra", "son (of a man)"], ["tajýra", "daughter (of a man)"]],
    sum: "Kóva che sy (this is my mother); che jarýi (my grandmother); Mbovy ne memby? (how many children do you have?); Areko mokõi memby (I have two children).",
    body: ["**Introducing**: *Kóva che sy* (this is my mother), *Kóva che jarýi* (this is my grandmother).", "**Who is speaking matters**: a woman says *che memby* (my child); a man says *che ra'y* (my son) and *che rajy* (my daughter).", "**Spouses**: *che ména* (my husband), *che rembireko* (my wife: *tembireko* → *che rembireko*)."],
    ex: [["Kóva che jarýi ha che ramói.", "This is my grandmother and my grandfather."], ["Areko mokõi memby.", "I have two children."]],
    drills: [{ p: "grandmother: ___", a: ["jarýi", "jaryi"] }, { p: "my wife: che ___", a: ["rembireko"] }, { p: "How many children do you have?: ___ ne memby?", a: ["mbovy", "Mbovy"] }] },
  { key: 'food', cat: 'food', title: "Tembi'u: food and cooking", can: ["Say Ambojy ryguasu", "Say Ahayhu mbeju", "Name Paraguayan dishes"],
    words: [["avati", "maize"], ["kesu", "cheese"], ["ryguasu", "chicken"], ["mbeju", "mbeju (cassava-starch flatbread)"], ["sopa paraguaya", "sopa paraguaya (cornbread)"], ["ka'a", "yerba mate (herb)"], ["mbojy", "to cook", "", "v"]],
    sum: "Ambojy ryguasu (I’m cooking chicken); Ahayhu mbeju ha kesu (I love mbeju and cheese); ha = and.",
    body: ["**Cooking**: *-mbojy*: *Ambojy ryguasu*, *Ambojy mandi'o*.", "**Loving food**: *Ahayhu* (I love): *Ahayhu mbeju ha kesu*.", "**Dishes**: *sopa paraguaya* (a solid cornbread), *mbeju*, *chipa*, and *ka'a* (yerba mate) for mate and tereré."],
    ex: [["Ambojy ryguasu ha mandi'o.", "I’m cooking chicken and cassava."], ["Ahayhu mbeju ha kesu.", "I love mbeju and cheese."]],
    drills: [{ p: "maize: ___", a: ["avati"] }, { p: "chicken: ___", a: ["ryguasu"] }, { p: "I’m cooking chicken: ___ ryguasu", a: ["ambojy", "Ambojy"] }] },
  { key: 'directions', cat: 'travel', title: "Moõpa oĩ? Directions", can: ["Ask Moõpa oĩ …?", "Say Eho tenonde, ejere akatúa gotyo", "Say hi'aguĩ, mombyry"],
    words: [["akatúa", "right (side)"], ["asu", "left (side)"], ["tenonde", "ahead; forward", "", "adv"], ["jere", "to turn", "", "v"], ["hi'aguĩ", "near", "", "adv"], ["mombyry", "far", "", "adv"], ["tape", "road; path"]],
    sum: "Moõpa oĩ …? (where is …?); Eho tenonde (go straight ahead); Ejere akatúa gotyo / asu gotyo (turn right / left); hi'aguĩ (near), mombyry (far).",
    body: ["**Asking**: *Moõpa oĩ …?*: *Moõpa oĩ mercado?* (where is the market?).", "**Directions**: *Eho tenonde* (go ahead), *Ejere akatúa gotyo* (turn to the right), *Ejere asu gotyo* (turn to the left).", "**Near and far**: *Oĩ hi'aguĩ* (it’s near), *Oĩ mombyry* (it’s far)."],
    ex: [["Eho tenonde ha ejere akatúa gotyo.", "Go straight ahead and turn right."], ["Mbo'ehao oĩ hi'aguĩ.", "The school is near."]],
    drills: [{ p: "far: ___", a: ["mombyry"] }, { p: "road: ___", a: ["tape"] }, { p: "near: ___", a: ["hi'aguĩ", "hi'agui"] }] },
  { key: 'school', cat: 'school', title: "Mbo'ehaópe: school", can: ["Say Che temimbo'e", "Say Ahai che kuatiápe", "Name classroom things"],
    words: [["temimbo'e", "student; pupil"], ["aranduka", "book"], ["kuatia", "paper; document"], ["haiha", "pen; pencil"], ["hai", "to write", "", "v"], ["mbo'e", "to teach", "", "v"]],
    sum: "Che temimbo'e (I’m a student); Ahai che kuatiápe (I write on my paper); Mbo'ehára ombo'e guaraní (the teacher teaches Guarani).",
    body: ["**Teaching and learning**: *mbo'e* (to teach): *Mbo'ehára ombo'e guaraní*; a student is *temimbo'e* (“one who is taught”).", "**Writing**: *-hai*: *Ahai che kuatiápe*, *Ehai nde réra* (write your name).", "**Things**: *aranduka* (book: “container of knowledge”), *haiha* (pen)."],
    ex: [["Che temimbo'e ha ahai che kuatiápe.", "I’m a student and I write on my paper."], ["Mbo'ehára ombo'e guaraní.", "The teacher teaches Guarani."]],
    drills: [{ p: "student: ___", a: ["temimbo'e"] }, { p: "book: ___", a: ["aranduka"] }, { p: "to write: ___", a: ["hai"] }] },
  { key: 'nature', cat: 'nature', title: "Ñu ha ka'aguy: nature", can: ["Name animals and plants", "Say Ahecha peteĩ guyra", "Name ysyry and ka'aguy"],
    words: [["vaka", "cow"], ["guyra", "bird"], ["jakare", "caiman"], ["yvyra", "tree"], ["yvoty", "flower"], ["ysyry", "river"], ["yvyty", "hill; mountain"], ["ka'aguy", "forest"]],
    sum: "Ahecha peteĩ guyra (I see a bird); yvyra ári (on the tree); Ysyry Paraguái tuicha (the Paraguay River is big).",
    body: ["**Seeing**: *Ahecha* + noun: *Ahecha peteĩ guyra yvyra ári*.", "**Landscape**: *ysyry* (river), *yvyty* (hill), *ka'aguy* (forest).", "**Many place names come from Guarani**, such as *Itá* (stone) and *Ypacaraí* (from *y*, water)."],
    ex: [["Ahecha peteĩ guyra yvyra ári.", "I see a bird on the tree."], ["Ysyry Paraguái tuicha.", "The Paraguay River is big."]],
    drills: [{ p: "bird: ___", a: ["guyra"] }, { p: "tree: ___", a: ["yvyra"] }, { p: "flower: ___", a: ["yvoty"] }] },
  { key: 'colours', cat: 'colours', title: "Sa'y: colours", can: ["Name colours", "Say peteĩ jagua hũ", "Say Che róga morotĩ"],
    words: [["sa'y", "colour"], ["pytã", "red", "", "adj"], ["hũ", "black", "", "adj"], ["morotĩ", "white", "", "adj"], ["hovy", "blue; green", "", "adj"], ["sa'yju", "yellow", "", "adj"]],
    sum: "Colours follow the noun: peteĩ jagua hũ (a black dog), ao morotĩ (white clothes); the same order says “is”: Che róga morotĩ (my house is white).",
    body: ["**Colours**: *pytã* (red), *hũ* (black), *morotĩ* (white), *hovy* (blue; green), *sa'yju* (yellow).", "**After the noun**: *peteĩ jagua hũ*, *ao morotĩ*; with no verb it means “is”: *Che róga morotĩ*.", "**Hovy** covers both blue and green, like the sky and the leaves."],
    ex: [["Areko peteĩ jagua hũ.", "I have a black dog."], ["Che róga morotĩ.", "My house is white."]],
    drills: [{ p: "red: ___", a: ["pytã", "pyta"] }, { p: "white: ___", a: ["morotĩ", "moroti"] }, { p: "colour: ___", a: ["sa'y"] }] });

export const EXT_TOPICS_21 = { gd, gn };
