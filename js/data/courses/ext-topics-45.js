// Eating out, emergencies, places in town and sport for Nigerian Pidgin (Naijá).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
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

const pcm = topics("pcm", [
  { n: 16, key: "restaurant", cat: "food", title: "Buka and mama put: eating out", gtitle: "Eating out", goal: "Order food, say it is tasty and ask what to pay.", can: ["Say Abeg give me rice and stew", "Say E sweet well well!", "Ask How much I go pay?"],
    words: [["buka", "buka (local eatery)"], ["mama put", "mama put (roadside food seller)"], ["swallow", "swallow (eba, fufu, amala and similar)"], ["soup", "soup (eaten with swallow)"], ["e sweet", "it’s tasty", "phrase"]],
    sum: "Wetin una get? (what do you have?); Abeg give me rice and stew (please give me rice and stew); E sweet well well! (it’s very tasty!); How much I go pay? (how much do I pay?).",
    body: ["**Ordering**: *Abeg give me* + food: *Abeg give me amala and ewedu*.", "**Swallow and soup**: *swallow* (eba, fufu, amala) is eaten with a *soup* such as egusi or ewedu.", "**Praise**: *E sweet well well!*; *well well* means “very”."],
    ex: [["Mama, abeg give me rice and stew.", "Madam, please give me rice and stew."], ["Dis soup sweet well well!", "This soup is very tasty!"]],
    drills: [{ p: "local eatery: ___", a: ["buka"] }, { p: "roadside food seller: mama ___", a: ["put"] }, { p: "It’s very tasty: E sweet well ___", a: ["well"] }] },
  { n: 17, key: "emergency", cat: "health", title: "Wahala! Emergencies", gtitle: "Emergencies", goal: "Call for help, call the police and say you are lost.", can: ["Say Help me o!", "Say Call police!", "Say I don miss road"],
    words: [["wahala", "trouble; problem"], ["police", "police"], ["fire", "fire"], ["accident", "accident"], ["miss road", "to get lost", "v"]],
    sum: "Help me o! (help me!); Call police! (call the police!); Accident don happen (there’s been an accident); I don miss road (I’m lost).",
    body: ["**Help**: *Help me o!*; the *o* adds emphasis.", "**What happened**: *Accident don happen*, *Fire dey!* (there’s a fire!), *Wahala dey* (there’s trouble).", "**Lost**: *I don miss road* (I’ve lost my way)."],
    ex: [["Help me o, I don miss road!", "Help me, I’m lost!"], ["Accident don happen for express, call ambulance!", "There’s been an accident on the expressway; call an ambulance!"]],
    drills: [{ p: "trouble: ___", a: ["wahala"] }, { p: "I’m lost: I don miss ___", a: ["road"] }, { p: "accident: ___", a: ["accident"] }] },
  { n: 18, key: "places", cat: "travel", title: "For town: places in town", gtitle: "Places in town", goal: "Name places in town, ask where they are and say where you are going.", can: ["Ask Where bank dey?", "Say I dey go church"],
    words: [["bank", "bank"], ["church", "church"], ["mosque", "mosque"], ["chemist", "pharmacy"], ["filling station", "petrol station"], ["junction", "junction; crossroads"]],
    sum: "Where bank dey? (where is the bank?); I dey go church (I’m going to church); E dey near di junction (it’s near the junction).",
    body: ["**Where is …?**: *Where* + place + *dey?*: *Where bank dey?*, *Where chemist dey?*", "**Going**: *I dey go* + place, with no word for “to”: *I dey go market*.", "**Landmarks**: directions often use a *junction* or *filling station*."],
    ex: [["Abeg, where chemist dey?", "Please, where is the pharmacy?"], ["E dey after di filling station, for di junction.", "It’s past the petrol station, at the junction."]],
    drills: [{ p: "pharmacy: ___", a: ["chemist"] }, { p: "petrol station: filling ___", a: ["station"] }, { p: "crossroads: ___", a: ["junction"] }] },
  { n: 19, key: "sport", cat: "leisure", title: "Ball: sport", gtitle: "Sport and your team", goal: "Talk about football and your team.", can: ["Say I like play ball", "Say Our team don win!"],
    words: [["ball", "football; ball"], ["match", "match"], ["team", "team"], ["Super Eagles", "Super Eagles (Nigeria’s national football team)"], ["win", "to win", "v"]],
    sum: "I like play ball (I like playing football); Our team don win! (our team has won!); Dem beat us (we lost).",
    body: ["**Likes**: *I like* + verb: *I like play ball*.", "**Results**: *Our team don win!*, *Dem beat us* (they beat us).", "**National team**: the *Super Eagles* (men) and *Super Falcons* (women)."],
    ex: [["Super Eagles go play tomorrow.", "The Super Eagles play tomorrow."], ["Our team don win, everybody dey happy!", "Our team has won; everyone is happy!"]],
    drills: [{ p: "team: ___", a: ["team"] }, { p: "match: ___", a: ["match"] }, { p: "to win: ___", a: ["win"] }] },
]);

export const EXT_TOPICS_45 = { pcm };
