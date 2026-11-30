// Days-of-the-week units for twenty-three newer courses.
// Day names are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function days(id, n, s) {
  const gloss = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return {
    units: [{ n, level: "A1", title: s.title, goal: "Name the days of the week and say on which day you do things.", can: s.can }],
    vocab: s.days.map((t, i) => V(t, gloss[i], "n", "time", n)),
    grammar: [{ id: `${id}-topic-days`, u: n, level: "A1", title: "Days of the week", summary: s.sum, body: s.body, examples: s.ex,
      drills: [{ p: "Monday: ___", a: s.a[0] }, { p: "Friday: ___", a: s.a[1] }, { p: "Sunday: ___", a: s.a[2] }] }],
    dialogues: [],
  };
}
const lc = x => [x, x.toLowerCase()];

const mi = days("mi", 22, { title: "Ngā rā o te wiki: days", can: ["Name the days", "Say Ka mahi au i te Rāhina", "Say Ko te Rāmere tēnei rā"],
  days: ["Rāhina", "Rātū", "Rāapa", "Rāpare", "Rāmere", "Rāhoroi", "Rātapu"],
  sum: "Rāhina, Rātū, Rāapa, Rāpare, Rāmere, Rāhoroi, Rātapu; i te Rāhina (on Monday).",
  body: ["**Days** all begin with *Rā-* (day): *Rāhina, Rātū, Rāapa, Rāpare, Rāmere, Rāhoroi, Rātapu* (Sunday: “sacred day”).", "**On a day**: *i te* + day: *Ka mahi au i te Rāhina*.", "**Today is …**: *Ko te Rāmere tēnei rā*."],
  ex: [["Ka mahi au i te Rāhina.", "I work on Monday."], ["Ko te Rāmere tēnei rā.", "Today is Friday."]],
  a: [lc("Rāhina").concat("rahina"), lc("Rāmere").concat("ramere"), lc("Rātapu").concat("ratapu")] });

const br = days("br", 21, { title: "Devezhioù ar sizhun: days", can: ["Name the days", "Say d'al Lun (on Mondays)", "Say Gwener eo hiziv"],
  days: ["Lun", "Meurzh", "Merc'her", "Yaou", "Gwener", "Sadorn", "Sul"],
  sum: "Lun, Meurzh, Merc'her, Yaou, Gwener, Sadorn, Sul; d'al Lun (on Mondays); dilun (on Monday).",
  body: ["**Days**: *Lun, Meurzh, Merc'her, Yaou, Gwener, Sadorn, Sul*.", "**On a day**: *di-* + day: *dilun* (on Monday), *disul* (on Sunday); every week: *d'al Lun* (on Mondays).", "**Today is …**: *Gwener eo hiziv* (today is Friday)."],
  ex: [["Labourat a ran d'al Lun.", "I work on Mondays."], ["Gwener eo hiziv.", "Today is Friday."]],
  a: [lc("Lun"), lc("Gwener"), lc("Sul")] });

const haw = days("haw", 29, { title: "Nā lā o ka pule: days", can: ["Name the days", "Say Hana au i ka Pōʻakahi", "Say ʻO ka Pōʻalima kēia lā"],
  days: ["Pōʻakahi", "Pōʻalua", "Pōʻakolu", "Pōʻahā", "Pōʻalima", "Pōʻaono", "Lāpule"],
  sum: "Pōʻakahi … Pōʻaono (first to sixth day), Lāpule (Sunday: “prayer day”).",
  body: ["**Days are numbered**: *Pōʻ* + number: *Pōʻakahi* (Monday: day one), *Pōʻalua* (day two) … *Pōʻaono* (Saturday).", "**Sunday** is *Lāpule* (day of prayer).", "**On a day**: *i ka* + day: *Hana au i ka Pōʻakahi*."],
  ex: [["Hana au i ka Pōʻakahi.", "I work on Monday."], ["ʻO ka Pōʻalima kēia lā.", "Today is Friday."]],
  a: [lc("Pōʻakahi").concat(["Po'akahi", "poakahi"]), lc("Pōʻalima").concat(["Po'alima", "poalima"]), lc("Lāpule").concat("lapule")] });

