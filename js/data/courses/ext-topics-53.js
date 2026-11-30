// Body and emergency units for Kinyarwanda, Kirundi, Lingala, Wolof and Twi.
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

const rw = pair("rw", 22, 23,
  { title: "Umubiri: the body", can: ["Say Ikirenge kirandya", "Say Karaba intoki"],
    words: [["umubiri", "body"], ["ukuboko", "arm; hand (pl. amaboko)"], ["ikirenge", "foot"], ["ijisho", "eye (pl. amaso)"], ["ugutwi", "ear"], ["umunwa", "mouth"], ["izuru", "nose"], ["iryinyo", "tooth (pl. amenyo)"]],
    sum: "Ikirenge kirandya (my foot hurts: “the foot bites me”); Iryinyo rirandya (I have toothache); Karaba intoki (wash your hands).",
    body: ["**What hurts**: body part + *-randya* with the noun’s class: *Umutwe urandya*, *Ikirenge kirandya*, *Iryinyo rirandya*.", "**Plurals** follow the class: *ijisho → amaso*, *iryinyo → amenyo*.", "**Washing**: *Karaba intoki* (wash your fingers, i.e. hands)."],
    ex: [["Iryinyo rirandya cyane.", "My tooth hurts a lot."], ["Karaba intoki mbere yo kurya.", "Wash your hands before eating."]],
    drills: [{ p: "foot: ___", a: ["ikirenge"] }, { p: "eye: ___", a: ["ijisho"] }, { p: "tooth: ___", a: ["iryinyo"] }] },
  { title: "Muntabare! Emergencies", can: ["Say Hamagara polisi!", "Say Narayobye"],
    words: [["ubufasha", "help"], ["polisi", "police"], ["umuriro", "fire"], ["impanuka", "accident"]],
    sum: "Muntabare! (help me!); Hamagara polisi! (call the police!); Habaye impanuka (there’s been an accident); Narayobye (I’m lost).",
    body: ["**Help**: *Muntabare!* (come to my rescue!).", "**Calling**: *Hamagara polisi!*", "**What happened**: *Habaye impanuka*, *Umuriro!* (fire!); *Narayobye* (I’m lost)."],
    ex: [["Muntabare, narayobye!", "Help me, I’m lost!"], ["Habaye impanuka, hamagara polisi!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polisi"] }, { p: "fire: ___", a: ["umuriro"] }, { p: "accident: ___", a: ["impanuka"] }] });

