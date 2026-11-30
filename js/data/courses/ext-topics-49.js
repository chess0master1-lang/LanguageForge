// Body and places-in-town units for Tigrinya and Maithili (script with romanization).
// Words are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "A2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, tr, g]) => V(t, g, "n", s.cat, s.n, { tr })));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "A2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const BODY = "Name parts of the body and say what hurts.";
const PLACES = "Name places in town, ask where they are and say where you are going.";

const ti = topics("ti", [
  { n: 15, key: "body", cat: "health", title: "ኣካል: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say እግረይ ይሓመኒ ኣሎ", "Say ኣእዳውካ ተሓጸብ"],
    words: [["ኣካል", "akal", "body"], ["ኢድ", "id", "hand (pl. ኣእዳው)"], ["እግሪ", "igri", "foot; leg"], ["ዓይኒ", "ayni", "eye"], ["እዝኒ", "izni", "ear"], ["ኣፍ", "af", "mouth"], ["ኣፍንጫ", "afincha", "nose"], ["ስኒ", "sini", "tooth"]],
    sum: "እግረይ ይሓመኒ ኣሎ (igrey yihameni alo: my leg hurts); ስነይ ይሓመኒ ኣሎ (my tooth hurts); ኣእዳውካ ተሓጸብ (wash your hands, to a man).",
    body: ["**What hurts**: body part + *-ey* (my) + *ይሓመኒ ኣሎ*: *እግረይ ይሓመኒ ኣሎ*, *ስነይ ይሓመኒ ኣሎ*.", "**Plural**: *ኢድ → ኣእዳው* (hands).", "**Washing**: *ኣእዳውካ ተሓጸብ* (to a man), *ኣእዳውኪ ተሓጸቢ* (to a woman)."],
    ex: [["እግረይ ይሓመኒ ኣሎ።", "igrey yihameni alo. — My leg hurts."], ["ቅድሚ ምብላዕ ኣእዳውካ ተሓጸብ።", "qidmi mblae a'idawka tehatseb. — Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["ኢድ", "id"] }, { p: "eye: ___", a: ["ዓይኒ", "ayni"] }, { p: "tooth: ___", a: ["ስኒ", "sini"] }] },
  { n: 16, key: "places", cat: "travel", title: "ኣብ ከተማ: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask ባንኪ ኣበይ ኣሎ?", "Say ናብ ዕዳጋ ይኸይድ ኣለኹ"],
    words: [["ከተማ", "ketema", "town; city"], ["ባንኪ", "banki", "bank"], ["ፖስታ", "posta", "post office"], ["ቤተ ክርስቲያን", "bete kristiyan", "church"], ["መስጊድ", "mesgid", "mosque"]],
    sum: "ባንኪ ኣበይ ኣሎ? (banki abey alo?: where is the bank?); ናብ ዕዳጋ ይኸይድ ኣለኹ (nab idaga yikheyd alekhu: I’m going to the market).",
    body: ["**Where is …?**: place + *ኣበይ ኣሎ?* (masculine) or *ኣበይ ኣላ?* (feminine): *ባንኪ ኣበይ ኣሎ?*", "**Going**: *ናብ* (to) + place + *ይኸይድ ኣለኹ*.", "**Asmara** (*ኣስመራ*) is known for its 1930s buildings, listed by UNESCO in 2017."],
    ex: [["ይቕሬታ፣ ባንኪ ኣበይ ኣሎ?", "yiqreta, banki abey alo? — Excuse me, where is the bank?"], ["ሎሚ ናብ ከተማ ይኸይድ ኣለኹ።", "lomi nab ketema yikheyd alekhu. — Today I’m going to town."]],
    drills: [{ p: "bank: ___", a: ["ባንኪ", "banki"] }, { p: "town: ___", a: ["ከተማ", "ketema"] }, { p: "mosque: ___", a: ["መስጊድ", "mesgid"] }] },
]);

const mai = topics("mai", [
  { n: 15, key: "body", cat: "health", title: "देह: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say हमर पैर दुखाइत अछि", "Say हाथ धोउ"],
    words: [["देह", "deh", "body"], ["हाथ", "hāth", "hand; arm"], ["पैर", "pair", "foot; leg"], ["आँखि", "ā̃khi", "eye"], ["कान", "kān", "ear"], ["मुँह", "mũh", "mouth; face"], ["नाक", "nāk", "nose"], ["दाँत", "dā̃t", "tooth"]],
    sum: "हमर पैर दुखाइत अछि (hamar pair dukhāit achi: my leg hurts); हमर दाँत दुखाइत अछि (my tooth hurts); हाथ धोउ (hāth dhou: wash your hands).",
    body: ["**What hurts**: *हमर* + body part + *दुखाइत अछि*: *हमर पैर दुखाइत अछि*, *हमर दाँत दुखाइत अछि*.", "**Polite commands** end in *-उ*: *हाथ धोउ* (wash your hands), *बैसू* (sit).", "**मुँह** means both mouth and face."],
    ex: [["हमर पैर दुखाइत अछि।", "hamar pair dukhāit achi. — My leg hurts."], ["खेनाइ सँ पहिने हाथ धोउ।", "khenāi sã pahine hāth dhou. — Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["हाथ", "hāth", "hath"] }, { p: "eye: ___", a: ["आँखि", "ā̃khi", "ankhi"] }, { p: "tooth: ___", a: ["दाँत", "dā̃t", "dant"] }] },
  { n: 16, key: "places", cat: "travel", title: "शहर मे: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask बैंक कतऽ अछि?", "Say हम बजार जा रहल छी"],
    words: [["बैंक", "baink", "bank"], ["डाकघर", "ḍākghar", "post office"], ["मंदिर", "mandir", "temple"], ["स्टेशन", "sṭeśan", "railway station"]],
    sum: "बैंक कतऽ अछि? (baink kata achi?: where is the bank?); हम बजार जा रहल छी (ham bajār jā rahal chī: I’m going to the market).",
    body: ["**Where is …?**: place + *कतऽ अछि?*: *बैंक कतऽ अछि?*, *स्टेशन कतऽ अछि?*", "**Going**: *हम* + place + *जा रहल छी*: *हम मंदिर जा रहल छी*.", "**Near**: place + *लग*: *स्टेशन लग* (near the station)."],
    ex: [["माफ करू, बैंक कतऽ अछि?", "māph karū, baink kata achi? — Excuse me, where is the bank?"], ["आइ हम बजार जा रहल छी।", "āi ham bajār jā rahal chī. — Today I’m going to the market."]],
    drills: [{ p: "bank: ___", a: ["बैंक", "baink"] }, { p: "temple: ___", a: ["मंदिर", "mandir"] }, { p: "hospital: ___", a: ["अस्पताल", "aspatāl", "aspatal"] }] },
]);

export const EXT_TOPICS_49 = { ti, mai };
