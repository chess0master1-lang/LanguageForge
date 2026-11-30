// B1 topic units for Hawaiian (news, the land and environment) and Scottish Gaelic (travelling abroad, news, environment).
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
const ENV = "Discuss pollution, recycling, climate and caring for the land.";

const haw = topics("haw", [
  { n: 35, key: "media", cat: "academic", title: "Ka nūhou: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Ua heluhelu ʻoe i ka nūhou i kēia lā?", "Say Wahi a ka nūpepa …"],
    words: [["nūhou", "news"], ["nūpepa", "newspaper"], ["ʻatikala", "article"]],
    sum: "Ua heluhelu ʻoe i ka nūhou i kēia lā? (did you read the news today?); Wahi a ka nūpepa … (according to the newspaper …).",
    body: ["**According to**: *Wahi a* + source: *Wahi a ka nūpepa, …*", "**Past**: *Ua* + verb: *Ua heluhelu ʻoe …?*", "**History**: more than a hundred Hawaiian-language newspapers were published between 1834 and 1948; their pages are a major source for the language today."],
    ex: [["Wahi a ka nūpepa, e wehe ʻia ana ke alahaka hou i Mei.", "According to the newspaper, the new bridge will be opened in May."], ["Ua heluhelu ʻoe i ka nūhou i kēia lā?", "Did you read the news today?"]],
    drills: [{ p: "news: ___", a: ["nūhou", "nuhou"] }, { p: "newspaper: ___", a: ["nūpepa", "nupepa"] }, { p: "according to: ___ a", a: ["wahi"] }] },
  { n: 36, key: "environment", cat: "nature", title: "Mālama ʻāina: the environment", gtitle: "Caring for the land", goal: ENV, can: ["Say Pono kākou e mālama i ka ʻāina", "Say Ke loli nei ke aniau"],
    words: [["kaiapuni", "environment"], ["hoʻohaumia", "to pollute; pollution", "v"], ["aniau", "climate"], ["mālama", "to care for; to protect", "v"]],
    sum: "Pono kākou e mālama i ka ʻāina (we must care for the land); Ke loli nei ke aniau (the climate is changing).",
    body: ["**Must**: *Pono* + person + *e* + verb: *Pono kākou e mālama i ka ʻāina*.", "**Ongoing**: *Ke* + verb + *nei*: *Ke loli nei ke aniau*.", "**Mālama ʻāina**: caring for the land and sea is a core Hawaiian value."],
    ex: [["Pono kākou e mālama i ka ʻāina a me ke kai.", "We must care for the land and the sea."], ["Ke loli nei ke aniau.", "The climate is changing."]],
    drills: [{ p: "environment: ___", a: ["kaiapuni"] }, { p: "climate: ___", a: ["aniau"] }, { p: "to care for: ___", a: ["mālama", "malama"] }] },
]);

const gd = topics("gd", [
  { n: 31, key: "abroad", cat: "travel", title: "Thall thairis: travelling abroad", gtitle: "Travelling abroad", goal: "Book a room, deal with passports and luggage, and talk about a trip.", can: ["Say Ghlèidh mi seòmar airson dà oidhche", "Ask Càite a bheil an cead-siubhail agam?"],
    words: [["cead-siubhail", "passport"], ["crìoch", "border; end"], ["thall thairis", "abroad", "adv"]],
    sum: "Ghlèidh mi seòmar airson dà oidhche (I booked a room for two nights); Càite a bheil an cead-siubhail agam? (where is my passport?); thall thairis (abroad).",
    body: ["**Past**: lenition marks the past: *glèidh → ghlèidh* (booked).", "**dà** (two) lenites a singular noun: *dà oidhche*.", "**My**: *an cead-siubhail agam* (“the passport at me”)."],
    ex: [["Ghlèidh mi seòmar ann an taigh-òsta beag airson dà oidhche.", "I booked a room in a small hotel for two nights."], ["Càite a bheil an cead-siubhail agam?", "Where is my passport?"]],
    drills: [{ p: "passport: ___", a: ["cead-siubhail"] }, { p: "suitcase: ___", a: ["màileid", "maileid"] }, { p: "abroad: thall ___", a: ["thairis"] }] },
  { n: 32, key: "media", cat: "academic", title: "Na naidheachdan: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask An do leugh thu na naidheachdan an-diugh?", "Say A rèir a’ phàipeir-naidheachd …"],
    words: [["naidheachdan", "news"], ["pàipear-naidheachd", "newspaper"], ["artaigil", "article"], ["na meadhanan", "the media"]],
    sum: "An do leugh thu na naidheachdan an-diugh? (did you read the news today?); A rèir a’ phàipeir-naidheachd … (according to the newspaper …).",
    body: ["**According to**: *A rèir* + genitive: *a rèir a’ phàipeir-naidheachd*.", "**Past questions**: *An do* + lenited verb: *An do leugh thu …?*", "**Gaelic media**: BBC ALBA (television) and BBC Radio nan Gàidheal."],
    ex: [["A rèir a’ phàipeir-naidheachd, fosglaidh an drochaid ùr sa Chèitean.", "According to the newspaper, the new bridge will open in May."], ["An do leugh thu na naidheachdan an-diugh?", "Did you read the news today?"]],
    drills: [{ p: "news: ___", a: ["naidheachdan"] }, { p: "newspaper: ___", a: ["pàipear-naidheachd", "paipear-naidheachd"] }, { p: "article: ___", a: ["artaigil"] }] },
  { n: 33, key: "environment", cat: "nature", title: "An àrainneachd: the environment", gtitle: "The environment", goal: ENV, can: ["Say Feumaidh sinn plastaig ath-chuairteachadh", "Say Tha a’ ghnàth-shìde ag atharrachadh"],
    words: [["àrainneachd", "environment"], ["truailleadh", "pollution"], ["ath-chuairteachadh", "recycling"], ["gnàth-shìde", "climate"], ["lùth", "energy"]],
    sum: "Feumaidh sinn plastaig ath-chuairteachadh (we must recycle plastic); Tha a’ ghnàth-shìde ag atharrachadh (the climate is changing).",
    body: ["**Must**: *Feumaidh* + person + object + verbal noun: *Feumaidh sinn plastaig ath-chuairteachadh*.", "**Ongoing**: *Tha … ag* + verbal noun: *Tha a’ ghnàth-shìde ag atharrachadh*.", "**Word building**: *gnàth* (usual) + *sìde* (weather) = *gnàth-shìde* (climate)."],
    ex: [["Feumaidh sinn plastaig ath-chuairteachadh agus lùth a shàbhaladh.", "We must recycle plastic and save energy."], ["Tha a’ ghnàth-shìde ag atharrachadh.", "The climate is changing."]],
    drills: [{ p: "environment: ___", a: ["àrainneachd", "arainneachd"] }, { p: "climate: ___", a: ["gnàth-shìde", "gnath-shide"] }, { p: "energy: ___", a: ["lùth", "luth"] }] },
]);

export const EXT_TOPICS_71 = { haw, gd };