const sm = days("sm", 20, { title: "Aso o le vaiaso: days", can: ["Name the days", "Say i le Aso Gafua", "Say O le Aso Faraile le aso nei"],
  days: ["Aso Gafua", "Aso Lua", "Aso Lulu", "Aso Tofi", "Aso Faraile", "Aso To'ona'i", "Aso Sā"],
  sum: "Aso Gafua, Aso Lua, Aso Lulu, Aso Tofi, Aso Faraile, Aso To'ona'i, Aso Sā; i le Aso Gafua (on Monday).",
  body: ["**Days** start with *Aso* (day): *Aso Gafua* (Monday), *Aso Sā* (Sunday: sacred day).", "**On a day**: *i le* + day: *Ou te faigaluega i le Aso Gafua*.", "**Saturday** is *Aso To'ona'i*, named after the Sunday meal prepared the day before."],
  ex: [["Ou te faigaluega i le Aso Gafua.", "I work on Monday."], ["O le Aso Faraile le aso nei.", "Today is Friday."]],
  a: [lc("Aso Gafua"), lc("Aso Faraile"), lc("Aso Sā").concat("aso sa")] });

const to = days("to", 17, { title: "'Aho 'o e uike: days", can: ["Name the days", "Say he Mōnite", "Say Ko e Falaite 'a e 'aho ni"],
  days: ["Mōnite", "Tūsite", "Pulelulu", "Tu'apulelulu", "Falaite", "Tokonaki", "Sāpate"],
  sum: "Mōnite, Tūsite, Pulelulu, Tu'apulelulu, Falaite, Tokonaki, Sāpate; he Mōnite (on Monday).",
  body: ["**Days**: *Mōnite, Tūsite, Pulelulu, Tu'apulelulu, Falaite, Tokonaki, Sāpate*.", "**On a day**: *he* + day: *'Oku ou ngāue he Mōnite*.", "**Sunday** (*Sāpate*) is kept as a day of rest by law in Tonga."],
  ex: [["'Oku ou ngāue he Mōnite.", "I work on Monday."], ["Ko e Falaite 'a e 'aho ni.", "Today is Friday."]],
  a: [lc("Mōnite").concat("monite"), lc("Falaite"), lc("Sāpate").concat("sapate")] });

const fj = days("fj", 20, { title: "Na siga ni macawa: days", can: ["Name the days", "Say e na Moniti", "Say Nikua e Vakaraubuka"],
  days: ["Moniti", "Tusiti", "Vukelulu", "Lotulevu", "Vakaraubuka", "Vakarauwai", "Sigatabu"],
  sum: "Moniti, Tusiti, Vukelulu, Lotulevu, Vakaraubuka, Vakarauwai, Sigatabu; e na Moniti (on Monday).",
  body: ["**Days**: *Moniti, Tusiti, Vukelulu, Lotulevu, Vakaraubuka* (Friday: preparing firewood), *Vakarauwai* (Saturday: preparing water), *Sigatabu* (Sunday: sacred day).", "**On a day**: *e na* + day: *Au cakacaka e na Moniti*.", "**Today is …**: *Nikua e Vakaraubuka*."],
  ex: [["Au cakacaka e na Moniti.", "I work on Monday."], ["Nikua e Vakaraubuka.", "Today is Friday."]],
  a: [lc("Moniti"), lc("Vakaraubuka"), lc("Sigatabu")] });

const tet = days("tet", 17, { title: "Loron sira iha semana: days", can: ["Name the days", "Say iha loron segunda", "Say Ohin loron sesta"],
  days: ["segunda", "tersa", "kuarta", "kinta", "sesta", "sábadu", "domingu"],
  sum: "loron segunda, tersa, kuarta, kinta, sesta, sábadu, domingu (from Portuguese); iha loron segunda (on Monday).",
  body: ["**Days** come from Portuguese: *segunda, tersa, kuarta, kinta, sesta, sábadu, domingu*, often after *loron* (day).", "**On a day**: *iha loron* + day: *Ha'u serbisu iha loron segunda*.", "**Today is …**: *Ohin loron sesta*."],
  ex: [["Ha'u serbisu iha loron segunda.", "I work on Monday."], ["Ohin loron sesta.", "Today is Friday."]],
  a: [["segunda"], ["sesta"], ["domingu"]] });

