// Sport units for Māori, Samoan, Tongan, Fijian and six creoles (Papiamento, Jamaican, Mauritian, Antillean, Krio, Cape Verdean).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function sport(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Talk about sports you play and watch, and about your team.", can: s.can }],
    vocab: s.words.map(([t, g, pos]) => V(t, g, pos || "n", "leisure", n)),
    grammar: [{ id: `${id}-topic-sport`, u: n, level: "A2", title: "Sport and your team", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const mi = sport("mi", 26, { title: "Te whutupōro: sport", can: ["Say He pai ki ahau te tākaro whutupōro", "Say Kua toa tō mātou kapa!"],
  words: [["whutupōro", "rugby; football"], ["kapa", "team; row"], ["tākaro", "to play; game", "v"], ["toa", "to win; champion", "v"]],
  sum: "He pai ki ahau te tākaro whutupōro (I like playing rugby); Kua toa tō mātou kapa! (our team has won!).",
  body: ["**Likes**: *He pai ki ahau te* + activity: *He pai ki ahau te tākaro whutupōro*.", "**Results**: *Kua toa tō mātou kapa!*; *tō mātou* is “our” (not including you).", "**Haka**: teams such as the All Blacks perform a haka before matches."],
  ex: [["He pai ki ahau te tākaro whutupōro.", "I like playing rugby."], ["Kua toa tō mātou kapa!", "Our team has won!"]],
  drills: [{ p: "rugby: ___", a: ["whutupōro", "whutuporo"] }, { p: "team: ___", a: ["kapa"] }, { p: "to play: ___", a: ["tākaro", "takaro"] }] });

const sm = sport("sm", 24, { title: "Lakapi: sport", can: ["Say Ou te fiafia e ta'alo lakapi", "Say Ua manumalo le matou 'au!"],
  words: [["lakapi", "rugby"], ["'au", "team"], ["ta'aloga", "game; sport"], ["manumalo", "to win", "v"]],
  sum: "Ou te fiafia e ta'alo lakapi (I like playing rugby); Ua manumalo le matou 'au! (our team won!).",
  body: ["**Likes**: *Ou te fiafia e* + verb: *Ou te fiafia e ta'alo lakapi*.", "**Results**: *Ua manumalo le matou 'au!*", "**Manu Samoa** is the national rugby team."],
  ex: [["Ou te fiafia e ta'alo lakapi ma a'u uō.", "I like playing rugby with my friends."], ["Ua manumalo le matou 'au!", "Our team won!"]],
  drills: [{ p: "rugby: ___", a: ["lakapi"] }, { p: "team: ___", a: ["'au", "au"] }, { p: "to win: ___", a: ["manumalo"] }] });

const to = sport("to", 22, { title: "'Akapulu: sport", can: ["Say 'Oku ou sai'ia he va'inga 'akapulu", "Say Kuo ikuna 'emau timi!"],
  words: [["'akapulu", "rugby"], ["timi", "team"], ["va'inga", "game; play"], ["ikuna", "to win", "v"]],
  sum: "'Oku ou sai'ia he va'inga 'akapulu (I like playing rugby); Kuo ikuna 'emau timi! (our team has won!).",
  body: ["**Likes**: *'Oku ou sai'ia he* + activity.", "**Results**: *Kuo ikuna 'emau timi!*", "**ʻIkale Tahi** (sea eagles) is the national rugby team."],
  ex: [["'Oku ou sai'ia he va'inga 'akapulu.", "I like playing rugby."], ["Kuo ikuna 'emau timi!", "Our team has won!"]],
  drills: [{ p: "rugby: ___", a: ["'akapulu", "akapulu"] }, { p: "team: ___", a: ["timi"] }, { p: "to win: ___", a: ["ikuna"] }] });

const fj = sport("fj", 24, { title: "Rakavi: sport", can: ["Say Au taleitaka na qito rakavi", "Say E qaqa na neimami timi!"],
  words: [["rakavi", "rugby"], ["timi", "team"], ["qito", "game; to play"], ["qaqa", "to win; victorious", "v"]],
  sum: "Au taleitaka na qito rakavi (I like playing rugby); E qaqa na neimami timi! (our team won!).",
  body: ["**Likes**: *Au taleitaka na* + activity.", "**Results**: *E qaqa na neimami timi!*", "**Sevens**: Fiji’s rugby sevens team won Olympic gold in 2016 and 2020."],
  ex: [["Au taleitaka na qito rakavi.", "I like playing rugby."], ["E qaqa na neimami timi!", "Our team won!"]],
  drills: [{ p: "rugby: ___", a: ["rakavi"] }, { p: "team: ___", a: ["timi"] }, { p: "to win: ___", a: ["qaqa"] }] });

const pap = sport("pap", 24, { title: "Deporte: sport", can: ["Say Mi gusta hunga futbòl", "Say Nos ekipo a gana!"],
  words: [["deporte", "sport"], ["futbòl", "football"], ["ekipo", "team"], ["wega", "game; match"], ["gana", "to win", "v"]],
  sum: "Mi gusta hunga futbòl (I like playing football); Nos ekipo a gana! (our team won!).",
  body: ["**Likes**: *Mi gusta* + verb: *Mi gusta hunga futbòl*.", "**Results**: *Nos ekipo a gana!*, *Nos a pèrdè* (we lost).", "**Baseball** is also big in Curaçao and Aruba; several islanders have played in the US major leagues."],
  ex: [["Mi gusta hunga futbòl ku mi amigunan.", "I like playing football with my friends."], ["Nos ekipo a gana!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ekipo"] }, { p: "game, match: ___", a: ["wega"] }, { p: "to win: ___", a: ["gana"] }] });

const jam = sport("jam", 19, { title: "Cricket an football: sport", can: ["Say Mi love play cricket", "Say Wi win!"],
  words: [["cricket", "cricket"], ["football", "football"], ["team", "team"], ["win", "to win", "v"]],
  sum: "Mi love play cricket (I love playing cricket); Wi win! (we won!); Dem beat wi (we lost).",
  body: ["**Likes**: *Mi love* + verb: *Mi love play cricket*.", "**Results**: *Wi win!*, *Dem beat wi*.", "**Athletics**: Jamaican sprinters are world famous; *run* fast is *run fass*."],
  ex: [["Mi love play cricket wid mi bredren dem.", "I love playing cricket with my friends."], ["Wi win!", "We won!"]],
  drills: [{ p: "team: ___", a: ["team"] }, { p: "to win: ___", a: ["win"] }, { p: "cricket: ___", a: ["cricket"] }] });

const mfe = sport("mfe", 24, { title: "Lespor: sport", can: ["Say Mo kontan zwe foutbol", "Say Nou lekip finn ganie!"],
  words: [["lespor", "sport"], ["foutbol", "football"], ["lekip", "team"], ["zwe", "to play", "v"], ["ganie", "to win", "v"]],
  sum: "Mo kontan zwe foutbol (I like playing football); Nou lekip finn ganie! (our team has won!).",
  body: ["**Likes**: *Mo kontan* + verb: *Mo kontan zwe foutbol*.", "**Results**: *Nou lekip finn ganie!*, *Nou finn perdi* (we lost).", "**finn** marks a completed action."],
  ex: [["Mo kontan zwe foutbol ar mo bann kamarad.", "I like playing football with my friends."], ["Nou lekip finn ganie!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["lekip"] }, { p: "to play: ___", a: ["zwe"] }, { p: "to win: ___", a: ["ganie"] }] });

const gcf = sport("gcf", 24, { title: "Lèspò: sport", can: ["Say Mwen enmé jwé foutbòl", "Say Ékip an nou gangné!"],
  words: [["lèspò", "sport"], ["foutbòl", "football"], ["ékip", "team"], ["jwé", "to play", "v"], ["gangné", "to win", "v"]],
  sum: "Mwen enmé jwé foutbòl (I like playing football); Ékip an nou gangné! (our team won!).",
  body: ["**Likes**: *Mwen enmé* + verb: *Mwen enmé jwé foutbòl*.", "**Results**: *Ékip an nou gangné!*, *Nou pèd* (we lost).", "**Our** comes after the noun: *ékip an nou*."],
  ex: [["Mwen enmé jwé foutbòl épi zanmi an mwen.", "I like playing football with my friends."], ["Ékip an nou gangné!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ékip", "ekip"] }, { p: "to play: ___", a: ["jwé", "jwe"] }, { p: "to win: ___", a: ["gangné", "gangne"] }] });

const kri = sport("kri", 19, { title: "Futbɔl: sport", can: ["Say A lɛk fɔ ple futbɔl", "Say Wi tim win!"],
  words: [["futbɔl", "football"], ["tim", "team"], ["ple", "to play", "v"], ["win", "to win", "v"]],
  sum: "A lɛk fɔ ple futbɔl (I like playing football); Wi tim win! (our team won!).",
  body: ["**Likes**: *A lɛk fɔ* + verb: *A lɛk fɔ ple futbɔl*.", "**Results**: *Wi tim win!*", "**National team**: the Leone Stars."],
  ex: [["A lɛk fɔ ple futbɔl wit mi padi dɛm.", "I like playing football with my friends."], ["Wi tim win!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["tim"] }, { p: "to play: ___", a: ["ple"] }, { p: "football: ___", a: ["futbɔl", "futbol"] }] });

const kea = sport("kea", 24, { title: "Disportu: sport", can: ["Say N gosta di djuga futebol", "Say Nos ekipa ganha!"],
  words: [["futebol", "football"], ["ekipa", "team"], ["djuga", "to play", "v"], ["ganha", "to win", "v"]],
  sum: "N gosta di djuga futebol (I like playing football); Nos ekipa ganha! (our team won!).",
  body: ["**Likes**: *N gosta di* + verb: *N gosta di djuga futebol*.", "**Results**: *Nos ekipa ganha!*", "**National team**: the *Tubarões Azuis* (Blue Sharks)."],
  ex: [["N gosta di djuga futebol ku nha amigus.", "I like playing football with my friends."], ["Nos ekipa ganha!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ekipa"] }, { p: "to play: ___", a: ["djuga"] }, { p: "to win: ___", a: ["ganha"] }] });

export const EXT_TOPICS_61 = { mi, sm, to, fj, pap, jam, mfe, gcf, kri, kea };
