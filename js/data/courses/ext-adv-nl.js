import { advBlock } from './_adv.js';

// Dutch B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NL = advBlock('nl', 32, [
 {
  "level": "B1",
  "title": "Heb je ooit…? Experiences so far",
  "goal": "Ask and talk about life experiences and about what has or has not happened yet, using ooit, nog nooit, al eens, al and nog niet with the perfect tense.",
  "can": [
   "Ask about experiences with Heb je ooit …? and Heb je al eens …?",
   "Say what you have never done: Ik heb nog nooit …, Ik ben nog nooit in … geweest",
   "Use al and nog niet: Hij is al weg; Ik heb het nog niet nodig"
  ],
  "words": [
   [
    "ooit",
    "ever",
    "adv"
   ],
   [
    "nog nooit",
    "never (up to now)",
    "phrase"
   ],
   [
    "al eens",
    "ever, at some point",
    "phrase"
   ],
   [
    "insecten",
    "insects",
    "n"
   ],
   [
    "gegeten",
    "eaten",
    "v"
   ],
   [
    "gebeten",
    "bitten",
    "v"
   ],
   [
    "regenboog",
    "rainbow",
    "n"
   ],
   [
    "Engeland",
    "England",
    "n"
   ],
   [
    "koe",
    "cow",
    "n"
   ],
   [
    "echte",
    "real",
    "adj"
   ],
   [
    "bananentaart",
    "banana pie",
    "n"
   ],
   [
    "aangeboden",
    "offered",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences: ooit, nog nooit, al and nog niet",
   "summary": "To ask about an experience, put ooit into a perfect-tense question: **Heb je ooit insecten gegeten?** (Have you ever eaten insects?)",
   "body": [
    "**ooit** means \"ever\". It goes into the middle of a perfect-tense question, after the subject or object, while the participle stays at the end: **Heb je ooit insecten gegeten?** (Have you ever eaten insects?) and **Heeft uw hond ooit iemand gebeten?** (Has your dog ever bitten anybody?)",
    "**nog nooit** means \"never (so far)\" and is the usual answer to an ooit question. It takes the same position: **Ik heb nog nooit een regenboog gezien.** (I've never seen a rainbow.) With verbs that take zijn, such as zijn itself, the perfect uses **ben** and **geweest**: **Ik ben nog nooit in Engeland geweest.** (I have never been to England.)",
    "**al eens** is a common alternative to ooit in questions: **Heb je al eens bananentaart gegeten?** (Have you ever eaten a banana pie?) On its own, **al** means \"already\": **Hij is al weg.** (He's already left.) and **Het is al laat.** (It's already late.)",
    "**nog niet** means \"not yet\". It comes before the participle or the last part of the sentence: **Ik heb daarvoor mijn excuses nog niet aangeboden.** (I haven't yet apologized for doing that.) and **Ik heb het nog niet nodig.** (I don't need it yet.)"
   ],
   "ex": [
    [
     "Heb je ooit insecten gegeten?",
     "Have you ever eaten insects?"
    ],
    [
     "Heeft uw hond ooit iemand gebeten?",
     "Has your dog ever bitten anybody?"
    ],
    [
     "Ik heb nog nooit een regenboog gezien.",
     "I've never seen a rainbow."
    ],
    [
     "Ik ben nog nooit in Engeland geweest.",
     "I have never been to England."
    ],
    [
     "Heb je al eens bananentaart gegeten?",
     "Have you ever eaten a banana pie?"
    ],
    [
     "Ik heb daarvoor mijn excuses nog niet aangeboden.",
     "I haven't yet apologized for doing that."
    ]
   ],
   "drills": [
    [
     "Say in Dutch, to a friend: Have you ever eaten insects?",
     [
      "Heb je ooit insecten gegeten?",
      "Heb je al eens insecten gegeten?"
     ]
    ],
    [
     "Say in Dutch: I have never been to England.",
     [
      "Ik ben nog nooit in Engeland geweest."
     ]
    ],
    [
     "Say in Dutch: I've never seen a rainbow.",
     [
      "Ik heb nog nooit een regenboog gezien."
     ]
    ],
    [
     "Say in Dutch: He's already left.",
     [
      "Hij is al weg."
     ]
    ],
    [
     "Say in Dutch: I don't need it yet.",
     [
      "Ik heb het nog niet nodig."
     ]
    ],
    [
     "Say in Dutch, politely (uw): Has your dog ever bitten anybody?",
     [
      "Heeft uw hond ooit iemand gebeten?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Heb je ooit…?",
   "lines": [
    [
     "A",
     "Heb je ooit insecten gegeten?",
     "Have you ever eaten insects?"
    ],
    [
     "B",
     "Nee, nog nooit. En jij?",
     "No, never. And you?"
    ],
    [
     "A",
     "Ja, één keer. Heb je al eens bananentaart gegeten?",
     "Yes, once. Have you ever eaten banana pie?"
    ],
    [
     "B",
     "Ja, dat wel. Maar ik heb nog nooit een echte koe gezien.",
     "Yes, that I have. But I've never seen a real cow."
    ],
    [
     "A",
     "Echt niet? Ben je nog nooit op een boerderij geweest?",
     "Really not? Have you never been on a farm?"
    ],
    [
     "B",
     "Nee. Ik ben ook nog nooit in Engeland geweest.",
     "No. I've never been to England either."
    ],
    [
     "A",
     "Dan moeten we samen gaan!",
     "Then we have to go together!"
    ],
    [
     "B",
     "Goed idee! Maar het is al laat.",
     "Good idea! But it's already late."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever eaten insects?",
     "a": [
      "No",
      "No, never"
     ]
    },
    {
     "q": "What has B never seen?",
     "a": [
      "A real cow",
      "a cow"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Het is kapot: complaints and solutions",
  "goal": "Make a complaint in a shop or service: say what is wrong and ask for a repair, an exchange or your money back.",
  "can": [
   "Say what is wrong: Deze douche is kapot",
   "Ask politely with Ik zou graag … ruilen and Ik zou graag de manager willen spreken",
   "Ask for a solution: Kunnen jullie … repareren?, Ik moet mijn fiets laten repareren, We willen ons geld terug"
  ],
  "words": [
   [
    "kapot",
    "broken",
    "adj"
   ],
   [
    "repareren",
    "to repair",
    "v"
   ],
   [
    "ruilen",
    "to exchange",
    "v"
   ],
   [
    "terugbetaling",
    "refund",
    "n"
   ],
   [
    "klaagde",
    "complained",
    "v"
   ],
   [
    "klachten",
    "complaints",
    "n"
   ],
   [
    "oplossing",
    "solution",
    "n"
   ],
   [
    "manager",
    "manager",
    "n"
   ],
   [
    "bestelling",
    "order",
    "n"
   ],
   [
    "douche",
    "shower",
    "n"
   ],
   [
    "hemd",
    "shirt",
    "n"
   ],
   [
    "lekke band",
    "flat tyre",
    "phrase"
   ],
   [
    "geld terug",
    "money back",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Complaints, repairs and refunds",
   "summary": "A complaint starts by saying what is wrong, for example **Deze douche is kapot.** (This shower is broken.)",
   "body": [
    "Say what is wrong with **zijn** + **kapot** (broken): **Onze televisie is kapot.** (Our TV is broken.) and **Deze douche is kapot.** (This shower is broken.) After zijn the adjective has no ending; before a noun it takes -e, as in the B1 adjective rule: **je kapotte telefoon** in **Ik denk niet dat ik in staat zal zijn om je kapotte telefoon te maken.** (I don't think I'll be able to fix your broken phone.)",
    "Ask for a repair with **kunnen** + infinitive at the end: **Kunnen jullie mijn lekke band nu repareren?** (Can you fix my broken tire now?) To say that you are having something repaired by someone else, use **laten** + infinitive: **Ik moet mijn fiets laten repareren.** (I must have my bicycle repaired.)",
    "**Ik zou graag** … makes a request polite; the infinitive goes to the very end: **Ik zou graag dit hemd, dat ik gisteren gekocht heb, ruilen.** (I would like to exchange this shirt that I bought yesterday.) The same pattern asks for someone in charge: **Ik zou graag de manager willen spreken.**",
    "To ask for money back say **We willen ons geld terug.** (We want our money back.) In writing: **Stuur me alstublieft een terugbetaling.** (Please send me a refund.) To report a complaint, use **klagen over**: **Tom klaagde over de warmte.** (Tom complained about the heat.)"
   ],
   "ex": [
    [
     "Deze douche is kapot.",
     "This shower is broken."
    ],
    [
     "Kunnen jullie mijn lekke band nu repareren?",
     "Can you fix my flat tyre now?"
    ],
    [
     "Ik moet mijn fiets laten repareren.",
     "I must have my bicycle repaired."
    ],
    [
     "Ik zou graag dit hemd, dat ik gisteren gekocht heb, ruilen.",
     "I would like to exchange this shirt that I bought yesterday."
    ],
    [
     "We willen ons geld terug.",
     "We want our money back."
    ],
    [
     "Stuur me alstublieft een terugbetaling.",
     "Please send me a refund."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: This shower is broken.",
     [
      "Deze douche is kapot."
     ]
    ],
    [
     "Say in Dutch: We want our money back.",
     [
      "We willen ons geld terug.",
      "Wij willen ons geld terug."
     ]
    ],
    [
     "Say in Dutch: I must have my bicycle repaired.",
     [
      "Ik moet mijn fiets laten repareren."
     ]
    ],
    [
     "Say in Dutch, politely: Please send me a refund.",
     [
      "Stuur me alstublieft een terugbetaling."
     ]
    ],
    [
     "Say in Dutch: Tom complained about the heat.",
     [
      "Tom klaagde over de warmte."
     ]
    ],
    [
     "Say in Dutch, politely (uw): Check your order.",
     [
      "Controleer uw bestelling."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aan de balie",
   "lines": [
    [
     "A",
     "Goedemiddag, wat kan ik voor u doen?",
     "Good afternoon, what can I do for you?"
    ],
    [
     "B",
     "Ik zou graag dit hemd, dat ik gisteren gekocht heb, ruilen.",
     "I would like to exchange this shirt that I bought yesterday."
    ],
    [
     "A",
     "Wat is het probleem?",
     "What is the problem?"
    ],
    [
     "B",
     "Het is te klein.",
     "It's too small."
    ],
    [
     "A",
     "Wilt u een ander hemd of uw geld terug?",
     "Would you like another shirt or your money back?"
    ],
    [
     "B",
     "Ik wil mijn geld terug, alstublieft.",
     "I want my money back, please."
    ],
    [
     "A",
     "Geen probleem. U krijgt uw geld terug.",
     "No problem. You'll get your money back."
    ],
    [
     "B",
     "Dank u wel. Dat is een goede oplossing.",
     "Thank you. That's a good solution."
    ]
   ],
   "qs": [
    {
     "q": "Why does B want to return the shirt?",
     "a": [
      "It is too small",
      "too small"
     ]
    },
    {
     "q": "What does B choose?",
     "a": [
      "The money back",
      "a refund",
      "money back"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an email (50–80 words) to a shop about something you bought that is broken. Say what you bought and when, what is wrong with it, and what solution you want: a repair, an exchange or your money back.",
   "sub": "A greeting, the product and when you bought it, the problem with kapot, a polite request with Ik zou graag …, and one clear solution.",
   "use": [
    "kapot",
    "repareren",
    "terugbetaling"
   ],
   "model": [
    "Geachte heer, mevrouw, vorige week heb ik bij u een telefoon gekocht. Sinds gisteren is hij kapot: het scherm blijft zwart en ik kan niemand bellen. Ik heb de telefoon niet laten vallen. Kunt u hem deze week repareren? Als dat niet lukt, zou ik graag een terugbetaling willen. Ik heb de bon nog en kan zaterdag naar de winkel komen. Met vriendelijke groet, Anna de Vries",
    "The model names the product and time, states the fault with kapot, asks for a repair first and politely requests a refund as the alternative."
   ]
  },
  "situations": [
   {
    "prompt": "You are in a shop and politely ask to swap a shirt you bought yesterday.",
    "criteria": [
     "Opens with Ik zou graag",
     "Puts the infinitive at the very end"
    ],
    "model": [
     "Ik zou graag dit hemd, dat ik gisteren gekocht heb, ruilen.",
     "I would like to exchange this shirt that I bought yesterday."
    ],
    "evidence": [
     "Ik zou graag dit hemd, dat ik gisteren gekocht heb, ruilen.",
     "I would like to exchange this shirt that I bought yesterday."
    ]
   },
   {
    "prompt": "You write to a company and politely ask them to send you a refund.",
    "criteria": [
     "Includes the polite word alstublieft",
     "Uses the written imperative Stuur"
    ],
    "model": [
     "Stuur me alstublieft een terugbetaling.",
     "Please send me a refund."
    ],
    "evidence": [
     "Stuur me alstublieft een terugbetaling.",
     "Please send me a refund."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Je hoeft niet te …: no need, and advice",
  "goal": "Say that something is not necessary with hoeven niet te, and give advice with zou moeten and kunt beter.",
  "can": [
   "Say there is no need: Je hoeft niet zenuwachtig te zijn",
   "Use hoeven with geen and reflexives: Ik hoef geen bril meer te dragen; Je hoeft je niet te haasten",
   "Give advice with Je zou moeten … and Je kunt beter …"
  ],
  "words": [
   [
    "hoeft",
    "needs to (with niet: doesn't have to)",
    "v"
   ],
   [
    "haasten",
    "to hurry (zich haasten)",
    "v"
   ],
   [
    "zorgen",
    "worries (zich zorgen maken: to worry)",
    "n"
   ],
   [
    "bril",
    "glasses",
    "n"
   ],
   [
    "meteen",
    "immediately",
    "adv"
   ],
   [
    "genoeg tijd",
    "plenty of time",
    "phrase"
   ],
   [
    "kalmeren",
    "to calm down",
    "v"
   ],
   [
    "adviseert",
    "advises",
    "v"
   ],
   [
    "verklaren",
    "to explain",
    "v"
   ],
   [
    "dat hoeft niet",
    "that isn't necessary",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "No need to: hoeven niet te, and giving advice",
   "summary": "To say something is not necessary, use hoeven with niet and te: **Je hoeft niet zenuwachtig te zijn.** (You don't have to be nervous.)",
   "body": [
    "**hoeven** + **niet** + **te** + infinitive means \"not have to\": **Je hoeft niet zenuwachtig te zijn.** (You don't have to be nervous.) As with other te-infinitives, te goes between a separable prefix and the verb: **Tom hoeft zijn schoenen niet uit te doen.** (Tom doesn't need to take his shoes off.) As a short answer, say **Nee, dat hoeft niet.**",
    "When the thing you don't need is a noun, use **geen** instead of niet: **Ik hoef geen bril meer te dragen.** (I don't have to wear glasses anymore.) A reflexive pronoun stays close to hoeft: **Tom hoeft zich geen zorgen te maken.** (Tom doesn't have to worry.) and **Je hoeft je niet te haasten.** (There's no need to hurry.)",
    "Compare **moeten**, which takes a bare infinitive without te: **Je moet betalen.** (You must pay.) For \"don't have to\", Dutch uses hoeven niet te, as all the examples above show: **Sami hoeft zichzelf niet te verklaren.** (Sami doesn't need to explain himself.)",
    "To give advice, use **zou moeten** + infinitive: **Je zou moeten slapen.** (You should sleep.) and **Je zou moeten gaan wandelen. Dat zal je kalmeren.** (You should go for a walk. That'll calm you down.) **Je kunt beter** … also recommends something: **Je kunt beter doen wat je advocaat adviseert.** (It's better for you to do what your lawyer advises.)"
   ],
   "ex": [
    [
     "Je hoeft niet zenuwachtig te zijn.",
     "You don't have to be nervous."
    ],
    [
     "Tom hoeft zich geen zorgen te maken.",
     "Tom doesn't have to worry."
    ],
    [
     "Ik hoef geen bril meer te dragen.",
     "I don't have to wear glasses anymore."
    ],
    [
     "Je hoeft niet nu meteen weg te gaan.",
     "You don't need to leave immediately."
    ],
    [
     "Je zou moeten gaan wandelen. Dat zal je kalmeren.",
     "You should go for a walk. That'll calm you down."
    ]
   ],
   "drills": [
    [
     "Say in Dutch, to one person (je): You don't have to be nervous.",
     [
      "Je hoeft niet zenuwachtig te zijn."
     ]
    ],
    [
     "Say in Dutch: Tom doesn't have to worry.",
     [
      "Tom hoeft zich geen zorgen te maken."
     ]
    ],
    [
     "Say in Dutch: I don't have to wear glasses anymore.",
     [
      "Ik hoef geen bril meer te dragen."
     ]
    ],
    [
     "Say in Dutch, to one person (je): There's no need to hurry.",
     [
      "Je hoeft je niet te haasten."
     ]
    ],
    [
     "Say in Dutch, to one person (je): You should sleep.",
     [
      "Je zou moeten slapen."
     ]
    ],
    [
     "Say in Dutch, to one person (je): You don't need to leave immediately.",
     [
      "Je hoeft niet nu meteen weg te gaan."
     ]
    ]
   ],
   "mistake": [
    "Je hoeft niet zenuwachtig zijn.",
    "Je hoeft niet zenuwachtig te zijn.",
    "hoeven always needs te before the infinitive, unlike moeten (Je moet betalen)."
   ]
  },
  "dialogue": {
   "title": "De avond voor het examen",
   "lines": [
    [
     "A",
     "Morgen heb ik mijn examen. Ik ben zo zenuwachtig.",
     "Tomorrow I have my exam. I'm so nervous."
    ],
    [
     "B",
     "Je hoeft niet zenuwachtig te zijn. Je hebt goed gestudeerd.",
     "You don't have to be nervous. You've studied well."
    ],
    [
     "A",
     "Moet ik vanavond nog alles lezen?",
     "Do I still have to read everything tonight?"
    ],
    [
     "B",
     "Nee, dat hoeft niet. Je zou moeten slapen.",
     "No, that isn't necessary. You should sleep."
    ],
    [
     "A",
     "Maar ik heb nog zoveel te doen!",
     "But I still have so much to do!"
    ],
    [
     "B",
     "Je hoeft je niet te haasten. We hebben genoeg tijd.",
     "There's no need to hurry. We have plenty of time."
    ],
    [
     "A",
     "Misschien heb je gelijk.",
     "Maybe you're right."
    ],
    [
     "B",
     "Je zou moeten gaan wandelen. Dat zal je kalmeren.",
     "You should go for a walk. That'll calm you down."
    ]
   ],
   "qs": [
    {
     "q": "Why is A nervous?",
     "a": [
      "Because of the exam tomorrow",
      "an exam tomorrow"
     ]
    },
    {
     "q": "What does B advise A to do tonight?",
     "a": [
      "To sleep",
      "sleep",
      "go for a walk"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Volgens getuigen: journalistic Dutch",
  "goal": "Read and write news reports that attribute every claim to a source with volgens, aldus, verklaarde, meldde and the impersonal er werd gemeld.",
  "can": [
   "Attribute claims with volgens + source and close a quotation with aldus + speaker",
   "Report with verklaarde dat and meldde dat, and impersonally with Er werd gemeld dat … and Er zijn … gemeld",
   "Recognise the news hedges naar verwachting and tot nu toe"
  ],
  "words": [
   [
    "getuigen",
    "witnesses",
    "n"
   ],
   [
    "aldus",
    "according to (closing a quotation)",
    "adv"
   ],
   [
    "verklaarde",
    "stated, said",
    "v"
   ],
   [
    "meldde",
    "reported",
    "v"
   ],
   [
    "gemeld",
    "reported",
    "v"
   ],
   [
    "persbureau",
    "news agency",
    "n"
   ],
   [
    "naar verwachting",
    "as expected, is expected to",
    "phrase"
   ],
   [
    "tot nu toe",
    "so far",
    "phrase"
   ],
   [
    "verwondingen",
    "injuries",
    "n"
   ],
   [
    "doodsoorzaak",
    "cause of death",
    "n"
   ],
   [
    "gaslek",
    "gas leak",
    "n"
   ],
   [
    "explosie",
    "explosion",
    "n"
   ]
  ],
  "grammar": {
   "title": "Attributing sources in news reports",
   "summary": "News Dutch ties every claim to its source, as in **De politie verklaarde dat het lichaam er ongeveer een dag had gelegen.** (Police said that the body had been there for about a day.)",
   "body": [
    "**volgens** + source opens many news sentences. Because the volgens-phrase fills the first position, the finite verb comes next and the subject follows: **Volgens getuigen reed de bus op zaterdag om 1.15 uur door een groen stoplicht toen de auto voor de bus een bocht maakte.** (According to witnesses, the bus was going through a green light at 1:15 a.m. Saturday when the car made a turn in front of it.)",
    "A direct quotation in a report often ends with **aldus** + speaker instead of zei: **\"Dit ziet er best interessant uit,\" aldus Hiroshi.** (\"This looks pretty interesting,\" Hiroshi says.) Written news uses the same closing formula with titles: **aldus de heer Costello**.",
    "Reporting verbs such as **verklaren** and **melden** introduce a dat-clause with the verb at the end; an event before the report goes into the past perfect: **De politie verklaarde dat het lichaam er ongeveer een dag had gelegen.** and **Het Chinese persbureau Xinhua meldde eerder nog dat een vliegtuig was gekaapt.** (Earlier the Chinese news agency Xinhua reported a plane to be hijacked.)",
    "When no single source is named, reports use the passive of melden: **Er werd gemeld dat de doodsoorzaak galwegkanker was.** (The cause of death was announced as bile duct cancer.) and **Er zijn geen ernstige verwondingen gemeld.** Hedges mark what is not yet certain: **tot nu toe** (so far) and **naar verwachting** (is expected to): **De rechter zal naar verwachting vandaag uitspraak doen in de zaak.** (The judge is expected to give a decision today on the case.)"
   ],
   "ex": [
    [
     "De politie verklaarde dat het lichaam er ongeveer een dag had gelegen.",
     "Police said that the body had been there for about a day."
    ],
    [
     "Het Chinese persbureau Xinhua meldde eerder nog dat een vliegtuig was gekaapt.",
     "Earlier the Chinese news agency Xinhua reported that a plane had been hijacked."
    ],
    [
     "\"Dit ziet er best interessant uit,\" aldus Hiroshi.",
     "\"This looks pretty interesting,\" Hiroshi says."
    ],
    [
     "Er werd gemeld dat de doodsoorzaak galwegkanker was.",
     "The cause of death was announced as bile duct cancer."
    ],
    [
     "Wetenschappers zeggen dat door de botsing een enorme explosie is ontstaan.",
     "Scientists say the collision caused an enormous explosion."
    ],
    [
     "De rechter zal naar verwachting vandaag uitspraak doen in de zaak.",
     "The judge is expected to give a decision today on the case."
    ]
   ],
   "drills": [
    [
     "Say in Dutch, newspaper style with verklaarde: Police said that the body had been there for about a day.",
     [
      "De politie verklaarde dat het lichaam er ongeveer een dag had gelegen."
     ]
    ],
    [
     "Write as a news quotation closed with aldus: \"This looks pretty interesting,\" Hiroshi says.",
     [
      "\"Dit ziet er best interessant uit,\" aldus Hiroshi."
     ]
    ],
    [
     "Say in Dutch with naar verwachting: The judge is expected to give a decision today on the case.",
     [
      "De rechter zal naar verwachting vandaag uitspraak doen in de zaak."
     ]
    ],
    [
     "Say in Dutch: Scientists say the collision caused an enormous explosion.",
     [
      "Wetenschappers zeggen dat door de botsing een enorme explosie is ontstaan."
     ]
    ],
    [
     "Say in Dutch with meldde: Earlier the Chinese news agency Xinhua reported that a plane had been hijacked.",
     [
      "Het Chinese persbureau Xinhua meldde eerder nog dat een vliegtuig was gekaapt."
     ]
    ],
    [
     "Say in Dutch, passive: The first cases of the disease this season were reported at the end of July.",
     [
      "De eerste gevallen van de ziekte werden dit seizoen aan het einde van juli gemeld."
     ]
    ]
   ],
   "mistake": [
    "Volgens getuigen de bus reed door een groen stoplicht.",
    "Volgens getuigen reed de bus door een groen stoplicht.",
    "A volgens-phrase fills the first position, so the finite verb (reed) must come next and the subject follows it."
   ]
  },
  "dialogue": {
   "title": "Op de redactie",
   "lines": [
    [
     "A",
     "Heb je het bericht over de explosie al gelezen?",
     "Have you read the report about the explosion yet?"
    ],
    [
     "B",
     "Ja. Volgens de politie zijn er geen ernstige verwondingen.",
     "Yes. According to the police there are no serious injuries."
    ],
    [
     "A",
     "We moeten de bron noemen. Wie heeft dat gezegd?",
     "We have to name the source. Who said that?"
    ],
    [
     "B",
     "De politie verklaarde dat niemand gewond was.",
     "The police stated that nobody was injured."
    ],
    [
     "A",
     "Goed. En wat zeggen de wetenschappers?",
     "Good. And what do the scientists say?"
    ],
    [
     "B",
     "Wetenschappers zeggen dat door de botsing een enorme explosie is ontstaan.",
     "Scientists say the collision caused an enormous explosion."
    ],
    [
     "A",
     "Schrijf dan: Er zijn geen ernstige verwondingen gemeld.",
     "Then write: No serious injuries have been reported."
    ],
    [
     "B",
     "Prima. Ik kan mijn bronnen niet onthullen, maar deze wel.",
     "Fine. I can't reveal my sources, but this one I can."
    ]
   ],
   "qs": [
    {
     "q": "Who is the source for the information about injuries?",
     "a": [
      "The police",
      "police"
     ]
    },
    {
     "q": "Which sentence does A want in the report?",
     "a": [
      "No serious injuries have been reported",
      "Er zijn geen ernstige verwondingen gemeld"
     ]
    }
   ]
  },
  "text": {
   "title": "Kort nieuws",
   "kind": "Article",
   "paras": [
    [
     "De politie onderzoekt de oorzaak van het ongeval. Volgens getuigen reed de bus op zaterdag om 1.15 uur door een groen stoplicht toen de auto voor de bus een bocht maakte.",
     "The police are investigating the cause of the accident. According to witnesses, the bus was going through a green light at 1:15 a.m. on Saturday when the car in front of it made a turn."
    ],
    [
     "Het Chinese persbureau Xinhua meldde eerder nog dat een vliegtuig was gekaapt. Xinhua heeft gemeld dat onderzoekers van de overheid woensdag twee 'zwarte dozen' met vluchtrecorders terug hebben gevonden.",
     "Earlier the Chinese news agency Xinhua reported that a plane had been hijacked. Xinhua reported that government investigators recovered two 'black box' flight recorders on Wednesday."
    ],
    [
     "Toen een buurtbewoner een gaslek meldde, ging een ambtenaar van het gasbedrijf direct naar de plek toe. Er zijn geen ernstige verwondingen gemeld, maar op zijn minst vijf mensen die aanwezig waren tijdens de explosie vertonen shocksymptomen en worden hiervoor behandeld.",
     "When a neighbour reported a gas leak, an official of the gas company went straight to the scene. No serious injuries were reported, but at least five people present at the time of the explosion show symptoms of shock and are being treated for them."
    ]
   ],
   "qs": [
    {
     "q": "According to whom did the bus go through a green light?",
     "a": [
      "Witnesses",
      "according to witnesses"
     ]
    },
    {
     "q": "What did Xinhua report earlier?",
     "a": [
      "That a plane had been hijacked",
      "a hijacked plane"
     ]
    },
    {
     "q": "Were serious injuries reported after the explosion?",
     "a": [
      "No",
      "No, none"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report about a local incident (an accident, a gas leak or a storm). Attribute every claim to a source: use volgens, a reporting verb with dat, an impersonal passive with gemeld, and close with what the police or authorities are doing.",
   "sub": "A neutral headline-style opening, at least one volgens-sentence with correct inversion, verklaarde dat or meldde dat with the verb at the end, Er zijn … gemeld, and no claims without a source.",
   "use": [
    "getuigen",
    "verklaarde",
    "gemeld"
   ],
   "model": [
    "Explosie na gaslek, geen ernstig gewonden. In een woonwijk heeft zich gisteravond volgens de politie een zware explosie voorgedaan. Een buurtbewoner meldde rond acht uur dat hij gas rook, waarna het gasbedrijf naar eigen zeggen direct een medewerker stuurde. Volgens getuigen was er kort daarna een enorme knal en stond een leeg huis binnen enkele minuten in brand. Er zijn geen ernstige verwondingen gemeld. Wel verklaarde de brandweer dat vijf mensen ter plaatse voor shock zijn behandeld. Een woordvoerder van de gemeente meldde dat twaalf gezinnen de nacht bij familie of in een hotel hebben doorgebracht. Over de oorzaak is volgens de politie nog niets bekend. Zij onderzoekt de zaak samen met het gasbedrijf en vraagt getuigen om zich te melden.",
    "Every fact is tied to a source (de politie, getuigen, de brandweer, een woordvoerder) or reported impersonally with er zijn … gemeld, and the volgens-sentences keep verb-second order."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Schuldig bevonden: the language of courts and administration",
  "goal": "Understand and use the fixed expressions of courts, laws and official applications, and spell their participles correctly.",
  "can": [
   "Use courtroom formulas: voor de rechtbank verschijnen, schuldig bevonden, beschuldigd van, uitspraak doen",
   "Talk about laws and decisions: De wet treedt in werking; of … al dan niet …",
   "Use administrative language: een aanvraag indienen, with the participle ingediend"
  ],
  "words": [
   [
    "rechter",
    "judge",
    "n"
   ],
   [
    "rechtbank",
    "court",
    "n"
   ],
   [
    "advocaat",
    "lawyer",
    "n"
   ],
   [
    "cliënt",
    "client",
    "n"
   ],
   [
    "schuldig",
    "guilty",
    "adj"
   ],
   [
    "onschuldig",
    "innocent",
    "adj"
   ],
   [
    "beschuldigd",
    "accused",
    "v"
   ],
   [
    "oordeel",
    "judgement, decision",
    "n"
   ],
   [
    "uitspraak",
    "ruling, verdict",
    "n"
   ],
   [
    "wet",
    "law",
    "n"
   ],
   [
    "aanvraag",
    "application",
    "n"
   ],
   [
    "ingediend",
    "submitted",
    "v"
   ],
   [
    "al dan niet",
    "whether or not",
    "phrase"
   ],
   [
    "definitief",
    "final",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Courtroom and legal register",
   "summary": "Legal Dutch uses fixed formulas such as **Tom is nog niet schuldig bevonden.** (Tom hasn't been proven guilty yet.)",
   "body": [
    "Court reporting has its own verbs and set phrases. A defendant **verschijnt voor de rechtbank**: **Tom verscheen vandaag voor de rechtbank.** (Tom appeared in court today.) The judge's decision is **het oordeel** or **de uitspraak**: **Het oordeel van de rechter is definitief.** (The judge's decision is final.) and **De rechter zal naar verwachting vandaag uitspraak doen in de zaak.**",
    "Guilt is expressed with the formula **schuldig bevonden** (found guilty), a passive with zijn: **Tom is nog niet schuldig bevonden.** (Tom hasn't been proven guilty yet.) An accusation uses **beschuldigen van**, with van split off as a pronominal adverb: **Tom is nog nergens van beschuldigd.** (Tom hasn't yet been accused of anything.) The lawyer's role is put like this: **Het werk van een advocaat is om te bewijzen dat zijn cliënt onschuldig is.** (The job of a lawyer is to prove his client is innocent.)",
    "**al dan niet** is the formal \"whether or not\". It sits inside an of-clause, and the whole of-clause can be the subject of the sentence, with the main verb after it: **Of hij al dan niet zal worden vrijgelaten hangt af van de beslissing van de rechter.** (Whether he shall be finally left free depends on the decision of the judge.)",
    "Laws **treden in werking** (come into effect): **De wet treedt in werking.** Administrative Dutch speaks of **een aanvraag indienen** (submit an application): **Ik heb de aanvraag zelf ingediend.** (I submitted the application myself.) Note the spelling of the participle: the stem dien- does not end in t, k, f, s, ch or p, so the participle ends in -d."
   ],
   "ex": [
    [
     "Tom verscheen vandaag voor de rechtbank.",
     "Tom appeared in court today."
    ],
    [
     "Tom is nog niet schuldig bevonden.",
     "Tom hasn't been proven guilty yet."
    ],
    [
     "Het oordeel van de rechter is definitief.",
     "The judge's decision is final."
    ],
    [
     "Of hij al dan niet zal worden vrijgelaten hangt af van de beslissing van de rechter.",
     "Whether or not he will be released depends on the decision of the judge."
    ],
    [
     "De wet treedt in werking.",
     "The law comes into effect."
    ],
    [
     "Ik heb de aanvraag zelf ingediend.",
     "I submitted the application myself."
    ]
   ],
   "drills": [
    [
     "Say in Dutch: The judge's decision is final.",
     [
      "Het oordeel van de rechter is definitief."
     ]
    ],
    [
     "Say in Dutch: Tom hasn't been proven guilty yet.",
     [
      "Tom is nog niet schuldig bevonden."
     ]
    ],
    [
     "Say in Dutch: The law comes into effect.",
     [
      "De wet treedt in werking."
     ]
    ],
    [
     "Say in Dutch: I submitted the application myself.",
     [
      "Ik heb de aanvraag zelf ingediend."
     ]
    ],
    [
     "Say in Dutch: Tom appeared in court today.",
     [
      "Tom verscheen vandaag voor de rechtbank."
     ]
    ],
    [
     "Say in Dutch: Tom hasn't yet been accused of anything.",
     [
      "Tom is nog nergens van beschuldigd."
     ]
    ]
   ],
   "mistake": [
    "Ik heb de aanvraag zelf ingedient.",
    "Ik heb de aanvraag zelf ingediend.",
    "The stem dien- does not end in t, k, f, s, ch or p, so the participle of indienen is spelled with -d: ingediend."
   ]
  },
  "dialogue": {
   "title": "Bij de advocaat",
   "lines": [
    [
     "A",
     "Goedemorgen. Ik heb alle documenten gelezen.",
     "Good morning. I've read all the documents."
    ],
    [
     "B",
     "Raak ik mijn licentie kwijt?",
     "Am I going to lose my licence?"
    ],
    [
     "A",
     "U bent nog nergens van beschuldigd.",
     "You haven't been accused of anything yet."
    ],
    [
     "B",
     "Maar morgen moet ik voor de rechtbank verschijnen.",
     "But tomorrow I have to appear in court."
    ],
    [
     "A",
     "Dat klopt. Het werk van een advocaat is om te bewijzen dat zijn cliënt onschuldig is.",
     "That's right. The job of a lawyer is to prove his client is innocent."
    ],
    [
     "B",
     "En als de rechter tegen mij beslist?",
     "And if the judge decides against me?"
    ],
    [
     "A",
     "Of u al dan niet een boete krijgt, hangt af van de beslissing van de rechter.",
     "Whether or not you get a fine depends on the judge's decision."
    ],
    [
     "B",
     "Dan wachten we af.",
     "Then we'll wait and see."
    ]
   ],
   "qs": [
    {
     "q": "Has B been accused of anything?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "What does a possible fine depend on?",
     "a": [
      "The judge's decision",
      "the decision of the judge"
     ]
    }
   ]
  },
  "text": {
   "title": "Een dag in de rechtbank",
   "kind": "Article",
   "paras": [
    [
     "Tom verscheen vandaag voor de rechtbank. Hij is nog niet schuldig bevonden.",
     "Tom appeared in court today. He has not yet been found guilty."
    ],
    [
     "De rechter zal naar verwachting vandaag uitspraak doen in de zaak. Of hij al dan niet zal worden vrijgelaten hangt af van de beslissing van de rechter.",
     "The judge is expected to give a decision today on the case. Whether or not he will be released depends on the decision of the judge."
    ],
    [
     "Tom belde zijn advocaat. Aan het einde van de dag deed de rechter uitspraak: Tom is onschuldig. Het oordeel van de rechter is definitief.",
     "Tom called his lawyer. At the end of the day the judge gave the ruling: Tom is innocent. The judge's decision is final."
    ]
   ],
   "qs": [
    {
     "q": "Had Tom been found guilty when he appeared in court?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "What was the ruling?",
     "a": [
      "Tom is innocent",
      "innocent",
      "not guilty"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Een echte oorwurm: humour, wordplay and allusion",
  "goal": "Recognise and make Dutch jokes built on compounds, literal readings and comparisons, and signal clearly when you are joking.",
  "can": [
   "Signal humour: Ik maak een grapje; Ik bedoelde het maar als een grapje; Ik bedoelde het ironisch",
   "Play on compounds such as vogelverschrikker and oorwurm",
   "Tell a riddle that takes a phrase literally: op een lege maag"
  ],
  "words": [
   [
    "grapje",
    "joke",
    "n"
   ],
   [
    "grappig",
    "funny",
    "adj"
   ],
   [
    "vogelverschrikker",
    "scarecrow",
    "n"
   ],
   [
    "afschrikken",
    "to scare away",
    "v"
   ],
   [
    "oorwurm",
    "earworm",
    "n"
   ],
   [
    "refrein",
    "refrain, chorus",
    "n"
   ],
   [
    "ironisch",
    "ironic(ally)",
    "adj"
   ],
   [
    "spreekwoord",
    "proverb",
    "n"
   ],
   [
    "berlinerbollen",
    "doughnuts",
    "n"
   ],
   [
    "lege maag",
    "empty stomach",
    "phrase"
   ],
   [
    "pijl",
    "arrow",
    "n"
   ],
   [
    "publiek",
    "audience",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wordplay with compounds and literal meanings",
   "summary": "Many Dutch jokes take a compound at its word, as in **Ik kan de vogels niet afschrikken. Ik ben geen vogelverschrikker.** (I cannot scare the birds away. I am not a scarecrow.)",
   "body": [
    "Dutch writes compound nouns as one word, and the last part names what the thing is: **vogelverschrikker** is vogel (bird) + verschrikker (scarer). The joke **Ik kan de vogels niet afschrikken. Ik ben geen vogelverschrikker.** works because the verb **afschrikken** (to scare away) echoes the second half of the compound, so the speaker takes the word literally.",
    "Compounds also make vivid images: **oorwurm** is oor (ear) + wurm (worm), a tune that crawls into your ear: **Het refrein van dat liedje is een echte oorwurm.** (The song's refrain is a real earworm.) **echte** (real) intensifies the image.",
    "A riddle can turn on a fixed phrase read literally. **op een lege maag** normally means \"on an empty stomach\"; the joke counts: **Hoeveel berlinerbollen kun je op een lege maag eten? Slechts één. Na de eerste is de maag niet meer leeg.** (How many doughnuts can you eat on an empty stomach? Just one. After the first one your stomach isn't empty.)",
    "Comparisons with **als** (like) create images and allusions: **De tijd vliegt als een pijl.** (Time flies like an arrow.) When you quote a saying, introduce it: **In Wales hebben we een spreekwoord.** (In Wales we have a proverb.)",
    "Signal a joke so nobody takes offence: **Ik maak een grapje.** (I'm joking.), **Ik bedoelde het maar als een grapje.** (I just meant it as a joke.), **Ik bedoelde het ironisch.** (I was being ironic.) A listener who is not amused asks: **Moet dat grappig zijn?** (Is that supposed to be funny?)"
   ],
   "ex": [
    [
     "Ik kan de vogels niet afschrikken. Ik ben geen vogelverschrikker.",
     "I cannot scare the birds away. I am not a scarecrow."
    ],
    [
     "Het refrein van dat liedje is een echte oorwurm.",
     "The song's refrain is a real earworm."
    ],
    [
     "Hoeveel berlinerbollen kun je op een lege maag eten? Slechts één. Na de eerste is de maag niet meer leeg.",
     "How many doughnuts can you eat on an empty stomach? Just one. After the first one your stomach isn't empty."
    ],
    [
     "De tijd vliegt als een pijl.",
     "Time flies like an arrow."
    ],
    [
     "Ik bedoelde het maar als een grapje.",
     "I just meant it as a joke."
    ],
    [
     "Moet dat grappig zijn?",
     "Is that supposed to be funny?"
    ]
   ],
   "drills": [
    [
     "Say in Dutch: I'm joking.",
     [
      "Ik maak een grapje."
     ]
    ],
    [
     "Say in Dutch: I just meant it as a joke.",
     [
      "Ik bedoelde het maar als een grapje."
     ]
    ],
    [
     "Say in Dutch: I am not a scarecrow.",
     [
      "Ik ben geen vogelverschrikker."
     ]
    ],
    [
     "Say in Dutch: The song's refrain is a real earworm.",
     [
      "Het refrein van dat liedje is een echte oorwurm."
     ]
    ],
    [
     "Say in Dutch: Is that supposed to be funny?",
     [
      "Moet dat grappig zijn?"
     ]
    ],
    [
     "Say in Dutch: I was being ironic.",
     [
      "Ik bedoelde het ironisch."
     ]
    ]
   ],
   "mistake": [
    "Ik ben geen vogel verschrikker.",
    "Ik ben geen vogelverschrikker.",
    "Dutch writes compound nouns as a single word; the joke depends on hearing vogelverschrikker as one word built from vogel and verschrikker."
   ]
  },
  "dialogue": {
   "title": "Een raadsel",
   "lines": [
    [
     "A",
     "Hoeveel berlinerbollen kun je op een lege maag eten?",
     "How many doughnuts can you eat on an empty stomach?"
    ],
    [
     "B",
     "Geen idee. Drie?",
     "No idea. Three?"
    ],
    [
     "A",
     "Slechts één. Na de eerste is de maag niet meer leeg.",
     "Just one. After the first one your stomach isn't empty."
    ],
    [
     "B",
     "Moet dat grappig zijn?",
     "Is that supposed to be funny?"
    ],
    [
     "A",
     "Ik maak maar een grapje.",
     "I'm only joking."
    ],
    [
     "B",
     "Ik ken er nog één. Ik kan de vogels niet afschrikken. Ik ben geen vogelverschrikker.",
     "I know another one. I cannot scare the birds away. I am not a scarecrow."
    ],
    [
     "A",
     "Grappig!",
     "That's funny!"
    ]
   ],
   "qs": [
    {
     "q": "How many doughnuts can you eat on an empty stomach, according to the riddle?",
     "a": [
      "One",
      "Just one"
     ]
    },
    {
     "q": "What is B not, according to B's joke?",
     "a": [
      "A scarecrow",
      "scarecrow"
     ]
    }
   ]
  }
 }
]);
