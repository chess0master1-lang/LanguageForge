// Getting around, the body, eating out and emergencies for Welsh, Irish and Swahili.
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

const TRAVEL = "Buy a ticket, ask where a bus or train goes and when it leaves.";
const BODY = "Name parts of the body and say what hurts.";
const FOOD = "Ask for the menu, order, say the food is good and pay.";
const HELP = "Call for help, phone the police and say you are lost.";

const cy = topics("cy", [
  { n: 31, key: "travel", cat: "travel", title: "Ar y trên: getting around", gtitle: "Getting around: tickets and timetables", goal: TRAVEL, can: ["Say Tocyn dwyffordd i Gaerdydd", "Ask Pryd mae’r trên nesa?"],
    words: [["trên", "train"], ["tocyn", "ticket"], ["awyren", "aeroplane"], ["tacsi", "taxi"], ["platfform", "platform"]],
    sum: "Tocyn dwyffordd i Gaerdydd, os gwelwch yn dda (a return ticket to Cardiff, please); Pryd mae’r trên nesa? (when is the next train?); i + soft mutation: Caerdydd → i Gaerdydd.",
    body: ["**Tickets**: *tocyn unffordd* (single), *tocyn dwyffordd* (return): *Tocyn dwyffordd i Gaerdydd, os gwelwch yn dda*.", "**i (to)** causes soft mutation: *i Gaerdydd*, *i Fangor*, *i Ddolgellau*.", "**When?**: *Pryd mae’r trên nesa?*; *Ydy’r bws ’ma’n mynd i Fangor?* (does this bus go to Bangor?)."],
    ex: [["Tocyn dwyffordd i Gaerdydd, os gwelwch yn dda.", "A return ticket to Cardiff, please."], ["Pryd mae’r trên nesa i Fangor?", "When is the next train to Bangor?"]],
    drills: [{ p: "ticket: ___", a: ["tocyn"] }, { p: "train: ___", a: ["trên"] }, { p: "to Cardiff: i ___", a: ["Gaerdydd", "gaerdydd"] }] },
  { n: 32, key: "body", cat: "health", title: "Y corff: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Name the hands, feet and eyes", "Say Mae fy nghoes i’n brifo"],
    words: [["corff", "body"], ["llaw", "hand (pl. dwylo)"], ["troed", "foot (pl. traed)"], ["coes", "leg"], ["llygad", "eye"], ["clust", "ear"], ["trwyn", "nose"]],
    sum: "Mae fy nghoes i’n brifo (my leg hurts); Mae gen i ddannodd (I’ve got toothache); Golchwch eich dwylo (wash your hands).",
    body: ["**What hurts**: *Mae fy* + body part (nasal mutation) + *i’n brifo*: *Mae fy nghoes i’n brifo*, *Mae fy nhroed i’n brifo*.", "**Aches**: *Mae gen i ddannodd* (toothache), *Mae gen i gur pen* (a headache).", "**Pairs**: *llaw → dwylo* (two hands), *troed → traed*."],
    ex: [["Mae fy nghoes i’n brifo.", "My leg hurts."], ["Golchwch eich dwylo.", "Wash your hands."]],
    drills: [{ p: "hand: ___", a: ["llaw"] }, { p: "eye: ___", a: ["llygad"] }, { p: "tooth: ___", a: ["dant"] }] },
  { n: 33, key: "restaurant", cat: "food", title: "Yn y bwyty: eating out", gtitle: "Eating out", goal: FOOD, can: ["Ask Ga i’r fwydlen?", "Say Mae hwn yn flasus iawn", "Ask Ga i’r bil?"],
    words: [["bwyty", "restaurant"], ["bwydlen", "menu"], ["gweinydd", "waiter"], ["bil", "bill"], ["blasus", "tasty", "adj"]],
    sum: "Ga i’r fwydlen, os gwelwch yn dda? (may I have the menu, please?); Mae hwn yn flasus iawn (this is very tasty); Ga i’r bil? (may I have the bill?).",
    body: ["**Asking**: *Ga i* + noun? (may I have …?): *Ga i’r fwydlen?*, *Ga i’r bil?*; *bwydlen* is feminine, so *y fwydlen*.", "**Ordering**: *Ga i* + dish (soft mutation): *Ga i gawl?* (may I have soup?).", "**Praise**: *Mae hwn yn flasus iawn* (*yn* mutates *blasus → flasus*)."],
    ex: [["Ga i’r fwydlen, os gwelwch yn dda?", "May I have the menu, please?"], ["Mae’r cawl yn flasus iawn.", "The soup is very tasty."]],
    drills: [{ p: "menu: ___", a: ["bwydlen"] }, { p: "restaurant: ___", a: ["bwyty"] }, { p: "tasty: ___", a: ["blasus"] }] },
  { n: 34, key: "emergency", cat: "health", title: "Argyfwng! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Say Ffoniwch yr heddlu!", "Say Dw i ar goll"],
    words: [["argyfwng", "emergency"], ["heddlu", "police"], ["ambiwlans", "ambulance"], ["tân", "fire"], ["damwain", "accident"]],
    sum: "Help! (help!); Ffoniwch yr heddlu! (phone the police!); Mae damwain wedi bod (there’s been an accident); Dw i ar goll (I’m lost).",
    body: ["**Calling**: *Ffoniwch yr heddlu!*, *Ffoniwch ambiwlans!*", "**What happened**: *Mae damwain wedi bod* (there’s been an accident), *Tân!* (fire!).", "**Lost**: *Dw i ar goll* (I’m lost)."],
    ex: [["Help! Dw i ar goll.", "Help! I’m lost."], ["Mae damwain wedi bod, ffoniwch ambiwlans!", "There’s been an accident; phone an ambulance!"]],
    drills: [{ p: "police: ___", a: ["heddlu"] }, { p: "fire: ___", a: ["tân", "tan"] }, { p: "accident: ___", a: ["damwain"] }] },
]);

