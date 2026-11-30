// Eating-out units for Papiamento, Jamaican, Mauritian, Antillean and Cape Verdean creoles and Māori, Samoan, Tongan, Fijian.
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

const pap = food("pap", 25, { title: "Den restorant: eating out", can: ["Say Mi ke un pastechi", "Say E kuminda ta dushi!", "Say E kuenta, por fabor"],
  words: [["restorant", "restaurant"], ["karta", "menu; letter"], ["kuenta", "bill"], ["dushi", "delicious; sweet; lovely", "adj"], ["pastechi", "pastechi (filled pastry)"]],
  sum: "Mi ke un pastechi (I’d like a pastechi); E kuminda ta dushi! (the food is delicious!); E kuenta, por fabor (the bill, please).",
  body: ["**Ordering**: *Mi ke* + dish: *Mi ke un pastechi*.", "**Praise**: *dushi* means delicious, and also sweet or lovely; it is the island’s favourite word.", "**Paying**: *E kuenta, por fabor*."],
  ex: [["Mi ke un pastechi ku un awa.", "I’d like a pastechi and a water."], ["E kuminda ta dushi!", "The food is delicious!"]],
  drills: [{ p: "bill: ___", a: ["kuenta"] }, { p: "delicious: ___", a: ["dushi"] }, { p: "menu: ___", a: ["karta"] }] });

const jam = food("jam", 20, { title: "Cookshop: eating out", can: ["Say Mi waan rice an peas", "Say Di food nice!", "Ask How much fi pay?"],
  words: [["cookshop", "cookshop (local eatery)"], ["rice an peas", "rice and peas (rice cooked with kidney beans)"], ["bill", "bill"], ["nice", "tasty; nice", "adj"]],
  sum: "Mi waan rice an peas (I want rice and peas); Di food nice! (the food is tasty!); How much fi pay? (how much do I pay?).",
  body: ["**Ordering**: *Mi waan* + dish: *Mi waan rice an peas an chicken*.", "**Praise**: *Di food nice!*, *It sweet!*", "**Paying**: *How much fi pay?*"],
  ex: [["Mi waan rice an peas an chicken.", "I want rice and peas with chicken."], ["Di food nice bad!", "The food is really tasty!"]],
  drills: [{ p: "local eatery: ___", a: ["cookshop"] }, { p: "bill: ___", a: ["bill"] }, { p: "tasty: ___", a: ["nice"] }] });

const mfe = food("mfe", 25, { title: "Dan restoran: eating out", can: ["Say Mo anvi enn farata", "Say Li bon net!", "Ask Konbien sa?"],
  words: [["restoran", "restaurant"], ["meni", "menu"], ["garson", "waiter"], ["farata", "farata (flatbread)"]],
  sum: "Mo anvi enn farata (I’d like a farata); Li bon net! (it’s really good!); Konbien sa? (how much is that?).",
  body: ["**Ordering**: *Mo anvi* + dish: *Mo anvi enn farata*.", "**Praise**: *Li bon net!* (it’s really good!).", "**Paying**: *Konbien sa?*"],
  ex: [["Garson, mo anvi enn farata ek enn dite.", "Waiter, I’d like a farata and a tea."], ["Li bon net!", "It’s really good!"]],
  drills: [{ p: "menu: ___", a: ["meni"] }, { p: "waiter: ___", a: ["garson"] }, { p: "How much is that?: ___ sa?", a: ["konbien", "Konbien"] }] });

const gcf = food("gcf", 25, { title: "An restoran: eating out", can: ["Say Ban mwen on bokit", "Say Sa bon!", "Ask Konbyen sa yé?"],
  words: [["restoran", "restaurant"], ["sèvè", "waiter"], ["bokit", "bokit (fried bread sandwich)"]],
  sum: "Ban mwen on bokit (give me a bokit); Sa bon! (it’s good!); Konbyen sa yé? (how much is it?).",
  body: ["**Ordering**: *Ban mwen* + dish: *Ban mwen on bokit*.", "**Praise**: *Sa bon!*, *Sa bon menm!* (it’s really good!).", "**Paying**: *Konbyen sa yé?*"],
  ex: [["Ban mwen on bokit é on ji, souplé.", "Give me a bokit and a juice, please."], ["Sa bon menm!", "It’s really good!"]],
  drills: [{ p: "restaurant: ___", a: ["restoran"] }, { p: "waiter: ___", a: ["sèvè", "seve"] }, { p: "It’s good!: Sa ___!", a: ["bon"] }] });

