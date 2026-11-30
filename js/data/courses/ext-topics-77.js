// B1 politics and arts units for Hawaiian.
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

const haw = topics("haw", [
  { n: 37, key: "politics", cat: "politics", title: "Kālaiʻāina: politics", gtitle: "Politics and elections", goal: "Talk about elections, government and laws.", can: ["Say E koho pāloka ana au", "Say He kānāwai hou kēia"],
    words: [["kālaiʻāina", "politics"], ["koho pāloka", "to vote; election", "v"], ["kānāwai", "law"]],
    sum: "E koho pāloka ana au (I will vote); He kānāwai hou kēia (this is a new law); ke aupuni (the government).",
    body: ["**Future**: *E* + verb + *ana*: *E koho pāloka ana au*.", "**This is …**: *He* + noun + *kēia*: *He kānāwai hou kēia*.", "**History**: the Kingdom of Hawaiʻi was overthrown in 1893; Hawaiian became an official language of the State again in 1978."],
    ex: [["E koho pāloka ana au i kēlā mahina aku.", "I will vote next month."], ["He kānāwai hou kēia no nā kula.", "This is a new law for schools."]],
    drills: [{ p: "politics: ___", a: ["kālaiʻāina", "kalaiaina"] }, { p: "government: ___", a: ["aupuni"] }, { p: "law: ___", a: ["kānāwai", "kanawai"] }] },
  { n: 38, key: "arts", cat: "culture", title: "Nā ʻoihana noʻeau: arts and culture", gtitle: "Arts and culture", goal: "Talk about museums, concerts, songs and writing.", can: ["Say Ua kipa mākou i ka hale hōʻikeʻike", "Say Nani loa ka ʻaha mele!"],
    words: [["hale hōʻikeʻike", "museum"], ["ʻaha mele", "concert"], ["mea kākau", "writer"], ["kipa", "to visit", "v"]],
    sum: "Ua kipa mākou i ka hale hōʻikeʻike (we visited the museum); Nani loa ka ʻaha mele! (the concert was very beautiful!).",
    body: ["**Past**: *Ua* + verb: *Ua kipa mākou*.", "**Very**: adjective + *loa*: *nani loa*.", "**Songs** (*mele*) and *hula* carry history and genealogy; the Merrie Monarch Festival in Hilo is the best-known hula competition."],
    ex: [["Ua kipa mākou i ka hale hōʻikeʻike i nehinei.", "We visited the museum yesterday."], ["Nani loa ka ʻaha mele!", "The concert was very beautiful!"]],
    drills: [{ p: "museum: hale ___", a: ["hōʻikeʻike", "hoikeike"] }, { p: "concert: ʻaha ___", a: ["mele"] }, { p: "to visit: ___", a: ["kipa"] }] },
]);

export const EXT_TOPICS_77 = { haw };
