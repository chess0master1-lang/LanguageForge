// B1 topic units (travelling abroad, news and media, the environment) for Catalan, Welsh and Irish.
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

const ABROAD = "Book a room, deal with passports and luggage, and talk about a trip.";
const MEDIA = "Talk about the news and report what you read.";
const ENV = "Discuss pollution, recycling and climate.";

const ca = topics("ca", [
  { n: 36, key: "abroad", cat: "travel", title: "A l’estranger: travelling abroad", gtitle: "Travelling abroad", goal: ABROAD, can: ["Say He reservat una habitació per a dues nits", "Ask On és el meu passaport?"],
    words: [["passaport", "passport"], ["maleta", "suitcase"], ["reservar", "to book; to reserve", "v"], ["frontera", "border"], ["a l’estranger", "abroad", "adv"]],
    sum: "He reservat una habitació per a dues nits (I’ve booked a room for two nights); On és el meu passaport? (where is my passport?); a l’estranger (abroad).",
    body: ["**Booking**: *He reservat una habitació per a dues nits*: the perfect *he + participle* for recent events.", "**dos / dues**: *dues* is the feminine form: *dues nits*, *dos dies*.", "**Abroad**: *viatjar a l’estranger*."],
    ex: [["He reservat una habitació per a dues nits.", "I’ve booked a room for two nights."], ["A la frontera ens van demanar el passaport.", "At the border they asked for our passports."]],
    drills: [{ p: "passport: ___", a: ["passaport"] }, { p: "suitcase: ___", a: ["maleta"] }, { p: "border: ___", a: ["frontera"] }] },
  { n: 37, key: "media", cat: "academic", title: "Les notícies: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Has llegit les notícies avui?", "Say Segons el diari …"],
    words: [["notícia", "piece of news"], ["diari", "newspaper; diary"], ["article", "article"], ["informar", "to report; to inform", "v"], ["mitjans de comunicació", "the media"]],
    sum: "Has llegit les notícies avui? (have you read the news today?); Segons el diari … (according to the newspaper …).",
    body: ["**According to**: *Segons* + source: *Segons el diari, …*", "**Reported speech**: *Diu que …*, *Va dir que …* (he/she said that …).", "**Media**: *els mitjans de comunicació*; *un diari* is a daily newspaper."],
    ex: [["Segons el diari, el pont nou s’obrirà al maig.", "According to the newspaper, the new bridge will open in May."], ["La periodista va informar sobre les eleccions.", "The journalist reported on the elections."]],
    drills: [{ p: "newspaper: ___", a: ["diari"] }, { p: "piece of news: ___", a: ["notícia", "noticia"] }, { p: "according to: ___", a: ["segons"] }] },
  { n: 38, key: "environment", cat: "nature", title: "El medi ambient: the environment", gtitle: "The environment", goal: ENV, can: ["Say Hem de reciclar el plàstic", "Say El clima està canviant"],
    words: [["medi ambient", "environment"], ["contaminació", "pollution"], ["reciclatge", "recycling"], ["clima", "climate"], ["energia", "energy"], ["estalviar", "to save (money, energy)", "v"]],
    sum: "Hem de reciclar el plàstic (we must recycle plastic); El clima està canviant (the climate is changing); estalviar energia (to save energy).",
    body: ["**Must**: *haver de* + infinitive: *Hem de reciclar el plàstic*.", "**Ongoing change**: *estar* + gerund: *El clima està canviant*.", "**Saving**: *estalviar energia, aigua i diners*."],
    ex: [["Hem de reciclar el plàstic i estalviar energia.", "We must recycle plastic and save energy."], ["El clima està canviant més de pressa que abans.", "The climate is changing faster than before."]],
    drills: [{ p: "pollution: ___", a: ["contaminació", "contaminacio"] }, { p: "recycling: ___", a: ["reciclatge"] }, { p: "to save: ___", a: ["estalviar"] }] },
]);

