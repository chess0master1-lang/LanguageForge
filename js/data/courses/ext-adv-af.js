import { advBlock } from './_adv.js';

// Afrikaans B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AF = advBlock('af', 29, [
 {
  "level": "B1",
  "title": "Het jy dit al probeer? Experiences and results",
  "goal": "Talk about what has or has not happened so far, using al, reeds, sopas, nog nie and nog nooit … nie.",
  "can": [
   "Ask whether someone has done something yet with Het jy … al …?",
   "Say already, just, not yet and never with reeds, sopas, nog nie and nog nooit … nie",
   "Report results with verbs that take no ge-: het verdwyn, het vergeet, het ontmoet"
  ],
  "words": [
   [
    "reeds",
    "already",
    "adv"
   ],
   [
    "sopas",
    "just (a moment ago)",
    "adv"
   ],
   [
    "nog nie",
    "not yet",
    "phrase"
   ],
   [
    "nog nooit",
    "never (so far)",
    "phrase"
   ],
   [
    "nog altyd",
    "always (up to now)",
    "phrase"
   ],
   [
    "oral",
    "everywhere",
    "adv"
   ],
   [
    "vergeet",
    "to forget",
    "v"
   ],
   [
    "verdwyn",
    "to disappear",
    "v"
   ],
   [
    "ontmoet",
    "to meet",
    "v"
   ],
   [
    "ontvang",
    "to receive",
    "v"
   ],
   [
    "beursie",
    "wallet",
    "n"
   ],
   [
    "niemand",
    "nobody",
    "n"
   ],
   [
    "gesluit",
    "locked (past participle of sluit)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Already, not yet and never",
   "summary": "Afrikaans uses the ordinary past with het plus words like al and reeds to talk about experience so far: Het jy dit al probeer? means Have you tried it yet?",
   "body": [
    "Afrikaans has one past form, **het** + past participle, for both English \"I did\" and \"I have done\". The idea of \"so far\" comes from context and small adverbs. **Ons het oral gekyk.** is glossed \"We've looked everywhere.\" and **Jy het reeds vergeet.** is \"You've already forgotten.\"",
    "In a question **al** asks \"yet?\": **Het jy dit al probeer?** (Have you tried it yet?). In a statement it means \"already\": **Teen die tyd dat ons getrou het, was sy ouers al oorlede.** (At the time we got married, his parents had already died.) **Reeds** also means \"already\": **Ek was reeds hier.** (I've been here before.)",
    "For \"not yet\" use **nog nie**: **Tom doen dit nog nie.** (Tom isn't doing that yet.) For \"never (so far)\" use **nog nooit**, and remember the closing **nie** at the end of the clause: **Ek het briewe ontvang van 'n persoon wat ek nog nooit ontmoet het nie.** (I got letters from a person I've never met.)",
    "**Sopas** means \"just\", for something that happened a moment ago: **Ek het sopas my rekenaar geformateer.** (I just formatted my computer.) **Nog altyd** means \"always, up to now\": **Ek het nog altyd 'n sagte plekkie vir Mary gehad.** (I have always had a soft spot for Mary.)",
    "Verbs that begin with **ver-** or **ont-** take no **ge-** in the past: **My beursie het verdwyn.** (My wallet's gone.), **Jy het reeds vergeet.**, **wat ek nog nooit ontmoet het nie**, **Ek het briewe ontvang**. Compare **gekyk** and **gesluit**, which do take ge-."
   ],
   "ex": [
    [
     "Het jy dit al probeer?",
     "Have you tried it yet?"
    ],
    [
     "Jy het reeds vergeet.",
     "You've already forgotten."
    ],
    [
     "Ons het oral gekyk.",
     "We've looked everywhere."
    ],
    [
     "My beursie het verdwyn.",
     "My wallet's gone."
    ],
    [
     "Ek het sopas my rekenaar geformateer.",
     "I just formatted my computer."
    ],
    [
     "Ek het briewe ontvang van 'n persoon wat ek nog nooit ontmoet het nie.",
     "I got letters from a person I've never met."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: Have you tried it yet?",
     [
      "Het jy dit al probeer?"
     ]
    ],
    [
     "Say in Afrikaans: You've already forgotten.",
     [
      "Jy het reeds vergeet."
     ]
    ],
    [
     "Say in Afrikaans: We've looked everywhere.",
     [
      "Ons het oral gekyk."
     ]
    ],
    [
     "Say in Afrikaans: My wallet's gone.",
     [
      "My beursie het verdwyn."
     ]
    ],
    [
     "Say in Afrikaans: Tom isn't doing that yet.",
     [
      "Tom doen dit nog nie."
     ]
    ],
    [
     "Say in Afrikaans: I've been here before.",
     [
      "Ek was reeds hier."
     ]
    ]
   ],
   "mistake": [
    "Ek het briewe ontvang van 'n persoon wat ek nog nooit ontmoet het.",
    "Ek het briewe ontvang van 'n persoon wat ek nog nooit ontmoet het nie.",
    "Nog nooit needs the closing nie at the end of its clause, just like nie … nie."
   ]
  },
  "dialogue": {
   "title": "Die beursie",
   "lines": [
    [
     "A",
     "My beursie het verdwyn.",
     "My wallet's gone."
    ],
    [
     "B",
     "Het jy oral gekyk?",
     "Have you looked everywhere?"
    ],
    [
     "A",
     "Ja, ons het oral gekyk.",
     "Yes, we've looked everywhere."
    ],
    [
     "B",
     "Niemand was binne nie.",
     "Nobody's been inside."
    ],
    [
     "A",
     "Ek weet. Ek het sopas die deur gesluit.",
     "I know. I just locked the door."
    ],
    [
     "B",
     "Jy het reeds vergeet. Dit is in my kar.",
     "You've already forgotten. It's in my car."
    ],
    [
     "A",
     "Ja, ek het dit gesnap. Dankie!",
     "Yeah, I got it. Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "What has A lost?",
     "a": [
      "A wallet",
      "the wallet",
      "his wallet"
     ]
    },
    {
     "q": "Where is it?",
     "a": [
      "In B's car",
      "in the car",
      "in my car"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Toe hy my gedruk het: telling a story in order",
  "goal": "Narrate past events in sequence with toe, tydens, gedurende, teen die tyd dat and die laaste keer wat.",
  "can": [
   "Link past events with toe + verb-final clause",
   "Frame a story with tydens, gedurende and die laaste keer wat",
   "Put het or was straight after a time phrase that opens the sentence"
  ],
  "words": [
   [
    "toe",
    "when (one past event); then",
    "conj"
   ],
   [
    "tydens",
    "during",
    "prep"
   ],
   [
    "gedurende",
    "during",
    "prep"
   ],
   [
    "teen die tyd dat",
    "by the time that",
    "phrase"
   ],
   [
    "die laaste keer",
    "the last time",
    "phrase"
   ],
   [
    "later",
    "later",
    "adv"
   ],
   [
    "reis",
    "trip, journey",
    "n"
   ],
   [
    "besoek",
    "to visit",
    "v"
   ],
   [
    "ondervind",
    "to experience, run into",
    "v"
   ],
   [
    "probleme",
    "problems",
    "n"
   ],
   [
    "amper",
    "almost",
    "adv"
   ],
   [
    "gedruk",
    "hugged (past participle of druk)",
    "v"
   ],
   [
    "gevind",
    "found (past participle of vind)",
    "v"
   ],
   [
    "hotel",
    "hotel",
    "n"
   ]
  ],
  "grammar": {
   "title": "Telling a story in order: toe, tydens, later",
   "summary": "Toe introduces a single past event and sends its verb to the end: Tom het amper my ribbes gekraak toe hy my gedruk het (Tom almost cracked my ribs when he hugged me).",
   "body": [
    "For one event in the past, \"when\" is **toe**, and like **omdat** and **dat** it sends the verb to the end of its clause: **Tom het amper my ribbes gekraak toe hy my gedruk het.** (Tom almost cracked my ribs when he hugged me.) For an event still to come the attested sentences use **wanneer**: **Ek sal jou sien wanneer ek terugkom.** (I'll see you when I get back.)",
    "When a time clause opens the sentence, the main clause starts with its verb: **Die laaste keer wat ek China toe was, het ek Shanghai besoek.** (The last time I went to China, I visited Shanghai.) and **Teen die tyd dat ons getrou het, was sy ouers al oorlede.** (At the time we got married, his parents had already died.) Notice **het ek** and **was sy ouers**, not ek het or sy ouers was.",
    "**Tydens** and **gedurende** both mean \"during\" and are followed by a noun phrase, again with the verb straight after: **Tydens sy reis het Iwasaki baie probleme ondervind.** (During his trip, Iwasaki ran into trouble on many occasions.) and **Gedurende sy tyd met die span, het hy 403 doele in 468 verskynings aangeteken.**",
    "To move the story on, use **Toe** (then) and **later**: **Toe, 'n paar jaar later, in 1639 het 'n Engelse astronoom met die naam Jeremia Horrocks 'n oordrag van Venus observeer.** (Then, a few years later, in 1639, an English astronomer named Jeremiah Horrocks observed a transit of Venus.)"
   ],
   "ex": [
    [
     "Tom het amper my ribbes gekraak toe hy my gedruk het.",
     "Tom almost cracked my ribs when he hugged me."
    ],
    [
     "Die laaste keer wat ek China toe was, het ek Shanghai besoek.",
     "The last time I went to China, I visited Shanghai."
    ],
    [
     "Teen die tyd dat ons getrou het, was sy ouers al oorlede.",
     "At the time we got married, his parents had already died."
    ],
    [
     "Tydens sy reis het Iwasaki baie probleme ondervind.",
     "During his trip, Iwasaki ran into trouble on many occasions."
    ],
    [
     "Ek sal jou sien wanneer ek terugkom.",
     "I'll see you when I get back."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I'll see you when I get back.",
     [
      "Ek sal jou sien wanneer ek terugkom."
     ]
    ],
    [
     "Say in Afrikaans: The last time I went to China, I visited Shanghai.",
     [
      "Die laaste keer wat ek China toe was, het ek Shanghai besoek."
     ]
    ],
    [
     "Say in Afrikaans: During his trip, Iwasaki ran into trouble on many occasions.",
     [
      "Tydens sy reis het Iwasaki baie probleme ondervind."
     ]
    ],
    [
     "Say in Afrikaans: Tom almost cracked my ribs when he hugged me.",
     [
      "Tom het amper my ribbes gekraak toe hy my gedruk het."
     ]
    ],
    [
     "Say in Afrikaans: At the time we got married, his parents had already died.",
     [
      "Teen die tyd dat ons getrou het, was sy ouers al oorlede."
     ]
    ]
   ],
   "mistake": [
    "Die laaste keer wat ek China toe was, ek het Shanghai besoek.",
    "Die laaste keer wat ek China toe was, het ek Shanghai besoek.",
    "After a time clause the main clause starts with its verb: het ek, not ek het."
   ]
  },
  "dialogue": {
   "title": "Die reis na China",
   "lines": [
    [
     "A",
     "Wanneer het jy China besoek?",
     "When did you visit China?"
    ],
    [
     "B",
     "Die laaste keer wat ek China toe was, het ek Shanghai besoek.",
     "The last time I went to China, I visited Shanghai."
    ],
    [
     "A",
     "Hoe was die reis?",
     "How was the trip?"
    ],
    [
     "B",
     "Tydens die reis het ek baie probleme ondervind.",
     "During the trip I ran into a lot of trouble."
    ],
    [
     "A",
     "Wat het gebeur?",
     "What happened?"
    ],
    [
     "B",
     "My beursie het verdwyn toe ek in die hotel was.",
     "My wallet disappeared when I was in the hotel."
    ],
    [
     "A",
     "En toe?",
     "And then?"
    ],
    [
     "B",
     "Toe, 'n paar dae later, het die hotel dit gevind.",
     "Then, a few days later, the hotel found it."
    ]
   ],
   "qs": [
    {
     "q": "Which city did B visit?",
     "a": [
      "Shanghai"
     ]
    },
    {
     "q": "Who found the wallet?",
     "a": [
      "The hotel",
      "the hotel did"
     ]
    }
   ]
  },
  "text": {
   "title": "My reis na Shanghai",
   "kind": "Story",
   "paras": [
    [
     "Die laaste keer wat ek China toe was, het ek Shanghai besoek. Tydens die reis het ek baie probleme ondervind.",
     "The last time I went to China, I visited Shanghai. During the trip I ran into a lot of trouble."
    ],
    [
     "Die hotel was vol buitelanders. My beursie het verdwyn toe ek in die stad was, en ons het oral gekyk.",
     "The hotel was full of foreigners. My wallet disappeared when I was in the city, and we looked everywhere."
    ],
    [
     "Toe, 'n paar dae later, het die hotel dit gevind. Teen die tyd dat ek huis toe gegaan het, was ek baie moeg.",
     "Then, a few days later, the hotel found it. By the time I went home, I was very tired."
    ]
   ],
   "qs": [
    {
     "q": "Who was the hotel full of?",
     "a": [
      "Foreigners"
     ]
    },
    {
     "q": "How did the writer feel by the time they went home?",
     "a": [
      "Very tired",
      "tired"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short story (80–150 words) about a trip you made. Say where you went, what went wrong during the trip and what happened in the end.",
   "sub": "A good answer opens with a time phrase such as die laaste keer wat, uses toe with the verb at the end, uses tydens for \"during\" and moves the story on with later.",
   "use": [
    "toe",
    "tydens",
    "later"
   ],
   "model": [
    "Die laaste keer wat ek China toe was, het ek saam met my suster Shanghai besoek. Tydens die reis het ek baie probleme ondervind. My beursie het verdwyn toe ek in die hotel was. Ons het oral gekyk, maar ons kon dit nie vind nie. My suster moes vir alles betaal. Toe, 'n paar dae later, het die hotel dit gevind. Dit was in die restaurant! Ons het die mense bedank en saam daar gaan eet. Ek was baie bly.",
    "The model frames the story with die laaste keer wat, inverts het ek after it, and sequences events with tydens, toe and later."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ek wonder of jy my dalk sal kan help: services",
  "goal": "Make polite requests and explain a problem at a hotel, post counter or airline.",
  "can": [
   "Soften a request with Ek wonder of … dalk sal kan …",
   "Say what you would like with Ek sal graag … wil …",
   "Describe a fault with is stukkend and moet … word"
  ],
  "words": [
   [
    "wonder",
    "to wonder",
    "v"
   ],
   [
    "pakkie",
    "package, parcel",
    "n"
   ],
   [
    "besonderhede",
    "details",
    "n"
   ],
   [
    "versoek",
    "to request, want",
    "v"
   ],
   [
    "baas",
    "boss",
    "n"
   ],
   [
    "bespreking",
    "booking, reservation",
    "n"
   ],
   [
    "regstreeks",
    "directly",
    "adv"
   ],
   [
    "lugredery",
    "airline",
    "n"
   ],
   [
    "telefoon",
    "telephone",
    "n"
   ],
   [
    "stukkend",
    "broken",
    "adj"
   ],
   [
    "ontvries",
    "to defrost",
    "v"
   ],
   [
    "radio",
    "radio",
    "n"
   ],
   [
    "tarief",
    "rate, tariff",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite requests and service problems",
   "summary": "Soften a request with Ek wonder of … dalk: Ek wonder of jy my dalk sal kan help (I wonder if you might be able to help me).",
   "body": [
    "The politest way to ask for help in the attested material is **Ek wonder of jy my dalk sal kan help.** (I wonder if you might be able to help me.) **Of** means \"whether\" and, like **dat**, sends the verbs to the end, where they stack up: **sal kan help**. **Dalk** (maybe) softens it further.",
    "To say what you would like, wrap the verb in **sal graag … wil**: **Ek sal graag hierdie pakkie na Kanada toe wil pos.** (I'd like to mail this package to Canada.) The main verb **pos** comes last.",
    "To report a fault, describe the thing with **is** + adjective: **Die radio is stukkend.** (The radio is broken.) To say something needs doing, use **moet** + participle + **word**: **Hierdie yskas moet ontvries word.** (This fridge needs defrosting.)",
    "Staff often answer with **moet** for what you have to do: **In alle gevalle moet jy jou bespreking per telefoon regstreeks met die lugredery maak.** (In all cases, you must book by phone directly with the airline.) When an **as** clause comes first, the main clause starts with its verb: **As jy meer besonderhede oor dit versoek sal jy my baas moet vra.** (If you want more details about that, you'll have to ask my boss.)"
   ],
   "ex": [
    [
     "Ek wonder of jy my dalk sal kan help.",
     "I wonder if you might be able to help me."
    ],
    [
     "Ek sal graag hierdie pakkie na Kanada toe wil pos.",
     "I'd like to mail this package to Canada."
    ],
    [
     "Die radio is stukkend.",
     "The radio is broken."
    ],
    [
     "Hierdie yskas moet ontvries word.",
     "This fridge needs defrosting."
    ],
    [
     "In alle gevalle moet jy jou bespreking per telefoon regstreeks met die lugredery maak.",
     "In all cases, you must book by phone directly with the airline."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I wonder if you might be able to help me.",
     [
      "Ek wonder of jy my dalk sal kan help."
     ]
    ],
    [
     "Say in Afrikaans: I'd like to mail this package to Canada.",
     [
      "Ek sal graag hierdie pakkie na Kanada toe wil pos."
     ]
    ],
    [
     "Say in Afrikaans: The radio is broken.",
     [
      "Die radio is stukkend."
     ]
    ],
    [
     "Say in Afrikaans: This fridge needs defrosting.",
     [
      "Hierdie yskas moet ontvries word."
     ]
    ],
    [
     "Say in Afrikaans: If you want more details about that, you'll have to ask my boss.",
     [
      "As jy meer besonderhede oor dit versoek sal jy my baas moet vra."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the hotel desk",
   "lines": [
    [
     "A",
     "Ek wonder of jy my dalk sal kan help.",
     "I wonder if you might be able to help me."
    ],
    [
     "B",
     "Ja, wat is fout?",
     "Yes, what's wrong?"
    ],
    [
     "A",
     "Die radio is stukkend, en die yskas moet ontvries word.",
     "The radio is broken, and the fridge needs defrosting."
    ],
    [
     "B",
     "Ek sal dit nou doen.",
     "I'll do it now."
    ],
    [
     "A",
     "Ek wil ook my bespreking met die lugredery verander.",
     "I also want to change my booking with the airline."
    ],
    [
     "B",
     "In alle gevalle moet jy jou bespreking per telefoon regstreeks met die lugredery maak.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "A",
     "En meer besonderhede oor die tarief?",
     "And more details about the rate?"
    ],
    [
     "B",
     "As jy meer besonderhede oor dit versoek sal jy my baas moet vra.",
     "If you want more details about that, you'll have to ask my boss."
    ]
   ],
   "qs": [
    {
     "q": "What is broken?",
     "a": [
      "The radio",
      "the radio is broken"
     ]
    },
    {
     "q": "Who must A ask about the rate?",
     "a": [
      "The boss",
      "B's boss",
      "the manager"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at a service desk and need a stranger employee's help, and you want to ask in the most softened way.",
    "criteria": [
     "Uses Ek wonder of",
     "Includes dalk to soften the request"
    ],
    "model": [
     "Ek wonder of jy my dalk sal kan help.",
     "I wonder if you might be able to help me."
    ],
    "evidence": [
     "Ek wonder of jy my dalk sal kan help.",
     "I wonder if you might be able to help me."
    ]
   },
   {
    "prompt": "At the post office counter you tell the clerk, courteously, that you want to send a package to Canada.",
    "criteria": [
     "Uses the sal graag ... wil frame",
     "Puts the main verb pos at the end"
    ],
    "model": [
     "Ek sal graag hierdie pakkie na Kanada toe wil pos.",
     "I'd like to mail this package to Canada."
    ],
    "evidence": [
     "Ek sal graag hierdie pakkie na Kanada toe wil pos.",
     "I'd like to mail this package to Canada."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Ek dink nie …: giving opinions",
  "goal": "Give and weigh opinions with dink, dog and hoop, and judge whether something is worth it.",
  "can": [
   "Give an opinion with ek dink (nie), ek dog and ek hoop",
   "Judge things with die moeite werd and maak nie soveel saak nie",
   "Push back gently with Ek sou nie so seker wees nie"
  ],
  "words": [
   [
    "dog",
    "thought (past of dink)",
    "v"
   ],
   [
    "hoop",
    "to hope",
    "v"
   ],
   [
    "stem saam",
    "agree",
    "phrase"
   ],
   [
    "die moeite werd",
    "worth it, worthwhile",
    "phrase"
   ],
   [
    "saak",
    "matter",
    "n"
   ],
   [
    "soveel",
    "so much",
    "adv"
   ],
   [
    "beduidend",
    "significant",
    "adj"
   ],
   [
    "sleg",
    "bad",
    "adj"
   ],
   [
    "konsert",
    "concert",
    "n"
   ],
   [
    "musiek",
    "music",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving opinions: dink, dog, hoop",
   "summary": "Give an opinion with ek dink + clause: Ek dink nie Tom weet dat ek nie van hom hou nie (I don't think that Tom knows I don't like him).",
   "body": [
    "After **dink** and **hoop** the opinion can follow directly in normal word order, without **dat**: **Ek hoop jy stem saam.** (I hope you agree.) To deny, put **nie** after **dink**: **Ek dink nie Tom weet dat ek nie van hom hou nie.** (I don't think that Tom knows I don't like him.) Inside the **dat** clause the verb **hou** goes to the end, and the closing **nie** follows it.",
    "**Dog** is a past form meaning \"thought\", often for an opinion you held: **Ek dog dit mag dalk beduidend wees.** (I thought it might be significant.) **Mag dalk** softens the claim to \"might\".",
    "To weigh something up, use **die moeite werd** (worth it) and **saak** (matter): **Dis net nie die moeite werd nie.** (It's just not worth it.), **Dit maak nie soveel saak nie.** (It doesn't matter so much.) and **Dit lyk nie so sleg nie.** (It doesn't look so bad.)",
    "To disagree gently, use **sou** (would): **Ek sou nie so seker wees nie.** (I wouldn't be so sure.) and **Ek sou nie verbaas wees as Tom vroeg verlaat het nie.** (I wouldn't be surprised if Tom left early.)"
   ],
   "ex": [
    [
     "Ek hoop jy stem saam.",
     "I hope you agree."
    ],
    [
     "Ek dink nie Tom weet dat ek nie van hom hou nie.",
     "I don't think that Tom knows I don't like him."
    ],
    [
     "Ek dog dit mag dalk beduidend wees.",
     "I thought it might be significant."
    ],
    [
     "Dis net nie die moeite werd nie.",
     "It's just not worth it."
    ],
    [
     "Dit maak nie soveel saak nie.",
     "It doesn't matter so much."
    ],
    [
     "Ek sou nie so seker wees nie.",
     "I wouldn't be so sure."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I hope you agree.",
     [
      "Ek hoop jy stem saam."
     ]
    ],
    [
     "Say in Afrikaans: It's just not worth it.",
     [
      "Dis net nie die moeite werd nie."
     ]
    ],
    [
     "Say in Afrikaans: I wouldn't be so sure.",
     [
      "Ek sou nie so seker wees nie."
     ]
    ],
    [
     "Say in Afrikaans: It doesn't matter so much.",
     [
      "Dit maak nie soveel saak nie."
     ]
    ],
    [
     "Say in Afrikaans: I thought it might be significant.",
     [
      "Ek dog dit mag dalk beduidend wees."
     ]
    ],
    [
     "Say in Afrikaans: I wouldn't be surprised if Tom left early.",
     [
      "Ek sou nie verbaas wees as Tom vroeg verlaat het nie."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is dit die moeite werd?",
   "lines": [
    [
     "A",
     "Gaan jy na die konsert?",
     "Are you going to the concert?"
    ],
    [
     "B",
     "Nee. Dis net nie die moeite werd nie.",
     "No. It's just not worth it."
    ],
    [
     "A",
     "Hoekom? Ek dink dit is die moeite werd.",
     "Why? I think it is worth it."
    ],
    [
     "B",
     "Die kaartjies is duur.",
     "The tickets are expensive."
    ],
    [
     "A",
     "Dit maak nie soveel saak nie. Ek dog jy hou van musiek.",
     "It doesn't matter so much. I thought you liked music."
    ],
    [
     "B",
     "Ek sou nie so seker wees nie.",
     "I wouldn't be so sure."
    ],
    [
     "A",
     "Ek hoop jy stem saam. Kom ons gaan!",
     "I hope you agree. Let's go!"
    ]
   ],
   "qs": [
    {
     "q": "Why doesn't B want to go?",
     "a": [
      "The tickets are expensive",
      "it is expensive",
      "tickets are expensive"
     ]
    },
    {
     "q": "What does A think of the concert?",
     "a": [
      "It is worth it",
      "worth it"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tom moes dood gegaan het: deduction and speculation",
  "goal": "Speculate and draw conclusions about present and past situations with moet, moes, kon … het, dalk and miskien.",
  "can": [
   "Draw a conclusion with moet + wees and moes + participle + het",
   "Say what could have happened with kon + participle + het",
   "Speculate with dalk, miskien and heelwaarskynlik, putting the verb straight after them"
  ],
  "words": [
   [
    "miskien",
    "maybe",
    "adv"
   ],
   [
    "dalk",
    "maybe, perhaps",
    "adv"
   ],
   [
    "heelwaarskynlik",
    "most probably",
    "adv"
   ],
   [
    "moes",
    "must have; had to",
    "v"
   ],
   [
    "besig",
    "busy",
    "adj"
   ],
   [
    "waar",
    "true",
    "adj"
   ],
   [
    "oplossing",
    "solution",
    "n"
   ],
   [
    "maklike",
    "easy (attributive form)",
    "adj"
   ],
   [
    "gedink",
    "thought (past participle of dink)",
    "v"
   ],
   [
    "vermoed",
    "to suspect",
    "v"
   ],
   [
    "wetenskaplikes",
    "scientists",
    "n"
   ],
   [
    "geneem",
    "taken (past participle of neem)",
    "v"
   ],
   [
    "voorstelle",
    "suggestions",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction: moet, moes, kon … het",
   "summary": "Draw a conclusion with moet + wees: Tom moet kwaad wees (Tom must be angry).",
   "body": [
    "For a conclusion about now, use **moet** + **wees**: **Tom moet kwaad wees.** (Tom must be angry.) For a conclusion about the past, the attested material uses **moes** + participle + **het**: **Tom moes dood gegaan het.** (Tom must've died.) Be careful: the same shape with **moet** can mean \"should have\", as in **Sami moet gewag het.** (Sami should have waited.) Context decides.",
    "For what was possible but did not happen, use **kon** + participle + **het**: **Ek kon jou met jou eksamen gehelp het, maar jy wou nie dat ek jou help nie.** (I could have helped you with your exam, but you didn't want me to.) Scientists use the same frame for a careful guess: **Die Trikeratops kon sy sterk snawel gebruik het om die blare af te stroop.**",
    "**Dalk** and **miskien** both mean \"maybe\". When they open the sentence, the verb comes straight after them: **Dalk is hy besig.** (Maybe he's busy.), **Miskien is dit waar.** (Maybe it's true.) Inside a **dat** clause, **dalk** sits before the verbs at the end: **Ek het gedink dat Tom dit dalk gedoen het.** (I thought Tom probably did it.)",
    "For stronger likelihood use **heelwaarskynlik** (most probably) or **seker** (probably): **Tom het heelwaarskynlik dood gegaan.** (Tom probably died.) and **Hulle weet seker.** (They probably know.) In formal writing, **vermoed** (suspect) reports a careful conclusion: **Wetenskaplikes het vermoed dat Enceladus geologies aktief is.**"
   ],
   "ex": [
    [
     "Tom moet kwaad wees.",
     "Tom must be angry."
    ],
    [
     "Tom moes dood gegaan het.",
     "Tom must've died."
    ],
    [
     "Dalk is hy besig.",
     "Maybe he's busy."
    ],
    [
     "Miskien is dit waar.",
     "Maybe it's true."
    ],
    [
     "Ek het gedink dat Tom dit dalk gedoen het.",
     "I thought Tom probably did it."
    ],
    [
     "Daar is waarskynlik 'n maklike oplossing vir die probleem.",
     "There is probably an easy solution to the problem."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: Tom must be angry.",
     [
      "Tom moet kwaad wees."
     ]
    ],
    [
     "Say in Afrikaans, starting with dalk: Maybe he's busy.",
     [
      "Dalk is hy besig."
     ]
    ],
    [
     "Say in Afrikaans, starting with miskien: Maybe it's true.",
     [
      "Miskien is dit waar."
     ]
    ],
    [
     "Say in Afrikaans: They probably know.",
     [
      "Hulle weet seker."
     ]
    ],
    [
     "Say in Afrikaans: I thought Tom probably did it.",
     [
      "Ek het gedink dat Tom dit dalk gedoen het."
     ]
    ],
    [
     "Say in Afrikaans: I could have helped you with your exam, but you didn't want me to.",
     [
      "Ek kon jou met jou eksamen gehelp het, maar jy wou nie dat ek jou help nie."
     ]
    ]
   ],
   "mistake": [
    "Dalk hy is besig.",
    "Dalk is hy besig.",
    "When dalk or miskien opens the sentence, the verb comes straight after it."
   ]
  },
  "dialogue": {
   "title": "Waar is Tom?",
   "lines": [
    [
     "A",
     "Waar is Tom?",
     "Where is Tom?"
    ],
    [
     "B",
     "Dalk is hy besig.",
     "Maybe he's busy."
    ],
    [
     "A",
     "Hy is nie by die huis nie.",
     "He isn't at home."
    ],
    [
     "B",
     "Miskien het hy die bus geneem.",
     "Maybe he took the bus."
    ],
    [
     "A",
     "Sy kar is nie hier nie.",
     "His car isn't here."
    ],
    [
     "B",
     "Dan moes hy met die kar gegaan het.",
     "Then he must have gone by car."
    ],
    [
     "A",
     "Ek het gedink dat hy dalk hier sou wees.",
     "I thought he might be here."
    ],
    [
     "B",
     "Mary weet seker. Kom ons vra haar.",
     "Mary probably knows. Let's ask her."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think Tom went by car?",
     "a": [
      "His car isn't here",
      "the car is gone",
      "his car is not here"
     ]
    },
    {
     "q": "Who will they ask?",
     "a": [
      "Mary"
     ]
    }
   ]
  },
  "text": {
   "title": "Wat wetenskaplikes vermoed",
   "kind": "Article",
   "paras": [
    [
     "Die Trikeratops kon sy sterk snawel gebruik het om die blare af te stroop voordat dit die stomp gevreet het. Miskien is dit waar.",
     "A Triceratops could have used its strong beak to strip off the leaves before eating the trunk. Maybe it's true."
    ],
    [
     "Wetenskaplikes het vermoed dat Enceladus geologies aktief is en 'n moontlike bron is van Saturn se ysige E-ring. Wetenskaplikes dink dat “oselotte” diere (prooi) volg en vind deur reuk.",
     "Scientists have suspected Enceladus as geologically active and a possible source of Saturn's icy E ring. Scientists think that ocelots follow and find animals to eat (prey) by smell."
    ],
    [
     "Hulle probeer nog steeds vasstel net hoe groot die botsing was en hoe die Aarde affekteer sal word. Daar is waarskynlik 'n maklike oplossing vir die probleem.",
     "They are still trying to determine just how large the crash was and how the Earth will be affected. There is probably an easy solution to the problem."
    ]
   ],
   "qs": [
    {
     "q": "What could the Triceratops have used its beak for?",
     "a": [
      "To strip off the leaves",
      "stripping leaves",
      "to strip leaves"
     ]
    },
    {
     "q": "What have scientists suspected about Enceladus?",
     "a": [
      "That it is geologically active",
      "it is geologically active",
      "a possible source of Saturn's E ring"
     ]
    },
    {
     "q": "How do ocelots find their prey, according to scientists?",
     "a": [
      "By smell",
      "smell"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not arrived for an appointment and does not answer. Write 80–150 words speculating about what has happened and what you will do, separating what is certain from what is only possible.",
   "sub": "A good answer uses dalk and miskien with the verb straight after them, draws a past conclusion with moes + participle + het, and grades likelihood with heelwaarskynlik or seker.",
   "use": [
    "miskien",
    "dalk",
    "heelwaarskynlik",
    "moes"
   ],
   "model": [
    "Tom is nog nie hier nie, en hy antwoord nie sy foon nie. Ons afspraak was om sewe, en dit is al halfagt. Dalk is hy nog besig by die werk, of miskien het hy die bus gemis. Sy buurman sê egter dat Tom se kar nie by die huis is nie, so hy moes met die kar gery het. Dan sit hy heelwaarskynlik in die verkeer vas. Ek sal nog tien minute wag. Daarna bel ek vir Mary, want sy weet seker waar hy is.",
    "The model moves from open guesses (dalk, miskien) to a firm conclusion (moes … gery het) and a likely explanation (heelwaarskynlik), and keeps the verb right after each opening adverb."
   ]
  }
 }
]);