const ga = topics("ga", [
  { n: 31, key: "travel", cat: "travel", title: "Ar an traein: getting around", gtitle: "Getting around: tickets and timetables", goal: TRAVEL, can: ["Say Ticéad fillte go Gaillimh", "Ask Cén t-am a fhágann an traein?"],
    words: [["traein", "train"], ["ticéad", "ticket"], ["eitleán", "aeroplane"], ["tacsaí", "taxi"], ["ardán", "platform"]],
    sum: "Ticéad fillte go Gaillimh, le do thoil (a return ticket to Galway, please); Cén t-am a fhágann an traein? (what time does the train leave?); An dtéann an bus seo go Corcaigh? (does this bus go to Cork?).",
    body: ["**Tickets**: *ticéad singil* (single), *ticéad fillte* (return): *Ticéad fillte go Gaillimh, le do thoil*.", "**Times**: *Cén t-am a fhágann an traein?* (what time does the train leave?).", "**Questions with An**: *An* eclipses the verb: *An dtéann an bus seo go Corcaigh?*"],
    ex: [["Ticéad fillte go Gaillimh, le do thoil.", "A return ticket to Galway, please."], ["An dtéann an bus seo go Corcaigh?", "Does this bus go to Cork?"]],
    drills: [{ p: "ticket: ___", a: ["ticéad"] }, { p: "train: ___", a: ["traein"] }, { p: "return ticket: ticéad ___", a: ["fillte"] }] },
  { n: 32, key: "body", cat: "health", title: "An corp: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Name the hands, feet and eyes", "Say Tá pian i mo chos"],
    words: [["corp", "body"], ["lámh", "hand; arm"], ["cos", "foot; leg"], ["súil", "eye"], ["cluas", "ear"], ["srón", "nose"]],
    sum: "Tá pian i mo chos (I have a pain in my leg); Tá tinneas fiacaile orm (I have toothache); Nigh do lámha (wash your hands).",
    body: ["**Pain**: *Tá pian i mo* + body part (lenited): *Tá pian i mo chos*, *Tá pian i mo lámh*.", "**Aches** are “on” you: *Tá tinneas fiacaile orm* (toothache), *Tá tinneas cinn orm* (a headache).", "**Plurals**: *lámh → lámha*, *súil → súile*, *cos → cosa*."],
    ex: [["Tá pian i mo chos.", "I have a pain in my leg."], ["Nigh do lámha.", "Wash your hands."]],
    drills: [{ p: "hand: ___", a: ["lámh"] }, { p: "eye: ___", a: ["súil"] }, { p: "tooth: ___", a: ["fiacail"] }] },
  { n: 33, key: "restaurant", cat: "food", title: "Sa bhialann: eating out", gtitle: "Eating out", goal: FOOD, can: ["Ask for the biachlár", "Say Tá sé an-bhlasta", "Say An bille, le do thoil"],
    words: [["bialann", "restaurant"], ["biachlár", "menu"], ["freastalaí", "waiter"], ["bille", "bill"], ["blasta", "tasty", "adj"]],
    sum: "An bhféadfainn an biachlár a fháil, le do thoil? (could I have the menu, please?); Tá sé an-bhlasta (it’s very tasty); An bille, le do thoil (the bill, please).",
    body: ["**Asking**: *An bhféadfainn* + noun + *a fháil?* (could I get …?): *An bhféadfainn an biachlár a fháil?*", "**Ordering**: *Ba mhaith liom* + dish: *Ba mhaith liom anraith* (I’d like soup).", "**Praise**: *an-* (very) lenites: *blasta → an-bhlasta*."],
    ex: [["Ba mhaith liom anraith, le do thoil.", "I’d like soup, please."], ["Tá an bia an-bhlasta.", "The food is very tasty."]],
    drills: [{ p: "menu: ___", a: ["biachlár"] }, { p: "restaurant: ___", a: ["bialann"] }, { p: "tasty: ___", a: ["blasta"] }] },
  { n: 34, key: "emergency", cat: "health", title: "Cabhair! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Say Glaoigh ar na gardaí!", "Say Tá mé caillte"],
    words: [["éigeandáil", "emergency"], ["gardaí", "police (in Ireland)"], ["otharcharr", "ambulance"], ["tine", "fire"], ["timpiste", "accident"]],
    sum: "Cabhair! (help!); Glaoigh ar na gardaí! (call the police!); Bhí timpiste ann (there’s been an accident); Tá mé caillte (I’m lost).",
    body: ["**Calling**: *Glaoigh ar na gardaí!*, *Glaoigh ar otharcharr!* (call an ambulance!).", "**What happened**: *Bhí timpiste ann* (there was an accident), *Tine!* (fire!).", "**Lost**: *Tá mé caillte* (I’m lost)."],
    ex: [["Cabhair! Tá mé caillte.", "Help! I’m lost."], ["Bhí timpiste ann, glaoigh ar otharcharr!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "fire: ___", a: ["tine"] }, { p: "accident: ___", a: ["timpiste"] }, { p: "ambulance: ___", a: ["otharcharr"] }] },
]);

const sw = topics("sw", [
  { n: 31, key: "travel", cat: "travel", title: "Matatu na daladala: getting around", gtitle: "Getting around: transport and fares", goal: TRAVEL, can: ["Ask Gari hili linaenda wapi?", "Ask Nauli ni shilingi ngapi?", "Say Nashuka hapa"],
    words: [["matatu", "matatu (shared minibus, Kenya)"], ["daladala", "daladala (shared minibus, Tanzania)"], ["treni", "train"], ["tiketi", "ticket"], ["nauli", "fare"], ["kituo", "stop; station"], ["kushuka", "to get off; to go down", "v"]],
    sum: "Gari hili linaenda wapi? (where is this vehicle going?); Nauli ni shilingi ngapi? (how many shillings is the fare?); Nashuka hapa (I’m getting off here).",
    body: ["**Asking**: *Gari hili linaenda wapi?* (*gari* is in the ji-/ma- class, so *hili* and *li-*).", "**Fares**: *Nauli ni shilingi ngapi?*; the conductor collects the fare on board.", "**Getting off**: *Nashuka hapa* (I’m getting off here) or ask the conductor *Nishushe hapa* (let me off here)."],
    ex: [["Gari hili linaenda Mombasa?", "Is this vehicle going to Mombasa?"], ["Nashuka kituo kijacho.", "I’m getting off at the next stop."]],
    drills: [{ p: "fare: ___", a: ["nauli"] }, { p: "ticket: ___", a: ["tiketi"] }, { p: "stop, station: ___", a: ["kituo"] }] },
  { n: 32, key: "body", cat: "health", title: "Mwili: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Name the hands, feet and eyes", "Say Mguu wangu unaniuma"],
    words: [["mwili", "body"], ["mkono", "hand; arm (pl. mikono)"], ["mguu", "leg; foot (pl. miguu)"], ["jicho", "eye (pl. macho)"], ["sikio", "ear (pl. masikio)"], ["pua", "nose"]],
    sum: "Mguu wangu unaniuma (my leg hurts); Jino linaniuma (I have toothache); Nawa mikono (wash your hands).",
    body: ["**What hurts**: body part + *-na-ni-uma* with the noun’s class: *Mguu wangu unaniuma*, *Jino linaniuma*, *Kichwa kinaniuma*.", "**Plurals** follow the class: *mkono → mikono*, *jicho → macho*, *jino → meno*.", "**Washing**: *kunawa* is washing hands or face: *Nawa mikono*."],
    ex: [["Mguu wangu unaniuma tangu jana.", "My leg has hurt since yesterday."], ["Nawa mikono kabla ya kula.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["mkono"] }, { p: "eye: ___", a: ["jicho"] }, { p: "tooth: ___", a: ["jino"] }] },
  { n: 33, key: "restaurant", cat: "food", title: "Mgahawani: eating out", gtitle: "Eating out", goal: FOOD, can: ["Say Naomba menyu", "Say Chakula ni kitamu sana", "Say Naomba bili"],
    words: [["mgahawa", "restaurant; café"], ["menyu", "menu"], ["mhudumu", "waiter; attendant"], ["bili", "bill"], ["kitamu", "tasty; delicious", "adj"]],
    sum: "Naomba menyu (may I have the menu?); Chakula ni kitamu sana (the food is very tasty); Naomba bili (the bill, please).",
    body: ["**Asking politely**: *Naomba* (I request) + noun: *Naomba menyu*, *Naomba maji*, *Naomba bili*.", "**Ordering**: *Nitakula wali na maharage* (I’ll have rice and beans).", "**Praise**: *tamu* agrees with the noun: *chakula kitamu*, *chai tamu*."],
    ex: [["Mhudumu, naomba menyu.", "Waiter, may I have the menu?"], ["Chakula ni kitamu sana.", "The food is very tasty."]],
    drills: [{ p: "menu: ___", a: ["menyu"] }, { p: "restaurant: ___", a: ["mgahawa"] }, { p: "bill: ___", a: ["bili"] }] },
  { n: 34, key: "emergency", cat: "health", title: "Msaada! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Say Nisaidie!", "Say Piga simu polisi!", "Say Nimepotea"],
    words: [["msaada", "help"], ["dharura", "emergency"], ["polisi", "police"], ["gari la wagonjwa", "ambulance"], ["ajali", "accident"]],
    sum: "Msaada! / Nisaidie! (help! / help me!); Piga simu polisi! (call the police!); Kumetokea ajali (there’s been an accident); Nimepotea (I’m lost).",
    body: ["**Help**: *Msaada!* (help!), *Nisaidie!* (help me!).", "**Calling**: *Piga simu polisi!*, *Ita gari la wagonjwa!* (call an ambulance!).", "**What happened**: *Kumetokea ajali* (there’s been an accident), *Moto!* (fire!), *Nimepotea* (I’m lost)."],
    ex: [["Nisaidie, nimepotea!", "Help me, I’m lost!"], ["Kumetokea ajali, ita gari la wagonjwa!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["polisi"] }, { p: "accident: ___", a: ["ajali"] }, { p: "emergency: ___", a: ["dharura"] }] },
]);

export const EXT_TOPICS_39 = { cy, ga, sw };
