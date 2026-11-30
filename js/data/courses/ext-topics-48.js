// Body and places-in-town units for Oromo and Luganda; body units for Kabyle and Nahuatl.
// Words are standard; authored for LanguageForge (original examples); pending native-speaker review.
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

const BODY = "Name parts of the body and say what hurts.";
const PLACES = "Name places in town, ask where they are and say where you are going.";

const om = topics("om", [
  { n: 15, key: "body", cat: "health", title: "Qaama: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say Miilli koo na dhukkuba", "Say Harka kee dhiqadhu"],
    words: [["qaama", "body"], ["harka", "hand; arm"], ["miila", "foot; leg"], ["ija", "eye"], ["gurra", "ear"], ["funyaan", "nose"], ["ilkaan", "tooth; teeth"]],
    sum: "Miilli koo na dhukkuba (my leg hurts); Ilkaan na dhukkuba (I have toothache); Harka kee dhiqadhu (wash your hands).",
    body: ["**What hurts**: body part as subject + *na dhukkuba* (hurts me): *Miilli koo na dhukkuba*, *Mataan na dhukkuba*.", "**Subject forms** change the ending: *miila → miilli*, *mataa → mataan*.", "**Washing**: *Harka kee dhiqadhu* (wash your hands)."],
    ex: [["Miilli koo na dhukkuba.", "My leg hurts."], ["Nyaata dura harka kee dhiqadhu.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["harka"] }, { p: "eye: ___", a: ["ija"] }, { p: "ear: ___", a: ["gurra"] }] },
  { n: 16, key: "places", cat: "travel", title: "Magaalaa keessa: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Baankiin eessa jira?", "Say Gara gabaa deema"],
    words: [["magaalaa", "town; city"], ["baankii", "bank"], ["mana yaalaa", "clinic; hospital"], ["masjiida", "mosque"], ["mana kiristaanaa", "church"], ["buufata konkolaataa", "bus station"]],
    sum: "Baankiin eessa jira? (where is the bank?); Gara gabaa deema (I’m going to the market); Masjiida bira jira (it’s near the mosque).",
    body: ["**Where is …?**: place (subject form) + *eessa jira?*: *Baankiin eessa jira?*", "**Going**: *Gara* + place + *deema*: *Gara gabaa deema*, *Gara magaalaa deema*.", "**Near**: place + *bira*: *masjiida bira*."],
    ex: [["Dhiifama, baankiin eessa jira?", "Excuse me, where is the bank?"], ["Har’a gara magaalaa deema.", "Today I’m going to town."]],
    drills: [{ p: "bank: ___", a: ["baankii"] }, { p: "town: ___", a: ["magaalaa"] }, { p: "mosque: ___", a: ["masjiida"] }] },
]);

const lg = topics("lg", [
  { n: 15, key: "body", cat: "health", title: "Omubiri: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say Okugulu kunnuma", "Say Naaba engalo"],
    words: [["omubiri", "body"], ["omukono", "hand; arm"], ["okugulu", "leg"], ["eriiso", "eye (pl. amaaso)"], ["okutu", "ear"], ["akamwa", "mouth"], ["ennyindo", "nose"], ["erinnyo", "tooth (pl. amannyo)"]],
    sum: "Okugulu kunnuma (my leg hurts); Erinnyo linnuma (I have toothache); Naaba engalo (wash your hands).",
    body: ["**What hurts**: body part + verb *-nnuma* (hurts me) with the noun’s class prefix: *Omutwe gunnuma*, *Okugulu kunnuma*, *Erinnyo linnuma*.", "**Plurals** follow the class: *eriiso → amaaso*, *erinnyo → amannyo*.", "**Washing**: *okunaaba* is washing the hands or face: *Naaba engalo*."],
    ex: [["Okugulu kunnuma okuva jjo.", "My leg has hurt since yesterday."], ["Naaba engalo nga tonnalya.", "Wash your hands before you eat."]],
    drills: [{ p: "hand: ___", a: ["omukono"] }, { p: "eye: ___", a: ["eriiso"] }, { p: "tooth: ___", a: ["erinnyo"] }] },
  { n: 16, key: "places", cat: "travel", title: "Mu kibuga: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Banka eri wa?", "Say Ŋŋenda ku katale"],
    words: [["ekibuga", "town; city"], ["banka", "bank"], ["posita", "post office"], ["ekkanisa", "church"], ["omuzikiti", "mosque"]],
    sum: "Banka eri wa? (where is the bank?); Ŋŋenda ku katale (I’m going to the market); eri kumpi n’ekkanisa (it’s near the church).",
    body: ["**Where is …?**: place + *eri wa?*: *Banka eri wa?*, *Eddwaliro liri wa?* (the verb agrees with the noun).", "**Going**: *Ŋŋenda ku* + place: *Ŋŋenda ku katale*, *Ŋŋenda mu kibuga* (into town).", "**Near**: *kumpi ne*: *kumpi n’ekkanisa*."],
    ex: [["Nsonyiwa, banka eri wa?", "Excuse me, where is the bank?"], ["Leero ŋŋenda mu kibuga.", "Today I’m going into town."]],
    drills: [{ p: "bank: ___", a: ["banka"] }, { p: "church: ___", a: ["ekkanisa"] }, { p: "hospital: ___", a: ["eddwaliro"] }] },
]);

