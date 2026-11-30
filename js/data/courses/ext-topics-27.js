// Numbers and age units for twelve newer courses: Māori, Breton, Kinyarwanda, Wolof, Lingala, Samoan, Twi, Fijian, Setswana, Sesotho, Sepedi and Guarani.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function numbers(id, n, s) {
  return {
    units: [{ n, level: "A1", title: s.title, goal: "Count, give your age and ask how old someone is.", can: s.can }],
    vocab: s.words.map(([t, g]) => V(t, g, "num", "numbers", n)),
    grammar: [{ id: `${id}-topic-numbers`, u: n, level: "A1", title: "Numbers and age", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const mi = numbers("mi", 19, { title: "Ngā tau: numbers and age", can: ["Count from one to ten", "Ask E hia ō tau?", "Say Rua tekau ōku tau"],
  words: [["tahi", "one"], ["rua", "two"], ["toru", "three"], ["whā", "four"], ["rima", "five"], ["tekau", "ten"]],
  sum: "E hia ō tau? (how old are you?) — Rua tekau ōku tau (I’m twenty); counting: tahi, rua, toru, whā, rima … tekau.",
  body: ["**Counting**: *tahi, rua, toru, whā, rima, ono, whitu, waru, iwa, tekau*.", "**Tens**: *rua tekau* (20), *toru tekau* (30); *tekau mā rima* (15: “ten and five”).", "**Age**: *E hia ō tau?* — *Rua tekau ōku tau*."],
  ex: [["E hia ō tau?", "How old are you?"], ["Toru tekau ōku tau.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["toru"] }, { p: "ten: ___", a: ["tekau"] }, { p: "How old are you?: E ___ ō tau?", a: ["hia"] }] });

const br = numbers("br", 18, { title: "An niveroù: numbers and age", can: ["Count from one to ten", "Ask Pet vloaz out?", "Say Ugent vloaz on"],
  words: [["unan", "one"], ["daou", "two"], ["tri", "three"], ["pevar", "four"], ["pemp", "five"], ["dek", "ten"]],
  sum: "Pet vloaz out? (how old are you?) — Ugent vloaz on (I’m twenty); counting: unan, daou, tri, pevar, pemp … dek.",
  body: ["**Counting**: *unan, daou, tri, pevar, pemp, c'hwec'h, seizh, eizh, nav, dek*.", "**Twenty**: *ugent*; Breton counts in twenties: *daou-ugent* (40, “two twenties”).", "**Age**: *Pet vloaz out?* — *Ugent vloaz on* (*bloaz* → *vloaz* after a number)."],
  ex: [["Pet vloaz out?", "How old are you?"], ["Tregont vloaz on.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["tri"] }, { p: "ten: ___", a: ["dek"] }, { p: "twenty: ___", a: ["ugent"] }] });

const rw = numbers("rw", 18, { title: "Imibare: numbers and age", can: ["Count from one to ten", "Ask Ufite imyaka ingahe?", "Say Mfite imyaka makumyabiri"],
  words: [["rimwe", "one"], ["kabiri", "two"], ["gatatu", "three"], ["kane", "four"], ["gatanu", "five"], ["icumi", "ten"], ["imyaka", "years"]],
  sum: "Ufite imyaka ingahe? (how old are you?) — Mfite imyaka makumyabiri (I’m twenty); counting: rimwe, kabiri, gatatu, kane, gatanu … icumi.",
  body: ["**Counting**: *rimwe, kabiri, gatatu, kane, gatanu, gatandatu, karindwi, umunani, icyenda, icumi*.", "**Tens**: *makumyabiri* (20), *mirongo itatu* (30).", "**Age**: *Ufite imyaka ingahe?* — *Mfite imyaka makumyabiri*."],
  ex: [["Ufite imyaka ingahe?", "How old are you?"], ["Mfite imyaka mirongo itatu.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["gatatu"] }, { p: "ten: ___", a: ["icumi"] }, { p: "How old are you?: Ufite imyaka ___?", a: ["ingahe"] }] });

const wo = numbers("wo", 18, { title: "Waññ: numbers and age", can: ["Count from one to ten", "Ask Ñaata at nga am?", "Say Am naa ñaar fukki at"],
  words: [["benn", "one"], ["ñaar", "two"], ["ñett", "three"], ["ñeent", "four"], ["juróom", "five"], ["fukk", "ten"], ["at", "year"]],
  sum: "Ñaata at nga am? (how old are you?) — Am naa ñaar fukki at (I’m twenty); counting: benn, ñaar, ñett, ñeent, juróom … fukk.",
  body: ["**Counting**: *benn, ñaar, ñett, ñeent, juróom*; six to nine build on five: *juróom benn* (6), *juróom ñaar* (7) … *fukk* (10).", "**Tens**: *ñaar fukk* (20), *fanweer* (30).", "**Age**: *Ñaata at nga am?* — *Am naa ñaar fukki at*."],
  ex: [["Ñaata at nga am?", "How old are you?"], ["Am naa fanweeri at.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["ñett", "nett"] }, { p: "ten: ___", a: ["fukk"] }, { p: "six (five + one): juróom ___", a: ["benn"] }] });

const ln = numbers("ln", 17, { title: "Mitango: numbers and age", can: ["Count from one to ten", "Ask Ozali na mbula boni?", "Say Nazali na mbula tuku mibale"],
  words: [["moko", "one"], ["mibale", "two"], ["misato", "three"], ["minei", "four"], ["mitano", "five"], ["zomi", "ten"]],
  sum: "Ozali na mbula boni? (how old are you?: “you are with how many years?”) — Nazali na mbula tuku mibale (I’m twenty); counting: moko, mibale, misato, minei, mitano … zomi.",
  body: ["**Counting**: *moko, mibale, misato, minei, mitano, motoba, nsambo, mwambe, libwa, zomi*.", "**Tens**: *tuku mibale* (20), *tuku misato* (30); prices are often said in French.", "**Age**: *Ozali na mbula boni?* — *Nazali na mbula tuku mibale* (*mbula* = year; rain)."],
  ex: [["Ozali na mbula boni?", "How old are you?"], ["Nazali na mbula tuku misato.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["misato"] }, { p: "ten: ___", a: ["zomi"] }, { p: "How old are you?: Ozali na mbula ___?", a: ["boni"] }] });

const sm = numbers("sm", 17, { title: "Numera: numbers and age", can: ["Count from one to ten", "Ask E fia ou tausaga?", "Say E luasefulu o'u tausaga"],
  words: [["tasi", "one"], ["lua", "two"], ["tolu", "three"], ["fā", "four"], ["lima", "five"], ["sefulu", "ten"], ["tausaga", "year (of age)"]],
  sum: "E fia ou tausaga? (how old are you?) — E luasefulu o'u tausaga (I’m twenty); counting: tasi, lua, tolu, fā, lima … sefulu.",
  body: ["**Counting**: *tasi, lua, tolu, fā, lima, ono, fitu, valu, iva, sefulu*.", "**Tens**: *luasefulu* (20), *tolusefulu* (30).", "**Age**: *E fia ou tausaga?* — *E luasefulu o'u tausaga*."],
  ex: [["E fia ou tausaga?", "How old are you?"], ["E tolusefulu o'u tausaga.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["tolu"] }, { p: "ten: ___", a: ["sefulu"] }, { p: "twenty: ___", a: ["luasefulu"] }] });

const tw = numbers("tw", 17, { title: "Akontaa: numbers and age", can: ["Count from one to ten", "Ask Wadi mfeɛ sɛn?", "Say Madi mfeɛ aduonu"],
  words: [["baako", "one"], ["mmienu", "two"], ["mmiɛnsa", "three"], ["ɛnan", "four"], ["enum", "five"], ["du", "ten"], ["mfeɛ", "years"]],
  sum: "Wadi mfeɛ sɛn? (how old are you?) — Madi mfeɛ aduonu (I’m twenty); counting: baako, mmienu, mmiɛnsa, ɛnan, enum … du.",
  body: ["**Counting**: *baako, mmienu, mmiɛnsa, ɛnan, enum, nsia, nson, nwɔtwe, nkron, du*.", "**Tens**: *aduonu* (20), *aduasa* (30).", "**Age**: *Wadi mfeɛ sɛn?* — *Madi mfeɛ aduonu*."],
  ex: [["Wadi mfeɛ sɛn?", "How old are you?"], ["Madi mfeɛ aduasa.", "I’m thirty years old."]],
  drills: [{ p: "one: ___", a: ["baako"] }, { p: "ten: ___", a: ["du"] }, { p: "twenty: ___", a: ["aduonu"] }] });

const fj = numbers("fj", 17, { title: "Na wiliwili: numbers and age", can: ["Count from one to ten", "Ask E vica na yabakimu?", "Say E ruasagavulu na yabakiqu"],
  words: [["dua", "one"], ["rua", "two"], ["tolu", "three"], ["va", "four"], ["lima", "five"], ["tini", "ten"], ["yabaki", "year"]],
  sum: "E vica na yabakimu? (how old are you?) — E ruasagavulu na yabakiqu (I’m twenty); counting: dua, rua, tolu, va, lima … tini.",
  body: ["**Counting**: *dua, rua, tolu, va, lima, ono, vitu, walu, ciwa, tini*.", "**Tens**: *ruasagavulu* (20), *tolusagavulu* (30).", "**Age**: *E vica na yabakimu?* — *E ruasagavulu na yabakiqu* (*-mu* your, *-qu* my)."],
  ex: [["E vica na yabakimu?", "How old are you?"], ["E tolusagavulu na yabakiqu.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["tolu"] }, { p: "ten: ___", a: ["tini"] }, { p: "year: ___", a: ["yabaki"] }] });

const tn = numbers("tn", 17, { title: "Dipalo: numbers and age", can: ["Count from one to ten", "Ask O dingwaga di kae?", "Say Ke dingwaga di le masome a mabedi"],
  words: [["nngwe", "one"], ["pedi", "two"], ["tharo", "three"], ["nne", "four"], ["tlhano", "five"], ["lesome", "ten"], ["ngwaga", "year"]],
  sum: "O dingwaga di kae? (how old are you?) — Ke dingwaga di le masome a mabedi (I’m twenty); counting: nngwe, pedi, tharo, nne, tlhano … lesome.",
  body: ["**Counting**: *nngwe, pedi, tharo, nne, tlhano, thataro, supa, robedi, robongwe, lesome*.", "**Tens**: *masome a mabedi* (20: “two tens”), *masome a mararo* (30).", "**Age**: *O dingwaga di kae?* — *Ke dingwaga di le masome a mabedi* (*ngwaga → dingwaga*)."],
  ex: [["O dingwaga di kae?", "How old are you?"], ["Ke dingwaga di le masome a mararo.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["tharo"] }, { p: "ten: ___", a: ["lesome"] }, { p: "year: ___", a: ["ngwaga"] }] });

const st = numbers("st", 17, { title: "Dipalo: numbers and age", can: ["Count from one to ten", "Ask O dilemo di kae?", "Say Ke dilemo tse mashome a mabedi"],
  words: [["nngwe", "one"], ["pedi", "two"], ["tharo", "three"], ["nne", "four"], ["hlano", "five"], ["leshome", "ten"], ["selemo", "year"]],
  sum: "O dilemo di kae? (how old are you?) — Ke dilemo tse mashome a mabedi (I’m twenty); counting: nngwe, pedi, tharo, nne, hlano … leshome.",
  body: ["**Counting**: *nngwe, pedi, tharo, nne, hlano, tshelela, supa, robedi, robong, leshome*.", "**Tens**: *mashome a mabedi* (20), *mashome a mararo* (30).", "**Age**: *O dilemo di kae?* — *Ke dilemo tse mashome a mabedi* (*selemo → dilemo*)."],
  ex: [["O dilemo di kae?", "How old are you?"], ["Ke dilemo tse mashome a mararo.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["tharo"] }, { p: "ten: ___", a: ["leshome"] }, { p: "year: ___", a: ["selemo"] }] });

const nso = numbers("nso", 17, { title: "Dipalo: numbers and age", can: ["Count from one to ten", "Ask O na le mengwaga e mekae?", "Say Ke na le mengwaga ye masomepedi"],
  words: [["pedi", "two"], ["tharo", "three"], ["nne", "four"], ["hlano", "five"], ["lesome", "ten"], ["ngwaga", "year"]],
  sum: "O na le mengwaga e mekae? (how old are you?) — Ke na le mengwaga ye masomepedi (I’m twenty); counting: tee, pedi, tharo, nne, hlano … lesome.",
  body: ["**Counting**: *tee, pedi, tharo, nne, hlano, tshela, šupa, seswai, senyane, lesome*.", "**Tens**: *masomepedi* (20), *masometharo* (30).", "**Age**: *O na le mengwaga e mekae?* — *Ke na le mengwaga ye masomepedi* (*ngwaga → mengwaga*)."],
  ex: [["O na le mengwaga e mekae?", "How old are you?"], ["Ke na le mengwaga ye masometharo.", "I’m thirty years old."]],
  drills: [{ p: "three: ___", a: ["tharo"] }, { p: "ten: ___", a: ["lesome"] }, { p: "year: ___", a: ["ngwaga"] }] });

const gn = numbers("gn", 23, { title: "Papapy: numbers and age", can: ["Count from one to five and ten", "Ask Mboy ary rereko?", "Say Areko mokõi pa ary"],
  words: [["peteĩ", "one"], ["mokõi", "two"], ["mbohapy", "three"], ["irundy", "four"], ["po", "five"], ["pa", "ten"], ["ary", "year"]],
  sum: "Mboy ary rereko? (how old are you?: “how many years do you have?”) — Areko mokõi pa ary (I’m twenty); counting: peteĩ, mokõi, mbohapy, irundy, po … pa.",
  body: ["**Counting**: *peteĩ, mokõi, mbohapy, irundy, po*; *po* also means “hand”, and *pa* is ten.", "**Everyday use**: for prices and large numbers most Paraguayans use Spanish numbers.", "**Age**: *Mboy ary rereko?* — *Areko mokõi pa ary* (twenty: “two tens of years”)."],
  ex: [["Mboy ary rereko?", "How old are you?"], ["Areko mbohapy pa ary.", "I’m thirty years old."]],
  drills: [{ p: "one: ___", a: ["peteĩ", "petei"] }, { p: "three: ___", a: ["mbohapy"] }, { p: "year: ___", a: ["ary"] }] });

export const EXT_TOPICS_27 = { mi, br, rw, wo, ln, sm, tw, fj, tn, st, nso, gn };
