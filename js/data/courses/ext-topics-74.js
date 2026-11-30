// B1 units: Esperanto (politics, technology, arts and culture) and Māori (news, the environment).
// Words and constructions are standard; authored for LanguageForge (original examples); pending review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B1", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", s.cat, s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B1", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const eo = topics("eo", [
  { n: 41, key: "politics", cat: "politics", title: "Politiko: politics", gtitle: "Politics and elections", goal: "Talk about elections, parties and laws.", can: ["Say Mi voĉdonos en la elektoj", "Say La registaro proponis novan leĝon"],
    words: [["politiko", "politics"], ["elekto", "election; choice"], ["voĉdoni", "to vote", "v"], ["partio", "party (political)"], ["leĝo", "law"]],
    sum: "Mi voĉdonos en la elektoj (I will vote in the elections); La registaro proponis novan leĝon (the government proposed a new law).",
    body: ["**Word building**: *voĉo* (voice) + *doni* (give) = *voĉdoni* (to vote); *regi* (rule) + *-ist-* + *-ar-* = *registaro* (government).", "**Future -os**: *Mi voĉdonos*.", "**Opinions**: *Mi opinias, ke …* (I think that …), *Mi konsentas* (I agree)."],
    ex: [["Mi voĉdonos en la elektoj venontan monaton.", "I will vote in the elections next month."], ["La registaro proponis novan leĝon pri lernejoj.", "The government proposed a new law on schools."]],
    drills: [{ p: "to vote: ___", a: ["voĉdoni", "vocxdoni", "vocdoni"] }, { p: "government: ___", a: ["registaro"] }, { p: "law: ___", a: ["leĝo", "legxo", "lego"] }] },
  { n: 42, key: "technology", cat: "technology", title: "Teknologio: technology", gtitle: "Computers and technology", goal: "Talk about computers, apps and data.", can: ["Say Mi elŝutis novan aplikaĵon", "Say Konservu viajn datumojn"],
    words: [["komputilo", "computer"], ["aplikaĵo", "app; application"], ["elŝuti", "to download", "v"], ["datumoj", "data"], ["pasvorto", "password"]],
    sum: "Mi elŝutis novan aplikaĵon (I downloaded a new app); Konservu viajn datumojn (keep your data safe); pasvorto (password).",
    body: ["**-il-** (tool): *komputi* (compute) → *komputilo* (computer).", "**el- / al-**: *elŝuti* (to download: “pour out”), *alŝuti* (to upload).", "**Commands -u**: *Konservu viajn datumojn!*"],
    ex: [["Mi elŝutis novan aplikaĵon por lerni lingvojn.", "I downloaded a new app for learning languages."], ["Neniam diru al iu vian pasvorton.", "Never tell anyone your password."]],
    drills: [{ p: "computer: ___", a: ["komputilo"] }, { p: "to download: ___", a: ["elŝuti", "elsxuti", "elsuti"] }, { p: "password: ___", a: ["pasvorto"] }] },
  { n: 43, key: "arts", cat: "culture", title: "Arto kaj kulturo: arts and culture", gtitle: "Arts and culture", goal: "Talk about museums, concerts, books and films.", can: ["Say Ni vizitis la muzeon", "Say La koncerto estis bonega"],
    words: [["muzeo", "museum"], ["pentraĵo", "painting"], ["koncerto", "concert"], ["teatro", "theatre"], ["verkisto", "writer"]],
    sum: "Ni vizitis la muzeon (we visited the museum); La koncerto estis bonega (the concert was excellent); verki → verkisto (writer).",
    body: ["**-aĵ-** (a thing): *pentri* (paint) → *pentraĵo* (a painting).", "**-eg-** (great): *bona* → *bonega* (excellent).", "**Literature**: Esperanto has original novels and poetry as well as translations."],
    ex: [["Hieraŭ ni vizitis la muzeon kaj vidis malnovajn pentraĵojn.", "Yesterday we visited the museum and saw old paintings."], ["La koncerto estis bonega!", "The concert was excellent!"]],
    drills: [{ p: "painting: ___", a: ["pentraĵo", "pentrajxo", "pentrajo"] }, { p: "concert: ___", a: ["koncerto"] }, { p: "writer: ___", a: ["verkisto"] }] },
]);

const mi = topics("mi", [
  { n: 28, key: "media", cat: "academic", title: "Ngā pūrongo: news and media", gtitle: "News and media", goal: "Talk about the news and report what you read.", can: ["Ask Kua pānui koe i ngā pūrongo i tēnei rā?", "Say E ai ki te niupepa …"],
    words: [["pūrongo", "news report"], ["niupepa", "newspaper"], ["tuhinga", "article; piece of writing"]],
    sum: "Kua pānui koe i ngā pūrongo i tēnei rā? (have you read the news today?); E ai ki te niupepa … (according to the newspaper …).",
    body: ["**According to**: *E ai ki* + source: *E ai ki te niupepa, …*", "**Perfect**: *Kua* + verb: *Kua pānui koe …?*", "**Māori media**: Whakaata Māori (television) and iwi radio stations broadcast in te reo."],
    ex: [["E ai ki te niupepa, ka huakina te piriti hou ā te marama o Mei.", "According to the newspaper, the new bridge will be opened in May."], ["Kua pānui koe i ngā pūrongo i tēnei rā?", "Have you read the news today?"]],
    drills: [{ p: "newspaper: ___", a: ["niupepa"] }, { p: "news report: ___", a: ["pūrongo", "purongo"] }, { p: "according to: E ai ___", a: ["ki"] }] },
  { n: 29, key: "environment", cat: "nature", title: "Te taiao: the environment", gtitle: "The environment", goal: "Discuss pollution, recycling, climate and guardianship.", can: ["Say Me hangarua tātou i te kirihou", "Say Kei te huri te āhuarangi"],
    words: [["taiao", "natural world; environment"], ["parahanga", "pollution; rubbish"], ["hangarua", "to recycle", "v"], ["āhuarangi", "climate"], ["kaitiakitanga", "guardianship of the environment"]],
    sum: "Me hangarua tātou i te kirihou (we should recycle plastic); Kei te huri te āhuarangi (the climate is changing); kaitiakitanga (guardianship).",
    body: ["**Should**: *Me* + verb + person: *Me hangarua tātou i te kirihou*.", "**Ongoing**: *Kei te* + verb: *Kei te huri te āhuarangi*.", "**Kaitiakitanga**: the duty to protect the land, waters and living things for future generations."],
    ex: [["Me hangarua tātou i te kirihou.", "We should recycle plastic."], ["Kei te huri te āhuarangi.", "The climate is changing."]],
    drills: [{ p: "environment: ___", a: ["taiao"] }, { p: "climate: ___", a: ["āhuarangi", "ahuarangi"] }, { p: "to recycle: ___", a: ["hangarua"] }] },
]);

export const EXT_TOPICS_74 = { eo, mi };
