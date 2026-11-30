// Emergency units for Guarani, Taiwanese Hokkien, Occitan, Minangkabau, Oromo, Luganda, Tigrinya and Maithili.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function help(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Call for help, call the police and say you are lost.", can: s.can }],
    vocab: s.words.map(([t, g, tr]) => V(t, g, "n", "health", n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-emergency`, u: n, level: "A2", title: "Emergencies", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const gn = help("gn", 26, { title: "Chepytyvõ! Emergencies", can: ["Say Chepytyvõ!", "Say Ehenói polisía-pe!", "Say Akañy"],
  words: [["pytyvõ", "help"], ["polisía", "police"], ["tata", "fire"]],
  sum: "Chepytyvõ! (help me!); Ehenói polisía-pe! (call the police!); Tata! (fire!); Akañy (I’m lost).",
  body: ["**Help**: *Chepytyvõ!* (help me!), from *pytyvõ* (help).", "**Calling**: *Ehenói* + person + *-pe*: *Ehenói polisía-pe!*", "**Lost**: *Akañy* (I’m lost, I’ve gone missing)."],
  ex: [["Chepytyvõ, akañy!", "Help me, I’m lost!"], ["Ehenói polisía-pe!", "Call the police!"]],
  drills: [{ p: "help: ___", a: ["pytyvõ", "pytyvo"] }, { p: "fire: ___", a: ["tata"] }, { p: "police: ___", a: ["polisía", "polisia"] }] });

const nan = help("nan", 17, { title: "救人喔！ Emergencies", can: ["Say 救人喔！", "Say 緊叫警察！", "Say 我揣無路"],
  words: [["警察", "police", "kíng-tshat"], ["火燒厝", "house fire", "hué-sio-tshù"], ["車禍", "traffic accident", "tshia-hō"]],
  sum: "救人喔！ (kiù-lâng--ooh!: help!); 緊叫警察！ (kín kiò kíng-tshat!: call the police, quick!); 我揣無路 (guá tshuē bô lōo: I can’t find my way).",
  body: ["**Help!**: *救人喔！* (kiù-lâng--ooh!, literally “save someone!”).", "**Calling**: *緊叫警察！*, *緊叫救護車！* (kín kiò kiù-hōo-tshia!, call an ambulance!).", "**What happened**: *出車禍矣* (tshut tshia-hō--ah, there’s been a crash); *我揣無路* (I can’t find my way)."],
  ex: [["救人喔！我揣無路。", "kiù-lâng--ooh! guá tshuē bô lōo. — Help! I can’t find my way."], ["出車禍矣，緊叫警察！", "tshut tshia-hō--ah, kín kiò kíng-tshat! — There’s been a crash; call the police, quick!"]],
  drills: [{ p: "police: ___", a: ["警察", "kíng-tshat", "king-tshat"] }, { p: "traffic accident: ___", a: ["車禍", "tshia-hō", "tshia-ho"] }] });

const oc = help("oc", 17, { title: "Al secors! Emergencies", can: ["Say Sonatz la polícia!", "Say Me soi perdut"],
  words: [["secors", "help; rescue"], ["polícia", "police"], ["fuòc", "fire"], ["accident", "accident"]],
  sum: "Al secors! (help!); Sonatz la polícia! (call the police!); I a agut un accident (there’s been an accident); Me soi perdut / perduda (I’m lost).",
  body: ["**Help**: *Al secors!* or *Ajuda!*", "**Calling**: *Sonatz la polícia!*", "**What happened**: *I a agut un accident*, *Fuòc!* (fire!); *Me soi perdut* (a man) / *perduda* (a woman)."],
  ex: [["Al secors, me soi perdut!", "Help, I’m lost!"], ["I a agut un accident, sonatz la polícia!", "There’s been an accident; call the police!"]],
  drills: [{ p: "police: ___", a: ["polícia", "policia"] }, { p: "fire: ___", a: ["fuòc", "fuoc"] }, { p: "accident: ___", a: ["accident"] }] });

const min = help("min", 17, { title: "Tolong! Emergencies", can: ["Say Imbau polisi!", "Say Ambo tasasek"],
  words: [["tolong", "help"], ["polisi", "police"], ["api", "fire"], ["kacilakaan", "accident"]],
  sum: "Tolong! (help!); Imbau polisi! (call the police!); Ado kacilakaan (there’s been an accident); Ambo tasasek (I’m lost).",
  body: ["**Help**: *Tolong!*", "**Calling**: *Imbau polisi!*", "**What happened**: *Ado kacilakaan*, *Api!* (fire!); *Ambo tasasek* (I’m lost)."],
  ex: [["Tolong, ambo tasasek!", "Help, I’m lost!"], ["Ado kacilakaan, imbau polisi!", "There’s been an accident; call the police!"]],
  drills: [{ p: "help: ___", a: ["tolong"] }, { p: "fire: ___", a: ["api"] }, { p: "accident: ___", a: ["kacilakaan"] }] });

const om = help("om", 17, { title: "Na gargaaraa! Emergencies", can: ["Say Poolisii waami!", "Say Karaa dhabeera"],
  words: [["gargaarsa", "help"], ["poolisii", "police"], ["ibidda", "fire"], ["balaa", "accident; disaster"]],
  sum: "Na gargaaraa! (help me!); Poolisii waami! (call the police!); Balaan uumame (there’s been an accident); Karaa dhabeera (I’ve lost my way).",
  body: ["**Help**: *Na gargaaraa!*", "**Calling**: *Poolisii waami!*", "**What happened**: *Balaan uumame*, *Ibidda!* (fire!); *Karaa dhabeera* (I’ve lost the way)."],
  ex: [["Na gargaaraa, karaa dhabeera!", "Help me, I’ve lost my way!"], ["Balaan uumame, poolisii waami!", "There’s been an accident; call the police!"]],
  drills: [{ p: "police: ___", a: ["poolisii"] }, { p: "fire: ___", a: ["ibidda"] }, { p: "help: ___", a: ["gargaarsa"] }] });

const lg = help("lg", 17, { title: "Mbeera! Emergencies", can: ["Say Kuba poliisi essimu!", "Say Mbuze"],
  words: [["poliisi", "police"], ["omuliro", "fire"], ["akabenje", "accident"]],
  sum: "Mbeera! (help me!); Kuba poliisi essimu! (phone the police!); Waliwo akabenje (there’s been an accident); Mbuze (I’m lost).",
  body: ["**Help**: *Mbeera!* (help me!).", "**Calling**: *Kuba poliisi essimu!*", "**What happened**: *Waliwo akabenje*, *Omuliro!* (fire!); *Mbuze* (I’m lost)."],
  ex: [["Mbeera, mbuze!", "Help me, I’m lost!"], ["Waliwo akabenje, kuba poliisi essimu!", "There’s been an accident; phone the police!"]],
  drills: [{ p: "police: ___", a: ["poliisi"] }, { p: "fire: ___", a: ["omuliro"] }, { p: "accident: ___", a: ["akabenje"] }] });

const ti = help("ti", 17, { title: "ሓግዙኒ! Emergencies", can: ["Say ፖሊስ ጸውዑ!", "Say መንገዲ ጠፊኡኒ"],
  words: [["ፖሊስ", "police", "polis"], ["ሓዊ", "fire", "hawi"], ["ሓደጋ", "accident; danger", "hadega"]],
  sum: "ሓግዙኒ! (hagzuni!: help me!); ፖሊስ ጸውዑ! (polis tsewu'u!: call the police!); ሓደጋ ኣጋጢሙ (an accident has happened); መንገዲ ጠፊኡኒ (I’ve lost my way).",
  body: ["**Help**: *ሓግዙኒ!* (help me!, to several people).", "**Calling**: *ፖሊስ ጸውዑ!*", "**What happened**: *ሓደጋ ኣጋጢሙ*, *ሓዊ!* (fire!); *መንገዲ ጠፊኡኒ* (I’ve lost my way)."],
  ex: [["ሓግዙኒ፣ መንገዲ ጠፊኡኒ!", "hagzuni, mengedi tefi'uni! — Help me, I’ve lost my way!"], ["ሓደጋ ኣጋጢሙ፣ ፖሊስ ጸውዑ!", "hadega agatimu, polis tsewu'u! — There’s been an accident; call the police!"]],
  drills: [{ p: "police: ___", a: ["ፖሊስ", "polis"] }, { p: "fire: ___", a: ["ሓዊ", "hawi"] }, { p: "accident: ___", a: ["ሓደጋ", "hadega"] }] });

const mai = help("mai", 17, { title: "बचाउ! Emergencies", can: ["Say पुलिस केँ बजाउ!", "Say हम रस्ता भुला गेलहुँ"],
  words: [["पुलिस", "police", "pulis"], ["आगि", "fire", "āgi"], ["दुर्घटना", "accident", "durghaṭnā"]],
  sum: "बचाउ! (bacāu!: help!); पुलिस केँ बजाउ! (pulis kẽ bajāu!: call the police!); हम रस्ता भुला गेलहुँ (ham rastā bhulā gelahũ: I’ve lost my way).",
  body: ["**Help**: *बचाउ!* (save me! help!).", "**Calling**: *पुलिस केँ बजाउ!*", "**What happened**: *दुर्घटना भेल अछि* (there’s been an accident), *आगि!* (fire!); *हम रस्ता भुला गेलहुँ* (I’ve lost my way)."],
  ex: [["बचाउ, हम रस्ता भुला गेलहुँ!", "bacāu, ham rastā bhulā gelahũ! — Help, I’ve lost my way!"], ["दुर्घटना भेल अछि, पुलिस केँ बजाउ!", "durghaṭnā bhel achi, pulis kẽ bajāu! — There’s been an accident; call the police!"]],
  drills: [{ p: "police: ___", a: ["पुलिस", "pulis"] }, { p: "fire: ___", a: ["आगि", "āgi", "agi"] }, { p: "accident: ___", a: ["दुर्घटना", "durghaṭnā", "durghatna"] }] });

export const EXT_TOPICS_55 = { gn, nan, oc, min, om, lg, ti, mai };
