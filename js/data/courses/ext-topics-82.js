// B2 history and economy units for Zulu, Haitian Creole, Scottish Gaelic and Yiddish.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", s.cat, s.n, tr ? { tr } : {})));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const HIS = "Talk about centuries, wars, peace and change.";
const ECO = "Talk about prices, jobs and taxes.";

const zu = topics("zu", [
  { n: 45, key: "history", cat: "academic", title: "Umlando: history", gtitle: "History", goal: HIS, can: ["Say ngekhulu le-19", "Say Ngemva kwempi kwafika ukuthula"],
    words: [["umlando", "history"], ["ikhulu leminyaka", "century"], ["impi", "war; army"], ["ukuthula", "peace; quiet"]],
    sum: "ngekhulu le-19 (in the 19th century); Ngemva kwempi kwafika ukuthula (after the war came peace).",
    body: ["**Century**: *ikhulu leminyaka* (“a hundred of years”); *ngekhulu le-19*.", "**Remote past**: *-a-* … *-a*: *kwafika* (there came).", "**1879**: the Battle of Isandlwana, a Zulu victory in the Anglo-Zulu War."],
    ex: [["Idolobha lakhula kakhulu ngekhulu le-19.", "The town grew a lot in the 19th century."], ["Ngemva kwempi kwafika ukuthula.", "After the war came peace."]],
    drills: [{ p: "history: ___", a: ["umlando"] }, { p: "war: ___", a: ["impi"] }, { p: "peace: ___", a: ["ukuthula"] }] },
  { n: 46, key: "economy", cat: "work", title: "Umnotho: the economy", gtitle: "The economy", goal: ECO, can: ["Say Amanani ayenyuka", "Say Ukungasebenzi kwehlile"],
    words: [["umnotho", "economy"], ["amanani", "prices"], ["ukungasebenzi", "unemployment"], ["intela", "tax"]],
    sum: "Amanani ayenyuka (prices are rising); Ukungasebenzi kwehlile (unemployment has fallen); intela (tax).",
    body: ["**Rising and falling**: *ukwenyuka* (to rise), *ukwehla* (to fall).", "**Negative infinitive**: *uku-* + *nga-* + verb: *ukungasebenzi* (not working, unemployment).", "**Per cent**: *amaphesenti amabili* (two per cent)."],
    ex: [["Amanani ayenyuka nyanga zonke.", "Prices rise every month."], ["Ngonyaka odlule ukungasebenzi kwehle ngamaphesenti amabili.", "Last year unemployment fell by two per cent."]],
    drills: [{ p: "economy: ___", a: ["umnotho"] }, { p: "tax: ___", a: ["intela"] }, { p: "prices: ___", a: ["amanani"] }] },
]);

const ht = topics("ht", [
  { n: 46, key: "history", cat: "academic", title: "Istwa: history", gtitle: "History", goal: HIS, can: ["Say nan 19yèm syèk la", "Say Apre lagè a, lapè te tounen"],
    words: [["istwa", "history; story"], ["syèk", "century"], ["lagè", "war"], ["lapè", "peace"], ["revolisyon", "revolution"]],
    sum: "nan 19yèm syèk la (in the nineteenth century); Apre lagè a, lapè te tounen (after the war, peace returned).",
    body: ["**Ordinals**: *-yèm*: *19yèm syèk la*.", "**Past**: *te* + verb: *lapè te tounen*.", "**1804**: Haiti declared independence on 1 January 1804 after the Haitian Revolution."],
    ex: [["Ayiti vin endepandan an 1804.", "Haiti became independent in 1804."], ["Apre lagè a, lapè te tounen.", "After the war, peace returned."]],
    drills: [{ p: "century: ___", a: ["syèk", "syek"] }, { p: "war: ___", a: ["lagè", "lage"] }, { p: "peace: ___", a: ["lapè", "lape"] }] },
  { n: 47, key: "economy", cat: "work", title: "Ekonomi: the economy", gtitle: "The economy", goal: ECO, can: ["Say Pri yo ap monte", "Say Chomaj la desann"],
    words: [["ekonomi", "economy"], ["enflasyon", "inflation"], ["chomaj", "unemployment"], ["taks", "tax"]],
    sum: "Pri yo ap monte (prices are rising); Chomaj la desann (unemployment has fallen); taks (tax).",
    body: ["**Rising and falling**: *monte* (go up), *desann* (go down).", "**Ongoing**: *ap* + verb: *Pri yo ap monte*.", "**Per cent**: *de pousan* (two per cent)."],
    ex: [["Akoz enflasyon, pri yo ap monte.", "Because of inflation, prices are rising."], ["Ane pase chomaj la desann de pousan.", "Last year unemployment fell by two per cent."]],
    drills: [{ p: "economy: ___", a: ["ekonomi"] }, { p: "unemployment: ___", a: ["chomaj"] }, { p: "inflation: ___", a: ["enflasyon"] }] },
]);

