// Four C1 units for Esperanto: philosophy, law and justice, medicine, linguistics.
// Words and constructions are standard; authored for LanguageForge (original examples); pending review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "C1", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", s.cat, s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "C1", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const eo = topics("eo", [
  { n: 48, key: "philosophy", cat: "academic", title: "Filozofio: philosophy", gtitle: "Philosophy and abstract ideas", goal: "Discuss abstract ideas such as freedom, duty and truth.", can: ["Use -ec- for abstract nouns", "Say Ĉu libereco havas limojn?"],
    words: [["filozofio", "philosophy"], ["libereco", "freedom"], ["vero", "truth"], ["moralo", "morality; ethics"], ["devo", "duty"], ["ekzisto", "existence"]],
    sum: "Ĉu libereco havas limojn? (does freedom have limits?); -ec- makes abstract nouns: libera → libereco (freedom), vera → vereco (truthfulness).",
    body: ["**-ec-** turns a quality into a noun: *libera → libereco*, *bela → beleco* (beauty).", "**-ism-** names a doctrine: *homaranismo* (Zamenhof’s humanist idea).", "**Hypotheticals**: *Se ĉiuj estus liberaj, ĉu ili estus feliĉaj?* (if everyone were free, would they be happy?)."],
    ex: [["Ĉu libereco havas limojn?", "Does freedom have limits?"], ["Se ĉiuj dirus la veron, la mondo estus alia.", "If everyone told the truth, the world would be different."]],
    drills: [{ p: "freedom: ___", a: ["libereco"] }, { p: "truth: ___", a: ["vero"] }, { p: "duty: ___", a: ["devo"] }] },
  { n: 49, key: "law", cat: "politics", title: "Juro kaj justeco: law and justice", gtitle: "Law and justice", goal: "Talk about courts, judges and verdicts.", can: ["Say La tribunalo deklaris lin senkulpa", "Use -ist- and -ej- in legal words"],
    words: [["tribunalo", "court of law"], ["juĝisto", "judge"], ["advokato", "lawyer"], ["kulpa", "guilty", "adj"], ["senkulpa", "innocent", "adj"], ["justeco", "justice"]],
    sum: "La tribunalo deklaris lin senkulpa (the court declared him innocent); juĝi (to judge) → juĝisto (judge); sen + kulpo → senkulpa (innocent).",
    body: ["**Object predicate**: *deklari iun senkulpa* (no *-n* on the adjective describing the result).", "**Word building**: *juĝi → juĝisto*, *juĝejo* (law court); *sen-* (without): *senkulpa*.", "**Abstract -ec-**: *justa → justeco* (justice)."],
    ex: [["Post longa proceso la tribunalo deklaris lin senkulpa.", "After a long trial the court declared him innocent."], ["La advokato petis, ke la juĝisto aŭskultu novan atestanton.", "The lawyer asked the judge to hear a new witness."]],
    drills: [{ p: "judge: ___", a: ["juĝisto", "jugxisto", "jugisto"] }, { p: "innocent: ___", a: ["senkulpa"] }, { p: "lawyer: ___", a: ["advokato"] }] },
  { n: 50, key: "medicine", cat: "health", title: "Medicino: medicine", gtitle: "Medicine and treatment", goal: "Talk about diagnosis, treatment and vaccines.", can: ["Say La kuracisto faris diagnozon", "Say Oni devas operacii"],
    words: [["medicino", "medicine (the science)"], ["diagnozo", "diagnosis"], ["operacio", "operation; surgery"], ["vakcino", "vaccine"], ["simptomo", "symptom"], ["resaniĝi", "to recover", "v"]],
    sum: "La kuracisto faris diagnozon (the doctor made a diagnosis); Oni devas operacii (an operation is needed); re + san + iĝ → resaniĝi (to recover).",
    body: ["**oni** (one, people) for general statements: *Oni devas operacii*.", "**Word building**: *re-* (again) + *sana* + *-iĝ-* = *resaniĝi* (become healthy again).", "**Medicine vs medicament**: *medicino* is the science; a medicine you take is *medikamento* or *kuracilo*."],
    ex: [["La kuracisto faris diagnozon post kelkaj testoj.", "The doctor made a diagnosis after some tests."], ["Post la operacio ŝi rapide resaniĝis.", "After the operation she recovered quickly."]],
    drills: [{ p: "diagnosis: ___", a: ["diagnozo"] }, { p: "vaccine: ___", a: ["vakcino"] }, { p: "to recover: ___", a: ["resaniĝi", "resanigxi", "resanigi"] }] },
  { n: 51, key: "linguistics", cat: "academic", title: "Lingvistiko: linguistics", gtitle: "Talking about language", goal: "Discuss grammar, word building and pronunciation.", can: ["Name prefikso, sufikso, radiko", "Explain how a word is built"],
    words: [["lingvistiko", "linguistics"], ["radiko", "root"], ["prefikso", "prefix"], ["sufikso", "suffix"], ["prononco", "pronunciation"], ["vortfarado", "word formation"]],
    sum: "radiko + sufikso: lern- + -ej- + -o = lernejo; vortfarado (word formation) lets one root give many words.",
    body: ["**Roots and affixes**: *mal-san-ul-ej-o* = opposite + healthy + person + place + noun = hospital.", "**Fixed stress** on the second-to-last syllable: *pro-NON-co*.", "**The Fundamento** (1905) fixes the core grammar; new words grow through use."],
    ex: [["La vorto malsanulejo havas unu radikon kaj tri afiksojn.", "The word malsanulejo has one root and three affixes."], ["En Esperanto la akcento ĉiam falas sur la antaŭlasta silabo.", "In Esperanto the stress always falls on the second-to-last syllable."]],
    drills: [{ p: "root: ___", a: ["radiko"] }, { p: "suffix: ___", a: ["sufikso"] }, { p: "pronunciation: ___", a: ["prononco"] }] },
]);

export const EXT_TOPICS_83 = { eo };
