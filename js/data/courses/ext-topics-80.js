// B2 debate and science units for Zulu, Haitian Creole, Scottish Gaelic and Yiddish.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", "academic", s.n, tr ? { tr } : {})));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const DEB = "Agree, disagree and link arguments.";
const SCI = "Describe experiments, theories and results.";

const zu = topics("zu", [
  { n: 43, key: "debate", title: "Impikiswano: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say Angivumelani nawe, ngoba …", "Link ideas with nokho, ngaphezu kwalokho"],
    words: [["impikiswano", "argument; debate"], ["ukuvumelana", "to agree (with each other)", "v"], ["ukuphikisa", "to oppose; to disagree", "v"], ["nokho", "however", "adv"]],
    sum: "Angivumelani nawe, ngoba … (I don’t agree with you, because …); nokho (however), ngaphezu kwalokho (moreover).",
    body: ["**Agreeing**: *Ngiyavumelana nawe* / *Angivumelani nawe* (negative *a-* … *-i*).", "**Linking**: *nokho*, *ngaphezu kwalokho*, *ngakolunye uhlangothi … ngakolunye …*", "**Because**: *ngoba*."],
    ex: [["Ngiyayizwa impikiswano yakho, nokho angivumelani nawe.", "I hear your argument; however, I don’t agree with you."], ["Ngakolunye uhlangothi kushibhile, ngakolunye kuhamba kancane.", "On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "however: ___", a: ["nokho"] }, { p: "argument, debate: ___", a: ["impikiswano"] }, { p: "because: ___", a: ["ngoba"] }] },
  { n: 44, key: "science", title: "Isayensi: science", gtitle: "Science and research", goal: SCI, can: ["Say Imiphumela iqinisekise ithiyori", "Talk about ucwaningo"],
    words: [["isayensi", "science"], ["ucwaningo", "research"], ["uvivinyo", "test; experiment"], ["ithiyori", "theory"], ["imiphumela", "results"], ["usosayensi", "scientist"]],
    sum: "Imiphumela iqinisekise ithiyori (the results confirmed the theory); ucwaningo (research); usosayensi (scientist).",
    body: ["**Agreement**: *imiphumela* is class 4, so the verb starts with *i-*: *iqinisekise*.", "**Passive -w-**: *Ucwaningo lwenziwa* (the research was done).", "**so- + noun** names an expert: *usosayensi*."],
    ex: [["Imiphumela yovivinyo iqinisekise ithiyori.", "The results of the experiment confirmed the theory."], ["Ucwaningo lwenziwa yiqembu labososayensi.", "The research was done by a group of scientists."]],
    drills: [{ p: "research: ___", a: ["ucwaningo"] }, { p: "results: ___", a: ["imiphumela"] }, { p: "science: ___", a: ["isayensi"] }] },
]);

const ht = topics("ht", [
  { n: 44, key: "debate", title: "Diskisyon: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say Mwen pa dakò ak ou, paske …", "Link ideas with sepandan, anplis, kidonk"],
    words: [["agiman", "argument"], ["dakò", "in agreement; OK", "adj"]],
    sum: "Mwen pa dakò ak ou, paske … (I don’t agree with you, because …); sepandan (however), anplis (moreover), kidonk (therefore).",
    body: ["**Agreeing**: *Mwen dakò ak ou* / *Mwen pa dakò ak ou*.", "**Linking**: *sepandan*, *anplis*, *kidonk*, *yon bò … yon lòt bò …*", "**Hedging**: *Mwen ta di ke …* (I would say that …)."],
    ex: [["Mwen konprann agiman ou, sepandan mwen pa dakò.", "I understand your argument; however, I don’t agree."], ["Yon bò li bon mache, yon lòt bò li lan.", "On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "however: ___", a: ["sepandan"] }, { p: "argument: ___", a: ["agiman"] }, { p: "therefore: ___", a: ["kidonk"] }] },
  { n: 45, key: "science", title: "Syans: science", gtitle: "Science and research", goal: SCI, can: ["Say Rezilta yo konfime teyori a", "Talk about rechèch"],
    words: [["syans", "science"], ["rechèch", "research"], ["eksperyans", "experiment; experience"], ["teyori", "theory"], ["rezilta", "result"], ["syantis", "scientist"]],
    sum: "Rezilta yo konfime teyori a (the results confirmed the theory); rechèch (research); syantis (scientist).",
    body: ["**Plural**: *yo* after the noun: *rezilta yo* (the results).", "**Was done**: *yo te fè rechèch la* (they did the research), Haitian prefers an active subject.", "**eksperyans** means both experiment and experience."],
    ex: [["Rezilta eksperyans lan konfime teyori a.", "The results of the experiment confirmed the theory."], ["Yon gwoup syantis te fè rechèch la.", "A group of scientists did the research."]],
    drills: [{ p: "research: ___", a: ["rechèch", "recherch", "rechech"] }, { p: "theory: ___", a: ["teyori"] }, { p: "scientist: ___", a: ["syantis"] }] },
]);

const gd = topics("gd", [
  { n: 37, key: "debate", title: "Deasbad: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say Chan eil mi ag aontachadh, oir …", "Link ideas with ge-tà, a bharrachd air sin"],
    words: [["argamaid", "argument"], ["aontaich", "to agree", "v"], ["ge-tà", "however", "adv"]],
    sum: "Chan eil mi ag aontachadh, oir … (I don’t agree, because …); ge-tà (however), a bharrachd air sin (moreover).",
    body: ["**Agreeing**: *Tha mi ag aontachadh* / *Chan eil mi ag aontachadh*.", "**Linking**: *ge-tà* (usually after the first phrase), *a bharrachd air sin*, *air an dàrna làimh … air an làimh eile …*", "**Because**: *oir* or *a chionn ’s gu bheil*."],
    ex: [["Tha mi a’ tuigsinn d’ argamaid; chan eil mi ag aontachadh, ge-tà.", "I understand your argument; however, I don’t agree."], ["Air an dàrna làimh tha e saor; air an làimh eile tha e slaodach.", "On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "however: ___", a: ["ge-tà", "ge-ta"] }, { p: "argument: ___", a: ["argamaid"] }, { p: "to agree: ___", a: ["aontaich"] }] },
  { n: 38, key: "science", title: "Saidheans: science", gtitle: "Science and research", goal: SCI, can: ["Say Dhearbh na toraidhean an teòiridh", "Talk about rannsachadh"],
    words: [["saidheans", "science"], ["rannsachadh", "research"], ["teòiridh", "theory"], ["toradh", "result (pl. toraidhean)"], ["neach-saidheans", "scientist"]],
    sum: "Dhearbh na toraidhean an teòiridh (the results confirmed the theory); rannsachadh (research).",
    body: ["**Past**: lenition: *dearbh → dhearbh* (confirmed).", "**Impersonal past**: *Rinneadh an rannsachadh* (the research was done).", "**deuchainn** covers test, exam and experiment."],
    ex: [["Dhearbh toraidhean na deuchainn an teòiridh.", "The results of the experiment confirmed the theory."], ["Rinneadh an rannsachadh le buidheann luchd-saidheans.", "The research was done by a group of scientists."]],
    drills: [{ p: "research: ___", a: ["rannsachadh"] }, { p: "theory: ___", a: ["teòiridh", "teoiridh"] }, { p: "science: ___", a: ["saidheans"] }] },
]);

const yi = topics("yi", [
  { n: 40, key: "debate", title: "וויכּוח: arguing a point", gtitle: "Debate and argument", goal: DEB, can: ["Say איך בין נישט מסכּים, ווײַל …", "Link ideas with פֿונדעסטוועגן"],
    words: [["אַרגומענט", "argument", "n", "argument"], ["מסכּים זײַן", "to agree", "v", "maskim zayn"], ["פֿונדעסטוועגן", "nevertheless; however", "adv", "fundestvegn"], ["וויכּוח", "debate; dispute", "n", "vikuekh"]],
    sum: "איך בין נישט מסכּים, ווײַל … (ikh bin nisht maskim, vayl: I don’t agree, because …); פֿונדעסטוועגן (fundestvegn: nevertheless).",
    body: ["**Agreeing**: *איך בין מסכּים* (ikh bin maskim) / *איך בין נישט מסכּים*; *maskim* is a Hebrew-origin word.", "**Linking**: *פֿונדעסטוועגן* (nevertheless), *אַחוץ דעם* (besides), *פֿון איין זײַט … פֿון דער אַנדערער זײַט …*", "**Because**: *ווײַל* (vayl) sends the verb second: *ווײַל עס איז טײַער*."],
    ex: [["איך פֿאַרשטיי דײַן אַרגומענט, פֿונדעסטוועגן בין איך נישט מסכּים.", "ikh farshtey dayn argument, fundestvegn bin ikh nisht maskim. — I understand your argument; nevertheless, I don’t agree."], ["פֿון איין זײַט איז עס ביליק, פֿון דער אַנדערער זײַט איז עס פּאַמעלעך.", "fun eyn zayt iz es bilik, fun der anderer zayt iz es pamelekh. — On the one hand it’s cheap; on the other it’s slow."]],
    drills: [{ p: "argument: ___", a: ["אַרגומענט", "argument"] }, { p: "nevertheless: ___", a: ["פֿונדעסטוועגן", "fundestvegn"] }] },
  { n: 41, key: "science", title: "וויסנשאַפֿט: science", gtitle: "Science and research", goal: SCI, can: ["Say די רעזולטאַטן האָבן באַשטעטיקט די טעאָריע", "Talk about פֿאָרשונג"],
    words: [["וויסנשאַפֿט", "science", "n", "visnshaft"], ["פֿאָרשונג", "research", "n", "forshung"], ["עקספּערימענט", "experiment", "n", "eksperiment"], ["טעאָריע", "theory", "n", "teorye"], ["רעזולטאַט", "result", "n", "rezultat"], ["וויסנשאַפֿטלער", "scientist", "n", "visnshaftler"]],
    sum: "די רעזולטאַטן האָבן באַשטעטיקט די טעאָריע (di rezultatn hobn bashtetikt di teorye: the results confirmed the theory); פֿאָרשונג (forshung: research).",
    body: ["**Past** of *באַ-* verbs: no *גע-*: *באַשטעטיקט* (confirmed).", "**Passive**: *ווערן* + participle: *די פֿאָרשונג איז געמאַכט געוואָרן* (the research was done).", "**YIVO**: the Yiddish Scientific Institute, founded in Vilna in 1925, now in New York."],
    ex: [["די רעזולטאַטן האָבן באַשטעטיקט די טעאָריע.", "di rezultatn hobn bashtetikt di teorye. — The results confirmed the theory."], ["די פֿאָרשונג איז געמאַכט געוואָרן פֿון אַ גרופּע וויסנשאַפֿטלער.", "di forshung iz gemakht gevorn fun a grupe visnshaftler. — The research was done by a group of scientists."]],
    drills: [{ p: "science: ___", a: ["וויסנשאַפֿט", "visnshaft"] }, { p: "research: ___", a: ["פֿאָרשונג", "forshung"] }, { p: "theory: ___", a: ["טעאָריע", "teorye"] }] },
]);

export const EXT_TOPICS_80 = { zu, ht, gd, yi };
