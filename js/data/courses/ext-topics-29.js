// Numbers-and-age and colour units for eleven newer courses: Hmong, Tongan, Kirundi, siSwati, Tetum, Ilocano, Hiligaynon,
// Papiamento, Mauritian Creole, Antillean Creole and Cape Verdean Creole.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

const GOALS = {
  numbers: ["Numbers and age", "Count, give your age and ask how old someone is."],
  colours: ["Colours and describing things", "Name colours and describe things."],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.key];
    out.units.push({ n, level: "A1", title: s.title, goal, can: s.can });
    for (const [t, g, pos] of s.words) out.vocab.push(V(t, g, pos || (s.key === "numbers" ? "num" : "adj"), s.key, n));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: n, level: "A1", title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const hmn = topics("hmn", 14,
  { key: "numbers", title: "Lej: numbers and age", can: ["Count from one to ten", "Ask Koj muaj pes tsawg xyoo?", "Say Kuv muaj nees nkaum xyoo"],
    words: [["ib", "one"], ["ob", "two"], ["peb", "three; we"], ["plaub", "four"], ["tsib", "five"], ["kaum", "ten"], ["xyoo", "year", "n"]],
    sum: "Koj muaj pes tsawg xyoo? (how old are you?) — Kuv muaj nees nkaum xyoo (I’m twenty); counting: ib, ob, peb, plaub, tsib … kaum.",
    body: ["**Counting**: *ib, ob, peb, plaub, tsib, rau, xya, yim, cuaj, kaum*.", "**Tens**: *nees nkaum* (20), *peb caug* (30).", "**Age**: *Koj muaj pes tsawg xyoo?* — *Kuv muaj nees nkaum xyoo*; counting things needs a classifier: *ob tug dev* (two dogs)."],
    ex: [["Koj muaj pes tsawg xyoo?", "How old are you?"], ["Kuv muaj peb caug xyoo.", "I’m thirty years old."]],
    drills: [{ p: "one: ___", a: ["ib"] }, { p: "ten: ___", a: ["kaum"] }, { p: "year: ___", a: ["xyoo"] }] },
  { key: "colours", title: "Xim: colours", can: ["Name colours", "Say Kuv lub tsheb liab", "Know Hmoob Dawb and Hmoob Ntsuab"],
    words: [["xim", "colour", "n"], ["liab", "red"], ["dub", "black"], ["dawb", "white"], ["xiav", "blue"], ["ntsuab", "green"], ["daj", "yellow"]],
    sum: "Colours follow the noun and work like verbs: Kuv lub tsheb liab (my car is red); lub tsev dawb (the white house).",
    body: ["**After the noun**: *lub tsev dawb* (the white house); with no other verb it means “is”: *Kuv lub tsheb liab*.", "**Asking**: *Yog xim dab tsi?* (what colour is it?).", "**Hmong groups** are named by colour: *Hmoob Dawb* (White Hmong), *Hmoob Ntsuab* (Green Hmong)."],
    ex: [["Kuv lub tsheb liab.", "My car is red."], ["Nws hnav ib lub tsho xiav.", "She is wearing a blue shirt."]],
    drills: [{ p: "red: ___", a: ["liab"] }, { p: "white: ___", a: ["dawb"] }, { p: "colour: ___", a: ["xim"] }] });

