// A body unit for Navajo (body parts are always possessed: shi- "my").
// Words are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

const nv = {
  units: [{ n: 9, level: "A2", title: "Shitsiitsʼiin neezgai: the body", goal: "Name parts of the body and say what hurts.", can: ["Say Shitsiitsʼiin neezgai", "Name your hands, feet, eyes and ears with shi-"] }],
  vocab: [
    V("shitsiitsʼiin", "my head", "n", "health", 9), V("shílaʼ", "my hand", "n", "health", 9), V("shikeeʼ", "my foot", "n", "health", 9), V("shinááʼ", "my eye", "n", "health", 9),
    V("shijaaʼ", "my ear", "n", "health", 9), V("shizééʼ", "my mouth", "n", "health", 9), V("shíchííh", "my nose", "n", "health", 9), V("shiwooʼ", "my tooth", "n", "health", 9), V("neezgai", "it hurts", "v", "health", 9),
  ],
  grammar: [{ id: "nv-topic-body", u: 9, level: "A2", title: "The body and what hurts", summary: "Shitsiitsʼiin neezgai (my head hurts); body parts always carry an owner: shílaʼ (my hand), nílaʼ (your hand), bílaʼ (his/her hand).",
    body: ["**Always possessed**: a body part is never said alone; it takes *shi-* (my), *ni-* (your) or *bi-* (his/her): *shílaʼ, nílaʼ, bílaʼ*.", "**What hurts**: body part + *neezgai*: *Shitsiitsʼiin neezgai* (my head hurts), *Shiwooʼ neezgai* (my tooth hurts).", "**Tone**: some prefixes take a high tone (*shí-*) before certain nouns: *shílaʼ*, *shíchííh*."],
    examples: [["Shitsiitsʼiin neezgai.", "My head hurts."], ["Shiwooʼ neezgai.", "My tooth hurts."]],
    drills: [{ p: "my hand: ___", a: ["shílaʼ", "shíla'", "shila'"] }, { p: "my foot: ___", a: ["shikeeʼ", "shikee'"] }, { p: "it hurts: ___", a: ["neezgai"] }] }],
  dialogues: [],
};

export const EXT_TOPICS_43 = { nv };
