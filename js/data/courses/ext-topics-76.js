// B1 politics, computers and arts units for Zulu, Haitian Creole, Scottish Gaelic and Yiddish.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B1", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", s.cat, s.n, tr ? { tr } : {})));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B1", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const POL = "Talk about elections, parties and laws.";
const TECH = "Talk about computers, apps and passwords.";
const ARTS = "Talk about museums, concerts, theatre and books.";

const zu = topics("zu", [
  { n: 40, key: "politics", cat: "politics", title: "Ezombusazwe: politics", gtitle: "Politics and elections", goal: POL, can: ["Say Ngizovota okhethweni", "Say Uhulumeni uphakamise umthetho omusha"],
    words: [["ezombusazwe", "politics"], ["ukhetho", "election"], ["ukuvota", "to vote", "v"], ["umthetho", "law"]],
    sum: "Ngizovota okhethweni (I’ll vote in the election); Uhulumeni uphakamise umthetho omusha (the government has proposed a new law).",
    body: ["**Future**: *-zo-*: *Ngizovota*.", "**Locative**: *ukhetho → okhethweni* (in the election).", "**Adjective agreement**: *umthetho omusha* (a new law)."],
    ex: [["Ngizovota okhethweni ngenyanga ezayo.", "I’ll vote in the election next month."], ["Uhulumeni uphakamise umthetho omusha.", "The government has proposed a new law."]],
    drills: [{ p: "election: ___", a: ["ukhetho"] }, { p: "law: ___", a: ["umthetho"] }, { p: "government: ___", a: ["uhulumeni"] }] },
  { n: 41, key: "computers", cat: "technology", title: "Amakhompyutha: computers", gtitle: "Computers and technology", goal: TECH, can: ["Say Ngidawunilode uhlelo olusha", "Say Ungatsheli muntu iphasiwedi yakho"],
    words: [["ikhompyutha", "computer"], ["uhlelo lokusebenza", "app; application"], ["iphasiwedi", "password"]],
    sum: "Ngidawunilode uhlelo olusha (I’ve downloaded a new app); Ungatsheli muntu iphasiwedi yakho (don’t tell anyone your password).",
    body: ["**Loanwords** take Zulu prefixes: *ikhompyutha*, *iphasiwedi*, *ukudawuniloda* (to download).", "**Don’t**: *Unga-* + verb + *-i*: *Ungatsheli muntu*.", "**App**: *uhlelo lokusebenza* (“a program for working”)."],
    ex: [["Ngidawunilode uhlelo olusha lokufunda izilimi.", "I’ve downloaded a new app for learning languages."], ["Ungatsheli muntu iphasiwedi yakho.", "Don’t tell anyone your password."]],
    drills: [{ p: "computer: ___", a: ["ikhompyutha"] }, { p: "password: ___", a: ["iphasiwedi"] }] },
  { n: 42, key: "arts", cat: "culture", title: "Ubuciko: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Sivakashele imnyuziyamu", "Say Ikhonsathi ibimnandi kakhulu"],
    words: [["ubuciko", "art; skill"], ["imnyuziyamu", "museum"], ["ikhonsathi", "concert"], ["umbhali", "writer"]],
    sum: "Sivakashele imnyuziyamu (we visited the museum); Ikhonsathi ibimnandi kakhulu (the concert was very nice).",
    body: ["**Past -ile / -e**: *Sivakashele* (we visited).", "**Was**: *-be-*: *ibimnandi* (it was nice).", "**Isicathamiya**: a cappella singing made famous by Ladysmith Black Mambazo."],
    ex: [["Izolo sivakashele imnyuziyamu.", "Yesterday we visited the museum."], ["Ikhonsathi ibimnandi kakhulu!", "The concert was very nice!"]],
    drills: [{ p: "museum: ___", a: ["imnyuziyamu"] }, { p: "concert: ___", a: ["ikhonsathi"] }, { p: "writer: ___", a: ["umbhali"] }] },
]);

