// Places-in-town units for Kinyarwanda, Kirundi, Lingala, Wolof, Twi, Setswana, Sesotho, Sepedi and siSwati.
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

const rw = places("rw", 24, { title: "Mu mujyi: places in town", can: ["Ask Banki iri he?", "Say Ngiye ku isoko"],
  words: [["umujyi", "town; city"], ["banki", "bank"], ["iposita", "post office"], ["kiliziya", "church (Catholic)"], ["umusigiti", "mosque"]],
  sum: "Banki iri he? (where is the bank?); Ngiye ku isoko (I’m going to the market); iri hafi ya kiliziya (it’s near the church).",
  body: ["**Where is …?**: place + *iri he?*: *Banki iri he?*", "**Going**: *Ngiye ku* + place: *Ngiye ku isoko*, *Ngiye mu mujyi* (into town).", "**Near**: *hafi ya*: *hafi ya kiliziya*."],
  ex: [["Mbabarira, banki iri he?", "Excuse me, where is the bank?"], ["Ejo ngiye mu mujyi.", "Tomorrow I’m going into town."]],
  drills: [{ p: "bank: ___", a: ["banki"] }, { p: "town: ___", a: ["umujyi"] }, { p: "mosque: ___", a: ["umusigiti"] }] });

const rn = places("rn", 22, { title: "Mu gisagara: places in town", can: ["Ask Ibanki iri hehe?", "Say Ndagiye ku isoko"],
  words: [["igisagara", "town"], ["ibanki", "bank"], ["iposita", "post office"], ["ekeleziya", "church"], ["umusigiti", "mosque"]],
  sum: "Ibanki iri hehe? (where is the bank?); Ndagiye ku isoko (I’m going to the market); iri hafi y’ekeleziya (it’s near the church).",
  body: ["**Where is …?**: place + *iri hehe?*: *Ibanki iri hehe?*", "**Going**: *Ndagiye ku* + place: *Ndagiye ku isoko*, *Ndagiye mu gisagara*.", "**Near**: *hafi ya*: *hafi y’ekeleziya*."],
  ex: [["Mbabarira, ibanki iri hehe?", "Excuse me, where is the bank?"], ["Ejo ndagiye mu gisagara.", "Tomorrow I’m going to town."]],
  drills: [{ p: "bank: ___", a: ["ibanki"] }, { p: "town: ___", a: ["igisagara"] }, { p: "church: ___", a: ["ekeleziya"] }] });

const ln = places("ln", 24, { title: "Na engumba: places in town", can: ["Ask Banki ezali wapi?", "Say Nazali kokende na zando"],
  words: [["engumba", "town; city"], ["banki", "bank"], ["posita", "post office"], ["ndako-Nzambe", "church (house of God)"]],
  sum: "Banki ezali wapi? (where is the bank?); Nazali kokende na zando (I’m going to the market); ezali pene na ndako-Nzambe (it’s near the church).",
  body: ["**Where is …?**: place + *ezali wapi?*: *Banki ezali wapi?*", "**Going**: *Nazali kokende na* + place: *na zando*, *na engumba*.", "**Near**: *pene na*: *pene na ndako-Nzambe*; Kinshasa lies on the *ebale* Congo."],
  ex: [["Bolimbisi, banki ezali wapi?", "Excuse me, where is the bank?"], ["Lobi nakokende na engumba.", "Tomorrow I’ll go to town."]],
  drills: [{ p: "bank: ___", a: ["banki"] }, { p: "town: ___", a: ["engumba"] }, { p: "river: ___", a: ["ebale"] }] });

const wo = places("wo", 23, { title: "Ci dëkk bi: places in town", can: ["Ask Fan la bànk bi nekk?", "Say Dama dem géej"],
  words: [["bànk", "bank"], ["jàngu", "church"], ["jumaa", "mosque"]],
  sum: "Fan la bànk bi nekk? (where is the bank?); Dama dem géej (I’m going to the beach); Mu ngi ci wetu jumaa ji (it’s next to the mosque).",
  body: ["**Where is …?**: *Fan la* + place + *nekk?*: *Fan la bànk bi nekk?*", "**Going**: *Dama dem* + place: *Dama dem géej*, *Dama dem marse*.", "**Next to**: *ci wetu*: *ci wetu jumaa ji*."],
  ex: [["Baal ma, fan la bànk bi nekk?", "Excuse me, where is the bank?"], ["Dibéer dinanu dem géej.", "On Sunday we’ll go to the beach."]],
  drills: [{ p: "bank: ___", a: ["bànk", "bank"] }, { p: "mosque: ___", a: ["jumaa"] }, { p: "sea, beach: ___", a: ["géej", "geej"] }] });

