// Body and emergency units for six creole courses: Papiamento, Jamaican Patois, Mauritian Creole, Antillean Creole, Krio, Cape Verdean Creole.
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

const pap = pair("pap", 21, 22,
  { title: "Kurpa: the body", can: ["Say Mi pia ta hasi mi doló", "Say Laba bo man"],
    words: [["kurpa", "body"], ["man", "hand"], ["pia", "foot; leg"], ["wowo", "eye"], ["oreu", "ear"], ["boka", "mouth"], ["nanishi", "nose"], ["djente", "tooth"]],
    sum: "Mi pia ta hasi mi doló (my foot hurts); Mi djente ta hasi mi doló (my tooth hurts); Laba bo man (wash your hands).",
    body: ["**What hurts**: *Mi* + body part + *ta hasi mi doló*.", "**Your**: *bo*: *bo man* (your hand), *bo wowo* (your eye).", "**Plural** with *nan*: *mi wowonan* (my eyes)."],
    ex: [["Mi djente ta hasi mi doló.", "My tooth hurts."], ["Laba bo man promé ku bo kome.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["man"] }, { p: "eye: ___", a: ["wowo"] }, { p: "tooth: ___", a: ["djente"] }] },
  { title: "Yuda mi! Emergencies", can: ["Say Yuda mi!", "Say Yama polis!", "Say Mi a pèrdè"],
    words: [["polis", "police"], ["ambulans", "ambulance"], ["kandela", "fire"], ["aksidente", "accident"], ["yuda", "to help", "v"]],
    sum: "Yuda mi! (help me!); Yama polis! (call the police!); A pasa un aksidente (there’s been an accident); Mi a pèrdè (I’m lost).",
    body: ["**Calling**: *Yama polis!*, *Yama un ambulans!*", "**What happened**: *A pasa un aksidente*, *Kandela!* (fire!).", "**Lost**: *Mi a pèrdè* (I’m lost)."],
    ex: [["Yuda mi, mi a pèrdè!", "Help me, I’m lost!"], ["A pasa un aksidente, yama un ambulans!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["polis"] }, { p: "fire: ___", a: ["kandela"] }, { p: "accident: ___", a: ["aksidente"] }] });

const jam = pair("jam", 16, 17,
  { title: "Di body: the body", can: ["Say Mi foot a hot mi", "Say Wash yuh han dem"],
    words: [["han", "hand; arm"], ["foot", "foot; leg"], ["yeye", "eye"], ["mout", "mouth"], ["teet", "teeth"]],
    sum: "Mi foot a hot mi (my leg hurts); Mi teet a hot mi (my teeth hurt); Wash yuh han dem (wash your hands).",
    body: ["**What hurts**: *Mi* + body part + *a hot mi*: *Mi foot a hot mi*, *Mi belly a hot mi*.", "**foot** covers the whole leg, and **han** the whole arm.", "**Plural** with *dem*: *yuh han dem* (your hands)."],
    ex: [["Mi foot a hot mi from yessideh.", "My leg has hurt since yesterday."], ["Wash yuh han dem before yuh nyam.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["han"] }, { p: "eye: ___", a: ["yeye"] }, { p: "teeth: ___", a: ["teet"] }] },
  { title: "Help! Emergencies", can: ["Say Call di police!", "Say Mi lost"],
    words: [["police", "police"], ["ambulance", "ambulance"], ["fyah", "fire"], ["accident", "accident"]],
    sum: "Help mi! (help me!); Call di police! (call the police!); Accident happen (there’s been an accident); Mi lost (I’m lost).",
    body: ["**Calling**: *Call di police!*, *Call di ambulance!*", "**What happened**: *Accident happen*, *Fyah!* (fire!).", "**Lost**: *Mi lost* (I’m lost)."],
    ex: [["Help mi, mi lost!", "Help me, I’m lost!"], ["Accident happen, call di ambulance!", "There’s been an accident; call the ambulance!"]],
    drills: [{ p: "fire: ___", a: ["fyah"] }, { p: "accident: ___", a: ["accident"] }, { p: "police: ___", a: ["police"] }] });

const mfe = pair("mfe", 21, 22,
  { title: "Lekor: the body", can: ["Say Mo lipie fer mal", "Say Lav to lame"],
    words: [["lekor", "body"], ["lame", "hand"], ["lipie", "foot"], ["lizie", "eye"], ["zorey", "ear"], ["labous", "mouth"], ["nene", "nose"], ["ledan", "tooth"]],
    sum: "Mo lipie fer mal (my foot hurts); Mo ledan pe fer mal (my tooth is hurting); Lav to lame (wash your hands).",
    body: ["**What hurts**: *Mo* + body part + *fer mal*: *Mo lipie fer mal*.", "**French articles fused** into the noun: *lame* (hand), *lipie* (foot), *ledan* (tooth).", "**Your**: *to*: *to lame*, *to lizie*."],
    ex: [["Mo ledan pe fer mal.", "My tooth is hurting."], ["Lav to lame avan manze.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["lame"] }, { p: "eye: ___", a: ["lizie"] }, { p: "tooth: ___", a: ["ledan"] }] },
  { title: "Ed mwa! Emergencies", can: ["Say Apel lapolis!", "Say Mo finn perdi"],
    words: [["lapolis", "police"], ["lanbilans", "ambulance"], ["dife", "fire"], ["aksidan", "accident"]],
    sum: "Ed mwa! (help me!); Apel lapolis! (call the police!); Ena enn aksidan (there’s been an accident); Mo finn perdi (I’m lost).",
    body: ["**Calling**: *Apel lapolis!*, *Apel lanbilans!*", "**What happened**: *Ena enn aksidan*, *Dife!* (fire!).", "**Lost**: *Mo finn perdi* (I’m lost)."],
    ex: [["Ed mwa, mo finn perdi!", "Help me, I’m lost!"], ["Ena enn aksidan, apel lanbilans!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["lapolis"] }, { p: "fire: ___", a: ["dife"] }, { p: "ambulance: ___", a: ["lanbilans"] }] });

const gcf = pair("gcf", 21, 22,
  { title: "Kò: the body", can: ["Say Pyé an mwen ka fè mwen mal", "Say Lavé men a-w"],
    words: [["kò", "body"], ["men", "hand"], ["pyé", "foot"], ["zyé", "eye"], ["zòrèy", "ear"], ["bouch", "mouth"], ["nen", "nose"], ["dan", "tooth"]],
    sum: "Pyé an mwen ka fè mwen mal (my foot hurts); Dan an mwen ka fè mwen mal (my tooth hurts); Lavé men a-w (wash your hands).",
    body: ["**What hurts**: body part + *an mwen* (my) + *ka fè mwen mal*.", "**My / your** come after the noun: *pyé an mwen* (my foot), *men a-w* (your hand).", "**Washing**: *Lavé men a-w*."],
    ex: [["Dan an mwen ka fè mwen mal.", "My tooth hurts."], ["Lavé men a-w avan ou manjé.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["men"] }, { p: "eye: ___", a: ["zyé"] }, { p: "tooth: ___", a: ["dan"] }] },
  { title: "Sekou! Emergencies", can: ["Say Kriyé lapolis!", "Say Mwen pèd"],
    words: [["lapolis", "police"], ["lanbilans", "ambulance"], ["difé", "fire"], ["aksidan", "accident"]],
    sum: "Sekou! (help!); Kriyé lapolis! (call the police!); Ni on aksidan (there’s been an accident); Mwen pèd (I’m lost).",
    body: ["**Calling**: *Kriyé lapolis!*, *Kriyé lanbilans!*", "**What happened**: *Ni on aksidan*, *Difé!* (fire!).", "**Lost**: *Mwen pèd* (I’m lost)."],
    ex: [["Sekou, mwen pèd!", "Help, I’m lost!"], ["Ni on aksidan, kriyé lanbilans!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["lapolis"] }, { p: "fire: ___", a: ["difé", "dife"] }, { p: "accident: ___", a: ["aksidan"] }] });

const kri = pair("kri", 16, 17,
  { title: "Bɔdi: the body", can: ["Say Mi fut de at mi", "Say Was yu an"],
    words: [["bɔdi", "body"], ["an", "hand; arm"], ["fut", "foot; leg"], ["yay", "eye"], ["yes", "ear"], ["mɔt", "mouth"], ["nos", "nose"], ["tit", "teeth"]],
    sum: "Mi fut de at mi (my foot hurts); Mi tit de at mi (my teeth hurt); Was yu an (wash your hands).",
    body: ["**What hurts**: *Mi* + body part + *de at mi*.", "**Spelling**: *yes* (ear) is not *yɛs* (yes); the vowels *ɛ* and *ɔ* matter.", "**Washing**: *Was yu an*."],
    ex: [["Mi fut de at mi.", "My foot hurts."], ["Was yu an bifo yu it.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["an"] }, { p: "eye: ___", a: ["yay"] }, { p: "mouth: ___", a: ["mɔt", "mot"] }] },
  { title: "Ɛp mi! Emergencies", can: ["Say Kɔl polis!", "Say A dɔn lɔs"],
    words: [["polis", "police"], ["ambyulans", "ambulance"], ["faya", "fire"], ["aksidɛnt", "accident"]],
    sum: "Ɛp mi! (help me!); Kɔl polis! (call the police!); Aksidɛnt dɔn apin (there’s been an accident); A dɔn lɔs (I’m lost).",
    body: ["**Calling**: *Kɔl polis!*, *Kɔl ambyulans!*", "**What happened**: *Aksidɛnt dɔn apin*, *Faya!* (fire!).", "**Lost**: *A dɔn lɔs* (I’m lost)."],
    ex: [["Ɛp mi, a dɔn lɔs!", "Help me, I’m lost!"], ["Aksidɛnt dɔn apin, kɔl ambyulans!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["polis"] }, { p: "fire: ___", a: ["faya"] }, { p: "accident: ___", a: ["aksidɛnt", "aksident"] }] });

const kea = pair("kea", 21, 22,
  { title: "Korpu: the body", can: ["Say N ten dor di denti", "Say Laba bu mon"],
    words: [["korpu", "body"], ["mon", "hand"], ["pé", "foot"], ["odju", "eye"], ["oreja", "ear"], ["boka", "mouth"], ["naris", "nose"], ["denti", "tooth"]],
    sum: "N ten dor di denti (I have toothache); N ten dor na pé (my foot hurts); Laba bu mon (wash your hands).",
    body: ["**Pain**: *N ten dor* + *di* / *na* + body part: *N ten dor di denti*, *N ten dor na pé*.", "**Your**: *bu*: *bu mon* (your hand).", "**Washing**: *Laba bu mon*."],
    ex: [["N ten dor di denti.", "I have toothache."], ["Laba bu mon antis di kume.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["mon"] }, { p: "eye: ___", a: ["odju"] }, { p: "tooth: ___", a: ["denti"] }] },
  { title: "Djuda-m! Emergencies", can: ["Say Txoma pulísia!", "Say N perde"],
    words: [["pulísia", "police"], ["ambulánsia", "ambulance"], ["fogu", "fire"], ["asidenti", "accident"]],
    sum: "Djuda-m! (help me!); Txoma pulísia! (call the police!); Kontise un asidenti (there’s been an accident); N perde (I’m lost).",
    body: ["**Calling**: *Txoma pulísia!*, *Txoma ambulánsia!*", "**What happened**: *Kontise un asidenti*, *Fogu!* (fire!).", "**Lost**: *N perde* (I’m lost)."],
    ex: [["Djuda-m, N perde!", "Help me, I’m lost!"], ["Kontise un asidenti, txoma ambulánsia!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["pulísia", "pulisia"] }, { p: "fire: ___", a: ["fogu"] }, { p: "accident: ___", a: ["asidenti"] }] });

export const EXT_TOPICS_50 = { pap, jam, mfe, gcf, kri, kea };
