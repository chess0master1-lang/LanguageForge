// Nature, colour and school units for Māori, Breton, Kinyarwanda, Wolof, Lingala and Samoan.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

const GOALS = {
  nature: ["Nature and animals", "Name animals and features of the landscape."],
  colours: ["Colours and describing things", "Name colours and describe things."],
  school: ["School and studying", "Talk about school, lessons, writing and exams."],
};
const LEVEL = { colours: "A1" };

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.key];
    const level = LEVEL[s.key] || "A2";
    out.units.push({ n, level, title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || "n", s.key, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: n, level, title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const mi = topics("mi", 16,
  { key: "nature", title: "Te taiao: nature", can: ["Name animals and the land", "Say your pepeha: Ko … te maunga", "Say I kite au i …"],
    words: [["kurī", "dog"], ["ngeru", "cat"], ["manu", "bird"], ["maunga", "mountain"], ["awa", "river"], ["rākau", "tree"], ["ngahere", "forest"]],
    sum: "I kite au i te manu (I saw the bird); in a pepeha (introduction) you name your mountain and river: Ko Taranaki te maunga, ko Waitara te awa.",
    body: ["**Seeing**: *I kite au i* + noun: *I kite au i tētahi manu* (I saw a bird).", "**Pepeha**: Māori introduce themselves through the land: *Ko … te maunga* (… is the mountain), *Ko … te awa* (… is the river).", "**The forest**: *te ngahere*; birds such as the *tūī* and *kererū* live there."],
    ex: [["Ko Taranaki te maunga, ko Waitara te awa.", "Taranaki is my mountain, Waitara is my river."], ["I kite au i tētahi manu i te rākau.", "I saw a bird in the tree."]],
    drills: [{ p: "mountain: ___", a: ["maunga"] }, { p: "river: ___", a: ["awa"] }, { p: "bird: ___", a: ["manu"] }] },
  { key: "colours", title: "Ngā kara: colours", can: ["Name colours", "Put colours after the noun", "Say He motokā whero tāku"],
    words: [["kara", "colour"], ["whero", "red", "", "adj"], ["pango", "black", "", "adj"], ["mā", "white", "", "adj"], ["kahurangi", "blue", "", "adj"], ["kākāriki", "green", "", "adj"], ["kōwhai", "yellow", "", "adj"]],
    sum: "Colours follow the noun: he motokā whero (a red car); He kahurangi te rangi (the sky is blue); He aha te kara? (what colour is it?).",
    body: ["**After the noun**: *he motokā whero*, *te whare mā* (the white house).", "**“Is” + colour**: *He kahurangi te rangi* (the sky is blue), *He pango te kurī* (the dog is black).", "**Names from nature**: *kākāriki* (green) is also a parakeet; *kōwhai* (yellow) is a tree with yellow flowers."],
    ex: [["He motokā whero tāku.", "I have a red car."], ["He kahurangi te rangi i tēnei rā.", "The sky is blue today."]],
    drills: [{ p: "red: ___", a: ["whero"] }, { p: "black: ___", a: ["pango"] }, { p: "colour: ___", a: ["kara"] }] },
  { key: "school", title: "Ki te kura: school", can: ["Say Kei te ako au i te reo Māori", "Say He whakamātautau tāku āpōpō", "Name classroom things"],
    words: [["ākonga", "student; learner"], ["akomanga", "classroom"], ["whakamātautau", "test; exam"], ["pene", "pen"], ["tuhi", "write", "", "v"], ["ako", "learn; teach", "", "v"]],
    sum: "Kei te ako au i te reo Māori (I’m learning Māori); He whakamātautau tāku āpōpō (I have a test tomorrow); ako means both to learn and to teach.",
    body: ["**Learning and teaching** are one word: *ako*: *Kei te ako au i te reo Māori*; a teacher is a *kaiako*.", "**Tests**: *He whakamātautau tāku āpōpō*.", "**In class**: *Tuhia tō ingoa* (write your name: *tuhi* → *tuhia*)."],
    ex: [["Kei te ako au i te reo Māori ki te kura.", "I’m learning Māori at school."], ["He whakamātautau tāku āpōpō.", "I have a test tomorrow."]],
    drills: [{ p: "student: ___", a: ["ākonga", "akonga"] }, { p: "test: ___", a: ["whakamātautau", "whakamatautau"] }, { p: "to write: ___", a: ["tuhi"] }] });

const br = topics("br", 15,
  { key: "nature", title: "An natur: nature", can: ["Name animals and the landscape", "Say Gwelet em eus ul labous", "Talk about ar mor"],
    words: [["ki", "dog"], ["marc'h", "horse"], ["labous", "bird"], ["menez", "mountain; hill"], ["stêr", "river"], ["gwezenn", "tree"], ["mor", "sea"]],
    sum: "Gwelet em eus ul labous (I saw a bird); Ar mor a zo brav (the sea is beautiful); war ar wezenn (on the tree: gwezenn → wezenn after ar).",
    body: ["**Seeing**: *Gwelet em eus* + noun: *Gwelet em eus ul labous*.", "**Mutation after the article**: feminine *gwezenn* → *ar wezenn* (the tree).", "**Brittany** is shaped by the sea: *Arvor* (the coast) and *Argoad* (the inland woods)."],
    ex: [["Gwelet em eus ul labous war ar wezenn.", "I saw a bird on the tree."], ["Ar mor a zo brav hiziv.", "The sea is beautiful today."]],
    drills: [{ p: "dog: ___", a: ["ki"] }, { p: "sea: ___", a: ["mor"] }, { p: "mountain; hill: ___", a: ["menez"] }] },
  { key: "colours", title: "Al livioù: colours", can: ["Name colours", "Mutate after feminine nouns", "Say Gwenn ha du"],
    words: [["liv", "colour"], ["ruz", "red", "", "adj"], ["du", "black", "", "adj"], ["gwenn", "white", "", "adj"], ["glas", "blue; green", "", "adj"], ["melen", "yellow", "", "adj"]],
    sum: "Colours follow the noun: ur wetur ruz (a red car); feminine nouns soften them: ur sae wenn (a white dress); the Breton flag is Gwenn ha du (white and black).",
    body: ["**After the noun**: *ur wetur ruz*, *un ti gwenn* (a white house).", "**Feminine nouns** soften the adjective: *sae* (dress) → *ur sae wenn*.", "**Glas** covers blue and green, like the sea; the flag is called *Gwenn ha du*."],
    ex: [["Ur wetur ruz am eus.", "I have a red car."], ["Gwenn ha du eo banniel Breizh.", "The flag of Brittany is white and black."]],
    drills: [{ p: "red: ___", a: ["ruz"] }, { p: "white: ___", a: ["gwenn"] }, { p: "colour: ___", a: ["liv"] }] },
  { key: "school", title: "Er skol: school", can: ["Say O teskiñ brezhoneg emaon", "Say Un arnodenn am eus warc'hoazh", "Name classroom things"],
    words: [["skoliad", "pupil"], ["klas", "class"], ["arnodenn", "exam; test"], ["pluenn", "pen"], ["skrivañ", "to write", "", "v"], ["deskiñ", "to learn", "", "v"]],
    sum: "O teskiñ brezhoneg emaon (I’m learning Breton: deskiñ → teskiñ after o); Un arnodenn am eus warc'hoazh (I have an exam tomorrow).",
    body: ["**Learning**: *deskiñ*; after *o* it hardens: *O teskiñ brezhoneg emaon*.", "**Exams**: *Un arnodenn am eus warc'hoazh*.", "**Writing**: *skrivañ*: *Skrivit hoc'h anv* (write your name)."],
    ex: [["O teskiñ brezhoneg emaon er skol.", "I’m learning Breton at school."], ["Un arnodenn am eus warc'hoazh.", "I have an exam tomorrow."]],
    drills: [{ p: "pupil: ___", a: ["skoliad"] }, { p: "exam: ___", a: ["arnodenn"] }, { p: "to learn: ___", a: ["deskiñ", "deskin"] }] });

const rw = topics("rw", 15,
  { key: "nature", title: "Ibidukikije: nature", can: ["Name animals and the landscape", "Say Nabonye inyoni", "Say U Rwanda ni igihugu cy'imisozi igihumbi"],
    words: [["imbwa", "dog"], ["injangwe", "cat"], ["inka", "cow"], ["inyoni", "bird"], ["umusozi", "hill; mountain"], ["uruzi", "river"], ["igiti", "tree"], ["ikiyaga", "lake"]],
    sum: "Nabonye inyoni (I saw a bird); U Rwanda ni igihugu cy'imisozi igihumbi (Rwanda is the land of a thousand hills); inka (cows) are deeply valued.",
    body: ["**Seeing**: *Nabonye* + noun: *Nabonye inyoni ku giti*.", "**Land of a thousand hills**: *imisozi* (hills; *umusozi* → *imisozi*).", "**Cows** (*inka*) are a traditional sign of wealth and friendship: giving a cow is a great gift."],
    ex: [["U Rwanda ni igihugu cy'imisozi igihumbi.", "Rwanda is the land of a thousand hills."], ["Nabonye inyoni ku giti.", "I saw a bird on the tree."]],
    drills: [{ p: "cow: ___", a: ["inka"] }, { p: "hill: ___", a: ["umusozi"] }, { p: "tree: ___", a: ["igiti"] }] },
  { key: "colours", title: "Amabara: colours", can: ["Name colours", "Say imodoka y'umutuku", "Ask Ifite ibara ki?"],
    words: [["ibara", "colour"], ["umutuku", "red"], ["umukara", "black"], ["umweru", "white"], ["ubururu", "blue"], ["umuhondo", "yellow"]],
    sum: "Colours link with a/ya/y': imodoka y'umutuku (a red car); Ifite ibara ki? (what colour is it?); Rwanda’s flag is blue, yellow and green.",
    body: ["**Colour of something**: noun + linking *ya / y'* + colour: *imodoka y'umutuku*, *ishati y'umweru* (a white shirt).", "**Asking**: *Ifite ibara ki?*", "**Green** is *icyatsi kibisi* (fresh grass)."],
    ex: [["Mfite imodoka y'umutuku.", "I have a red car."], ["Ibendera ry'u Rwanda rifite ubururu, umuhondo n'icyatsi kibisi.", "Rwanda’s flag has blue, yellow and green."]],
    drills: [{ p: "red: ___", a: ["umutuku"] }, { p: "white: ___", a: ["umweru"] }, { p: "colour: ___", a: ["ibara"] }] },
  { key: "school", title: "Ku ishuri: school", can: ["Say Niga Ikinyarwanda", "Say Ejo mfite ikizamini", "Name classroom things"],
    words: [["umunyeshuri", "student; pupil"], ["ikizamini", "exam"], ["ikaramu", "pen"], ["isomo", "lesson"], ["kwandika", "to write", "", "v"], ["kwiga", "to study; to learn", "", "v"]],
    sum: "Niga Ikinyarwanda (I study Kinyarwanda); Ejo mfite ikizamini (tomorrow I have an exam); kwandika (to write).",
    body: ["**Studying**: *kwiga*: *Niga Ikinyarwanda* (I study Kinyarwanda); a teacher is *umwarimu*.", "**Exams**: *Ejo mfite ikizamini*.", "**Writing**: *kwandika*: *Andika izina ryawe* (write your name)."],
    ex: [["Niga Ikinyarwanda ku ishuri.", "I study Kinyarwanda at school."], ["Ejo mfite ikizamini.", "Tomorrow I have an exam."]],
    drills: [{ p: "student: ___", a: ["umunyeshuri"] }, { p: "exam: ___", a: ["ikizamini"] }, { p: "pen: ___", a: ["ikaramu"] }] });

const wo = topics("wo", 15,
  { key: "nature", title: "Àddina ak mala yi: nature", can: ["Name animals and places", "Say Gis naa benn picc", "Talk about géej gi"],
    words: [["xaj", "dog"], ["muus", "cat"], ["nag", "cow"], ["picc", "bird"], ["géej", "sea; ocean"], ["dex", "river"], ["tund", "hill"]],
    sum: "Gis naa benn picc (I saw a bird); Géej gi dafa rafet (the sea is beautiful).",
    body: ["**Seeing**: *Gis naa* + noun: *Gis naa benn picc ci garab gi* (I saw a bird in the tree).", "**The sea**: *géej*; fishermen (*nappkat*) set out in painted pirogues (*gaal*).", "**Animals**: *xaj* (dog), *muus* (cat), *nag* (cow), *fas* (horse)."],
    ex: [["Gis naa benn picc ci garab gi.", "I saw a bird in the tree."], ["Géej gi dafa rafet tey.", "The sea is beautiful today."]],
    drills: [{ p: "dog: ___", a: ["xaj"] }, { p: "bird: ___", a: ["picc"] }, { p: "sea: ___", a: ["géej", "geej"] }] },
  { key: "colours", title: "Melo yi: colours", can: ["Name colours", "Say oto bu xonq", "Say Sama simis dafa weex"],
    words: [["melo", "colour"], ["xonq", "red", "", "adj"], ["ñuul", "black", "", "adj"], ["weex", "white", "", "adj"], ["wert", "green", "", "adj"]],
    sum: "Colour after the noun with bu: oto bu xonq (a red car); “is” + colour with dafa: Sama simis dafa weex (my shirt is white).",
    body: ["**Describing a noun**: noun + *bu* + colour: *oto bu xonq* (a red car), *kër gu weex* (a white house: *bu* agrees with the noun).", "**“Is” + colour**: *dafa*: *Sama simis dafa weex*.", "**Other colours** are often French loans: *bulo* (blue), *suune* (yellow)."],
    ex: [["Am naa oto bu xonq.", "I have a red car."], ["Sama simis dafa weex.", "My shirt is white."]],
    drills: [{ p: "red: ___", a: ["xonq"] }, { p: "black: ___", a: ["ñuul", "nuul"] }, { p: "colour: ___", a: ["melo"] }] },
  { key: "school", title: "Ci lekkool bi: school", can: ["Say Maa ngi jàng wolof", "Say Ndongo yi ñu ngi bind", "Name classroom things"],
    words: [["ndongo", "student; pupil"], ["kalaas", "class"], ["bind", "to write", "", "v"], ["kaye", "notebook"]],
    sum: "Maa ngi jàng wolof (I’m learning Wolof); Ndongo yi ñu ngi bind (the students are writing); kaye (notebook).",
    body: ["**Learning**: *jàng* (to learn, read): *Maa ngi jàng wolof ci lekkool bi*.", "**Writing**: *bind*: *Ndongo yi ñu ngi bind ci seen kaye* (the students are writing in their notebooks).", "**Teachers**: *jàngalekat* (“one who makes others learn”)."],
    ex: [["Maa ngi jàng wolof ci lekkool bi.", "I’m learning Wolof at school."], ["Ndongo yi ñu ngi bind ci seen kaye.", "The students are writing in their notebooks."]],
    drills: [{ p: "student: ___", a: ["ndongo"] }, { p: "to write: ___", a: ["bind"] }, { p: "notebook: ___", a: ["kaye"] }] });

const ln = topics("ln", 14,
  { key: "nature", title: "Bozalisi: nature", can: ["Name animals and the landscape", "Say Namoni ndeke", "Talk about Ebale ya Kongo"],
    words: [["mbwa", "dog"], ["niau", "cat"], ["ngombe", "cow"], ["ndeke", "bird; aeroplane"], ["ngomba", "mountain"], ["ebale", "river"], ["nzete", "tree"]],
    sum: "Namoni ndeke (I saw a bird); Ebale ya Kongo ezali monene mingi (the Congo River is very big); ndeke means both bird and aeroplane.",
    body: ["**Seeing**: *Namoni* + noun: *Namoni ndeke na nzete*.", "**The river**: *Ebale ya Kongo* (the Congo River) flows between Kinshasa and Brazzaville.", "**One word, two meanings**: *ndeke* (bird; aeroplane)."],
    ex: [["Ebale ya Kongo ezali monene mingi.", "The Congo River is very big."], ["Namoni ndeke na nzete.", "I saw a bird in the tree."]],
    drills: [{ p: "river: ___", a: ["ebale"] }, { p: "tree: ___", a: ["nzete"] }, { p: "bird: ___", a: ["ndeke"] }] },
  { key: "colours", title: "Balangi: colours", can: ["Name colours", "Say motuka ya motane", "Say Simisi na ngai ezali mpembe"],
    words: [["langi", "colour"], ["motane", "red", "", "adj"], ["moindo", "black", "", "adj"], ["mpembe", "white", "", "adj"]],
    sum: "Colour with ya: motuka ya motane (a red car); “is” with ezali: Simisi na ngai ezali mpembe (my shirt is white); many other colours come from French.",
    body: ["**Colour of something**: noun + *ya* + colour: *motuka ya motane*, *ndako ya mpembe* (a white house).", "**“Is”**: *ezali*: *Simisi na ngai ezali mpembe*.", "**Other colours** are usually French: *bule* (blue), *vert* (green), *jaune* (yellow)."],
    ex: [["Nazali na motuka ya motane.", "I have a red car."], ["Simisi na ngai ezali mpembe.", "My shirt is white."]],
    drills: [{ p: "red: ___", a: ["motane"] }, { p: "white: ___", a: ["mpembe"] }, { p: "colour: ___", a: ["langi"] }] },
  { key: "school", title: "Na eteyelo: school", can: ["Say Nazali koyekola Lingala", "Say Bayekoli bazali kokoma", "Name classroom things"],
    words: [["moyekoli", "student; pupil"], ["kelasi", "class; school"], ["kokoma", "to write", "", "v"], ["koyekola", "to learn", "", "v"], ["kaye", "notebook"]],
    sum: "Nazali koyekola Lingala (I’m learning Lingala); Bayekoli bazali kokoma (the students are writing); moyekoli → bayekoli.",
    body: ["**Learning**: *koyekola*: *Nazali koyekola Lingala na eteyelo*.", "**Students**: *moyekoli → bayekoli*; a teacher is *molakisi* (*koteya* / *kolakisa*, to teach).", "**Writing**: *kokoma*: *Koma kombo na yo* (write your name)."],
    ex: [["Nazali koyekola Lingala na eteyelo.", "I’m learning Lingala at school."], ["Bayekoli bazali kokoma na kaye.", "The students are writing in their notebooks."]],
    drills: [{ p: "student: ___", a: ["moyekoli"] }, { p: "to write: ___", a: ["kokoma"] }, { p: "to learn: ___", a: ["koyekola"] }] });

const sm = topics("sm", 14,
  { key: "nature", title: "Le natura: nature", can: ["Name animals and the landscape", "Say Na ou va'aia se manulele", "Talk about le sami"],
    words: [["maile", "dog"], ["pusi", "cat"], ["manulele", "bird"], ["mauga", "mountain"], ["vaitafe", "river"], ["la'au", "tree; plant"], ["sami", "sea"]],
    sum: "Na ou va'aia se manulele (I saw a bird); E matagofie le sami (the sea is beautiful).",
    body: ["**Seeing**: *Na ou va'aia* + noun: *Na ou va'aia se manulele i luga o le la'au*.", "**The sea**: *le sami*; Samoa’s beaches and lagoons are famous.", "**Animals**: *maile* (dog), *pusi* (cat), *pua'a* (pig), *moa* (chicken)."],
    ex: [["Na ou va'aia se manulele i luga o le la'au.", "I saw a bird on the tree."], ["E matagofie le sami i Lalomanu.", "The sea at Lalomanu is beautiful."]],
    drills: [{ p: "dog: ___", a: ["maile"] }, { p: "mountain: ___", a: ["mauga"] }, { p: "sea: ___", a: ["sami"] }] },
  { key: "colours", title: "Lanu: colours", can: ["Name colours", "Say E mumu la'u ta'avale", "Use lanumoana and lanumeamata"],
    words: [["lanu", "colour"], ["mumu", "red", "", "adj"], ["uliuli", "black", "", "adj"], ["pa'epa'e", "white", "", "adj"], ["lanumoana", "blue", "", "adj"], ["lanumeamata", "green", "", "adj"], ["samasama", "yellow", "", "adj"]],
    sum: "“Is” + colour: E mumu la'u ta'avale (my car is red); some colours are “colour of …”: lanumoana (blue: “colour of the deep sea”), lanumeamata (green: “colour of raw things”).",
    body: ["**“Is” + colour**: *E* + colour + noun: *E mumu la'u ta'avale*.", "**After the noun**: *le fale pa'epa'e* (the white house).", "**Compound colours**: *lanu* + noun: *lanumoana* (blue), *lanumeamata* (green)."],
    ex: [["E mumu la'u ta'avale.", "My car is red."], ["E lanumoana le lagi i le aso nei.", "The sky is blue today."]],
    drills: [{ p: "red: ___", a: ["mumu"] }, { p: "white: ___", a: ["pa'epa'e", "paepae"] }, { p: "colour: ___", a: ["lanu"] }] },
  { key: "school", title: "I le a'oga: school", can: ["Say O lo'o ou a'oa'oina le gagana Sāmoa", "Say E iai la'u su'ega taeao", "Name classroom things"],
    words: [["tamaitiiti a'oga", "pupil"], ["potuaoga", "classroom"], ["su'ega", "test; exam"], ["peni", "pen"], ["tusitusi", "to write", "", "v"], ["a'oa'o", "to learn; to teach", "", "v"]],
    sum: "O lo'o ou a'oa'oina le gagana Sāmoa (I’m learning Samoan); E iai la'u su'ega taeao (I have a test tomorrow).",
    body: ["**Learning and teaching**: *a'oa'o*: *O lo'o ou a'oa'oina le gagana Sāmoa*; a teacher is *faiaoga*.", "**Tests**: *E iai la'u su'ega taeao*.", "**Writing**: *tusitusi*: *Tusi lou igoa* (write your name)."],
    ex: [["O lo'o ou a'oa'oina le gagana Sāmoa i le a'oga.", "I’m learning Samoan at school."], ["E iai la'u su'ega taeao.", "I have a test tomorrow."]],
    drills: [{ p: "test: ___", a: ["su'ega", "suega"] }, { p: "pen: ___", a: ["peni"] }, { p: "to write: ___", a: ["tusitusi"] }] });

export const EXT_TOPICS_25 = { mi, br, rw, wo, ln, sm };