const ht = topics("ht", [
  { n: 41, key: "politics", cat: "politics", title: "Politik: politics", gtitle: "Politics and elections", goal: POL, can: ["Say M ap vote nan eleksyon an", "Say Gouvènman an pwopoze yon nouvo lwa"],
    words: [["politik", "politics"], ["eleksyon", "election"], ["vote", "to vote", "v"], ["pati", "political party"], ["lwa", "law"]],
    sum: "M ap vote nan eleksyon an (I’m going to vote in the election); Gouvènman an pwopoze yon nouvo lwa (the government proposed a new law).",
    body: ["**Near future**: *ap* + verb: *M ap vote*.", "**The** after the noun: *eleksyon an*, *gouvènman an*.", "**Opinions**: *Mwen panse ke …* (I think that …), *Mwen dakò* (I agree)."],
    ex: [["M ap vote nan eleksyon an mwa pwochen.", "I’ll vote in the election next month."], ["Gouvènman an pwopoze yon nouvo lwa.", "The government proposed a new law."]],
    drills: [{ p: "election: ___", a: ["eleksyon"] }, { p: "law: ___", a: ["lwa"] }, { p: "to vote: ___", a: ["vote"] }] },
  { n: 42, key: "computers", cat: "technology", title: "Òdinatè: computers", gtitle: "Computers and technology", goal: TECH, can: ["Say Mwen telechaje yon nouvo aplikasyon", "Say Pa janm bay pèsonn modpas ou"],
    words: [["òdinatè", "computer"], ["aplikasyon", "app; application"], ["telechaje", "to download", "v"], ["modpas", "password"]],
    sum: "Mwen telechaje yon nouvo aplikasyon (I downloaded a new app); Pa janm bay pèsonn modpas ou (never give anyone your password).",
    body: ["**Never**: *Pa janm* + verb: *Pa janm bay pèsonn …*", "**Nobody**: *pèsonn*.", "**Password**: *modpas* (from French *mot de passe*)."],
    ex: [["Mwen telechaje yon nouvo aplikasyon pou aprann lang.", "I downloaded a new app for learning languages."], ["Pa janm bay pèsonn modpas ou.", "Never give anyone your password."]],
    drills: [{ p: "computer: ___", a: ["òdinatè", "odinate"] }, { p: "password: ___", a: ["modpas"] }, { p: "to download: ___", a: ["telechaje"] }] },
  { n: 43, key: "arts", cat: "culture", title: "Atizay: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Nou te vizite mize a", "Say Konsè a te bèl anpil"],
    words: [["mize", "museum"], ["tablo", "painting"], ["konsè", "concert"], ["teyat", "theatre"], ["ekriven", "writer"]],
    sum: "Nou te vizite mize a (we visited the museum); Konsè a te bèl anpil (the concert was very beautiful).",
    body: ["**Past**: *te* + verb: *Nou te vizite*.", "**Was**: *te* + adjective: *Konsè a te bèl anpil*.", "**Haitian painting**: brightly coloured naïve painting sold in markets and galleries is known worldwide."],
    ex: [["Yè nou te vizite mize a.", "Yesterday we visited the museum."], ["Konsè a te bèl anpil!", "The concert was very beautiful!"]],
    drills: [{ p: "museum: ___", a: ["mize"] }, { p: "painting: ___", a: ["tablo"] }, { p: "writer: ___", a: ["ekriven"] }] },
]);

