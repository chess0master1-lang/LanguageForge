// Four B1 topic units for Esperanto: travel abroad, news and media, environment, job interviews.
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
  { n: 37, key: "abroad", cat: "travel", title: "Eksterlande: travelling abroad", gtitle: "Travelling abroad", goal: "Book a room, deal with passports and luggage, and talk about a trip.", can: ["Say Mi rezervis ĉambron por du noktoj", "Ask Kie estas mia pasporto?"],
    words: [["hotelo", "hotel"], ["pasporto", "passport"], ["valizo", "suitcase"], ["rezervi", "to book; to reserve", "v"], ["landlimo", "border"], ["eksterlande", "abroad", "adv"]],
    sum: "Mi rezervis ĉambron por du noktoj (I booked a room for two nights); Kie estas mia pasporto? (where is my passport?); eksterlande (abroad).",
    body: ["**Booking**: *rezervi ĉambron por du noktoj*; the object takes *-n*.", "**Word building**: *ekster* (outside) + *lando* + *-e* = *eksterlande* (abroad); *landlimo* = *lando* + *limo* (border).", "**Pasporta Servo**: a long-running Esperanto hosting network lets speakers stay with each other when travelling."],
    ex: [["Mi rezervis ĉambron en malgranda hotelo por du noktoj.", "I booked a room in a small hotel for two nights."], ["Ĉe la landlimo oni kontrolis niajn pasportojn.", "At the border they checked our passports."]],
    drills: [{ p: "passport: ___", a: ["pasporto"] }, { p: "suitcase: ___", a: ["valizo"] }, { p: "abroad: ___", a: ["eksterlande"] }] },
  { n: 38, key: "media", cat: "academic", title: "Novaĵoj: news and media", gtitle: "News and media", goal: "Talk about the news and report what you read.", can: ["Ask Ĉu vi legis la novaĵojn?", "Say Laŭ la gazeto …"],
    words: [["novaĵo", "piece of news"], ["gazeto", "newspaper; magazine"], ["artikolo", "article"], ["raporti", "to report", "v"], ["amaskomunikiloj", "mass media"]],
    sum: "Ĉu vi legis la novaĵojn hodiaŭ? (have you read the news today?); Laŭ la gazeto … (according to the newspaper …); raporti (to report).",
    body: ["**Word building**: *nova* (new) + *-aĵ-* (a thing) = *novaĵo* (a piece of news); *amaso* (mass) + *komuniki* + *-il-* (tool) = *amaskomunikiloj*.", "**Reporting**: *Laŭ* (according to) + source: *Laŭ la gazeto, …*", "**Reported speech** keeps the original tense: *Li diris, ke li venos* (he said he would come)."],
    ex: [["Laŭ la gazeto, la nova ponto malfermiĝos en majo.", "According to the newspaper, the new bridge will open in May."], ["La ĵurnalisto raportis pri la elektoj.", "The journalist reported on the elections."]],
    drills: [{ p: "newspaper: ___", a: ["gazeto"] }, { p: "article: ___", a: ["artikolo"] }, { p: "to report: ___", a: ["raporti"] }] },
  { n: 39, key: "environment", cat: "nature", title: "Medio kaj klimato: the environment", gtitle: "The environment", goal: "Discuss pollution, recycling and climate.", can: ["Say Ni devas recikli plaston", "Say La klimato ŝanĝiĝas"],
    words: [["medio", "environment"], ["poluado", "pollution"], ["reciklado", "recycling"], ["klimato", "climate"], ["energio", "energy"], ["ŝpari", "to save (money, energy)", "v"]],
    sum: "Ni devas recikli plaston (we must recycle plastic); La klimato ŝanĝiĝas (the climate is changing); ŝpari energion (to save energy).",
    body: ["**-ad-** names an ongoing activity: *polui → poluado*, *recikli → reciklado*.", "**-iĝ-** makes a verb intransitive: *ŝanĝi* (change something) → *ŝanĝiĝi* (change, become different).", "**Must**: *devi* + infinitive: *Ni devas ŝpari energion*."],
    ex: [["Ni devas recikli plaston kaj ŝpari energion.", "We must recycle plastic and save energy."], ["La klimato ŝanĝiĝas pli rapide ol antaŭe.", "The climate is changing faster than before."]],
    drills: [{ p: "pollution: ___", a: ["poluado"] }, { p: "recycling: ___", a: ["reciklado"] }, { p: "to save (energy): ___", a: ["ŝpari", "sxpari", "spari"] }] },
  { n: 40, key: "interview", cat: "work", title: "Laborintervjuo: job interviews", gtitle: "Job interviews", goal: "Apply for a job and talk about your experience.", can: ["Say Mi kandidatiĝas por la posteno", "Ask Kiun sperton vi havas?"],
    words: [["intervjuo", "interview"], ["sperto", "experience"], ["posteno", "position; post"], ["dungi", "to hire; to employ", "v"]],
    sum: "Mi kandidatiĝas por la posteno (I am applying for the position); Kiun sperton vi havas? (what experience do you have?); dungi (to hire).",
    body: ["**Applying**: *kandidato* (candidate) → *kandidatiĝi* (to become a candidate, to apply).", "**Employer and employee**: *dungi* (to hire) → *dunganto* (employer), *dungito* (employee): *-ant-* is the one doing, *-it-* the one it was done to.", "**Which**: *kiu / kiun*: *Kiun sperton vi havas?*"],
    ex: [["Mi kandidatiĝas por la posteno de instruisto.", "I’m applying for the post of teacher."], ["Mi havas kvin jarojn da sperto en turismo.", "I have five years of experience in tourism."]],
    drills: [{ p: "experience: ___", a: ["sperto"] }, { p: "salary: ___", a: ["salajro"] }, { p: "to hire: ___", a: ["dungi"] }] },
]);

export const EXT_TOPICS_67 = { eo };
