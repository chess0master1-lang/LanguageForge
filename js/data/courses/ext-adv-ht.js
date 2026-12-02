import { advBlock } from './_adv.js';

// Haitian Creole B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HT = advBlock('ht', 48, [
 {
  "level": "B1",
  "title": "Lapolis te deklare: reporting what people said",
  "goal": "Report what the police, an official, a newspaper or a researcher said, with the right reporting verb, with or without ke, and with the right tense inside the report.",
  "can": [
   "Report a statement with te deklare, te di, te anonse or te sijere",
   "Join a reported clause with ke or with no conjunction at all",
   "Attribute information to a source with daprè and selon"
  ],
  "words": [
   [
    "deklare",
    "to declare, to state",
    "v"
   ],
   [
    "afime",
    "to affirm, to assert",
    "v"
   ],
   [
    "anonse",
    "to announce",
    "v"
   ],
   [
    "sijere",
    "to suggest",
    "v"
   ],
   [
    "note",
    "to note, to remark",
    "v"
   ],
   [
    "kontinye",
    "to continue",
    "v"
   ],
   [
    "kwe",
    "to believe",
    "v"
   ],
   [
    "ankete",
    "to investigate",
    "v"
   ],
   [
    "ensidan",
    "incident",
    "n"
   ],
   [
    "menas",
    "threat",
    "n"
   ],
   [
    "domaj",
    "damage",
    "n"
   ],
   [
    "rimè",
    "rumour",
    "n"
   ],
   [
    "selon",
    "according to",
    "prep"
   ],
   [
    "ke",
    "that (introducing a reported clause)",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Reported speech: te deklare, te di and ke",
   "summary": "Report a statement with a past reporting verb followed by the clause: Lapolis te deklare tou li t ap ankete sou ensidan an, Police also said they were investigating the incident.",
   "body": [
    "To report what someone said, Kreyòl uses a reporting verb marked for the past with **te** and then simply adds the statement. The commonest reporting verb in the news is **te deklare**: *Marin amerikèn lan te deklare tou li t ap ankete sou ensidan an* (The US Navy also said they were investigating the incident). Other attested reporting verbs are **te di**, **te anonse**, **te rapòte**, **te sijere**, **te soutni** (argued) and the present-tense **afime**: *National Hurricane Center (NHC) afime nan estad sa, Jerry pa reprezante okenn menas pou tè yo*.",
    "The reported clause can follow the verb with no conjunction at all: *Lapolis te deklare kò a te sanble te la pandan anviwon yon jounen* (Police said the body appeared to have been there for about a day). Just as often it is introduced by **ke**, which works like English that: *Xinhua te rapòte ke anketè gouvènman yo te rekipere de anrejistrè vòl 'bwat nwa' mèkredi*; *Anpil paleyontolog kontinye kwe ke dinozo te egziste*. Both forms are correct, and the version without **ke** is the more typical of spoken Kreyòl.",
    "Inside the reported clause the verb keeps its own tense marker, chosen for the time of the event itself. **t ap** reports something that was going on: *yon nèg ki te rele Aristarque te di sistèm solè a t ap deplase ozalantou solèy*. **te** reports something already completed: *anketè gouvènman yo te rekipere de anrejistrè*. The bare verb reports a state that is still true: *Jerry pa reprezante okenn menas*. Notice that the negative of **te** inside a report is **pat**: *Biwo jesyon ijans Maryàn nò an te deklare okenn domaj pat siyale nan peyi a*.",
    "The reporting verb can also come after the statement, as a short tag, exactly as in English journalism: *Li te konstwi yon sonèt pòt WiFi, li di* (He built a WiFi door bell, he said); *Kèk etid yo sijere maladi a dwe vin mòtèl avan li pa kapab pwovoke yon epidemi mondyal, li te note* (…, he noted).",
    "When you want to name a source without a full reporting verb, open the sentence with **daprè** or **selon** (according to): *Daprè rapò yo, yon apatman nan ri Makbèt te eksploze akòz gaz yon fwit gaz*; *Selon ajans nikleyè Japon an, yo te idantifye sezyòm ak yòd radyoaktif nan izin lan*. This is the formal written way to hedge a claim you are passing on rather than making yourself."
   ],
   "ex": [
    [
     "Marin amerikèn lan te deklare tou li t ap ankete sou ensidan an.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Lapolis te deklare kò a te sanble te la pandan anviwon yon jounen.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Xinhua te rapòte ke anketè gouvènman yo te rekipere de anrejistrè vòl 'bwat nwa' mèkredi.",
     "Xinhua reported that government investigators recovered two 'black box' flight recorders on Wednesday."
    ],
    [
     "Li te konstwi yon sonèt pòt WiFi, li di.",
     "He built a WiFi door bell, he said."
    ],
    [
     "Biwo jesyon ijans Maryàn nò an te deklare okenn domaj pat siyale nan peyi a.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Daprè rapò yo, yon apatman nan ri Makbèt te eksploze akòz gaz yon fwit gaz.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole: Police also said they were investigating the incident.",
     [
      "Lapolis te deklare tou li t ap ankete sou ensidan an."
     ]
    ],
    [
     "Say in Haitian Creole: He built a WiFi door bell, he said.",
     [
      "Li te konstwi yon sonèt pòt WiFi, li di."
     ]
    ],
    [
     "Say in Haitian Creole: Many paleontologists continue to believe that dinosaurs existed.",
     [
      "Anpil paleyontolog kontinye kwe ke dinozo te egziste."
     ]
    ],
    [
     "Say in Haitian Creole: The office said no damage was reported in the country.",
     [
      "Biwo a te deklare okenn domaj pat siyale nan peyi a."
     ]
    ],
    [
     "Say in Haitian Creole: According to reports, an apartment exploded because of a gas leak.",
     [
      "Daprè rapò yo, yon apatman te eksploze akòz yon fwit gaz."
     ]
    ],
    [
     "Say in Haitian Creole: The researchers suggested the sample shows adult plumage.",
     [
      "Chèchè yo te sijere echantiyon a montre yon plimaj granmoun."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa yo te di nan nouvèl yo",
   "lines": [
    [
     "A",
     "Ou te li nouvèl yo jodi a?",
     "Did you read the news today?"
    ],
    [
     "B",
     "Wi. Lapolis te deklare kò a te sanble te la pandan anviwon yon jounen.",
     "Yes. Police said the body appeared to have been there for about a day."
    ],
    [
     "A",
     "Epi sa gouvènman an te di?",
     "And what did the government say?"
    ],
    [
     "B",
     "Biwo jesyon ijans la te deklare okenn domaj pat siyale nan peyi a.",
     "The emergency management office said that no damage was reported in the country."
    ],
    [
     "A",
     "Men jounal la sijere ke gen plis domaj.",
     "But the newspaper suggests that there is more damage."
    ],
    [
     "B",
     "Se rimè. Li te kalifye rimè yo \"diskisyon politik epi betiz\".",
     "Those are rumours. He referred to the rumours as \"political chatter and silliness\"."
    ],
    [
     "A",
     "Daprè rapò yo, yon apatman te eksploze akòz yon fwit gaz.",
     "According to reports, an apartment exploded due to a gas leak."
    ],
    [
     "B",
     "Lapolis te deklare tou li t ap ankete sou ensidan an.",
     "Police also said they were investigating the incident."
    ]
   ],
   "qs": [
    {
     "q": "What did the police say about the body?",
     "a": [
      "It appeared to have been there for about a day",
      "It had been there about a day"
     ]
    },
    {
     "q": "What did the emergency management office report?",
     "a": [
      "No damage was reported in the country",
      "No damage"
     ]
    },
    {
     "q": "According to reports, why did the apartment explode?",
     "a": [
      "A gas leak",
      "Because of a gas leak"
     ]
    }
   ]
  },
  "text": {
   "title": "Yon maladi, plizyè vèsyon",
   "kind": "Article",
   "paras": [
    [
     "Mwens yon milye ka te siyale lakay moun, men kèk nan yo te lakoz yo mouri. Kochon yo transmèt maladi a bay lòm pa entèmedyè moustik yo.",
     "Fewer than a thousand cases have been reported in humans, but some of them have been fatal. The disease is carried by pigs, which then migrates to humans through mosquitos."
    ],
    [
     "Danielle Lantagne, yon ekspè ONU sou maladi, te deklare epidemi a te san dout pwovoke pa sòlda lapè yo. Kèk etid yo sijere maladi a dwe vin mòtèl avan li pa kapab pwovoke yon epidemi mondyal, li te note.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers. Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he noted."
    ],
    [
     "Enstiti ayisyen pou jistis ak demokrasi te fè referans ak etid endepandan yo ki sijere batayon nepalè a retablisman lapè nan ONI te pote maladi a san yo pat konnen. Anpil moun kontinye kwe ke sa se yon rimè.",
     "The Haitian Institute for Justice and Democracy has referenced independent studies that suggest the Nepalese UN peacekeeping battalion unknowingly brought the disease. Many people continue to believe that this is a rumour."
    ]
   ],
   "qs": [
    {
     "q": "How many cases have been reported in humans?",
     "a": [
      "Fewer than a thousand",
      "Less than a thousand"
     ]
    },
    {
     "q": "What did the UN expert say caused the outbreak?",
     "a": [
      "The peacekeepers",
      "The peacekeeping soldiers"
     ]
    },
    {
     "q": "What did the independent studies suggest about the Nepalese battalion?",
     "a": [
      "That it brought the disease without knowing",
      "It unknowingly brought the disease"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report (80 to 150 words) in Haitian Creole about an incident in your town. Report what the police said, what an official said and what a newspaper suggested, using te deklare, sijere and ke, and attribute at least one claim with daprè.",
   "sub": "A good answer opens with what happened, reports at least three sources with different reporting verbs (te deklare, sijere, te di), uses ke in at least one reported clause and leaves another without it, keeps t ap or te inside the reports for past events, and ends with how people reacted.",
   "use": [
    "deklare",
    "sijere",
    "ensidan"
   ],
   "model": [
    "Yè, yon apatman nan vil la te eksploze akòz yon fwit gaz. Ekip sekou yo te finalman etèn dife a nan aswè. Lapolis te deklare tou li t ap ankete sou ensidan an. Biwo jesyon ijans la te deklare okenn domaj pat siyale nan rès vil la. Men jounal la sijere ke gen plis domaj. Anpil moun kontinye kwe ke sa se yon rimè.",
    "The model states the event, then reports the police, the office and the newspaper with te deklare and sijere, using t ap inside the report and ke only where it reads naturally."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Petèt, san dout, sètènman: hedging and certainty",
  "goal": "Grade how sure you are of a claim, from a cautious petèt or ta sanble to a confident san dout or sètènman, and admit uncertainty with nou pa sèten.",
  "can": [
   "Hedge a claim with petèt, ta sanble and li kapab te",
   "Signal confidence with san dout, sètènman and pwobab",
   "State the limits of what is known with nou pa sèten and avèk presizyon"
  ],
  "words": [
   [
    "petèt",
    "perhaps, maybe",
    "adv"
   ],
   [
    "san dout",
    "no doubt, probably",
    "phrase"
   ],
   [
    "sètènman",
    "certainly",
    "adv"
   ],
   [
    "pwobab",
    "probable, likely",
    "adj"
   ],
   [
    "sèten",
    "sure, certain",
    "adj"
   ],
   [
    "sanble",
    "to seem, to look like",
    "v"
   ],
   [
    "ta",
    "would, might (conditional marker)",
    "particle"
   ],
   [
    "kapab",
    "can, may",
    "v"
   ],
   [
    "presizyon",
    "precision",
    "n"
   ],
   [
    "rezonab",
    "reasonable",
    "adj"
   ],
   [
    "enpresyon",
    "impression",
    "n"
   ],
   [
    "sitou",
    "especially, most likely",
    "adv"
   ],
   [
    "plizoumwen",
    "more or less",
    "adv"
   ],
   [
    "fè konprann",
    "to imply, to give to understand",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Hedging, stance and degrees of certainty",
   "summary": "Place petèt or san dout before the claim to grade your confidence: Epidemi a te san dout pwovoke pa sòlda lapè yo, The outbreak was probably caused by the peacekeepers.",
   "body": [
    "The weakest hedge is **petèt** (perhaps). It sits right before the element it qualifies, often between **se** and the predicate: *Safari yo se yo petèt pi gwo enterè touristik an Afrik epi pwen santral pou anpil vizitè*; *Tip touris ki pi popilè a se petèt sa majorite moun yo asosye ak vwayaj*. The writer is making a judgement, not stating a fact, and **petèt** tells the reader so.",
    "A step more confident is **san dout** (literally without doubt, but in use it means probably). It goes between the tense marker and the verb: *Danielle Lantagne, yon ekspè ONU sou maladi, te deklare epidemi a te san dout pwovoke pa sòlda lapè yo*; *ou kapab san dout jwenn plizyè tit nan rejyon orijin ou*; *Almay t ap san dout konkeri Grand Bretay*. The strongest marker is **sètènman** (certainly), which takes the same slot before the negative: *li sètènman pa t jis* (it certainly was not fair).",
    "To present something as likely without committing to it, use **sanble** (seem) or the conditional marker **ta**: *Sa sanble rezonab* (That seems reasonable); *varyasyon tanperati lannwit ak lajounen yo ta sanble gwòt* (the temperature variations suggest they are likely caves); *Ma ta kapab chape poul li nan peyi a* (Ma might flee the country). A reported appearance in the past keeps **te**: *kò a te sanble te la pandan anviwon yon jounen*. The adjective **pwobab** does the same job in an impersonal frame: *Li donk pwobab pou notasyon an te ajoute senpman tankou yon etikèt*.",
    "For a guess about the past, put **kapab** before **te**: *li kapab te gen lang li ki fann* (it may have had a forked tongue); *li kapab te yon kanibal* (it may even have been a cannibal). The same text first admits the limits of knowledge with **Nou pa sèten, men …** (We are not sure, but …), and a careful writer names what is not known with **avèk presizyon**: *pa pyès moun pa konnen avèk presizyon kiyès ki te ekri l*.",
    "Two further nuances: **sitou** before **deja** marks something as very likely already true, *ou sitou deja familyarize w avèk mannyè pou kondwi machin ou an* (you are probably already familiar with driving your car); and **fè konprann** reports what someone implied rather than said, *Hsieh te fè konprann pandan eleksyon Ma ta kapab chape poul li* (Hsieh implied during the election that Ma might flee). Put together, these let you take a stance without overstating it."
   ],
   "ex": [
    [
     "Sa pa sanble fè sans pou mwen; li sètènman pa t jis.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "Safari yo se yo petèt pi gwo enterè touristik an Afrik epi pwen santral pou anpil vizitè.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Danielle Lantagne, yon ekspè ONU sou maladi, te deklare epidemi a te san dout pwovoke pa sòlda lapè yo.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Nou pa sèten, men li kapab te gen lang li ki fann.",
     "We don't know for sure, but it may have had a forked tongue."
    ],
    [
     "Li donk pwobab pou notasyon an te ajoute senpman tankou yon etikèt.",
     "So, it is likely that the notation was added simply as a label."
    ],
    [
     "Kontrèman ak gwo machin yo, ou sitou deja familyarize w avèk mannyè pou kondwi machin ou an epi konnen limit yo.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Sa pa sanble fè sans pou mwen; li sètènman pa t jis."
     ]
    ],
    [
     "Say in Haitian Creole: We are not sure, but it may have been a cannibal.",
     [
      "Nou pa sèten, men li kapab te yon kanibal."
     ]
    ],
    [
     "Say in Haitian Creole: So it is likely that the notation was added simply as a label.",
     [
      "Li donk pwobab pou notasyon an te ajoute senpman tankou yon etikèt."
     ]
    ],
    [
     "Say in Haitian Creole: The outbreak was probably caused by the peacekeepers.",
     [
      "Epidemi a te san dout pwovoke pa sòlda lapè yo."
     ]
    ],
    [
     "Say in Haitian Creole: Safaris are perhaps the greatest tourism draw in Africa.",
     [
      "Safari yo se petèt pi gwo enterè touristik an Afrik."
     ]
    ],
    [
     "Say in Haitian Creole: You are probably already familiar with your car.",
     [
      "Ou sitou deja familyarize w avèk machin ou an."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zwazo yo se dinozò?",
   "lines": [
    [
     "A",
     "Èske dinozò yo te gen plim?",
     "Did dinosaurs have feathers?"
    ],
    [
     "B",
     "Nou pa sèten, men gen anpil bagay sou zwazo yo ki sanble ankò ak yon dinozò.",
     "We are not sure, but there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "A",
     "Donk zwazo yo se petèt dinozò?",
     "So birds are perhaps dinosaurs?"
    ],
    [
     "B",
     "Anpil paleyontolog kontinye kwe ke dinozo te egziste e kontinye viv jodia.",
     "Many paleontologists continue to believe that dinosaurs existed and are still alive today."
    ],
    [
     "A",
     "Sa pa sanble fè sans pou mwen.",
     "That doesn't seem to make sense to me."
    ],
    [
     "B",
     "Sa sanble rezonab, paske chèchè yo te sijere echantiyon a montre yon plimaj granmoun.",
     "It seems reasonable, because the researchers suggested the sample shows adult plumage."
    ],
    [
     "A",
     "Li donk pwobab pou zwazo yo te sòti nan dinozò yo?",
     "So it is likely that birds came from dinosaurs?"
    ],
    [
     "B",
     "San dout. Men pèsonn pa konnen avèk presizyon.",
     "No doubt. But nobody knows with precision."
    ]
   ],
   "qs": [
    {
     "q": "Is B sure that dinosaurs had feathers?",
     "a": [
      "No, B is not sure",
      "No"
     ]
    },
    {
     "q": "What do many paleontologists continue to believe?",
     "a": [
      "That dinosaurs existed and are still alive today as birds",
      "Dinosaurs still live today"
     ]
    },
    {
     "q": "How confident is B at the end that birds came from dinosaurs?",
     "a": [
      "Fairly confident: no doubt, but nobody knows precisely",
      "No doubt, but not precisely known"
     ]
    }
   ]
  },
  "text": {
   "title": "Mozazoris ak dinozò yo",
   "kind": "Article",
   "paras": [
    [
     "Mozazoris se te predatè te pi abil nan epòk li, li pat pè anyen, sof lòt mozazoris. Nou pa sèten, men li kapab te gen lang li ki fann.",
     "Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs. We don't know for sure, but it may have had a forked tongue."
    ],
    [
     "Rejim alimantè li an te gen ladanl tòti yo, gwo pwason yo, lòt mosasò yo, epi li kapab te yon kanibal. Men gen anpil bagay sou zwazo yo ki sanble ankò ak yon dinozò.",
     "Its diet included turtles, large fish, other mosasaurs, and it may even have been a cannibal. But there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "Chèchè yo te sijere, menm si li fè pati ke yon jèn dinozò, echantiyon a montre yon plimaj granmoun epi pa yon plimaj yon jèn. Dekouvèt sa pèmèt tou pou pi byen konprann evolisyon plim yo lakay zwazo yo.",
     "The researchers suggested that, even though this is the tail of a young dinosaur, the sample shows adult plumage and not a chick's down. The find also grants insight into the evolution of feathers in birds."
    ]
   ],
   "qs": [
    {
     "q": "What did Mosasaurus fear?",
     "a": [
      "Nothing except other mosasaurs",
      "Only other mosasaurs"
     ]
    },
    {
     "q": "Which claim about Mosasaurus is hedged with kapab te?",
     "a": [
      "That it had a forked tongue and that it was a cannibal",
      "The forked tongue and cannibalism"
     ]
    },
    {
     "q": "What does the sample show, according to the researchers?",
     "a": [
      "Adult plumage, not a chick's down",
      "Adult plumage"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Lè, pandan, akoz, sa ki fè: long sentences",
  "goal": "Build and follow long sentences that stack time clauses, reason clauses and a result clause, keeping the main clause clear.",
  "can": [
   "Open a sentence with a time clause using lè, anvan, aprè, depi or pandan",
   "Give a cause with akoz and draw the consequence with sa ki fè",
   "Set two ideas against each other with alòske and olye"
  ],
  "words": [
   [
    "lè",
    "when",
    "conj"
   ],
   [
    "pandan",
    "while, during",
    "conj"
   ],
   [
    "aprè",
    "after",
    "prep"
   ],
   [
    "anvan",
    "before",
    "conj"
   ],
   [
    "depi",
    "since, as soon as",
    "conj"
   ],
   [
    "akoz",
    "because of",
    "prep"
   ],
   [
    "alòske",
    "whereas, while",
    "conj"
   ],
   [
    "sa ki fè",
    "which means that, which makes",
    "phrase"
   ],
   [
    "ozanviwon",
    "around, about",
    "adv"
   ],
   [
    "san",
    "without",
    "prep"
   ],
   [
    "olye",
    "instead of",
    "conj"
   ],
   [
    "kote",
    "where",
    "conj"
   ],
   [
    "refize",
    "to refuse",
    "v"
   ],
   [
    "retounen",
    "to return, to go back",
    "v"
   ]
  ],
  "grammar": {
   "title": "Complex subordination and long sentences",
   "summary": "A long sentence opens with its time or reason clause and closes with the result: Lè fonksyonè a te rive, apatman an te eksploze, When the official arrived, the apartment exploded.",
   "body": [
    "A time clause normally comes first and is set off with a comma; the main clause follows. **Lè** (when) is the basic conjunction: *Lè fonksyonè a te rive, apatman an te eksploze*. **Anvan** (before) can carry a measure of time in front of it: *Anviwon dis minit anvan li te dwe ateri nan dezyèm apwòch li, li te disparèt*. **Depi** (as soon as, since) works the same way: *Depi ou kite kouran, retounen naje pap pi difisil ke nomalman*.",
    "Two time clauses can be nested before the main clause arrives. In *Lè konba yo te fini aprè blese yo fin transpòte, ozanviwon 40 nan lòt prizonye ki rete yo, yo rete nan lakou an epi yo te refize retounen nan selil yo*, the **lè** clause contains an **aprè** clause, the long subject is then picked up again by **yo**, and only then do the two main verbs come: *yo rete … epi yo te refize*. Repeating the subject with a pronoun after a heavy noun phrase is how Kreyòl keeps such a sentence readable.",
    "**Pandan** (while) introduces an ongoing action marked with **ap**: *Medya lokal yo rapote yon machin dife ayewopò woule pandan y ap reponn*; *pandan l ap vwayaje nan lwès, li te jwenn Groenland epi li te rele l Groenland*. It also opens an advisory sentence: *Pandan w'ap fè planifikasyon sa kenbe nan tèt ou menm Sid Afrik stab sa pa vle di tout peyi ki vwazen ak li konsa tou*.",
    "A reason is given with **akoz** plus a noun phrase, and its consequence is attached with **sa ki fè** (which makes, which means that): *Akoz gwo distans ki separe yo nan kontinan an, mamifè yo pa kapab vwayaje, sa ki fè tòti jeyan an prensipal animal patiraj Galapagos yo*. **Sa ki fè** can take **ke** before a full clause: *Lak Onega relye tou ak Vòlga, sa ki fè ke li posib pou vini lanmè Caspyèn pandan ou pase pa la Risi*. The structure is cause, main statement, result, each in its own clause.",
    "To set ideas against each other inside one sentence, use **alòske** (whereas) at the front, *Alòske aprantisaj pa pwojè a dwe rann aprantisaj la pi fasil epi pi entèresan, sistèm soutyen an prale pi lwen*, or **olye** (instead of) before the rejected alternative: *ki te travay avèk yo olye yo te goumen avèk yo*. A relative **kote** (where) can extend the sentence after a place: *Fotograf la te transpòte nan sant medikal Ronald Reagan UCLA a, kote aprè li vin mouri*."
   ],
   "ex": [
    [
     "Lè konba yo te fini aprè blese yo fin transpòte, ozanviwon 40 nan lòt prizonye ki rete yo, yo rete nan lakou an epi yo te refize retounen nan selil yo.",
     "When the fighting ceased after the wounded were transported, about 40 of the other remaining inmates stayed in the yard and refused to return to their cells."
    ],
    [
     "Akoz gwo distans ki separe yo nan kontinan an, mamifè yo pa kapab vwayaje, sa ki fè tòti jeyan an prensipal animal patiraj Galapagos yo.",
     "Due to the long distance from the continent mammals were unable to make the journey, making the giant tortoise the primary grazing animal in the Galapagos."
    ],
    [
     "Anviwon dis minit anvan li te dwe ateri nan dezyèm apwòch li, li te disparèt.",
     "About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "Lak Onega relye tou ak Vòlga, sa ki fè ke li posib pou vini lanmè Caspyèn pandan ou pase pa la Risi.",
     "Lake Onega is also connected to Volga, so coming from the Caspian Sea through Russia is still possible."
    ],
    [
     "Alòske aprantisaj pa pwojè a dwe rann aprantisaj la pi fasil epi pi entèresan, sistèm soutyen an prale pi lwen.",
     "While project based learning should make learning easier and more interesting, scaffolding goes a step beyond."
    ],
    [
     "Medya lokal yo rapote yon machin dife ayewopò woule pandan y ap reponn.",
     "Local media reports an airport fire vehicle rolled over while responding."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole: When the official arrived, the apartment exploded.",
     [
      "Lè fonksyonè a te rive, apatman an te eksploze."
     ]
    ],
    [
     "Say in Haitian Creole: About ten minutes before it was due to land, it disappeared.",
     [
      "Anviwon dis minit anvan li te dwe ateri, li te disparèt."
     ]
    ],
    [
     "Say in Haitian Creole: Lake Onega is also connected to the Volga, which means it is possible to reach the Caspian Sea.",
     [
      "Lak Onega relye tou ak Vòlga, sa ki fè ke li posib pou vini lanmè Caspyèn."
     ]
    ],
    [
     "Say in Haitian Creole: Because of the long distance, mammals cannot travel.",
     [
      "Akoz gwo distans la, mamifè yo pa kapab vwayaje."
     ]
    ],
    [
     "Say in Haitian Creole: Local media report an airport fire vehicle rolled over while responding.",
     [
      "Medya lokal yo rapote yon machin dife ayewopò woule pandan y ap reponn."
     ]
    ],
    [
     "Say in Haitian Creole: As soon as you leave the current, swimming back is no more difficult than normally.",
     [
      "Depi ou kite kouran, retounen naje pap pi difisil ke nomalman."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Anvan ou vwayaje nan yon zòn gè",
   "lines": [
    [
     "A",
     "Kisa ou dwe fè anvan ou vwayaje nan yon peyi ki nan zòn gè?",
     "What must you do before you travel to a country in a war zone?"
    ],
    [
     "B",
     "Nenpòt moun k ap planifye yon vizit nan yon peyi ke yo ka konsidere kòm zòn gè dwe gen yon fòmasyon pwofesyonèl.",
     "Anyone planning a visit to a country that could be considered a war zone must get professional training."
    ],
    [
     "A",
     "Konbyen tan yon kou ap pran?",
     "How long does a course take?"
    ],
    [
     "B",
     "Yon kou ap pran ant 2 ak 5 jou epi enplike similasyon, anpil premye swen epi pafwa fòmasyon sou zam.",
     "A course takes between 2 and 5 days and involves role play, a lot of first aid and sometimes weapons training."
    ],
    [
     "A",
     "Epi pandan w ap fè planifikasyon sa?",
     "And while you are doing this planning?"
    ],
    [
     "B",
     "Pandan w ap fè planifikasyon sa, kenbe nan tèt ou menm si Sid Afrik stab, sa pa vle di tout peyi ki vwazen ak li konsa tou.",
     "While planning, keep in mind that although Southern Africa is stable, that does not mean all its neighbouring countries are too."
    ],
    [
     "A",
     "Donk, si ou twouve w nan yon peyi ki pa stab, kisa ou dwe fè?",
     "So, if you find yourself in a country that is not stable, what must you do?"
    ],
    [
     "B",
     "Toutfwa, swiv konsèy otorite yo, obeyi ak tout siy yo, epi pote atansyon ak avètisman sekirite yo.",
     "In any case, follow the advice of the authorities, obey all signs, and pay attention to safety warnings."
    ]
   ],
   "qs": [
    {
     "q": "What must anyone planning a visit to a war zone get?",
     "a": [
      "Professional training",
      "A professional training course"
     ]
    },
    {
     "q": "How long does such a course take?",
     "a": [
      "Between 2 and 5 days",
      "2 to 5 days"
     ]
    },
    {
     "q": "What should you keep in mind while planning a trip to Southern Africa?",
     "a": [
      "That not all neighbouring countries are as stable",
      "Neighbouring countries may not be stable"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Plis pase 60, anviwon 17 jou: data and trends",
  "goal": "Describe measurements, quantities, prices and changes over time with precise bounds and approximations.",
  "can": [
   "Give dimensions with wotè, longè and lajè plus a figure",
   "Bound a figure with plis pase, mwens, omwen, pi piti ke and ant … ak",
   "Describe change and ranking with miltipliye pa, depase, klase and estime a"
  ],
  "words": [
   [
    "wotè",
    "height",
    "n"
   ],
   [
    "longè",
    "length",
    "n"
   ],
   [
    "lajè",
    "width",
    "n"
   ],
   [
    "popilasyon",
    "population",
    "n"
   ],
   [
    "chif",
    "figure, number",
    "n"
   ],
   [
    "omwen",
    "at least",
    "adv"
   ],
   [
    "plis pase",
    "more than",
    "phrase"
   ],
   [
    "mwens",
    "fewer than, less",
    "adv"
   ],
   [
    "anviwon",
    "about, approximately",
    "adv"
   ],
   [
    "apeprè",
    "roughly, approximately",
    "adv"
   ],
   [
    "miltipliye",
    "to multiply",
    "v"
   ],
   [
    "depase",
    "to surpass, to overtake",
    "v"
   ],
   [
    "estime",
    "to estimate",
    "v"
   ],
   [
    "dire",
    "to last",
    "v"
   ]
  ],
  "grammar": {
   "title": "Precise description of data and trends",
   "summary": "Bound a quantity with plis pase or mwens and soften it with anviwon: Chak debòdman oswa mach nomad yo dire anviwon 17 jou, Each of these nomadic marches lasts for approximately 17 days.",
   "body": [
    "A dimension is stated with the noun of measure, **wotè** (height), **longè** (length) or **lajè** (width), directly followed by the figure and unit: *De tou yo monte nan yon wotè 83 mèt, yo gen yon longè 378 mèt epi gen de wout 3.50 m lajè*. Note the two orders: *yon wotè 83 mèt* puts the measure first, while *3.50 m lajè* puts the figure first. A clearance or level is given with **se**: *Wotè lib la sou pon an se 15 mèt*.",
    "To mark a figure as approximate, place **anviwon**, **apeprè** or **ozanviwon** before it: *Chak debòdman oswa mach nomad yo dire anviwon 17 jou*; *Kapsil la pral vwayaje nan apeprè 12,8 km oswa 8 mil pou chak segonn*; *ozanviwon 40 nan lòt prizonye ki rete yo*. The spelling **anviron** is also attested: *biyè tipik yo koute anviron ¥7,000*.",
    "Upper and lower bounds use **plis pase** or **plis ke** (more than), **mwens** (fewer than), **omwen** (at least) and **pi piti ke** (smaller than): *Plis pase 60 bato kwazyè ap travèse dlo Galapagos yo*; *Mwens yon milye ka te siyale lakay moun*; *Gen omwen 15 moun ki mouri*; *li gen yon popilasyon ki pi piti ke 40,000 moun*. A range is **ant … ak**: *majorite biyè yo ta vann ant ¥2,500 ak ¥130,000*; *Yon kou ap pran ant 2 ak 5 jou*.",
    "Change over time is described with **monte** (rise), **miltipliye pa** (multiply by) and **depase** (surpass): *Gen omwen 15 moun ki mouri, yon chif ki ap kontinye monte* (a figure that is expected to keep rising); *Depi lò, gwosè ekonomi chinwa a te miltipliye pa 90*; *Lachin ekspòte plis machin pase Almay epi te depase Etazini antake pi gwo mache pou endistri sa*. The comparison itself uses the familiar **plis … pase**.",
    "Rankings and estimates round off a data description. A rank takes the ordinal suffix **-yèm** and **sou** for the list: *Batten te klase 190yèm sou lis 400 ameriken ki pi rich nan lane 2008*. An estimate is expressed with **estime a** plus the figure: *richès li estime a $2.3 milya dola*, or with **estime** as the main verb: *Kò di jeni ameriken te estime 6 pous lapli ta kapab kraze ansyen dig ki detwi yo*. A superlative is **ki pi** after the noun: *Burj Khalifa kounye a se gratsyél ki pi wo nan mond*."
   ],
   "ex": [
    [
     "De tou yo monte nan yon wotè 83 mèt, yo gen yon longè 378 mèt epi gen de wout 3.50 m lajè.",
     "The two towers rise to a height of 83 meters, it's 378 meters long and it has two lanes of 3.50 m wide."
    ],
    [
     "Plis pase 60 bato kwazyè ap travèse dlo Galapagos yo avèk yon kapasite sòti nan 8 ak 100 pasaje.",
     "Over 60 cruise ships ply the Galapagos waters, ranging in size from 8 to 100 passengers."
    ],
    [
     "Apia se kapital Samoa. Vil lan sou il Upolu epi li gen yon popilasyon ki pi piti ke 40,000 moun.",
     "Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "Depi lò, gwosè ekonomi chinwa a te miltipliye pa 90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Batten te klase 190yèm sou lis 400 ameriken ki pi rich nan lane 2008, richès li estime a $2.3 milya dola.",
     "Batten was ranked 190th on the 2008 400 Richest Americans list with an estimated fortune of $2.3 billion."
    ],
    [
     "Gen omwen 15 moun ki mouri, yon chif ki ap kontinye monte.",
     "The death toll is at least 15, a figure which is expected to rise."
    ]
   ],
   "drills": [
    [
     "Say in Haitian Creole: More than 60 cruise ships cross the Galapagos waters.",
     [
      "Plis pase 60 bato kwazyè ap travèse dlo Galapagos yo."
     ]
    ],
    [
     "Say in Haitian Creole: Fewer than a thousand cases have been reported in humans.",
     [
      "Mwens yon milye ka te siyale lakay moun."
     ]
    ],
    [
     "Say in Haitian Creole: The clearance under the bridge is 15 metres.",
     [
      "Wotè lib la sou pon an se 15 mèt."
     ]
    ],
    [
     "Say in Haitian Creole: Each march lasts about 17 days.",
     [
      "Chak mach dire anviwon 17 jou."
     ]
    ],
    [
     "Say in Haitian Creole: Batten was ranked 190th on the list of the 400 richest Americans.",
     [
      "Batten te klase 190yèm sou lis 400 ameriken ki pi rich."
     ]
    ],
    [
     "Say in Haitian Creole: China exported more cars than Germany and surpassed the United States.",
     [
      "Lachin ekspòte plis machin pase Almay epi te depase Etazini."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Konbyen? Chif yo",
   "lines": [
    [
     "A",
     "Ki wotè pon an?",
     "What is the height of the bridge?"
    ],
    [
     "B",
     "Wotè lib la sou pon an se 15 mèt.",
     "The clearance under the bridge is 15 metres."
    ],
    [
     "A",
     "Epi de tou yo?",
     "And the two towers?"
    ],
    [
     "B",
     "De tou yo monte nan yon wotè 83 mèt, yo gen yon longè 378 mèt epi gen de wout 3.50 m lajè.",
     "The two towers rise to a height of 83 metres, it is 378 metres long and it has two lanes 3.50 m wide."
    ],
    [
     "A",
     "Konbyen moun ki ap viv nan vil la?",
     "How many people live in the town?"
    ],
    [
     "B",
     "Vil lan gen yon popilasyon ki pi piti ke 40,000 moun.",
     "The town has a population of just under 40,000."
    ],
    [
     "A",
     "Konbyen biyè yo koute?",
     "How much do the tickets cost?"
    ],
    [
     "B",
     "Majorite biyè yo vann ant ¥2,500 ak ¥130,000, biyè tipik yo koute anviron ¥7,000.",
     "Most tickets sell for between ¥2,500 and ¥130,000, with typical tickets costing around ¥7,000."
    ]
   ],
   "qs": [
    {
     "q": "What is the clearance under the bridge?",
     "a": [
      "15 metres",
      "15 m"
     ]
    },
    {
     "q": "How wide are the two lanes?",
     "a": [
      "3.50 metres each",
      "3.50 m"
     ]
    },
    {
     "q": "How much does a typical ticket cost?",
     "a": [
      "About ¥7,000",
      "Around 7,000 yen"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe in Haitian Creole (80 to 150 words) the figures for a place you know: its population, the height or length of a landmark, a typical price and how one number has changed over time. Be precise, and bound or soften each figure with omwen, plis pase, mwens, anviwon or ant … ak.",
   "sub": "A good answer gives at least four figures with units, uses a dimension noun (wotè, longè or lajè) with a number, marks at least one figure as approximate, one as a bound (plis pase, mwens, omwen or pi piti ke), one as a range (ant … ak), and describes one change with miltipliye pa or depase.",
   "use": [
    "popilasyon",
    "wotè",
    "anviwon"
   ],
   "model": [
    "Apia se kapital Samoa. Vil lan sou il Upolu epi li gen yon popilasyon ki pi piti ke 40,000 moun. Wotè lib la sou pon an se 15 mèt. Konstriksyon an te fini mwa dawout 2011, li pat louvri pou sikilasyon avan mwa mas 2017. Biyè tipik yo koute anviwon ¥7,000. Depi lò, gwosè ekonomi an te miltipliye pa 90.",
    "The model names the place, bounds the population with pi piti ke, gives a dimension with wotè and se, dates the construction, softens a price with anviwon and ends with a change expressed by miltipliye pa."
   ]
  }
 }
]);
