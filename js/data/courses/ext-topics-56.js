// Places-in-town units for six creoles (Papiamento, Jamaican, Mauritian, Antillean, Krio, Cape Verdean) and Māori, Samoan, Tongan.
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

const pap = places("pap", 23, { title: "Den stat: places in town", can: ["Ask Unda e banko ta?", "Say Mi ta bai playa"],
  words: [["banko", "bank"], ["pòstkantor", "post office"], ["iglesia", "church"], ["playa", "beach"], ["biblioteka", "library"]],
  sum: "Unda e banko ta? (where is the bank?); Mi ta bai playa (I’m going to the beach); E ta banda di e iglesia (it’s next to the church).",
  body: ["**Where is …?**: *Unda* + place + *ta?*: *Unda e banko ta?*", "**Going**: *Mi ta bai* + place: *Mi ta bai playa*, *Mi ta bai pòstkantor*.", "**Next to**: *banda di*: *banda di e iglesia*."],
  ex: [["Dispensá, unda e banko ta?", "Excuse me, where is the bank?"], ["Djasabra nos ta bai playa.", "On Saturday we’re going to the beach."]],
  drills: [{ p: "bank: ___", a: ["banko"] }, { p: "beach: ___", a: ["playa"] }, { p: "church: ___", a: ["iglesia"] }] });

const jam = places("jam", 18, { title: "Inna town: places in town", can: ["Ask Weh di bank deh?", "Say Mi a go a beach"],
  words: [["bank", "bank"], ["post office", "post office"], ["chuch", "church"], ["beach", "beach"], ["square", "town square; town centre"]],
  sum: "Weh di bank deh? (where is the bank?); Mi a go a beach (I’m going to the beach); It deh nex to di chuch (it’s next to the church).",
  body: ["**Where is …?**: *Weh* + place + *deh?*: *Weh di bank deh?*", "**Going**: *Mi a go a* + place: *Mi a go a beach*, *Mi a go a town*.", "**Next to**: *nex to*: *nex to di chuch*."],
  ex: [["Excuse mi, weh di bank deh?", "Excuse me, where is the bank?"], ["Sunday wi a go a beach.", "On Sunday we’re going to the beach."]],
  drills: [{ p: "bank: ___", a: ["bank"] }, { p: "church: ___", a: ["chuch"] }, { p: "Where is the bank?: ___ di bank deh?", a: ["weh", "Weh"] }] });

const mfe = places("mfe", 23, { title: "Dan lavil: places in town", can: ["Ask Kot labank?", "Say Mo pe al laplaz"],
  words: [["labank", "bank"], ["lapos", "post office"], ["legliz", "church"], ["laplaz", "beach"], ["lavil", "town; city"]],
  sum: "Kot labank? (where is the bank?); Mo pe al laplaz (I’m going to the beach); Li pre ar legliz (it’s near the church).",
  body: ["**Where is …?**: *Kot* + place?: *Kot labank?*, *Kot lapos?*", "**Going**: *Mo pe al* + place: *Mo pe al laplaz*, *Mo pe al lavil*.", "**Near**: *pre ar*: *pre ar legliz*."],
  ex: [["Eskiz mwa, kot labank?", "Excuse me, where is the bank?"], ["Dimans nou pe al laplaz.", "On Sunday we’re going to the beach."]],
  drills: [{ p: "bank: ___", a: ["labank"] }, { p: "beach: ___", a: ["laplaz"] }, { p: "church: ___", a: ["legliz"] }] });

const gcf = places("gcf", 23, { title: "An lavil: places in town", can: ["Ask Koté labank yé?", "Say Mwen ka ay bò lanmè"],
  words: [["labank", "bank"], ["lapòs", "post office"], ["légliz", "church"], ["lanmè", "the sea"], ["lavil", "town; city"]],
  sum: "Koté labank yé? (where is the bank?); Mwen ka ay bò lanmè (I’m going to the seaside); I owa légliz (it’s near the church).",
  body: ["**Where is …?**: *Koté* + place + *yé?*: *Koté labank yé?*", "**Going**: *Mwen ka ay* + place: *Mwen ka ay lavil*; the beach is *bò lanmè* (by the sea).", "**Near**: *owa*: *owa légliz*."],
  ex: [["Eskizé mwen, koté labank yé?", "Excuse me, where is the bank?"], ["Dimanch nou ka ay bò lanmè.", "On Sunday we go to the seaside."]],
  drills: [{ p: "bank: ___", a: ["labank"] }, { p: "the sea: ___", a: ["lanmè", "lanme"] }, { p: "church: ___", a: ["légliz", "legliz"] }] });

const kri = places("kri", 18, { title: "Na tɔŋ: places in town", can: ["Ask Usay di bank de?", "Say A de go bich"],
  words: [["bank", "bank"], ["pɔsɔfis", "post office"], ["chɔch", "church"], ["mɔsk", "mosque"], ["bich", "beach"]],
  sum: "Usay di bank de? (where is the bank?); A de go bich (I’m going to the beach); I de nia di mɔsk (it’s near the mosque).",
  body: ["**Where is …?**: *Usay* + place + *de?*: *Usay di bank de?*", "**Going**: *A de go* + place: *A de go bich*, *A de go chɔch*.", "**Near**: *nia*: *nia di mɔsk*."],
  ex: [["Padi, usay di bank de?", "Friend, where is the bank?"], ["Sɔnde wi de go bich.", "On Sunday we’re going to the beach."]],
  drills: [{ p: "church: ___", a: ["chɔch", "choch"] }, { p: "mosque: ___", a: ["mɔsk", "mosk"] }, { p: "beach: ___", a: ["bich"] }] });