const kea = food("kea", 25, { title: "Na restaurante: eating out", can: ["Say N kre un katxupa", "Say E sabi dimás!", "Ask Kantu ki e?"],
  words: [["restaurante", "restaurant"], ["konta", "bill"], ["dimás", "very; too much", "adv"]],
  sum: "N kre un katxupa (I’d like a katxupa); E sabi dimás! (it’s really tasty!); Kantu ki e? (how much is it?).",
  body: ["**Ordering**: *N kre* + dish: *N kre un katxupa*.", "**Praise**: *E sabi dimás!*", "**Paying**: *Kantu ki e?*, *Da-m konta* (give me the bill)."],
  ex: [["N kre un katxupa ku un agu.", "I’d like a katxupa and a water."], ["E sabi dimás!", "It’s really tasty!"]],
  drills: [{ p: "bill: ___", a: ["konta"] }, { p: "restaurant: ___", a: ["restaurante"] }, { p: "very: ___", a: ["dimás", "dimas"] }] });

const mi = food("mi", 27, { title: "I te wharekai: eating out", can: ["Say Kei te hiahia au ki te ika parai", "Say Ka reka te kai!", "Ask He aha te utu?"],
  words: [["wharekai", "restaurant; dining hall"], ["rārangi kai", "menu"], ["reka", "delicious; sweet", "adj"], ["ika parai", "fried fish"]],
  sum: "Kei te hiahia au ki te ika parai (I’d like fried fish); Ka reka te kai! (the food is delicious!); He aha te utu? (what’s the price?).",
  body: ["**Ordering**: *Kei te hiahia au ki te* + dish.", "**Praise**: *Ka reka te kai!*", "**Price**: *He aha te utu?*; a *wharekai* is also the dining hall on a marae."],
  ex: [["Kei te hiahia au ki te ika parai.", "I’d like fried fish."], ["Ka reka te kai!", "The food is delicious!"]],
  drills: [{ p: "restaurant: ___", a: ["wharekai"] }, { p: "delicious: ___", a: ["reka"] }, { p: "menu: rārangi ___", a: ["kai"] }] });

const sm = food("sm", 25, { title: "I le fale'aiga: eating out", can: ["Say Ua manaia le mea'ai!", "Ask E fia le tau?"],
  words: [["fale'aiga", "restaurant"], ["mea'ai", "food"], ["manaia", "nice; good", "adj"]],
  sum: "Ou te mana'o i se i'a (I’d like a fish); Ua manaia le mea'ai! (the food is nice!); E fia le tau? (how much is it?).",
  body: ["**Ordering**: *Ou te mana'o i se* + dish.", "**Praise**: *Ua manaia le mea'ai!*", "**Price**: *E fia le tau?*; *tau* is the price."],
  ex: [["Ou te mana'o i se i'a ma se talo.", "I’d like a fish and some taro."], ["Ua manaia le mea'ai!", "The food is nice!"]],
  drills: [{ p: "restaurant: ___", a: ["fale'aiga", "faleaiga"] }, { p: "food: ___", a: ["mea'ai", "meaai"] }, { p: "nice: ___", a: ["manaia"] }] });

const to = food("to", 23, { title: "'I he fale kai: eating out", can: ["Say 'Oku ifo 'aupito!", "Ask 'Oku fiha?"],
  words: [["fale kai", "restaurant"], ["me'akai", "food"], ["ifo", "delicious", "adj"]],
  sum: "'Oku ou fiema'u ha ika (I’d like a fish); 'Oku ifo 'aupito! (it’s very delicious!); 'Oku fiha? (how much is it?).",
  body: ["**Ordering**: *'Oku ou fiema'u ha* + dish.", "**Praise**: *'Oku ifo 'aupito!*", "**Price**: *'Oku fiha?*"],
  ex: [["'Oku ou fiema'u ha ika mo e talo.", "I’d like a fish and taro."], ["'Oku ifo 'aupito 'a e me'akai!", "The food is very delicious!"]],
  drills: [{ p: "food: ___", a: ["me'akai", "meakai"] }, { p: "delicious: ___", a: ["ifo"] }, { p: "restaurant: fale ___", a: ["kai"] }] });

const fj = food("fj", 25, { title: "Ena vale ni kana: eating out", can: ["Say E kamikamica!", "Ask E vica?"],
  words: [["vale ni kana", "restaurant"], ["kamikamica", "delicious; sweet", "adj"], ["lovo", "lovo (earth-oven feast)"]],
  sum: "Au via kania na ika (I want to eat fish); E kamikamica! (it’s delicious!); E vica? (how much?).",
  body: ["**Wanting**: *Au via kania na* + food (I want to eat …).", "**Praise**: *E kamikamica!*", "**Lovo**: food cooked in an earth oven for feasts."],
  ex: [["Au via kania na ika kei na dalo.", "I want to eat fish and taro."], ["E kamikamica na lovo!", "The lovo is delicious!"]],
  drills: [{ p: "restaurant: vale ni ___", a: ["kana"] }, { p: "delicious: ___", a: ["kamikamica"] }, { p: "earth-oven feast: ___", a: ["lovo"] }] });

export const EXT_TOPICS_62 = { pap, jam, mfe, gcf, kea, mi, sm, to, fj };