const gd = topics("gd", [
  { n: 39, key: "history", cat: "academic", title: "Eachdraidh: history", gtitle: "History", goal: HIS, can: ["Say anns an 19mh linn", "Say An dèidh a’ chogaidh thàinig sìth"],
    words: [["eachdraidh", "history"], ["linn", "century; age"], ["cogadh", "war"], ["sìth", "peace"]],
    sum: "anns an 19mh linn (in the nineteenth century); An dèidh a’ chogaidh thàinig sìth (after the war came peace).",
    body: ["**Century**: *linn*: *anns an 19mh linn*.", "**After**: *an dèidh* + genitive: *an dèidh a’ chogaidh*.", "**History**: the Battle of Culloden (1746) and the Highland Clearances shaped where Gaelic is spoken today."],
    ex: [["Dh’fhàs am baile gu luath anns an 19mh linn.", "The town grew quickly in the nineteenth century."], ["An dèidh a’ chogaidh thàinig sìth.", "After the war came peace."]],
    drills: [{ p: "history: ___", a: ["eachdraidh"] }, { p: "war: ___", a: ["cogadh"] }, { p: "peace: ___", a: ["sìth", "sith"] }] },
  { n: 40, key: "economy", cat: "work", title: "An eaconamaidh: the economy", gtitle: "The economy", goal: ECO, can: ["Say Tha prìsean a’ dol suas", "Say Tha cion-cosnaidh air tuiteam"],
    words: [["eaconamaidh", "economy"], ["atmhorachd", "inflation"], ["cion-cosnaidh", "unemployment"], ["cìsean", "taxes"]],
    sum: "Tha prìsean a’ dol suas (prices are going up); Tha cion-cosnaidh air tuiteam (unemployment has fallen); cìsean (taxes).",
    body: ["**Going up and down**: *a’ dol suas*, *a’ dol sìos*.", "**Perfect**: *air* + verbal noun: *air tuiteam* (has fallen).", "**Word building**: *cion* (lack) + *cosnaidh* (of earning) = unemployment."],
    ex: [["Air sgàth atmhorachd, tha prìsean a’ dol suas.", "Because of inflation, prices are going up."], ["Tha cion-cosnaidh air tuiteam am bliadhna.", "Unemployment has fallen this year."]],
    drills: [{ p: "economy: ___", a: ["eaconamaidh"] }, { p: "unemployment: ___", a: ["cion-cosnaidh"] }, { p: "taxes: ___", a: ["cìsean", "cisean"] }] },
]);

const yi = topics("yi", [
  { n: 42, key: "history", cat: "academic", title: "געשיכטע: history", gtitle: "History", goal: HIS, can: ["Say אין 19טן יאָרהונדערט", "Say נאָך דער מלחמה איז געקומען שלום"],
    words: [["געשיכטע", "history; story", "n", "geshikhte"], ["יאָרהונדערט", "century", "n", "yorhundert"], ["מלחמה", "war", "n", "milkhome"], ["רעוואָלוציע", "revolution", "n", "revolutsye"]],
    sum: "אין 19טן יאָרהונדערט (in 19tn yorhundert: in the nineteenth century); נאָך דער מלחמה איז געקומען שלום (after the war came peace).",
    body: ["**Hebrew-origin words**: *מלחמה* (milkhome, war), *שלום* (sholem, peace).", "**Past with זײַן**: verbs of motion take *זײַן*: *איז געקומען* (came).", "**History**: before 1939 about eleven million people spoke Yiddish; roughly half of them were murdered in the Holocaust."],
    ex: [["די שטאָט איז שטאַרק געוואַקסן אין 19טן יאָרהונדערט.", "di shtot iz shtark gevaksn in 19tn yorhundert. — The town grew a lot in the nineteenth century."], ["נאָך דער מלחמה איז געקומען שלום.", "nokh der milkhome iz gekumen sholem. — After the war came peace."]],
    drills: [{ p: "history: ___", a: ["געשיכטע", "geshikhte"] }, { p: "war: ___", a: ["מלחמה", "milkhome"] }, { p: "century: ___", a: ["יאָרהונדערט", "yorhundert"] }] },
  { n: 43, key: "economy", cat: "work", title: "עקאָנאָמיע: the economy", gtitle: "The economy", goal: ECO, can: ["Say די פּרײַזן גייען אַרויף", "Say די אַרבעטלאָזיקייט איז געפֿאַלן"],
    words: [["עקאָנאָמיע", "economy", "n", "ekonomye"], ["אינפֿלאַציע", "inflation", "n", "inflatsye"], ["אַרבעטלאָזיקייט", "unemployment", "n", "arbetlozikeyt"], ["שטײַערן", "taxes", "n", "shtayern"]],
    sum: "די פּרײַזן גייען אַרויף (di prayzn geyen aroyf: prices are going up); די אַרבעטלאָזיקייט איז געפֿאַלן (unemployment has fallen).",
    body: ["**Up and down**: *אַרויף* (aroyf), *אַראָפּ* (arop).", "**Word building**: *אַרבעט* + *-לאָז* (without) + *-יקייט* (-ness) = *אַרבעטלאָזיקייט*.", "**Per cent**: *צוויי פּראָצענט* (tsvey protsent)."],
    ex: [["צוליב דער אינפֿלאַציע גייען די פּרײַזן אַרויף.", "tsulib der inflatsye geyen di prayzn aroyf. — Because of inflation, prices are going up."], ["די אַרבעטלאָזיקייט איז געפֿאַלן מיט צוויי פּראָצענט.", "di arbetlozikeyt iz gefaln mit tsvey protsent. — Unemployment has fallen by two per cent."]],
    drills: [{ p: "economy: ___", a: ["עקאָנאָמיע", "ekonomye"] }, { p: "unemployment: ___", a: ["אַרבעטלאָזיקייט", "arbetlozikeyt"] }, { p: "taxes: ___", a: ["שטײַערן", "shtayern"] }] },
]);

export const EXT_TOPICS_82 = { zu, ht, gd, yi };
