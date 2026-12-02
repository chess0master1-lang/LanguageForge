import { advBlock } from './_adv.js';

// Papiamento B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PAP = advBlock('pap', 32, [
 {
  "level": "B1",
  "title": "Polis a bisa ku…: reporting what people say",
  "goal": "Report what someone said, announced, believes or expects using a verb of speech or thought followed by ku, and attribute a statement to its source.",
  "can": [
   "Report a statement with a bisa ku, a anunsiá ku and ta reportá ku",
   "Report a belief or expectation with ta kere ku, ta pensa ku and ta ferwagt",
   "Attribute a quote to its source with el a bisa, ofisialnan a bisa and a bisa den un komunikado"
  ],
  "words": [
   [
    "bisa",
    "to say, to tell",
    "v"
   ],
   [
    "anunsiá",
    "to announce",
    "v"
   ],
   [
    "kere",
    "to believe",
    "v"
   ],
   [
    "pensa",
    "to think",
    "v"
   ],
   [
    "sospechá",
    "to suspect",
    "v"
   ],
   [
    "ferwagt",
    "to expect",
    "v"
   ],
   [
    "investigá",
    "to investigate",
    "v"
   ],
   [
    "reportá",
    "to report",
    "v"
   ],
   [
    "komunikado",
    "statement, press release",
    "n"
   ],
   [
    "insidente",
    "incident",
    "n"
   ],
   [
    "rapòrt",
    "report",
    "n"
   ],
   [
    "ofisial",
    "official (person)",
    "n"
   ],
   [
    "kaso",
    "case",
    "n"
   ],
   [
    "herida",
    "injury, wound",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting what people say and think",
   "summary": "A verb of saying or thinking plus ku introduces what was said: Polis a bisa ku nan ta sospechá un militante (Police said that they suspect a militant).",
   "body": [
    "To report what someone said, Papiamento puts the speaker first, then the verb of saying in the past (**a bisa**), then **ku** and the reported statement as a full clause: **Polis a bisa ku nan ta sospechá un supuesto militante di Daesh (ISIL) di responsabilidat pa e atake** (Police said that they suspect an alleged Daesh militant of responsibility for the attack). The clause after **ku** keeps its own tense marker: present **ta** here, future **lo** in **Marina merikano tambe a bisa ku nan lo investigá e insidente** (The US Navy also said they would investigate the incident), and past **a** in **Medionan lokal ta reportá ku un vehíkulo di brantwer di aeropuerto a bòltu** (Local media report that an airport fire vehicle rolled over).",
    "Other reporting verbs follow the same pattern: **anunsiá ku** (announce that) in **Albert Muchanga a anunsiá ku Benin lo djòin** (Albert Muchanga announced that Benin would join), **indiká ku** (indicate that) in **Hsieh a indiká durante e elekshon ku Ma lo por hui for di e pais** (Hsieh indicated during the election that Ma might flee the country), and **deklará ku** (declare that). Notice that an adverbial such as **durante e elekshon** may sit between the verb and **ku**. The source can also be left out entirely: **A anunsiá ku e kousa di morto tabata kanser** (It was announced that the cause of death was cancer) has no subject before **a anunsiá**.",
    "Thoughts and beliefs are reported in exactly the same way with **kere ku** (believe that), **pensa ku** (think that) and **sa ku** (know that): **Hopi paleontólogo di awendia ta kere ku un grupo di dinosouro a sobrebibí** (Many paleontologists today believe that one group of dinosaurs survived); **Tin sientífiko ku ta pensa ku Triceratops tabata kome ‘cycad’** (Some scientists think that Triceratops ate cycads); **nan sa sí ku e ta un miembro di e grupo étniko Uighur** (they do know that he is a member of the Uighur ethnic group). Expectation uses **ferwagt**, either with **ku** and a clause, **un sifra ku nan ta ferwagt ku lo subi** (a figure which they expect will rise), or with **di** and a verb, **Mi ta ferwagt di regresá na tur mi obligashonnan djaluna** (I expect to return to all my duties on Monday).",
    "When you quote someone word for word, the attribution comes after the quote, with the speaker and **a bisa** at the end: **El a traha un bèl di porta ku tin WiFi, el a bisa** (He built a WiFi door bell, he said); **A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa** (A formal anniversary event was scheduled for a later date, officials said). The channel of the statement is added with **den**: **Arias a bisa den un komunikado** (Arias said in a statement). To continue a quotation use **El a sigui bisa** (He went on to say), and to add a remark use **el a nota** (he noted).",
    "Reported speech can also be contradicted or compared with earlier reports: **Esaki ta kontradesí e rapòrtnan mas promé ku tabata bisa ku e kanselashon di e segunda buèlta lo tabata kontra e konstitushon** (This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution). Here **tabata bisa ku** reports what the reports used to say, and the reported clause keeps **lo tabata** for what would have been the case."
   ],
   "ex": [
    [
     "Polis a bisa ku nan ta sospechá un supuesto militante di Daesh (ISIL) di responsabilidat pa e atake.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "Marina merikano tambe a bisa ku nan lo investigá e insidente.",
     "The US Navy also said they would investigate the incident."
    ],
    [
     "Hopi paleontólogo di awendia ta kere ku un grupo di dinosouro a sobrebibí i ta bibu awe. Nos ta yama nan para.",
     "Many paleontologists today believe that one group of dinosaurs survived and is alive today. We call them birds."
    ],
    [
     "E komisario di komersio i industria di AU Albert Muchanga a anunsiá ku Benin lo djòin.",
     "AU trade and industry commissioner Albert Muchanga announced that Benin would join."
    ],
    [
     "El a traha un bèl di porta ku tin WiFi, el a bisa.",
     "He built a WiFi door bell, he said."
    ],
    [
     "“Mi ta ferwagt di regresá na tur mi obligashonnan djaluna”, Arias a bisa den un komunikado.",
     "\"I expect to return to all my duties on Monday,\" Arias said in a statement."
    ]
   ],
   "drills": [
    [
     "Say in Papiamento: Scientists said the explosion caused by the collision was massive.",
     [
      "Sientífikonan a bisa ku e eksploshon kausá pa e dalmentu tabata hopi grandi."
     ]
    ],
    [
     "Say in Papiamento: The US Navy also said they would investigate the incident.",
     [
      "Marina merikano tambe a bisa ku nan lo investigá e insidente."
     ]
    ],
    [
     "Say in Papiamento: Police said that the body appeared to have been there for about a day.",
     [
      "Polis a bisa ku ta parse ku e kurpa tabata ei pa mas o ménos un dia."
     ]
    ],
    [
     "Report what Arias said in a statement: that he expects to return on Monday.",
     [
      "Arias a bisa den un komunikado ku e ta ferwagt di regresá djaluna."
     ]
    ],
    [
     "Say in Papiamento: A formal event was scheduled for a later date, officials said.",
     [
      "A planea un evento formal pa un fecha mas lat, ofisialnan a bisa."
     ]
    ],
    [
     "Say in Papiamento: He said that the Solar System moves around the Sun.",
     [
      "El a bisa ku e Sistema Solar ta move rònt di Solo."
     ]
    ]
   ],
   "mistake": [
    "Polis a bisa nan ta sospechá un militante.",
    "Polis a bisa ku nan ta sospechá un militante.",
    "In every attested reported statement the clause after the verb of saying is introduced by ku; leaving it out is not how the sentences are built."
   ]
  },
  "dialogue": {
   "title": "Kiko polis a bisa?",
   "lines": [
    [
     "A",
     "Bo a lesa e notisia tokante e aksidente?",
     "Did you read the news about the accident?"
    ],
    [
     "B",
     "Si. Polis a bisa ku e shofùr a haña herida serio na kabes.",
     "Yes. Police said that the driver sustained serious injuries to the head."
    ],
    [
     "A",
     "I e otro hende den e outo?",
     "And the other people in the car?"
    ],
    [
     "B",
     "Ofisialnan a bisa ku niun no a haña herida.",
     "Officials said that none of them were hurt."
    ],
    [
     "A",
     "Kiko a pasa? Nan sa kiko tabata e kousa?",
     "What happened? Do they know what the cause was?"
    ],
    [
     "B",
     "Ainda no. Polis a bisa ku nan lo investigá e insidente.",
     "Not yet. Police said they will investigate the incident."
    ],
    [
     "A",
     "Mi ta spera ku tur kos ta bon.",
     "I hope that everything is fine."
    ],
    [
     "B",
     "Mi tambe. Medionan lokal ta reportá ku e shofùr ta den hospital.",
     "Me too. Local media report that the driver is in hospital."
    ]
   ],
   "qs": [
    {
     "q": "Who was seriously injured, according to the police?",
     "a": [
      "The driver",
      "The driver of the car"
     ]
    },
    {
     "q": "What did officials say about the other people in the car?",
     "a": [
      "None of them were hurt",
      "Nobody else was hurt"
     ]
    },
    {
     "q": "What do the police say they will do?",
     "a": [
      "Investigate the incident",
      "They will investigate"
     ]
    }
   ]
  },
  "text": {
   "title": "Notisia di awe",
   "kind": "Article",
   "paras": [
    [
     "Un temblor moderá a sakudí parti wèst di Montana djaluna 10:08 p.m. E ofisina di maneho di emergensia a bisa ku no tabatin daño raportá.",
     "A moderate earthquake shook western Montana at 10:08 p.m. on Monday. The emergency management office said that there was no damage reported."
    ],
    [
     "Ounke tabatin tres hende den e kas ora e outo a dal aden, niun no a haña herida. Sinembargo e shofùr si a haña herida serio na kabes. Polis a bisa ku nan lo investigá e insidente.",
     "Although three people were inside the house when the car crashed into it, none of them were hurt. However, the driver did sustain serious injuries to the head. Police said they would investigate the incident."
    ],
    [
     "Aerosmith a kanselá e sobrá konsiertonan di nan gira. E banda di rock lo tabatin un gira di Estádos Unídos i Canada te 16 di sèptèmber. A planea un evento formal pa un fecha mas lat, ofisialnan a bisa.",
     "Aerosmith have cancelled the remaining concerts of their tour. The rock band was due to tour the United States and Canada until September 16. A formal event was scheduled for a later date, officials said."
    ]
   ],
   "qs": [
    {
     "q": "What did the emergency management office say about damage from the earthquake?",
     "a": [
      "No damage was reported",
      "There was no reported damage"
     ]
    },
    {
     "q": "Who was hurt when the car hit the house?",
     "a": [
      "Only the driver",
      "The driver"
     ]
    },
    {
     "q": "Until when was the rock band due to tour?",
     "a": [
      "September 16",
      "16 September"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ora, promé ku, despues di: time clauses",
  "goal": "Place events in time relative to each other using when, before, after, while, until and since.",
  "can": [
   "Say when something happened with ora and a clause",
   "Say what came before or after with promé ku, despues di and despues ku",
   "Mark duration and limits with miéntras ku, te, durante and for di"
  ],
  "words": [
   [
    "ora",
    "when (conjunction)",
    "conj"
   ],
   [
    "promé ku",
    "before",
    "conj"
   ],
   [
    "despues di",
    "after",
    "prep"
   ],
   [
    "miéntras ku",
    "while",
    "conj"
   ],
   [
    "te",
    "until",
    "prep"
   ],
   [
    "durante",
    "during",
    "prep"
   ],
   [
    "for di",
    "since, from",
    "prep"
   ],
   [
    "kaba",
    "already",
    "adv"
   ],
   [
    "ainda",
    "still, yet",
    "adv"
   ],
   [
    "pronto",
    "soon",
    "adv"
   ],
   [
    "trempan",
    "early",
    "adv"
   ],
   [
    "awendia",
    "nowadays, today",
    "adv"
   ],
   [
    "temporada",
    "period, season",
    "n"
   ],
   [
    "siglo",
    "century",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses: when, while, before and after",
   "summary": "Ora introduces a time clause: E pòtlot tabata un bon amigu di hopi hende ora el a sali (The pencil was a good friend to many people when it came out).",
   "body": [
    "**Ora** (when) opens a clause that fixes the time of the main event. For a past event the clause takes **a**: **E pòtlot tabata un bon amigu di hopi hende ora el a sali** (The pencil was a good friend to many people when it came out); **Ora e kolonialistanan a mira e aktividat aki, nan tambe a pidi pa refuerso** (When the colonists saw this activity, they too called for reinforcements). For a general or future time the verb after **ora** has no marker at all: **nan ta bira “tornado”, ora nan mishi ku tera** (they become tornadoes when they touch the ground); **ora produkshon di energia nuklear bira ekonómikamente faktibel** (when nuclear power generation becomes economically viable). The **ora** clause may come first or last.",
    "**Promé ku** (before) works both with a clause and with a noun phrase. With a clause: **Promé ku the Simpsons Simon a traha na vários show** (Before The Simpsons, Simon had worked on several shows); **promé ku a anunsiá e posponementu** (before the postponement was announced). With a measured gap in front of it: **Mas o ménos dies minüt promé ku e mester a baha** (About ten minutes before it was due to land); **kuater luna promé ku luna di inisio** (four months before the start month).",
    "**Despues di** (after) is followed by a noun phrase: **Inglatera a eksperensiá un temporada largu di pas despues di e rekonkista di e Danelaw** (England experienced a long period of peace after the reconquest of the Danelaw); **Poko despues di e komienso di hostilidat** (Soon after the outbreak of hostilities). It can also take **a** plus a verb: **despues di a biba den eksterior** (after living abroad). Before a full clause the form is **despues ku**: **lo kambia despues ku ASUS a haña e premio** (will change after ASUS received the award). On its own, **despues** is an adverb meaning then or afterwards: **i despues eksplorá e tema** (and then explore the theme).",
    "**Miéntras ku** (while) sets two things side by side in time: **A duna e pasaheronan awa miéntras ku nan tabata warda** (Passengers were given water while they waited); **miéntras ku anochi bo ta regresá i drumi riba e barku** (while at night you return and sleep on the ship). **Te** (until) marks the end point, usually with a date or year: **El a djòin nan na 1945 i a keda te 1958** (He joined them in 1945 and stayed until 1958); **te 16 di sèptèmber** (until September 16); with **na** before a month, **no a tuma lugá te na mart 2017** (did not take place until March 2017).",
    "**Durante** (during) and **for di** (since, from) frame a span: **Hsieh a indiká durante e elekshon** (Hsieh indicated during the election); **Durante su diskurso di 2 ora** (During his two-hour speech); **For di e tempu ei, China su tamaño ekonómiko a krese 90 bia** (Since then, China's economic size has grown 90 times); **For di binimentu pa e kapital katalan, Vidal a hunga 49 partido** (Since moving to the Catalan capital, Vidal had played 49 games). **Kaba** (already) comes at the end of the phrase it qualifies: **ya pa míles i míles di aña kaba** (for thousands and thousands of years already); **abo probablemente ta kustumá kaba ku kore bo outo** (you are probably already used to driving your car)."
   ],
   "ex": [
    [
     "E pòtlot tabata un bon amigu di hopi hende ora el a sali, pues.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Promé ku the Simpsons Simon a traha na vários show den diferente funshon.",
     "Before The Simpsons, Simon had worked on several shows in various positions."
    ],
    [
     "Inglatera a eksperensiá un temporada largu di pas despues di e rekonkista di e Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "A duna e pasaheronan awa miéntras ku nan tabata warda den un kalor di 90 grado (F).",
     "Passengers were given water while they waited in 90-degree (F) heat."
    ],
    [
     "El a djòin nan na 1945 i a keda te 1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "For di e tempu ei, China su tamaño ekonómiko a krese 90 bia.",
     "Since then, China's economic size has grown 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Papiamento: He joined them in 1945 and stayed until 1958.",
     [
      "El a djòin nan na 1945 i a keda te 1958."
     ]
    ],
    [
     "Say in Papiamento: Before The Simpsons, Simon had worked on several shows in various positions.",
     [
      "Promé ku the Simpsons Simon a traha na vários show den diferente funshon."
     ]
    ],
    [
     "Say in Papiamento: Passengers were given water while they waited in 90-degree (F) heat.",
     [
      "A duna e pasaheronan awa miéntras ku nan tabata warda den un kalor di 90 grado (F)."
     ]
    ],
    [
     "Say in Papiamento: England experienced a long period of peace after the reconquest of the Danelaw.",
     [
      "Inglatera a eksperensiá un temporada largu di pas despues di e rekonkista di e Danelaw."
     ]
    ],
    [
     "Say in Papiamento: Thus, the pencil was a good friend to many people when it came out.",
     [
      "E pòtlot tabata un bon amigu di hopi hende ora el a sali, pues."
     ]
    ],
    [
     "Say in Papiamento: Since then, China's economic size has grown 90 times.",
     [
      "For di e tempu ei, China su tamaño ekonómiko a krese 90 bia."
     ]
    ]
   ],
   "mistake": [
    "Despues e guera, nan a bai kas.",
    "Despues di e guera, nan a bai kas.",
    "Before a noun, after is despues di, as in despues di e rekonkista di e Danelaw; bare despues is only an adverb meaning then, as in i despues eksplorá e tema."
   ]
  },
  "dialogue": {
   "title": "Ora bo yega",
   "lines": [
    [
     "A",
     "Ora bo yega Kòrsou, yama mi.",
     "When you arrive in Curaçao, call me."
    ],
    [
     "B",
     "Sigur. Mi ta yega djaluna, promé ku e konsierto.",
     "Sure. I arrive on Monday, before the concert."
    ],
    [
     "A",
     "I despues di e konsierto, kiko bo ke hasi?",
     "And after the concert, what do you want to do?"
    ],
    [
     "B",
     "Mi ke keiru den e pueblo, miéntras ku tin tempu.",
     "I want to stroll around the village, while there is time."
    ],
    [
     "A",
     "Bo ta keda te djabièrnè?",
     "Are you staying until Friday?"
    ],
    [
     "B",
     "No, mi mester bai bèk trempan, djaweps mainta.",
     "No, I have to go back early, Thursday morning."
    ],
    [
     "A",
     "Ora bo ta na Kòrsou, nos por kome huntu.",
     "When you are in Curaçao, we can eat together."
    ],
    [
     "B",
     "Bon idea. Te djaluna!",
     "Good idea. Until Monday!"
    ]
   ],
   "qs": [
    {
     "q": "When does B arrive, relative to the concert?",
     "a": [
      "Before the concert, on Monday",
      "On Monday, before the concert"
     ]
    },
    {
     "q": "What does B want to do after the concert?",
     "a": [
      "Stroll around the village",
      "Walk around the village"
     ]
    },
    {
     "q": "Until when is B staying?",
     "a": [
      "Until Thursday morning",
      "Thursday morning, not Friday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words about a trip you took. Say when you arrived, what you did before and after the main event, and until when you stayed. Use ora, promé ku, despues di and te to order the events.",
   "sub": "A good answer sequences at least four events with time clauses, uses a for completed past events, places ora and promé ku before a clause and despues di before a noun phrase, and names a clear end point with te.",
   "use": [
    "ora",
    "promé ku",
    "despues di"
   ],
   "model": [
    "Aña pasá mi a bai Kòrsou pa un konsierto. Mi a yega djaluna trempan, promé ku e konsierto. Ora mi a yega, mi amigu a yama mi i nos a kome huntu. Despues di e konsierto nos a keiru mei ora den e pueblo. Mi a keda te djabièrnè i despues mi a bai bèk kas.",
    "Five past events in order, each clause marked with a, with ora and promé ku before clauses, despues di before a noun phrase and te marking the end of the stay."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Pa motibu di, dor di, pues: cause and effect",
  "goal": "Link causes and consequences within and across sentences, naming a reason with pa motibu di or dor di and drawing a conclusion with pues, ke men or esaki ta nifiká ku.",
  "can": [
   "Give a reason with pa motibu di, pa motibu ku, dor di and debí na",
   "Add a cause after the effect with komo ku and komo resultado di",
   "Draw the consequence in a new sentence with pues, ke men and esaki ta nifiká ku"
  ],
  "words": [
   [
    "pa motibu di",
    "because of",
    "prep"
   ],
   [
    "pa motibu ku",
    "because, for the reason that",
    "conj"
   ],
   [
    "dor di",
    "because of, through",
    "prep"
   ],
   [
    "debí na",
    "due to",
    "prep"
   ],
   [
    "komo ku",
    "since, as (giving a reason)",
    "conj"
   ],
   [
    "pues",
    "so, therefore",
    "conj"
   ],
   [
    "ke men",
    "which means, that is to say",
    "phrase"
   ],
   [
    "nifiká",
    "to mean, to signify",
    "v"
   ],
   [
    "komo resultado di",
    "as a result of",
    "prep"
   ],
   [
    "kousa",
    "cause",
    "n"
   ],
   [
    "kousá",
    "to cause",
    "v"
   ],
   [
    "motibu",
    "reason, motive",
    "n"
   ],
   [
    "konsekuensha",
    "consequence",
    "n"
   ],
   [
    "resultado",
    "result",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Pa motibu di names the cause of what precedes it: Piská ta muri hopi bia dor di e konsentrashon haltu di materia tóksiko den awa (Fish often die because of the high concentration of toxic matter in the water).",
   "body": [
    "The most frequent way to name a cause is **pa motibu di** plus a noun phrase, placed after the effect: **E angua di stal ta drif riba e awa pa motibu di e tenshon di e superfisie** (The steel needle floats on the water because of the surface tension); **Strea ta duna lus i kalor pa motibu di e energia trahá** (Stars give off light and heat because of the energy made). When the cause is a full clause with its own subject and verb, **di** becomes **ku**: **Tin hopi playa, pa motibu ku Auckland ta partí den dos haf** (There are many beaches, because Auckland is split into two harbours).",
    "**Dor di** also means because of and is likewise followed by a noun phrase: **Piská ta muri hopi bia dor di e konsentrashon haltu di materia tóksiko den awa** (Fish often die because of the high concentration of toxic matter in the water). It can stand at the front of the sentence, before the effect: **Dor di nan éksito ku supmarinonan, despues di guera e alemannan no tabata wòrdu konfia** (Because of their success with submarines, after the war the Germans were not trusted). It also takes a bare verb: **kansansio dor di purba landa bèk kontra e koriente** (fatigue from trying to swim back against the current). **Debí na** is a more formal equivalent: **e mundu a kambia hopi debí na e avansenan sientífiko** (the world has changed a lot due to scientific advances).",
    "A reason can be attached after the effect as a clause with **komo ku** (since, as): **Esaki ta birando un problema mas chikitu komo ku produktornan di lèns ta logrando un standart mas haltu** (This is becoming less of a problem as lens manufacturers are achieving a higher standard); **a keda enkarselá komo ku a sentensiá nan kulpabel di soborno** (were imprisoned as they were found guilty of bribery). The result itself can be named with **komo resultado di**: **Mayoria di morto ta sosedé komo resultado di kansansio** (Most deaths happen as a result of fatigue).",
    "To move from cause to consequence, **pues** (so, therefore) joins two clauses or opens a new sentence: **No tabatin mondi grandi na e pais di Canaan, pues palu tabata ekstremadamente karu** (There were no large forests in the land of Canaan, so wood was extremely expensive); **Lago Onega tambe ta konektá ku Volga, pues biniendo for di Laman di Kaspia pasa den Rusia ainda ta posibel** (Lake Onega is also connected to the Volga, so coming from the Caspian Sea through Russia is still possible); sentence-initial in **Pues, probablemente a pone e nota simplemente komo un etikèt** (So, the note was probably added simply as a label). A formal sentence opener is **Pa e motibu akí** (For this reason).",
    "To spell out what a fact implies, use **ke men** (which means) after a comma, or a new sentence with **Esaki ta nifiká ku** (This means that): **Mossasaurus tabata e bestia di mas feros di su tempu, ke men e no tabatin miedu di nada** (Mosasaurus was the fiercest beast of its time, which means it feared nothing); **Esaki ta nifiká ku bo por bishitá e siudat históriko pa dos dia kompleto** (This means that you can visit the historic city for two full days). Negated, **no ke men ku** denies an implication: **e redukshon di e nivel di menasa no ke men ku henter e menasa a bai** (the reduction of the threat level does not mean the whole threat has gone)."
   ],
   "ex": [
    [
     "E angua di stal ta drif riba e awa pa motibu di e tenshon di e superfisie.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Tin hopi playa, pa motibu ku Auckland ta partí den dos haf. Esunnan mas popular ta den tres área.",
     "There are many beaches, because Auckland is split into two harbours. The most popular ones are in three areas."
    ],
    [
     "Piská ta muri hopi bia dor di e konsentrashon haltu di materia tóksiko den awa.",
     "Fish often die because of the high concentration of toxic matter in the water."
    ],
    [
     "No tabatin mondi grandi na e pais di Canaan, pues palu tabata ekstremadamente karu.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Mayoria di morto ta sosedé komo resultado di kansansio dor di purba landa bèk kontra e koriente, ku por ta imposibel.",
     "Most deaths happen as a result of fatigue from trying to swim back against the current, which may be impossible."
    ],
    [
     "Esaki ta nifiká ku bo por bishitá e siudat históriko pa dos dia kompleto miéntras ku anochi bo ta regresá i drumi riba e barku.",
     "This means that you can visit the historic city for two full days while at night you return and sleep on the ship."
    ]
   ],
   "drills": [
    [
     "Say in Papiamento: Fish often die because of the high concentration of toxic matter in the water.",
     [
      "Piská ta muri hopi bia dor di e konsentrashon haltu di materia tóksiko den awa."
     ]
    ],
    [
     "Say in Papiamento: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "No tabatin mondi grandi na e pais di Canaan, pues palu tabata ekstremadamente karu."
     ]
    ],
    [
     "Say in Papiamento: The steel needle floats on the water because of the surface tension.",
     [
      "E angua di stal ta drif riba e awa pa motibu di e tenshon di e superfisie."
     ]
    ],
    [
     "Say in Papiamento: This means that you can visit the historic city for two full days while at night you return and sleep on the ship.",
     [
      "Esaki ta nifiká ku bo por bishitá e siudat históriko pa dos dia kompleto miéntras ku anochi bo ta regresá i drumi riba e barku."
     ]
    ],
    [
     "Say in Papiamento: There are many beaches, because Auckland is split into two harbours. The most popular ones are in three areas.",
     [
      "Tin hopi playa, pa motibu ku Auckland ta partí den dos haf. Esunnan mas popular ta den tres área."
     ]
    ],
    [
     "Say in Papiamento: Most deaths happen as a result of fatigue from trying to swim back against the current, which may be impossible.",
     [
      "Mayoria di morto ta sosedé komo resultado di kansansio dor di purba landa bèk kontra e koriente, ku por ta imposibel."
     ]
    ]
   ],
   "mistake": [
    "Piská ta muri pa motibu e konsentrashon haltu.",
    "Piská ta muri pa motibu di e konsentrashon haltu.",
    "Before a noun phrase the connector is pa motibu di; pa motibu ku appears only before a full clause, as in pa motibu ku Auckland ta partí den dos haf."
   ]
  },
  "dialogue": {
   "title": "Pa kua motibu?",
   "lines": [
    [
     "A",
     "Pa kua motibu nos no por bai playa awe?",
     "Why can't we go to the beach today?"
    ],
    [
     "B",
     "Pa motibu di e mal tempu. Awa ta bota afó di e dam.",
     "Because of the bad weather. Water is spilling over the levee."
    ],
    [
     "A",
     "Ke men ku nos mester keda kas?",
     "Which means we have to stay home?"
    ],
    [
     "B",
     "Si. Polis a bisa ku e kaminda no ta sigur, pues nos mester keda kas.",
     "Yes. Police said the road is not safe, so we have to stay home."
    ],
    [
     "A",
     "I e piská den e dam? Mi a lesa ku hopi piská ta muri.",
     "And the fish in the dam? I read that many fish are dying."
    ],
    [
     "B",
     "Esei ta dor di e konsentrashon haltu di materia tóksiko den awa.",
     "That is because of the high concentration of toxic matter in the water."
    ],
    [
     "A",
     "Ta un problema serio. Kiko e gobièrnu ta bai hasi?",
     "It is a serious problem. What is the government going to do?"
    ],
    [
     "B",
     "Nan a anunsiá ku nan lo investigá e kousa. Mi ta spera.",
     "They announced that they will investigate the cause. I hope so."
    ]
   ],
   "qs": [
    {
     "q": "Why can't A and B go to the beach?",
     "a": [
      "Because of the bad weather",
      "Bad weather; water is spilling over the levee"
     ]
    },
    {
     "q": "Why are the fish dying?",
     "a": [
      "Because of toxic matter in the water",
      "The high concentration of toxic matter in the water"
     ]
    },
    {
     "q": "What has the government announced?",
     "a": [
      "That they will investigate the cause",
      "An investigation of the cause"
     ]
    }
   ]
  },
  "text": {
   "title": "Kousa i konsekuensha",
   "kind": "Article",
   "paras": [
    [
     "Awa ta bota afó di e dam den un sekshon di 100 pia hanchu. E Kuerpo di Ingeniero merikano ta kalkulá ku 6 inch di áwaseru por kibra e damnan ku anteriormente a haña daño. Pa e motibu akí, polis a bisa ku hende mester keda kas.",
     "Water is spilling over the levee in a section 100 feet wide. The US Corps of Engineers estimates that 6 inches of rainfall could breach the previously damaged levees. For this reason, police said that people must stay home."
    ],
    [
     "Piská ta muri hopi bia dor di e konsentrashon haltu di materia tóksiko den awa. Esaki ta nifiká ku hende no mester bebe e awa di e dam. Awa emboteyá ta fásil pa haña si bo ta sinti miedu.",
     "Fish often die because of the high concentration of toxic matter in the water. This means that people must not drink the water from the dam. Bottled water is easy to find if you are fearful."
    ],
    [
     "Esfuersonan pa buska e sitio di e aksidente ta haña nan mes konfrontá ku mal tempu i mal tereno. Komo resultado di esaki, e trabou lo dura hopi dia mas, ofisialnan a bisa.",
     "Efforts to search for the crash site are being met with bad weather and harsh terrain. As a result of this, the work will take many more days, officials said."
    ]
   ],
   "qs": [
    {
     "q": "What could breach the damaged levees?",
     "a": [
      "Six inches of rainfall",
      "Heavy rain, 6 inches"
     ]
    },
    {
     "q": "Why are fish dying, and what does this imply?",
     "a": [
      "Toxic matter in the water; people must not drink it",
      "Because of toxic matter, so the water is not safe to drink"
     ]
    },
    {
     "q": "Why will the search work take many more days?",
     "a": [
      "Because of bad weather and harsh terrain",
      "Bad weather and bad terrain"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Lesamentu, skibimentu: nouns from verbs",
  "goal": "Turn actions into abstract nouns with -mentu and recognise -shon nouns, so that whole events can be named, linked with di and used as subjects.",
  "can": [
   "Form and use -mentu nouns such as lesamentu, skibimentu and kanamentu",
   "Use abstract nouns as subjects and after di, as in tiramentu di un boomerang",
   "Recognise -shon nouns such as kreashon, redukshon and konstrukshon and the events they name"
  ],
  "words": [
   [
    "lesamentu",
    "reading (the activity)",
    "n"
   ],
   [
    "skibimentu",
    "writing (the activity)",
    "n"
   ],
   [
    "kanamentu",
    "walking",
    "n"
   ],
   [
    "siñamentu",
    "learning",
    "n"
   ],
   [
    "biahamentu",
    "travelling",
    "n"
   ],
   [
    "binimentu",
    "coming, arrival",
    "n"
   ],
   [
    "tiramentu",
    "throwing",
    "n"
   ],
   [
    "plamamentu",
    "spread, outbreak",
    "n"
   ],
   [
    "funshonamentu",
    "functioning",
    "n"
   ],
   [
    "komprondementu",
    "understanding",
    "n"
   ],
   [
    "kreashon",
    "creation",
    "n"
   ],
   [
    "redukshon",
    "reduction",
    "n"
   ],
   [
    "formashon",
    "formation",
    "n"
   ],
   [
    "konstrukshon",
    "construction",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: nouns from verbs with -mentu and -shon",
   "summary": "Adding -mentu to a verb names the activity: lesa (read) gives lesamentu (reading), as in e ta hasi lesamentu mas fásil (it makes reading easier).",
   "body": [
    "Papiamento turns a verb into a noun for the activity by adding **-mentu** to the verb: **lesa** (to read) gives **lesamentu** (reading) and **skibi** (to write) gives **skibimentu** (writing). Both appear in one attested sentence: **Sin duda e ta hasi lesamentu mas fásil, ounke skibimentu ta poko kompliká** (It certainly makes reading easier, though writing is a bit complicated). Likewise **kana** (to walk) gives **kanamentu**: **E promé transportashon konosí tabata kanamentu** (The first known transportation was walking).",
    "The pattern is productive across the attested material: **siña** (to learn) gives **siñamentu** in **siñamentu basá riba proyekto lo mester hasi siñamentu mas fásil** (project-based learning should make learning easier); **biaha** (to travel) gives **biahamentu** in **loke mayoria di hende ta asosiá ku biahamentu** (what most people associate with travelling); **tira** (to throw) gives **tiramentu**; **bini** (to come) gives **binimentu**; **plama** (to spread) gives **plamamentu** in **e plamamentu di e malesa** (the spread of the disease); and **funshoná** gives **funshonamentu** in **por blòkia funshonamentu di nir** (may block kidney function). With **komprondé** (to understand) the accented final vowel is written plain before the suffix: **komprondementu di e kultura** (understanding of the culture).",
    "These nouns behave like any other noun. They are subjects with **ta**: **Tiramentu di un boomerang ta un abilidat popular ku hopi turista ke atkirí** (Boomerang throwing is a popular skill that many tourists want to acquire). The thing acted on is attached with **di**: **tiramentu di un boomerang**, **plamamentu di e malesa**. They follow prepositions: **For di binimentu pa e kapital katalan, Vidal a hunga 49 partido pa e klup** (Since moving to the Catalan capital, Vidal had played 49 games for the club). Note that a bare verb phrase can also serve as a subject in Papiamento, as in **biaha dor di vários pais lo nifiká tin ku hasi aplikashon pa visa** (travelling through several countries would mean having to apply for visas); the **-mentu** noun is the choice when the activity is treated as a thing.",
    "A second large group of abstract nouns ends in **-shon**. These name a process or its result: **e konteksto ku a motivá e kreashon di e órden** (the context that prompted the creation of the order); **e redukshon di e nivel di menasa pa severo** (the reduction of the threat level to severe); **Dr. Damadian a kompletá e konstrukshon di e promé scanner di MRI** (Dr. Damadian completed the construction of the first MRI scanner); **Nos ta yama e proseso aki formashon di sorto** (We call this process speciation, literally formation of species). Like **-mentu** nouns, they take **di** for what is created, reduced or built.",
    "Nominalisation lets a writer pack an event into a noun phrase and make it the topic of the next sentence or the object of a time expression. Compare the clause **ora el a sali** (when it came out) with the noun phrase **despues di e rekonkista di e Danelaw** (after the reconquest of the Danelaw), or **promé ku a anunsiá e posponementu** (before the postponement was announced), where **posponementu** stands for the whole act of postponing. This is why **-mentu** and **-shon** nouns are so common in reports and formal prose."
   ],
   "ex": [
    [
     "Sin duda e ta hasi lesamentu mas fásil, ounke skibimentu ta poko kompliká pa motibu di e nesesidat di haña sa si ta usa un verbo òf athetivo den un forma sustantivá.",
     "It certainly makes reading easier, though writing is somewhat complicated by the need to find out whether a verb or adjective is used in a substantivised form."
    ],
    [
     "Tiramentu di un boomerang ta un abilidat popular ku hopi turista ke atkirí.",
     "Boomerang throwing is a popular skill that many tourists want to acquire."
    ],
    [
     "E promé transportashon konosí tabata kanamentu, hende a kuminsá kana règt dos mion aña pasá ku e aparishon di e Homo Erectus (hende para riba su kurpa).",
     "The first known transportation was walking: humans began walking upright two million years ago with the emergence of Homo erectus (upright human)."
    ],
    [
     "For di binimentu pa e kapital katalan, Vidal a hunga 49 partido pa e klup.",
     "Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ],
    [
     "Nos ta yama e proseso aki formashon di sorto, loke solamente ta nifiká e formashon di un sorto nobo. Formashon di sorto ta un konsekuensha inevitabel i un parti masha importante di evolushon.",
     "We call this process speciation, which just means the formation of a new species. Speciation is an unavoidable consequence and a very important part of evolution."
    ],
    [
     "Nos ta yama e proseso aki formashon di sorto, loke solamente ta nifiká e formashon di un sorto nobo.",
     "We call this process speciation, which just means the formation of a new species."
    ]
   ],
   "drills": [
    [
     "Use the -mentu noun from lesa (to read): It makes reading easier.",
     [
      "E ta hasi lesamentu mas fásil."
     ]
    ],
    [
     "Say in Papiamento: Boomerang throwing is a popular skill that many tourists want to acquire.",
     [
      "Tiramentu di un boomerang ta un abilidat popular ku hopi turista ke atkirí."
     ]
    ],
    [
     "Use the -mentu noun from deskubri (to discover): The find also grants insight into the evolution of feathers in birds.",
     [
      "E deskubrimentu tambe ta duna bista riba e evolushon di pluma serka para."
     ]
    ],
    [
     "Use the -mentu noun from skibi (to write): Writing is a bit complicated.",
     [
      "Skibimentu ta poko kompliká."
     ]
    ],
    [
     "Use the -mentu noun from bini (to come): Since moving to the Catalan capital, Vidal had played 49 games for the club.",
     [
      "For di binimentu pa e kapital katalan, Vidal a hunga 49 partido pa e klup."
     ]
    ],
    [
     "Say in Papiamento: Project-based learning should make learning easier.",
     [
      "Siñamentu basá riba proyekto lo mester hasi siñamentu mas fásil."
     ]
    ]
   ],
   "mistake": [
    "lesamento",
    "lesamentu",
    "The Papiamento suffix is spelled -mentu with a final u, as in every attested form (lesamentu, skibimentu, kanamentu, siñamentu); -mento is the Spanish spelling."
   ]
  },
  "dialogue": {
   "title": "Lesamentu òf skibimentu?",
   "lines": [
    [
     "A",
     "Kiko ta mas difísil pa bo, lesamentu òf skibimentu?",
     "What is harder for you, reading or writing?"
    ],
    [
     "B",
     "Skibimentu ta poko kompliká. Lesamentu ta mas fásil.",
     "Writing is a bit complicated. Reading is easier."
    ],
    [
     "A",
     "I kon ta bai ku siñamentu di palabra nobo?",
     "And how is the learning of new words going?"
    ],
    [
     "B",
     "Bon. Mi ta lesa e korant tur dia, i e ta yuda mi hopi.",
     "Well. I read the newspaper every day, and it helps me a lot."
    ],
    [
     "A",
     "Bo ta ferwagt di biaha pa Kòrsou? Biahamentu ta e mihó manera di siña.",
     "Do you expect to travel to Curaçao? Travelling is the best way to learn."
    ],
    [
     "B",
     "Si, despues di e konstrukshon di nos kas nobo. Pa awor mi no tin tempu.",
     "Yes, after the construction of our new house. For now I have no time."
    ],
    [
     "A",
     "Komprondementu di e kultura tambe ta importante.",
     "Understanding of the culture is important too."
    ],
    [
     "B",
     "Ta bèrdat. Siñamentu di un idioma ta un proseso largu.",
     "That is true. Learning a language is a long process."
    ]
   ],
   "qs": [
    {
     "q": "Which skill does B find more complicated?",
     "a": [
      "Writing",
      "Writing (skibimentu)"
     ]
    },
    {
     "q": "What does B do every day to learn new words?",
     "a": [
      "Reads the newspaper",
      "Reading the newspaper"
     ]
    },
    {
     "q": "When does B plan to travel to Curaçao?",
     "a": [
      "After the construction of the new house",
      "After their new house is built"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words about what helps you learn a language. Use at least three -mentu or -shon nouns (for example lesamentu, skibimentu, siñamentu) as subjects or after di, and give a reason for each point.",
   "sub": "A good answer names three activities as abstract nouns, uses them as subjects with ta or links them with di, contrasts what is easy and what is hard (mas fásil, poko kompliká), and gives reasons with pa motibu ku or pues.",
   "use": [
    "lesamentu",
    "skibimentu",
    "siñamentu"
   ],
   "model": [
    "Pa mi, siñamentu di un idioma ta un proseso largu. Lesamentu ta mas fásil: mi ta lesa e korant tur dia i mi ta siña hopi palabra nobo. Skibimentu ta poko kompliká, pues mi ta skibi mensahenan kòrtiku tur dia. Biahamentu tambe ta yuda, pa motibu ku bo ta tende e idioma rònt di bo. Komprondementu di e kultura ta e parti di mas importante.",
    "Five abstract nouns in subject position or after di, each point followed by a reason or consequence, and a clear contrast between what is easy and what is hard."
   ]
  }
 }
]);