const kab = topics("kab", [
  { n: 15, key: "body", cat: "health", title: "Tafekka: the body", gtitle: "The body", goal: "Name parts of the body with “my” and “your”.", can: ["Say afus-iw (my hand)", "Say Sired ifassen-ik"],
    words: [["tafekka", "body"], ["afus", "hand (pl. ifassen)"], ["aḍar", "foot; leg"], ["tiṭ", "eye (pl. allen)"], ["ameẓẓuɣ", "ear"], ["imi", "mouth"], ["anzaren", "nose"], ["tuɣmest", "tooth"]],
    sum: "afus-iw (my hand), aḍar-ik (your foot, to a man); Sired ifassen-ik (wash your hands, to a man).",
    body: ["**My / your**: *afus-iw* (my hand), *aḍar-ik* (your foot, to a man), *tiṭ-im* (your eye, to a woman).", "**Irregular plurals**: *afus → ifassen*, *tiṭ → allen*.", "**Washing**: *Sired ifassen-ik* (to a man), *Sired ifassen-im* (to a woman)."],
    ex: [["Sired ifassen-ik uqbel ad teččeḍ.", "Wash your hands before you eat."], ["Wagi d afus-iw.", "This is my hand."]],
    drills: [{ p: "hand: ___", a: ["afus"] }, { p: "mouth: ___", a: ["imi"] }, { p: "tooth: ___", a: ["tuɣmest", "tugmest"] }] },
]);

const nah = topics("nah", [
  { n: 15, key: "body", cat: "health", title: "Tonacayo: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say Nechcocoa nocxi", "Name body parts with no- (my)"],
    words: [["noma", "my hand"], ["nocxi", "my foot"], ["nixtelolo", "my eye"], ["nonacaz", "my ear"], ["nocamac", "my mouth"], ["noyac", "my nose"], ["notlan", "my tooth"]],
    sum: "Nechcocoa nocxi (my foot hurts); body parts are usually said with an owner: noma (my hand), moma (your hand), ima (his/her hand).",
    body: ["**Owned body parts**: the bare words (*maitl* hand, *icxitl* foot) are rare; you normally say *noma*, *moma*, *ima*.", "**What hurts**: *Nechcocoa* + body part: *Nechcocoa nocxi*, *Nechcocoa notlan*.", "**Endings drop** when owned: *nacaztli → nonacaz*, *tlantli → notlan*."],
    ex: [["Nechcocoa notlan.", "My tooth hurts."], ["Nechcocoa nocxi, amo huel ninehnemi.", "My foot hurts; I can’t walk."]],
    drills: [{ p: "my hand: ___", a: ["noma"] }, { p: "my foot: ___", a: ["nocxi"] }, { p: "my tooth: ___", a: ["notlan"] }] },
]);

export const EXT_TOPICS_48 = { om, lg, kab, nah };
