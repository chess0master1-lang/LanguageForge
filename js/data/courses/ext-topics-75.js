// B1 politics, technology and arts units for Catalan, Welsh, Irish and Swahili.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "B1", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos]) => V(t, g, pos || "n", s.cat, s.n)));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "B1", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const POL = "Talk about elections, parties and laws.";
const TECH = "Talk about computers, apps and passwords.";
const ARTS = "Talk about museums, concerts, theatre and books.";

const ca = topics("ca", [
  { n: 39, key: "politics", cat: "politics", title: "La política: politics", gtitle: "Politics and elections", goal: POL, can: ["Say Votaré a les eleccions", "Say El govern ha proposat una llei nova"],
    words: [["govern", "government"], ["eleccions", "elections"], ["votar", "to vote", "v"], ["llei", "law"], ["parlament", "parliament"]],
    sum: "Votaré a les eleccions (I’ll vote in the elections); El govern ha proposat una llei nova (the government has proposed a new law).",
    body: ["**Future**: *votaré*, *votaràs*, *votarà*.", "**Opinions**: *Crec que …* (I think that …), *Hi estic d’acord* (I agree).", "**Party** is *partit*, the same word as a match in sport."],
    ex: [["Votaré a les eleccions del mes que ve.", "I’ll vote in next month’s elections."], ["El govern ha proposat una llei nova sobre les escoles.", "The government has proposed a new law on schools."]],
    drills: [{ p: "to vote: ___", a: ["votar"] }, { p: "law: ___", a: ["llei"] }, { p: "government: ___", a: ["govern"] }] },
  { n: 40, key: "computers", cat: "technology", title: "La tecnologia: technology", gtitle: "Computers and technology", goal: TECH, can: ["Say He descarregat una aplicació nova", "Say No diguis mai la teva contrasenya"],
    words: [["ordinador", "computer"], ["aplicació", "app; application"], ["descarregar", "to download", "v"], ["dades", "data"], ["contrasenya", "password"]],
    sum: "He descarregat una aplicació nova (I’ve downloaded a new app); No diguis mai la teva contrasenya (never tell anyone your password).",
    body: ["**Perfect**: *he* + participle: *He descarregat*.", "**Negative commands** use the subjunctive: *No diguis*, *No obris* (don’t open).", "**Computer**: *ordinador* (not a calque of “computer”)."],
    ex: [["He descarregat una aplicació nova per aprendre idiomes.", "I’ve downloaded a new app for learning languages."], ["No diguis mai la teva contrasenya a ningú.", "Never tell anyone your password."]],
    drills: [{ p: "computer: ___", a: ["ordinador"] }, { p: "password: ___", a: ["contrasenya"] }, { p: "to download: ___", a: ["descarregar"] }] },
  { n: 41, key: "arts", cat: "culture", title: "Art i cultura: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Vam visitar el museu", "Say El concert va ser fantàstic"],
    words: [["museu", "museum"], ["quadre", "painting"], ["concert", "concert"], ["teatre", "theatre"], ["escriptor", "writer"]],
    sum: "Vam visitar el museu (we visited the museum); El concert va ser fantàstic (the concert was fantastic).",
    body: ["**Past**: *vam* + infinitive (periphrastic past): *Vam visitar el museu*.", "**Was**: *va ser* (it was), for a finished event.", "**Barcelona**: home of Gaudí’s Sagrada Família and the Palau de la Música Catalana."],
    ex: [["Ahir vam visitar el museu i vam veure quadres antics.", "Yesterday we visited the museum and saw old paintings."], ["El concert va ser fantàstic!", "The concert was fantastic!"]],
    drills: [{ p: "museum: ___", a: ["museu"] }, { p: "painting: ___", a: ["quadre"] }, { p: "writer: ___", a: ["escriptor"] }] },
]);