const cy = topics("cy", [
  { n: 37, key: "abroad", cat: "travel", title: "Dramor: travelling abroad", gtitle: "Travelling abroad", goal: ABROAD, can: ["Say Dw i wedi archebu ystafell am ddwy noson", "Ask Ble mae fy mhasbort i?"],
    words: [["gwesty", "hotel"], ["pasbort", "passport"], ["cês", "suitcase"], ["archebu", "to book; to order", "v"], ["ffin", "border"], ["dramor", "abroad", "adv"]],
    sum: "Dw i wedi archebu ystafell am ddwy noson (I’ve booked a room for two nights); Ble mae fy mhasbort i? (where is my passport?); dramor (abroad).",
    body: ["**Perfect**: *Dw i wedi* + verb-noun: *Dw i wedi archebu ystafell*.", "**dwy** (two, feminine) causes soft mutation: *noson → dwy noson*, after *am* (for): *am ddwy noson*.", "**fy** (my) causes nasal mutation: *pasbort → fy mhasbort*."],
    ex: [["Dw i wedi archebu ystafell mewn gwesty bach am ddwy noson.", "I’ve booked a room in a small hotel for two nights."], ["Ble mae fy mhasbort i?", "Where is my passport?"]],
    drills: [{ p: "passport: ___", a: ["pasbort"] }, { p: "hotel: ___", a: ["gwesty"] }, { p: "abroad: ___", a: ["dramor"] }] },
  { n: 38, key: "media", cat: "academic", title: "Y newyddion: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Wyt ti wedi darllen y newyddion heddiw?", "Say Yn ôl y papur newydd …"],
    words: [["newyddion", "news"], ["papur newydd", "newspaper"], ["erthygl", "article"], ["adrodd", "to report; to recite", "v"], ["cyfryngau", "media"]],
    sum: "Wyt ti wedi darllen y newyddion heddiw? (have you read the news today?); Yn ôl y papur newydd … (according to the newspaper …).",
    body: ["**According to**: *Yn ôl* + source: *Yn ôl y papur newydd, …*", "**Reported speech**: *Dywedodd e fod …* (he said that … is/was).", "**Welsh-language media**: S4C (television) and BBC Radio Cymru."],
    ex: [["Yn ôl y papur newydd, bydd y bont newydd yn agor ym mis Mai.", "According to the newspaper, the new bridge will open in May."], ["Wyt ti wedi darllen y newyddion heddiw?", "Have you read the news today?"]],
    drills: [{ p: "news: ___", a: ["newyddion"] }, { p: "article: ___", a: ["erthygl"] }, { p: "media: ___", a: ["cyfryngau"] }] },
  { n: 39, key: "environment", cat: "nature", title: "Yr amgylchedd: the environment", gtitle: "The environment", goal: ENV, can: ["Say Rhaid i ni ailgylchu plastig", "Say Mae’r hinsawdd yn newid"],
    words: [["amgylchedd", "environment"], ["llygredd", "pollution"], ["ailgylchu", "to recycle; recycling", "v"], ["hinsawdd", "climate"], ["ynni", "energy"], ["arbed", "to save", "v"]],
    sum: "Rhaid i ni ailgylchu plastig (we must recycle plastic); Mae’r hinsawdd yn newid (the climate is changing); arbed ynni (to save energy).",
    body: ["**Must**: *Rhaid i* + person + verb-noun: *Rhaid i ni ailgylchu plastig*.", "**Ongoing**: *Mae … yn* + verb-noun: *Mae’r hinsawdd yn newid*.", "**Wales** has one of the highest household recycling rates in the world."],
    ex: [["Rhaid i ni ailgylchu plastig ac arbed ynni.", "We must recycle plastic and save energy."], ["Mae’r hinsawdd yn newid yn gyflymach nag o’r blaen.", "The climate is changing faster than before."]],
    drills: [{ p: "pollution: ___", a: ["llygredd"] }, { p: "climate: ___", a: ["hinsawdd"] }, { p: "energy: ___", a: ["ynni"] }] },
]);

