// Body, eating-out and emergency units for Catalan; places-in-town and sport units for Welsh, Irish, Swahili and Esperanto.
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

const BODY = "Name parts of the body and say what hurts.";
const FOOD = "Ask for the menu, order, say the food is good and pay.";
const HELP = "Call for help, phone the police and say you are lost.";
const PLACES = "Name places in town, ask where they are and say where you are going.";
const SPORT = "Talk about sports you play and watch, and about your team.";

const ca = topics("ca", [
  { n: 32, key: "body", cat: "health", title: "El cos: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say Em fa mal el peu", "Say Renta’t les mans"],
    words: [["cos", "body"], ["mà", "hand (pl. mans)"], ["peu", "foot"], ["ull", "eye"], ["orella", "ear"], ["nas", "nose"], ["dent", "tooth (feminine)"]],
    sum: "Em fa mal el peu (my foot hurts); Em fan mal les dents (my teeth hurt); Renta’t les mans (wash your hands).",
    body: ["**What hurts**: *Em fa mal* + *el / la* + body part; plural *Em fan mal* + *els / les*: *Em fan mal els ulls*.", "**No “my”** with body parts: *Em fa mal el peu*, not *el meu peu*.", "**Gender**: *la dent* is feminine in Catalan."],
    ex: [["Em fa mal el peu des d’ahir.", "My foot has hurt since yesterday."], ["Renta’t les mans abans de dinar.", "Wash your hands before lunch."]],
    drills: [{ p: "hand: ___", a: ["mà", "ma"] }, { p: "eye: ___", a: ["ull"] }, { p: "ear: ___", a: ["orella"] }] },
  { n: 33, key: "restaurant", cat: "food", title: "Al restaurant: eating out", gtitle: "Eating out", goal: FOOD, can: ["Say La carta, si us plau", "Say És boníssim!", "Say El compte, si us plau"],
    words: [["restaurant", "restaurant"], ["carta", "menu"], ["cambrer", "waiter"], ["compte", "bill"], ["amanida", "salad"]],
    sum: "La carta, si us plau (the menu, please); Per a mi, una amanida (a salad for me); És boníssim! (it’s delicious!); El compte, si us plau (the bill, please).",
    body: ["**Asking**: *La carta, si us plau*, *El compte, si us plau*.", "**Ordering**: *Per a mi* + dish: *Per a mi, una amanida i aigua*.", "**Praise**: *-íssim* intensifies: *bo → boníssim* (delicious)."],
    ex: [["Cambrer, la carta, si us plau.", "Waiter, the menu, please."], ["Per a mi, una amanida i aigua.", "A salad and water for me."]],
    drills: [{ p: "menu: ___", a: ["carta"] }, { p: "waiter: ___", a: ["cambrer"] }, { p: "bill: ___", a: ["compte"] }] },
  { n: 34, key: "emergency", cat: "health", title: "Ajuda! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Say Truqueu a la policia!", "Say M’he perdut"],
    words: [["ajuda", "help"], ["policia", "police"], ["ambulància", "ambulance"], ["foc", "fire"], ["accident", "accident"]],
    sum: "Ajuda! / Socors! (help!); Truqueu a la policia! (call the police!); Hi ha hagut un accident (there’s been an accident); M’he perdut (I’m lost).",
    body: ["**Help**: *Ajuda!* or *Socors!*", "**Calling**: *Truqueu a la policia!*, *Truqueu una ambulància!*", "**What happened**: *Hi ha hagut un accident*, *Foc!* (fire!), *M’he perdut* (I’m lost)."],
    ex: [["Ajuda! M’he perdut.", "Help! I’m lost."], ["Hi ha hagut un accident, truqueu una ambulància!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["policia"] }, { p: "fire: ___", a: ["foc"] }, { p: "help: ___", a: ["ajuda"] }] },
]);

const cy = topics("cy", [
  { n: 35, key: "places", cat: "travel", title: "Yn y dref: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Ble mae’r banc?", "Say Dw i’n mynd i’r traeth"],
    words: [["banc", "bank"], ["swyddfa’r post", "post office"], ["eglwys", "church"], ["traeth", "beach"], ["llyfrgell", "library"]],
    sum: "Ble mae’r banc? (where is the bank?); Dw i’n mynd i’r traeth (I’m going to the beach); mae e wrth ymyl yr eglwys (it’s next to the church).",
    body: ["**Where is …?**: *Ble mae’r* + place: *Ble mae’r banc?*, *Ble mae’r llyfrgell?*", "**Going to the**: *i’r*: *Dw i’n mynd i’r traeth*.", "**Near**: *ar bwys* (southern usage) or *wrth ymyl* (next to): *wrth ymyl yr eglwys*."],
    ex: [["Esgusodwch fi, ble mae’r banc?", "Excuse me, where is the bank?"], ["Dw i’n mynd i’r traeth yfory.", "I’m going to the beach tomorrow."]],
    drills: [{ p: "bank: ___", a: ["banc"] }, { p: "beach: ___", a: ["traeth"] }, { p: "library: ___", a: ["llyfrgell"] }] },
  { n: 36, key: "sport", cat: "leisure", title: "Chwaraeon: sport", gtitle: "Sport and your team", goal: SPORT, can: ["Say Dw i’n hoffi chwarae rygbi", "Say Enillon ni!"],
    words: [["chwaraeon", "sport"], ["pêl-droed", "football"], ["rygbi", "rugby"], ["tîm", "team"], ["gêm", "game; match"], ["rhedeg", "to run", "v"], ["nofio", "to swim", "v"]],
    sum: "Dw i’n hoffi chwarae rygbi (I like playing rugby); Enillon ni! (we won!); Collon ni (we lost).",
    body: ["**Likes**: *Dw i’n hoffi* + verb-noun: *Dw i’n hoffi chwarae pêl-droed*, *Dw i’n hoffi nofio*.", "**Results**: *Enillon ni!* (we won!), *Collon ni* (we lost).", "**Rugby** is the national game; Wales play at the stadium in Cardiff."],
    ex: [["Dw i’n hoffi chwarae rygbi gyda fy ffrindiau.", "I like playing rugby with my friends."], ["Enillon ni ddoe!", "We won yesterday!"]],
    drills: [{ p: "team: ___", a: ["tîm", "tim"] }, { p: "game, match: ___", a: ["gêm", "gem"] }, { p: "to swim: ___", a: ["nofio"] }] },
]);