const cy = topics("cy", [
  { n: 40, key: "politics", cat: "politics", title: "Gwleidyddiaeth: politics", gtitle: "Politics and elections", goal: POL, can: ["Say Bydda i’n pleidleisio yn yr etholiad", "Say Mae’r llywodraeth wedi cynnig deddf newydd"],
    words: [["gwleidyddiaeth", "politics"], ["etholiad", "election"], ["pleidleisio", "to vote", "v"], ["plaid", "political party"], ["deddf", "law; act"]],
    sum: "Bydda i’n pleidleisio yn yr etholiad (I’ll vote in the election); Mae’r llywodraeth wedi cynnig deddf newydd (the government has proposed a new law).",
    body: ["**Future**: *Bydda i’n* + verb-noun: *Bydda i’n pleidleisio*.", "**Perfect**: *wedi* + verb-noun: *wedi cynnig*.", "**The Senedd** is the Welsh Parliament in Cardiff."],
    ex: [["Bydda i’n pleidleisio yn yr etholiad mis nesa.", "I’ll vote in the election next month."], ["Mae’r llywodraeth wedi cynnig deddf newydd.", "The government has proposed a new law."]],
    drills: [{ p: "to vote: ___", a: ["pleidleisio"] }, { p: "election: ___", a: ["etholiad"] }, { p: "government: ___", a: ["llywodraeth"] }] },
  { n: 41, key: "computers", cat: "technology", title: "Technoleg: technology", gtitle: "Computers and technology", goal: TECH, can: ["Say Dw i wedi lawrlwytho ap newydd", "Say Paid â rhannu dy gyfrinair"],
    words: [["cyfrifiadur", "computer"], ["ap", "app"], ["lawrlwytho", "to download", "v"], ["cyfrinair", "password"]],
    sum: "Dw i wedi lawrlwytho ap newydd (I’ve downloaded a new app); Paid â rhannu dy gyfrinair (don’t share your password).",
    body: ["**Word building**: *lawr* (down) + *llwytho* (load) = *lawrlwytho*; *cyfrin* (secret) + *gair* (word) = *cyfrinair*.", "**Don’t**: *Paid â* + verb-noun: *Paid â rhannu*.", "**dy** (your) causes soft mutation: *cyfrinair → dy gyfrinair*."],
    ex: [["Dw i wedi lawrlwytho ap newydd i ddysgu ieithoedd.", "I’ve downloaded a new app to learn languages."], ["Paid â rhannu dy gyfrinair.", "Don’t share your password."]],
    drills: [{ p: "computer: ___", a: ["cyfrifiadur"] }, { p: "password: ___", a: ["cyfrinair"] }, { p: "to download: ___", a: ["lawrlwytho"] }] },
  { n: 42, key: "arts", cat: "culture", title: "Y celfyddydau: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Aethon ni i’r amgueddfa", "Say Roedd y cyngerdd yn wych"],
    words: [["amgueddfa", "museum"], ["cyngerdd", "concert"], ["theatr", "theatre"], ["awdur", "author; writer"]],
    sum: "Aethon ni i’r amgueddfa (we went to the museum); Roedd y cyngerdd yn wych (the concert was great).",
    body: ["**Past of mynd**: *Es i, Aethon ni* (I went, we went).", "**Was**: *Roedd … yn* + adjective (soft mutation): *yn wych* (from *gwych*).", "**Eisteddfod**: the National Eisteddfod, held each August, awards the Chair and the Crown for poetry."],
    ex: [["Aethon ni i’r amgueddfa ddoe.", "We went to the museum yesterday."], ["Roedd y cyngerdd yn wych!", "The concert was great!"]],
    drills: [{ p: "museum: ___", a: ["amgueddfa"] }, { p: "concert: ___", a: ["cyngerdd"] }, { p: "author: ___", a: ["awdur"] }] },
]);

const ga = topics("ga", [
  { n: 40, key: "politics", cat: "politics", title: "Polaitíocht: politics", gtitle: "Politics and elections", goal: POL, can: ["Say Vótálfaidh mé sa toghchán", "Say Mhol an rialtas dlí nua"],
    words: [["polaitíocht", "politics"], ["toghchán", "election"], ["vótáil", "to vote; voting"], ["páirtí", "political party"], ["dlí", "law"]],
    sum: "Vótálfaidh mé sa toghchán (I’ll vote in the election); Mhol an rialtas dlí nua (the government proposed a new law).",
    body: ["**Future**: *-faidh*: *vótálfaidh mé*.", "**Past**: lenition: *mol → mhol* (proposed).", "**The Dáil** is the lower house of the Oireachtas, the Irish parliament."],
    ex: [["Vótálfaidh mé sa toghchán an mhí seo chugainn.", "I’ll vote in the election next month."], ["Mhol an rialtas dlí nua.", "The government proposed a new law."]],
    drills: [{ p: "election: ___", a: ["toghchán", "toghchan"] }, { p: "government: ___", a: ["rialtas"] }, { p: "law: ___", a: ["dlí", "dli"] }] },
  { n: 41, key: "computers", cat: "technology", title: "Teicneolaíocht: technology", gtitle: "Computers and technology", goal: TECH, can: ["Say D’íoslódáil mé aip nua", "Say Ná roinn do phasfhocal"],
    words: [["ríomhaire", "computer"], ["aip", "app"], ["íoslódáil", "to download; download"], ["pasfhocal", "password"]],
    sum: "D’íoslódáil mé aip nua (I downloaded a new app); Ná roinn do phasfhocal (don’t share your password).",
    body: ["**Past before a vowel**: *d’*: *d’íoslódáil mé*.", "**Don’t**: *Ná* + verb: *Ná roinn*.", "**do** (your) lenites: *pasfhocal → do phasfhocal*."],
    ex: [["D’íoslódáil mé aip nua chun teangacha a fhoghlaim.", "I downloaded a new app to learn languages."], ["Ná roinn do phasfhocal.", "Don’t share your password."]],
    drills: [{ p: "computer: ___", a: ["ríomhaire", "riomhaire"] }, { p: "password: ___", a: ["pasfhocal"] }, { p: "app: ___", a: ["aip"] }] },
  { n: 42, key: "arts", cat: "culture", title: "Na healaíona: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Thugamar cuairt ar an músaem", "Say Bhí an cheolchoirm ar fheabhas"],
    words: [["músaem", "museum"], ["ceolchoirm", "concert"], ["amharclann", "theatre"], ["scríbhneoir", "writer"]],
    sum: "Thugamar cuairt ar an músaem (we visited the museum); Bhí an cheolchoirm ar fheabhas (the concert was excellent).",
    body: ["**Visiting**: *cuairt a thabhairt ar*: *Thugamar cuairt ar an músaem*.", "**Feminine nouns** lenite after *an*: *ceolchoirm → an cheolchoirm*.", "**Excellent**: *ar fheabhas*."],
    ex: [["Thugamar cuairt ar an músaem inné.", "We visited the museum yesterday."], ["Bhí an cheolchoirm ar fheabhas!", "The concert was excellent!"]],
    drills: [{ p: "museum: ___", a: ["músaem", "musaem"] }, { p: "concert: ___", a: ["ceolchoirm"] }, { p: "theatre: ___", a: ["amharclann"] }] },
]);

