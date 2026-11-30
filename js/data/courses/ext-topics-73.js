// B1 news-and-media and environment units for Papiamento, Mauritian Creole and Antillean Creole.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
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

const MEDIA = "Talk about the news and report what you read.";
const ENV = "Discuss pollution, recycling and climate.";

const pap = topics("pap", [
  { n: 26, key: "media", cat: "academic", title: "Notisia: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Bo a lesa e notisianan awe?", "Say Segun e korant …"],
    words: [["notisia", "piece of news"], ["korant", "newspaper"], ["artíkulo", "article"]],
    sum: "Bo a lesa e notisianan awe? (did you read the news today?); Segun e korant … (according to the newspaper …).",
    body: ["**According to**: *Segun* + source: *Segun e korant, …*", "**Plural** with *-nan*: *notisia → notisianan*.", "**Past**: *a* + verb: *Bo a lesa …?*"],
    ex: [["Segun e korant, e brug nobo lo habri na mei.", "According to the newspaper, the new bridge will open in May."], ["Bo a lesa e notisianan awe?", "Did you read the news today?"]],
    drills: [{ p: "newspaper: ___", a: ["korant"] }, { p: "piece of news: ___", a: ["notisia"] }, { p: "according to: ___", a: ["segun"] }] },
  { n: 27, key: "environment", cat: "nature", title: "Medio ambiente: the environment", gtitle: "The environment", goal: ENV, can: ["Say Nos mester resiklá plèstik", "Say E klima ta kambiando"],
    words: [["medio ambiente", "environment"], ["kontaminashon", "pollution"], ["resiklá", "to recycle", "v"], ["klima", "climate"], ["energia", "energy"]],
    sum: "Nos mester resiklá plèstik (we must recycle plastic); E klima ta kambiando (the climate is changing).",
    body: ["**Must**: *mester* + verb: *Nos mester resiklá plèstik*.", "**Ongoing**: *ta* + verb with *-ndo*: *E klima ta kambiando*.", "**Coral reefs** around the islands are protected marine parks."],
    ex: [["Nos mester resiklá plèstik i spar energia.", "We must recycle plastic and save energy."], ["E klima ta kambiando.", "The climate is changing."]],
    drills: [{ p: "pollution: ___", a: ["kontaminashon"] }, { p: "climate: ___", a: ["klima"] }, { p: "to recycle: ___", a: ["resiklá", "resikla"] }] },
]);

const mfe = topics("mfe", [
  { n: 26, key: "media", cat: "academic", title: "Nouvel: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask To finn lir nouvel azordi?", "Say Dapre lagazet …"],
    words: [["nouvel", "news"], ["lagazet", "newspaper"], ["artik", "article"]],
    sum: "To finn lir nouvel azordi? (have you read the news today?); Dapre lagazet … (according to the newspaper …).",
    body: ["**According to**: *Dapre* + source: *Dapre lagazet, …*", "**Perfect**: *finn* + verb: *To finn lir …?*", "**French articles fused** into nouns again: *lagazet* (la gazette)."],
    ex: [["Dapre lagazet, nouvo pon-la pou ouver an me.", "According to the newspaper, the new bridge will open in May."], ["To finn lir nouvel azordi?", "Have you read the news today?"]],
    drills: [{ p: "newspaper: ___", a: ["lagazet"] }, { p: "news: ___", a: ["nouvel"] }, { p: "according to: ___", a: ["dapre"] }] },
  { n: 27, key: "environment", cat: "nature", title: "Lanvironnman: the environment", gtitle: "The environment", goal: ENV, can: ["Say Nou bizin resikle plastik", "Say Klima pe sanze"],
    words: [["lanvironnman", "environment"], ["polision", "pollution"], ["resikle", "to recycle", "v"], ["klima", "climate"], ["lenerzi", "energy"]],
    sum: "Nou bizin resikle plastik (we must recycle plastic); Klima pe sanze (the climate is changing).",
    body: ["**Must**: *bizin* + verb: *Nou bizin resikle plastik*.", "**Ongoing**: *pe* + verb: *Klima pe sanze*.", "**Lagoon**: Mauritius is ringed by a coral reef that protects its lagoons."],
    ex: [["Nou bizin resikle plastik ek ekonomiz lenerzi.", "We must recycle plastic and save energy."], ["Klima pe sanze.", "The climate is changing."]],
    drills: [{ p: "pollution: ___", a: ["polision"] }, { p: "climate: ___", a: ["klima"] }, { p: "to recycle: ___", a: ["resikle"] }] },
]);

const gcf = topics("gcf", [
  { n: 26, key: "media", cat: "academic", title: "Nouvèl: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Ou li nouvèl-la jòdi-a?", "Say Dapré jounal-la …"],
    words: [["nouvèl", "news"], ["jounal", "newspaper"], ["atik", "article"]],
    sum: "Ou li nouvèl-la jòdi-a? (did you read the news today?); Dapré jounal-la … (according to the newspaper …).",
    body: ["**According to**: *Dapré* + source: *Dapré jounal-la, …*", "**The** comes after the noun: *jounal-la*, *nouvèl-la*.", "**Today**: *jòdi-a*."],
    ex: [["Dapré jounal-la, nouvo pon-la ké ouvè an mé.", "According to the newspaper, the new bridge will open in May."], ["Ou li nouvèl-la jòdi-a?", "Did you read the news today?"]],
    drills: [{ p: "newspaper: ___", a: ["jounal"] }, { p: "news: ___", a: ["nouvèl", "nouvel"] }, { p: "according to: ___", a: ["dapré", "dapre"] }] },
  { n: 27, key: "environment", cat: "nature", title: "Anvirònman: the environment", gtitle: "The environment", goal: ENV, can: ["Say Nou dwèt résiklé plastik", "Say Klima-la ka chanjé"],
    words: [["anvirònman", "environment"], ["pòlisyon", "pollution"], ["résiklé", "to recycle", "v"], ["klima", "climate"]],
    sum: "Nou dwèt résiklé plastik (we must recycle plastic); Klima-la ka chanjé (the climate is changing).",
    body: ["**Must**: *dwèt* + verb: *Nou dwèt résiklé plastik*.", "**Ongoing**: *ka* + verb: *Klima-la ka chanjé*.", "**Sargassum** seaweed washing onto beaches has become a major environmental problem in the Antilles."],
    ex: [["Nou dwèt résiklé plastik.", "We must recycle plastic."], ["Klima-la ka chanjé.", "The climate is changing."]],
    drills: [{ p: "pollution: ___", a: ["pòlisyon", "polisyon"] }, { p: "climate: ___", a: ["klima"] }, { p: "to recycle: ___", a: ["résiklé", "resikle"] }] },
]);

export const EXT_TOPICS_73 = { pap, mfe, gcf };
