// Describing-people units for twelve newer courses, and asking-the-way units for eight of them.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

const GOALS = {
  people: ["Describing people", "Describe how people look: tall, short, young, old, hair and eyes."],
  directions: ["Asking the way", "Ask where places are and follow simple directions."],
};
const CAT = { people: "people", directions: "travel" };

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.key];
    out.units.push({ n, level: "A2", title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || "n", CAT[s.key], n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: n, level: "A2", title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const mi = topics("mi", 20,
  { key: "people", title: "He pēhea te āhua? Describing people", can: ["Say He roa tōku pāpā", "Say He roa ōna makawe", "Use rangatahi and kaumātua"],
    words: [["roa", "tall; long", "", "adj"], ["poto", "short", "", "adj"], ["rangatahi", "young person; youth"], ["kaumātua", "elder"], ["makawe", "hair (of the head)"], ["karu", "eye"]],
    sum: "He roa tōku pāpā (my dad is tall); He roa ōna makawe (her hair is long); kaumātua (elders) are honoured on the marae.",
    body: ["**“Is” + description**: *He* + adjective + subject: *He roa tōku pāpā*, *He poto ia* (she is short).", "**Hair and eyes**: *He roa ōna makawe* (her hair is long), *He parauri ōna karu* (his eyes are brown).", "**Age groups**: *rangatahi* (young people), *kaumātua* (respected elders)."],
    ex: [["He roa tōku pāpā.", "My dad is tall."], ["He roa ōna makawe.", "Her hair is long."]],
    drills: [{ p: "tall; long: ___", a: ["roa"] }, { p: "short: ___", a: ["poto"] }, { p: "elder: ___", a: ["kaumātua", "kaumatua"] }] },
  { key: "directions", title: "Kei hea …? Directions", can: ["Ask Kei hea te toa?", "Say Haere tōtika, ka tahuri ki matau", "Say tata, tawhiti"],
    words: [["matau", "right"], ["mauī", "left"], ["tōtika", "straight", "", "adj"], ["tahuri", "to turn", "", "v"], ["tata", "near", "", "adj"], ["tawhiti", "far", "", "adj"], ["huarahi", "road; way"]],
    sum: "Kei hea te toa? (where is the shop?); Haere tōtika, ka tahuri ki matau (go straight, then turn right); tata (near), tawhiti (far).",
    body: ["**Asking**: *Kei hea …?*: *Kei hea te toa?*, *Kei hea te hōhipera?*", "**Directions**: *Haere tōtika* (go straight), *tahuri ki matau* (turn right), *tahuri ki mauī* (turn left).", "**Near and far**: *He tata* (it’s near), *He tawhiti* (it’s far)."],
    ex: [["Kei hea te toa?", "Where is the shop?"], ["Haere tōtika, ka tahuri ki mauī.", "Go straight, then turn left."]],
    drills: [{ p: "right: ___", a: ["matau"] }, { p: "far: ___", a: ["tawhiti"] }, { p: "Where is the shop?: Kei ___ te toa?", a: ["hea"] }] });

const br = topics("br", 19,
  { key: "people", title: "Penaos eo? Describing people", can: ["Say Ma zad a zo bras", "Say Blev hir he deus", "Use yaouank and kozh"],
    words: [["hir", "long; tall", "", "adj"], ["berr", "short", "", "adj"], ["yaouank", "young", "", "adj"], ["kozh", "old", "", "adj"], ["blev", "hair"], ["daoulagad", "eyes"]],
    sum: "Ma zad a zo bras (my father is big, tall); Blev hir he deus (she has long hair); daoulagad glas en deus (he has blue eyes).",
    body: ["**“Is” + description**: *… a zo* + adjective: *Ma zad a zo bras*, *Ma mamm-gozh a zo kozh*.", "**Having**: *Blev hir he deus* (she has long hair), *Daoulagad glas en deus* (he has blue eyes).", "**Daoulagad** means “two eyes”: Breton has a dual for body parts in pairs."],
    ex: [["Blev hir he deus.", "She has long hair."], ["Yaouank eo ma breur.", "My brother is young."]],
    drills: [{ p: "young: ___", a: ["yaouank"] }, { p: "old: ___", a: ["kozh"] }, { p: "hair: ___", a: ["blev"] }] },
  { key: "directions", title: "Pelec'h emañ …? Directions", can: ["Ask Pelec'h emañ an ti-gar?", "Say Kit war-eeun ha trôit a-zehou", "Say tost, pell"],
    words: [["a-zehou", "to the right", "", "adv"], ["a-gleiz", "to the left", "", "adv"], ["war-eeun", "straight ahead", "", "adv"], ["treiñ", "to turn", "", "v"], ["tost", "near", "", "adj"], ["pell", "far", "", "adj"], ["hent", "road; way"]],
    sum: "Pelec'h emañ an ti-gar? (where is the station?); Kit war-eeun ha trôit a-zehou (go straight ahead and turn right); tost (near), pell (far).",
    body: ["**Asking**: *Pelec'h emañ …?*: *Pelec'h emañ an ti-gar?*", "**Directions**: *Kit war-eeun* (go straight ahead), *trôit a-zehou* (turn right), *trôit a-gleiz* (turn left).", "**Near and far**: *Tost eo* (it’s near), *Pell eo* (it’s far)."],
    ex: [["Pelec'h emañ an ti-gar, mar plij?", "Where is the station, please?"], ["Kit war-eeun ha trôit a-gleiz.", "Go straight ahead and turn left."]],
    drills: [{ p: "to the right: ___", a: ["a-zehou"] }, { p: "far: ___", a: ["pell"] }, { p: "near: ___", a: ["tost"] }] });

const rw = topics("rw", 19,
  { key: "people", title: "Ameze ate? Describing people", can: ["Say Papa ni muremure", "Say Afite umusatsi muremure", "Use umusaza and umusore"],
    words: [["-re-re", "tall; long (muremure)", "", "adj"], ["-gufi", "short (mugufi)", "", "adj"], ["umusaza", "old man"], ["umukecuru", "old woman"], ["umusore", "young man"], ["umusatsi", "hair"], ["amaso", "eyes"]],
    sum: "Papa ni muremure (my father is tall); Afite umusatsi muremure (she has long hair); umusaza (old man), umusore (young man).",
    body: ["**“Is” + description**: *ni* + adjective agreeing with the noun: *Papa ni muremure*, *Murumuna wanjye ni mugufi* (my younger sibling is short).", "**Having**: *Afite umusatsi muremure* (she has long hair), *Afite amaso manini* (he has big eyes).", "**Age**: *umusaza* / *umukecuru* (old man / woman), *umusore* / *inkumi* (young man / woman)."],
    ex: [["Papa ni muremure.", "My father is tall."], ["Afite umusatsi muremure.", "She has long hair."]],
    drills: [{ p: "My father is tall: Papa ni ___", a: ["muremure"] }, { p: "hair: ___", a: ["umusatsi"] }, { p: "eyes: ___", a: ["amaso"] }] },
  { key: "directions", title: "Riri he? Directions", can: ["Ask Isoko riri he?", "Say Genda imbere, ukate iburyo", "Say hafi, kure"],
    words: [["iburyo", "right"], ["ibumoso", "left"], ["imbere", "forward; in front", "", "adv"], ["gukata", "to turn", "", "v"], ["hafi", "near", "", "adv"], ["kure", "far", "", "adv"], ["umuhanda", "road; street"]],
    sum: "Isoko riri he? (where is the market?); Genda imbere, ukate iburyo (go forward, then turn right); hafi (near), kure (far).",
    body: ["**Asking**: noun + *-ri he?* agreeing with the noun: *Isoko riri he?*, *Ibitaro biri he?* (where is the hospital?).", "**Directions**: *Genda imbere* (go forward), *kata iburyo* (turn right), *kata ibumoso* (turn left).", "**Near and far**: *Ni hafi* (it’s near), *Ni kure* (it’s far)."],
    ex: [["Isoko riri he?", "Where is the market?"], ["Genda imbere, ukate ibumoso.", "Go forward, then turn left."]],
    drills: [{ p: "right: ___", a: ["iburyo"] }, { p: "far: ___", a: ["kure"] }, { p: "near: ___", a: ["hafi"] }] });

const wo = topics("wo", 19,
  { key: "people", title: "Naka la mel? Describing people", can: ["Say Sama baay dafa gudd", "Say Kawar bu gudd la am", "Use ndaw and mag"],
    words: [["gudd", "tall; long", "", "adj"], ["gàtt", "short", "", "adj"], ["ndaw", "young", "", "adj"], ["kawar", "hair"], ["bët", "eye"]],
    sum: "Sama baay dafa gudd (my father is tall); Kawar bu gudd la am (she has long hair); ndaw (young), mag (old; older).",
    body: ["**“Is” + description**: *dafa* + adjective: *Sama baay dafa gudd*, *Sama rakk dafa gàtt* (my younger sibling is short).", "**Having**: *Kawar bu gudd la am* (it’s long hair she has).", "**Age**: *ndaw* (young), *mag* (old, older); elders are greeted with great respect."],
    ex: [["Sama baay dafa gudd.", "My father is tall."], ["Kawar bu gudd la am.", "She has long hair."]],
    drills: [{ p: "tall; long: ___", a: ["gudd"] }, { p: "short: ___", a: ["gàtt", "gatt"] }, { p: "hair: ___", a: ["kawar"] }] });

const ln = topics("ln", 18,
  { key: "people", title: "Azali ndenge nini? Describing people", can: ["Say Tata na ngai azali molai", "Say Azali na nsuki milai", "Use mobange and elenge"],
    words: [["molai", "tall; long", "", "adj"], ["mokuse", "short", "", "adj"], ["mobange", "elder; old person"], ["elenge", "young person; youth"], ["nsuki", "hair"], ["miso", "eyes"]],
    sum: "Tata na ngai azali molai (my father is tall); Azali na nsuki milai (she has long hair); mobange (elder), elenge (youth).",
    body: ["**“Is” + description**: *azali* + adjective: *Tata na ngai azali molai*, *Ndeko na ngai azali mokuse*.", "**Having**: *Azali na nsuki milai* (she has long hair; the adjective agrees: *molai → milai*).", "**Age**: *mobange* (elder), *elenge* (young person)."],
    ex: [["Tata na ngai azali molai.", "My father is tall."], ["Azali na nsuki milai.", "She has long hair."]],
    drills: [{ p: "tall: ___", a: ["molai"] }, { p: "short: ___", a: ["mokuse"] }, { p: "hair: ___", a: ["nsuki"] }] },
  { key: "directions", title: "Ezali wapi? Directions", can: ["Ask Zando ezali wapi?", "Say Kende liboso, baluka na loboko ya mobali", "Say pene, mosika"],
    words: [["loboko ya mobali", "right (side)"], ["loboko ya mwasi", "left (side)"], ["liboso", "forward; in front", "", "adv"], ["kobaluka", "to turn", "", "v"], ["pene", "near", "", "adv"], ["mosika", "far", "", "adv"], ["nzela", "road; way"]],
    sum: "Zando ezali wapi? (where is the market?); Kende liboso (go forward); baluka na loboko ya mobali (turn right: “the man’s hand”); pene (near), mosika (far).",
    body: ["**Asking**: *… ezali wapi?*: *Zando ezali wapi?*", "**Right and left**: *loboko ya mobali* (right: “the man’s hand”), *loboko ya mwasi* (left: “the woman’s hand”).", "**Near and far**: *Ezali pene* (it’s near), *Ezali mosika* (it’s far)."],
    ex: [["Zando ezali wapi?", "Where is the market?"], ["Kende liboso, sima baluka na loboko ya mwasi.", "Go forward, then turn left."]],
    drills: [{ p: "far: ___", a: ["mosika"] }, { p: "near: ___", a: ["pene"] }, { p: "Where is it?: Ezali ___?", a: ["wapi"] }] });

const sm = topics("sm", 18,
  { key: "people", title: "E fa'apefea ona foliga? Describing people", can: ["Say E umi lo'u tamā", "Say E umi lona lauulu", "Use talavou and matua"],
    words: [["umi", "tall; long", "", "adj"], ["pu'upu'u", "short", "", "adj"], ["talavou", "young; youth", "", "adj"], ["matua", "old; parent", "", "adj"], ["lauulu", "hair"], ["mata", "eye; face"]],
    sum: "E umi lo'u tamā (my father is tall); E umi lona lauulu (her hair is long); talavou (young), matua (old).",
    body: ["**“Is” + description**: *E* + adjective + noun: *E umi lo'u tamā*, *E pu'upu'u lo'u uso* (my sibling is short).", "**Hair and eyes**: *E umi lona lauulu* (her hair is long), *E enaena ona mata* (his eyes are brown).", "**Age**: *talavou* (young people), *matua* (elders, parents)."],
    ex: [["E umi lo'u tamā.", "My father is tall."], ["E umi lona lauulu.", "Her hair is long."]],
    drills: [{ p: "tall; long: ___", a: ["umi"] }, { p: "short: ___", a: ["pu'upu'u", "puupuu"] }, { p: "hair: ___", a: ["lauulu"] }] },
  { key: "directions", title: "O fea …? Directions", can: ["Ask O fea le falema'i?", "Say Alu sa'o, ona liliu lea i le taumatau", "Say latalata, mamao"],
    words: [["taumatau", "right"], ["tauagavale", "left"], ["sa'o", "straight; correct", "", "adj"], ["liliu", "to turn", "", "v"], ["latalata", "near", "", "adj"], ["mamao", "far", "", "adj"], ["auala", "road"]],
    sum: "O fea le falema'i? (where is the hospital?); Alu sa'o, ona liliu lea i le taumatau (go straight, then turn right); latalata (near), mamao (far).",
    body: ["**Asking**: *O fea …?*: *O fea le falema'i?*, *O fea le maketi?*", "**Directions**: *Alu sa'o* (go straight), *liliu i le taumatau* (turn right), *liliu i le tauagavale* (turn left).", "**Near and far**: *E latalata* (it’s near), *E mamao* (it’s far)."],
    ex: [["O fea le maketi?", "Where is the market?"], ["Alu sa'o, ona liliu lea i le tauagavale.", "Go straight, then turn left."]],
    drills: [{ p: "right: ___", a: ["taumatau"] }, { p: "far: ___", a: ["mamao"] }, { p: "Where is …?: O ___ …?", a: ["fea"] }] });

const tw = topics("tw", 18,
  { key: "people", title: "Ɔte sɛn? Describing people", can: ["Say Me papa yɛ tenten", "Use aberanteɛ and akwakoraa", "Talk about nwi and aniwa"],
    words: [["tenten", "tall; long", "", "adj"], ["tiawa", "short", "", "adj"], ["aberanteɛ", "young man"], ["akwakoraa", "old man"], ["nwi", "hair"], ["aniwa", "eye"]],
    sum: "Me papa yɛ tenten (my father is tall); ne nwi yɛ tenten (her hair is long); aberanteɛ (young man), akwakoraa (old man).",
    body: ["**“Is” + description**: *yɛ* + adjective: *Me papa yɛ tenten*, *Me nua yɛ tiawa* (my sibling is short).", "**Hair and eyes**: *Ne nwi yɛ tenten* (her hair is long).", "**Age**: *aberanteɛ* (young man), *akwakoraa* (old man), *aberewa* (old woman)."],
    ex: [["Me papa yɛ tenten.", "My father is tall."], ["Ne nwi yɛ tenten.", "Her hair is long."]],
    drills: [{ p: "tall; long: ___", a: ["tenten"] }, { p: "hair: ___", a: ["nwi"] }, { p: "eye: ___", a: ["aniwa"] }] },
  { key: "directions", title: "Ɛwɔ he? Directions", can: ["Ask Dwam no wɔ he?", "Say Kɔ tee, na dane kɔ nifa", "Say ɛbɛn, ɛwɔ akyirikyiri"],
    words: [["nifa", "right"], ["benkum", "left"], ["tee", "straight", "", "adv"], ["dane", "to turn", "", "v"], ["bɛn", "near", "", "adj"], ["akyirikyiri", "far away", "", "adv"], ["kwan", "road; way"]],
    sum: "Dwam no wɔ he? (where is the market?); Kɔ tee, na dane kɔ nifa (go straight, then turn right); ɛbɛn (it’s near), ɛwɔ akyirikyiri (it’s far).",
    body: ["**Asking**: *… wɔ he?*: *Dwam no wɔ he?*, *Ayaresabea no wɔ he?*", "**Directions**: *Kɔ tee* (go straight), *dane kɔ nifa* (turn right), *dane kɔ benkum* (turn left).", "**Near and far**: *Ɛbɛn* (it’s near), *Ɛwɔ akyirikyiri* (it’s far away)."],
    ex: [["Dwam no wɔ he?", "Where is the market?"], ["Kɔ tee, na dane kɔ benkum.", "Go straight, then turn left."]],
    drills: [{ p: "right: ___", a: ["nifa"] }, { p: "left: ___", a: ["benkum"] }, { p: "road: ___", a: ["kwan"] }] });

const fj = topics("fj", 18,
  { key: "people", title: "E vakacava na irairai? Describing people", can: ["Say E balavu o tamaqu", "Say E balavu na drau-ni-uluna", "Use qase and gone"],
    words: [["balavu", "tall; long", "", "adj"], ["lekaleka", "short", "", "adj"], ["qase", "old; elder", "", "adj"], ["gone", "child; young", "", "n"], ["drau-ni-ulu", "hair"], ["mata", "eye; face"]],
    sum: "E balavu o tamaqu (my father is tall); E balavu na drau-ni-uluna (her hair is long); qase (old), gone (young).",
    body: ["**“Is” + description**: *E* + adjective + person: *E balavu o tamaqu*, *E lekaleka o taciqu* (my younger sibling is short).", "**Hair**: *drau-ni-ulu* (“leaves of the head”): *E balavu na drau-ni-uluna*.", "**Elders**: *qase* (old, elder) are shown respect, *gone* are children."],
    ex: [["E balavu o tamaqu.", "My father is tall."], ["E balavu na drau-ni-uluna.", "Her hair is long."]],
    drills: [{ p: "tall; long: ___", a: ["balavu"] }, { p: "short: ___", a: ["lekaleka"] }, { p: "old; elder: ___", a: ["qase"] }] },
  { key: "directions", title: "E vei …? Directions", can: ["Ask E vei na makete?", "Say Lako tikoga, qai gole i imatau", "Say voleka, yawa"],
    words: [["imatau", "right"], ["imawi", "left"], ["tikoga", "straight on", "", "adv"], ["gole", "to turn", "", "v"], ["voleka", "near", "", "adj"], ["yawa", "far", "", "adj"], ["sala", "road; path"]],
    sum: "E vei na makete? (where is the market?); Lako tikoga, qai gole i imatau (go straight on, then turn right); voleka (near), yawa (far).",
    body: ["**Asking**: *E vei …?*: *E vei na makete?*, *E vei na valenibula?*", "**Directions**: *Lako tikoga* (go straight on), *gole i imatau* (turn right), *gole i imawi* (turn left); *qai* = then.", "**Near and far**: *E voleka* (it’s near), *E yawa* (it’s far)."],
    ex: [["E vei na makete?", "Where is the market?"], ["Lako tikoga, qai gole i imawi.", "Go straight on, then turn left."]],
    drills: [{ p: "right: ___", a: ["imatau"] }, { p: "far: ___", a: ["yawa"] }, { p: "near: ___", a: ["voleka"] }] });

const tn = topics("tn", 18,
  { key: "people", title: "O lebega jang? Describing people", can: ["Say Rre o moleele", "Say O na le moriri o moleele", "Use mogolo and mosha"],
    words: [["-leele", "tall; long (moleele)", "", "adj"], ["-khutshwane", "short", "", "adj"], ["mogolo", "elder; adult"], ["mosha", "young person"], ["moriri", "hair"], ["matlho", "eyes"]],
    sum: "Rre o moleele (my father is tall); O na le moriri o moleele (she has long hair); mogolo (elder), mosha (young person).",
    body: ["**“Is” + description**: subject marker + adjective agreeing with the noun: *Rre o moleele*, *Kgaitsadi o mokhutshwane* (my sibling is short).", "**Having**: *O na le moriri o moleele* (she has long hair), *O na le matlho a magolo* (he has big eyes).", "**Respect**: elders (*bagolo*) are addressed as *rra* and *mma*."],
    ex: [["Rre o moleele.", "My father is tall."], ["O na le moriri o moleele.", "She has long hair."]],
    drills: [{ p: "My father is tall: Rre o ___", a: ["moleele"] }, { p: "hair: ___", a: ["moriri"] }, { p: "eyes: ___", a: ["matlho"] }] },
  { key: "directions", title: "Go kae? Directions", can: ["Ask Mmaraka o kae?", "Say Tsamaya thata, o bo o retologela mojeng", "Say gaufi, kgakala"],
    words: [["moja", "right (side)"], ["molema", "left (side)"], ["thata", "straight (on)", "", "adv"], ["retologa", "to turn", "", "v"], ["gaufi", "near", "", "adv"], ["kgakala", "far", "", "adv"], ["tsela", "road; way"]],
    sum: "Mmaraka o kae? (where is the market?); Tsamaya thata (go straight on); retologela mojeng / molemeng (turn right / left); gaufi (near), kgakala (far).",
    body: ["**Asking**: noun + subject marker + *kae?*: *Mmaraka o kae?*, *Sepatela se kae?*", "**Directions**: *Tsamaya thata* (go straight on), *retologela mojeng* (turn right), *retologela molemeng* (turn left).", "**Near and far**: *Go gaufi* (it’s near), *Go kgakala* (it’s far)."],
    ex: [["Mmaraka o kae?", "Where is the market?"], ["Tsamaya thata, o bo o retologela molemeng.", "Go straight on, then turn left."]],
    drills: [{ p: "right: ___", a: ["moja"] }, { p: "far: ___", a: ["kgakala"] }, { p: "road: ___", a: ["tsela"] }] });

const st = topics("st", 18,
  { key: "people", title: "O shebahala jwang? Describing people", can: ["Say Ntate o molelele", "Say O na le moriri o molelele", "Use moholo and mocha"],
    words: [["-lelele", "tall; long (molelele)", "", "adj"], ["-kgutshwane", "short", "", "adj"], ["moholo", "elder; adult"], ["mocha", "young person"], ["moriri", "hair"], ["mahlo", "eyes"]],
    sum: "Ntate o molelele (my father is tall); O na le moriri o molelele (she has long hair); moholo (elder), mocha (young person).",
    body: ["**“Is” + description**: subject marker + adjective agreeing with the noun: *Ntate o molelele*, *Ngwanabo rona o mokgutshwane*.", "**Having**: *O na le moriri o molelele* (she has long hair), *O na le mahlo a maholo* (he has big eyes).", "**Respect**: elders are called *ntate* (sir) and *mme* (madam)."],
    ex: [["Ntate o molelele.", "My father is tall."], ["O na le moriri o molelele.", "She has long hair."]],
    drills: [{ p: "My father is tall: Ntate o ___", a: ["molelele"] }, { p: "hair: ___", a: ["moriri"] }, { p: "eyes: ___", a: ["mahlo"] }] });

const nso = topics("nso", 18,
  { key: "people", title: "O bonala bjang? Describing people", can: ["Say Tate o motelele", "Say O na le moriri wo motelele", "Use mogolo and mofsa"],
    words: [["-telele", "tall; long (motelele)", "", "adj"], ["-kopana", "short", "", "adj"], ["mogolo", "elder; adult"], ["mofsa", "young person"], ["moriri", "hair"], ["mahlo", "eyes"]],
    sum: "Tate o motelele (my father is tall); O na le moriri wo motelele (she has long hair); mogolo (elder), mofsa (young person).",
    body: ["**“Is” + description**: subject marker + adjective agreeing with the noun: *Tate o motelele*, *Kgaetšedi o mokopana*.", "**Having**: *O na le moriri wo motelele* (she has long hair), *O na le mahlo a magolo* (he has big eyes).", "**Respect**: greet elders with *Thobela*."],
    ex: [["Tate o motelele.", "My father is tall."], ["O na le moriri wo motelele.", "She has long hair."]],
    drills: [{ p: "My father is tall: Tate o ___", a: ["motelele"] }, { p: "hair: ___", a: ["moriri"] }, { p: "eyes: ___", a: ["mahlo"] }] });

const gn = topics("gn", 24,
  { key: "people", title: "Mba'éichapa ha'e? Describing people", can: ["Say Che ru ijyvate", "Say Iñakãrague puku", "Use tuja and mitã"],
    words: [["yvate", "tall; high", "", "adj"], ["karape", "short", "", "adj"], ["tuja", "old", "", "adj"], ["mitã", "child; young", "", "n"], ["akãrague", "hair (of the head)"], ["tesa", "eye"]],
    sum: "Che ru ijyvate (my father is tall); Iñakãrague puku (her hair is long); tuja (old), mitã (child, young).",
    body: ["**“Is” + description**: subject + *i-* + adjective: *Che ru ijyvate* (my father is tall), *Che sy ikarape* (my mother is short).", "**Hair**: *akãrague* (“head feathers”): *Iñakãrague puku* (her hair is long).", "**Age**: *tuja* (old), *mitã* (child), *mitãrusu* (young man)."],
    ex: [["Che ru ijyvate.", "My father is tall."], ["Iñakãrague puku.", "Her hair is long."]],
    drills: [{ p: "old: ___", a: ["tuja"] }, { p: "child: ___", a: ["mitã", "mita"] }, { p: "eye: ___", a: ["tesa"] }] });

export const EXT_TOPICS_28 = { mi, br, rw, wo, ln, sm, tw, fj, tn, st, nso, gn };
