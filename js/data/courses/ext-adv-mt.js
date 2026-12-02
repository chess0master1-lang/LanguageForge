import { advBlock } from './_adv.js';

// Maltese B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MT = advBlock('mt', 25, [
 {
  "level": "A2",
  "title": "Il-belt hija kbira: describing places and things",
  "goal": "Describe a town, a room and everyday objects with adjectives that agree with the noun.",
  "can": [
   "Say Il-belt hija kbira and Il-belt hija żgħira",
   "Choose the feminine adjective: kbira, żgħira, dejqa, maħmuġa, tajba",
   "Describe where things are: Il-ktieb huwa fuq il-mejda"
  ],
  "words": [
   [
    "kbira",
    "big (feminine)",
    "adj"
   ],
   [
    "żgħira",
    "small (feminine)",
    "adj"
   ],
   [
    "dejqa",
    "narrow (feminine)",
    "adj"
   ],
   [
    "maħmuġa",
    "dirty (feminine)",
    "adj"
   ],
   [
    "divertenti",
    "fun, entertaining",
    "adj"
   ],
   [
    "tajba",
    "good (feminine)",
    "adj"
   ],
   [
    "toqba",
    "hole",
    "n"
   ],
   [
    "tazza",
    "glass, cup",
    "n"
   ],
   [
    "logħba",
    "game",
    "n"
   ],
   [
    "qoxra",
    "cover (of a book)",
    "n"
   ],
   [
    "ħamra",
    "red (feminine)",
    "adj"
   ],
   [
    "mejda",
    "table",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjective agreement: kbir and kbira",
   "summary": "An adjective agrees with its noun: Il-belt hija kbira means “The city is big”, with feminine kbira.",
   "body": [
    "Maltese has two grammatical genders, masculine and feminine. An adjective agrees with the noun it describes. **belt** (city) is feminine, so you say **Il-belt hija kbira** (The city is big) and **Il-belt hija żgħira** (The city is small): the linking pronoun is **hija** (she, it) and the adjective ends in **-a**.",
    "Many feminine adjectives are made by adding **-a** to the masculine: **kbir** becomes **kbira**, and **tajjeb** (good) becomes **tajba**. Compare **Ziri jrid ikel tajjeb** (Ziri wants good food), with masculine **ikel**, and the greeting **Il-ġurnata t-tajba** (Have a nice day), with feminine **ġurnata**. When the noun has the article, the adjective takes it too: **is-sena t-tajba**, **il-lejla t-tajba**.",
    "Some adjectives change their shape more. The masculine **dejjaq** (narrow) appears in “li huwa pjuttost baxx u dejjaq”, describing a cave, but a feminine noun gives **It-toqba hija dejqa** (The hole is narrow). In **Fejn hu l-ktieb bil-qoxra ħamra?** (Where is the book with the red cover?), **ħamra** agrees with feminine **qoxra**, not with **ktieb**. Learn each pair as you meet it.",
    "Masculine nouns use **huwa** or **hu**: **Il-ktieb huwa fuq il-mejda** (The book is on the table). Some adjectives ending in **-i** show no **-a** even with a feminine noun: **Il-logħba hija divertenti** (The game is fun). Other feminine examples to copy: **It-tazza hija maħmuġa** (The glass is dirty)."
   ],
   "ex": [
    [
     "Il-belt hija kbira.",
     "The city is big."
    ],
    [
     "Il-belt hija żgħira.",
     "The city is small."
    ],
    [
     "It-toqba hija dejqa.",
     "The hole is narrow."
    ],
    [
     "It-tazza hija maħmuġa.",
     "The glass is dirty."
    ],
    [
     "Ziri jrid ikel tajjeb.",
     "Ziri wants good food."
    ],
    [
     "Il-ġurnata t-tajba.",
     "Have a nice day."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: The city is big.",
     [
      "Il-belt hija kbira."
     ]
    ],
    [
     "Say in Maltese: The city is small.",
     [
      "Il-belt hija żgħira."
     ]
    ],
    [
     "Say in Maltese: The hole is narrow.",
     [
      "It-toqba hija dejqa."
     ]
    ],
    [
     "Say in Maltese: The glass is dirty.",
     [
      "It-tazza hija maħmuġa."
     ]
    ],
    [
     "Say in Maltese: The game is fun.",
     [
      "Il-logħba hija divertenti."
     ]
    ],
    [
     "Say in Maltese: The book is on the table.",
     [
      "Il-ktieb huwa fuq il-mejda."
     ]
    ]
   ],
   "mistake": [
    "Il-belt hija kbir.",
    "Il-belt hija kbira.",
    "belt is feminine, so the adjective takes the feminine form kbira."
   ]
  },
  "dialogue": {
   "title": "A small town, a messy flat",
   "lines": [
    [
     "A",
     "Il-belt hija kbira.",
     "The city is big."
    ],
    [
     "B",
     "Le, il-belt hija żgħira.",
     "No, the city is small."
    ],
    [
     "A",
     "Fejn hu l-ktieb bil-qoxra ħamra?",
     "Where is the book with the red cover?"
    ],
    [
     "B",
     "Il-ktieb huwa fuq il-mejda.",
     "The book is on the table."
    ],
    [
     "A",
     "It-tazza hija maħmuġa.",
     "The glass is dirty."
    ],
    [
     "B",
     "Mhux problema.",
     "No problem!"
    ],
    [
     "A",
     "Il-logħba hija divertenti.",
     "The game is fun."
    ],
    [
     "B",
     "Fuq din naqbel miegħek.",
     "I agree with you on this."
    ]
   ],
   "qs": [
    {
     "q": "Where is the book with the red cover?",
     "a": [
      "On the table",
      "on the table"
     ]
    },
    {
     "q": "Does B think the city is big?",
     "a": [
      "No, B says it is small",
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Ziri's evening",
   "kind": "Story",
   "paras": [
    [
     "Il-belt hija żgħira. Ziri dejjem joqgħod id-dar. Ziri jrid imur jiżfen.",
     "The city is small. Ziri always stays home. Ziri wants to go dancing."
    ],
    [
     "Ziri stieden lil Rima. Ziri jrid ikel tajjeb. Ziri jrid pizza tal-ġobon.",
     "Ziri invited Rima. Ziri wants good food. Ziri wants cheese pizza."
    ],
    [
     "Ziri jrid Rima tiġi d-dar. It-tazza hija maħmuġa. Il-logħba hija divertenti.",
     "Ziri wants Rima to come home. The glass is dirty. The game is fun."
    ]
   ],
   "qs": [
    {
     "q": "Whom did Ziri invite?",
     "a": [
      "Rima"
     ]
    },
    {
     "q": "What kind of pizza does Ziri want?",
     "a": [
      "Cheese pizza",
      "cheese"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your town and your room for a new friend. Say whether the town is big or small, where things are, and what something is like (dirty, fun, narrow).",
   "sub": "A good answer uses hija with feminine adjectives (kbira, żgħira, maħmuġa), huwa with masculine nouns, and one sentence with hemm or fuq.",
   "use": [
    "żgħira",
    "maħmuġa",
    "divertenti"
   ],
   "model": [
    "Il-belt hija żgħira. Hemm gżejjer fil-baħar. Il-ktieb huwa fuq il-mejda. It-tazza hija maħmuġa. Il-logħba hija divertenti.",
    "Each feminine noun takes hija and a feminine adjective, and the masculine ktieb takes huwa."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kien dejjem: what used to happen",
  "goal": "Describe past habits with kien + present-form verb and contrast them with a change that has happened.",
  "can": [
   "Say Ziri kien dejjem jirbaħ (Ziri always won)",
   "Contrast a present habit (dejjem jagħmel) with a past one (kien dejjem jiekol)",
   "Report a change with inbidel and waqqaf"
  ],
  "words": [
   [
    "jirbaħ",
    "wins (he)",
    "v"
   ],
   [
    "jiġri",
    "runs, jogs (he)",
    "v"
   ],
   [
    "jiekol",
    "eats (he)",
    "v"
   ],
   [
    "waħdu",
    "alone (he)",
    "adv"
   ],
   [
    "joqgħod",
    "stays, sits (he)",
    "v"
   ],
   [
    "inbidel",
    "changed (he)",
    "v"
   ],
   [
    "jinbidel",
    "change (he, after a verb)",
    "v"
   ],
   [
    "waqqaf",
    "stopped (he)",
    "v"
   ],
   [
    "it-tipjip",
    "smoking",
    "n"
   ],
   [
    "jiżfen",
    "dance (he, after a verb)",
    "v"
   ],
   [
    "issa",
    "now",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Past habits with kien + imperfect",
   "summary": "kien before a present-form verb puts a habit in the past: Ziri kien dejjem jirbaħ means “Ziri always won”.",
   "body": [
    "Maltese marks the difference between completed (perfective) and ongoing or repeated (imperfective) actions in the verb itself. To describe a habit or an ongoing action in the past, put **kien** (was) before the present-form verb: **Ziri kien dejjem jirbaħ** (Ziri always won), **Paul kien jilgħab Solitaire** (Paul was playing solitaire). The main verb keeps its present form, **jirbaħ**, **jilgħab**; only **kien** carries the past.",
    "Compare a present habit with a past one. **Ziri dejjem jagħmel dan** (Ziri always does this) has no **kien**; **Ziri kien dejjem jiekol waħdu** (Ziri always ate alone) does. In these examples **dejjem** (always) sits between **kien** and the verb.",
    "A single completed change uses the perfective form, without **kien**: **Ziri inbidel** (Ziri has changed), **Ziri waqqaf it-tipjip** (Ziri stopped smoking). Putting the two side by side lets you tell a before-and-after story: **Ziri kien dejjem joqgħod waħdu** … **Ziri inbidel**.",
    "After a verb such as **jrid** (wants) or **jista’** (can), the next verb also takes the present form: **Ziri jrid jinbidel** (Ziri wants to change), **Ziri jrid imur jiżfen** (Ziri wants to go dancing)."
   ],
   "ex": [
    [
     "Ziri kien dejjem jirbaħ.",
     "Ziri always won."
    ],
    [
     "Ziri kien dejjem jiekol waħdu.",
     "Ziri always ate alone."
    ],
    [
     "Paul kien jilgħab Solitaire.",
     "Paul was playing solitaire."
    ],
    [
     "Ziri dejjem jagħmel dan.",
     "Ziri always does this."
    ],
    [
     "Ziri waqqaf it-tipjip.",
     "Ziri stopped smoking."
    ],
    [
     "Ziri inbidel.",
     "Ziri has changed."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: Ziri always won.",
     [
      "Ziri kien dejjem jirbaħ."
     ]
    ],
    [
     "Say in Maltese: Ziri always ate alone.",
     [
      "Ziri kien dejjem jiekol waħdu."
     ]
    ],
    [
     "Say in Maltese: Ziri always sat alone.",
     [
      "Ziri kien dejjem joqgħod waħdu."
     ]
    ],
    [
     "Say in Maltese: Ziri always jogged.",
     [
      "Ziri kien dejjem jiġri."
     ]
    ],
    [
     "Say in Maltese: Ziri stopped smoking.",
     [
      "Ziri waqqaf it-tipjip."
     ]
    ],
    [
     "Say in Maltese: Ziri wants to change.",
     [
      "Ziri jrid jinbidel."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ziri has changed",
   "lines": [
    [
     "A",
     "Ziri inbidel.",
     "Ziri has changed."
    ],
    [
     "B",
     "Ziri kien dejjem joqgħod waħdu.",
     "Ziri always sat alone."
    ],
    [
     "A",
     "Issa Ziri jrid jara aktar.",
     "Now Ziri wants to see more."
    ],
    [
     "B",
     "Ziri waqqaf it-tipjip.",
     "Ziri stopped smoking."
    ],
    [
     "A",
     "Ziri kien dejjem jiġri.",
     "Ziri always jogged."
    ],
    [
     "B",
     "Ziri jrid imur jiżfen.",
     "Ziri wants to go dancing."
    ],
    [
     "A",
     "Ziri jista' jinbidel.",
     "Ziri can change."
    ],
    [
     "B",
     "Fuq din naqbel miegħek.",
     "I agree with you on this."
    ]
   ],
   "qs": [
    {
     "q": "What did Ziri stop doing?",
     "a": [
      "Smoking",
      "He stopped smoking"
     ]
    },
    {
     "q": "What did Ziri always do in the past, according to B?",
     "a": [
      "He sat alone",
      "sat alone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about someone you know who has changed. Say what they always used to do, what they have stopped, and what they want now.",
   "sub": "A good answer uses kien dejjem + present-form verb for old habits, a perfective verb (inbidel, waqqaf) for the change, and jrid + verb for the present.",
   "use": [
    "inbidel",
    "waħdu",
    "waqqaf"
   ],
   "model": [
    "Ziri inbidel. Ziri kien dejjem joqgħod waħdu. Ziri kien dejjem jiekol waħdu. Ziri waqqaf it-tipjip. Issa Ziri jrid jara aktar. Ziri jrid imur jiżfen.",
    "The model contrasts two past habits with a completed change and a present wish."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Qal li …: reporting what someone said or asked",
  "goal": "Report what someone said, asked or thinks with qal li, saqsieni and naħseb.",
  "can": [
   "Report speech with qal / qalet / qalu + li",
   "Say who was told or asked: qalli, saqsieni",
   "Say what you think or know: naħseb, naf li"
  ],
  "words": [
   [
    "qalli",
    "he told me",
    "v"
   ],
   [
    "saqsieni",
    "he asked me",
    "v"
   ],
   [
    "qalet",
    "she said, it said",
    "v"
   ],
   [
    "qalu",
    "they said",
    "v"
   ],
   [
    "jgħidu",
    "they say",
    "v"
   ],
   [
    "naħseb",
    "I think",
    "v"
   ],
   [
    "naf",
    "I know",
    "v"
   ],
   [
    "surmast",
    "headmaster",
    "n"
   ],
   [
    "mużiċist",
    "musician",
    "n"
   ],
   [
    "famuż",
    "famous",
    "adj"
   ],
   [
    "jinvestigaw",
    "they investigate",
    "v"
   ],
   [
    "imħallef",
    "judge",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech with li",
   "summary": "A verb of saying or knowing is followed by li and the reported clause: Naf li huwa mużiċist famuż means “I know that he is a famous musician”.",
   "body": [
    "To report what someone said or what you know, use the verb followed by **li** (that) and the reported clause: **Naf li huwa mużiċist famuż** (I know that he is a famous musician), **Huwa qalli li kien sejjer l-Amerika** (He told me he was going to America).",
    "The verb of saying agrees with the speaker: **qal** for he, as in **It-tabib qal hekk** (The doctor said that); **qalet** for she or a feminine noun, as in **In-Nejvi tal-Istati Uniti qalet ukoll li qed jinvestigaw l-inċident**; **qalu** for they, as in **Il-pulizija qalu li …**. The present forms are **jgħid** and **jgħidu**: **Ix-xjentisti jgħidu li …** (Scientists say that …).",
    "The person who was told or asked is attached to the verb: **qalli** is **qal** + “to me” (told me), and **saqsieni** means “asked me”. A question can be quoted directly after a colon: **Is-surmast saqsieni: “Meta se jiġi?”** (The headmaster asked me: “When is he coming?”).",
    "With **naħseb** (I think) the attested examples leave out **li**: **Naħseb xtrajna kull m'għandna bżonn** (I think we've bought everything we need) and **Naħseb għandi biżżejjed flus biex nixtri l-kompjuter li rrid**."
   ],
   "ex": [
    [
     "It-tabib qal hekk.",
     "The doctor said that."
    ],
    [
     "Huwa qalli li kien sejjer l-Amerika.",
     "He told me he was going to America."
    ],
    [
     "Is-surmast saqsieni: “Meta se jiġi?”",
     "The headmaster asked me: “When is he coming?”"
    ],
    [
     "In-Nejvi tal-Istati Uniti qalet ukoll li qed jinvestigaw l-inċident.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Naf li huwa mużiċist famuż.",
     "I know that he is a famous musician."
    ],
    [
     "Naħseb xtrajna kull m'għandna bżonn.",
     "I think we've bought everything we need."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: The doctor said that.",
     [
      "It-tabib qal hekk."
     ]
    ],
    [
     "Say in Maltese: He told me he was going to America.",
     [
      "Huwa qalli li kien sejjer l-Amerika."
     ]
    ],
    [
     "Say in Maltese: I know that he is a famous musician.",
     [
      "Naf li huwa mużiċist famuż."
     ]
    ],
    [
     "Say in Maltese: I think we've bought everything we need.",
     [
      "Naħseb xtrajna kull m'għandna bżonn."
     ]
    ],
    [
     "Say in Maltese: The headmaster asked me: “When is he coming?”",
     [
      "Is-surmast saqsieni: “Meta se jiġi?”"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is the musician going?",
   "lines": [
    [
     "A",
     "Naf li huwa mużiċist famuż.",
     "I know that he is a famous musician."
    ],
    [
     "B",
     "Huwa qalli li kien sejjer l-Amerika.",
     "He told me he was going to America."
    ],
    [
     "A",
     "Is-surmast saqsieni: “Meta se jiġi?”",
     "The headmaster asked me: “When is he coming?”"
    ],
    [
     "B",
     "Ma naf xejn.",
     "I don't know anything."
    ],
    [
     "A",
     "Ma naqbel ma' kważi xejn milli għadu kif qal Tom.",
     "I disagree with almost everything Tom just said."
    ],
    [
     "B",
     "Fuq din naqbel miegħek.",
     "I agree with you on this."
    ]
   ],
   "qs": [
    {
     "q": "Where did the musician say he was going?",
     "a": [
      "To America",
      "America"
     ]
    },
    {
     "q": "What did the headmaster ask?",
     "a": [
      "When he is coming",
      "When is he coming"
     ]
    }
   ]
  },
  "text": {
   "title": "News in brief",
   "kind": "Article",
   "paras": [
    [
     "Il-pulizija qalu li l-katavru deher li kien ilu hemm madwar ġurnata. In-Nejvi tal-Istati Uniti qalet ukoll li qed jinvestigaw l-inċident.",
     "Police said that the body appeared to have been there for about a day. The US Navy also said they were investigating the incident."
    ],
    [
     "Ix-xjentisti jgħidu li l-isplużjoni kkawżata mill-kolliżjoni kienet kbira. Iċ-Ċentru Nazzjonali tal-Uragani (NHC) jgħid li f’dan il-punt Jerry ma joħloq l-ebda theddida għall-art.",
     "Scientists say the explosion caused by the collision was massive. The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "L-imħallef qal lil Blake li kien “kważi inevitabbli” li se jintbagħat il-ħabs. Danielle Lantagne, esperta tan-NU dwar il-marda, qalet li t-tifqigħa kienet probabbilment ikkawżata mill-gwardjani tal-paċi.",
     "The judge told Blake it was “almost inevitable” he was going to be sent to jail. Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ]
   ],
   "qs": [
    {
     "q": "According to the police, how long had the body been there?",
     "a": [
      "About a day",
      "a day"
     ]
    },
    {
     "q": "What did the judge tell Blake?",
     "a": [
      "That jail was almost inevitable",
      "He would almost certainly be sent to jail"
     ]
    },
    {
     "q": "Which verb form reports what the scientists say?",
     "a": [
      "jgħidu"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Diġà, qatt ma, ilu: experiences and results",
  "goal": "Talk about what has already happened, what never happened and how long something has been the case.",
  "can": [
   "Say Diġà ktibt tliet ittri (I've already written three letters)",
   "Say never with qatt ma + perfective",
   "Say how long with ili / ilu / ilha"
  ],
  "words": [
   [
    "diġà",
    "already",
    "adv"
   ],
   [
    "ktibt",
    "I wrote, I have written",
    "v"
   ],
   [
    "ittri",
    "letters",
    "n"
   ],
   [
    "għoġobni",
    "I liked (it pleased me)",
    "v"
   ],
   [
    "pprotesta",
    "protested (he)",
    "v"
   ],
   [
    "ili",
    "I have been (for a time)",
    "particle"
   ],
   [
    "ilha",
    "she or it has been (for a time)",
    "particle"
   ],
   [
    "żżewwiġtha",
    "I married her",
    "v"
   ],
   [
    "tgħallimt",
    "I learned",
    "v"
   ],
   [
    "rkupra",
    "recovered (he)",
    "v"
   ],
   [
    "qatt",
    "never, ever",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Results and experience: diġà, qatt ma, ilu",
   "summary": "diġà with a perfective verb says “already”: Diġà ktibt tliet ittri means “I've already written three letters”.",
   "body": [
    "Maltese has no separate “have done” tense: the perfective form covers both “I wrote” and “I have written”. **Ziri inbidel** is “Ziri has changed”, while **Ziri qara** is “Ziri read”. Add **diġà** (already) to stress a result: **Diġà ktibt tliet ittri** (I've already written three letters).",
    "For “never”, use **qatt ma** before the verb: **Ziri qatt ma pprotesta** (Ziri never protested). With **għoġob** (to please) the person who likes is attached to the verb: **Qatt ma għoġobni l-bioloġija** (I never liked biology; literally, biology never pleased me).",
    "To say how long something has been so, use **ili** (I), **ilu** (he, it) or **ilha** (she, it, feminine): **Apia … ilha l-kapitali uffiċjali tas-Samoa mill-1959** (Apia has been the official capital of Samoa since 1959). In the past, add **kont** or **kien**: **Kont ili nafha għaxar snin meta żżewwiġtha** (I had known her for ten years when I married her); **il-katavru deher li kien ilu hemm madwar ġurnata** (the body appeared to have been there for about a day).",
    "**kien** + a perfective verb gives “had done”: **Il-pazjent kien mar in-Niġerja** (The patient had been to Nigeria)."
   ],
   "ex": [
    [
     "Diġà ktibt tliet ittri.",
     "I've already written three letters."
    ],
    [
     "Qatt ma għoġobni l-bioloġija.",
     "I never liked biology."
    ],
    [
     "Ziri qatt ma pprotesta.",
     "Ziri never protested."
    ],
    [
     "Kont ili nafha għaxar snin meta żżewwiġtha.",
     "I had known her for ten years when I married her."
    ],
    [
     "Apia twaqqfet f'nofs is-seklu dsatax u ilha l-kapitali uffiċjali tas-Samoa mill-1959.",
     "Apia was founded in the 1850s and has been the official capital of Samoa since 1959."
    ],
    [
     "Il-pazjent kien mar in-Niġerja, fejn kienu seħħew xi każijiet tal-virus tal-Ebola.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: I've already written three letters.",
     [
      "Diġà ktibt tliet ittri."
     ]
    ],
    [
     "Say in Maltese: Ziri never protested.",
     [
      "Ziri qatt ma pprotesta."
     ]
    ],
    [
     "Say in Maltese: I never liked biology.",
     [
      "Qatt ma għoġobni l-bioloġija."
     ]
    ],
    [
     "Say in Maltese: I learned everything from her.",
     [
      "Tgħallimt kollox mingħandha."
     ]
    ],
    [
     "Say in Maltese: Ziri recovered.",
     [
      "Ziri rkupra."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What have you done today?",
   "lines": [
    [
     "A",
     "Ħriġt?",
     "Did you go out?"
    ],
    [
     "B",
     "Mort tixtri. Naħseb xtrajna kull m'għandna bżonn.",
     "I went shopping. I think we've bought everything we need."
    ],
    [
     "A",
     "Diġà ktibt tliet ittri.",
     "I've already written three letters."
    ],
    [
     "B",
     "Ziri rkupra?",
     "Has Ziri recovered?"
    ],
    [
     "A",
     "Ziri rkupra. Ziri reġa’ mar.",
     "Ziri has recovered. Ziri has gone back."
    ],
    [
     "B",
     "Narak għada.",
     "See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did B do?",
     "a": [
      "Went shopping",
      "B went shopping"
     ]
    },
    {
     "q": "How many letters has A written?",
     "a": [
      "Three",
      "3"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Meta, imbagħad, wara: telling events in order",
  "goal": "Tell a short story in order with meta, imbagħad, wara and qabel.",
  "can": [
   "Set the scene with meta + perfective",
   "Move the story on with imbagħad / u mbagħad",
   "Place events with wara dan, wara l-kolazzjon, qabel"
  ],
  "words": [
   [
    "imbagħad",
    "then, after that",
    "adv"
   ],
   [
    "wasal",
    "arrived (he)",
    "v"
   ],
   [
    "sploda",
    "exploded (he, it)",
    "v"
   ],
   [
    "lkoll",
    "all (of us)",
    "pron"
   ],
   [
    "morna",
    "we went",
    "v"
   ],
   [
    "norqdu",
    "(we) sleep",
    "v"
   ],
   [
    "ngħaqad",
    "joined (he)",
    "v"
   ],
   [
    "dam",
    "stayed, lasted (he)",
    "v"
   ],
   [
    "rebaħ",
    "won, defeated (he)",
    "v"
   ],
   [
    "ħabbat",
    "knocked (he)",
    "v"
   ],
   [
    "stieden",
    "invited (he)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing a narrative",
   "summary": "meta with a perfective verb sets up an event: Meta wasal l-uffiċjal, l-appartament sploda means “When the official arrived, the apartment exploded”.",
   "body": [
    "**meta** (when) with a perfective verb sets the time for the main event: **Meta wasal l-uffiċjal, l-appartament sploda** (When the official arrived, the apartment exploded). In the first half the verb comes before its subject (**wasal l-uffiċjal**); in the second the subject comes first (**l-appartament sploda**): both orders occur.",
    "**imbagħad** (then) moves the story on and often opens the sentence with a comma: **Imbagħad, Maroochydore rebaħ lil Caboolture fil-Finali Preliminari** (Maroochydore then defeated Caboolture in the Preliminary Final). After **u** it is written **mbagħad**: “… ġiet imħassra mill-Kamra tar-Rappreżentanti u mbagħad it-Tnejn ġiet mgħoddija …”.",
    "**wara** (after) and **qabel** (before) take a noun or **dan** (this): **Aħna lkoll morna norqdu wara dan** (We all went to sleep after that), **Ziri dejjem jaħsel snienu wara l-kolazzjon**, **Qabel “The Simpsons” Simon ħadem fuq diversi programmi**.",
    "Link two past events with **u** and mark the end point with **sa** (until): **Huwa ngħaqad magħhom fl-1945 u dam sal-1958** (He joined them in 1945 and stayed until 1958)."
   ],
   "ex": [
    [
     "Meta wasal l-uffiċjal, l-appartament sploda.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Aħna lkoll morna norqdu wara dan.",
     "We all went to sleep after that."
    ],
    [
     "Huwa ngħaqad magħhom fl-1945 u dam sal-1958.",
     "He joined them in 1945 and stayed until 1958."
    ],
    [
     "Imbagħad, Maroochydore rebaħ lil Caboolture fil-Finali Preliminari.",
     "Maroochydore then defeated Caboolture in the Preliminary Final."
    ],
    [
     "Ziri dejjem jaħsel snienu wara l-kolazzjon.",
     "Ziri always brushes his teeth after breakfast."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: When the official arrived, the apartment exploded.",
     [
      "Meta wasal l-uffiċjal, l-appartament sploda."
     ]
    ],
    [
     "Say in Maltese: We all went to sleep after that.",
     [
      "Aħna lkoll morna norqdu wara dan."
     ]
    ],
    [
     "Say in Maltese: He joined them in 1945 and stayed until 1958.",
     [
      "Huwa ngħaqad magħhom fl-1945 u dam sal-1958."
     ]
    ],
    [
     "Say in Maltese: Ziri arrived.",
     [
      "Ziri wasal."
     ]
    ],
    [
     "Say in Maltese: Ziri knocked.",
     [
      "Ziri ħabbat il-bieb."
     ]
    ],
    [
     "Say in Maltese: Ziri invited Rima.",
     [
      "Ziri stieden lil Rima."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "And then?",
   "lines": [
    [
     "A",
     "Ziri wasal.",
     "Ziri arrived."
    ],
    [
     "B",
     "U mbagħad?",
     "And then?"
    ],
    [
     "A",
     "Ziri ħabbat il-bieb.",
     "Ziri knocked."
    ],
    [
     "B",
     "Imbagħad?",
     "Then?"
    ],
    [
     "A",
     "Ziri ra Rima u Ziri stieden lil Rima.",
     "Ziri saw Rima and Ziri invited Rima."
    ],
    [
     "B",
     "U wara?",
     "And after that?"
    ],
    [
     "A",
     "Aħna lkoll morna norqdu wara dan.",
     "We all went to sleep after that."
    ],
    [
     "B",
     "Narak għada.",
     "See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did Ziri do after he arrived?",
     "a": [
      "He knocked",
      "knocked on the door"
     ]
    },
    {
     "q": "What did everyone do at the end?",
     "a": [
      "They went to sleep",
      "went to sleep"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Minħabba and peress li: cause and effect",
  "goal": "Explain causes and results across sentences with minħabba, peress li, wassal għal and linking phrases.",
  "can": [
   "Give a cause with minħabba + noun and peress li + clause",
   "Say what led to what: wassal / wasslet għal, kkaġuna",
   "Link sentences with Allura, Bħala riżultat ta’ dan, Sa minn dakinhar"
  ],
  "words": [
   [
    "minħabba",
    "because of",
    "prep"
   ],
   [
    "peress li",
    "since, as",
    "conj"
   ],
   [
    "wassal",
    "led (to) (he, it)",
    "v"
   ],
   [
    "wasslet",
    "led (to) (she, it)",
    "v"
   ],
   [
    "kkaġuna",
    "caused (he, it)",
    "v"
   ],
   [
    "allura",
    "so, therefore",
    "adv"
   ],
   [
    "dakinhar",
    "that day, then",
    "adv"
   ],
   [
    "kiber",
    "grew (he, it)",
    "v"
   ],
   [
    "imutu",
    "(they) die",
    "v"
   ],
   [
    "għoljin",
    "high (plural)",
    "adj"
   ],
   [
    "kunflitt",
    "conflict",
    "n"
   ],
   [
    "alka",
    "algae",
    "n"
   ],
   [
    "ħut",
    "fish",
    "n"
   ]
  ],
  "grammar": {
   "title": "Expressing cause and effect",
   "summary": "minħabba introduces a cause: Il-ħut spiss imutu minħabba konċentrazzjonijiet għoljin tat-tossina fl-ilma means “Fish often die because of the high concentrations of the toxin in the waters”.",
   "body": [
    "**minħabba** (because of) is followed in these examples by a noun phrase: **Il-ħut spiss imutu minħabba konċentrazzjonijiet għoljin tat-tossina fl-ilma**; **Il-labra tal-azzar titla' fil-wiċċ tal-ilma minħabba t-tensjoni tas-superfiċje** (The steel needle floats on top of the water because of surface tension).",
    "**peress li** (since, as) introduces a full clause with its own verb, often at the start: **Peress li kien hemm rispons limitat għal din it-tattika, il-Ġermanja stenniet rispons simili …**. It can also follow the main clause: “… peress li l-ammirali kienu jibżgħu li jegħrqu minħabba attakk bl-ajru Ġermaniż”, where both connectors appear together.",
    "To make the effect the verb, use **wassal għal** (led to), which agrees with its subject: masculine **dan il-kunflitt wassal għall-ħolqien …**, feminine **L-irritazzjoni tal-komunità wasslet għal sforzi attwali …**. **kkaġuna** means “caused”: **l-istess temp ħażin li kkaġuna l-inżul abortit**.",
    "Across sentences, open the second sentence with a linking phrase: **Allura,** (so) as in **Allura, huwa probabbli li n-notazzjoni ġiet miżjuda sempliċement bħala tikketta**; **Bħala riżultat ta’ dan,** (as a result of this); **Sa minn dakinhar,** (since then) as in **Sa minn dakinhar, id-daqs ekonomiku taċ-Ċina kiber b’90 darba**."
   ],
   "ex": [
    [
     "Il-ħut spiss imutu minħabba konċentrazzjonijiet għoljin tat-tossina fl-ilma.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Peress li kien hemm rispons limitat għal din it-tattika, il-Ġermanja stenniet rispons simili għall-gwerra sottomarina tagħha mingħajr restrizzjonijiet.",
     "Since there was limited response to this tactic, Germany expected a similar response to its unrestricted submarine warfare."
    ],
    [
     "Fl-1994, dan il-kunflitt wassal għall-ħolqien tar-Repubblika tat-Transnistrija awtoproklamata fil-Lvant tal-Moldova, li għandha l-gvern u l-munita tagħha stess iżda ma hi rikonoxxuta minn ebda pajjiż membru tan-NU.",
     "In 1994, this conflict led to the creation of the self-proclaimed Transnistria Republic in eastern Moldova, which has its own government and currency but is not recognised by any UN member country."
    ],
    [
     "It-tfittxija kienet imxekkla mill-istess temp ħażin li kkaġuna l-inżul abortit.",
     "The search had been hampered by the same bad weather that had caused the aborted landing."
    ],
    [
     "Sa minn dakinhar, id-daqs ekonomiku taċ-Ċina kiber b’90 darba.",
     "Since then, China's economic size has grown by 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Il-ħut spiss imutu minħabba konċentrazzjonijiet għoljin tat-tossina fl-ilma."
     ]
    ],
    [
     "Say in Maltese: The steel needle floats on top of the water because of surface tension.",
     [
      "Il-labra tal-azzar titla' fil-wiċċ tal-ilma minħabba t-tensjoni tas-superfiċje."
     ]
    ],
    [
     "Say in Maltese: Since then, China's economic size has grown by 90 times.",
     [
      "Sa minn dakinhar, id-daqs ekonomiku taċ-Ċina kiber b’90 darba."
     ]
    ],
    [
     "Say in Maltese: So, it is likely that the notation was added simply as a label.",
     [
      "Allura, huwa probabbli li n-notazzjoni ġiet miżjuda sempliċement bħala tikketta."
     ]
    ],
    [
     "Say in Maltese: So the fish die because of the algae?",
     [
      "Allura, il-ħut imutu minħabba l-alka?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why are the fish dying?",
   "lines": [
    [
     "A",
     "Il-ħut spiss imutu minħabba konċentrazzjonijiet għoljin tat-tossina fl-ilma.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "B",
     "L-alka tipproduċi newrotossina li tista’ tiddiżattiva n-nervituri kemm fil-bnedmin kif ukoll fil-ħut.",
     "The algae produces a neurotoxin that can disable nerves in both humans and fish."
    ],
    [
     "A",
     "Allura, il-ħut imutu minħabba l-alka?",
     "So the fish die because of the algae?"
    ],
    [
     "B",
     "Le, mhux biss minħabba l-alka.",
     "No, not only because of the algae."
    ],
    [
     "A",
     "Dan jidher sensibbli.",
     "That seems sensible."
    ],
    [
     "B",
     "Fuq din naqbel miegħek.",
     "I agree with you on this."
    ]
   ],
   "qs": [
    {
     "q": "What does the algae produce?",
     "a": [
      "A neurotoxin",
      "neurotoxin"
     ]
    },
    {
     "q": "Does B think the algae is the only cause?",
     "a": [
      "No",
      "No, not the only cause"
     ]
    }
   ]
  },
  "text": {
   "title": "The war at sea",
   "kind": "Article",
   "paras": [
    [
     "Meta bdiet il-gwerra, huma vvjaġġaw l-aktar fuq il-wiċċ tal-baħar, iżda hekk kif ir-radar beda jiżviluppa u jsir aktar preċiż is-sottomarini ġew sfurzati jidħlu taħt l-ilma biex jevitaw li jidhru. Peress li kien hemm rispons limitat għal din it-tattika, il-Ġermanja stenniet rispons simili għall-gwerra sottomarina tagħha mingħajr restrizzjonijiet.",
     "In the beginning of the war they mostly travelled on top of the sea, but as radar began developing and becoming more accurate the submarines were forced to go under water to avoid being seen. Since there was limited response to this tactic, Germany expected a similar response to its unrestricted submarine warfare."
    ],
    [
     "Madankollu, kien hemm verament ftit vapuri tar-Royal Navy li kienu bbażati ħdejn ir-rotot ta’ invażjoni probabbli peress li l-ammirali kienu jibżgħu li jegħrqu minħabba attakk bl-ajru Ġermaniż. Kieku fallew l-Alleati, il-Ġermanja probabbilment kienet tkun kapaċi tegħleb lill-Gran Brittanja bħal ma għamlet lill-bqija tal-Ewropa.",
     "However, very few Royal Navy ships were based near the likely invasion routes as the admirals were afraid they would be sunk by German air attack. Had the Allies failed, Germany probably would have been able to conquer Britain as it had the rest of Europe."
    ],
    [
     "L-affarijiet ma marrux tajjeb għat-Taljani fl-Afrika ta' Fuq kważi mill-bidu. Fi żmien ġimgħa mid-dikjarazzjoni tal-gwerra tal-Italja, fl-10 ta' Ġunju tal-1940, l-11th Hussars Brittaniċi kienu ħatfu l-Fortizza Capuzzo fil-Libja.",
     "Things did not go well for the Italians in North Africa almost from the start. Within a week of Italy's declaration of war on June 10, 1940, the British 11th Hussars had seized Fort Capuzzo in Libya."
    ]
   ],
   "qs": [
    {
     "q": "Why were the submarines forced to go under water?",
     "a": [
      "Because radar became more accurate",
      "to avoid being seen"
     ]
    },
    {
     "q": "Why were few Royal Navy ships near the invasion routes?",
     "a": [
      "The admirals feared German air attack",
      "fear of German air attack"
     ]
    },
    {
     "q": "Which connector in paragraph 2 introduces a clause of cause?",
     "a": [
      "peress li"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short explanation of a problem in nature and its causes, for a school newsletter. Say what happens, why it happens and what follows from it.",
   "sub": "A good answer gives one cause with minħabba + noun, explains a mechanism, and draws a conclusion with Allura.",
   "use": [
    "minħabba",
    "allura",
    "imutu"
   ],
   "model": [
    "Il-ħut spiss imutu minħabba konċentrazzjonijiet għoljin tat-tossina fl-ilma. L-alka tipproduċi newrotossina li tista’ tiddiżattiva n-nervituri kemm fil-bnedmin kif ukoll fil-ħut. Allura, il-ħut imutu minħabba l-alka. Dan jidher sensibbli.",
    "The model states an effect, explains the cause and closes with an Allura conclusion."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Billi and biex: describing processes",
  "goal": "Describe how something works or is done with billi + verb, biex and generic “you” instructions.",
  "can": [
   "Say how something happens with billi + verb: billi tibgħat, billi għamu",
   "Give steps with L-ewwel and generic tuża, trid",
   "Say what something is used for: jintużaw biex, jużaw … biex"
  ],
  "words": [
   [
    "billi",
    "by (doing); since",
    "conj"
   ],
   [
    "għamu",
    "(they) swam",
    "v"
   ],
   [
    "taru",
    "(they) flew",
    "v"
   ],
   [
    "jintużaw",
    "(they) are used",
    "v"
   ],
   [
    "jużaw",
    "(they) use",
    "v"
   ],
   [
    "tuża",
    "you use",
    "v"
   ],
   [
    "tikseb",
    "you get, you obtain",
    "v"
   ],
   [
    "iżżomm",
    "(it) keeps, maintains",
    "v"
   ],
   [
    "tibgħat",
    "(she, it) sends",
    "v"
   ],
   [
    "mitfi",
    "switched off",
    "adj"
   ],
   [
    "maqlugħ",
    "disconnected, pulled out",
    "adj"
   ],
   [
    "iċċekkja",
    "check (command)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Means and procedure: billi + verb",
   "summary": "billi with a verb says how something is done: … żżomm l-omeostasi billi tibgħat impulsi … means “… maintains homeostasis by sending impulses …”.",
   "body": [
    "**billi** + a verb says by what means something happens, where English uses “by …-ing”. The verb after **billi** agrees with the subject: **Is-Sistema Nervuża żżomm l-omeostasi billi tibgħat impulsi tan-nervituri mal-ġisem kollu** (The Nervous System maintains homeostasis by sending nerve impulses through the body): feminine **Sistema** gives **tibgħat**.",
    "The verb after **billi** also follows the time of the main verb. In a past statement it is perfective: **L-annimali kollha … ġew hawn billi għamu, taru jew ifflowtjaw s'hawnhekk** (All animals … came here either by swimming, flying or floating): **għamu**, **taru** are “they swam”, “they flew”. Note that **billi** can also mean “since, because”; the context decides.",
    "Instructions often use the generic “you” form of the verb: **Fuq l-accordion, biex tikseb iktar volum, tuża l-minfaħ b’iktar pressjoni jew veloċità** (to get extra volume, you use the bellows …). **trid** + verb gives a required step: **Biex tiċċekkja l-vittma, l-ewwel trid tistħarreġ il-post** (To check the victim, you must first survey the scene). A procedure can open with **L-ewwel,** (first): **L-ewwel, l-iswiċċ għall-bozza jrid ikun mitfi jew il-kejbil ikun maqlugħ**.",
    "To say what a tool is for, use **jintużaw biex** (are used to) or **jużaw … biex** (use … to): **Il-kompjuters illum jintużaw biex jimmanipulaw stampi u vidjows**; **Il-golf hija logħba fejn il-plejers jużaw klabbs biex jitfgħu l-blalen fit-toqob**."
   ],
   "ex": [
    [
     "L-annimali kollha li oriġinarjament waslu fil-gżejjer ġew hawn billi għamu, taru jew ifflowtjaw s'hawnhekk.",
     "All animals that originally arrived in the islands came here either by swimming, flying or floating."
    ],
    [
     "Il-kompjuters illum jintużaw biex jimmanipulaw stampi u vidjows.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "Il-golf hija logħba fejn il-plejers jużaw klabbs biex jitfgħu l-blalen fit-toqob.",
     "Golf is a game in which players use clubs to hit balls into holes."
    ],
    [
     "Fuq l-accordion, biex tikseb iktar volum, tuża l-minfaħ b’iktar pressjoni jew veloċità.",
     "On the accordion, to get extra volume, you use the bellows with more pressure or speed."
    ],
    [
     "L-ewwel, l-iswiċċ għall-bozza jrid ikun mitfi jew il-kejbil ikun maqlugħ.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ]
   ],
   "drills": [
    [
     "Say in Maltese: Computers today are used to manipulate pictures and videos.",
     [
      "Il-kompjuters illum jintużaw biex jimmanipulaw stampi u vidjows."
     ]
    ],
    [
     "Say in Maltese: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "L-ewwel, l-iswiċċ għall-bozza jrid ikun mitfi jew il-kejbil ikun maqlugħ."
     ]
    ],
    [
     "Say in Maltese: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Biex tiċċekkja l-vittma, l-ewwel trid tistħarreġ il-post biex tiżgura s-sikurezza tiegħek."
     ]
    ],
    [
     "Say in Maltese: Check the label for specific first aid instructions for that specific poison.",
     [
      "Iċċekkja t-tikketta għal struzzjonijiet speċifiċi tal-ewwel għajnuna għal dak il-velenu speċifiku."
     ]
    ],
    [
     "Say in Maltese: Golf is a game in which players use clubs to hit balls into holes.",
     [
      "Il-golf hija logħba fejn il-plejers jużaw klabbs biex jitfgħu l-blalen fit-toqob."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How does it work?",
   "lines": [
    [
     "A",
     "Kif ġew hawn l-annimali?",
     "How did the animals get here?"
    ],
    [
     "B",
     "L-annimali kollha li oriġinarjament waslu fil-gżejjer ġew hawn billi għamu, taru jew ifflowtjaw s'hawnhekk.",
     "All animals that originally arrived in the islands came here either by swimming, flying or floating."
    ],
    [
     "A",
     "Is-Sistema Nervuża?",
     "And the nervous system?"
    ],
    [
     "B",
     "Is-Sistema Nervuża żżomm l-omeostasi billi tibgħat impulsi tan-nervituri mal-ġisem kollu biex iżżomm il-fluss tad-demm għaddej kif ukoll mhux disturbat.",
     "The Nervous System maintains homeostasis by sending nerve impulses through out the body to keep the flow of blood going as well as undisturbed."
    ],
    [
     "A",
     "Il-kompjuters?",
     "And computers?"
    ],
    [
     "B",
     "Il-kompjuters illum jintużaw biex jimmanipulaw stampi u vidjows.",
     "Computers today are used to manipulate pictures and videos."
    ]
   ],
   "qs": [
    {
     "q": "How did the animals reach the islands?",
     "a": [
      "By swimming, flying or floating",
      "swimming, flying or floating"
     ]
    },
    {
     "q": "How does the nervous system maintain homeostasis?",
     "a": [
      "By sending nerve impulses",
      "by sending impulses through the body"
     ]
    }
   ]
  }
 }
]);