const to = topics("to", 14,
  { key: "numbers", title: "Lau fika: numbers and age", can: ["Count from one to ten", "Ask Ko e hā ho ta'u?", "Say Ko hoku ta'u 'e uofulu"],
    words: [["taha", "one"], ["ua", "two"], ["tolu", "three"], ["fā", "four"], ["nima", "five"], ["hongofulu", "ten"], ["ta'u", "year; age", "n"]],
    sum: "Ko e hā ho ta'u? (how old are you?) — Ko hoku ta'u 'e uofulu (I’m twenty); counting: taha, ua, tolu, fā, nima … hongofulu.",
    body: ["**Counting**: *taha, ua, tolu, fā, nima, ono, fitu, valu, hiva, hongofulu*.", "**Tens**: *uofulu* (20), *tolungofulu* (30).", "**Age**: *Ko e hā ho ta'u?* — *Ko hoku ta'u 'e uofulu*; counting people uses *toko*: *'e toko ua* (two people)."],
    ex: [["Ko e hā ho ta'u?", "How old are you?"], ["Ko hoku ta'u 'e tolungofulu.", "I’m thirty years old."]],
    drills: [{ p: "one: ___", a: ["taha"] }, { p: "ten: ___", a: ["hongofulu"] }, { p: "year; age: ___", a: ["ta'u", "tau"] }] },
  { key: "colours", title: "Ngaahi lanu: colours", can: ["Name colours", "Say 'Oku kulokula 'eku ka", "Describe the Tongan flag"],
    words: [["lanu", "colour", "n"], ["kulokula", "red"], ["'uli'uli", "black"], ["hinehina", "white"], ["lanu pulū", "blue"], ["lanu mata", "green"], ["engeenga", "yellow"]],
    sum: "“Is” + colour: 'Oku kulokula 'eku ka (my car is red); after the noun: e fale hinehina (the white house).",
    body: ["**“Is” + colour**: *'Oku* + colour + noun: *'Oku kulokula 'eku ka*.", "**After the noun**: *e fale hinehina* (the white house).", "**The flag** of Tonga is red with a white corner and a red cross; red (*kulokula*) is the national colour."],
    ex: [["'Oku kulokula 'eku ka.", "My car is red."], ["'Oku lanu pulū 'a e langi he 'aho ni.", "The sky is blue today."]],
    drills: [{ p: "red: ___", a: ["kulokula"] }, { p: "white: ___", a: ["hinehina"] }, { p: "colour: ___", a: ["lanu"] }] });

const rn = topics("rn", 14,
  { key: "numbers", title: "Imibare: numbers and age", can: ["Count from one to ten", "Ask Ufise imyaka ingahe?", "Say Mfise imyaka mirongo ibiri"],
    words: [["rimwe", "one"], ["kabiri", "two"], ["gatatu", "three"], ["kane", "four"], ["gatanu", "five"], ["cumi", "ten"], ["imyaka", "years", "n"]],
    sum: "Ufise imyaka ingahe? (how old are you?) — Mfise imyaka mirongo ibiri (I’m twenty); counting: rimwe, kabiri, gatatu, kane, gatanu … cumi.",
    body: ["**Counting**: *rimwe, kabiri, gatatu, kane, gatanu, gatandatu, indwi, umunani, icenda, cumi*.", "**Tens**: *mirongo ibiri* (20), *mirongo itatu* (30).", "**Age**: *Ufise imyaka ingahe?* — *Mfise imyaka mirongo ibiri*."],
    ex: [["Ufise imyaka ingahe?", "How old are you?"], ["Mfise imyaka mirongo itatu.", "I’m thirty years old."]],
    drills: [{ p: "three: ___", a: ["gatatu"] }, { p: "ten: ___", a: ["cumi"] }, { p: "years: ___", a: ["imyaka"] }] },
  { key: "colours", title: "Amabara: colours", can: ["Name colours", "Say imodoka y'umutuku", "Describe the flag"],
    words: [["ibara", "colour", "n"], ["umutuku", "red"], ["umwiru", "black"], ["umweru", "white"], ["ubururu", "blue"], ["umuhondo", "yellow"]],
    sum: "Colour with ya / y': imodoka y'umutuku (a red car); Ifise ibara irihe? (what colour is it?); the flag is red, green and white.",
    body: ["**Colour of something**: noun + *ya / y'* + colour: *imodoka y'umutuku*, *inzu y'umweru* (a white house).", "**Green** is *icatsi kibisi* (fresh grass).", "**The flag** of Burundi has red, green and white with three stars."],
    ex: [["Mfise imodoka y'umutuku.", "I have a red car."], ["Inzu yacu ni iy'umweru.", "Our house is white."]],
    drills: [{ p: "red: ___", a: ["umutuku"] }, { p: "white: ___", a: ["umweru"] }, { p: "colour: ___", a: ["ibara"] }] });

