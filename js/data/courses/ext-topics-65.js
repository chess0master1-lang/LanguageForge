// Eating-out units for fourteen newer courses (Wolof, Twi, Lingala, Kinyarwanda, Luganda, Oromo, Tetum, Ilocano, Hiligaynon, Hmong, Occitan, Minangkabau, Tigrinya, Maithili).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function food(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Order food, say it is tasty and ask the price.", can: s.can }],
    vocab: s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", "food", n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-restaurant`, u: n, level: "A2", title: "Eating out", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const wo = food("wo", 25, { title: "Ceebu jën: eating out", can: ["Say Dama bëgg ceebu jën", "Say Neex na!", "Ask Ñaata la?"],
  words: [["neex", "to be tasty; pleasant", "v"]],
  sum: "Dama bëgg ceebu jën (I want ceebu jën); Neex na! (it’s tasty!); Ñaata la? (how much is it?).",
  body: ["**Wanting**: *Dama bëgg* + dish: *Dama bëgg ceebu jën*.", "**Praise**: *Neex na!* (it’s tasty!).", "**Ceebu jën**, rice cooked with fish and vegetables, is Senegal’s national dish and is on UNESCO’s intangible heritage list."],
  ex: [["Dama bëgg ceebu jën.", "I want ceebu jën."], ["Ceeb bi neex na lool!", "The rice is very tasty!"]],
  drills: [{ p: "It’s tasty!: ___ na!", a: ["neex", "Neex"] }, { p: "How much is it?: ___ la?", a: ["ñaata", "Ñaata", "naata"] }] });

const tw = food("tw", 25, { title: "Chop bar: eating out", can: ["Say Me pɛ fufuo ne nkwan", "Say Ɛyɛ dɛ!", "Ask Ɛyɛ sɛn?"],
  words: [["chop bar", "chop bar (local eatery)"], ["dɛ", "tasty; sweet", "adj"]],
  sum: "Me pɛ fufuo ne nkwan (I want fufu and soup); Ɛyɛ dɛ! (it’s tasty!); Ɛyɛ sɛn? (how much is it?).",
  body: ["**Wanting**: *Me pɛ* + dish: *Me pɛ fufuo ne nkwan*.", "**Praise**: *Ɛyɛ dɛ!*", "**Chop bar**: a local eatery serving fufu, banku and soups."],
  ex: [["Me pɛ fufuo ne nkwan.", "I want fufu and soup."], ["Nkwan no yɛ dɛ paa!", "The soup is very tasty!"]],
  drills: [{ p: "local eatery: chop ___", a: ["bar"] }, { p: "tasty: ___", a: ["dɛ", "de"] }] });

const ln = food("ln", 26, { title: "Na nganda: eating out", can: ["Say Nalingi mbisi na fufu", "Say Ezali elengi!", "Ask Ntalo boni?"],
  words: [["nganda", "bar-restaurant"], ["elengi", "sweetness; tasty"]],
  sum: "Nalingi mbisi na fufu (I want fish and fufu); Ezali elengi! (it’s tasty!); Ntalo boni? (how much?).",
  body: ["**Wanting**: *Nalingi* + dish: *Nalingi mbisi na fufu*.", "**Praise**: *Ezali elengi!*", "**Price**: *Ntalo boni?*"],
  ex: [["Nalingi mbisi na fufu.", "I want fish and fufu."], ["Madesu oyo ezali elengi mingi!", "These beans are very tasty!"]],
  drills: [{ p: "tasty: ___", a: ["elengi"] }, { p: "bar-restaurant: ___", a: ["nganda"] }] });

const rw = food("rw", 26, { title: "Muri resitora: eating out", can: ["Say Ndashaka brochette n’ibirayi", "Say Biraryoshye!", "Ask Ni angahe?"],
  words: [["resitora", "restaurant"], ["kuryoha", "to be tasty", "v"], ["brochette", "brochette (grilled meat skewer)"]],
  sum: "Ndashaka brochette n’ibirayi (I want a brochette and potatoes); Biraryoshye! (it’s tasty!); Ni angahe? (how much is it?).",
  body: ["**Wanting**: *Ndashaka* + dish.", "**Praise**: *Biraryoshye!* (from *kuryoha*, to taste good).", "**Price**: *Ni angahe?*"],
  ex: [["Ndashaka brochette n’ibirayi.", "I want a brochette and potatoes."], ["Biraryoshye cyane!", "It’s very tasty!"]],
  drills: [{ p: "restaurant: ___", a: ["resitora"] }, { p: "How much is it?: Ni ___?", a: ["angahe"] }] });

