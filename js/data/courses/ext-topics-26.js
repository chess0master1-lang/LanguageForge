// Nature, colour and school units for Twi, Fijian, Setswana, Sesotho and Sepedi.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

const GOALS = {
  nature: ["Nature and animals", "Name animals and features of the landscape."],
  colours: ["Colours and describing things", "Name colours and describe things."],
  school: ["School and studying", "Talk about school, lessons, writing and exams."],
};
const LEVEL = { colours: "A1" };

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.key];
    const level = LEVEL[s.key] || "A2";
    out.units.push({ n, level, title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || "n", s.key, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: n, level, title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const tw = topics("tw", 14,
  { key: "nature", title: "Abɔdeɛ: nature", can: ["Name animals and the landscape", "Say Mehunuu anomaa bi", "Talk about ɛpo"],
    words: [["kraman", "dog"], ["agyinamoa", "cat"], ["nantwie", "cow"], ["anomaa", "bird"], ["bepɔ", "mountain"], ["asubɔnten", "river"], ["dua", "tree"], ["ɛpo", "sea"]],
    sum: "Mehunuu anomaa bi (I saw a bird); wɔ dua no so (on the tree); Ɛpo no yɛ fɛ (the sea is beautiful).",
    body: ["**Seeing**: *Mehunuu* + noun: *Mehunuu anomaa bi wɔ dua no so*.", "**Position words** come after the noun: *dua no so* (on the tree), *dan no mu* (in the room).", "**Animals**: *kraman* (dog), *agyinamoa* (cat), *nantwie* (cow), *akokɔ* (chicken)."],
    ex: [["Mehunuu anomaa bi wɔ dua no so.", "I saw a bird in the tree."], ["Ɛpo no yɛ fɛ.", "The sea is beautiful."]],
    drills: [{ p: "dog: ___", a: ["kraman"] }, { p: "bird: ___", a: ["anomaa"] }, { p: "tree: ___", a: ["dua"] }] },
  { key: "colours", title: "Kɔla: colours", can: ["Name colours", "Say kaa kɔkɔɔ", "Say Me ntadeɛ yɛ fitaa"],
    words: [["kɔla", "colour"], ["kɔkɔɔ", "red", "", "adj"], ["tuntum", "black", "", "adj"], ["fitaa", "white", "", "adj"], ["bruu", "blue", "", "adj"], ["ahabammono", "green", "", "adj"]],
    sum: "Colours follow the noun: kaa kɔkɔɔ (a red car); “is” + colour with yɛ: Me ntadeɛ yɛ fitaa (my shirt is white).",
    body: ["**After the noun**: *kaa kɔkɔɔ*, *dan fitaa* (a white house).", "**“Is”**: *yɛ*: *Me ntadeɛ yɛ fitaa*.", "**Green** is *ahabammono* (“fresh leaf”); *kente* cloth combines many bright colours."],
    ex: [["Mewɔ kaa kɔkɔɔ.", "I have a red car."], ["Me ntadeɛ yɛ fitaa.", "My shirt is white."]],
    drills: [{ p: "red: ___", a: ["kɔkɔɔ", "kokoo"] }, { p: "black: ___", a: ["tuntum"] }, { p: "white: ___", a: ["fitaa"] }] },
  { key: "school", title: "Sukuu mu: school", can: ["Say Mesua Twi wɔ sukuu", "Say Ɔkyena mewɔ sɔhwɛ", "Name classroom things"],
    words: [["sukuuni", "pupil"], ["adesua", "lesson; learning"], ["sɔhwɛ", "exam; test"], ["pɛn", "pen"], ["kyerɛw", "to write", "", "v"], ["sua", "to learn", "", "v"]],
    sum: "Mesua Twi wɔ sukuu (I learn Twi at school); Ɔkyena mewɔ sɔhwɛ (I have an exam tomorrow); kyerɛw (to write).",
    body: ["**Learning**: *sua*: *Mesua Twi wɔ sukuu*; a teacher is *ɔkyerɛkyerɛfoɔ*.", "**Exams**: *Ɔkyena mewɔ sɔhwɛ*.", "**Writing**: *kyerɛw*: *Kyerɛw wo din* (write your name)."],
    ex: [["Mesua Twi wɔ sukuu.", "I learn Twi at school."], ["Ɔkyena mewɔ sɔhwɛ.", "I have an exam tomorrow."]],
    drills: [{ p: "pupil: ___", a: ["sukuuni"] }, { p: "exam: ___", a: ["sɔhwɛ", "sohwe"] }, { p: "to write: ___", a: ["kyerɛw", "kyerew"] }] });

const fj = topics("fj", 14,
  { key: "nature", title: "Na veika bula: nature", can: ["Name animals and the landscape", "Say Au a raica e dua na manumanu vuka", "Talk about na wasawasa"],
    words: [["koli", "dog"], ["pusi", "cat"], ["manumanu vuka", "bird"], ["ulunivanua", "mountain"], ["uciwai", "river"], ["vunikau", "tree"], ["wasawasa", "sea; ocean"], ["vonu", "turtle"]],
    sum: "Au a raica e dua na manumanu vuka (I saw a bird); E totoka na wasawasa (the sea is beautiful).",
    body: ["**Seeing**: *Au a raica* + noun: *Au a raica e dua na manumanu vuka e na vunikau*.", "**The sea**: *na wasawasa*; the *vonu* (turtle) features in Fijian stories.", "**Animals**: *koli* (dog), *pusi* (cat), *vuaka* (pig), *toa* (chicken)."],
    ex: [["Au a raica e dua na manumanu vuka e na vunikau.", "I saw a bird in the tree."], ["E totoka na wasawasa e Viti.", "The sea in Fiji is beautiful."]],
    drills: [{ p: "dog: ___", a: ["koli"] }, { p: "tree: ___", a: ["vunikau"] }, { p: "sea: ___", a: ["wasawasa"] }] },
  { key: "colours", title: "Na roka: colours", can: ["Name colours", "Say E damudamu na noqu motoka", "Use reduplicated colour words"],
    words: [["roka", "colour"], ["damudamu", "red", "", "adj"], ["loaloa", "black", "", "adj"], ["vulavula", "white", "", "adj"], ["karakarawa", "blue", "", "adj"], ["drokadroka", "green", "", "adj"], ["dromodromo", "yellow", "", "adj"]],
    sum: "“Is” + colour: E damudamu na noqu motoka (my car is red); after the noun: na vale vulavula (the white house); many colour words are doubled.",
    body: ["**“Is” + colour**: *E* + colour + noun: *E damudamu na noqu motoka*.", "**After the noun**: *na vale vulavula* (the white house).", "**Doubling**: colour words repeat a stem: *damu → damudamu*, *vula → vulavula*."],
    ex: [["E damudamu na noqu motoka.", "My car is red."], ["E karakarawa na lomalagi nikua.", "The sky is blue today."]],
    drills: [{ p: "red: ___", a: ["damudamu"] }, { p: "white: ___", a: ["vulavula"] }, { p: "colour: ___", a: ["roka"] }] },
  { key: "school", title: "E na koronivuli: school", can: ["Say Au vulica tiko na vosa vakaviti", "Say E dua na noqu vakatovotovo nimataka", "Name classroom things"],
    words: [["gonevuli", "pupil"], ["kalasi", "class"], ["vakatovotovo", "test; exam"], ["peni", "pen"], ["vola", "to write", "", "v"], ["vuli", "to learn; to study", "", "v"]],
    sum: "Au vulica tiko na vosa vakaviti (I’m learning Fijian); E dua na noqu vakatovotovo nimataka (I have a test tomorrow).",
    body: ["**Learning**: *vuli* (to study); with an object *vulica*: *Au vulica tiko na vosa vakaviti*; a teacher is *qasenivuli*.", "**Tests**: *E dua na noqu vakatovotovo nimataka*.", "**Writing**: *vola*: *Vola na yacamu* (write your name)."],
    ex: [["Au vulica tiko na vosa vakaviti.", "I’m learning Fijian."], ["E dua na noqu vakatovotovo nimataka.", "I have a test tomorrow."]],
    drills: [{ p: "pupil: ___", a: ["gonevuli"] }, { p: "to write: ___", a: ["vola"] }, { p: "test: ___", a: ["vakatovotovo"] }] });

const tn = topics("tn", 14,
  { key: "nature", title: "Tlholego: nature", can: ["Name animals and the landscape", "Say Ke bone nonyane", "Say Kgomo ke khumo"],
    words: [["ntšwa", "dog"], ["katse", "cat"], ["kgomo", "cow"], ["nonyane", "bird"], ["thaba", "mountain; hill"], ["noka", "river"], ["setlhare", "tree; medicine plant"], ["tau", "lion"]],
    sum: "Ke bone nonyane (I saw a bird); mo setlhareng (in the tree); Kgomo ke khumo (cattle are wealth: a saying).",
    body: ["**Seeing**: *Ke bone* + noun: *Ke bone nonyane mo setlhareng*.", "**Cattle** (*dikgomo*) are central to Tswana life: *Kgomo ke khumo* (cattle are wealth).", "**Wildlife**: the Okavango Delta has *tau* (lions), *tlou* (elephants) and many birds."],
    ex: [["Ke bone nonyane mo setlhareng.", "I saw a bird in the tree."], ["Kgomo ke khumo.", "Cattle are wealth (a saying)."]],
    drills: [{ p: "cow: ___", a: ["kgomo"] }, { p: "river: ___", a: ["noka"] }, { p: "bird: ___", a: ["nonyane"] }] },
  { key: "colours", title: "Mebala: colours", can: ["Name colours", "Say Koloi ya me e khibidu", "Describe the flag"],
    words: [["mmala", "colour"], ["khibidu", "red", "", "adj"], ["ntsho", "black", "", "adj"], ["tshweu", "white", "", "adj"], ["tala", "green; blue", "", "adj"], ["serolwana", "yellow", "", "adj"]],
    sum: "“Is” + colour with e (for koloi): Koloi ya me e khibidu (my car is red); the marker agrees with the noun.",
    body: ["**“Is” + colour**: a marker agreeing with the noun + colour: *Koloi ya me e khibidu*, *Ntlo e tshweu* (the house is white).", "**Tala** covers green and light blue.", "**The flag** of Botswana is light blue, with a black stripe edged in white."],
    ex: [["Koloi ya me e khibidu.", "My car is red."], ["Ntlo ya rona e tshweu.", "Our house is white."]],
    drills: [{ p: "red: ___", a: ["khibidu"] }, { p: "white: ___", a: ["tshweu"] }, { p: "colour: ___", a: ["mmala"] }] },
  { key: "school", title: "Kwa sekolong: school", can: ["Say Ke ithuta Setswana", "Say Ka moso ke na le tlhatlhobo", "Name classroom things"],
    words: [["moithuti", "student; pupil"], ["tlhatlhobo", "exam"], ["pene", "pen"], ["kwala", "to write", "", "v"], ["ithuta", "to learn", "", "v"]],
    sum: "Ke ithuta Setswana kwa sekolong (I’m learning Setswana at school); Ka moso ke na le tlhatlhobo (tomorrow I have an exam).",
    body: ["**Learning**: *ithuta* (to teach oneself): *Ke ithuta Setswana*; to teach is *ruta*, a teacher *morutabana*.", "**Exams**: *Ka moso ke na le tlhatlhobo*.", "**Writing**: *kwala*: *Kwala leina la gago* (write your name)."],
    ex: [["Ke ithuta Setswana kwa sekolong.", "I’m learning Setswana at school."], ["Ka moso ke na le tlhatlhobo.", "Tomorrow I have an exam."]],
    drills: [{ p: "student: ___", a: ["moithuti"] }, { p: "exam: ___", a: ["tlhatlhobo"] }, { p: "to write: ___", a: ["kwala"] }] });

const st = topics("st", 14,
  { key: "nature", title: "Tlhaho: nature", can: ["Name animals and the landscape", "Say Ke bone nonyana", "Say Lesotho ke naha ya dithaba"],
    words: [["ntja", "dog"], ["katse", "cat"], ["kgomo", "cow"], ["nonyana", "bird"], ["thaba", "mountain"], ["noka", "river"], ["sefate", "tree"], ["pere", "horse"]],
    sum: "Ke bone nonyana (I saw a bird); sefateng (in the tree); Lesotho ke naha ya dithaba (Lesotho is a country of mountains).",
    body: ["**Seeing**: *Ke bone* + noun: *Ke bone nonyana sefateng*.", "**Mountains**: *thaba → dithaba*; Lesotho is called the Kingdom in the Sky.", "**Horses**: the Basotho pony (*pere*) carries people over mountain paths."],
    ex: [["Lesotho ke naha ya dithaba.", "Lesotho is a country of mountains."], ["Ke bone nonyana sefateng.", "I saw a bird in the tree."]],
    drills: [{ p: "mountain: ___", a: ["thaba"] }, { p: "horse: ___", a: ["pere"] }, { p: "tree: ___", a: ["sefate"] }] },
  { key: "colours", title: "Mebala: colours", can: ["Name colours", "Say Koloi ya ka e kgubedu", "Describe a Basotho blanket"],
    words: [["mmala", "colour"], ["kgubedu", "red", "", "adj"], ["ntsho", "black", "", "adj"], ["tshweu", "white", "", "adj"], ["tala", "green", "", "adj"], ["mosehla", "yellow", "", "adj"]],
    sum: "“Is” + colour: Koloi ya ka e kgubedu (my car is red); Kobo ya ka e tala (my blanket is green).",
    body: ["**“Is” + colour**: a marker agreeing with the noun + colour: *Koloi ya ka e kgubedu*, *Ntlo e tshweu* (the house is white).", "**Blankets**: the colourful Basotho blanket (*kobo*) is worn as a cloak.", "**Asking**: *E mmala ofe?* (what colour is it?)."],
    ex: [["Koloi ya ka e kgubedu.", "My car is red."], ["Kobo ya ka e tala.", "My blanket is green."]],
    drills: [{ p: "red: ___", a: ["kgubedu"] }, { p: "black: ___", a: ["ntsho"] }, { p: "colour: ___", a: ["mmala"] }] },
  { key: "school", title: "Sekolong: school", can: ["Say Ke ithuta Sesotho", "Say Hosane ke na le hlahlobo", "Name classroom things"],
    words: [["moithuti", "student; pupil"], ["hlahlobo", "exam"], ["pene", "pen"], ["ngola", "to write", "", "v"], ["ithuta", "to learn", "", "v"]],
    sum: "Ke ithuta Sesotho sekolong (I’m learning Sesotho at school); Hosane ke na le hlahlobo (tomorrow I have an exam).",
    body: ["**Learning**: *ithuta*: *Ke ithuta Sesotho sekolong*; to teach is *ruta*, a teacher *mosuwe*.", "**Exams**: *Hosane ke na le hlahlobo*.", "**Writing**: *ngola*: *Ngola lebitso la hao* (write your name)."],
    ex: [["Ke ithuta Sesotho sekolong.", "I’m learning Sesotho at school."], ["Hosane ke na le hlahlobo.", "Tomorrow I have an exam."]],
    drills: [{ p: "student: ___", a: ["moithuti"] }, { p: "exam: ___", a: ["hlahlobo"] }, { p: "to write: ___", a: ["ngola"] }] });

const nso = topics("nso", 14,
  { key: "nature", title: "Tlhago: nature", can: ["Name animals and the landscape", "Say Ke bone nonyana", "Describe a thaba"],
    words: [["mpša", "dog"], ["katse", "cat"], ["kgomo", "cow"], ["nonyana", "bird"], ["thaba", "mountain"], ["noka", "river"], ["mohlare", "tree"], ["tau", "lion"]],
    sum: "Ke bone nonyana mohlareng (I saw a bird in the tree); Thaba ye e telele kudu (this mountain is very high).",
    body: ["**Seeing**: *Ke bone* + noun: *Ke bone nonyana mohlareng*.", "**Describing**: *Thaba ye e telele kudu* (*kudu* = very).", "**Wildlife**: Limpopo borders the Kruger Park, with *tau* (lions) and *tlou* (elephants)."],
    ex: [["Ke bone nonyana mohlareng.", "I saw a bird in the tree."], ["Thaba ye e telele kudu.", "This mountain is very high."]],
    drills: [{ p: "dog: ___", a: ["mpša", "mpsa"] }, { p: "river: ___", a: ["noka"] }, { p: "tree: ___", a: ["mohlare"] }] },
  { key: "colours", title: "Mebala: colours", can: ["Name colours", "Say Koloi ya ka ke ye khwibidu", "Ask about colours"],
    words: [["mmala", "colour"], ["khwibidu", "red", "", "adj"], ["ntsho", "black", "", "adj"], ["tšhweu", "white", "", "adj"], ["tala", "green", "", "adj"], ["serolane", "yellow", "", "adj"]],
    sum: "“Is” + colour: Koloi ya ka ke ye khwibidu (my car is red); Hempe ya ka ke ye tšhweu (my shirt is white).",
    body: ["**“Is” + colour**: *ke* + a pointer agreeing with the noun + colour: *Koloi ya ka ke ye khwibidu*.", "**After the noun**: *ntlo ye tšhweu* (the white house).", "**Asking**: *Ke mmala ofe?* (what colour is it?)."],
    ex: [["Koloi ya ka ke ye khwibidu.", "My car is red."], ["Hempe ya ka ke ye tšhweu.", "My shirt is white."]],
    drills: [{ p: "red: ___", a: ["khwibidu"] }, { p: "white: ___", a: ["tšhweu", "tshweu"] }, { p: "colour: ___", a: ["mmala"] }] },
  { key: "school", title: "Sekolong: school", can: ["Say Ke ithuta Sepedi", "Say Ka moso ke na le tlhahlobo", "Name classroom things"],
    words: [["morutwana", "pupil"], ["tlhahlobo", "exam"], ["pene", "pen"], ["ngwala", "to write", "", "v"], ["ithuta", "to learn", "", "v"]],
    sum: "Ke ithuta Sepedi sekolong (I’m learning Sepedi at school); Ka moso ke na le tlhahlobo (tomorrow I have an exam).",
    body: ["**Learning**: *ithuta*: *Ke ithuta Sepedi sekolong*; to teach is *ruta*, a teacher *morutiši*.", "**Exams**: *Ka moso ke na le tlhahlobo*.", "**Writing**: *ngwala*: *Ngwala leina la gago* (write your name)."],
    ex: [["Ke ithuta Sepedi sekolong.", "I’m learning Sepedi at school."], ["Ka moso ke na le tlhahlobo.", "Tomorrow I have an exam."]],
    drills: [{ p: "pupil: ___", a: ["morutwana"] }, { p: "exam: ___", a: ["tlhahlobo"] }, { p: "to write: ___", a: ["ngwala"] }] });

export const EXT_TOPICS_26 = { tw, fj, tn, st, nso };
