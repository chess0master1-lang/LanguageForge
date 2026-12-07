import { advBlock } from './_adv.js';

// Croatian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HR = advBlock('hr', 29, [
 {
  "level": "A2",
  "title": "Kakav je? Describing people and places",
  "goal": "Describe what people and places look like, making adjectives agree with the person or thing described.",
  "can": [
   "Describe a woman with lijepa, visoka and a man with pametan, star",
   "Strengthen a description with vrlo, veoma, jako and tako",
   "Describe hair and eyes with imati: Piotr ima crnu kosu"
  ],
  "words": [
   [
    "lijepa",
    "pretty, beautiful (feminine)",
    "adj"
   ],
   [
    "visoka",
    "tall (feminine)",
    "adj"
   ],
   [
    "velika",
    "big (feminine)",
    "adj"
   ],
   [
    "pametan",
    "smart, clever (masculine)",
    "adj"
   ],
   [
    "pametna",
    "smart, clever (feminine)",
    "adj"
   ],
   [
    "star",
    "old (masculine)",
    "adj"
   ],
   [
    "znatiželjan",
    "curious (masculine)",
    "adj"
   ],
   [
    "blijedo",
    "pale (form used after izgledaš)",
    "adv"
   ],
   [
    "izgledaš",
    "you look (appear)",
    "v"
   ],
   [
    "veoma",
    "very",
    "adv"
   ],
   [
    "crnu",
    "black (feminine, accusative)",
    "adj"
   ],
   [
    "plavu",
    "blond, blue (feminine, accusative)",
    "adj"
   ],
   [
    "kosu",
    "hair (accusative)",
    "n"
   ],
   [
    "oči",
    "eyes",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjective agreement in descriptions",
   "summary": "An adjective takes the ending of the person or thing it describes: Ona je veoma lijepa (She is very pretty).",
   "body": [
    "Croatian adjectives change their ending to match the gender of what they describe. About a woman or a feminine noun the adjective ends in **-a**: **Ona je veoma lijepa.** (She is very pretty.), **Ona nije visoka.** (She is not tall.). **Kuća** is feminine, so the house is **velika**: **Kuća je bila velika.** (The house was big.)",
    "About a man or a masculine noun the adjective has no ending: **pametan**, **star**, **znatiželjan**. Compare **Zašto si tako pametan?** said to a man with **Zašto si tako pametna?** said to a woman. **Auto** is masculine: **Koliko je star tvoj auto?** (How old is your car?)",
    "Neuter nouns take **-o**: **Stablo je zeleno.** (The tree is green.) but **Trava je zelena.** (The grass is green.), because **trava** is feminine. After **izgledaš** (you look) the attested example uses the **-o** form: **Izgledaš vrlo blijedo.** (You look very pale.)",
    "To make a description stronger, put **vrlo**, **veoma**, **jako** or **tako** before the adjective: **Imaš jako prodorne oči.** (You have very piercing eyes.), **Hrvatska je bila tako lijepa.** (Croatia was so beautiful.)",
    "Hair and eyes are described with **imati** and the accusative, and the adjective takes the accusative ending too: **kosa** becomes **kosu**, and **crna**, **plava** become **crnu**, **plavu**: **Piotr ima crnu, a Lech plavu kosu.** (Piotr has black hair but Lech has blond hair.)"
   ],
   "ex": [
    [
     "Ona je veoma lijepa.",
     "She is very pretty."
    ],
    [
     "Ona nije visoka.",
     "She is not tall."
    ],
    [
     "Kuća je bila velika.",
     "The house was big."
    ],
    [
     "Zašto si tako pametna?",
     "Why are you so smart? (to a woman)"
    ],
    [
     "Izgledaš vrlo blijedo.",
     "You look very pale."
    ],
    [
     "Piotr ima crnu, a Lech plavu kosu.",
     "Piotr has black hair but Lech has blond hair."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: She is very pretty.",
     [
      "Ona je veoma lijepa."
     ]
    ],
    [
     "Say in Croatian: She is not tall.",
     [
      "Ona nije visoka."
     ]
    ],
    [
     "Say in Croatian, to a man: Why are you so smart?",
     [
      "Zašto si tako pametan?"
     ]
    ],
    [
     "Say in Croatian: The house was big.",
     [
      "Kuća je bila velika."
     ]
    ],
    [
     "Say in Croatian: You look very pale.",
     [
      "Izgledaš vrlo blijedo."
     ]
    ],
    [
     "Say in Croatian: How old is your car?",
     [
      "Koliko je star tvoj auto?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tko su oni?",
   "lines": [
    [
     "A",
     "Tko su oni?",
     "Who are they?"
    ],
    [
     "B",
     "To je Marija. Marija je liječnica.",
     "This is Mary. Mary is a doctor."
    ],
    [
     "A",
     "Ona je veoma lijepa.",
     "She is very pretty."
    ],
    [
     "B",
     "Da, ali ona nije visoka.",
     "Yes, but she is not tall."
    ],
    [
     "A",
     "A tko je taj čovjek?",
     "And who is that man?"
    ],
    [
     "B",
     "To je moj brat. On je znanstvenik.",
     "That is my brother. He is a scientist."
    ],
    [
     "A",
     "Koliko je star?",
     "How old is he?"
    ],
    [
     "B",
     "Zašto si odjednom znatiželjan?",
     "Why are you curious all of a sudden?"
    ]
   ],
   "qs": [
    {
     "q": "What is Mary's job?",
     "a": [
      "She is a doctor",
      "doctor"
     ]
    },
    {
     "q": "What does B's brother do?",
     "a": [
      "He is a scientist",
      "scientist"
     ]
    }
   ]
  },
  "text": {
   "title": "Moja obitelj",
   "kind": "Letter",
   "paras": [
    [
     "Moja žena se zove Lidia Zarębowa. Ona je veoma lijepa, ali nije visoka.",
     "My wife's name is Lidia Zarębowa. She is very pretty, but she is not tall."
    ],
    [
     "Prije smo živjeli u Parizu. Kuća je bila velika.",
     "We lived in Paris before. The house was big."
    ],
    [
     "Magdalena i Ania su dobre prijateljice. Piotr ima crnu, a Lech plavu kosu.",
     "Magdalena and Ania are good friends. Piotr has black hair but Lech has blond hair."
    ]
   ],
   "qs": [
    {
     "q": "Is the writer's wife tall?",
     "a": [
      "No",
      "She is not tall"
     ]
    },
    {
     "q": "Where did they live before?",
     "a": [
      "In Paris",
      "Paris"
     ]
    },
    {
     "q": "What colour is Lech's hair?",
     "a": [
      "Blond",
      "fair"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of someone in your family and the place where you used to live. Say what the person looks like and what the place was like.",
   "sub": "A good answer names the person, uses at least three adjectives with the right gender ending, and uses vrlo, veoma or tako once.",
   "use": [
    "lijepa",
    "visoka",
    "velika"
   ],
   "model": [
    "Moja žena se zove Lidia Zarębowa. Ona je veoma lijepa, ali nije visoka. Marija je liječnica. Prije smo živjeli u Parizu. Kuća je bila velika.",
    "The model keeps every feminine adjective in -a and contrasts two qualities with ali."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Moraš, ne moraš, trebao bih: obligation and advice",
  "goal": "Say what someone must do, does not have to do, may do and should do.",
  "can": [
   "Use moram, moraš, mora, moramo, moraju + infinitive",
   "Tell no obligation (ne moraš) apart from prohibition (ne smijemo)",
   "Give advice with trebao bih and permission with možeš"
  ],
  "words": [
   [
    "moraš",
    "you must, you have to",
    "v"
   ],
   [
    "moramo",
    "we must, we have to",
    "v"
   ],
   [
    "moraju",
    "they must, they have to",
    "v"
   ],
   [
    "ne moraš",
    "you don't have to",
    "phrase"
   ],
   [
    "ne smijemo",
    "we must not, we are not allowed to",
    "phrase"
   ],
   [
    "trebao bih",
    "I should (said by a man)",
    "phrase"
   ],
   [
    "slušati",
    "to listen",
    "v"
   ],
   [
    "ostati",
    "to stay",
    "v"
   ],
   [
    "dopustiti",
    "to allow, to let",
    "v"
   ],
   [
    "cifrati",
    "to dress up (used with se)",
    "v"
   ],
   [
    "umrijeti",
    "to die",
    "v"
   ],
   [
    "strpljenja",
    "patience (genitive)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation, permission and advice",
   "summary": "Use morati + infinitive for must: Moraš ići (You have to go).",
   "body": [
    "**Morati** (must, have to) is followed by an infinitive. Its present forms are **moram**, **moraš**, **mora**, **moramo**, **moraju**: **Moraš ići.** (You have to go.), **On mora ostati.** (He must stay.), **Moramo ih vidjeti.** (We have to see them.), **Svi ljudi moraju umrijeti.** (All men must die.) To ask, add **li**: **Moram li ostati?** (Do I have to stay?)",
    "**Ne moraš** means there is no obligation, not that something is forbidden: **Ne moraš se cifrati.** (You don't have to dress up.) The person is free to dress up or not.",
    "To forbid, use **smjeti** with **ne**: **Ne smijemo im dopustiti da nam to rade.** (We can't let them do this to us.) For permission use **moći**: **Možeš ići tamo.** (You may go there.)",
    "For advice, use the conditional of **trebati**: **trebao bih** (I should): **Trebao bih to učiniti sada.** (I should do it now.) With **možda** it becomes a softer suggestion: **Sutra ujutro počinjem rano, možda bih trebao otići spavati.** (I start early tomorrow, maybe I should go to sleep soon.)"
   ],
   "ex": [
    [
     "Moraš slušati.",
     "You have to listen."
    ],
    [
     "Moram li ostati?",
     "Do I have to stay?"
    ],
    [
     "Ne moraš se cifrati.",
     "You don't have to dress up."
    ],
    [
     "Možeš ići tamo.",
     "You may go there."
    ],
    [
     "Trebao bih to učiniti sada.",
     "I should do it now."
    ],
    [
     "Ne smijemo im dopustiti da nam to rade.",
     "We can't let them do this to us."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: You have to listen.",
     [
      "Moraš slušati."
     ]
    ],
    [
     "Say in Croatian: Do I have to stay?",
     [
      "Moram li ostati?"
     ]
    ],
    [
     "Say in Croatian: You don't have to dress up.",
     [
      "Ne moraš se cifrati."
     ]
    ],
    [
     "Say in Croatian: You may go there.",
     [
      "Možeš ići tamo."
     ]
    ],
    [
     "Say in Croatian (a man speaking): I should do it now.",
     [
      "Trebao bih to učiniti sada."
     ]
    ],
    [
     "Say in Croatian: We must go.",
     [
      "Moramo ići."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Moramo ići",
   "lines": [
    [
     "A",
     "Moramo ići.",
     "We must go."
    ],
    [
     "B",
     "Moram li se cifrati?",
     "Do I have to dress up?"
    ],
    [
     "A",
     "Ne moraš se cifrati.",
     "You don't have to dress up."
    ],
    [
     "B",
     "Može li Tom voziti?",
     "Can Tom drive?"
    ],
    [
     "A",
     "Ne. Tom mora ostati.",
     "No. Tom has to stay."
    ],
    [
     "B",
     "Onda ću ostati kod kuće.",
     "Then I'll stay at home."
    ],
    [
     "A",
     "Ne moraš ostati. Možeš ići sa mnom.",
     "You don't have to stay. You can go with me."
    ]
   ],
   "qs": [
    {
     "q": "Does B have to dress up?",
     "a": [
      "No",
      "No, B doesn't have to"
     ]
    },
    {
     "q": "Who has to stay?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is starting a new course. Write them some advice in 80–100 words: what they must do, what they don't have to do, and what they should keep in mind.",
   "sub": "A good answer uses moraš at least twice, includes one ne moraš for something optional, and ends with encouragement.",
   "use": [
    "moraš",
    "slušati",
    "strpljenja"
   ],
   "model": [
    "Bok, Ana! Čujem da počinješ učiti hrvatski. Imam nekoliko savjeta za tebe. Prvo, moraš slušati. Slušaj učitelja, glazbu i ljude u autobusu. Moraš i govoriti svaki dan, makar samo pet minuta. Ne moraš znati sve riječi i ne moraš govoriti savršeno. Nemoj se bojati grešaka, jer svi griješimo. Trebala bi zapisati nove riječi i ponoviti ih navečer. Ako nešto ne razumiješ, pitaj. Ne moraš kupiti skupe knjige, u knjižnici ih ima mnogo. Imaj malo strpljenja s tim što radiš. Na početku je teško, ali poslije će biti lakše. Sigurna sam da ćeš uspjeti. Sretno!",
    "The model separates real obligations (moraš) from something optional (ne moraš) and closes with encouragement."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Već, još, nikad: experiences and results",
  "goal": "Talk about experiences and results so far: what you have already done, have not done yet, or have never done.",
  "can": [
   "Use the perfect for experiences: Bio sam u Africi",
   "Say already and not yet with već and još … nisam",
   "Say once, never and just with jednom, nikad and tek"
  ],
  "words": [
   [
    "pokušao",
    "tried (masculine)",
    "v"
   ],
   [
    "pokušala",
    "tried (feminine)",
    "v"
   ],
   [
    "jednom",
    "once",
    "adv"
   ],
   [
    "posjetila",
    "visited (feminine)",
    "v"
   ],
   [
    "naučio",
    "learnt (masculine)",
    "v"
   ],
   [
    "našao",
    "found (masculine)",
    "v"
   ],
   [
    "još uvijek",
    "still",
    "adv"
   ],
   [
    "suha",
    "dry (feminine)",
    "adj"
   ],
   [
    "tek",
    "just, only just",
    "adv"
   ],
   [
    "nikad",
    "never",
    "adv"
   ],
   [
    "ikad",
    "ever",
    "adv"
   ],
   [
    "promijenio",
    "changed (masculine)",
    "v"
   ],
   [
    "Africi",
    "Africa (locative)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences and results so far",
   "summary": "Use već with the perfect for something already done: Već sam pokušao (I've already tried).",
   "body": [
    "Croatian has no separate present perfect. The ordinary perfect (**sam**, **si**, **je** + the -o / -la form) also covers English \"have done\": **Bio sam u Africi.** (I was / have been in Africa.), **Tom je promijenio svoje ime.** (Tom has changed his name.), **Otvorio sam prozor.** (I have opened the window.)",
    "**Već** means already. The ending of the verb follows the speaker: a man says **Već sam pokušao.**, a woman says **Već sam pokušala.** (I've already tried.)",
    "**Još** with a negated verb means not yet, and **još uvijek** means still: **Nisam to još naučio.** (I haven't learnt it yet.), **Moja majica još nije suha.** (My shirt isn't dry yet.), **Još uvijek nisam našao posao.** (I still haven't found a job.)",
    "**Jednom** means once and **nikad** means never; with **nikad** the verb is also negated: **Jednom je posjetila New York.** (She has visited New York once.), **Nikad nisam volio biologiju.** (I never liked biology.) **Tek** means just: **Tek sam se okupao.** (I just took a bath.)"
   ],
   "ex": [
    [
     "Već sam pokušala.",
     "I've already tried. (a woman speaking)"
    ],
    [
     "Bio sam u Africi.",
     "I was in Africa."
    ],
    [
     "Nisam to još naučio.",
     "I haven't learnt it yet."
    ],
    [
     "Još uvijek nisam našao posao.",
     "I still haven't found a job."
    ],
    [
     "Jednom je posjetila New York.",
     "She has visited New York once."
    ],
    [
     "Tek sam se okupao.",
     "I just took a bath."
    ]
   ],
   "drills": [
    [
     "Say in Croatian (a woman speaking): I've already tried.",
     [
      "Već sam pokušala."
     ]
    ],
    [
     "Say in Croatian (a man speaking): I haven't learnt it yet.",
     [
      "Nisam to još naučio."
     ]
    ],
    [
     "Say in Croatian (a man speaking): I still haven't found a job.",
     [
      "Još uvijek nisam našao posao."
     ]
    ],
    [
     "Say in Croatian: My shirt isn't dry yet.",
     [
      "Moja majica još nije suha."
     ]
    ],
    [
     "Say in Croatian: She has visited New York once.",
     [
      "Jednom je posjetila New York."
     ]
    ],
    [
     "Say in Croatian (a man speaking): I never liked biology.",
     [
      "Nikad nisam volio biologiju."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Jesi li ikad bio u Africi?",
   "lines": [
    [
     "A",
     "Jesi li ikad bio u Africi?",
     "Have you ever been to Africa?"
    ],
    [
     "B",
     "Da, bio sam u Africi. A ti?",
     "Yes, I've been to Africa. And you?"
    ],
    [
     "A",
     "Nisam. Ali prije smo živjeli u Parizu.",
     "I haven't. But we lived in Paris before."
    ],
    [
     "B",
     "Jesi li našao posao?",
     "Have you found a job?"
    ],
    [
     "A",
     "Još uvijek nisam našao posao.",
     "I still haven't found a job."
    ],
    [
     "B",
     "Jesi li pokušao?",
     "Have you tried?"
    ],
    [
     "A",
     "Već sam pokušao.",
     "I've already tried."
    ],
    [
     "B",
     "Nemoj se bojati grešaka.",
     "Don't be afraid of making mistakes."
    ]
   ],
   "qs": [
    {
     "q": "Where has B been?",
     "a": [
      "Africa",
      "In Africa"
     ]
    },
    {
     "q": "Has A found a job?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Prije nego, nakon, zatim: telling events in order",
  "goal": "Tell a short story in the right order, saying what happened before, after and as a result.",
  "can": [
   "Link events with prije nego, nakon and kada",
   "Move a story on with zatim and explain with zbog toga",
   "Give a result with tako … da"
  ],
  "words": [
   [
    "prije nego",
    "before (linking two clauses)",
    "conj"
   ],
   [
    "nakon",
    "after",
    "prep"
   ],
   [
    "zatim",
    "then, next",
    "adv"
   ],
   [
    "zbog toga",
    "that is why, because of that",
    "phrase"
   ],
   [
    "otišao",
    "left, went away (masculine)",
    "v"
   ],
   [
    "došao",
    "came, arrived (masculine)",
    "v"
   ],
   [
    "prekasno",
    "too late",
    "adv"
   ],
   [
    "digao",
    "got up (masculine, with se)",
    "v"
   ],
   [
    "rano",
    "early",
    "adv"
   ],
   [
    "završim",
    "I finish (perfective)",
    "v"
   ],
   [
    "odlučili",
    "decided (plural)",
    "v"
   ],
   [
    "padala",
    "was falling (of rain)",
    "v"
   ],
   [
    "sljedeći",
    "next",
    "adj"
   ],
   [
    "deset",
    "ten",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing events in the past",
   "summary": "Use prije nego to put one event before another: Tom je otišao prije nego sam došao (Tom left before I arrived).",
   "body": [
    "**Prije nego** + a clause means before: **Tom je otišao prije nego sam došao.** (Tom left before I arrived.) A fuller form, **prije nego što**, appears in formal writing: **... proći će mnogo godina prije nego što se izgrade korisni fuzijski reaktori.** (... it will take many years before useful fusion reactors are built.)",
    "**Nakon** + a noun means after: **Vidio sam ga nakon deset godina.** (I saw him after ten years.) Before a whole clause the attested form is **nakon što**: **Unutar tjedan dana nakon što je Italija proglasila rat ...** (Within a week of Italy's declaration of war ...)",
    "**Kad / kada** introduces the time of an event. About the past: **Kad je završila borba za Francusku, Njemačka je počela s pripremama za napad na Britaniju.** About the future, the attested example uses the perfective present after **kada**: **Doći ću kada završim svoju domaću zadaću.** (I'll come when I have done my homework.)",
    "**Zatim** moves a sequence on: **Promiješajte zajedno dva suha praha, a zatim ih ... stisnite u lopticu.** (Swirl the two powders together and then squeeze them into a ball.) **Zbog toga** gives the reason looking back: **Zbog toga sam se rano digao tog jutra.** (That is why I got up early this morning.) **Tako … da** gives a result: **Kiša je tako jako padala da smo odlučili posjetiti ga neki drugi dan.** (It rained so hard that we decided to visit him on another day.)"
   ],
   "ex": [
    [
     "Tom je otišao prije nego sam došao.",
     "Tom left before I arrived."
    ],
    [
     "Vidio sam ga nakon deset godina.",
     "I saw him after ten years."
    ],
    [
     "Doći ću kada završim svoju domaću zadaću.",
     "I'll come when I have done my homework."
    ],
    [
     "Zbog toga sam se rano digao tog jutra.",
     "That is why I got up early this morning."
    ],
    [
     "Kiša je tako jako padala da smo odlučili posjetiti ga neki drugi dan.",
     "It rained so hard that we decided to visit him on another day."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: Tom left before I arrived.",
     [
      "Tom je otišao prije nego sam došao."
     ]
    ],
    [
     "Say in Croatian: I saw him after ten years.",
     [
      "Vidio sam ga nakon deset godina."
     ]
    ],
    [
     "Say in Croatian: I'll come when I have done my homework.",
     [
      "Doći ću kada završim svoju domaću zadaću."
     ]
    ],
    [
     "Say in Croatian (a man speaking): That is why I got up early this morning.",
     [
      "Zbog toga sam se rano digao tog jutra."
     ]
    ],
    [
     "Say in Croatian (a man speaking): I came too late.",
     [
      "Došao sam prekasno."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Došao si prekasno",
   "lines": [
    [
     "A",
     "Kada si se vratio?",
     "When did you come back?"
    ],
    [
     "B",
     "Vratio sam se danas.",
     "I came back today."
    ],
    [
     "A",
     "Jesi li vidio Toma?",
     "Did you see Tom?"
    ],
    [
     "B",
     "Ne. Tom je otišao prije nego sam došao.",
     "No. Tom left before I arrived."
    ],
    [
     "A",
     "Došao si prekasno!",
     "You came too late!"
    ],
    [
     "B",
     "Da. Kiša je tako jako padala.",
     "Yes. It was raining so hard."
    ],
    [
     "A",
     "Moramo ga vidjeti.",
     "We have to see him."
    ]
   ],
   "qs": [
    {
     "q": "When did B come back?",
     "a": [
      "Today"
     ]
    },
    {
     "q": "Why did B arrive late?",
     "a": [
      "It was raining hard",
      "Because of the rain"
     ]
    }
   ]
  },
  "text": {
   "title": "Bolje ikad nego nikad",
   "kind": "Story",
   "paras": [
    [
     "Neki prijatelji su me pozvali na večeru. Kiša je tako jako padala da smo odlučili posjetiti ih neki drugi dan.",
     "Some friends invited me to dinner. It rained so hard that we decided to visit them on another day."
    ],
    [
     "Sljedeći dan sam se rano digao, ali ipak sam došao prekasno. Tom je otišao prije nego sam došao.",
     "The next day I got up early, but I still came too late. Tom left before I arrived."
    ],
    [
     "Vidio sam ga tek nakon deset dana. Bolje ikad nego nikad.",
     "I only saw him after ten days. Better late than never."
    ]
   ],
   "qs": [
    {
     "q": "Why did they not go to dinner?",
     "a": [
      "It rained hard",
      "Because of the rain"
     ]
    },
    {
     "q": "Who had left when the narrator arrived?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When did the narrator finally see him?",
     "a": [
      "After ten days",
      "ten days later"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Možete li …? Requests in shops and hotels",
  "goal": "Make polite requests and report a problem to staff in a hotel, shop or café.",
  "can": [
   "Ask staff with Imate li …?, Prodajete li …?",
   "Request politely with Možete li mi …? and Hoćete li …?",
   "Order with an accusative + molim and report a problem: Moj mobitel je ukraden"
  ],
  "words": [
   [
    "možete li",
    "could you, can you (polite)",
    "phrase"
   ],
   [
    "poslati",
    "to send",
    "v"
   ],
   [
    "brošuru",
    "brochure (accusative)",
    "n"
   ],
   [
    "slobodnih soba",
    "free rooms, vacancies",
    "phrase"
   ],
   [
    "prodajete",
    "you sell (polite or plural)",
    "v"
   ],
   [
    "baterije",
    "batteries",
    "n"
   ],
   [
    "najbliža",
    "nearest (feminine)",
    "adj"
   ],
   [
    "uključiti",
    "to turn on",
    "v"
   ],
   [
    "naručiti",
    "to order",
    "v"
   ],
   [
    "mobitel",
    "mobile phone",
    "n"
   ],
   [
    "ukraden",
    "stolen (masculine)",
    "adj"
   ],
   [
    "šalicu",
    "cup (accusative)",
    "n"
   ],
   [
    "molim vas",
    "please (polite)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite requests and problems",
   "summary": "Use Možete li mi + infinitive for a polite request: Možete li mi poslati brošuru? (Could you send me a brochure?)",
   "body": [
    "With staff and strangers use the polite **vi** forms, which end in **-te**: **Imate li slobodnih soba?** (Do you have any vacancies?), **Prodajete li baterije?** (Do you sell batteries?). As with all yes / no questions, the verb comes first and **li** follows it.",
    "**Možete li** + infinitive is the usual polite request, and **mi** (to me) slots in after **li**: **Možete li mi poslati brošuru?** (Could you send me a brochure?) The request also works with statement word order and a rising voice: **Možete mi reći gdje se nalazi najbliža crkva?** (Can you tell me where the nearest church is?)",
    "**Hoćete li** + infinitive asks whether someone will do something: **Hoćete li uključiti TV?** (Will you turn on the TV?) When you ask on behalf of a group, use **možemo li** and add **molim vas**: **Možemo li naručiti molim vas?** (Can we order please?)",
    "In a café or at a counter you can simply name the thing in the accusative and add **molim**: **Šalicu čaja, molim.** (A cup of tea, please.), **Kartu, molim.** (Ticket, please.) To report a problem, the passive form is common: **Moj mobitel je ukraden.** (My mobile has been stolen.)"
   ],
   "ex": [
    [
     "Imate li slobodnih soba?",
     "Do you have any vacancies?"
    ],
    [
     "Prodajete li baterije?",
     "Do you sell batteries?"
    ],
    [
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ],
    [
     "Možete mi reći gdje se nalazi najbliža crkva?",
     "Can you tell me where the nearest church is?"
    ],
    [
     "Hoćete li uključiti TV?",
     "Will you turn on the TV?"
    ],
    [
     "Šalicu čaja, molim.",
     "A cup of tea, please."
    ]
   ],
   "drills": [
    [
     "Ask at a hotel: Do you have any vacancies?",
     [
      "Imate li slobodnih soba?"
     ]
    ],
    [
     "Ask in a shop: Do you sell batteries?",
     [
      "Prodajete li baterije?"
     ]
    ],
    [
     "Ask politely: Could you send me a brochure?",
     [
      "Možete li mi poslati brošuru?"
     ]
    ],
    [
     "Ask politely: Will you turn on the TV?",
     [
      "Hoćete li uključiti TV?"
     ]
    ],
    [
     "Order in Croatian: A cup of tea, please.",
     [
      "Šalicu čaja, molim."
     ]
    ],
    [
     "Say in Croatian: My mobile has been stolen.",
     [
      "Moj mobitel je ukraden."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na recepciji",
   "lines": [
    [
     "A",
     "Dobar dan. Imate li slobodnih soba?",
     "Good afternoon. Do you have any vacancies?"
    ],
    [
     "B",
     "Da. Izvolite.",
     "Yes. Here you are."
    ],
    [
     "A",
     "Možete mi reći gdje se nalazi najbliža crkva?",
     "Can you tell me where the nearest church is?"
    ],
    [
     "B",
     "Ravno, pa lijevo.",
     "Straight on, then left."
    ],
    [
     "A",
     "Hvala. Moj mobitel je ukraden.",
     "Thank you. My mobile has been stolen."
    ],
    [
     "B",
     "To ne može biti istina.",
     "That can't be true."
    ],
    [
     "A",
     "Trebam pomoć!",
     "I need help!"
    ],
    [
     "B",
     "Naravno. Nema problema!",
     "Of course. No problem!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "Whether there are vacancies",
      "if they have free rooms"
     ]
    },
    {
     "q": "What has happened to A's mobile?",
     "a": [
      "It has been stolen",
      "stolen"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a hotel reception you ask a staff member whether they have vacant rooms.",
    "criteria": [
     "Uses the polite vi form ending in -te",
     "Puts the verb first, followed by li"
    ],
    "model": [
     "Imate li slobodnih soba?",
     "Do you have any vacancies?"
    ],
    "evidence": [
     "Imate li slobodnih soba?",
     "Do you have any vacancies?"
    ]
   },
   {
    "prompt": "You ask a travel agent to send you a brochure.",
    "criteria": [
     "Uses Možete li",
     "Places mi after li"
    ],
    "model": [
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ],
    "evidence": [
     "Možete li mi poslati brošuru?",
     "Could you send me a brochure?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Volio bih da, kao da: wishes and unreal comparisons",
  "goal": "Express wishes, missed chances and as-if comparisons about situations that are not real.",
  "can": [
   "Wish with volio bih da, htio bih da and želim da + present",
   "Say what could have happened with mogao sam + infinitive",
   "Compare with an unreal situation using kao da"
  ],
  "words": [
   [
    "kao da",
    "as if",
    "conj"
   ],
   [
    "volio bih",
    "I would like, I wish (said by a man)",
    "phrase"
   ],
   [
    "htio bih",
    "I would like (said by a man)",
    "phrase"
   ],
   [
    "postoji",
    "exists",
    "v"
   ],
   [
    "ostvari",
    "comes true (with se)",
    "v"
   ],
   [
    "mogao sam",
    "I could have (said by a man)",
    "phrase"
   ],
   [
    "jednako",
    "equally, just as",
    "adv"
   ],
   [
    "iscrpljujuće",
    "exhausting",
    "adj"
   ],
   [
    "trenje",
    "friction",
    "n"
   ],
   [
    "asfaltu",
    "asphalt (locative)",
    "n"
   ],
   [
    "inozemstvu",
    "abroad (locative)",
    "n"
   ],
   [
    "studirati",
    "to study (at university)",
    "v"
   ],
   [
    "povedeš",
    "you take along (someone)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wishes, missed chances and as-if",
   "summary": "Use kao da for an unreal comparison: ne možete voziti kao da ste na čistom asfaltu (you cannot drive as if you were on bare asphalt).",
   "body": [
    "To wish that something were different, use **volio bih da** or **htio bih da** + a clause. The verb in the **da** clause stays in the present, where English uses a past form: **Htio bih da Bog postoji.** (I wish God did exist.), **Volio bih da sam mrtav.** (I wish myself dead.)",
    "**Želim da** and **hoću da** + present express what you want to happen or what you want someone else to do: **Želim da mi se san ostvari.** (I wish my dream would come true.), **Hoću da me povedeš sa sobom.** (I want you to take me with you.)",
    "For a possibility that did not happen, use the past of **moći** + infinitive: **Mogao sam te ubiti, ali nisam.** (I could have killed you, but I didn't.) For a guess about the past, add **možda** to the perfect: **Triceratops je možda koristio snažni kljun za trganje lišća ...** (A Triceratops could have used its strong beak to strip off the leaves ...)",
    "**Kao da** + present compares a real situation with an unreal one: **Na poleđenim cestama i cestama prekrivenim snijegom, malo je trenje i ne možete voziti kao da ste na čistom asfaltu.** (On icy and snowy roadways friction is low and you cannot drive as if you were on bare asphalt.) **Jednako je iscrpljujuće kao da se budite svakih dvadeset do trideset minuta da biste gledali TV.** (This is just as exhausting as if you were to wake up every twenty or thirty minutes to watch TV.)"
   ],
   "ex": [
    [
     "Htio bih da Bog postoji.",
     "I wish God did exist."
    ],
    [
     "Želim da mi se san ostvari.",
     "I wish my dream would come true."
    ],
    [
     "Mogao sam te ubiti, ali nisam.",
     "I could have killed you, but I didn't."
    ],
    [
     "Hoću da me povedeš sa sobom.",
     "I want you to take me with you."
    ],
    [
     "Jednako je iscrpljujuće kao da se budite svakih dvadeset do trideset minuta da biste gledali TV.",
     "This is just as exhausting as if you were to wake up every twenty or thirty minutes and watch TV."
    ]
   ],
   "drills": [
    [
     "Say in Croatian (a man speaking): I wish God did exist.",
     [
      "Htio bih da Bog postoji."
     ]
    ],
    [
     "Say in Croatian: I wish my dream would come true.",
     [
      "Želim da mi se san ostvari."
     ]
    ],
    [
     "Say in Croatian (a man speaking): I could have killed you, but I didn't.",
     [
      "Mogao sam te ubiti, ali nisam."
     ]
    ],
    [
     "Say in Croatian: I want you to take me with you.",
     [
      "Hoću da me povedeš sa sobom."
     ]
    ],
    [
     "Say in Croatian: Her wish is to study abroad someday.",
     [
      "Ona jednog dana želi studirati u inozemstvu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Studirati u inozemstvu",
   "lines": [
    [
     "B",
     "Je li istina da želiš studirati u inozemstvu?",
     "Is it true that you want to study abroad?"
    ],
    [
     "A",
     "Da. Želim da mi se san ostvari.",
     "Yes. I want my dream to come true."
    ],
    [
     "B",
     "Hoću da me povedeš sa sobom!",
     "I want you to take me with you!"
    ],
    [
     "A",
     "Htio bih, ali ne mogu.",
     "I'd like to, but I can't."
    ],
    [
     "B",
     "Mogao sam studirati u inozemstvu, ali nisam.",
     "I could have studied abroad, but I didn't."
    ],
    [
     "A",
     "Bolje ikad nego nikad.",
     "Better late than never."
    ],
    [
     "B",
     "Mogao bi imati pravo.",
     "You may be right."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do?",
     "a": [
      "Study abroad",
      "To study abroad"
     ]
    },
    {
     "q": "What could B have done but didn't?",
     "a": [
      "Study abroad",
      "studied abroad"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Zbog, dovesti do, uzrokovati: cause and effect",
  "goal": "Explain causes and consequences across sentences, in everyday speech and in news-style writing.",
  "can": [
   "Name a cause with zbog + genitive",
   "Comment on a whole event with što je dovelo do / što je prouzročilo",
   "Say what made someone feel something: Njegova neljubaznost ju je razljutila"
  ],
  "words": [
   [
    "zbog",
    "because of, due to",
    "prep"
   ],
   [
    "posljedice",
    "consequences",
    "n"
   ],
   [
    "ozbiljne",
    "serious (plural)",
    "adj"
   ],
   [
    "neuspjeh",
    "failure",
    "n"
   ],
   [
    "dovesti do",
    "to lead to",
    "phrase"
   ],
   [
    "uzrokovati",
    "to cause",
    "v"
   ],
   [
    "prouzročilo",
    "caused (neuter)",
    "v"
   ],
   [
    "dovelo",
    "led (neuter)",
    "v"
   ],
   [
    "odgođeni",
    "postponed, delayed (plural)",
    "adj"
   ],
   [
    "manjka",
    "lack (genitive)",
    "n"
   ],
   [
    "sredstava",
    "funds, means (genitive plural)",
    "n"
   ],
   [
    "prosvjedi",
    "protests",
    "n"
   ],
   [
    "opasnost",
    "danger",
    "n"
   ],
   [
    "razljutila",
    "made angry (feminine)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Use zbog + genitive for a cause: planovi su odgođeni zbog manjka sredstava (the plans were delayed due to lack of funds).",
   "body": [
    "**Zbog** + genitive names the cause: **... no ti su planovi ove godine odgođeni zbog manjka sredstava i niske prioritetnosti u odnosu na druge bolesti.** (... these plans were delayed due to lack of funds and low prioritisation.) Here **manjak** becomes **manjka**. **Zbog toga** points back to a cause already mentioned: **Zbog toga sam se rano digao tog jutra.**",
    "To comment on a whole event, add a clause with **što**: **što je dovelo do** (which led to) and **što je prouzročilo** (which caused), each followed by a noun: **... što je dovelo do odluke poljske vlade da zasad ne ratificira sporazum.** and **... što je prouzročilo opasnost i za brodove neutralnih strana.** For a possible effect use **može dovesti do**: **(što može dovesti do skupljanja ili, u ekstremnim slučajevima, uzrokovati opekline)**.",
    "**Uzrokovati** (to cause) takes a direct object: **To može uzrokovati pukotine i provalije koje mogu biti prikrivene snježnim nasipima.** (This will cause cracks, crevasses, which may be obscured by snow bridges.)",
    "Feelings caused by someone or something are often single verbs with the person in the accusative: **Njegova neljubaznost ju je razljutila.** (His unkindness made her angry.), **Jučer me usrećio.** (He made me happy yesterday.) **Činiti** + adjective also works: **Novac te nužno ne čini sretnom.** (Money doesn't necessarily make you happier.) The cause can follow **od**: **Ogladnio sam od svog ovog trčanja.** (All this running has made me hungry.)",
    "To list consequences, name them after a colon: **Dapače, neuspjeh ima ozbiljne posljedice: manji rast, loša ishrana i naposljetku smrt.** (Moreover, failure has serious consequences: growth depression, malnutrition, and ultimately death.)"
   ],
   "ex": [
    [
     "Njegova neljubaznost ju je razljutila.",
     "His unkindness made her angry."
    ],
    [
     "Novac te nužno ne čini sretnom.",
     "Money doesn't necessarily make you happier."
    ],
    [
     "Ogladnio sam od svog ovog trčanja.",
     "All this running has made me hungry."
    ],
    [
     "Dapače, neuspjeh ima ozbiljne posljedice: manji rast, loša ishrana i naposljetku smrt.",
     "Moreover, failure has serious consequences: growth depression, malnutrition, and ultimately death."
    ],
    [
     "Ledenjaci nisu stabilni, već teku niz planinu. To može uzrokovati pukotine i provalije koje mogu biti prikrivene snježnim nasipima.",
     "The glaciers are not stable, but flow down the mountain. This will cause cracks, crevasses, which may be obscured by snow bridges."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: His unkindness made her angry.",
     [
      "Njegova neljubaznost ju je razljutila."
     ]
    ],
    [
     "Say in Croatian: Money doesn't necessarily make you happier.",
     [
      "Novac te nužno ne čini sretnom."
     ]
    ],
    [
     "Say in Croatian (a man speaking): All this running has made me hungry.",
     [
      "Ogladnio sam od svog ovog trčanja."
     ]
    ],
    [
     "Say in Croatian: He made me happy yesterday.",
     [
      "Jučer me usrećio."
     ]
    ],
    [
     "Say in Croatian: Moreover, failure has serious consequences.",
     [
      "Dapače, neuspjeh ima ozbiljne posljedice."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zbog toga te boli želudac",
   "lines": [
    [
     "A",
     "Izgledaš vrlo blijedo.",
     "You look very pale."
    ],
    [
     "B",
     "Boli me želudac.",
     "My stomach hurts."
    ],
    [
     "A",
     "Zašto? Što se dogodilo?",
     "Why? What happened?"
    ],
    [
     "B",
     "Ogladnio sam od svog ovog trčanja i pojeo sam tvoj sendvič.",
     "All this running made me hungry and I ate your sandwich."
    ],
    [
     "A",
     "Zbog toga te boli želudac!",
     "That's why your stomach hurts!"
    ],
    [
     "B",
     "Priznajem da sam u krivu.",
     "I admit I'm wrong."
    ],
    [
     "A",
     "Nema problema!",
     "No problem!"
    ]
   ],
   "qs": [
    {
     "q": "What made B hungry?",
     "a": [
      "All the running",
      "running"
     ]
    },
    {
     "q": "What did B eat?",
     "a": [
      "A's sandwich",
      "the sandwich"
     ]
    }
   ]
  },
  "text": {
   "title": "Uzroci i posljedice u vijestima",
   "kind": "Article",
   "paras": [
    [
     "Brzo nakon izbijanja oružanih sukoba, Velika Britanija započela je pomorsku blokadu NJemačke. Velika Britanija minirala je međunarodne vode da bi spriječila ulazak brodova u čitave dijelove oceana, što je prouzročilo opasnost i za brodove neutralnih strana.",
     "Soon after the outbreak of hostilities, Britain initiated a naval blockade of Germany. Britain mined international waters to prevent any ships from entering entire sections of ocean, causing danger to even neutral ships."
    ],
    [
     "Protekli mjesec u Poljskoj održali su se masovni prosvjedi kad je ta država potpisala Trgovinski sporazum protiv krivotvorenja što je dovelo do odluke poljske vlade da zasad ne ratificira sporazum.",
     "Last month, there were major protests in Poland when that country signed ACTA, which has led to the Polish government deciding not to ratify the agreement, for now."
    ],
    [
     "Cjepiva su trebala biti dostavljena u povijesno najviše pogođena područja, no ti su planovi ove godine odgođeni zbog manjka sredstava i niske prioritetnosti u odnosu na druge bolesti.",
     "Plans for vaccines to be delivered to the historically most affected areas this year were delayed due to lack of funds and low prioritisation relative to other diseases."
    ]
   ],
   "qs": [
    {
     "q": "What did Britain's mining of international waters cause?",
     "a": [
      "Danger even for neutral ships",
      "danger to neutral ships"
     ]
    },
    {
     "q": "What did the protests in Poland lead to?",
     "a": [
      "The government decided not to ratify the agreement for now",
      "not ratifying the agreement"
     ]
    },
    {
     "q": "Why were the vaccine plans delayed?",
     "a": [
      "Lack of funds and low priority",
      "lack of funds"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 100–130 words about a problem and its effects: what caused it, what it led to, and what the consequences were.",
   "sub": "A good answer names a cause with zbog, links a result with što je prouzročilo or što je dovelo do, and lists consequences.",
   "use": [
    "neuspjeh",
    "posljedice",
    "zbog"
   ],
   "model": [
    "Neuspjeh naše školske predstave imao je više uzroka. Najprije smo zbog manjka sredstava odgodili početak priprema, što je dovelo do toga da smo imali samo tri tjedna za učenje teksta. Zbog toga su svi bili umorni i nervozni. Osim toga, na dan predstave snijeg je tako jako padao da su neki autobusi stali. Polovica publike ostala je kod kuće, a glavni glumac stigao je sat vremena prekasno, što je prouzročilo pravu paniku. Posljedice su bile ozbiljne: prodali smo malo karata, izgubili smo novac i nekoliko se prijatelja posvađalo. Ipak, iz toga smo nešto naučili. Ove smo godine počeli na vrijeme i podijelili posao. Ako opet bude padao snijeg, predstavu ćemo jednostavno održati drugi dan.",
    "The model names causes with zbog, links results with što je dovelo do and što je prouzročilo, adds a result clause (tako … da) and lists the consequences."
   ]
  }
 }
]);
