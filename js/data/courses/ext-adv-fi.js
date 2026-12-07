import { advBlock } from './_adv.js';

// Finnish B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FI = advBlock('fi', 29, [
 {
  "level": "B1",
  "title": "Jos pystyn: real conditions",
  "goal": "Make open conditions and requests with jos, and ask whether something happens with -ko / -kö.",
  "can": [
   "Say what you will do if something happens: Teen sen, jos pystyn.",
   "Ask permission with Sopiiko, että … / Käykö, että …",
   "Say 'whether' with a -ko / -kö question: Katsotaan, tapahtuuko se."
  ],
  "words": [
   [
    "jos pystyn",
    "if I can",
    "phrase"
   ],
   [
    "jos kykenen",
    "if I am able",
    "phrase"
   ],
   [
    "teen sen",
    "I'll do it",
    "phrase"
   ],
   [
    "soita minulle",
    "call me",
    "phrase"
   ],
   [
    "löydät",
    "you find",
    "v"
   ],
   [
    "tulen",
    "I will come",
    "v"
   ],
   [
    "katsotaan",
    "let's see",
    "v"
   ],
   [
    "tapahtuuko",
    "whether it happens, does it happen",
    "v"
   ],
   [
    "käykö",
    "is it OK",
    "v"
   ],
   [
    "sopiiko",
    "is it OK, does it suit",
    "v"
   ],
   [
    "aloitan",
    "I start",
    "v"
   ],
   [
    "aloitetaan",
    "let's begin",
    "v"
   ],
   [
    "pärjäämme",
    "we'll manage, we'll be fine",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with jos",
   "summary": "An open condition uses jos with an ordinary present-tense verb: Teen sen, jos pystyn. (I'll do it if I can.)",
   "body": [
    "A real (open) condition is introduced by **jos** 'if', and both clauses use the ordinary present tense: **Teen sen, jos pystyn.** 'I'll do it if I can.' Finnish has no inflectional future tense, so the present also covers what will happen: **Tulen, jos kykenen.** 'I will come if I can.'",
    "The jos-clause can come second, as above, or first. When it comes first, the main clause may open with **niin** 'then': **Jos jokin kuulostaa liian hyvältä ollakseen totta, niin luultavasti se on.** 'If something sounds too good to be true, it probably is.'",
    "A condition can be attached to a request in the imperative: **Soita minulle jos löydät Tomin.** 'Call me if you find Tom.' Notice the verb **löydät** (you find) is an ordinary present form, and the object **Tomin** has the total-object ending -n.",
    "When English 'if' means 'whether', the attested Finnish pattern is not jos but a question with **-ko / -kö** on the verb: **Katsotaan, tapahtuuko se.** 'Let's see if it happens.' To ask 'is it OK if I …', use **Sopiiko, että …** or **Käykö, että …**: **Sopiiko, että aloitan?** 'Is it OK if I start?'"
   ],
   "ex": [
    [
     "Teen sen, jos pystyn.",
     "I'll do it if I can."
    ],
    [
     "Tulen, jos kykenen.",
     "I will come if I can."
    ],
    [
     "Soita minulle jos löydät Tomin.",
     "Call me if you find Tom."
    ],
    [
     "Katsotaan, tapahtuuko se.",
     "Let's see if it happens."
    ],
    [
     "Sopiiko, että aloitan?",
     "Is it OK if I start?"
    ],
    [
     "Jos jokin kuulostaa liian hyvältä ollakseen totta, niin luultavasti se on.",
     "If something sounds too good to be true, it probably is."
    ]
   ],
   "drills": [
    [
     "Say in Finnish (use pystyä): I'll do it if I can.",
     [
      "Teen sen, jos pystyn.",
      "Teen sen jos pystyn."
     ]
    ],
    [
     "Say in Finnish (use kyetä): I will come if I can.",
     [
      "Tulen, jos kykenen.",
      "Tulen jos kykenen."
     ]
    ],
    [
     "Say in Finnish: Call me if you find Tom.",
     [
      "Soita minulle jos löydät Tomin.",
      "Soita minulle, jos löydät Tomin."
     ]
    ],
    [
     "Say in Finnish: Let's see if it happens.",
     [
      "Katsotaan, tapahtuuko se.",
      "Katsotaan tapahtuuko se."
     ]
    ],
    [
     "Ask in Finnish, using the verb sopia: Is it OK if I start?",
     [
      "Sopiiko, että aloitan?",
      "Sopiiko että aloitan?"
     ]
    ],
    [
     "Ask in Finnish, using the verb käydä: Is it OK if I start?",
     [
      "Käykö, että aloitan?",
      "Käykö että aloitan?"
     ]
    ]
   ],
   "mistake": [
    "Katsotaan, jos se tapahtuu.",
    "Katsotaan, tapahtuuko se.",
    "When 'if' means 'whether', use a -ko / -kö question on the verb, as in the attested sentence, not jos."
   ]
  },
  "dialogue": {
   "title": "Ennen tapaamista",
   "lines": [
    [
     "A",
     "Sopiiko, että aloitan?",
     "Is it OK if I start?"
    ],
    [
     "B",
     "Aloitetaan.",
     "Let's begin."
    ],
    [
     "A",
     "Missä Tom on?",
     "Where is Tom?"
    ],
    [
     "B",
     "En tiedä. Soita minulle jos löydät Tomin.",
     "I don't know. Call me if you find Tom."
    ],
    [
     "A",
     "Teen sen, jos pystyn. Tuletko sinä?",
     "I'll do it if I can. Are you coming?"
    ],
    [
     "B",
     "Tulen, jos kykenen.",
     "I will come if I can."
    ],
    [
     "A",
     "Katsotaan, tapahtuuko se.",
     "Let's see if it happens."
    ],
    [
     "B",
     "Pärjäämme kyllä.",
     "We'll be just fine."
    ]
   ],
   "qs": [
    {
     "q": "What should A do if they find Tom?",
     "a": [
      "Call B",
      "Phone B",
      "call"
     ]
    },
    {
     "q": "Will B come?",
     "a": [
      "If they can",
      "Yes, if they can",
      "if B can"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Olen päättänyt: plans and intentions",
  "goal": "Talk about plans, decisions and promises with aikoa, päättää and luvata.",
  "can": [
   "Ask and say what you intend to do: Mitä aiot tehdä?",
   "Say what you have decided or promised: Olen päättänyt mennä …, Tom lupasi auttaa …",
   "Talk about arrangements with tulee olemaan and the present for the future."
  ],
  "words": [
   [
    "aion",
    "I intend, I'm going to",
    "v"
   ],
   [
    "aiot",
    "you intend, you're going to",
    "v"
   ],
   [
    "olen päättänyt",
    "I have decided",
    "phrase"
   ],
   [
    "lupasi",
    "promised",
    "v"
   ],
   [
    "teatteriin",
    "to the theatre",
    "n"
   ],
   [
    "kesäloman aikana",
    "during the summer holiday",
    "phrase"
   ],
   [
    "auttaa",
    "to help",
    "v"
   ],
   [
    "tapaaminen",
    "meeting",
    "n"
   ],
   [
    "huomisen",
    "tomorrow's",
    "adj"
   ],
   [
    "tulee olemaan",
    "is going to be",
    "phrase"
   ],
   [
    "ettei",
    "that ... not",
    "conj"
   ],
   [
    "mukaasi",
    "along with you",
    "adv"
   ],
   [
    "kertoo",
    "tells, is going to tell",
    "v"
   ]
  ],
  "grammar": {
   "title": "Plans and intentions: aikoa, päättää, luvata",
   "summary": "Intentions use aikoa plus an infinitive: Mitä aiot tehdä kesäloman aikana? (What are you going to do during your summer vacation?)",
   "body": [
    "Finnish has no inflectional future, so intention is expressed with a verb plus the basic infinitive. **aikoa** means 'intend, be going to': **Mitä aiot tehdä kesäloman aikana?** 'What are you going to do during your summer vacation?' and **Minä aion käydä miestenhuoneessa.** 'I'm going to go to the men's room.'",
    "A decision already made is the perfect of **päättää** plus an infinitive: **Olen päättänyt mennä teatteriin.** 'I've decided to go to the theater.' Note the illative **teatteriin** 'to the theatre' for the destination.",
    "A promise is **luvata** plus an infinitive: **Tom lupasi auttaa minua.** 'Tom promised to help me.' A promise not to do something can be an että-clause with the conditional; **ettei** is että joined to the negative verb ei: **Tomi lupasi, ettei hän tekisi sitä.** 'Tom promised he wouldn't do that.'",
    "Arrangements can be stated with **tulla olemaan** 'be going to be': **Tiedätkö sinä, missä huomisen tapaaminen tulee olemaan?** 'Do you know where tomorrow's meeting is going to be?' The plain present also refers to the future: **Tomi kertoo meille tarinan.** 'Tom is going to tell us a story.'"
   ],
   "ex": [
    [
     "Mitä aiot tehdä kesäloman aikana?",
     "What're you going to do during your summer vacation?"
    ],
    [
     "Olen päättänyt mennä teatteriin.",
     "I've decided to go to the theater."
    ],
    [
     "Tom lupasi auttaa minua.",
     "Tom promised to help me."
    ],
    [
     "Tomi lupasi, ettei hän tekisi sitä.",
     "Tom promised he wouldn't do that."
    ],
    [
     "Tiedätkö sinä, missä huomisen tapaaminen tulee olemaan?",
     "Do you know where tomorrow's meeting is going to be?"
    ],
    [
     "Tomi kertoo meille tarinan.",
     "Tom is going to tell us a story."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: I've decided to go to the theatre.",
     [
      "Olen päättänyt mennä teatteriin.",
      "Minä olen päättänyt mennä teatteriin."
     ]
    ],
    [
     "Ask in Finnish (use aikoa): What are you going to do during your summer vacation?",
     [
      "Mitä aiot tehdä kesäloman aikana?",
      "Mitä sinä aiot tehdä kesäloman aikana?"
     ]
    ],
    [
     "Say in Finnish: Tom promised to help me.",
     [
      "Tom lupasi auttaa minua.",
      "Tomi lupasi auttaa minua."
     ]
    ],
    [
     "Say in Finnish, with ettei: Tom promised he wouldn't do that.",
     [
      "Tomi lupasi, ettei hän tekisi sitä.",
      "Tom lupasi, ettei hän tekisi sitä."
     ]
    ],
    [
     "Say in Finnish, using the plain present: Tom is going to tell us a story.",
     [
      "Tomi kertoo meille tarinan.",
      "Tom kertoo meille tarinan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kesäloma",
   "lines": [
    [
     "A",
     "Mitä aiot tehdä kesäloman aikana?",
     "What are you going to do during your summer vacation?"
    ],
    [
     "B",
     "Olen päättänyt mennä teatteriin.",
     "I've decided to go to the theatre."
    ],
    [
     "A",
     "Ota minut mukaasi.",
     "Please take me along with you."
    ],
    [
     "B",
     "Hyvä on. Tiedätkö sinä, missä huomisen tapaaminen tulee olemaan?",
     "All right. Do you know where tomorrow's meeting is going to be?"
    ],
    [
     "A",
     "En edes tiedä. Tom lupasi auttaa minua.",
     "I don't even know. Tom promised to help me."
    ],
    [
     "B",
     "Hyvä. Soita minulle, jos löydät Tomin.",
     "Good. Call me if you find Tom."
    ]
   ],
   "qs": [
    {
     "q": "What has B decided to do?",
     "a": [
      "Go to the theatre",
      "go to the theater",
      "the theatre"
     ]
    },
    {
     "q": "Who promised to help A?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message (50–80 words) to a friend about your plans for the summer holiday: what you intend to do, what you have decided, and who has promised to help. Ask your friend about their plans too.",
   "sub": "A good answer asks with aikoa, states a decision with olen päättänyt + infinitive, and reports a promise with lupasi + infinitive.",
   "use": [
    "aiot",
    "olen päättänyt",
    "lupasi"
   ],
   "model": [
    "Hei Mari! Kesäloma alkaa pian, ja olen päättänyt matkustaa Lappiin. Aion vaeltaa siellä viikon ja nukkua teltassa. En ole koskaan ennen tehnyt niin pitkää matkaa yksin, mutta en pelkää. Tom lupasi auttaa minua: hän lainaa minulle teltan ja vie minut asemalle. Matkan jälkeen aion vain levätä ja lukea kirjoja. Entä sinä? Mitä aiot tehdä kesäloman aikana? Jos sinulla on aikaa heinäkuussa, lähde mukaan! Terveisin Anna",
    "The model states a decision with olen päättänyt, plans with aion, a promise with lupasi, and closes with a question and an invitation."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Hänestä tuli: becoming and change",
  "goal": "Say what someone became or will become and describe how people and things have changed.",
  "can": [
   "Say what someone became with the elative and tulla: Hänestä tuli kuuluisa näyttelijä.",
   "Report a change with the perfect: Olen muuttunut, Olemme muuttuneet.",
   "Describe gradual change: Sää kylmenee päivä päivältä."
  ],
  "words": [
   [
    "hänestä tuli",
    "he or she became",
    "phrase"
   ],
   [
    "tomista tulee",
    "Tom will become",
    "phrase"
   ],
   [
    "kuuluisa",
    "famous",
    "adj"
   ],
   [
    "näyttelijä",
    "actor",
    "n"
   ],
   [
    "talonmies",
    "janitor",
    "n"
   ],
   [
    "olen muuttunut",
    "I have changed",
    "phrase"
   ],
   [
    "olemme muuttuneet",
    "we have changed",
    "phrase"
   ],
   [
    "taas",
    "again",
    "adv"
   ],
   [
    "sinkku",
    "single (not in a relationship)",
    "adj"
   ],
   [
    "päätyi",
    "ended up",
    "v"
   ],
   [
    "kylmenee",
    "gets colder",
    "v"
   ],
   [
    "päivä päivältä",
    "day by day",
    "phrase"
   ],
   [
    "tylsiintyi",
    "got bored",
    "v"
   ],
   [
    "kiireinen",
    "busy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Becoming and changing: tulla + elative, muuttua",
   "summary": "To say who someone became, put the person in the elative and use tulla: Hänestä tuli kuuluisa näyttelijä. (He became a famous actor.)",
   "body": [
    "To say that someone becomes something, the person goes in the elative (-sta / -stä) and the verb is **tulla**; the new role stays in the nominative: **Hänestä tuli kuuluisa näyttelijä.** 'He became a famous actor.' The present tense covers the future: **Tomista tulee talonmies.** 'Tom will be a janitor.'",
    "A change that has happened and still holds is the perfect of **muuttua** 'change': **Olen muuttunut.** 'I have changed.' The participle agrees with the subject in number: singular **muuttunut**, plural **muuttuneet**, as in **Olemme muuttuneet.** 'We have changed.' In spoken Finnish you will also hear **Me ollaan muututtu.**",
    "Many Finnish verbs contain the idea of becoming in the verb itself: **Sää kylmenee päivä päivältä.** 'It's getting cooler day by day.' and **Tomi tylsiintyi.** 'Tom got bored.' The phrase **päivä päivältä** means 'day by day'.",
    "Where a change leads someone uses the illative: **Tomi päätyi Bostoniin.** 'Tom ended up in Boston.' A return to an earlier state can be marked with **taas** 'again': **Tomi on taas sinkku.** 'Tom is single again.'"
   ],
   "ex": [
    [
     "Hänestä tuli kuuluisa näyttelijä.",
     "He became a famous actor."
    ],
    [
     "Tomista tulee talonmies.",
     "Tom will be a janitor."
    ],
    [
     "Olemme muuttuneet.",
     "We have changed."
    ],
    [
     "Sää kylmenee päivä päivältä.",
     "It's getting cooler day by day."
    ],
    [
     "Tomi päätyi Bostoniin.",
     "Tom ended up in Boston."
    ],
    [
     "Tomi on taas sinkku.",
     "Tom is single again."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: He became a famous actor.",
     [
      "Hänestä tuli kuuluisa näyttelijä."
     ]
    ],
    [
     "Say in Finnish: Tom will be a janitor.",
     [
      "Tomista tulee talonmies."
     ]
    ],
    [
     "Say in Finnish: I have changed.",
     [
      "Olen muuttunut.",
      "Minä olen muuttunut."
     ]
    ],
    [
     "Say in standard Finnish: We have changed.",
     [
      "Olemme muuttuneet.",
      "Me olemme muuttuneet."
     ]
    ],
    [
     "Say in Finnish: It's getting cooler day by day.",
     [
      "Sää kylmenee päivä päivältä."
     ]
    ],
    [
     "Say in Finnish: Tom ended up in Boston.",
     [
      "Tomi päätyi Bostoniin.",
      "Tom päätyi Bostoniin."
     ]
    ]
   ],
   "mistake": [
    "Hän tuli kuuluisa näyttelijä.",
    "Hänestä tuli kuuluisa näyttelijä.",
    "With tulla meaning 'become', the person goes in the elative (hänestä), not the nominative."
   ]
  },
  "dialogue": {
   "title": "Vanhat ystävät",
   "lines": [
    [
     "A",
     "Hyvää iltaa, mitä kuuluu?",
     "Good evening, how are you?"
    ],
    [
     "B",
     "Hyvää. Olen muuttunut.",
     "Fine. I have changed."
    ],
    [
     "A",
     "Olet ollut kiireinen.",
     "You have been busy."
    ],
    [
     "B",
     "Niin. Tomi päätyi Bostoniin. Hän on taas sinkku.",
     "Yes. Tom ended up in Boston. He is single again."
    ],
    [
     "A",
     "Ja Mari?",
     "And Mary?"
    ],
    [
     "B",
     "Hänestä tuli kuuluisa näyttelijä.",
     "She became a famous actor."
    ],
    [
     "A",
     "Olemme kaikki muuttuneet.",
     "We have all changed."
    ]
   ],
   "qs": [
    {
     "q": "Where did Tom end up?",
     "a": [
      "In Boston",
      "Boston"
     ]
    },
    {
     "q": "What did Mary become?",
     "a": [
      "A famous actor",
      "an actor",
      "famous actor"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Eilen: telling events in order",
  "goal": "Narrate past events in sequence with time words, jälkeen, ennen kuin and the -essa form.",
  "can": [
   "Order events with eilen, juuri and töiden jälkeen.",
   "Say 'before' with ennen kuin + verb: Koputa ennen kuin tulet sisään.",
   "Say 'when he saw' with nähdessään."
  ],
  "words": [
   [
    "töiden jälkeen",
    "after work",
    "phrase"
   ],
   [
    "pimeän jälkeen",
    "after dark",
    "phrase"
   ],
   [
    "ennen kuin",
    "before",
    "conj"
   ],
   [
    "nähdessään",
    "when he or she saw",
    "v"
   ],
   [
    "hymyili",
    "smiled",
    "v"
   ],
   [
    "tapasin",
    "I met",
    "v"
   ],
   [
    "kävimme elokuvissa",
    "we went to the movies",
    "phrase"
   ],
   [
    "heräsi juuri",
    "just woke up",
    "phrase"
   ],
   [
    "koputa",
    "knock",
    "v"
   ],
   [
    "sisään",
    "in, inside",
    "adv"
   ],
   [
    "odotimme",
    "we waited",
    "v"
   ],
   [
    "tunteja",
    "hours",
    "n"
   ],
   [
    "lukossa",
    "locked",
    "adj"
   ],
   [
    "varoitti",
    "warned",
    "v"
   ]
  ],
  "grammar": {
   "title": "Telling events in order: jälkeen, ennen kuin, -essa",
   "summary": "After is the postposition jälkeen with the genitive: Tapasin Tomin töiden jälkeen. (I met Tom after work.)",
   "body": [
    "The simplest way to narrate is the past tense plus a time word, which can open the sentence: **Eilen me kävimme elokuvissa.** 'Yesterday we went to the movies.' **juuri** marks something that has just happened: **Tom heräsi juuri.** 'Tom just woke up.'",
    "'After' is the postposition **jälkeen**, which follows a noun in the genitive (Finnish uses postpositions): **töiden jälkeen** 'after work', **pimeän jälkeen** 'after dark'. Example: **Tapasin Tomin töiden jälkeen.** 'I met Tom after work.'",
    "'Before' followed by a whole clause is **ennen kuin** plus an ordinary verb: **Koputa ennen kuin tulet sisään.** 'Knock before coming in.' The same pattern appears in **Se on pestävä ennen kuin menet kouluun.** 'Before you go to school, it has to be washed.'",
    "'When he saw' can be one word: **Tomi hymyili nähdessään Marin.** 'Tom smiled when he saw Mary.' The form **nähdessään** is built on nähdä, and its possessive ending -än shows that the one who saw is the subject, Tom.",
    "Two events in a row with a contrast are joined with **mutta**: **Tomi yritti avata ovea, mutta se oli lukossa.** 'Tom tried to open the door, but it was locked.'"
   ],
   "ex": [
    [
     "Eilen me kävimme elokuvissa.",
     "Yesterday we went to the movies."
    ],
    [
     "Tapasin Tomin töiden jälkeen.",
     "I met Tom after work."
    ],
    [
     "Koputa ennen kuin tulet sisään.",
     "Knock before coming in."
    ],
    [
     "Tomi hymyili nähdessään Marin.",
     "Tom smiled when he saw Mary."
    ],
    [
     "Tomi yritti avata ovea, mutta se oli lukossa.",
     "Tom tried to open the door, but it was locked."
    ],
    [
     "Tom varoitti Maria menemästä ulos yksinään pimeän jälkeen.",
     "Tom warned Mary not to go out by herself after dark."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: I met Tom after work.",
     [
      "Tapasin Tomin töiden jälkeen."
     ]
    ],
    [
     "Say in Finnish: Knock before coming in.",
     [
      "Koputa ennen kuin tulet sisään.",
      "Koputa, ennen kuin tulet sisään."
     ]
    ],
    [
     "Say in Finnish, in one sentence: Tom smiled when he saw Mary.",
     [
      "Tomi hymyili nähdessään Marin.",
      "Tom hymyili nähdessään Marin."
     ]
    ],
    [
     "Say in Finnish: Yesterday we went to the movies.",
     [
      "Eilen me kävimme elokuvissa.",
      "Eilen kävimme elokuvissa."
     ]
    ],
    [
     "Say in Finnish: Tom just woke up.",
     [
      "Tom heräsi juuri.",
      "Tomi heräsi juuri."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mitä eilen tapahtui?",
   "lines": [
    [
     "A",
     "Mitä teit eilen?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Eilen me kävimme elokuvissa.",
     "Yesterday we went to the movies."
    ],
    [
     "A",
     "Ja Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Tapasin Tomin töiden jälkeen. Tomi hymyili nähdessään Marin.",
     "I met Tom after work. Tom smiled when he saw Mary."
    ],
    [
     "A",
     "Ja sitten?",
     "And then?"
    ],
    [
     "B",
     "Odotimme tunteja ja taas tunteja.",
     "We waited for hours and hours."
    ],
    [
     "A",
     "Miksi?",
     "Why?"
    ],
    [
     "B",
     "Tomi yritti avata ovea, mutta se oli lukossa.",
     "Tom tried to open the door, but it was locked."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go yesterday?",
     "a": [
      "To the movies",
      "the cinema",
      "to the cinema"
     ]
    },
    {
     "q": "Why did they wait for hours?",
     "a": [
      "The door was locked",
      "because the door was locked",
      "it was locked"
     ]
    }
   ]
  },
  "text": {
   "title": "A long evening",
   "kind": "Story",
   "paras": [
    [
     "Eilen me kävimme elokuvissa. Tapasin Tomin töiden jälkeen. Tomi hymyili nähdessään Marin.",
     "Yesterday we went to the movies. I met Tom after work. Tom smiled when he saw Mary."
    ],
    [
     "Tomi yritti avata ovea, mutta se oli lukossa. Odotimme tunteja ja taas tunteja.",
     "Tom tried to open the door, but it was locked. We waited for hours and hours."
    ],
    [
     "Tom varoitti Maria menemästä ulos yksinään pimeän jälkeen. Se mikä voi mennä pieleen, myös menee pieleen.",
     "Tom warned Mary not to go out by herself after dark. Whatever can go wrong will go wrong."
    ]
   ],
   "qs": [
    {
     "q": "When did the narrator meet Tom?",
     "a": [
      "After work",
      "after work yesterday"
     ]
    },
    {
     "q": "Why couldn't Tom open the door?",
     "a": [
      "It was locked",
      "the door was locked"
     ]
    },
    {
     "q": "What did Tom warn Mary about?",
     "a": [
      "Going out alone after dark",
      "not to go out alone after dark",
      "going out by herself after dark"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Se saattaa olla: deduction and speculation",
  "goal": "Speculate and draw conclusions with saattaa, täytyy olla, varmaan, ehkä and näyttää + -van.",
  "can": [
   "Say what may be true with saattaa + infinitive.",
   "Draw a firm conclusion with täytyy olla and a likely one with varmaan.",
   "Infer from appearances: Tomi näytti olevan pulassa."
  ],
  "words": [
   [
    "saattaa",
    "may, might",
    "v"
   ],
   [
    "saattavat",
    "they may",
    "v"
   ],
   [
    "väärinkäsitys",
    "misunderstanding",
    "n"
   ],
   [
    "täytyy olla",
    "must be",
    "phrase"
   ],
   [
    "jokin",
    "some, something",
    "pron"
   ],
   [
    "varmaan",
    "probably",
    "adv"
   ],
   [
    "ehkä",
    "maybe, perhaps",
    "adv"
   ],
   [
    "sukua",
    "related (as family)",
    "n"
   ],
   [
    "näytti olevan",
    "seemed to be",
    "phrase"
   ],
   [
    "pulassa",
    "in trouble",
    "adj"
   ],
   [
    "varasti",
    "stole",
    "v"
   ],
   [
    "suututtaa",
    "makes angry",
    "v"
   ],
   [
    "väärässä",
    "wrong (mistaken)",
    "adj"
   ],
   [
    "kuulostaa",
    "sounds",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: saattaa, täytyy olla, varmaan, ehkä",
   "summary": "Possibility is saattaa plus an infinitive: Se saattaa olla väärinkäsitys. (That may be a misunderstanding.)",
   "body": [
    "To say that something may be the case, use **saattaa** with the basic infinitive: **Se saattaa olla väärinkäsitys.** 'That may be a misunderstanding.' The verb agrees with its subject: **Urheilijat saattavat kokea pitävänsä enemmän jostakin tuotteesta** 'Athletes may feel that they prefer a product'.",
    "The necessity verb **täytyy** (already met for obligation) also expresses a firm logical conclusion: **Tässä täytyy olla jokin väärinkäsitys.** 'There must be some misunderstanding.' The context shows whether it means 'have to' or 'must be'.",
    "Adverbs grade likelihood. **varmaan** 'probably' is fairly confident: **Se on varmaan totta.** 'That's probably true.' **ehkä** 'maybe' is weaker and can open the sentence or follow the verb: **Ehkä olemme sukua.** 'Maybe we're related.' and **Ostan ehkä pyörän.** 'Maybe I'll buy a bike.'",
    "To infer from how things look, use **näyttää** with the participle form **olevan**: **Tomi näytti olevan pulassa.** 'Tom seemed to be in trouble.' The same pattern appears in **Sinulla näyttää olevan umpilisäketulehdus.** 'It appears that you have appendicitis.'"
   ],
   "ex": [
    [
     "Se saattaa olla väärinkäsitys.",
     "That may be a misunderstanding."
    ],
    [
     "Tässä täytyy olla jokin väärinkäsitys.",
     "There must be some misunderstanding."
    ],
    [
     "Se on varmaan totta.",
     "That's probably true."
    ],
    [
     "Ehkä olemme sukua.",
     "Maybe we're related."
    ],
    [
     "Ostan ehkä pyörän.",
     "Maybe I'll buy a bike."
    ],
    [
     "Tomi näytti olevan pulassa.",
     "Tom seemed to be in trouble."
    ]
   ],
   "drills": [
    [
     "Say in Finnish, with saattaa: That may be a misunderstanding.",
     [
      "Se saattaa olla väärinkäsitys."
     ]
    ],
    [
     "Say in Finnish, with täytyy: There must be some misunderstanding.",
     [
      "Tässä täytyy olla jokin väärinkäsitys."
     ]
    ],
    [
     "Say in Finnish, with varmaan: That's probably true.",
     [
      "Se on varmaan totta."
     ]
    ],
    [
     "Say in Finnish, starting with ehkä and using sukua: Maybe we're related.",
     [
      "Ehkä olemme sukua."
     ]
    ],
    [
     "Say in Finnish, with näyttää: Tom seemed to be in trouble.",
     [
      "Tomi näytti olevan pulassa.",
      "Tom näytti olevan pulassa."
     ]
    ],
    [
     "Say in Finnish, with ehkä after the verb: Maybe I'll buy a bike.",
     [
      "Ostan ehkä pyörän.",
      "Ostan ehkä polkupyörän."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kuka varasti pyörän?",
   "lines": [
    [
     "A",
     "Minua suututtaa, koska joku varasti polkupyöräni.",
     "I'm angry because someone stole my bicycle."
    ],
    [
     "B",
     "Tomi näytti olevan pulassa eilen.",
     "Tom seemed to be in trouble yesterday."
    ],
    [
     "A",
     "Se on varmaan totta.",
     "That's probably true."
    ],
    [
     "B",
     "Mutta tässä täytyy olla jokin väärinkäsitys.",
     "But there must be some misunderstanding."
    ],
    [
     "A",
     "Ehkä. Se saattaa olla väärinkäsitys.",
     "Maybe. That may be a misunderstanding."
    ],
    [
     "B",
     "Tomi ei koskaan valehtele.",
     "Tom never lies."
    ],
    [
     "A",
     "Ehkä olin väärässä.",
     "Maybe I was wrong."
    ],
    [
     "B",
     "Etkö ottaisi vielä vähän lisää teetä?",
     "Won't you have some more tea?"
    ]
   ],
   "qs": [
    {
     "q": "What happened to A's bicycle?",
     "a": [
      "Someone stole it",
      "It was stolen",
      "stolen"
     ]
    },
    {
     "q": "What does B think the suspicion about Tom is?",
     "a": [
      "A misunderstanding",
      "a misunderstanding",
      "misunderstanding"
     ]
    }
   ]
  },
  "text": {
   "title": "Too good to be true?",
   "kind": "Opinion",
   "paras": [
    [
     "Urheilijat saattavat kokea pitävänsä enemmän jostakin tuotteesta, vaikka siitä ei ole varsinaista hyötyä. Se saattaa olla väärinkäsitys.",
     "Athletes may feel that they prefer a product even when it provides no real benefits. That may be a misunderstanding."
    ],
    [
     "Silmälasit voivat olla halvempia ulkomailla, erityisesti matalan tulotason maissa, joissa työvoimakustannukset ovat pienemmät. Se on varmaan totta.",
     "Eyeglasses can be cheaper in a foreign country, especially in low-income countries where labour costs are lower. That's probably true."
    ],
    [
     "Jos jokin kuulostaa liian hyvältä ollakseen totta, niin luultavasti se on. En halua tehdä samoja virheitä uudestaan.",
     "If something sounds too good to be true, it probably is. I don't want to make the same mistakes again."
    ]
   ],
   "qs": [
    {
     "q": "What may athletes feel about a product?",
     "a": [
      "That they prefer it",
      "they like it more",
      "that they prefer it even without real benefit"
     ]
    },
    {
     "q": "Where can eyeglasses be cheaper?",
     "a": [
      "Abroad",
      "in low-income countries",
      "in a foreign country"
     ]
    },
    {
     "q": "What does the writer say about something that sounds too good to be true?",
     "a": [
      "It probably is",
      "it is probably too good to be true"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Something of yours has gone missing and a friend is suspected. Write a message (70–100 words) speculating about what happened: what may be true, what must be true, and what seemed to be going on.",
   "sub": "A good answer states the problem, uses saattaa for possibility, täytyy olla for a firm conclusion, näyttää + olevan for an inference, and ends with a cautious ehkä.",
   "use": [
    "saattaa",
    "väärinkäsitys",
    "näytti olevan"
   ],
   "model": [
    "Hei Laura! Minua suututtaa, koska polkupyöräni on kadonnut. Jätin sen eilen illalla pihalle, ja aamulla se oli poissa. Naapurit epäilevät Tomia, koska hän kävi täällä myöhään illalla. Hän näytti olevan pulassa, mutta ei halunnut puhua siitä. Hän on kuitenkin vanha ystäväni, eikä hän varastaisi minulta mitään. Tässä täytyy olla jokin väärinkäsitys. Tomi on saattanut lainata pyörää, koska hänen omansa on rikki. Puhelimessani saattaa olla viesti, jota en ole vielä nähnyt. Soitan hänelle heti töiden jälkeen. Ehkä olin väärässä, kun suutuin niin nopeasti. Terveisin Mikko",
    "The model moves from a fact to an inference, then grades certainty from saattaa to täytyy and closes with a hedge."
   ]
  }
 }
]);