const ga = topics("ga", [
  { n: 35, key: "places", cat: "travel", title: "Sa bhaile mór: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Cá bhfuil an banc?", "Say Táim ag dul go dtí an trá"],
    words: [["banc", "bank"], ["oifig an phoist", "post office"], ["séipéal", "church"], ["trá", "beach"], ["leabharlann", "library"]],
    sum: "Cá bhfuil an banc? (where is the bank?); Táim ag dul go dtí an trá (I’m going to the beach); in aice leis an séipéal (next to the church).",
    body: ["**Where is …?**: *Cá bhfuil* + place: *Cá bhfuil an banc?*, *Cá bhfuil oifig an phoist?*", "**Going to**: *ag dul go dtí*: *Táim ag dul go dtí an leabharlann*.", "**Next to**: *in aice leis an* + place: *in aice leis an séipéal*."],
    ex: [["Gabh mo leithscéal, cá bhfuil an banc?", "Excuse me, where is the bank?"], ["Táim ag dul go dtí an trá amárach.", "I’m going to the beach tomorrow."]],
    drills: [{ p: "bank: ___", a: ["banc"] }, { p: "beach: ___", a: ["trá", "tra"] }, { p: "library: ___", a: ["leabharlann"] }] },
  { n: 36, key: "sport", cat: "leisure", title: "Spórt: sport", gtitle: "Sport and your team", goal: SPORT, can: ["Say Is maith liom peil a imirt", "Say Bhuaigh ár bhfoireann!"],
    words: [["spórt", "sport"], ["peil", "football (often Gaelic football)"], ["iománaíocht", "hurling"], ["foireann", "team"], ["cluiche", "game; match"], ["snámh", "swimming; to swim"]],
    sum: "Is maith liom peil a imirt (I like playing football); Bhuaigh ár bhfoireann! (our team won!); Chaill muid (we lost).",
    body: ["**Likes**: *Is maith liom* + noun + *a imirt*: *Is maith liom peil a imirt*; *Is maith liom snámh*.", "**Our** eclipses: *ár bhfoireann* (our team).", "**Gaelic games**: *peil* (Gaelic football) and *iománaíocht* (hurling) are organised by the GAA."],
    ex: [["Is maith liom iománaíocht a imirt.", "I like playing hurling."], ["Bhuaigh ár bhfoireann inné!", "Our team won yesterday!"]],
    drills: [{ p: "team: ___", a: ["foireann"] }, { p: "game, match: ___", a: ["cluiche"] }, { p: "hurling: ___", a: ["iománaíocht"] }] },
]);