const lg = food("lg", 19, { title: "Mu wooteeri: eating out", can: ["Say Njagala matooke n’ennyama", "Say Biwooma!", "Ask Ssente meka?"],
  words: [["wooteeri", "eatery; restaurant (“hotel”)"], ["okuwooma", "to be tasty", "v"]],
  sum: "Njagala matooke n’ennyama (I want matooke and meat); Biwooma! (it’s tasty!); Ssente meka? (how much?).",
  body: ["**Wanting**: *Njagala* + dish.", "**Praise**: *Biwooma!* (from *okuwooma*).", "**Hotel**: in Uganda a *wooteeri* is often a simple eatery."],
  ex: [["Njagala matooke n’ennyama.", "I want matooke and meat."], ["Emmere ewooma nnyo!", "The food is very tasty!"]],
  drills: [{ p: "eatery: ___", a: ["wooteeri"] }, { p: "How much?: Ssente ___?", a: ["meka"] }] });

const om = food("om", 19, { title: "Mana nyaataa keessatti: eating out", can: ["Say Buna barbaada", "Say Mi’aawaa dha!", "Ask Meeqa?"],
  words: [["mana nyaataa", "restaurant"], ["mi’aawaa", "tasty", "adj"]],
  sum: "Buna barbaada (I want coffee); Mi’aawaa dha! (it’s tasty!); Meeqa? (how much?).",
  body: ["**Wanting**: food + *barbaada*: *Buna barbaada*, *Daabboo barbaada*.", "**Praise**: *Mi’aawaa dha!*", "**Coffee**: *buna* is central to Oromo hospitality."],
  ex: [["Buna fi daabboo barbaada.", "I want coffee and bread."], ["Nyaanni kun baay’ee mi’aawaa dha!", "This food is very tasty!"]],
  drills: [{ p: "restaurant: mana ___", a: ["nyaataa"] }, { p: "tasty: ___", a: ["mi’aawaa", "mi'aawaa", "miaawaa"] }] });

const tet = food("tet", 25, { title: "Iha restorante: eating out", can: ["Say Ha'u hakarak etu ho ikan", "Say Gostu!", "Ask Folin hira?"],
  words: [["restorante", "restaurant"], ["gostu", "tasty", "adj"], ["ikan", "fish"]],
  sum: "Ha'u hakarak etu ho ikan (I want rice and fish); Gostu! (tasty!); Folin hira? (how much is it?).",
  body: ["**Wanting**: *Ha'u hakarak* + dish.", "**Praise**: *Gostu!*", "**Price**: *Folin hira?*"],
  ex: [["Ha'u hakarak etu ho ikan.", "I want rice and fish."], ["Hahán ne'e gostu!", "This food is tasty!"]],
  drills: [{ p: "tasty: ___", a: ["gostu"] }, { p: "How much is it?: Folin ___?", a: ["hira"] }] });

const ilo = food("ilo", 25, { title: "Iti restawran: eating out", can: ["Say Kayatko ti pinakbet", "Say Naimas!", "Ask Mano daytoy?"],
  words: [["restawran", "restaurant"], ["naimas", "delicious", "adj"]],
  sum: "Kayatko ti pinakbet (I want pinakbet); Naimas! (delicious!); Mano daytoy? (how much is this?).",
  body: ["**Wanting**: *Kayatko ti* + dish.", "**Praise**: *Naimas!*", "**Pinakbet**: the best-known Ilocano dish, vegetables cooked with fish paste."],
  ex: [["Kayatko ti pinakbet ken inapoy.", "I want pinakbet and rice."], ["Naimas unay!", "Very delicious!"]],
  drills: [{ p: "delicious: ___", a: ["naimas"] }, { p: "How much is this?: ___ daytoy?", a: ["mano", "Mano"] }] });

const hil = food("hil", 25, { title: "Sa restawran: eating out", can: ["Say Gusto ko sang batchoy", "Say Namit!", "Ask Tagpila ini?"],
  words: [["namit", "delicious", "adj"]],
  sum: "Gusto ko sang batchoy (I want batchoy); Namit! (delicious!); Tagpila ini? (how much is this?).",
  body: ["**Wanting**: *Gusto ko sang* + dish.", "**Praise**: *Namit gid!* (really delicious!).", "**Batchoy**: the noodle soup of La Paz, Iloilo."],
  ex: [["Gusto ko sang batchoy.", "I want batchoy."], ["Namit gid!", "Really delicious!"]],
  drills: [{ p: "delicious: ___", a: ["namit"] }, { p: "How much is this?: ___ ini?", a: ["tagpila", "Tagpila"] }] });

const hmn = food("hmn", 24, { title: "Hauv khw noj mov: eating out", can: ["Say Kuv xav noj fawm", "Say Qab heev!", "Ask Pes tsawg?"],
  words: [["khw noj mov", "restaurant"], ["qab", "delicious", "adj"], ["fawm", "rice noodle soup"]],
  sum: "Kuv xav noj fawm (I want to eat noodle soup); Qab heev! (very delicious!); Pes tsawg? (how much?).",
  body: ["**Wanting**: *Kuv xav noj* + dish.", "**Praise**: *Qab heev!*", "**Price**: *Pes tsawg?*"],
  ex: [["Kuv xav noj fawm.", "I want to eat noodle soup."], ["Cov zaub no qab heev!", "These vegetables are very delicious!"]],
  drills: [{ p: "delicious: ___", a: ["qab"] }, { p: "How much?: Pes ___?", a: ["tsawg"] }] });