const ga = topics("ga", [
  { n: 37, key: "abroad", cat: "travel", title: "Thar lear: travelling abroad", gtitle: "Travelling abroad", goal: ABROAD, can: ["Say Chuir mé seomra in áirithe ar feadh dhá oíche", "Ask Cá bhfuil mo phas?"],
    words: [["óstán", "hotel"], ["pas", "passport"], ["mála taistil", "suitcase; travel bag"], ["teorainn", "border"], ["thar lear", "abroad", "adv"]],
    sum: "Chuir mé seomra in áirithe ar feadh dhá oíche (I booked a room for two nights); Cá bhfuil mo phas? (where is my passport?); thar lear (abroad).",
    body: ["**Booking**: *cuir … in áirithe* (reserve): *Chuir mé seomra in áirithe*.", "**dhá** (two) lenites a singular noun: *dhá oíche*, *dhá lá*.", "**mo** (my) lenites: *pas → mo phas*."],
    ex: [["Chuir mé seomra in áirithe in óstán beag ar feadh dhá oíche.", "I booked a room in a small hotel for two nights."], ["Cá bhfuil mo phas?", "Where is my passport?"]],
    drills: [{ p: "passport: ___", a: ["pas"] }, { p: "hotel: ___", a: ["óstán", "ostan"] }, { p: "abroad: thar ___", a: ["lear"] }] },
  { n: 38, key: "media", cat: "academic", title: "An nuacht: news and media", gtitle: "News and media", goal: MEDIA, can: ["Ask Ar léigh tú an nuacht inniu?", "Say De réir an nuachtáin …"],
    words: [["nuacht", "news"], ["nuachtán", "newspaper"], ["alt", "article"], ["tuairisc", "report"], ["na meáin", "the media"]],
    sum: "Ar léigh tú an nuacht inniu? (did you read the news today?); De réir an nuachtáin … (according to the newspaper …).",
    body: ["**According to**: *De réir* + genitive: *de réir an nuachtáin*.", "**Reported speech**: *Dúirt sé go …* (he said that …), with eclipsis after *go*.", "**Irish-language media**: TG4 (television) and RTÉ Raidió na Gaeltachta."],
    ex: [["De réir an nuachtáin, osclófar an droichead nua i mí na Bealtaine.", "According to the newspaper, the new bridge will be opened in May."], ["Ar léigh tú an nuacht inniu?", "Did you read the news today?"]],
    drills: [{ p: "news: ___", a: ["nuacht"] }, { p: "newspaper: ___", a: ["nuachtán", "nuachtan"] }, { p: "article: ___", a: ["alt"] }] },
  { n: 39, key: "environment", cat: "nature", title: "An timpeallacht: the environment", gtitle: "The environment", goal: ENV, can: ["Say Caithfimid plaisteach a athchúrsáil", "Say Tá an aeráid ag athrú"],
    words: [["timpeallacht", "environment"], ["truailliú", "pollution"], ["athchúrsáil", "recycling; to recycle"], ["aeráid", "climate"], ["fuinneamh", "energy"]],
    sum: "Caithfimid plaisteach a athchúrsáil (we must recycle plastic); Tá an aeráid ag athrú (the climate is changing); fuinneamh a shábháil (to save energy).",
    body: ["**Must**: *Caithfimid* + object + *a* + verbal noun: *Caithfimid plaisteach a athchúrsáil*.", "**Ongoing**: *Tá … ag* + verbal noun: *Tá an aeráid ag athrú*.", "**Saving**: *fuinneamh a shábháil* (*a* lenites the verbal noun)."],
    ex: [["Caithfimid plaisteach a athchúrsáil agus fuinneamh a shábháil.", "We must recycle plastic and save energy."], ["Tá an aeráid ag athrú níos tapúla ná riamh.", "The climate is changing faster than ever."]],
    drills: [{ p: "pollution: ___", a: ["truailliú", "truailliu"] }, { p: "climate: ___", a: ["aeráid", "aeraid"] }, { p: "energy: ___", a: ["fuinneamh"] }] },
]);

export const EXT_TOPICS_68 = { ca, cy, ga };
