// Places in town and sport units for thin Duolingo-language courses (Zulu, Haitian Creole, Hawaiian, Scottish Gaelic).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "A2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", s.cat, s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "A2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const PLACES = "Name places in town, ask where they are and say where you are going.";
const SPORT = "Talk about sports you play and watch, and about your team.";

const zu = topics("zu", [
  { n: 33, key: "places", cat: "travel", title: "Edolobheni: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Liphi ibhange?", "Say Ngiya esitolo"],
    words: [["ibhange", "bank"], ["isitolo", "shop"], ["iposi", "post office"], ["ibhishi", "beach"], ["irestorenti", "restaurant"]],
    sum: "Liphi ibhange? (where is the bank?); Ngiya esitolo (I’m going to the shop); e-…-ini = to, at, in: isitolo → esitolo, idolobha → edolobheni.",
    body: ["**Where is …?** agrees with the noun: *Liphi ibhange?* (class 5), *Siphi isitolo?* (class 7), *Iphi iposi?* (class 9).", "**To / at / in**: the locative changes the noun: *isitolo → esitolo*, *idolobha → edolobheni*, *ibhishi → ebhishi*.", "**Going**: *Ngiya* + place: *Ngiya ebhange*, *Ngiya ebhishi*."],
    ex: [["Uxolo, liphi ibhange?", "Excuse me, where is the bank?"], ["Namuhla ngiya ebhishi.", "Today I’m going to the beach."]],
    drills: [{ p: "bank: ___", a: ["ibhange"] }, { p: "shop: ___", a: ["isitolo"] }, { p: "I’m going to the shop: Ngiya ___", a: ["esitolo"] }] },
  { n: 34, key: "sport", cat: "leisure", title: "Ibhola: sport", gtitle: "Sport and your team", goal: SPORT, can: ["Say Ngithanda ukudlala ibhola", "Say Iqembu lethu liwinile"],
    words: [["umdlali", "player"], ["iqembu", "team"], ["inkundla", "sports ground; stadium"], ["ukugijima", "to run", "v"], ["ukubhukuda", "to swim", "v"]],
    sum: "Ngithanda ukudlala ibhola (I like playing football); Iqembu lethu liwinile (our team won); Umdlalo uqala nini? (when does the match start?).",
    body: ["**Likes**: *Ngithanda* + infinitive: *Ngithanda ukudlala ibhola*, *Ngithanda ukubhukuda*.", "**Results**: *Iqembu lethu liwinile* (our team won), *Sihlulwe* (we lost).", "**When**: *Umdlalo uqala nini?* (when does the match start?)."],
    ex: [["Ngithanda ukudlala ibhola nabangane bami.", "I like playing football with my friends."], ["Iqembu lethu liwinile izolo.", "Our team won yesterday."]],
    drills: [{ p: "team: ___", a: ["iqembu"] }, { p: "match: ___", a: ["umdlalo"] }, { p: "to run: ___", a: ["ukugijima"] }] },
]);

