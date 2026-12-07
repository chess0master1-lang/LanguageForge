import { advBlock } from './_adv.js';

// Norwegian (Bokmål) B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NB = advBlock('nb', 31, [
 {
  "level": "B1",
  "title": "Først av alt … endelig: telling a story in order",
  "goal": "Tell a past story step by step with først av alt, etter, da, etterpå and endelig.",
  "can": [
   "Open and close a sequence with først av alt and endelig",
   "Say what happened after something with etter + noun and etterpå",
   "Use da + preteritum for one past occasion and hadde + participle for what had already happened"
  ],
  "words": [
   [
    "endelig",
    "finally, at last",
    "adv"
   ],
   [
    "først av alt",
    "first of all",
    "phrase"
   ],
   [
    "etterpå",
    "afterwards",
    "adv"
   ],
   [
    "da",
    "when (one occasion in the past)",
    "conj"
   ],
   [
    "forsinkelser",
    "delays",
    "n"
   ],
   [
    "drog",
    "left, set off (past of dra)",
    "v"
   ],
   [
    "nådde",
    "reached",
    "v"
   ],
   [
    "mål",
    "goal",
    "n"
   ],
   [
    "oppdagelsesreisende",
    "explorers",
    "n"
   ],
   [
    "mottok",
    "received",
    "v"
   ],
   [
    "sannheten",
    "the truth",
    "n"
   ],
   [
    "erobret",
    "conquered",
    "v"
   ],
   [
    "reisen",
    "the trip, the journey",
    "n"
   ],
   [
    "forbedring",
    "improvement",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing a past story: først, etter, da, endelig",
   "summary": "Etter flere forsinkelser, drog flyet endelig. means After several delays, the plane finally left.",
   "body": [
    "A story in Norwegian moves forward in the preteritum, one past verb after another. The famous triad **Jeg kom, jeg så, jeg erobret** (I came, I saw, I conquered) is the shortest possible story: three past forms, **kom**, **så**, **erobret**, in the order the events happened.",
    "**Først av alt** (first of all) opens a sequence. When it stands first, the verb still has to come second, so the subject moves after it: **Først av alt vil jeg lese denne** (First of all, I will read this). The same happens after any opening time phrase: **Etter flere forsinkelser, drog flyet endelig**, where **drog** comes before **flyet**.",
    "**Etter** + a noun says what something came after: **Vi kan dra etter lunsjen** (We can go after lunch). **Etterpå** (afterwards) stands on its own without a noun: **Det sies at han skrev denne boken etterpå** (It is said that he wrote this book afterwards).",
    "**Endelig** (finally, at last) marks the end of a wait. It usually follows the verb, as in **De oppdagelsesreisende nådde endelig sitt mål** (The explorers finally reached their goal) and **Sannheten kom endelig ut ved rettssaken hans** (The truth finally came out at his trial). Put it first for emphasis and the verb again comes second: **Endelig tjente han penger** (He finally made money).",
    "**Da** introduces a clause about one occasion in the past, and **hadde** + past participle says what had already happened before that moment: **Da Atlantaskolene mottok prisen, hadde de sett en stor forbedring på resultatene for prøven** (At the time of the award, Atlanta schools had seen a large improvement on test scores). After the da-clause the main clause starts with its verb, **hadde de**."
   ],
   "ex": [
    [
     "Jeg kom, jeg så, jeg erobret.",
     "I came, I saw, I conquered."
    ],
    [
     "Først av alt vil jeg lese denne.",
     "First of all, I will read this."
    ],
    [
     "Etter flere forsinkelser, drog flyet endelig.",
     "After several delays, the plane finally left."
    ],
    [
     "De oppdagelsesreisende nådde endelig sitt mål.",
     "The explorers finally reached their goal."
    ],
    [
     "Sannheten kom endelig ut ved rettssaken hans.",
     "The truth finally came out at his trial."
    ],
    [
     "Da Atlantaskolene mottok prisen, hadde de sett en stor forbedring på resultatene for prøven.",
     "At the time of the award, Atlanta schools had seen a large improvement on test scores."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian (Bokmål): After several delays, the plane finally left.",
     [
      "Etter flere forsinkelser, drog flyet endelig.",
      "Etter flere forsinkelser drog flyet endelig."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): First of all, I will read this.",
     [
      "Først av alt vil jeg lese denne."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): We can go after lunch.",
     [
      "Vi kan dra etter lunsjen."
     ]
    ],
    [
     "Say in Norwegian (Bokmål), starting with endelig: He finally made money.",
     [
      "Endelig tjente han penger."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The explorers finally reached their goal.",
     [
      "De oppdagelsesreisende nådde endelig sitt mål."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The truth finally came out at his trial.",
     [
      "Sannheten kom endelig ut ved rettssaken hans."
     ]
    ]
   ],
   "mistake": [
    "Etter flere forsinkelser, flyet drog endelig.",
    "Etter flere forsinkelser, drog flyet endelig.",
    "When a time phrase opens the sentence, the verb must still come second, so drog goes before the subject flyet."
   ]
  },
  "dialogue": {
   "title": "Hvordan var reisen?",
   "lines": [
    [
     "A",
     "Hvordan var reisen?",
     "How was the trip?"
    ],
    [
     "B",
     "Lang! Etter flere forsinkelser, drog flyet endelig.",
     "Long! After several delays, the plane finally left."
    ],
    [
     "A",
     "Hva gjorde du etterpå?",
     "What did you do afterwards?"
    ],
    [
     "B",
     "Jeg reiste til hotellet og spiste middag.",
     "I went to the hotel and ate dinner."
    ],
    [
     "A",
     "Hadde du sett byen før?",
     "Had you seen the city before?"
    ],
    [
     "B",
     "Nei, men det har vært en drøm jeg har lenge hatt.",
     "No, but it has been a dream I have had for a long time."
    ],
    [
     "A",
     "Endelig!",
     "At last!"
    ]
   ],
   "qs": [
    {
     "q": "What happened before the plane left?",
     "a": [
      "several delays",
      "there were several delays"
     ]
    },
    {
     "q": "What did B do afterwards?",
     "a": [
      "went to the hotel and ate dinner",
      "ate dinner"
     ]
    }
   ]
  },
  "text": {
   "title": "Reisen",
   "kind": "Story",
   "paras": [
    [
     "Etter flere forsinkelser, drog flyet endelig. I løpet av reisen sin kom Iwasaki i trøbbel ved flere begivenheter.",
     "After several delays, the plane finally left. During his trip, Iwasaki ran into trouble on many occasions."
    ],
    [
     "Han ble ranet av pirater, angrepet i Tibet av en rabiat hund, rømte fra et ekteskap i Nepal og pågrepet i India. Det var nifs.",
     "He was robbed by pirates, attacked in Tibet by a rabid dog, escaped marriage in Nepal and was arrested in India. It was spooky."
    ],
    [
     "Endelig kom han hjem. Det sies at han skrev denne boken etterpå.",
     "Finally he came home. It is said that he wrote this book afterwards."
    ]
   ],
   "qs": [
    {
     "q": "Where was Iwasaki arrested?",
     "a": [
      "in India",
      "India"
     ]
    },
    {
     "q": "What attacked him in Tibet?",
     "a": [
      "a rabid dog",
      "a dog"
     ]
    },
    {
     "q": "What did he do afterwards, according to what is said?",
     "a": [
      "he wrote this book",
      "wrote a book"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Aldri, to ganger, ikke engang: experiences so far",
  "goal": "Talk about what you have and have not done in your life so far.",
  "can": [
   "Say how many times you have done something with har + participle + to ganger",
   "Say what you have never done with har aldri and what you have not even started with ikke engang … ennå",
   "Contradict with tvert imot"
  ],
  "words": [
   [
    "aldri",
    "never",
    "adv"
   ],
   [
    "ganger",
    "times (occasions)",
    "n"
   ],
   [
    "klatret",
    "climbed",
    "v"
   ],
   [
    "ufo",
    "UFO",
    "n"
   ],
   [
    "selv",
    "myself, yourself (for emphasis)",
    "adv"
   ],
   [
    "ikke engang",
    "not even",
    "phrase"
   ],
   [
    "ennå",
    "yet",
    "adv"
   ],
   [
    "tvert imot",
    "on the contrary",
    "phrase"
   ],
   [
    "skiftet",
    "changed (swapped)",
    "v"
   ],
   [
    "skjedd",
    "happened",
    "v"
   ],
   [
    "spilt",
    "played",
    "v"
   ],
   [
    "drøm",
    "dream",
    "n"
   ],
   [
    "lenge",
    "for a long time",
    "adv"
   ],
   [
    "igjen",
    "again",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Experiences so far: aldri, to ganger, ikke engang … ennå",
   "summary": "Jeg har klatret Mt. Fuji to ganger. means I've climbed Mt. Fuji twice.",
   "body": [
    "To talk about experiences in your life up to now, without saying when, use the perfektum, **har** + past participle. Add a number + **ganger** to say how often: **Jeg har klatret Mt. Fuji to ganger** (I've climbed Mt. Fuji twice).",
    "**Aldri** (never) goes between **har** and the participle: **Jeg har aldri spilt golf, men jeg skal prøve** (I've never played golf, but I will try). For emphasis you can open with **Selv** (myself); the verb then comes second, before the subject: **Selv har jeg aldri sett en ufo** (I myself have never seen a UFO).",
    "**Ikke engang** means not even, and **ennå** at the end means yet: **Jeg har ikke engang begynt ennå** (I have not even started yet). In the attested exchange this answer begins with **Tvert imot** (on the contrary), which rejects what the other person assumed.",
    "The perfektum also reports a result that matters now: **Jeg har skiftet jobb** (I've changed my job), **Tom har sett nok** (Tom has seen enough). Add **før** to say it has happened on an earlier occasion: **Det har skjedd før** (It happened before).",
    "**Lenge** (for a long time) can stand between **har** and the participle as well: **Å besøke landet ditt har vært en drøm jeg har lenge hatt** (Visiting your country has been a dream I have had for a long time)."
   ],
   "ex": [
    [
     "Jeg har klatret Mt. Fuji to ganger.",
     "I've climbed Mt. Fuji twice."
    ],
    [
     "Selv har jeg aldri sett en ufo.",
     "I myself have never seen a UFO."
    ],
    [
     "Jeg har aldri spilt golf, men jeg skal prøve.",
     "I've never played golf, but I will try."
    ],
    [
     "Jeg har skiftet jobb.",
     "I've changed my job."
    ],
    [
     "Det har skjedd før.",
     "It happened before."
    ],
    [
     "Å besøke landet ditt har vært en drøm jeg har lenge hatt.",
     "Visiting your country has been a dream I have had for a long time."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian (Bokmål): I've climbed Mt. Fuji twice.",
     [
      "Jeg har klatret Mt. Fuji to ganger."
     ]
    ],
    [
     "Say in Norwegian (Bokmål), starting with selv: I myself have never seen a UFO.",
     [
      "Selv har jeg aldri sett en ufo."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I've changed my job.",
     [
      "Jeg har skiftet jobb."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): It has happened before.",
     [
      "Det har skjedd før."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): Tom has seen enough.",
     [
      "Tom har sett nok."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I've never played golf, but I will try.",
     [
      "Jeg har aldri spilt golf, men jeg skal prøve."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Har du spilt golf?",
   "lines": [
    [
     "A",
     "Jeg har skiftet jobb.",
     "I've changed my job."
    ],
    [
     "B",
     "Igjen? Det har skjedd før.",
     "Again? It's happened before."
    ],
    [
     "A",
     "Ja, men nå er jeg i Japan. Jeg har klatret Mt. Fuji to ganger.",
     "Yes, but now I'm in Japan. I've climbed Mt. Fuji twice."
    ],
    [
     "B",
     "Fantastisk! Selv har jeg aldri klatret et fjell.",
     "Amazing! I myself have never climbed a mountain."
    ],
    [
     "A",
     "Har du spilt golf?",
     "Have you played golf?"
    ],
    [
     "B",
     "Jeg har aldri spilt golf, men jeg skal prøve.",
     "I've never played golf, but I will try."
    ],
    [
     "A",
     "Er du klar?",
     "Are you ready?"
    ],
    [
     "B",
     "Tvert imot; jeg har ikke engang begynt ennå.",
     "On the contrary, I have not even started yet."
    ]
   ],
   "qs": [
    {
     "q": "How many times has A climbed Mt. Fuji?",
     "a": [
      "twice",
      "two times"
     ]
    },
    {
     "q": "Has B ever played golf?",
     "a": [
      "no",
      "never"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Etter planen: plans, decisions and postponing",
  "goal": "Describe fixed plans, decisions and postponements.",
  "can": [
   "Use the present tense with neste + time for a fixed plan",
   "Say what someone has decided with bestemt seg for å",
   "Postpone with utsette … til and say what is scheduled with etter planen"
  ],
  "words": [
   [
    "bestemt seg for",
    "decided to",
    "phrase"
   ],
   [
    "utsette",
    "to postpone",
    "v"
   ],
   [
    "utsetter",
    "postpone, am postponing",
    "v"
   ],
   [
    "møtet",
    "the meeting",
    "n"
   ],
   [
    "turen",
    "the trip",
    "n"
   ],
   [
    "neste",
    "next",
    "adj"
   ],
   [
    "presis",
    "on time",
    "adv"
   ],
   [
    "etter planen",
    "according to plan, scheduled",
    "phrase"
   ],
   [
    "planen",
    "the plan",
    "n"
   ],
   [
    "varmere",
    "warmer",
    "adj"
   ],
   [
    "gå i oppfyllelse",
    "come true",
    "phrase"
   ],
   [
    "i nær framtid",
    "in the near future",
    "phrase"
   ],
   [
    "ønsket",
    "the wish",
    "n"
   ]
  ],
  "grammar": {
   "title": "Plans and decisions: bestemme seg for å, utsette, etter planen",
   "summary": "Jeg reiser til Chicago neste lørdag morgen. means I'm leaving for Chicago next Saturday morning.",
   "body": [
    "A fixed, arranged plan can be told in the present tense together with a time expression: **Jeg reiser til Chicago neste lørdag morgen** (I'm leaving for Chicago next Saturday morning). **Neste** + day gives the time.",
    "A decision is **bestemme seg for å** + infinitive, usually in the perfektum: **Tom har bestemt seg for å kjøpe en pistol** (Tom has decided to buy a gun). The little word **seg** changes with the person, just as in **Hva fikk deg til å ombestemme deg?** (What made you change your mind?), where it is **deg**.",
    "**Utsette** means to postpone. Add **til** + a clause to say until when: **Jeg utsetter turen min til Skottland til det er varmere** (I will postpone my trip to Scotland until it is warmer). With a modal it stays in the infinitive: **Vi kan ikke utsette møtet** (We can't postpone the meeting).",
    "**Etter planen** (according to plan) with **skal** says what is scheduled: **Både golf og rugby skal etter planen komme tilbake til OL** (Both golf and rugby are set to return to the Olympic Games). **Skal prøve å** + infinitive says what someone intends to try: **Tom skal prøve å være der presis** (Tom will try to be there on time).",
    "For hopes about the future, **gå i oppfyllelse** means come true: **Ønsket ditt vil gå i oppfyllelse i nær framtid** (Your wish will come true in the near future)."
   ],
   "ex": [
    [
     "Jeg reiser til Chicago neste lørdag morgen.",
     "I'm leaving for Chicago next Saturday morning."
    ],
    [
     "Tom har bestemt seg for å kjøpe en pistol.",
     "Tom has decided to buy a gun."
    ],
    [
     "Jeg utsetter turen min til Skottland til det er varmere.",
     "I will postpone my trip to Scotland until it is warmer."
    ],
    [
     "Vi kan ikke utsette møtet.",
     "We can't postpone the meeting."
    ],
    [
     "Tom skal prøve å være der presis.",
     "Tom will try to be there on time."
    ],
    [
     "Både golf og rugby skal etter planen komme tilbake til OL.",
     "Both golf and rugby are set to return to the Olympic Games."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian (Bokmål): I'm leaving for Chicago next Saturday morning.",
     [
      "Jeg reiser til Chicago neste lørdag morgen."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): We can't postpone the meeting.",
     [
      "Vi kan ikke utsette møtet."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): Tom will try to be there on time.",
     [
      "Tom skal prøve å være der presis."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I will postpone my trip to Scotland until it is warmer.",
     [
      "Jeg utsetter turen min til Skottland til det er varmere."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): Your wish will come true in the near future.",
     [
      "Ønsket ditt vil gå i oppfyllelse i nær framtid."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): Both golf and rugby are set to return to the Olympic Games.",
     [
      "Både golf og rugby skal etter planen komme tilbake til OL."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hva er planen?",
   "lines": [
    [
     "A",
     "Hva er planen?",
     "What's the plan?"
    ],
    [
     "B",
     "Jeg reiser til Chicago neste lørdag morgen.",
     "I'm leaving for Chicago next Saturday morning."
    ],
    [
     "A",
     "Og møtet på fredag?",
     "And the meeting on Friday?"
    ],
    [
     "B",
     "Vi kan ikke utsette møtet. Jeg skal prøve å være der presis.",
     "We can't postpone the meeting. I will try to be there on time."
    ],
    [
     "A",
     "Og turen din til Skottland?",
     "And your trip to Scotland?"
    ],
    [
     "B",
     "Jeg utsetter turen min til Skottland til det er varmere.",
     "I will postpone my trip to Scotland until it is warmer."
    ],
    [
     "A",
     "God tur!",
     "Have a good trip!"
    ]
   ],
   "qs": [
    {
     "q": "When is B leaving for Chicago?",
     "a": [
      "next Saturday morning",
      "on Saturday morning"
     ]
    },
    {
     "q": "Until when is the Scotland trip postponed?",
     "a": [
      "until it is warmer",
      "until it's warmer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (50–80 words) to a friend about your plans for the coming weeks: one trip you have decided on, one thing you cannot postpone, and one thing you are postponing and why.",
   "sub": "A good answer uses the present tense with neste for a fixed plan, bestemt meg for å for a decision, utsette for a postponement, and gives a reason or a time with til.",
   "use": [
    "utsette",
    "neste",
    "presis"
   ],
   "model": [
    "Hei, Anna! Jeg reiser til Chicago neste lørdag morgen. Jeg har bestemt meg for å besøke en slektning der, og jeg blir der i en uke. Vi kan ikke utsette møtet på fredag, så jeg skal prøve å være der presis. Turen min til Skottland utsetter jeg til det er varmere, for jeg liker ikke å reise når det er kaldt. Har du lyst til å bli med da?",
    "The model gives a fixed plan, a decision, an obligation and a postponement with its condition, each with the unit's form."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Jeg tror, faktisk, heller: opinions with reasons",
  "goal": "Give and defend an opinion, say who is right or wrong, and state a preference with a reason.",
  "can": [
   "Give an opinion with jeg tror and jeg tenker, with or without at",
   "Say someone har rett or har feil and judge with faktisk",
   "State a preference with heller … enn å and a reason with fordi"
  ],
  "words": [
   [
    "faktisk",
    "actually",
    "adv"
   ],
   [
    "ganske",
    "quite, pretty",
    "adv"
   ],
   [
    "unnskyldning",
    "excuse",
    "n"
   ],
   [
    "heller",
    "rather",
    "adv"
   ],
   [
    "sant",
    "true",
    "adj"
   ],
   [
    "fant på",
    "made up",
    "phrase"
   ],
   [
    "idéen",
    "the idea",
    "n"
   ],
   [
    "tenker",
    "think(s)",
    "v"
   ],
   [
    "har rett",
    "is right",
    "phrase"
   ],
   [
    "innrømme",
    "to admit",
    "v"
   ],
   [
    "feil",
    "wrong (ha feil: be wrong)",
    "n"
   ],
   [
    "ulovlig",
    "illegal",
    "adj"
   ],
   [
    "historien",
    "the story",
    "n"
   ],
   [
    "vente på",
    "wait for",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Opinions with reasons: jeg tror, faktisk, heller … enn",
   "summary": "Denne idéen er faktisk ganske god. means This idea is actually pretty good.",
   "body": [
    "**Jeg tror** + a statement gives your opinion. The word **at** (that) can be left out after verbs of thinking and saying: **Jeg tror hun er syk** (I think she is sick), **Tom sier han liker det** (Tom says he likes it). With **vet** it is often kept: **Jeg vet at det er ulovlig** (I know it's illegal).",
    "Norwegian says someone **har rett** (has right) for is right, and **har feil** for is wrong: **Jeg tenker han har rett** (I think he is right), **Hun måtte innrømme at hun hadde feil** (She had to admit that she was wrong).",
    "**Faktisk** (actually) adds weight to a judgement, and **ganske** (pretty, quite) tones it: **Denne idéen er faktisk ganske god** (This idea is actually pretty good). To reject something, negate the noun phrase: **Det er ikke en god unnskyldning** (That isn't a good excuse).",
    "A preference uses **heller … enn å**: **Jeg vil heller gå enn å vente på en buss** (I'd rather walk than wait for a bus). Note that the second infinitive, **vente**, takes **å** after **enn**.",
    "Give the reason with **fordi**; in that clause **ikke** stands before the verb: **Tom hoppet over lunsjen fordi han ikke hadde nok tid til å spise** (Tom went without lunch because he didn't have enough time to eat)."
   ],
   "ex": [
    [
     "Jeg tror hun er syk.",
     "I think she is sick."
    ],
    [
     "Jeg tenker han har rett.",
     "I think he is right."
    ],
    [
     "Hun måtte innrømme at hun hadde feil.",
     "She had to admit that she was wrong."
    ],
    [
     "Denne idéen er faktisk ganske god.",
     "This idea is actually pretty good."
    ],
    [
     "Jeg vil heller gå enn å vente på en buss.",
     "I'd rather walk than wait for a bus."
    ],
    [
     "Tom bare fant på den historien. Det er ikke sant.",
     "Tom just made up that story. It's not true."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian (Bokmål), using tror: I think she is sick.",
     [
      "Jeg tror hun er syk.",
      "Jeg tror at hun er syk."
     ]
    ],
    [
     "Say in Norwegian (Bokmål), using tenker: I think he is right.",
     [
      "Jeg tenker han har rett.",
      "Jeg tenker at han har rett."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): This idea is actually pretty good.",
     [
      "Denne idéen er faktisk ganske god."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): That isn't a good excuse.",
     [
      "Det er ikke en god unnskyldning."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I'd rather walk than wait for a bus.",
     [
      "Jeg vil heller gå enn å vente på en buss."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I know it's illegal.",
     [
      "Jeg vet at det er ulovlig."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hva synes du?",
   "lines": [
    [
     "A",
     "Hva synes du om idéen min?",
     "What do you think of my idea?"
    ],
    [
     "B",
     "Denne idéen er faktisk ganske god.",
     "This idea is actually pretty good."
    ],
    [
     "A",
     "Og Tom? Han sier han er syk.",
     "And Tom? He says he is sick."
    ],
    [
     "B",
     "Det er ikke en god unnskyldning.",
     "That isn't a good excuse."
    ],
    [
     "A",
     "Tom bare fant på den historien. Det er ikke sant.",
     "Tom just made up that story. It's not true."
    ],
    [
     "B",
     "Jeg tenker du har rett.",
     "I think you are right."
    ],
    [
     "A",
     "Skal vi ta bussen?",
     "Shall we take the bus?"
    ],
    [
     "B",
     "Jeg vil heller gå enn å vente på en buss.",
     "I'd rather walk than wait for a bus."
    ]
   ],
   "qs": [
    {
     "q": "What does B think of A's idea?",
     "a": [
      "it is actually pretty good",
      "pretty good",
      "good"
     ]
    },
    {
     "q": "What does B prefer to waiting for a bus?",
     "a": [
      "walking",
      "to walk"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "«…», la Stofan til: news style and attribution",
  "goal": "Read and write Norwegian news reports: the lead, time anchors, attributed quotations and anonymous sources.",
  "can": [
   "Place the verb before the speaker after a quotation: «…», la Stofan til; …, forteller myndighetene",
   "Attribute with har uttalt at, sa også at and en kilde som hadde kjennskap til",
   "Anchor a report in time with i dag, tidligere i dag and for tre dager siden"
  ],
  "words": [
   [
    "la til",
    "added (said further)",
    "phrase"
   ],
   [
    "myndighetene",
    "the authorities",
    "n"
   ],
   [
    "kilde",
    "source",
    "n"
   ],
   [
    "kjennskap",
    "knowledge (of something)",
    "n"
   ],
   [
    "undersøkelsen",
    "the investigation",
    "n"
   ],
   [
    "innrapportert",
    "reported (officially)",
    "v"
   ],
   [
    "presenterte",
    "presented",
    "v"
   ],
   [
    "rapporten",
    "the report",
    "n"
   ],
   [
    "tidligere i dag",
    "earlier today",
    "phrase"
   ],
   [
    "for tre dager siden",
    "three days ago",
    "phrase"
   ],
   [
    "velgerne",
    "the voters",
    "n"
   ],
   [
    "uttalt",
    "stated",
    "v"
   ],
   [
    "tjenestemenn",
    "officials",
    "n"
   ],
   [
    "så vidt vi vet",
    "as far as we know",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "News style: the lead, attribution and inversion after quotations",
   "summary": "Velgerne har talt. means The voters have spoken.",
   "body": [
    "A news report opens with who did what and when, and anchors the event precisely in time: **Den irakiske studiegruppen presenterte rapporten sin klokken 12.00 GMT i dag** (The Iraq Study Group presented its report at 12.00 GMT today). Time anchors such as **for tre dager siden** often close the sentence: **Alle pumper og alarmsystemer slo feil, og store mengder vann flommet inn i Oslofjordtunnelen for tre dager siden**.",
    "When the quotation comes first, it occupies the first place of the clause, so the verb comes second and the speaker after it: **«Det finnes kun én planet så vidt vi vet, som viser mer dynamikk enn Titan, og navnet på den er Jorden», la Stofan til**. The same order closes a reported fact: **…, forteller myndighetene i Ohio**.",
    "When the speaker comes first, the report uses **har uttalt at** or **sa at**: **Rings direktør, Jamie Siminoff, har uttalt fra før at firmaet begynte da ringeklokken hans ikke kunne bli hørt fra verkstedet i garasjen hans**. **Også** marks a second point from the same person: **Lodin sa også at flere tjenestemenn bestemte seg for å kansellere avspranget**.",
    "An unnamed source is described by what it knows: **en kilde som hadde kjennskap til undersøkelsen** (a source with knowledge of the investigation). The full attested sentence opens with **Derimot**, setting this source against earlier reports.",
    "Facts whose doer is unimportant go into the passive: **De første sykdomstilfellene denne sesongen ble innrapportert sent i juli** (The first cases of the disease this season were reported in late July). Short verdicts in the perfektum make strong headlines: **Velgerne har talt** (The voters have spoken)."
   ],
   "ex": [
    [
     "Den irakiske studiegruppen presenterte rapporten sin klokken 12.00 GMT i dag.",
     "The Iraq Study Group presented its report at 12.00 GMT today."
    ],
    [
     "«Det finnes kun én planet så vidt vi vet, som viser mer dynamikk enn Titan, og navnet på den er Jorden», la Stofan til.",
     "As far as we know, there is only one planet that displays more dynamism than Titan, and its name is Earth, added Stofan."
    ],
    [
     "Lodin sa også at flere tjenestemenn bestemte seg for å kansellere avspranget for å redde afghanere på bekostning og sikkerhetsrisiko for et annet valg.",
     "Lodin also said officials decided to cancel the runoff in order to save Afghans the expense and security risk of another election."
    ],
    [
     "De første sykdomstilfellene denne sesongen ble innrapportert sent i juli.",
     "The first cases of the disease this season were reported in late July."
    ],
    [
     "Alle pumper og alarmsystemer slo feil, og store mengder vann flommet inn i Oslofjordtunnelen for tre dager siden.",
     "All pumps and alarm systems failed, and large amounts of water flooded into the Oslofjord Tunnel three days ago."
    ],
    [
     "Velgerne har talt.",
     "The voters have spoken."
    ]
   ],
   "drills": [
    [
     "Complete the attribution after a quotation with the past of legge til: «…», ___ Stofan til.",
     [
      "la"
     ]
    ],
    [
     "Complete the closing attribution with the word for the authorities: …, forteller ___ i Ohio.",
     [
      "myndighetene"
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The Iraq Study Group presented its report at 12.00 GMT today.",
     [
      "Den irakiske studiegruppen presenterte rapporten sin klokken 12.00 GMT i dag."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The first cases of the disease this season were reported in late July.",
     [
      "De første sykdomstilfellene denne sesongen ble innrapportert sent i juli."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The voters have spoken.",
     [
      "Velgerne har talt."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): Our guide misinformed us about the location of the hotel.",
     [
      "Guiden vår feilinformerte oss om hotellets beliggenhet."
     ]
    ]
   ],
   "mistake": [
    "«Det finnes kun én planet så vidt vi vet», Stofan la til.",
    "«Det finnes kun én planet så vidt vi vet», la Stofan til.",
    "A quotation placed first fills the first position of the clause, so the verb la must come second, before the speaker Stofan."
   ]
  },
  "dialogue": {
   "title": "I redaksjonen",
   "lines": [
    [
     "A",
     "Hva har skjedd i dag?",
     "What has happened today?"
    ],
    [
     "B",
     "Den irakiske studiegruppen presenterte rapporten sin klokken 12.00 GMT i dag.",
     "The Iraq Study Group presented its report at 12.00 GMT today."
    ],
    [
     "A",
     "Og Oslofjordtunnelen?",
     "And the Oslofjord Tunnel?"
    ],
    [
     "B",
     "Alle pumper og alarmsystemer slo feil, og store mengder vann flommet inn i Oslofjordtunnelen for tre dager siden.",
     "All pumps and alarm systems failed, and large amounts of water flooded into the Oslofjord Tunnel three days ago."
    ],
    [
     "A",
     "Hvem har bekreftet det?",
     "Who has confirmed it?"
    ],
    [
     "B",
     "Det er klart. Myndighetene har bekreftet det.",
     "It is clear. The authorities have confirmed it."
    ],
    [
     "A",
     "Og valget?",
     "And the election?"
    ],
    [
     "B",
     "Velgerne har talt.",
     "The voters have spoken."
    ]
   ],
   "qs": [
    {
     "q": "When did the water flood into the tunnel?",
     "a": [
      "three days ago",
      "3 days ago"
     ]
    },
    {
     "q": "Who has confirmed the tunnel story?",
     "a": [
      "the authorities",
      "authorities"
     ]
    }
   ]
  },
  "text": {
   "title": "Kort nytt",
   "kind": "Article",
   "paras": [
    [
     "Den tropiske stormen Danielle er den fjerde navngitte stormen av orkansesongen i Atlanterhavet 2010, og oppsto i det østlige Atlanterhavet. Stormen, som fant sted rundt 3 000 kilometer fra Miami i Florida, har maksimal vedvarende vindkast på 40 amerikanske mil i timen (64 km/t).",
     "Tropical Storm Danielle, the fourth named storm of the 2010 Atlantic hurricane season, has formed in the eastern Atlantic Ocean. The storm, located around 3,000 kilometres from Miami, Florida, has maximum sustained winds of 40 mph (64 km/h)."
    ],
    [
     "Velgerne har talt. Lodin sa også at flere tjenestemenn bestemte seg for å kansellere avspranget for å redde afghanere på bekostning og sikkerhetsrisiko for et annet valg.",
     "The voters have spoken. Lodin also said officials decided to cancel the runoff in order to save Afghans the expense and security risk of another election."
    ],
    [
     "Under førsesongtreningen på Coverciano i Italia, øvde Jarque tidligere i dag. Han overnattet på lagets hotell før den planlagte kampen mot Bolonia på søndagen.",
     "Jarque was practising during pre-season training at Coverciano in Italy earlier today. He was staying in the team hotel ahead of the match planned for Sunday against Bolonia."
    ]
   ],
   "qs": [
    {
     "q": "Where did Storm Danielle form?",
     "a": [
      "in the eastern Atlantic",
      "the eastern Atlantic Ocean"
     ]
    },
    {
     "q": "Why did officials cancel the runoff, according to Lodin?",
     "a": [
      "to save Afghans the expense and security risk of another election",
      "to save the expense and security risk"
     ]
    },
    {
     "q": "Where did Jarque spend the night?",
     "a": [
      "at the team hotel",
      "in the team's hotel"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Tiltalt for grovt drap: legal and scientific Norwegian",
  "goal": "Understand and reproduce the compressed, noun-heavy register of court reporting, legislation and scientific definition.",
  "can": [
   "Report court procedure with varetektsfengslet, tiltale og rettssak and bli tiltalt for",
   "Describe legislation in the passive with ble utarbeidet av and kunne bli endret",
   "Define a term in scientific style and use the formal eventuelle"
  ],
  "words": [
   [
    "varetektsfengslet",
    "held in custody",
    "adj"
   ],
   [
    "tiltale",
    "indictment",
    "n"
   ],
   [
    "rettssak",
    "trial",
    "n"
   ],
   [
    "tiltalt for",
    "charged with",
    "phrase"
   ],
   [
    "grovt drap",
    "aggravated murder",
    "phrase"
   ],
   [
    "øyenvitner",
    "eyewitnesses",
    "n"
   ],
   [
    "eventuelle",
    "any (that there may be)",
    "adj"
   ],
   [
    "lovforslaget",
    "the bill (draft law)",
    "n"
   ],
   [
    "utarbeidet",
    "drafted",
    "v"
   ],
   [
    "enstemmig",
    "unanimous",
    "adj"
   ],
   [
    "tilslutning",
    "consent, approval",
    "n"
   ],
   [
    "beviset",
    "the proof",
    "n"
   ],
   [
    "overlates",
    "is left (to)",
    "v"
   ],
   [
    "symptomer",
    "symptoms",
    "n"
   ]
  ],
  "grammar": {
   "title": "Specialist registers: the language of courts, laws and science",
   "summary": "Hun er varetektsfengslet. means She is in custody.",
   "body": [
    "Court reporting packs whole procedures into nouns: **Hun er varetektsfengslet og venter på tiltale og rettssak** (She is in custody pending indictment and trial). Where everyday speech would need clauses, the legal register uses **tiltale** and **rettssak** as plain nouns after **venter på**.",
    "The charge follows **bli tiltalt for** + the offence, here in the future passive with **vil bli**: **En lege som jobbet ved barnesykehuset i Pittsburgh Pennsylvania, vil bli tiltalt for grovt drap etter at moren ble funnet død i bagasjerommet på bilen onsdag, forteller myndighetene i Ohio**.",
    "Legislation is reported in the passive, with **av** naming the author: **Det opprinnelige lovforslaget ble utarbeidet av tidligere ordfører i São Paulo, Marta Suplicy**. Modal + **bli** + participle expresses what may be done to a text: **Artiklene trengte enstemmig tilslutning fra alle delstatene før de kunne bli endret**.",
    "The formal adjective **eventuelle** means any that there may be, and is typical of legal and official prose: **eventuelle øyenvitner** (any eyewitnesses), **eventuelle automatiske røde flagg** (any automatic red flags).",
    "Scientific definitions name the class and then its features with **som inkluderer**: ADD **«er et nevrologisk syndrom med den klassisk definerte triaden av symptomer som inkluderer impulsivitet, distraksjon og hyperaktivitet eller overflødig energi»**. Academic prose also likes the s-passive: **Beviset overlates til leseren** (The proof is left to the reader)."
   ],
   "ex": [
    [
     "Hun er varetektsfengslet og venter på tiltale og rettssak.",
     "She is in custody pending indictment and trial."
    ],
    [
     "En lege vil bli tiltalt for grovt drap.",
     "A doctor will be charged with aggravated murder."
    ],
    [
     "Det opprinnelige lovforslaget ble utarbeidet av tidligere ordfører i São Paulo, Marta Suplicy.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy."
    ],
    [
     "Artiklene trengte enstemmig tilslutning fra alle delstatene før de kunne bli endret.",
     "The Articles required unanimous consent from all the states before they could be amended."
    ],
    [
     "Beviset overlates til leseren.",
     "The proof is left to the reader."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian (Bokmål): She is in custody pending indictment and trial.",
     [
      "Hun er varetektsfengslet og venter på tiltale og rettssak."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): A doctor will be charged with aggravated murder.",
     [
      "En lege vil bli tiltalt for grovt drap."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The original bill was drafted by former mayor of São Paulo, Marta Suplicy.",
     [
      "Det opprinnelige lovforslaget ble utarbeidet av tidligere ordfører i São Paulo, Marta Suplicy."
     ]
    ],
    [
     "Fill the gap with the formal word for 'any (that there may be)': ___ øyenvitner kan ha blitt påvirket.",
     [
      "eventuelle"
     ]
    ],
    [
     "Say in Norwegian (Bokmål), with the s-passive: The proof is left to the reader.",
     [
      "Beviset overlates til leseren."
     ]
    ]
   ],
   "mistake": [
    "En lege vil bli tiltalt av grovt drap.",
    "En lege vil bli tiltalt for grovt drap.",
    "The offence follows for: you are tiltalt for a crime. Av in a passive names who does the action, not the charge."
   ]
  },
  "dialogue": {
   "title": "Fra rettssaken",
   "lines": [
    [
     "A",
     "Er hun varetektsfengslet?",
     "Is she in custody?"
    ],
    [
     "B",
     "Ja. Hun er varetektsfengslet og venter på tiltale og rettssak.",
     "Yes. She is in custody pending indictment and trial."
    ],
    [
     "A",
     "Og eventuelle øyenvitner?",
     "And any eyewitnesses?"
    ],
    [
     "B",
     "Eventuelle øyenvitner kan ha blitt påvirket siden bildet hennes har vært mye i offentligheten.",
     "Any eyewitnesses may have been influenced because her image has been widely published."
    ],
    [
     "A",
     "Og saken i Ohio?",
     "And the case in Ohio?"
    ],
    [
     "B",
     "En lege vil bli tiltalt for grovt drap, forteller myndighetene i Ohio.",
     "A doctor will be charged with aggravated murder, the authorities in Ohio say."
    ],
    [
     "A",
     "Hvem utarbeidet lovforslaget?",
     "Who drafted the bill?"
    ],
    [
     "B",
     "Det opprinnelige lovforslaget ble utarbeidet av tidligere ordfører i São Paulo, Marta Suplicy.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy."
    ]
   ],
   "qs": [
    {
     "q": "What is the woman in custody waiting for?",
     "a": [
      "indictment and trial",
      "the indictment and the trial"
     ]
    },
    {
     "q": "Why may eyewitnesses have been influenced?",
     "a": [
      "her image has been widely published",
      "because her picture has been in public a lot"
     ]
    },
    {
     "q": "Who drafted the bill?",
     "a": [
      "Marta Suplicy",
      "the former mayor of São Paulo"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Jo mere ost, jo flere hull: rhetoric and wordplay",
  "goal": "Recognise and use the classic rhetorical figures of Norwegian speech and humour: the triad, the mirror sentence, the rising list and the jo … jo paradox.",
  "can": [
   "Build a triad like Jeg kom, jeg så, jeg erobret and a mirror sentence like Jeg lever ikke for å spise, men jeg spiser for å leve",
   "Use jo + comparative, jo + comparative, with flere for countable and mer(e) for uncountable things",
   "End a rising list with til syvende og sist"
  ],
  "words": [
   [
    "hull",
    "holes",
    "n"
   ],
   [
    "mindre",
    "less",
    "adj"
   ],
   [
    "mere",
    "more (variant of mer)",
    "adj"
   ],
   [
    "til syvende og sist",
    "ultimately, in the end",
    "phrase"
   ],
   [
    "lage historie",
    "make history",
    "phrase"
   ],
   [
    "finne opp",
    "to invent",
    "phrase"
   ],
   [
    "på nytt",
    "anew, again",
    "phrase"
   ],
   [
    "lever",
    "live(s)",
    "v"
   ],
   [
    "hater",
    "hate(s)",
    "v"
   ],
   [
    "konsekvenser",
    "consequences",
    "n"
   ],
   [
    "underernæring",
    "malnutrition",
    "n"
   ],
   [
    "akkurat",
    "exactly",
    "adv"
   ],
   [
    "tale",
    "speech",
    "n"
   ]
  ],
  "grammar": {
   "title": "Rhetoric and wordplay: triads, mirror sentences and jo … jo",
   "summary": "Jo flere hull, jo mindre ost. means The more holes, the less cheese.",
   "body": [
    "The triad is three short parallel clauses with the same shape: **Jeg kom, jeg så, jeg erobret** (I came, I saw, I conquered). The rhythm comes from repeating **jeg** + a past verb with no **og** before the last member.",
    "The mirror sentence (chiasmus) repeats the same words in reverse order so that the second half overturns the first: **Jeg lever ikke for å spise, men jeg spiser for å leve** (I do not live to eat, but eat to live). The same move drives **Jeg hater aldri folk; jeg lar dem hate seg selv** (I never hate people; I let them hate themselves).",
    "**Jo** + comparative, **jo** + comparative means the more …, the more …: **Jo flere hull, jo mindre ost**. Countable **hull** takes **flere**, uncountable **ost** takes **mere** (a variant of **mer**) or **mindre**. With full clauses, the second clause puts its verb before the subject: **Jo mere ost det er, jo mindre ost har vi**, and likewise **jo lenger nord du går, jo kaldere blir det**. The well-known joke chains these into a paradox: **Jo mere ost, jo flere hull. Jo flere hull, jo mindre ost. Derfor: Jo mere ost det er, jo mindre ost har vi.**",
    "A rising list builds to its worst member, introduced by **til syvende og sist** (ultimately): **Dessuten har det store konsekvenser å ikke gjøre det: vekstdepresjon, underernæring og til syvende og sist død**.",
    "Speeches frame a promise by repeating a time word at both ends: **i dag skal Apple finne opp telefonen på nytt, vi kommer til å lage historie i dag** (today Apple is going to reinvent the phone, we are going to make history today)."
   ],
   "ex": [
    [
     "Jeg kom, jeg så, jeg erobret.",
     "I came, I saw, I conquered."
    ],
    [
     "Jeg lever ikke for å spise, men jeg spiser for å leve.",
     "I do not live to eat, but eat to live."
    ],
    [
     "Jeg hater aldri folk; jeg lar dem hate seg selv.",
     "I never hate people; I let them hate themselves."
    ],
    [
     "Jo mere ost, jo flere hull. Jo flere hull, jo mindre ost. Derfor: Jo mere ost det er, jo mindre ost har vi.",
     "The more cheese, the more holes. The more holes, the less cheese. Thus: the more cheese, the less cheese."
    ],
    [
     "Dessuten har det store konsekvenser å ikke gjøre det: vekstdepresjon, underernæring og til syvende og sist død.",
     "Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian (Bokmål): I do not live to eat, but eat to live.",
     [
      "Jeg lever ikke for å spise, men jeg spiser for å leve."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The more cheese, the more holes.",
     [
      "Jo mere ost, jo flere hull.",
      "Jo mer ost, jo flere hull."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): The more holes, the less cheese.",
     [
      "Jo flere hull, jo mindre ost."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I never hate people; I let them hate themselves.",
     [
      "Jeg hater aldri folk; jeg lar dem hate seg selv."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): We are going to make history today.",
     [
      "Vi kommer til å lage historie i dag."
     ]
    ],
    [
     "Say in Norwegian (Bokmål): I came, I saw, I conquered.",
     [
      "Jeg kom, jeg så, jeg erobret."
     ]
    ]
   ],
   "mistake": [
    "Jo mere ost, jo mer hull.",
    "Jo mere ost, jo flere hull.",
    "Hull are countable, so their comparative is flere; mer or mere goes with uncountable things such as ost."
   ]
  },
  "dialogue": {
   "title": "Talen",
   "lines": [
    [
     "A",
     "Hvordan begynner vi?",
     "How do we begin?"
    ],
    [
     "B",
     "Først av alt: vi kommer til å lage historie i dag.",
     "First of all: we are going to make history today."
    ],
    [
     "A",
     "Og så?",
     "And then?"
    ],
    [
     "B",
     "Jeg lever ikke for å spise, men jeg spiser for å leve.",
     "I do not live to eat, but eat to live."
    ],
    [
     "A",
     "Det virker helt på trynet.",
     "It seems absolutely ridiculous."
    ],
    [
     "B",
     "Tvert imot. Jo mere ost, jo flere hull. Jo flere hull, jo mindre ost.",
     "On the contrary. The more cheese, the more holes. The more holes, the less cheese."
    ],
    [
     "A",
     "Derfor: Jo mere ost det er, jo mindre ost har vi?",
     "Thus: the more cheese, the less cheese?"
    ],
    [
     "B",
     "Akkurat.",
     "Exactly."
    ]
   ],
   "qs": [
    {
     "q": "What does A think of the mirror sentence at first?",
     "a": [
      "it seems ridiculous",
      "ridiculous"
     ]
    },
    {
     "q": "What conclusion does the cheese joke reach?",
     "a": [
      "the more cheese, the less cheese",
      "more cheese means less cheese"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write the opening of a short speech (100–130 words) for a celebration or a debate. Use at least three rhetorical figures from this unit: a triad, a mirror sentence, a jo … jo sentence and a rising list ending in til syvende og sist.",
   "sub": "A strong answer sets the figures in a clear order, uses flere and mer(e) correctly in the jo … jo sentence, inverts the verb in the second jo-clause and ends on its strongest point.",
   "use": [
    "til syvende og sist",
    "hull",
    "lever"
   ],
   "model": [
    "Kjære venner! I dag fyller osteklubben vår ti år, og vi kommer til å lage historie i kveld. Vi kom, vi så, vi spiste. Noen tror at vi lever for å spise. Nei, vi lever ikke for å spise, vi spiser for å leve, men vi gjør det gjerne med et glass vin. Alle her vet at jo mere ost det er, jo flere hull er det, og jo flere hull det er, jo mindre ost har vi. Med vennskap er det heldigvis omvendt: Jo mer vi deler, jo mer får vi igjen. Vi har delt ost, vi har delt brød, vi har delt sorger og gleder, og til syvende og sist har vi delt livet med hverandre.",
    "The model opens with a promise, then stacks a triad, a mirror sentence and the jo … jo paradox, with the verb first after the second jo-phrase, and saves its strongest point for til syvende og sist. The cheese club is invented."
   ]
  }
 }
]);