const oc = food("oc", 19, { title: "Al restaurant: eating out", can: ["Say Voldriái un cassolet", "Say Es fòrt bon!", "Ask Quant còsta?"],
  words: [["cassolet", "cassoulet (bean and meat stew)"], ["fòrt", "very; strong", "adv"]],
  sum: "Voldriái un cassolet (I’d like a cassoulet); Es fòrt bon! (it’s very good!); Quant còsta? (how much is it?).",
  body: ["**Ordering**: *Voldriái* + dish.", "**Praise**: *Es fòrt bon!*; *fòrt* (strong) also means “very”.", "**Cassolet**: the bean stew of Castelnaudary, Carcassonne and Toulouse."],
  ex: [["Voldriái un cassolet, se vos plai.", "I’d like a cassoulet, please."], ["Es fòrt bon!", "It’s very good!"]],
  drills: [{ p: "very: ___", a: ["fòrt", "fort"] }, { p: "How much is it?: Quant ___?", a: ["còsta", "costa"] }] });

const min = food("min", 19, { title: "Di rumah makan: eating out", can: ["Say Ambo nio sate Padang", "Say Lamak bana!", "Ask Bara harago?"],
  words: [["rumah makan", "restaurant; eatery"], ["lamak", "delicious", "adj"], ["harago", "price"]],
  sum: "Ambo nio sate Padang (I want Padang satay); Lamak bana! (really delicious!); Bara harago? (how much is it?).",
  body: ["**Wanting**: *Ambo nio* + dish.", "**Praise**: *Lamak bana!*", "**Rumah makan Padang**: dishes are set out on the table and you pay only for what you eat."],
  ex: [["Ambo nio sate Padang.", "I want Padang satay."], ["Randang ko lamak bana!", "This rendang is really delicious!"]],
  drills: [{ p: "delicious: ___", a: ["lamak"] }, { p: "price: ___", a: ["harago"] }] });

const ti = food("ti", 19, { title: "ኣብ ቤት ምግቢ: eating out", can: ["Say ጸብሒ ምስ እንጀራ እደሊ", "Say ጥዑም እዩ!", "Ask ክንደይ እዩ?"],
  words: [["ቤት ምግቢ", "restaurant", "n", "bet migbi"], ["ጥዑም", "tasty", "adj", "ti'um"]],
  sum: "ጸብሒ ምስ እንጀራ እደሊ (tsebhi mis injera idelli: I want stew with injera); ጥዑም እዩ! (ti'um iyu!: it’s tasty!); ክንደይ እዩ? (kinday iyu?: how much is it?).",
  body: ["**Wanting**: dish + *እደሊ* (I want).", "**Praise**: *ጥዑም እዩ!*", "**Injera** (*እንጀራ*): the spongy flatbread eaten with every stew."],
  ex: [["ጸብሒ ምስ እንጀራ እደሊ።", "tsebhi mis injera idelli. — I want stew with injera."], ["ጥዑም እዩ!", "ti'um iyu! — It’s tasty!"]],
  drills: [{ p: "tasty: ___", a: ["ጥዑም", "ti'um", "tium"] }, { p: "stew: ___", a: ["ጸብሒ", "tsebhi"] }] });

const mai = food("mai", 19, { title: "होटल मे: eating out", can: ["Say हमरा माछ-भात चाही", "Say बड़ स्वादिष्ट अछि!", "Ask कतेक भेल?"],
  words: [["होटल", "eatery; restaurant", "n", "hoṭal"], ["स्वादिष्ट", "tasty", "adj", "svādiṣṭ"]],
  sum: "हमरा माछ-भात चाही (hamrā māch-bhāt cāhī: I want fish and rice); बड़ स्वादिष्ट अछि! (baṛ svādiṣṭ achi!: it’s very tasty!); कतेक भेल? (katek bhel?: how much is it?).",
  body: ["**Wanting**: *हमरा* + dish + *चाही*.", "**Praise**: *बड़ स्वादिष्ट अछि!*", "**Fish** (*माछ*) is a symbol of good fortune in Mithila; *माछ-भात* is a favourite meal."],
  ex: [["हमरा माछ-भात चाही।", "hamrā māch-bhāt cāhī. — I want fish and rice."], ["बड़ स्वादिष्ट अछि!", "baṛ svādiṣṭ achi! — It’s very tasty!"]],
  drills: [{ p: "fish: ___", a: ["माछ", "māch", "mach"] }, { p: "tasty: ___", a: ["स्वादिष्ट", "svādiṣṭ", "svadisht"] }] });

export const EXT_TOPICS_65 = { wo, tw, ln, rw, lg, om, tet, ilo, hil, hmn, oc, min, ti, mai };