const ilo = days("ilo", 17, { title: "Dagiti aldaw: days", can: ["Name the days", "Say iti Lunes", "Say Biernes ita nga aldaw"],
  days: ["Lunes", "Martes", "Mierkoles", "Huebes", "Biernes", "Sabado", "Domingo"],
  sum: "Lunes, Martes, Mierkoles, Huebes, Biernes, Sabado, Domingo (from Spanish); iti Lunes (on Monday).",
  body: ["**Days** come from Spanish: *Lunes, Martes, Mierkoles, Huebes, Biernes, Sabado, Domingo*.", "**On a day**: *iti* + day: *Agtrabahoak iti Lunes*.", "**Today is …**: *Biernes ita nga aldaw*."],
  ex: [["Agtrabahoak iti Lunes.", "I work on Monday."], ["Biernes ita nga aldaw.", "Today is Friday."]],
  a: [lc("Lunes"), lc("Biernes"), lc("Domingo")] });

const hil = days("hil", 17, { title: "Mga adlaw: days", can: ["Name the days", "Say sa Lunes", "Say Biyernes subong"],
  days: ["Lunes", "Martes", "Miyerkoles", "Huwebes", "Biyernes", "Sabado", "Domingo"],
  sum: "Lunes, Martes, Miyerkoles, Huwebes, Biyernes, Sabado, Domingo (from Spanish); sa Lunes (on Monday).",
  body: ["**Days** come from Spanish: *Lunes, Martes, Miyerkoles, Huwebes, Biyernes, Sabado, Domingo*.", "**On a day**: *sa* + day: *Nagaobra ako sa Lunes*.", "**Today is …**: *Biyernes subong*."],
  ex: [["Nagaobra ako sa Lunes.", "I work on Monday."], ["Biyernes subong.", "Today is Friday."]],
  a: [lc("Lunes"), lc("Biyernes"), lc("Domingo")] });

const pap = days("pap", 17, { title: "Dianan di siman: days", can: ["Name the days", "Say Mi ta traha djaluna", "Say Awe ta djabièrnè"],
  days: ["djaluna", "djamars", "djarason", "djaweps", "djabièrnè", "djasabra", "djadumingu"],
  sum: "djaluna, djamars, djarason, djaweps, djabièrnè, djasabra, djadumingu: each day begins with dja- (day).",
  body: ["**Days** start with *dja-* (from *dia*, day): *djaluna, djamars, djarason, djaweps, djabièrnè, djasabra, djadumingu*.", "**On a day**: just the day: *Mi ta traha djaluna*.", "**Today is …**: *Awe ta djabièrnè*."],
  ex: [["Mi ta traha djaluna.", "I work on Monday."], ["Awe ta djabièrnè.", "Today is Friday."]],
  a: [["djaluna"], ["djabièrnè", "djabierne"], ["djadumingu"]] });

const mfe = days("mfe", 17, { title: "Bann zour lasemenn: days", can: ["Name the days", "Say Mo travay Lindi", "Say Zordi Vandredi"],
  days: ["Lindi", "Mardi", "Merkredi", "Zedi", "Vandredi", "Samdi", "Dimans"],
  sum: "Lindi, Mardi, Merkredi, Zedi, Vandredi, Samdi, Dimans; Mo travay Lindi (I work on Monday).",
  body: ["**Days**: *Lindi, Mardi, Merkredi, Zedi, Vandredi, Samdi, Dimans*.", "**On a day**: just the day: *Mo travay Lindi*.", "**Today is …**: *Zordi Vandredi*."],
  ex: [["Mo travay Lindi.", "I work on Monday."], ["Zordi Vandredi.", "Today is Friday."]],
  a: [lc("Lindi"), lc("Vandredi"), lc("Dimans")] });