const kea = places("kea", 23, { title: "Na sidadi: places in town", can: ["Ask Undi ki banku sta?", "Say N sta bai praia"],
  words: [["banku", "bank"], ["korreiu", "post office"], ["igreja", "church"], ["praia", "beach"], ["sidadi", "town; city"]],
  sum: "Undi ki banku sta? (where is the bank?); N sta bai praia (I’m going to the beach); E sta pertu di igreja (it’s near the church).",
  body: ["**Where is …?**: *Undi ki* + place + *sta?*: *Undi ki banku sta?*", "**Going**: *N sta bai* + place: *N sta bai praia*.", "**Near**: *pertu di*: *pertu di igreja*. *Praia* is also the capital city."],
  ex: [["Diskulpa, undi ki banku sta?", "Excuse me, where is the bank?"], ["Dumingu nu ta bai praia.", "On Sunday we go to the beach."]],
  drills: [{ p: "bank: ___", a: ["banku"] }, { p: "beach: ___", a: ["praia"] }, { p: "church: ___", a: ["igreja"] }] });

const mi = places("mi", 25, { title: "I te tāone: places in town", can: ["Ask Kei hea te pēke?", "Say Kei te haere ahau ki te tātahi"],
  words: [["tāone", "town; city"], ["pēke", "bank"], ["poutāpeta", "post office"], ["whare karakia", "church"], ["tātahi", "beach"], ["whare pukapuka", "library"]],
  sum: "Kei hea te pēke? (where is the bank?); Kei te haere ahau ki te tātahi (I’m going to the beach); Kei te taha o te whare karakia (beside the church).",
  body: ["**Where is …?**: *Kei hea* + *te* + place?: *Kei hea te pēke?*", "**Going**: *Kei te haere ahau ki te* + place.", "**Beside**: *kei te taha o*: *kei te taha o te whare karakia*."],
  ex: [["Tēnā koe, kei hea te pēke?", "Excuse me, where is the bank?"], ["Āpōpō ka haere mātou ki te tātahi.", "Tomorrow we’ll go to the beach."]],
  drills: [{ p: "bank: ___", a: ["pēke", "peke"] }, { p: "beach: ___", a: ["tātahi", "tatahi"] }, { p: "library: whare ___", a: ["pukapuka"] }] });

const sm = places("sm", 23, { title: "I le taulaga: places in town", can: ["Ask O fea le faletupe?", "Say O lo'o ou alu i le matāfaga"],
  words: [["taulaga", "town"], ["faletupe", "bank"], ["falemeli", "post office"], ["falesā", "church"], ["matāfaga", "beach"]],
  sum: "O fea le faletupe? (where is the bank?); O lo'o ou alu i le matāfaga (I’m going to the beach); E latalata i le falesā (it’s near the church).",
  body: ["**Where is …?**: *O fea le* + place?: *O fea le faletupe?*", "**fale** (house) builds place words: *faletupe* (money house: bank), *falemeli* (post office), *falesā* (church).", "**Near**: *e latalata i*: *e latalata i le falesā*."],
  ex: [["Tulou, o fea le faletupe?", "Excuse me, where is the bank?"], ["O lo'o ou alu i le matāfaga.", "I’m going to the beach."]],
  drills: [{ p: "bank: ___", a: ["faletupe"] }, { p: "church: ___", a: ["falesā", "falesa"] }, { p: "beach: ___", a: ["matāfaga", "matafaga"] }] });

const to = places("to", 21, { title: "'I he kolo: places in town", can: ["Ask 'Oku 'i fē 'a e pangikē?", "Say 'Oku ou 'alu ki he matātahi"],
  words: [["kolo", "town; village"], ["pangikē", "bank"], ["falelotu", "church"], ["matātahi", "beach"], ["positi 'ōfisi", "post office"]],
  sum: "'Oku 'i fē 'a e pangikē? (where is the bank?); 'Oku ou 'alu ki he matātahi (I’m going to the beach); 'Oku ofi ki he falelotu (it’s near the church).",
  body: ["**Where is …?**: *'Oku 'i fē 'a e* + place?: *'Oku 'i fē 'a e pangikē?*", "**Going**: *'Oku ou 'alu ki he* + place.", "**Near**: *ofi ki he*: *ofi ki he falelotu*."],
  ex: [["Kātaki, 'oku 'i fē 'a e pangikē?", "Excuse me, where is the bank?"], ["'Oku ou 'alu ki he matātahi.", "I’m going to the beach."]],
  drills: [{ p: "bank: ___", a: ["pangikē", "pangike"] }, { p: "church: ___", a: ["falelotu"] }, { p: "beach: ___", a: ["matātahi", "matatahi"] }] });

export const EXT_TOPICS_56 = { pap, jam, mfe, gcf, kri, kea, mi, sm, to };