const rn = pair("rn", 20, 21,
  { title: "Umubiri: the body", can: ["Say Umutwe urandya", "Say Karaba amaboko"],
    words: [["umubiri", "body"], ["ukuboko", "arm; hand (pl. amaboko)"], ["ikirenge", "foot"], ["ijisho", "eye (pl. amaso)"], ["ugutwi", "ear"], ["akanwa", "mouth"], ["izuru", "nose"], ["iryinyo", "tooth (pl. amenyo)"]],
    sum: "Umutwe urandya (I have a headache); Ikirenge kirandya (my foot hurts); Karaba amaboko (wash your hands).",
    body: ["**What hurts**: body part + *-randya* agreeing with the noun: *Umutwe urandya*, *Ikirenge kirandya*.", "**Plurals**: *ukuboko → amaboko*, *ijisho → amaso*, *iryinyo → amenyo*.", "**Washing**: *Karaba amaboko*."],
    ex: [["Ikirenge kirandya.", "My foot hurts."], ["Karaba amaboko imbere yo kurya.", "Wash your hands before eating."]],
    drills: [{ p: "foot: ___", a: ["ikirenge"] }, { p: "eye: ___", a: ["ijisho"] }, { p: "mouth: ___", a: ["akanwa"] }] },
  { title: "Mumfashe! Emergencies", can: ["Say Hamagara igipolisi!", "Say Nazimiye"],
    words: [["igipolisi", "police"], ["umuriro", "fire"], ["impanuka", "accident"], ["gufasha", "to help", "v"]],
    sum: "Mumfashe! (help me!); Hamagara igipolisi! (call the police!); Habaye impanuka (there’s been an accident); Nazimiye (I’m lost).",
    body: ["**Help**: *Mumfashe!* (from *gufasha*, to help).", "**Calling**: *Hamagara igipolisi!*", "**What happened**: *Habaye impanuka*, *Umuriro!* (fire!); *Nazimiye* (I’m lost)."],
    ex: [["Mumfashe, nazimiye!", "Help me, I’m lost!"], ["Habaye impanuka, hamagara igipolisi!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["igipolisi"] }, { p: "fire: ___", a: ["umuriro"] }, { p: "accident: ___", a: ["impanuka"] }] });

const ln = pair("ln", 22, 23,
  { title: "Nzoto: the body", can: ["Say Lokolo ezali kosala ngai mpasi", "Say Sukola mabɔkɔ"],
    words: [["nzoto", "body"], ["lobɔkɔ", "hand; arm (pl. mabɔkɔ)"], ["lokolo", "foot; leg"], ["liso", "eye (pl. miso)"], ["litoi", "ear"], ["monɔkɔ", "mouth"], ["zolo", "nose"], ["lino", "tooth (pl. mino)"]],
    sum: "Lokolo ezali kosala ngai mpasi (my leg hurts me); Lino ezali kosala ngai mpasi (my tooth hurts); Sukola mabɔkɔ (wash your hands).",
    body: ["**What hurts**: body part + *ezali kosala ngai mpasi* (is hurting me).", "**Plurals** with *ma-* / *mi-*: *lobɔkɔ → mabɔkɔ*, *liso → miso*, *lino → mino*.", "**Washing**: *Sukola mabɔkɔ*."],
    ex: [["Lino ezali kosala ngai mpasi.", "My tooth hurts."], ["Sukola mabɔkɔ liboso ya kolya.", "Wash your hands before eating."]],
    drills: [{ p: "body: ___", a: ["nzoto"] }, { p: "eye: ___", a: ["liso"] }, { p: "tooth: ___", a: ["lino"] }] },
  { title: "Bosalisa ngai! Emergencies", can: ["Say Benga polisi!", "Say Nabungi nzela"],
    words: [["lisalisi", "help"], ["polisi", "police"], ["mɔ́tɔ", "fire"], ["likama", "accident"]],
    sum: "Bosalisa ngai! (help me!); Benga polisi! (call the police!); Likama esalemi (there’s been an accident); Nabungi nzela (I’m lost).",
    body: ["**Help**: *Bosalisa ngai!*", "**Calling**: *Benga polisi!*", "**What happened**: *Likama esalemi*, *Mɔ́tɔ!* (fire!); *Nabungi nzela* (I’ve lost my way)."],
    ex: [["Bosalisa ngai, nabungi nzela!", "Help me, I’m lost!"], ["Likama esalemi, benga polisi!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polisi"] }, { p: "accident: ___", a: ["likama"] }, { p: "help: ___", a: ["lisalisi"] }] });

const wo = pair("wo", 21, 22,
  { title: "Yaram: the body", can: ["Say Sama tank dafay metti", "Say Raxasal say loxo"],
    words: [["yaram", "body"], ["loxo", "hand; arm"], ["tank", "foot; leg"], ["nopp", "ear"], ["gémmiñ", "mouth"], ["bakkan", "nose"], ["bëñ", "tooth"]],
    sum: "Sama tank dafay metti (my leg hurts); Sama bëñ dafay metti (my tooth hurts); Raxasal say loxo (wash your hands).",
    body: ["**What hurts**: *Sama* + body part + *dafay metti*.", "**Your**: *sa* / *say* (plural): *say loxo* (your hands).", "**Washing**: *Raxasal say loxo*."],
    ex: [["Sama bëñ dafay metti.", "My tooth hurts."], ["Raxasal say loxo balaa ngay lekk.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["loxo"] }, { p: "eye: ___", a: ["bët", "bet"] }, { p: "ear: ___", a: ["nopp"] }] },
  { title: "Wallu ma! Emergencies", can: ["Say Wool polis bi!", "Say Dama réer"],
    words: [["polis", "police"], ["safara", "fire"], ["aksidaa", "accident"], ["wallu", "to help; to rescue", "v"]],
    sum: "Wallu ma! (help me!); Wool polis bi! (call the police!); Aksidaa am na (there’s been an accident); Dama réer (I’m lost).",
    body: ["**Help**: *Wallu ma!*", "**Calling**: *Wool polis bi!*", "**What happened**: *Aksidaa am na*, *Safara!* (fire!); *Dama réer* (I’m lost)."],
    ex: [["Wallu ma, dama réer!", "Help me, I’m lost!"], ["Aksidaa am na, wool polis bi!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polis"] }, { p: "fire: ___", a: ["safara"] }, { p: "accident: ___", a: ["aksidaa"] }] });

const tw = pair("tw", 21, 22,
  { title: "Nipadua: the body", can: ["Say Me nan yɛ me ya", "Say Hohoro wo nsa"],
    words: [["nipadua", "body"], ["nsa", "hand; arm"], ["nan", "foot; leg"], ["aso", "ear"], ["ano", "mouth"], ["hwene", "nose"], ["se", "tooth"]],
    sum: "Me nan yɛ me ya (my leg hurts me); Me se yɛ me ya (my tooth hurts); Hohoro wo nsa (wash your hands).",
    body: ["**What hurts**: *Me* + body part + *yɛ me ya* (hurts me).", "**Your**: *wo*: *wo nsa* (your hand).", "**Washing**: *Hohoro wo nsa*."],
    ex: [["Me se yɛ me ya.", "My tooth hurts."], ["Hohoro wo nsa ansa na woadidi.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["nsa"] }, { p: "eye: ___", a: ["aniwa"] }, { p: "ear: ___", a: ["aso"] }] },
  { title: "Boa me! Emergencies", can: ["Say Frɛ polisifoɔ!", "Say Mayera"],
    words: [["polisifoɔ", "police"], ["ogya", "fire"], ["akwanhyia", "accident"], ["boa", "to help", "v"]],
    sum: "Boa me! (help me!); Frɛ polisifoɔ! (call the police!); Akwanhyia bi asi (there’s been an accident); Mayera (I’m lost).",
    body: ["**Help**: *Boa me!*", "**Calling**: *Frɛ polisifoɔ!*", "**What happened**: *Akwanhyia bi asi*, *Ogya!* (fire!); *Mayera* (I’m lost)."],
    ex: [["Boa me, mayera!", "Help me, I’m lost!"], ["Akwanhyia bi asi, frɛ polisifoɔ!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polisifoɔ", "polisifo"] }, { p: "fire: ___", a: ["ogya"] }, { p: "accident: ___", a: ["akwanhyia"] }] });

export const EXT_TOPICS_53 = { rw, rn, ln, wo, tw };