const ss = topics("ss", 14,
  { key: "numbers", title: "Tinombolo: numbers and age", can: ["Count from one to five and ten", "Ask Uneminyaka lemingakhi?", "Say Ngineminyaka lengemashumi lamabili"],
    words: [["kunye", "one"], ["kubili", "two"], ["kutsatfu", "three"], ["kune", "four"], ["kusihlanu", "five"], ["kulishumi", "ten"], ["iminyaka", "years", "n"]],
    sum: "Uneminyaka lemingakhi? (how old are you?) — Ngineminyaka lengemashumi lamabili (I’m twenty); counting: kunye, kubili, kutsatfu, kune, kusihlanu … kulishumi.",
    body: ["**Counting**: *kunye, kubili, kutsatfu, kune, kusihlanu* … *kulishumi*.", "**Tens**: *emashumi lamabili* (20: “two tens”).", "**Age**: *Uneminyaka lemingakhi?* — *Ngineminyaka lengemashumi lamabili*; English numbers are also common."],
    ex: [["Uneminyaka lemingakhi?", "How old are you?"], ["Ngineminyaka lengemashumi lamatsatfu.", "I’m thirty years old."]],
    drills: [{ p: "two: ___", a: ["kubili"] }, { p: "five: ___", a: ["kusihlanu"] }, { p: "years: ___", a: ["iminyaka"] }] },
  { key: "colours", title: "Imibala: colours", can: ["Name colours", "Make colours agree: imoto lebovu", "Use luhlata"],
    words: [["umbala", "colour", "n"], ["-bovu", "red"], ["-mnyama", "black"], ["-mhlophe", "white"], ["luhlata", "green; blue"], ["-phuzi", "yellow"]],
    sum: "Colours agree with the noun: imoto lebovu (a red car), indlu lemhlophe (a white house); luhlata covers green and blue.",
    body: ["**Agreement**: the colour takes a prefix from the noun: *imoto lebovu*, *indlu lemhlophe*, *tincwadzi letimnyama* (black books).", "**Green and blue** share *luhlata*.", "**The flag** of Eswatini is blue, yellow and red with a warrior’s shield."],
    ex: [["Nginemoto lebovu.", "I have a red car."], ["Indlu yami imhlophe.", "My house is white."]],
    drills: [{ p: "colour: ___", a: ["umbala"] }, { p: "green; blue: ___", a: ["luhlata"] }, { p: "a red car: imoto le___", a: ["bovu", "lebovu"] }] });

const tet = topics("tet", 14,
  { key: "numbers", title: "Numeru: numbers and age", can: ["Count from one to ten", "Ask Ó tinan hira?", "Say Ha'u tinan ruanulu"],
    words: [["ida", "one"], ["rua", "two"], ["tolu", "three"], ["haat", "four"], ["lima", "five; hand"], ["sanulu", "ten"], ["tinan", "year; age", "n"]],
    sum: "Ó tinan hira? (how old are you?) — Ha'u tinan ruanulu (I’m twenty); counting: ida, rua, tolu, haat, lima … sanulu.",
    body: ["**Counting**: *ida, rua, tolu, haat, lima, neen, hitu, ualu, sia, sanulu*.", "**Tens**: *ruanulu* (20), *tolunulu* (30); prices and times are often said in Portuguese.", "**Age**: *Ó tinan hira?* — *Ha'u tinan ruanulu*."],
    ex: [["Ó tinan hira?", "How old are you?"], ["Ha'u tinan tolunulu.", "I’m thirty years old."]],
    drills: [{ p: "one: ___", a: ["ida"] }, { p: "ten: ___", a: ["sanulu"] }, { p: "How old are you?: Ó tinan ___?", a: ["hira"] }] },
  { key: "colours", title: "Kór: colours", can: ["Name colours", "Say Ha'u-nia karreta mean", "Ask Kór saida?"],
    words: [["kór", "colour", "n"], ["mean", "red"], ["metan", "black"], ["mutin", "white"], ["azúl", "blue"], ["matak", "green"], ["kinur", "yellow"]],
    sum: "Colours follow the noun and need no “to be”: Ha'u-nia karreta mean (my car is red); uma mutin (a white house); Kór saida? (what colour?).",
    body: ["**After the noun**: *uma mutin* (a white house), *karreta mean* (a red car).", "**“Is”** needs no verb: *Ha'u-nia karreta mean*.", "**The flag** of Timor-Leste is red with a black and yellow triangle and a white star."],
    ex: [["Ha'u-nia karreta mean.", "My car is red."], ["Lalehan azúl ohin.", "The sky is blue today."]],
    drills: [{ p: "red: ___", a: ["mean"] }, { p: "white: ___", a: ["mutin"] }, { p: "colour: ___", a: ["kór", "kor"] }] });