const tw = places("tw", 23, { title: "Kurow no mu: places in town", can: ["Ask Sikakorabea no wɔ he?", "Say Merekɔ mpoano"],
  words: [["kurow", "town"], ["sikakorabea", "bank"], ["asɔredan", "church"], ["mpoano", "beach; seaside"]],
  sum: "Sikakorabea no wɔ he? (where is the bank?); Merekɔ mpoano (I’m going to the beach); Ɛbɛn asɔredan no (it’s near the church).",
  body: ["**Where is …?**: place + *no wɔ he?*: *Sikakorabea no wɔ he?*", "**Going**: *Merekɔ* + place: *Merekɔ mpoano*, *Merekɔ dwam*.", "**Near**: *Ɛbɛn* + place: *Ɛbɛn asɔredan no*."],
  ex: [["Mepa wo kyɛw, sikakorabea no wɔ he?", "Please, where is the bank?"], ["Kwasiada yɛrekɔ mpoano.", "On Sunday we’re going to the beach."]],
  drills: [{ p: "bank: ___", a: ["sikakorabea"] }, { p: "church: ___", a: ["asɔredan", "asoredan"] }, { p: "beach: ___", a: ["mpoano"] }] });

const tn = places("tn", 23, { title: "Mo toropong: places in town", can: ["Ask Banka e kae?", "Say Ke ya kwa mmarakeng"],
  words: [["toropo", "town"], ["banka", "bank"], ["poso", "post office"], ["kereke", "church"]],
  sum: "Banka e kae? (where is the bank?); Ke ya kwa mmarakeng (I’m going to the market); E gaufi le kereke (it’s near the church).",
  body: ["**Where is …?**: place + *e kae?*: *Banka e kae?*", "**Going**: *Ke ya kwa* + place: *Ke ya kwa toropong* (to town).", "**Near**: *gaufi le*: *gaufi le kereke*."],
  ex: [["Intshwarele, banka e kae?", "Excuse me, where is the bank?"], ["Ka moso ke ya toropong.", "Tomorrow I’m going to town."]],
  drills: [{ p: "bank: ___", a: ["banka"] }, { p: "church: ___", a: ["kereke"] }, { p: "town: ___", a: ["toropo"] }] });

const st = places("st", 22, { title: "Toropong: places in town", can: ["Ask Banka e kae?", "Say Ke ya mmarakeng"],
  words: [["toropo", "town"], ["banka", "bank"], ["poso", "post office"], ["kereke", "church"]],
  sum: "Banka e kae? (where is the bank?); Ke ya mmarakeng (I’m going to the market); E haufi le kereke (it’s near the church).",
  body: ["**Where is …?**: place + *e kae?*: *Banka e kae?*", "**Going**: *Ke ya* + place with *-ng*: *toropo → toropong*, *maraka → mmarakeng*.", "**Near**: *haufi le*: *haufi le kereke*."],
  ex: [["Ntshwarele, banka e kae?", "Excuse me, where is the bank?"], ["Hosane ke ya toropong.", "Tomorrow I’m going to town."]],
  drills: [{ p: "bank: ___", a: ["banka"] }, { p: "church: ___", a: ["kereke"] }, { p: "post office: ___", a: ["poso"] }] });

const nso = places("nso", 22, { title: "Toropong: places in town", can: ["Ask Panka e kae?", "Say Ke ya mmarakeng"],
  words: [["toropo", "town"], ["panka", "bank"], ["poso", "post office"], ["kereke", "church"]],
  sum: "Panka e kae? (where is the bank?); Ke ya mmarakeng (I’m going to the market); E kgauswi le kereke (it’s near the church).",
  body: ["**Where is …?**: place + *e kae?*: *Panka e kae?*", "**Going**: *Ke ya* + place with *-ng*: *toropong*, *mmarakeng*.", "**Near**: *kgauswi le*: *kgauswi le kereke*."],
  ex: [["Ntshwarele, panka e kae?", "Excuse me, where is the bank?"], ["Gosasa ke ya toropong.", "Tomorrow I’m going to town."]],
  drills: [{ p: "bank: ___", a: ["panka"] }, { p: "church: ___", a: ["kereke"] }, { p: "town: ___", a: ["toropo"] }] });

const ss = places("ss", 22, { title: "Edolobheni: places in town", can: ["Ask Liphi libhange?", "Say Ngiya emakethe"],
  words: [["lidolobha", "town"], ["libhange", "bank"], ["emaposi", "post office"], ["libandla", "church (congregation)"]],
  sum: "Liphi libhange? (where is the bank?); Ngiya emakethe (I’m going to the market); Liseduze nelibandla (it’s near the church).",
  body: ["**Where is …?**: *-phi* agrees with the noun: *Liphi libhange?*", "**Going**: *Ngiya* + place in the locative: *emakethe*, *edolobheni*.", "**Near**: *seduze ne-*: *seduze nelibandla*."],
  ex: [["Ngicolisa, liphi libhange?", "Excuse me, where is the bank?"], ["Kusasa ngiya edolobheni.", "Tomorrow I’m going to town."]],
  drills: [{ p: "bank: ___", a: ["libhange"] }, { p: "town: ___", a: ["lidolobha"] }, { p: "church: ___", a: ["libandla"] }] });

export const EXT_TOPICS_57 = { rw, rn, ln, wo, tw, tn, st, nso, ss };
