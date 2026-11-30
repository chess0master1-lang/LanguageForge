// B1 topic units (travelling abroad, news and media, the environment) for Swahili.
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

const sw = topics("sw", [
  { n: 37, key: "abroad", cat: "travel", title: "Ng’ambo: travelling abroad", gtitle: "Travelling abroad", goal: "Book a room, deal with passports and luggage, and talk about a trip.", can: ["Say Nimeweka nafasi ya chumba kwa usiku mbili", "Ask Pasipoti yangu iko wapi?"],
    words: [["hoteli", "hotel"], ["pasipoti", "passport"], ["begi", "bag; suitcase"], ["kuweka nafasi", "to book; to reserve", "v"], ["mpaka", "border; until"], ["ng’ambo", "abroad; the other side"]],
    sum: "Nimeweka nafasi ya chumba kwa usiku mbili (I’ve booked a room for two nights); Pasipoti yangu iko wapi? (where is my passport?); ng’ambo (abroad).",
    body: ["**Perfect -me-**: *Nimeweka nafasi* (I have booked).", "**Booking**: *kuweka nafasi* (“to put a space”).", "**mpaka** means both “border” and “until”: *mpaka kesho* (until tomorrow)."],
    ex: [["Nimeweka nafasi ya chumba kwa usiku mbili.", "I’ve booked a room for two nights."], ["Mpakani walikagua pasipoti zetu.", "At the border they checked our passports."]],
    drills: [{ p: "passport: ___", a: ["pasipoti"] }, { p: "hotel: ___", a: ["hoteli"] }, { p: "abroad: ___", a: ["ng’ambo", "ng'ambo", "ngambo"] }] },
  { n: 38, key: "media", cat: "academic", title: "Vyombo vya habari: news and media", gtitle: "News and media", goal: "Talk about the news and report what you read.", can: ["Ask Umesoma habari leo?", "Say Kwa mujibu wa gazeti …"],
    words: [["gazeti", "newspaper"], ["makala", "article"], ["kuripoti", "to report", "v"], ["vyombo vya habari", "the media"]],
    sum: "Umesoma habari leo? (have you read the news today?); Kwa mujibu wa gazeti … (according to the newspaper …).",
    body: ["**According to**: *Kwa mujibu wa* + source: *Kwa mujibu wa gazeti, …*", "**Reported speech**: *Alisema kwamba …* (he/she said that …).", "**Media**: *vyombo vya habari* (“instruments of news”)."],
    ex: [["Kwa mujibu wa gazeti, daraja jipya litafunguliwa mwezi Mei.", "According to the newspaper, the new bridge will be opened in May."], ["Mwandishi aliripoti kuhusu uchaguzi.", "The journalist reported on the election."]],
    drills: [{ p: "newspaper: ___", a: ["gazeti"] }, { p: "article: ___", a: ["makala"] }, { p: "to report: ___", a: ["kuripoti"] }] },
  { n: 39, key: "environment", cat: "nature", title: "Mazingira na tabianchi: the environment", gtitle: "The environment", goal: "Discuss pollution, recycling and climate.", can: ["Say Lazima turejeleze plastiki", "Say Tabianchi inabadilika"],
    words: [["uchafuzi", "pollution"], ["kurejeleza", "to recycle", "v"], ["tabianchi", "climate"], ["nishati", "energy"], ["kuokoa", "to save; to rescue", "v"]],
    sum: "Lazima turejeleze plastiki (we must recycle plastic); Tabianchi inabadilika (the climate is changing); kuokoa nishati (to save energy).",
    body: ["**Must**: *Lazima* + subjunctive: *Lazima turejeleze plastiki*.", "**Ongoing**: *-na-* present: *Tabianchi inabadilika*.", "**Saving**: *kuokoa nishati*, *kuokoa pesa*."],
    ex: [["Lazima turejeleze plastiki na kuokoa nishati.", "We must recycle plastic and save energy."], ["Tabianchi inabadilika kwa kasi kuliko zamani.", "The climate is changing faster than before."]],
    drills: [{ p: "pollution: ___", a: ["uchafuzi"] }, { p: "climate: ___", a: ["tabianchi"] }, { p: "energy: ___", a: ["nishati"] }] },
]);

export const EXT_TOPICS_69 = { sw };
