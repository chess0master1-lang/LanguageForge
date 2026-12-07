import { advBlock } from './_adv.js';

// Romanian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RO = advBlock('ro', 30, [
 {
  "level": "B1",
  "title": "Trebuie să, ar trebui să: obligation and advice",
  "goal": "Say what you or others must do and give polite advice with trebuie să and ar trebui să.",
  "can": [
   "Say what must be done with trebuie să: Trebuie să merg acum.",
   "Give advice with ar trebui să: Ar trebui să vă odihniți.",
   "Recognise trebuie să fie for a strong guess: Trebuie să fie o greșeală."
  ],
  "words": [
   [
    "ar trebui",
    "should, ought to",
    "phrase"
   ],
   [
    "mă ascund",
    "I hide",
    "phrase"
   ],
   [
    "aștept",
    "I wait",
    "v"
   ],
   [
    "odihniți",
    "(you, plural or polite) rest",
    "v"
   ],
   [
    "respectați",
    "(you, plural or polite) respect",
    "v"
   ],
   [
    "tradițiile",
    "the traditions",
    "n"
   ],
   [
    "justifici",
    "you justify, you account for",
    "v"
   ],
   [
    "comportamentul",
    "the conduct, the behaviour",
    "n"
   ],
   [
    "elevii",
    "the pupils, the students",
    "n"
   ],
   [
    "poarte",
    "(that they) wear",
    "v"
   ],
   [
    "aceeași",
    "the same (feminine)",
    "adj"
   ],
   [
    "uniformă",
    "uniform",
    "n"
   ],
   [
    "greșeală",
    "mistake",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation and advice with trebuie să",
   "summary": "Trebuie să + subjunctive says what must happen: Trebuie să merg acum. (I must go now.)",
   "body": [
    "To say that something must be done, use **trebuie să** followed by the verb in the subjunctive. **Trebuie** itself does not change for the person: the person is shown by the verb after **să**. Compare **Trebuie să merg acum** (I must go now), **Tu trebuie să știi** (You have to know) and **Toți elevii trebuie să poarte aceeași uniformă** (All of the students have to wear the same uniform).",
    "The verb after **să** carries the person ending: **merg** (I go), **știi** (you know), **poarte** (they wear). With a verb like **a se ascunde** the reflexive pronoun stays in front of the verb: **Trebuie să mă ascund** (I must hide). With a possessive dative it attaches to să: **Trebuie să-ți justifici comportamentul** (You must account for your conduct).",
    "To give softer advice, use **ar trebui să** (should, ought to): **Ar trebui să vă odihniți** (You should rest). The same form serves for any person: **Tom este cel care ar trebui să facă aia** (Tom is the one that ought to do that).",
    "**Trebuie să fie** can also express a strong guess rather than a duty: **Trebuie să fie o greșeală** (This must be a mistake). The context tells you which meaning is intended.",
    "Pronouns that belong to the second verb come after **să**: **Trebuie să ne respectați tradițiile** (You need to respect our traditions), where **ne** (our) goes with **respectați**."
   ],
   "ex": [
    [
     "Trebuie să merg acum.",
     "I must go now."
    ],
    [
     "Ar trebui să vă odihniți.",
     "You should rest."
    ],
    [
     "Trebuie să ne respectați tradițiile.",
     "You need to respect our traditions."
    ],
    [
     "Toți elevii trebuie să poarte aceeași uniformă.",
     "All of the students have to wear the same uniform."
    ],
    [
     "Trebuie să-ți justifici comportamentul.",
     "You must account for your conduct."
    ],
    [
     "Trebuie să fie o greșeală.",
     "This must be a mistake."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: I must go now.",
     [
      "Trebuie să merg acum."
     ]
    ],
    [
     "Say in Romanian, to a person you address politely: You should rest.",
     [
      "Ar trebui să vă odihniți."
     ]
    ],
    [
     "Say in Romanian: I must hide.",
     [
      "Trebuie să mă ascund."
     ]
    ],
    [
     "Say in Romanian: I must wait here.",
     [
      "Trebuie să aștept aici."
     ]
    ],
    [
     "Say in Romanian, to visitors: You need to respect our traditions.",
     [
      "Trebuie să ne respectați tradițiile."
     ]
    ],
    [
     "Say in Romanian, to a friend: You must account for your conduct.",
     [
      "Trebuie să-ți justifici comportamentul."
     ]
    ]
   ],
   "mistake": [
    "Trebuie merg acum.",
    "Trebuie să merg acum.",
    "Trebuie is always followed by să and the verb, as in every example above."
   ]
  },
  "dialogue": {
   "title": "La doctor",
   "lines": [
    [
     "A",
     "Ce s-a întâmplat?",
     "What happened?"
    ],
    [
     "B",
     "Sunt obosit și mă doare capul.",
     "I'm tired and I have a headache."
    ],
    [
     "A",
     "Ar trebui să vă odihniți.",
     "You should rest."
    ],
    [
     "B",
     "Mi-e greu să mă relaxez aici.",
     "I find it hard to relax here."
    ],
    [
     "A",
     "Trebuie să vă odihniți.",
     "You must rest."
    ],
    [
     "B",
     "Bine, dar acum trebuie să merg.",
     "All right, but now I must go."
    ]
   ],
   "qs": [
    {
     "q": "What does A tell B to do?",
     "a": [
      "rest",
      "to rest"
     ]
    },
    {
     "q": "What does B say at the end?",
     "a": [
      "that he must go now",
      "he has to go"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sună-mă dacă plouă: real conditions",
  "goal": "Talk about real, possible conditions and their results with dacă and the present tense.",
  "can": [
   "Make real conditions with dacă + present: Dacă nu mănânci, mori.",
   "Combine dacă with an imperative: Sună-mă dacă plouă.",
   "Ask what if with Și dacă …? and use în cazul în care."
  ],
  "words": [
   [
    "sună-mă",
    "call me",
    "phrase"
   ],
   [
    "corectează-mă",
    "correct me",
    "phrase"
   ],
   [
    "greșesc",
    "I am wrong",
    "v"
   ],
   [
    "bei",
    "you drink",
    "v"
   ],
   [
    "conduce",
    "drive (in nu conduce: don't drive)",
    "v"
   ],
   [
    "mănânci",
    "you eat",
    "v"
   ],
   [
    "mori",
    "you die",
    "v"
   ],
   [
    "prinși",
    "caught (plural)",
    "adj"
   ],
   [
    "periculos",
    "dangerous",
    "adj"
   ],
   [
    "ce dacă",
    "so what if",
    "phrase"
   ],
   [
    "în cazul în care",
    "in case",
    "phrase"
   ],
   [
    "solitară",
    "lonely (feminine)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Real conditions with dacă",
   "summary": "Dacă + present gives a real condition: Dacă nu mănânci, mori. (If you don't eat, you die.)",
   "body": [
    "For a condition that can really happen, Romanian uses **dacă** with the ordinary present tense in both parts: **Dacă nu mănânci, mori** (If you don't eat, you die). This is different from the unreal condition you met earlier with **aș**; here nothing is hypothetical.",
    "The **dacă** clause can come first, followed by a comma, or after the main clause without one: **Dacă bei, nu conduce** (If you drink, don't drive) but **Sună-mă dacă plouă** (Telephone me if it rains) and **Corectează-mă dacă greșesc** (Correct me if I am wrong).",
    "The main clause is often an instruction in the imperative: **sună-mă**, **corectează-mă**, or the negative **nu conduce**.",
    "**Și dacă …?** asks what if: **Și dacă suntem prinși?** (What if we get caught?). **Și ce dacă …?** brushes a worry aside: **Și ce dacă e periculos?** (So what if he's dangerous?).",
    "**În cazul în care** (in case) works like dacă and also takes the present: **În cazul în care te simți solitară, sună-mă!** (In case you feel lonely, call me!)."
   ],
   "ex": [
    [
     "Sună-mă dacă plouă.",
     "Telephone me if it rains."
    ],
    [
     "Dacă bei, nu conduce.",
     "If you drink, don't drive."
    ],
    [
     "Dacă nu mănânci, mori.",
     "If you don't eat, you die."
    ],
    [
     "Corectează-mă dacă greșesc.",
     "Correct me if I am wrong."
    ],
    [
     "Și dacă suntem prinși?",
     "What if we get caught?"
    ],
    [
     "În cazul în care te simți solitară, sună-mă!",
     "In case you feel lonely, call me!"
    ]
   ],
   "drills": [
    [
     "Say in Romanian: Telephone me if it rains.",
     [
      "Sună-mă dacă plouă."
     ]
    ],
    [
     "Say in Romanian: If you drink, don't drive.",
     [
      "Dacă bei, nu conduce."
     ]
    ],
    [
     "Say in Romanian: If you don't eat, you die.",
     [
      "Dacă nu mănânci, mori."
     ]
    ],
    [
     "Say in Romanian: Correct me if I am wrong.",
     [
      "Corectează-mă dacă greșesc."
     ]
    ],
    [
     "Say in Romanian: What if we get caught?",
     [
      "Și dacă suntem prinși?"
     ]
    ],
    [
     "Say in Romanian: So what if he's dangerous?",
     [
      "Și ce dacă e periculos?"
     ]
    ]
   ],
   "mistake": [
    "Dacă bei nu conduce.",
    "Dacă bei, nu conduce.",
    "When the dacă clause comes first, a comma separates it from the main clause."
   ]
  },
  "dialogue": {
   "title": "O drumeție",
   "lines": [
    [
     "A",
     "Vreau să fac o drumeție. Cerul este în sfârșit albastru deschis astăzi!",
     "I want to hike. The sky is finally light blue today!"
    ],
    [
     "B",
     "Și dacă plouă?",
     "And what if it rains?"
    ],
    [
     "A",
     "Și ce dacă plouă?",
     "So what if it rains?"
    ],
    [
     "B",
     "În cazul în care te simți solitară, sună-mă!",
     "In case you feel lonely, call me!"
    ],
    [
     "A",
     "Bine. Și tu sună-mă dacă plouă aici.",
     "All right. And you call me if it rains here."
    ],
    [
     "B",
     "Aici încă plouă.",
     "Here it's still raining."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do?",
     "a": [
      "go hiking",
      "a hike"
     ]
    },
    {
     "q": "What is the weather like where B is?",
     "a": [
      "it is still raining",
      "raining"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Deja, încă: already, still and not yet",
  "goal": "Talk about experiences and results so far with the perfect compus, deja, încă and niciodată.",
  "can": [
   "Ask whether something has happened with deja: A venit Tom deja?",
   "Say not yet with încă: Nu este gata încă.",
   "Say never with niciodată and the negative: Niciodată n-am văzut așa ceva."
  ],
  "words": [
   [
    "încă",
    "still; (with nu) not yet",
    "adv"
   ],
   [
    "gata",
    "ready, done",
    "adj"
   ],
   [
    "terminat",
    "finished",
    "adj"
   ],
   [
    "întors",
    "come back (in s-a întors)",
    "v"
   ],
   [
    "venit",
    "come (past participle)",
    "v"
   ],
   [
    "văzut",
    "seen",
    "v"
   ],
   [
    "niciodată",
    "never",
    "adv"
   ],
   [
    "așa ceva",
    "such a thing",
    "phrase"
   ],
   [
    "lipsit",
    "missed (in mi-a lipsit)",
    "v"
   ],
   [
    "ocupat",
    "busy",
    "adj"
   ],
   [
    "apărut",
    "showed up, appeared",
    "v"
   ],
   [
    "debara",
    "pantry",
    "n"
   ],
   [
    "rămas fără",
    "run out of",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Already, still and not yet",
   "summary": "Încă with nu means not yet: Nu este gata încă. (It's not done yet.)",
   "body": [
    "Romanian has no separate tense for English have done. The perfect compus covers both did and have done: **Ei l-au văzut pe el** (They've seen him), **A fost ocupat** (He has been busy), **Mi-a lipsit asta** (I've missed this).",
    "**Deja** asks or says that something has happened by now: **A venit Tom deja?** (Has Tom come yet?).",
    "**Încă** with a negative means not yet. It can stand at the end, **Nu este gata încă** (It's not done yet), **Tom nu s-a întors încă** (Tom isn't back yet), or before **nu**: **Eu încă nu am mâncat** (I haven't eaten yet).",
    "Without a negative, **încă** means still: **Încă plouă** (It's still raining), **Încă sunt obosit** (I'm still exhausted).",
    "**Niciodată** (never) goes together with the negative particle on the verb, so the sentence has two negative words: **Niciodată n-am văzut așa ceva** (Never have I seen such a thing). Here **n-am** is the short form of **nu am**."
   ],
   "ex": [
    [
     "A venit Tom deja?",
     "Has Tom come yet?"
    ],
    [
     "Nu este gata încă.",
     "It's not done yet."
    ],
    [
     "Tom nu s-a întors încă.",
     "Tom isn't back yet."
    ],
    [
     "Eu încă nu am mâncat.",
     "I haven't eaten yet."
    ],
    [
     "Niciodată n-am văzut așa ceva.",
     "Never have I seen such a thing."
    ],
    [
     "Mi-a lipsit asta.",
     "I've missed this."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: Has Tom come yet?",
     [
      "A venit Tom deja?"
     ]
    ],
    [
     "Say in Romanian: It's not done yet.",
     [
      "Nu este gata încă."
     ]
    ],
    [
     "Say in Romanian: I haven't eaten yet.",
     [
      "Eu încă nu am mâncat.",
      "Încă nu am mâncat."
     ]
    ],
    [
     "Say in Romanian: We're not done yet.",
     [
      "Nu am terminat încă."
     ]
    ],
    [
     "Say in Romanian: Tom isn't back yet.",
     [
      "Tom nu s-a întors încă."
     ]
    ],
    [
     "Say in Romanian: Never have I seen such a thing.",
     [
      "Niciodată n-am văzut așa ceva."
     ]
    ]
   ],
   "mistake": [
    "Niciodată am văzut așa ceva.",
    "Niciodată n-am văzut așa ceva.",
    "Niciodată needs the negative particle on the verb as well."
   ]
  },
  "dialogue": {
   "title": "Unde e Tom?",
   "lines": [
    [
     "A",
     "A venit Tom deja?",
     "Has Tom come yet?"
    ],
    [
     "B",
     "Nu, Tom nu s-a întors încă.",
     "No, Tom isn't back yet."
    ],
    [
     "A",
     "Am așteptat mult timp, dar Tom nu a mai apărut.",
     "We waited a long time, but Tom never showed up."
    ],
    [
     "B",
     "Poate că a fost ocupat.",
     "Maybe he has been busy."
    ],
    [
     "A",
     "Eu încă nu am mâncat.",
     "I haven't eaten yet."
    ],
    [
     "B",
     "Să vedem ce avem în debara.",
     "Let's see what we have in the pantry."
    ],
    [
     "A",
     "Se pare că am rămas fără ceai.",
     "It seems that we are fresh out of tea."
    ]
   ],
   "qs": [
    {
     "q": "Has Tom come back?",
     "a": [
      "no",
      "not yet"
     ]
    },
    {
     "q": "What have they run out of?",
     "a": [
      "tea"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Obișnuia să: habits, frequency and change",
  "goal": "Describe past habits, how often things happen and how things change.",
  "can": [
   "Describe a past habit with obișnuia să: Tom obișnuia să cânte la pian.",
   "Say how often with rar, deseori, ori de câte ori and pe săptămână.",
   "Describe steady change: Tehnologia progresează în mod constant."
  ],
  "words": [
   [
    "obișnuia",
    "used to (he, she)",
    "v"
   ],
   [
    "ori de câte ori",
    "whenever",
    "phrase"
   ],
   [
    "rar",
    "rarely",
    "adv"
   ],
   [
    "deseori",
    "often",
    "adv"
   ],
   [
    "în mod constant",
    "steadily, constantly",
    "phrase"
   ],
   [
    "progresează",
    "progresses",
    "v"
   ],
   [
    "pe săptămână",
    "a week, per week",
    "phrase"
   ],
   [
    "antrenamente",
    "training sessions",
    "n"
   ],
   [
    "obositor",
    "tiring, exhausting",
    "adj"
   ],
   [
    "duminica",
    "on Sunday",
    "adv"
   ],
   [
    "iese",
    "goes out",
    "v"
   ],
   [
    "comparat",
    "compared",
    "adj"
   ],
   [
    "efecte",
    "effects",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "Obișnuia să + subjunctive describes a past habit: Tom obișnuia să cânte la pian. (Tom used to play the piano.)",
   "body": [
    "To say that someone used to do something, use **obișnuia să** with the subjunctive: **Tom obișnuia să cânte la pian când era mai tânăr** (Tom used to play the piano when he was younger). Notice the subjunctive **cânte** after să.",
    "The imperfect on its own can also describe a past habit: **Beam când aveam 18 ani** (When I was 18 I drank). Both verbs, **beam** and **aveam**, are imperfect.",
    "Frequency words: **rar** (rarely) can stand before the verb, **Rar iese duminica** (Rarely does he go out on Sunday); **deseori** (often) sits inside the verb phrase, **Calculatorul este deseori comparat cu creierul uman** (The computer is often compared to the human brain).",
    "**Ori de câte ori** (whenever) links a repeated cause and result: **Acum mă doare capul ori de câte ori folosesc calculatorul!** (Now I get a headache whenever I use the computer!). For a count, use **pe săptămână**: **Avem cinci antrenamente pe săptămână** (We practice five times a week).",
    "For steady change, **în mod constant** (steadily) follows the verb: **Tehnologia progresează în mod constant** (Technology progresses steadily)."
   ],
   "ex": [
    [
     "Tom obișnuia să cânte la pian când era mai tânăr.",
     "Tom used to play the piano when he was younger."
    ],
    [
     "Rar iese duminica.",
     "Rarely does he go out on Sunday."
    ],
    [
     "Acum mă doare capul ori de câte ori folosesc calculatorul!",
     "Now I get a headache whenever I use the computer!"
    ],
    [
     "Avem cinci antrenamente pe săptămână. Este obositor!",
     "We practice five times a week. That's exhausting!"
    ],
    [
     "Calculatorul este deseori comparat cu creierul uman.",
     "The computer is often compared to the human brain."
    ],
    [
     "Tehnologia progresează în mod constant.",
     "Technology progresses steadily."
    ]
   ],
   "drills": [
    [
     "Say in Romanian: Tom used to play the piano when he was younger.",
     [
      "Tom obișnuia să cânte la pian când era mai tânăr."
     ]
    ],
    [
     "Say in Romanian: Rarely does he go out on Sunday.",
     [
      "Rar iese duminica."
     ]
    ],
    [
     "Say in Romanian: Now I get a headache whenever I use the computer!",
     [
      "Acum mă doare capul ori de câte ori folosesc calculatorul!"
     ]
    ],
    [
     "Say in Romanian: Technology progresses steadily.",
     [
      "Tehnologia progresează în mod constant."
     ]
    ],
    [
     "Say in Romanian: The computer is often compared to the human brain.",
     [
      "Calculatorul este deseori comparat cu creierul uman."
     ]
    ],
    [
     "Say in Romanian, using the imperfect: When I was 18 I drank.",
     [
      "Beam când aveam 18 ani."
     ]
    ]
   ],
   "mistake": [
    "Tom obișnuia să cântă la pian.",
    "Tom obișnuia să cânte la pian.",
    "After obișnuia să the verb is in the subjunctive: cânte, not cântă."
   ]
  },
  "dialogue": {
   "title": "Atunci și acum",
   "lines": [
    [
     "A",
     "Tom obișnuia să cânte la pian când era mai tânăr.",
     "Tom used to play the piano when he was younger."
    ],
    [
     "B",
     "Și acum?",
     "And now?"
    ],
    [
     "A",
     "Acum rar iese duminica.",
     "Now he rarely goes out on Sunday."
    ],
    [
     "B",
     "De ce?",
     "Why?"
    ],
    [
     "A",
     "Avem cinci antrenamente pe săptămână. Este obositor!",
     "We practice five times a week. That's exhausting!"
    ],
    [
     "B",
     "Ar trebui să vă odihniți.",
     "You should rest."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom use to do?",
     "a": [
      "play the piano",
      "he played the piano"
     ]
    },
    {
     "q": "How many training sessions do they have a week?",
     "a": [
      "five",
      "5"
     ]
    }
   ]
  },
  "text": {
   "title": "Calculatorul și noi",
   "kind": "Opinion",
   "paras": [
    [
     "Tehnologia progresează în mod constant. Calculatorul este deseori comparat cu creierul uman.",
     "Technology progresses steadily. The computer is often compared to the human brain."
    ],
    [
     "Unele aplicații din această categorie oferă posibilitatea chiar și de a traduce texte în limbi străine. Cunoașterea ne eliberează și ne face oameni mai buni.",
     "Some applications in this category even offer the possibility of translating texts in foreign languages. Knowledge sets us free and makes us better people."
    ],
    [
     "Totuși, calculatorul are și efecte. Acum mă doare capul ori de câte ori folosesc calculatorul! Mi-e greu să mă relaxez.",
     "Still, the computer also has effects. Now I get a headache whenever I use the computer! I find it hard to relax."
    ]
   ],
   "qs": [
    {
     "q": "What is the computer often compared to?",
     "a": [
      "the human brain",
      "the brain"
     ]
    },
    {
     "q": "What happens to the writer whenever he uses the computer?",
     "a": [
      "he gets a headache",
      "a headache"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about a habit that you or someone you know used to have and how things have changed since then. Say how often things happen now.",
   "sub": "A good answer uses obișnuia să for the past habit, a frequency word such as rar or ori de câte ori for the present, and a short comment on the change.",
   "use": [
    "obișnuia",
    "ori de câte ori",
    "rar"
   ],
   "model": [
    "Fratele meu obișnuia să cânte la pian în fiecare seară, iar eu obișnuiam să-l ascult din camera mea. Pe atunci eram elevi și aveam mult timp liber. Acum lucrurile s-au schimbat. El lucrează într-un alt oraș și cântă foarte rar, poate o dată pe lună. Eu lucrez la calculator și mă doare capul ori de câte ori stau prea mult la birou. De aceea merg la înot de două ori pe săptămână. Ne vedem mai rar decât înainte, dar ori de câte ori vine acasă, îl rog să cânte ceva. Îmi este dor de serile acelea!",
    "The model contrasts past habits (obișnuia să, obișnuiam să) with present frequency (rar, o dată pe lună, ori de câte ori) and comments on the change."
   ]
  }
 }
]);
