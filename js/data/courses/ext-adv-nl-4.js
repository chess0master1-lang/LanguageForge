import { advBlock } from './_adv.js';

// Dutch B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NL_4 = advBlock('nl', 45, [
 {
  "level": "A1",
  "title": "Het is rood, dit is te groot: describing things",
  "goal": "Describe the colour, size and condition of things and people with an adjective after zijn, and ask how big or how old something is.",
  "can": [
   "I can say what colour something is: Het is rood., Mijn kat is wit.",
   "I can say something is big, small, old, new, full or empty: Mijn glas is leeg., Dat huis is groot.",
   "I can say something is too big or too small with te, and ask Hoe oud is Tom? and Hoe groot is het?"
  ],
  "words": [
   [
    "rood",
    "red",
    "adj"
   ],
   [
    "blauw",
    "blue",
    "adj"
   ],
   [
    "groen",
    "green",
    "adj"
   ],
   [
    "geel",
    "yellow",
    "adj"
   ],
   [
    "zwart",
    "black",
    "adj"
   ],
   [
    "wit",
    "white",
    "adj"
   ],
   [
    "klein",
    "small",
    "adj"
   ],
   [
    "lang",
    "long; tall",
    "adj"
   ],
   [
    "kort",
    "short",
    "adj"
   ],
   [
    "oud",
    "old",
    "adj"
   ],
   [
    "nieuw",
    "new",
    "adj"
   ],
   [
    "zwaar",
    "heavy",
    "adj"
   ],
   [
    "leeg",
    "empty",
    "adj"
   ],
   [
    "vol",
    "full",
    "adj"
   ],
   [
    "de kleur",
    "colour",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing things: adjectives after zijn, te and hoe",
   "summary": "After zijn the adjective has no ending: Het is rood. (It's red.)",
   "body": [
    "To say what something is like, use **zijn** and put the adjective at the end: **Het is rood.** (It's red.), **Mijn glas is leeg.** (My glass is empty.), **Dat huis is groot.** (That house is big.). In this position the adjective never changes: it is the same for het, de-words and plurals, as in **Zij zijn rood.** (They're red.) and **Deze honden zijn groot.** (These dogs are big.).",
    "Colours work the same way. **Mijn kat is wit.** (My cat is white.), **Mijn paard is zwart.** (My horse is black.), **Appels zijn rood.** (Apples are red.). To ask about a colour, use **kleur**: **Wat is jouw favoriete kleur?** (What's your favourite colour?), **Vind je dit een mooie kleur?** (Do you like this colour?).",
    "**te** before the adjective means 'too': **Dit is te groot.** (This is too big.), **Mijn schoenen zijn te klein.** (My shoes are too small.), **Het is te lang.** (It's too long.). **veel te** makes it stronger: **Het is veel te groot.** (It's way too big.).",
    "To ask about size, age or height, put **hoe** in front of the adjective and then the verb: **Hoe groot is het?** (How big is it?), **Hoe oud is Tom?** (How old is Tom?), **Hoe lang bent u?** (How tall are you?). Note that **lang** means 'long' for things (**Toms haar is lang.**) and 'tall' for people (**Tom is lang.**, **Ik ben lang.**).",
    "**oud** also gives an age with a number: **Mijn zoon is tien jaar oud.** (My son is ten years old.), **Haar auto is twee jaar oud.** (Her car is two years old.)."
   ],
   "ex": [
    [
     "Het is rood.",
     "It's red."
    ],
    [
     "Dat huis is groot.",
     "That house is big."
    ],
    [
     "Mijn glas is leeg.",
     "My glass is empty."
    ],
    [
     "Dit is te groot.",
     "This is too big."
    ],
    [
     "Toms haar is lang.",
     "Tom's hair is long."
    ],
    [
     "Hoe oud is Tom?",
     "How old is Tom?"
    ]
   ],
   "drills": [
    [
     "Say in Dutch: It's red.",
     [
      "Het is rood."
     ]
    ],
    [
     "Say in Dutch: My glass is empty.",
     [
      "Mijn glas is leeg."
     ]
    ],
    [
     "Say in Dutch: This is too big.",
     [
      "Dit is te groot."
     ]
    ],
    [
     "Say in Dutch: My shoes are too small.",
     [
      "Mijn schoenen zijn te klein."
     ]
    ],
    [
     "Ask in Dutch: How old is Tom?",
     [
      "Hoe oud is Tom?"
     ]
    ],
    [
     "Say in Dutch: Tom is tall.",
     [
      "Tom is lang."
     ]
    ]
   ],
   "mistake": [
    "Het is rode.",
    "Het is rood.",
    "After zijn the adjective takes no ending; the bare form is used for every noun: Het is rood., Zij zijn rood."
   ]
  },
  "dialogue": {
   "title": "Een nieuwe fiets",
   "lines": [
    [
     "A",
     "Ik wil een nieuwe fiets.",
     "I want a new bicycle."
    ],
    [
     "B",
     "Wat is jouw favoriete kleur?",
     "What's your favourite colour?"
    ],
    [
     "A",
     "Rood is beter.",
     "Red is better."
    ],
    [
     "B",
     "Vind je dit een mooie kleur?",
     "Do you like this colour?"
    ],
    [
     "A",
     "Ja. Hoe groot is het?",
     "Yes. How big is it?"
    ],
    [
     "B",
     "Het is twee keer zo groot.",
     "It's twice as big."
    ],
    [
     "A",
     "Het is veel te groot.",
     "It's way too big."
    ],
    [
     "B",
     "Dat boek is klein.",
     "That book is small."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to buy?",
     "a": [
      "a new bicycle",
      "a bicycle"
     ]
    },
    {
     "q": "Which colour does A prefer?",
     "a": [
      "red"
     ]
    },
    {
     "q": "What is wrong with the bicycle B shows?",
     "a": [
      "it is far too big",
      "too big"
     ]
    }
   ]
  },
  "text": {
   "title": "Mijn familie",
   "kind": "Story",
   "paras": [
    [
     "Tom is mijn vader. Hij is oud. Toms haar is lang.",
     "Tom is my father. He is old. Tom's hair is long."
    ],
    [
     "Ik heb een grote hond. Mijn hond is zwart. Mijn kat is wit.",
     "I have a big dog. My dog is black. My cat is white."
    ],
    [
     "Ik wil een nieuwe fiets. Rood is beter. Mijn schoenen zijn te klein.",
     "I want a new bicycle. Red is better. My shoes are too small."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the dog?",
     "a": [
      "black"
     ]
    },
    {
     "q": "What colour is the cat?",
     "a": [
      "white"
     ]
    },
    {
     "q": "What is wrong with the shoes?",
     "a": [
      "they are too small",
      "too small"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your family and your things in Dutch: who is old or tall, what colour your pet or bicycle is, and one thing that is too big or too small. Use adjectives after zijn.",
   "sub": "Four to six short sentences with an adjective after zijn (groot, oud, lang, zwart, wit, leeg), one sentence with te + adjective, and no adjective endings after zijn.",
   "use": [
    "zwart",
    "leeg",
    "oud"
   ],
   "model": [
    "Ik heb een grote familie. Mijn vader is groot. Hij is oud. Ik heb een grote hond. Mijn hond is zwart. Mijn glas is leeg.",
    "Every adjective comes after zijn in its bare form; the model covers people, an animal and a thing."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ik zal, ik ga: plans and the future",
  "goal": "Talk about plans and predictions with zullen and gaan + infinitive and the time words vanavond, morgen, volgende week and volgend jaar.",
  "can": [
   "I can say what I am going to do: Ik ga morgen winkelen., Ik ga op vakantie.",
   "I can promise or predict with zullen: Ik zal Tom vanavond bellen., Het zal vanavond regenen.",
   "I can ask about and state plans: Heb je plannen voor vanavond?, Ik heb al plannen gemaakt."
  ],
  "words": [
   [
    "zullen",
    "will, shall",
    "v"
   ],
   [
    "vanavond",
    "tonight, this evening",
    "adv"
   ],
   [
    "volgende week",
    "next week",
    "phrase"
   ],
   [
    "volgend jaar",
    "next year",
    "phrase"
   ],
   [
    "straks",
    "soon, in a little while",
    "adv"
   ],
   [
    "later",
    "later",
    "adv"
   ],
   [
    "binnenkort",
    "soon, shortly",
    "adv"
   ],
   [
    "de vakantie",
    "holiday, vacation",
    "n"
   ],
   [
    "de plannen",
    "plans",
    "n"
   ],
   [
    "van plan zijn",
    "to plan, to intend",
    "phrase"
   ],
   [
    "trouwen",
    "to marry, to get married",
    "v"
   ],
   [
    "winkelen",
    "to shop, to go shopping",
    "v"
   ],
   [
    "het buitenland",
    "abroad, foreign country",
    "n"
   ],
   [
    "de bibliotheek",
    "library",
    "n"
   ]
  ],
  "grammar": {
   "title": "The future: zullen and gaan + infinitive",
   "summary": "zullen or gaan comes second and the infinitive goes to the end: Ik zal Tom vanavond bellen. (I'll phone Tom tonight.)",
   "body": [
    "Dutch has two common ways to talk about the future. The first is **zullen** (ik zal, je zal / je zult, hij zal, we zullen) plus an infinitive at the end of the sentence: **Ik zal Tom vanavond bellen.** (I'll phone Tom tonight.), **Hij zal komen.** (He will come.), **We zullen niet stoppen.** (We won't quit.). Like other verbs, **zullen** stands in second position and the infinitive closes the clause.",
    "**zullen** is typical for promises and predictions: **Ik zal er morgen zijn, zeker weten.** (I'll be there tomorrow, for sure.), **Het zal vanavond regenen.** (It'll rain tonight.), **Volgende week zal het warmer zijn.** (It'll be warmer next week.), **De reis zal ongeveer vijf uur duren.** (The trip will take about five hours.). Note that after a fronted time word the subject follows the verb, as the course already taught: **Volgende week zal het warmer zijn.**",
    "The second way is **gaan** plus an infinitive, used for plans and for what is clearly coming: **Ik ga morgen winkelen.** (I'm going shopping tomorrow.), **Tom en Mary gaan volgende week trouwen.** (Tom and Mary are getting married next week.), **Morgen gaat het sneeuwen.** (It's going to snow tomorrow.), **Het gaat vanavond niet regenen.** (It's not going to rain tonight.).",
    "For movement to a place the present tense of **gaan** with a time word is enough, no infinitive needed: **We gaan morgen.** (We're going tomorrow.), **Ik ga op vakantie.** (I'm going on holiday.), **Ik ga volgend jaar naar het buitenland.** (I'll go abroad next year.). The time words of this unit are **vanavond**, **morgen**, **dit weekend**, **volgende week** and **volgend jaar**.",
    "To ask about plans use the noun **plannen**: **Heb je plannen voor vanavond?** (Did you have plans for tonight?), **Ik heb al plannen gemaakt.** (I've already made plans.). A firm intention is **van plan zijn** with om … te: **Ik ben van plan om in de stad te gaan wonen.** (I plan to live in the city.)."
   ],
   "ex": [
    [
     "Ik zal Tom vanavond bellen.",
     "I'll phone Tom tonight."
    ],
    [
     "Hij zal komen.",
     "He will come."
    ],
    [
     "We gaan morgen.",
     "We're going tomorrow."
    ],
    [
     "Ik ga morgen winkelen.",
     "I'm going shopping tomorrow."
    ],
    [
     "Tom en Mary gaan volgende week trouwen.",
     "Tom and Mary are getting married next week."
    ],
    [
     "Het zal vanavond regenen.",
     "It'll rain tonight."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: I'll phone Tom tonight.",
     [
      "Ik zal Tom vanavond bellen."
     ]
    ],
    [
     "Say in Dutch: I'm going shopping tomorrow.",
     [
      "Ik ga morgen winkelen."
     ]
    ],
    [
     "Say in Dutch: He will come.",
     [
      "Hij zal komen."
     ]
    ],
    [
     "Say in Dutch: I'll go abroad next year (use gaan).",
     [
      "Ik ga volgend jaar naar het buitenland."
     ]
    ],
    [
     "Say in Dutch: We won't quit.",
     [
      "We zullen niet stoppen."
     ]
    ],
    [
     "Say in Dutch: I'm going on holiday.",
     [
      "Ik ga op vakantie."
     ]
    ]
   ],
   "mistake": [
    "Ik zal bellen Tom vanavond.",
    "Ik zal Tom vanavond bellen.",
    "With zullen the infinitive goes to the very end of the sentence; the object and the time word come before it."
   ]
  },
  "dialogue": {
   "title": "Plannen voor vanavond",
   "lines": [
    [
     "A",
     "Heb je plannen voor vanavond?",
     "Do you have plans for tonight?"
    ],
    [
     "B",
     "Ik heb hoe dan ook geen plannen.",
     "I have no plans whatsoever."
    ],
    [
     "A",
     "Zullen we afspreken bij het café?",
     "Shall we meet at the cafe?"
    ],
    [
     "B",
     "Goed. Ik zal Tom vanavond bellen.",
     "Fine. I'll phone Tom tonight."
    ],
    [
     "A",
     "En dit weekend?",
     "And this weekend?"
    ],
    [
     "B",
     "Ik ga het rustig aan doen dit weekend.",
     "I'm going to take it easy this weekend."
    ],
    [
     "A",
     "Ik ga morgen winkelen.",
     "I'm going shopping tomorrow."
    ],
    [
     "B",
     "We kunnen later gaan winkelen.",
     "We can go shopping later."
    ]
   ],
   "qs": [
    {
     "q": "Does B have plans for tonight?",
     "a": [
      "no",
      "no plans at all"
     ]
    },
    {
     "q": "Where does A suggest meeting?",
     "a": [
      "at the cafe",
      "the cafe"
     ]
    },
    {
     "q": "What is B going to do this weekend?",
     "a": [
      "take it easy",
      "relax"
     ]
    }
   ]
  },
  "text": {
   "title": "Een brief aan Tom",
   "kind": "Letter",
   "paras": [
    [
     "Volgende week zal het warmer zijn. Ik ga op vakantie. Ik heb al plannen gemaakt.",
     "Next week it will be warmer. I'm going on holiday. I've already made plans."
    ],
    [
     "Tom en Mary gaan volgende week trouwen. Ik zal de volgende bus nemen. Ik zal er morgen zijn, zeker weten.",
     "Tom and Mary are getting married next week. I'll take the next bus. I'll be there tomorrow, for sure."
    ],
    [
     "Ik ga volgend jaar naar het buitenland. Ik ben van plan om in de stad te gaan wonen. We zullen het later vernemen.",
     "I'll go abroad next year. I plan to live in the city. We'll find out later."
    ]
   ],
   "qs": [
    {
     "q": "What is happening next week?",
     "a": [
      "Tom and Mary are getting married",
      "a wedding"
     ]
    },
    {
     "q": "What does the writer plan for next year?",
     "a": [
      "to go abroad",
      "going abroad and living in the city"
     ]
    },
    {
     "q": "How will the writer travel?",
     "a": [
      "by bus",
      "the next bus"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about your plans: what you are doing tonight and tomorrow, what you will do this weekend, and one plan for next year. Use gaan and zullen with an infinitive at the end.",
   "sub": "Four to six sentences, at least two with gaan + infinitive and two with zullen + infinitive, each with a time word (vanavond, morgen, dit weekend, volgend jaar) and the infinitive at the end.",
   "use": [
    "winkelen",
    "vanavond",
    "het buitenland"
   ],
   "model": [
    "Ik heb al plannen gemaakt. Ik zal Tom vanavond bellen. Ik ga morgen winkelen. Ik ga het rustig aan doen dit weekend. Ik ga volgend jaar naar het buitenland.",
    "Mixes gaan for plans with zullen for a promise, and keeps every infinitive at the end after the time word."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Toen ik klein was: time clauses",
  "goal": "Link two events in time with toen, terwijl, voordat, zodra, totdat and zolang, choosing toen rather than wanneer for a past event.",
  "can": [
   "I can say when something happened with toen and the verb at the end: Toen ik wakker werd, sneeuwde het.",
   "I can order events with voordat, zodra and totdat: Laten we gaan voordat het donker wordt.; Ik blijf hier totdat hij aankomt.",
   "I can describe an interrupted action: Ik was tv aan het kijken toen de telefoon ging."
  ],
  "words": [
   [
    "terwijl",
    "while",
    "conj"
   ],
   [
    "voordat",
    "before",
    "conj"
   ],
   [
    "nadat",
    "after",
    "conj"
   ],
   [
    "zodra",
    "as soon as",
    "conj"
   ],
   [
    "totdat",
    "until",
    "conj"
   ],
   [
    "zolang",
    "as long as",
    "conj"
   ],
   [
    "wakker worden",
    "to wake up",
    "v"
   ],
   [
    "aankomen",
    "to arrive",
    "v"
   ],
   [
    "binnenkomen",
    "to come in, to enter",
    "v"
   ],
   [
    "herkennen",
    "to recognise",
    "v"
   ],
   [
    "de portemonnee",
    "wallet, purse",
    "n"
   ],
   [
    "verliezen",
    "to lose",
    "v"
   ],
   [
    "missen",
    "to miss (a train, a person)",
    "v"
   ],
   [
    "de metro",
    "underground, subway",
    "n"
   ],
   [
    "donker",
    "dark",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Time clauses: toen, terwijl, voordat, zodra, totdat",
   "summary": "A time clause sends its verb to the end, and when it comes first the main verb follows at once: Toen ik wakker werd, was ik verdrietig. (When I woke up, I was sad.)",
   "body": [
    "**toen** means 'when' for one moment or period in the past. Like omdat and dat, which the course already taught, it sends the verb of its clause to the end: **Toen ik wakker werd, was ik verdrietig.** (When I woke up, I was sad.), **Toen ik klein was, geloofde ik in de kerstman.** (When I was little, I believed in Santa.). When the time clause comes first, the main clause starts with its verb (**was ik**, **geloofde ik**), because the whole clause fills the first position.",
    "Do not use **wanneer** for a past event. **wanneer** asks a question or points to the present or future: **Wanneer ben je geboren?** (When were you born?), **Kom wanneer je wilt, maar na 9 uur.** (Come any time after nine.). For 'when' in a story about the past, Dutch needs **toen**: **Toen ik in Rome woonde, nam ik elke dag de metro.** (When I lived in Rome, I took the subway every day.).",
    "**toen** often interrupts an action in progress, expressed with **was … aan het** + infinitive: **Ik was tv aan het kijken toen de telefoon ging.** (I was watching TV when the phone rang.), **Ik was een bad aan het nemen toen de telefoon ging.** (I was taking a bath when the phone rang.). For two actions running side by side use **terwijl** (while): **Tom keek een film terwijl Mary het huis aan het schoonmaken was.** (Tom watched a movie while Mary was cleaning the house.).",
    "**voordat** (before), **zodra** (as soon as) and **totdat** (until) order events and work with any tense: **Laten we gaan voordat het donker wordt.** (Let's leave before it gets dark.), **Zodra ik ze zag, herkende ik haar.** (I recognised her as soon as I saw her.), **Ik blijf hier totdat hij aankomt.** (I'll stay here until he arrives.), **Ik zal je bellen zodra ik aan het station ben.** (I will call you as soon as I am at the station.). Note that a separable verb such as **aankomen** is written as one word at the end of the clause: **totdat hij aankomt**.",
    "**zolang** means 'as long as': **Blijf hier zolang als je wilt.** (Stay here as long as you like.). **pas toen** means 'not until': **Pas toen ik dertig was leerde ik autorijden.** (I didn't learn to drive until I was thirty.)."
   ],
   "ex": [
    [
     "Toen ik wakker werd, was ik verdrietig.",
     "When I woke up, I was sad."
    ],
    [
     "Ik was tv aan het kijken toen de telefoon ging.",
     "I was watching TV when the phone rang."
    ],
    [
     "Tom keek een film terwijl Mary het huis aan het schoonmaken was.",
     "Tom watched a movie while Mary was cleaning the house."
    ],
    [
     "Laten we gaan voordat het donker wordt.",
     "Let's leave before it gets dark."
    ],
    [
     "Zodra ik ze zag, herkende ik haar.",
     "I recognised her as soon as I saw her."
    ],
    [
     "Ik blijf hier totdat hij aankomt.",
     "I'll stay here until he arrives."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: When I woke up, it was snowing.",
     [
      "Toen ik wakker werd, sneeuwde het."
     ]
    ],
    [
     "Say in Dutch: I'll stay here until he arrives.",
     [
      "Ik blijf hier totdat hij aankomt."
     ]
    ],
    [
     "Say in Dutch: Let's leave before it gets dark.",
     [
      "Laten we gaan voordat het donker wordt."
     ]
    ],
    [
     "Say in Dutch: I recognised her as soon as I saw her.",
     [
      "Zodra ik ze zag, herkende ik haar."
     ]
    ],
    [
     "Say in Dutch: I was watching TV when the phone rang.",
     [
      "Ik was tv aan het kijken toen de telefoon ging."
     ]
    ],
    [
     "Say in Dutch: Stay here as long as you like.",
     [
      "Blijf hier zolang als je wilt."
     ]
    ]
   ],
   "mistake": [
    "Wanneer ik klein was, geloofde ik in de kerstman.",
    "Toen ik klein was, geloofde ik in de kerstman.",
    "A single time in the past takes toen; wanneer asks a question or refers to the present or future: Kom wanneer je wilt."
   ]
  },
  "dialogue": {
   "title": "Waarom reageerde je niet?",
   "lines": [
    [
     "A",
     "Waarom reageerde je niet toen ik belde?",
     "Why didn't you answer when I called?"
    ],
    [
     "B",
     "Ik was een bad aan het nemen toen de telefoon ging.",
     "I was taking a bath when the phone rang."
    ],
    [
     "A",
     "Toen ik thuiskwam, merkte ik dat ik mijn portemonnee verloren had.",
     "When I got home, I found I had lost my wallet."
    ],
    [
     "B",
     "Laten we kijken of ik kan helpen.",
     "Let's see if I can help."
    ],
    [
     "A",
     "Toen ik in het station aankwam, was de trein al vertrokken.",
     "When I got to the station, the train had already gone."
    ],
    [
     "B",
     "Ik zal je bellen zodra ik aan het station ben.",
     "I'll call you as soon as I'm at the station."
    ],
    [
     "A",
     "Doe het nu, voordat je het vergeet.",
     "Do it right now, before you forget."
    ],
    [
     "B",
     "Laten we gaan voordat het donker wordt.",
     "Let's leave before it gets dark."
    ]
   ],
   "qs": [
    {
     "q": "Why did B not answer the phone?",
     "a": [
      "B was taking a bath",
      "in the bath"
     ]
    },
    {
     "q": "What did A notice on getting home?",
     "a": [
      "that the wallet was lost",
      "the wallet was lost"
     ]
    },
    {
     "q": "When will B call A?",
     "a": [
      "as soon as B is at the station",
      "at the station"
     ]
    }
   ]
  },
  "text": {
   "title": "Toen ik jong was",
   "kind": "Story",
   "paras": [
    [
     "Toen ik klein was, geloofde ik in de kerstman. Toen ik tien was, ging mijn broer bij ons thuis weg. Ik had een baan toen ik zo oud was als jij.",
     "When I was little, I believed in Santa. When I was ten, my brother left our home. I had a job when I was your age."
    ],
    [
     "Toen ik in Rome woonde, nam ik elke dag de metro. Pas toen ik dertig was leerde ik autorijden. Ik woonde in Boston voordat ik naar Chicago kwam.",
     "When I lived in Rome, I took the subway every day. I didn't learn to drive until I was thirty. I lived in Boston before I came to Chicago."
    ],
    [
     "Toen ik in het station aankwam, was de trein al vertrokken. Ik wachtte totdat de volgende trein kwam. Toen ik thuiskwam, merkte ik dat ik mijn portemonnee verloren had.",
     "When I got to the station, the train had already gone. I waited until the next train came. When I got home, I found I had lost my wallet."
    ]
   ],
   "qs": [
    {
     "q": "How did the writer travel in Rome?",
     "a": [
      "by subway",
      "the metro"
     ]
    },
    {
     "q": "At what age did the writer learn to drive?",
     "a": [
      "thirty",
      "at thirty"
     ]
    },
    {
     "q": "What had happened when the writer reached the station?",
     "a": [
      "the train had already left",
      "missed the train"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your childhood and a journey you remember: where you lived, what you believed when you were small, and what happened when you arrived somewhere. Use toen for past moments and voordat or zodra to order events.",
   "sub": "Four to six sentences, at least three time clauses (toen, voordat, zodra or totdat) with the verb at the end, and inversion in the main clause when the time clause comes first.",
   "use": [
    "voordat",
    "de metro"
   ],
   "model": [
    "Toen ik klein was, geloofde ik in de kerstman. Toen ik tien was, ging mijn broer bij ons thuis weg. Toen ik in Rome woonde, nam ik elke dag de metro. Ik woonde in Boston voordat ik naar Chicago kwam. Toen ik in het station aankwam, was de trein al vertrokken.",
    "Every time clause puts its verb last, and each fronted toen-clause is followed directly by the main verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Volgens mij, ik vind dat: opinions and reasons",
  "goal": "Give an opinion with ik vind, ik denk dat and volgens mij, ask someone else's view, and agree or disagree.",
  "can": [
   "I can give an opinion with ik vind + adjective or ik vind dat: Ik vind je rok te kort.; Ik vind dat we allemaal samen moeten gaan.",
   "I can use volgens mij with the verb directly after it: Volgens mij is je rok te kort.",
   "I can ask Wat vind je van …? and Vind je dit eerlijk?, and agree or disagree: Ik denk dat Tom gelijk heeft.; Tom, ik ben het niet met je eens."
  ],
  "words": [
   [
    "volgens mij",
    "in my view, I think",
    "phrase"
   ],
   [
    "vinden",
    "to find, to think (of something)",
    "v"
   ],
   [
    "gelijk hebben",
    "to be right",
    "phrase"
   ],
   [
    "eerlijk",
    "fair, honest",
    "adj"
   ],
   [
    "vreemd",
    "strange",
    "adj"
   ],
   [
    "juist",
    "correct, right",
    "adj"
   ],
   [
    "persoonlijk",
    "personal",
    "adj"
   ],
   [
    "het idee",
    "idea",
    "n"
   ],
   [
    "beledigen",
    "to offend",
    "v"
   ],
   [
    "respecteren",
    "to respect",
    "v"
   ],
   [
    "verdienen",
    "to deserve; to earn",
    "v"
   ],
   [
    "bewijzen",
    "to prove",
    "v"
   ],
   [
    "knap",
    "handsome, good-looking; clever",
    "adj"
   ],
   [
    "moeilijk",
    "difficult",
    "adj"
   ],
   [
    "het rijbewijs",
    "driving licence",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving an opinion: ik vind, ik denk dat, volgens mij",
   "summary": "ik vind takes an object and an adjective: Ik vind je rok te kort. (I think your skirt is too short.)",
   "body": [
    "The everyday verb for an opinion is **vinden**. It takes the thing you judge and then an adjective: **Ik vind je rok te kort.** (I think your skirt is too short.), **Ik vind Tom niet knap.** (I don't think Tom is handsome.), **Ik vind dat niet vreemd.** (I don't think that's strange.). The same pattern asks for a view: **Vind je dit eerlijk?** (Do you think this is fair?), **Vind je het grappig?** (Do you think it's funny?).",
    "With a whole clause, **ik vind dat** and **ik denk dat** send the verb to the end, as in every dat-clause: **Ik vind dat we allemaal samen moeten gaan.** (I think we should all go together.), **Ik denk dat Tom gelijk heeft.** (I think Tom is right.), **Ik denk dat dat een goed idee is.** (I think that's a good idea.). The question form is **Vind je dat …?**: **Vind je dat ik alleen moet gaan?** (Do you think I should go alone?).",
    "**volgens mij** ('according to me') is a lighter way to give an opinion. It fills the first position, so the verb comes second and the subject follows it: **Volgens mij is je rok te kort.** (I think your skirt is too short.), **Volgens mij heeft Tom geen rijbewijs.** (I don't think Tom has a driving licence.), **Volgens mij heb ik niemand beledigd.** (I don't think I offended anyone.). Compare the dat-clause version **Ik vind je rok te kort.** with the same meaning.",
    "To ask what someone thinks of a thing, use **Wat vind je van …?**: **Wat vind je van dit shirt?** (What do you think of this shirt?), **Wat vind je van je klasgenoten?** (How do you feel about your classmates?). A suggestion can be framed the same way: **Wat vind je ervan om een wandeling te maken in het park?** (What do you say to taking a walk in the park?).",
    "To agree, say that the other person is right with **gelijk hebben**: **Tom heeft gelijk.** (Tom is right.), **Ja, je hebt inderdaad wel gelijk.** (Yes, you're quite right.). To disagree, use **het niet met je eens zijn**: **Tom, ik ben het niet met je eens.** (Tom, I disagree with you.), **Ik denk dat ik het niet met je eens ben.** (I guess I don't agree with you.). A reason follows with want or omdat, as the course taught earlier."
   ],
   "ex": [
    [
     "Ik vind je rok te kort.",
     "I think your skirt is too short."
    ],
    [
     "Volgens mij is je rok te kort.",
     "I think your skirt is too short."
    ],
    [
     "Ik denk dat Tom gelijk heeft.",
     "I think Tom is right."
    ],
    [
     "Vind je dat ik alleen moet gaan?",
     "Do you think I should go alone?"
    ],
    [
     "Ik vind dat we allemaal samen moeten gaan.",
     "I think we should all go together."
    ],
    [
     "Tom, ik ben het niet met je eens.",
     "Tom, I disagree with you."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: I think Tom is right (use ik denk dat).",
     [
      "Ik denk dat Tom gelijk heeft."
     ]
    ],
    [
     "Say in Dutch, starting with Volgens mij: I think your skirt is too short.",
     [
      "Volgens mij is je rok te kort."
     ]
    ],
    [
     "Ask in Dutch: Do you think this is fair?",
     [
      "Vind je dit eerlijk?"
     ]
    ],
    [
     "Say in Dutch with vinden: I don't think Tom is handsome.",
     [
      "Ik vind Tom niet knap."
     ]
    ],
    [
     "Say in Dutch: Tom, I disagree with you.",
     [
      "Tom, ik ben het niet met je eens."
     ]
    ],
    [
     "Ask in Dutch: What do you think of this shirt?",
     [
      "Wat vind je van dit shirt?"
     ]
    ]
   ],
   "mistake": [
    "Volgens mij je rok is te kort.",
    "Volgens mij is je rok te kort.",
    "volgens mij fills the first position, so the verb must come next and the subject after it (verb-second)."
   ]
  },
  "dialogue": {
   "title": "Alleen of samen?",
   "lines": [
    [
     "A",
     "Vind je dat ik alleen moet gaan?",
     "Do you think I should go alone?"
    ],
    [
     "B",
     "Ik vind dat we allemaal samen moeten gaan.",
     "I think we should all go together."
    ],
    [
     "A",
     "Ik denk dat ik het niet met je eens ben.",
     "I guess I don't agree with you."
    ],
    [
     "B",
     "Volgens mij heeft Tom geen rijbewijs.",
     "I don't think Tom has a driving licence."
    ],
    [
     "A",
     "Ja, je hebt inderdaad wel gelijk.",
     "Yes, you're quite right."
    ],
    [
     "B",
     "Wat vind je ervan om een wandeling te maken in het park?",
     "What do you say to taking a walk in the park?"
    ],
    [
     "A",
     "Ik denk dat dat een goed idee is.",
     "I think that's a good idea."
    ]
   ],
   "qs": [
    {
     "q": "What does B think they should do?",
     "a": [
      "all go together",
      "go together"
     ]
    },
    {
     "q": "What reason does B give?",
     "a": [
      "Tom has no driving licence",
      "Tom probably has no licence"
     ]
    },
    {
     "q": "What does A think of the walk in the park?",
     "a": [
      "a good idea",
      "A agrees"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Hoewel, ook al, ondanks: concession",
  "goal": "Concede a point and state what happened anyway with hoewel, ook al, ondanks and toch, using the right word order after each.",
  "can": [
   "I can concede with hoewel and the verb at the end: Hoewel ik Chinees kan spreken, kan ik het niet lezen.",
   "I can concede with ook al and verb-second inside the clause: Ik hielp mijn moeder, ook al had ik het druk.",
   "I can use ondanks with a noun and en toch in the main clause: Ondanks de regen werd het spel niet afgelast.; Ik gebruikte handschoenen, en toch verbrandde ik mezelf."
  ],
  "words": [
   [
    "hoewel",
    "although, even though",
    "conj"
   ],
   [
    "ook al",
    "even though, even if",
    "conj"
   ],
   [
    "ondanks",
    "despite, in spite of",
    "prep"
   ],
   [
    "ofschoon",
    "although (formal)",
    "conj"
   ],
   [
    "razend",
    "furious",
    "adj"
   ],
   [
    "zich verontschuldigen",
    "to apologise",
    "v"
   ],
   [
    "afgelast",
    "cancelled, called off",
    "adj"
   ],
   [
    "de moeilijkheden",
    "difficulties",
    "n"
   ],
   [
    "de tweeling",
    "twins",
    "n"
   ],
   [
    "de handschoenen",
    "gloves",
    "n"
   ],
   [
    "verbranden",
    "to burn",
    "v"
   ],
   [
    "in de steek laten",
    "to let down, to abandon",
    "phrase"
   ],
   [
    "beloven",
    "to promise",
    "v"
   ],
   [
    "de sneeuwstorm",
    "snowstorm",
    "n"
   ],
   [
    "tijdig",
    "in time, on time",
    "adv"
   ],
   [
    "zakken voor",
    "to fail (an exam)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Concession: hoewel, ook al, ondanks and toch",
   "summary": "hoewel sends the verb to the end and the main clause follows with its verb first: Hoewel ik Chinees kan spreken, kan ik het niet lezen. (Even though I can speak Chinese, I can't read it.)",
   "body": [
    "**hoewel** (although) introduces a subordinate clause, so its verbs move to the end, and when the clause comes first the main clause starts with its verb: **Hoewel ik Chinees kan spreken, kan ik het niet lezen.** (Even though I can speak Chinese, I can't read it.), **Hoewel hij zich verontschuldigd heeft, ben ik nog steeds razend.** (Even though he apologised, I'm still furious.), **Hoewel hij nog een kind was, werkte hij hard om zijn moeder te helpen.** (Child as he was, he worked hard to help his mother.). **ofschoon** is a formal equivalent: **Hiromi heeft besloten bungee-jumping te riskeren, ofschoon hij bang was.** (Hiromi decided to risk bungee-jumping, even though he was scared.).",
    "**ook al** (even though, even if) behaves differently: inside its clause the verb comes directly after **ook al**, in second position, not at the end. Compare **Ik hielp mijn moeder, ook al had ik het druk.** (I helped my mother even though I was busy.), **Het kind droeg geen overjas ook al was het zeer koud.** (The child had no overcoat on although it was very cold.), **Ook al zijn Tom en Maria een tweeling, ze lijken niet erg veel op elkaar.** (Even though Tom and Mary are twins, they don't look very much alike.). When the ook al clause comes first, the main clause keeps its normal order (**ze lijken**), unlike after hoewel.",
    "**ondanks** (despite) is a preposition and takes a noun phrase, not a clause: **Ondanks de regen werd het spel niet afgelast.** (In spite of the rain, the game was not cancelled.), **Ik moet gaan ondanks de hevige regen.** (I have to leave, despite the heavy rain.), **Ze kwam tijdig op school aan ondanks de sneeuwstorm.** (She arrived at school on time in spite of the snowstorm.), **Ik hou van hem ondanks zijn gebreken.** (For all his faults, I like him.). A fronted ondanks-phrase triggers inversion like any first element: **Ondanks de regen werd het spel …**.",
    "**toch** in the main clause underlines that the result came anyway, often after **en**: **Ik gebruikte handschoenen, en toch verbrandde ik mezelf.** (I used gloves, and yet I still burned myself.), **Het is moeilijk te zeggen wat goed is en wat niet, maar toch moet het.** (It is hard to say what is right and what is not, but it has to be done anyway.). The adverb **desondanks** (despite that) opens a sentence on its own: **Desondanks ben ik erin geslaagd.** (Despite that, I succeeded.).",
    "A concession that covers every degree uses **hoe … ook** with **toch** in the main clause: **Hoe hard ik ook mijn best deed, toch zakte ik voor het examen.** (No matter how hard I tried, I still failed the exam.)."
   ],
   "ex": [
    [
     "Hoewel ik Chinees kan spreken, kan ik het niet lezen.",
     "Even though I can speak Chinese, I can't read it."
    ],
    [
     "Ik hielp mijn moeder, ook al had ik het druk.",
     "I helped my mother even though I was busy."
    ],
    [
     "Ondanks de regen werd het spel niet afgelast.",
     "In spite of the rain, the game was not cancelled."
    ],
    [
     "Hoewel hij zich verontschuldigd heeft, ben ik nog steeds razend.",
     "Even though he apologised, I'm still furious."
    ],
    [
     "Ik gebruikte handschoenen, en toch verbrandde ik mezelf.",
     "I used gloves, and yet I still burned myself."
    ],
    [
     "Hoe hard ik ook mijn best deed, toch zakte ik voor het examen.",
     "No matter how hard I tried, I still failed the exam."
    ]
   ],
   "drills": [
    [
     "Say in Dutch with hoewel: Even though I can speak Chinese, I can't read it.",
     [
      "Hoewel ik Chinees kan spreken, kan ik het niet lezen."
     ]
    ],
    [
     "Say in Dutch with ook al: I helped my mother even though I was busy.",
     [
      "Ik hielp mijn moeder, ook al had ik het druk."
     ]
    ],
    [
     "Say in Dutch: In spite of the rain, the game was not cancelled.",
     [
      "Ondanks de regen werd het spel niet afgelast."
     ]
    ],
    [
     "Say in Dutch: I used gloves, and yet I burned myself.",
     [
      "Ik gebruikte handschoenen, en toch verbrandde ik mezelf."
     ]
    ],
    [
     "Say in Dutch: Despite that, I succeeded.",
     [
      "Desondanks ben ik erin geslaagd."
     ]
    ],
    [
     "Say in Dutch: I have to leave, despite the heavy rain.",
     [
      "Ik moet gaan ondanks de hevige regen."
     ]
    ]
   ],
   "mistake": [
    "Hoewel ik kan Chinees spreken, kan ik het niet lezen.",
    "Hoewel ik Chinees kan spreken, kan ik het niet lezen.",
    "hoewel opens a subordinate clause, so its verbs go to the end; only ook al keeps the verb in second place (ook al had ik het druk)."
   ]
  },
  "dialogue": {
   "title": "Nog steeds razend",
   "lines": [
    [
     "A",
     "Hoewel hij zich verontschuldigd heeft, ben ik nog steeds razend.",
     "Even though he apologised, I'm still furious."
    ],
    [
     "B",
     "Wat is er gebeurd?",
     "What happened?"
    ],
    [
     "A",
     "Ook al had Tom beloofd te betalen liet hij Mary met de rekening zitten.",
     "Even though Tom had promised to pay, he stuck Mary with the bill."
    ],
    [
     "B",
     "Tom is geen engel.",
     "Tom is no angel."
    ],
    [
     "A",
     "Ook al zijn Tom en Maria een tweeling, ze lijken niet erg veel op elkaar.",
     "Even though Tom and Mary are twins, they don't look very much alike."
    ],
    [
     "B",
     "Ik hou van hem ondanks zijn gebreken.",
     "For all his faults, I like him."
    ],
    [
     "A",
     "Het is moeilijk te zeggen wat goed is en wat niet, maar toch moet het.",
     "It's hard to say what is right and what is not, but it has to be done anyway."
    ],
    [
     "B",
     "Voel je toch niet zo treurig. Eet iets lekkers en vrolijk op.",
     "Don't feel so down. Have something tasty and cheer up."
    ]
   ],
   "qs": [
    {
     "q": "Why is A still furious despite the apology?",
     "a": [
      "Tom promised to pay but left Mary with the bill",
      "Tom did not pay"
     ]
    },
    {
     "q": "How does B feel about Tom?",
     "a": [
      "likes him despite his faults",
      "B likes him anyway"
     ]
    },
    {
     "q": "What does B tell A to do at the end?",
     "a": [
      "not to feel so sad, eat something tasty and cheer up",
      "cheer up"
     ]
    }
   ]
  },
  "text": {
   "title": "Toch doorgaan",
   "kind": "Opinion",
   "paras": [
    [
     "Ondanks de regen werd het spel niet afgelast. Het kind droeg geen overjas ook al was het zeer koud. Ze kwam tijdig op school aan ondanks de sneeuwstorm.",
     "In spite of the rain, the game was not cancelled. The child had no overcoat on although it was very cold. She arrived at school on time in spite of the snowstorm."
    ],
    [
     "Hoewel hij nog een kind was, werkte hij hard om zijn moeder te helpen. Ondanks haar schamele salaris werkt ze erg hard. Dat heb ik ondanks alle moeilijkheden gedaan.",
     "Child as he was, he worked hard to help his mother. Despite her meagre salary, she works very hard. I did that in spite of all the difficulties."
    ],
    [
     "Hoe hard ik ook mijn best deed, toch zakte ik voor het examen. Ik gebruikte handschoenen, en toch verbrandde ik mezelf. Het is moeilijk te zeggen wat goed is en wat niet, maar toch moet het.",
     "No matter how hard I tried, I still failed the exam. I used gloves, and yet I still burned myself. It is hard to say what is right and what is not, but it has to be done anyway."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the game despite the rain?",
     "a": [
      "it was not cancelled",
      "it went ahead"
     ]
    },
    {
     "q": "Why does the woman's hard work stand out?",
     "a": [
      "her salary is meagre",
      "despite a low salary"
     ]
    },
    {
     "q": "What happened in the exam despite the writer's effort?",
     "a": [
      "the writer failed",
      "failed the exam"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Het moet een vergissing zijn: deduction and speculation",
  "goal": "Draw conclusions about the present and the past with moeten wel, zullen wel, vast and kan niet, and say how sure you are.",
  "can": [
   "I can deduce with moeten: Hij moet wel gek zijn om zich zo te gedragen.; Het moet een vergissing zijn geweest.",
   "I can guess confidently with zullen wel and vast: Je zult wel moe zijn na een lange dag.; U bent vast erg trots op uw zoon.",
   "I can rule something out with kan niet: Dat kan niet kloppen.; Nancy kon niet hebben gelogen."
  ],
  "words": [
   [
    "ongetwijfeld",
    "undoubtedly, no doubt",
    "adv"
   ],
   [
    "vast",
    "surely, no doubt",
    "adv"
   ],
   [
    "zeker",
    "certainly, for sure",
    "adv"
   ],
   [
    "de vergissing",
    "mistake",
    "n"
   ],
   [
    "oefenen",
    "to practise",
    "v"
   ],
   [
    "verkouden",
    "having a cold",
    "adj"
   ],
   [
    "nat",
    "wet",
    "adj"
   ],
   [
    "gek",
    "crazy, mad",
    "adj"
   ],
   [
    "trots",
    "proud",
    "adj"
   ],
   [
    "gelogen",
    "lied (past participle of liegen)",
    "v"
   ],
   [
    "liegen",
    "to lie, to tell a lie",
    "v"
   ],
   [
    "de toestand",
    "condition, state",
    "n"
   ],
   [
    "afschuwelijk",
    "awful, dreadful",
    "adj"
   ],
   [
    "verwarrend",
    "confusing",
    "adj"
   ],
   [
    "onmogelijk",
    "impossible",
    "adj"
   ],
   [
    "kloppen",
    "to be right, to add up",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction: moet wel, zal wel, vast and kan niet",
   "summary": "moeten + infinitive states a logical conclusion: Hij moet wel gek zijn om zich zo te gedragen. (He must be crazy to behave like that.)",
   "body": [
    "**moeten** does not only express obligation. With an infinitive it also states what must logically be true, often softened by **wel**: **Hij moet wel gek zijn om zich zo te gedragen.** (He must be crazy to behave like that.), **Hij moet wel verkouden zijn.** (He must have a cold.), **Aangezien hij het zegt, moet het wel waar zijn.** (Since he says so, it must be true.), **Er moet iets zijn dat we kunnen doen.** (There must be something we can do.).",
    "A deduction about the past uses **moet** + past participle + **hebben** or **zijn**: **Het moet een vergissing zijn geweest.** (It must have been some sort of mistake.), **Het moet 's nachts geregend hebben; de weg is nat.** (It must have rained during the night; the road is wet.), **Tom moet dat veel geoefend hebben.** (Tom must have practised that a lot.), **Iemand moet hebben gezien wat er is gebeurd.** (Someone must have seen what happened.). The order of participle and auxiliary is free: **geregend hebben** and **hebben gezien** both occur.",
    "**zullen** with **wel** gives a confident guess rather than a future: **Je zult wel moe zijn na een lange dag.** (You must be tired after a long day.), **Ik zal wel niet de eerste zijn die je dat vertelt.** (I guess I'm not the first to tell you that.). The adverbs **vast**, **zeker** and **ongetwijfeld** carry the same certainty without a modal: **U bent vast erg trots op uw zoon.** (You must be very proud of your son.), **Mama en papa worden vast niet boos.** (Mum and Dad probably won't get mad.), **Ze zijn ongetwijfeld meer dan alleen vrienden.** (They're definitely more than just friends.).",
    "To rule something out, use **kan niet** or, for the past, **kon niet hebben** + participle: **Dat kan niet kloppen.** (That can't be right.), **Dat kan niet.** (That can't be.), **Nancy kon niet hebben gelogen.** (Nancy cannot have told a lie.). **onmogelijk** does the same as an adjective: **Dat is onmogelijk!** (That's impossible!).",
    "Weaker speculation keeps the adverbs the course already taught, such as **waarschijnlijk**: **Hij is waarschijnlijk druk.** (He is probably busy.). Put in order of certainty: **moet wel** and **kan niet** are the strongest, **zal wel**, **vast** and **ongetwijfeld** are confident, **waarschijnlijk** and **misschien** leave room for doubt."
   ],
   "ex": [
    [
     "Hij moet wel gek zijn om zich zo te gedragen.",
     "He must be crazy to behave like that."
    ],
    [
     "Het moet een vergissing zijn geweest.",
     "It must have been some sort of mistake."
    ],
    [
     "Het moet 's nachts geregend hebben; de weg is nat.",
     "It must have rained during the night; the road is wet."
    ],
    [
     "U bent vast erg trots op uw zoon.",
     "You must be very proud of your son."
    ],
    [
     "Dat kan niet kloppen.",
     "That can't be right."
    ],
    [
     "Ik zal wel niet de eerste zijn die je dat vertelt.",
     "I guess I'm not the first to tell you that."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: It must have been some sort of mistake.",
     [
      "Het moet een vergissing zijn geweest."
     ]
    ],
    [
     "Say in Dutch: Tom must have practised that a lot.",
     [
      "Tom moet dat veel geoefend hebben."
     ]
    ],
    [
     "Say in Dutch: That can't be right.",
     [
      "Dat kan niet kloppen."
     ]
    ],
    [
     "Say in Dutch to a stranger, with vast: You must be very proud of your son.",
     [
      "U bent vast erg trots op uw zoon."
     ]
    ],
    [
     "Say in Dutch: Nancy cannot have told a lie.",
     [
      "Nancy kon niet hebben gelogen."
     ]
    ],
    [
     "Say in Dutch with wel: He must have a cold.",
     [
      "Hij moet wel verkouden zijn."
     ]
    ]
   ],
   "mistake": [
    "Tom moet dat veel oefenen hebben.",
    "Tom moet dat veel geoefend hebben.",
    "A deduction about the past needs moet + past participle + hebben or zijn, not the infinitive."
   ]
  },
  "dialogue": {
   "title": "Tom heeft nooit gereageerd",
   "lines": [
    [
     "A",
     "Tom heeft nooit gereageerd.",
     "Tom never responded."
    ],
    [
     "B",
     "Het moet een vergissing zijn geweest.",
     "It must have been some sort of mistake."
    ],
    [
     "A",
     "Dat kan niet kloppen.",
     "That can't be right."
    ],
    [
     "B",
     "Iemand moet hebben gezien wat er is gebeurd.",
     "Someone must have seen what happened."
    ],
    [
     "A",
     "Hij zal wel moe zijn na een lange dag.",
     "He must be tired after a long day."
    ],
    [
     "B",
     "Hij is waarschijnlijk druk.",
     "He is probably busy."
    ],
    [
     "A",
     "Hij moet wel gek zijn om zich zo te gedragen.",
     "He must be crazy to behave like that."
    ],
    [
     "B",
     "Ze zijn ongetwijfeld meer dan alleen vrienden.",
     "They're definitely more than just friends."
    ]
   ],
   "qs": [
    {
     "q": "What does B first think explains Tom's silence?",
     "a": [
      "a mistake",
      "it must have been a mistake"
     ]
    },
    {
     "q": "Which two guesses do the speakers make about Tom's state?",
     "a": [
      "tired and busy",
      "that he is tired or busy"
     ]
    },
    {
     "q": "What does B conclude at the end?",
     "a": [
      "they are more than friends",
      "Tom and the other person are more than just friends"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend's ticket never arrived and the sender has not replied. Write a message in Dutch (70–100 words) saying what must have happened, what the sender is probably doing, and what cannot be true. Use moeten wel, zullen wel, vast and kan niet.",
   "sub": "Four to six sentences: at least one deduction about the past (moet + participle + hebben/zijn), one confident guess with zal wel or vast, one exclusion with kan niet, and one weaker speculation with waarschijnlijk.",
   "use": [
    "kloppen",
    "ongetwijfeld"
   ],
   "model": [
    "Hoi Lisa, wat vervelend dat je kaartje nooit is aangekomen! Het moet wel een vergissing zijn geweest. Tom moet het naar je oude adres hebben gestuurd, want je bent pas verhuisd. Hij heeft nog niet gereageerd, maar hij is waarschijnlijk druk, en na zijn werk zal hij wel moe zijn. Dat hij je vergeten is, kan niet kloppen: gisteren vroeg hij me nog hoe laat jij komt. Hij leest je bericht vast vanavond, en dan stuurt hij je ongetwijfeld meteen een nieuw kaartje.",
    "Moves from past deductions (moet … zijn geweest, moet … hebben gestuurd) through guesses to an exclusion, grading certainty with moet wel, ongetwijfeld, vast, zal wel, waarschijnlijk and kan niet."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Stijgen, dalen, verdubbelen: describing data and trends",
  "goal": "Describe figures, shares and trends precisely with stijgen, dalen, toenemen, krimpen, verdubbelen, procent, de helft, gemiddeld and ruim.",
  "can": [
   "I can state a trend in the present and the perfect: Het zeeniveau stijgt.; De prijzen zijn onlangs gedaald.",
   "I can give a share or an average: Slechts zestien procent van de leraren van deze school is vrouwelijk.; het gemiddeld aantal kinderen per gezin",
   "I can quantify a change: gedaald van 2 naar 1,5; met de helft verlaagd; 90 keer in omvang toegenomen; verdubbeld"
  ],
  "words": [
   [
    "stijgen",
    "to rise, to go up",
    "v"
   ],
   [
    "dalen",
    "to fall, to drop",
    "v"
   ],
   [
    "toenemen",
    "to increase",
    "v"
   ],
   [
    "krimpen",
    "to shrink",
    "v"
   ],
   [
    "verdubbelen",
    "to double",
    "v"
   ],
   [
    "verlagen",
    "to lower, to reduce",
    "v"
   ],
   [
    "gemiddeld",
    "average, on average",
    "adj"
   ],
   [
    "het procent",
    "per cent",
    "n"
   ],
   [
    "het aantal",
    "number (of)",
    "n"
   ],
   [
    "de helft",
    "half",
    "n"
   ],
   [
    "twee derde",
    "two thirds",
    "phrase"
   ],
   [
    "de bevolking",
    "population",
    "n"
   ],
   [
    "de levensduur",
    "lifespan",
    "n"
   ],
   [
    "de omvang",
    "size, extent",
    "n"
   ],
   [
    "ruim",
    "over, more than",
    "adv"
   ],
   [
    "slechts",
    "only, merely",
    "adv"
   ],
   [
    "flink",
    "considerably, sharply",
    "adv"
   ],
   [
    "plotseling",
    "suddenly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends: stijgen, dalen, procent and gemiddeld",
   "summary": "A trend verb takes the measured thing as its subject: De temperaturen zijn flink gedaald. (Temperatures have fallen sharply.)",
   "body": [
    "Rising is **stijgen**, falling is **dalen**; both are intransitive, so the thing measured is the subject. In the present they describe an ongoing trend: **Het zeeniveau stijgt.** (The sea level is rising.), **De benzineprijs stijgt.** (The price of petrol is going up.). In the perfect they take **zijn**: **De prijzen zijn gestegen.** (Prices have risen.), **De prijzen zijn onlangs gedaald.** (Prices have dropped recently.), **De criminaliteit is gedaald.** (Crime is down.). The simple past marks a single movement: **De temperatuur daalde plotseling.** (The temperature suddenly dropped.).",
    "Growth and decline of a quantity use **toenemen**, **groeien** and **krimpen**: **De stedelijke bevolking van Amerika neemt toe.** (The urban population of America is increasing.), **De bevolking van Zweden groeit.** (Sweden's population is growing.), **De Japanse bevolking krimpt.** (The Japanese population is shrinking.). Note the separable **toenemen**: **neemt toe** in the present, **toegenomen** in the perfect, as in **Vanaf toen is de Chinese economie 90 keer in omvang toegenomen.** (Since then, China's economic size has grown by 90 times.).",
    "Degree and direction are made precise with adverbs and prepositions. **flink** means 'considerably': **De temperaturen zijn flink gedaald.** (Temperatures have plummeted.). **van … naar** gives start and end point: **In dit land is het gemiddeld aantal kinderen per gezin gedaald van 2 naar 1,5.** (In this country the average number of children per family fell from 2 to 1.5.). **met** gives the size of the change: **De prijs van dit boek is met de helft verlaagd.** (The price of this book has been reduced by half.). Doubling is **verdubbelen**: **Dankzij de technische innovatie, is de maximale productie van de fabriek verdubbeld.** (Thanks to technological innovation, the factory's maximum output has doubled.).",
    "Shares are expressed with **procent van**, **de helft van** and **twee derde van**; the verb agrees with the share, usually singular: **Slechts zestien procent van de leraren van deze school is vrouwelijk.** (Only 16 percent of the teachers of this school are female.), **Ongeveer zeven procent van de bevolking van Guyana is moslim.** (About seven percent of Guyana's population is Muslim.), **De helft van de appels is rot.** (Half of the apples are rotten.), **Twee derde van het menselijk lichaam bestaat uit water.** (Two thirds of the human body is made up of water.). **slechts** stresses that a figure is low, **ongeveer** that it is approximate.",
    "Totals are hedged with **ruim** (over), **meer dan** (more than) and **ten minste** (at least): **In Nederland leven ruim 2,5 miljoen mensen onder de armoedegrens.** (In the Netherlands, over 2.5 million people live below the poverty line.), **China heeft meer dan een miljard inwoners.** (China has more than a billion inhabitants.), **Er zijn ten minste 15 mensen omgekomen en verwacht wordt dat dit aantal zal stijgen.** (At least 15 people have died, and this number is expected to rise.). Averages take **gemiddeld** or **gemiddelde**: **De gemiddelde levensduur is langer geworden.** (The average lifespan has increased.)."
   ],
   "ex": [
    [
     "Het zeeniveau stijgt.",
     "The sea level is rising."
    ],
    [
     "De prijzen zijn onlangs gedaald.",
     "Prices have dropped recently."
    ],
    [
     "De stedelijke bevolking van Amerika neemt toe.",
     "The urban population of America is increasing."
    ],
    [
     "In dit land is het gemiddeld aantal kinderen per gezin gedaald van 2 naar 1,5.",
     "In this country the average number of children per family fell from 2 to 1.5."
    ],
    [
     "Slechts zestien procent van de leraren van deze school is vrouwelijk.",
     "Only 16 percent of the teachers of this school are female."
    ],
    [
     "Dankzij de technische innovatie, is de maximale productie van de fabriek verdubbeld.",
     "Thanks to technological innovation, the factory's maximum output has doubled."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: The sea level is rising.",
     [
      "Het zeeniveau stijgt."
     ]
    ],
    [
     "Say in Dutch: Prices have dropped recently.",
     [
      "De prijzen zijn onlangs gedaald."
     ]
    ],
    [
     "Say in Dutch: The Japanese population is shrinking.",
     [
      "De Japanse bevolking krimpt."
     ]
    ],
    [
     "Say in Dutch: Temperatures have fallen sharply (use flink).",
     [
      "De temperaturen zijn flink gedaald."
     ]
    ],
    [
     "Say in Dutch: The price of this book has been reduced by half.",
     [
      "De prijs van dit boek is met de helft verlaagd."
     ]
    ],
    [
     "Say in Dutch: The average lifespan has increased (has become longer).",
     [
      "De gemiddelde levensduur is langer geworden."
     ]
    ]
   ],
   "mistake": [
    "De prijzen hebben gestegen.",
    "De prijzen zijn gestegen.",
    "stijgen and dalen form the perfect with zijn, like other verbs of change: zijn gestegen, zijn gedaald."
   ]
  },
  "dialogue": {
   "title": "De cijfers van dit jaar",
   "lines": [
    [
     "A",
     "De prijzen zijn gestegen.",
     "Prices have risen."
    ],
    [
     "B",
     "De benzineprijs stijgt.",
     "The price of petrol is going up."
    ],
    [
     "A",
     "De temperaturen zijn flink gedaald.",
     "Temperatures have fallen sharply."
    ],
    [
     "B",
     "De criminaliteit is gedaald.",
     "Crime is down."
    ],
    [
     "A",
     "De bevolking van Zweden groeit.",
     "Sweden's population is growing."
    ],
    [
     "B",
     "De Japanse bevolking krimpt.",
     "The Japanese population is shrinking."
    ],
    [
     "A",
     "De gemiddelde levensduur is langer geworden.",
     "The average lifespan has increased."
    ],
    [
     "B",
     "In Nederland leven ruim 2,5 miljoen mensen onder de armoedegrens.",
     "In the Netherlands, over 2.5 million people live below the poverty line."
    ]
   ],
   "qs": [
    {
     "q": "Which figure has fallen according to B?",
     "a": [
      "crime",
      "crime has gone down"
     ]
    },
    {
     "q": "Which population is shrinking?",
     "a": [
      "the Japanese population",
      "Japan's"
     ]
    },
    {
     "q": "How many people in the Netherlands live below the poverty line?",
     "a": [
      "over 2.5 million",
      "more than 2.5 million"
     ]
    }
   ]
  },
  "text": {
   "title": "Cijfers en trends",
   "kind": "Article",
   "paras": [
    [
     "In dit land is het gemiddeld aantal kinderen per gezin gedaald van 2 naar 1,5. De gemiddelde levensduur is langer geworden. De stedelijke bevolking van Amerika neemt toe.",
     "In this country the average number of children per family fell from 2 to 1.5. The average lifespan has increased. The urban population of America is increasing."
    ],
    [
     "Slechts zestien procent van de leraren van deze school is vrouwelijk. Ongeveer zeven procent van de bevolking van Guyana is moslim. Twee derde van het menselijk lichaam bestaat uit water.",
     "Only 16 percent of the teachers of this school are female. About seven percent of Guyana's population is Muslim. Two thirds of the human body is made up of water."
    ],
    [
     "Vanaf toen is de Chinese economie 90 keer in omvang toegenomen. Dankzij de technische innovatie, is de maximale productie van de fabriek verdubbeld. Er zijn ten minste 15 mensen omgekomen en verwacht wordt dat dit aantal zal stijgen.",
     "Since then, China's economic size has grown by 90 times. Thanks to technological innovation, the factory's maximum output has doubled. At least 15 people have died, and this number is expected to rise."
    ]
   ],
   "qs": [
    {
     "q": "From what to what did the average number of children per family fall?",
     "a": [
      "from 2 to 1.5",
      "2 to 1.5"
     ]
    },
    {
     "q": "What share of the school's teachers is female?",
     "a": [
      "only sixteen percent",
      "16 percent"
     ]
    },
    {
     "q": "By how much has the factory's maximum output changed?",
     "a": [
      "it has doubled",
      "doubled"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Summarise a set of figures in Dutch for a report (100–130 words): one quantity that has risen, one that has fallen (with start and end values or a share), one average, and one hedged total. Use stijgen, dalen, procent, gemiddeld and ruim precisely.",
   "sub": "Four to six sentences; perfect tense with zijn for completed changes (zijn gestegen, is gedaald), van … naar or met for the size of a change, a share with procent van and a singular verb, and a hedged total with ruim or meer dan.",
   "use": [
    "gemiddeld",
    "ruim"
   ],
   "model": [
    "In de afgelopen vijf jaar is het aantal leden van onze bibliotheek gestegen van 4.000 naar 5.000, een toename van 25 procent. Vooral onder jongeren was de groei groot: inmiddels is veertig procent van de leden jonger dan achttien jaar. Het aantal geleende boeken is daarentegen flink gedaald: vijf jaar geleden leende een lid gemiddeld twaalf boeken per jaar, nu zijn dat er nog maar negen. De kosten zijn in dezelfde periode met tien procent gestegen, vooral doordat de energieprijzen hoger zijn geworden. In totaal kwamen er vorig jaar ruim 60.000 bezoekers. Daaruit blijkt dat de bibliotheek niet alleen meer een plek is om boeken te lenen, maar ook om te studeren en anderen te ontmoeten.",
    "Each figure is stated precisely: start and end values (van … naar), the size of a change (met tien procent), a share with its singular verb, an average and a hedged total with ruim. The figures are invented for the exercise."
   ]
  }
 }
]);
