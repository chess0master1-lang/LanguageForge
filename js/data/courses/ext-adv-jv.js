import { advBlock } from './_adv.js';

// Javanese B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JV = advBlock('jv', 25, [
 {
  "level": "A2",
  "title": "Omahé abang: describing people and things",
  "goal": "Describe what a person, animal or thing is like, using the possessive -é and ketokané (seems, looks).",
  "can": [
   "Describe a thing with noun + -é + adjective: Omahé abang",
   "Say how someone looks with ketokané: Tom ketokané kesel banget",
   "Name colours with werna: Bukuné werna wungu"
  ],
  "words": [
   [
    "tatag",
    "assertive, firm",
    "adj"
   ],
   [
    "ketokané",
    "seems, looks (as if)",
    "adv"
   ],
   [
    "werna",
    "colour",
    "n"
   ],
   [
    "wungu",
    "purple",
    "adj"
   ],
   [
    "putih",
    "white",
    "adj"
   ],
   [
    "ireng",
    "black",
    "adj"
   ],
   [
    "lanang",
    "male",
    "adj"
   ],
   [
    "wadon",
    "female",
    "adj"
   ],
   [
    "sopan",
    "polite",
    "adj"
   ],
   [
    "loro-loroné",
    "both of them",
    "phrase"
   ],
   [
    "asuné",
    "the dog, his or her dog",
    "n"
   ],
   [
    "enom",
    "young",
    "adj"
   ],
   [
    "akèh",
    "many, a lot",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing with -é and ketokané",
   "summary": "Javanese puts the adjective straight after the noun, with no word for is: Omahé abang (The house is red).",
   "body": [
    "To say what something is like, name the thing and follow it with the adjective. There is no verb for is: **Omahé abang** means The house is red, and **Kopiné adhem** means The coffee is cold.",
    "The ending **-é** (after a vowel **-né**) points to a known thing, the one we are talking about or someone's: **omah** becomes **omahé**, **kopi** becomes **kopiné**, **buku** becomes **bukuné**. In **Bukuné werna wungu** (The book is purple) the colour is introduced with **werna**, colour.",
    "For people, the same pattern works with a pronoun or a name: **Dhèwèké tatag** means She is assertive. To say how someone seems rather than what they are, add **ketokané**: **Tom ketokané kesel banget** means Tom seemed to be very tired. **banget** after an adjective means very.",
    "To describe two things at once use **loro-loroné**, both: **Omahé loro-loroné putih** means Both houses are white. To ask which of two qualities applies, join them with **ta** (or): **Asu iku lanang ta wadon?** means Is that dog male or female?"
   ],
   "ex": [
    [
     "Omahé abang.",
     "The house is red."
    ],
    [
     "Bukuné werna wungu.",
     "The book is purple."
    ],
    [
     "Dhèwèké tatag.",
     "She is assertive."
    ],
    [
     "Tom ketokané kesel banget.",
     "Tom seemed to be very tired."
    ],
    [
     "Omahé loro-loroné putih.",
     "Both houses are white."
    ],
    [
     "Asu iku lanang ta wadon?",
     "Is that dog male or female?"
    ]
   ],
   "drills": [
    [
     "Say in Javanese: The house is red.",
     [
      "Omahé abang."
     ]
    ],
    [
     "Say in Javanese: The book is purple.",
     [
      "Bukuné werna wungu."
     ]
    ],
    [
     "Say in Javanese: She is assertive.",
     [
      "Dhèwèké tatag."
     ]
    ],
    [
     "Say in Javanese: Tom seemed to be very tired.",
     [
      "Tom ketokané kesel banget."
     ]
    ],
    [
     "Say in Javanese: Both houses are white.",
     [
      "Omahé loro-loroné putih."
     ]
    ],
    [
     "Ask in Javanese: Is that dog male or female?",
     [
      "Asu iku lanang ta wadon?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Iki sapa?",
   "lines": [
    [
     "A",
     "Iki sapa?",
     "Who is this?"
    ],
    [
     "B",
     "Iki bapakku. Jenengé Tom.",
     "This is my father. His name is Tom."
    ],
    [
     "A",
     "Tom ketokané kesel banget.",
     "Tom seems very tired."
    ],
    [
     "B",
     "Ya iya. Dhèwèké nembé ana gawé.",
     "Of course. He has been very busy."
    ],
    [
     "A",
     "Dhéwéké duwé asu?",
     "Does he have a dog?"
    ],
    [
     "B",
     "Ya. Asuné ireng.",
     "Yes. His dog is black."
    ],
    [
     "A",
     "Asu iku lanang ta wadon?",
     "Is that dog male or female?"
    ],
    [
     "B",
     "Wadon.",
     "Female."
    ]
   ],
   "qs": [
    {
     "q": "What is the father's name?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Why does Tom look tired?",
     "a": [
      "He has been very busy",
      "he has been busy"
     ]
    },
    {
     "q": "What colour is the dog?",
     "a": [
      "black"
     ]
    },
    {
     "q": "Is the dog male or female?",
     "a": [
      "female"
     ]
    }
   ]
  },
  "text": {
   "title": "Kancaku Ann",
   "kind": "Story",
   "paras": [
    [
     "Ann nduwé kanca akèh. Dhèwèké tatag lan sopan. Dhèwèké tansah mèsem.",
     "Ann has lots of friends. She is assertive and polite. She always smiles."
    ],
    [
     "Omahé abang. Ann duwé asu, asuné ireng lan gedhé.",
     "Her house is red. Ann has a dog; the dog is black and big."
    ],
    [
     "Wingi Ann ketokané kesel banget, amarga dhèwèké nembé ana gawé.",
     "Yesterday Ann seemed very tired, because she had been very busy."
    ]
   ],
   "qs": [
    {
     "q": "Does Ann have many friends?",
     "a": [
      "yes",
      "yes, lots"
     ]
    },
    {
     "q": "What colour is Ann's house?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Why did Ann look tired yesterday?",
     "a": [
      "she had been very busy",
      "she had been busy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a person you know and one thing they own: what they are like, how they looked recently and what colour their house, book or animal is.",
   "sub": "A good answer names the person, uses two or three adjectives after nouns with -é, one sentence with ketokané and one colour with werna.",
   "use": [
    "tatag",
    "ketokané",
    "werna"
   ],
   "model": [
    "Iki bapakku. Jenengé Tom. Dhèwèké tatag lan sopan. Omahé putih lan bukuné werna wungu. Dhèwèké duwé asu, asuné ireng. Wingi dhèwèké ketokané kesel banget.",
    "The model introduces the person, describes character and possessions with -é, and ends with how he seemed."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Banjur, nalika, sabubare: telling events in order",
  "goal": "Narrate a sequence of past events, linking them with banjur, nalika, sabubare and sakdurungé.",
  "can": [
   "Chain actions with banjur: mbukak kerdusé banjur ngetokaké bal",
   "Set one event against another with nalika and sabubare",
   "Place events in the past with time words, not verb endings: Wingi udan"
  ],
  "words": [
   [
    "banjur",
    "then, and then",
    "adv"
   ],
   [
    "nalika",
    "when, while",
    "conj"
   ],
   [
    "sabubare",
    "after",
    "conj"
   ],
   [
    "sadurunge",
    "before",
    "conj"
   ],
   [
    "sakdurungé",
    "before",
    "conj"
   ],
   [
    "sabanjuré",
    "next, the following",
    "adj"
   ],
   [
    "tekan",
    "to arrive",
    "v"
   ],
   [
    "ngetokaké",
    "to take out",
    "v"
   ],
   [
    "dipindhah",
    "to be moved, to be transferred",
    "v"
   ],
   [
    "akhire",
    "finally, eventually",
    "adv"
   ],
   [
    "mariné",
    "after, as soon as (something) ends",
    "conj"
   ],
   [
    "diangkut",
    "to be transported",
    "v"
   ],
   [
    "ngentèni",
    "to wait for",
    "v"
   ],
   [
    "dicolong",
    "to be stolen",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: banjur, nalika, sabubare",
   "summary": "banjur links one action to the next: Bu guru mbukak kerdusé banjur ngetokaké bal (The teacher opened the box and took out a ball).",
   "body": [
    "Javanese verbs do not change for past time (WALS: no past tense), so a story is placed in the past by time words such as **wingi** (yesterday) or **mau bengi** (last night): **Wingi udan** means It rained yesterday, and **Mau bengi montorku dicolong** means My car was stolen last night.",
    "To say what happened next, put **banjur** (then) between the two actions: **Bu guru mbukak kerdusé banjur ngetokaké bal** means The teacher opened the box and took out a ball. **Banjur** can also open a new sentence: **Banjur dheweke dipindhah menyang Rumah Sakit Addenbrooke ning Cambridge** means He was then moved to Addenbrooke's Hospital in Cambridge.",
    "**Nalika** (when) introduces the background event, and the main event follows after a comma: **Nalika pulisi tekan, rusun kuwi njebluk** means When the police arrived, the apartment exploded.",
    "**Sabubare** (after) can stand before a clause or before a noun: **Sabubare tabrakan iku kadadeyan, Gibson diangkut menyang rumah sakit** means After the accident occurred, Gibson was taken to hospital, and **Piquet Jr. dipecat sabubare taun 2009 Grand Prix Hungaria** means Piquet Jr. was sacked after the 2009 Hungarian Grand Prix. The opposite is **sakdurungé** or **sadurunge** (before): **Kayané awakdhéwé bakal tekan Boston sakdurungé surup** means I think we will reach Boston before dark.",
    "In colloquial speech **mariné** means as soon as something is over: **Awak dhéwé lunga énggal mariné udan** means We will leave as soon as it stops raining."
   ],
   "ex": [
    [
     "Bu guru mbukak kerdusé banjur ngetokaké bal.",
     "The teacher opened the box and took out a ball."
    ],
    [
     "Nalika pulisi tekan, rusun kuwi njebluk.",
     "When the police arrived, the apartment exploded."
    ],
    [
     "Piquet Jr. dipecat sabubare taun 2009 Grand Prix Hungaria.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Banjur dheweke dipindhah menyang Rumah Sakit Addenbrooke ning Cambridge.",
     "He was then moved to Addenbrooke's Hospital in Cambridge."
    ],
    [
     "Kayané awakdhéwé bakal tekan Boston sakdurungé surup.",
     "I think we will reach Boston before dark."
    ],
    [
     "Awak dhéwé lunga énggal mariné udan.",
     "We will leave as soon as it stops raining."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: The teacher opened the box and took out a ball.",
     [
      "Bu guru mbukak kerdusé banjur ngetokaké bal."
     ]
    ],
    [
     "Say in Javanese: When the police arrived, the apartment exploded.",
     [
      "Nalika pulisi tekan, rusun kuwi njebluk."
     ]
    ],
    [
     "Say in Javanese: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "Piquet Jr. dipecat sabubare taun 2009 Grand Prix Hungaria."
     ]
    ],
    [
     "Say in Javanese: We will leave as soon as it stops raining.",
     [
      "Awak dhéwé lunga énggal mariné udan."
     ]
    ],
    [
     "Say in Javanese: It rained yesterday.",
     [
      "Wingi udan."
     ]
    ],
    [
     "Say in Javanese: My car was stolen last night.",
     [
      "Mau bengi montorku dicolong."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mau bengi",
   "lines": [
    [
     "A",
     "Ana apa? Kowé ketokané kesel banget.",
     "What's wrong? You look very tired."
    ],
    [
     "B",
     "Mau bengi montorku dicolong.",
     "My car was stolen last night."
    ],
    [
     "A",
     "Banjur piye?",
     "And then what?"
    ],
    [
     "B",
     "Aku nèlpon pulisi banjur ngentèni.",
     "I phoned the police and then waited."
    ],
    [
     "A",
     "Sabubare kuwi piye?",
     "And after that?"
    ],
    [
     "B",
     "Aku durung turu.",
     "I haven't slept."
    ],
    [
     "A",
     "Mampir ngetèh dhisik, mbokan?",
     "Won't you stay for tea?"
    ],
    [
     "B",
     "Matur nuwun!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What happened to B last night?",
     "a": [
      "the car was stolen",
      "B's car was stolen"
     ]
    },
    {
     "q": "What did B do after phoning the police?",
     "a": [
      "waited",
      "B waited"
     ]
    },
    {
     "q": "What does A offer?",
     "a": [
      "tea",
      "to stay for tea"
     ]
    }
   ]
  },
  "text": {
   "title": "Telung crita cekak",
   "kind": "Article",
   "paras": [
    [
     "Liggins nututi tipas bapake lan mlebu karir ing bidhang kedhokteran. Dheweke dilatih minangka dhokter kadhutan lan wiwit kerja ing Rumah Sakit Wanita Nasional Auckland ing 1959.",
     "Liggins followed in his father's footsteps and entered a career in medicine. He trained as an obstetrician and began to work at Auckland's National Women's Hospital in 1959."
    ],
    [
     "Giancarlo Fisichella kelangan kendhali marang montore banjur ngrampungke balapan iki ora suwe sabubare balapan diwiwiti. Piquet Jr. dipecat sabubare taun 2009 Grand Prix Hungaria.",
     "Giancarlo Fisichella lost control of his car and ended the race very soon after the start. Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "Siji dikirim menyang George Washington tanggal 6 Juli, sing diwacakne menyang prajurite ning New York tanggal 9 Juli. Salinane tekan ning London tanggal 10 Agustus.",
     "One was sent to George Washington on July 6, who had it read to his troops in New York on July 9. A copy reached London on August 10."
    ]
   ],
   "qs": [
    {
     "q": "When did Liggins begin to work at the hospital in Auckland?",
     "a": [
      "in 1959",
      "1959"
     ]
    },
    {
     "q": "When did Fisichella's race end?",
     "a": [
      "very soon after the start",
      "soon after the start"
     ]
    },
    {
     "q": "When did a copy reach London?",
     "a": [
      "on August 10",
      "August 10",
      "10 August"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dhèwèké kanda yèn…: reporting what people said",
  "goal": "Report what someone said, knew or announced, using kanda yèn, weruh yèn, ujar manawa and ngomong.",
  "can": [
   "Report speech with kanda yèn: Dhèwèké kanda yèn arep mlayu",
   "Report knowledge with weruh yèn and ora weruh yèn",
   "Use the impersonal dikandhakake menawa (it is said that)"
  ],
  "words": [
   [
    "kanda",
    "to say, to tell",
    "v"
   ],
   [
    "kandha",
    "to say",
    "v"
   ],
   [
    "ngandhani",
    "to tell (someone)",
    "v"
   ],
   [
    "kandani",
    "to be told (as in tak kandani, I will tell)",
    "v"
   ],
   [
    "ujar",
    "to say; words",
    "v"
   ],
   [
    "weruh",
    "to know, to see",
    "v"
   ],
   [
    "yèn",
    "that (introducing what is said or known)",
    "conj"
   ],
   [
    "manawa",
    "that (formal, introducing a statement)",
    "conj"
   ],
   [
    "dikandhakake",
    "it is said",
    "v"
   ],
   [
    "nglapurake",
    "to report",
    "v"
   ],
   [
    "nuduhake",
    "to show",
    "v"
   ],
   [
    "krungu",
    "to hear",
    "v"
   ],
   [
    "lapuran",
    "report",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported speech with yèn and manawa",
   "summary": "A verb of saying or knowing is followed by yèn and the content: Tom ora weruh yèn Mary iku wong Kanadha (Tom didn't know that Mary was Canadian).",
   "body": [
    "To report what someone said, use **kanda** (say) followed by **yèn** (that) and the words reported: **Dhèwèké kanda yèn arep mlayu 200 kilometer sedina lan dhèwèké nglakoni** means He said he would run 200 kilometres in a day, and he did.",
    "Notice that the reported part keeps **arep** (going to). Javanese has no past tense (WALS), so nothing shifts backwards in reported speech: the time words stay as the speaker said them.",
    "The same **yèn** follows verbs of knowing: **Tom lan Mèri weruh yèn kowé nglakokaké iku** means Tom and Mary know that you did that, and **Tom ora weruh yèn Mary iku wong Kanadha** means Tom didn't know that Mary was Canadian.",
    "In news and formal writing **manawa** or **menawa** takes the place of **yèn**: **Pusat Paweling Tsunami Pasifik uga ujar manawa ora ana tandha tsunami** means The Pacific Tsunami Warning Center also said that there was no tsunami sign. The impersonal **dikandhakake menawa** means it is said that.",
    "To tell someone something, use **ngandhani**: **Sapa sing ngandhani kowe mrene?** means Who told you to come here? With **tak** in front, the passive form **kandani** says what I will tell: **Dhèwèké sesuk tak kandani** means I'll tell him tomorrow. A direct quotation follows **ngomong**: **Dheweke ngomong, “Ora ana intelejen…”** means She said, There is no intelligence…"
   ],
   "ex": [
    [
     "Dhèwèké kanda yèn arep mlayu 200 kilometer sedina lan dhèwèké nglakoni.",
     "He said he would run 200 kilometres in a day, and he did."
    ],
    [
     "Tom lan Mèri weruh yèn kowé nglakokaké iku.",
     "Tom and Mary know that you did that."
    ],
    [
     "Tom ora weruh yèn Mary iku wong Kanadha.",
     "Tom didn't know that Mary was Canadian."
    ],
    [
     "Pusat Paweling Tsunami Pasifik uga ujar manawa ora ana tandha tsunami.",
     "The Pacific Tsunami Warning Center also said that there was no sign of a tsunami."
    ],
    [
     "Sapa sing ngandhani kowe mrene?",
     "Who told you to come here?"
    ],
    [
     "Dhèwèké sesuk tak kandani.",
     "I'll tell him tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: He said he would run 200 kilometres in a day, and he did.",
     [
      "Dhèwèké kanda yèn arep mlayu 200 kilometer sedina lan dhèwèké nglakoni."
     ]
    ],
    [
     "Say in Javanese: Tom didn't know that Mary was Canadian.",
     [
      "Tom ora weruh yèn Mary iku wong Kanadha."
     ]
    ],
    [
     "Say in Javanese: Tom and Mary know that you did that.",
     [
      "Tom lan Mèri weruh yèn kowé nglakokaké iku."
     ]
    ],
    [
     "Ask in Javanese: Who told you to come here?",
     [
      "Sapa sing ngandhani kowe mrene?"
     ]
    ],
    [
     "Say in Javanese: I'll tell him tomorrow.",
     [
      "Dhèwèké sesuk tak kandani."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sapa sing ngandhani?",
   "lines": [
    [
     "A",
     "Sapa sing ngandhani kowe mrene?",
     "Who told you to come here?"
    ],
    [
     "B",
     "Tom. Dhèwèké kanda yèn kowé arep lunga.",
     "Tom. He said that you were going away."
    ],
    [
     "A",
     "Dhèwèké ora ngerti apa-apa.",
     "He doesn't know anything."
    ],
    [
     "B",
     "Kowe arep lunga kapan?",
     "When do you want to go?"
    ],
    [
     "A",
     "Aku ora isa lunga. Aku nembé ana gawé.",
     "I can't go. I've been very busy."
    ],
    [
     "B",
     "Dhèwèké sesuk tak kandani.",
     "I'll tell him tomorrow."
    ],
    [
     "A",
     "Matur nuwun!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Who told B to come?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "that A was going away",
      "A was going away"
     ]
    },
    {
     "q": "Is A going away?",
     "a": [
      "no",
      "no, A can't go"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kudu, kuduné, ora kena: obligation and advice",
  "goal": "Say what someone must, should or may not do, in ngoko and krama.",
  "can": [
   "Say must with kudu, and kedah in krama",
   "Give advice or express regret with kuduné",
   "Say something is not allowed or possible with ora kena"
  ],
  "words": [
   [
    "kudu",
    "must, have to",
    "v"
   ],
   [
    "kuduné",
    "should, ought to",
    "adv"
   ],
   [
    "kedah",
    "must (krama)",
    "v"
   ],
   [
    "kena",
    "allowed, may (in ora kena, may not)",
    "v"
   ],
   [
    "bisa",
    "can, be able to",
    "v"
   ],
   [
    "isa",
    "can (colloquial)",
    "v"
   ],
   [
    "jajal",
    "to try",
    "v"
   ],
   [
    "sithik",
    "a little",
    "adv"
   ],
   [
    "mruput",
    "very early",
    "adv"
   ],
   [
    "tangi",
    "to get up, to wake up",
    "v"
   ],
   [
    "ati-ati",
    "careful, carefully",
    "adj"
   ],
   [
    "perlu",
    "necessary",
    "adj"
   ],
   [
    "nèlpon",
    "to phone",
    "v"
   ],
   [
    "siyap",
    "ready",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Must, should and may not: kudu, kuduné, ora kena",
   "summary": "kudu before a verb means must: Kowé kudu sinau basa Prancis (You have to learn French).",
   "body": [
    "**Kudu** goes straight before the verb and means must or have to: **Aku kudu mangan** means I have to eat, and **Kowé kudu sinau basa Prancis** means You have to learn French. In krama the word is **kedah**: compare **Aku kudu tangi mruput** with **Kula kedah tangi mruput**, both I have to get up early.",
    "**Kuduné** is softer and means should or ought to: **Kowé kuduné ana ing omah** means You should be at home. About yourself it can express regret: **Kuduné aku turuné luwih suwé** means I should have slept longer.",
    "To say something may not or cannot be done, use **ora kena** with a passive verb: **Cendhéla iki ora kena dibukak** means This window cannot be opened. For ability, use **bisa** or colloquial **isa**: **Dhèwèké ora bisa nembang** means He can't sing.",
    "Gentle advice can be given with **jajal** (try): **Kowé jajal sopan sithik** means You should try to be a bit more polite. In written advice, **sampeyan kudu** is common: **Sampeyan kudu milih maskape Frequent Flyer sampeyan ing aliansi kanthi ati-ati** means You should choose your Frequent Flyer airline in an alliance carefully."
   ],
   "ex": [
    [
     "Kowé kudu sinau basa Prancis.",
     "You have to learn French."
    ],
    [
     "Kula kedah tangi mruput.",
     "I have to get up early."
    ],
    [
     "Kowé kuduné ana ing omah.",
     "You should be at home."
    ],
    [
     "Kuduné aku turuné luwih suwé.",
     "I should have slept longer."
    ],
    [
     "Cendhéla iki ora kena dibukak.",
     "This window cannot be opened."
    ],
    [
     "Kowé jajal sopan sithik.",
     "You should try to be a bit more polite."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: You have to learn French.",
     [
      "Kowé kudu sinau basa Prancis."
     ]
    ],
    [
     "Say in Javanese: I have to get up early.",
     [
      "Aku kudu tangi mruput.",
      "Kula kedah tangi mruput."
     ]
    ],
    [
     "Say in Javanese: You should be at home.",
     [
      "Kowé kuduné ana ing omah."
     ]
    ],
    [
     "Say in Javanese: I should have slept longer.",
     [
      "Kuduné aku turuné luwih suwé."
     ]
    ],
    [
     "Say in Javanese: This window cannot be opened.",
     [
      "Cendhéla iki ora kena dibukak."
     ]
    ],
    [
     "Say in Javanese: You should try to be a bit more polite.",
     [
      "Kowé jajal sopan sithik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wis jam setengah loro",
   "lines": [
    [
     "A",
     "Apa kowé isih luwé?",
     "Are you still hungry?"
    ],
    [
     "B",
     "Ora. Aku kudu nèlpon Tom.",
     "No. I ought to give Tom a call."
    ],
    [
     "A",
     "Wis jam setengah loro. Kowé kuduné turu.",
     "It's already half past one. You should sleep."
    ],
    [
     "B",
     "Aku durung turu amarga aku kudu sinau basa Prancis.",
     "I haven't slept because I have to study French."
    ],
    [
     "A",
     "Sesuk kowé kudu tangi mruput.",
     "Tomorrow you have to get up early."
    ],
    [
     "B",
     "Aku wis siyap gawé sesuk.",
     "I'm ready for tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Who does B want to phone?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What time is it?",
     "a": [
      "half past one",
      "1:30"
     ]
    },
    {
     "q": "What must B do tomorrow?",
     "a": [
      "get up early"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ora tau, kawit, lawasé: experience and duration",
  "goal": "Talk about what you have never done, how long something has lasted and what has just happened.",
  "can": [
   "Say never with ora tau: Aku ora tau tuku gula",
   "Give duration with lawasé and kawit: wis rabi lawasé sepuluh taun",
   "Say something has just happened with jik tas"
  ],
  "words": [
   [
    "tau",
    "ever (ora tau, never)",
    "adv"
   ],
   [
    "kawit",
    "since",
    "prep"
   ],
   [
    "wiwit",
    "since, starting from",
    "prep"
   ],
   [
    "lawasé",
    "for (a length of time)",
    "adv"
   ],
   [
    "kapungkur",
    "ago, past",
    "adv"
   ],
   [
    "jik tas",
    "just (a moment ago)",
    "adv"
   ],
   [
    "setaun",
    "one year",
    "n"
   ],
   [
    "lelungan",
    "to travel",
    "v"
   ],
   [
    "kulina",
    "accustomed, used to",
    "adj"
   ],
   [
    "kelakon",
    "to happen, to take place",
    "v"
   ],
   [
    "rabi",
    "to marry, married",
    "v"
   ],
   [
    "numpak",
    "to ride, to go by",
    "v"
   ],
   [
    "ngelih",
    "hungry",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Experience and duration: ora tau, kawit, lawasé",
   "summary": "ora tau before a verb means never: Aku ora tau tuku gula (I never buy sugar).",
   "body": [
    "**Ora tau** before a verb means never: **Aku ora tau tuku gula** means I never buy sugar, and **Aku ora tau seneng lelungan numpak sepur** means I never like to travel by train.",
    "Since Javanese verbs carry no tense (WALS), the result of a past event is shown with **wis** and a time expression. **Lawasé** gives the length of time: **Dhèwèké wis rabi lawasé sepuluh taun** means They have been married for ten years. **Kapungkur** means ago and **kawit** means since: **Wis setaun kapungkur kawit dhèwèké teka mréné** means A year has passed since she came here.",
    "**Kawit** also follows **durung** (not yet) to say how long something has not happened: **Aku ngelih, durung mangan kawit mau isuk** means I'm hungry, I haven't eaten since this morning. In written Javanese **wiwit** is used for since: **Wiwit pindhah menyang ibu kutha Catalan, Vidal wis main 49 pertandhingan kanggo tim kasebut** means Since moving to the Catalan capital, Vidal had played 49 games for the club.",
    "For something that has only just happened, colloquial Javanese uses **jik tas**: **Dhèwèké jik tas lunga** means He left just now. A habit that has become normal is described with **kulina**: **Aku kulina tangi ésuk** means I'm accustomed to getting up early."
   ],
   "ex": [
    [
     "Aku ora tau seneng lelungan numpak sepur.",
     "I never like to travel by train."
    ],
    [
     "Dhèwèké wis rabi lawasé sepuluh taun.",
     "They have been married for ten years."
    ],
    [
     "Wis setaun kapungkur kawit dhèwèké teka mréné.",
     "A year has passed since she came here."
    ],
    [
     "Aku ngelih, durung mangan kawit mau isuk.",
     "I'm hungry, I haven't eaten since this morning."
    ],
    [
     "Dhèwèké jik tas lunga.",
     "He left just now."
    ],
    [
     "Révolusi wis kelakon nèng tèknologi.",
     "A revolution has taken place in technology."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: I never buy sugar.",
     [
      "Aku ora tau tuku gula."
     ]
    ],
    [
     "Say in Javanese: They have been married for ten years.",
     [
      "Dhèwèké wis rabi lawasé sepuluh taun."
     ]
    ],
    [
     "Say in Javanese: A year has passed since she came here.",
     [
      "Wis setaun kapungkur kawit dhèwèké teka mréné."
     ]
    ],
    [
     "Say in Javanese: He left just now.",
     [
      "Dhèwèké jik tas lunga."
     ]
    ],
    [
     "Say in Javanese: I'm accustomed to getting up early.",
     [
      "Aku kulina tangi ésuk."
     ]
    ],
    [
     "Say in Javanese: A revolution has taken place in technology.",
     [
      "Révolusi wis kelakon nèng tèknologi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Numpak sepur ta kapal?",
   "lines": [
    [
     "A",
     "Kowé wis tau numpak sepur?",
     "Have you ever been on a train?"
    ],
    [
     "B",
     "Wis, nanging aku ora tau seneng lelungan numpak sepur.",
     "Yes, but I never like to travel by train."
    ],
    [
     "A",
     "Sesuk aku lunga menyang Hawaii numpak kapal.",
     "Tomorrow I'm going to Hawaii by ship."
    ],
    [
     "B",
     "Kowé karo Tom, ta?",
     "Are you going with Tom?"
    ],
    [
     "A",
     "Ya. Awak dhéwé wis rabi lawasé sepuluh taun.",
     "Yes. We have been married for ten years."
    ],
    [
     "B",
     "Tom nang endi?",
     "Where is Tom?"
    ],
    [
     "A",
     "Dhèwèké jik tas lunga.",
     "He left just now."
    ]
   ],
   "qs": [
    {
     "q": "Does B like travelling by train?",
     "a": [
      "no"
     ]
    },
    {
     "q": "How is A travelling to Hawaii?",
     "a": [
      "by ship"
     ]
    },
    {
     "q": "How long have A and Tom been married?",
     "a": [
      "ten years",
      "for ten years"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your own experiences: something you have never done, a habit you are used to, and how long you have been doing something or living somewhere.",
   "sub": "A good answer uses ora tau, kulina, a duration with lawasé, and a since clause with kawit.",
   "use": [
    "tau",
    "lawasé",
    "kawit"
   ],
   "model": [
    "Aku kulina tangi ésuk, amarga omahku adoh saka kantor. Saben dina aku numpak bis. Wis setaun kapungkur kawit aku teka mréné. Biyèn aku manggon nèng désa lan ora tau numpak bis. Aku uga wis sinau basa Prancis lawasé setaun, nanging aku durung tau lunga menyang Prancis. Wingi aku ora sinau blas, amarga aku kesel banget. Sesuk aku arep sinau menèh.",
    "The model combines a habit with kulina, never with ora tau and durung tau, since with kawit and a duration with lawasé, and ends with a contrasting detail."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Nyebabake, disebabake dening: cause and effect",
  "goal": "Explain causes and results across sentences with amarga, nyebabake, disebabake dening, marakake and a back-referring iki.",
  "can": [
   "State a cause with nyebabake and its passive disebabake dening",
   "Link a result to an earlier sentence with Iki nggawe … and Mula, …",
   "Front a cause with Amarga …, then give the effect"
  ],
  "words": [
   [
    "nyebabake",
    "to cause",
    "v"
   ],
   [
    "disebabake",
    "to be caused",
    "v"
   ],
   [
    "dening",
    "by (the agent of a passive)",
    "prep"
   ],
   [
    "marakake",
    "to lead to, to cause",
    "v"
   ],
   [
    "nggawe",
    "to make",
    "v"
   ],
   [
    "kacilakan",
    "accident",
    "n"
   ],
   [
    "kobongan",
    "fire, blaze",
    "n"
   ],
   [
    "lelaran",
    "disease",
    "n"
   ],
   [
    "bocor",
    "leaking",
    "adj"
   ],
   [
    "angel",
    "difficult",
    "adj"
   ],
   [
    "lesus",
    "storm",
    "n"
   ],
   [
    "ngasilake",
    "to produce, to result in",
    "v"
   ],
   [
    "ketularan",
    "infected",
    "adj"
   ],
   [
    "njebluk",
    "to explode",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "nyebabake means to cause: Nduweni mobil massa uga nyebabake luwih akeh kacilakan ing dalan-dalan (Mass car ownership also leads to more accidents on the roads).",
   "body": [
    "The simplest link is **amarga** (because) after the effect: **Miturut cathetan, ana rusun ning Dalan Macbeth sing njebluk amarga gas bocor** means According to reports, an apartment on Macbeth Street exploded because of a gas leak. The cause can also come first: **Amarga lesus iki adoh saka panggonan mandheg iki, isih angel kanggo nengeri dampak potensial** means As the storm is far from landfall, it remains difficult to assess its potential impact.",
    "To make the cause the subject, use the verb **nyebabake** (to cause): **Nduweni mobil massa uga nyebabake luwih akeh kacilakan ing dalan-dalan** means Mass car ownership also leads to more accidents on the roads. **Marakake** works the same way: **ngalami ngimpi jelas … asring bisa marakake kesel** means experiencing lucid dreams can often be exhausting.",
    "To make the effect the subject, use the passive **disebabake** with **dening** (by) before the cause: **Lelaran sing nular yaiku lelaran sing disebabake dening patogen** means An infectious disease is one that is caused by a pathogen.",
    "Across sentences, **iki** (this) picks up the whole previous point and **nggawe** (makes) gives its result: **Iki nggawe lensa zoom rega murah angel digunakake ing kahanan cahya sing sithik tanpa sumunar** means This makes inexpensive zoom lenses hard to use in low light without a flash. A sentence can also open with **Mula** (so): **Mula, kamungkinane gedhe menawa cathetane ditambahake mung kanggo label** means So it is likely that the notation was added simply as a label."
   ],
   "ex": [
    [
     "Miturut cathetan, ana rusun ning Dalan Macbeth sing njebluk amarga gas bocor.",
     "According to reports, an apartment on Macbeth Street exploded because of a gas leak."
    ],
    [
     "Nduweni mobil massa uga nyebabake luwih akeh kacilakan ing dalan-dalan, sing nyiptakake teknik anyar kanggo ngrumat kasarasan lan ndandani awak mobil rusak.",
     "Mass car ownership also leads to more accidents on the roads, which leads to new healthcare techniques for repairing damaged bodies."
    ],
    [
     "Lelaran sing nular yaiku lelaran sing disebabake dening patogen, kayata virus, bakteri, jamur utawa parasit liyane.",
     "An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasite."
    ],
    [
     "Ing taun 1951, Kobongan nyebabake mung sawetara warisan Drukgyal Dzong isih ana, kaya gambar Zhabdrung Ngawang Namgyal.",
     "In 1951, a fire caused only some of the relics of the Drukgyal Dzong to remain, such as the image of Zhabdrung Ngawang Namgyal."
    ],
    [
     "Iki nggawe lensa zoom rega murah angel digunakake ing kahanan cahya sing sithik tanpa sumunar.",
     "This makes inexpensive zoom lenses hard to use in low light without a flash."
    ],
    [
     "Mula, kamungkinane gedhe menawa cathetane ditambahake mung kanggo label.",
     "So it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: According to reports, an apartment on Macbeth Street exploded because of a gas leak.",
     [
      "Miturut cathetan, ana rusun ning Dalan Macbeth sing njebluk amarga gas bocor."
     ]
    ],
    [
     "Say in Javanese: An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasite.",
     [
      "Lelaran sing nular yaiku lelaran sing disebabake dening patogen, kayata virus, bakteri, jamur utawa parasit liyane."
     ]
    ],
    [
     "Say in Javanese: This makes inexpensive zoom lenses hard to use in low light without a flash.",
     [
      "Iki nggawe lensa zoom rega murah angel digunakake ing kahanan cahya sing sithik tanpa sumunar."
     ]
    ],
    [
     "Say in Javanese: So it is likely that the notation was added simply as a label.",
     [
      "Mula, kamungkinane gedhe menawa cathetane ditambahake mung kanggo label."
     ]
    ],
    [
     "Say in Javanese: I eat because I'm hungry.",
     [
      "Aku mangan amarga aku luwé."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ing Dalan Macbeth",
   "lines": [
    [
     "A",
     "Mau bengi ana apa ing Dalan Macbeth?",
     "What happened on Macbeth Street last night?"
    ],
    [
     "B",
     "Miturut cathetan, ana rusun ning Dalan Macbeth sing njebluk amarga gas bocor.",
     "According to reports, an apartment on Macbeth Street exploded because of a gas leak."
    ],
    [
     "A",
     "Ana korban?",
     "Were there any victims?"
    ],
    [
     "B",
     "Kala iku, ameh 100 warga dievakuasi saka areane.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "A",
     "Geni iku mesthi mbebayani.",
     "Fire is always dangerous."
    ],
    [
     "B",
     "Anggota pemadam kebakaran kuwi akhire bisa mateni geni kuwi jam 11.35 wengi.",
     "The firefighters eventually put out the fire at 11:35 pm."
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion?",
     "a": [
      "a gas leak",
      "gas leak"
     ]
    },
    {
     "q": "How many residents were evacuated?",
     "a": [
      "nearly 100",
      "almost 100",
      "100"
     ]
    },
    {
     "q": "When was the fire put out?",
     "a": [
      "at 11:35 pm",
      "11:35 pm",
      "11.35 at night"
     ]
    }
   ]
  },
  "text": {
   "title": "Sabab lan akibat",
   "kind": "Article",
   "paras": [
    [
     "Iki wis nggawakake kita kereta, mobil, lan akeh sarana angkutan liyane. Nduweni mobil massa uga nyebabake luwih akeh kacilakan ing dalan-dalan, sing nyiptakake teknik anyar kanggo ngrumat kasarasan lan ndandani awak mobil rusak.",
     "It has brought us the train, the car and many other means of transport. Mass car ownership also leads to more accidents on the roads, which leads to new healthcare techniques for repairing damaged bodies."
    ],
    [
     "Lelaran sing nular yaiku lelaran sing disebabake dening patogen, kayata virus, bakteri, jamur utawa parasit liyane. Ing setaun, wong sing ketularan bisa nulari 10 nganti 15 wong sacedhake.",
     "An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasite. In one year, an infected person may infect 10 to 15 close contacts."
    ],
    [
     "Sawetara wong percaya menawa ngalami ngimpi jelas kang diinduksi kanthi gaweyan asring bisa marakake kesel. Amarga lesus iki adoh saka panggonan mandheg iki, isih angel kanggo nengeri dampak potensial kanggo Amerika Serikat utawa Karibia.",
     "Some people believe that often experiencing artificially induced lucid dreams can be very exhausting. As the storm is far from landfall, it remains difficult to assess its potential impact on the United States or the Caribbean."
    ]
   ],
   "qs": [
    {
     "q": "What does mass car ownership lead to?",
     "a": [
      "more accidents on the roads",
      "more accidents"
     ]
    },
    {
     "q": "What causes an infectious disease?",
     "a": [
      "a pathogen"
     ]
    },
    {
     "q": "How many people can one infected person infect in a year?",
     "a": [
      "10 to 15",
      "ten to fifteen"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kamardikan, panemuan: abstract nouns",
  "goal": "Recognise and use abstract nouns formed with ka-…-an, pa-/pang-…-an and -e, and verb phrases used as subjects.",
  "can": [
   "Recognise ka-…-an nouns: kamardikan, katentreman, kaendahan",
   "Recognise pa-/pang-…-an nouns: panggunaan, panemuan, pandhangan",
   "Use -e and verb phrases as subjects: Metune teknologi anyar …, Mlebu Afrika Kidul numpak mobil …"
  ],
  "words": [
   [
    "kamardikan",
    "independence",
    "n"
   ],
   [
    "katentreman",
    "peace, tranquillity",
    "n"
   ],
   [
    "kaendahan",
    "beauty",
    "n"
   ],
   [
    "kakuwatan",
    "strength, ability",
    "n"
   ],
   [
    "panggunaan",
    "use, usage",
    "n"
   ],
   [
    "panemuan",
    "discovery",
    "n"
   ],
   [
    "pandhangan",
    "vision, sight",
    "n"
   ],
   [
    "pakaryan",
    "job, work",
    "n"
   ],
   [
    "kagiyatan",
    "activity",
    "n"
   ],
   [
    "pamrentah",
    "government",
    "n"
   ],
   [
    "akehe",
    "the amount of",
    "n"
   ],
   [
    "metune",
    "the emergence of, the rise of",
    "n"
   ],
   [
    "mardika",
    "independent",
    "adj"
   ],
   [
    "sejarah",
    "history",
    "n"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns: ka-…-an, pa-…-an and -e",
   "summary": "The circumfix ka-…-an makes abstract nouns: mardika (independent) gives kamardikan (independence).",
   "body": [
    "The circumfix **ka-…-an** turns a word into an abstract noun. Compare **negara mardika** (an independent country, in **Iku negara mardika paling cilik ing donya**) with **kamardikan** (independence): **Luksemburg duwe sejarah dawa nanging tanggal kamardikane saka 1839** means Luxembourg has a long history but its independence dates from 1839. Other nouns of this shape are **katentreman** (peace), **kaendahan** (beauty) and **kagiyatan** (activity).",
    "The circumfix **pa-…-an** (with a nasal, **pang-** or **pan-**) names the act or its result. **Panggunaan** (use) belongs with **nggunakake** (to use), and **panemuan** (discovery) with **ditemokake** (found): **Panggunaan rekaman vidio wis ngasilake panemuan penting** means The use of video recording has led to important discoveries. **Pandhangan** (vision) appears in **Pandhangan, utawa kakuwatan kanggo ndeleng, gumantung marang organ sistem sensor pandhangan utawa mata**.",
    "The ending **-e** can make a noun phrase out of a verb or adjective: **Metune teknologi anyar** means the rise of new technology, and **akehe** means the amount of, from **akeh** (many): **Akehe katentreman batin sing diduweni wong iku …** means The amount of inner peace a person has ….",
    "A whole verb phrase can also be the subject, with no extra marking: **Mlebu Afrika Kidul numpak mobil minangka cara sing sangar kanggo ndeleng kabeh kaendahan derah** means Entering Southern Africa by car is an amazing way to see all the region's beauty. **Minangka** links such a subject to what it is."
   ],
   "ex": [
    [
     "Luksemburg duwe sejarah dawa nanging tanggal kamardikane saka 1839.",
     "Luxembourg has a long history but its independence dates from 1839."
    ],
    [
     "Panggunaan rekaman vidio wis ngasilake panemuan penting ing tapsiran ekspresi mikro, obahing rai sing ana pirang-pirang milidetik.",
     "The use of video recording has led to important discoveries in the interpretation of micro-expressions, facial movements which last a few milliseconds."
    ],
    [
     "Metune teknologi anyar ngidini kita ndeleng lan nliti sungsunan lan proses ing utek sing durung dingerteni sadurunge.",
     "The rise of new technologies allows us to see and investigate brain structures and processes never seen before."
    ],
    [
     "Pandhangan, utawa kakuwatan kanggo ndeleng gumantung marang organ sistem sensor pandhangan utawa mata.",
     "Vision, or the ability to see, depends on the sensory organs of the visual system, the eyes."
    ],
    [
     "Mlebu Afrika Kidul numpak mobil minangka cara sing sangar kanggo ndeleng kabeh kaendahan derah uga kanggo nekani papan-papan ing njaba jalur misata sing biyasa.",
     "Entering Southern Africa by car is an amazing way to see all the region's beauty and to reach places off the usual tourist routes."
    ],
    [
     "Agen-agen kasebut tanggung jawab nyedhiyakake layanan pamrentah lan pangadilan miturut Pasal 247 Konstitusi Pakistan.",
     "These agents are responsible for providing government and judicial services under Article 247 of the Pakistani Constitution."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: Luxembourg has a long history but its independence dates from 1839.",
     [
      "Luksemburg duwe sejarah dawa nanging tanggal kamardikane saka 1839."
     ]
    ],
    [
     "Say in Javanese: Vision, or the ability to see, depends on the sensory organs of the visual system, the eyes.",
     [
      "Pandhangan, utawa kakuwatan kanggo ndeleng gumantung marang organ sistem sensor pandhangan utawa mata."
     ]
    ],
    [
     "Say in Javanese: The rise of new technologies allows us to see and investigate brain structures and processes never seen before.",
     [
      "Metune teknologi anyar ngidini kita ndeleng lan nliti sungsunan lan proses ing utek sing durung dingerteni sadurunge."
     ]
    ],
    [
     "Say in Javanese: Entering Southern Africa by car is an amazing way to see all the region's beauty and to reach places off the usual tourist routes.",
     [
      "Mlebu Afrika Kidul numpak mobil minangka cara sing sangar kanggo ndeleng kabeh kaendahan derah uga kanggo nekani papan-papan ing njaba jalur misata sing biyasa."
     ]
    ],
    [
     "Say in Javanese: These agents are responsible for providing government and judicial services under Article 247 of the Pakistani Constitution.",
     [
      "Agen-agen kasebut tanggung jawab nyedhiyakake layanan pamrentah lan pangadilan miturut Pasal 247 Konstitusi Pakistan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lelungan menyang Afrika Kidul",
   "lines": [
    [
     "A",
     "Kowe arep lunga kapan?",
     "When do you want to go?"
    ],
    [
     "B",
     "Sesuk. Aku arep lunga menyang Afrika Kidul numpak mobil.",
     "Tomorrow. I'm going to Southern Africa by car."
    ],
    [
     "A",
     "Kenapa numpak mobil?",
     "Why by car?"
    ],
    [
     "B",
     "Mlebu Afrika Kidul numpak mobil minangka cara sing sangar kanggo ndeleng kabeh kaendahan derah.",
     "Entering Southern Africa by car is an amazing way to see all the region's beauty."
    ],
    [
     "A",
     "Gawe lan gawa pertalan polis lan princian kontak pakaryan asuransimu.",
     "Make and carry copies of your policy and your insurer's contact details."
    ],
    [
     "B",
     "Ya iya. Aku wis siyap gawé sesuk.",
     "Of course. I'm ready for tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Where is B going?",
     "a": [
      "Southern Africa",
      "to Southern Africa"
     ]
    },
    {
     "q": "Why is B going by car?",
     "a": [
      "to see all the region's beauty",
      "to see the beauty of the region"
     ]
    },
    {
     "q": "What does A tell B to carry?",
     "a": [
      "copies of the insurance policy and contact details",
      "copies of the policy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph on how discoveries and travel change the way we see the world, using at least three abstract nouns (ka-…-an or pa-…-an) and one sentence whose subject is a verb phrase.",
   "sub": "A good answer uses panemuan, kaendahan and a ka-…-an noun such as katentreman, links ideas with nouns rather than long verb chains, and includes one verb phrase as subject.",
   "use": [
    "panemuan",
    "kaendahan",
    "katentreman"
   ],
   "model": [
    "Panemuan anyar lan lelungan bisa ngowahi cara kita ndeleng donya. Metune teknologi anyar ngidini kita ndeleng lan nliti proses ing utek sing durung dingerteni sadurunge. Panggunaan rekaman vidio uga wis ngasilake panemuan penting. Nanging, ora kabeh kawruh asale saka piranti. Mlebu Afrika Kidul numpak mobil minangka cara sing apik kanggo ndeleng kabeh kaendahan dhaerah iku. Ndeleng kauripane wong liya uga marakake kita ngerti yen pakulinan kita dhewe dudu siji-sijine pilihan. Saka pangerten iku bisa thukul katentreman batin, amarga kita ora gampang wedi marang bab sing anyar.",
    "The model links its ideas with abstract nouns (panemuan, kaendahan, pakulinan, katentreman) and twice uses a verb phrase as subject (Mlebu Afrika Kidul …, Ndeleng kauripane wong liya …)."
   ]
  }
 }
]);
