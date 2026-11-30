// B1 topic units (travelling abroad, news and media, the environment) for Zulu and Haitian Creole.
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

const ABROAD = "Book a room, deal with passports and luggage, and talk about a trip.";
const MEDIA = "Talk about the news and report what you read.";
const ENV = "Discuss pollution, recycling and climate.";

const zu = topics("zu", [
  { n: 37, key: "abroad", cat: "travel", title: "Phesheya: travelling abroad", gtitle: "Travelling abroad", goal: ABROAD, can: ["Say Ngibhukile igumbi lobusuku obubili", "Ask Iphasiphothi yami iphi?"],
    words: [["ihhotela", "hotel"], ["iphasiphothi", "passport"], ["ukubhuka", "to book", "v"], ["umngcele", "border"], ["phesheya", "overseas; abroad", "adv"]],
    sum: "Ngibhukile igumbi lobusuku obubili (I’ve booked a room for two nights); Iphasiphothi yami iphi? (where is my passport?); phesheya (overseas).",
    body: ["**Recent past**: *-ile*: *Ngibhukile* (I have booked).", "**Where is …?** agrees with the noun: *Iphasiphothi yami iphi?* (class 9).", "**Overseas**: *phesheya* (literally “across the sea”)."],
    ex: [["Ngibhukile igumbi ehhotela elincane.", "I’ve booked a room in a small hotel."], ["Iphasiphothi yami iphi?", "Where is my passport?"]],
    drills: [{ p: "passport: ___", a: ["iphasiphothi"] }, { p: "border: ___", a: ["umngcele"] }, { p: "overseas: ___", a: ["phesheya"] }] },
  { n: 38, key: "media", cat: "academic", title: "Izindaba: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Uzifundile izindaba namuhla?", "Say Ngokusho kwephephandaba …"],
    words: [["izindaba", "news"], ["iphephandaba", "newspaper"], ["ukubika", "to report", "v"], ["imithombo yezindaba", "the media"]],
    sum: "Uzifundile izindaba namuhla? (have you read the news today?); Ngokusho kwephephandaba … (according to the newspaper …).",
    body: ["**According to**: *Ngokusho kwa-* + source: *ngokusho kwephephandaba*.", "**Object concord**: *Uzifundile izindaba?*: *-zi-* refers back to *izindaba*.", "**Word building**: *iphepha* (paper) + *izindaba* (news) = *iphephandaba*."],
    ex: [["Ngokusho kwephephandaba, ibhuloho elisha lizovulwa ngoMeyi.", "According to the newspaper, the new bridge will be opened in May."], ["Uzifundile izindaba namuhla?", "Have you read the news today?"]],
    drills: [{ p: "news: ___", a: ["izindaba"] }, { p: "newspaper: ___", a: ["iphephandaba"] }, { p: "to report: ___", a: ["ukubika"] }] },
  { n: 39, key: "environment", cat: "nature", title: "Imvelo nesimo sezulu: the environment", gtitle: "The environment", goal: ENV, can: ["Say Kufanele sisebenzise kabusha ipulasitiki", "Say Isimo sezulu siyashintsha"],
    words: [["ukungcola", "pollution; dirt"], ["ukusebenzisa kabusha", "to recycle (to use again)", "v"], ["amandla", "energy; power; strength"], ["ukonga", "to save; to conserve", "v"]],
    sum: "Kufanele sisebenzise kabusha ipulasitiki (we must recycle plastic); Isimo sezulu siyashintsha (the climate is changing); ukonga amandla (to save energy).",
    body: ["**Must**: *Kufanele* + subjunctive: *Kufanele sisebenzise kabusha ipulasitiki*.", "**Changing**: *Isimo sezulu siyashintsha*.", "**amandla** means energy, power and strength; *ugesi* is electricity."],
    ex: [["Kufanele sisebenzise kabusha ipulasitiki futhi songe amandla.", "We must recycle plastic and save energy."], ["Isimo sezulu siyashintsha.", "The climate is changing."]],
    drills: [{ p: "pollution: ___", a: ["ukungcola"] }, { p: "energy: ___", a: ["amandla"] }, { p: "to save: ___", a: ["ukonga"] }] },
]);

