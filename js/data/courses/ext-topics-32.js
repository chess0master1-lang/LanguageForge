// Home units (rooms, furniture, rent) for eleven newer courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function home(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Describe where you live: the rooms, the furniture and the rent.", can: s.can }],
    vocab: s.words.map(([t, g]) => V(t, g, "n", "home", n)),
    grammar: [{ id: `${id}-topic-home`, u: n, level: "A2", title: "Describing your home: there is, rooms, renting", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const hmn = home("hmn", 18, { title: "Kuv lub tsev: home", can: ["Name rooms and furniture", "Say … muaj …", "Say Kuv lub tsev muaj peb chav"],
  words: [["chav", "room"], ["chav ua mov", "kitchen"], ["txaj", "bed"], ["rooj", "table"], ["rooj zaum", "chair"], ["qhov rais", "window"], ["nqi xauj tsev", "rent"]],
  sum: "muaj = there is / has: Hauv chav ua mov muaj ib lub rooj loj (there’s a big table in the kitchen); Kuv lub tsev muaj peb chav (my house has three rooms).",
  body: ["**There is / has**: *muaj*: *Hauv chav ua mov muaj ib lub rooj loj*.", "**Rooms**: *chav* (room), *chav ua mov* (kitchen: “room to make rice”), *chav pw* (bedroom).", "**Renting**: *xauj tsev* (rent a house); *Nqi xauj tsev pes tsawg?* (how much is the rent?)."],
  ex: [["Kuv lub tsev muaj peb chav.", "My house has three rooms."], ["Hauv chav ua mov muaj ib lub rooj loj.", "There is a big table in the kitchen."]],
  drills: [{ p: "room: ___", a: ["chav"] }, { p: "bed: ___", a: ["txaj"] }, { p: "table: ___", a: ["rooj"] }] });

const to = home("to", 18, { title: "Hoku fale: home", can: ["Name rooms and furniture", "Say 'Oku 'i ai ha …", "Talk about totongi fale"],
  words: [["loki", "room"], ["peito", "kitchen"], ["mohe'anga", "bed; bedroom"], ["sea", "chair"], ["tēpile", "table"], ["matapā sio'ata", "window"], ["totongi fale", "rent"]],
  sum: "'Oku 'i ai = there is: 'Oku 'i ai ha tēpile lahi 'i he peito (there’s a big table in the kitchen); 'Oku 'i ai 'a e loki 'e tolu 'i hoku fale (my house has three rooms).",
  body: ["**There is**: *'Oku 'i ai* + noun: *'Oku 'i ai ha tēpile lahi 'i he peito*.", "**Rooms**: *loki* (room), *peito* (kitchen), *mohe'anga* (bed, sleeping place).", "**Renting**: *totongi fale* (rent); *Fiha 'a e totongi fale?* (how much is the rent?)."],
  ex: [["'Oku 'i ai 'a e loki 'e tolu 'i hoku fale.", "My house has three rooms."], ["'Oku 'i ai ha tēpile lahi 'i he peito.", "There is a big table in the kitchen."]],
  drills: [{ p: "room: ___", a: ["loki"] }, { p: "kitchen: ___", a: ["peito"] }, { p: "chair: ___", a: ["sea"] }] });

const rn = home("rn", 18, { title: "Inzu yanje: home", can: ["Name rooms and furniture", "Say Mu gikoni hari …", "Talk about ikodesha"],
  words: [["icumba", "room"], ["igikoni", "kitchen"], ["uburiri", "bed"], ["intebe", "chair"], ["imeza", "table"], ["idirisha", "window"], ["ikodesha", "rent"]],
  sum: "hari = there is: Mu gikoni hari imeza nini (there’s a big table in the kitchen); Inzu yanje ifise ivyumba bitatu (my house has three rooms).",
  body: ["**There is**: *hari*: *Mu gikoni hari imeza nini*.", "**Rooms**: *icumba → ivyumba*: *Inzu yanje ifise ivyumba bitatu*.", "**Renting**: *gukodesha* (to rent): *Ndakodesha inzu*; *Ikodesha ni angahe?* (how much is the rent?)."],
  ex: [["Inzu yanje ifise ivyumba bitatu.", "My house has three rooms."], ["Mu gikoni hari imeza nini.", "There is a big table in the kitchen."]],
  drills: [{ p: "room: ___", a: ["icumba"] }, { p: "kitchen: ___", a: ["igikoni"] }, { p: "bed: ___", a: ["uburiri"] }] });

const ss = home("ss", 18, { title: "Ekhaya: home", can: ["Name rooms and furniture", "Say Ekhishini kune …", "Talk about irenti"],
  words: [["likamelo", "room"], ["ikhishi", "kitchen"], ["umbhede", "bed"], ["sihlalo", "chair"], ["litafula", "table"], ["lifasitelo", "window"], ["irenti", "rent"]],
  sum: "kune- = there is: Ekhishini kunelitafula lelikhulu (there’s a big table in the kitchen); Indlu yami inemakamelo lamatsatfu (my house has three rooms).",
  body: ["**There is**: *kune-* + noun: *Ekhishini kunelitafula lelikhulu*.", "**Locative**: *ikhishi → ekhishini* (in the kitchen).", "**Renting**: *Ngiyacasha indlu* (I rent a house); *Irenti malini?* (how much is the rent?)."],
  ex: [["Indlu yami inemakamelo lamatsatfu.", "My house has three rooms."], ["Ekhishini kunelitafula lelikhulu.", "There is a big table in the kitchen."]],
  drills: [{ p: "room: ___", a: ["likamelo"] }, { p: "kitchen: ___", a: ["ikhishi"] }, { p: "rent: ___", a: ["irenti"] }] });

const tet = home("tet", 18, { title: "Ha'u-nia uma: home", can: ["Name rooms and furniture", "Say Iha … iha …", "Talk about aluga"],
  words: [["kuartu", "room; bedroom"], ["dapur", "kitchen"], ["kama", "bed"], ["kadeira", "chair"], ["meza", "table"], ["janela", "window"], ["aluga", "rent; to rent"]],
  sum: "iha = there is: Iha dapur iha meza boot ida (there’s a big table in the kitchen); Ha'u-nia uma iha kuartu tolu (my house has three rooms).",
  body: ["**There is / has**: *iha*: *Iha dapur iha meza boot ida*; *iha* also means “in”.", "**Rooms**: *kuartu* (room, bedroom), *dapur* (kitchen), *sala* (living room).", "**Renting**: *Ha'u aluga uma* (I rent a house); *Aluga folin hira?* (how much is the rent?)."],
  ex: [["Ha'u-nia uma iha kuartu tolu.", "My house has three rooms."], ["Iha dapur iha meza boot ida.", "There is a big table in the kitchen."]],
  drills: [{ p: "room: ___", a: ["kuartu"] }, { p: "kitchen: ___", a: ["dapur"] }, { p: "table: ___", a: ["meza"] }] });

const ilo = home("ilo", 18, { title: "Ti balayko: home", can: ["Name rooms and furniture", "Say Adda … iti …", "Talk about abang"],
  words: [["kuarto", "room; bedroom"], ["kusina", "kitchen"], ["katre", "bed"], ["tugaw", "chair"], ["lamisaan", "table"], ["tawa", "window"], ["abang", "rent"]],
  sum: "adda = there is: Adda dakkel a lamisaan iti kusina (there’s a big table in the kitchen); Tallo ti kuarto ti balayko (my house has three rooms).",
  body: ["**There is**: *adda*: *Adda dakkel a lamisaan iti kusina*.", "**Rooms**: *kuarto*, *kusina*, *sala* (living room).", "**Renting**: *Agab-abangak iti balay* (I rent a house); *Mano ti abang?* (how much is the rent?)."],
  ex: [["Tallo ti kuarto ti balayko.", "My house has three rooms."], ["Adda dakkel a lamisaan iti kusina.", "There is a big table in the kitchen."]],
  drills: [{ p: "kitchen: ___", a: ["kusina"] }, { p: "chair: ___", a: ["tugaw"] }, { p: "rent: ___", a: ["abang"] }] });

const hil = home("hil", 18, { title: "Ang akon balay: home", can: ["Name rooms and furniture", "Say May … sa …", "Talk about abang"],
  words: [["kwarto", "room; bedroom"], ["kusina", "kitchen"], ["katre", "bed"], ["bangko", "chair; bench"], ["lamesa", "table"], ["bintana", "window"], ["abang", "rent"]],
  sum: "may = there is: May daku nga lamesa sa kusina (there’s a big table in the kitchen); Tatlo ang kwarto sang akon balay (my house has three rooms).",
  body: ["**There is**: *may*: *May daku nga lamesa sa kusina*.", "**Rooms**: *kwarto*, *kusina*, *sala* (living room).", "**Renting**: *Nagaabang ako sang balay* (I rent a house); *Tagpila ang abang?* (how much is the rent?)."],
  ex: [["Tatlo ang kwarto sang akon balay.", "My house has three rooms."], ["May daku nga lamesa sa kusina.", "There is a big table in the kitchen."]],
  drills: [{ p: "kitchen: ___", a: ["kusina"] }, { p: "table: ___", a: ["lamesa"] }, { p: "window: ___", a: ["bintana"] }] });

const pap = home("pap", 18, { title: "Mi kas: home", can: ["Name rooms and furniture", "Say Tin … den …", "Talk about hür"],
  words: [["kamber", "room; bedroom"], ["kushina", "kitchen"], ["kama", "bed"], ["stul", "chair"], ["mesa", "table"], ["bentana", "window"], ["hür", "rent"]],
  sum: "tin = there is: Tin un mesa grandi den kushina (there’s a big table in the kitchen); Mi kas tin tres kamber (my house has three rooms).",
  body: ["**There is / has**: *tin*: *Tin un mesa grandi den kushina*, *Mi kas tin tres kamber*.", "**Place**: *den* (in, inside): *den kushina*.", "**Renting**: *Mi ta hür un kas* (I rent a house); *Kuantu e hür ta?* (how much is the rent?)."],
  ex: [["Mi kas tin tres kamber.", "My house has three rooms."], ["Tin un mesa grandi den kushina.", "There is a big table in the kitchen."]],
  drills: [{ p: "kitchen: ___", a: ["kushina"] }, { p: "chair: ___", a: ["stul"] }, { p: "window: ___", a: ["bentana"] }] });

const mfe = home("mfe", 18, { title: "Mo lakaz: home", can: ["Name rooms and furniture", "Say Ena … dan …", "Talk about lwaye"],
  words: [["lasam", "room; bedroom"], ["lakwizinn", "kitchen"], ["lili", "bed"], ["sez", "chair"], ["latab", "table"], ["lafnet", "window"], ["lwaye", "rent"]],
  sum: "ena = there is: Ena enn gran latab dan lakwizinn (there’s a big table in the kitchen); Mo lakaz ena trwa lasam (my house has three rooms).",
  body: ["**There is / has**: *ena*: *Ena enn gran latab dan lakwizinn*.", "**Rooms**: *lasam* (room, bedroom), *lakwizinn* (kitchen), *salon* (living room).", "**Renting**: *Mo lwe enn lakaz* (I rent a house); *Komie lwaye-la?* (how much is the rent?)."],
  ex: [["Mo lakaz ena trwa lasam.", "My house has three rooms."], ["Ena enn gran latab dan lakwizinn.", "There is a big table in the kitchen."]],
  drills: [{ p: "kitchen: ___", a: ["lakwizinn"] }, { p: "bed: ___", a: ["lili"] }, { p: "rent: ___", a: ["lwaye"] }] });

const gcf = home("gcf", 18, { title: "Kaz an mwen: home", can: ["Name rooms and furniture", "Say Ni … an …", "Talk about lwayé"],
  words: [["chanm", "room; bedroom"], ["kizin", "kitchen"], ["kabann", "bed"], ["chèz", "chair"], ["tab", "table"], ["fennèt", "window"], ["lwayé", "rent"]],
  sum: "ni = there is: Ni on gran tab an kizin-la (there’s a big table in the kitchen); Kaz an mwen ni twa chanm (my house has three rooms).",
  body: ["**There is / has**: *ni*: *Ni on gran tab an kizin-la*.", "**Rooms**: *chanm* (room), *kizin* (kitchen), *salon* (living room).", "**Renting**: *Mwen ka lwé on kaz* (I rent a house); *Konmen lwayé-la?* (how much is the rent?)."],
  ex: [["Kaz an mwen ni twa chanm.", "My house has three rooms."], ["Ni on gran tab an kizin-la.", "There is a big table in the kitchen."]],
  drills: [{ p: "kitchen: ___", a: ["kizin"] }, { p: "bed: ___", a: ["kabann"] }, { p: "window: ___", a: ["fennèt", "fennet"] }] });

const kea = home("kea", 18, { title: "Nha kaza: home", can: ["Name rooms and furniture", "Say Ten … na …", "Talk about renda"],
  words: [["kuartu", "room; bedroom"], ["kuzinha", "kitchen"], ["kama", "bed"], ["kadera", "chair"], ["mesa", "table"], ["janela", "window"], ["renda", "rent"]],
  sum: "ten = there is: Ten un mesa grandi na kuzinha (there’s a big table in the kitchen); Nha kaza ten tres kuartu (my house has three rooms).",
  body: ["**There is / has**: *ten*: *Ten un mesa grandi na kuzinha*, *Nha kaza ten tres kuartu*.", "**Place**: *na* (in): *na kuzinha*.", "**Renting**: *N ta aluga un kaza* (I rent a house); *Kantu ki e renda?* (how much is the rent?)."],
  ex: [["Nha kaza ten tres kuartu.", "My house has three rooms."], ["Ten un mesa grandi na kuzinha.", "There is a big table in the kitchen."]],
  drills: [{ p: "kitchen: ___", a: ["kuzinha"] }, { p: "chair: ___", a: ["kadera"] }, { p: "rent: ___", a: ["renda"] }] });

export const EXT_TOPICS_32 = { hmn, to, rn, ss, tet, ilo, hil, pap, mfe, gcf, kea };