const gd = topics("gd", [
  { n: 34, key: "politics", cat: "politics", title: "Poileataics: politics", gtitle: "Politics and elections", goal: POL, can: ["Say Bhòtaidh mi san taghadh", "Say Mhol an riaghaltas lagh ùr"],
    words: [["poileataics", "politics"], ["taghadh", "election"], ["pàrtaidh", "political party"], ["lagh", "law"]],
    sum: "Bhòtaidh mi san taghadh (I’ll vote in the election); Mhol an riaghaltas lagh ùr (the government proposed a new law).",
    body: ["**Future**: *-idh*: *Bhòtaidh mi*.", "**Past**: lenition: *mol → mhol*.", "**The Scottish Parliament** (*Pàrlamaid na h-Alba*) sits at Holyrood in Edinburgh."],
    ex: [["Bhòtaidh mi san taghadh an ath mhìos.", "I’ll vote in the election next month."], ["Mhol an riaghaltas lagh ùr.", "The government proposed a new law."]],
    drills: [{ p: "election: ___", a: ["taghadh"] }, { p: "government: ___", a: ["riaghaltas"] }, { p: "law: ___", a: ["lagh"] }] },
  { n: 35, key: "computers", cat: "technology", title: "Coimpiutairean: computers", gtitle: "Computers and technology", goal: TECH, can: ["Say Luchdaich mi a-nuas aplacaid ùr", "Say Na innis d’ fhacal-faire do dhuine sam bith"],
    words: [["coimpiutair", "computer"], ["aplacaid", "app"], ["facal-faire", "password"]],
    sum: "Luchdaich mi a-nuas aplacaid ùr (I downloaded a new app); Na innis d’ fhacal-faire do dhuine sam bith (don’t tell anyone your password).",
    body: ["**Download**: *luchdaich a-nuas* (“load down”).", "**Don’t**: *Na* + verb: *Na innis*.", "**Password**: *facal-faire* (“watch-word”)."],
    ex: [["Luchdaich mi a-nuas aplacaid ùr airson cànanan ionnsachadh.", "I downloaded a new app for learning languages."], ["Na innis d’ fhacal-faire do dhuine sam bith.", "Don’t tell anyone your password."]],
    drills: [{ p: "computer: ___", a: ["coimpiutair"] }, { p: "password: ___", a: ["facal-faire"] }, { p: "app: ___", a: ["aplacaid"] }] },
  { n: 36, key: "arts", cat: "culture", title: "Na h-ealain: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Chaidh sinn don taigh-tasgaidh", "Say Bha a’ chuirm-chiùil air leth math"],
    words: [["taigh-tasgaidh", "museum"], ["cuirm-chiùil", "concert"], ["taigh-cluiche", "theatre"], ["sgrìobhadair", "writer"]],
    sum: "Chaidh sinn don taigh-tasgaidh (we went to the museum); Bha a’ chuirm-chiùil air leth math (the concert was exceptionally good).",
    body: ["**Went**: *Chaidh* (irregular past of *rach*).", "**Feminine nouns** lenite after the article: *cuirm-chiùil → a’ chuirm-chiùil*.", "**The Royal National Mòd**: the yearly festival of Gaelic song and poetry."],
    ex: [["Chaidh sinn don taigh-tasgaidh an-dè.", "We went to the museum yesterday."], ["Bha a’ chuirm-chiùil air leth math!", "The concert was exceptionally good!"]],
    drills: [{ p: "museum: ___", a: ["taigh-tasgaidh"] }, { p: "concert: ___", a: ["cuirm-chiùil", "cuirm-chiuil"] }, { p: "writer: ___", a: ["sgrìobhadair", "sgriobhadair"] }] },
]);

