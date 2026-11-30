// B2 history and economy units for Catalan, Welsh, Irish and Swahili.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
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

const HIS = "Talk about centuries, wars, peace and change.";
const ECO = "Talk about prices, jobs and taxes.";

const ca = topics("ca", [
  { n: 44, key: "history", cat: "academic", title: "La història: history", gtitle: "History", goal: HIS, can: ["Say al segle XIX", "Say Després de la guerra va venir la pau"],
    words: [["història", "history; story"], ["segle", "century"], ["guerra", "war"], ["pau", "peace"], ["revolució", "revolution"]],
    sum: "al segle XIX (in the nineteenth century); Després de la guerra va venir la pau (after the war came peace).",
    body: ["**Centuries** use Roman numerals: *el segle XIX* (dinou).", "**Past narrative**: *va venir* (came), *van lluitar* (they fought).", "**11 September** (*la Diada*), Catalonia’s national day, recalls the fall of Barcelona in 1714."],
    ex: [["Al segle XIX la ciutat va créixer molt.", "In the nineteenth century the city grew a lot."], ["Després de la guerra va venir un llarg període de pau.", "After the war came a long period of peace."]],
    drills: [{ p: "century: ___", a: ["segle"] }, { p: "war: ___", a: ["guerra"] }, { p: "peace: ___", a: ["pau"] }] },
  { n: 45, key: "economy", cat: "work", title: "L’economia: the economy", gtitle: "The economy", goal: ECO, can: ["Say Els preus pugen", "Say L’atur ha baixat"],
    words: [["economia", "economy"], ["inflació", "inflation"], ["atur", "unemployment"], ["impostos", "taxes"]],
    sum: "Els preus pugen (prices are rising); L’atur ha baixat (unemployment has fallen); impostos (taxes).",
    body: ["**Rising and falling**: *pujar* (go up), *baixar* (go down).", "**Unemployed**: *a l’atur* (on the dole), *aturat* (an unemployed person).", "**Per cent**: *un dos per cent*."],
    ex: [["Per culpa de la inflació, els preus pugen.", "Because of inflation, prices are rising."], ["L’any passat l’atur va baixar un dos per cent.", "Last year unemployment fell by two per cent."]],
    drills: [{ p: "unemployment: ___", a: ["atur"] }, { p: "taxes: ___", a: ["impostos"] }, { p: "inflation: ___", a: ["inflació", "inflacio"] }] },
]);

const cy = topics("cy", [
  { n: 45, key: "history", cat: "academic", title: "Hanes: history", gtitle: "History", goal: HIS, can: ["Say yn y 19eg ganrif", "Say Ar ôl y rhyfel daeth heddwch"],
    words: [["hanes", "history; story"], ["canrif", "century"], ["rhyfel", "war"], ["heddwch", "peace"], ["chwyldro", "revolution"]],
    sum: "yn y 19eg ganrif (in the nineteenth century); Ar ôl y rhyfel daeth heddwch (after the war came peace).",
    body: ["**Century** is feminine, so it mutates after *y*: *canrif → y ganrif*.", "**Came**: *daeth* (past of *dod*).", "**The Welsh-language Act** of 1993 and the Measure of 2011 gave Welsh official status."],
    ex: [["Tyfodd y dref yn gyflym yn y 19eg ganrif.", "The town grew quickly in the nineteenth century."], ["Ar ôl y rhyfel daeth cyfnod hir o heddwch.", "After the war came a long period of peace."]],
    drills: [{ p: "century: ___", a: ["canrif"] }, { p: "war: ___", a: ["rhyfel"] }, { p: "peace: ___", a: ["heddwch"] }] },
  { n: 46, key: "economy", cat: "work", title: "Yr economi: the economy", gtitle: "The economy", goal: ECO, can: ["Say Mae prisiau’n codi", "Say Mae diweithdra wedi gostwng"],
    words: [["economi", "economy"], ["chwyddiant", "inflation"], ["diweithdra", "unemployment"], ["trethi", "taxes"]],
    sum: "Mae prisiau’n codi (prices are rising); Mae diweithdra wedi gostwng (unemployment has fallen); trethi (taxes).",
    body: ["**Rising and falling**: *codi* (rise), *gostwng* (fall).", "**Word building**: *di-* (without) + *gwaith* (work) → *diweithdra* (unemployment).", "**Per cent**: *dau y cant* (two per cent)."],
    ex: [["Oherwydd chwyddiant, mae prisiau’n codi.", "Because of inflation, prices are rising."], ["Llynedd gostyngodd diweithdra dau y cant.", "Last year unemployment fell by two per cent."]],
    drills: [{ p: "unemployment: ___", a: ["diweithdra"] }, { p: "inflation: ___", a: ["chwyddiant"] }, { p: "taxes: ___", a: ["trethi"] }] },
]);