const ilo = topics("ilo", 14,
  { key: "numbers", title: "Dagiti numero: numbers and age", can: ["Count from one to ten", "Ask Mano ti tawenmo?", "Say Duapulo ti tawenko"],
    words: [["maysa", "one"], ["dua", "two"], ["tallo", "three"], ["uppat", "four"], ["lima", "five"], ["sangapulo", "ten"], ["tawen", "year", "n"]],
    sum: "Mano ti tawenmo? (how old are you?) — Duapulo ti tawenko (I’m twenty); counting: maysa, dua, tallo, uppat, lima … sangapulo.",
    body: ["**Counting**: *maysa, dua, tallo, uppat, lima, innem, pito, walo, siam, sangapulo*.", "**Tens**: *duapulo* (20), *tallopulo* (30); prices are often in Spanish-based numbers.", "**Age**: *Mano ti tawenmo?* — *Duapulo ti tawenko*."],
    ex: [["Mano ti tawenmo?", "How old are you?"], ["Tallopulo ti tawenko.", "I’m thirty years old."]],
    drills: [{ p: "one: ___", a: ["maysa"] }, { p: "ten: ___", a: ["sangapulo"] }, { p: "year: ___", a: ["tawen"] }] },
  { key: "colours", title: "Dagiti maris: colours", can: ["Name colours", "Say Nalabaga ti luganko", "Ask Ania ti marisna?"],
    words: [["maris", "colour", "n"], ["nalabaga", "red"], ["nangisit", "black"], ["puraw", "white"], ["asul", "blue"], ["berde", "green"], ["duyaw", "yellow"]],
    sum: "“Is” + colour comes first: Nalabaga ti luganko (my car is red); with a noun: ti puraw a balay (the white house); Ania ti marisna? (what colour is it?).",
    body: ["**“Is” + colour** first: *Nalabaga ti luganko*.", "**Before the noun** with *a / nga*: *ti puraw a balay* (the white house).", "**Asking**: *Ania ti marisna?*"],
    ex: [["Nalabaga ti luganko.", "My car is red."], ["Asul ti langit ita.", "The sky is blue now."]],
    drills: [{ p: "red: ___", a: ["nalabaga"] }, { p: "black: ___", a: ["nangisit"] }, { p: "colour: ___", a: ["maris"] }] });

const hil = topics("hil", 14,
  { key: "numbers", title: "Mga numero: numbers and age", can: ["Count from one to ten", "Ask Pila na ang edad mo?", "Say Baynte anyos na ako"],
    words: [["isa", "one"], ["duha", "two"], ["tatlo", "three"], ["apat", "four"], ["lima", "five"], ["napulo", "ten"], ["edad", "age", "n"]],
    sum: "Pila na ang edad mo? (how old are you?) — Baynte anyos na ako (I’m twenty: Spanish-based numbers are usual for age and prices); counting: isa, duha, tatlo, apat, lima … napulo.",
    body: ["**Counting**: *isa, duha, tatlo, apat, lima, anom, pito, walo, siyam, napulo*.", "**Spanish-based numbers** are used for age, time and prices: *baynte* (20), *trenta* (30).", "**Age**: *Pila na ang edad mo?* — *Baynte anyos na ako*."],
    ex: [["Pila na ang edad mo?", "How old are you?"], ["Trenta anyos na ako.", "I’m thirty years old."]],
    drills: [{ p: "one: ___", a: ["isa"] }, { p: "ten: ___", a: ["napulo"] }, { p: "age: ___", a: ["edad"] }] },
  { key: "colours", title: "Mga kolor: colours", can: ["Name colours", "Say Pula ang akon salakyan", "Ask Ano ang kolor sini?"],
    words: [["kolor", "colour", "n"], ["pula", "red"], ["itom", "black"], ["puti", "white"], ["asul", "blue"], ["berde", "green"], ["dalag", "yellow"]],
    sum: "“Is” + colour comes first: Pula ang akon salakyan (my vehicle is red); with a noun: puti nga balay (a white house); Ano ang kolor sini? (what colour is this?).",
    body: ["**“Is” + colour** first: *Pula ang akon salakyan*.", "**Before the noun** with *nga*: *puti nga balay*.", "**Asking**: *Ano ang kolor sini?*"],
    ex: [["Pula ang akon salakyan.", "My vehicle is red."], ["Asul ang langit subong.", "The sky is blue now."]],
    drills: [{ p: "red: ___", a: ["pula"] }, { p: "white: ___", a: ["puti"] }, { p: "colour: ___", a: ["kolor"] }] });

