// Four B2 units for Esperanto: debate, science, history, economy.
// Words and constructions are standard; authored for LanguageForge (original examples); pending review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", s.cat, s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const eo = topics("eo", [
  { n: 44, key: "debate", cat: "academic", title: "Debato: arguing a point", gtitle: "Debate and argument", goal: "Agree, disagree and link arguments.", can: ["Say Mi malkonsentas, ĉar …", "Link ideas with tamen, krome, sekve"],
    words: [["argumento", "argument (reason)"], ["konsenti", "to agree", "v"], ["malkonsenti", "to disagree", "v"], ["sekve", "consequently", "adv"]],
    sum: "Mi malkonsentas, ĉar … (I disagree, because …); tamen (however), krome (moreover), sekve (consequently).",
    body: ["**Agreeing**: *Mi konsentas kun vi*; **disagreeing** with *mal-*: *Mi malkonsentas*.", "**Linking**: *tamen* (however), *krome* (moreover), *sekve* (consequently), *unuflanke … aliflanke* (on the one hand … on the other).", "**Conditional -us** for polite objections: *Mi dirus, ke …* (I would say that …)."],
    ex: [["Mi komprenas vian argumenton, tamen mi malkonsentas.", "I understand your argument; however, I disagree."], ["Unuflanke ĝi estas malmultekosta, aliflanke ĝi estas malrapida.", "On the one hand it is cheap; on the other it is slow."]],
    drills: [{ p: "however: ___", a: ["tamen"] }, { p: "to disagree: ___", a: ["malkonsenti"] }, { p: "moreover: ___", a: ["krome"] }] },
  { n: 45, key: "science", cat: "academic", title: "Scienco: science", gtitle: "Science and research", goal: "Describe experiments, theories and results.", can: ["Say La rezultoj konfirmis la teorion", "Use the passive -ita"],
    words: [["scienco", "science"], ["esploro", "research"], ["eksperimento", "experiment"], ["teorio", "theory"], ["rezulto", "result"], ["sciencisto", "scientist"]],
    sum: "La rezultoj konfirmis la teorion (the results confirmed the theory); La eksperimento estis farita en 2020 (the experiment was carried out in 2020).",
    body: ["**Passive**: *esti* + *-ita*: *La eksperimento estis farita* (was done).", "**-ist-**: *scienco → sciencisto*; **-ad-**: *esplori → esplorado* (ongoing research).", "**Numbers in prose**: *en 2020* is read *en dumil dudek*."],
    ex: [["La rezultoj de la eksperimento konfirmis la teorion.", "The results of the experiment confirmed the theory."], ["La esploro estis farita de grupo da sciencistoj.", "The research was carried out by a group of scientists."]],
    drills: [{ p: "research: ___", a: ["esploro"] }, { p: "result: ___", a: ["rezulto"] }, { p: "scientist: ___", a: ["sciencisto"] }] },
  { n: 46, key: "history", cat: "academic", title: "Historio: history", gtitle: "History", goal: "Talk about centuries, wars, peace and change.", can: ["Say en la deknaŭa jarcento", "Say Post la milito venis paco"],
    words: [["historio", "history"], ["jarcento", "century"], ["milito", "war"], ["paco", "peace"], ["revolucio", "revolution"]],
    sum: "en la deknaŭa jarcento (in the nineteenth century); Post la milito venis paco (after the war came peace); jarcento (century).",
    body: ["**Centuries**: *jaro* + *-cent-*: *jarcento*; ordinals in *-a*: *la deknaŭa jarcento*.", "**Esperanto history**: L. L. Zamenhof published the language in 1887 in Warsaw, hoping a neutral language would help peace.", "**Word order** is free thanks to *-n*: *Post la milito venis paco*."],
    ex: [["Esperanto aperis en la deknaŭa jarcento.", "Esperanto appeared in the nineteenth century."], ["Post la milito venis longa periodo de paco.", "After the war came a long period of peace."]],
    drills: [{ p: "century: ___", a: ["jarcento"] }, { p: "war: ___", a: ["milito"] }, { p: "peace: ___", a: ["paco"] }] },
  { n: 47, key: "economy", cat: "work", title: "Ekonomio: the economy", gtitle: "The economy", goal: "Talk about prices, markets and jobs.", can: ["Say La prezoj altiĝas", "Say La senlaboreco malpliiĝis"],
    words: [["ekonomio", "economy"], ["merkato", "market"], ["inflacio", "inflation"], ["senlaboreco", "unemployment"], ["impostoj", "taxes"]],
    sum: "La prezoj altiĝas (prices are rising); La senlaboreco malpliiĝis (unemployment has fallen); impostoj (taxes).",
    body: ["**-iĝ-** for change: *alta → altiĝi* (to rise), *malpli → malpliiĝi* (to decrease).", "**sen- + -ec-**: *sen laboro* (without work) → *senlaboreco* (unemployment).", "**Percent**: *tri procentoj* (three per cent)."],
    ex: [["Pro la inflacio la prezoj altiĝas.", "Because of inflation, prices are rising."], ["Pasintjare la senlaboreco malpliiĝis je du procentoj.", "Last year unemployment fell by two per cent."]],
    drills: [{ p: "economy: ___", a: ["ekonomio"] }, { p: "unemployment: ___", a: ["senlaboreco"] }, { p: "taxes: ___", a: ["impostoj"] }] },
]);

export const EXT_TOPICS_78 = { eo };