const ga = topics("ga", [
  { n: 45, key: "history", cat: "academic", title: "Stair: history", gtitle: "History", goal: HIS, can: ["Say san 19ú haois", "Say Tar éis an chogaidh tháinig síocháin"],
    words: [["stair", "history"], ["aois", "age; century"], ["cogadh", "war"], ["síocháin", "peace"], ["réabhlóid", "revolution"]],
    sum: "san 19ú haois (in the nineteenth century); Tar éis an chogaidh tháinig síocháin (after the war came peace).",
    body: ["**Century**: *aois* (age): *an 19ú haois* (*h* before a vowel after an ordinal).", "**After**: *tar éis* + genitive: *tar éis an chogaidh*.", "**1916**: the Easter Rising (*Éirí Amach na Cásca*) is a turning point in modern Irish history."],
    ex: [["D’fhás an baile go tapa san 19ú haois.", "The town grew quickly in the nineteenth century."], ["Tar éis an chogaidh tháinig tréimhse fhada síochána.", "After the war came a long period of peace."]],
    drills: [{ p: "history: ___", a: ["stair"] }, { p: "war: ___", a: ["cogadh"] }, { p: "peace: ___", a: ["síocháin", "siochain"] }] },
  { n: 46, key: "economy", cat: "work", title: "An geilleagar: the economy", gtitle: "The economy", goal: ECO, can: ["Say Tá na praghsanna ag ardú", "Say Tá an dífhostaíocht tar éis titim"],
    words: [["geilleagar", "economy"], ["boilsciú", "inflation"], ["dífhostaíocht", "unemployment"], ["cánacha", "taxes"]],
    sum: "Tá na praghsanna ag ardú (prices are rising); Tá an dífhostaíocht tar éis titim (unemployment has fallen); cánacha (taxes).",
    body: ["**Rising and falling**: *ag ardú* (rising), *ag titim* (falling).", "**Perfect**: *tar éis* + verbal noun: *tar éis titim* (has fallen).", "**Per cent**: *dhá faoin gcéad*."],
    ex: [["De bharr boilscithe tá na praghsanna ag ardú.", "Because of inflation, prices are rising."], ["Thit an dífhostaíocht dhá faoin gcéad anuraidh.", "Unemployment fell by two per cent last year."]],
    drills: [{ p: "economy: ___", a: ["geilleagar"] }, { p: "unemployment: ___", a: ["dífhostaíocht", "difhostaiocht"] }, { p: "taxes: ___", a: ["cánacha", "canacha"] }] },
]);

const sw = topics("sw", [
  { n: 45, key: "history", cat: "academic", title: "Historia: history", gtitle: "History", goal: HIS, can: ["Say katika karne ya kumi na tisa", "Say Baada ya vita, amani ilirudi"],
    words: [["historia", "history"], ["karne", "century"], ["vita", "war"], ["amani", "peace"], ["mapinduzi", "revolution"]],
    sum: "katika karne ya kumi na tisa (in the nineteenth century); Baada ya vita, amani ilirudi (after the war, peace returned).",
    body: ["**Ordinals**: *ya* + number: *karne ya kumi na tisa*.", "**Past -li-**: *amani ilirudi* (peace returned).", "**Dates**: the Zanzibar Revolution (*Mapinduzi*) of 1964 and Tanganyika’s independence in 1961."],
    ex: [["Katika karne ya kumi na tisa mji ulikua haraka.", "In the nineteenth century the town grew quickly."], ["Baada ya vita, amani ilirudi kwa muda mrefu.", "After the war, peace returned for a long time."]],
    drills: [{ p: "century: ___", a: ["karne"] }, { p: "war: ___", a: ["vita"] }, { p: "peace: ___", a: ["amani"] }] },
  { n: 46, key: "economy", cat: "work", title: "Uchumi: the economy", gtitle: "The economy", goal: ECO, can: ["Say Bei zinapanda", "Say Ukosefu wa ajira umepungua"],
    words: [["uchumi", "economy"], ["mfumuko wa bei", "inflation"], ["ukosefu wa ajira", "unemployment"]],
    sum: "Bei zinapanda (prices are rising); Ukosefu wa ajira umepungua (unemployment has fallen); kodi (tax).",
    body: ["**Rising and falling**: *kupanda* (to rise), *kupungua* (to decrease).", "**Unemployment**: *ukosefu wa ajira* (“lack of employment”).", "**Per cent**: *asilimia mbili* (two per cent)."],
    ex: [["Kwa sababu ya mfumuko wa bei, bei zinapanda.", "Because of inflation, prices are rising."], ["Mwaka jana ukosefu wa ajira ulipungua kwa asilimia mbili.", "Last year unemployment fell by two per cent."]],
    drills: [{ p: "economy: ___", a: ["uchumi"] }, { p: "tax: ___", a: ["kodi"] }, { p: "per cent: ___", a: ["asilimia"] }] },
]);

export const EXT_TOPICS_81 = { ca, cy, ga, sw };
