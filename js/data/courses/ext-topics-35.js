// Getting around, the body, family and numbers for the thinnest Duolingo-language courses (Zulu, Haitian Creole, Hawaiian, Scottish Gaelic).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "A2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", s.cat, s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "A2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const TRAVEL = "Take local transport, ask where it goes, pay the fare and get off.";
const BODY = "Name parts of the body and say what hurts.";

const zu = topics("zu", [
  { n: 31, key: "travel", cat: "travel", title: "Ngethekisi: getting around", gtitle: "Getting around: transport and fares", goal: TRAVEL, can: ["Ask Leli thekisi liya kuphi?", "Ask Malini ukuya eThekwini?", "Say Ngicela ukwehla lapha"],
    words: [["ithekisi", "minibus taxi"], ["isitimela", "train"], ["ibhanoyi", "aeroplane"], ["irenki", "taxi rank"], ["isitobhi", "stop (bus or taxi)"], ["ukwehla", "to get off; to go down", "v"]],
    sum: "Leli thekisi liya kuphi? (where is this taxi going?); Malini ukuya eThekwini? (how much is it to Durban?); Ngicela ukwehla lapha (please let me off here).",
    body: ["**Asking**: *Leli thekisi liya kuphi?*, *Leli thekisi liya eGoli?* (is this taxi going to Johannesburg?). *Ithekisi* is a class 5 noun, so “this” is *leli* and the verb starts with *li-*.", "**Fares**: *Malini ukuya eThekwini?*; in a minibus the fare is passed forward hand to hand.", "**Getting off**: *Esitobhini!* (at the stop!) or *Ngicela ukwehla lapha*."],
    ex: [["Leli thekisi liya eGoli?", "Is this taxi going to Johannesburg?"], ["Ngicela ukwehla lapha.", "Please let me off here."]],
    drills: [{ p: "minibus taxi: ___", a: ["ithekisi"] }, { p: "train: ___", a: ["isitimela"] }, { p: "Please let me off here: Ngicela ___ lapha", a: ["ukwehla"] }] },
  { n: 32, key: "body", cat: "health", title: "Umzimba: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Name the hands, eyes and ears", "Say Iso lami libuhlungu"],
    words: [["umzimba", "body"], ["isandla", "hand (pl. izandla)"], ["unyawo", "foot (pl. izinyawo)"], ["iso", "eye (pl. amehlo)"], ["indlebe", "ear"], ["umlomo", "mouth"], ["ikhala", "nose"]],
    sum: "isandla → izandla (hands), iso → amehlo (eyes); Iso lami libuhlungu (my eye is sore); Geza izandla! (wash your hands!).",
    body: ["**Plurals** follow the noun class: *isandla → izandla*, *unyawo → izinyawo*, *izinyo → amazinyo*, and the irregular *iso → amehlo*.", "**My** agrees with the class: *isandla sami* (my hand), *iso lami* (my eye), *amazinyo ami* (my teeth).", "**Sore**: *Iso lami libuhlungu* (my eye is sore), *Izinyo lami libuhlungu* (my tooth is sore)."],
    ex: [["Geza izandla zakho ngaphambi kokudla.", "Wash your hands before eating."], ["Izinyo lami libuhlungu.", "My tooth is sore."]],
    drills: [{ p: "hand: ___", a: ["isandla"] }, { p: "eye: ___", a: ["iso"] }, { p: "ear: ___", a: ["indlebe"] }] },
]);

const ht = topics("ht", [
  { n: 32, key: "travel", cat: "travel", title: "Tap-tap: getting around", gtitle: "Getting around: transport and fares", goal: TRAVEL, can: ["Ask Kote tap-tap la prale?", "Ask Konbyen pou Petyonvil?", "Say Mèsi chofè!"],
    words: [["tap-tap", "tap-tap (painted shared pickup or bus)"], ["bis", "bus"], ["taksi-moto", "motorbike taxi"], ["chofè", "driver"], ["estasyon", "station; terminus"], ["desann", "to get off; to go down", "v"]],
    sum: "Kote tap-tap la prale? (where is the tap-tap going?); Konbyen pou Petyonvil? (how much to Pétion-Ville?); Mèsi chofè! (thanks, driver: said to get off).",
    body: ["**Asking**: *Kote tap-tap la prale?*, *Tap-tap sa a ap pase Petyonvil?* (does this tap-tap go through Pétion-Ville?).", "**Fares**: *Konbyen pou Petyonvil?*; you usually pay when you get off.", "**Getting off**: *Mèsi chofè!* tells the driver to stop; *Map desann la a* (I’m getting off here)."],
    ex: [["Tap-tap sa a ap pase Petyonvil?", "Does this tap-tap go through Pétion-Ville?"], ["Mèsi chofè, map desann la a.", "Thanks, driver, I’m getting off here."]],
    drills: [{ p: "driver: ___", a: ["chofè"] }, { p: "bus: ___", a: ["bis"] }, { p: "to get off: ___", a: ["desann"] }] },
  { n: 33, key: "body", cat: "health", title: "Kò a: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Name the feet, eyes and ears", "Say Dan m fè m mal"],
    words: [["kò", "body"], ["pye", "foot; leg"], ["zòrèy", "ear"], ["bouch", "mouth"], ["nen", "nose"], ["do", "back (of the body)"]],
    sum: "Dan m fè m mal (my tooth hurts); Pye m fè m mal (my foot hurts); Lave men w! (wash your hands!).",
    body: ["**What hurts**: body part + *m* (my) + *fè m mal*: *Dan m fè m mal*, *Pye m fè m mal*.", "**Hands**: *men* means hand: *Lave men w* (wash your hands).", "**Plural** with *yo*: *je m yo* (my eyes), *zòrèy li yo* (his/her ears)."],
    ex: [["Lave men w anvan ou manje.", "Wash your hands before you eat."], ["Dan m fè m mal depi yè.", "My tooth has hurt since yesterday."]],
    drills: [{ p: "foot: ___", a: ["pye"] }, { p: "eye: ___", a: ["je"] }, { p: "tooth: ___", a: ["dan"] }] },
]);