const pap = topics("pap", 14,
  { key: "numbers", title: "Number: numbers and age", can: ["Count from one to ten", "Ask Kuantu aña bo tin?", "Say Mi tin binti aña"],
    words: [["un", "one"], ["dos", "two"], ["tres", "three"], ["kuater", "four"], ["sinku", "five"], ["dies", "ten"], ["aña", "year", "n"]],
    sum: "Kuantu aña bo tin? (how old are you?) — Mi tin binti aña (I’m twenty); counting: un, dos, tres, kuater, sinku … dies.",
    body: ["**Counting**: *un, dos, tres, kuater, sinku, seis, shete, ocho, nuebe, dies*.", "**Tens**: *binti* (20), *trinta* (30).", "**Age**: *Kuantu aña bo tin?* — *Mi tin binti aña* (“I have twenty years”)."],
    ex: [["Kuantu aña bo tin?", "How old are you?"], ["Mi tin trinta aña.", "I’m thirty years old."]],
    drills: [{ p: "three: ___", a: ["tres"] }, { p: "ten: ___", a: ["dies"] }, { p: "year: ___", a: ["aña", "ana"] }] },
  { key: "colours", title: "Koló: colours", can: ["Name colours", "Say Mi outo ta kòrá", "Ask Ki koló e ta?"],
    words: [["koló", "colour", "n"], ["kòrá", "red"], ["pretu", "black"], ["blanku", "white"], ["blou", "blue"], ["bèrdè", "green"], ["hel", "yellow"]],
    sum: "Colours follow the noun: un outo kòrá (a red car); “is” with ta: Mi outo ta kòrá (my car is red); Ki koló e ta? (what colour is it?).",
    body: ["**After the noun**: *un outo kòrá*, *un kas blanku* (a white house).", "**“Is”**: *ta*: *Mi outo ta kòrá*.", "**Island colours**: Willemstad’s waterfront houses are painted in bright colours."],
    ex: [["Mi outo ta kòrá.", "My car is red."], ["E laman ta blou.", "The sea is blue."]],
    drills: [{ p: "red: ___", a: ["kòrá", "kora"] }, { p: "white: ___", a: ["blanku"] }, { p: "colour: ___", a: ["koló", "kolo"] }] });

const mfe = topics("mfe", 14,
  { key: "numbers", title: "Bann nimero: numbers and age", can: ["Count from one to ten", "Ask Ki laz to ena?", "Say Mo ena vin an"],
    words: [["enn", "one; a"], ["de", "two"], ["trwa", "three"], ["kat", "four"], ["sink", "five"], ["dis", "ten"], ["an", "year (of age)", "n"]],
    sum: "Ki laz to ena? (how old are you?) — Mo ena vin an (I’m twenty); counting: enn, de, trwa, kat, sink … dis.",
    body: ["**Counting**: *enn, de, trwa, kat, sink, sis, set, wit, nef, dis*.", "**Tens**: *vin* (20), *trant* (30).", "**Age**: *Ki laz to ena?* — *Mo ena vin an* (“I have twenty years”)."],
    ex: [["Ki laz to ena?", "How old are you?"], ["Mo ena trant an.", "I’m thirty years old."]],
    drills: [{ p: "three: ___", a: ["trwa"] }, { p: "ten: ___", a: ["dis"] }, { p: "How old are you?: Ki ___ to ena?", a: ["laz"] }] },
  { key: "colours", title: "Bann kouler: colours", can: ["Name colours", "Say Mo loto rouz", "Describe the flag"],
    words: [["kouler", "colour", "n"], ["rouz", "red"], ["nwar", "black"], ["blan", "white"], ["ble", "blue"], ["ver", "green"], ["zonn", "yellow"]],
    sum: "Colours follow the noun and need no “to be”: Mo loto rouz (my car is red); enn lakaz blan (a white house); Ki kouler li ete? (what colour is it?).",
    body: ["**After the noun**: *enn lakaz blan*, *enn loto rouz*.", "**“Is”** needs no verb: *Mo loto rouz*.", "**The flag** of Mauritius has four stripes: red, blue, yellow and green."],
    ex: [["Mo loto rouz.", "My car is red."], ["Lamer ble zordi.", "The sea is blue today."]],
    drills: [{ p: "red: ___", a: ["rouz"] }, { p: "white: ___", a: ["blan"] }, { p: "colour: ___", a: ["kouler"] }] });

