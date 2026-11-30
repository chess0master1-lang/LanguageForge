// Sport units for Kinyarwanda, Kirundi, Lingala, Wolof, Twi, Setswana, Sesotho, Sepedi, siSwati, Luganda and Oromo.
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

const rw = sport("rw", 25, { title: "Umupira: sport", can: ["Say Nkunda gukina umupira w’amaguru", "Say Ikipe yacu yatsinze!"],
  words: [["umupira w’amaguru", "football"], ["ikipe", "team"], ["umukino", "game; match"], ["gutsinda", "to win", "v"]],
  sum: "Nkunda gukina umupira w’amaguru (I like playing football); Ikipe yacu yatsinze! (our team won!).",
  body: ["**Likes**: *Nkunda* + infinitive: *Nkunda gukina umupira w’amaguru*.", "**Results**: *Ikipe yacu yatsinze!*", "**Football** is *umupira w’amaguru* (“ball of the feet”)."],
  ex: [["Nkunda gukina umupira w’amaguru n’inshuti zanjye.", "I like playing football with my friends."], ["Ikipe yacu yatsinze!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ikipe"] }, { p: "game, match: ___", a: ["umukino"] }, { p: "to win: ___", a: ["gutsinda"] }] });

const rn = sport("rn", 23, { title: "Umupira: sport", can: ["Say Ndakunda gukina umupira", "Say Umugwi wacu watsinze!"],
  words: [["umupira w’amaguru", "football"], ["umugwi", "team; group"], ["umukino", "game; match"], ["gutsinda", "to win", "v"]],
  sum: "Ndakunda gukina umupira (I like playing football); Umugwi wacu watsinze! (our team won!).",
  body: ["**Likes**: *Ndakunda* + infinitive: *Ndakunda gukina umupira*.", "**Results**: *Umugwi wacu watsinze!*", "**Our** agrees with the noun: *umugwi wacu*, *ikipe yacu*."],
  ex: [["Ndakunda gukina umupira n’abagenzi banje.", "I like playing football with my friends."], ["Umugwi wacu watsinze!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["umugwi"] }, { p: "game, match: ___", a: ["umukino"] }, { p: "to win: ___", a: ["gutsinda"] }] });

const ln = sport("ln", 25, { title: "Ndembo: sport", can: ["Say Nalingaka kobeta ndembo", "Say Ekipe na biso elongi!"],
  words: [["ndembo", "ball; football"], ["ekipe", "team"], ["lisano", "game"], ["kolonga", "to win", "v"]],
  sum: "Nalingaka kobeta ndembo (I like playing football); Ekipe na biso elongi! (our team won!).",
  body: ["**Likes**: *Nalingaka* + infinitive: *Nalingaka kobeta ndembo* (“to kick the ball”).", "**Results**: *Ekipe na biso elongi!*", "**Our**: *na biso* after the noun."],
  ex: [["Nalingaka kobeta ndembo na baninga na ngai.", "I like playing football with my friends."], ["Ekipe na biso elongi!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ekipe"] }, { p: "game: ___", a: ["lisano"] }, { p: "to win: ___", a: ["kolonga"] }] });

const wo = sport("wo", 24, { title: "Futbal ak làmb: sport", can: ["Say Bëgg naa fo futbal", "Say Sunu ekib daan na!"],
  words: [["futbal", "football"], ["ekib", "team"], ["làmb", "Senegalese wrestling"], ["daan", "to win; to beat", "v"]],
  sum: "Bëgg naa fo futbal (I like playing football); Sunu ekib daan na! (our team won!); làmb (Senegalese wrestling).",
  body: ["**Likes**: *Bëgg naa* + verb: *Bëgg naa fo futbal*.", "**Results**: *Sunu ekib daan na!*", "**Làmb**: traditional wrestling, Senegal’s most watched sport, with drumming and praise songs."],
  ex: [["Bëgg naa fo futbal ak samay xarit.", "I like playing football with my friends."], ["Sunu ekib daan na!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ekib"] }, { p: "wrestling: ___", a: ["làmb", "lamb"] }, { p: "to win: ___", a: ["daan"] }] });

const tw = sport("tw", 24, { title: "Bɔɔl: sport", can: ["Say Me pɛ sɛ mebɔ bɔɔl", "Say Yɛn kuo no adi nkunim!"],
  words: [["bɔɔl", "ball; football"], ["kuo", "team; group"], ["agodie", "game; play"], ["di nkunim", "to win", "v"]],
  sum: "Me pɛ sɛ mebɔ bɔɔl (I like playing football); Yɛn kuo no adi nkunim! (our team has won!).",
  body: ["**Likes**: *Me pɛ sɛ* + verb: *Me pɛ sɛ mebɔ bɔɔl*.", "**Results**: *Yɛn kuo no adi nkunim!*", "**National team**: the Black Stars."],
  ex: [["Me pɛ sɛ mebɔ bɔɔl ne me nnamfo.", "I like playing football with my friends."], ["Yɛn kuo no adi nkunim!", "Our team has won!"]],
  drills: [{ p: "football: ___", a: ["bɔɔl", "bool"] }, { p: "team: ___", a: ["kuo"] }, { p: "game: ___", a: ["agodie"] }] });

const tn = sport("tn", 24, { title: "Kgwele ya dinao: sport", can: ["Say Ke rata go tshameka kgwele ya dinao", "Say Setlhopha sa rona se fentse!"],
  words: [["kgwele ya dinao", "football"], ["setlhopha", "team"], ["motshameko", "game; match"], ["fenya", "to win; to beat", "v"]],
  sum: "Ke rata go tshameka kgwele ya dinao (I like playing football); Setlhopha sa rona se fentse! (our team has won!).",
  body: ["**Likes**: *Ke rata go* + verb: *Ke rata go tshameka kgwele ya dinao*.", "**Results**: *Setlhopha sa rona se fentse!*", "**Our** agrees: *setlhopha sa rona*."],
  ex: [["Ke rata go tshameka kgwele ya dinao le ditsala tsa me.", "I like playing football with my friends."], ["Setlhopha sa rona se fentse!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["setlhopha"] }, { p: "game, match: ___", a: ["motshameko"] }, { p: "to win: ___", a: ["fenya"] }] });

const st = sport("st", 23, { title: "Bolo ya maoto: sport", can: ["Say Ke rata ho bapala bolo ya maoto", "Say Sehlopha sa rona se hlotse!"],
  words: [["bolo ya maoto", "football"], ["sehlopha", "team; group"], ["papadi", "game"], ["hlola", "to win", "v"]],
  sum: "Ke rata ho bapala bolo ya maoto (I like playing football); Sehlopha sa rona se hlotse! (our team has won!).",
  body: ["**Likes**: *Ke rata ho* + verb: *Ke rata ho bapala bolo ya maoto*.", "**Results**: *Sehlopha sa rona se hlotse!*", "**Our** agrees: *sehlopha sa rona*."],
  ex: [["Ke rata ho bapala bolo ya maoto le metswalle ya ka.", "I like playing football with my friends."], ["Sehlopha sa rona se hlotse!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["sehlopha"] }, { p: "game: ___", a: ["papadi"] }, { p: "to win: ___", a: ["hlola"] }] });

const nso = sport("nso", 23, { title: "Kgwele ya maoto: sport", can: ["Say Ke rata go raloka kgwele ya maoto", "Say Sehlopha sa rena se fentše!"],
  words: [["kgwele ya maoto", "football"], ["sehlopha", "team; group"], ["papadi", "game"], ["fenya", "to win; to beat", "v"]],
  sum: "Ke rata go raloka kgwele ya maoto (I like playing football); Sehlopha sa rena se fentše! (our team has won!).",
  body: ["**Likes**: *Ke rata go* + verb: *Ke rata go raloka kgwele ya maoto*.", "**Results**: *Sehlopha sa rena se fentše!*", "**Our** agrees: *sehlopha sa rena*."],
  ex: [["Ke rata go raloka kgwele ya maoto le bagwera ba ka.", "I like playing football with my friends."], ["Sehlopha sa rena se fentše!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["sehlopha"] }, { p: "game: ___", a: ["papadi"] }, { p: "to win: ___", a: ["fenya"] }] });

const ss = sport("ss", 23, { title: "Libhola: sport", can: ["Say Ngitsandza kudlala libhola", "Say Licembu letfu linqobile!"],
  words: [["libhola", "ball; football"], ["licembu", "team; group"], ["umdlalo", "game; match"], ["kunqoba", "to win", "v"]],
  sum: "Ngitsandza kudlala libhola (I like playing football); Licembu letfu linqobile! (our team has won!).",
  body: ["**Likes**: *Ngitsandza* + infinitive: *Ngitsandza kudlala libhola*.", "**Results**: *Licembu letfu linqobile!*", "**Our** agrees with the class: *licembu letfu*."],
  ex: [["Ngitsandza kudlala libhola nebangani bami.", "I like playing football with my friends."], ["Licembu letfu linqobile!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["licembu"] }, { p: "game, match: ___", a: ["umdlalo"] }, { p: "to win: ___", a: ["kunqoba"] }] });

const lg = sport("lg", 18, { title: "Omupiira: sport", can: ["Say Njagala okuzannya omupiira", "Say Ttiimu yaffe ewangudde!"],
  words: [["omupiira", "ball; football"], ["ttiimu", "team"], ["omuzannyo", "game; match"], ["okuwangula", "to win", "v"]],
  sum: "Njagala okuzannya omupiira (I like playing football); Ttiimu yaffe ewangudde! (our team has won!).",
  body: ["**Likes**: *Njagala* + infinitive: *Njagala okuzannya omupiira*.", "**Results**: *Ttiimu yaffe ewangudde!*", "**National team**: the Uganda Cranes."],
  ex: [["Njagala okuzannya omupiira ne mikwano gyange.", "I like playing football with my friends."], ["Ttiimu yaffe ewangudde!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["ttiimu"] }, { p: "game, match: ___", a: ["omuzannyo"] }, { p: "to win: ___", a: ["okuwangula"] }] });

const om = sport("om", 18, { title: "Ispoortii: sport", can: ["Say Kubbaa miilaa taphachuu nan jaalladha", "Say Gareen keenya mo’eera!"],
  words: [["kubbaa miilaa", "football"], ["garee", "team; group"], ["tapha", "game; match"], ["fiigicha", "running (athletics)"]],
  sum: "Kubbaa miilaa taphachuu nan jaalladha (I like playing football); Gareen keenya mo’eera! (our team has won!).",
  body: ["**Likes**: activity + *nan jaalladha*: *Kubbaa miilaa taphachuu nan jaalladha*.", "**Results**: *Gareen keenya mo’eera!*", "**Running** (*fiigicha*): Ethiopia’s long-distance runners are world famous."],
  ex: [["Kubbaa miilaa taphachuu nan jaalladha.", "I like playing football."], ["Gareen keenya mo’eera!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["garee"] }, { p: "game, match: ___", a: ["tapha"] }, { p: "football: kubbaa ___", a: ["miilaa"] }] });

export const EXT_TOPICS_63 = { rw, rn, ln, wo, tw, tn, st, nso, ss, lg, om };
