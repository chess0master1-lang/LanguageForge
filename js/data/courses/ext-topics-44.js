// Numbers-and-colours units for five new courses (Occitan, Minangkabau, Taiwanese Hokkien, Kabyle, Nahuatl).
// Words are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function unit(id, n, s) {
  return {
    units: [{ n, level: "A1", title: s.title, goal: "Count to ten, say a few bigger numbers and name the main colours.", can: s.can }],
    vocab: s.words.map(([t, g, cat, tr]) => V(t, g, cat === "numbers" ? "num" : "adj", cat, n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-numbers`, u: n, level: "A1", title: "Numbers and colours", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const oc = unit("oc", 14, { title: "Nombres e colors: numbers and colours", can: ["Count un, dos, tres …", "Say Lo cèl es blau"],
  words: [["un", "one", "numbers"], ["dos", "two", "numbers"], ["tres", "three", "numbers"], ["quatre", "four", "numbers"], ["cinc", "five", "numbers"], ["dètz", "ten", "numbers"], ["vint", "twenty", "numbers"], ["roge", "red", "colours"], ["blau", "blue", "colours"], ["verd", "green", "colours"], ["negre", "black", "colours"], ["blanc", "white", "colours"]],
  sum: "un, dos, tres, quatre, cinc, sièis, sèt, uèch, nòu, dètz; vint (20); Quant d’ans as? — Ai vint ans (how old are you? — I’m twenty); Lo cèl es blau (the sky is blue).",
  body: ["**One to ten**: *un, dos, tres, quatre, cinc, sièis, sèt, uèch, nòu, dètz*; *una* for feminine nouns.", "**Age**: *Quant d’ans as?* — *Ai vint ans*.", "**Colours agree**: *un ostal blanc*, *una flor roja* (a red flower)."],
  ex: [["Ai vint ans.", "I’m twenty."], ["Lo cèl es blau.", "The sky is blue."]],
  drills: [{ p: "three: ___", a: ["tres"] }, { p: "ten: ___", a: ["dètz", "detz"] }, { p: "red: ___", a: ["roge"] }] });

const min = unit("min", 14, { title: "Angko jo warna: numbers and colours", can: ["Count ciek, duo, tigo …", "Say Langik biru"],
  words: [["ciek", "one", "numbers"], ["duo", "two", "numbers"], ["tigo", "three", "numbers"], ["ampek", "four", "numbers"], ["limo", "five", "numbers"], ["sapuluah", "ten", "numbers"], ["sirah", "red", "colours"], ["putiah", "white", "colours"], ["itam", "black", "colours"], ["hijau", "green", "colours"], ["kuniang", "yellow", "colours"], ["biru", "blue", "colours"]],
  sum: "ciek, duo, tigo, ampek, limo, anam, tujuah, salapan, sambilan, sapuluah; duo puluah (20); Umua ambo duo puluah taun (I’m twenty); Langik biru (the sky is blue).",
  body: ["**One to ten**: *ciek, duo, tigo, ampek, limo, anam, tujuah, salapan, sambilan, sapuluah*.", "**Tens**: *duo puluah* (20), *tigo puluah* (30).", "**Colours** follow the noun: *baju sirah* (a red shirt), *rumah putiah* (a white house)."],
  ex: [["Umua ambo duo puluah taun.", "I’m twenty years old."], ["Langik biru kini.", "The sky is blue now."]],
  drills: [{ p: "three: ___", a: ["tigo"] }, { p: "ten: ___", a: ["sapuluah"] }, { p: "red: ___", a: ["sirah"] }] });

const nan = unit("nan", 14, { title: "數字佮色水: numbers and colours", can: ["Count 一、二、三 …", "Say 我二十歲"],
  words: [["一", "one", "numbers", "tsi̍t"], ["二", "two (in counting)", "numbers", "jī"], ["兩", "two (of something)", "numbers", "nn̄g"], ["三", "three", "numbers", "sann"], ["四", "four", "numbers", "sì"], ["五", "five", "numbers", "gōo"], ["十", "ten", "numbers", "tsa̍p"], ["紅", "red", "colours", "âng"], ["白", "white", "colours", "pe̍h"], ["烏", "black", "colours", "oo"], ["黃", "yellow", "colours", "n̂g"], ["青", "green; blue-green", "colours", "tshenn"]],
  sum: "With a measure word: 一个 tsi̍t ê, 兩个 nn̄g ê, 三个 sann ê … 十个 tsa̍p ê; 二 jī in 二十 jī-tsa̍p (20); 我二十歲 (I’m twenty).",
  body: ["**With a measure word**: *一 tsi̍t, 兩 nn̄g, 三 sann, 四 sì, 五 gōo, 六 la̍k, 七 tshit, 八 peh, 九 káu, 十 tsa̍p* + *个* (ê); counting aloud starts *it, jī, sann*.", "**Two things**: *兩* (nn̄g), not *二*, goes before a measure word: *兩个人* (two people), *兩碗* (two bowls).", "**Age**: *你幾歲？* (lí kuí huè?) — *我二十歲* (guá jī-tsa̍p huè)."],
  ex: [["我二十歲。", "guá jī-tsa̍p huè. — I’m twenty."], ["伊穿紅色的衫。", "i tshīng âng-sik ê sann. — She’s wearing a red top."]],
  drills: [{ p: "three: ___", a: ["三", "sann"] }, { p: "ten: ___", a: ["十", "tsa̍p", "tsap"] }, { p: "red: ___", a: ["紅", "âng", "ang"] }] });

const kab = unit("kab", 14, { title: "Imḍanen d yiniten: numbers and colours", can: ["Count yiwen, sin, kraḍ …", "Say Axxam-iw d amellal"],
  words: [["yiwen", "one", "numbers"], ["sin", "two", "numbers"], ["kraḍ", "three", "numbers"], ["kuẓ", "four", "numbers"], ["semmus", "five", "numbers"], ["mraw", "ten", "numbers"], ["azeggaɣ", "red", "colours"], ["amellal", "white", "colours"], ["aberkan", "black", "colours"], ["azegzaw", "green; blue", "colours"], ["awraɣ", "yellow", "colours"]],
  sum: "yiwen, sin, kraḍ, kuẓ, semmus, sḍis, sa, tam, tẓa, mraw (1–10); Axxam-iw d amellal (my house is white); Igenni d azegzaw (the sky is blue).",
  body: ["**One to ten**: *yiwen, sin, kraḍ, kuẓ, semmus, sḍis, sa, tam, tẓa, mraw*; *yiwet* and *snat* for feminine nouns.", "**Bigger numbers** are often said with Arabic-origin words: *ɛecrin* (20), *miya* (100).", "**Colours** after *d*: *Axxam-iw d amellal*; *azegzaw* covers both green and blue."],
  ex: [["Axxam-iw d amellal.", "My house is white."], ["Igenni d azegzaw.", "The sky is blue."]],
  drills: [{ p: "three: ___", a: ["kraḍ", "krad"] }, { p: "ten: ___", a: ["mraw"] }, { p: "white: ___", a: ["amellal"] }] });

const nah = unit("nah", 14, { title: "Tlapohualli ihuan tlapalli: numbers and colours", can: ["Count ce, ome, eyi …", "Say Inin xochitl chichiltic"],
  words: [["ce", "one", "numbers"], ["ome", "two", "numbers"], ["eyi", "three", "numbers"], ["nahui", "four", "numbers"], ["macuilli", "five", "numbers"], ["mahtlactli", "ten", "numbers"], ["cempoalli", "twenty", "numbers"], ["chichiltic", "red", "colours"], ["iztac", "white", "colours"], ["tliltic", "black", "colours"], ["xoxoctic", "green", "colours"], ["coztic", "yellow", "colours"]],
  sum: "ce, ome, eyi, nahui, macuilli, chicuace, chicome, chicuei, chicnahui, mahtlactli (1–10); cempoalli (20): Nahuatl counts in twenties; Inin xochitl chichiltic (this flower is red).",
  body: ["**One to ten**: *ce, ome, eyi, nahui, macuilli*, then *chicu-* (5 +): *chicuace* (6), *chicome* (7), *chicuei* (8), *chicnahui* (9), *mahtlactli* (10).", "**Twenties**: *cempoalli* (20), *ompoalli* (40): counting is based on twenty.", "**Colours** end in *-tic*: *chichiltic*, *iztac*, *tliltic*, *xoxoctic*, *coztic*."],
  ex: [["Inin xochitl chichiltic.", "This flower is red."], ["Nicpia ome itzcuintin.", "I have two dogs."]],
  drills: [{ p: "three: ___", a: ["eyi"] }, { p: "twenty: ___", a: ["cempoalli"] }, { p: "white: ___", a: ["iztac"] }] });

export const EXT_TOPICS_44 = { oc, min, nan, kab, nah };