const gcf = topics("gcf", 14,
  { key: "numbers", title: "Sé chif-la: numbers and age", can: ["Count from one to ten", "Ask Ki laj ou ni?", "Say Mwen ni vent an"],
    words: [["yonn", "one"], ["dé", "two"], ["twa", "three"], ["kat", "four"], ["senk", "five"], ["dis", "ten"], ["laj", "age", "n"]],
    sum: "Ki laj ou ni? (how old are you?) — Mwen ni vent an (I’m twenty); counting: yonn, dé, twa, kat, senk … dis.",
    body: ["**Counting**: *yonn, dé, twa, kat, senk, sis, sèt, uit, nèf, dis*.", "**Tens**: *vent* (20), *trant* (30).", "**Age**: *Ki laj ou ni?* — *Mwen ni vent an*."],
    ex: [["Ki laj ou ni?", "How old are you?"], ["Mwen ni trant an.", "I’m thirty years old."]],
    drills: [{ p: "three: ___", a: ["twa"] }, { p: "ten: ___", a: ["dis"] }, { p: "age: ___", a: ["laj"] }] },
  { key: "colours", title: "Sé koulè-la: colours", can: ["Name colours", "Say Loto an mwen wouj", "Ask Ki koulè i yé?"],
    words: [["koulè", "colour", "n"], ["wouj", "red"], ["nwè", "black"], ["blan", "white"], ["blé", "blue"], ["vèt", "green"], ["jòn", "yellow"]],
    sum: "Colours follow the noun and need no “to be”: Loto an mwen wouj (my car is red); on kaz blan (a white house); Ki koulè i yé? (what colour is it?).",
    body: ["**After the noun**: *on kaz blan*, *on loto wouj*.", "**“Is”** needs no verb: *Loto an mwen wouj*.", "**Madras**: the checked *madras* cloth (yellow, red, orange) is a symbol of Antillean dress."],
    ex: [["Loto an mwen wouj.", "My car is red."], ["Lanmè-la blé jodi-a.", "The sea is blue today."]],
    drills: [{ p: "red: ___", a: ["wouj"] }, { p: "white: ___", a: ["blan"] }, { p: "colour: ___", a: ["koulè", "koule"] }] });

const kea = topics("kea", 14,
  { key: "numbers", title: "Númerus: numbers and age", can: ["Count from one to ten", "Ask Kantu anu bu tene?", "Say N tene binti anu"],
    words: [["un", "one"], ["dos", "two"], ["tres", "three"], ["kuatu", "four"], ["sinku", "five"], ["dés", "ten"], ["anu", "year", "n"]],
    sum: "Kantu anu bu tene? (how old are you?) — N tene binti anu (I’m twenty); counting: un, dos, tres, kuatu, sinku … dés.",
    body: ["**Counting**: *un, dos, tres, kuatu, sinku, seis, seti, oitu, novi, dés*.", "**Tens**: *binti* (20), *trinta* (30).", "**Age**: *Kantu anu bu tene?* — *N tene binti anu*."],
    ex: [["Kantu anu bu tene?", "How old are you?"], ["N tene trinta anu.", "I’m thirty years old."]],
    drills: [{ p: "three: ___", a: ["tres"] }, { p: "ten: ___", a: ["dés", "des"] }, { p: "year: ___", a: ["anu"] }] },
  { key: "colours", title: "Kores: colours", can: ["Name colours", "Say Nha karu e burmedju", "Ask Ki kor ki e?"],
    words: [["kor", "colour", "n"], ["burmedju", "red"], ["pretu", "black"], ["branku", "white"], ["azul", "blue"], ["verdi", "green"], ["amarelu", "yellow"]],
    sum: "Colours follow the noun: un karu burmedju (a red car); “is” with e: Nha karu e burmedju (my car is red); Ki kor ki e? (what colour is it?).",
    body: ["**After the noun**: *un karu burmedju*, *un kaza branku* (a white house).", "**“Is”**: *e*: *Nha karu e burmedju*.", "**The flag** of Cape Verde is blue with white and red stripes and a ring of ten yellow stars."],
    ex: [["Nha karu e burmedju.", "My car is red."], ["Mar e azul oji.", "The sea is blue today."]],
    drills: [{ p: "red: ___", a: ["burmedju"] }, { p: "white: ___", a: ["branku"] }, { p: "colour: ___", a: ["kor"] }] });

export const EXT_TOPICS_29 = { hmn, to, rn, ss, tet, ilo, hil, pap, mfe, gcf, kea };