const sw = topics("sw", [
  { n: 35, key: "places", cat: "travel", title: "Mjini: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Benki iko wapi?", "Say Naenda pwani"],
    words: [["benki", "bank"], ["posta", "post office"], ["kanisa", "church"], ["msikiti", "mosque"], ["pwani", "beach; coast"], ["maktaba", "library"]],
    sum: "Benki iko wapi? (where is the bank?); Naenda pwani (I’m going to the beach); iko karibu na msikiti (it’s near the mosque).",
    body: ["**Where is …?**: noun + *iko wapi?* (n-class) or *liko wapi?* (ji-/ma- class): *Benki iko wapi?*, *Kanisa liko wapi?*", "**Going**: *Naenda* + place: *Naenda posta*, *Naenda pwani*.", "**Near**: *karibu na*: *karibu na msikiti*."],
    ex: [["Samahani, benki iko wapi?", "Excuse me, where is the bank?"], ["Kesho tunaenda pwani.", "Tomorrow we’re going to the beach."]],
    drills: [{ p: "bank: ___", a: ["benki"] }, { p: "mosque: ___", a: ["msikiti"] }, { p: "library: ___", a: ["maktaba"] }] },
  { n: 36, key: "sport", cat: "leisure", title: "Michezo: sport", gtitle: "Sport and your team", goal: SPORT, can: ["Say Napenda kucheza mpira", "Say Timu yetu imeshinda!"],
    words: [["michezo", "sports; games"], ["mpira wa miguu", "football"], ["timu", "team"], ["mechi", "match"], ["uwanja", "stadium; sports field"], ["kukimbia", "to run", "v"], ["kuogelea", "to swim", "v"]],
    sum: "Napenda kucheza mpira (I like playing football); Timu yetu imeshinda! (our team has won!); Tumeshindwa (we lost).",
    body: ["**Likes**: *Napenda* + infinitive: *Napenda kucheza mpira*, *Napenda kuogelea*.", "**Results**: *Timu yetu imeshinda!* (our team has won!), *Tumeshindwa* (we lost).", "**Places**: *uwanja wa mpira* (football ground)."],
    ex: [["Napenda kucheza mpira na marafiki zangu.", "I like playing football with my friends."], ["Timu yetu imeshinda jana!", "Our team won yesterday!"]],
    drills: [{ p: "team: ___", a: ["timu"] }, { p: "match: ___", a: ["mechi"] }, { p: "to swim: ___", a: ["kuogelea"] }] },
]);

const eo = topics("eo", [
  { n: 35, key: "places", cat: "travel", title: "En la urbo: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Kie estas la banko?", "Say Mi iras al la strando"],
    words: [["banko", "bank"], ["poŝtoficejo", "post office"], ["preĝejo", "church"], ["strando", "beach"], ["biblioteko", "library"], ["urbocentro", "town centre"]],
    sum: "Kie estas la banko? (where is the bank?); Mi iras al la strando (I’m going to the beach); -ej- = place: preĝi (pray) → preĝejo (church).",
    body: ["**Where is …?**: *Kie estas la banko?*", "**Going**: *Mi iras al* + place, or with *-n*: *Mi iras en la urbocentron* (into the town centre).", "**-ej-** builds places: *poŝtoficejo* (post office), *preĝejo* (church)."],
    ex: [["Pardonu, kie estas la banko?", "Excuse me, where is the bank?"], ["Morgaŭ mi iros al la strando.", "Tomorrow I’ll go to the beach."]],
    drills: [{ p: "bank: ___", a: ["banko"] }, { p: "beach: ___", a: ["strando"] }, { p: "library: ___", a: ["biblioteko"] }] },
  { n: 36, key: "sport", cat: "leisure", title: "Sporto: sport", gtitle: "Sport and your team", goal: SPORT, can: ["Say Mi ŝatas ludi piedpilkon", "Say Nia teamo venkis!"],
    words: [["sporto", "sport"], ["piedpilko", "football"], ["teamo", "team"], ["matĉo", "match"], ["kuri", "to run", "v"], ["naĝi", "to swim", "v"]],
    sum: "Mi ŝatas ludi piedpilkon (I like playing football); Nia teamo venkis! (our team won!); Ni malvenkis (we lost).",
    body: ["**Likes**: *Mi ŝatas* + infinitive: *Mi ŝatas ludi piedpilkon*, *Mi ŝatas naĝi*.", "**Results**: *venki* (win), *malvenki* (lose): *Nia teamo venkis!*", "**Compounds**: *piedpilko* = *piedo* (foot) + *pilko* (ball)."],
    ex: [["Mi ŝatas ludi piedpilkon kun miaj amikoj.", "I like playing football with my friends."], ["Nia teamo venkis hieraŭ!", "Our team won yesterday!"]],
    drills: [{ p: "team: ___", a: ["teamo"] }, { p: "match: ___", a: ["matĉo", "matcxo", "matco"] }, { p: "to swim: ___", a: ["naĝi", "nagxi", "nagi"] }] },
]);

export const EXT_TOPICS_42 = { ca, cy, ga, sw, eo };