const gcf = days("gcf", 17, { title: "Sé jou-la: days", can: ["Name the days", "Say Mwen ka travay lendi", "Say Jodi-a sé vandrèdi"],
  days: ["lendi", "madi", "mèkrèdi", "jédi", "vandrèdi", "sanmdi", "dimanch"],
  sum: "lendi, madi, mèkrèdi, jédi, vandrèdi, sanmdi, dimanch; Mwen ka travay lendi (I work on Monday).",
  body: ["**Days**: *lendi, madi, mèkrèdi, jédi, vandrèdi, sanmdi, dimanch*.", "**On a day**: just the day: *Mwen ka travay lendi*.", "**Today is …**: *Jodi-a sé vandrèdi*."],
  ex: [["Mwen ka travay lendi.", "I work on Monday."], ["Jodi-a sé vandrèdi.", "Today is Friday."]],
  a: [["lendi"], ["vandrèdi", "vandredi"], ["dimanch"]] });

const kea = days("kea", 17, { title: "Dias di simana: days", can: ["Name the days", "Say N ta trabadja sigunda", "Say Oji e sesta"],
  days: ["sigunda", "tersa", "kuarta", "kinta", "sesta", "sabu", "dumingu"],
  sum: "sigunda, tersa, kuarta, kinta, sesta, sabu, dumingu; N ta trabadja sigunda (I work on Monday).",
  body: ["**Days**: *sigunda, tersa, kuarta, kinta, sesta, sabu, dumingu*.", "**On a day**: just the day: *N ta trabadja sigunda*.", "**Today is …**: *Oji e sesta*."],
  ex: [["N ta trabadja sigunda.", "I work on Monday."], ["Oji e sesta.", "Today is Friday."]],
  a: [["sigunda"], ["sesta"], ["dumingu"]] });

const rw = days("rw", 21, { title: "Iminsi y'icyumweru: days", can: ["Name the days", "Say Nkora kuwa mbere", "Say Uyu munsi ni kuwa gatanu"],
  days: ["kuwa mbere", "kuwa kabiri", "kuwa gatatu", "kuwa kane", "kuwa gatanu", "kuwa gatandatu", "ku cyumweru"],
  sum: "kuwa mbere (Monday: “first day”), kuwa kabiri … kuwa gatandatu, ku cyumweru (Sunday).",
  body: ["**Days are numbered**: *kuwa mbere* (first), *kuwa kabiri* (second) … *kuwa gatandatu* (sixth: Saturday).", "**Sunday** is *ku cyumweru* (also “week”).", "**Today is …**: *Uyu munsi ni kuwa gatanu*."],
  ex: [["Nkora kuwa mbere.", "I work on Monday."], ["Uyu munsi ni kuwa gatanu.", "Today is Friday."]],
  a: [["kuwa mbere"], ["kuwa gatanu"], ["ku cyumweru"]] });

const rn = days("rn", 17, { title: "Imisi y'indwi: days", can: ["Name the days", "Say Nkora ku wa mbere", "Say Uyu musi ni ku wa gatanu"],
  days: ["ku wa mbere", "ku wa kabiri", "ku wa gatatu", "ku wa kane", "ku wa gatanu", "ku wa gatandatu", "ku w'iyinga"],
  sum: "ku wa mbere (Monday: “first day”), ku wa kabiri … ku wa gatandatu, ku w'iyinga (Sunday).",
  body: ["**Days are numbered**: *ku wa mbere* (first), *ku wa kabiri* (second) … *ku wa gatandatu* (Saturday).", "**Sunday** is *ku w'iyinga*.", "**Today is …**: *Uyu musi ni ku wa gatanu*."],
  ex: [["Nkora ku wa mbere.", "I work on Monday."], ["Uyu musi ni ku wa gatanu.", "Today is Friday."]],
  a: [["ku wa mbere"], ["ku wa gatanu"], ["ku w'iyinga"]] });

const wo = days("wo", 20, { title: "Bési ayu-bés: days", can: ["Name the days", "Say Altine dinaa dem Tiis", "Say Tey àjjuma la"],
  days: ["altine", "talaata", "àllarba", "alxames", "àjjuma", "gaawu", "dibéer"],
  sum: "altine, talaata, àllarba, alxames, àjjuma, gaawu, dibéer; most come from Arabic.",
  body: ["**Days**: *altine, talaata, àllarba, alxames, àjjuma, gaawu, dibéer*; most come from Arabic.", "**Friday** (*àjjuma*) is the day of the main weekly prayer.", "**Today is …**: *Tey àjjuma la*."],
  ex: [["Altine dinaa dem Tiis.", "On Monday I’ll go to Thiès."], ["Tey àjjuma la.", "Today is Friday."]],
  a: [["altine"], ["àjjuma", "ajjuma"], ["dibéer", "dibeer"]] });

