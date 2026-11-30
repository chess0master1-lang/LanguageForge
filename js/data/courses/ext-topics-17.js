// Everyday-topic units for Scottish Gaelic: time, health, weather, work, free time, home, feelings, clothes and travel.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  time: ['Telling the time and naming the days', 'Ask and tell the time and name the days of the week.'],
  health: ['Saying what hurts', 'Say what hurts, describe symptoms and ask for medicine.'],
  weather: ['Talking about the weather', 'Talk about the weather and the seasons.'],
  work: ['Jobs: what you do and where', 'Ask and say what people do for a living and where they work.'],
  leisure: ['Hobbies: play, like, how often', 'Talk about hobbies, what you like doing and how often you do it.'],
  home: ['Describing your home: there is, rooms, renting', 'Describe where you live: the rooms, the furniture and the rent.'],
  emotions: ['Saying how you feel', 'Say how you feel, ask what’s wrong and say what worries you.'],
  clothes: ['Wearing, putting on and taking off', 'Name clothes, including Highland dress, and say what you are wearing.'],
  travel: ['Getting around: transport and hotels', 'Take transport, ask the way and buy a ticket.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: s.level || 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    const gid = s.cat === 'emotions' ? `${id}-topic-feelings` : `${id}-topic-${s.cat}`;
    out.grammar.push({ id: gid, u: n, level: s.level || 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const gd = topics('gd', 11,
  { cat: 'time', level: 'A1', title: 'Dè an uair a tha e? Time and days', can: ['Ask Dè an uair a tha e?', 'Say Tha e trì uairean, leth-uair an dèidh trì', 'Name the days: Diluain … Didòmhnaich'],
    words: [['uair', 'hour; o’clock; time'], ['Diluain', 'Monday'], ['Dimàirt', 'Tuesday'], ['Diciadain', 'Wednesday'], ['Diardaoin', 'Thursday'], ['Dihaoine', 'Friday'], ['Disathairne', 'Saturday'], ['Didòmhnaich', 'Sunday']],
    sum: 'Dè an uair a tha e? (what time is it?) — Tha e trì uairean (it’s three o’clock); leth-uair an dèidh trì (half past three); days: Diluain … Didòmhnaich.',
    body: ['**Asking**: *Dè an uair a tha e?* — *Tha e uair* (one o’clock), *Tha e dà uair*, *Tha e trì uairean*.', '**Half and quarter**: *leth-uair an dèidh trì* (half past three), *cairteal an dèidh ceithir* (quarter past four), *cairteal gu ceithir* (quarter to four).', '**Days** begin with *Di-*: *Diluain, Dimàirt, Diciadain, Diardaoin, Dihaoine, Disathairne, Didòmhnaich*; “on Monday” is simply *Diluain*.'],
    ex: [['Tha e leth-uair an dèidh trì.', 'It’s half past three.'], ['Bidh mi ag obair Diluain agus Dimàirt.', 'I work on Monday and Tuesday.']],
    drills: [{ p: 'Monday: ___', a: ['Diluain', 'diluain'] }, { p: 'What time is it?: Dè an ___ a tha e?', a: ['uair'] }, { p: 'Friday: ___', a: ['Dihaoine', 'dihaoine'] }] },
  { cat: 'health', title: 'Tha mo cheann goirt: health', can: ['Say Tha mo cheann goirt', 'Say Tha fiabhras orm, Tha an cnatan orm', 'Go to the dotair'],
    words: [['ceann', 'head'], ['druim', 'back'], ['fiacail', 'tooth'], ['goirt', 'sore', '', 'adj'], ['fiabhras', 'fever'], ['casad', 'cough'], ['dotair', 'doctor'], ['cungaidh-leigheis', 'medicine']],
    sum: 'Tha mo cheann goirt (my head is sore); illnesses are “on” you: Tha fiabhras orm (I have a fever), Tha an cnatan orm (I have a cold).',
    body: ['**What hurts**: *mo* + lenited body part + *goirt*: *Tha mo cheann goirt*, *Tha mo dhruim goirt* (my back is sore).', '**Illnesses are “on” you**: *Tha fiabhras orm*, *Tha casad orm* (I have a cough), *Tha an cnatan orm* (I have a cold).', 'See the *dotair* and get *cungaidh-leigheis* (medicine).'],
    ex: [['Tha mo cheann goirt agus tha fiabhras orm.', 'My head is sore and I have a fever.'], ['Feumaidh tu a dhol chun an dotair.', 'You need to go to the doctor.']],
    drills: [{ p: 'My head is sore: Tha mo cheann ___', a: ['goirt'] }, { p: 'I have a fever: Tha fiabhras ___', a: ['orm'] }, { p: 'doctor: ___', a: ['dotair'] }] },
  { cat: 'weather', title: 'Ciamar a tha an t-sìde? Weather', can: ['Ask Ciamar a tha an t-sìde?', 'Say Tha i fuar, Tha an t-uisge ann', 'Name the seasons'],
    words: [['sìde', 'weather'], ['grian', 'sun'], ['gaoth', 'wind'], ['sneachd', 'snow'], ['fuar', 'cold', '', 'adj'], ['blàth', 'warm', '', 'adj'], ['fliuch', 'wet', '', 'adj'], ['geamhradh', 'winter']],
    sum: 'Ciamar a tha an t-sìde? (how’s the weather?) — Tha i fuar (it’s cold), Tha i blàth (it’s warm); Tha an t-uisge ann (it’s raining).',
    body: ['**Asking**: *Ciamar a tha an t-sìde?* — *Tha i fuar*, *Tha i blàth*, *Tha i fliuch*; *i* (she) stands for *an t-sìde*, a feminine noun.', '**Rain and snow** are “in it”: *Tha an t-uisge ann* (it’s raining), *Tha sneachd ann* (it’s snowing), *Tha gaoth ann* (it’s windy).', '**Seasons**: *an t-earrach* (spring), *an samhradh* (summer), *am foghar* (autumn), *an geamhradh* (winter).'],
    ex: [['Tha i fuar agus fliuch an-diugh.', 'It’s cold and wet today.'], ['Tha an t-uisge ann a-rithist!', 'It’s raining again!']],
    drills: [{ p: 'cold: ___', a: ['fuar'] }, { p: 'It’s raining: Tha an t-uisge ___', a: ['ann'] }, { p: 'winter: ___', a: ['geamhradh', 'an geamhradh'] }] },
  { cat: 'work', title: 'Dè an obair a th’ agad? Work', can: ['Ask Dè an obair a th’ agad?', 'Say Tha mi nam thidsear', 'Say Tha mi ag obair ann an oifis'],
    words: [['tidsear', 'teacher'], ['banaltram', 'nurse'], ['tuathanach', 'farmer'], ['iasgair', 'fisherman'], ['oifis', 'office'], ['ospadal', 'hospital']],
    sum: 'Dè an obair a th’ agad? (what’s your job?); Tha mi nam thidsear (I’m a teacher: “in my teacher”); Tha mi ag obair ann an oifis (I work in an office).',
    body: ['**Asking**: *Dè an obair a th’ agad?* (what work do you have?).', '**Jobs with tha + “in my …”**: *Tha mi nam thidsear*, *Tha mi nam bhanaltram* (*nam* lenites); *Tha e na iasgair* (he is a fisherman), *Tha i na tuathanach* (she is a farmer).', '**Where**: *Tha mi ag obair ann an oifis*, *ann an ospadal*.'],
    ex: [['Tha mi nam thidsear ann am bun-sgoil.', 'I’m a teacher in a primary school.'], ['Tha mo bhràthair na iasgair.', 'My brother is a fisherman.']],
    drills: [{ p: 'teacher: ___', a: ['tidsear'] }, { p: 'I’m a teacher: Tha mi nam ___', a: ['thidsear'] }, { p: 'fisherman: ___', a: ['iasgair'] }] },
  { cat: 'leisure', title: 'Is toil leam …: hobbies', can: ['Say Is toil leam ceòl', 'Say Bidh mi a’ cluich ball-coise', 'Say uair san t-seachdain'],
    words: [['ball-coise', 'football'], ['ceòl', 'music'], ['dannsa', 'dance; dancing'], ['snàmh', 'swimming'], ['coiseachd', 'walking; hiking'], ['cèilidh', 'ceilidh (social evening of music and dance)'], ['seachdain', 'week']],
    sum: 'Is toil leam … (I like …): Is toil leam ceòl; Bidh mi a’ cluich ball-coise (I play football); uair san t-seachdain (once a week).',
    body: ['**Liking**: *Is toil leam* + noun or verbal noun: *Is toil leam ceòl*, *Is toil leam snàmh*; *An toil leat …?* (do you like …?).', '**Habits** with *bidh*: *Bidh mi a’ cluich ball-coise*, *Bidh sinn a’ dol gu cèilidh* (we go to a ceilidh).', '**How often**: *gach latha* (every day), *uair san t-seachdain* (once a week).'],
    ex: [['Is toil leam ceòl agus dannsa.', 'I like music and dancing.'], ['Bidh mi a’ cluich ball-coise uair san t-seachdain.', 'I play football once a week.']],
    drills: [{ p: 'I like music: Is ___ leam ceòl', a: ['toil'] }, { p: 'football: ___', a: ['ball-coise'] }, { p: 'once a week: uair san ___', a: ['t-seachdain'] }] },
  { cat: 'home', title: 'Anns an taigh: home', can: ['Name rooms and furniture', 'Say Tha bòrd mòr anns a’ chidsin', 'Say Tha mi a’ fuireach ann am flat air màl'],
    words: [['rùm', 'room'], ['cidsin', 'kitchen'], ['seòmar-cadail', 'bedroom'], ['leabaidh', 'bed'], ['cathair', 'chair'], ['uinneag', 'window'], ['màl', 'rent']],
    sum: 'tha … ann / anns … (there is …): Tha bòrd mòr anns a’ chidsin; Tha trì rumannan anns an taigh (the house has three rooms); air màl (rented).',
    body: ['**There is / are**: *tha* + noun + place: *Tha bòrd mòr anns a’ chidsin* (there’s a big table in the kitchen).', '**Rooms**: *cidsin*, *seòmar-cadail* (bedroom), *seòmar-suidhe* (living room); *Tha trì rumannan anns an taigh*.', '**Renting**: *Tha mi a’ fuireach ann am flat air màl* (I live in a rented flat); *Dè am màl?* (what’s the rent?).'],
    ex: [['Tha bòrd mòr anns a’ chidsin.', 'There is a big table in the kitchen.'], ['Tha mi a’ fuireach ann am flat air màl.', 'I live in a rented flat.']],
    drills: [{ p: 'kitchen: ___', a: ['cidsin'] }, { p: 'window: ___', a: ['uinneag'] }, { p: 'rent: ___', a: ['màl'] }] },
  { cat: 'emotions', title: 'Dè tha ceàrr? Feelings', can: ['Say Tha mi toilichte, Tha mi brònach', 'Say Tha eagal orm, Tha iomagain orm', 'Ask Dè tha ceàrr?'],
    words: [['toilichte', 'happy', '', 'adj'], ['brònach', 'sad', '', 'adj'], ['feargach', 'angry', '', 'adj'], ['eagal', 'fear'], ['iomagain', 'worry']],
    sum: 'Tha mi toilichte (I’m happy); Tha mi brònach (I’m sad); feelings “on” you: Tha eagal orm (I’m afraid), Tha iomagain orm (I’m worried); Dè tha ceàrr? (what’s wrong?).',
    body: ['**States with tha**: *Tha mi toilichte*, *Tha i brònach* (she is sad), *Tha e feargach* (he is angry).', '**Feelings “on” you**: *Tha eagal orm* (I’m afraid), *Tha iomagain orm* (I’m worried), *Tha an t-acras orm* (I’m hungry).', '**Asking**: *Dè tha ceàrr?* (what’s wrong?), *A bheil thu ceart gu leòr?* (are you all right?).'],
    ex: [['Tha mi glè thoilichte an-diugh.', 'I’m very happy today.'], ['Dè tha ceàrr? A bheil iomagain ort?', 'What’s wrong? Are you worried?']],
    drills: [{ p: 'happy: ___', a: ['toilichte'] }, { p: 'I’m afraid: Tha eagal ___', a: ['orm'] }, { p: 'sad: ___', a: ['brònach'] }] },
  { cat: 'clothes', title: 'Aodach: clothes', can: ['Say Tha seacaid orm', 'Say Cuir ort do gheansaidh', 'Say Thoir dhìot do bhrògan'],
    words: [['aodach', 'clothes'], ['lèine', 'shirt'], ['briogais', 'trousers'], ['brògan', 'shoes'], ['seacaid', 'jacket'], ['geansaidh', 'jumper; sweater'], ['ad', 'hat'], ['fèileadh', 'kilt']],
    sum: 'Wearing = “on” someone: Tha fèileadh air (he’s wearing a kilt); cuir ort (put on): Cuir ort do gheansaidh; thoir dhìot (take off): Thoir dhìot do bhrògan.',
    body: ['**Wearing** is “on” you: *Tha seacaid orm* (I’m wearing a jacket), *Tha fèileadh air* (he’s wearing a kilt).', '**Putting on**: *cuir ort* (put on you): *Cuir ort do gheansaidh, tha i fuar!*; **taking off**: *thoir dhìot*: *Thoir dhìot do bhrògan*.', '**Highland dress**: the *fèileadh* (kilt) with a *sporan*, worn at weddings and ceilidhs.'],
    ex: [['Cuir ort do gheansaidh, tha i fuar!', 'Put on your jumper, it’s cold!'], ['Thoir dhìot do bhrògan, mas e do thoil e.', 'Take off your shoes, please.']],
    drills: [{ p: 'clothes: ___', a: ['aodach'] }, { p: 'kilt: ___', a: ['fèileadh'] }, { p: 'Put on your jacket: ___ ort do sheacaid', a: ['cuir', 'Cuir'] }] },
  { cat: 'travel', title: 'Air a’ bhus: travel', can: ['Say air a’ bhus, air an trèana', 'Ask Ciamar a gheibh mi dhan stèisean?', 'Buy a ticead'],
    words: [['bus', 'bus'], ['trèana', 'train'], ['stèisean', 'station'], ['port-adhair', 'airport'], ['ticead', 'ticket'], ['taigh-òsta', 'hotel'], ['màileid', 'suitcase']],
    sum: 'air a’ bhus / air an trèana (on the bus / train); Ciamar a gheibh mi dhan stèisean? (how do I get to the station?); Ticead gu Inbhir Nis, mas e do thoil e.',
    body: ['**Transport** with *air* (on): *air a’ bhus*, *air an trèana*, *air an aiseag*; *Thèid mi air a’ bhus* (I’ll go by bus).', '**Asking the way**: *Ciamar a gheibh mi dhan stèisean?* (how do I get to the station?).', '**Tickets and hotels**: *Ticead gu Inbhir Nis, mas e do thoil e*; *Tha mi a’ fuireach ann an taigh-òsta* (I’m staying in a hotel).'],
    ex: [['Ciamar a gheibh mi dhan stèisean?', 'How do I get to the station?'], ['Ticead gu Inbhir Nis, mas e do thoil e.', 'A ticket to Inverness, please.']],
    drills: [{ p: 'ticket: ___', a: ['ticead'] }, { p: 'hotel: ___', a: ['taigh-òsta'] }, { p: 'on the bus: ___ a’ bhus', a: ['air'] }] });

export const EXT_TOPICS_17 = { gd };
