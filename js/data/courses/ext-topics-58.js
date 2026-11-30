// Places-in-town units for Tetum, Ilocano, Hiligaynon, Hmong, Breton, Fijian and Guarani.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function places(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Name places in town, ask where they are and say where you are going.", can: s.can }],
    vocab: s.words.map(([t, g]) => V(t, g, "n", "travel", n)),
    grammar: [{ id: `${id}-topic-places`, u: n, level: "A2", title: "Places in town", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const tet = places("tet", 23, { title: "Iha sidade: places in town", can: ["Ask Banku iha ne'ebé?", "Say Ha'u ba tasi-ibun"],
  words: [["sidade", "town; city"], ["banku", "bank"], ["korreiu", "post office"], ["igreja", "church"], ["tasi-ibun", "beach; seashore"]],
  sum: "Banku iha ne'ebé? (where is the bank?); Ha'u ba tasi-ibun (I’m going to the beach); Besik igreja (near the church).",
  body: ["**Where is …?**: place + *iha ne'ebé?*: *Banku iha ne'ebé?*", "**Going**: *Ha'u ba* + place: *Ha'u ba tasi-ibun*, *Ha'u ba merkadu*.", "**Near**: *besik*: *besik igreja*."],
  ex: [["Deskulpa, banku iha ne'ebé?", "Excuse me, where is the bank?"], ["Aban ami ba tasi-ibun.", "Tomorrow we’re going to the beach."]],
  drills: [{ p: "bank: ___", a: ["banku"] }, { p: "church: ___", a: ["igreja"] }, { p: "beach: ___", a: ["tasi-ibun", "tasi ibun"] }] });

const ilo = places("ilo", 23, { title: "Iti ili: places in town", can: ["Ask Sadino ti bangko?", "Say Mapanak idiay baybay"],
  words: [["ili", "town"], ["bangko", "bank"], ["simbaan", "church"], ["baybay", "beach; seashore"]],
  sum: "Sadino ti bangko? (where is the bank?); Mapanak idiay baybay (I’m going to the beach); Asideg ti simbaan (near the church).",
  body: ["**Where is …?**: *Sadino ti* + place?: *Sadino ti bangko?*", "**Going**: *Mapanak idiay* + place: *Mapanak idiay baybay*.", "**Near**: *asideg ti*: *asideg ti simbaan*."],
  ex: [["Pakawanen, sadino ti bangko?", "Excuse me, where is the bank?"], ["Inton bigat mapankami idiay baybay.", "Tomorrow we’ll go to the beach."]],
  drills: [{ p: "bank: ___", a: ["bangko"] }, { p: "church: ___", a: ["simbaan"] }, { p: "beach: ___", a: ["baybay"] }] });

const hil = places("hil", 23, { title: "Sa banwa: places in town", can: ["Ask Diin ang bangko?", "Say Makadto ako sa baybay"],
  words: [["banwa", "town"], ["simbahan", "church"], ["baybay", "beach; seashore"]],
  sum: "Diin ang bangko? (where is the bank?); Makadto ako sa baybay (I’ll go to the beach); Malapit sa simbahan (near the church).",
  body: ["**Where is …?**: *Diin ang* + place?: *Diin ang bangko?*", "**Going**: *Makadto ako sa* + place.", "**Near**: *malapit sa*: *malapit sa simbahan*."],
  ex: [["Pasensya, diin ang bangko?", "Excuse me, where is the bank?"], ["Buwas makadto kami sa baybay.", "Tomorrow we’ll go to the beach."]],
  drills: [{ p: "bank: ___", a: ["bangko"] }, { p: "church: ___", a: ["simbahan"] }, { p: "town: ___", a: ["banwa"] }] });

const hmn = places("hmn", 22, { title: "Hauv nroog: places in town", can: ["Ask Tuam txhab nyiaj nyob qhov twg?", "Say Kuv mus rau hauv nroog"],
  words: [["nroog", "city; town"], ["tuam txhab nyiaj", "bank"], ["tsev teev ntuj", "church"], ["ntug hiav txwv", "seashore"]],
  sum: "Tuam txhab nyiaj nyob qhov twg? (where is the bank?); Kuv mus rau hauv nroog (I’m going into town); Nyob ze ntawm lub tsev teev ntuj (near the church).",
  body: ["**Where is …?**: place + *nyob qhov twg?*: *Tuam txhab nyiaj nyob qhov twg?*", "**Going**: *Kuv mus rau* + place: *Kuv mus rau hauv nroog*.", "**Near**: *nyob ze ntawm*: *nyob ze ntawm lub tsev teev ntuj*."],
  ex: [["Thov txim, tuam txhab nyiaj nyob qhov twg?", "Excuse me, where is the bank?"], ["Tag kis kuv mus rau hauv nroog.", "Tomorrow I’m going into town."]],
  drills: [{ p: "city: ___", a: ["nroog"] }, { p: "church: tsev teev ___", a: ["ntuj"] }, { p: "bank: tuam txhab ___", a: ["nyiaj"] }] });

const br = places("br", 24, { title: "E kêr: places in town", can: ["Ask Pelec’h emañ ar bank?", "Say Mont a ran d’an draezh"],
  words: [["bank", "bank"], ["ti-post", "post office"], ["iliz", "church"], ["traezh", "beach (sand)"]],
  sum: "Pelec’h emañ ar bank? (where is the bank?); Mont a ran d’an draezh (I’m going to the beach); E-kichen an iliz (next to the church).",
  body: ["**Where is …?**: *Pelec’h emañ* + place?: *Pelec’h emañ ar bank?*", "**Going**: *Mont a ran da* + place; *traezh* is feminine, so *an draezh*.", "**Next to**: *e-kichen*: *e-kichen an iliz*."],
  ex: [["Digarezit, pelec’h emañ ar bank?", "Excuse me, where is the bank?"], ["Warc’hoazh ez an d’an draezh.", "Tomorrow I’m going to the beach."]],
  drills: [{ p: "church: ___", a: ["iliz"] }, { p: "town: ___", a: ["kêr", "ker"] }, { p: "post office: ___", a: ["ti-post", "ti post"] }] });

const fj = places("fj", 23, { title: "Ena koro lelevu: places in town", can: ["Ask E vei na baqe?", "Say Au lako i matasawa"],
  words: [["koro lelevu", "town; city"], ["baqe", "bank"], ["valenivola", "post office"], ["valenilotu", "church"], ["matasawa", "beach"]],
  sum: "E vei na baqe? (where is the bank?); Au lako i matasawa (I’m going to the beach); E volekata na valenilotu (near the church).",
  body: ["**Where is …?**: *E vei na* + place?: *E vei na baqe?*", "**vale** (house) builds place words: *valenivola* (house of letters: post office), *valenilotu* (church).", "**Going**: *Au lako i* + place."],
  ex: [["Tulou, e vei na baqe?", "Excuse me, where is the bank?"], ["Nimataka keimami na lako i matasawa.", "Tomorrow we’ll go to the beach."]],
  drills: [{ p: "bank: ___", a: ["baqe"] }, { p: "church: ___", a: ["valenilotu"] }, { p: "beach: ___", a: ["matasawa"] }] });

const gn = places("gn", 27, { title: "Távape: places in town", can: ["Ask Moõpa oĩ banco?", "Say Aháta tupaópe"],
  words: [["táva", "town"], ["tupao", "church"], ["banco", "bank (Spanish loan)"], ["ñemuha", "shop"]],
  sum: "Moõpa oĩ banco? (where is the bank?); Aháta tupaópe (I’ll go to church); -pe = to, in: táva → távape (in town).",
  body: ["**Where is …?**: *Moõpa oĩ* + place?: *Moõpa oĩ banco?*", "**To / in**: *-pe* (*-me* after a nasal word): *távape*, *tupaópe*.", "**Going**: *Aha* (I go), *Aháta* (I will go): *Aháta távape*."],
  ex: [["Moõpa oĩ banco?", "Where is the bank?"], ["Ko’ẽrõ aháta távape.", "Tomorrow I’ll go to town."]],
  drills: [{ p: "town: ___", a: ["táva", "tava"] }, { p: "church: ___", a: ["tupao"] }, { p: "shop: ___", a: ["ñemuha", "nemuha"] }] });

export const EXT_TOPICS_58 = { tet, ilo, hil, hmn, br, fj, gn };