const haw = topics("haw", [
  { n: 30, key: "body", cat: "health", title: "Ke kino: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Name the eyes, ears and teeth", "Say ʻEha koʻu niho"],
    words: [["kino", "body"], ["wāwae", "leg; foot"], ["poʻohiwi", "shoulder"], ["pepeiao", "ear"], ["waha", "mouth"], ["ihu", "nose"]],
    sum: "ke kino (the body); ʻEha koʻu niho (my tooth hurts); Holoi i kou mau lima (wash your hands).",
    body: ["**What hurts**: *ʻEha* + *koʻu* (my) + body part: *ʻEha koʻu niho*, *ʻEha koʻu wāwae*.", "**Body parts take o-class possessives**: *koʻu* (my), *kou* (your): *koʻu maka*, *kou ihu*.", "**Hands and arms** are both *lima* (which also means five); plural with *mau*: *kou mau lima* (your hands)."],
    ex: [["ʻEha koʻu niho.", "My tooth hurts."], ["Holoi i kou mau lima.", "Wash your hands."]],
    drills: [{ p: "tooth: ___", a: ["niho"] }, { p: "ear: ___", a: ["pepeiao"] }, { p: "nose: ___", a: ["ihu"] }] },
]);

const gd = topics("gd", [
  { n: 24, key: "family", cat: "family", title: "An teaghlach agam: family", gtitle: "Family and relationships", goal: "Introduce your family and say how many brothers and sisters you have.", can: ["Say Seo mo mhàthair", "Say Tha dithis bhràithrean agam"],
    words: [["teaghlach", "family"], ["mac", "son"], ["co-ogha", "cousin"], ["seanmhair", "grandmother"], ["seanair", "grandfather"], ["clann", "children"]],
    sum: "Seo mo mhàthair (this is my mother); m’ athair (my father); Tha dithis bhràithrean agam (I have two brothers).",
    body: ["**My** (*mo*) lenites the next word: *mo mhàthair*, *mo phiuthar*, *mo sheanair*; before a vowel it becomes *m’*: *m’ athair*.", "**Introducing**: *Seo* + person: *Seo mo phiuthar* (this is my sister).", "**Counting people**: *dithis* (two people), *triùir* (three people): *Tha dithis bhràithrean agam*."],
    ex: [["Seo mo mhàthair agus m’ athair.", "This is my mother and my father."], ["Tha dithis bhràithrean agam.", "I have two brothers."]],
    drills: [{ p: "family: ___", a: ["teaghlach"] }, { p: "sister: ___", a: ["piuthar"] }, { p: "my mother: mo ___", a: ["mhàthair"] }] },
  { n: 25, key: "numbers", cat: "numbers", title: "Àireamhan: numbers and age", gtitle: "Numbers and age", goal: "Count to twenty and say how old you are.", can: ["Count aon, dhà, trì …", "Say Tha mi fichead bliadhna a dh’aois"],
    words: [["aon", "one", "num"], ["dhà", "two", "num"], ["trì", "three", "num"], ["ceithir", "four", "num"], ["còig", "five", "num"], ["deich", "ten", "num"], ["fichead", "twenty", "num"], ["aois", "age"]],
    sum: "aon, dhà, trì, ceithir, còig … deich (1–10), fichead (20); Dè an aois a tha thu? — Tha mi fichead bliadhna a dh’aois (I’m twenty).",
    body: ["**One to ten**: *aon, dhà, trì, ceithir, còig, sia, seachd, ochd, naoi, deich*.", "**Counting things**: *dà* lenites a singular noun: *dà chù* (two dogs); *trì coin* (three dogs).", "**Age**: *Dè an aois a tha thu?* — *Tha mi fichead bliadhna a dh’aois*."],
    ex: [["Tha mi fichead bliadhna a dh’aois.", "I’m twenty years old."], ["Tha trì coin againn.", "We have three dogs."]],
    drills: [{ p: "three: ___", a: ["trì"] }, { p: "ten: ___", a: ["deich"] }, { p: "twenty: ___", a: ["fichead"] }] },
]);

export const EXT_TOPICS_35 = { zu, ht, haw, gd };
