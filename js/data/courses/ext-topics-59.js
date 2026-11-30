// Sport units for Hawaiian, Scottish Gaelic, Yiddish and Catalan.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function sport(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Talk about sports you play and watch, and about your team.", can: s.can }],
    vocab: s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", "leisure", n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-sport`, u: n, level: "A2", title: "Sport and your team", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const haw = sport("haw", 33, { title: "Ka pāʻani: sport", can: ["Say Makemake au e pāʻani kinipōpō", "Say Ua lanakila kā mākou hui!"],
  words: [["kinipōpō", "ball; ball game"], ["hoe waʻa", "canoe paddling"], ["hui", "team; club"], ["lanakila", "to win", "v"]],
  sum: "Makemake au e pāʻani kinipōpō (I like playing ball); Ua lanakila kā mākou hui! (our team won!); hoe waʻa (canoe paddling).",
  body: ["**Likes**: *Makemake au e* + verb: *Makemake au e pāʻani kinipōpō*, *Makemake au e hoe waʻa*.", "**Results**: *Ua lanakila kā mākou hui!* (our team won!); *kā mākou* is “our” (not including you).", "**Canoe paddling** (*hoe waʻa*) is the state sport of Hawaiʻi."],
  ex: [["Makemake au e hoe waʻa me koʻu mau hoaaloha.", "I like canoe paddling with my friends."], ["Ua lanakila kā mākou hui!", "Our team won!"]],
  drills: [{ p: "to play: ___", a: ["pāʻani", "paani", "pā'ani"] }, { p: "team: ___", a: ["hui"] }, { p: "to win: ___", a: ["lanakila"] }] });

const gd = sport("gd", 29, { title: "Spòrs: sport", can: ["Say Is toil leam ball-coise", "Say Bhuannaich sinn!"],
  words: [["spòrs", "sport"], ["camanachd", "shinty"], ["sgioba", "team"], ["geama", "game; match"], ["ruith", "to run; running", "v"]],
  sum: "Is toil leam ball-coise (I like football); Bhuannaich sinn! (we won!); Chaill sinn (we lost).",
  body: ["**Likes**: *Is toil leam* + noun: *Is toil leam ball-coise*, *Is toil leam snàmh*.", "**Results**: *Bhuannaich sinn!* (we won!), *Chaill sinn* (we lost).", "**Shinty** (*camanachd*) is played with sticks, mostly in the Highlands; it is related to Irish hurling."],
  ex: [["Is toil leam camanachd a chluich.", "I like playing shinty."], ["Bhuannaich an sgioba againn an-dè!", "Our team won yesterday!"]],
  drills: [{ p: "team: ___", a: ["sgioba"] }, { p: "football: ___", a: ["ball-coise", "ball coise"] }, { p: "game, match: ___", a: ["geama"] }] });

const yi = sport("yi", 32, { title: "ספּאָרט: sport", can: ["Say איך שפּיל פֿוסבאָל", "Say מיר האָבן געוווּנען!"],
  words: [["ספּאָרט", "sport", "n", "sport"], ["פֿוסבאָל", "football", "n", "fusbol"], ["קאָמאַנדע", "team", "n", "komande"], ["שפּיל", "game; match", "n", "shpil"], ["לויפֿן", "to run", "v", "loyfn"], ["שווימען", "to swim", "v", "shvimen"]],
  sum: "איך שפּיל פֿוסבאָל (ikh shpil fusbol: I play football); מיר האָבן געוווּנען! (mir hobn gevunen!: we won!); איך שווים גערן (ikh shvim gern: I like swimming).",
  body: ["**Likes**: verb + *גערן* (gern): *איך שווים גערן* (I like swimming), *איך לויף גערן* (I like running).", "**Results**: *מיר האָבן געוווּנען!* (we won!), *מיר האָבן פֿאַרשפּילט* (we lost).", "**Team**: *די קאָמאַנדע* (komande)."],
  ex: [["איך שפּיל פֿוסבאָל מיט מײַנע פֿרײַנד.", "ikh shpil fusbol mit mayne fraynd. — I play football with my friends."], ["מיר האָבן געוווּנען!", "mir hobn gevunen! — We won!"]],
  drills: [{ p: "team: ___", a: ["קאָמאַנדע", "komande"] }, { p: "football: ___", a: ["פֿוסבאָל", "fusbol"] }, { p: "to swim: ___", a: ["שווימען", "shvimen"] }] });

const ca = sport("ca", 35, { title: "L’esport: sport", can: ["Say M’agrada jugar a futbol", "Say Hem guanyat!"],
  words: [["esport", "sport"], ["futbol", "football"], ["equip", "team"], ["partit", "match"], ["córrer", "to run", "v"], ["nedar", "to swim", "v"], ["guanyar", "to win", "v"]],
  sum: "M’agrada jugar a futbol (I like playing football); Hem guanyat! (we’ve won!); Hem perdut (we’ve lost).",
  body: ["**Likes**: *M’agrada* + infinitive: *M’agrada jugar a futbol*, *M’agrada nedar*.", "**Results**: *Hem guanyat!* (we’ve won!), *Hem perdut* (we’ve lost).", "**Sports**: *jugar a* + game (*jugar a bàsquet*); *fer* + activity (*fer esport*, to do sport)."],
  ex: [["M’agrada jugar a futbol amb els amics.", "I like playing football with my friends."], ["El nostre equip ha guanyat el partit!", "Our team has won the match!"]],
  drills: [{ p: "team: ___", a: ["equip"] }, { p: "match: ___", a: ["partit"] }, { p: "to win: ___", a: ["guanyar"] }] });

export const EXT_TOPICS_59 = { haw, gd, yi, ca };
