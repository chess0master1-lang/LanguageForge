// Body and emergency units for Setswana, Sesotho, Sepedi and siSwati.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function pair(id, nBody, nHelp, b, h) {
  const BODY = "Name parts of the body and say what hurts.";
  const HELP = "Call for help, phone the police and say you are lost.";
  return {
    units: [{ n: nBody, level: "A2", title: b.title, goal: BODY, can: b.can }, { n: nHelp, level: "A2", title: h.title, goal: HELP, can: h.can }],
    vocab: [...b.words.map(([t, g]) => V(t, g, "n", "health", nBody)), ...h.words.map(([t, g, pos]) => V(t, g, pos || "n", "health", nHelp))],
    grammar: [
      { id: `${id}-topic-body`, u: nBody, level: "A2", title: "The body and what hurts", summary: b.sum, body: b.body, examples: b.ex, drills: b.drills },
      { id: `${id}-topic-emergency`, u: nHelp, level: "A2", title: "Emergencies", summary: h.sum, body: h.body, examples: h.ex, drills: h.drills },
    ],
    dialogues: [],
  };
}

const tn = pair("tn", 21, 22,
  { title: "Mmele: the body", can: ["Say Lonao lwa me lo botlhoko", "Say Tlhapa diatla"],
    words: [["mmele", "body"], ["seatla", "hand (pl. diatla)"], ["letsogo", "arm"], ["lonao", "foot"], ["leitlho", "eye"], ["tsebe", "ear"], ["molomo", "mouth"], ["leino", "tooth"]],
    sum: "Lonao lwa me lo botlhoko (my foot hurts); Leino la me le botlhoko (my tooth hurts); Tlhapa diatla (wash your hands).",
    body: ["**What hurts**: body part + *-a me* (my, agreeing with the noun) + *botlhoko*: *lonao lwa me*, *leino la me*.", "**Plurals** follow the class: *seatla → diatla*, *leitlho → matlho*, *leino → meno*.", "**Washing**: *Tlhapa diatla*."],
    ex: [["Leino la me le botlhoko.", "My tooth hurts."], ["Tlhapa diatla pele o ja.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["seatla"] }, { p: "eye: ___", a: ["leitlho"] }, { p: "tooth: ___", a: ["leino"] }] },
  { title: "Thuso! Emergencies", can: ["Say Leletsa mapodise!", "Say Ke latlhegile"],
    words: [["thuso", "help"], ["mapodise", "police"], ["molelo", "fire"], ["kotsi", "accident; danger"]],
    sum: "Nthuseng! (help me!); Leletsa mapodise! (call the police!); Go diragetse kotsi (there’s been an accident); Ke latlhegile (I’m lost).",
    body: ["**Help**: *Nthuseng!* (help me!).", "**Calling**: *Leletsa mapodise!*", "**What happened**: *Go diragetse kotsi*, *Molelo!* (fire!); *Ke latlhegile* (I’m lost)."],
    ex: [["Nthuseng, ke latlhegile!", "Help me, I’m lost!"], ["Go diragetse kotsi, leletsa mapodise!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["mapodise"] }, { p: "fire: ___", a: ["molelo"] }, { p: "accident: ___", a: ["kotsi"] }] });

const st = pair("st", 20, 21,
  { title: "Mmele: the body", can: ["Say Leoto la ka le a opa", "Say Hlatswa matsoho"],
    words: [["mmele", "body"], ["letsoho", "hand; arm (pl. matsoho)"], ["leoto", "foot; leg"], ["leihlo", "eye"], ["tsebe", "ear"], ["molomo", "mouth"], ["nko", "nose"], ["leino", "tooth"]],
    sum: "Leoto la ka le a opa (my leg hurts); Leino la ka le a opa (my tooth aches); Hlatswa matsoho (wash your hands).",
    body: ["**What hurts**: body part + *la ka* (my) + *le a opa* (aches).", "**Plurals**: *letsoho → matsoho*, *leihlo → mahlo*, *leino → meno*.", "**Washing**: *Hlatswa matsoho*."],
    ex: [["Leino la ka le a opa.", "My tooth aches."], ["Hlatswa matsoho pele o ja.", "Wash your hands before you eat."]],
    drills: [{ p: "hand, arm: ___", a: ["letsoho"] }, { p: "eye: ___", a: ["leihlo"] }, { p: "tooth: ___", a: ["leino"] }] },
  { title: "Thuso! Emergencies", can: ["Say Letsetsa mapolesa!", "Say Ke lahlehile"],
    words: [["thuso", "help"], ["mapolesa", "police"], ["mollo", "fire"], ["kotsi", "accident; danger"]],
    sum: "Nthuseng! (help me!); Letsetsa mapolesa! (call the police!); Ho bile le kotsi (there’s been an accident); Ke lahlehile (I’m lost).",
    body: ["**Help**: *Nthuseng!*", "**Calling**: *Letsetsa mapolesa!*", "**What happened**: *Ho bile le kotsi*, *Mollo!* (fire!); *Ke lahlehile* (I’m lost)."],
    ex: [["Nthuseng, ke lahlehile!", "Help me, I’m lost!"], ["Ho bile le kotsi, letsetsa mapolesa!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["mapolesa"] }, { p: "fire: ___", a: ["mollo"] }, { p: "accident: ___", a: ["kotsi"] }] });

const nso = pair("nso", 20, 21,
  { title: "Mmele: the body", can: ["Say Leoto la ka le a bohloka", "Say Hlapa diatla"],
    words: [["mmele", "body"], ["seatla", "hand (pl. diatla)"], ["leoto", "foot; leg"], ["leihlo", "eye"], ["tsebe", "ear"], ["molomo", "mouth"], ["nko", "nose"], ["leino", "tooth"]],
    sum: "Leoto la ka le a bohloka (my leg hurts); Leino la ka le a bohloka (my tooth hurts); Hlapa diatla (wash your hands).",
    body: ["**What hurts**: body part + *la ka* (my) + *le a bohloka*.", "**Plurals**: *seatla → diatla*, *leihlo → mahlo*, *leino → meno*.", "**Washing**: *Hlapa diatla*."],
    ex: [["Leino la ka le a bohloka.", "My tooth hurts."], ["Hlapa diatla pele o eja.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["seatla"] }, { p: "eye: ___", a: ["leihlo"] }, { p: "tooth: ___", a: ["leino"] }] },
  { title: "Thušo! Emergencies", can: ["Say Leletšang maphodisa!", "Say Ke timetše"],
    words: [["thušo", "help"], ["maphodisa", "police"], ["mollo", "fire"], ["kotsi", "accident; danger"]],
    sum: "Nthušeng! (help me!); Leletšang maphodisa! (call the police!); Go bile le kotsi (there’s been an accident); Ke timetše (I’m lost).",
    body: ["**Help**: *Nthušeng!*", "**Calling**: *Leletšang maphodisa!*", "**What happened**: *Go bile le kotsi*, *Mollo!* (fire!); *Ke timetše* (I’m lost)."],
    ex: [["Nthušeng, ke timetše!", "Help me, I’m lost!"], ["Go bile le kotsi, leletšang maphodisa!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["maphodisa"] }, { p: "fire: ___", a: ["mollo"] }, { p: "accident: ___", a: ["kotsi"] }] });

const ss = pair("ss", 20, 21,
  { title: "Umtimba: the body", can: ["Say Lunyawo lwami luyabuhlungu", "Say Geza tandla"],
    words: [["umtimba", "body"], ["sandla", "hand (pl. tandla)"], ["lunyawo", "foot"], ["liso", "eye (pl. emehlo)"], ["indlebe", "ear"], ["umlomo", "mouth"], ["litinyo", "tooth"]],
    sum: "Lunyawo lwami luyabuhlungu (my foot hurts); Litinyo lami liyabuhlungu (my tooth hurts); Geza tandla (wash your hands).",
    body: ["**What hurts**: body part + *-ami* (my, agreeing) + *-yabuhlungu*: *lunyawo lwami luyabuhlungu*, *litinyo lami liyabuhlungu*.", "**Plurals**: *sandla → tandla*, *liso → emehlo*.", "**Washing**: *Geza tandla*."],
    ex: [["Litinyo lami liyabuhlungu.", "My tooth hurts."], ["Geza tandla ngaphambi kwekudla.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["sandla"] }, { p: "eye: ___", a: ["liso"] }, { p: "tooth: ___", a: ["litinyo"] }] },
  { title: "Ngisite! Emergencies", can: ["Say Shayela emaphoyisa!", "Say Ngilahlekile"],
    words: [["lusito", "help"], ["emaphoyisa", "police"], ["umlilo", "fire"], ["ingoti", "accident"]],
    sum: "Ngisite! (help me!); Shayela emaphoyisa! (call the police!); Kwenteke ingoti (there’s been an accident); Ngilahlekile (I’m lost).",
    body: ["**Help**: *Ngisite!*", "**Calling**: *Shayela emaphoyisa!*", "**What happened**: *Kwenteke ingoti*, *Umlilo!* (fire!); *Ngilahlekile* (I’m lost)."],
    ex: [["Ngisite, ngilahlekile!", "Help me, I’m lost!"], ["Kwenteke ingoti, shayela emaphoyisa!", "There’s been an accident; call the police!"]],
    drills: [{ p: "police: ___", a: ["emaphoyisa"] }, { p: "fire: ___", a: ["umlilo"] }, { p: "accident: ___", a: ["ingoti"] }] });

export const EXT_TOPICS_52 = { tn, st, nso, ss };
