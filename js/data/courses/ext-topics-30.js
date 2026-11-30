// Feelings units for fourteen newer courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function feel(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Say how you feel, ask what’s wrong and say what you are afraid of.", can: s.can }],
    vocab: s.words.map(([t, g, pos]) => V(t, g, pos || "adj", "emotions", n)),
    grammar: [{ id: `${id}-topic-feelings`, u: n, level: "A2", title: "Saying how you feel", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const hmn = feel("hmn", 16, { title: "Koj zoo li cas? Feelings", can: ["Say Kuv zoo siab, Kuv nkees", "Say Kuv ntshai dev", "Ask Muaj dab tsi?"],
  words: [["zoo siab", "happy; glad"], ["tu siab", "sad"], ["nkees", "tired"], ["npau taws", "angry"], ["ntshai", "afraid; to fear", "v"]],
  sum: "Kuv zoo siab (I’m happy); Kuv tu siab (I’m sad); Kuv nkees (I’m tired); Kuv ntshai dev (I’m afraid of dogs); Muaj dab tsi? (what’s wrong?).",
  body: ["**Feelings work like verbs**: *Kuv zoo siab*, *Nws npau taws* (he is angry).", "**Liver, not heart**: many feelings use *siab* (liver): *zoo siab* (good liver: happy), *tu siab* (broken liver: sad).", "**Asking**: *Muaj dab tsi?* (what’s the matter?); afraid of: *ntshai* + thing."],
  ex: [["Hnub no kuv zoo siab heev.", "Today I’m very happy."], ["Kuv ntshai dev.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: zoo ___", a: ["siab"] }, { p: "tired: ___", a: ["nkees"] }, { p: "afraid: ___", a: ["ntshai"] }] });

const to = feel("to", 16, { title: "Ko e hā e me'a? Feelings", can: ["Say 'Oku ou fiefia", "Say 'Oku ou manavahē he kulī", "Ask Ko e hā e me'a?"],
  words: [["fiefia", "happy"], ["loto mamahi", "sad"], ["helaha'a", "tired"], ["'ita", "angry"], ["manavahē", "afraid"]],
  sum: "'Oku ou fiefia (I’m happy); 'Oku ou helaha'a (I’m tired); 'Oku ou manavahē he kulī (I’m afraid of the dog); Ko e hā e me'a? (what’s the matter?).",
  body: ["**Feelings with 'oku**: *'Oku ou fiefia*, *'Oku ne 'ita* (she is angry).", "**Afraid of**: *manavahē* + *he* + thing: *'Oku ou manavahē he kulī*.", "**Asking**: *Ko e hā e me'a?* (what’s the matter?), *Fēfē hake?* (how are you?)."],
  ex: [["'Oku ou fiefia 'aupito he 'aho ni.", "I’m very happy today."], ["'Oku ou manavahē he kulī.", "I’m afraid of the dog."]],
  drills: [{ p: "happy: ___", a: ["fiefia"] }, { p: "angry: ___", a: ["'ita", "ita"] }, { p: "afraid: ___", a: ["manavahē", "manavahe"] }] });

const rn = feel("rn", 16, { title: "Wumva umeze gute? Feelings", can: ["Say Ndanezerewe, Ndaruhiye", "Say Ntinya imbwa", "Ask Ufise iki?"],
  words: [["ndanezerewe", "I’m happy", "phrase"], ["ndababaye", "I’m sad", "phrase"], ["ndaruhiye", "I’m tired", "phrase"], ["ishavu", "anger", "n"], ["ubwoba", "fear", "n"]],
  sum: "Ndanezerewe (I’m happy); Ndababaye (I’m sad); Ndaruhiye (I’m tired); Mfise ubwoba (I’m afraid); Ntinya imbwa (I’m afraid of dogs); Ufise iki? (what’s wrong?).",
  body: ["**Feelings as verbs**: *Ndanezerewe* (I’m happy), *Ndaruhiye* (I’m tired: “I have become tired”).", "**Fear**: *Mfise ubwoba* (I have fear); afraid of: *gutinya*: *Ntinya imbwa*.", "**Asking**: *Ufise iki?* (what’s wrong with you?)."],
  ex: [["Uyu munsi ndanezerewe cane.", "Today I’m very happy."], ["Ntinya imbwa.", "I’m afraid of dogs."]],
  drills: [{ p: "I’m happy: ___", a: ["ndanezerewe"] }, { p: "I’m tired: ___", a: ["ndaruhiye"] }, { p: "fear: ___", a: ["ubwoba"] }] });

const ss = feel("ss", 16, { title: "Kwentekeni? Feelings", can: ["Say Ngijabulile, Ngikhatsele", "Say Ngiyesaba tinja", "Ask Kwentekeni?"],
  words: [["ngijabulile", "I’m happy", "phrase"], ["ngidzabukile", "I’m sad", "phrase"], ["ngikhatsele", "I’m tired", "phrase"], ["ngitfukutsele", "I’m angry", "phrase"], ["kwesaba", "to be afraid", "v"]],
  sum: "Ngijabulile (I’m happy); Ngidzabukile (I’m sad); Ngikhatsele (I’m tired); Ngitfukutsele (I’m angry); Ngiyesaba tinja (I’m afraid of dogs); Kwentekeni? (what happened?).",
  body: ["**State verbs** in *-ile / -ele*: *Ngijabulile*, *Ngikhatsele*, *Ngitfukutsele*.", "**Afraid of**: *kwesaba*: *Ngiyesaba tinja* (I’m afraid of dogs).", "**Asking**: *Kwentekeni?* (what happened?), *Unjani?* (how are you?)."],
  ex: [["Lamuhla ngijabulile kakhulu.", "Today I’m very happy."], ["Ngiyesaba tinja.", "I’m afraid of dogs."]],
  drills: [{ p: "I’m happy: ___", a: ["ngijabulile"] }, { p: "I’m tired: ___", a: ["ngikhatsele"] }, { p: "What happened?: ___?", a: ["kwentekeni", "Kwentekeni"] }] });

const tet = feel("tet", 16, { title: "Saida mak akontese? Feelings", can: ["Say Ha'u kontente, Ha'u kole", "Say Ha'u ta'uk asu", "Ask Saida mak akontese?"],
  words: [["kontente", "happy"], ["triste", "sad"], ["kole", "tired"], ["hirus", "angry"], ["ta'uk", "afraid"]],
  sum: "Ha'u kontente (I’m happy); Ha'u kole (I’m tired); Ha'u hirus (I’m angry); Ha'u ta'uk asu (I’m afraid of dogs); Saida mak akontese? (what happened?).",
  body: ["**Feelings need no verb**: *Ha'u kontente*, *Nia triste* (she is sad).", "**Afraid of**: *ta'uk* + thing: *Ha'u ta'uk asu*.", "**Asking**: *Saida mak akontese?* (what happened?), *Diak ka lae?* (are you all right?)."],
  ex: [["Ohin ha'u kontente tebes.", "Today I’m really happy."], ["Ha'u ta'uk asu.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["kontente"] }, { p: "tired: ___", a: ["kole"] }, { p: "afraid: ___", a: ["ta'uk", "tauk"] }] });

const ilo = feel("ilo", 16, { title: "Ania ti napasamak? Feelings", can: ["Say Naragsakak, Nabannogak", "Say Mabutengak iti aso", "Ask Ania ti napasamak?"],
  words: [["naragsak", "happy"], ["naliday", "sad"], ["nabannog", "tired"], ["nakaunget", "angry"], ["mabuteng", "afraid"]],
  sum: "Naragsakak (I’m happy); Nabannogak (I’m tired); Nakaungetak (I’m angry); Mabutengak iti aso (I’m afraid of dogs); Ania ti napasamak? (what happened?).",
  body: ["**Feelings take the person ending**: *naragsak + -ak → Naragsakak* (I’m happy), *Naliday isuna* (she is sad).", "**Afraid of**: *Mabutengak iti* + thing: *Mabutengak iti aso*.", "**Asking**: *Ania ti napasamak?* (what happened?)."],
  ex: [["Naragsakak unay ita nga aldaw.", "I’m very happy today."], ["Mabutengak iti aso.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["naragsak"] }, { p: "tired: ___", a: ["nabannog"] }, { p: "afraid: ___", a: ["mabuteng"] }] });

const hil = feel("hil", 16, { title: "Ano ang natabo? Feelings", can: ["Say Malipayon ako, Kapoy ako", "Say Nahadlok ako sa ido", "Ask Ano ang natabo?"],
  words: [["malipayon", "happy"], ["masubo", "sad"], ["kapoy", "tired"], ["akig", "angry"], ["hadlok", "fear", "n"]],
  sum: "Malipayon ako (I’m happy); Kapoy ako (I’m tired); Akig ako (I’m angry); Nahadlok ako sa ido (I’m afraid of dogs); Ano ang natabo? (what happened?).",
  body: ["**Feeling first, then the person**: *Malipayon ako*, *Masubo siya* (she is sad).", "**Afraid of**: *Nahadlok ako sa* + thing: *Nahadlok ako sa ido*.", "**Asking**: *Ano ang natabo?* (what happened?), *Okey ka lang?* (are you all right?)."],
  ex: [["Malipayon gid ako subong.", "I’m really happy now."], ["Nahadlok ako sa ido.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["malipayon"] }, { p: "tired: ___", a: ["kapoy"] }, { p: "sad: ___", a: ["masubo"] }] });

const pcm = feel("pcm", 14, { title: "Wetin happen? Feelings", can: ["Say I dey happy, I don tire", "Say I dey fear dog", "Ask Wetin happen? Why you vex?"],
  words: [["happy", "happy"], ["vex", "angry; annoyed"], ["tire", "tired; to tire", "v"], ["fear", "to be afraid; fear", "v"], ["sad", "sad"]],
  sum: "I dey happy (I’m happy); I don tire (I’m tired); I vex (I’m angry); I dey fear dog (I’m afraid of dogs); Wetin happen? (what happened?).",
  body: ["**Feelings with dey or don**: *I dey happy*, *I don tire* (I’ve got tired).", "**Angry**: *vex*: *Why you vex?* (why are you angry?).", "**Afraid of**: *I dey fear* + thing: *I dey fear dog*."],
  ex: [["Today I dey happy well well.", "Today I’m very happy."], ["Wetin happen? Why you vex?", "What happened? Why are you angry?"]],
  drills: [{ p: "angry: ___", a: ["vex"] }, { p: "I’m tired: I don ___", a: ["tire"] }, { p: "What happened?: Wetin ___?", a: ["happen"] }] });

const pap = feel("pap", 16, { title: "Kiko a pasa? Feelings", can: ["Say Mi ta kontentu, Mi ta kansá", "Say Mi tin miedu di kachó", "Ask Kiko a pasa?"],
  words: [["kontentu", "happy"], ["tristu", "sad"], ["kansá", "tired"], ["rabia", "anger", "n"], ["miedu", "fear", "n"]],
  sum: "Mi ta kontentu (I’m happy); Mi ta kansá (I’m tired); Mi tin rabia (I’m angry); Mi tin miedu di kachó (I’m afraid of dogs); Kiko a pasa? (what happened?).",
  body: ["**Feelings with ta**: *Mi ta kontentu*, *E ta tristu* (she is sad).", "**Feelings you “have”**: *Mi tin rabia* (I’m angry), *Mi tin miedu di kachó*.", "**Asking**: *Kiko a pasa?* (what happened?)."],
  ex: [["Awe mi ta hopi kontentu.", "Today I’m very happy."], ["Mi tin miedu di kachó.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["kontentu"] }, { p: "tired: ___", a: ["kansá", "kansa"] }, { p: "fear: ___", a: ["miedu"] }] });

const jam = feel("jam", 14, { title: "Wah happen? Feelings", can: ["Say Mi happy, Mi tired", "Say Mi fraid a dawg", "Ask Wah happen? Wah mek yuh vex?"],
  words: [["vex", "angry; annoyed"], ["fraid", "afraid"], ["tired", "tired"], ["happy", "happy"], ["bex", "cross; upset"]],
  sum: "Mi happy (I’m happy); Mi tired (I’m tired); Mi vex (I’m angry); Mi fraid a dawg (I’m afraid of dogs); Wah happen? (what happened?).",
  body: ["**Feelings need no verb**: *Mi happy*, *Im vex* (he’s angry).", "**Afraid of**: *fraid a* + thing: *Mi fraid a dawg*.", "**Asking**: *Wah happen?* (what happened?), *Wah mek yuh vex?* (why are you angry?)."],
  ex: [["Mi happy bad today.", "I’m really happy today."], ["Mi fraid a dawg.", "I’m afraid of dogs."]],
  drills: [{ p: "angry: ___", a: ["vex"] }, { p: "afraid: ___", a: ["fraid"] }, { p: "What happened?: Wah ___?", a: ["happen"] }] });

const mfe = feel("mfe", 16, { title: "Ki finn arive? Feelings", can: ["Say Mo kontan, Mo fatige", "Say Mo per lisien", "Ask Ki finn arive?"],
  words: [["kontan", "happy"], ["tris", "sad"], ["fatige", "tired"], ["ankoler", "angry"], ["per", "afraid; to fear", "v"]],
  sum: "Mo kontan (I’m happy); Mo fatige (I’m tired); Mo ankoler (I’m angry); Mo per lisien (I’m afraid of dogs); Ki finn arive? (what happened?).",
  body: ["**Feelings need no verb**: *Mo kontan*, *Li tris* (she is sad).", "**Afraid of**: *per* + thing: *Mo per lisien*.", "**Asking**: *Ki finn arive?* (what happened?), *To bien?* (are you OK?)."],
  ex: [["Zordi mo bien kontan.", "Today I’m very happy."], ["Mo per lisien.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["kontan"] }, { p: "tired: ___", a: ["fatige"] }, { p: "angry: ___", a: ["ankoler"] }] });

const gcf = feel("gcf", 16, { title: "Sa ki rivé? Feelings", can: ["Say Mwen kontan, Mwen las", "Say Mwen pè chyen", "Ask Sa ki rivé?"],
  words: [["kontan", "happy"], ["tris", "sad"], ["las", "tired"], ["an kòlè", "angry", "phrase"], ["pè", "afraid; to fear", "v"]],
  sum: "Mwen kontan (I’m happy); Mwen las (I’m tired); Mwen an kòlè (I’m angry); Mwen pè chyen (I’m afraid of dogs); Sa ki rivé? (what happened?).",
  body: ["**Feelings need no verb**: *Mwen kontan*, *I tris* (she is sad).", "**Afraid of**: *pè* + thing: *Mwen pè chyen*.", "**Asking**: *Sa ki rivé?* (what happened?), *Sa ou ni?* (what’s wrong with you?)."],
  ex: [["Jodi-a mwen kontan anpil.", "Today I’m very happy."], ["Mwen pè chyen.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["kontan"] }, { p: "tired: ___", a: ["las"] }, { p: "afraid: ___", a: ["pè", "pe"] }] });

const kri = feel("kri", 14, { title: "Wetin apin? Feelings", can: ["Say A gladi, A taya", "Say A de fred dɔg", "Ask Wetin apin?"],
  words: [["gladi", "happy; glad"], ["sɔri", "sad; sorry"], ["taya", "tired"], ["vɛks", "angry"], ["fred", "afraid"]],
  sum: "A gladi (I’m happy); A taya (I’m tired); A vɛks (I’m angry); A de fred dɔg (I’m afraid of dogs); Wetin apin? (what happened?).",
  body: ["**Feelings need no verb**: *A gladi*, *I vɛks* (he’s angry).", "**Afraid of**: *A de fred* + thing: *A de fred dɔg*.", "**Asking**: *Wetin apin?* (what happened?), *Wetin du yu?* (what’s wrong with you?)."],
  ex: [["Tide a gladi bad.", "Today I’m very happy."], ["A de fred dɔg.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["gladi"] }, { p: "tired: ___", a: ["taya"] }, { p: "angry: ___", a: ["vɛks", "veks"] }] });

const kea = feel("kea", 16, { title: "Kusé ki kontise? Feelings", can: ["Say N sta kontenti, N sta kansadu", "Say N ten medu di katxor", "Ask Kusé ki kontise?"],
  words: [["kontenti", "happy"], ["tristi", "sad"], ["kansadu", "tired"], ["raiba", "anger", "n"], ["medu", "fear", "n"]],
  sum: "N sta kontenti (I’m happy); N sta kansadu (I’m tired); N sta ku raiba (I’m angry); N ten medu di katxor (I’m afraid of dogs); Kusé ki kontise? (what happened?).",
  body: ["**Feelings with sta**: *N sta kontenti*, *E sta tristi* (she is sad).", "**Feelings you “have”**: *N ten medu di katxor*; angry: *N sta ku raiba* (I’m with anger).", "**Asking**: *Kusé ki kontise?* (what happened?)."],
  ex: [["Oji N sta muitu kontenti.", "Today I’m very happy."], ["N ten medu di katxor.", "I’m afraid of dogs."]],
  drills: [{ p: "happy: ___", a: ["kontenti"] }, { p: "tired: ___", a: ["kansadu"] }, { p: "fear: ___", a: ["medu"] }] });

export const EXT_TOPICS_30 = { hmn, to, rn, ss, tet, ilo, hil, pcm, pap, jam, mfe, gcf, kri, kea };
