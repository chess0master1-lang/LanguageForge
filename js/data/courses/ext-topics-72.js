// B1 topic units (travelling abroad, news and media, the environment) for Yiddish (YIVO spelling with romanization).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B1", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, tr, g, pos]) => V(t, g, pos || "n", s.cat, s.n, { tr })));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B1", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const yi = topics("yi", [
  { n: 34, key: "abroad", cat: "travel", title: "אין אויסלאַנד: travelling abroad", gtitle: "Travelling abroad", goal: "Book a room, deal with passports and luggage, and talk about a trip.", can: ["Say איך האָב באַשטעלט אַ צימער אויף צוויי נעכט", "Ask ווו איז מײַן פּאַס?"],
    words: [["האָטעל", "hotel", "hotel"], ["פּאַס", "pas", "passport"], ["טשעמאָדאַן", "tshemodan", "suitcase"], ["באַשטעלן", "bashteln", "to order; to book", "v"], ["גרענעץ", "grenets", "border"]],
    sum: "איך האָב באַשטעלט אַ צימער אויף צוויי נעכט (ikh hob bashtelt a tsimer af tsvey nekht: I’ve booked a room for two nights); ווו איז מײַן פּאַס? (vu iz mayn pas?: where is my passport?).",
    body: ["**Past**: *האָבן* + participle: *איך האָב באַשטעלט* (ikh hob bashtelt).", "**For (a length of time)**: *אויף* (af): *אויף צוויי נעכט*.", "**Abroad**: *אין אויסלאַנד* (in oysland)."],
    ex: [["איך האָב באַשטעלט אַ צימער אויף צוויי נעכט.", "ikh hob bashtelt a tsimer af tsvey nekht. — I’ve booked a room for two nights."], ["ווו איז מײַן פּאַס?", "vu iz mayn pas? — Where is my passport?"]],
    drills: [{ p: "passport: ___", a: ["פּאַס", "pas"] }, { p: "suitcase: ___", a: ["טשעמאָדאַן", "tshemodan"] }, { p: "border: ___", a: ["גרענעץ", "grenets"] }] },
  { n: 35, key: "media", cat: "academic", title: "נײַעס: news and media", gtitle: "News and media", goal: "Talk about the news and report what you read.", can: ["Ask צי האָסטו געלייענט די נײַעס הײַנט?", "Say לויט דער צײַטונג …"],
    words: [["נײַעס", "nayes", "news"], ["צײַטונג", "tsaytung", "newspaper"], ["אַרטיקל", "artikl", "article"], ["באַריכטן", "barikhtn", "to report", "v"]],
    sum: "צי האָסטו געלייענט די נײַעס הײַנט? (tsi hostu geleyent di nayes haynt?: have you read the news today?); לויט דער צײַטונג … (loyt der tsaytung: according to the newspaper …).",
    body: ["**According to**: *לויט* (loyt) + dative: *לויט דער צײַטונג*.", "**Yes/no questions** often start with *צי* (tsi).", "**The Forverts**: a Yiddish newspaper published in New York since 1897."],
    ex: [["לויט דער צײַטונג וועט מען עפֿענען די נײַע בריק אין מאַי.", "loyt der tsaytung vet men efenen di naye brik in may. — According to the newspaper, the new bridge will be opened in May."], ["צי האָסטו געלייענט די נײַעס הײַנט?", "tsi hostu geleyent di nayes haynt? — Have you read the news today?"]],
    drills: [{ p: "news: ___", a: ["נײַעס", "nayes"] }, { p: "newspaper: ___", a: ["צײַטונג", "tsaytung"] }, { p: "according to: ___", a: ["לויט", "loyt"] }] },
  { n: 36, key: "environment", cat: "nature", title: "די סבֿיבֿה: the environment", gtitle: "The environment", goal: "Discuss pollution, energy and climate.", can: ["Say מיר מוזן שפּאָרן ענערגיע", "Say דער קלימאַט ענדערט זיך"],
    words: [["סבֿיבֿה", "sviva", "environment"], ["פֿאַרפּעסטיקונג", "farpestikung", "pollution"], ["קלימאַט", "klimat", "climate"], ["ענערגיע", "energye", "energy"], ["שפּאָרן", "shporn", "to save (money, energy)", "v"]],
    sum: "מיר מוזן שפּאָרן ענערגיע (mir muzn shporn energye: we must save energy); דער קלימאַט ענדערט זיך (der klimat endert zikh: the climate is changing).",
    body: ["**Must**: *מוזן* (muzn) + infinitive: *מיר מוזן שפּאָרן ענערגיע*.", "**Reflexive change**: *ענדערן זיך* (endern zikh, to change, become different).", "**Hebrew spelling**: *סבֿיבֿה* is read *sviva*."],
    ex: [["מיר מוזן שפּאָרן ענערגיע.", "mir muzn shporn energye. — We must save energy."], ["דער קלימאַט ענדערט זיך גיכער ווי פֿריִער.", "der klimat endert zikh gikher vi frier. — The climate is changing faster than before."]],
    drills: [{ p: "environment: ___", a: ["סבֿיבֿה", "sviva"] }, { p: "climate: ___", a: ["קלימאַט", "klimat"] }, { p: "to save: ___", a: ["שפּאָרן", "shporn"] }] },
]);

export const EXT_TOPICS_72 = { yi };
