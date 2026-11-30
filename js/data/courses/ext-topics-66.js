// Eating-out units for Setswana, Sesotho, Sepedi, siSwati, Kirundi, Krio and Breton.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function food(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Order food, say it is tasty and ask the price.", can: s.can }],
    vocab: s.words.map(([t, g, pos]) => V(t, g, pos || "n", "food", n)),
    grammar: [{ id: `${id}-topic-restaurant`, u: n, level: "A2", title: "Eating out", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const tn = food("tn", 25, { title: "Dijo: eating out", can: ["Say Ke batla bogobe le nama", "Say Go monate!", "Ask Ke bokae?"],
  words: [["monate", "nice; tasty", "adj"]],
  sum: "Ke batla bogobe le nama (I want porridge and meat); Go monate! (it’s nice!); Ke bokae? (how much is it?).",
  body: ["**Wanting**: *Ke batla* + food.", "**Praise**: *Go monate!*", "**Price**: *Ke bokae?*"],
  ex: [["Ke batla bogobe le nama.", "I want porridge and meat."], ["Dijo di monate thata!", "The food is very tasty!"]],
  drills: [{ p: "porridge: ___", a: ["bogobe"] }, { p: "nice, tasty: ___", a: ["monate"] }, { p: "How much is it?: Ke ___?", a: ["bokae"] }] });

const st = food("st", 24, { title: "Dijo: eating out", can: ["Say Ke batla papa le nama", "Say Ho monate!", "Ask Ke bokae?"],
  words: [["monate", "nice; tasty", "adj"]],
  sum: "Ke batla papa le nama (I want maize porridge and meat); Ho monate! (it’s nice!); Ke bokae? (how much is it?).",
  body: ["**Wanting**: *Ke batla* + food.", "**Praise**: *Ho monate!*", "**Papa**: stiff maize porridge, the everyday staple."],
  ex: [["Ke batla papa le nama.", "I want maize porridge and meat."], ["Dijo di monate haholo!", "The food is very tasty!"]],
  drills: [{ p: "maize porridge: ___", a: ["papa"] }, { p: "nice, tasty: ___", a: ["monate"] }, { p: "How much is it?: Ke ___?", a: ["bokae"] }] });

const nso = food("nso", 24, { title: "Dijo: eating out", can: ["Say Ke nyaka bogobe le nama", "Say Go bose!", "Ask Ke bokae?"],
  words: [["bose", "nice; tasty", "adj"]],
  sum: "Ke nyaka bogobe le nama (I want porridge and meat); Go bose! (it’s nice!); Ke bokae? (how much is it?).",
  body: ["**Wanting**: *Ke nyaka* + food.", "**Praise**: *Go bose!*", "**Price**: *Ke bokae?*"],
  ex: [["Ke nyaka bogobe le nama.", "I want porridge and meat."], ["Dijo di bose kudu!", "The food is very tasty!"]],
  drills: [{ p: "porridge: ___", a: ["bogobe"] }, { p: "nice, tasty: ___", a: ["bose"] }, { p: "How much is it?: Ke ___?", a: ["bokae"] }] });

const ss = food("ss", 24, { title: "Kudla: eating out", can: ["Say Ngifuna lipharishi nenyama", "Say Kumnandzi!", "Ask Malini?"],
  words: [["kumnandzi", "it’s nice; tasty", "phrase"]],
  sum: "Ngifuna lipharishi nenyama (I want porridge and meat); Kumnandzi! (it’s nice!); Malini? (how much?).",
  body: ["**Wanting**: *Ngifuna* + food.", "**Praise**: *Kumnandzi!*", "**Price**: *Malini?*"],
  ex: [["Ngifuna lipharishi nenyama.", "I want porridge and meat."], ["Kudla kumnandzi kakhulu!", "The food is very tasty!"]],
  drills: [{ p: "porridge: ___", a: ["lipharishi"] }, { p: "It’s nice!: ___", a: ["kumnandzi"] }, { p: "How much?: ___", a: ["malini", "Malini"] }] });

const rn = food("rn", 24, { title: "Mu resitora: eating out", can: ["Say Ndashaka ibiharage n’umuceri", "Say Biraryoshe!", "Ask Ni angahe?"],
  words: [["umuceri", "rice"], ["kuryoha", "to be tasty", "v"]],
  sum: "Ndashaka ibiharage n’umuceri (I want beans and rice); Biraryoshe! (it’s tasty!); Ni angahe? (how much is it?).",
  body: ["**Wanting**: *Ndashaka* + food.", "**Praise**: *Biraryoshe!* (from *kuryoha*).", "**Price**: *Ni angahe?*"],
  ex: [["Ndashaka ibiharage n’umuceri.", "I want beans and rice."], ["Biraryoshe cane!", "It’s very tasty!"]],
  drills: [{ p: "beans: ___", a: ["ibiharage"] }, { p: "rice: ___", a: ["umuceri"] }, { p: "How much is it?: Ni ___?", a: ["angahe"] }] });

const kri = food("kri", 20, { title: "Chɔp: eating out", can: ["Say A want rɛs ɛn plasas", "Say I swit!", "Ask Na omɔs?"],
  words: [["chɔp", "food; to eat"], ["swit", "tasty; sweet", "adj"]],
  sum: "A want rɛs ɛn plasas (I want rice and plasas); I swit! (it’s tasty!); Na omɔs? (how much?).",
  body: ["**Wanting**: *A want* + food.", "**Praise**: *I swit!*, *I swit pas!* (it’s really tasty!).", "**Price**: *Na omɔs?*"],
  ex: [["A want rɛs ɛn plasas.", "I want rice and plasas."], ["Di chɔp swit pas!", "The food is really tasty!"]],
  drills: [{ p: "food: ___", a: ["chɔp", "chop"] }, { p: "tasty: ___", a: ["swit"] }] });

const br = food("br", 26, { title: "Er preti: eating out", can: ["Say Me a garfe krampouezh", "Say Mat-tre eo!", "Ask Pegement eo?"],
  words: [["preti", "restaurant"], ["mat-tre", "very good", "adj"]],
  sum: "Me a garfe krampouezh (I’d like crêpes); Mat-tre eo! (it’s very good!); Pegement eo? (how much is it?).",
  body: ["**Ordering**: *Me a garfe* + dish (I would like).", "**Praise**: *Mat-tre eo!*", "**Krampouezh**: Breton crêpes and buckwheat galettes."],
  ex: [["Me a garfe krampouezh ha sistr.", "I’d like crêpes and cider."], ["Mat-tre eo!", "It’s very good!"]],
  drills: [{ p: "restaurant: ___", a: ["preti"] }, { p: "crêpes: ___", a: ["krampouezh"] }, { p: "How much is it?: ___ eo?", a: ["pegement", "Pegement"] }] });

export const EXT_TOPICS_66 = { tn, st, nso, ss, rn, kri, br };
