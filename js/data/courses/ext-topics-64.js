// Sport units for Tetum, Ilocano, Hiligaynon, Hmong, Breton, Guarani, Taiwanese Hokkien, Occitan, Minangkabau, Tigrinya and Maithili.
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

const tet = sport("tet", 24, { title: "Desportu: sport", can: ["Say Ha'u gosta joga futebol", "Say Ami-nia ekipa manán!"],
  words: [["futebol", "football"], ["ekipa", "team"], ["joga", "to play (a sport)", "v"], ["manán", "to win", "v"]],
  sum: "Ha'u gosta joga futebol (I like playing football); Ami-nia ekipa manán! (our team won!).",
  body: ["**Likes**: *Ha'u gosta* + verb: *Ha'u gosta joga futebol*.", "**Results**: *Ami-nia ekipa manán!*; *lakon* is to lose.", "**Our**: *ami-nia* (not including you), *ita-nia* (including you)."],
  ex: [["Ha'u gosta joga futebol ho ha'u-nia belun sira.", "I like playing football with my friends."], ["Ami-nia ekipa manán!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["ekipa"] }, { p: "to play: ___", a: ["joga"] }, { p: "to win: ___", a: ["manán", "manan"] }] });

const ilo = sport("ilo", 24, { title: "Basketbol: sport", can: ["Say Kayatko ti agay-ayam ti basketbol", "Say Nangabak ti koponanmi!"],
  words: [["basketbol", "basketball"], ["koponan", "team"], ["ay-ayam", "game; play"], ["mangabak", "to win", "v"]],
  sum: "Kayatko ti agay-ayam ti basketbol (I like playing basketball); Nangabak ti koponanmi! (our team won!).",
  body: ["**Likes**: *Kayatko ti* + activity.", "**Results**: *Nangabak ti koponanmi!* (*-mi* = our, not including you).", "**Basketball** is the most popular sport in the Philippines."],
  ex: [["Kayatko ti agay-ayam ti basketbol.", "I like playing basketball."], ["Nangabak ti koponanmi!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["koponan"] }, { p: "game: ___", a: ["ay-ayam"] }, { p: "to win: ___", a: ["mangabak"] }] });

const hil = sport("hil", 24, { title: "Basketbol: sport", can: ["Say Gusto ko maghampang basketbol", "Say Nagdaog ang amon koponan!"],
  words: [["basketbol", "basketball"], ["koponan", "team"], ["hampang", "game; play"], ["daog", "to win", "v"]],
  sum: "Gusto ko maghampang basketbol (I like playing basketball); Nagdaog ang amon koponan! (our team won!).",
  body: ["**Likes**: *Gusto ko* + verb: *Gusto ko maghampang basketbol*.", "**Results**: *Nagdaog ang amon koponan!*", "**Our**: *amon* (not including you), *aton* (including you)."],
  ex: [["Gusto ko maghampang basketbol upod sa akon mga abyan.", "I like playing basketball with my friends."], ["Nagdaog ang amon koponan!", "Our team won!"]],
  drills: [{ p: "team: ___", a: ["koponan"] }, { p: "game, play: ___", a: ["hampang"] }, { p: "to win: ___", a: ["daog"] }] });

const hmn = sport("hmn", 23, { title: "Ncaws pob: sport", can: ["Say Kuv nyiam ncaws pob", "Say Peb pab pawg yeej lawm!"],
  words: [["ncaws pob", "to play football; football", "v"], ["pab pawg", "team; group"], ["kev ua si", "sport; play"], ["yeej", "to win", "v"]],
  sum: "Kuv nyiam ncaws pob (I like playing football); Peb pab pawg yeej lawm! (our team has won!).",
  body: ["**Likes**: *Kuv nyiam* + activity: *Kuv nyiam ncaws pob*.", "**Results**: *Peb pab pawg yeej lawm!*; *swb* is to lose.", "**Festivals**: Hmong New Year gatherings often include football and volleyball tournaments."],
  ex: [["Kuv nyiam ncaws pob nrog kuv cov phooj ywg.", "I like playing football with my friends."], ["Peb pab pawg yeej lawm!", "Our team has won!"]],
  drills: [{ p: "team: pab ___", a: ["pawg"] }, { p: "to win: ___", a: ["yeej"] }, { p: "I like: Kuv ___", a: ["nyiam"] }] });

const br = sport("br", 25, { title: "Sport: sport", can: ["Say Plijout a ra din c’hoari mell-droad", "Say Gounezet hon eus!"],
  words: [["mell-droad", "football"], ["skipailh", "team"], ["c’hoari", "to play; game", "v"], ["gounit", "to win", "v"], ["gouren", "Breton wrestling"]],
  sum: "Plijout a ra din c’hoari mell-droad (I like playing football); Gounezet hon eus! (we’ve won!); gouren (Breton wrestling).",
  body: ["**Likes**: *Plijout a ra din* + verb.", "**Results**: *Gounezet hon eus!* (we’ve won!), *Kollet hon eus* (we’ve lost).", "**Gouren**: traditional Breton wrestling, still taught in clubs."],
  ex: [["Plijout a ra din c’hoari mell-droad gant ma mignoned.", "I like playing football with my friends."], ["Gounezet hon eus!", "We’ve won!"]],
  drills: [{ p: "team: ___", a: ["skipailh"] }, { p: "to win: ___", a: ["gounit"] }, { p: "Breton wrestling: ___", a: ["gouren"] }] });

const gn = sport("gn", 29, { title: "Mangapy: sport", can: ["Say Che ambosarái mangapy", "Say Ñande aty ogana!"],
  words: [["mangapy", "football"], ["aty", "team; group"], ["ñembosarái", "game; play"]],
  sum: "Che ambosarái mangapy (I play football); Ñande aty ogana! (our team won!).",
  body: ["**Playing**: *ambosarái* (I play): *Che ambosarái mangapy*.", "**Results**: *Ñande aty ogana!* (*ganá* is a Spanish loan).", "**Our**: *ñande* (including you), *ore* (not including you)."],
  ex: [["Che ambosarái mangapy che irũnguéra ndive.", "I play football with my friends."], ["Ñande aty ogana!", "Our team won!"]],
  drills: [{ p: "football: ___", a: ["mangapy"] }, { p: "team: ___", a: ["aty"] }, { p: "game, play: ___", a: ["ñembosarái", "nembosarai"] }] });

const nan = sport("nan", 18, { title: "運動: sport", can: ["Say 我上愛拍棒球", "Say 阮這隊贏矣！"],
  words: [["運動", "sport; exercise", "n", "ūn-tōng"], ["棒球", "baseball", "n", "pāng-kiû"], ["隊", "team", "n", "tuī"], ["贏", "to win", "v", "iânn"], ["輸", "to lose", "v", "su"]],
  sum: "我上愛拍棒球 (guá siōng ài phah pāng-kiû: I love playing baseball most); 阮這隊贏矣！ (guán tsit tuī iânn--ah!: our team won!).",
  body: ["**Likes**: *我上愛* + activity (I like … most): *我上愛拍棒球*.", "**Results**: *贏* (iânn, win) and *輸* (su, lose): *阮這隊贏矣！*", "**Baseball** is Taiwan’s favourite team sport."],
  ex: [["我上愛拍棒球。", "guá siōng ài phah pāng-kiû. — I love playing baseball most."], ["阮這隊贏矣！", "guán tsit tuī iânn--ah! — Our team won!"]],
  drills: [{ p: "baseball: ___", a: ["棒球", "pāng-kiû", "pang-kiu"] }, { p: "to win: ___", a: ["贏", "iânn", "iann"] }, { p: "to lose: ___", a: ["輸", "su"] }] });

const oc = sport("oc", 18, { title: "L’espòrt: sport", can: ["Say M’agrada jogar al rugbi", "Say Avèm ganhat!"],
  words: [["espòrt", "sport"], ["rugbi", "rugby"], ["equipa", "team"], ["ganhar", "to win", "v"]],
  sum: "M’agrada jogar al rugbi (I like playing rugby); Avèm ganhat! (we’ve won!); Avèm perdut (we’ve lost).",
  body: ["**Likes**: *M’agrada* + infinitive: *M’agrada jogar al rugbi*.", "**Results**: *Avèm ganhat!*, *Avèm perdut*.", "**Rugby** is the big team sport of southern France, the Occitan-speaking area."],
  ex: [["M’agrada jogar al rugbi amb los amics.", "I like playing rugby with my friends."], ["Nòstra equipa a ganhat!", "Our team has won!"]],
  drills: [{ p: "team: ___", a: ["equipa"] }, { p: "to win: ___", a: ["ganhar"] }, { p: "rugby: ___", a: ["rugbi"] }] });

const min = sport("min", 18, { title: "Olahraga: sport", can: ["Say Ambo suko main sepak bola", "Say Tim kami manang!"],
  words: [["sepak bola", "football"], ["tim", "team"], ["pacu jawi", "pacu jawi (bull race)"], ["manang", "to win", "v"]],
  sum: "Ambo suko main sepak bola (I like playing football); Tim kami manang! (our team won!); pacu jawi (bull race).",
  body: ["**Likes**: *Ambo suko* + activity: *Ambo suko main sepak bola*.", "**Results**: *Tim kami manang!*", "**Pacu jawi**: a jockey holds the tails of two bulls racing through a wet rice field after the harvest."],
  ex: [["Ambo suko main sepak bola jo kawan-kawan.", "I like playing football with friends."], ["Tim kami manang!", "Our team won!"]],
  drills: [{ p: "football: sepak ___", a: ["bola"] }, { p: "team: ___", a: ["tim"] }, { p: "to win: ___", a: ["manang"] }] });

const ti = sport("ti", 18, { title: "ስፖርት: sport", can: ["Say ኩዕሶ ምጽዋት ይፈቱ እየ", "Say ጋንታና ተዓዊታ!"],
  words: [["ኩዕሶ", "ball; football", "n", "ku'iso"], ["ጋንታ", "team", "n", "ganta"], ["ጸወታ", "game; play", "n", "tsewta"], ["ብሽክሌታ", "bicycle; cycling", "n", "bishkleta"]],
  sum: "ኩዕሶ ምጽዋት ይፈቱ እየ (ku'iso mitswat yifetu iye: I like playing football); ጋንታና ተዓዊታ! (gantana te'awita!: our team won!).",
  body: ["**Likes**: activity + *ይፈቱ እየ* (I like): *ኩዕሶ ምጽዋት ይፈቱ እየ*.", "**Results**: *ጋንታና ተዓዊታ!*", "**Cycling** (*ብሽክሌታ*) is Eritrea’s best-loved sport."],
  ex: [["ኩዕሶ ምጽዋት ይፈቱ እየ።", "ku'iso mitswat yifetu iye. — I like playing football."], ["ጋንታና ተዓዊታ!", "gantana te'awita! — Our team won!"]],
  drills: [{ p: "team: ___", a: ["ጋንታ", "ganta"] }, { p: "ball, football: ___", a: ["ኩዕሶ", "ku'iso", "kuiso"] }, { p: "cycling: ___", a: ["ብሽክሌታ", "bishkleta"] }] });

const mai = sport("mai", 18, { title: "खेल: sport", can: ["Say हमरा क्रिकेट खेलब नीक लगैत अछि", "Say हमर टीम जीत गेल!"],
  words: [["खेल", "game; sport", "n", "khel"], ["क्रिकेट", "cricket", "n", "krikeṭ"], ["टीम", "team", "n", "ṭīm"], ["जीतब", "to win", "v", "jītab"]],
  sum: "हमरा क्रिकेट खेलब नीक लगैत अछि (hamrā krikeṭ khelab nīk lagait achi: I like playing cricket); हमर टीम जीत गेल! (hamar ṭīm jīt gel!: our team won!).",
  body: ["**Likes**: *हमरा* + activity + *नीक लगैत अछि* (seems good to me).", "**Results**: *हमर टीम जीत गेल!*", "**Cricket** is the most followed sport in Mithila, as across India and Nepal."],
  ex: [["हमरा क्रिकेट खेलब नीक लगैत अछि।", "hamrā krikeṭ khelab nīk lagait achi. — I like playing cricket."], ["हमर टीम जीत गेल!", "hamar ṭīm jīt gel! — Our team won!"]],
  drills: [{ p: "team: ___", a: ["टीम", "ṭīm", "tim"] }, { p: "cricket: ___", a: ["क्रिकेट", "krikeṭ", "kriket"] }, { p: "game, sport: ___", a: ["खेल", "khel"] }] });

export const EXT_TOPICS_64 = { tet, ilo, hil, hmn, br, gn, nan, oc, min, ti, mai };
