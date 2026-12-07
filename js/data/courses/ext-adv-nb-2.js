import { advBlock } from './_adv.js';

// Norwegian (Bokmål) B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NB_2 = advBlock('nb', 38, [
 {
  "level": "A1",
  "title": "Ikke, ingen, aldri: saying no",
  "goal": "Say no with nei, ikke, ingen, ingenting and aldri.",
  "can": [
   "Put ikke after the verb: Jeg vet ikke",
   "Use ingen and ingenting as the subject: Ingen forstår meg",
   "Use aldri for never: Jeg vil aldri hjelpe deg"
  ],
  "words": [
   [
    "ingen",
    "nobody, no one",
    "pron"
   ],
   [
    "ingenting",
    "nothing",
    "pron"
   ],
   [
    "forstår",
    "understands",
    "v"
   ],
   [
    "skjedde",
    "happened",
    "v"
   ],
   [
    "alene",
    "alone",
    "adv"
   ],
   [
    "leve",
    "live",
    "v"
   ],
   [
    "uten",
    "without",
    "prep"
   ],
   [
    "grådig",
    "greedy",
    "adj"
   ],
   [
    "vanskelig",
    "difficult",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Negation with ikke, ingen and aldri",
   "summary": "Norwegian puts ikke after the verb: Jeg vet ikke means “I don’t know.”",
   "body": [
    "In a main clause **ikke** stands right after the verb: **Jeg vet ikke** (“I don’t know”), **Jeg vil ikke snakke med deg** (“I don’t want to speak with you”) and **Det er ikke vanskelig å gjøre** (“It isn’t hard to do”).",
    "**Aldri** (“never”) takes the same place: **Jeg vil aldri hjelpe deg** (“I’ll never help you”). It can also stand alone as an answer: **Aldri.**",
    "**Ingen** (“nobody”) and **ingenting** (“nothing”) usually start the sentence and need no ikke: **Ingen forstår meg** (“Nobody understands me”) and **Ingenting skjedde** (“Nothing happened”).",
    "For a short refusal use **Nei**, then the full sentence: **Nei, det er ikke varmt** (“No, it’s not hot”)."
   ],
   "ex": [
    [
     "Jeg vet ikke.",
     "I don't know."
    ],
    [
     "Jeg vil ikke snakke med deg.",
     "I don't want to speak with you."
    ],
    [
     "Jeg vil aldri hjelpe deg.",
     "I'll never help you."
    ],
    [
     "Ingen forstår meg.",
     "Nobody understands me."
    ],
    [
     "Ingenting skjedde.",
     "Nothing happened."
    ],
    [
     "Nei, det er ikke varmt.",
     "No, it's not hot."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: I don't know.",
     [
      "Jeg vet ikke."
     ]
    ],
    [
     "Say in Norwegian: I don't want to speak with you.",
     [
      "Jeg vil ikke snakke med deg."
     ]
    ],
    [
     "Say in Norwegian: I'll never help you.",
     [
      "Jeg vil aldri hjelpe deg."
     ]
    ],
    [
     "Say in Norwegian: Nobody understands me.",
     [
      "Ingen forstår meg."
     ]
    ],
    [
     "Say in Norwegian: Nothing happened.",
     [
      "Ingenting skjedde."
     ]
    ],
    [
     "Say in Norwegian: No, it's not hot.",
     [
      "Nei, det er ikke varmt."
     ]
    ]
   ],
   "mistake": [
    "Jeg ikke vet.",
    "Jeg vet ikke.",
    "In a main clause ikke comes after the verb, not before it."
   ]
  },
  "dialogue": {
   "title": "Nei, aldri",
   "lines": [
    [
     "A",
     "Vil du snakke med Tom?",
     "Do you want to talk to Tom?"
    ],
    [
     "B",
     "Nei, jeg vil ikke snakke med Tom.",
     "No, I don't want to talk to Tom."
    ],
    [
     "A",
     "Hva skjedde?",
     "What happened?"
    ],
    [
     "B",
     "Ingenting skjedde.",
     "Nothing happened."
    ],
    [
     "A",
     "Hvorfor vil du ikke snakke med ham?",
     "Why don't you want to talk to him?"
    ],
    [
     "B",
     "Ingen forstår meg.",
     "Nobody understands me."
    ]
   ],
   "qs": [
    {
     "q": "Does B want to talk to Tom?",
     "a": [
      "No",
      "no, B does not"
     ]
    },
    {
     "q": "What does B say happened?",
     "a": [
      "nothing",
      "Nothing happened"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences saying what you do not know, do not want and never do. Use ikke, ingen and aldri as in the unit.",
   "sub": "A good answer puts ikke or aldri after the verb and uses ingen or ingenting as the subject at least once.",
   "use": [
    "ingen",
    "ingenting"
   ],
   "model": [
    "Nei, jeg vet ikke. Jeg vil ikke snakke i dag. Jeg drikker aldri kaffe. Jeg spiser aldri kjøtt. Ingen forstår meg. Ingenting skjedde.",
    "The model puts ikke and aldri after the verb and uses ingen and ingenting as subjects."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Har du lyst til å …? Inviting",
  "goal": "Invite someone and answer an invitation with Har du lyst, Vil du and invitert.",
  "can": [
   "Ask Har du lyst til å dra …?",
   "Ask Vil du ha en kopp te?",
   "Say Vi er invitert på middag"
  ],
  "words": [
   [
    "lyst",
    "desire, liking",
    "n"
   ],
   [
    "inviterte",
    "invited (past)",
    "v"
   ],
   [
    "invitert",
    "invited (participle)",
    "v"
   ],
   [
    "middag",
    "dinner",
    "n"
   ],
   [
    "danse",
    "dance",
    "v"
   ],
   [
    "utlandet",
    "abroad",
    "n"
   ],
   [
    "kopp",
    "cup",
    "n"
   ],
   [
    "melk",
    "milk",
    "n"
   ],
   [
    "naboene",
    "the neighbours",
    "n"
   ],
   [
    "vennene",
    "the friends",
    "n"
   ],
   [
    "spasertur",
    "walk",
    "n"
   ],
   [
    "hyggelig",
    "nice",
    "adj"
   ],
   [
    "komme",
    "come",
    "v"
   ],
   [
    "virkelig",
    "really",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Invitations: Har du lyst, Vil du, invitert",
   "summary": "Har du lyst til å dra til utlandet? means “Would you like to go abroad?”",
   "body": [
    "To invite someone, ask **Har du lyst …?** (“Do you feel like …?”). It is followed by **til å** and an infinitive or by **å**: **Har du lyst til å dra til utlandet?** and **Har du lyst å komme?** (“Would you like to come?”). **Har du lyst på det?** asks about a thing.",
    "**Vil du …?** offers or proposes: **Vil du danse med meg?** (“Do you want to dance with me?”) and **Vil du ha en kopp melk?** (“Would you like a cup of milk?”). A negative question is also an offer: **Vil du ikke ha en kopp te?**",
    "To say who has been invited, use **invitert** after **er**: **Vi er invitert på middag** (“We are invited to dinner”). The perfect says what you did: **Jeg har invitert alle vennene mine** (“I invited all my friends”); the past is **Jeg inviterte naboene** (“I invited the neighbours”).",
    "Answer with **Ja, takk** or decline with **Nei, takk**; then add a polite remark such as **Det er hyggelig å se deg her** (“It’s nice to see you here”)."
   ],
   "ex": [
    [
     "Har du lyst på det?",
     "Want it?"
    ],
    [
     "Har du lyst å komme?",
     "Would you like to come?"
    ],
    [
     "Har du lyst til å dra til utlandet?",
     "Would you like to go abroad?"
    ],
    [
     "Vil du danse med meg?",
     "Do you want to dance with me?"
    ],
    [
     "Vil du ha en kopp melk?",
     "Would you like a cup of milk?"
    ],
    [
     "Vi er invitert på middag.",
     "We are invited to dinner."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: Would you like to go abroad?",
     [
      "Har du lyst til å dra til utlandet?"
     ]
    ],
    [
     "Say in Norwegian: Would you like to come?",
     [
      "Har du lyst å komme?"
     ]
    ],
    [
     "Say in Norwegian: Do you want to dance with me?",
     [
      "Vil du danse med meg?"
     ]
    ],
    [
     "Say in Norwegian: Would you like a cup of milk?",
     [
      "Vil du ha en kopp melk?"
     ]
    ],
    [
     "Say in Norwegian: We are invited to dinner.",
     [
      "Vi er invitert på middag."
     ]
    ],
    [
     "Say in Norwegian: I invited the neighbours.",
     [
      "Jeg inviterte naboene."
     ]
    ]
   ],
   "mistake": [
    "Vi er invitere på middag.",
    "Vi er invitert på middag.",
    "After er use the participle invitert, not the infinitive."
   ]
  },
  "dialogue": {
   "title": "En invitasjon",
   "lines": [
    [
     "A",
     "Vi er invitert på middag.",
     "We are invited to dinner."
    ],
    [
     "B",
     "Det er hyggelig.",
     "That is nice."
    ],
    [
     "A",
     "Har du lyst å komme?",
     "Would you like to come?"
    ],
    [
     "B",
     "Ja, takk. Har du lyst til å ta en spasertur først?",
     "Yes, please. Would you like to go for a walk first?"
    ],
    [
     "A",
     "Vil du ha en kopp te?",
     "Would you like a cup of tea?"
    ],
    [
     "B",
     "Ja, takk. Det er hyggelig å se deg her.",
     "Yes, please. It's nice to see you here."
    ]
   ],
   "qs": [
    {
     "q": "What are they invited to?",
     "a": [
      "dinner",
      "a dinner"
     ]
    },
    {
     "q": "What does B suggest doing first?",
     "a": [
      "a walk",
      "going for a walk"
     ]
    }
   ]
  },
  "text": {
   "title": "Invitasjonen",
   "kind": "Story",
   "paras": [
    [
     "Jeg inviterte naboene. Jeg har invitert alle vennene mine.",
     "I invited the neighbours. I have invited all my friends."
    ],
    [
     "Vi er invitert på middag. Det er hyggelig å se deg her.",
     "We are invited to dinner. It's nice to see you here."
    ],
    [
     "Vil du ha en kopp melk? Vil du ikke ha en kopp te?",
     "Would you like a cup of milk? Don't you want a cup of tea?"
    ]
   ],
   "qs": [
    {
     "q": "Who did the writer invite?",
     "a": [
      "the neighbours and all their friends",
      "neighbours and friends"
     ]
    },
    {
     "q": "What does the host offer at the end?",
     "a": [
      "milk or tea",
      "a cup of milk or tea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an invitation of six to eight sentences to a friend: say who you have invited, ask whether the friend wants to come and offer something to drink. Use lyst, invitert and kopp.",
   "sub": "A good answer says who is invited, asks Har du lyst …? and offers something with Vil du ha …?",
   "use": [
    "lyst",
    "invitert",
    "kopp"
   ],
   "model": [
    "Hei, Mary! Jeg har invitert alle vennene mine til middag på lørdag. Har du lyst til å komme? Vi skal spise klokka sju. Du kan ta med søsteren din også. Etter middagen drikker vi kaffe. Vil du ha en kopp te i stedet? Det blir hyggelig å se deg!",
    "The model says who is invited, asks Har du lyst and offers tea with Vil du ha."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite register: unnskyld, vennligst and kunne du",
  "goal": "Soften a request with unnskyld, vennligst, takk and kan / kunne instead of a bare order.",
  "can": [
   "Turn Gi meg … into Kan jeg få …?",
   "Add unnskyld, vennligst, vær så snill or takk",
   "Use Kunne du / Kunne jeg for a more tentative request"
  ],
  "words": [
   [
    "unnskyld",
    "excuse me, sorry",
    "v"
   ],
   [
    "vennligst",
    "please",
    "adv"
   ],
   [
    "skje",
    "spoon",
    "n"
   ],
   [
    "gjenta",
    "repeat",
    "v"
   ],
   [
    "tjeneste",
    "favour",
    "n"
   ],
   [
    "telefonnummeret",
    "the phone number",
    "n"
   ],
   [
    "vindussete",
    "window seat",
    "n"
   ],
   [
    "detaljert",
    "detailed",
    "adj"
   ],
   [
    "kommentaren",
    "the comment",
    "n"
   ],
   [
    "omsorg",
    "care, consideration",
    "n"
   ],
   [
    "snill",
    "kind",
    "adj"
   ],
   [
    "lånt",
    "lent (participle)",
    "v"
   ],
   [
    "stille",
    "quiet",
    "adj"
   ],
   [
    "drikke",
    "drink",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: softening a request",
   "summary": "Gi meg noe å spise is a bare order, while Unnskyld meg, kan jeg få en skje? asks politely.",
   "body": [
    "A bare imperative is a direct order: **Gi meg noe å spise** (“Give me something to eat”). To ask, use a question with **kan**: **Kan jeg få noe å drikke?** (“May I have something to drink?”) and, asking someone else, **Unnskyld, kan du gjenta det?** (“Pardon me, can you repeat that?”).",
    "Politeness words go around the request. **Unnskyld** opens it: **Unnskyld meg, kan jeg få en skje?** (“Excuse me, may I have a spoon?”). **Vennligst** and **vær så snill** mark “please” before an imperative: **Vennligst vær stille** and **Vær så snill og vis omsorg**. **Takk** closes a request: **Jeg vil gjerne ha et vindussete, takk.**",
    "Use **kunne**, the preterite of kan, to make the question more tentative: **Kunne jeg få telefonnummeret ditt?** (“May I have your phone number?”) and **Kunne du gjort meg en tjeneste?** (“Would you do me a favor?”).",
    "Titles are another politeness marker: **herr Yamada** puts a title before a man’s surname, and **Doktor, jeg heter Mutaz** addresses someone by profession."
   ],
   "ex": [
    [
     "Gi meg noe å spise.",
     "Give me something to eat."
    ],
    [
     "Kan jeg få noe å drikke?",
     "May I have something to drink?"
    ],
    [
     "Unnskyld meg, kan jeg få en skje?",
     "Excuse me, may I have a spoon?"
    ],
    [
     "Kunne jeg få telefonnummeret ditt?",
     "May I have your phone number?"
    ],
    [
     "Vennligst vær stille.",
     "Please keep quiet."
    ],
    [
     "Jeg vil gjerne ha et vindussete, takk.",
     "I'd like a window seat, please."
    ]
   ],
   "drills": [
    [
     "Ask politely for a spoon (start with Excuse me): Excuse me, may I have a spoon?",
     [
      "Unnskyld meg, kan jeg få en skje?"
     ]
    ],
    [
     "Ask a stranger tentatively: May I have your phone number?",
     [
      "Kunne jeg få telefonnummeret ditt?"
     ]
    ],
    [
     "Ask for something to drink with a question: May I have something to drink?",
     [
      "Kan jeg få noe å drikke?"
     ]
    ],
    [
     "On a sign, say: Please keep quiet.",
     [
      "Vennligst vær stille."
     ]
    ],
    [
     "Ask for a seat: I’d like a window seat, please.",
     [
      "Jeg vil gjerne ha et vindussete, takk."
     ]
    ],
    [
     "Ask someone to repeat: Pardon me, can you repeat that?",
     [
      "Unnskyld, kan du gjenta det?"
     ]
    ]
   ],
   "mistake": [
    "Gi meg en skje, unnskyld.",
    "Unnskyld meg, kan jeg få en skje?",
    "Put unnskyld first and turn the order into a question with kan jeg få."
   ]
  },
  "dialogue": {
   "title": "På kafé",
   "lines": [
    [
     "A",
     "Unnskyld meg, kan jeg få en skje?",
     "Excuse me, may I have a spoon?"
    ],
    [
     "B",
     "Vennligst vent.",
     "Please wait."
    ],
    [
     "A",
     "Kunne jeg få telefonnummeret ditt?",
     "May I have your phone number?"
    ],
    [
     "B",
     "Unnskyld, kan du gjenta det?",
     "Pardon me, can you repeat that?"
    ],
    [
     "A",
     "Jeg vil gjerne ha et vindussete, takk.",
     "I'd like a window seat, please."
    ],
    [
     "B",
     "Takk for kommentaren.",
     "Thanks for the comment."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for first?",
     "a": [
      "a spoon"
     ]
    },
    {
     "q": "What does A want at the end?",
     "a": [
      "a window seat"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a café and ask the waiter, a stranger, for a spoon. Be polite.",
    "criteria": [
     "Opens with unnskyld",
     "Uses a question with kan jeg få",
     "Does not use a bare imperative"
    ],
    "model": [
     "Unnskyld meg, kan jeg få en skje?",
     "Excuse me, may I have a spoon?"
    ],
    "evidence": [
     "Unnskyld meg, kan jeg få en skje?",
     "Excuse me, may I have a spoon?"
    ]
   },
   {
    "prompt": "You did not hear what a stranger said and ask them to say it again.",
    "criteria": [
     "Opens with unnskyld",
     "Uses kan du in a question"
    ],
    "model": [
     "Unnskyld, kan du gjenta det?",
     "Pardon me, can you repeat that?"
    ],
    "evidence": [
     "Unnskyld, kan du gjenta det?",
     "Pardon me, can you repeat that?"
    ]
   },
   {
    "prompt": "You ask someone you have just met for their phone number, in a tentative way.",
    "criteria": [
     "Uses kunne jeg",
     "Asks as a question, not an order"
    ],
    "model": [
     "Kunne jeg få telefonnummeret ditt?",
     "May I have your phone number?"
    ],
    "evidence": [
     "Kunne jeg få telefonnummeret ditt?",
     "May I have your phone number?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Jeg skulle ønske: wishes and unreal situations",
  "goal": "Express wishes about the present and the past with Jeg skulle ønske … and unreal results with ville ha.",
  "can": [
   "Say Jeg skulle ønske jeg var rik",
   "Say Jeg skulle ønske du hadde vært der",
   "Say what would have happened with ville ha + participle"
  ],
  "words": [
   [
    "skulle",
    "should, would",
    "v"
   ],
   [
    "ønske",
    "wish",
    "v"
   ],
   [
    "rik",
    "rich",
    "adj"
   ],
   [
    "trylle",
    "use magic",
    "v"
   ],
   [
    "slutte",
    "stop, quit",
    "v"
   ],
   [
    "røyke",
    "smoke",
    "v"
   ],
   [
    "hjulpet",
    "helped (participle)",
    "v"
   ],
   [
    "vært",
    "been",
    "v"
   ],
   [
    "hadde",
    "had",
    "v"
   ],
   [
    "timer",
    "hours",
    "n"
   ],
   [
    "bli",
    "stay, become",
    "v"
   ],
   [
    "til og med",
    "even",
    "phrase"
   ],
   [
    "hjelpe",
    "help",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wishes: skulle ønske and ville ha",
   "summary": "Jeg skulle ønske jeg var rik means “I wish I were rich.”",
   "body": [
    "For a wish about now, use **Jeg skulle ønske** and a preterite verb: **Jeg skulle ønske jeg var rik** (“I wish I were rich”), **Jeg skulle ønske Tom var her** (“I wish Tom was here”) and **Jeg skulle ønske jeg kunne trylle** (“I wish I could use magic”).",
    "For a wish about the past, use **hadde** with a participle: **Jeg skulle ønske du hadde vært der** (“I wish you had been there”). The same pattern works with other verbs: **Jeg skulle ønske jeg kunne slutte å røyke** (“I wish I could give up smoking”).",
    "To say what would have happened, use **ville ha** with a participle: **Til og med vi ville ha hjulpet deg** (“Even we would have helped you”). A shorter version uses **hadde**: **Til og med jeg hadde hjulpet deg.**",
    "The wish itself is in the preterite even when it is about the present, so the verb after jeg skulle ønske looks like the past tense."
   ],
   "ex": [
    [
     "Jeg skulle ønske jeg var rik.",
     "I wish I were rich."
    ],
    [
     "Jeg skulle ønske Tom var her.",
     "I wish Tom was here."
    ],
    [
     "Jeg skulle ønske jeg kunne trylle.",
     "I wish I could use magic."
    ],
    [
     "Jeg skulle ønske du hadde vært der.",
     "I wish you had been there."
    ],
    [
     "Til og med jeg hadde hjulpet deg.",
     "Even I would have helped you."
    ],
    [
     "Til og med vi ville ha hjulpet deg.",
     "Even we would have helped you."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: I wish I were rich.",
     [
      "Jeg skulle ønske jeg var rik."
     ]
    ],
    [
     "Say in Norwegian: I wish Tom was here.",
     [
      "Jeg skulle ønske Tom var her."
     ]
    ],
    [
     "Say in Norwegian: I wish I could use magic.",
     [
      "Jeg skulle ønske jeg kunne trylle."
     ]
    ],
    [
     "Say in Norwegian: I wish you had been there.",
     [
      "Jeg skulle ønske du hadde vært der."
     ]
    ],
    [
     "Say in Norwegian: Even we would have helped you.",
     [
      "Til og med vi ville ha hjulpet deg."
     ]
    ]
   ],
   "mistake": [
    "Jeg skulle ønske jeg er rik.",
    "Jeg skulle ønske jeg var rik.",
    "After jeg skulle ønske the wish is in the preterite: var, not er."
   ]
  },
  "dialogue": {
   "title": "Jeg skulle ønske",
   "lines": [
    [
     "A",
     "Jeg skulle ønske jeg var rik.",
     "I wish I were rich."
    ],
    [
     "B",
     "Jeg skulle ønske Tom var her.",
     "I wish Tom was here."
    ],
    [
     "A",
     "Jeg skulle ønske du hadde vært der.",
     "I wish you had been there."
    ],
    [
     "B",
     "Til og med jeg hadde hjulpet deg.",
     "Even I would have helped you."
    ],
    [
     "A",
     "Jeg skulle ønske jeg kunne slutte å røyke.",
     "I wish I could give up smoking."
    ],
    [
     "B",
     "Til og med vi ville ha hjulpet deg.",
     "Even we would have helped you."
    ]
   ],
   "qs": [
    {
     "q": "What does A wish to be?",
     "a": [
      "rich"
     ]
    },
    {
     "q": "Who does B wish was there?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six sentences about things you wish were different now or had been different in the past. Use skulle ønske, hadde vært and ville ha. Aim for 80 to 150 words if you can add your own attested sentences.",
   "sub": "A good answer uses the preterite after skulle ønske for a present wish and hadde vært for a past one.",
   "use": [
    "ønske",
    "rik",
    "trylle"
   ],
   "model": [
    "Jeg skulle ønske jeg var rik. Da ville jeg kjøpe et hus ved sjøen til foreldrene mine. Jeg skulle også ønske jeg kunne trylle, for da slapp jeg å vaske opp. Andre ønsker er mer alvorlige. Jeg skulle ønske du hadde vært der da bestefar fylte åtti år. Hvis været hadde vært bedre, ville flyet ha gått som planlagt, og vi ville ha feiret ham sammen. Han spurte etter deg hele kvelden. Jeg skulle ønske du bodde litt nærmere oss, så vi kunne møtes oftere.",
    "The model uses var and kunne for present wishes, hadde vært for a past one and ville ha for the result."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Det er jeg som, det var … at: emphasis",
  "goal": "Put a word in focus with Det er … som and Det var … at, and comment on a fact with Det er klart at.",
  "can": [
   "Say Det er jeg som betaler",
   "Say Det var igår jeg gjorde det",
   "Say Det er klart at han er skyldig"
  ],
  "words": [
   [
    "betaler",
    "pays",
    "v"
   ],
   [
    "igår",
    "yesterday",
    "adv"
   ],
   [
    "klart",
    "clear",
    "adj"
   ],
   [
    "skyldig",
    "guilty",
    "adj"
   ],
   [
    "hell",
    "luck",
    "n"
   ],
   [
    "uhell",
    "accident, misfortune",
    "n"
   ],
   [
    "tilfeldig",
    "by chance",
    "adj"
   ],
   [
    "kampen",
    "the match",
    "n"
   ],
   [
    "kjedelig",
    "boring",
    "adj"
   ],
   [
    "gjespet",
    "yawned",
    "v"
   ],
   [
    "likevel",
    "nevertheless",
    "adv"
   ],
   [
    "ekstremt",
    "extremely",
    "adv"
   ],
   [
    "stolt",
    "proud",
    "adj"
   ],
   [
    "nesten",
    "almost",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Emphasis: Det er … som and Det var … at",
   "summary": "Det er jeg som betaler means “It is me who is paying.”",
   "body": [
    "To focus on the person who acts, start with **Det er** (or **Det var**), put the focused word next and finish with **som**: **Det er jeg som betaler** (“It is me who is paying”).",
    "To focus on a time or a place, use **Det var** + the focused word + the clause: **Det var igår jeg gjorde det** (“It was yesterday that I did that”).",
    "To comment on a whole fact, put the comment first and the fact after **at**: **Det er klart at han er skyldig** (“It is clear that he is guilty”) and **Det var helt tilfeldig at han vant kampen** (“It was pure chance that he won the game”).",
    "The same pattern gives a result with **så … at**: **Det var så kjedelig at jeg nesten gjespet** (“It was so boring that I almost yawned”). **Likevel** adds contrast: **Likevel er jeg ekstremt stolt.**"
   ],
   "ex": [
    [
     "Det er jeg som betaler.",
     "It is me who is paying."
    ],
    [
     "Det var igår jeg gjorde det.",
     "It was yesterday that I did that."
    ],
    [
     "Det er klart at han er skyldig.",
     "It is clear that he is guilty."
    ],
    [
     "Det var helt tilfeldig at han vant kampen.",
     "It was pure chance that he won the game."
    ],
    [
     "Det var så kjedelig at jeg nesten gjespet.",
     "It was so boring that I almost yawned."
    ],
    [
     "Likevel er jeg ekstremt stolt.",
     "Nevertheless, I'm immensely proud."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian: It is me who is paying.",
     [
      "Det er jeg som betaler."
     ]
    ],
    [
     "Say in Norwegian: It was yesterday that I did that.",
     [
      "Det var igår jeg gjorde det."
     ]
    ],
    [
     "Say in Norwegian: It is clear that he is guilty.",
     [
      "Det er klart at han er skyldig."
     ]
    ],
    [
     "Say in Norwegian: It was pure chance that he won the game.",
     [
      "Det var helt tilfeldig at han vant kampen."
     ]
    ],
    [
     "Say in Norwegian: It was so boring that I almost yawned.",
     [
      "Det var så kjedelig at jeg nesten gjespet."
     ]
    ]
   ],
   "mistake": [
    "Det er klart han at er skyldig.",
    "Det er klart at han er skyldig.",
    "At introduces the whole clause, so it comes straight after klart."
   ]
  },
  "dialogue": {
   "title": "Hvem betaler?",
   "lines": [
    [
     "A",
     "Hvem betaler?",
     "Who is paying?"
    ],
    [
     "B",
     "Det er jeg som betaler.",
     "It is me who is paying."
    ],
    [
     "A",
     "Når gjorde du det?",
     "When did you do that?"
    ],
    [
     "B",
     "Det var igår jeg gjorde det.",
     "It was yesterday that I did that."
    ],
    [
     "A",
     "Det er klart at han er skyldig.",
     "It is clear that he is guilty."
    ],
    [
     "B",
     "Likevel er jeg ekstremt stolt.",
     "Nevertheless, I'm immensely proud."
    ]
   ],
   "qs": [
    {
     "q": "Who is paying?",
     "a": [
      "B",
      "the speaker B",
      "I am"
     ]
    },
    {
     "q": "When did B do it?",
     "a": [
      "yesterday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text of 100–130 words that puts one thing in focus in several of its sentences: who does something, when it happened, and what is clear. Use Det er … som, Det var … at and Det er klart at.",
   "sub": "A good answer uses Det er … som for the doer and Det er klart at or Det var … at for a fact.",
   "use": [
    "betaler",
    "klart",
    "tilfeldig"
   ],
   "model": [
    "I går vant Tom kampen, og i kveld skal vi feire. Det er jeg som betaler, selv om det er han som har fått pengepremien. Noen sier at det var helt tilfeldig at han vant. Det er jeg ikke enig i. Det er Tom som har trent hver morgen i to år, og det er han som har sagt nei til alle festene våre. Det var først i fjor høst at treneren begynte å tro på ham. Det er klart at litt flaks også hører med, og motstanderen var dessuten forkjølet. Likevel er det ikke flaksen jeg tenker på i dag. Det er viljen hans jeg beundrer, og det er den som gjør meg så stolt.",
    "The model focuses the doer with som, the time with Det var and the facts with at."
   ]
  }
 }
]);
