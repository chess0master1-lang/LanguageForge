// Clothes units for ten newer courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function clothes(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Name clothes, including traditional dress, and say what you put on and take off.", can: s.can }],
    vocab: s.words.map(([t, g, pos]) => V(t, g, pos || "n", "clothes", n)),
    grammar: [{ id: `${id}-topic-clothes`, u: n, level: "A2", title: "Wearing, putting on and taking off", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const hmn = clothes("hmn", 19, { title: "Khaub ncaws: clothes", can: ["Say Kuv hnav tsho tshiab", "Say Hle koj khau", "Talk about New Year clothes"],
  words: [["khaub ncaws", "clothes"], ["tsho", "shirt; top"], ["ris", "trousers"], ["khau", "shoes"], ["kaus mom", "hat"], ["hnav", "to wear; to put on", "v"], ["hle", "to take off", "v"]],
  sum: "hnav (wear, put on): Kuv hnav tsho tshiab (I’m wearing a new shirt); hle (take off): Hle koj khau (take off your shoes).",
  body: ["**Wearing**: *hnav*: *Kuv hnav tsho tshiab*, *Nws hnav kaus mom* (he’s wearing a hat).", "**Taking off**: *hle*: *Hle koj khau*.", "**New Year**: at *Noj Peb Caug* people wear embroidered clothes with silver jewellery."],
  ex: [["Kuv hnav tsho tshiab rau Noj Peb Caug.", "I’m wearing new clothes for the New Year."], ["Hle koj khau.", "Take off your shoes."]],
  drills: [{ p: "to wear: ___", a: ["hnav"] }, { p: "shoes: ___", a: ["khau"] }, { p: "Take off your shoes: ___ koj khau", a: ["hle", "Hle"] }] });

const rn = clothes("rn", 19, { title: "Impuzu: clothes", can: ["Say Nambaye ishati", "Say Kuramwo ibirato", "Name everyday clothes"],
  words: [["impuzu", "clothes"], ["ishati", "shirt"], ["ipantalo", "trousers"], ["ibirato", "shoes"], ["ingofero", "hat"], ["kwambara", "to wear; to put on", "v"]],
  sum: "kwambara (wear): Nambaye ishati (I’m wearing a shirt); gukuramwo (take off): Kuramwo ibirato (take off your shoes).",
  body: ["**Wearing**: *kwambara*: *Nambaye ishati* (I have put on: I’m wearing a shirt).", "**Taking off**: *gukuramwo*: *Kuramwo ibirato*.", "**Dress**: women often wear the wrap *imvutano* for celebrations."],
  ex: [["Uyu munsi nambaye ishati nshasha.", "Today I’m wearing a new shirt."], ["Kuramwo ibirato.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["impuzu"] }, { p: "shoes: ___", a: ["ibirato"] }, { p: "shirt: ___", a: ["ishati"] }] });

const ss = clothes("ss", 19, { title: "Timphahla: clothes", can: ["Say Ngigcoke lihembe", "Say Khumula ticatfulo", "Name the lihiya"],
  words: [["timphahla", "clothes"], ["lihembe", "shirt"], ["libhulukwe", "trousers"], ["ticatfulo", "shoes"], ["sigcoko", "hat"], ["lihiya", "lihiya (printed cloth wrap)"]],
  sum: "kugcoka (wear): Ngigcoke lihembe (I’m wearing a shirt); kukhumula (take off): Khumula ticatfulo (take off your shoes).",
  body: ["**Wearing**: *kugcoka*: *Ngigcoke lihembe*, *Ugcoke lihiya* (she’s wearing a lihiya).", "**Taking off**: *kukhumula*: *Khumula ticatfulo*.", "**Swazi dress**: the printed *lihiya* cloth is worn at ceremonies such as *Umhlanga*."],
  ex: [["Lamuhla ngigcoke lihembe lelisha.", "Today I’m wearing a new shirt."], ["Khumula ticatfulo.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["timphahla"] }, { p: "shoes: ___", a: ["ticatfulo"] }, { p: "Take off your shoes: ___ ticatfulo", a: ["khumula", "Khumula"] }] });

const tet = clothes("tet", 19, { title: "Roupa: clothes", can: ["Say Ha'u hatais kamiza mutin", "Say Hasai ó-nia sapatu", "Name the tais"],
  words: [["roupa", "clothes"], ["kamiza", "shirt"], ["kalsa", "trousers"], ["sapatu", "shoes"], ["xapeu", "hat"], ["tais", "tais (hand-woven cloth)"], ["hatais", "to wear; to put on", "v"]],
  sum: "hatais (wear): Ha'u hatais kamiza mutin (I’m wearing a white shirt); hasai (take off): Hasai ó-nia sapatu (take off your shoes).",
  body: ["**Wearing**: *hatais*: *Ha'u hatais kamiza mutin*.", "**Taking off**: *hasai*: *Hasai ó-nia sapatu*.", "**Tais**: hand-woven cloth, given as a gift of honour and worn at ceremonies."],
  ex: [["Ohin ha'u hatais kamiza foun.", "Today I’m wearing a new shirt."], ["Hasai ó-nia sapatu.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["roupa"] }, { p: "shoes: ___", a: ["sapatu"] }, { p: "woven cloth: ___", a: ["tais"] }] });

const ilo = clothes("ilo", 19, { title: "Bado: clothes", can: ["Say Isuotmo ti dyaket", "Say Ikkatem ti sapatosmo", "Name inabel cloth"],
  words: [["bado", "clothes"], ["pantalon", "trousers"], ["sapatos", "shoes"], ["kallugong", "hat"], ["dyaket", "jacket"], ["inabel", "inabel (Ilocano woven cloth)"]],
  sum: "isuot (put on): Isuotmo ti dyaket (put on your jacket); ikkaten (take off): Ikkatem ti sapatosmo (take off your shoes).",
  body: ["**Putting on**: *isuot*: *Isuotmo ti dyaket* (put on your jacket).", "**Taking off**: *ikkaten*: *Ikkatem ti sapatosmo*.", "**Inabel**: the hand-woven cotton of the Ilocos, used for blankets and clothing."],
  ex: [["Isuotmo ti dyaket, nalam-ek.", "Put on your jacket, it’s cold."], ["Ikkatem ti sapatosmo.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["bado"] }, { p: "shoes: ___", a: ["sapatos"] }, { p: "hat: ___", a: ["kallugong"] }] });

const hil = clothes("hil", 19, { title: "Bayo: clothes", can: ["Say Isuksok ang imo dyaket", "Say Huboa ang imo sapatos", "Name everyday clothes"],
  words: [["bayo", "clothes; shirt"], ["kamiseta", "T-shirt"], ["pantalon", "trousers"], ["sapatos", "shoes"], ["kalo", "hat"], ["dyaket", "jacket"]],
  sum: "suksok (put on): Isuksok ang imo dyaket (put on your jacket); hubo (take off): Huboa ang imo sapatos (take off your shoes).",
  body: ["**Putting on**: *suksok*: *Isuksok ang imo dyaket*.", "**Taking off**: *hubo*: *Huboa ang imo sapatos*.", "**Festival dress**: at Dinagyang, dancers wear colourful costumes and face paint."],
  ex: [["Isuksok ang imo dyaket, matugnaw.", "Put on your jacket, it’s cold."], ["Huboa ang imo sapatos.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["bayo"] }, { p: "shoes: ___", a: ["sapatos"] }, { p: "hat: ___", a: ["kalo"] }] });

const pap = clothes("pap", 19, { title: "Paña: clothes", can: ["Say Mi ta bisti un hèmpi blanku", "Say Kita bo sapatu", "Name everyday clothes"],
  words: [["paña", "clothes"], ["hèmpi", "shirt"], ["karson", "trousers"], ["sapatu", "shoes"], ["sombré", "hat"], ["bisti", "to wear; to dress", "v"], ["kita", "to take off; to remove", "v"]],
  sum: "bisti (wear): Mi ta bisti un hèmpi blanku (I’m wearing a white shirt); kita (take off): Kita bo sapatu (take off your shoes).",
  body: ["**Wearing**: *bisti*: *Mi ta bisti un hèmpi blanku*.", "**Taking off**: *kita*: *Kita bo sapatu*.", "**Dress for the heat**: light *paña* and a *sombré* (hat) against the sun."],
  ex: [["Mi ta bisti un hèmpi blanku.", "I’m wearing a white shirt."], ["Kita bo sapatu.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["paña", "pana"] }, { p: "to wear: ___", a: ["bisti"] }, { p: "Take off your shoes: ___ bo sapatu", a: ["kita", "Kita"] }] });

const mfe = clothes("mfe", 19, { title: "Lenz: clothes", can: ["Say Mo met enn simiz", "Say Tir to soulie", "Name everyday clothes"],
  words: [["lenz", "clothes"], ["simiz", "shirt"], ["pantalon", "trousers"], ["soulie", "shoes"], ["sapo", "hat"], ["met", "to put on", "v"], ["tir", "to take off; to pull", "v"]],
  sum: "met (put on): Mo met enn simiz (I put on a shirt); tir (take off): Tir to soulie (take off your shoes).",
  body: ["**Putting on**: *met*: *Mo met enn simiz*, *Li met enn sapo* (she puts on a hat).", "**Taking off**: *tir*: *Tir to soulie*.", "**Dress**: saris and kurtas are worn for many celebrations, reflecting the island’s mixed heritage."],
  ex: [["Mo met enn simiz blan.", "I put on a white shirt."], ["Tir to soulie.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["lenz"] }, { p: "shoes: ___", a: ["soulie"] }, { p: "Take off your shoes: ___ to soulie", a: ["tir", "Tir"] }] });

const gcf = clothes("gcf", 19, { title: "Rad: clothes", can: ["Say Mwen ka mété on chimiz", "Say Tiré soulyé a'w", "Name the madras"],
  words: [["rad", "clothes"], ["chimiz", "shirt"], ["pantalon", "trousers"], ["soulyé", "shoes"], ["chapo", "hat"], ["madras", "madras (checked cotton cloth)"], ["mété", "to put on", "v"]],
  sum: "mété (put on): Mwen ka mété on chimiz (I’m putting on a shirt); tiré (take off): Tiré soulyé a'w (take off your shoes).",
  body: ["**Putting on**: *mété*: *Mwen ka mété on chimiz*.", "**Taking off**: *tiré*: *Tiré soulyé a'w*.", "**Madras**: the bright checked cloth used for traditional dresses and head-ties."],
  ex: [["Jodi-a mwen ka mété on chimiz blan.", "Today I’m putting on a white shirt."], ["Tiré soulyé a'w.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["rad"] }, { p: "shoes: ___", a: ["soulyé", "soulye"] }, { p: "to put on: ___", a: ["mété", "mete"] }] });

const kea = clothes("kea", 19, { title: "Ropa: clothes", can: ["Say N bisti kamiza branku", "Say Tira bu sapatu", "Name panu di téra"],
  words: [["ropa", "clothes"], ["kamiza", "shirt"], ["kalsa", "trousers"], ["sapatu", "shoes"], ["txapéu", "hat"], ["panu di téra", "panu di téra (hand-woven cloth)"], ["bisti", "to wear; to put on", "v"]],
  sum: "bisti (wear): N bisti kamiza branku (I put on a white shirt); tira (take off): Tira bu sapatu (take off your shoes).",
  body: ["**Wearing**: *bisti*: *N bisti kamiza branku*.", "**Taking off**: *tira*: *Tira bu sapatu*.", "**Panu di téra**: the traditional hand-woven cloth of Santiago, worn by women."],
  ex: [["Oji N bisti kamiza branku.", "Today I put on a white shirt."], ["Tira bu sapatu.", "Take off your shoes."]],
  drills: [{ p: "clothes: ___", a: ["ropa"] }, { p: "shoes: ___", a: ["sapatu"] }, { p: "to wear: ___", a: ["bisti"] }] });

export const EXT_TOPICS_33 = { hmn, rn, ss, tet, ilo, hil, pap, mfe, gcf, kea };
