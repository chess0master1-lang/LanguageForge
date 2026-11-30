// Body and emergency units for Māori, Samoan, Tongan and Fijian.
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

const mi = pair("mi", 23, 24,
  { title: "Te tinana: the body", can: ["Say Kei te mamae taku waewae", "Say Horoia ō ringa"],
    words: [["tinana", "body"], ["ringa", "hand; arm"], ["waewae", "leg; foot"], ["kanohi", "eye; face"], ["taringa", "ear"], ["waha", "mouth"], ["ihu", "nose"], ["niho", "tooth"]],
    sum: "Kei te mamae taku waewae (my leg hurts); Kei te mamae taku niho (my tooth hurts); Horoia ō ringa (wash your hands).",
    body: ["**What hurts**: *Kei te mamae* + *taku* (my, one) + body part; *aku* for several: *Kei te mamae aku waewae*.", "**Your**: *tō* (one), *ō* (several): *ō ringa* (your hands).", "**Washing**: *Horoia ō ringa*."],
    ex: [["Kei te mamae taku niho.", "My tooth hurts."], ["Horoia ō ringa i mua i te kai.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["ringa"] }, { p: "ear: ___", a: ["taringa"] }, { p: "tooth: ___", a: ["niho"] }] },
  { title: "Āwhina mai! Emergencies", can: ["Say Waea atu ki ngā pirihimana!", "Say Kua ngaro ahau"],
    words: [["āwhina", "help"], ["pirihimana", "police"], ["waka tūroro", "ambulance"], ["ahi", "fire"], ["aituā", "accident"]],
    sum: "Āwhina mai! (help me!); Waea atu ki ngā pirihimana! (call the police!); Kua tūpono he aituā (there’s been an accident); Kua ngaro ahau (I’m lost).",
    body: ["**Calling**: *Waea atu ki ngā pirihimana!*, *Waea atu ki te waka tūroro!*", "**What happened**: *Kua tūpono he aituā*, *He ahi!* (fire!).", "**Lost**: *Kua ngaro ahau* (I’m lost)."],
    ex: [["Āwhina mai, kua ngaro ahau!", "Help me, I’m lost!"], ["Kua tūpono he aituā, waea atu ki te waka tūroro!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["pirihimana"] }, { p: "fire: ___", a: ["ahi"] }, { p: "accident: ___", a: ["aituā", "aitua"] }] });

const sm = pair("sm", 21, 22,
  { title: "Le tino: the body", can: ["Say Ua tīga lo'u vae", "Say Fufulu ou lima"],
    words: [["tino", "body"], ["vae", "leg; foot"], ["taliga", "ear"], ["gutu", "mouth"], ["isu", "nose"], ["nifo", "tooth"]],
    sum: "Ua tīga lo'u vae (my leg hurts); Ua tīga lo'u nifo (my tooth hurts); Fufulu ou lima (wash your hands).",
    body: ["**What hurts**: *Ua tīga* + *lo'u* (my) + body part.", "**Hands**: *lima* means both hand and five; *ou lima* (your hands).", "**Washing**: *Fufulu ou lima*."],
    ex: [["Ua tīga lo'u nifo.", "My tooth hurts."], ["Fufulu ou lima a'o le'i 'ai.", "Wash your hands before eating."]],
    drills: [{ p: "leg, foot: ___", a: ["vae"] }, { p: "ear: ___", a: ["taliga"] }, { p: "tooth: ___", a: ["nifo"] }] },
  { title: "Fesoasoani! Emergencies", can: ["Say Vala'au le leoleo!", "Say Ua sē lo'u ala"],
    words: [["fesoasoani", "help; to help"], ["leoleo", "police"], ["afi", "fire"], ["fa'alavelave", "accident; emergency"]],
    sum: "Fesoasoani mai! (help me!); Vala'au le leoleo! (call the police!); Ua iai se fa'alavelave (there’s been an accident); Ua sē lo'u ala (I’m lost).",
    body: ["**Calling**: *Vala'au le leoleo!*", "**What happened**: *Ua iai se fa'alavelave*, *Afi!* (fire!).", "**Lost**: *Ua sē lo'u ala* (I’ve lost my way)."],
    ex: [["Fesoasoani mai, ua sē lo'u ala!", "Help me, I’m lost!"], ["Ua iai se fa'alavelave, vala'au le leoleo!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["leoleo"] }, { p: "fire: ___", a: ["afi"] }, { p: "help: ___", a: ["fesoasoani"] }] });

const to = pair("to", 19, 20,
  { title: "Ko e sino: the body", can: ["Say 'Oku mamahi hoku va'e", "Say Fanofano ho nima"],
    words: [["sino", "body"], ["va'e", "leg; foot"], ["mata", "eye; face"], ["telinga", "ear"], ["ngutu", "mouth"], ["ihu", "nose"], ["nifo", "tooth"]],
    sum: "'Oku mamahi hoku va'e (my leg hurts); 'Oku mamahi hoku nifo (my tooth hurts); Fanofano ho nima (wash your hands).",
    body: ["**What hurts**: *'Oku mamahi* + *hoku* (my) + body part.", "**Hands**: *nima* means both hand and five; *ho nima* (your hand).", "**Washing hands**: *fanofano*: *Fanofano ho nima*."],
    ex: [["'Oku mamahi hoku nifo.", "My tooth hurts."], ["Fanofano ho nima kimu'a pea ke ke kai.", "Wash your hands before you eat."]],
    drills: [{ p: "leg, foot: ___", a: ["va'e", "vae"] }, { p: "ear: ___", a: ["telinga"] }, { p: "tooth: ___", a: ["nifo"] }] },
  { title: "Tokoni! Emergencies", can: ["Say Telefoni ki he polisi!", "Say Kuo u hē"],
    words: [["tokoni", "help; to help"], ["polisi", "police"], ["afi", "fire"], ["fakatu'utāmaki", "accident"]],
    sum: "Tokoni mai! (help me!); Telefoni ki he polisi! (call the police!); Kuo hoko ha fakatu'utāmaki (there’s been an accident); Kuo u hē (I’m lost).",
    body: ["**Calling**: *Telefoni ki he polisi!*", "**What happened**: *Kuo hoko ha fakatu'utāmaki*, *Afi!* (fire!).", "**Lost**: *Kuo u hē* (I’m lost)."],
    ex: [["Tokoni mai, kuo u hē!", "Help me, I’m lost!"], ["Kuo hoko ha fakatu'utāmaki, telefoni ki he polisi!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["polisi"] }, { p: "fire: ___", a: ["afi"] }, { p: "help: ___", a: ["tokoni"] }] });

const fj = pair("fj", 21, 22,
  { title: "Na yago: the body", can: ["Say E mosi na yavaqu", "Say Savata na ligamu"],
    words: [["yago", "body"], ["liga", "hand; arm"], ["yava", "foot; leg"], ["daliga", "ear"], ["gusu", "mouth"], ["ucu", "nose"], ["bati", "tooth"]],
    sum: "E mosi na yavaqu (my foot hurts); E mosi na batiqu (my tooth hurts); Savata na ligamu (wash your hands).",
    body: ["**My / your** are endings on body parts: *yava-qu* (my foot), *liga-mu* (your hand).", "**What hurts**: *E mosi na* + body part with *-qu*: *E mosi na yavaqu*.", "**Washing**: *Savata na ligamu*."],
    ex: [["E mosi na batiqu.", "My tooth hurts."], ["Savata na ligamu ni se bera ni kana.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["liga"] }, { p: "foot: ___", a: ["yava"] }, { p: "tooth: ___", a: ["bati"] }] },
  { title: "Veivuke! Emergencies", can: ["Say Qiria na ovisa!", "Say Au sa yali"],
    words: [["veivuke", "help"], ["ovisa", "police"], ["bukawaqa", "fire"], ["leqa", "trouble; accident"]],
    sum: "Veivuke! (help!); Qiria na ovisa! (call the police!); E dua na leqa (there’s been an accident); Au sa yali (I’m lost).",
    body: ["**Calling**: *Qiria na ovisa!*", "**What happened**: *E dua na leqa* (there is trouble), *Bukawaqa!* (fire!).", "**Lost**: *Au sa yali* (I’m lost)."],
    ex: [["Veivuke, au sa yali!", "Help, I’m lost!"], ["E dua na leqa, qiria na ovisa!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["ovisa"] }, { p: "fire: ___", a: ["bukawaqa"] }, { p: "help: ___", a: ["veivuke"] }] });

export const EXT_TOPICS_51 = { mi, sm, to, fj };
