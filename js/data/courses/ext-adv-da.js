import { advBlock } from './_adv.js';

// Danish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DA = advBlock('da', 30, [
 {
  "level": "B1",
  "title": "Først, derefter, da: telling events in order",
  "goal": "Tell a short story about past events in the order they happened.",
  "can": [
   "Order events with først and derefter",
   "Link clauses with før, efter at and da",
   "Put the verb second after a fronted time word: Derefter mistede hun bevidstheden"
  ],
  "words": [
   [
    "først",
    "first; not until (with a time)",
    "adv"
   ],
   [
    "derefter",
    "after that, then",
    "adv"
   ],
   [
    "efter at",
    "after (before a clause)",
    "conj"
   ],
   [
    "før",
    "before",
    "conj"
   ],
   [
    "da",
    "when (one event in the past)",
    "conj"
   ],
   [
    "brusebad",
    "shower",
    "n"
   ],
   [
    "hviskede",
    "whispered",
    "v"
   ],
   [
    "forlod",
    "left (a place)",
    "v"
   ],
   [
    "opdagede",
    "noticed, discovered",
    "v"
   ],
   [
    "nyhederne",
    "the news",
    "n"
   ],
   [
    "halvdelen",
    "half (of something)",
    "n"
   ],
   [
    "plæneklipper",
    "lawnmower",
    "n"
   ],
   [
    "middagstid",
    "noon, midday",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing past events: først, derefter, før, efter at, da",
   "summary": "Jeg tog et brusebad og gik derefter i seng means I took a shower and then went to bed.",
   "body": [
    "Use **først** for the first step: \"Vask først dine hænder.\" (Wash your hands first.) Be careful: with a time expression **først** means \"not until\": \"Han kom først ved middagstid.\" (He did not come till noon.)",
    "Use **derefter** for the next step: \"Jeg tog et brusebad og gik derefter i seng.\" (I took a shower and then went to bed.) When **derefter** opens the sentence, the verb comes second and the subject follows it: \"**Derefter mistede hun** bevidstheden.\" (Then, she lost consciousness.)",
    "Join two events with **før** (before) or **efter at** (after) plus a full clause: \"Jeg spiste halvdelen af æblet **før** jeg opdagede at der var en orm i det.\" For the earlier of two past events Danish uses **havde** + participle: \"**Efter at** Tom **havde hørt** nyhederne, var han i den syvende himmel.\" Notice that when the clause comes first, the main clause starts with its verb: **var han**.",
    "For a single event in the past, \"when\" is **da**: \"Toms plæneklipper gik i stykker, **da** han var halvvejs færdig med at slå græsset.\" A **da** clause can also come first, and again the main verb follows directly: \"**Da** Tom kiggede ned på æblet han var ved at spise, **blev han** klar over at han havde spist en halv orm.\""
   ],
   "ex": [
    [
     "Jeg tog et brusebad og gik derefter i seng.",
     "I took a shower and then went to bed."
    ],
    [
     "Derefter mistede hun bevidstheden.",
     "Then, she lost consciousness."
    ],
    [
     "Han kom først ved middagstid.",
     "He did not come till noon."
    ],
    [
     "Hun døde efter at hun havde været syg i lang tid.",
     "She died after she had been ill for a long time."
    ],
    [
     "Jeg spiste halvdelen af æblet før jeg opdagede at der var en orm i det.",
     "I ate half the apple before I noticed there was a worm in it."
    ],
    [
     "Toms plæneklipper gik i stykker, da han var halvvejs færdig med at slå græsset.",
     "Tom's mower broke down when he was half way through mowing his lawn."
    ]
   ],
   "drills": [
    [
     "Say in Danish: I took a shower and then went to bed.",
     [
      "Jeg tog et brusebad og gik derefter i seng."
     ]
    ],
    [
     "Say in Danish: Wash your hands first.",
     [
      "Vask først dine hænder."
     ]
    ],
    [
     "Say in Danish, starting with the time word: Then, she lost consciousness.",
     [
      "Derefter mistede hun bevidstheden."
     ]
    ],
    [
     "Say in Danish: She died after she had been ill for a long time.",
     [
      "Hun døde efter at hun havde været syg i lang tid."
     ]
    ],
    [
     "Say in Danish: He did not come till noon.",
     [
      "Han kom først ved middagstid."
     ]
    ],
    [
     "Say in Danish: Tom whispered something to Mary and then left the room.",
     [
      "Tom hviskede noget til Mary, og forlod derefter rummet."
     ]
    ]
   ],
   "mistake": [
    "Derefter hun mistede bevidstheden.",
    "Derefter mistede hun bevidstheden.",
    "After a fronted time word like derefter the verb comes second, before the subject."
   ]
  },
  "dialogue": {
   "title": "Hvad skete der?",
   "lines": [
    [
     "A",
     "Hvad skete der i går?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Jeg spiste halvdelen af æblet før jeg opdagede at der var en orm i det.",
     "I ate half the apple before I noticed there was a worm in it."
    ],
    [
     "A",
     "Og hvad gjorde du derefter?",
     "And what did you do after that?"
    ],
    [
     "B",
     "Jeg tog et brusebad og gik derefter i seng.",
     "I took a shower and then went to bed."
    ],
    [
     "A",
     "Og Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Efter at Tom havde hørt nyhederne, var han i den syvende himmel.",
     "After he heard the news, Tom was in seventh heaven."
    ],
    [
     "A",
     "Og Mary?",
     "And Mary?"
    ],
    [
     "B",
     "Tom hviskede noget til Mary, og forlod derefter rummet.",
     "Tom whispered something to Mary and then left the room."
    ]
   ],
   "qs": [
    {
     "q": "What did B notice after eating half the apple?",
     "a": [
      "A worm in it",
      "There was a worm"
     ]
    },
    {
     "q": "What did B do after the shower?",
     "a": [
      "Went to bed",
      "B went to bed"
     ]
    }
   ]
  },
  "text": {
   "title": "Toms mærkelige dag",
   "kind": "Story",
   "paras": [
    [
     "Toms plæneklipper gik i stykker, da han var halvvejs færdig med at slå græsset. Tom tog sin hjelm på og satte sig derefter op på sin motorcykel.",
     "Tom's mower broke down when he was half way through mowing his lawn. Tom put on his helmet and then got on his motorcycle."
    ],
    [
     "Da Tom kiggede ned på æblet han var ved at spise, blev han klar over at han havde spist en halv orm. Han så ud som han havde set et spøgelse.",
     "When Tom looked down at the apple he was eating, he realized that he had eaten half a worm. He looked as if he had seen a ghost."
    ],
    [
     "Efter at Tom havde hørt nyhederne, var han i den syvende himmel. Tom hviskede noget til Mary, og forlod derefter rummet.",
     "After he heard the news, Tom was in seventh heaven. Tom whispered something to Mary and then left the room."
    ]
   ],
   "qs": [
    {
     "q": "What broke while Tom was mowing the lawn?",
     "a": [
      "His mower",
      "The lawnmower"
     ]
    },
    {
     "q": "What had Tom eaten half of?",
     "a": [
      "A worm",
      "Half a worm"
     ]
    },
    {
     "q": "How did Tom feel after hearing the news?",
     "a": [
      "In seventh heaven",
      "Very happy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a day when things went wrong. Tell at least four events in the order they happened, using først, derefter, før and efter at.",
   "sub": "A good answer opens with først, moves on with derefter, links two events with før or efter at, uses havde + participle for the earlier event, and keeps the verb second after a fronted time word.",
   "use": [
    "derefter",
    "efter at",
    "før"
   ],
   "model": [
    "Først gik min plæneklipper i stykker, da jeg var halvvejs færdig med at slå græsset. Derefter spiste jeg halvdelen af et æble, før jeg opdagede at der var en orm i det. Efter at jeg havde hørt nyhederne, var jeg i den syvende himmel. Jeg tog et brusebad og gik derefter i seng.",
    "Each sentence moves the story forward, and the verb comes second after Først, Derefter and the efter at clause."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Du bør, du burde: advice and necessity",
  "goal": "Give advice, express necessity and regret what you should have done.",
  "can": [
   "Give advice with bør and burde",
   "Say what you have to do with er nødt til at and bliver nødt til at",
   "Express regret with burde have + participle"
  ],
  "words": [
   [
    "bør",
    "should, ought to",
    "v"
   ],
   [
    "burde",
    "should, ought to",
    "v"
   ],
   [
    "er nødt til",
    "has to, must",
    "phrase"
   ],
   [
    "bliver nødt til",
    "will have to",
    "phrase"
   ],
   [
    "råd",
    "advice",
    "n"
   ],
   [
    "reglerne",
    "the rules",
    "n"
   ],
   [
    "pause",
    "break, pause",
    "n"
   ],
   [
    "tilladt",
    "allowed",
    "adj"
   ],
   [
    "paraply",
    "umbrella",
    "n"
   ],
   [
    "ødelagt",
    "broken, ruined",
    "adj"
   ],
   [
    "flytte",
    "to move (house)",
    "v"
   ],
   [
    "ventet",
    "waited",
    "v"
   ]
  ],
  "grammar": {
   "title": "Advice and necessity: bør, burde, er nødt til",
   "summary": "Du burde følge hans råd means You should follow his advice.",
   "body": [
    "**bør** gives advice or states what is right: \"Du **bør gå** hjem nu.\" (You should go home now.) \"Man **bør børste** sine tænder mindst to gange om dagen.\" The next verb is a bare infinitive with no **at**.",
    "**burde** also translates as \"should\" and is also followed by a bare infinitive: \"Du **burde følge** hans råd.\" (You should follow his advice.) \"Jeg synes, du **burde tage** dig en pause.\" **ikke** goes straight after it: \"Det **burde ikke** være tilladt.\" (That shouldn't be allowed.)",
    "To regret something you did not do, use **burde have** + past participle: \"Jeg **burde have ventet**.\" (I should have waited.) \"Jeg **burde have sagt** ja.\" (I should have said yes.)",
    "For real necessity, \"have to\", use **være nødt til at** + infinitive, which does take **at**: \"Jeg **er nødt til at** lære fransk.\" For the future use **bliver nødt til at**: \"Jeg **bliver nødt til at** flytte.\" (I'm going to have to move.) For the past use **var nødt til at**: \"Tom **var nødt til at** tage tilbage til Boston.\""
   ],
   "ex": [
    [
     "Du bør gå hjem nu.",
     "You should go home now."
    ],
    [
     "Du burde følge hans råd.",
     "You should follow his advice."
    ],
    [
     "Jeg burde have ventet.",
     "I should have waited."
    ],
    [
     "Jeg er nødt til at lære fransk.",
     "I have to learn French."
    ],
    [
     "Jeg bliver nødt til at flytte.",
     "I'm going to have to move."
    ],
    [
     "Du er nødt til at følge reglerne.",
     "You need to follow the rules."
    ]
   ],
   "drills": [
    [
     "Say in Danish, using bør: You should go home now.",
     [
      "Du bør gå hjem nu."
     ]
    ],
    [
     "Say in Danish: I should have waited.",
     [
      "Jeg burde have ventet."
     ]
    ],
    [
     "Say in Danish: I'm going to have to move.",
     [
      "Jeg bliver nødt til at flytte."
     ]
    ],
    [
     "Say in Danish, using burde: You should follow his advice.",
     [
      "Du burde følge hans råd."
     ]
    ],
    [
     "Say in Danish: Tom had to go back to Boston.",
     [
      "Tom var nødt til at tage tilbage til Boston."
     ]
    ],
    [
     "Say in Danish: That shouldn't be allowed.",
     [
      "Det burde ikke være tilladt."
     ]
    ]
   ],
   "mistake": [
    "Du bør at gå hjem nu.",
    "Du bør gå hjem nu.",
    "bør and burde take the infinitive without at; only være nødt til needs at."
   ]
  },
  "dialogue": {
   "title": "Hvad bør jeg gøre?",
   "lines": [
    [
     "A",
     "Jeg har mistet min paraply. Jeg bliver nødt til at købe en ny.",
     "I've lost my umbrella. I must buy a new one."
    ],
    [
     "B",
     "Måske kommer der regn. Vi bør tage paraplyer med.",
     "It might rain. We should take umbrellas with us."
    ],
    [
     "A",
     "Og stolen er ødelagt.",
     "And the chair is broken."
    ],
    [
     "B",
     "Du bør få nogen til at reparere den.",
     "You'd better get someone to fix it."
    ],
    [
     "A",
     "Jeg er så træt.",
     "I'm so tired."
    ],
    [
     "B",
     "Jeg synes, du burde tage dig en pause.",
     "I think you should take a break."
    ],
    [
     "A",
     "Du har ret. Det burde jeg gøre.",
     "You're right. I should do that."
    ]
   ],
   "qs": [
    {
     "q": "What does A have to buy?",
     "a": [
      "A new umbrella",
      "An umbrella"
     ]
    },
    {
     "q": "What does B advise A to do about being tired?",
     "a": [
      "Take a break",
      "To take a break"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Har du nogensinde …? Experiences and results",
  "goal": "Ask and talk about life experiences and about what has or has not happened yet.",
  "can": [
   "Ask Har du nogensinde …?",
   "Say what has already happened with allerede",
   "Say what has not happened yet with endnu ikke"
  ],
  "words": [
   [
    "nogensinde",
    "ever",
    "adv"
   ],
   [
    "endnu ikke",
    "not yet",
    "phrase"
   ],
   [
    "tyrkisk",
    "Turkish",
    "adj"
   ],
   [
    "været",
    "been",
    "v"
   ],
   [
    "skrevet",
    "written",
    "v"
   ],
   [
    "faldet i søvn",
    "fallen asleep",
    "phrase"
   ],
   [
    "aftensmad",
    "dinner, supper",
    "n"
   ],
   [
    "største",
    "biggest",
    "adj"
   ],
   [
    "bedste",
    "best",
    "adj"
   ],
   [
    "klaget",
    "complained",
    "v"
   ],
   [
    "kopper",
    "cups",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: nogensinde, allerede, endnu ikke",
   "summary": "Har du nogensinde været i Mexico? means Have you ever been to Mexico?",
   "body": [
    "To ask about life experience, use **har** + subject + **nogensinde** + past participle: \"Har du **nogensinde** spist tyrkisk mad?\" (Have you ever eaten Turkish food?) \"Har du **nogensinde** været i Mexico?\"",
    "**allerede** (already) marks a result that is in place now. It stands between the auxiliary and the participle: \"Jeg har **allerede** skrevet et brev.\" Verbs of change of state such as **falde** use **er**: \"Tom er **allerede** faldet i søvn.\" (Tom has already gone to sleep.)",
    "**endnu ikke** (not yet) also goes between the auxiliary and the participle: \"Jeg har **endnu ikke** spist.\" (I haven't eaten yet.) **endnu** can open a sentence, and then the verb comes second: \"**Endnu har** ingen klaget.\" (Nobody's complained yet.)",
    "After a superlative, \"ever\" describes the noun: \"Det var den bedste jul **nogensinde**.\" (That was the best Christmas ever.) Inside a clause, **nogensinde** comes before the finite verb, as **ikke** does: \"Dette er det største æble jeg **nogensinde har** set.\""
   ],
   "ex": [
    [
     "Har du nogensinde været i Mexico?",
     "Have you ever been to Mexico?"
    ],
    [
     "Jeg har allerede skrevet et brev.",
     "I have already written a letter."
    ],
    [
     "Tom er allerede faldet i søvn.",
     "Tom has already gone to sleep."
    ],
    [
     "Jeg har endnu ikke spist.",
     "I haven't eaten yet."
    ],
    [
     "Dette er det største æble jeg nogensinde har set.",
     "This is the biggest apple I've ever seen."
    ],
    [
     "Det var den bedste jul nogensinde.",
     "That was the best Christmas ever."
    ]
   ],
   "drills": [
    [
     "Say in Danish: Have you ever been to Mexico?",
     [
      "Har du nogensinde været i Mexico?"
     ]
    ],
    [
     "Say in Danish: I have already written a letter.",
     [
      "Jeg har allerede skrevet et brev."
     ]
    ],
    [
     "Say in Danish: I haven't eaten yet.",
     [
      "Jeg har endnu ikke spist."
     ]
    ],
    [
     "Say in Danish: Tom has already gone to sleep.",
     [
      "Tom er allerede faldet i søvn."
     ]
    ],
    [
     "Say in Danish: This is the biggest apple I've ever seen.",
     [
      "Dette er det største æble jeg nogensinde har set."
     ]
    ],
    [
     "Say in Danish: Have you already eaten dinner?",
     [
      "Har du allerede spist aftensmad?"
     ]
    ]
   ],
   "mistake": [
    "Dette er det største æble jeg har nogensinde set.",
    "Dette er det største æble jeg nogensinde har set.",
    "Inside a clause the adverb nogensinde comes before the finite verb har, just like ikke."
   ]
  },
  "dialogue": {
   "title": "Har du nogensinde …?",
   "lines": [
    [
     "A",
     "Har du nogensinde spist tyrkisk mad?",
     "Have you ever eaten Turkish food?"
    ],
    [
     "B",
     "Ja. Har du nogensinde været i Mexico?",
     "Yes. Have you ever been to Mexico?"
    ],
    [
     "A",
     "Nej, aldrig.",
     "No, never."
    ],
    [
     "B",
     "Har du allerede spist aftensmad?",
     "Have you already eaten dinner?"
    ],
    [
     "A",
     "Nej, jeg har endnu ikke spist.",
     "No, I haven't eaten yet."
    ],
    [
     "B",
     "Tom er allerede faldet i søvn.",
     "Tom has already gone to sleep."
    ],
    [
     "A",
     "Jeg har allerede ventet en halv time.",
     "I've already waited for half an hour."
    ]
   ],
   "qs": [
    {
     "q": "Has A been to Mexico?",
     "a": [
      "No",
      "No, never"
     ]
    },
    {
     "q": "Has A eaten dinner?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Who has already fallen asleep?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Har du noget imod at …? Requests and complaints",
  "goal": "Ask for things politely, describe what is wrong and make a complaint.",
  "can": [
   "Ask Har du noget imod at …? and Kunne du …?",
   "Say what is wrong with virker ikke and er i stykker",
   "Complain with Jeg er her for at klage and Jeg forlanger en forklaring"
  ],
  "words": [
   [
    "noget imod",
    "anything against (would you mind)",
    "phrase"
   ],
   [
    "lufte",
    "to walk (a dog), to air",
    "v"
   ],
   [
    "skrue ned for",
    "turn down",
    "phrase"
   ],
   [
    "langsommere",
    "more slowly",
    "adv"
   ],
   [
    "virker",
    "works",
    "v"
   ],
   [
    "i stykker",
    "broken",
    "phrase"
   ],
   [
    "termostaten",
    "the thermostat",
    "n"
   ],
   [
    "klage",
    "to complain",
    "v"
   ],
   [
    "forlanger",
    "demand",
    "v"
   ],
   [
    "krævede",
    "demanded",
    "v"
   ],
   [
    "pengene",
    "the money",
    "n"
   ],
   [
    "fjernsynet",
    "the television",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite requests and complaints",
   "summary": "Har du noget imod at lufte hunden? means Would you mind walking the dog?",
   "body": [
    "**Har du noget imod at** + infinitive asks someone to do something: \"**Har du noget imod at** lufte hunden?\" (Would you mind walking the dog?) Followed by a clause with its own subject it asks permission: \"Har I noget imod at **jeg ryger** her?\" The past form works like English \"would you mind if I sat\": \"**Ville du have noget imod at** jeg satte mig her?\"",
    "**Kunne du** + infinitive is a polite request: \"**Kunne du** skrue ned for fjernsynet?\" (Could you turn down the TV?) \"**Kunne du** tale en smule langsommere?\"",
    "To say what is wrong, use **virker ikke** (doesn't work) or **er i stykker** (is broken): \"Min computer **virker ikke**.\" \"Fjernbetjeningen **er i stykker**.\"",
    "To complain firmly: \"Jeg er her for at **klage**.\" (I'm here to make a complaint.) \"Jeg **forlanger** en forklaring.\" (I demand an explanation.) To report a demand: \"Sarah **krævede** at få pengene tilbage.\" (Sarah demanded a refund.)"
   ],
   "ex": [
    [
     "Har du noget imod at lufte hunden?",
     "Would you mind walking the dog?"
    ],
    [
     "Ville du have noget imod at jeg satte mig her?",
     "Would you mind if I sat here?"
    ],
    [
     "Kunne du skrue ned for fjernsynet?",
     "Could you turn down the TV?"
    ],
    [
     "Min computer virker ikke.",
     "My computer isn't working."
    ],
    [
     "Fjernbetjeningen er i stykker.",
     "The remote control is broken."
    ],
    [
     "Sarah krævede at få pengene tilbage.",
     "Sarah demanded that she be given a refund."
    ]
   ],
   "drills": [
    [
     "Say in Danish: Would you mind walking the dog?",
     [
      "Har du noget imod at lufte hunden?"
     ]
    ],
    [
     "Say in Danish: Could you turn down the TV?",
     [
      "Kunne du skrue ned for fjernsynet?"
     ]
    ],
    [
     "Say in Danish: My computer isn't working.",
     [
      "Min computer virker ikke."
     ]
    ],
    [
     "Say in Danish: The remote control is broken.",
     [
      "Fjernbetjeningen er i stykker."
     ]
    ],
    [
     "Say in Danish: I'm here to make a complaint.",
     [
      "Jeg er her for at klage."
     ]
    ],
    [
     "Say in Danish: I demand an explanation.",
     [
      "Jeg forlanger en forklaring."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Jeg er her for at klage",
   "lines": [
    [
     "A",
     "Jeg er her for at klage.",
     "I'm here to make a complaint."
    ],
    [
     "B",
     "Hvad er der galt?",
     "What's wrong?"
    ],
    [
     "A",
     "Termostaten virker ikke, og fjernbetjeningen er i stykker.",
     "The thermostat doesn't work, and the remote control is broken."
    ],
    [
     "B",
     "Har du noget imod, at jeg stiller dig nogle spørgsmål?",
     "Would you mind if I asked you some questions?"
    ],
    [
     "A",
     "Nej. Men jeg forlanger en forklaring.",
     "No. But I demand an explanation."
    ],
    [
     "B",
     "Kunne du tale en smule langsommere?",
     "Can you speak a little slower?"
    ],
    [
     "A",
     "Termostaten virker ikke.",
     "The thermostat doesn't work."
    ]
   ],
   "qs": [
    {
     "q": "Which two things are not working?",
     "a": [
      "The thermostat and the remote control",
      "Thermostat and remote"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "Speak a little slower",
      "Speak more slowly"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You ask a neighbour courteously to take your dog out for a walk.",
    "criteria": [
     "Uses the softening frame Har du noget imod at",
     "Follows it with an infinitive"
    ],
    "model": [
     "Har du noget imod at lufte hunden?",
     "Would you mind walking the dog?"
    ],
    "evidence": [
     "Har du noget imod at lufte hunden?",
     "Would you mind walking the dog?"
    ]
   },
   {
    "prompt": "At a shop counter you are angry and tell the manager firmly that you are there to complain.",
    "criteria": [
     "States the purpose of complaining directly",
     "Does not use a softening request frame"
    ],
    "model": [
     "Jeg er her for at klage.",
     "I'm here to make a complaint."
    ],
    "evidence": [
     "Jeg er her for at klage.",
     "I'm here to make a complaint."
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Består af, betragtes som: the language of science and administration",
  "goal": "Read and write the defining, classifying and reporting style of science and public administration.",
  "can": [
   "Define and classify with består af, kaldes and betragtes som",
   "Report findings with Forskerne kunne konkludere, at … and Undersøgelsen viste at …",
   "Attribute information with ifølge and link consequences with hvilket betyder, at"
  ],
  "words": [
   [
    "består af",
    "consists of",
    "phrase"
   ],
   [
    "betragtes",
    "is considered",
    "v"
   ],
   [
    "kaldes",
    "is called",
    "v"
   ],
   [
    "forskerne",
    "the researchers, the scientists",
    "n"
   ],
   [
    "undersøgelsen",
    "the study",
    "n"
   ],
   [
    "konkludere",
    "to conclude",
    "v"
   ],
   [
    "ifølge",
    "according to",
    "prep"
   ],
   [
    "lovgivningen",
    "the legislation",
    "n"
   ],
   [
    "vedtages",
    "is passed, is enacted",
    "v"
   ],
   [
    "afholdes",
    "are held",
    "v"
   ],
   [
    "hvilket betyder",
    "which means",
    "phrase"
   ],
   [
    "overflade",
    "surface",
    "n"
   ],
   [
    "data",
    "data",
    "n"
   ]
  ],
  "grammar": {
   "title": "The language of science and administration",
   "summary": "Vand består af ilt og brint means Water is composed of oxygen and hydrogen.",
   "body": [
    "Scientific Danish defines with **består af** and **kaldes**, and classifies with **betragtes som**: \"Vand **består af** ilt og brint.\" \"Månens ydre lag **kaldes** skorpen.\" \"Elementer som kalcium og kalium **betragtes som** metaller.\" The category after **betragtes** is introduced by **som**.",
    "Findings are reported with a past verb and an **at** clause, the researchers or the study being the subject: \"**Forskerne kunne konkludere, at** det mørke stof påvirker andet mørkt stof på samme måde, som almindeligt stof gør.\" \"**Undersøgelsen viste at** depression, frygt og katastrofering medierede forholdet mellem smerte og handicap hos personer med smerter i lænden.\"",
    "Administrative and legal Danish prefers the **s-passive**, which keeps the agent out of view: \"De olympiske lege **afholdes** hvert fjerde år.\" \"... at lovgivningen **vedtages** hurtigst muligt\". Sources are named with **ifølge**; the fronted phrase counts as the first element, so the verb follows at once: \"**Ifølge** Japans atomagentur **er** radioaktiv cæsium og jod blevet identificeret på anlægget.\"",
    "A consequence of a whole statement is added with **hvilket betyder, at**: \"I PALM-forsøget fungerede ZMapp som kontrol, **hvilket betyder, at** forskerne brugte den som en basislinje og sammenlignede de tre andre behandlinger med den.\" **hvilket** points back to the entire preceding clause, not to one noun."
   ],
   "ex": [
    [
     "Vand består af ilt og brint.",
     "Water is composed of oxygen and hydrogen."
    ],
    [
     "Elementer som kalcium og kalium betragtes som metaller.",
     "Elements like calcium and potassium are considered metals."
    ],
    [
     "Månens ydre lag kaldes skorpen.",
     "The outer layer of the Moon is called the crust."
    ],
    [
     "De olympiske lege afholdes hvert fjerde år.",
     "The Olympic Games are held every four years."
    ],
    [
     "Forskerne ønsker flere data.",
     "The scientists want more data."
    ],
    [
     "Ifølge Japans atomagentur er radioaktiv cæsium og jod blevet identificeret på anlægget.",
     "According to Japan's nuclear agency, radioactive caesium and iodine has been identified at the plant."
    ]
   ],
   "drills": [
    [
     "Say in Danish: Water is composed of oxygen and hydrogen.",
     [
      "Vand består af ilt og brint."
     ]
    ],
    [
     "Say in Danish: Cows are considered sacred animals in India.",
     [
      "Køer betragtes som hellige dyr i Indien."
     ]
    ],
    [
     "Say in Danish: The scientists want more data.",
     [
      "Forskerne ønsker flere data."
     ]
    ],
    [
     "Say in Danish: This bird is called a seagull.",
     [
      "Denne fugl kaldes en måge."
     ]
    ],
    [
     "Say in Danish: The Olympic Games are held every four years.",
     [
      "De olympiske lege afholdes hvert fjerde år."
     ]
    ]
   ],
   "mistake": [
    "Køer betragtes hellige dyr i Indien.",
    "Køer betragtes som hellige dyr i Indien.",
    "betragtes needs som before the category, just as English needs \"as\" after \"regarded\"."
   ]
  },
  "dialogue": {
   "title": "I klassen",
   "lines": [
    [
     "A",
     "Hvad består vand af?",
     "What is water made of?"
    ],
    [
     "B",
     "Vand består af ilt og brint.",
     "Water is composed of oxygen and hydrogen."
    ],
    [
     "A",
     "Og hvad kaldes Månens ydre lag?",
     "And what is the outer layer of the Moon called?"
    ],
    [
     "B",
     "Månens ydre lag kaldes skorpen.",
     "The outer layer of the Moon is called the crust."
    ],
    [
     "A",
     "Betragtes kalcium som et metal?",
     "Is calcium considered a metal?"
    ],
    [
     "B",
     "Ja. Elementer som kalcium og kalium betragtes som metaller.",
     "Yes. Elements like calcium and potassium are considered metals."
    ],
    [
     "A",
     "Hvad ønsker forskerne?",
     "What do the scientists want?"
    ],
    [
     "B",
     "Forskerne ønsker flere data.",
     "The scientists want more data."
    ]
   ],
   "qs": [
    {
     "q": "What is the outer layer of the Moon called?",
     "a": [
      "The crust",
      "Skorpen"
     ]
    },
    {
     "q": "What do the scientists want?",
     "a": [
      "More data"
     ]
    }
   ]
  },
  "text": {
   "title": "Tre registre",
   "kind": "Article",
   "paras": [
    [
     "Månens overflade er lavet af sten og støv. Månens ydre lag kaldes skorpen.",
     "The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "Elementer som kalcium og kalium betragtes som metaller. Selvfølgelig er der også metaller såsom sølv og guld.",
     "Elements like calcium and potassium are considered metals. Of course, there are also metals like silver and gold."
    ],
    [
     "\"Det er nu vigtigt både ud fra et folkesundhedsmæssigt og et strafferetligt perspektiv, at lovgivningen vedtages hurtigst muligt\", sagde en af regeringens talspersoner.",
     "\"It is now important from both a public health and criminal justice perspective that the legislation be enacted as soon as possible\", said a government spokesperson."
    ]
   ],
   "qs": [
    {
     "q": "What is the surface of the Moon made of?",
     "a": [
      "Rock and dust",
      "Stone and dust"
     ]
    },
    {
     "q": "What did the government spokesperson want to happen as soon as possible?",
     "a": [
      "The legislation to be enacted",
      "The law to be passed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual note (100–130 words) in a science or public-information register: define a substance, classify it, and report what a source says, using består af, betragtes som and ifølge.",
   "sub": "A good answer defines with består af, classifies with betragtes som, attributes with ifølge followed directly by the verb, and keeps a neutral, impersonal tone with no personal opinion.",
   "use": [
    "består af",
    "betragtes",
    "ifølge"
   ],
   "model": [
    "Vand består af ilt og brint. Et vandmolekyle består af to brintatomer og ét iltatom og er så lille, at det ikke kan ses med det blotte øje. Ved normalt tryk fryser rent vand ved 0 grader og koger ved 100 grader. I naturen findes stoffet som is, væske og damp. Vand betragtes som en kemisk forbindelse, mens ilt og brint er grundstoffer. Til sammenligning betragtes kalcium og kalium som metaller ligesom sølv og guld. Drikkevand er ikke helt rent vand, da det også indeholder små mængder salte og mineraler. Ifølge vandværkets seneste rapport indeholder vandet i kommunen en del kalk. Ifølge samme rapport er kalken ikke skadelig, og vandet kan drikkes af både børn og voksne. Der foretages nye målinger til foråret.",
    "The model defines, classifies and attributes in turn, and puts the verb straight after the ifølge phrase. The waterworks report is invented for the exercise."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Ifølge rapporter: journalistic style",
  "goal": "Read and reproduce the attribution, hearsay and compression typical of Danish news writing.",
  "can": [
   "Attribute information with ifølge and quote + sagde",
   "Mark hearsay with efter sigende",
   "Compress information with appositions and participles: født ved kejsersnit, udsendt af PTWC"
  ],
  "words": [
   [
    "rapporter",
    "reports",
    "n"
   ],
   [
    "vidner",
    "witnesses",
    "n"
   ],
   [
    "talspersoner",
    "spokespersons",
    "n"
   ],
   [
    "rapporteret",
    "reported",
    "v"
   ],
   [
    "registreredes",
    "were recorded",
    "v"
   ],
   [
    "udsendt",
    "issued",
    "v"
   ],
   [
    "bulletin",
    "bulletin",
    "n"
   ],
   [
    "myndighederne",
    "the authorities",
    "n"
   ],
   [
    "født",
    "born",
    "adj"
   ],
   [
    "avisen",
    "the newspaper",
    "n"
   ],
   [
    "hævdede",
    "claimed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Journalistic style: attribution, hearsay and compression",
   "summary": "Ifølge rapporter er en lejlighed på Macbeth Street eksploderet på grund af gaslækage means According to reports, an apartment on Macbeth Street exploded due to a gas leak.",
   "body": [
    "News Danish names its source at the start with **ifølge**, and the verb follows at once: \"**Ifølge vidner kørte** bussen lørdag klokken 01:15 over for grønt lys, da bilen lavede en drejning foran den.\" When a direct quotation comes first, the reporting verb comes before the speaker: \"..., **sagde en af regeringens talspersoner**.\"",
    "Hearsay that the writer does not vouch for is marked with **efter sigende** (reportedly): \"Allen, som er en af verdens rigeste personer, har **efter sigende** investeret en stor del af sin formue i havudforskning\". The same adverb can be written as one word: \"hvilket **eftersigende** gjorde, at myndighederne i Tonga ikke kunne modtage tsunamiadvarslerne udsendt af PTWC.\"",
    "Journalists pack facts into appositions between commas and into participles placed after the noun: \"Nadia, **født ved kejsersnit** den 17. september 2007 på en fødeklinik i Alejsk, Rusland, vejede hele 7,7 kilo ved fødslen.\" In \"tsunamiadvarslerne **udsendt af PTWC**\" the participle phrase replaces a whole relative clause.",
    "Reports keep the agent out of view with the perfect passive and the past s-passive: \"Ingen store skader eller personskader **er blevet rapporteret** i Tonga\". \"Nogle klare tsunamiaktiviteter **registreredes** nær Pago Pago og Niue.\""
   ],
   "ex": [
    [
     "Ifølge rapporter er en lejlighed på Macbeth Street eksploderet på grund af gaslækage.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "Ifølge vidner kørte bussen lørdag klokken 01:15 over for grønt lys, da bilen lavede en drejning foran den.",
     "At 1:15 a.m. Saturday, according to witnesses, the bus was going through a green light when the car made a turn in front of it."
    ],
    [
     "Ifølge den seneste bulletin indikerer målinger af havniveauet, at en tsunami var opstået. Nogle klare tsunamiaktiviteter registreredes nær Pago Pago og Niue.",
     "According to the latest bulletin, sea level readings indicated a tsunami was generated. There was some definite tsunami activity recorded near Pago Pago and Niue."
    ],
    [
     "Nadia, født ved kejsersnit den 17. september 2007 på en fødeklinik i Alejsk, Rusland, vejede hele 7,7 kilo ved fødslen.",
     "Nadia, born on September 17, 2007, by Cesarean section at a maternity clinic in Aleisk, Russia, weighed in at a massive 17 pounds 1 ounce."
    ],
    [
     "Tom og Mary hævdede at de havde set en ufo.",
     "Tom and Mary claimed to have seen a UFO."
    ]
   ],
   "drills": [
    [
     "Say in Danish: His picture was in the newspaper.",
     [
      "Hans billede var i avisen."
     ]
    ],
    [
     "Say in Danish, news style: According to reports, an apartment on Macbeth Street exploded due to a gas leak.",
     [
      "Ifølge rapporter er en lejlighed på Macbeth Street eksploderet på grund af gaslækage."
     ]
    ],
    [
     "Say in Danish, starting with ifølge: The weather report says it will rain tomorrow afternoon.",
     [
      "Ifølge vejrmeldingen er der udsigt til regn i morgen eftermiddag."
     ]
    ],
    [
     "Say in Danish: Tom and Mary claimed to have seen a UFO.",
     [
      "Tom og Mary hævdede at de havde set en ufo."
     ]
    ],
    [
     "Say in Danish: It is said that he was very rich.",
     [
      "Det siges at han var meget rig."
     ]
    ]
   ],
   "mistake": [
    "Ifølge vidner bussen kørte over for grønt lys.",
    "Ifølge vidner kørte bussen over for grønt lys.",
    "A fronted ifølge phrase fills the first position, so the verb kørte must come next, before the subject bussen."
   ]
  },
  "dialogue": {
   "title": "På redaktionen",
   "lines": [
    [
     "A",
     "Er der udsendt en tsunamiadvarsel?",
     "Has a tsunami warning been issued?"
    ],
    [
     "B",
     "Ingen tsunamiadvarsel er udsendt.",
     "No tsunami warning has been issued."
    ],
    [
     "A",
     "Hvad siger den seneste bulletin?",
     "What does the latest bulletin say?"
    ],
    [
     "B",
     "Ifølge den seneste bulletin indikerer målinger af havniveauet, at en tsunami var opstået.",
     "According to the latest bulletin, sea level readings indicated a tsunami was generated."
    ],
    [
     "A",
     "Er der skader i Tonga?",
     "Is there damage in Tonga?"
    ],
    [
     "B",
     "Ingen store skader eller personskader er blevet rapporteret i Tonga, men strømmen var dog midlertidigt nede.",
     "No major damage or injuries have been reported in Tonga, but power was temporarily lost."
    ]
   ],
   "qs": [
    {
     "q": "Has a tsunami warning been issued?",
     "a": [
      "No",
      "No warning has been issued"
     ]
    },
    {
     "q": "What happened to the power in Tonga?",
     "a": [
      "It was temporarily down",
      "It was temporarily lost"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Hastværk er lastværk: proverbs and wordplay",
  "goal": "Recognise and use Danish proverbs, rhyming sayings and figurative idioms, and spot irony.",
  "can": [
   "Quote proverbs such as Hastværk er lastværk and Man skal ikke kaste med sten, når man bor i et glashus",
   "Use the jo … des / desto frame",
   "Recognise figurative idioms and ironic remarks: grønne fingre, et luftkastel, ironisk ment"
  ],
  "words": [
   [
    "hastværk",
    "haste",
    "n"
   ],
   [
    "glashus",
    "glass house",
    "n"
   ],
   [
    "kaste",
    "to throw",
    "v"
   ],
   [
    "luftkastel",
    "pipe dream, castle in the air",
    "n"
   ],
   [
    "pulsen",
    "the pulse",
    "n"
   ],
   [
    "hvedebrødsdagene",
    "the honeymoon period",
    "n"
   ],
   [
    "lutter øren",
    "all ears",
    "phrase"
   ],
   [
    "grønne fingre",
    "green thumb",
    "phrase"
   ],
   [
    "medvind",
    "tailwind",
    "n"
   ],
   [
    "valgløfter",
    "election promises",
    "n"
   ],
   [
    "ironisk",
    "ironic",
    "adj"
   ],
   [
    "spøg",
    "joke, prank",
    "n"
   ],
   [
    "desto",
    "the (more) … (in jo … desto)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Proverbs, rhyme and figurative play",
   "summary": "Hastværk er lastværk means More haste, less speed.",
   "body": [
    "Proverbs are fixed wholes and are quoted exactly. Many work through sound: \"**Hastværk er lastværk**.\" (More haste, less speed.) rhymes two compounds that both end in **-værk**; replace either word and the saying is no longer recognisable.",
    "Proverbs often use generic **man** (one, people) to state a rule for everyone: \"**Man** skal ikke kaste med sten, når **man** bor i et glashus.\" (Those who live in glass houses should not throw stones.)",
    "The **jo … des / desto** frame puts two comparatives side by side: \"**Jo kortere, des bedre**.\" (The shorter the better.) With full clauses the **jo** half keeps subject before verb, while the **desto** half puts the verb first: \"**Jo** ældre **jeg bliver**, **desto** glemsommere **bliver jeg**.\"",
    "Figurative idioms are funny when read literally: \"Heldigvis har jeg **grønne fingre**.\" (I have a green thumb.) \"Hun har **fingeren på pulsen**.\" \"**Hvedebrødsdagene** er ovre.\" (The honeymoon is over.) \"Det er ikke et **luftkastel**.\" (It's not a pipe dream.) Humour can also come from an impossible promise stated seriously: \"Et af hans valgløfter var mere **medvind** på cykelstier.\" A listener unsure of the tone can say: \"Jeg er ikke sikker på om det er **ironisk** ment eller ej.\""
   ],
   "ex": [
    [
     "Hastværk er lastværk.",
     "More haste, less speed."
    ],
    [
     "Man skal ikke kaste med sten, når man bor i et glashus.",
     "Those who live in glass houses should not throw stones."
    ],
    [
     "Jo kortere, des bedre.",
     "The shorter the better."
    ],
    [
     "Jo ældre jeg bliver, desto glemsommere bliver jeg.",
     "The older I get, the more forgetful I become."
    ],
    [
     "Et af hans valgløfter var mere medvind på cykelstier.",
     "One of his election promises was more tailwind on bicycle paths."
    ],
    [
     "Jeg er ikke sikker på om det er ironisk ment eller ej.",
     "I'm not sure if this is ironic or not."
    ]
   ],
   "drills": [
    [
     "Say the Danish proverb: More haste, less speed.",
     [
      "Hastværk er lastværk."
     ]
    ],
    [
     "Say in Danish: The shorter the better.",
     [
      "Jo kortere, des bedre."
     ]
    ],
    [
     "Say in Danish: Fortunately, I have a green thumb.",
     [
      "Heldigvis har jeg grønne fingre."
     ]
    ],
    [
     "Say in Danish: I am all ears.",
     [
      "Jeg er lutter øren."
     ]
    ],
    [
     "Say in Danish: The honeymoon is over.",
     [
      "Hvedebrødsdagene er ovre."
     ]
    ],
    [
     "Say in Danish: She has her finger on the pulse.",
     [
      "Hun har fingeren på pulsen."
     ]
    ]
   ],
   "mistake": [
    "Jo ældre jeg bliver, desto glemsommere jeg bliver.",
    "Jo ældre jeg bliver, desto glemsommere bliver jeg.",
    "In the desto half of the frame the verb comes before the subject; only the jo half keeps subject before verb."
   ]
  },
  "dialogue": {
   "title": "Valgløfter",
   "lines": [
    [
     "A",
     "Har du læst hans valgløfter?",
     "Have you read his election promises?"
    ],
    [
     "B",
     "Ja. Et af hans valgløfter var mere medvind på cykelstier.",
     "Yes. One of his election promises was more tailwind on bicycle paths."
    ],
    [
     "A",
     "Jeg er ikke sikker på om det er ironisk ment eller ej.",
     "I'm not sure if this is ironic or not."
    ],
    [
     "B",
     "Jeg håber det var en spøg!",
     "I hope it was a prank!"
    ],
    [
     "A",
     "Han siger, at det ikke er et luftkastel.",
     "He says it's not a pipe dream."
    ],
    [
     "B",
     "Det kan man sandelig godt sige.",
     "Yes indeed, it certainly is."
    ]
   ],
   "qs": [
    {
     "q": "What did the politician promise?",
     "a": [
      "More tailwind on bicycle paths",
      "Tailwind on cycle paths"
     ]
    },
    {
     "q": "Is A sure whether the promise is ironic?",
     "a": [
      "No",
      "No, A is not sure"
     ]
    }
   ]
  }
 }
]);
