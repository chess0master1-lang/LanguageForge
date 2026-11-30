// Numbers-and-colours units for Oromo, Luganda, Tigrinya and Maithili.
// Words are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function unit(id, n, s) {
  return {
    units: [{ n, level: "A1", title: s.title, goal: "Count to ten, say your age and name the main colours.", can: s.can }],
    vocab: s.words.map(([t, g, cat, tr]) => V(t, g, cat === "numbers" ? "num" : "adj", cat, n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-numbers`, u: n, level: "A1", title: "Numbers and colours", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const om = unit("om", 14, { title: "Lakkoofsaa fi halluu: numbers and colours", can: ["Count tokko, lama, sadii …", "Say Ani mana adii qaba"],
  words: [["tokko", "one", "numbers"], ["lama", "two", "numbers"], ["sadii", "three", "numbers"], ["afur", "four", "numbers"], ["shan", "five", "numbers"], ["kudhan", "ten", "numbers"], ["digdama", "twenty", "numbers"], ["diimaa", "red", "colours"], ["adii", "white", "colours"], ["gurraacha", "black", "colours"], ["magariisa", "green", "colours"], ["keelloo", "yellow", "colours"], ["cuquliisa", "blue", "colours"]],
  sum: "tokko, lama, sadii, afur, shan, jaha, torba, saddeet, sagal, kudhan; digdama (20); Umuriin kee meeqa? — Umuriin koo waggaa digdama (how old are you? — I’m twenty); Ani mana adii qaba (I have a white house).",
  body: ["**One to ten**: *tokko, lama, sadii, afur, shan, jaha, torba, saddeet, sagal, kudhan*.", "**Age**: *Umuriin kee meeqa?* — *Umuriin koo waggaa digdama*.", "**Colours** follow the noun: *mana adii* (a white house), *uffata diimaa* (red clothes)."],
  ex: [["Umuriin koo waggaa digdama.", "I’m twenty years old."], ["Ani mana adii qaba.", "I have a white house."]],
  drills: [{ p: "three: ___", a: ["sadii"] }, { p: "ten: ___", a: ["kudhan"] }, { p: "white: ___", a: ["adii"] }] });

const lg = unit("lg", 14, { title: "Ennamba n’langi: numbers and colours", can: ["Count emu, bbiri, ssatu …", "Say Nnina emyaka amakumi abiri"],
  words: [["emu", "one", "numbers"], ["bbiri", "two", "numbers"], ["ssatu", "three", "numbers"], ["nnya", "four", "numbers"], ["ttaano", "five", "numbers"], ["kkumi", "ten", "numbers"], ["-myufu", "red", "colours"], ["-eru", "white", "colours"], ["-ddugavu", "black", "colours"], ["kiragala", "green", "colours"], ["kyenvu", "yellow", "colours"], ["bbululu", "blue", "colours"]],
  sum: "emu, bbiri, ssatu, nnya, ttaano, mukaaga, musanvu, munaana, mwenda, kkumi; amakumi abiri (20); Olina emyaka emeka? — Nnina emyaka amakumi abiri (how old are you? — I’m twenty).",
  body: ["**One to ten** (counting aloud): *emu, bbiri, ssatu, nnya, ttaano, mukaaga, musanvu, munaana, mwenda, kkumi*; with a noun, 1–5 agree with its class.", "**Age**: *Olina emyaka emeka?* — *Nnina emyaka amakumi abiri*.", "**Colours**: *-myufu*, *-eru*, *-ddugavu* take the noun’s prefix (*ennyumba njeru*, a white house); *kiragala*, *kyenvu* and *bbululu* are often used with *lya / kya* (“of”)."],
  ex: [["Nnina emyaka amakumi abiri.", "I’m twenty years old."], ["Ennyumba yange njeru.", "My house is white."]],
  drills: [{ p: "three: ___", a: ["ssatu"] }, { p: "ten: ___", a: ["kkumi"] }, { p: "green: ___", a: ["kiragala"] }] });

const ti = unit("ti", 14, { title: "ቍጽርታትን ሕብርታትን: numbers and colours", can: ["Count ሓደ, ክልተ, ሰለስተ …", "Say ዕስራ ዓመት እየ"],
  words: [["ሓደ", "one", "numbers", "hade"], ["ክልተ", "two", "numbers", "kilte"], ["ሰለስተ", "three", "numbers", "seleste"], ["ኣርባዕተ", "four", "numbers", "arbaete"], ["ሓሙሽተ", "five", "numbers", "hamushte"], ["ዓሰርተ", "ten", "numbers", "aserte"], ["ዕስራ", "twenty", "numbers", "isra"], ["ቀይሕ", "red", "colours", "qeyyih"], ["ጻዕዳ", "white", "colours", "tsaeda"], ["ጸሊም", "black", "colours", "tselim"], ["ብጫ", "yellow", "colours", "bicha"]],
  sum: "ሓደ hade, ክልተ kilte, ሰለስተ seleste, ኣርባዕተ arbaete, ሓሙሽተ hamushte … ዓሰርተ aserte; ዕስራ isra (20); ዕስራ ዓመት እየ (isra amet iye: I’m twenty).",
  body: ["**One to ten**: *ሓደ, ክልተ, ሰለስተ, ኣርባዕተ, ሓሙሽተ, ሽዱሽተ, ሸውዓተ, ሸሞንተ, ትሽዓተ, ዓሰርተ*.", "**Age**: *ዕድመኻ ክንደይ እዩ?* (to a man) — *ዕስራ ዓመት እየ*.", "**Colours**: *ቀይሕ* (red), *ጻዕዳ* (white), *ጸሊም* (black), *ብጫ* (yellow); *ገዛይ ጻዕዳ እዩ* (my house is white)."],
  ex: [["ዕስራ ዓመት እየ።", "isra amet iye. — I’m twenty years old."], ["ገዛይ ጻዕዳ እዩ።", "gezay tsaeda iyu. — My house is white."]],
  drills: [{ p: "three: ___", a: ["ሰለስተ", "seleste"] }, { p: "ten: ___", a: ["ዓሰርተ", "aserte"] }, { p: "white: ___", a: ["ጻዕዳ", "tsaeda"] }] });

const mai = unit("mai", 14, { title: "अंक आ रंग: numbers and colours", can: ["Count एक, दू, तीन …", "Say हमर उमेर बीस बरख अछि"],
  words: [["एक", "one", "numbers", "ek"], ["दू", "two", "numbers", "dū"], ["तीन", "three", "numbers", "tīn"], ["चारि", "four", "numbers", "cāri"], ["पाँच", "five", "numbers", "pā̃c"], ["दस", "ten", "numbers", "das"], ["बीस", "twenty", "numbers", "bīs"], ["लाल", "red", "colours", "lāl"], ["उज्जर", "white", "colours", "ujjar"], ["कारी", "black", "colours", "kārī"], ["हरियर", "green", "colours", "hariyar"], ["पीयर", "yellow", "colours", "pīyar"], ["नील", "blue", "colours", "nīl"]],
  sum: "एक ek, दू dū, तीन tīn, चारि cāri, पाँच pā̃c … दस das; बीस bīs (20); हमर उमेर बीस बरख अछि (hamar umer bīs barakh achi: I’m twenty).",
  body: ["**One to ten**: *एक, दू, तीन, चारि, पाँच, छह, सात, आठ, नौ, दस*; note Maithili *दू* (two) and *चारि* (four).", "**Age**: *अहाँक उमेर कतेक अछि?* — *हमर उमेर बीस बरख अछि*.", "**Colours**: *लाल, उज्जर, कारी, हरियर, पीयर, नील*: *आकाश नील अछि* (the sky is blue)."],
  ex: [["हमर उमेर बीस बरख अछि।", "hamar umer bīs barakh achi. — I’m twenty years old."], ["आकाश नील अछि।", "ākāś nīl achi. — The sky is blue."]],
  drills: [{ p: "three: ___", a: ["तीन", "tīn", "tin"] }, { p: "ten: ___", a: ["दस", "das"] }, { p: "white: ___", a: ["उज्जर", "ujjar"] }] });

export const EXT_TOPICS_47 = { om, lg, ti, mai };
