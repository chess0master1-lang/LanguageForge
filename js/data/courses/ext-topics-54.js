// Body and emergency units for Tetum, Ilocano, Hiligaynon, Hmong and Breton.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function pair(id, nBody, nHelp, b, h) {
  const BODY = "Name parts of the body and say what hurts.";
  const HELP = "Call for help, phone the police and say you are lost.";
  return {
    units: [{ n: nBody, level: "A2", title: b.title, goal: BODY, can: b.can }, { n: nHelp, level: "A2", title: h.title, goal: HELP, can: h.can }],
    vocab: [...b.words.map(([t, g]) => V(t, g, "n", "health", nBody)), ...h.words.map(([t, g, pos]) => V(t, g, pos || "n", "health", nHelp))],
    grammar: [
      { id: `${id}-topic-body`, u: nBody, level: "A2", title: "The body and what hurts", summary: b.sum, body: b.body, examples: b.ex, drills: b.drills },
      { id: `${id}-topic-emergency`, u: nHelp, level: "A2", title: "Emergencies", summary: h.sum, body: h.body, examples: h.ex, drills: h.drills },
    ],
    dialogues: [],
  };
}

const tet = pair("tet", 21, 22,
  { title: "Isin: the body", can: ["Say Ha'u-nia ain moras", "Say Fase ita-nia liman"],
    words: [["isin", "body"], ["liman", "hand; arm"], ["ain", "foot; leg"], ["matan", "eye"], ["tilun", "ear"], ["ibun", "mouth"], ["inus", "nose"], ["nehan", "tooth"]],
    sum: "Ha'u-nia ain moras (my leg hurts); Ha'u-nia nehan moras (my tooth hurts); Fase ita-nia liman (wash your hands).",
    body: ["**What hurts**: *ha'u-nia* (my) + body part + *moras* (sick, painful).", "**Your**: *ó-nia* (familiar) or *ita-nia* (polite).", "**Washing**: *Fase ita-nia liman*."],
    ex: [["Ha'u-nia nehan moras.", "My tooth hurts."], ["Fase ita-nia liman molok han.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["liman"] }, { p: "eye: ___", a: ["matan"] }, { p: "tooth: ___", a: ["nehan"] }] },
  { title: "Ajuda! Emergencies", can: ["Say Bolu polísia!", "Say Ha'u lakon dalan"],
    words: [["ajuda", "help"], ["polísia", "police"], ["ahi", "fire"], ["asidente", "accident"]],
    sum: "Ajuda! (help!); Bolu polísia! (call the police!); Iha asidente (there’s been an accident); Ha'u lakon dalan (I’m lost).",
    body: ["**Calling**: *Bolu polísia!*", "**What happened**: *Iha asidente*, *Ahi!* (fire!).", "**Lost**: *Ha'u lakon dalan* (I’ve lost the way)."],
    ex: [["Ajuda, ha'u lakon dalan!", "Help, I’m lost!"], ["Iha asidente, bolu polísia!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polísia", "polisia"] }, { p: "fire: ___", a: ["ahi"] }, { p: "accident: ___", a: ["asidente"] }] });

const ilo = pair("ilo", 21, 22,
  { title: "Bagi: the body", can: ["Say Agsakit ti sakak", "Say Bugguam dagiti imam"],
    words: [["bagi", "body"], ["ima", "hand; arm"], ["saka", "foot; leg"], ["lapayag", "ear"], ["ngiwat", "mouth"], ["agong", "nose"], ["ngipen", "tooth"]],
    sum: "Agsakit ti sakak (my foot hurts); Agsakit ti ngipenko (my tooth hurts); Bugguam dagiti imam (wash your hands).",
    body: ["**My** is an ending: *saka-k* (my foot), *ngipen-ko* (my tooth) (*-k* after a vowel, *-ko* after a consonant).", "**What hurts**: *Agsakit ti* + body part with *-k / -ko*.", "**Washing**: *Bugguam dagiti imam* (wash your hands)."],
    ex: [["Agsakit ti ngipenko.", "My tooth hurts."], ["Bugguam dagiti imam sakbay a mangan.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["ima"] }, { p: "ear: ___", a: ["lapayag"] }, { p: "tooth: ___", a: ["ngipen"] }] },
  { title: "Tulong! Emergencies", can: ["Say Awagam ti polis!", "Say Napukawak"],
    words: [["tulong", "help"], ["polis", "police"], ["apuy", "fire"], ["aksidente", "accident"]],
    sum: "Tulong! (help!); Awagam ti polis! (call the police!); Adda aksidente (there’s been an accident); Napukawak (I’m lost).",
    body: ["**Calling**: *Awagam ti polis!*", "**What happened**: *Adda aksidente*, *Apuy!* (fire!).", "**Lost**: *Napukawak* (I’m lost)."],
    ex: [["Tulong, napukawak!", "Help, I’m lost!"], ["Adda aksidente, awagam ti polis!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polis"] }, { p: "fire: ___", a: ["apuy"] }, { p: "help: ___", a: ["tulong"] }] });

const hil = pair("hil", 21, 22,
  { title: "Lawas: the body", can: ["Say Masakit ang tiil ko", "Say Hugasi ang imo kamot"],
    words: [["lawas", "body"], ["kamot", "hand"], ["tiil", "foot"], ["dulunggan", "ear"], ["baba", "mouth"], ["ilong", "nose"], ["ngipon", "tooth"]],
    sum: "Masakit ang tiil ko (my foot hurts); Masakit ang ngipon ko (my tooth hurts); Hugasi ang imo kamot (wash your hands).",
    body: ["**What hurts**: *Masakit ang* + body part + *ko* (my).", "**Your**: *imo* before the noun or *mo* after it: *ang imo kamot*, *ang kamot mo*.", "**Washing**: *Hugasi ang imo kamot*."],
    ex: [["Masakit ang ngipon ko.", "My tooth hurts."], ["Hugasi ang imo kamot antes magkaon.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["kamot"] }, { p: "foot: ___", a: ["tiil"] }, { p: "tooth: ___", a: ["ngipon"] }] },
  { title: "Bulig! Emergencies", can: ["Say Tawga ang pulis!", "Say Nadula ako"],
    words: [["bulig", "help"], ["pulis", "police"], ["sunog", "fire (a blaze)"], ["aksidente", "accident"]],
    sum: "Bulig! (help!); Tawga ang pulis! (call the police!); May aksidente (there’s been an accident); Nadula ako (I’m lost).",
    body: ["**Calling**: *Tawga ang pulis!*", "**What happened**: *May aksidente*, *Sunog!* (fire!).", "**Lost**: *Nadula ako* (I’m lost)."],
    ex: [["Bulig, nadula ako!", "Help, I’m lost!"], ["May aksidente, tawga ang pulis!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["pulis"] }, { p: "fire: ___", a: ["sunog"] }, { p: "help: ___", a: ["bulig"] }] });

const hmn = pair("hmn", 20, 21,
  { title: "Lub cev: the body", can: ["Say Kuv ko taw mob", "Say Ntxuav koj txhais tes"],
    words: [["lub cev", "body"], ["tes", "hand; arm"], ["ko taw", "foot"], ["qhov muag", "eye"], ["pob ntseg", "ear"], ["qhov ncauj", "mouth"], ["qhov ntswg", "nose"], ["hniav", "tooth; teeth"]],
    sum: "Kuv ko taw mob (my foot hurts); Kuv hniav mob (my tooth hurts); Ntxuav koj txhais tes (wash your hands).",
    body: ["**What hurts**: *Kuv* (my) + body part + *mob* (hurts, is sick).", "**Classifiers**: many body words come with one: *lub cev*, *qhov muag*, *txhais tes* (a hand).", "**Washing**: *Ntxuav koj txhais tes*."],
    ex: [["Kuv hniav mob.", "My tooth hurts."], ["Ntxuav koj txhais tes ua ntej noj mov.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["tes"] }, { p: "eye: qhov ___", a: ["muag"] }, { p: "tooth: ___", a: ["hniav"] }] },
  { title: "Pab kuv! Emergencies", can: ["Say Hu tub ceev xwm!", "Say Kuv ploj lawm"],
    words: [["tub ceev xwm", "police officer"], ["hluav taws", "fire"], ["xwm txheej", "accident; incident"], ["pab", "to help", "v"]],
    sum: "Pab kuv! (help me!); Hu tub ceev xwm! (call the police!); Muaj xwm txheej (there’s been an accident); Kuv ploj lawm (I’m lost).",
    body: ["**Help**: *Pab kuv!*", "**Calling**: *Hu tub ceev xwm!*", "**What happened**: *Muaj xwm txheej*, *Hluav taws!* (fire!); *Kuv ploj lawm* (I’m lost)."],
    ex: [["Pab kuv, kuv ploj lawm!", "Help me, I’m lost!"], ["Muaj xwm txheej, hu tub ceev xwm!", "There’s been an accident; call the police!"]],
    drills: [{ p: "to help: ___", a: ["pab"] }, { p: "fire: hluav ___", a: ["taws"] }, { p: "I’m lost: Kuv ___ lawm", a: ["ploj"] }] });

const br = pair("br", 22, 23,
  { title: "Ar c’horf: the body", can: ["Say Droug am eus em zroad", "Say Gwalc’hit ho taouarn"],
    words: [["korf", "body"], ["dorn", "hand (pl. daouarn)"], ["troad", "foot"], ["lagad", "eye"], ["skouarn", "ear"], ["genou", "mouth"], ["fri", "nose"]],
    sum: "Droug am eus em zroad (my foot hurts); Droug am eus em fenn (I have a headache); Gwalc’hit ho taouarn (wash your hands).",
    body: ["**Pain**: *Droug am eus em* + body part (mutated): *em zroad* (in my foot), *em fenn* (in my head).", "**Pairs** use *daou-*: *daouarn* (two hands), *daoulagad* (two eyes).", "**Washing**: *Gwalc’hit ho taouarn*."],
    ex: [["Droug am eus em zroad.", "My foot hurts."], ["Gwalc’hit ho taouarn a-raok debriñ.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["dorn"] }, { p: "eye: ___", a: ["lagad"] }, { p: "tooth: ___", a: ["dant"] }] },
  { title: "Sikour! Emergencies", can: ["Say Galvit ar polis!", "Say Kollet on"],
    words: [["sikour", "help"], ["polis", "police"], ["tan", "fire"], ["droukziwezh", "accident"]],
    sum: "Sikour! (help!); Galvit ar polis! (call the police!); Un droukziwezh a zo bet (there’s been an accident); Kollet on (I’m lost).",
    body: ["**Calling**: *Galvit ar polis!*", "**What happened**: *Un droukziwezh a zo bet*, *Tan!* (fire!).", "**Lost**: *Kollet on* (I’m lost)."],
    ex: [["Sikour, kollet on!", "Help, I’m lost!"], ["Un droukziwezh a zo bet, galvit ar polis!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polis"] }, { p: "fire: ___", a: ["tan"] }, { p: "help: ___", a: ["sikour"] }] });

export const EXT_TOPICS_54 = { tet, ilo, hil, hmn, br };
