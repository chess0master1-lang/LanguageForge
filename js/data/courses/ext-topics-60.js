// Eating-out units for Hawaiian, Scottish Gaelic and Guarani; a places-in-town unit for Yiddish.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function one(id, n, key, cat, gtitle, goal, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal, can: s.can }],
    vocab: s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", cat, n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-${key}`, u: n, level: "A2", title: gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const FOOD = "Order food, say it is tasty and ask the price.";

const haw = one("haw", 34, "restaurant", "food", "Eating out", FOOD, { title: "Ma ka hale ʻaina: eating out", can: ["Say Makemake au i ka poke", "Say He ʻono loa kēia!", "Ask Ehia ke kumukūʻai?"],
  words: [["papa kuhikuhi", "menu"], ["ʻono", "delicious", "adj"], ["pā", "plate"], ["poke", "poke (cubed raw fish salad)"]],
  sum: "Makemake au i ka poke (I’d like the poke); He ʻono loa kēia! (this is very delicious!); Ehia ke kumukūʻai? (how much is it?).",
  body: ["**Ordering**: *Makemake au i* + *ka / ke* + dish: *Makemake au i ka poke*.", "**Praise**: *He ʻono loa kēia!*; *ʻono* is also used in Hawaiʻi English.", "**Price**: *Ehia ke kumukūʻai?*"],
  ex: [["Makemake au i ka poke a me ka laiki.", "I’d like poke and rice."], ["He ʻono loa kēia!", "This is very delicious!"]],
  drills: [{ p: "delicious: ___", a: ["ʻono", "ono", "'ono"] }, { p: "menu: papa ___", a: ["kuhikuhi"] }, { p: "price: ___", a: ["kumukūʻai", "kumukuai"] }] });

const gd = one("gd", 30, "restaurant", "food", "Eating out", FOOD, { title: "Anns an taigh-bhìdh: eating out", can: ["Ask Am faod mi an clàr-bìdh fhaighinn?", "Say Tha seo glè bhlasta", "Say An cunntas, mas e do thoil e"],
  words: [["clàr-bìdh", "menu"], ["frithealaiche", "waiter"], ["cunntas", "bill"], ["blasta", "tasty", "adj"], ["brot", "soup"]],
  sum: "Am faod mi an clàr-bìdh fhaighinn? (may I get the menu?); Tha seo glè bhlasta (this is very tasty); An cunntas, mas e do thoil e (the bill, please).",
  body: ["**Asking**: *Am faod mi* + noun + *fhaighinn?* (may I get …?).", "**Ordering**: *Bu toil leam brot* (I’d like soup).", "**Praise**: *glè* (very) lenites: *blasta → glè bhlasta*."],
  ex: [["Bu toil leam brot, mas e do thoil e.", "I’d like soup, please."], ["Tha am biadh glè bhlasta.", "The food is very tasty."]],
  drills: [{ p: "menu: ___", a: ["clàr-bìdh", "clar-bidh"] }, { p: "bill: ___", a: ["cunntas"] }, { p: "tasty: ___", a: ["blasta"] }] });

const gn = one("gn", 28, "restaurant", "food", "Eating out", FOOD, { title: "Chipa ha tereré: eating out", can: ["Say Aipota chipa", "Say He’ẽ porã!", "Ask Mboýpa?"],
  words: [["he’ẽ", "tasty; sweet", "adj"]],
  sum: "Aipota chipa (I want chipa); He’ẽ porã! (it’s delicious!); Mboýpa? (how much?).",
  body: ["**Wanting**: *Aipota* + food: *Aipota chipa*, *Aipota mbeju*.", "**Praise**: *He’ẽ porã!* (tastes good!).", "**Tereré**: cold yerba mate shared from one cup, passed round the group; it is listed as UNESCO intangible heritage."],
  ex: [["Aipota mokõi chipa.", "I want two chipas."], ["Ko tereré he’ẽ porã!", "This tereré is delicious!"]],
  drills: [{ p: "tasty: ___", a: ["he’ẽ", "he'ẽ", "hee"] }, { p: "How much?: ___", a: ["mboýpa?", "mboýpa", "mboypa"] }, { p: "I want: ___", a: ["aipota"] }] });

const yi = one("yi", 33, "places", "travel", "Places in town", "Name places in town, ask where they are and say where you are going.", { title: "אין שטאָט: places in town", can: ["Ask ווו איז די באַנק?", "Say איך גיי אין מאַרק"],
  words: [["באַנק", "bank", "n", "bank"], ["פּאָסט", "post office", "n", "post"], ["ביבליאָטעק", "library", "n", "biblyotek"], ["מאַרק", "market", "n", "mark"]],
  sum: "ווו איז די באַנק? (vu iz di bank?: where is the bank?); איך גיי אין מאַרק (ikh gey in mark: I’m going to the market); לעבן דער ביבליאָטעק (next to the library).",
  body: ["**Where is …?**: *ווו איז* + *דער / די / דאָס* + place?: *ווו איז די באַנק?*", "**Going**: *איך גיי אין* + place: *אין מאַרק*, *אין שטאָט*; *אויף דער פּאָסט* (to the post office).", "**Next to**: *לעבן* (lebn): *לעבן דער ביבליאָטעק*."],
  ex: [["זײַט אַזוי גוט, ווו איז די באַנק?", "zayt azoy gut, vu iz di bank? — Excuse me, where is the bank?"], ["מאָרגן גיי איך אין שטאָט.", "morgn gey ikh in shtot. — Tomorrow I’m going into town."]],
  drills: [{ p: "bank: ___", a: ["באַנק", "bank"] }, { p: "library: ___", a: ["ביבליאָטעק", "biblyotek"] }, { p: "market: ___", a: ["מאַרק", "mark"] }] });

export const EXT_TOPICS_60 = { haw, gd, gn, yi };
