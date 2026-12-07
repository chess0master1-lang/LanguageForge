import { advBlock } from './_adv.js';

// German B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DE_5 = advBlock('de', 51, [
 {
  "level": "A2",
  "title": "Haben Sie ein Zimmer frei? At the hotel",
  "goal": "Book into a hotel and say how long you are staying, how long something has been going on and how long ago something happened.",
  "can": [
   "Ask for a room: Haben Sie ein Zimmer frei? Ich möchte ein Zimmer mit Dusche.",
   "Say how long you are staying with für: Ich bin für eine Nacht hier.",
   "Keep seit (still going on) apart from vor (ago): seit drei Monaten, vor drei Monaten"
  ],
  "words": [
   [
    "das Hotel",
    "hotel",
    "n"
   ],
   [
    "das Zimmer",
    "room",
    "n"
   ],
   [
    "ein Zimmer buchen",
    "to book a room",
    "phrase"
   ],
   [
    "frei",
    "free, vacant",
    "adj"
   ],
   [
    "die Nacht",
    "night",
    "n"
   ],
   [
    "die Dusche",
    "shower",
    "n"
   ],
   [
    "das Frühstück",
    "breakfast",
    "n"
   ],
   [
    "im Preis enthalten",
    "included in the price",
    "phrase"
   ],
   [
    "der Koffer",
    "suitcase",
    "n"
   ],
   [
    "die Rezeption",
    "reception",
    "n"
   ],
   [
    "das Taxi",
    "taxi",
    "n"
   ],
   [
    "seit",
    "for, since (still going on)",
    "prep"
   ],
   [
    "vor",
    "ago (before a length of time)",
    "prep"
   ],
   [
    "für eine Nacht",
    "for one night",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "seit, vor and für with time",
   "summary": "seit looks back at something still going on, vor means ago, für gives the length of a stay: Ich bin für eine Nacht hier. (I’m here for a night.)",
   "body": [
    "**seit** is for something that started in the past and is still true. English says “have been”, but German uses the present tense: **Ich bin seit Montag krank.** (I’ve been sick since Monday.) It works with a starting point (**seit Montag**) and with a length of time: **Wir kennen uns seit drei Jahren.** (We’ve known each other for three years.)",
    "**vor** with a length of time means “ago”. It stands before the time, not after it, and the verb is in the past: **Ich war vor drei Monaten in Boston.** (I was in Boston three months ago.) You can also start with it, and then the verb comes next: **Vor zwei Tagen regnete es.** (It rained two days ago.)",
    "**für** gives the length of a stay. At the hotel you will hear **Für wie viele Nächte?** (For how many nights?) and you can answer **Ich bin für eine Nacht hier.** (I’m here for a night.) So English “for” has two partners here: **seit drei Monaten** counts the time up to now, **für eine Nacht** is the whole stay.",
    "Look at the endings. After **seit** and **vor** these times are in the dative: **drei Jahren**, **drei Monaten**, **zwei Tagen**, and with one year **vor einem Jahr**, as in **Tom verschwand vor einem Jahr.** (Tom disappeared a year ago.) After **für** the time is in the accusative: **für eine Nacht**."
   ],
   "ex": [
    [
     "Ich bin seit Montag krank.",
     "I’ve been sick since Monday."
    ],
    [
     "Wir kennen uns seit drei Jahren.",
     "We’ve known each other for three years."
    ],
    [
     "Ich wohne seit drei Monaten in Australien.",
     "I’ve lived in Australia for three months."
    ],
    [
     "Ich war vor drei Monaten in Boston.",
     "I was in Boston three months ago."
    ],
    [
     "Vor zwei Tagen regnete es.",
     "It rained two days ago."
    ],
    [
     "Ich bin für eine Nacht hier.",
     "I’m here for a night."
    ]
   ],
   "drills": [
    [
     "At the hotel desk, say in German: I’m here for a night.",
     [
      "Ich bin für eine Nacht hier."
     ]
    ],
    [
     "Say in German: I’ve been sick since Monday.",
     [
      "Ich bin seit Montag krank.",
      "Seit Montag bin ich krank."
     ]
    ],
    [
     "Say in German: I was in Boston three months ago.",
     [
      "Ich war vor drei Monaten in Boston.",
      "Vor drei Monaten war ich in Boston."
     ]
    ],
    [
     "You still live there. Say in German: I’ve lived in Australia for three months.",
     [
      "Ich wohne seit drei Monaten in Australien.",
      "Seit drei Monaten wohne ich in Australien.",
      "Ich lebe seit drei Monaten in Australien."
     ]
    ],
    [
     "Say in German: It rained two days ago.",
     [
      "Vor zwei Tagen regnete es.",
      "Vor zwei Tagen hat es geregnet.",
      "Es regnete vor zwei Tagen.",
      "Es hat vor zwei Tagen geregnet."
     ]
    ],
    [
     "Say in German, with mit: I want a room with a shower.",
     [
      "Ich möchte ein Zimmer mit Dusche."
     ]
    ]
   ],
   "mistake": [
    "Ich war drei Monate vor in Boston.",
    "Ich war vor drei Monaten in Boston.",
    "English “ago” follows the time, but vor stands before it, and the time is in the dative: drei Monaten."
   ]
  },
  "dialogue": {
   "title": "An der Rezeption",
   "lines": [
    [
     "A",
     "Guten Abend! Haben Sie ein Zimmer frei?",
     "Good evening! Do you have any vacancies?"
    ],
    [
     "B",
     "Ja. Für wie viele Nächte?",
     "Yes. For how many nights?"
    ],
    [
     "A",
     "Ich bin für eine Nacht hier. Ich möchte ein Zimmer mit Dusche.",
     "I’m here for a night. I want a room with a shower."
    ],
    [
     "B",
     "Gut. Waren Sie schon einmal in Hamburg?",
     "Good. Have you been to Hamburg before?"
    ],
    [
     "A",
     "Ja, ich war vor drei Monaten hier. Ist das Frühstück im Preis enthalten?",
     "Yes, I was here three months ago. Is breakfast included in the price?"
    ],
    [
     "B",
     "Ja. Brauchen Sie Hilfe mit Ihren Koffern?",
     "Yes. Do you need a hand with your suitcases?"
    ],
    [
     "A",
     "Nein, danke. Ich habe nur einen Koffer.",
     "No, thank you. I only have one suitcase."
    ],
    [
     "B",
     "Hier ist Ihr Schlüssel. Gute Nacht!",
     "Here is your key. Good night!"
    ]
   ],
   "qs": [
    {
     "q": "How long is the guest staying?",
     "a": [
      "one night",
      "a night",
      "for one night"
     ]
    },
    {
     "q": "When was the guest last in Hamburg?",
     "a": [
      "three months ago",
      "3 months ago"
     ]
    },
    {
     "q": "How many suitcases does the guest have?",
     "a": [
      "one",
      "only one",
      "1"
     ]
    }
   ]
  },
  "text": {
   "title": "Eine Karte aus München",
   "kind": "Letter",
   "paras": [
    [
     "Liebe Maria, ich bin seit Montag in München. Der Zug kam pünktlich an, aber ich konnte das Hotel nicht finden. Da habe ich ein Taxi genommen.",
     "Dear Maria, I’ve been in Munich since Monday. The train arrived on time, but I couldn’t find the hotel. So I took a taxi."
    ],
    [
     "Mein Zimmer ist klein, aber schön. Die Frau an der Rezeption ist sehr nett, und das Frühstück ist im Preis enthalten. Ich frühstücke jeden Tag um sieben Uhr.",
     "My room is small but nice. The woman at the reception is very friendly, and breakfast is included in the price. I have breakfast at seven o’clock every day."
    ],
    [
     "Vor zwei Tagen hat es geregnet, aber heute ist es warm. Morgen fahre ich für eine Nacht nach Hamburg, und dann komme ich nach Hause. Bis bald! Dein Tom",
     "It rained two days ago, but today it’s warm. Tomorrow I’m going to Hamburg for one night, and then I’m coming home. See you soon! Yours, Tom"
    ]
   ],
   "qs": [
    {
     "q": "Since when has Tom been in Munich?",
     "a": [
      "Monday",
      "since Monday"
     ]
    },
    {
     "q": "Why did Tom take a taxi?",
     "a": [
      "he could not find the hotel",
      "he couldn’t find the hotel"
     ]
    },
    {
     "q": "When did it rain?",
     "a": [
      "two days ago",
      "2 days ago"
     ]
    },
    {
     "q": "How long will Tom stay in Hamburg?",
     "a": [
      "one night",
      "a night",
      "for one night"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an email to a hotel (6–8 sentences). Ask for a room, say how long you will be there, say when you last stayed there, and ask about breakfast.",
   "sub": "A greeting, the kind of room, the length of the stay with für, one sentence with vor (ago), one with seit, and a question about breakfast, all with Sie.",
   "use": [
    "ein Zimmer buchen",
    "seit",
    "im Preis enthalten"
   ],
   "model": [
    "Guten Tag, ich möchte ein Zimmer buchen. Ich komme am Freitag und bin für zwei Nächte in Hamburg. Vor einem Jahr war ich schon einmal in Ihrem Hotel, und mein Zimmer war sehr schön. Haben Sie wieder ein Zimmer mit Dusche frei? Wie viel kostet es pro Nacht? Ist das Frühstück im Preis enthalten? Bitte schreiben Sie mir auf Deutsch, ich lerne es seit drei Jahren. Vielen Dank und freundliche Grüße, Tom Miller",
    "Uses für for the stay, vor for the last visit and seit for something still going on, and keeps Sie and Ihrem throughout."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Es wäre mir lieber, wenn …: shifting between formal and informal register",
  "goal": "Move between blunt, softened and distant wording within one exchange, so that a client and a close colleague each hear the right tone.",
  "can": [
   "Soften bad news and objections: Ich fürchte, dass …; Ich würde die folgende Änderung vorschlagen.",
   "Put a wish or request at a distance: Es wäre mir lieber, wenn …; Würde es Ihnen etwas ausmachen, … zu …?",
   "Switch register in mid-conversation when the listener changes: mit Ihnen to mit dir, genauer ausführen to kapieren"
  ],
  "words": [
   [
    "fürchten",
    "to fear; ich fürchte: I’m afraid",
    "v"
   ],
   [
    "funktionieren",
    "to work, to function",
    "v"
   ],
   [
    "die Änderung",
    "change",
    "n"
   ],
   [
    "ausmachen",
    "to matter to someone, to bother",
    "v"
   ],
   [
    "etwas dagegen haben",
    "to mind, to object",
    "phrase"
   ],
   [
    "unter vier Augen",
    "in private",
    "phrase"
   ],
   [
    "unter uns",
    "between ourselves",
    "phrase"
   ],
   [
    "missverstehen",
    "to misunderstand",
    "v"
   ],
   [
    "ausführen",
    "to explain in detail",
    "v"
   ],
   [
    "an meiner Stelle",
    "in my place",
    "phrase"
   ],
   [
    "kapieren",
    "to get, to understand (colloquial)",
    "v"
   ],
   [
    "Quatsch",
    "nonsense (colloquial)",
    "n"
   ],
   [
    "der Kunde",
    "customer, client",
    "n"
   ],
   [
    "die Sitzung",
    "meeting",
    "n"
   ],
   [
    "höflicher",
    "more polite",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Shifting register: softening, distance and directness",
   "summary": "The pronoun and the degree of directness are two separate choices: Es wäre mir lieber, wenn du das ließest. (I’d rather you didn’t.) is indirect, although it says du.",
   "body": [
    "You already choose between du and Sie. At this level there is a second choice: how directly you say it. **Es wäre mir lieber, wenn du das ließest.** (I’d rather you didn’t.) says du, yet only hints at the order behind it. **Tun Sie nicht so, als wären Sie unschuldig!** (Don’t act like you’re so innocent.) says Sie and is a direct attack.",
    "To soften bad news, present it as your own fear: **Ich fürchte, dass Ihr Plan nicht funktionieren wird.** (I’m afraid your plan won’t work.) To correct someone without saying that they are wrong, offer something: **Ich würde die folgende Änderung vorschlagen.** (I would suggest the following change.) The conditional **würde … vorschlagen** leaves the decision with the listener.",
    "To distance a wish or request, make it hypothetical. **Es wäre mir lieber, wenn …** and **Hätten Sie etwas dagegen, wenn …?** take a wenn-clause, often with a one-word Konjunktiv II such as **ließest**, **bliebe** or **äßen**: **Hätten Sie etwas dagegen, wenn wir jetzt zu Mittag äßen?** (Do you mind if we have our lunch now?) The würde form is also found: **Hättet ihr etwas dagegen, wenn ich es später machen würde?** (Do you mind if I do it later?) **Würde es euch etwas ausmachen, hier zu warten?** (Would you mind waiting here?) has zu + infinitive instead.",
    "Distance is not the same as warmth. **Es wäre besser, wenn Sie nicht mehr wiederkämen.** (It would be better if you didn’t come back here.) has Sie and Konjunktiv II, and it still shows someone the door. Listen to the message as well as to the form.",
    "When you turn from one listener to another, change everything at once. The same request is **Könnte ich einmal kurz unter vier Augen mit Ihnen sprechen?** to a client and **… mit dir sprechen?** to a colleague you call du. Vocabulary shifts too: a friend may hear **Das kapier ich nicht.** (I don’t get it.), while a client hears **Könnten Sie das genauer ausführen?** (Could you be more specific?)"
   ],
   "ex": [
    [
     "Ich fürchte, dass Ihr Plan nicht funktionieren wird.",
     "I’m afraid your plan won’t work."
    ],
    [
     "Ich würde die folgende Änderung vorschlagen.",
     "I would suggest the following change."
    ],
    [
     "Es wäre mir lieber, wenn du das ließest.",
     "I’d rather you didn’t."
    ],
    [
     "Hätten Sie etwas dagegen, wenn wir jetzt zu Mittag äßen?",
     "Do you mind if we have our lunch now?"
    ],
    [
     "Könnte ich einmal kurz unter vier Augen mit Ihnen sprechen?",
     "Can I talk to you in private for a minute?"
    ],
    [
     "Es wäre besser, wenn Sie nicht mehr wiederkämen.",
     "It would be better if you didn’t come back here."
    ]
   ],
   "drills": [
    [
     "To a client, softened with fürchten: I’m afraid your plan won’t work.",
     [
      "Ich fürchte, dass Ihr Plan nicht funktionieren wird.",
      "Ich fürchte, Ihr Plan wird nicht funktionieren."
     ]
    ],
    [
     "To a colleague you call du, indirectly, with Es wäre mir lieber and lassen: I’d rather you didn’t.",
     [
      "Es wäre mir lieber, wenn du das ließest.",
      "Es wäre mir lieber, wenn du das lassen würdest."
     ]
    ],
    [
     "A friend would say: Das kapier ich nicht. Ask a client to explain instead, with genauer ausführen: Could you be more specific?",
     [
      "Könnten Sie das genauer ausführen?",
      "Könnten Sie das bitte genauer ausführen?"
     ]
    ],
    [
     "You have just said to a client: Könnte ich einmal kurz unter vier Augen mit Ihnen sprechen? Now say the same to a colleague you call du.",
     [
      "Könnte ich einmal kurz unter vier Augen mit dir sprechen?"
     ]
    ],
    [
     "To business guests, with etwas dagegen haben: Do you mind if we have our lunch now?",
     [
      "Hätten Sie etwas dagegen, wenn wir jetzt zu Mittag äßen?",
      "Hätten Sie etwas dagegen, wenn wir jetzt zu Mittag essen würden?"
     ]
    ],
    [
     "Correct a proposal by offering something, with würde: I would suggest the following change.",
     [
      "Ich würde die folgende Änderung vorschlagen."
     ]
    ]
   ],
   "mistake": [
    "Würde es Ihnen etwas ausmachen, hier warten?",
    "Würde es Ihnen etwas ausmachen, hier zu warten?",
    "The request after etwas ausmachen is an infinitive with zu: hier zu warten."
   ]
  },
  "dialogue": {
   "title": "Hat der Kunde immer recht?",
   "lines": [
    [
     "Frau Schneider",
     "Hier ist der Plan. Was würden Sie an meiner Stelle machen?",
     "Here’s the plan. What would you do if you were in my place?"
    ],
    [
     "Maria",
     "Ich fürchte, dass Ihr Plan nicht funktionieren wird.",
     "I’m afraid your plan won’t work."
    ],
    [
     "Tom",
     "Maria, könnte ich einmal kurz unter vier Augen mit dir sprechen?",
     "Maria, can I talk to you in private for a minute?"
    ],
    [
     "Maria",
     "Frau Schneider, würde es Ihnen etwas ausmachen, hier zu warten?",
     "Mrs Schneider, would you mind waiting here?"
    ],
    [
     "Tom",
     "Es wäre mir lieber, wenn du das ließest. Der Kunde hat immer recht!",
     "I’d rather you didn’t do that. The customer is always right!"
    ],
    [
     "Maria",
     "Quatsch! Der Kunde hat nicht immer recht.",
     "Nonsense! The customer isn’t always right."
    ],
    [
     "Tom",
     "Das stimmt, aber du musst höflicher sein!",
     "That’s true, but you must be more polite!"
    ],
    [
     "Maria",
     "Frau Schneider, ich möchte einfach nicht, dass Sie mich missverstehen. Ich würde die folgende Änderung vorschlagen.",
     "Mrs Schneider, I just don’t want you to misunderstand me. I would suggest the following change."
    ]
   ],
   "qs": [
    {
     "q": "What does Maria think of Frau Schneider’s plan?",
     "a": [
      "it won’t work",
      "it will not work"
     ]
    },
    {
     "q": "Which colloquial word does Maria use to Tom but not to Frau Schneider?",
     "a": [
      "Quatsch"
     ]
    },
    {
     "q": "What does Maria offer Frau Schneider at the end?",
     "a": [
      "a change",
      "to suggest a change",
      "a suggested change"
     ]
    }
   ]
  },
  "text": {
   "title": "Höflich, aber nicht gerade freundlich",
   "kind": "Story",
   "paras": [
    [
     "Wegen eines Verkehrsstaus kamen wir zur Sitzung zu spät. Frau Schneider lächelte höflich und sagte: „Ich hätte nichts dagegen, wenn wir jetzt anfangen würden.“ Das war höflich, aber nicht gerade freundlich.",
     "Because of a traffic jam, we were late for the meeting. Mrs Schneider smiled politely and said, “I wouldn’t mind if we started now.” That was polite, but not exactly friendly."
    ],
    [
     "Dann zeigte sie uns ihren Plan, und Tom sagte laut: „Das kapier ich nicht.“ So redet man mit Freunden, aber nicht mit einer Kundin. Ich fragte deshalb noch einmal: „Könnten Sie das genauer ausführen?“",
     "Then she showed us her plan, and Tom said loudly, “I don’t get it.” That is how you talk to friends, but not to a client. So I asked again, “Could you be more specific?”"
    ],
    [
     "Nach der Sitzung sagte ich zu Tom: „Es wäre mir lieber, wenn du mit Kunden höflicher reden würdest.“ – „Quatsch“, antwortete er, „sie hat mich doch verstanden!“ Am nächsten Tag schrieb er ihr trotzdem: „Ich möchte einfach nicht, dass Sie mich missverstehen.“",
     "After the meeting I said to Tom, “I’d prefer it if you talked to clients more politely.” “Nonsense,” he answered, “she understood me, didn’t she?” The next day he wrote to her all the same: “I just don’t want you to misunderstand me.”"
    ]
   ],
   "qs": [
    {
     "q": "Why were they late?",
     "a": [
      "a traffic jam",
      "because of a traffic jam",
      "traffic"
     ]
    },
    {
     "q": "How does the narrator judge Frau Schneider’s first remark?",
     "a": [
      "polite but not exactly friendly",
      "polite but not friendly"
     ]
    },
    {
     "q": "What does the narrator say instead of Tom’s “Das kapier ich nicht”?",
     "a": [
      "Könnten Sie das genauer ausführen?",
      "could you be more specific"
     ]
    },
    {
     "q": "What shows that Tom took the criticism seriously after all?",
     "a": [
      "he wrote to her the next day",
      "he wrote to Frau Schneider",
      "he wrote to the client"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your client’s plan has a serious problem. Write two short messages about it (100–130 words together): one to the client, Frau Schneider, and one to your colleague Tom, whom you call du.",
   "sub": "The same problem in two registers: softened bad news, a suggested change and a distanced request to the client; a frank opinion to Tom, followed by one tactful request.",
   "use": [
    "die Änderung",
    "funktionieren",
    "unter uns"
   ],
   "model": [
    "Sehr geehrte Frau Schneider, vielen Dank für Ihren Plan, den wir gründlich geprüft haben. Ich fürchte allerdings, dass er in dieser Form nicht funktionieren wird, weil wir zu wenig Zeit haben. Ich würde daher die folgende Änderung vorschlagen: Wir fangen erst im Mai an. Ich wäre Ihnen dankbar, wenn wir das Problem am Montag besprechen könnten. Mit freundlichen Grüßen, Maria Schmidt. – Hallo Tom, der Plan ist Mist, aber das muss unter uns bleiben. Bis März schaffen wir das nie, das weißt du so gut wie ich. Frau Schneider habe ich es etwas netter gesagt. Es wäre mir lieber, wenn du in der Sitzung nichts dazu sagen würdest. Könntest du am Montag etwas früher kommen? Maria",
    "Gives the client the verdict as a fear and a suggestion, tells Tom bluntly, then turns tactful with him as well, without leaving du."
   ]
  },
  "situations": [
   {
    "prompt": "In a meeting your client, Frau Schneider, has explained a point too vaguely. Ask her to be more specific. Then turn to your colleague Tom, whom you call du, and ask for a quick word in private.",
    "criteria": [
     "Uses Könnten Sie … to Frau Schneider, not a colloquial phrase such as Das kapier ich nicht",
     "Switches to dir for Tom within the same turn",
     "Keeps the request to Tom tactful with Könnte ich …"
    ],
    "model": [
     "Könnten Sie das genauer ausführen? Tom, könnte ich einmal kurz unter vier Augen mit dir sprechen?",
     "Could you be more specific? Tom, can I talk to you in private for a minute?"
    ],
    "evidence": [
     "Könnte ich einmal kurz unter vier Augen mit dir sprechen?",
     "Can I talk to you in private for a minute?"
    ]
   },
   {
    "prompt": "Your client asks what you think of her plan; you are sure it will fail. Tell her so gently. She leaves the room, and your old friend Tom says the customer is always right. Contradict him as bluntly as friends do.",
    "criteria": [
     "Softens the verdict to the client with Ich fürchte, dass … and Ihr",
     "Drops the softening with Tom and contradicts him directly",
     "Uses Quatsch or another colloquial word only to Tom"
    ],
    "model": [
     "Ich fürchte, dass Ihr Plan nicht funktionieren wird. – Quatsch, Tom! Der Kunde hat nicht immer recht.",
     "I’m afraid your plan won’t work. – Nonsense, Tom! The customer isn’t always right."
    ],
    "evidence": [
     "Ich fürchte, dass Ihr Plan nicht funktionieren wird.",
     "I’m afraid your plan won’t work."
    ]
   },
   {
    "prompt": "You have just told your colleague Maria (du) something confidential. Ask her indirectly, without an order, to keep it between the two of you. At that moment an important visitor, Herr Schmidt, comes in too early: ask him to wait here.",
    "criteria": [
     "Makes the wish to Maria hypothetical with Es wäre mir lieber, wenn …",
     "Puts a Konjunktiv II form such as bliebe or bleiben würde at the end of the wenn-clause",
     "Addresses Herr Schmidt with Ihnen or Sie and a distanced request, not an imperative"
    ],
    "model": [
     "Maria, es wäre mir lieber, wenn das unter uns bliebe. – Herr Schmidt, würde es Ihnen etwas ausmachen, hier zu warten?",
     "Maria, I’d prefer it if that stayed between the two of us. – Mr Schmidt, would you mind waiting here?"
    ],
    "evidence": [
     "Es wäre mir lieber, wenn das, was ich dir jetzt erzählen werde, unter uns bliebe.",
     "I’d prefer it if what I’m about to tell you stayed between the two of us."
    ]
   }
  ]
 }
]);