const ht = topics("ht", [
  { n: 38, key: "abroad", cat: "travel", title: "Aletranje: travelling abroad", gtitle: "Travelling abroad", goal: ABROAD, can: ["Say Mwen rezève yon chanm pou de nwit", "Ask Kote paspò m nan?"],
    words: [["otèl", "hotel"], ["paspò", "passport"], ["valiz", "suitcase"], ["rezève", "to book; to reserve", "v"], ["fwontyè", "border"], ["aletranje", "abroad", "adv"]],
    sum: "Mwen rezève yon chanm pou de nwit (I’ve booked a room for two nights); Kote paspò m nan? (where is my passport?); aletranje (abroad).",
    body: ["**Booking**: *Mwen rezève yon chanm pou de nwit*.", "**My … the**: *paspò m nan* (my passport): the article follows the possessive.", "**Abroad**: *ale aletranje* (to go abroad)."],
    ex: [["Mwen rezève yon chanm nan yon ti otèl pou de nwit.", "I’ve booked a room in a small hotel for two nights."], ["Nan fwontyè a yo tcheke paspò nou.", "At the border they checked our passports."]],
    drills: [{ p: "passport: ___", a: ["paspò", "paspo"] }, { p: "suitcase: ___", a: ["valiz"] }, { p: "border: ___", a: ["fwontyè", "fwontye"] }] },
  { n: 39, key: "media", cat: "academic", title: "Nouvèl yo: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Èske w li nouvèl yo jodi a?", "Say Dapre jounal la …"],
    words: [["nouvèl", "news"], ["jounal", "newspaper"], ["atik", "article"], ["rapòte", "to report", "v"]],
    sum: "Èske w li nouvèl yo jodi a? (did you read the news today?); Dapre jounal la … (according to the newspaper …).",
    body: ["**According to**: *Dapre* + source: *Dapre jounal la, …*", "**Reported speech**: *Li di ke …* (he/she says that …).", "**Radio** is the main news source for many Haitians."],
    ex: [["Dapre jounal la, nouvo pon an ap louvri nan mwa me.", "According to the newspaper, the new bridge will open in May."], ["Èske w li nouvèl yo jodi a?", "Did you read the news today?"]],
    drills: [{ p: "news: ___", a: ["nouvèl", "nouvel"] }, { p: "newspaper: ___", a: ["jounal"] }, { p: "according to: ___", a: ["dapre"] }] },
  { n: 40, key: "environment", cat: "nature", title: "Anviwònman an: the environment", gtitle: "The environment", goal: ENV, can: ["Say Nou dwe resikle plastik", "Say Klima a ap chanje"],
    words: [["anviwònman", "environment"], ["polisyon", "pollution"], ["resikle", "to recycle", "v"], ["klima", "climate"], ["enèji", "energy"], ["ekonomize", "to save (money, energy)", "v"]],
    sum: "Nou dwe resikle plastik (we must recycle plastic); Klima a ap chanje (the climate is changing); ekonomize enèji (to save energy).",
    body: ["**Must**: *dwe* + verb: *Nou dwe resikle plastik*.", "**Ongoing**: *ap* + verb: *Klima a ap chanje*.", "**Trees**: replanting forests (*rebwazman*) is a major environmental issue in Haiti."],
    ex: [["Nou dwe resikle plastik epi ekonomize enèji.", "We must recycle plastic and save energy."], ["Klima a ap chanje pi vit pase anvan.", "The climate is changing faster than before."]],
    drills: [{ p: "pollution: ___", a: ["polisyon"] }, { p: "climate: ___", a: ["klima"] }, { p: "to recycle: ___", a: ["resikle"] }] },
]);

export const EXT_TOPICS_70 = { zu, ht };