const ht = topics("ht", [
  { n: 34, key: "places", cat: "travel", title: "Nan vil la: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Kote bank lan ye?", "Say Mwen prale lapòs"],
    words: [["bank", "bank"], ["boutik", "small shop"], ["lapòs", "post office"], ["legliz", "church"], ["plaj", "beach"], ["restoran", "restaurant"]],
    sum: "Kote bank lan ye? (where is the bank?); Mwen prale lapòs (I’m going to the post office); Li toupre legliz la (it’s near the church).",
    body: ["**Where is …?**: *Kote* + place + *la / lan / a* + *ye?*: *Kote bank lan ye?*, *Kote plaj la ye?*", "**Going**: *Mwen prale* + place, with no word for “to”: *Mwen prale lapòs*, *Mwen prale lavil* (I’m going into town).", "**Near and far**: *toupre* (near), *lwen* (far): *Li toupre legliz la*."],
    ex: [["Eskize m, kote bank lan ye?", "Excuse me, where is the bank?"], ["Dimanch nou prale plaj.", "On Sunday we’re going to the beach."]],
    drills: [{ p: "bank: ___", a: ["bank"] }, { p: "post office: ___", a: ["lapòs"] }, { p: "beach: ___", a: ["plaj"] }] },
  { n: 35, key: "sport", cat: "leisure", title: "Foutbòl: sport", gtitle: "Sport and your team", goal: SPORT, can: ["Say Mwen renmen jwe foutbòl", "Say Ekip nou an genyen!"],
    words: [["match", "match; game"], ["ekip", "team"], ["estad", "stadium"], ["kouri", "to run", "v"], ["naje", "to swim", "v"]],
    sum: "Mwen renmen jwe foutbòl (I like playing football); Ekip nou an genyen! (our team won!); A ki lè match la ap kòmanse? (what time does the match start?).",
    body: ["**Likes**: *Mwen renmen* + verb: *Mwen renmen jwe foutbòl*, *Mwen renmen naje*.", "**Results**: *Ekip nou an genyen!* (our team won!), *Nou pèdi* (we lost).", "**When**: *A ki lè match la ap kòmanse?*"],
    ex: [["Mwen renmen jwe foutbòl ak zanmi m yo.", "I like playing football with my friends."], ["Ekip nou an genyen yè swa.", "Our team won last night."]],
    drills: [{ p: "team: ___", a: ["ekip"] }, { p: "to play: ___", a: ["jwe"] }, { p: "to swim: ___", a: ["naje"] }] },
]);

const haw = topics("haw", [
  { n: 31, key: "places", cat: "travel", title: "Ma ke kaona: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Aia i hea ka hale leka?", "Say E hele ana au i ke kahakai"],
    words: [["kaona", "town"], ["hale kūʻai", "store; shop"], ["hale leka", "post office"], ["panakō", "bank"], ["hale ʻaina", "restaurant"], ["hale pule", "church"], ["kahakai", "beach"]],
    sum: "Aia i hea ka hale leka? (where is the post office?); E hele ana au i ke kahakai (I’m going to the beach); Aia ma kahi kokoke (it’s nearby).",
    body: ["**Where is …?**: *Aia i hea* + place: *Aia i hea ka hale leka?*, *Aia i hea ka panakō?*", "**Hale** (house) builds many place words: *hale kūʻai* (store), *hale leka* (post office), *hale ʻaina* (restaurant), *hale pule* (church).", "**Going**: *E hele ana au i* + place: *E hele ana au i ke kahakai*."],
    ex: [["E kala mai, aia i hea ka hale leka?", "Excuse me, where is the post office?"], ["E hele ana au i ke kahakai.", "I’m going to the beach."]],
    drills: [{ p: "bank: ___", a: ["panakō", "panako"] }, { p: "beach: ___", a: ["kahakai"] }, { p: "post office: hale ___", a: ["leka"] }] },
]);

const gd = topics("gd", [
  { n: 27, key: "places", cat: "travel", title: "Sa bhaile: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Càite a bheil am banca?", "Say Tha mi a’ dol don bhùth"],
    words: [["banca", "bank"], ["oifis a’ phuist", "post office"], ["eaglais", "church"], ["taigh-bìdh", "restaurant"], ["tràigh", "beach"]],
    sum: "Càite a bheil am banca? (where is the bank?); Tha mi a’ dol don bhùth (I’m going to the shop); Tha e faisg air an eaglais (it’s near the church).",
    body: ["**Where is …?**: *Càite a bheil* + article + place: *Càite a bheil am banca?*, *Càite a bheil an tràigh?*", "**Going to**: *Tha mi a’ dol do* + place; *don* (to the) lenites: *don bhùth*, *don tràigh*.", "**Near**: *faisg air* (near), *fada bho* (far from)."],
    ex: [["Gabh mo leisgeul, càite a bheil am banca?", "Excuse me, where is the bank?"], ["Tha mi a’ dol don bhùth.", "I’m going to the shop."]],
    drills: [{ p: "bank: ___", a: ["banca"] }, { p: "shop: ___", a: ["bùth"] }, { p: "beach: ___", a: ["tràigh"] }] },
]);

export const EXT_TOPICS_37 = { zu, ht, haw, gd };
