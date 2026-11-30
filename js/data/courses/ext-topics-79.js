// B2 debate and science units for Catalan, Welsh, Irish and Swahili.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", "academic", s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const DEB = "Agree, disagree and link arguments.";
const SCI = "Describe experiments, theories and results.";

const ca = topics("ca", [
  { n: 42, key: "debate", title: "El debat: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say No hi estic d’acord, perquè …", "Link ideas with tanmateix, a més, per tant"],
    words: [["argument", "argument"], ["discrepar", "to disagree", "v"], ["a més", "moreover; in addition", "adv"]],
    sum: "No hi estic d’acord, perquè … (I don’t agree, because …); tanmateix (however), a més (moreover), per tant (therefore).",
    body: ["**Agreeing**: *Hi estic d’acord* / *No hi estic d’acord*; *hi* refers back to the idea.", "**Linking**: *tanmateix*, *a més*, *per tant*, *d’una banda … de l’altra …*", "**Hedging**: *Diria que …* (I would say that …)."],
    ex: [["Entenc el teu argument; tanmateix, no hi estic d’acord.", "I understand your argument; however, I don’t agree."], ["D’una banda és barat; de l’altra, és lent.", "On the one hand it’s cheap; on the other, it’s slow."]],
    drills: [{ p: "however: ___", a: ["tanmateix"] }, { p: "therefore: per ___", a: ["tant"] }, { p: "to disagree: ___", a: ["discrepar"] }] },
  { n: 43, key: "science", title: "La ciència: science", gtitle: "Science and research", goal: SCI, can: ["Say Els resultats van confirmar la teoria", "Use the passive es va fer"],
    words: [["ciència", "science"], ["recerca", "research"], ["experiment", "experiment"], ["teoria", "theory"], ["resultat", "result"], ["científic", "scientist"]],
    sum: "Els resultats van confirmar la teoria (the results confirmed the theory); L’experiment es va fer el 2020 (the experiment was carried out in 2020).",
    body: ["**Impersonal passive** with *es*: *L’experiment es va fer el 2020*.", "**Past**: *van* + infinitive: *van confirmar*.", "**Research** is *recerca*; *investigació* is also used."],
    ex: [["Els resultats de l’experiment van confirmar la teoria.", "The results of the experiment confirmed the theory."], ["La recerca la va fer un grup de científics.", "The research was done by a group of scientists."]],
    drills: [{ p: "research: ___", a: ["recerca"] }, { p: "result: ___", a: ["resultat"] }, { p: "theory: ___", a: ["teoria"] }] },
]);

