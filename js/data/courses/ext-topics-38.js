// Restaurant and emergency units for thin Duolingo-language courses (Zulu, Haitian Creole, Hawaiian, Scottish Gaelic).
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

const FOOD = "Ask for the menu, order, say the food is good and pay.";
const HELP = "Call for help, phone the police and say you are lost.";

const zu = topics("zu", [
  { n: 35, key: "restaurant", cat: "food", title: "Erestorenti: eating out", gtitle: "Eating out", goal: FOOD, can: ["Say Ngicela imenyu", "Say Kumnandi!", "Say Ngicela ibhili"],
    words: [["imenyu", "menu"], ["uweta", "waiter"], ["ibhili", "bill"], ["isiphuzo", "drink"], ["kumnandi", "it’s delicious; it’s nice", "phrase"]],
    sum: "Ngicela imenyu (may I have the menu?); Ngicela isiphuzo (I’d like a drink); Kumnandi! (it’s delicious!); Ngicela ibhili (the bill, please).",
    body: ["**Asking politely**: *Ngicela* (I ask for) + noun: *Ngicela imenyu*, *Ngicela ibhili*.", "**Praise**: *Kumnandi!* (it’s delicious!), *Kumnandi kakhulu* (it’s very nice).", "**Waiter**: call *Uweta!* or simply raise your hand."],
    ex: [["Uweta, ngicela imenyu.", "Waiter, may I have the menu?"], ["Ukudla kumnandi kakhulu.", "The food is very delicious."]],
    drills: [{ p: "menu: ___", a: ["imenyu"] }, { p: "bill: ___", a: ["ibhili"] }, { p: "drink: ___", a: ["isiphuzo"] }] },
  { n: 36, key: "emergency", cat: "health", title: "Siza! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Shout Siza!", "Say Shayela amaphoyisa!", "Say Ngilahlekile"],
    words: [["amaphoyisa", "police"], ["i-ambulensi", "ambulance"], ["umlilo", "fire"], ["ingozi", "accident; danger"], ["ukusiza", "to help", "v"], ["ngilahlekile", "I’m lost", "phrase"]],
    sum: "Siza! (help!); Ngisize! (help me!); Shayela amaphoyisa! (call the police!); Kukhona ingozi (there has been an accident); Ngilahlekile (I’m lost).",
    body: ["**Help**: *Siza!* or *Ngisize!* (help me!).", "**Calling**: *Shayela amaphoyisa!* (call the police!), *Shayela i-ambulensi!* (call an ambulance!).", "**Saying what happened**: *Kukhona ingozi* (there’s been an accident), *Kukhona umlilo!* (there’s a fire!)."],
    ex: [["Ngisize, ngilahlekile!", "Help me, I’m lost!"], ["Kukhona ingozi, shayela i-ambulensi!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["amaphoyisa"] }, { p: "fire: ___", a: ["umlilo"] }, { p: "accident: ___", a: ["ingozi"] }] },
]);

const ht = topics("ht", [
  { n: 36, key: "restaurant", cat: "food", title: "Nan restoran: eating out", gtitle: "Eating out", goal: FOOD, can: ["Ask Ki sa w ap pran?", "Say Li bon anpil!", "Ask Konbyen mwen dwe w?"],
    words: [["meni", "menu"], ["sèvè", "waiter"], ["bwason", "drink"], ["dwe", "to owe", "v"]],
    sum: "Ki sa w ap pran? (what will you have?); Ban m meni an, tanpri (the menu, please); Li bon anpil! (it’s very good!); Konbyen mwen dwe w? (how much do I owe you?).",
    body: ["**Ordering**: *Ki sa w ap pran?* — *M ap pran diri ak pwa* (I’ll have rice and beans).", "**Asking**: *Ban m* + noun + *tanpri*: *Ban m meni an, tanpri*.", "**Paying**: *Konbyen mwen dwe w?* (how much do I owe you?)."],
    ex: [["Sèvè, ban m meni an, tanpri.", "Waiter, the menu, please."], ["Manje a bon anpil!", "The food is very good!"]],
    drills: [{ p: "menu: ___", a: ["meni"] }, { p: "drink: ___", a: ["bwason"] }, { p: "How much do I owe you?: Konbyen mwen ___ w?", a: ["dwe"] }] },
  { n: 37, key: "emergency", cat: "health", title: "Anmwe! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Shout Anmwe!", "Say Rele lapolis!", "Say Mwen pèdi"],
    words: [["anmwe", "help! (cry for help)", "interj"], ["lapolis", "police"], ["anbilans", "ambulance"], ["dife", "fire"], ["aksidan", "accident"], ["ede", "to help", "v"]],
    sum: "Anmwe! (help!); Ede m! (help me!); Rele lapolis! (call the police!); Gen yon aksidan (there’s been an accident); Mwen pèdi (I’m lost).",
    body: ["**Help**: *Anmwe!* is the cry for help; *Ede m!* (help me!).", "**Calling**: *Rele lapolis!* (call the police!), *Rele yon anbilans!* (call an ambulance!).", "**Saying what happened**: *Gen yon aksidan*, *Gen dife!* (there’s a fire!), *Mwen pèdi* (I’m lost)."],
    ex: [["Ede m, mwen pèdi!", "Help me, I’m lost!"], ["Gen yon aksidan, rele yon anbilans!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "police: ___", a: ["lapolis"] }, { p: "fire: ___", a: ["dife"] }, { p: "ambulance: ___", a: ["anbilans"] }] },
]);

const haw = topics("haw", [
  { n: 32, key: "emergency", cat: "health", title: "Kōkua! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Shout Kōkua!", "Say E kāhea i ka mākaʻi!", "Say Ua nalowale au"],
    words: [["mākaʻi", "police; police officer"], ["ahi", "fire"], ["pōʻino", "accident; misfortune"], ["kāhea", "to call", "v"], ["nalowale", "lost", "adj"]],
    sum: "Kōkua! (help!); E kāhea i ka mākaʻi! (call the police!); He ahi! (fire!); Ua nalowale au (I’m lost).",
    body: ["**Help**: *Kōkua!* (help!); *kōkua* is also everyday help and kindness.", "**Calling**: *E kāhea i ka mākaʻi!* (call the police!).", "**Saying what happened**: *He ahi!* (fire!), *Ua nalowale au* (I’m lost); *pōʻino* is an accident or misfortune."],
    ex: [["Kōkua! Ua nalowale au.", "Help! I’m lost."], ["E kāhea i ka mākaʻi!", "Call the police!"]],
    drills: [{ p: "police: ___", a: ["mākaʻi", "makai", "mākai"] }, { p: "fire: ___", a: ["ahi"] }, { p: "lost: ___", a: ["nalowale"] }] },
]);

const gd = topics("gd", [
  { n: 28, key: "emergency", cat: "health", title: "Cuidich mi! Emergencies", gtitle: "Emergencies", goal: HELP, can: ["Say Cuidich mi!", "Say Cuir fios air na poileis!", "Say Tha mi air chall"],
    words: [["poileas", "police"], ["carbad-eiridinn", "ambulance"], ["teine", "fire"], ["tubaist", "accident"], ["cuidich", "to help", "v"]],
    sum: "Cuidich mi! (help me!); Cuir fios air na poileis! (call the police!); Thachair tubaist (there’s been an accident); Tha mi air chall (I’m lost).",
    body: ["**Help**: *Cuidich mi!* (help me!).", "**Calling**: *Cuir fios air na poileis!* (call the police!), *Cuir fios air carbad-eiridinn!* (call an ambulance!).", "**Saying what happened**: *Thachair tubaist* (there’s been an accident), *Tha teine ann!* (there’s a fire!), *Tha mi air chall* (I’m lost)."],
    ex: [["Cuidich mi, tha mi air chall!", "Help me, I’m lost!"], ["Thachair tubaist, cuir fios air carbad-eiridinn!", "There’s been an accident; call an ambulance!"]],
    drills: [{ p: "fire: ___", a: ["teine"] }, { p: "accident: ___", a: ["tubaist"] }, { p: "Help me!: ___ mi!", a: ["cuidich", "Cuidich"] }] },
]);

export const EXT_TOPICS_38 = { zu, ht, haw, gd };