const ln = days("ln", 20, { title: "Mikolo ya poso: days", can: ["Name the days", "Say mokolo ya yambo", "Say Lelo ezali mokolo ya mitano"],
  days: ["mokolo ya yambo", "mokolo ya mibale", "mokolo ya misato", "mokolo ya minei", "mokolo ya mitano", "mpɔ́sɔ", "lomíngo"],
  sum: "mokolo ya yambo (Monday: “first day”) … mokolo ya mitano (Friday), mpɔ́sɔ (Saturday), lomíngo (Sunday).",
  body: ["**Days are numbered**: *mokolo ya yambo* (first day), *ya mibale* (second) … *ya mitano* (fifth: Friday).", "**Weekend**: *mpɔ́sɔ* (Saturday, market day), *lomíngo* (Sunday).", "**Today is …**: *Lelo ezali mokolo ya mitano*."],
  ex: [["Nasalaka mosala mokolo ya yambo.", "I work on Monday."], ["Lelo ezali mokolo ya mitano.", "Today is Friday."]],
  a: [["mokolo ya yambo"], ["mokolo ya mitano"], ["lomíngo", "lomingo"]] });

const tw = days("tw", 20, { title: "Nnawɔtwe mu nna: days", can: ["Name the days", "Say Meyɛ adwuma Dwoada", "Say Ɛnnɛ yɛ Efiada"],
  days: ["Dwoada", "Benada", "Wukuada", "Yawoada", "Efiada", "Memeneda", "Kwasiada"],
  sum: "Dwoada, Benada, Wukuada, Yawoada, Efiada, Memeneda, Kwasiada; day names give Akan first names: Kwadwo, Kofi, Kwasi …",
  body: ["**Days**: *Dwoada, Benada, Wukuada, Yawoada, Efiada, Memeneda, Kwasiada*.", "**Day names**: children are named for their birth day: a boy born on Friday is *Kofi*, a girl *Afua*; Sunday gives *Kwasi* and *Akosua*.", "**Today is …**: *Ɛnnɛ yɛ Efiada*."],
  ex: [["Meyɛ adwuma Dwoada.", "I work on Monday."], ["Ɛnnɛ yɛ Efiada.", "Today is Friday."]],
  a: [lc("Dwoada"), lc("Efiada"), lc("Kwasiada")] });

const tn = days("tn", 20, { title: "Malatsi a beke: days", can: ["Name the days", "Say Ke bereka ka Mosupologo", "Say Gompieno ke Labotlhano"],
  days: ["Mosupologo", "Labobedi", "Laboraro", "Labone", "Labotlhano", "Lamatlhatso", "Tshipi"],
  sum: "Mosupologo, Labobedi (“second”), Laboraro (“third”), Labone (“fourth”), Labotlhano (“fifth”), Lamatlhatso, Tshipi; ka Mosupologo (on Monday).",
  body: ["**Days**: *Mosupologo* (Monday), then numbered days: *Labobedi* (2nd), *Laboraro* (3rd), *Labone* (4th), *Labotlhano* (5th); *Lamatlhatso* (Saturday), *Tshipi* (Sunday).", "**On a day**: *ka* + day: *Ke bereka ka Mosupologo*.", "**Today is …**: *Gompieno ke Labotlhano*."],
  ex: [["Ke bereka ka Mosupologo.", "I work on Monday."], ["Gompieno ke Labotlhano.", "Today is Friday."]],
  a: [lc("Mosupologo"), lc("Labotlhano"), lc("Tshipi")] });

