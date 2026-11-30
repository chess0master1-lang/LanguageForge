// Body units for Scottish Gaelic and Guarani (Duolingo languages still thin in LanguageForge).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function body(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Name parts of the body and say what hurts.", can: s.can }],
    vocab: s.words.map(([t, g, pos]) => V(t, g, pos || "n", "health", n)),
    grammar: [{ id: `${id}-topic-body`, u: n, level: "A2", title: "The body and what hurts", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const gd = body("gd", 26, { title: "Am bodhaig: the body", can: ["Name the hands, feet and eyes", "Say Tha mo chas goirt"],
  words: [["bodhaig", "body"], ["làmh", "hand (pl. làmhan)"], ["cas", "foot; leg (pl. casan)"], ["sùil", "eye (pl. sùilean)"], ["cluas", "ear"], ["beul", "mouth"], ["sròn", "nose"]],
  sum: "Tha mo chas goirt (my leg is sore); Tha mo shùil goirt (my eye is sore); Nigh do làmhan (wash your hands).",
  body: ["**Sore**: *Tha mo* + body part (lenited) + *goirt*: *Tha mo chas goirt*, *Tha mo shùil goirt*, *Tha mo fhiacail goirt*.", "**Your**: *do* also lenites: *do làmh* (your hand), *do bheul* (your mouth).", "**Plurals** often add *-an*: *làmhan* (hands), *casan* (feet)."],
  ex: [["Tha mo chas goirt an-diugh.", "My leg is sore today."], ["Nigh do làmhan.", "Wash your hands."]],
  drills: [{ p: "hand: ___", a: ["làmh"] }, { p: "ear: ___", a: ["cluas"] }, { p: "nose: ___", a: ["sròn"] }] });

const gn = body("gn", 25, { title: "Che rete: the body", can: ["Name the hands, feet and eyes", "Say Che rãi rasy"],
  words: [["tete", "body (che rete: my body)"], ["jyva", "arm"], ["py", "foot"], ["nambi", "ear"], ["juru", "mouth"], ["tĩ", "nose"]],
  sum: "che po (my hand), che resa (my eye: tesa changes to resa); Che rãi rasy (my tooth hurts); Ejohéi nde po (wash your hands).",
  body: ["**What hurts**: *che* + body part + *rasy*: *Che py rasy* (my foot hurts), *Che rãi rasy* (my tooth hurts).", "**Changing first letter**: some nouns start with *t* alone but *r* after *che* or *nde*: *tesa → che resa*, *tãi → che rãi*, *tete → che rete*.", "**Commands**: *Ejohéi nde po* (wash your hands)."],
  ex: [["Che py rasy.", "My foot hurts."], ["Ejohéi nde po.", "Wash your hands."]],
  drills: [{ p: "hand: ___", a: ["po"] }, { p: "foot: ___", a: ["py"] }, { p: "my eye: che ___", a: ["resa"] }] });

export const EXT_TOPICS_36 = { gd, gn };
