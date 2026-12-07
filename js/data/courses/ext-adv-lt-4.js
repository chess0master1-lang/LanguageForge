import { advBlock } from './_adv.js';

// Lithuanian B1–C2 depth block: 12 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LT_4 = advBlock('lt', 42, [
 {
  "level": "A1",
  "title": "Baltas, balta, balti, baltos: colours and sizes",
  "goal": "Describe things by colour, size and age, with the adjective matching the noun.",
  "can": [
   "Say what colour something is: Katė yra juoda; Šis šuo yra baltas",
   "Match the ending to several things: Medžiai yra žali; Vyšnios yra raudonos",
   "Say that something is big, small, old or new"
  ],
  "words": [
   [
    "baltas",
    "white",
    "adj"
   ],
   [
    "juodas",
    "black",
    "adj"
   ],
   [
    "raudonas",
    "red",
    "adj"
   ],
   [
    "žalias",
    "green",
    "adj"
   ],
   [
    "geltonas",
    "yellow",
    "adj"
   ],
   [
    "pilkas",
    "grey",
    "adj"
   ],
   [
    "rudas",
    "brown",
    "adj"
   ],
   [
    "didelis",
    "big",
    "adj"
   ],
   [
    "mažas",
    "small",
    "adj"
   ],
   [
    "senas",
    "old",
    "adj"
   ],
   [
    "naujas",
    "new",
    "adj"
   ],
   [
    "katė",
    "cat",
    "n"
   ],
   [
    "stalas",
    "table",
    "n"
   ],
   [
    "automobilis",
    "car",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing things: colours and sizes",
   "summary": "Katė yra juoda (the cat is black): the adjective takes the ending that goes with the noun.",
   "body": [
    "An adjective changes with its noun. A masculine noun goes with **-as**: *Šis šuo yra baltas* (the dog is white). A feminine noun goes with **-a**: *Katė yra juoda* (the cat is black).",
    "For several things, use **-i** with masculine nouns, as in *Medžiai yra žali* (the trees are green), and **-os** with feminine nouns, as in *Vyšnios yra raudonos* (cherries are red).",
    "The adjective stands before its noun, as in English: *Ta ruda kepurė yra sena* (that brown hat is old). Both **ruda** and **sena** end in -a because kepurė is feminine.",
    "**Didelis** (big) becomes **didelė** with a feminine noun: *Saulė yra didelė* (the sun is big). Put **labai** (very) or **per** (too) before the adjective: *Šie batai yra per maži* (these shoes are too small)."
   ],
   "ex": [
    [
     "Šis šuo yra baltas.",
     "The dog is white."
    ],
    [
     "Katė yra juoda.",
     "The cat is black."
    ],
    [
     "Medžiai yra žali.",
     "The trees are green."
    ],
    [
     "Vyšnios yra raudonos.",
     "Cherries are red."
    ],
    [
     "Ta ruda kepurė yra sena.",
     "The brown hat is old."
    ],
    [
     "Šie batai yra per maži.",
     "These shoes are too small."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: The car is blue.",
     [
      "Automobilis yra mėlynas.",
      "Automobilis mėlynas."
     ]
    ],
    [
     "Say in Lithuanian: The sun is big.",
     [
      "Saulė yra didelė.",
      "Saulė didelė."
     ]
    ],
    [
     "Say in Lithuanian: My table is old.",
     [
      "Mano stalas yra senas.",
      "Mano stalas senas."
     ]
    ],
    [
     "Say in Lithuanian: That house is very small.",
     [
      "Tas namas yra labai mažas.",
      "Tas namas labai mažas."
     ]
    ],
    [
     "Say in Lithuanian: Cherries are red.",
     [
      "Vyšnios yra raudonos.",
      "Vyšnios raudonos."
     ]
    ],
    [
     "Say in Lithuanian: The trees are green.",
     [
      "Medžiai yra žali.",
      "Medžiai žali."
     ]
    ]
   ],
   "mistake": [
    "Katė yra juodas.",
    "Katė yra juoda.",
    "Katė is feminine, so the adjective ends in -a."
   ]
  },
  "dialogue": {
   "title": "Katė ir šuo",
   "lines": [
    [
     "A",
     "Ar tu turi katę?",
     "Do you have a cat?"
    ],
    [
     "B",
     "Taip, turiu. Mano katė yra juoda.",
     "Yes, I do. My cat is black."
    ],
    [
     "A",
     "Ar ji didelė?",
     "Is she big?"
    ],
    [
     "B",
     "Ne, ji labai maža. O tu ką turi?",
     "No, she is very small. And what do you have?"
    ],
    [
     "A",
     "Aš turiu šunį. Jis yra baltas.",
     "I have a dog. He is white."
    ],
    [
     "B",
     "Koks jis gražus! Ar jis senas?",
     "How beautiful he is! Is he old?"
    ],
    [
     "A",
     "Ne, jis dar jaunas.",
     "No, he is still young."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the cat?",
     "a": [
      "black",
      "It is black"
     ]
    },
    {
     "q": "Is the dog old?",
     "a": [
      "no",
      "No, he is still young",
      "No, young"
     ]
    }
   ]
  },
  "text": {
   "title": "Mano kambarys",
   "kind": "Story",
   "paras": [
    [
     "Mano kambarys yra labai mažas. Stalas yra senas, bet kėdė yra nauja.",
     "My room is very small. The table is old, but the chair is new."
    ],
    [
     "Sienos yra baltos, o lova yra ruda. Ant stalo yra raudonos gėlės.",
     "The walls are white and the bed is brown. There are red flowers on the table."
    ],
    [
     "Mano katė yra pilka. Ji miega ant lovos, nes lova yra minkšta.",
     "My cat is grey. She sleeps on the bed because the bed is soft."
    ]
   ],
   "qs": [
    {
     "q": "What is new in the room?",
     "a": [
      "the chair",
      "chair"
     ]
    },
    {
     "q": "What colour are the walls?",
     "a": [
      "white"
     ]
    },
    {
     "q": "Why does the cat sleep on the bed?",
     "a": [
      "because it is soft",
      "it is soft",
      "the bed is soft"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your room in Lithuanian in 5–6 short sentences: its size, its colours and what is in it.",
   "sub": "A good answer uses yra, at least two colours, and adjectives that match their nouns.",
   "use": [
    "stalas",
    "senas",
    "baltas"
   ],
   "model": [
    "Mano kambarys nėra didelis, bet jis gražus. Sienos yra geltonos, o langas yra didelis. Prie lango yra mano stalas. Stalas yra senas ir rudas. Ant stalo yra baltas telefonas ir žalia knyga. Man patinka mano kambarys.",
    "Moves through the room step by step, joins ideas with bet and o, and matches every adjective to its noun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ar tu laisvas šį savaitgalį? Invitations",
  "goal": "Invite someone, agree on a time and place, and accept or decline politely.",
  "can": [
   "Ask Ar tu laisvas / laisva …? with a time in the accusative",
   "Suggest something with gal and -kime: gal nueikime į kiną?",
   "Decline politely with deja, gaila, kad … and a reason"
  ],
  "words": [
   [
    "pakviesti",
    "to invite",
    "v"
   ],
   [
    "popietė",
    "afternoon",
    "n"
   ],
   [
    "vakarėlis",
    "party",
    "n"
   ],
   [
    "gimtadienis",
    "birthday",
    "n"
   ],
   [
    "kinas",
    "cinema",
    "n"
   ],
   [
    "kartu",
    "together",
    "adv"
   ],
   [
    "gaila",
    "it is a pity",
    "adv"
   ],
   [
    "žinoma",
    "of course",
    "adv"
   ],
   [
    "deja",
    "unfortunately",
    "adv"
   ],
   [
    "beje",
    "by the way",
    "adv"
   ],
   [
    "vietoj to",
    "instead of that",
    "phrase"
   ],
   [
    "puiku",
    "great",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining",
   "summary": "Ar tu laisvas šį savaitgalį? (Are you free this weekend?) opens an invitation.",
   "body": [
    "Ask whether the person is free. Say **laisvas** to a man and **laisva** to a woman. The time is in the accusative, with no preposition: *Ar tu laisvas **šį savaitgalį**?* (this weekend) and *Beje, ar tu laisva **šią popietę**?* (this afternoon).",
    "Make a suggestion with **gal** (perhaps) and the “let’s” form in **-kime**: *gal vietoj to **nueikime** į kiną?* (what about going to the cinema instead?). To include everyone, say *Eikime visi kartu!* (let’s go all together!).",
    "After **pakviesti** the person invited is in the accusative, and the activity is an infinitive: *Jie **mane** pakvietė žaisti kortomis* (they invited me to play cards). For a meal, use the genitive: *Mane pakvietė **pietų*** (I was invited to dinner).",
    "To react to a refusal, say *Gaila, kad tu negali su mumis eiti* (it is a pity that you can’t go with us). There is a comma before **kad**."
   ],
   "ex": [
    [
     "Ar tu laisvas šį savaitgalį?",
     "Are you free this weekend?"
    ],
    [
     "Beje, ar tu laisva šią popietę?",
     "By the way, are you free this afternoon?"
    ],
    [
     "Man nesinori dirbti; gal vietoj to nueikime į kiną?",
     "I don’t feel like working; what about going to a cinema instead?"
    ],
    [
     "Jie mane pakvietė žaisti kortomis.",
     "They invited me to play cards."
    ],
    [
     "Negalėjau ateiti į tavo gimtadienio vakarėlį.",
     "I couldn’t come to your birthday party."
    ],
    [
     "Gaila, kad tu negali su mumis eiti.",
     "It’s a pity that you can’t go with us."
    ]
   ],
   "drills": [
    [
     "Ask a male friend in Lithuanian: Are you free this weekend?",
     [
      "Ar tu laisvas šį savaitgalį?",
      "Ar esi laisvas šį savaitgalį?"
     ]
    ],
    [
     "Ask a female friend in Lithuanian: By the way, are you free this afternoon?",
     [
      "Beje, ar tu laisva šią popietę?",
      "Beje, ar esi laisva šią popietę?"
     ]
    ],
    [
     "Say in Lithuanian: Let’s go all together!",
     [
      "Eikime visi kartu!"
     ]
    ],
    [
     "Say in Lithuanian: What a pity!",
     [
      "Kaip gaila!"
     ]
    ],
    [
     "Say in Lithuanian, starting with Mane: I was invited to dinner.",
     [
      "Mane pakvietė pietų."
     ]
    ],
    [
     "Say in Lithuanian: They invited me to play cards.",
     [
      "Jie mane pakvietė žaisti kortomis.",
      "Jie pakvietė mane žaisti kortomis."
     ]
    ]
   ],
   "mistake": [
    "Jie man pakvietė žaisti kortomis.",
    "Jie mane pakvietė žaisti kortomis.",
    "Pakviesti takes the accusative: mane, not the dative man."
   ]
  },
  "dialogue": {
   "title": "Gal nueikime į kiną?",
   "lines": [
    [
     "A",
     "Labas, Rūta! Ar tu laisva šį savaitgalį?",
     "Hi, Rūta! Are you free this weekend?"
    ],
    [
     "B",
     "Šeštadienį dirbu, bet sekmadienį esu laisva.",
     "I work on Saturday, but I’m free on Sunday."
    ],
    [
     "A",
     "Puiku! Gal nueikime į kiną?",
     "Great! How about going to the cinema?"
    ],
    [
     "B",
     "Žinoma! Kada ir kur susitiksime?",
     "Of course! When and where shall we meet?"
    ],
    [
     "A",
     "Trečią valandą prie kino teatro.",
     "At three o’clock by the cinema."
    ],
    [
     "B",
     "Gerai. Ar galiu pakviesti savo brolį?",
     "All right. May I invite my brother?"
    ],
    [
     "A",
     "Taip, eikime visi kartu!",
     "Yes, let’s go all together!"
    ]
   ],
   "qs": [
    {
     "q": "Why can’t Rūta go on Saturday?",
     "a": [
      "she works",
      "she is working",
      "because she works"
     ]
    },
    {
     "q": "Who else will come?",
     "a": [
      "her brother",
      "Rūta’s brother",
      "Ruta's brother"
     ]
    }
   ]
  },
  "text": {
   "title": "Mano gimtadienis",
   "kind": "Letter",
   "paras": [
    [
     "Labas, Tomai! Šeštadienį yra mano gimtadienis. Norėčiau pakviesti tave į vakarėlį.",
     "Hi, Tomas! Saturday is my birthday. I would like to invite you to a party."
    ],
    [
     "Vakarėlis prasideda šeštą valandą vakaro. Mano sesuo groja gitara, todėl mes dainuosime ir šoksime.",
     "The party starts at six in the evening. My sister plays the guitar, so we will sing and dance."
    ],
    [
     "Ar gali ateiti? Jeigu esi užsiėmęs, paskambink man. Tikiuosi greitai tave pamatyti!",
     "Can you come? If you are busy, call me. I hope to see you soon!"
    ]
   ],
   "qs": [
    {
     "q": "When does the party start?",
     "a": [
      "at six",
      "at six in the evening",
      "six o’clock",
      "6 pm"
     ]
    },
    {
     "q": "What does the sister play?",
     "a": [
      "the guitar",
      "guitar"
     ]
    },
    {
     "q": "What should Tomas do if he is busy?",
     "a": [
      "call",
      "call the writer",
      "phone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a birthday party on Saturday, but you cannot come. Write a reply of 6–8 sentences: thank your friend, explain why not, and suggest another day.",
   "sub": "A good answer thanks, gives a reason with nes, suggests a time in the accusative and ends warmly.",
   "use": [
    "deja",
    "gaila",
    "kartu"
   ],
   "model": [
    "Labas, Rūta! Labai ačiū, kad pakvietei mane į savo gimtadienio vakarėlį. Deja, šeštadienį aš negaliu ateiti, nes turiu dirbti iki vakaro. Man labai gaila! Gal galime susitikti sekmadienį? Aš esu laisvas visą dieną. Galime nueiti į kiną, o po to kartu išgerti kavos. Paskambink man, jeigu tau tinka. Tikiuosi greitai tave pamatyti! Tomas",
    "Thanks first, gives the reason with nes, then offers a concrete plan for Sunday."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Kada man paskambinsi? Calls, messages and letters",
  "goal": "Make a simple phone call and talk about letters and messages you send and receive.",
  "can": [
   "Use the dative for the person you call or write to: paskambinti jam, parašyti jai",
   "Say what you answer with atsakyti į + accusative",
   "Say who a letter is from with iš + genitive"
  ],
  "words": [
   [
    "skambinti",
    "to call, to be calling",
    "v"
   ],
   [
    "paskambinti",
    "to call, to give a call",
    "v"
   ],
   [
    "laiškas",
    "letter",
    "n"
   ],
   [
    "žinutė",
    "message, text message",
    "n"
   ],
   [
    "telefonas",
    "telephone",
    "n"
   ],
   [
    "gauti",
    "to get, to receive",
    "v"
   ],
   [
    "rašyti",
    "to write",
    "v"
   ],
   [
    "parašyti",
    "to write (and finish)",
    "v"
   ],
   [
    "atsakyti",
    "to answer",
    "v"
   ],
   [
    "palikti",
    "to leave (something)",
    "v"
   ],
   [
    "pamiršti",
    "to forget",
    "v"
   ],
   [
    "ilgas",
    "long",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Calling, writing and answering",
   "summary": "Kada man paskambinsi? (When are you going to call me?) has the person called in the dative: man.",
   "body": [
    "English calls *someone*, but Lithuanian calls *to someone*. The person is in the dative: *Kada **man** paskambinsi?* (when are you going to call me?), *Mes turime paskambinti **policijai*** (we have to call the police).",
    "Writing works in the same way, and the thing written is in the accusative: *Aš parašiau **jai** ilgą laišką* (I wrote a long letter to her). So does leaving a message: *Mano motina paliko **man** žinutę*.",
    "You answer **į** something, with the accusative: *Aš turiu atsakyti **į šį laišką*** (I have to answer this letter).",
    "A letter comes **iš** a person, with the genitive: *Gavau laišką **iš savo draugo*** (I got a letter from my friend)."
   ],
   "ex": [
    [
     "Kada man paskambinsi?",
     "When are you going to call me?"
    ],
    [
     "Aš pamiršau jam šiandien paskambinti.",
     "I forgot to telephone him today."
    ],
    [
     "Aš parašiau jai ilgą laišką.",
     "I wrote a long letter to her."
    ],
    [
     "Mano motina paliko man žinutę.",
     "My mother left me a message."
    ],
    [
     "Aš turiu atsakyti į šį laišką.",
     "I have to answer this letter."
    ],
    [
     "Gavau laišką iš savo draugo.",
     "I got a letter from my friend."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian, starting with Aš: I phoned him.",
     [
      "Aš jam paskambinau.",
      "Aš paskambinau jam."
     ]
    ],
    [
     "Say politely in Lithuanian, using daktaras: Call the doctor!",
     [
      "Paskambinkite daktarui!"
     ]
    ],
    [
     "Ask a friend in Lithuanian: Did you receive my letter?",
     [
      "Ar gavai mano laišką?",
      "Gavai mano laišką?"
     ]
    ],
    [
     "Ask a friend in Lithuanian: Where are you calling from?",
     [
      "Iš kur skambini?",
      "Iš kur tu skambini?"
     ]
    ],
    [
     "Say in Lithuanian: We have to call the police.",
     [
      "Mes turime paskambinti policijai.",
      "Turime paskambinti policijai."
     ]
    ],
    [
     "Say in Lithuanian: I have to answer this letter.",
     [
      "Aš turiu atsakyti į šį laišką.",
      "Turiu atsakyti į šį laišką."
     ]
    ]
   ],
   "mistake": [
    "Aš jį paskambinau.",
    "Aš jam paskambinau.",
    "The person you call is in the dative: jam, not the accusative jį."
   ]
  },
  "dialogue": {
   "title": "Ar gavai mano žinutę?",
   "lines": [
    [
     "A",
     "Labas, Rūta! Ar gavai mano žinutę?",
     "Hi, Rūta! Did you get my message?"
    ],
    [
     "B",
     "Labas, Tomai! Ne, negavau. Kada ją parašei?",
     "Hi, Tomas! No, I didn’t. When did you write it?"
    ],
    [
     "A",
     "Vakar vakare. Aš tau skambinau du kartus.",
     "Last night. I called you twice."
    ],
    [
     "B",
     "Atsiprašau, pamiršau telefoną darbe. Iš kur skambini?",
     "Sorry, I forgot my phone at work. Where are you calling from?"
    ],
    [
     "A",
     "Iš stoties. Ar gali man paskambinti vakare?",
     "From the station. Can you call me in the evening?"
    ],
    [
     "B",
     "Gerai, paskambinsiu tau, kai grįšiu namo.",
     "All right, I’ll call you when I get home."
    ],
    [
     "A",
     "Ačiū! Iki!",
     "Thanks! Bye!"
    ]
   ],
   "qs": [
    {
     "q": "Where did Rūta forget her phone?",
     "a": [
      "at work",
      "work"
     ]
    },
    {
     "q": "When will Rūta call Tomas?",
     "a": [
      "when she gets home",
      "in the evening",
      "this evening"
     ]
    }
   ]
  },
  "text": {
   "title": "Laiškas iš Paryžiaus",
   "kind": "Story",
   "paras": [
    [
     "Vakar gavau laišką iš savo draugo. Jis gyvena Paryžiuje ir retai man skambina.",
     "Yesterday I got a letter from my friend. He lives in Paris and seldom calls me."
    ],
    [
     "Tai buvo ilgas laiškas. Draugas rašo, kad rado naują darbą ir kad jam labai patinka miestas.",
     "It was a long letter. My friend writes that he has found a new job and that he likes the city very much."
    ],
    [
     "Šiandien aš turiu atsakyti į šį laišką. Rytoj jam paskambinsiu, nes noriu viską žinoti.",
     "Today I have to answer this letter. Tomorrow I will call him, because I want to know everything."
    ]
   ],
   "qs": [
    {
     "q": "Where does the friend live?",
     "a": [
      "in Paris",
      "Paris"
     ]
    },
    {
     "q": "What has the friend found?",
     "a": [
      "a new job",
      "new job",
      "a job"
     ]
    },
    {
     "q": "What will the writer do tomorrow?",
     "a": [
      "call him",
      "phone him",
      "call the friend"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Atsimenu, koks jis būdavo: habits then and now",
  "goal": "Talk about how often things happen and describe what people used to do.",
  "can": [
   "Describe repeated past actions with -davo: būdavo, eidavo, žaisdavome",
   "Say how often with retai, kasdien, kartą per savaitę",
   "Say what you are used to with pripratęs / pripratusi + infinitive"
  ],
  "words": [
   [
    "retai",
    "seldom",
    "adv"
   ],
   [
    "dažnai",
    "often",
    "adv"
   ],
   [
    "kasdien",
    "every day",
    "adv"
   ],
   [
    "paprastai",
    "usually",
    "adv"
   ],
   [
    "kartais",
    "sometimes",
    "adv"
   ],
   [
    "kartą per savaitę",
    "once a week",
    "phrase"
   ],
   [
    "bent",
    "at least",
    "particle"
   ],
   [
    "anksčiau",
    "earlier, before",
    "adv"
   ],
   [
    "būdavo",
    "used to be",
    "v"
   ],
   [
    "eidavo",
    "used to go",
    "v"
   ],
   [
    "praleisti",
    "to spend (time)",
    "v"
   ],
   [
    "priprasti",
    "to get used to",
    "v"
   ],
   [
    "atsiminti",
    "to remember",
    "v"
   ],
   [
    "lauke",
    "outdoors, outside",
    "adv"
   ],
   [
    "vaikystė",
    "childhood",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits: how often, and the repeated past in -davo",
   "summary": "Atsimenu, koks jis būdavo (I remember what he used to be like): -davo marks what happened again and again.",
   "body": [
    "Lithuanian has a special past tense for habits, like English *used to*. Take the infinitive, drop **-ti** and add **-davo** for he, she or they: būti, **būdavo**; eiti, **eidavo**. An example is *Atsimenu, koks jis **būdavo*** (I remember what he used to be like).",
    "The same ending describes how people lived: *Didžiąją dalį laiko hebrajų šeimos **praleisdavo** lauke* (Hebrew families spent most of their time outdoors). For “we” the ending is **-davome**: *žaisdavome* (we used to play).",
    "For how often something happens, use **retai** (seldom), **kasdien** (every day) or **kartą per** + accusative: *Jis plauna savo automobilį bent **kartą per savaitę*** (he washes his car at least once a week).",
    "To say what you are used to, a man says **pripratęs** and a woman **pripratusi**, followed by an infinitive: *Esu pripratęs sunkiai dirbti* and *Esu pripratusi sunkiai dirbti*."
   ],
   "ex": [
    [
     "Atsimenu, koks jis būdavo.",
     "I remember what he used to be like."
    ],
    [
     "Didžiąją dalį laiko hebrajų šeimos praleisdavo lauke.",
     "Hebrew families spent most of their time in the open air."
    ],
    [
     "Jis plauna savo automobilį bent kartą per savaitę.",
     "He washes his car at least once a week."
    ],
    [
     "Jis retai rašo savo tėvams.",
     "He seldom writes to his parents."
    ],
    [
     "Pietus kasdien valgau vidurdienį.",
     "I eat lunch every day at noon."
    ],
    [
     "Esu pripratęs sunkiai dirbti.",
     "I am accustomed to working hard."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: I remember what he used to be like.",
     [
      "Atsimenu, koks jis būdavo.",
      "Aš atsimenu, koks jis būdavo."
     ]
    ],
    [
     "Say in Lithuanian: He seldom writes to his parents.",
     [
      "Jis retai rašo savo tėvams."
     ]
    ],
    [
     "A woman is speaking. Say in Lithuanian: I am used to working hard.",
     [
      "Esu pripratusi sunkiai dirbti.",
      "Aš esu pripratusi sunkiai dirbti."
     ]
    ],
    [
     "Say in Lithuanian: He washes his car at least once a week.",
     [
      "Jis plauna savo automobilį bent kartą per savaitę.",
      "Jis bent kartą per savaitę plauna savo automobilį."
     ]
    ],
    [
     "Put eiti into the repeated past: he used to go: jis ___",
     [
      "eidavo"
     ]
    ],
    [
     "Put žaisti into the repeated past: we used to play: mes ___",
     [
      "žaisdavome"
     ]
    ]
   ],
   "mistake": [
    "Vasarą mes žaidėdavome lauke.",
    "Vasarą mes žaisdavome lauke.",
    "The repeated past is built on the infinitive žais-ti, not on the past tense žaidė."
   ]
  },
  "dialogue": {
   "title": "Senelio vaikystė",
   "lines": [
    [
     "A",
     "Seneli, ar atsimeni savo vaikystę?",
     "Grandpa, do you remember your childhood?"
    ],
    [
     "B",
     "Žinoma. Vasarą mes visada žaisdavome lauke.",
     "Of course. In summer we always used to play outside."
    ],
    [
     "A",
     "O kaip būdavo žiemą?",
     "And what was it like in winter?"
    ],
    [
     "B",
     "Žiemą būdavo labai šalta, bet mano brolis kasdien eidavo į mokyklą.",
     "In winter it used to be very cold, but my brother went to school every day."
    ],
    [
     "A",
     "Ar reikėdavo daug dirbti?",
     "Did you have to work a lot?"
    ],
    [
     "B",
     "Taip, reikėdavo anksti keltis ir padėti tėvams.",
     "Yes, we had to get up early and help our parents."
    ],
    [
     "A",
     "O dabar?",
     "And now?"
    ],
    [
     "B",
     "Dabar dirbu retai, bet vis dar esu pripratęs anksti keltis.",
     "Now I seldom work, but I’m still used to getting up early."
    ]
   ],
   "qs": [
    {
     "q": "Where did the children play in summer?",
     "a": [
      "outside",
      "outdoors"
     ]
    },
    {
     "q": "What is the grandfather still used to?",
     "a": [
      "getting up early",
      "rising early"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about your family’s habits when you were a child and what is different now.",
   "sub": "A good answer uses several -davo forms, frequency words, and a clear change from then to now.",
   "use": [
    "būdavo",
    "paprastai",
    "lauke"
   ],
   "model": [
    "Kai buvau vaikas, mūsų šeima gyveno mažame miestelyje. Tėvas dirbo kasdien, todėl didžiąją dalį laiko su mumis praleisdavo mama. Vasarą mes iki vakaro žaisdavome lauke, o žiemą būdavo taip šalta, kad reikėdavo sėdėti namie. Kiekvieną sekmadienį visa šeima eidavo pas senelius. Senelis padėdavo man mokytis, ir aš iki šiol atsimenu jo istorijas. Dabar viskas kitaip. Gyvenu dideliame mieste, dirbu banke ir tėvus aplankau tik kartą per mėnesį. Paprastai jiems skambinu vakarais, bet to nepakanka. Jau esu pripratęs gyventi vienas, tačiau kartais labai ilgiuosi tų vasarų, kai niekam nereikėjo skubėti.",
    "Keeps -davo for repeated past habits, then turns to the present with Dabar viskas kitaip."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tikras draugas būtų padėjęs: what would have happened",
  "goal": "Talk about situations that are not real now and about what would have happened in the past.",
  "can": [
   "Use the conditional in both halves: Jei aš žinočiau tiesą, aš tau ją pasakyčiau",
   "Build the past conditional: būčiau, būtum, būtų + padėjęs / padėjusi",
   "Express a wish with norėčiau būti or jei tik"
  ],
  "words": [
   [
    "turtingas",
    "rich",
    "adj"
   ],
   [
    "raktas",
    "key",
    "n"
   ],
   [
    "pametęs",
    "having lost (an object), masculine",
    "v"
   ],
   [
    "patekti",
    "to get into",
    "v"
   ],
   [
    "atlaikyti",
    "to withstand",
    "v"
   ],
   [
    "nuskristi",
    "to fly to",
    "v"
   ],
   [
    "sparnas",
    "wing",
    "n"
   ],
   [
    "mėnulis",
    "moon",
    "n"
   ],
   [
    "įsivaizduoti",
    "to imagine",
    "v"
   ],
   [
    "pasirinkimas",
    "choice",
    "n"
   ],
   [
    "prarasti",
    "to lose, to be deprived of",
    "v"
   ],
   [
    "išvykti",
    "to depart",
    "v"
   ],
   [
    "laiku",
    "on time",
    "adv"
   ],
   [
    "pakankamai",
    "enough",
    "adv"
   ],
   [
    "jei tik",
    "if only",
    "phrase"
   ],
   [
    "klaida",
    "mistake",
    "n"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions: now and in the past",
   "summary": "Tikras draugas būtų padėjęs (A true friend would have helped) speaks about a past that did not happen.",
   "body": [
    "For something unreal now, Lithuanian uses the conditional in **both** halves, not only after “would”: *Jei aš **žinočiau** tiesą, aš tau ją **pasakyčiau*** (if I knew the truth, I would tell you). A comma separates the halves.",
    "For an unreal past, combine the conditional of būti with the past active participle: **būtų padėjęs**, as in *Tikras draugas būtų padėjęs* (a true friend would have helped). There is no separate pluperfect after jei: it is *jei **būtų pametęs** automobilio raktus* (if he had lost his car keys).",
    "The participle agrees with the subject: one man **padėjęs**, one woman **padėjusi**. With a feminine plural subject it ends in **-usios**: *plonos sienos nebūtų **atlaikiusios** …* (thin walls would not have withstood …). The negation ne- goes on the form of būti.",
    "For a wish about yourself, say *Norėčiau būti turtinga* (I wish I were rich). **Jei tik** adds regret: *Jei tik aš galėčiau kalbėti vokiškai …* (if only I could speak German …)."
   ],
   "ex": [
    [
     "Tikras draugas būtų padėjęs.",
     "A true friend would have helped."
    ],
    [
     "Jei aš žinočiau tiesą, aš tau ją pasakyčiau.",
     "If I knew the truth, I would tell you."
    ],
    [
     "Jei tu galėtum ateiti, aš būčiau labai laimingas.",
     "If you could come, I’d be really happy."
    ],
    [
     "Jis būtų vertinamas skirtingai, jei būtų pametęs automobilio raktus ir mėgintų patekti į savo automobilį.",
     "He would be judged differently if he had lost his car keys and were trying to get into his own car."
    ],
    [
     "Jos dideli įstiklinti langai ir plonos sienos nebūtų atlaikiusios ilgo, intensyvaus puolimo.",
     "Its large glazed windows and thin walls would not have withstood a long, intense attack."
    ],
    [
     "Jeigu turėtume sparnus, ar galėtume nuskristi į mėnulį?",
     "If we had wings, could we fly to the moon?"
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: A true friend would have helped.",
     [
      "Tikras draugas būtų padėjęs."
     ]
    ],
    [
     "Say in Lithuanian: If I knew the truth, I would tell you (a friend).",
     [
      "Jei aš žinočiau tiesą, aš tau ją pasakyčiau.",
      "Jei žinočiau tiesą, tau ją pasakyčiau.",
      "Jeigu žinočiau tiesą, tau ją pasakyčiau."
     ]
    ],
    [
     "A woman is speaking. Say in Lithuanian: I wish I were rich.",
     [
      "Norėčiau būti turtinga.",
      "Aš norėčiau būti turtinga."
     ]
    ],
    [
     "A man is speaking to a friend. Say in Lithuanian: If you could come, I’d be really happy.",
     [
      "Jei tu galėtum ateiti, aš būčiau labai laimingas.",
      "Jei galėtum ateiti, būčiau labai laimingas."
     ]
    ],
    [
     "Complete with pamesti: Jei jis būtų ___ raktus (if he had lost the keys)",
     [
      "pametęs"
     ]
    ],
    [
     "Say in Lithuanian: She would have helped.",
     [
      "Ji būtų padėjusi."
     ]
    ]
   ],
   "mistake": [
    "Tikras draugas būtų padėtas.",
    "Tikras draugas būtų padėjęs.",
    "“Would have helped” needs the active participle padėjęs; padėtas is passive."
   ]
  },
  "dialogue": {
   "title": "Traukinys jau išvyko",
   "lines": [
    [
     "A",
     "Traukinys jau išvyko! Jei nebūčiau pametęs raktų, būtume atvykę laiku.",
     "The train has already left! If I hadn’t lost my keys, we would have arrived on time."
    ],
    [
     "B",
     "Nesijaudink. Jei būčiau žinojusi, kur jie yra, būčiau tau padėjusi.",
     "Don’t worry. If I had known where they were, I would have helped you."
    ],
    [
     "A",
     "Ką dabar darysime?",
     "What shall we do now?"
    ],
    [
     "B",
     "Jei turėčiau pakankamai pinigų, važiuotume taksi.",
     "If I had enough money, we would go by taxi."
    ],
    [
     "A",
     "Gal paskambinkime Tomui? Jis turi automobilį.",
     "Shall we call Tomas? He has a car."
    ],
    [
     "B",
     "Gera mintis. Jei būtume jam paskambinę anksčiau, jau būtume mieste.",
     "Good idea. If we had called him earlier, we would already be in town."
    ]
   ],
   "qs": [
    {
     "q": "Why are they late?",
     "a": [
      "he lost his keys",
      "A lost the keys",
      "lost keys",
      "because of lost keys"
     ]
    },
    {
     "q": "Who has a car?",
     "a": [
      "Tomas",
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Dėl triukšmo, iš baimės: cause and effect",
  "goal": "Explain why something happened and what follows from it, linking causes and results across sentences.",
  "can": [
   "Name a cause with dėl + genitive and kadangi + clause",
   "Name a feeling as the cause with iš + genitive: iš baimės, iš pykčio",
   "State a result with sukelti, lemti and dėl to"
  ],
  "words": [
   [
    "dėl",
    "because of, about",
    "prep"
   ],
   [
    "kadangi",
    "since, as",
    "conj"
   ],
   [
    "dėl to",
    "because of that",
    "phrase"
   ],
   [
    "priežastis",
    "reason, cause",
    "n"
   ],
   [
    "pasekmė",
    "consequence",
    "n"
   ],
   [
    "rezultatas",
    "result",
    "n"
   ],
   [
    "sukelti",
    "to cause",
    "v"
   ],
   [
    "lemti",
    "to determine",
    "v"
   ],
   [
    "žala",
    "damage, harm",
    "n"
   ],
   [
    "baimė",
    "fear",
    "n"
   ],
   [
    "pyktis",
    "anger",
    "n"
   ],
   [
    "triukšmas",
    "noise",
    "n"
   ],
   [
    "nuovargis",
    "tiredness",
    "n"
   ],
   [
    "trūkumas",
    "lack, shortage",
    "n"
   ],
   [
    "nerimauja",
    "worries, is worried",
    "v"
   ],
   [
    "skųstis",
    "to complain",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: dėl, kadangi, iš and dėl to",
   "summary": "Tomas skundėsi dėl triukšmo (Tom complained about the noise): dėl takes the genitive.",
   "body": [
    "Before a noun, the cause is introduced by **dėl** + genitive: *Tomas skundėsi **dėl triukšmo*** (Tom complained about the noise).",
    "Before a whole clause, use **kadangi** (since). It often opens the sentence, and a comma closes its clause: *Kadangi negavau atsakymo, parašiau jai dar kartą* (since I didn’t receive a reply, I wrote to her again).",
    "When a feeling makes the body react, use **iš** + genitive: *Ji drebėjo **iš baimės*** (she was trembling with fear), *Jo kūnas drebėjo **iš pykčio*** (his body was shaking in anger).",
    "For the effect, use **sukelti**. An indefinite amount of the effect is in the genitive: *Mikrobangos gali sukelti **rimtos žalos*** (microwaves can cause serious damage). **Lemti** takes the accusative: *dvasiniai dalykai lemia **mūsų gyvenimą***.",
    "To link two sentences, start the second with **dėl to**: *Pradėjo smarkiai lyti. **Dėl to** mes žaidėme viduje* (it started raining hard; because of that, we played inside)."
   ],
   "ex": [
    [
     "Tomas skundėsi dėl triukšmo.",
     "Tom complained about the noise."
    ],
    [
     "Kadangi negavau atsakymo, parašiau jai dar kartą.",
     "Since I didn’t receive a reply, I wrote to her again."
    ],
    [
     "Ji drebėjo iš baimės.",
     "She was trembling with fear."
    ],
    [
     "Mikrobangos gali sukelti rimtos žalos.",
     "Microwaves can cause serious damage."
    ],
    [
     "Pradėjo smarkiai lyti. Dėl to mes žaidėme viduje.",
     "It started raining hard. Because of that, we played inside."
    ],
    [
     "Ne materialūs, bet dvasiniai dalykai lemia mūsų gyvenimą.",
     "Not material but spiritual things determine our life."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: Tom complained about the noise.",
     [
      "Tomas skundėsi dėl triukšmo."
     ]
    ],
    [
     "Say in Lithuanian: She was trembling with fear.",
     [
      "Ji drebėjo iš baimės."
     ]
    ],
    [
     "Say in Lithuanian: His body was shaking in anger.",
     [
      "Jo kūnas drebėjo iš pykčio."
     ]
    ],
    [
     "Start with Kadangi. Say in Lithuanian: Since he was feeling sick (ligotas), he stayed in bed.",
     [
      "Kadangi jis jautėsi ligotas, jis liko lovoje.",
      "Kadangi jis jautėsi ligotas, liko lovoje."
     ]
    ],
    [
     "Start with Dėl to. Say in Lithuanian: Because of that, he did not attend the meeting.",
     [
      "Dėl to jis nedalyvavo susitikime."
     ]
    ],
    [
     "Start with Kadangi. Say in Lithuanian: Since it’s important, I’ll do it.",
     [
      "Kadangi tai yra svarbu, aš tą padarysiu.",
      "Kadangi tai svarbu, aš tai padarysiu.",
      "Kadangi tai svarbu, tai padarysiu."
     ]
    ]
   ],
   "mistake": [
    "Tomas skundėsi dėl triukšmas.",
    "Tomas skundėsi dėl triukšmo.",
    "Dėl takes the genitive: triukšmo."
   ]
  },
  "dialogue": {
   "title": "Kodėl susitikimas atidėtas?",
   "lines": [
    [
     "A",
     "Kodėl susitikimas buvo atidėtas?",
     "Why was the meeting put off?"
    ],
    [
     "B",
     "Dėl sniego. Kadangi traukiniai vėluoja, pusė komandos dar neatvyko.",
     "Because of the snow. Since the trains are late, half the team hasn’t arrived yet."
    ],
    [
     "A",
     "Ar tai sukels problemų klientams?",
     "Will that cause problems for the clients?"
    ],
    [
     "B",
     "Nemanau. Rezultatus galime atsiųsti rytoj.",
     "I don’t think so. We can send the results tomorrow."
    ],
    [
     "A",
     "Vadovas labai nerimauja dėl šio projekto.",
     "The manager is very worried about this project."
    ],
    [
     "B",
     "Suprantu jį, bet dėl oro niekas nėra kaltas.",
     "I understand him, but nobody is to blame for the weather."
    ],
    [
     "A",
     "Tiesa. Skųstis dėl to neverta.",
     "True. It’s not worth complaining about it."
    ]
   ],
   "qs": [
    {
     "q": "Why are the trains late?",
     "a": [
      "because of the snow",
      "the snow",
      "snow"
     ]
    },
    {
     "q": "When can the results be sent?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "Kodėl mes per mažai miegame?",
   "kind": "Opinion",
   "paras": [
    [
     "Daugelis žmonių skundžiasi nuovargiu. Viena iš priežasčių yra labai paprasta: mes per mažai miegame, nes iki vėlumos dirbame arba žiūrime į telefono ekraną.",
     "Many people complain of tiredness. One of the reasons is very simple: we sleep too little, because we work until late or look at a phone screen."
    ],
    [
     "Miego trūkumas turi rimtų pasekmių. Dėl jo padarome daugiau klaidų ir greičiau supykstame, o ilgainiui jis gali sukelti ir sveikatos problemų.",
     "Lack of sleep has serious consequences. Because of it we make more mistakes and get angry faster, and in the long run it can cause health problems too."
    ],
    [
     "Ką daryti? Kadangi darbo laiko pakeisti negalime, turėtume pakeisti savo įpročius: vakare išjungti telefoną ir eiti miegoti tuo pačiu metu. Tai nėra lengva, bet rezultatas to vertas.",
     "What can we do? Since we cannot change our working hours, we should change our habits: switch off the phone in the evening and go to bed at the same time. It is not easy, but the result is worth it."
    ]
   ],
   "qs": [
    {
     "q": "What do many people complain of?",
     "a": [
      "tiredness",
      "fatigue",
      "being tired"
     ]
    },
    {
     "q": "What can lack of sleep cause in the long run?",
     "a": [
      "health problems",
      "problems with health"
     ]
    },
    {
     "q": "What should we do with the phone in the evening?",
     "a": [
      "switch it off",
      "turn it off"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words about a problem in your street or town: explain its causes and consequences and suggest a solution.",
   "sub": "A good answer links causes and results with dėl, kadangi and dėl to, and ends with a realistic proposal.",
   "use": [
    "priežastis",
    "dėl to",
    "kadangi"
   ],
   "model": [
    "Mūsų gatvėje gyventi darosi vis sunkiau dėl triukšmo. Pagrindinė priežastis yra eismas: kadangi naujas tiltas vis dar uždarytas, visi automobiliai ir autobusai važiuoja pro mūsų langus. Dėl to gyventojai blogai miega, vaikai negali žaisti lauke, o kai kurie žmonės jau nusprendė parduoti savo butus. Be to, intensyvus eismas gali sukelti sveikatos problemų. Žinoma, visai uždaryti gatvės negalima, nes tada nukentėtų parduotuvės ir kavinės. Vis dėlto padėtį galima pagerinti. Mano nuomone, miestas turėtų kuo greičiau atidaryti tiltą, o iki to laiko sumažinti leidžiamą greitį ir neleisti dideliems automobiliams čia važiuoti naktį. Toks sprendimas nekainuotų daug, o rezultatą pajustume iš karto. Kadangi dėl šios problemos kenčia visi, spręsti ją taip pat turime visi kartu.",
    "Goes from cause to consequence to solution, and concedes an objection with žinoma … vis dėlto."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Norint, naudojant, keliaujant: explaining how it is done",
  "goal": "Explain how something works or is done without naming who does it.",
  "can": [
   "Say “in order to” and “by using” with norint and naudojant",
   "Say “before it gets dark” with prieš + -ant",
   "Order the steps with pirmiausia, po to, galiausiai"
  ],
  "words": [
   [
    "norint",
    "if one wants to, in order to",
    "v"
   ],
   [
    "naudojant",
    "by using",
    "v"
   ],
   [
    "keliaujant",
    "while travelling",
    "v"
   ],
   [
    "naudoti",
    "to use",
    "v"
   ],
   [
    "pirmiausia",
    "first of all",
    "adv"
   ],
   [
    "po to",
    "after that",
    "phrase"
   ],
   [
    "galiausiai",
    "finally, in the end",
    "adv"
   ],
   [
    "mygtukas",
    "button",
    "n"
   ],
   [
    "paspausti",
    "to press",
    "v"
   ],
   [
    "išjungti",
    "to switch off",
    "v"
   ],
   [
    "įjungti",
    "to switch on",
    "v"
   ],
   [
    "pasirinkti",
    "to choose",
    "v"
   ],
   [
    "užpildyti",
    "to fill in",
    "v"
   ],
   [
    "mokestis",
    "fee, tax",
    "n"
   ],
   [
    "būdas",
    "way, method",
    "n"
   ],
   [
    "iš karto",
    "at once",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing a process: norint, naudojant, prieš sutemstant",
   "summary": "Kupranugariai dažnai naudojami keliaujant dykumose (Camels are often used to travel in the desert): keliaujant names no person.",
   "body": [
    "Instructions often leave out the person. Lithuanian then uses an unchanging verb form in **-ant** or **-int** (the padalyvis). It comes from the third person present: keliauja, **keliaujant**; naudoja, **naudojant**; nori, **norint**. So: *Kupranugariai dažnai naudojami **keliaujant** dykumose* (camels are often used when travelling in deserts).",
    "**Norint** + infinitive gives the aim, and **reikia** gives the step: *Paprastai **norint** dalyvauti šiuose mokymuose, **reikia** sumokėti tam tikrą mokestį* (to take part in this training, one usually has to pay a certain fee).",
    "**Naudojant** + accusative gives the means: *Šiandien **naudojant kompiuterius** apdorojamos nuotraukos ir vaizdo įrašai* (today photos and videos are processed using computers).",
    "After **prieš**, the same form says before what moment: *Grįžk namo **prieš sutemstant*** (come home before dark).",
    "The thing that is made or used can be the subject of a present passive in **-mas, -ma**: *Vynas yra **daromas** iš vynuogių* (wine is made from grapes). Put the steps in order with **pirmiausia**, **po to** and **galiausiai**."
   ],
   "ex": [
    [
     "Kupranugariai dažnai naudojami keliaujant dykumose.",
     "Camels are often used to travel in the desert."
    ],
    [
     "Paprastai norint dalyvauti šiuose mokymuose, reikia sumokėti tam tikrą mokestį.",
     "To take part in this training, one usually has to pay a certain fee."
    ],
    [
     "Šiandien naudojant kompiuterius apdorojamos nuotraukos ir vaizdo įrašai.",
     "Today photos and videos are processed using computers."
    ],
    [
     "Grįžk namo prieš sutemstant.",
     "Come home before dark."
    ],
    [
     "Vynas yra daromas iš vynuogių.",
     "Wine is made from grapes."
    ],
    [
     "Pirmiausia turite išjungti šviestuvo jungiklį ar atjungti laidą.",
     "First you have to turn off the switch of the light or disconnect the cable."
    ]
   ],
   "drills": [
    [
     "Say to a friend in Lithuanian: Come home before dark.",
     [
      "Grįžk namo prieš sutemstant."
     ]
    ],
    [
     "Say in Lithuanian: Wine is made from grapes.",
     [
      "Vynas yra daromas iš vynuogių.",
      "Vynas daromas iš vynuogių."
     ]
    ],
    [
     "Say in Lithuanian: Everything is done by hand.",
     [
      "Viskas daroma rankomis.",
      "Viskas yra daroma rankomis."
     ]
    ],
    [
     "Start with Tau. Say in Lithuanian: You only need to press the button.",
     [
      "Tau reikia tiktai paspausti mygtuką.",
      "Tau reikia tik paspausti mygtuką."
     ]
    ],
    [
     "Give the -ant / -int form of norėti (nori): ___",
     [
      "norint"
     ]
    ],
    [
     "Give the -ant / -int form of keliauti (keliauja): ___",
     [
      "keliaujant"
     ]
    ]
   ],
   "mistake": [
    "noriant",
    "norint",
    "The third person is nori, with -i, so the form ends in -int."
   ]
  },
  "dialogue": {
   "title": "Kaip nusipirkti bilietą?",
   "lines": [
    [
     "A",
     "Atsiprašau, kaip čia nusipirkti bilietą?",
     "Excuse me, how do you buy a ticket here?"
    ],
    [
     "B",
     "Pirmiausia reikia paspausti žalią mygtuką ir pasirinkti kalbą.",
     "First you need to press the green button and choose the language."
    ],
    [
     "A",
     "O po to?",
     "And after that?"
    ],
    [
     "B",
     "Po to pasirinkite stotį. Norint grįžti tą pačią dieną, reikia dviejų bilietų.",
     "After that, choose the station. To come back the same day, you need two tickets."
    ],
    [
     "A",
     "Ar galima mokėti kortele?",
     "Can you pay by card?"
    ],
    [
     "B",
     "Taip. Mokant kortele, tereikia palaukti kelias sekundes.",
     "Yes. When paying by card, you only have to wait a few seconds."
    ],
    [
     "A",
     "Ir galiausiai gausiu bilietą?",
     "And in the end I’ll get the ticket?"
    ],
    [
     "B",
     "Taip, iš karto.",
     "Yes, at once."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the button to press first?",
     "a": [
      "green"
     ]
    },
    {
     "q": "How many tickets are needed to come back the same day?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Išaugo 90 kartų: describing data and trends",
  "goal": "Report figures, shares and changes precisely.",
  "can": [
   "Choose procentas, procentai or procentų after a number",
   "Give the size of a change: padaugėjo 8 procentais, išaugo 90 kartų",
   "Express shares with trečdalis, ketvirtadalis + genitive plural"
  ],
  "words": [
   [
    "padidėjo",
    "increased",
    "v"
   ],
   [
    "sumažėjo",
    "decreased",
    "v"
   ],
   [
    "sumažinti",
    "to reduce (something)",
    "v"
   ],
   [
    "išaugo",
    "grew, has grown",
    "v"
   ],
   [
    "procentas",
    "per cent",
    "n"
   ],
   [
    "trečdalis",
    "a third",
    "n"
   ],
   [
    "ketvirtadalis",
    "a quarter",
    "n"
   ],
   [
    "penktadalis",
    "a fifth",
    "n"
   ],
   [
    "skaičius",
    "number, figure",
    "n"
   ],
   [
    "duomenys",
    "data",
    "n"
   ],
   [
    "gyventojas",
    "inhabitant, resident",
    "n"
   ],
   [
    "sudaryti",
    "to make up, to constitute",
    "v"
   ],
   [
    "gerokai",
    "considerably",
    "adv"
   ],
   [
    "reikšmingai",
    "significantly",
    "adv"
   ],
   [
    "kone",
    "nearly",
    "adv"
   ],
   [
    "palyginti su",
    "compared with",
    "phrase"
   ],
   [
    "pajamos",
    "income",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures, shares and trends",
   "summary": "Nuo to laiko Kinijos ekonomika išaugo 90 kartų (Since then, China’s economy has grown 90 times).",
   "body": [
    "The form of **procentas** depends on the last part of the number. After 1, 21, 31 it is singular; after 2–9, 22–29 or 34 it is nominative plural: *29 **procentai** apklaustųjų mano …, o 31 **procentas** mano …*. After 10–20 and after 30, 40 and so on it is genitive plural: *Iki 1976 m. buvo atstatyta 30 **procentų** Maču Pikču*.",
    "The group that is being divided stands in the genitive plural: 31 procentas **apklaustųjų** (of those polled), du trečdaliai darbą turinčių **venesueliečių** (two thirds of Venezuelans who have work).",
    "The size of a change is in the instrumental: *priešininkų … padaugėjo 8 **procentais*** (the number of opponents grew by 8 per cent). With “times”, use **kartų** after 90: *ekonomika išaugo 90 kartų*.",
    "Distinguish a thing that shrinks by itself from somebody reducing it. **Sumažėti** has no object: *tainų populiacija reikšmingai **sumažėjo***. **Sumažinti** takes the accusative: *tarifus, kurie gerokai **sumažina** … **kainą***."
   ],
   "ex": [
    [
     "Nuo to laiko Kinijos ekonomika išaugo 90 kartų.",
     "Since then, China’s economic size has grown by 90 times."
    ],
    [
     "Kalbant apie radikalius atsakymus, 29 procentai apklaustųjų mano, kad Australija turėtų kuo greičiau tapti respublika, o 31 procentas mano, kad Australija niekada neturėtų tapti respublika.",
     "At the extremes, 29 per cent of those surveyed believe Australia should become a republic as soon as possible, while 31 per cent believe it should never become one."
    ],
    [
     "Iki 1976 m. buvo atstatyta 30 procentų Maču Pikču. Atstatymo darbai tęsiami iki pat šiol.",
     "By 1976, thirty per cent of Machu Picchu had been restored. Restoration continues to this day."
    ],
    [
     "Du trečdaliai darbą turinčių venesueliečių dirba paslaugų sektoriuje, kone ketvirtadalis – pramonės sektoriuose, o penktadalis – žemės ūkio sektoriuje.",
     "Two thirds of Venezuelans who work do so in the service sector, nearly a quarter in industry and a fifth in agriculture."
    ],
    [
     "Tik keletas skrydžių bendrovių siūlo netekčių tarifus, kurie gerokai sumažina paskutinės minutės kelionių į laidotuves kainą.",
     "Only a few airlines offer bereavement fares, which considerably reduce the cost of last-minute funeral travel."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: Since then, China’s economy has grown 90 times.",
     [
      "Nuo to laiko Kinijos ekonomika išaugo 90 kartų."
     ]
    ],
    [
     "Complete with the right form of procentas: 31 ___ apklaustųjų",
     [
      "procentas"
     ]
    ],
    [
     "Complete with the right form of procentas: 34 ___ apklaustųjų",
     [
      "procentai"
     ]
    ],
    [
     "Complete with the right form of procentas: 20 ___ vandens",
     [
      "procentų"
     ]
    ],
    [
     "Complete (grew by 8 per cent): padaugėjo 8 ___",
     [
      "procentais"
     ]
    ],
    [
     "Give the Lithuanian nouns, joined by ir: a third and a quarter",
     [
      "trečdalis ir ketvirtadalis"
     ]
    ]
   ],
   "mistake": [
    "31 procentai apklaustųjų",
    "31 procentas apklaustųjų",
    "A number ending in the word “one” (31) takes the singular."
   ]
  },
  "dialogue": {
   "title": "Naujausi duomenys",
   "lines": [
    [
     "A",
     "Ar jau matei naujausius duomenis?",
     "Have you seen the latest data yet?"
    ],
    [
     "B",
     "Taip. Klientų skaičius per metus padidėjo 8 procentais.",
     "Yes. The number of clients increased by 8 per cent over the year."
    ],
    [
     "A",
     "O pajamos?",
     "And income?"
    ],
    [
     "B",
     "Pajamos išaugo tik 3 procentais, nes kone trečdalis klientų renkasi pigesnes prekes.",
     "Income grew by only 3 per cent, because nearly a third of the clients choose cheaper goods."
    ],
    [
     "A",
     "O kaip išlaidos?",
     "And what about costs?"
    ],
    [
     "B",
     "Palyginti su praėjusiais metais, jos gerokai sumažėjo.",
     "Compared with last year, they have decreased considerably."
    ],
    [
     "A",
     "Kokią išlaidų dalį sudaro atlyginimai?",
     "What share of the costs do salaries make up?"
    ],
    [
     "B",
     "Maždaug pusę.",
     "About half."
    ]
   ],
   "qs": [
    {
     "q": "By how much did the number of clients increase?",
     "a": [
      "8 per cent",
      "8 percent",
      "by 8%",
      "8%"
     ]
    },
    {
     "q": "What share of the costs are salaries?",
     "a": [
      "about half",
      "half",
      "roughly half"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Naujasis, didžioji, pirmieji: the definite adjective",
  "goal": "Use and understand long adjective forms that single out a known thing or form a fixed term.",
  "can": [
   "Recognise and form naujasis, naujoji, didžiosios",
   "Use long forms in names and terms: Šaltasis karas, gimtoji kalba, pirmoji pagalba",
   "Use long forms as nouns and in affectionate address: turtingieji, mano brangioji"
  ],
  "words": [
   [
    "naujasis",
    "the new (one), masculine",
    "adj"
   ],
   [
    "naujoji",
    "the new (one), feminine",
    "adj"
   ],
   [
    "senoji",
    "the old (one), feminine",
    "adj"
   ],
   [
    "pirmasis",
    "the first (one), masculine",
    "adj"
   ],
   [
    "antrasis",
    "the second (one), masculine",
    "adj"
   ],
   [
    "ketvirtasis",
    "the fourth (one), masculine",
    "adj"
   ],
   [
    "didžioji dalis",
    "the greater part",
    "phrase"
   ],
   [
    "gimtoji kalba",
    "native language",
    "phrase"
   ],
   [
    "pirmoji pagalba",
    "first aid",
    "phrase"
   ],
   [
    "Šaltasis karas",
    "the Cold War",
    "phrase"
   ],
   [
    "turtingieji",
    "the rich",
    "n"
   ],
   [
    "brangioji",
    "dear (to a woman)",
    "n"
   ],
   [
    "karalius",
    "king",
    "n"
   ],
   [
    "planeta",
    "planet",
    "n"
   ],
   [
    "mokslininkas",
    "scientist",
    "n"
   ],
   [
    "įveikti",
    "to overcome, to defeat",
    "v"
   ]
  ],
  "grammar": {
   "title": "Definite (pronominal) adjectives",
   "summary": "Naujoji mašina užima daug vietos (The new machine takes up a lot of room): the long ending points to one known machine.",
   "body": [
    "Lithuanian has no article, but an adjective can be made definite by joining **jis** or **ji** to it: naujas + jis gives **naujasis**, nauja + ji gives **naujoji**. *Naujoji mašina užima daug vietos* is about the particular new machine both speakers know.",
    "Both parts decline, so the endings are long: accusative **-ąjį** in *Herojus pagaliau įveikė **piktąjį** mokslininką* (the hero finally defeated the evil scientist), feminine plural **-osios** in ***Didžiosios** pandos gyvena tik Kinijoje*.",
    "Long forms make fixed terms and names that separate one kind from all others: **didžioji panda** is a species, not a panda that happens to be big. In the same way: **Šaltasis karas**, **pirmoji pagalba**, **gimtoji kalba**.",
    "Ordinal numbers often take the long form when they pick out one member of a series: *Neptūnas yra **aštuntoji** Saulės sistemos planeta*; *Karalius Sedžiongas buvo **ketvirtasis** Džiosono dinastijos karalius*.",
    "A long form can stand alone as a noun, as in **turtingieji bei garsieji** (the rich and the famous), or address somebody dear: *Kaip laikaisi, mano **brangioji**?*"
   ],
   "ex": [
    [
     "Naujoji mašina užima daug vietos.",
     "The new machine takes up a lot of room."
    ],
    [
     "Herojus pagaliau įveikė piktąjį mokslininką.",
     "The hero finally defeated the evil scientist."
    ],
    [
     "Didžiosios pandos gyvena tik Kinijoje.",
     "Giant pandas live only in China."
    ],
    [
     "Neptūnas yra aštuntoji Saulės sistemos planeta.",
     "Neptune is the eighth planet of the solar system."
    ],
    [
     "Karalius Sedžiongas buvo ketvirtasis Džiosono dinastijos karalius; jis yra vienas labiausiai gerbiamų valdovų.",
     "King Sejong was the fourth king of the Joseon Dynasty; he is one of the most highly regarded rulers."
    ],
    [
     "Kaip laikaisi, mano brangioji?",
     "How are you, my dear? (to a woman)"
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: Giant pandas live only in China.",
     [
      "Didžiosios pandos gyvena tik Kinijoje."
     ]
    ],
    [
     "Say in Lithuanian, with the definite form: The new machine takes up a lot of room.",
     [
      "Naujoji mašina užima daug vietos."
     ]
    ],
    [
     "Say in Lithuanian, with the definite form: Neptune is the eighth planet of the solar system.",
     [
      "Neptūnas yra aštuntoji Saulės sistemos planeta."
     ]
    ],
    [
     "To a woman, using brangi in its long form: How are you, my dear?",
     [
      "Kaip laikaisi, mano brangioji?"
     ]
    ],
    [
     "Give the definite nominative of naujas (masculine singular): ___",
     [
      "naujasis"
     ]
    ],
    [
     "Complete with the definite form of piktas: Herojus įveikė ___ mokslininką.",
     [
      "piktąjį"
     ]
    ]
   ],
   "mistake": [
    "Didelės pandos gyvena tik Kinijoje.",
    "Didžiosios pandos gyvena tik Kinijoje.",
    "The name of the species needs the definite form; didelės pandos only means pandas that are big."
   ]
  },
  "dialogue": {
   "title": "Senoji miesto dalis",
   "lines": [
    [
     "A",
     "Atsiprašau, ar čia senoji miesto dalis?",
     "Excuse me, is this the old part of the city?"
    ],
    [
     "B",
     "Taip, o naujoji yra kitoje upės pusėje.",
     "Yes, and the new one is on the other side of the river."
    ],
    [
     "A",
     "O kas yra tas didelis baltas pastatas?",
     "And what is that big white building?"
    ],
    [
     "B",
     "Tai pirmoji miesto biblioteka. Ją pastatė turtingieji miesto gyventojai.",
     "That is the city’s first library. The rich inhabitants of the city built it."
    ],
    [
     "A",
     "Ar ji visada buvo atidaryta?",
     "Was it always open?"
    ],
    [
     "B",
     "Ne. Ji ilgai buvo uždaryta ir atidaryta tik tada, kai baigėsi Šaltasis karas.",
     "No. It was closed for a long time and opened only when the Cold War ended."
    ],
    [
     "A",
     "Ar ten yra knygų mano gimtąja kalba?",
     "Are there books there in my native language?"
    ],
    [
     "B",
     "Žinoma, bet didžioji dalis knygų yra lietuvių kalba.",
     "Of course, but the greater part of the books are in Lithuanian."
    ]
   ],
   "qs": [
    {
     "q": "What is the white building?",
     "a": [
      "the first library",
      "a library",
      "the city’s first library",
      "the city's first library"
     ]
    },
    {
     "q": "When was it opened again?",
     "a": [
      "when the Cold War ended",
      "after the Cold War"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kaimynui paskambinus: compressing a whole clause",
  "goal": "Pack a “when” or “after” clause with its own subject into a dative phrase, as written Lithuanian does.",
  "can": [
   "Say “as the ice melts” with a dative and -ant: tirpstant ledui",
   "Say “after the neighbour had called” with a dative and -us: kaimynui paskambinus",
   "Give time distances with praėjus and likus + dative"
  ],
  "words": [
   [
    "kaimynas",
    "neighbour",
    "n"
   ],
   [
    "pareigūnas",
    "official, officer",
    "n"
   ],
   [
    "susirinkimas",
    "meeting, assembly",
    "n"
   ],
   [
    "gaisras",
    "fire (accident)",
    "n"
   ],
   [
    "dujos",
    "gas",
    "n"
   ],
   [
    "tapatybė",
    "identity",
    "n"
   ],
   [
    "lygis",
    "level",
    "n"
   ],
   [
    "ledas",
    "ice",
    "n"
   ],
   [
    "tirpti",
    "to melt",
    "v"
   ],
   [
    "kilti",
    "to rise",
    "v"
   ],
   [
    "pranešti",
    "to report, to notify",
    "v"
   ],
   [
    "patikrinti",
    "to check",
    "v"
   ],
   [
    "pabaiga",
    "end",
    "n"
   ],
   [
    "atvykus",
    "after arriving, after (someone) has arrived",
    "v"
   ],
   [
    "praėjus",
    "after (a period) has passed",
    "prep"
   ],
   [
    "likus",
    "with (a period) left",
    "prep"
   ]
  ],
  "grammar": {
   "title": "The dative absolute: ledui tirpstant, kaimynui paskambinus",
   "summary": "Tirpstant ledui, vandens lygis kyla (As the ice melts, the water level rises).",
   "body": [
    "When a background action has a **different subject** from the main verb, formal Lithuanian can drop “when” and “after”. The subject of the background action goes into the dative, and its verb becomes an unchanging form: *Tirpstant **ledui**, vandens lygis kyla* (as the ice melts, the water level rises).",
    "The form in **-ant / -int** shows that the two actions go on together. The form in **-us**, made from the past stem, shows that the first one is finished: paskambino, **paskambinus**; atvyko, **atvykus**. Example: ***Kaimynui paskambinus** ir pranešus apie dujų nuotėkį, … pareigūnas išvyko į įvykio vietą*.",
    "The phrase is set off by a comma: ***Pareigūnams patikrinus** rinkėjo tapatybę, rinkėjas įmeta voką į balsadėžę*. Here the officials check, but the voter drops the envelope: two subjects.",
    "If the subject is **the same**, the dative is not possible; the form in **-damas** agrees with it instead: *Jis nemiegojo visą naktį, **skaitydamas** romaną* (he stayed up all night reading a novel).",
    "Two fixed patterns give distance in time: **praėjus** + dative (+ nuo), as in *Praėjus dvejiems metams nuo karo pabaigos*, and **likus** + dative + iki, as in *likus savaitei iki susirinkimo* (with a week left until the meeting)."
   ],
   "ex": [
    [
     "Tirpstant ledui, vandens lygis kyla.",
     "As the ice melts, the water level rises."
    ],
    [
     "Žmogui atvykus į Galapagų salas, buvo atvežta daug žinduolių, įskaitant ožkas, arklius, karves, žiurkes, kates ir šunis.",
     "After man arrived on the Galapagos Islands, many mammals were brought in, including goats, horses, cows, rats, cats and dogs."
    ],
    [
     "Pareigūnams patikrinus rinkėjo tapatybę, rinkėjas įmeta voką į balsadėžę ir pasirašo balsavimo ritinėlį.",
     "After officials verify the voter’s identity, the voter drops the envelope into the ballot box and signs the voting roll."
    ],
    [
     "Praėjus dvejiems metams nuo karo pabaigos buvę sąjungininkai tapo priešais ir prasidėjo Šaltasis karas.",
     "Two years after the end of the war, the former allies became enemies and the Cold War began."
    ],
    [
     "Jis nemiegojo visą naktį, skaitydamas romaną.",
     "He stayed up all night reading a novel."
    ]
   ],
   "drills": [
    [
     "Start with Tirpstant. Say in Lithuanian: As the ice melts, the water level rises.",
     [
      "Tirpstant ledui, vandens lygis kyla."
     ]
    ],
    [
     "Compress into two words, noun first: after the neighbour had called (kaimynas, paskambinti)",
     [
      "Kaimynui paskambinus"
     ]
    ],
    [
     "Compress into two words, noun first: after the officials had arrived (pareigūnai, atvykti)",
     [
      "Pareigūnams atvykus"
     ]
    ],
    [
     "Start with likus: with a week left until the meeting (susirinkimas)",
     [
      "likus savaitei iki susirinkimo"
     ]
    ],
    [
     "Start with praėjus: after two years had passed (dveji metai)",
     [
      "praėjus dvejiems metams"
     ]
    ],
    [
     "Same subject, so use -damas. Say in Lithuanian: He stayed up all night reading a novel.",
     [
      "Jis nemiegojo visą naktį, skaitydamas romaną.",
      "Jis nemiegojo visą naktį skaitydamas romaną."
     ]
    ]
   ],
   "mistake": [
    "Kaimynas paskambinus, atvyko pareigūnas.",
    "Kaimynui paskambinus, atvyko pareigūnas.",
    "The subject of the compressed clause is in the dative: kaimynui."
   ]
  },
  "dialogue": {
   "title": "Dujų nuotėkis",
   "lines": [
    [
     "A",
     "Girdėjau, kad vakar jūsų gatvėje kažkas atsitiko.",
     "I heard that something happened in your street yesterday."
    ],
    [
     "B",
     "Taip. Sutemus pastebėjome, kad name yra dujų nuotėkis.",
     "Yes. After dark we noticed that there was a gas leak in the building."
    ],
    [
     "A",
     "Ar kas nors iš karto pranešė?",
     "Did anyone report it at once?"
    ],
    [
     "B",
     "Žinoma. Kaimynui paskambinus, ugniagesiai atvyko po dešimties minučių.",
     "Of course. After a neighbour called, the firefighters arrived ten minutes later."
    ],
    [
     "A",
     "Ar kas nors nukentėjo?",
     "Was anyone hurt?"
    ],
    [
     "B",
     "Ne. Pareigūnams patikrinus visus butus, mums leido grįžti namo.",
     "No. After the officials had checked all the flats, we were allowed to return home."
    ],
    [
     "A",
     "Gerai, kad nebuvo gaisro.",
     "It’s good that there was no fire."
    ]
   ],
   "qs": [
    {
     "q": "Who called for help?",
     "a": [
      "a neighbour",
      "the neighbour",
      "a neighbor",
      "the neighbor"
     ]
    },
    {
     "q": "What was checked before people could go home?",
     "a": [
      "all the flats",
      "the flats",
      "all the apartments",
      "the apartments"
     ]
    }
   ]
  },
  "text": {
   "title": "Upė prie mūsų kaimo",
   "kind": "Story",
   "paras": [
    [
     "Artėjant pavasariui, upė prie mūsų kaimo visada kelia nerimą. Tais metais žiema buvo ilga ir šalta. Ledui pradėjus tirpti, vanduo kilo greičiau, nei visi tikėjosi.",
     "As spring approaches, the river by our village always causes worry. That year the winter was long and cold. Once the ice had begun to melt, the water rose faster than everyone expected."
    ],
    [
     "Sutemus vanduo pasiekė pirmuosius namus. Kaimynai, nelaukdami pagalbos, patys padėjo seniems žmonėms išeiti. Ugniagesiams atvykus, gatvė jau buvo tuščia.",
     "After dark the water reached the first houses. The neighbours, not waiting for help, helped the old people out themselves. By the time the firefighters arrived, the street was already empty."
    ],
    [
     "Praėjus trims dienoms, gyventojai grįžo namo. Daug kas buvo sugadinta, tačiau niekas nenukentėjo. Ir dabar, likus savaitei iki pavasario, žmonės pirmiausia žiūri ne į dangų, o į upę.",
     "After three days had passed, the residents returned home. A lot had been damaged, but nobody was hurt. And now, with a week left until spring, people look first not at the sky but at the river."
    ]
   ],
   "qs": [
    {
     "q": "What made the water rise?",
     "a": [
      "the melting ice",
      "the ice melted",
      "melting ice"
     ]
    },
    {
     "q": "Who helped the old people?",
     "a": [
      "the neighbours",
      "neighbours",
      "the neighbors",
      "neighbors"
     ]
    },
    {
     "q": "How long was it before the residents returned?",
     "a": [
      "three days",
      "3 days"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Norėčiau pateikti skundą: formal complaints",
  "goal": "Make a formal complaint in speech and in a letter: state the facts, name the fault and ask for a solution.",
  "can": [
   "Say what you are dissatisfied with: nepatenkintas + instrumental",
   "Present damage without blaming, using the passive: buvo sugadintas",
   "Ask formally with prašome / prašau + infinitive"
  ],
  "words": [
   [
    "skundas",
    "complaint",
    "n"
   ],
   [
    "nepatenkintas",
    "dissatisfied",
    "adj"
   ],
   [
    "prekė",
    "article, goods",
    "n"
   ],
   [
    "užsakymas",
    "order",
    "n"
   ],
   [
    "sąskaita",
    "invoice, account",
    "n"
   ],
   [
    "kopija",
    "copy",
    "n"
   ],
   [
    "aptarnavimas",
    "service (to customers)",
    "n"
   ],
   [
    "garantija",
    "guarantee",
    "n"
   ],
   [
    "klientas",
    "customer, client",
    "n"
   ],
   [
    "pristatyti",
    "to deliver, to present",
    "v"
   ],
   [
    "pateikti",
    "to submit",
    "v"
   ],
   [
    "grąžinti",
    "to return, to give back",
    "v"
   ],
   [
    "pakeisti",
    "to replace, to change",
    "v"
   ],
   [
    "sugedo",
    "broke down, has broken down",
    "v"
   ],
   [
    "apgailestauti",
    "to regret",
    "v"
   ],
   [
    "nedelsiant",
    "without delay",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Formal complaints: nepatenkintas kuo, prašome ką padaryti",
   "summary": "Jis yra nepatenkintas rezultatu (He is dissatisfied with the result): the cause of dissatisfaction is in the instrumental.",
   "body": [
    "**Nepatenkintas** agrees with the person, and what is wrong stands in the instrumental: *Jis yra nepatenkintas **rezultatu***; *Mes visi buvome nepatenkinti **sistema***.",
    "State the fault as a fact. With a machine, use **sugedo**: *Skalbimo mašina **sugedo*** (the washing machine has broken down). With damage, the passive avoids naming a culprit: *Jo automobilis **buvo** rimtai **sugadintas*** (his car was seriously damaged).",
    "Ask for action with **prašome** (we ask) or **prašau** (I ask) and an infinitive. The receiver is in the dative: *Prašome **mums atsiųsti** daugiau informacijos* (please send us more information). After **daugiau** the noun is in the genitive: informacijos.",
    "A firm answer to a complaint starts with **apgailestauti**: *Aš labai apgailestauju* (I’m very sorry)."
   ],
   "ex": [
    [
     "Jis yra nepatenkintas rezultatu.",
     "He is unsatisfied with the result."
    ],
    [
     "Mes visi buvome nepatenkinti sistema.",
     "All of us were not satisfied with the system."
    ],
    [
     "Skalbimo mašina sugedo.",
     "The washing machine has broken down."
    ],
    [
     "Jo automobilis buvo rimtai sugadintas.",
     "His car was seriously damaged."
    ],
    [
     "Prašome mums atsiųsti daugiau informacijos.",
     "Please send us more information."
    ],
    [
     "Aš labai apgailestauju.",
     "I’m very sorry."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: He is dissatisfied with the result.",
     [
      "Jis yra nepatenkintas rezultatu.",
      "Jis nepatenkintas rezultatu.",
      "Jis nėra patenkintas rezultatu."
     ]
    ],
    [
     "Say in Lithuanian: The washing machine has broken down.",
     [
      "Skalbimo mašina sugedo."
     ]
    ],
    [
     "Start with Prašome. Say in Lithuanian: Please send us more information.",
     [
      "Prašome mums atsiųsti daugiau informacijos.",
      "Prašome atsiųsti mums daugiau informacijos."
     ]
    ],
    [
     "Say in Lithuanian: His car was seriously damaged.",
     [
      "Jo automobilis buvo rimtai sugadintas."
     ]
    ],
    [
     "Use apgailestauti. Say in Lithuanian: I’m very sorry.",
     [
      "Aš labai apgailestauju.",
      "Labai apgailestauju."
     ]
    ],
    [
     "Complete with aptarnavimas (customer service): Esu nepatenkintas ___.",
     [
      "aptarnavimu"
     ]
    ]
   ],
   "mistake": [
    "Jis yra nepatenkintas su rezultatu.",
    "Jis yra nepatenkintas rezultatu.",
    "The instrumental stands alone here, without su."
   ]
  },
  "dialogue": {
   "title": "Parduotuvėje",
   "lines": [
    [
     "A",
     "Laba diena. Norėčiau pateikti skundą dėl savo užsakymo.",
     "Good day. I’d like to make a complaint about my order."
    ],
    [
     "B",
     "Klausau jūsų. Kas atsitiko?",
     "I’m listening. What happened?"
    ],
    [
     "A",
     "Skalbimo mašina, kurią vakar man pristatėte, neveikia.",
     "The washing machine you delivered to me yesterday doesn’t work."
    ],
    [
     "B",
     "Labai apgailestauju. Ar turite sąskaitą?",
     "I’m very sorry. Do you have the invoice?"
    ],
    [
     "A",
     "Taip, prašom. Esu nepatenkinta ir aptarnavimu: niekas neatsakė į mano laiškus.",
     "Yes, here you are. I’m dissatisfied with the service too: nobody answered my letters."
    ],
    [
     "B",
     "Suprantu. Galime pakeisti prekę nauja arba grąžinti pinigus.",
     "I understand. We can replace the article with a new one or refund the money."
    ],
    [
     "A",
     "Prašau nedelsiant grąžinti pinigus.",
     "Please refund the money without delay."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the machine?",
     "a": [
      "it doesn’t work",
      "it does not work",
      "it doesn't work"
     ]
    },
    {
     "q": "What does the customer choose?",
     "a": [
      "a refund",
      "the money back",
      "her money back",
      "refund"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You bought something that broke down soon after delivery. Write a formal letter of complaint of 120–150 words to the director of the shop.",
   "sub": "A good answer states the facts in order, names what you are dissatisfied with, asks for a specific solution by a date and stays polite.",
   "use": [
    "nedelsiant",
    "garantija",
    "pateikti"
   ],
   "model": [
    "Gerbiamas direktoriau, rašau Jums dėl skalbimo mašinos, kurią prieš dvi savaites nusipirkau Jūsų parduotuvėje. Deja, esu labai nepatenkintas ir preke, ir aptarnavimu. Mašina buvo pristatyta trimis dienomis vėliau, nei buvo numatyta, o po savaitės ji sugedo. Tą pačią dieną paskambinau į parduotuvę, tačiau man pasakė, kad pagalbos teks laukti visą mėnesį. Kadangi namuose turiu du mažus vaikus, tiek ilgai laukti negaliu. Garantija galioja dvejus metus, todėl prašau nedelsiant pakeisti mašiną nauja arba grąžinti man pinigus. Kartu su šiuo laišku siunčiu sąskaitos kopiją ir dvi nuotraukas. Jei iki kito penktadienio negausiu atsakymo, turėsiu pateikti oficialų skundą. Suprantu, kad klaidų padaro visi, ir tikiuosi, kad šią problemą galėsime išspręsti be ginčų. Iš anksto dėkoju už greitą ir aiškų atsakymą. Su pagarba Tomas",
    "Presents the facts in order, asks for one of two solutions by a date, and stays courteous even when warning of the next step."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kuriam tu teiki pirmenybę? Verb and noun partnerships",
  "goal": "Use fixed verb and noun combinations with the case each of them requires.",
  "can": [
   "Use teikti pirmenybę, daryti įspūdį and turėti įtakos with the dative",
   "Use eiti pareigas and turėti omenyje with the accusative",
   "Say that something makes no sense: neturi prasmės, nėra prasmės + infinitive"
  ],
  "words": [
   [
    "teikti pirmenybę",
    "to prefer, to give preference",
    "phrase"
   ],
   [
    "daryti įspūdį",
    "to make an impression",
    "phrase"
   ],
   [
    "turėti įtakos",
    "to have an influence",
    "phrase"
   ],
   [
    "daryti įtaką",
    "to exert influence",
    "phrase"
   ],
   [
    "skirti dėmesio",
    "to devote attention",
    "phrase"
   ],
   [
    "turėti omenyje",
    "to bear in mind, to mean",
    "phrase"
   ],
   [
    "eiti pareigas",
    "to hold a post",
    "phrase"
   ],
   [
    "priimti sprendimą",
    "to make a decision",
    "phrase"
   ],
   [
    "padaryti klaidą",
    "to make a mistake",
    "phrase"
   ],
   [
    "neturi prasmės",
    "makes no sense",
    "phrase"
   ],
   [
    "pasinaudoti galimybe",
    "to take an opportunity",
    "phrase"
   ],
   [
    "įspūdis",
    "impression",
    "n"
   ],
   [
    "patirtis",
    "experience",
    "n"
   ],
   [
    "pareiga",
    "duty",
    "n"
   ],
   [
    "sprendimas",
    "decision, solution",
    "n"
   ],
   [
    "detalė",
    "detail",
    "n"
   ]
  ],
  "grammar": {
   "title": "Collocations and the cases they govern",
   "summary": "Kuriam tu teiki pirmenybę? (Which one do you prefer?) is literally “to which do you give priority?”, so the preferred thing is in the dative.",
   "body": [
    "Formal Lithuanian often says with a verb and a noun what English says with one verb. Learn each pair with its case. **Teikti pirmenybę** (to prefer) needs a dative: ***Kuriam** tu teiki pirmenybę?*",
    "**Daryti įspūdį** (to impress) also takes the dative: *Japonija **man** daro labai didelį įspūdį*. So does **skirti dėmesio** (to devote attention): *daugiausia dėmesio skyrė **klasikiniams tekstams***.",
    "In **turėti įtakos** (to influence) the noun įtaka is in the genitive and the person influenced in the dative: *Jos visa apimanti galia turėjo įtakos **kiekvienam***. The related pair **daryti įtaką** has the accusative: *stereotipai daro įtaką elgesiui*.",
    "**Eiti pareigas** (to hold a post) and **turėti omenyje** (to bear in mind) take a direct object: *ėjo **įvairias pareigas***; *reikėtų turėti omenyje **daugelį dalykų***.",
    "When a pair is negated, its accusative becomes genitive: turėti prasmę, but *Gyvenimas be tavęs neturi **prasmės***. With an infinitive, say *Man nėra prasmės eiti į mokyklą* (there’s no point for me to go to school)."
   ],
   "ex": [
    [
     "Kuriam tu teiki pirmenybę?",
     "Which one do you prefer?"
    ],
    [
     "Japonija man daro labai didelį įspūdį, aš jaučiu didelę pagarbą Japonijos gyventojams.",
     "Japan impresses me very much; I feel great respect for the people of Japan."
    ],
    [
     "Jos visa apimanti galia turėjo įtakos kiekvienam – nuo karaliaus iki paprasto žmogaus.",
     "Its all-pervading power affected everyone, from king to commoner."
    ],
    [
     "Prieš kelionę ir keliaujant reikėtų turėti omenyje daugelį dalykų.",
     "Before a trip and while travelling, there are many things to bear in mind."
    ],
    [
     "Prieš „Simpsonus“ Simonas dirbo keliose laidose ir ėjo įvairias pareigas.",
     "Before The Simpsons, Simon had worked on several shows in various positions."
    ],
    [
     "Gyvenimas be tavęs neturi prasmės.",
     "Life without you makes no sense."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Lithuanian, starting with Kuriam: Which one do you prefer?",
     [
      "Kuriam tu teiki pirmenybę?",
      "Kuriam teiki pirmenybę?"
     ]
    ],
    [
     "Say in Lithuanian: Life without you makes no sense.",
     [
      "Gyvenimas be tavęs neturi prasmės."
     ]
    ],
    [
     "Start with Man. Say in Lithuanian: There’s no point for me to go to school.",
     [
      "Man nėra prasmės eiti į mokyklą."
     ]
    ],
    [
     "Say in Lithuanian: I made a serious mistake.",
     [
      "Aš padariau rimtą klaidą.",
      "Padariau rimtą klaidą."
     ]
    ],
    [
     "Say in Lithuanian: Tom made the same mistake again.",
     [
      "Tomas vėl padarė tą pačią klaidą."
     ]
    ],
    [
     "Complete with įtaka: Jos galia turėjo ___ kiekvienam.",
     [
      "įtakos"
     ]
    ]
   ],
   "mistake": [
    "Rūkymas įtakoja sveikatą.",
    "Rūkymas turi įtakos sveikatai.",
    "The verb įtakoti is not accepted in the standard language; say turėti įtakos or daryti įtaką with the dative."
   ]
  },
  "dialogue": {
   "title": "Du kandidatai",
   "lines": [
    [
     "A",
     "Kuriam kandidatui tu teiki pirmenybę?",
     "Which candidate do you prefer?"
    ],
    [
     "B",
     "Antrajam. Jo patirtis man padarė didelį įspūdį.",
     "The second. His experience made a great impression on me."
    ],
    [
     "A",
     "O ką manai apie pirmąjį?",
     "And what do you think of the first?"
    ],
    [
     "B",
     "Jis malonus, bet per mažai dėmesio skiria detalėms.",
     "He is pleasant, but he pays too little attention to details."
    ],
    [
     "A",
     "Turėk omenyje, kad jis jau ėjo vadovo pareigas.",
     "Bear in mind that he has already held the post of manager."
    ],
    [
     "B",
     "Žinau, bet tai neturi įtakos mano nuomonei.",
     "I know, but that has no influence on my opinion."
    ],
    [
     "A",
     "Gerai. Nėra prasmės ilgiau laukti, todėl priimkime sprendimą šiandien.",
     "All right. There’s no point in waiting any longer, so let’s make the decision today."
    ]
   ],
   "qs": [
    {
     "q": "What impressed B about the second candidate?",
     "a": [
      "his experience",
      "experience"
     ]
    },
    {
     "q": "What does the first candidate pay too little attention to?",
     "a": [
      "details",
      "detail"
     ]
    }
   ]
  }
 }
]);
