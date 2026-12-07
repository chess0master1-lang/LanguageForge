import { advBlock } from './_adv.js';

// German B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DE_4 = advBlock('de', 41, [
 {
  "level": "A1",
  "title": "Das Auto ist klein: describing things",
  "goal": "Describe objects and places with sein and a plain adjective, and grade them with sehr, zu and nicht.",
  "can": [
   "Say what something is like with sein + adjective: Das Auto ist klein.",
   "Grade a quality with sehr, zu and nicht: Es ist zu teuer.",
   "Ask about size and colour: Wie groß ist dein Haus? Welche Farbe hat dein Haar?"
  ],
  "words": [
   [
    "klein",
    "small",
    "adj"
   ],
   [
    "groß",
    "big, tall",
    "adj"
   ],
   [
    "neu",
    "new",
    "adj"
   ],
   [
    "heiß",
    "hot",
    "adj"
   ],
   [
    "rot",
    "red",
    "adj"
   ],
   [
    "blau",
    "blue",
    "adj"
   ],
   [
    "schwarz",
    "black",
    "adj"
   ],
   [
    "weiß",
    "white",
    "adj"
   ],
   [
    "leicht",
    "light, easy",
    "adj"
   ],
   [
    "kaputt",
    "broken",
    "adj"
   ],
   [
    "die Farbe",
    "colour",
    "n"
   ],
   [
    "der Preis",
    "price",
    "n"
   ],
   [
    "der Baum",
    "tree",
    "n"
   ],
   [
    "die Tasse",
    "cup",
    "n"
   ],
   [
    "der Himmel",
    "sky",
    "n"
   ],
   [
    "das Papier",
    "paper",
    "n"
   ]
  ],
  "grammar": {
   "title": "Predicative adjectives: Das Auto ist klein",
   "summary": "After sein the adjective takes no ending: Das Auto ist klein. (The car is small.)",
   "body": [
    "To say what something is like, name the thing, add a form of **sein** and finish with the adjective. The adjective stands at the end and never changes: **Das Auto ist klein.** (The car is small.), **Die Blume ist rot.** (The flower is red.), **Mein Haus ist groß.** (My house is big.) Whether the noun is der, die or das makes no difference here.",
    "Grade the quality with a small word before the adjective. **sehr** means very: **Mein Bruder ist sehr groß.** (My brother is very tall.) **zu** means too, more than is good: **Es ist zu teuer.** (It's too expensive.), **Dieses Zimmer ist zu klein.** (This room is too small.)",
    "Negate with **nicht** straight before the adjective: **Es ist nicht kalt.** (It's not cold.), **Das ist nicht schlecht.** (That's not bad.) German marks negation with a separate particle, and with sein + adjective it sits right before the adjective.",
    "To ask, put the verb first for a yes/no question: **Ist das zu groß?** (Is it too big?), **Ist dein Auto neu?** (Is your car new?) For a measurement, start with **wie** plus the adjective: **Wie groß ist dein Haus?** (How big is your house?), **Wie alt ist Tom?** (How old is Tom?) For colour, ask **Welche Farbe hat …?**: **Welche Farbe hat dein Haar?** (What colour is your hair?)"
   ],
   "ex": [
    [
     "Das Auto ist klein.",
     "The car is small."
    ],
    [
     "Der Himmel ist blau.",
     "The sky is blue."
    ],
    [
     "Mein Bruder ist sehr groß.",
     "My brother is very tall."
    ],
    [
     "Es ist zu teuer.",
     "It's too expensive."
    ],
    [
     "Es ist nicht kalt.",
     "It's not cold."
    ],
    [
     "Wie groß ist dein Haus?",
     "How big is your house?"
    ]
   ],
   "drills": [
    [
     "Say in German: The house is new.",
     [
      "Das Haus ist neu."
     ]
    ],
    [
     "Say in German: My car is red.",
     [
      "Mein Auto ist rot."
     ]
    ],
    [
     "Say in German: It's too hot.",
     [
      "Es ist zu heiß."
     ]
    ],
    [
     "Say in German: That's not bad.",
     [
      "Das ist nicht schlecht."
     ]
    ],
    [
     "Ask a friend in German: Is your car new?",
     [
      "Ist dein Auto neu?"
     ]
    ],
    [
     "Ask in German: How old is Tom?",
     [
      "Wie alt ist Tom?"
     ]
    ]
   ],
   "mistake": [
    "Das Auto ist kleine.",
    "Das Auto ist klein.",
    "After sein the adjective takes no ending; endings appear only before a noun."
   ]
  },
  "dialogue": {
   "title": "Das neue Auto",
   "lines": [
    [
     "A",
     "Ist dein Auto neu?",
     "Is your car new?"
    ],
    [
     "B",
     "Ja, es ist sehr neu.",
     "Yes, it's very new."
    ],
    [
     "A",
     "Welche Farbe hat es?",
     "What colour is it?"
    ],
    [
     "B",
     "Mein Auto ist rot.",
     "My car is red."
    ],
    [
     "A",
     "Ist es groß?",
     "Is it big?"
    ],
    [
     "B",
     "Nein, das Auto ist klein. Aber der Preis ist gut.",
     "No, the car is small. But the price is good."
    ],
    [
     "A",
     "Ist es zu klein?",
     "Is it too small?"
    ],
    [
     "B",
     "Nein, es ist perfekt.",
     "No, it's perfect."
    ]
   ],
   "qs": [
    {
     "q": "What colour is B's car?",
     "a": [
      "red",
      "Red"
     ]
    },
    {
     "q": "Is the car big or small?",
     "a": [
      "small",
      "Small"
     ]
    }
   ]
  },
  "text": {
   "title": "Mein Haus",
   "kind": "Story",
   "paras": [
    [
     "Mein Haus ist groß. Das Zimmer ist schön. Da ist ein Tisch.",
     "My house is big. The room is nice. There is a table."
    ],
    [
     "Das Auto ist klein. Es ist rot. Der Preis ist gut.",
     "The car is small. It is red. The price is good."
    ],
    [
     "Der Baum ist sehr alt. Der Himmel ist blau. Es ist nicht kalt.",
     "The tree is very old. The sky is blue. It is not cold."
    ]
   ],
   "qs": [
    {
     "q": "How big is the house?",
     "a": [
      "big",
      "It is big"
     ]
    },
    {
     "q": "What colour is the car?",
     "a": [
      "red",
      "Red"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home or your car in German: say how big it is, what colour it is and whether it is new or old. Write 4 to 6 short sentences with sein + adjective and grade at least one quality with sehr, zu or nicht.",
   "sub": "Uses sein + adjective without endings; grades at least one quality with sehr, zu or nicht; names a colour.",
   "use": [
    "groß",
    "neu",
    "rot"
   ],
   "model": [
    "Mein Haus ist groß. Es ist nicht neu. Das Zimmer ist schön. Mein Auto ist rot. Es ist klein, aber der Preis ist gut. Es ist sehr neu.",
    "Short sein + adjective sentences, two colours and sizes, graded with nicht and sehr."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ich finde es toll: feelings and opinions",
  "goal": "Say how you feel and what you think of things with sein + feeling adjective, finden + adjective and gefallen.",
  "can": [
   "Say how you feel: Ich bin traurig, Tom ist besorgt, Er war enttäuscht.",
   "Give an opinion with finden + adjective: Ich finde Tom nett.",
   "Say what you like with gefallen + mir / dir: Die Idee gefällt mir."
  ],
  "words": [
   [
    "traurig",
    "sad",
    "adj"
   ],
   [
    "froh",
    "glad",
    "adj"
   ],
   [
    "besorgt",
    "worried",
    "adj"
   ],
   [
    "nervös",
    "nervous",
    "adj"
   ],
   [
    "wütend",
    "angry",
    "adj"
   ],
   [
    "enttäuscht",
    "disappointed",
    "adj"
   ],
   [
    "stolz",
    "proud",
    "adj"
   ],
   [
    "glücklich",
    "happy",
    "adj"
   ],
   [
    "finden",
    "to find, to think (of something)",
    "v"
   ],
   [
    "toll",
    "great",
    "adj"
   ],
   [
    "nett",
    "nice, kind",
    "adj"
   ],
   [
    "lustig",
    "funny",
    "adj"
   ],
   [
    "gefällt mir",
    "I like (it pleases me)",
    "phrase"
   ],
   [
    "die Idee",
    "idea",
    "n"
   ]
  ],
  "grammar": {
   "title": "Feelings and opinions: traurig, finden, gefallen",
   "summary": "Give an opinion with finden plus an adjective: Ich finde es toll. (I think it's great.)",
   "body": [
    "Feelings use **sein** plus an adjective, exactly like describing things: **Ich bin traurig.** (I'm sad.), **Tom ist besorgt.** (Tom is worried.), **Er war enttäuscht.** (He was disappointed.) Ask why with **Warum bist du …?**: **Warum bist du so traurig?** (Why are you so sad?)",
    "Some feelings point at a person with **auf** + accusative: **Er ist wütend auf dich.** (He is angry with you.), **Ich bin sehr stolz auf meinen Vater.** (I'm very proud of my father.) The reason for being glad follows **froh, dass** with the verb at the end of the clause: **Ich bin froh, dass du hier bist.** (I'm glad you are here.)",
    "An opinion about a person or thing: **finden** + the person or thing (accusative) + an adjective, with no ending on the adjective: **Ich finde Tom nett.** (I think Tom is kind.), **Ich finde es toll.** (I think it's great.) To disagree, add **nicht** before the adjective: **Das finde ich nicht lustig!** (I don't think this is funny.)",
    "**gefallen** turns liking around: the thing liked is the subject and the person is in the dative (**mir, dir, uns**): **Die Idee gefällt mir.** (I love the idea.), **Mir gefällt es hier.** (I like it here.) Ask **Wie gefällt dir …?**: **Wie gefällt dir deine neue Schule?** (How do you like your new school?) In the past it is **hat … gefallen**: **Hat dir das Spiel gefallen?** (Did you enjoy the game?)"
   ],
   "ex": [
    [
     "Ich bin traurig.",
     "I'm sad."
    ],
    [
     "Tom ist besorgt.",
     "Tom is worried."
    ],
    [
     "Er ist wütend auf dich.",
     "He is angry with you."
    ],
    [
     "Ich finde Tom nett.",
     "I think Tom is kind."
    ],
    [
     "Die Idee gefällt mir.",
     "I love the idea."
    ],
    [
     "Ich bin froh, dass du hier bist.",
     "I'm glad you are here."
    ]
   ],
   "drills": [
    [
     "Say in German: I'm sad.",
     [
      "Ich bin traurig."
     ]
    ],
    [
     "Say in German: Tom is worried.",
     [
      "Tom ist besorgt."
     ]
    ],
    [
     "Say in German: I think it's great. (use finden)",
     [
      "Ich finde es toll."
     ]
    ],
    [
     "Say in German: I don't think this is funny! (use finden)",
     [
      "Das finde ich nicht lustig!"
     ]
    ],
    [
     "Say in German: I like it here. (use gefallen)",
     [
      "Mir gefällt es hier."
     ]
    ],
    [
     "Ask a friend in German: Did you enjoy the game? (use gefallen)",
     [
      "Hat dir das Spiel gefallen?"
     ]
    ]
   ],
   "mistake": [
    "Ich gefalle das Buch.",
    "Das Buch gefällt mir.",
    "With gefallen the thing liked is the subject and the person is dative: mir, dir."
   ]
  },
  "dialogue": {
   "title": "Nach dem Spiel",
   "lines": [
    [
     "A",
     "Warum bist du so traurig?",
     "Why are you so sad?"
    ],
    [
     "B",
     "Ich bin nicht traurig. Ich bin müde.",
     "I'm not sad. I'm tired."
    ],
    [
     "A",
     "Hat dir das Spiel gefallen?",
     "Did you enjoy the game?"
    ],
    [
     "B",
     "Ja, ich finde es toll. Aber Tom ist besorgt.",
     "Yes, I think it's great. But Tom is worried."
    ],
    [
     "A",
     "Warum ist er besorgt?",
     "Why is he worried?"
    ],
    [
     "B",
     "Er ist wütend auf dich.",
     "He is angry with you."
    ],
    [
     "A",
     "Das finde ich nicht lustig!",
     "I don't think this is funny!"
    ],
    [
     "B",
     "Ich bin froh, dass du hier bist.",
     "I'm glad you are here."
    ]
   ],
   "qs": [
    {
     "q": "How does B feel?",
     "a": [
      "tired",
      "Tired, not sad"
     ]
    },
    {
     "q": "Who is Tom angry with?",
     "a": [
      "A",
      "the speaker A",
      "with A"
     ]
    }
   ]
  },
  "text": {
   "title": "Die neue Schule",
   "kind": "Letter",
   "paras": [
    [
     "Ich lebe jetzt hier. Mir gefällt es hier. Die Leute sind nett.",
     "I live here now. I like it here. The people are nice."
    ],
    [
     "Ich finde die Schule toll. Aber ich bin traurig. Mein Bruder ist nicht hier.",
     "I think the school is great. But I am sad. My brother is not here."
    ],
    [
     "Wie gefällt dir deine neue Schule? Bist du glücklich? Ich bin froh, dass du bald kommst.",
     "How do you like your new school? Are you happy? I am glad that you are coming soon."
    ]
   ],
   "qs": [
    {
     "q": "Does the writer like it there?",
     "a": [
      "yes",
      "Yes, they like it"
     ]
    },
    {
     "q": "Why is the writer sad?",
     "a": [
      "the brother is not there",
      "Their brother isn't there"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (6–8 sentences) to a friend about a film or a new place: say how you feel, what you think of it with finden, and what you like with gefallen.",
   "sub": "Uses sein + feeling adjective; at least one finden + adjective opinion; at least one gefällt mir / gefällt dir; one froh, dass clause.",
   "use": [
    "traurig",
    "toll",
    "gefällt mir"
   ],
   "model": [
    "Hallo Anna, ich wohne jetzt in Hamburg und bin sehr glücklich. Die Stadt gefällt mir gut, und die Leute sind nett. Am Samstag war ich mit Tom am Hafen, das war schön. Ich finde meine neue Schule toll, aber die Hausaufgaben finde ich schwer. Nur mein Bruder ist nicht hier, und deshalb bin ich manchmal traurig. Ich bin froh, dass du bald kommst. Wie gefällt dir deine neue Wohnung?",
    "Pairs feelings with sein, opinions with finden + adjective and liking with gefällt mir; closes with a question using gefallen."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Schon einmal? Noch nie!: experiences so far",
  "goal": "Ask about and report life experiences with the Perfekt plus schon einmal, jemals, noch nie and noch nicht.",
  "can": [
   "Ask Have you ever …? with schon einmal or jemals: Hast du schon einmal mit Tom getanzt?",
   "Say never with noch nie: Ich habe noch nie ein Bankkonto eröffnet.",
   "Say not yet and already with noch nicht and schon: Tom hat noch nicht die Polizei gerufen."
  ],
  "words": [
   [
    "schon einmal",
    "ever, once before",
    "phrase"
   ],
   [
    "schon mal",
    "ever (colloquial)",
    "phrase"
   ],
   [
    "jemals",
    "ever",
    "adv"
   ],
   [
    "noch nie",
    "never (so far)",
    "phrase"
   ],
   [
    "noch nicht",
    "not yet",
    "phrase"
   ],
   [
    "zuvor",
    "before, previously",
    "adv"
   ],
   [
    "das Bankkonto",
    "bank account",
    "n"
   ],
   [
    "eröffnen",
    "to open (an account)",
    "v"
   ],
   [
    "der Autounfall",
    "car accident",
    "n"
   ],
   [
    "backen",
    "to bake",
    "v"
   ],
   [
    "die Pizza",
    "pizza",
    "n"
   ],
   [
    "der Wal",
    "whale",
    "n"
   ],
   [
    "lebend",
    "live, living",
    "adj"
   ],
   [
    "verliebt",
    "in love",
    "adj"
   ],
   [
    "persönlich",
    "in person, personally",
    "adv"
   ],
   [
    "der Kuchen",
    "cake",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience so far: schon einmal, jemals, noch nie, noch nicht",
   "summary": "Ask about experience with the Perfekt and schon einmal: Hast du schon einmal mit Tom getanzt? (Have you ever danced with Tom?)",
   "body": [
    "German has no separate present-perfect tense; experience up to now is the ordinary **Perfekt** (haben / sein + participle) with a time adverb that says so far. **schon einmal** or colloquial **schon mal** means ever in a question: **Hast du schon einmal mit Tom getanzt?** (Have you ever danced with Tom?), **Hast du schon mal in Erwägung gezogen, Kartoffeln zu backen, statt sie zu braten?** (Have you ever thought about baking your potatoes instead of frying them?) The adverb comes right after the subject, before the rest.",
    "**jemals** is the more emphatic ever: **Hast du jemals einen Autounfall gesehen?** (Have you ever seen a car accident?), **Hast du es jemals versucht?** (Did you ever try?) With sein-verbs the same pattern uses **Bist du / Warst du schon einmal …?**: **Warst du schon einmal so richtig verliebt?** (Have you ever really been in love?), **Ist Marika schon einmal in Japan gewesen?** (Has Marika ever visited Japan?)",
    "The negative answer is **noch nie** (never so far), placed where schon einmal was: **Ich habe noch nie ein Bankkonto eröffnet.** (I've never opened a bank account.), **Ich habe noch nie einen lebenden Wal gesehen.** (I've never seen a live whale.) **zuvor** (before) can strengthen it: **Ich war noch nie zuvor hier.** (I've never been here before.)",
    "**noch nicht** means not yet, something expected but not done: **Tom hat noch nicht die Polizei gerufen.** (Tom hasn't called the police yet.), **Ich habe noch nicht zu Mittag gegessen.** (I haven't eaten lunch yet.) Its positive partner is **schon** (already / yet): **Hast du dieses Buch schon gelesen?** (Have you read this book yet?), **Hast du den Brief schon beantwortet?** (Have you answered that letter yet?)"
   ],
   "ex": [
    [
     "Hast du schon einmal mit Tom getanzt?",
     "Have you ever danced with Tom?"
    ],
    [
     "Hast du jemals einen Autounfall gesehen?",
     "Have you ever seen a car accident?"
    ],
    [
     "Warst du schon einmal so richtig verliebt?",
     "Have you ever really been in love?"
    ],
    [
     "Ich habe noch nie ein Bankkonto eröffnet.",
     "I've never opened a bank account."
    ],
    [
     "Tom hat noch nicht die Polizei gerufen.",
     "Tom hasn't called the police yet."
    ],
    [
     "Hast du dieses Buch schon gelesen?",
     "Have you read this book already?"
    ]
   ],
   "drills": [
    [
     "Ask a friend in German: Have you ever baked a pizza? (use schon einmal)",
     [
      "Hast du schon einmal eine Pizza gebacken?"
     ]
    ],
    [
     "Ask a friend in German: Have you ever seen a car accident? (use jemals)",
     [
      "Hast du jemals einen Autounfall gesehen?"
     ]
    ],
    [
     "Say in German: I've never seen a live whale.",
     [
      "Ich habe noch nie einen lebenden Wal gesehen."
     ]
    ],
    [
     "Say in German: I've never been here before. (use zuvor)",
     [
      "Ich war noch nie zuvor hier."
     ]
    ],
    [
     "Say in German: I haven't eaten lunch yet.",
     [
      "Ich habe noch nicht zu Mittag gegessen."
     ]
    ],
    [
     "Say in German: I've never met you in person. (polite Sie)",
     [
      "Ich habe Sie noch nie persönlich getroffen."
     ]
    ]
   ],
   "mistake": [
    "Ich habe nie noch ein Bankkonto eröffnet.",
    "Ich habe noch nie ein Bankkonto eröffnet.",
    "noch comes before nie: noch nie is a fixed pair meaning never so far."
   ]
  },
  "dialogue": {
   "title": "Schon einmal in Japan?",
   "lines": [
    [
     "A",
     "Warst du schon einmal in Japan?",
     "Have you ever been to Japan?"
    ],
    [
     "B",
     "Nein, noch nie. Aber ich war schon einmal in Boston.",
     "No, never. But I have been to Boston once."
    ],
    [
     "A",
     "Hast du dort schon einmal japanisch gegessen?",
     "Did you ever eat Japanese food there?"
    ],
    [
     "B",
     "Ja, einmal. Und du? Hast du jemals einen Autounfall gesehen?",
     "Yes, once. And you? Have you ever seen a car accident?"
    ],
    [
     "A",
     "Nein, zum Glück noch nie.",
     "No, luckily never."
    ],
    [
     "B",
     "Hast du dieses Buch schon gelesen?",
     "Have you read this book yet?"
    ],
    [
     "A",
     "Noch nicht. Ich habe es noch nicht einmal geöffnet.",
     "Not yet. I haven't even opened it."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been to Japan?",
     "a": [
      "no",
      "No, never"
     ]
    },
    {
     "q": "Has A read the book?",
     "a": [
      "not yet",
      "No, not yet"
     ]
    }
   ]
  },
  "text": {
   "title": "Meine erste Reise",
   "kind": "Story",
   "paras": [
    [
     "Ich war zuvor noch nie in Boston gewesen. Letztes Jahr bin ich zum ersten Mal dorthin gefahren. Ich habe dort viele Leute getroffen.",
     "I had never been to Boston before. Last year I went there for the first time. I met many people there."
    ],
    [
     "Hast du schon einmal in einer großen Stadt gelebt? Ich noch nicht. Aber ich habe schon einmal eine Pizza gebacken, und zwar in Boston.",
     "Have you ever lived in a big city? I haven't yet. But I have baked a pizza once, in Boston of all places."
    ],
    [
     "Einen lebenden Wal habe ich noch nie gesehen. Das möchte ich im nächsten Jahr versuchen.",
     "I have never seen a live whale. I want to try that next year."
    ]
   ],
   "qs": [
    {
     "q": "Had the writer been to Boston before last year?",
     "a": [
      "no",
      "No, never"
     ]
    },
    {
     "q": "What has the writer never seen?",
     "a": [
      "a live whale",
      "a whale"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words about three things you have already done and two things you have never done or not done yet. Use the Perfekt with schon einmal, noch nie and noch nicht.",
   "sub": "Correct Perfekt with haben or sein; schon einmal, noch nie and noch nicht in the right position; at least one question to the reader with jemals or schon einmal.",
   "use": [
    "noch nie",
    "noch nicht",
    "jemals"
   ],
   "model": [
    "Ich habe schon einmal in einer großen Stadt gelebt, und ich bin schon einmal allein nach Italien gereist. Dort habe ich zum ersten Mal selbst eine Pizza gebacken. Aber ich bin noch nie geflogen, weil ich ein bisschen Angst davor habe. Den Führerschein habe ich auch noch nicht gemacht, aber nächstes Jahr fange ich damit an. Außerdem habe ich noch nie im Meer gebadet, obwohl ich sehr gern schwimme. Und du? Bist du jemals allein in ein anderes Land gereist?",
    "Mixes haben and sein in the Perfekt, keeps schon einmal, noch nie and noch nicht between the auxiliary and the participle, and ends with a jemals question."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Deswegen, daher, denn, da: cause and effect",
  "goal": "Link a cause to its effect across clauses and sentences with deswegen, daher, darum, also, denn and da, placing the verb correctly after each.",
  "can": [
   "Lead with the effect using deswegen, daher, darum or also and put the verb straight after: Tom war krank, deshalb konnte er nicht kommen.",
   "Add the cause with denn and keep normal word order: Der Wal legt kein Ei, denn er ist ein Säugetier.",
   "Give a known cause with da and send the verb to the end: Ich nahm mir ein Taxi, da der Bus Verspätung hatte."
  ],
  "words": [
   [
    "deswegen",
    "that's why, therefore",
    "adv"
   ],
   [
    "daher",
    "hence, therefore",
    "adv"
   ],
   [
    "darum",
    "that's why",
    "adv"
   ],
   [
    "also",
    "so, therefore",
    "conj"
   ],
   [
    "denn",
    "because, for (coordinating)",
    "conj"
   ],
   [
    "da",
    "since, as (subordinating)",
    "conj"
   ],
   [
    "aus diesem Grund",
    "for this reason",
    "phrase"
   ],
   [
    "der Grund",
    "reason",
    "n"
   ],
   [
    "das Säugetier",
    "mammal",
    "n"
   ],
   [
    "allergisch",
    "allergic",
    "adj"
   ],
   [
    "vorsichtig",
    "careful",
    "adj"
   ],
   [
    "die Verspätung",
    "delay",
    "n"
   ],
   [
    "durstig",
    "thirsty",
    "adj"
   ],
   [
    "verschlafen",
    "to oversleep",
    "v"
   ],
   [
    "die Geburtstagsfeier",
    "birthday party",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences: deswegen, denn, da",
   "summary": "Lead with the effect and put the verb straight after deswegen: Deswegen bin ich hergekommen. (That's why I came here.)",
   "body": [
    "**deswegen, deshalb, daher** and **darum** all mean therefore / that's why. They are adverbs, so they fill the first position and the verb comes second, with the subject after it: **Deswegen bin ich hergekommen.** (That is why I came here.), **Tom war krank, deshalb konnte er nicht zu meiner Geburtstagsfeier kommen.** (Tom was sick, so he couldn't come to my birthday party.) They can also sit later in the clause: **Tom und Maria hatten keine Lust mehr, auf Johannes zu warten, und gingen daher nach Hause.**",
    "The two clauses may be separate sentences or joined by a comma or semicolon; the effect clause can also start with **also** (so): **Tom ist durstig gewesen, also hat er ein Glas Wasser getrunken.** (Tom was thirsty, so he drank a glass of water.) **Aus diesem Grund** does the same in a more formal tone: **Aus diesem Grund bin ich hierhergekommen.** (I came here for that reason.)",
    "To give the cause after the effect, use **denn** (because, for). Unlike weil, denn does not change word order: the verb stays in its normal second place: **Der Wal legt kein Ei, denn er ist ein Säugetier.** (The whale doesn't lay eggs, because it's a mammal.), **Die Jungen liefen weg, denn sie fürchteten sich.** (The boys ran away because they were afraid.) denn never opens a sentence.",
    "**da** (since, as) is a subordinating conjunction like weil, so the verb goes to the end of its clause. It is preferred for causes the listener already knows or can see, and for a cause placed first: **Ich nahm mir ein Taxi, da der Bus Verspätung hatte.** (I took a taxi because the bus was late.), **Da sie eingeladen worden waren, fühlten sich Tom und Maria verpflichtet hinzugehen.** (Having been invited, Tom and Mary felt obliged to go.) When a da-clause comes first, the main verb follows it immediately."
   ],
   "ex": [
    [
     "Deswegen bin ich hergekommen.",
     "That is why I came here."
    ],
    [
     "Tom war krank, deshalb konnte er nicht zu meiner Geburtstagsfeier kommen.",
     "Tom was sick, so he couldn't come to my birthday party."
    ],
    [
     "Tom ist durstig gewesen, also hat er ein Glas Wasser getrunken.",
     "Tom was thirsty, so he drank a glass of water."
    ],
    [
     "Der Wal legt kein Ei, denn er ist ein Säugetier.",
     "The whale doesn't lay eggs, because it's a mammal."
    ],
    [
     "Ich nahm mir ein Taxi, da der Bus Verspätung hatte.",
     "I took a taxi because the bus was late."
    ],
    [
     "Der Rock passte nicht, daher musste ich ihn ändern.",
     "The skirt didn't fit so I had to alter it."
    ]
   ],
   "drills": [
    [
     "Say in German: That is why I came here. (use deswegen)",
     [
      "Deswegen bin ich hergekommen."
     ]
    ],
    [
     "Say in German: I came here for that reason. (use aus diesem Grund)",
     [
      "Aus diesem Grund bin ich hierhergekommen."
     ]
    ],
    [
     "Say in German: The whale doesn't lay eggs, because it's a mammal. (use denn)",
     [
      "Der Wal legt kein Ei, denn er ist ein Säugetier."
     ]
    ],
    [
     "Say in German: I took a taxi because the bus was late. (use da and the past tense nahm)",
     [
      "Ich nahm mir ein Taxi, da der Bus Verspätung hatte."
     ]
    ],
    [
     "Say in German: Tom said nothing because he didn't want to start an argument. (use da and schwieg)",
     [
      "Tom schwieg, da er keinen Streit anfangen wollte."
     ]
    ],
    [
     "Say in German: It's cold, so I want to eat something hot. (use darum)",
     [
      "Es ist kalt, darum will ich etwas Heißes essen."
     ]
    ]
   ],
   "mistake": [
    "Tom war krank, deshalb er konnte nicht kommen.",
    "Tom war krank, deshalb konnte er nicht kommen.",
    "deshalb fills first position, so the verb must come straight after it and the subject follows the verb."
   ]
  },
  "dialogue": {
   "title": "Zu spät",
   "lines": [
    [
     "A",
     "Warum bist du so spät?",
     "Why are you so late?"
    ],
    [
     "B",
     "Ich habe verschlafen, deswegen bin ich fast zu spät gekommen. Und ich nahm mir ein Taxi, da der Bus Verspätung hatte.",
     "I overslept, so I was almost late. And I took a taxi because the bus was late."
    ],
    [
     "A",
     "Warum war Tom gestern nicht da?",
     "Why wasn't Tom there yesterday?"
    ],
    [
     "B",
     "Tom war krank, deshalb konnte er nicht zu meiner Geburtstagsfeier kommen.",
     "Tom was sick, so he couldn't come to my birthday party."
    ],
    [
     "A",
     "Geht es ihm jetzt besser?",
     "Is he better now?"
    ],
    [
     "B",
     "Tom ist allergisch gegen manche Lebensmittel; deswegen muss er vorsichtig sein, was er isst.",
     "Tom has some food allergies, so he has to be careful about what he eats."
    ],
    [
     "A",
     "Ich habe Hunger, also werde ich mir etwas zu essen holen.",
     "I'm hungry, so I'm going to get something to eat."
    ],
    [
     "B",
     "Es ist kalt, darum will ich etwas Heißes essen.",
     "It's cold, so I want to eat something hot."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "overslept",
      "B overslept and the bus was late"
     ]
    },
    {
     "q": "Why couldn't Tom come to the party?",
     "a": [
      "he was sick",
      "sick"
     ]
    }
   ]
  },
  "text": {
   "title": "Leere Straßen",
   "kind": "Article",
   "paras": [
    [
     "Viele Menschen kaufen heute im Internet. Die Geschäfte in der Stadt haben deswegen weniger Kunden. Einige haben aus diesem Grund geschlossen.",
     "Many people shop on the internet today. The shops in town therefore have fewer customers. Some have closed for this reason."
    ],
    [
     "Das hat Folgen für die Stadt, denn ohne Geschäfte kommen weniger Leute ins Zentrum. Die Straßen sind leer, also fühlen sich manche Leute dort nicht sicher.",
     "That has consequences for the town, because without shops fewer people come into the centre. The streets are empty, so some people do not feel safe there."
    ],
    [
     "Da die Stadt das Problem kennt, hat sie einen Plan gemacht. Die Mieten sollen sinken, daher können neue Geschäfte öffnen.",
     "Since the town knows the problem, it has made a plan. Rents are to fall, so new shops can open."
    ]
   ],
   "qs": [
    {
     "q": "Why do the shops in town have fewer customers?",
     "a": [
      "people buy online",
      "many people shop on the internet"
     ]
    },
    {
     "q": "What does the town plan to do?",
     "a": [
      "lower the rents",
      "reduce rents so new shops can open"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100 to 150 words explaining why you were late for something or why a plan failed. Give at least three causes, using deswegen or daher, denn, and da with the right word order.",
   "sub": "Verb second after deswegen / daher / darum; normal order after denn; verb-final after da; at least one da-clause placed first.",
   "use": [
    "deswegen",
    "denn",
    "da"
   ],
   "model": [
    "Gestern bin ich zu spät zur Arbeit gekommen. Ich hatte verschlafen, deswegen habe ich den Bus verpasst. Da der nächste Bus Verspätung hatte, nahm ich mir ein Taxi. Das Taxi war aber auch nicht schneller, denn es gab einen Stau in der Stadt. Da ich mein Telefon zu Hause vergessen hatte, konnte ich niemanden anrufen. Daher war ich eine Stunde zu spät, und die Besprechung war schon vorbei. Ein Kollege hat mir später erzählt, was sie ohne mich besprochen hatten. Heute habe ich zwei Wecker gestellt und bin pünktlich gekommen. Mein Chef war zum Glück nicht böse, denn sonst bin ich immer pünktlich.",
    "Each cause leads to the next, with four different connectors; verb second after deswegen and daher, unchanged order after denn, verb final after da."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Da stimme ich zu: degrees of agreement",
  "goal": "Agree, agree partly and disagree with graded formulas: zustimmen, einverstanden, übereinstimmen, anderer Meinung, nicht unbedingt, bezweifeln.",
  "can": [
   "Agree fully: Ich stimme dir zu; In dieser Hinsicht stimme ich vollkommen mit Ihnen überein.",
   "Agree partly or hedge: In diesem Punkt kann ich dir nicht unbedingt zustimmen; Ich bin mir nicht sicher.",
   "Disagree: Ich bin anderer Meinung; Mit Ihren Methoden bin ich gar nicht einverstanden; Ich bezweifle, dass …"
  ],
  "words": [
   [
    "zustimmen",
    "to agree (with someone)",
    "v"
   ],
   [
    "einverstanden",
    "in agreement, agreed",
    "adj"
   ],
   [
    "anderer Meinung sein",
    "to disagree",
    "phrase"
   ],
   [
    "vollkommen",
    "completely",
    "adv"
   ],
   [
    "unbedingt",
    "necessarily, absolutely",
    "adv"
   ],
   [
    "in dieser Hinsicht",
    "in this respect",
    "phrase"
   ],
   [
    "in diesem Punkt",
    "on this point",
    "phrase"
   ],
   [
    "teilweise",
    "partly",
    "adv"
   ],
   [
    "die Bedingung",
    "condition",
    "n"
   ],
   [
    "gutheißen",
    "to approve of",
    "v"
   ],
   [
    "die Methode",
    "method",
    "n"
   ]
  ],
  "grammar": {
   "title": "Degrees of agreement: zustimmen, einverstanden, anderer Meinung",
   "summary": "Agree with a person in the dative: Ich stimme dir zu. (I agree with you.)",
   "body": [
    "Full agreement uses **zustimmen** with the person in the dative: **Ich stimme dir zu.** (I agree with you.), **Ich stimme Ihnen zu.** (formal), **Tom hat mir zugestimmt.** (Tom agreed with me.) The separable prefix zu- goes to the end in the present. You can also agree with an opinion: **Ich stimme deinen Ansichten zur Steuer zu.** (I agree with your opinion about taxes.)",
    "Stronger and more formal: **mit jemandem übereinstimmen** and the adverb **vollkommen**: **In dieser Hinsicht stimme ich vollkommen mit Ihnen überein.** (In that respect, I agree with you completely.) Short agreement formulas: **Das stimmt.** (That's true.), **Im Grunde hast du völlig recht.** (Basically, you're absolutely right.), **Ich bin der gleichen Ansicht.** (I concur.), **Ich bin gleicher Meinung wie du.** (My opinion is the same as yours.)",
    "Partial agreement is signalled by limiting the scope: **In diesem Punkt kann ich dir nicht unbedingt zustimmen.** (I can't necessarily agree with you on that point.), **Was das betrifft, kann ich Ihnen nicht zustimmen.** (As regards that, I can't agree with you.), **Einverstanden, aber nur unter einer Bedingung.** (Agreed, but only on one condition.) Hedge your own position with **Ich bin mir nicht sicher.** (I'm not sure.)",
    "Disagreement: **anderer Meinung / anderer Ansicht sein** and **nicht einverstanden sein**: **Ich bin anderer Meinung.** (I don't agree.), **Ich bin da völlig anderer Meinung.** (I strongly disagree.), **Mit Ihren Methoden bin ich gar nicht einverstanden.** (I don't agree with your methods at all.) Doubt a claim with **bezweifeln, dass**: **Ich bezweifle, dass ich ein guter Schriftsteller bin.** (I doubt that I'm a good writer.) Note the adverbs that grade: **vollkommen / völlig** (totally) versus **nicht unbedingt** (not necessarily) and **gar nicht** (not at all)."
   ],
   "ex": [
    [
     "Ich stimme dir zu.",
     "I agree with you."
    ],
    [
     "In dieser Hinsicht stimme ich vollkommen mit Ihnen überein.",
     "In that respect, I agree with you completely."
    ],
    [
     "In diesem Punkt kann ich dir nicht unbedingt zustimmen.",
     "I can't necessarily agree with you on that point."
    ],
    [
     "Einverstanden, aber nur unter einer Bedingung.",
     "Agreed, but only on one condition."
    ],
    [
     "Ich bin da völlig anderer Meinung.",
     "I strongly disagree."
    ],
    [
     "Mit Ihren Methoden bin ich gar nicht einverstanden.",
     "I don't agree with your methods at all."
    ]
   ],
   "drills": [
    [
     "Say to a friend in German: I agree with you. (use zustimmen)",
     [
      "Ich stimme dir zu."
     ]
    ],
    [
     "Say to a stranger in German: In that respect, I agree with you completely. (use übereinstimmen)",
     [
      "In dieser Hinsicht stimme ich vollkommen mit Ihnen überein."
     ]
    ],
    [
     "Say to a friend in German: I can't necessarily agree with you on that point.",
     [
      "In diesem Punkt kann ich dir nicht unbedingt zustimmen."
     ]
    ],
    [
     "Say in German: I strongly disagree. (use Meinung)",
     [
      "Ich bin da völlig anderer Meinung."
     ]
    ],
    [
     "Say in German: I beg to differ. (use Ansicht)",
     [
      "Ich bin anderer Ansicht."
     ]
    ],
    [
     "Say in German: Agreed, but only on one condition.",
     [
      "Einverstanden, aber nur unter einer Bedingung."
     ]
    ]
   ],
   "mistake": [
    "Ich stimme dich zu.",
    "Ich stimme dir zu.",
    "zustimmen takes the dative: dir, Ihnen, ihm, ihr."
   ]
  },
  "dialogue": {
   "title": "Die neue Methode",
   "lines": [
    [
     "A",
     "Ich finde, wir sollten die neue Methode benutzen.",
     "I think we should use the new method."
    ],
    [
     "B",
     "Im Grunde hast du völlig recht. Aber in diesem Punkt kann ich dir nicht unbedingt zustimmen.",
     "Basically, you're absolutely right. But I can't necessarily agree with you on that point."
    ],
    [
     "A",
     "Warum nicht? Sie ist doch schneller.",
     "Why not? It is faster, after all."
    ],
    [
     "B",
     "Das stimmt. Aber sie ist auch teurer.",
     "That's true. But it is also more expensive."
    ],
    [
     "A",
     "Bist du also dagegen?",
     "So are you against it?"
    ],
    [
     "B",
     "Nein, ich bin nicht dagegen. Einverstanden, aber nur unter einer Bedingung.",
     "No, I'm not against it. Agreed, but only on one condition."
    ],
    [
     "A",
     "Und die wäre?",
     "And that would be?"
    ],
    [
     "B",
     "Wir fragen zuerst Tom. Ich bezweifle, dass er einverstanden ist.",
     "We ask Tom first. I doubt that he agrees."
    ]
   ],
   "qs": [
    {
     "q": "Does B fully agree with A?",
     "a": [
      "no, only partly",
      "partly"
     ]
    },
    {
     "q": "What is B's condition?",
     "a": [
      "ask Tom first",
      "asking Tom first"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Er bat mich, zu warten: reporting requests and advice",
  "goal": "Report what someone asked, advised, suggested or promised with bitten, raten, vorschlagen, auffordern and versprechen plus a zu-infinitive.",
  "can": [
   "Report a request with bitten + accusative + zu-infinitive: Er bat mich, dort zu warten.",
   "Report advice with raten + dative + zu-infinitive: Der Arzt riet ihm, nicht mehr so viel zu arbeiten.",
   "Report a suggestion or promise with vorschlagen and versprechen: Tom versprach, nicht wieder zu spät zu kommen."
  ],
  "words": [
   [
    "bat",
    "asked (Präteritum of bitten)",
    "v"
   ],
   [
    "gebeten",
    "asked (participle of bitten)",
    "v"
   ],
   [
    "raten",
    "to advise",
    "v"
   ],
   [
    "riet",
    "advised (Präteritum of raten)",
    "v"
   ],
   [
    "geraten",
    "advised (participle of raten)",
    "v"
   ],
   [
    "vorschlagen",
    "to suggest",
    "v"
   ],
   [
    "auffordern",
    "to call on, to tell someone to",
    "v"
   ],
   [
    "ermahnen",
    "to urge, to admonish",
    "v"
   ],
   [
    "überreden",
    "to persuade",
    "v"
   ],
   [
    "flehte an",
    "pleaded with (Präteritum of anflehen)",
    "v"
   ],
   [
    "sich bewerben",
    "to apply (for a job)",
    "v"
   ],
   [
    "die Stelle",
    "job, position",
    "n"
   ],
   [
    "sich beteiligen",
    "to take part",
    "v"
   ],
   [
    "begleiten",
    "to accompany",
    "v"
   ],
   [
    "sich ausruhen",
    "to rest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting requests and advice: bitten, raten, vorschlagen + zu",
   "summary": "Report a request with bitten and a zu-infinitive: Er bat mich, dort zu warten. (He asked me to wait there.)",
   "body": [
    "Instead of quoting a command, German reports it with a verb of asking and a **zu**-infinitive clause, set off by a comma, with **zu** + infinitive at the end. **bitten** (bat, gebeten) takes the person in the accusative: **Er bat mich, dort zu warten, bis er wieder da sei.** (He asked me to wait there until he came back.), **Meine kleine Schwester bat mich, ihr das Skifahren beizubringen.** (My sister asked me to teach her how to ski.) A negative request puts **nicht** inside the clause: **Ich habe dich doch gebeten, nicht dorthin zu gehen.** (I asked you not to go there.)",
    "**raten** (riet, geraten) takes the person in the dative: **Der Arzt riet ihm, nicht mehr so viel zu arbeiten.** (The doctor advised him to stop working too much.), **Ich habe ihm geraten, sich auszuruhen.** (I advised him to rest.) Separable verbs split around zu: aus**zu**ruhen, auf**zu**hören: **Ich ermahnte ihn, mit dem Rauchen aufzuhören.** (I urged him to quit smoking.)",
    "Other reporting verbs with the accusative: **auffordern** (to tell or call on someone), **überreden** (to persuade), **anflehen** (to plead): **Der Entwicklungsdirektor forderte die Abteilung auf, das neue Produkt genauer zu testen.** (The development director called on the department to test the new product more precisely.), **Ich überredete ihn, sich zu beteiligen.** (I persuaded him to take part in it.), **Sie flehte ihn an, nicht zu gehen.** (She pleaded with him to not leave.)",
    "When the reporter is also the doer, no object is needed: **versprechen** and **vorschlagen** report a promise or suggestion: **Tom versprach, nicht wieder zu spät zu kommen.** (Tom promised not to be late again.), **Er versprach, niemandem davon zu erzählen.** (He promised not to tell that to anyone.) A suggestion aimed at someone else keeps a **dass**-clause with **sollen** instead: **Tom hat vorgeschlagen, daß ich das einmal versuchen solle.** (Tom suggested that I try doing that.)"
   ],
   "ex": [
    [
     "Er bat mich, dort zu warten, bis er wieder da sei.",
     "He asked me to wait there until he came back."
    ],
    [
     "Meine kleine Schwester bat mich, ihr das Skifahren beizubringen.",
     "My sister asked me to teach her how to ski."
    ],
    [
     "Der Arzt riet ihm, nicht mehr so viel zu arbeiten.",
     "The doctor advised him to stop working too much."
    ],
    [
     "Ich ermahnte ihn, mit dem Rauchen aufzuhören.",
     "I urged him to quit smoking."
    ],
    [
     "Sie flehte ihn an, nicht zu gehen.",
     "She pleaded with him to not leave."
    ],
    [
     "Tom versprach, nicht wieder zu spät zu kommen.",
     "Tom promised not to be late again."
    ]
   ],
   "drills": [
    [
     "Say in German: I advised Tom to apply for the job. (use riet)",
     [
      "Ich riet Tom, sich für die Stelle zu bewerben."
     ]
    ],
    [
     "Say in German: I advised him to rest. (Perfekt with geraten)",
     [
      "Ich habe ihm geraten, sich auszuruhen."
     ]
    ],
    [
     "Say in German: I persuaded him to take part in it.",
     [
      "Ich überredete ihn, sich zu beteiligen."
     ]
    ],
    [
     "Say in German: He asked Mary to accompany him to the party. (use bat)",
     [
      "Er bat Maria, ihn zu der Feier zu begleiten."
     ]
    ],
    [
     "Say in German: She pleaded with him not to leave.",
     [
      "Sie flehte ihn an, nicht zu gehen."
     ]
    ],
    [
     "Say in German: He promised not to tell that to anyone.",
     [
      "Er versprach, niemandem davon zu erzählen."
     ]
    ]
   ],
   "mistake": [
    "Der Arzt riet ihn, nicht so viel zu rauchen.",
    "Der Arzt riet ihm, nicht so viel zu rauchen.",
    "raten takes the dative person (ihm, mir, dir); bitten takes the accusative (ihn, mich, dich)."
   ]
  },
  "dialogue": {
   "title": "Beim Arzt gewesen",
   "lines": [
    [
     "A",
     "Was hat der Arzt gesagt?",
     "What did the doctor say?"
    ],
    [
     "B",
     "Er hat mir geraten, nicht so viel zu rauchen. Und er hat mich gebeten, nächste Woche wiederzukommen.",
     "He advised me not to smoke so much. And he asked me to come back next week."
    ],
    [
     "A",
     "Ich ermahnte dich schon oft, mit dem Rauchen aufzuhören.",
     "I have often urged you to quit smoking."
    ],
    [
     "B",
     "Ich weiß. Tom hat vorgeschlagen, daß ich das einmal versuchen solle.",
     "I know. Tom suggested that I try doing that."
    ],
    [
     "A",
     "Und? Hast du es ihm versprochen?",
     "And? Did you promise him?"
    ],
    [
     "B",
     "Ich habe ihm versprochen, es zu versuchen.",
     "I promised him to try."
    ],
    [
     "A",
     "Dann rate ich dir, gleich heute anzufangen.",
     "Then I advise you to start today."
    ],
    [
     "B",
     "Einverstanden. Und ich bitte dich, mir dabei zu helfen.",
     "Agreed. And I ask you to help me with it."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise B?",
     "a": [
      "not to smoke so much",
      "to smoke less"
     ]
    },
    {
     "q": "What did Tom suggest?",
     "a": [
      "that B try quitting",
      "to try it"
     ]
    }
   ]
  },
  "text": {
   "title": "Ein guter Rat",
   "kind": "Story",
   "paras": [
    [
     "Tom wollte seine Stelle kündigen. Seine Freunde haben ihm geraten, zuerst mit dem Chef zu reden. Maria überredete ihn, sich wenigstens eine Woche Zeit zu nehmen.",
     "Tom wanted to quit his job. His friends advised him to talk to the boss first. Maria persuaded him to take at least a week."
    ],
    [
     "Der Chef bat ihn, in sein Büro zu kommen. Er forderte Tom auf, offen zu sagen, was ihm nicht gefiel. Tom versprach, ehrlich zu sein.",
     "The boss asked him to come to his office. He called on Tom to say openly what he did not like. Tom promised to be honest."
    ],
    [
     "Am Ende schlug der Chef vor, dass Tom in eine andere Abteilung wechseln solle. Tom bat um einen Tag Zeit und sagte am nächsten Tag zu.",
     "In the end the boss suggested that Tom should move to another department. Tom asked for a day and accepted the next day."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom's friends advise?",
     "a": [
      "to talk to the boss first",
      "talk to his boss first"
     ]
    },
    {
     "q": "What did the boss suggest in the end?",
     "a": [
      "that Tom move to another department",
      "changing department"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Wir müssen Ihnen leider mitteilen: formal correspondence and complaints",
  "goal": "Write and answer formal letters and e-mails: announce bad news, apologise, complain, request action and set a deadline in the register of business correspondence.",
  "can": [
   "Open and soften bad news: Wir müssen Ihnen leider mitteilen, dass …; Ich möchte mich für die späte Antwort entschuldigen.",
   "Lodge and specify a complaint: Ich würde gerne eine Beschwerde einreichen; Dies ist die zweite Mail, die wir Ihnen bezüglich … schicken.",
   "Request action politely and set a deadline: Ich wäre Ihnen dankbar, wenn …; Ich erwarte, spätestens am Montag von Ihnen zu hören."
  ],
  "words": [
   [
    "die Beschwerde",
    "complaint",
    "n"
   ],
   [
    "einreichen",
    "to file, to submit",
    "v"
   ],
   [
    "bezüglich",
    "regarding (+ genitive)",
    "prep"
   ],
   [
    "ausgeglichen",
    "settled (of an invoice), balanced",
    "adj"
   ],
   [
    "umgehend",
    "immediately, promptly",
    "adv"
   ],
   [
    "spätestens",
    "at the latest",
    "adv"
   ],
   [
    "dankbar",
    "grateful",
    "adj"
   ],
   [
    "bedauern",
    "to regret",
    "v"
   ],
   [
    "die Unannehmlichkeiten",
    "inconvenience",
    "n"
   ],
   [
    "bereiten",
    "to cause (trouble)",
    "v"
   ],
   [
    "die Bewerbung",
    "application",
    "n"
   ],
   [
    "umtauschen",
    "to exchange (goods)",
    "v"
   ],
   [
    "im Voraus",
    "in advance",
    "phrase"
   ],
   [
    "Mit freundlichen Grüßen",
    "Yours sincerely",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Formal correspondence: leider mitteilen, Beschwerde, dankbar wenn",
   "summary": "Soften bad news with leider inside a mitteilen clause: Wir müssen Ihnen leider mitteilen, dass Ihre Bewerbung abgelehnt wurde. (We regret to inform you that your application has been refused.)",
   "body": [
    "Business German addresses the reader as **Sie / Ihnen / Ihr** throughout and prefers fixed frames. Bad news is announced with **mitteilen** (dative person) softened by **leider**, followed by a **dass**-clause, often in the passive: **Wir müssen Ihnen leider mitteilen, dass Ihre Bewerbung abgelehnt wurde.** (We regret to inform you that your application has been refused.) Something still to be told is announced as **etwas Wichtiges mitteilen**: **Sie sind vermutlich nicht in der Stimmung, das jetzt zu erfahren, aber ich muss Ihnen etwas Wichtiges mitteilen.**",
    "Apologies use **sich entschuldigen für** + noun rather than a verb clause, and regret is expressed with **bedauern** or **es tut … leid, dass**: **Ich möchte mich für die späte Antwort entschuldigen.** (I'm sorry for the late response.), **Es tut Maria leid, daß sie Ihnen Unannehmlichkeiten bereitet hat.** (Mary is sorry she caused you trouble.) The noun phrase **Unannehmlichkeiten bereiten** is the standard collocation for causing inconvenience.",
    "A complaint is filed as a noun: **eine Beschwerde einreichen**: **Ich würde gerne eine Beschwerde einreichen.** (I'd like to file a complaint.), **Er reichte eine Beschwerde ein.** (He filed a complaint.) Refer to the matter with **bezüglich** + genitive and identify documents by number: **Dies ist die zweite Mail, die wir Ihnen bezüglich der noch nicht ausgeglichenen Rechnung Nr. 1111 schicken.** (This is the second mail we send you referring to the invoice No. 1111 which has not been settled.) In a shop the same request is softer: **Die Hose passt mir leider nicht. Kann ich die bitte umtauschen?**",
    "Requests are wrapped in Konjunktiv II and a condition: **Ich wäre Ihnen dankbar, wenn Sie das täten.** (I'd be grateful if you did that.) Deadlines use **erwarten** + zu-infinitive with **spätestens**: **Ich erwarte, spätestens am Montag von Ihnen zu hören.** (I'll expect to hear from you by Monday.) Speed is asked for with **umgehend** or **so bald wie möglich**: **Maria beantwortet Post normalerweise umgehend.** (Maria usually answers mail immediately.), **Können Sie mir meine Rechnung so bald wie möglich ausstellen?** Advance notice: **Sie wären gut beraten, ihm das im Voraus mitzuteilen.** (You would do well to tell it to him in advance.)"
   ],
   "ex": [
    [
     "Wir müssen Ihnen leider mitteilen, dass Ihre Bewerbung abgelehnt wurde.",
     "We regret to inform you that your application has been refused."
    ],
    [
     "Ich möchte mich für die späte Antwort entschuldigen.",
     "I'm sorry for the late response."
    ],
    [
     "Ich würde gerne eine Beschwerde einreichen.",
     "I'd like to file a complaint."
    ],
    [
     "Dies ist die zweite Mail, die wir Ihnen bezüglich der noch nicht ausgeglichenen Rechnung Nr. 1111 schicken.",
     "This is the second mail we send you referring to the invoice No. 1111 which has not been settled."
    ],
    [
     "Ich wäre Ihnen dankbar, wenn Sie das täten.",
     "I'd be grateful if you did that."
    ],
    [
     "Ich erwarte, spätestens am Montag von Ihnen zu hören.",
     "I'll expect to hear from you by Monday."
    ]
   ],
   "drills": [
    [
     "Write in formal German: We regret to inform you that your application has been refused.",
     [
      "Wir müssen Ihnen leider mitteilen, dass Ihre Bewerbung abgelehnt wurde."
     ]
    ],
    [
     "Write in formal German: I'm sorry for the late response. (use sich entschuldigen)",
     [
      "Ich möchte mich für die späte Antwort entschuldigen."
     ]
    ],
    [
     "Say in German: I'd like to file a complaint.",
     [
      "Ich würde gerne eine Beschwerde einreichen."
     ]
    ],
    [
     "Write in formal German: I'd be grateful if you did that.",
     [
      "Ich wäre Ihnen dankbar, wenn Sie das täten."
     ]
    ],
    [
     "Write in formal German: I'll expect to hear from you by Monday.",
     [
      "Ich erwarte, spätestens am Montag von Ihnen zu hören."
     ]
    ],
    [
     "Write in formal German: Mary is sorry she caused you trouble.",
     [
      "Es tut Maria leid, daß sie Ihnen Unannehmlichkeiten bereitet hat."
     ]
    ]
   ],
   "mistake": [
    "Ich wäre dir dankbar, wenn Sie das täten.",
    "Ich wäre Ihnen dankbar, wenn Sie das täten.",
    "A formal letter keeps Sie and Ihnen throughout; mixing dir with Sie breaks the register."
   ]
  },
  "dialogue": {
   "title": "Beim Kundendienst",
   "lines": [
    [
     "A",
     "Guten Tag! Kann ich Ihnen helfen?",
     "Good day! Can I help you?"
    ],
    [
     "B",
     "Guten Tag. Ich würde gerne eine Beschwerde einreichen.",
     "Good day. I'd like to file a complaint."
    ],
    [
     "A",
     "Was ist das Problem?",
     "What is the problem?"
    ],
    [
     "B",
     "Ich habe am Montag eine Hose bestellt. Die Hose passt mir leider nicht. Kann ich die bitte umtauschen?",
     "I ordered a pair of trousers on Monday. Unfortunately they don't fit me. Could I please exchange them?"
    ],
    [
     "A",
     "Natürlich. Es tut mir leid, dass wir Ihnen Unannehmlichkeiten bereitet haben.",
     "Of course. I'm sorry that we have caused you inconvenience."
    ],
    [
     "B",
     "Danke. Ich wäre Ihnen dankbar, wenn Sie das umgehend täten.",
     "Thank you. I'd be grateful if you did that promptly."
    ],
    [
     "A",
     "Wir schicken Ihnen heute noch eine neue Hose.",
     "We'll send you a new pair today."
    ],
    [
     "B",
     "Vielen Dank. Ich erwarte, spätestens am Montag von Ihnen zu hören.",
     "Thank you very much. I'll expect to hear from you by Monday."
    ]
   ],
   "qs": [
    {
     "q": "What does the customer want to do with the trousers?",
     "a": [
      "exchange them",
      "exchange"
     ]
    },
    {
     "q": "By when does the customer expect to hear back?",
     "a": [
      "Monday",
      "by Monday at the latest"
     ]
    }
   ]
  },
  "text": {
   "title": "Zweite Mahnung",
   "kind": "Letter",
   "paras": [
    [
     "Guten Tag, Herr Schmidt. Dies ist die zweite Mail, die wir Ihnen bezüglich der noch nicht ausgeglichenen Rechnung Nr. 1111 schicken. Wir haben bisher keine Antwort von Ihnen erhalten.",
     "Good day, Mr Schmidt. This is the second mail we are sending you regarding invoice No. 1111, which has not yet been settled. We have received no reply from you so far."
    ],
    [
     "Wir bedauern, Ihnen mitteilen zu müssen, dass wir weitere Lieferungen erst dann ausführen können, wenn die Rechnung bezahlt ist. Wir wären Ihnen dankbar, wenn Sie den Betrag umgehend bezahlen würden. Sollten Sie die Rechnung bereits bezahlt haben, bitten wir Sie, diese Mail zu ignorieren.",
     "We regret to have to inform you that we can carry out further deliveries only once the invoice is paid. We would be grateful if you paid the amount promptly. If you have already paid the invoice, please ignore this mail."
    ],
    [
     "Wir erwarten, spätestens am Montag von Ihnen zu hören. Für Fragen stehen wir Ihnen gerne zur Verfügung. Mit freundlichen Grüßen, Tom Müller",
     "We expect to hear from you by Monday at the latest. We are happy to answer any questions. Yours sincerely, Tom Müller"
    ]
   ],
   "qs": [
    {
     "q": "Which invoice is the letter about?",
     "a": [
      "No. 1111",
      "invoice number 1111"
     ]
    },
    {
     "q": "What happens to further deliveries?",
     "a": [
      "only after payment",
      "they are made only once the invoice is paid"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal complaint e-mail (100–130 words) to a company about a late or damaged delivery: say what you ordered and when, what went wrong, what you expect them to do, and by when. Use the register of business correspondence (Sie, Ihnen) throughout.",
   "sub": "Opens with a formal address and refers to the order with bezüglich; names the defect; one Konjunktiv II request (Ich wäre Ihnen dankbar, wenn …); a deadline with spätestens; closes with Mit freundlichen Grüßen.",
   "use": [
    "einreichen",
    "bezüglich",
    "spätestens"
   ],
   "model": [
    "Sehr geehrte Damen und Herren, ich schreibe Ihnen bezüglich meiner Bestellung vom 2. Mai. Ich hatte bei Ihnen einen Schreibtisch und zwei Stühle bestellt, die innerhalb einer Woche geliefert werden sollten. Die Ware ist jedoch erst gestern angekommen, und der Tisch ist stark beschädigt. Außerdem fehlt einer der beiden Stühle. Daher möchte ich hiermit eine Beschwerde einreichen. Ich wäre Ihnen dankbar, wenn Sie mir umgehend einen neuen Tisch und den fehlenden Stuhl schicken und den beschädigten Tisch kostenlos abholen würden. Bitte teilen Sie mir bis spätestens Freitag mit, wann ich mit der Lieferung rechnen kann. Sollte dies nicht möglich sein, erwarte ich, dass Sie mir den vollen Preis erstatten. Fotos des Schadens finden Sie im Anhang. Mit freundlichen Grüßen, Tom Müller",
    "Keeps Sie and Ihnen throughout, refers to the order with bezüglich + genitive, files the complaint as a noun, requests with Konjunktiv II and sets a spätestens deadline."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dadurch, stattdessen, hingegen: cohesion across sentences",
  "goal": "Tie sentences and paragraphs together with reference words (dadurch, davon, dessen, dasselbe), substitution (Erstere, Letztere) and contrast or addition markers (stattdessen, hingegen, ebenso).",
  "can": [
   "Refer back to a whole previous statement with da-compounds: Dadurch wurde das Problem nur noch komplizierter.",
   "Substitute for named items with Erstere / Letztere, dasselbe and dessen: Joan und Jane sind Schwestern. Erstere ist Pianistin.",
   "Signal replacement, contrast and parallel with stattdessen, hingegen and ebenso wie: Das Kino war geschlossen. Stattdessen gingen wir ins Theater."
  ],
  "words": [
   [
    "dadurch",
    "through that, as a result",
    "adv"
   ],
   [
    "davon",
    "of them, of that",
    "adv"
   ],
   [
    "wodurch",
    "whereby, as a result of which",
    "conj"
   ],
   [
    "stattdessen",
    "instead",
    "adv"
   ],
   [
    "hingegen",
    "on the other hand, by contrast",
    "adv"
   ],
   [
    "ebenso wie",
    "just as, as well as",
    "phrase"
   ],
   [
    "dasselbe",
    "the same (thing)",
    "pron"
   ],
   [
    "Erstere",
    "the former",
    "pron"
   ],
   [
    "Letztere",
    "the latter",
    "pron"
   ],
   [
    "dessen",
    "whose, of which (masculine or neuter)",
    "pron"
   ],
   [
    "deren",
    "whose (feminine or plural)",
    "pron"
   ],
   [
    "diesbezüglich",
    "in this regard",
    "adv"
   ],
   [
    "ansonsten",
    "otherwise, apart from that",
    "adv"
   ],
   [
    "umgekehrt",
    "the other way round, vice versa",
    "adv"
   ],
   [
    "ebenfalls",
    "likewise, also",
    "adv"
   ],
   [
    "kompliziert",
    "complicated",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cohesion: dadurch, dasselbe, Erstere, stattdessen, hingegen",
   "summary": "Point back at the previous sentence with a da-word: Dadurch wurde das Problem nur noch komplizierter. (That made the problem all the more complicated.)",
   "body": [
    "Reference back. A **da(r)**-compound stands for a whole previous statement, so the new sentence need not repeat it: **Dadurch wurde das Problem nur noch komplizierter.** (That made the problem all the more complicated.) Inside one sentence the relative form **wodurch** does the same job: **Wir gerieten in einen Stau, wodurch wir uns um zwanzig Minuten verspäteten.** (We got stuck in a traffic jam, which made us twenty minutes late.) **davon** picks out part of a set just mentioned: **Der Saturn hat mindestens 53 Monde. Einige davon umkreisen den Planeten innerhalb der Ringe, wodurch Lücken in denselben entstehen.**",
    "Substitution. Rather than repeat a noun, use **dasselbe** (the same thing) or **das Gleiche**: **Mama sagte dasselbe.** (Mum said the same thing.), **Das gleiche hast du letztesmal auch gesagt.** (That's the same thing you said last time.) Two items just named are picked up by **Erstere / Letztere** (the former / the latter), which take adjective endings: **Joan und Jane sind Schwestern. Erstere ist Pianistin.** (The former is a pianist.) The genitive relatives **dessen / deren** link a noun to its owner: **Tom hat einen Freund, dessen Vater Astronaut ist.**, **Er arbeitet für eine große Zeitung, deren Auflage sehr hoch ist.**",
    "Replacement and contrast. **stattdessen** opens the sentence that gives the alternative: **Das Kino war geschlossen. Stattdessen gingen wir ins Theater.** (The cinema was closed. Instead, we went to the theatre.) **hingegen** sets a second party against the first and sits after the subject: **Manche Leute hoffen, durch das Studium der Künstlichen Intelligenz reich zu werden. Ich hingegen werde reich dank der natürlichen Dummheit.** **umgekehrt** reverses the relation: **Männlichen Patienten ist es manchmal unangenehm, von weiblichen Ärzten untersucht zu werden, und umgekehrt.**",
    "Parallel and addition. **ebenso wie** and **ebenfalls** add a second item that behaves like the first: **Meiner Mutter gefallen Tulpen sehr – ebenso wie meiner Schwester.** (My mother likes tulips very much and so does my sister.), **Du solltest Tom ebenfalls einladen.** (You should invite Tom, too.) **ansonsten** closes off a topic: **Ansonsten habe ich heute noch nichts vor.** (I don't have anything else planned for today.) **diesbezüglich** refers back formally: **Tom hat diesbezüglich seine Meinung geändert.** Every one of these words saves a repetition; that is what makes a paragraph read as one text."
   ],
   "ex": [
    [
     "Dadurch wurde das Problem nur noch komplizierter.",
     "That made the problem all the more complicated."
    ],
    [
     "Wir gerieten in einen Stau, wodurch wir uns um zwanzig Minuten verspäteten.",
     "We got stuck in a traffic jam, which made us twenty minutes late."
    ],
    [
     "Joan und Jane sind Schwestern. Erstere ist Pianistin.",
     "Joan and Jane are sisters. The former is a pianist."
    ],
    [
     "Das Kino war geschlossen. Stattdessen gingen wir ins Theater.",
     "The cinema was closed. Instead, we went to the theatre."
    ],
    [
     "Meiner Mutter gefallen Tulpen sehr – ebenso wie meiner Schwester.",
     "My mother likes tulips very much and so does my sister."
    ],
    [
     "Tom hat diesbezüglich seine Meinung geändert.",
     "Tom has changed his mind about that."
    ]
   ],
   "drills": [
    [
     "Say in German: Mum said the same thing. (use dasselbe)",
     [
      "Mama sagte dasselbe."
     ]
    ],
    [
     "Say in German: That made the problem all the more complicated. (start with dadurch)",
     [
      "Dadurch wurde das Problem nur noch komplizierter."
     ]
    ],
    [
     "Say in German: The cinema was closed. Instead, we went to the theatre.",
     [
      "Das Kino war geschlossen. Stattdessen gingen wir ins Theater."
     ]
    ],
    [
     "Say in German: You should invite Tom, too. (use ebenfalls)",
     [
      "Du solltest Tom ebenfalls einladen."
     ]
    ],
    [
     "Say in German: Tom has a friend whose father is an astronaut.",
     [
      "Tom hat einen Freund, dessen Vater Astronaut ist."
     ]
    ],
    [
     "Say in German: I don't have anything else planned for today. (use ansonsten)",
     [
      "Ansonsten habe ich heute noch nichts vor."
     ]
    ]
   ],
   "mistake": [
    "Tom hat einen Freund, deren Vater Astronaut ist.",
    "Tom hat einen Freund, dessen Vater Astronaut ist.",
    "dessen refers to a masculine or neuter noun (der Freund); deren is for feminine and plural nouns."
   ]
  },
  "dialogue": {
   "title": "Zwei Schwestern",
   "lines": [
    [
     "A",
     "Kennst du Joan und Jane?",
     "Do you know Joan and Jane?"
    ],
    [
     "B",
     "Joan und Jane sind Schwestern. Erstere ist Pianistin.",
     "Joan and Jane are sisters. The former is a pianist."
    ],
    [
     "A",
     "Und Letztere?",
     "And the latter?"
    ],
    [
     "B",
     "Sie arbeitet für eine große Zeitung, deren Auflage sehr hoch ist.",
     "She works for a big newspaper with a very large circulation."
    ],
    [
     "A",
     "Ich wollte gestern mit ihnen ins Kino gehen.",
     "I wanted to go to the cinema with them yesterday."
    ],
    [
     "B",
     "Und? Wie war es?",
     "And? How was it?"
    ],
    [
     "A",
     "Das Kino war geschlossen. Stattdessen gingen wir ins Theater.",
     "The cinema was closed. Instead, we went to the theatre."
    ],
    [
     "B",
     "Tom hat dasselbe erzählt. Er hingegen ist zu Hause geblieben.",
     "Tom said the same. He, on the other hand, stayed at home."
    ]
   ],
   "qs": [
    {
     "q": "What is Joan's profession?",
     "a": [
      "pianist",
      "She is a pianist"
     ]
    },
    {
     "q": "Why did they go to the theatre?",
     "a": [
      "the cinema was closed",
      "because the cinema was closed"
     ]
    }
   ]
  },
  "text": {
   "title": "Drei Planeten",
   "kind": "Article",
   "paras": [
    [
     "Der Saturn hat mindestens 53 Monde. Einige davon umkreisen den Planeten innerhalb der Ringe, wodurch Lücken in denselben entstehen.",
     "Saturn has at least 53 moons. Some of these moons orbit the planet within the rings, creating gaps in the rings."
    ],
    [
     "Die dichte Atmosphäre der Venus besteht aus Kohlendioxid und Schwefelsäure, wodurch die Hitze wie in einem Treibhaus festgehalten wird. Dadurch ist die Venus heißer als der Merkur, obwohl Letzterer näher an der Sonne liegt.",
     "Venus' dense atmosphere is composed of carbon dioxide and sulphuric acid, which acts as a greenhouse and traps the heat. As a result Venus is hotter than Mercury, although the latter lies closer to the Sun."
    ],
    [
     "Jupiter ist ein großer Gasplanet, dessen Wolken täglich neue Farben annehmen. Jupiter besteht hauptsächlich aus den Gasen Wasserstoff und Helium. Die Erde hingegen hat eine feste Oberfläche, ebenso wie der Mars.",
     "Jupiter is a large gas planet whose clouds change colours daily. Jupiter is made mostly of hydrogen and helium gases. The Earth, by contrast, has a solid surface, just like Mars."
    ]
   ],
   "qs": [
    {
     "q": "What creates the gaps in Saturn's rings?",
     "a": [
      "some of its moons",
      "moons orbiting within the rings"
     ]
    },
    {
     "q": "Which planet has a solid surface like Mars?",
     "a": [
      "Earth",
      "the Earth"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Je mehr, desto besser: complex subordination",
  "goal": "Build long sentences with proportional je … desto, manner indem, result so dass, and the conditional and temporal subordinators solange, falls, es sei denn, ehe and sobald.",
  "can": [
   "Correlate two changes with je … desto / umso: Je höher man klettert, desto tiefer ist der Fall.",
   "State means and result with indem and so dass: Tom versuchte, ein Feuer zu entfachen, indem er zwei Stöcke gegeneinander rieb.",
   "Set conditions and time limits with solange, falls, es sei denn, ehe and sobald: Wir fahren mit dem Bus, es sei denn, Tom und Maria wollen sich ein Taxi nehmen."
  ],
  "words": [
   [
    "je … desto",
    "the … the (correlative)",
    "conj"
   ],
   [
    "umso",
    "all the (more)",
    "adv"
   ],
   [
    "indem",
    "by (doing)",
    "conj"
   ],
   [
    "so dass",
    "so that (result)",
    "conj"
   ],
   [
    "solange",
    "as long as",
    "conj"
   ],
   [
    "falls",
    "in case, if",
    "conj"
   ],
   [
    "es sei denn",
    "unless",
    "phrase"
   ],
   [
    "ehe",
    "before",
    "conj"
   ],
   [
    "sobald",
    "as soon as",
    "conj"
   ],
   [
    "wenngleich",
    "even though",
    "conj"
   ],
   [
    "seitdem",
    "since (then)",
    "conj"
   ],
   [
    "entfachen",
    "to kindle, to start (a fire)",
    "v"
   ],
   [
    "rieb",
    "rubbed (Präteritum of reiben)",
    "v"
   ],
   [
    "klettern",
    "to climb",
    "v"
   ],
   [
    "bescheiden",
    "modest",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: je … desto, indem, so dass, solange, es sei denn",
   "summary": "Correlate two scales with je … desto: Je höher man klettert, desto tiefer ist der Fall. (The higher you climb, the greater the fall.)",
   "body": [
    "**je** + comparative opens a subordinate clause with the verb at the end; **desto** (or **umso**) + comparative opens the main clause, and the verb follows the comparative immediately: **Je höher man klettert, desto tiefer ist der Fall.** (The higher you climb, the greater the fall.), **Je mehr Menschen eine Ware kaufen, desto höher ist ihr Preis.** (The more people buy a certain merchandise, the higher its price.), **Je höher er gesellschaftlich aufstieg, umso bescheidener wurde er.** (The higher he rose in social rank, the more modest he became.)",
    "**indem** names the means by which something is done (English by + -ing) and sends its verb to the end: **Tom versuchte, ein Feuer zu entfachen, indem er zwei Stöcke gegeneinander rieb.** (Tom tried to start a fire by rubbing two sticks together.), **Ich fange an, indem ich eine Frage stelle.** (I'll begin by asking a question.) The result of an action is introduced by **so dass** (also written sodass): **Ich habe die Gläser eingewickelt, so dass sie nicht zerbrechen.** (I have wrapped these glasses so that they will not break.)",
    "Conditions beyond wenn: **solange** (as long as) and **falls** (in case) are verb-final: **Es macht nichts, ob die Katze schwarz oder weiß ist, solange sie Mäuse fängt.** (It doesn't matter whether the cat is black or white as long as it catches mice.), **Du wirst ihn vertreten müssen, falls er nicht kommen kann.** (You'll have to take his place in case he can't come.) **es sei denn** (unless) is different: it is followed by a comma and a full main clause with the verb second: **Wir fahren mit dem Bus, es sei denn, Tom und Maria wollen sich ein Taxi nehmen.** (We'll go by bus unless Tom and Mary want to take a taxi.)",
    "Time limits: **ehe** is a formal before, **sobald** as soon as, **seitdem** since then; all verb-final: **Wir waren Freunde, ehe wir uns ineinander verliebten.** (We were friends before we were lovers.), **Ich gebe das Geld aus, sobald ich es erhalte.** (I spend money as soon as I get it.), **Er hat am Morgen das Haus verlassen, und seitdem hat ihn niemand mehr gesehen.** Concession in elevated style uses **wenngleich**: **Man hört das auch viel in Australien, wenngleich es als Gossensprache gelten mag.** (You'll hear this a lot in Australia as well, though it may be treated as substandard.) Chaining two or three of these clauses produces the long, balanced sentences of formal German."
   ],
   "ex": [
    [
     "Je höher man klettert, desto tiefer ist der Fall.",
     "The higher you climb, the greater the fall."
    ],
    [
     "Je höher er gesellschaftlich aufstieg, umso bescheidener wurde er.",
     "The higher he rose in social rank, the more modest he became."
    ],
    [
     "Tom versuchte, ein Feuer zu entfachen, indem er zwei Stöcke gegeneinander rieb.",
     "Tom tried to start a fire by rubbing two sticks together."
    ],
    [
     "Ich habe die Gläser eingewickelt, so dass sie nicht zerbrechen.",
     "I have wrapped these glasses so that they will not break."
    ],
    [
     "Wir fahren mit dem Bus, es sei denn, Tom und Maria wollen sich ein Taxi nehmen.",
     "We'll go by bus unless Tom and Mary want to take a taxi."
    ],
    [
     "Wir waren Freunde, ehe wir uns ineinander verliebten.",
     "We were friends before we were lovers."
    ]
   ],
   "drills": [
    [
     "Say in German: The higher you climb, the greater the fall.",
     [
      "Je höher man klettert, desto tiefer ist der Fall."
     ]
    ],
    [
     "Say in German: I'll begin by asking a question. (use indem)",
     [
      "Ich fange an, indem ich eine Frage stelle."
     ]
    ],
    [
     "Say in German: You'll have to take his place in case he can't come. (use falls)",
     [
      "Du wirst ihn vertreten müssen, falls er nicht kommen kann."
     ]
    ],
    [
     "Say in German: I spend money as soon as I get it.",
     [
      "Ich gebe das Geld aus, sobald ich es erhalte."
     ]
    ],
    [
     "Say in German: While I breathe, I hope. (use solange)",
     [
      "Solange ich atme, hoffe ich."
     ]
    ],
    [
     "Say in German: Learn to walk before you run. (use ehe)",
     [
      "Lerne gehen, ehe du losrennst."
     ]
    ]
   ],
   "mistake": [
    "Je höher man klettert, desto der Fall ist tiefer.",
    "Je höher man klettert, desto tiefer ist der Fall.",
    "desto is followed directly by the comparative, then the verb: desto tiefer ist …"
   ]
  },
  "dialogue": {
   "title": "Der Ausflug",
   "lines": [
    [
     "A",
     "Fahren wir morgen mit dem Bus?",
     "Are we going by bus tomorrow?"
    ],
    [
     "B",
     "Wir fahren mit dem Bus, es sei denn, Tom und Maria wollen sich ein Taxi nehmen.",
     "We'll go by bus unless Tom and Mary want to take a taxi."
    ],
    [
     "A",
     "Und wenn es regnet?",
     "And if it rains?"
    ],
    [
     "B",
     "Es macht nichts, solange wir früh losfahren. Je früher wir losfahren, desto mehr sehen wir.",
     "It doesn't matter as long as we leave early. The earlier we leave, the more we see."
    ],
    [
     "A",
     "Ich packe die Gläser ein, so dass sie nicht zerbrechen.",
     "I'll pack the glasses so that they don't break."
    ],
    [
     "B",
     "Gut. Ich gebe dir Bescheid, sobald ich mit Tom gesprochen habe.",
     "Good. I'll let you know as soon as I have spoken to Tom."
    ],
    [
     "A",
     "Und falls Tom nicht kommen kann?",
     "And in case Tom can't come?"
    ],
    [
     "B",
     "Dann fahren wir trotzdem. Je weniger Leute, umso mehr Platz.",
     "Then we go anyway. The fewer people, the more room."
    ]
   ],
   "qs": [
    {
     "q": "How will they travel unless Tom and Mary take a taxi?",
     "a": [
      "by bus",
      "bus"
     ]
    },
    {
     "q": "When will B let A know?",
     "a": [
      "as soon as B has spoken to Tom",
      "after talking to Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Anders ausgedrückt: summarising and paraphrasing",
  "goal": "Condense and restate what has been said with anders ausgedrückt, kurz und gut, im Grunde, letzten Endes, insgesamt, im Wesentlichen and zusammenfassen.",
  "can": [
   "Restate in other words: Anders ausgedrückt hat er uns verraten; Das heißt nicht, dass …",
   "Condense to the essential point: Kurz und gut: Ich wurde gefeuert; Es ist im Grunde das Gleiche; im Wesentlichen.",
   "Draw the conclusion: Letzten Endes ist er gescheitert; Insgesamt dauerte die Parade fast eine Stunde; zusammenfassen und eine Schlussfolgerung ziehen."
  ],
  "words": [
   [
    "anders ausgedrückt",
    "in other words",
    "phrase"
   ],
   [
    "mit anderen Worten",
    "in other words",
    "phrase"
   ],
   [
    "kurz und gut",
    "in short, long story short",
    "phrase"
   ],
   [
    "kurz gesagt",
    "in brief",
    "phrase"
   ],
   [
    "im Grunde",
    "basically",
    "phrase"
   ],
   [
    "im Wesentlichen",
    "essentially",
    "phrase"
   ],
   [
    "letzten Endes",
    "in the end, ultimately",
    "phrase"
   ],
   [
    "insgesamt",
    "in total, altogether",
    "adv"
   ],
   [
    "hauptsächlich",
    "mainly",
    "adv"
   ],
   [
    "in der Hauptsache",
    "for the most part",
    "phrase"
   ],
   [
    "die Hauptsache",
    "the main thing",
    "n"
   ],
   [
    "zusammenfassen",
    "to summarise",
    "v"
   ],
   [
    "die Zusammenfassung",
    "summary, abstract",
    "n"
   ],
   [
    "die Schlussfolgerung",
    "conclusion",
    "n"
   ],
   [
    "der Inhalt",
    "content",
    "n"
   ],
   [
    "scheitern",
    "to fail",
    "v"
   ]
  ],
  "grammar": {
   "title": "Summarising and paraphrasing: anders ausgedrückt, im Grunde, letzten Endes",
   "summary": "Restate a point with anders ausgedrückt in first position: Anders ausgedrückt hat er uns verraten. (In other words, he betrayed us.)",
   "body": [
    "To paraphrase, open with **anders ausgedrückt** or **mit anderen Worten**. Used as an adverbial it takes first position and the verb follows at once: **Anders ausgedrückt hat er uns verraten.** (In other words, he betrayed us.) Set off by a comma it stands outside the clause: **Anders ausgedrückt, will er es nicht.** (In other words, he doesn't want to do it.) To correct a reading, deny the inference with **Das heißt nicht, dass …**: **Das heißt nicht, dass ich aufhören werde, es zu tun.** (That doesn't mean that I'll stop doing it.)",
    "To condense, name the essence. **Kurz und gut:** introduces the one-line version: **Kurz und gut: Ich wurde gefeuert.** (Long story short, I was fired.) **im Grunde** and **im Wesentlichen** strip away detail: **Es ist im Grunde das Gleiche.** (Basically, it is the same thing.), **Evolutionäre Psychologie ist im Wesentlichen eine Pseudowissenschaft, da sie weder gemessen noch überprüft werden kann und nicht auf experimentellen Ergebnissen beruht.** **Die Hauptsache ist, daß …** and **in der Hauptsache** mark what matters most: **Unser Erfolg war in der Hauptsache seinen Anstrengungen zu verdanken.** (My success was, for the most part, thanks to his efforts.)",
    "To draw a conclusion, use **letzten Endes** (in the end) or **insgesamt** (in total): **Letzten Endes ist er gescheitert.** (He failed after all.), **Insgesamt dauerte die Parade fast eine Stunde.** (In total, that parade lasted almost an hour.) **hauptsächlich** and **vor allem** rank the parts of a summary: **Sie leben hauptsächlich von Milch.** (They mainly live on milk.), **Benötigt wird vor allem Trinkwasser.** (Above all, drinking water is needed.)",
    "The explicit verbs: **zusammenfassen** (to summarise) and **eine Schlussfolgerung ziehen** (to draw a conclusion): **Ich möchte den Inhalt der Präsentation zusammenfassen und eine Schlussfolgerung ziehen.** (I want to summarize the content of the presentation and draw a conclusion.) The noun is **die Zusammenfassung**: **Kannst du diese Zusammenfassung ins Arabische übersetzen?** (Can you translate this abstract into Arabic?) What a text is about is **Bei … geht es um**: **Bei allen Kriegen geht es um Bodenschätze und Territorium.** (All war is over resources and territory.) A good summary names the topic with geht es um, reduces with im Grunde, and closes with letzten Endes or insgesamt."
   ],
   "ex": [
    [
     "Anders ausgedrückt hat er uns verraten.",
     "In other words, he betrayed us."
    ],
    [
     "Kurz und gut: Ich wurde gefeuert.",
     "Long story short, I was fired."
    ],
    [
     "Es ist im Grunde das Gleiche.",
     "Basically, it is the same thing."
    ],
    [
     "Letzten Endes ist er gescheitert.",
     "He failed after all."
    ],
    [
     "Insgesamt dauerte die Parade fast eine Stunde.",
     "In total, that parade lasted almost an hour."
    ],
    [
     "Ich möchte den Inhalt der Präsentation zusammenfassen und eine Schlussfolgerung ziehen.",
     "I want to summarize the content of the presentation and draw a conclusion."
    ]
   ],
   "drills": [
    [
     "Say in German: In other words, he betrayed us. (start with anders ausgedrückt, no comma)",
     [
      "Anders ausgedrückt hat er uns verraten."
     ]
    ],
    [
     "Say in German: Long story short, I was fired. (use kurz und gut)",
     [
      "Kurz und gut: Ich wurde gefeuert."
     ]
    ],
    [
     "Say in German: Basically, you're absolutely right. (use im Grunde)",
     [
      "Im Grunde hast du völlig recht."
     ]
    ],
    [
     "Say in German: He failed after all. (use letzten Endes)",
     [
      "Letzten Endes ist er gescheitert."
     ]
    ],
    [
     "Say in German: They mainly live on milk.",
     [
      "Sie leben hauptsächlich von Milch."
     ]
    ],
    [
     "Say in German: All war is over resources and territory. (use geht es um)",
     [
      "Bei allen Kriegen geht es um Bodenschätze und Territorium."
     ]
    ]
   ],
   "mistake": [
    "Anders ausgedrückt er hat uns verraten.",
    "Anders ausgedrückt hat er uns verraten.",
    "Without a comma, anders ausgedrückt fills first position, so the verb must come second."
   ]
  },
  "dialogue": {
   "title": "Nach dem Vortrag",
   "lines": [
    [
     "A",
     "Kannst du den Vortrag für mich zusammenfassen?",
     "Can you summarise the talk for me?"
    ],
    [
     "B",
     "Kurz und gut: Es ging um Geld.",
     "In short: it was about money."
    ],
    [
     "A",
     "Mit anderen Worten, die Firma hat kein Geld mehr?",
     "In other words, the company has no money left?"
    ],
    [
     "B",
     "Nein, das heißt nicht, dass die Firma kein Geld hat. Im Grunde geht es um die Preise.",
     "No, that doesn't mean the company has no money. Basically it is about prices."
    ],
    [
     "A",
     "Also steigen die Preise?",
     "So prices are rising?"
    ],
    [
     "B",
     "Hauptsächlich die Preise für Energie. Insgesamt um zehn Prozent.",
     "Mainly the prices for energy. Ten percent in total."
    ],
    [
     "A",
     "Und was ist die Schlussfolgerung?",
     "And what is the conclusion?"
    ],
    [
     "B",
     "Letzten Endes müssen wir sparen. Anders ausgedrückt: weniger Reisen.",
     "In the end we have to save. In other words: fewer trips."
    ]
   ],
   "qs": [
    {
     "q": "What was the talk about, in short?",
     "a": [
      "money",
      "It was about money and prices"
     ]
    },
    {
     "q": "What is the conclusion?",
     "a": [
      "they must save",
      "saving money, fewer trips"
     ]
    }
   ]
  },
  "text": {
   "title": "Zusammenfassung eines Berichts",
   "kind": "Article",
   "paras": [
    [
     "Der Bericht ist lang, aber sein Inhalt lässt sich leicht zusammenfassen. Bei dem Bericht geht es um den Verkehr in der Stadt. Im Wesentlichen stellt er drei Probleme fest.",
     "The report is long, but its content is easy to summarise. The report is about traffic in the city. Essentially it identifies three problems."
    ],
    [
     "Erstens gibt es zu viele Autos, zweitens zu wenige Busse und außerdem zu wenig Platz für Fahrräder. Anders ausgedrückt: Die Stadt wurde für Autos gebaut. Das heißt nicht, dass sich nichts ändern lässt.",
     "Firstly there are too many cars, secondly too few buses, and besides too little room for bicycles. In other words: the city was built for cars. That does not mean that nothing can be changed."
    ],
    [
     "Die Hauptsache ist, dass die Busse öfter fahren. Insgesamt schlägt der Bericht zwölf Maßnahmen vor. Letzten Endes kommt es aber auf das Geld an.",
     "The main thing is that the buses run more often. In total the report proposes twelve measures. In the end, though, it comes down to money."
    ]
   ],
   "qs": [
    {
     "q": "What is the report about?",
     "a": [
      "traffic in the city",
      "city traffic"
     ]
    },
    {
     "q": "What matters most, according to the summary?",
     "a": [
      "that buses run more often",
      "more frequent buses"
     ]
    }
   ]
  }
 }
]);
