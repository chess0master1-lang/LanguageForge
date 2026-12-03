import { advBlock } from './_adv.js';

// Cape Verdean Creole B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KEA = advBlock('kea', 30, [
 {
  "level": "A1",
  "title": "Saying “like”: sima and parse ku",
  "goal": "Compare things with sima and say what something looks like with parse ku.",
  "can": [
   "Say that X is like Y with sima.",
   "Say what something looks like with ta parse ku."
  ],
  "words": [
   [
    "sima",
    "like, as",
    "prep"
   ],
   [
    "parse",
    "to look, to seem",
    "v"
   ],
   [
    "konporta",
    "to behave",
    "v"
   ],
   [
    "transparenti",
    "transparent",
    "adj"
   ],
   [
    "palméra",
    "palm tree",
    "n"
   ],
   [
    "pikinoti",
    "small",
    "adj"
   ],
   [
    "koroa",
    "crown",
    "n"
   ],
   [
    "folha",
    "leaf",
    "n"
   ],
   [
    "pontagudu",
    "pointed, spiky",
    "adj"
   ],
   [
    "insular",
    "island (adjective)",
    "adj"
   ],
   [
    "dinosauru",
    "dinosaur",
    "n"
   ],
   [
    "kuartus",
    "rooms",
    "n"
   ],
   [
    "sélulas",
    "cells",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing things: “like” (sima, parse ku)",
   "summary": "Compare with sima: Gosi pa Japon. Japon éra un país insular, sima Gran-Britanha. (Now for Japan. Japan was an island country, just like Britain.)",
   "body": [
    "**Sima** means “like” or “just as” and comes before the thing you compare with: **Japon éra un país insular, sima Gran-Britanha** (Japan was an island country, just like Britain). The sentence about water uses it twice: **El ta bai konporta sima agu. El é transparenti sima agu.** (It is going to behave like water. It is transparent just the way water is.)",
    "It also compares with a whole noun phrase: **Spasu Schengen, nu entantu, ta funsiona un poku sima un país nes sentidu** (the Schengen zone works somewhat like one country in this respect), where **un poku** softens the comparison to “somewhat”.",
    "To say what something looks like, use **parse ku**: **Es plantas ta parse ku un palméra pikinoti ku un koroa di folha fiadu y pontagudu** (these plants look like a small palm tree with a crown of sharp, spiky leaves). The past form is **ta parseba ku**: **Es ta parseba ku kuartus** (they looked like rooms).",
    "Another example adds **más**: **Kel kápsula ta ba parse más ku un strela kandenti** (the capsule will look much like a shooting star). So sima comes before a noun for “like”, and parse ku follows the thing described. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Gosi pa Japon. Japon éra un país insular, sima Gran-Britanha.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "El ta bai konporta sima agu. El é transparenti sima agu.",
     "\"It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "Es plantas ta parse ku un palméra pikinoti ku un koroa di folha fiadu y pontagudu.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "Kel kápsula ta ba parse más ku un strela kandenti ki ta atravesa séu.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "Es ta parseba ku kuartus. El foi priméru algen a observa sélulas mortu.",
     "They looked like rooms. He was the first person to observe dead cells"
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: Now for Japan. Japan was an island country, just like Britain.",
     [
      "Gosi pa Japon. Japon éra un país insular, sima Gran-Britanha."
     ]
    ],
    [
     "Say in Cape Verdean Creole: \"It's going to behave like water. It's transparent just the way water is.",
     [
      "El ta bai konporta sima agu. El é transparenti sima agu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: These plants look like a small palm tree with a crown of sharp, spiky leaves.",
     [
      "Es plantas ta parse ku un palméra pikinoti ku un koroa di folha fiadu y pontagudu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The capsule will look much like a shooting star going across the sky.",
     [
      "Kel kápsula ta ba parse más ku un strela kandenti ki ta atravesa séu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: They looked like rooms. He was the first person to observe dead cells",
     [
      "Es ta parseba ku kuartus. El foi priméru algen a observa sélulas mortu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What does it look like?",
   "lines": [
    [
     "A",
     "Es ta parseba ku kuartus. El foi priméru algen a observa sélulas mortu.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "B",
     "Es plantas ta parse ku un palméra pikinoti ku un koroa di folha fiadu y pontagudu.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "A",
     "Kel kápsula ta ba parse más ku un strela kandenti ki ta atravesa séu.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "B",
     "El ta bai konporta sima agu. El é transparenti sima agu.",
     "\"It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "A",
     "Gosi pa Japon. Japon éra un país insular, sima Gran-Britanha.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "B",
     "Spasu Schengen, nu entantu, ta funsiona un poku sima un país nes sentidu.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ]
   ],
   "qs": [
    {
     "q": "What do the plants look like?",
     "a": [
      "A small palm tree",
      "Like a small palm tree"
     ]
    },
    {
     "q": "What was Japan like, according to the dialogue?",
     "a": [
      "An island country like Britain",
      "An island country"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 80 words in all) comparing things you know, using sima to say what is like what and ta parse ku to say what something looks like.",
   "sub": "At least two comparisons with sima; one sentence with parse ku.",
   "use": [
    "sima",
    "parse"
   ],
   "model": [
    "Gosi pa Japon. Japon éra un país insular, sima Gran-Britanha. Es plantas ta parse ku un palméra pikinoti ku un koroa di folha fiadu y pontagudu. El ta bai konporta sima agu. El é transparenti sima agu.",
    "The model compares a country with a country, a plant with a tree and a substance with water."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal register: titles and direct speech",
  "goal": "Report what a titled person said in formal style and quote speech in the speaker’s own first-person words.",
  "can": [
   "Report with a title and fla ma: Sr. Costello fla ma ...",
   "Quote someone directly with N and nu in quotation marks."
  ],
  "words": [
   [
    "juiz",
    "judge",
    "n"
   ],
   [
    "peritu",
    "expert",
    "n"
   ],
   [
    "diklarason",
    "statement",
    "n"
   ],
   [
    "dirijentis",
    "officials, leaders",
    "n"
   ],
   [
    "ami",
    "I, me (emphatic)",
    "pron"
   ],
   [
    "spera",
    "to expect, to hope",
    "v"
   ],
   [
    "xoki",
    "shock",
    "n"
   ],
   [
    "kumenta",
    "to comment",
    "v"
   ],
   [
    "entrivista",
    "interview",
    "n"
   ],
   [
    "ataki",
    "attack",
    "n"
   ],
   [
    "risponsável",
    "responsible",
    "adj"
   ],
   [
    "alegadu",
    "alleged",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register: titles and direct speech",
   "summary": "Report a titled speaker: Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu. (Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.)",
   "body": [
    "Formal reports name the speaker with a title or role and use **fla ma** (said that): **Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu** (Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use). The role can follow the name: **Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma ...** (a UN expert on the disease).",
    "The same pattern works with **Juiz fla Blake ma éra “kuazi inivitável” ki el sa baba pa kadia** (the judge told Blake it was almost inevitable that he was going to be sent to jail): the person is introduced by role (**juiz**), and what was said is reported in the third person with **el**.",
    "Informal, personal speech is quoted in the speaker’s own first-person words, in quotation marks: **“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason** (I expect to return to all my duties on Monday, Arias said in a statement) and **“Nos tudu nu staba sinplismenti en stadu di xoki”, mai fla** (We were all simply in shock, the mother said). Here the pronouns are **N** (I) and **nu / nos** (we).",
    "The emphatic **ami** is also first person: **Alguns pode ka konkorda, mas ami ki inporta-m** (some may not agree but I don’t care). So: title plus **fla ma** for formal reporting, **N / nu** in quotation marks for the speaker’s own voice. (Authored explanation from these sentences; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Juiz fla Blake ma éra “kuazi inivitável” ki el sa baba pa kadia.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason.",
     "I expect to return to all my duties on Monday,\" Arias said in a statement."
    ],
    [
     "“Nos tudu nu staba sinplismenti en stadu di xoki”, mai fla.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "Alguns pode ka konkorda, mas ami ki inporta-m.",
     "\"Some may not agree but I don't care."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The judge told Blake it was \"almost inevitable\" he was going to be sent to jail.",
     [
      "Juiz fla Blake ma éra “kuazi inivitável” ki el sa baba pa kadia."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers.",
     [
      "Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas."
     ]
    ],
    [
     "Say in Cape Verdean Creole: I expect to return to all my duties on Monday,\" Arias said in a statement.",
     [
      "“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason."
     ]
    ],
    [
     "Say in Cape Verdean Creole: \"Some may not agree but I don't care.",
     [
      "Alguns pode ka konkorda, mas ami ki inporta-m."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who said what?",
   "lines": [
    [
     "A",
     "Juiz fla Blake ma éra “kuazi inivitável” ki el sa baba pa kadia.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "B",
     "“Nos tudu nu staba sinplismenti en stadu di xoki”, mai fla.",
     "\"We were all simply in shock,\" the mother stated."
    ],
    [
     "A",
     "Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "B",
     "“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason.",
     "I expect to return to all my duties on Monday,\" Arias said in a statement."
    ],
    [
     "A",
     "Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "B",
     "Alguns pode ka konkorda, mas ami ki inporta-m.",
     "\"Some may not agree but I don't care."
    ]
   ],
   "qs": [
    {
     "q": "What did the judge tell Blake?",
     "a": [
      "It was almost inevitable that he would be sent to jail",
      "He was going to jail"
     ]
    },
    {
     "q": "Who said “We were all simply in shock”?",
     "a": [
      "The mother",
      "A mother"
     ]
    }
   ]
  },
  "text": {
   "title": "Short news: who said what",
   "kind": "Article",
   "paras": [
    [
     "Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu. Juiz fla Blake ma éra “kuazi inivitável” ki el sa baba pa kadia.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use. The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas. Pulísia fla ma es ta suspeita ki un alegadu militanti di Daesh (ISIL) é risponsável pa ataki.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers. Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason. “Nos tudu nu staba sinplismenti en stadu di xoki”, mai fla.",
     "I expect to return to all my duties on Monday,\" Arias said in a statement. \"We were all simply in shock,\" the mother stated."
    ]
   ],
   "qs": [
    {
     "q": "Who is Danielle Lantagne?",
     "a": [
      "A UN expert on the disease",
      "An expert from the UN"
     ]
    },
    {
     "q": "What did Arias expect?",
     "a": [
      "To return to all his duties on Monday",
      "To return to his duties on Monday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 80 words) reporting what a titled person said in formal style with fla ma, and then quote one person’s own words in the first person.",
   "sub": "Uses fla ma with a title or role; includes one first-person quotation.",
   "use": [
    "juiz",
    "peritu"
   ],
   "model": [
    "Juiz fla Blake ma éra “kuazi inivitável” ki el sa baba pa kadia. Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu. Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas. “Nos tudu nu staba sinplismenti en stadu di xoki”, mai fla.",
    "The model reports two titled speakers formally and ends with a first-person quotation."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal news report that a man called Costello, with the title Mr, said Australia should pursue nuclear power once it is economically viable.",
    "criteria": [
     "Puts the title before the name",
     "Reports the speech with the formal reporting phrase"
    ],
    "model": [
     "Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Sr. Costello fla ma oras ki jerason di inerjia nukliar bira ekonomikamenti viável, Austrália debe buska se uzu.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "You are quoting, in the speaker's own first-person words in quotation marks, a person called Arias saying he expects to return to his duties on Monday.",
    "criteria": [
     "Quotes the speaker's own words in the first person",
     "Marks the quote with quotation marks and names the speaker"
    ],
    "model": [
     "“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason.",
     "I expect to return to all my duties on Monday,\" Arias said in a statement."
    ],
    "evidence": [
     "“N ta spera volta pa tudu nhas funson na sigunda-fera”, Arias fla nun diklarason.",
     "I expect to return to all my duties on Monday,\" Arias said in a statement."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Reporting what someone said: fla ma and kridita ma",
  "goal": "Report speech and belief with fla ma, kridita ma and the -ba form in the reported clause.",
  "can": [
   "Report with a subject, fla and ma followed by the clause.",
   "Report belief with kridita ma."
  ],
  "words": [
   [
    "kridita",
    "to believe",
    "v"
   ],
   [
    "paliontólogu",
    "paleontologist",
    "n"
   ],
   [
    "suspeita",
    "to suspect",
    "v"
   ],
   [
    "militanti",
    "militant",
    "n"
   ],
   [
    "rilatoriu",
    "report",
    "n"
   ],
   [
    "antirior",
    "earlier, previous",
    "adj"
   ],
   [
    "kontraria",
    "to contradict",
    "v"
   ],
   [
    "dinosaurus",
    "dinosaurs",
    "n"
   ],
   [
    "gabineti",
    "office",
    "n"
   ],
   [
    "danu",
    "damage",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said",
   "summary": "Report speech with fla ma: Pulísia fla ma kel korpu sa ta parseba sta lá duranti serka di un dia. (Police said that the body appeared to have been there for about a day.)",
   "body": [
    "To report speech, name the speaker, then **fla ma** and the clause: **Pulísia fla ma kel korpu sa ta parseba sta lá duranti serka di un dia** (police said that the body appeared to have been there for about a day). **Ma** is the joiner, like “that”.",
    "The same frame works with a described speaker: **Milharis di anus atrás, un omi ki txoma Aristarku fla ma Sistéma Solar ta moveba a volta di Sol** (thousands of years ago a man called Aristarchus said that the Solar System moved around the Sun), and with an office: **Gabineti di jeston di imerjénsia di Marianas di Norti fla ma ka foi kumunikadu ninhun danu na país**.",
    "For belief, use **kridita ma**: **Monti paliontólogu oji en dia ta kridita ma un grupu di dinosaurus skapa y sta bibu ti oji** (many paleontologists today believe that one group of dinosaurs survived and is alive today). A report can itself be described: **kes rilatoriu antirior, ki flaba ma ...** (earlier reports, which said that ...).",
    "In both examples about the past, the reported verb has **-ba** (**ta parseba**, **ta moveba**), where the English glosses use the past. Compare **Pulísia fla ma es ta suspeita**, where the reported clause is present. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Pulísia fla ma kel korpu sa ta parseba sta lá duranti serka di un dia.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Pulísia fla ma es ta suspeita ki un alegadu militanti di Daesh (ISIL) é risponsável pa ataki.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "Milharis di anus atrás, un omi ki txoma Aristarku fla ma Sistéma Solar ta moveba a volta di Sol.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "Gabineti di jeston di imerjénsia di Marianas di Norti fla ma ka foi kumunikadu ninhun danu na país.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Monti paliontólogu oji en dia ta kridita ma un grupu di dinosaurus skapa y sta bibu ti oji. Nu ta txoma-s di pasu.",
     "Many paleontologists today believe that one group of dinosaurs survived and is alive today. We call them birds."
    ],
    [
     "Kel-li ta kontraria kes rilatoriu antirior, ki flaba ma kansela skoamentu ta serba kontra konstituison.",
     "This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: Police said that the body appeared to have been there for about a day.",
     [
      "Pulísia fla ma kel korpu sa ta parseba sta lá duranti serka di un dia."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Pulísia fla ma es ta suspeita ki un alegadu militanti di Daesh (ISIL) é risponsável pa ataki."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun.",
     [
      "Milharis di anus atrás, un omi ki txoma Aristarku fla ma Sistéma Solar ta moveba a volta di Sol."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The Northern Marianas emergency management office said that there were no damages reported in the nation.",
     [
      "Gabineti di jeston di imerjénsia di Marianas di Norti fla ma ka foi kumunikadu ninhun danu na país."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Many paleontologists today believe that one group of dinosaurs survived and is alive today. We call them birds.",
     [
      "Monti paliontólogu oji en dia ta kridita ma un grupu di dinosaurus skapa y sta bibu ti oji. Nu ta txoma-s di pasu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What have they reported?",
   "lines": [
    [
     "A",
     "Pulísia fla ma kel korpu sa ta parseba sta lá duranti serka di un dia.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "B",
     "Gabineti di jeston di imerjénsia di Marianas di Norti fla ma ka foi kumunikadu ninhun danu na país.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "A",
     "Monti paliontólogu oji en dia ta kridita ma un grupu di dinosaurus skapa y sta bibu ti oji. Nu ta txoma-s di pasu.",
     "Many paleontologists today believe that one group of dinosaurs survived and is alive today. We call them birds."
    ],
    [
     "B",
     "Milharis di anus atrás, un omi ki txoma Aristarku fla ma Sistéma Solar ta moveba a volta di Sol.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "A",
     "Pulísia fla ma es ta suspeita ki un alegadu militanti di Daesh (ISIL) é risponsável pa ataki.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "B",
     "Kel-li ta kontraria kes rilatoriu antirior, ki flaba ma kansela skoamentu ta serba kontra konstituison.",
     "This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ]
   ],
   "qs": [
    {
     "q": "What did the police say about the body?",
     "a": [
      "It appeared to have been there for about a day",
      "About a day"
     ]
    },
    {
     "q": "What did Aristarchus say?",
     "a": [
      "That the Solar System moved around the Sun",
      "The solar system moves around the sun"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "When, before and after: oras ki, antis, dipôs",
  "goal": "Order events in time with oras ki, kantu, antis, dipôs di and enkuantu.",
  "can": [
   "Say “when” with oras ki or kantu.",
   "Say “before” with antis, “after” with dipôs di and “while” with enkuantu."
  ],
  "words": [
   [
    "oras",
    "when (oras ki)",
    "conj"
   ],
   [
    "kantu",
    "when",
    "conj"
   ],
   [
    "antis",
    "before",
    "adv"
   ],
   [
    "dipôs",
    "after",
    "adv"
   ],
   [
    "enkuantu",
    "while",
    "conj"
   ],
   [
    "lápis",
    "pencil",
    "n"
   ],
   [
    "rikonkista",
    "reconquest",
    "n"
   ],
   [
    "períudu",
    "period",
    "n"
   ],
   [
    "pas",
    "peace",
    "n"
   ],
   [
    "minotu",
    "minute",
    "n"
   ],
   [
    "dizaparese",
    "to disappear",
    "v"
   ],
   [
    "satéliti",
    "satellite",
    "n"
   ],
   [
    "polimórfiku",
    "polymorphic",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Time clauses: when, before, after",
   "summary": "Say “when”: Oras ki bu txoma un algen ki sta milharis di milhas di distánsia, bu sa ta uza satéliti. (When you call someone who is thousands of miles away, you are using a satellite.)",
   "body": [
    "**Oras ki** starts a “when” clause: **Oras ki bu txoma un algen ki sta milharis di milhas di distánsia, bu sa ta uza satéliti** (when you call someone thousands of miles away, you are using a satellite). **Oras ki individus mostra monti varianti di un diterminadu karakteristika, é polimórfiku** is the same pattern.",
    "**Kantu** also means “when”: **Purtantu, lápis éra un bon amigu di monti algen kantu el binha** (thus the pencil was a good friend to many people when it came out).",
    "“Before” is **antis**, with a noun or a clause: **Antis The Simpsons Simon dja trabadjaba na monti spetákulus** (before The Simpsons Simon had worked on several shows) and **Serka di dês minotu antis ki el staba privistu atéra na se sigundu aprosimason, el dizaparese** (about ten minutes before it was due to land, it disappeared).",
    "“After” is **dipôs di** before a noun: **Inglatera dja viveba un longu períudu di pas dipôs di rikonkista di Danelaw** (England had a long period of peace after the reconquest of the Danelaw). “While” is **enkuantu**: **un karu di bonberu di aeroportu kapota enkuantu el sa ta sokoreba** (an airport fire vehicle rolled over while responding). (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Purtantu, lápis éra un bon amigu di monti algen kantu el binha.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Antis The Simpsons Simon dja trabadjaba na monti spetákulus na txeu puzison.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Inglatera dja viveba un longu períudu di pas dipôs di rikonkista di Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Serka di dês minotu antis ki el staba privistu atéra na se sigundu aprosimason, el dizaparese.",
     "About ten minutes before it was due to land from its second approach it disapeared."
    ],
    [
     "Oras ki bu txoma un algen ki sta milharis di milhas di distánsia, bu sa ta uza satéliti.",
     "When you call someone who is thousands of miles away, you are using a satellite."
    ],
    [
     "Oras ki individus mostra monti varianti di un diterminadu karakteristika, é polimórfiku.",
     "When the individuals show several variants of a particular trait they are polymorphic."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: Thus, the pencil was a good friend to many people when it came out.",
     [
      "Purtantu, lápis éra un bon amigu di monti algen kantu el binha."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "Antis The Simpsons Simon dja trabadjaba na monti spetákulus na txeu puzison."
     ]
    ],
    [
     "Say in Cape Verdean Creole: England had experienced a long period of peace after the reconquest of the Danelaw.",
     [
      "Inglatera dja viveba un longu períudu di pas dipôs di rikonkista di Danelaw."
     ]
    ],
    [
     "Say in Cape Verdean Creole: About ten minutes before it was due to land from its second approach it disapeared.",
     [
      "Serka di dês minotu antis ki el staba privistu atéra na se sigundu aprosimason, el dizaparese."
     ]
    ],
    [
     "Say in Cape Verdean Creole: When you call someone who is thousands of miles away, you are using a satellite.",
     [
      "Oras ki bu txoma un algen ki sta milharis di milhas di distánsia, bu sa ta uza satéliti."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before and after",
   "lines": [
    [
     "A",
     "Antis The Simpsons Simon dja trabadjaba na monti spetákulus na txeu puzison.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "B",
     "Purtantu, lápis éra un bon amigu di monti algen kantu el binha.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "A",
     "Inglatera dja viveba un longu períudu di pas dipôs di rikonkista di Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "B",
     "Serka di dês minotu antis ki el staba privistu atéra na se sigundu aprosimason, el dizaparese.",
     "About ten minutes before it was due to land from its second approach it disapeared."
    ],
    [
     "A",
     "Oras ki bu txoma un algen ki sta milharis di milhas di distánsia, bu sa ta uza satéliti.",
     "When you call someone who is thousands of miles away, you are using a satellite."
    ],
    [
     "B",
     "Oras ki individus mostra monti varianti di un diterminadu karakteristika, é polimórfiku.",
     "When the individuals show several variants of a particular trait they are polymorphic."
    ]
   ],
   "qs": [
    {
     "q": "What had Simon done before The Simpsons?",
     "a": [
      "Worked on several shows in various positions",
      "Worked on several shows"
     ]
    },
    {
     "q": "When was the pencil a good friend to many people?",
     "a": [
      "When it came out",
      "When it came out as a new thing"
     ]
    }
   ]
  },
  "text": {
   "title": "Before and after: short news items",
   "kind": "Article",
   "paras": [
    [
     "Purtantu, lápis éra un bon amigu di monti algen kantu el binha. Antis The Simpsons Simon dja trabadjaba na monti spetákulus na txeu puzison.",
     "Thus, the pencil was a good friend to many people when it came out. Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Inglatera dja viveba un longu períudu di pas dipôs di rikonkista di Danelaw. Banda di rock devia faze un tur pa Merka y Kanadá ti 16 di Siténbru.",
     "England had experienced a long period of peace after the reconquest of the Danelaw. The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "Serka di dês minotu antis ki el staba privistu atéra na se sigundu aprosimason, el dizaparese. Meius di kumunikason susial lokal ta rilata ma un karu di bonberu di aeroportu kapota enkuantu el sa ta sokoreba.",
     "About ten minutes before it was due to land from its second approach it disapeared. Local media reports an airport fire vehicle rolled over while responding."
    ]
   ],
   "qs": [
    {
     "q": "Until when was the rock band due to tour?",
     "a": [
      "Until 16 September",
      "September 16"
     ]
    },
    {
     "q": "What happened about ten minutes before the landing?",
     "a": [
      "It disappeared",
      "It vanished"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Because and so: pamodi, ja ki, purtantu",
  "goal": "Give reasons with pamodi, ja ki and devidu a, and state results with purtantu and nton.",
  "can": [
   "Use pamodi and ja ki before a reason and devidu a before a noun.",
   "Use purtantu or nton to introduce a result."
  ],
  "words": [
   [
    "pamodi",
    "because",
    "conj"
   ],
   [
    "ja ki",
    "since, because",
    "conj"
   ],
   [
    "devidu a",
    "because of, due to",
    "phrase"
   ],
   [
    "purtantu",
    "therefore, so",
    "adv"
   ],
   [
    "nton",
    "so, then",
    "conj"
   ],
   [
    "gudja",
    "needle",
    "n"
   ],
   [
    "flutua",
    "to float",
    "v"
   ],
   [
    "tenson",
    "tension",
    "n"
   ],
   [
    "superfisial",
    "surface (adjective)",
    "adj"
   ],
   [
    "notason",
    "notation",
    "n"
   ],
   [
    "rótulu",
    "label",
    "n"
   ],
   [
    "susésu",
    "success",
    "n"
   ],
   [
    "prunúnsia",
    "pronunciation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving reasons and results",
   "summary": "Give a reason with pamodi: Gudja di asu ta flutua riba di agu pamodi tenson superfisial. (The steel needle floats on top of the water because of surface tension.)",
   "body": [
    "**Pamodi** gives a reason, before a noun or a clause: **Gudja di asu ta flutua riba di agu pamodi tenson superfisial** (the steel needle floats on top of the water because of surface tension). With a clause: **Kel-li ta parse ser sensatu, pamodi Téra ka ta parse ma sa ta mexe** (this seems sensible, because the Earth doesn’t feel as if it’s moving).",
    "**Ja ki** also introduces a reason clause: **Prunúnsia é mutu fásil na Italianu ja ki maioria di palavras ta prunusiadu izatamenti sima es ta skrebedu** (pronunciation is easy in Italian since most words are pronounced exactly as they are written). Before a noun use **devidu a**: **Devidu a ses susésu ku submarinus ...** (because of their success with submarines).",
    "To state the result, use **purtantu**: **Purtantu, é provável ki notason foi krisentadu sinplismenti komu un rótulu** (so it is likely that the notation was added simply as a label). **Nton** works similarly inside a sentence: **Lagu Onega tanbê sta ligadu a Volga, nton ben di Mar Cáspio através di Rúsia inda é pusível**.",
    "In short: **pamodi / ja ki** introduce the reason, **devidu a** goes before a noun, and **purtantu / nton** introduce the consequence. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Gudja di asu ta flutua riba di agu pamodi tenson superfisial.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Purtantu, é provável ki notason foi krisentadu sinplismenti komu un rótulu.",
     "So, it is likely that the notation was added simply as a label."
    ],
    [
     "Devidu a ses susésu ku submarinus, dipôs di géra Alemon ka ta kunfiadu ma es ten monti des.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ],
    [
     "Lagu Onega tanbê sta ligadu a Volga, nton ben di Mar Cáspio através di Rúsia inda é pusível.",
     "Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible."
    ],
    [
     "Prunúnsia é mutu fásil na Italianu ja ki maioria di palavras ta prunusiadu izatamenti sima es ta skrebedu.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written"
    ],
    [
     "Kel-li ta parse ser sensatu, pamodi Téra ka ta parse ma sa ta mexe, é ka si mé?",
     "This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: The steel needle floats on top of the water because of surface tension.",
     [
      "Gudja di asu ta flutua riba di agu pamodi tenson superfisial."
     ]
    ],
    [
     "Say in Cape Verdean Creole: So, it is likely that the notation was added simply as a label.",
     [
      "Purtantu, é provável ki notason foi krisentadu sinplismenti komu un rótulu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Because of their success with submarines, after the war Germans aren't trusted to have many of them.",
     [
      "Devidu a ses susésu ku submarinus, dipôs di géra Alemon ka ta kunfiadu ma es ten monti des."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible.",
     [
      "Lagu Onega tanbê sta ligadu a Volga, nton ben di Mar Cáspio através di Rúsia inda é pusível."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written",
     [
      "Prunúnsia é mutu fásil na Italianu ja ki maioria di palavras ta prunusiadu izatamenti sima es ta skrebedu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why?",
   "lines": [
    [
     "A",
     "Gudja di asu ta flutua riba di agu pamodi tenson superfisial.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "B",
     "Prunúnsia é mutu fásil na Italianu ja ki maioria di palavras ta prunusiadu izatamenti sima es ta skrebedu.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written"
    ],
    [
     "A",
     "Kel-li ta parse ser sensatu, pamodi Téra ka ta parse ma sa ta mexe, é ka si mé?",
     "This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ],
    [
     "B",
     "Lagu Onega tanbê sta ligadu a Volga, nton ben di Mar Cáspio através di Rúsia inda é pusível.",
     "Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible."
    ],
    [
     "A",
     "Purtantu, é provável ki notason foi krisentadu sinplismenti komu un rótulu.",
     "So, it is likely that the notation was added simply as a label."
    ],
    [
     "B",
     "Devidu a ses susésu ku submarinus, dipôs di géra Alemon ka ta kunfiadu ma es ten monti des.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ]
   ],
   "qs": [
    {
     "q": "Why does the steel needle float?",
     "a": [
      "Because of surface tension",
      "Surface tension"
     ]
    },
    {
     "q": "Why is Italian pronunciation relatively easy?",
     "a": [
      "Most words are pronounced exactly how they are written",
      "Words are pronounced as written"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 80 words) explaining why things are the way they are. Use pamodi before a reason and purtantu to introduce a result.",
   "sub": "Uses pamodi; uses purtantu; each sentence gives a reason or a result.",
   "use": [
    "pamodi",
    "purtantu"
   ],
   "model": [
    "Gudja di asu ta flutua riba di agu pamodi tenson superfisial. Prunúnsia é mutu fásil na Italianu ja ki maioria di palavras ta prunusiadu izatamenti sima es ta skrebedu. Lagu Onega tanbê sta ligadu a Volga, nton ben di Mar Cáspio através di Rúsia inda é pusível. Purtantu, é provável ki notason foi krisentadu sinplismenti komu un rótulu.",
    "The model gives two reasons (pamodi, ja ki) and two results (nton, purtantu) in four sentences."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal register: impersonal advice with debe and algen",
  "goal": "Give advice in formal style to anyone with debe, algen meste and passive subjects, and tell it from direct advice with bu.",
  "can": [
   "Say what must be done with debe, to the reader (bu debe) or impersonally.",
   "Address advice to anyone with kualker algen ki ... debe."
  ],
  "words": [
   [
    "debe",
    "must, should",
    "v"
   ],
   [
    "rizerva",
    "booking, reservation",
    "n"
   ],
   [
    "diretamenti",
    "directly",
    "adv"
   ],
   [
    "ratifikadu",
    "ratified",
    "adj"
   ],
   [
    "votason",
    "vote",
    "n"
   ],
   [
    "padron",
    "pattern",
    "n"
   ],
   [
    "sufisientimenti",
    "sufficiently",
    "adv"
   ],
   [
    "prufundu",
    "deep",
    "adj"
   ],
   [
    "formason",
    "training, formation",
    "n"
   ],
   [
    "prufisional",
    "professional",
    "adj"
   ],
   [
    "plania",
    "to plan",
    "v"
   ],
   [
    "kualker",
    "any, whichever",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Formal register: impersonal advice with debe",
   "summary": "Advise the reader directly: Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu. (In all cases, you must book by phone directly with the airline.)",
   "body": [
    "Advice in guides often speaks directly to the reader with **bu debe** (you must): **Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu** (in all cases, you must book by phone directly with the airline). This is the direct form; **bu** is “you”.",
    "The formal, impersonal alternative has a thing as the subject: **Votason debe inda ser ratifikadu pa KOI intéru** (the vote must still be ratified by the full IOC) and **Padron debe ser sufisientimenti prufundu** (the pattern should be deep enough).",
    "Advice to people in general uses **algen** (a person, one): **Pa konprende Tenplárius algen meste konprende kontestu ki leba a kriason di orden** (to understand the Templars one must understand the context that prompted the creation of the order), and **Kualker algen ki sa ta plania un vizita a un país ki pode ser konsideradu un zona di géra debe resebe formason prufisional** (anyone planning a visit to a country that could be considered a war zone should get professional training).",
    "So three levels of directness appear in the sentences: **bu debe** to the reader, **algen meste / kualker algen ... debe** to anyone, and a passive subject for rules and procedures. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Votason debe inda ser ratifikadu pa KOI intéru na se runion di Otubru na Kopenhaga.",
     "The vote must still be ratified by the full IOC at it's October meeting in Copenhagen."
    ],
    [
     "Padron debe ser sufisientimenti prufundu, 5 mm (1/5 polegadas) ô más, y matirial sufisientimenti moli na tenperaturas friu.",
     "The pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures."
    ],
    [
     "Kualker algen ki sa ta plania un vizita a un país ki pode ser konsideradu un zona di géra debe resebe formason prufisional.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "Pa konprende Tenplárius algen meste konprende kontestu ki leba a kriason di orden.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ],
    [
     "Bu operador di sirvisus di tilifóni lokal debe da más informason sobri ligason a es sirvisu.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: In all cases, you must book by phone directly with the airline.",
     [
      "Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The vote must still be ratified by the full IOC at it's October meeting in Copenhagen.",
     [
      "Votason debe inda ser ratifikadu pa KOI intéru na se runion di Otubru na Kopenhaga."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures.",
     [
      "Padron debe ser sufisientimenti prufundu, 5 mm (1/5 polegadas) ô más, y matirial sufisientimenti moli na tenperaturas friu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Anyone planning a visit to a country that could be considered a war zone should get professional training.",
     [
      "Kualker algen ki sa ta plania un vizita a un país ki pode ser konsideradu un zona di géra debe resebe formason prufisional."
     ]
    ],
    [
     "Say in Cape Verdean Creole: To understand the Templars one must understand the context that prompted the creation of the order.",
     [
      "Pa konprende Tenplárius algen meste konprende kontestu ki leba a kriason di orden."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Advice for travellers",
   "lines": [
    [
     "A",
     "Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Kualker algen ki sa ta plania un vizita a un país ki pode ser konsideradu un zona di géra debe resebe formason prufisional.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "A",
     "Bu operador di sirvisus di tilifóni lokal debe da más informason sobri ligason a es sirvisu.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ],
    [
     "B",
     "Votason debe inda ser ratifikadu pa KOI intéru na se runion di Otubru na Kopenhaga.",
     "The vote must still be ratified by the full IOC at it's October meeting in Copenhagen."
    ],
    [
     "A",
     "Pa konprende Tenplárius algen meste konprende kontestu ki leba a kriason di orden.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ],
    [
     "B",
     "Padron debe ser sufisientimenti prufundu, 5 mm (1/5 polegadas) ô más, y matirial sufisientimenti moli na tenperaturas friu.",
     "The pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures."
    ]
   ],
   "qs": [
    {
     "q": "How should you book, according to the dialogue?",
     "a": [
      "By phone directly with the airline",
      "Phone the airline directly"
     ]
    },
    {
     "q": "Who should get professional training?",
     "a": [
      "Anyone planning a visit to a country that could be considered a war zone",
      "Anyone visiting a war zone"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a travel guide and tell the reader directly that in every case they must book by phone with the airline.",
    "criteria": [
     "Addresses the reader directly with the word for you",
     "Uses the word for must"
    ],
    "model": [
     "Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu.",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "Na tudu kazu, bu debe faze rizerva pa tilifoni diretamenti ku konpanhia aériu.",
     "In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "You are writing general advice about anyone who plans to visit a country that could be considered a war zone, without addressing the reader directly.",
    "criteria": [
     "Speaks of anyone in general rather than the reader",
     "Uses the word for should or must"
    ],
    "model": [
     "Kualker algen ki sa ta plania un vizita a un país ki pode ser konsideradu un zona di géra debe resebe formason prufisional.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    "evidence": [
     "Kualker algen ki sa ta plania un vizita a un país ki pode ser konsideradu un zona di géra debe resebe formason prufisional.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: the impersonal passive in reports",
  "goal": "Read and write reports in the passive with the -du participle: konstruídu, identifikadu, é utilizadu, foi manipuladu.",
  "can": [
   "Use a -du participle for what was done: Karuajens konstruídu ...",
   "Use é or foi with the participle for present and past passives."
  ],
  "words": [
   [
    "konstruídu",
    "built",
    "adj"
   ],
   [
    "identifikadu",
    "identified",
    "adj"
   ],
   [
    "dadu",
    "given",
    "adj"
   ],
   [
    "utilizadu",
    "used",
    "adj"
   ],
   [
    "anunsiadu",
    "announced",
    "adj"
   ],
   [
    "kolokadu",
    "placed, set",
    "adj"
   ],
   [
    "manipuladu",
    "manipulated, rigged",
    "adj"
   ],
   [
    "pilotu",
    "pilot",
    "n"
   ],
   [
    "karuajens",
    "wagons",
    "n"
   ],
   [
    "pasajerus",
    "passengers",
    "n"
   ],
   [
    "imajens",
    "images",
    "n"
   ],
   [
    "vídius",
    "videos",
    "n"
   ]
  ],
  "grammar": {
   "title": "The impersonal passive: formal register",
   "summary": "The passive in a report: Karuajens konstruídu na Inglatera ben na inisiu di sékulu XVI. (Wagonways were built in England as early as the 16th Century.)",
   "body": [
    "Reports and instructions often leave out who acts. The simplest passive is the **-du** participle on its own: **Karuajens konstruídu na Inglatera ben na inisiu di sékulu XVI** (wagonways were built in England as early as the 16th century), **Kel pilotu identifikadu komu Líder di Skuadrilha Dilokrit Pattavee** (the pilot was identified as Squadron Leader Dilokrit Pattavee) and **Pasajerus dadu agu** (passengers were given water).",
    "For a present statement, **é** goes before the participle: **Konputadoris oji é utilizadu pa manipula imajens y vídius** (computers today are used to manipulate pictures and videos) and **Sfinge é kolokadu komu un panu di fundu y narador di un stória longu** (the Sphinx is set as the backdrop and the narrator of a long story).",
    "For a past event, **foi** goes before the participle: **Dôs fexu di lus foi manipuladu pa ponta pa séu duranti noti** (two beams of light have been rigged up to point skywards overnight). Another is **Kauza di morti anunsiadu komu kankru ...** (the cause of death was announced as ... cancer).",
    "Register: these agentless forms are the voice of news and instructions in the examples. They name nobody who acts, unlike the titled speakers of earlier units. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Karuajens konstruídu na Inglatera ben na inisiu di sékulu XVI.",
     "Wagonways were built in England as early as the 16th Century."
    ],
    [
     "Kel pilotu identifikadu komu Líder di Skuadrilha Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Pasajerus dadu agu timenti es staba ta speraba na 90(F)-grau di kalor.",
     "Passengers were given water as they waited in 90(F)-degree heat."
    ],
    [
     "Konputadoris oji é utilizadu pa manipula imajens y vídius.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "Kauza di morti anunsiadu komu kankru di duktu bilar intra-epátiku.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Dôs fexu di lus foi manipuladu pa ponta pa séu duranti noti.",
     "Two beams of light have been rigged up to point skywards overnight."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: Wagonways were built in England as early as the 16th Century.",
     [
      "Karuajens konstruídu na Inglatera ben na inisiu di sékulu XVI."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Kel pilotu identifikadu komu Líder di Skuadrilha Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Passengers were given water as they waited in 90(F)-degree heat.",
     [
      "Pasajerus dadu agu timenti es staba ta speraba na 90(F)-grau di kalor."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Computers today are used to manipulate pictures and videos.",
     [
      "Konputadoris oji é utilizadu pa manipula imajens y vídius."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Two beams of light have been rigged up to point skywards overnight.",
     [
      "Dôs fexu di lus foi manipuladu pa ponta pa séu duranti noti."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How is it done?",
   "lines": [
    [
     "A",
     "Konputadoris oji é utilizadu pa manipula imajens y vídius.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "B",
     "Karuajens konstruídu na Inglatera ben na inisiu di sékulu XVI.",
     "Wagonways were built in England as early as the 16th Century."
    ],
    [
     "A",
     "Pasajerus dadu agu timenti es staba ta speraba na 90(F)-grau di kalor.",
     "Passengers were given water as they waited in 90(F)-degree heat."
    ],
    [
     "B",
     "Kel pilotu identifikadu komu Líder di Skuadrilha Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "A",
     "Dôs fexu di lus foi manipuladu pa ponta pa séu duranti noti.",
     "Two beams of light have been rigged up to point skywards overnight."
    ],
    [
     "B",
     "Kauza di morti anunsiadu komu kankru di duktu bilar intra-epátiku.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ]
   ],
   "qs": [
    {
     "q": "What are computers used for today?",
     "a": [
      "To manipulate pictures and videos",
      "Manipulating pictures and videos"
     ]
    },
    {
     "q": "Who was identified as Squadron Leader Dilokrit Pattavee?",
     "a": [
      "The pilot",
      "The pilot of the plane"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 100 words) describing what was built, given, used or announced, in the passive voice of a report. Use konstruídu for something built and é utilizadu for something used.",
   "sub": "Uses konstruídu; uses utilizadu; no named doer in the sentences.",
   "use": [
    "konstruídu",
    "utilizadu"
   ],
   "model": [
    "Karuajens konstruídu na Inglatera ben na inisiu di sékulu XVI. Konputadoris oji é utilizadu pa manipula imajens y vídius. Pasajerus dadu agu timenti es staba ta speraba na 90(F)-grau di kalor. Kel pilotu identifikadu komu Líder di Skuadrilha Dilokrit Pattavee.",
    "The model keeps to passive frames (participle alone, é + participle) so no doer is named."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Perhaps, probably, certainly: talvês, provavelmenti, sertamenti",
  "goal": "Express degrees of probability with talvês, provavelmenti, é provável and sertamenti.",
  "can": [
   "Say “perhaps” with talvês or talves and “probably” with provavelmenti.",
   "Say “certainly” with sertamenti."
  ],
  "words": [
   [
    "talves",
    "perhaps (variant)",
    "adv"
   ],
   [
    "provavelmenti",
    "probably",
    "adv"
   ],
   [
    "provável",
    "likely",
    "adj"
   ],
   [
    "sertamenti",
    "certainly",
    "adv"
   ],
   [
    "atrativu",
    "attraction",
    "n"
   ],
   [
    "vizitantis",
    "visitors",
    "n"
   ],
   [
    "turismu",
    "tourism",
    "n"
   ],
   [
    "infravermelhu",
    "infrared",
    "adj"
   ],
   [
    "surtu",
    "outbreak",
    "n"
   ],
   [
    "variasons",
    "variations",
    "n"
   ],
   [
    "familiarizadu",
    "familiar",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability",
   "summary": "Say “perhaps”: Safáris é talvês maior atrativu turístiku di Áfrika y distaki pa monti vizitantis. (Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors.)",
   "body": [
    "**Talvês** (also spelt **talves**) means “perhaps”: **Safáris é talvês maior atrativu turístiku di Áfrika** (safaris are perhaps the greatest tourism draw in Africa) and **Talves tipu di turismu más kumun é kel ki maioria di pesoas ta asosia ku viajen** (perhaps the most common type of tourism is what most people associate with traveling).",
    "**Provavelmenti** is “probably”: **Au kontráriu di veíkulus más grandi, provavelmenti dja bu sta familiarizadu ku konduzi bu karu** (unlike larger vehicles, you are probably already familiar with driving your car) and **Kafé é un di kes produtus más kumersializadu na mundu, y provavelmenti bu pode atxa monti tipu** (coffee ... and you can probably find many types).",
    "The adjective **provável** gives “it is likely that”: **Purtantu, é provável ki notason foi krisentadu sinplismenti komu un rótulu**. The same adverb appears inside a reported statement: **Imajens infravermelhu ta mostra ma ... provavelmenti es é kavernas** (infrared images show that ... they are probably caves).",
    "The strongest word is **sertamenti** (certainly): **Kel-li ka sa ta parse ma ta faze sentidu pa mi; sertamenti ka foi justu** (that didn’t seem to make sense to me; it certainly wasn’t fair). The scale in these sentences runs talvês, provavelmenti / é provável, sertamenti. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Kel-li ka sa ta parse ma ta faze sentidu pa mi; sertamenti ka foi justu.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "Safáris é talvês maior atrativu turístiku di Áfrika y distaki pa monti vizitantis.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Imajens infravermelhu ta mostra ma variasons di tenperatura di noti y di dia ta indika ma provavelmenti es é kavernas.",
     "Infrared images show that the temperature variations from night and day show that they are likely caves."
    ],
    [
     "Talves tipu di turismu más kumun é kel ki maioria di pesoas ta asosia ku viajen: Turismu rikriativu.",
     "Perhaps the most common type of tourism is what most people associate with traveling: Recreation tourism."
    ],
    [
     "Au kontráriu di veíkulus más grandi, provavelmenti dja bu sta familiarizadu ku konduzi bu karu y bu konxe se limitasons.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Kafé é un di kes produtus más kumersializadu na mundu, y provavelmenti bu pode atxa monti tipu na bu rijion di orijen.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Kel-li ka sa ta parse ma ta faze sentidu pa mi; sertamenti ka foi justu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors.",
     [
      "Safáris é talvês maior atrativu turístiku di Áfrika y distaki pa monti vizitantis."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Infrared images show that the temperature variations from night and day show that they are likely caves.",
     [
      "Imajens infravermelhu ta mostra ma variasons di tenperatura di noti y di dia ta indika ma provavelmenti es é kavernas."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Perhaps the most common type of tourism is what most people associate with traveling: Recreation tourism.",
     [
      "Talves tipu di turismu más kumun é kel ki maioria di pesoas ta asosia ku viajen: Turismu rikriativu."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations.",
     [
      "Au kontráriu di veíkulus más grandi, provavelmenti dja bu sta familiarizadu ku konduzi bu karu y bu konxe se limitasons."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How sure are we?",
   "lines": [
    [
     "A",
     "Safáris é talvês maior atrativu turístiku di Áfrika y distaki pa monti vizitantis.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "B",
     "Au kontráriu di veíkulus más grandi, provavelmenti dja bu sta familiarizadu ku konduzi bu karu y bu konxe se limitasons.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "A",
     "Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "B",
     "Imajens infravermelhu ta mostra ma variasons di tenperatura di noti y di dia ta indika ma provavelmenti es é kavernas.",
     "Infrared images show that the temperature variations from night and day show that they are likely caves."
    ],
    [
     "A",
     "Kel-li ka sa ta parse ma ta faze sentidu pa mi; sertamenti ka foi justu.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "B",
     "Kafé é un di kes produtus más kumersializadu na mundu, y provavelmenti bu pode atxa monti tipu na bu rijion di orijen.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ]
   ],
   "qs": [
    {
     "q": "What is perhaps the greatest tourism draw in Africa?",
     "a": [
      "Safaris",
      "The safari"
     ]
    },
    {
     "q": "What do the infrared images show?",
     "a": [
      "That they are probably caves",
      "Probably caves"
     ]
    }
   ]
  },
  "text": {
   "title": "Perhaps and probably: tourism and an outbreak",
   "kind": "Article",
   "paras": [
    [
     "Safáris é talvês maior atrativu turístiku di Áfrika y distaki pa monti vizitantis. Talves tipu di turismu más kumun é kel ki maioria di pesoas ta asosia ku viajen: Turismu rikriativu.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors. Perhaps the most common type of tourism is what most people associate with traveling: Recreation tourism."
    ],
    [
     "Danielle Lantagne, un peritu di ONU pa kel duénsa, fla ma kel surtu foi provavelmenti kauzadu pa forsas di manutenson di pas. Imajens infravermelhu ta mostra ma variasons di tenperatura di noti y di dia ta indika ma provavelmenti es é kavernas.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers. Infrared images show that the temperature variations from night and day show that they are likely caves."
    ],
    [
     "Au kontráriu di veíkulus más grandi, provavelmenti dja bu sta familiarizadu ku konduzi bu karu y bu konxe se limitasons. Kafé é un di kes produtus más kumersializadu na mundu, y provavelmenti bu pode atxa monti tipu na bu rijion di orijen.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations. Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ]
   ],
   "qs": [
    {
     "q": "Who said the outbreak was probably caused by peacekeepers?",
     "a": [
      "Danielle Lantagne, a UN expert on the disease",
      "Danielle Lantagne"
     ]
    },
    {
     "q": "What can you probably find in your home region?",
     "a": [
      "Many types of coffee",
      "Many types of coffee, one of the world’s most traded commodities"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Describing numbers and trends: bes, pur sentu, peloménus",
  "goal": "Describe figures, proportions and changes with bes, pur sentu, peloménus, serka di and di akordu ku.",
  "can": [
   "Say how many times bigger with bes and give percentages with pur sentu.",
   "Give approximate figures and sources with serka di, peloménus and di akordu ku."
  ],
  "words": [
   [
    "bes",
    "times, occasions",
    "n"
   ],
   [
    "pur sentu",
    "percent",
    "phrase"
   ],
   [
    "peloménus",
    "at least",
    "adv"
   ],
   [
    "serka di",
    "about, approximately",
    "phrase"
   ],
   [
    "stima",
    "to estimate",
    "v"
   ],
   [
    "akordu",
    "agreement",
    "n"
   ],
   [
    "ajénsia",
    "agency",
    "n"
   ],
   [
    "dimenson",
    "size, dimension",
    "n"
   ],
   [
    "ekonómiku",
    "economic",
    "adj"
   ],
   [
    "manifestantis",
    "protestors",
    "n"
   ],
   [
    "númeru",
    "number",
    "n"
   ],
   [
    "mortus",
    "dead (people)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing numbers, percentages and trends",
   "summary": "Say how many times bigger: Desdi nton, dimenson ekonómiku di Xina kria 90 bes. (Since then, China's economic size has grown by 90 times.)",
   "body": [
    "A multiple is a number plus **bes**: **Desdi nton, dimenson ekonómiku di Xina kria 90 bes** (since then China’s economic size has grown by 90 times).",
    "A proportion uses **pur sentu**: **Nu entantu, oitenta pur sentu di nos bens foi sujeitu a inpostus através di tarifas** (yet eighty percent of our goods were taxed through tariffs). For a lower bound use **peloménus**: **Númeru di mortus é di peloménus 15** (the death toll is at least 15).",
    "For approximate figures use **serka di**: **Na altura, serka di 100 rizidentis foi evakuadu di ária** (at the time, nearly 100 residents were evacuated from the area). An estimate by a named source uses **stima**: **Na Berlin, pulísia stima 6.500 manifestantis** (in Berlin, police estimated 6,500 protestors).",
    "To name a source, **di akordu ku**: **Di akordu ku ajénsia nukliar di Japôn, sésiu radiuativu y iodu identifikadu na sentral** (according to Japan’s nuclear agency, radioactive caesium and iodine has been identified at the plant). Together these report data precisely. (Authored explanation; awaiting native-speaker review.)"
   ],
   "ex": [
    [
     "Desdi nton, dimenson ekonómiku di Xina kria 90 bes.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Nu entantu, oitenta pur sentu di nos bens foi sujeitu a inpostus através di tarifas na paízis di Amérika sentral. Nu ta toma konta bo.",
     "Yet eighty percent of our goods were taxed through tariffs in Central American countries. we treat you."
    ],
    [
     "Na Berlin, pulísia stima 6.500 manifestantis.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "Númeru di mortus é di peloménus 15, un númeru ki ta speradu ma ta ben omenta.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Na altura, serka di 100 rizidentis foi evakuadu di ária.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "Di akordu ku ajénsia nukliar di Japôn, sésiu radiuativu y iodu identifikadu na sentral.",
     "According to Japan's nuclear agency, radioactive caesium and iodine has been identified at the plant."
    ]
   ],
   "drills": [
    [
     "Say in Cape Verdean Creole: Since then, China's economic size has grown by 90 times.",
     [
      "Desdi nton, dimenson ekonómiku di Xina kria 90 bes."
     ]
    ],
    [
     "Say in Cape Verdean Creole: Yet eighty percent of our goods were taxed through tariffs in Central American countries. we treat you.",
     [
      "Nu entantu, oitenta pur sentu di nos bens foi sujeitu a inpostus através di tarifas na paízis di Amérika sentral. Nu ta toma konta bo."
     ]
    ],
    [
     "Say in Cape Verdean Creole: In Berlin, police estimated 6,500 protestors.",
     [
      "Na Berlin, pulísia stima 6.500 manifestantis."
     ]
    ],
    [
     "Say in Cape Verdean Creole: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Númeru di mortus é di peloménus 15, un númeru ki ta speradu ma ta ben omenta."
     ]
    ],
    [
     "Say in Cape Verdean Creole: According to Japan's nuclear agency, radioactive caesium and iodine has been identified at the plant.",
     [
      "Di akordu ku ajénsia nukliar di Japôn, sésiu radiuativu y iodu identifikadu na sentral."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What do the figures say?",
   "lines": [
    [
     "A",
     "Desdi nton, dimenson ekonómiku di Xina kria 90 bes.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "Na Berlin, pulísia stima 6.500 manifestantis.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "A",
     "Nu entantu, oitenta pur sentu di nos bens foi sujeitu a inpostus através di tarifas na paízis di Amérika sentral. Nu ta toma konta bo.",
     "Yet eighty percent of our goods were taxed through tariffs in Central American countries. we treat you."
    ],
    [
     "B",
     "Númeru di mortus é di peloménus 15, un númeru ki ta speradu ma ta ben omenta.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "Na altura, serka di 100 rizidentis foi evakuadu di ária.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "B",
     "Di akordu ku ajénsia nukliar di Japôn, sésiu radiuativu y iodu identifikadu na sentral.",
     "According to Japan's nuclear agency, radioactive caesium and iodine has been identified at the plant."
    ]
   ],
   "qs": [
    {
     "q": "How much has China’s economic size grown since then?",
     "a": [
      "By 90 times",
      "90 times bigger"
     ]
    },
    {
     "q": "How many protestors did police estimate in Berlin?",
     "a": [
      "6,500",
      "About 6,500"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences (about 100 words) reporting figures: a multiple, a percentage, an approximate number and its source. Use bes, pur sentu and peloménus.",
   "sub": "Uses bes, pur sentu and peloménus; names a source.",
   "use": [
    "bes",
    "pur sentu",
    "peloménus"
   ],
   "model": [
    "Desdi nton, dimenson ekonómiku di Xina kria 90 bes. Na Berlin, pulísia stima 6.500 manifestantis. Nu entantu, oitenta pur sentu di nos bens foi sujeitu a inpostus através di tarifas na paízis di Amérika sentral. Nu ta toma konta bo. Númeru di mortus é di peloménus 15, un númeru ki ta speradu ma ta ben omenta.",
    "The model gives a multiple, an estimate with its source, a share and a lower bound."
   ]
  }
 }
]);