const cy = topics("cy", [
  { n: 43, key: "debate", title: "Dadlau: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say Dw i ddim yn cytuno, achos …", "Link ideas with fodd bynnag, yn ogystal"],
    words: [["dadl", "argument; debate"], ["cytuno", "to agree", "v"], ["anghytuno", "to disagree", "v"]],
    sum: "Dw i ddim yn cytuno, achos … (I don’t agree, because …); fodd bynnag (however), yn ogystal (in addition).",
    body: ["**Agreeing**: *Dw i’n cytuno* / *Dw i ddim yn cytuno*; *an-* makes the opposite: *anghytuno*.", "**Linking**: *fodd bynnag*, *yn ogystal*, *ar y naill law … ar y llaw arall …*", "**Hedging**: *Byddwn i’n dweud bod …* (I would say that …)."],
    ex: [["Dw i’n deall dy ddadl, ond dw i ddim yn cytuno.", "I understand your argument, but I don’t agree."], ["Ar y naill law mae’n rhad; ar y llaw arall mae’n araf.", "On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "to agree: ___", a: ["cytuno"] }, { p: "however: fodd ___", a: ["bynnag"] }, { p: "argument: ___", a: ["dadl"] }] },
  { n: 44, key: "science", title: "Gwyddoniaeth: science", gtitle: "Science and research", goal: SCI, can: ["Say Cadarnhaodd y canlyniadau y ddamcaniaeth", "Talk about ymchwil"],
    words: [["gwyddoniaeth", "science"], ["ymchwil", "research"], ["arbrawf", "experiment"], ["damcaniaeth", "theory"], ["canlyniad", "result"], ["gwyddonydd", "scientist"]],
    sum: "Cadarnhaodd y canlyniadau y ddamcaniaeth (the results confirmed the theory); ymchwil (research).",
    body: ["**Short past** in formal writing: *Cadarnhaodd* (confirmed).", "**Feminine nouns** mutate after *y*: *damcaniaeth → y ddamcaniaeth*.", "**Plurals**: *canlyniad → canlyniadau*, *gwyddonydd → gwyddonwyr*."],
    ex: [["Cadarnhaodd canlyniadau’r arbrawf y ddamcaniaeth.", "The results of the experiment confirmed the theory."], ["Gwnaed yr ymchwil gan grŵp o wyddonwyr.", "The research was done by a group of scientists."]],
    drills: [{ p: "research: ___", a: ["ymchwil"] }, { p: "result: ___", a: ["canlyniad"] }, { p: "experiment: ___", a: ["arbrawf"] }] },
]);

const ga = topics("ga", [
  { n: 43, key: "debate", title: "Díospóireacht: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say Ní aontaím leat, mar …", "Link ideas with áfach, ina theannta sin, dá bhrí sin"],
    words: [["argóint", "argument"], ["aontú", "to agree"], ["easaontú", "to disagree"]],
    sum: "Ní aontaím leat, mar … (I don’t agree with you, because …); áfach (however), ina theannta sin (moreover), dá bhrí sin (therefore).",
    body: ["**Agreeing**: *Aontaím leat* / *Ní aontaím leat*.", "**Linking**: *áfach* (usually after the first phrase), *ina theannta sin*, *dá bhrí sin*, *ar thaobh amháin … ar an taobh eile …*", "**Hedging**: *Déarfainn go …* (I would say that …)."],
    ex: [["Tuigim d’argóint; ní aontaím leat, áfach.", "I understand your argument; however, I don’t agree with you."], ["Ar thaobh amháin tá sé saor; ar an taobh eile tá sé mall.", "On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "however: ___", a: ["áfach", "afach"] }, { p: "argument: ___", a: ["argóint", "argoint"] }, { p: "to disagree: ___", a: ["easaontú", "easaontu"] }] },
  { n: 44, key: "science", title: "Eolaíocht: science", gtitle: "Science and research", goal: SCI, can: ["Say Dhearbhaigh na torthaí an teoiric", "Talk about taighde"],
    words: [["eolaíocht", "science"], ["taighde", "research"], ["turgnamh", "experiment"], ["teoiric", "theory"], ["toradh", "result (pl. torthaí)"], ["eolaí", "scientist"]],
    sum: "Dhearbhaigh na torthaí an teoiric (the results confirmed the theory); taighde (research).",
    body: ["**Past**: lenition: *dearbhaigh → dhearbhaigh*.", "**Autonomous past** for “was done”: *Rinneadh an taighde* (the research was done).", "**Plural**: *toradh → torthaí* (results; also fruit)."],
    ex: [["Dhearbhaigh torthaí an turgnaimh an teoiric.", "The results of the experiment confirmed the theory."], ["Rinne grúpa eolaithe an taighde.", "A group of scientists did the research."]],
    drills: [{ p: "research: ___", a: ["taighde"] }, { p: "science: ___", a: ["eolaíocht", "eolaiocht"] }, { p: "experiment: ___", a: ["turgnamh"] }] },
]);

const sw = topics("sw", [
  { n: 43, key: "debate", title: "Mjadala: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say Sikubaliani nawe, kwa sababu …", "Link ideas with hata hivyo, zaidi ya hayo, kwa hiyo"],
    words: [["hoja", "argument; point"], ["kukubali", "to agree; to accept", "v"], ["kupinga", "to oppose; to disagree", "v"], ["zaidi ya hayo", "moreover", "adv"]],
    sum: "Sikubaliani nawe, kwa sababu … (I don’t agree with you, because …); hata hivyo (however), zaidi ya hayo (moreover), kwa hiyo (therefore).",
    body: ["**Agreeing**: *Nakubaliana nawe* / *Sikubaliani nawe* (reciprocal *-an-*).", "**Linking**: *hata hivyo*, *zaidi ya hayo*, *kwa hiyo*, *kwa upande mmoja … kwa upande mwingine …*", "**Hedging**: *Ningesema kwamba …* (I would say that …)."],
    ex: [["Naelewa hoja yako, hata hivyo sikubaliani nawe.", "I understand your point; however, I don’t agree with you."], ["Kwa upande mmoja ni rahisi, kwa upande mwingine ni polepole.", "On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "however: hata ___", a: ["hivyo"] }, { p: "argument, point: ___", a: ["hoja"] }, { p: "to oppose: ___", a: ["kupinga"] }] },
  { n: 44, key: "science", title: "Sayansi: science", gtitle: "Science and research", goal: SCI, can: ["Say Matokeo yalithibitisha nadharia", "Talk about utafiti"],
    words: [["sayansi", "science"], ["utafiti", "research"], ["jaribio", "experiment"], ["nadharia", "theory"], ["matokeo", "results"], ["mwanasayansi", "scientist"]],
    sum: "Matokeo yalithibitisha nadharia (the results confirmed the theory); utafiti (research); mwanasayansi (scientist).",
    body: ["**Agreement**: *matokeo* is ma- class: *Matokeo yalithibitisha*.", "**Passive -w-**: *Utafiti ulifanywa* (the research was done).", "**Word building**: *mwana* (child, member) + *sayansi* = *mwanasayansi*."],
    ex: [["Matokeo ya jaribio yalithibitisha nadharia.", "The results of the experiment confirmed the theory."], ["Utafiti ulifanywa na kikundi cha wanasayansi.", "The research was done by a group of scientists."]],
    drills: [{ p: "research: ___", a: ["utafiti"] }, { p: "theory: ___", a: ["nadharia"] }, { p: "results: ___", a: ["matokeo"] }] },
]);

export const EXT_TOPICS_79 = { ca, cy, ga, sw };
