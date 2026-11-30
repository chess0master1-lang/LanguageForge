// Nine everyday-topic units for Yiddish (YIVO spelling with romanization), family to emergencies.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "A2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, tr, g, pos]) => V(t, g, pos || "n", s.cat, s.n, { tr })));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "A2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const yi = topics("yi", [
  { n: 23, key: "family", cat: "family", title: "מײַן משפּחה: family", gtitle: "Family and relationships", goal: "Introduce your family.", can: ["Say דאָס איז מײַן מאַמע", "Say מיר האָבן דרײַ קינדער"],
    words: [["משפּחה", "mishpokhe", "family"], ["באָבע", "bobe", "grandmother"], ["זיידע", "zeyde", "grandfather"], ["טאָכטער", "tokhter", "daughter"], ["עלטערן", "eltern", "parents"], ["קינדער", "kinder", "children"]],
    sum: "דאָס איז מײַן מאַמע (dos iz mayn mame: this is my mother); מיר האָבן דרײַ קינדער (mir hobn dray kinder: we have three children).",
    body: ["**Introducing**: *דאָס איז* (dos iz) + person: *דאָס איז מײַן טאַטע* (this is my father).", "**Hebrew-Aramaic words** keep their traditional spelling: *משפּחה* is read *mishpokhe*.", "**Grandparents**: *באָבע* (bobe) and *זיידע* (zeyde)."],
    ex: [["דאָס איז מײַן באָבע.", "dos iz mayn bobe. — This is my grandmother."], ["מיר האָבן דרײַ קינדער.", "mir hobn dray kinder. — We have three children."]],
    drills: [{ p: "family: ___", a: ["משפּחה", "mishpokhe"] }, { p: "grandmother: ___", a: ["באָבע", "bobe"] }, { p: "daughter: ___", a: ["טאָכטער", "tokhter"] }] },
  { n: 24, key: "directions", cat: "travel", title: "ווו איז …? Directions", gtitle: "Asking the way", goal: "Ask the way and follow directions.", can: ["Ask ווו איז דער וואָקזאַל?", "Say גייט גלײַך און דערנאָך רעכטס"],
    words: [["רעכטס", "rekhts", "to the right; on the right", "adv"], ["לינקס", "links", "to the left; on the left", "adv"], ["גלײַך", "glaykh", "straight on", "adv"], ["גאַס", "gas", "street"], ["ווינקל", "vinkl", "corner"], ["ווײַט", "vayt", "far", "adj"], ["נאָענט", "noent", "near", "adj"], ["וואָקזאַל", "vokzal", "railway station"]],
    sum: "ווו איז דער וואָקזאַל? (vu iz der vokzal?: where is the station?); גייט גלײַך און דערנאָך רעכטס (geyt glaykh un dernokh rekhts: go straight on, then right).",
    body: ["**Where?**: *ווו איז …?* (vu iz …?): *ווו איז דער וואָקזאַל?*", "**Directions**: *גייט גלײַך* (go straight on), *רעכטס* (right), *לינקס* (left); *בײַם ווינקל* (at the corner).", "**Near and far**: *ס׳איז נאָענט* (it’s near), *ס׳איז ווײַט* (it’s far)."],
    ex: [["זײַט אַזוי גוט, ווו איז דער וואָקזאַל?", "zayt azoy gut, vu iz der vokzal? — Excuse me, where is the station?"], ["גייט גלײַך און דערנאָך לינקס בײַם ווינקל.", "geyt glaykh un dernokh links baym vinkl. — Go straight on and then left at the corner."]],
    drills: [{ p: "right: ___", a: ["רעכטס", "rekhts"] }, { p: "street: ___", a: ["גאַס", "gas"] }, { p: "far: ___", a: ["ווײַט", "vayt"] }] },
  { n: 25, key: "school", cat: "school", title: "אין שול: school", gtitle: "At school", goal: "Talk about school, lessons and exams.", can: ["Say איך לערן זיך ייִדיש", "Say מאָרגן האָבן מיר אַן עקזאַמען"],
    words: [["שול", "shul", "school (also: synagogue)"], ["שילער", "shiler", "pupil"], ["לעקציע", "lektsye", "lesson"], ["עקזאַמען", "egzamen", "exam"], ["אויפֿגאַבע", "oyfgabe", "assignment; task"]],
    sum: "איך לערן זיך ייִדיש (ikh lern zikh yidish: I’m learning Yiddish); לערנען (lernen) = to teach or study, זיך לערנען (zikh lernen) = to learn.",
    body: ["**Learn vs teach**: *דער לערער לערנט* (the teacher teaches); *איך לערן זיך* (I learn).", "**Exams**: *מאָרגן האָבן מיר אַן עקזאַמען* (tomorrow we have an exam): the verb stays second.", "**שול** (shul) means school, and in everyday speech also synagogue."],
    ex: [["איך לערן זיך ייִדיש אין אוניווערסיטעט.", "ikh lern zikh yidish in universitet. — I’m learning Yiddish at university."], ["מאָרגן האָבן מיר אַן עקזאַמען.", "morgn hobn mir an egzamen. — Tomorrow we have an exam."]],
    drills: [{ p: "teacher: ___", a: ["לערער", "lerer"] }, { p: "pupil: ___", a: ["שילער", "shiler"] }, { p: "exam: ___", a: ["עקזאַמען", "egzamen"] }] },
  { n: 26, key: "nature", cat: "nature", title: "די נאַטור: nature", gtitle: "Nature and the outdoors", goal: "Talk about the countryside, plants and animals.", can: ["Say מיר זײַנען שפּאַצירן געגאַנגען אין וואַלד", "Name trees, rivers and birds"],
    words: [["נאַטור", "natur", "nature"], ["בוים", "boym", "tree"], ["וואַלד", "vald", "forest"], ["בלום", "blum", "flower"], ["טײַך", "taykh", "river"], ["באַרג", "barg", "mountain"], ["ים", "yam", "sea"], ["פֿויגל", "foygl", "bird"]],
    sum: "מיר זײַנען שפּאַצירן געגאַנגען אין וואַלד (mir zaynen shpatsirn gegangen in vald: we went for a walk in the forest); דער טײַך (the river), דער ים (the sea).",
    body: ["**Going for a walk**: *שפּאַצירן גיין* (shpatsirn geyn); past *מיר זײַנען שפּאַצירן געגאַנגען*.", "**Hebrew spelling again**: *ים* is read *yam* (sea).", "**Plurals vary**: *בוים → ביימער* (beymer), *פֿויגל → פֿייגל* (feygl)."],
    ex: [["מיר זײַנען שפּאַצירן געגאַנגען אין וואַלד.", "mir zaynen shpatsirn gegangen in vald. — We went for a walk in the forest."], ["דער טײַך איז ברייט.", "der taykh iz breyt. — The river is wide."]],
    drills: [{ p: "tree: ___", a: ["בוים", "boym"] }, { p: "forest: ___", a: ["וואַלד", "vald"] }, { p: "bird: ___", a: ["פֿויגל", "foygl"] }] },
  { n: 27, key: "colours", cat: "colours", title: "קאָלירן: colours", gtitle: "Colours", goal: "Name colours and describe things.", can: ["Say דער הימל איז בלוי", "Make colours agree: אַ שוואַרצע קאַץ"],
    words: [["קאָליר", "kolir", "colour"], ["רויט", "royt", "red", "adj"], ["בלוי", "bloy", "blue", "adj"], ["גרין", "grin", "green", "adj"], ["געל", "gel", "yellow", "adj"], ["שוואַרץ", "shvarts", "black", "adj"], ["ווײַס", "vays", "white", "adj"]],
    sum: "דער הימל איז בלוי (der himl iz bloy: the sky is blue); before a noun the adjective takes an ending: אַ שוואַרצע קאַץ (a shvartse kats: a black cat).",
    body: ["**After iz** the colour has no ending: *דער הימל איז בלוי*.", "**Before a noun** it agrees: *אַ שוואַרצע קאַץ* (feminine), *אַ רויטער טיש* (masculine), *אַ ווײַס הויז* (neuter).", "**Favourite**: *מײַן באַליבטער קאָליר איז גרין* (my favourite colour is green)."],
    ex: [["דער הימל איז בלוי.", "der himl iz bloy. — The sky is blue."], ["זי האָט אַ שוואַרצע קאַץ.", "zi hot a shvartse kats. — She has a black cat."]],
    drills: [{ p: "red: ___", a: ["רויט", "royt"] }, { p: "black: ___", a: ["שוואַרץ", "shvarts"] }, { p: "white: ___", a: ["ווײַס", "vays"] }] },
  { n: 28, key: "numbers", cat: "numbers", title: "צאָלן: numbers and age", gtitle: "Numbers and age", goal: "Count and say how old you are.", can: ["Count איינס, צוויי, דרײַ …", "Say איך בין צוואַנציק יאָר אַלט"],
    words: [["פֿיר", "fir", "four", "num"], ["פֿינף", "finf", "five", "num"], ["זעקס", "zeks", "six", "num"], ["זיבן", "zibn", "seven", "num"], ["אַכט", "akht", "eight", "num"], ["נײַן", "nayn", "nine", "num"], ["צען", "tsen", "ten", "num"], ["צוואַנציק", "tsvantsik", "twenty", "num"], ["הונדערט", "hundert", "hundred", "num"]],
    sum: "איינס, צוויי, דרײַ, פֿיר, פֿינף … צען (eyns … tsen); צוואַנציק (20); ווי אַלט ביסטו? — איך בין צוואַנציק יאָר אַלט (how old are you? — I’m twenty).",
    body: ["**One to ten**: *איינס, צוויי, דרײַ, פֿיר, פֿינף, זעקס, זיבן, אַכט, נײַן, צען*.", "**Tens**: *צוואַנציק* (20), *דרײַסיק* (30); *איינס און צוואַנציק* (21) puts the unit first.", "**Age**: *ווי אַלט ביסטו?* — *איך בין צוואַנציק יאָר אַלט*."],
    ex: [["איך בין צוואַנציק יאָר אַלט.", "ikh bin tsvantsik yor alt. — I’m twenty years old."], ["מיר האָבן פֿינף קינדער.", "mir hobn finf kinder. — We have five children."]],
    drills: [{ p: "four: ___", a: ["פֿיר", "fir"] }, { p: "ten: ___", a: ["צען", "tsen"] }, { p: "hundred: ___", a: ["הונדערט", "hundert"] }] },
  { n: 29, key: "body", cat: "health", title: "דער גוף: the body", gtitle: "The body and what hurts", goal: "Name parts of the body and say what hurts.", can: ["Say מיר טוט וויי דער צאָן", "Say וואַש די הענט"],
    words: [["גוף", "guf", "body"], ["האַנט", "hant", "hand (pl. הענט hent)"], ["פֿוס", "fus", "foot; leg"], ["אויג", "oyg", "eye"], ["אויער", "oyer", "ear"], ["מויל", "moyl", "mouth"], ["נאָז", "noz", "nose"]],
    sum: "מיר טוט וויי דער צאָן (mir tut vey der tson: my tooth hurts); וואַש די הענט (vash di hent: wash your hands).",
    body: ["**What hurts**: *מיר טוט וויי* + *דער / די / דאָס* + body part: *מיר טוט וויי דער פֿוס*.", "**Plurals**: *האַנט → הענט*, *אויג → אויגן*, *צאָן → ציין*.", "**Washing**: *וואַש די הענט פֿאַרן עסן*."],
    ex: [["מיר טוט וויי דער צאָן.", "mir tut vey der tson. — My tooth hurts."], ["וואַש די הענט פֿאַרן עסן.", "vash di hent farn esn. — Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["האַנט", "hant"] }, { p: "eye: ___", a: ["אויג", "oyg"] }, { p: "ear: ___", a: ["אויער", "oyer"] }] },
  { n: 30, key: "restaurant", cat: "food", title: "אין רעסטאָראַן: eating out", gtitle: "Eating out", goal: "Order, say the food is good and pay.", can: ["Say איך וויל אַ טעלער זופּ", "Say עס איז זייער געשמאַק!", "Ask for the חשבון"],
    words: [["רעסטאָראַן", "restoran", "restaurant"], ["קעלנער", "kelner", "waiter"], ["חשבון", "kheshbn", "bill"], ["געשמאַק", "geshmak", "tasty", "adj"], ["זופּ", "zup", "soup"]],
    sum: "איך וויל אַ טעלער זופּ (ikh vil a teler zup: I’d like a bowl of soup); עס איז זייער געשמאַק! (it’s very tasty!); קען איך באַקומען דעם חשבון? (may I have the bill?).",
    body: ["**Ordering**: *איך וויל* + dish + *זײַט אַזוי גוט*.", "**Praise**: *געשמאַק* (tasty) is the classic word: *עס איז זייער געשמאַק!*", "**Paying**: *קען איך באַקומען דעם חשבון?* (*kheshbn*, a Hebrew-origin word)."],
    ex: [["איך וויל אַ טעלער זופּ, זײַט אַזוי גוט.", "ikh vil a teler zup, zayt azoy gut. — I’d like a bowl of soup, please."], ["די זופּ איז זייער געשמאַק!", "di zup iz zeyer geshmak! — The soup is very tasty!"]],
    drills: [{ p: "waiter: ___", a: ["קעלנער", "kelner"] }, { p: "bill: ___", a: ["חשבון", "kheshbn"] }, { p: "tasty: ___", a: ["געשמאַק", "geshmak"] }] },
  { n: 31, key: "emergency", cat: "health", title: "הילף! Emergencies", gtitle: "Emergencies", goal: "Call for help, phone the police and say you are lost.", can: ["Say הילף!", "Say רופֿט די פּאָליציי!", "Say איך האָב פֿאַרבלאָנדזשעט"],
    words: [["הילף", "hilf", "help"], ["פּאָליציי", "politsey", "police"], ["אַמבולאַנס", "ambulans", "ambulance"], ["פֿײַער", "fayer", "fire"], ["אומגליק", "umglik", "accident; misfortune"]],
    sum: "הילף! (hilf!: help!); רופֿט די פּאָליציי! (ruft di politsey!: call the police!); עס איז געשען אַן אומגליק (there’s been an accident); איך האָב פֿאַרבלאָנדזשעט (I’m lost).",
    body: ["**Calling**: *רופֿט די פּאָליציי!*, *רופֿט אַן אַמבולאַנס!*", "**What happened**: *עס איז געשען אַן אומגליק* (there’s been an accident), *פֿײַער!* (fire!).", "**Lost**: *איך האָב פֿאַרבלאָנדזשעט* (ikh hob farblondzhet, I’ve lost my way)."],
    ex: [["הילף! איך האָב פֿאַרבלאָנדזשעט.", "hilf! ikh hob farblondzhet. — Help! I’m lost."], ["רופֿט די פּאָליציי!", "ruft di politsey! — Call the police!"]],
    drills: [{ p: "police: ___", a: ["פּאָליציי", "politsey"] }, { p: "fire: ___", a: ["פֿײַער", "fayer"] }, { p: "help: ___", a: ["הילף", "hilf"] }] },
]);

export const EXT_TOPICS_41 = { yi };