const st = days("st", 19, { title: "Matsatsi a beke: days", can: ["Name the days", "Say Ke sebetsa ka Mantaha", "Say Kajeno ke Labohlano"],
  days: ["Mantaha", "Labobedi", "Laboraro", "Labone", "Labohlano", "Moqebelo", "Sontaha"],
  sum: "Mantaha, Labobedi, Laboraro, Labone, Labohlano, Moqebelo, Sontaha; ka Mantaha (on Monday).",
  body: ["**Days**: *Mantaha* (Monday), numbered *Labobedi* (2nd) to *Labohlano* (5th), *Moqebelo* (Saturday), *Sontaha* (Sunday).", "**On a day**: *ka* + day: *Ke sebetsa ka Mantaha*.", "**Today is …**: *Kajeno ke Labohlano*."],
  ex: [["Ke sebetsa ka Mantaha.", "I work on Monday."], ["Kajeno ke Labohlano.", "Today is Friday."]],
  a: [lc("Mantaha"), lc("Labohlano"), lc("Sontaha")] });

const nso = days("nso", 19, { title: "Matšatši a beke: days", can: ["Name the days", "Say Ke šoma ka Mošupologo", "Say Lehono ke Labohlano"],
  days: ["Mošupologo", "Labobedi", "Laboraro", "Labone", "Labohlano", "Mokibelo", "Lamorena"],
  sum: "Mošupologo, Labobedi, Laboraro, Labone, Labohlano, Mokibelo, Lamorena; ka Mošupologo (on Monday).",
  body: ["**Days**: *Mošupologo* (Monday), numbered *Labobedi* (2nd) to *Labohlano* (5th), *Mokibelo* (Saturday), *Lamorena* (Sunday: “the Lord’s day”).", "**On a day**: *ka* + day: *Ke šoma ka Mošupologo*.", "**Today is …**: *Lehono ke Labohlano*."],
  ex: [["Ke šoma ka Mošupologo.", "I work on Monday."], ["Lehono ke Labohlano.", "Today is Friday."]],
  a: [lc("Mošupologo").concat(["mosupologo"]), lc("Labohlano"), lc("Lamorena")] });

const ss = days("ss", 17, { title: "Emalanga eliviki: days", can: ["Name the days", "Say Ngiyasebenta ngeMsombuluko", "Say Lamuhla nguLesihlanu"],
  days: ["uMsombuluko", "Lesibili", "Lesitsatfu", "Lesine", "Lesihlanu", "uMgcibelo", "liSontfo"],
  sum: "uMsombuluko, Lesibili (“second”), Lesitsatfu, Lesine, Lesihlanu (“fifth”), uMgcibelo, liSontfo; ngeMsombuluko (on Monday).",
  body: ["**Days**: *uMsombuluko* (Monday), numbered *Lesibili* (2nd) to *Lesihlanu* (5th), *uMgcibelo* (Saturday), *liSontfo* (Sunday).", "**On a day**: *nge-*: *ngeMsombuluko* (on Monday).", "**Today is …**: *Lamuhla nguLesihlanu*."],
  ex: [["Ngiyasebenta ngeMsombuluko.", "I work on Monday."], ["Lamuhla nguLesihlanu.", "Today is Friday."]],
  a: [lc("uMsombuluko").concat("msombuluko"), lc("Lesihlanu"), lc("liSontfo").concat("sontfo")] });

const hmn = days("hmn", 17, { title: "Hnub hauv lub lim tiam: days", can: ["Name the days", "Say Kuv ua haujlwm hnub ib", "Say Hnub no yog hnub tsib"],
  days: ["hnub ib", "hnub ob", "hnub peb", "hnub plaub", "hnub tsib", "hnub rau", "hnub xya"],
  sum: "hnub ib (Monday: “day one”) … hnub rau (Saturday), hnub xya (Sunday, also hnub so: “rest day”).",
  body: ["**Days are numbered**: *hnub* (day) + number: *hnub ib* (Monday), *hnub ob* (Tuesday) … *hnub rau* (Saturday).", "**Sunday**: *hnub xya* or *hnub so* (rest day).", "**Today is …**: *Hnub no yog hnub tsib*."],
  ex: [["Kuv ua haujlwm hnub ib.", "I work on Monday."], ["Hnub no yog hnub tsib.", "Today is Friday."]],
  a: [["hnub ib"], ["hnub tsib"], ["hnub xya", "hnub so"]] });

export const EXT_TOPICS_31 = { mi, br, haw, sm, to, fj, tet, ilo, hil, pap, mfe, gcf, kea, rw, rn, wo, ln, tw, tn, st, nso, ss, hmn };