const yi = topics("yi", [
  { n: 37, key: "politics", cat: "politics", title: "פּאָליטיק: politics", gtitle: "Politics and elections", goal: POL, can: ["Say איך וועל שטימען בײַ די וואַלן", "Say די רעגירונג האָט פֿאָרגעלייגט אַ נײַעם געזעץ"],
    words: [["פּאָליטיק", "politics", "n", "politik"], ["וואַלן", "elections", "n", "valn"], ["שטימען", "to vote", "v", "shtimen"], ["געזעץ", "law", "n", "gezets"]],
    sum: "איך וועל שטימען בײַ די וואַלן (ikh vel shtimen bay di valn: I’ll vote in the elections); די רעגירונג האָט פֿאָרגעלייגט אַ נײַעם געזעץ (the government proposed a new law).",
    body: ["**Future**: *וועלן* + infinitive: *איך וועל שטימען*.", "**Past**: *האָט* + participle: *האָט פֿאָרגעלייגט*.", "**Opinions**: *איך מיין, אַז …* (ikh meyn, az: I think that …)."],
    ex: [["איך וועל שטימען בײַ די וואַלן.", "ikh vel shtimen bay di valn. — I’ll vote in the elections."], ["די רעגירונג האָט פֿאָרגעלייגט אַ נײַעם געזעץ.", "di regirung hot forgeleygt a nayem gezets. — The government proposed a new law."]],
    drills: [{ p: "government: ___", a: ["רעגירונג", "regirung"] }, { p: "to vote: ___", a: ["שטימען", "shtimen"] }, { p: "law: ___", a: ["געזעץ", "gezets"] }] },
  { n: 38, key: "computers", cat: "technology", title: "קאָמפּיוטערס: computers", gtitle: "Computers and technology", goal: TECH, can: ["Say איך האָב אַראָפּגעלאָדן אַ נײַע אַפּליקאַציע", "Say זאָג קיינעם נישט דײַן פּאַראָל"],
    words: [["קאָמפּיוטער", "computer", "n", "kompyuter"], ["אַפּליקאַציע", "app; application", "n", "aplikatsye"], ["פּאַראָל", "password", "n", "parol"]],
    sum: "איך האָב אַראָפּגעלאָדן אַ נײַע אַפּליקאַציע (ikh hob aropgelodn a naye aplikatsye: I downloaded a new app); זאָג קיינעם נישט דײַן פּאַראָל (don’t tell anyone your password).",
    body: ["**Separable prefix**: *אַראָפּ|לאָדן* → *אַראָפּגעלאָדן* (the *גע-* goes inside).", "**Nobody**: *קיינעם נישט* (keynem nisht), with a double negative.", "**Password**: *פּאַראָל* (parol)."],
    ex: [["איך האָב אַראָפּגעלאָדן אַ נײַע אַפּליקאַציע.", "ikh hob aropgelodn a naye aplikatsye. — I downloaded a new app."], ["זאָג קיינעם נישט דײַן פּאַראָל.", "zog keynem nisht dayn parol. — Don’t tell anyone your password."]],
    drills: [{ p: "computer: ___", a: ["קאָמפּיוטער", "kompyuter"] }, { p: "password: ___", a: ["פּאַראָל", "parol"] }] },
  { n: 39, key: "arts", cat: "culture", title: "קונסט און קולטור: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say מיר האָבן באַזוכט דעם מוזיי", "Say דער קאָנצערט איז געווען וווּנדערלעך"],
    words: [["מוזיי", "museum", "n", "muzey"], ["קאָנצערט", "concert", "n", "kontsert"], ["טעאַטער", "theatre", "n", "teater"], ["שרײַבער", "writer", "n", "shrayber"]],
    sum: "מיר האָבן באַזוכט דעם מוזיי (mir hobn bazukht dem muzey: we visited the museum); דער קאָנצערט איז געווען וווּנדערלעך (the concert was wonderful).",
    body: ["**Past**: *האָבן* + participle; *באַ-* verbs take no *גע-*: *באַזוכט*.", "**Was**: *איז געווען* (iz geven).", "**Yiddish theatre**: from Goldfadn’s troupes in the 1870s to today’s Folksbiene in New York."],
    ex: [["מיר האָבן באַזוכט דעם מוזיי.", "mir hobn bazukht dem muzey. — We visited the museum."], ["דער קאָנצערט איז געווען וווּנדערלעך!", "der kontsert iz geven vunderlekh! — The concert was wonderful!"]],
    drills: [{ p: "museum: ___", a: ["מוזיי", "muzey"] }, { p: "concert: ___", a: ["קאָנצערט", "kontsert"] }, { p: "writer: ___", a: ["שרײַבער", "shrayber"] }] },
]);

export const EXT_TOPICS_76 = { zu, ht, gd, yi };