const sw = topics("sw", [
  { n: 40, key: "politics", cat: "politics", title: "Siasa: politics", gtitle: "Politics and elections", goal: POL, can: ["Say Nitapiga kura katika uchaguzi", "Say Serikali imependekeza sheria mpya"],
    words: [["siasa", "politics"], ["uchaguzi", "election"], ["kupiga kura", "to vote", "v"], ["chama", "party; association"], ["sheria", "law"]],
    sum: "Nitapiga kura katika uchaguzi (I’ll vote in the election); Serikali imependekeza sheria mpya (the government has proposed a new law).",
    body: ["**Future -ta-**: *Nitapiga kura*.", "**Perfect -me-**: *Serikali imependekeza*.", "**Vote**: *kupiga kura* (“to strike a vote”)."],
    ex: [["Nitapiga kura katika uchaguzi mwezi ujao.", "I’ll vote in the election next month."], ["Serikali imependekeza sheria mpya kuhusu shule.", "The government has proposed a new law on schools."]],
    drills: [{ p: "election: ___", a: ["uchaguzi"] }, { p: "law: ___", a: ["sheria"] }, { p: "politics: ___", a: ["siasa"] }] },
  { n: 41, key: "computers", cat: "technology", title: "Teknolojia: technology", gtitle: "Computers and technology", goal: TECH, can: ["Say Nimepakua programu mpya", "Say Usimwambie mtu nenosiri lako"],
    words: [["kompyuta", "computer"], ["programu", "app; program"], ["kupakua", "to download", "v"], ["nenosiri", "password"]],
    sum: "Nimepakua programu mpya (I’ve downloaded a new app); Usimwambie mtu nenosiri lako (don’t tell anyone your password).",
    body: ["**Word building**: *neno* (word) + *siri* (secret) = *nenosiri*.", "**Don’t**: negative subjunctive *usi-*: *Usimwambie mtu*.", "**Download**: *kupakua* (“to unload, serve out”)."],
    ex: [["Nimepakua programu mpya ya kujifunza lugha.", "I’ve downloaded a new app for learning languages."], ["Usimwambie mtu nenosiri lako.", "Don’t tell anyone your password."]],
    drills: [{ p: "computer: ___", a: ["kompyuta"] }, { p: "password: ___", a: ["nenosiri"] }, { p: "to download: ___", a: ["kupakua"] }] },
  { n: 42, key: "arts", cat: "culture", title: "Sanaa na utamaduni: arts and culture", gtitle: "Arts and culture", goal: ARTS, can: ["Say Tulitembelea makumbusho", "Say Tamasha lilikuwa zuri sana"],
    words: [["sanaa", "art"], ["makumbusho", "museum"], ["tamasha", "concert; festival"], ["mwandishi", "writer; journalist"]],
    sum: "Tulitembelea makumbusho (we visited the museum); Tamasha lilikuwa zuri sana (the concert was very good).",
    body: ["**Past -li-**: *Tulitembelea* (we visited).", "**Agreement**: *tamasha* is ji-/ma- class: *tamasha lilikuwa zuri*.", "**Taarab**: sung poetry with orchestra, a classic music of the Swahili coast."],
    ex: [["Jana tulitembelea makumbusho.", "Yesterday we visited the museum."], ["Tamasha lilikuwa zuri sana!", "The concert was very good!"]],
    drills: [{ p: "museum: ___", a: ["makumbusho"] }, { p: "concert: ___", a: ["tamasha"] }, { p: "art: ___", a: ["sanaa"] }] },
]);

export const EXT_TOPICS_75 = { ca, cy, ga, sw };
