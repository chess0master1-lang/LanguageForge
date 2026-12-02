import { advBlock } from './_adv.js';

// Norwegian Nynorsk B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NNO = advBlock('nno', 18, [
 {
  "level": "A1",
  "title": "Kven, kva, kor? Asking questions",
  "goal": "Ask and answer simple questions with question words and with the verb first.",
  "can": [
   "I can ask who, what, where, why and when with kven, kva, kor, kvifor and når.",
   "I can ask a yes/no question by putting the verb first: Er du sikker?"
  ],
  "words": [
   [
    "kven",
    "who",
    "phrase"
   ],
   [
    "kva",
    "what",
    "phrase"
   ],
   [
    "kor",
    "where; how",
    "adv"
   ],
   [
    "korfor",
    "why",
    "adv"
   ],
   [
    "kvifor",
    "why",
    "adv"
   ],
   [
    "filmar",
    "is filming, films",
    "v"
   ],
   [
    "månen",
    "the moon",
    "n"
   ],
   [
    "sit",
    "sits, is sitting",
    "v"
   ],
   [
    "skjer",
    "is happening",
    "v"
   ],
   [
    "sikker",
    "sure",
    "adj"
   ],
   [
    "ille",
    "bad",
    "adj"
   ],
   [
    "taket",
    "the roof",
    "n"
   ],
   [
    "rett her",
    "right here",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Question words and yes/no questions",
   "summary": "A question word comes first and the verb second: Kor er månen? (Where is the moon?)",
   "body": [
    "The main question words are **kven** (who), **kva** (what), **kor** (where), **kvifor** or **korfor** (why) and **når** (when). The question word comes first in the sentence: **Kor er månen?** means 'Where is the moon?'",
    "Right after the question word comes the verb, and then the subject. In **Korfor er eg her?** (Why am I here?) the verb **er** stands before **eg**.",
    "A preposition that belongs to the question word moves to the end of the sentence: **Kva sit du på?** means 'What are you sitting on?'",
    "**Kven** can itself be the subject, and then the verb follows at once with no other subject: **Kven filmar?** (Who is filming?). When the question word is the object, the subject comes after the verb: **Kva treng eg?** (What do I need?).",
    "A yes/no question has no question word: the verb simply comes first. **Er du sikker?** means 'Are you sure?' and **Er det ille?** means 'Is it bad?' You can answer **Ja** or **Nei, ikkje enno** (No, not yet)."
   ],
   "ex": [
    [
     "Kor er månen?",
     "Where is the moon?"
    ],
    [
     "Kva sit du på?",
     "What are you sitting on?"
    ],
    [
     "Kven filmar?",
     "Who is filming?"
    ],
    [
     "Korfor er eg her?",
     "Why am I here?"
    ],
    [
     "Kva treng eg?",
     "What do I need?"
    ],
    [
     "Er du sikker?",
     "Are you sure?"
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: Where is the moon?",
     [
      "Kor er månen?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Who is filming?",
     [
      "Kven filmar?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: What do I need?",
     [
      "Kva treng eg?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk, using korfor: Why am I here?",
     [
      "Korfor er eg her?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Are you sure?",
     [
      "Er du sikker?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Is it bad?",
     [
      "Er det ille?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kva skjer?",
   "lines": [
    [
     "A",
     "Kor er du?",
     "Where are you?"
    ],
    [
     "B",
     "Eg er rett her.",
     "I'm right here."
    ],
    [
     "A",
     "Kan nokon seia meg kva som skjer?",
     "Can somebody tell me what's going on?"
    ],
    [
     "B",
     "Kven filmar?",
     "Who is filming?"
    ],
    [
     "A",
     "Eg veit ingenting.",
     "I don't know anything."
    ],
    [
     "B",
     "Kor er Tom?",
     "Where is Tom?"
    ],
    [
     "A",
     "Tom er på taket.",
     "Tom is on the roof."
    ],
    [
     "B",
     "Er du sikker?",
     "Are you sure?"
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom?",
     "a": [
      "On the roof",
      "He is on the roof"
     ]
    },
    {
     "q": "Does A know what is going on?",
     "a": [
      "No",
      "No, A doesn't know anything"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Eg likar, eg treng: likes and needs",
  "goal": "Say what you like, love, hate, want and need.",
  "can": [
   "I can say what I like, love and hate with likar, elskar and hatar.",
   "I can say what I want and need with vil ha and treng."
  ],
  "words": [
   [
    "likar",
    "likes",
    "v"
   ],
   [
    "elskar",
    "loves",
    "v"
   ],
   [
    "hatar",
    "hates",
    "v"
   ],
   [
    "treng",
    "need, needs",
    "v"
   ],
   [
    "vil ha",
    "want (to have)",
    "phrase"
   ],
   [
    "kunst",
    "art",
    "n"
   ],
   [
    "matematikk",
    "mathematics",
    "n"
   ],
   [
    "matte",
    "math",
    "n"
   ],
   [
    "elefantar",
    "elephants",
    "n"
   ],
   [
    "hestar",
    "horses",
    "n"
   ],
   [
    "gull",
    "gold",
    "n"
   ],
   [
    "plass",
    "space, room",
    "n"
   ],
   [
    "heller ikkje",
    "not either",
    "phrase"
   ],
   [
    "verkeleg",
    "really",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Likes, wants and needs",
   "summary": "Likar, elskar and hatar take a direct object: Eg likar kunst. (I like art.)",
   "body": [
    "The verbs for liking, loving and hating end in -ar in the present tense: **likar**, **elskar**, **hatar**. The thing you like simply follows the verb: **Eg likar kunst** (I like art), **Eg hatar matematikk** (I hate mathematics).",
    "To like or love doing something, put **å** and the infinitive after the verb: **Eg elskar å snakka fransk** means 'I love speaking French'.",
    "To say you want a thing, use **vil ha**: **Eg vil ha gull** (I want gold). To say you need something, use **treng**: **Vi treng meir plass** (We need more space).",
    "**Ikkje** comes after the verb, and **heller ikkje** means 'not either': **Eg likar han heller ikkje** means 'I don't like him either'. An adverb like **verkeleg** (really) also goes after the verb: **Eg likar verkeleg fransk**."
   ],
   "ex": [
    [
     "Eg likar kunst.",
     "I like art."
    ],
    [
     "Eg hatar matematikk.",
     "I hate mathematics."
    ],
    [
     "Eg elskar å snakka fransk.",
     "I love speaking French."
    ],
    [
     "Eg vil ha gull.",
     "I want gold."
    ],
    [
     "Vi treng meir plass.",
     "We need more space."
    ],
    [
     "Eg likar han heller ikkje.",
     "I don't like him either."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: I like elephants.",
     [
      "Eg likar elefantar."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: We love art.",
     [
      "Vi elskar kunst."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I hate sand.",
     [
      "Eg hatar sand."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I want gold.",
     [
      "Eg vil ha gull."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: We need more space.",
     [
      "Vi treng meir plass."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I really like French.",
     [
      "Eg likar verkeleg fransk."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Fransk og matte",
   "lines": [
    [
     "A",
     "Kva likar du?",
     "What do you like?"
    ],
    [
     "B",
     "Eg likar verkeleg fransk.",
     "I really like French."
    ],
    [
     "A",
     "Eg elskar å snakka fransk.",
     "I love speaking French."
    ],
    [
     "B",
     "Lat oss snakka fransk.",
     "Let's speak French."
    ],
    [
     "A",
     "Og matematikk?",
     "And mathematics?"
    ],
    [
     "B",
     "Eg hatar matematikk.",
     "I hate mathematics."
    ],
    [
     "A",
     "Eg elskar matte.",
     "I love math."
    ]
   ],
   "qs": [
    {
     "q": "What does B really like?",
     "a": [
      "French"
     ]
    },
    {
     "q": "What does B hate?",
     "a": [
      "Mathematics",
      "Math"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text about yourself: what you like, what you love, what you hate and what you need.",
   "sub": "A good answer uses likar, elskar, hatar and treng, and puts ikkje after the verb in any negative sentence.",
   "use": [
    "likar",
    "hatar",
    "treng"
   ],
   "model": [
    "Eg likar kunst, og eg elskar å snakka fransk. Eg likar verkeleg elefantar og hestar. Eg hatar matematikk. Eg hatar sand. Vi treng meir plass.",
    "The model uses each verb of liking with a plain object and one with å plus an infinitive."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Alltid, aldri, av og til: how often",
  "goal": "Talk about habits and how often you do things.",
  "can": [
   "I can say how often I do something with alltid, aldri, stundom and av og til.",
   "I can say kvar dag and put the verb second when an adverb starts the sentence."
  ],
  "words": [
   [
    "alltid",
    "always",
    "adv"
   ],
   [
    "aldri",
    "never",
    "adv"
   ],
   [
    "stundom",
    "sometimes",
    "adv"
   ],
   [
    "av og til",
    "sometimes, now and then",
    "phrase"
   ],
   [
    "kvar dag",
    "every day",
    "phrase"
   ],
   [
    "spring",
    "run, runs",
    "v"
   ],
   [
    "skatar",
    "skate, skates",
    "v"
   ],
   [
    "les",
    "read, reads",
    "v"
   ],
   [
    "høgt",
    "aloud",
    "adv"
   ],
   [
    "lyg",
    "lies, tells lies",
    "v"
   ],
   [
    "spelar",
    "play, plays (an instrument or game)",
    "v"
   ],
   [
    "trombone",
    "trombone",
    "n"
   ],
   [
    "vinn",
    "wins",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency",
   "summary": "Frequency words follow the verb or start the sentence: Eg les alltid høgt. (I always read aloud.)",
   "body": [
    "To say something happens every day, add **kvar dag** at the end: **Eg spring kvar dag** (I run every day), **Det regna kvar dag** (It rained every day).",
    "Short frequency adverbs such as **alltid** (always) and **aldri** (never) come right after the verb in a main clause: **Eg les alltid høgt** (I always read aloud), **Tom slår meg aldri** (Tom never beats me), **Han lyg aldri** (He never lies).",
    "**Stundom** and **av og til** both mean 'sometimes'. They often start the sentence, and then the verb must still come second, before the subject: **Stundom skatar eg** and **Av og til skatar eg** both mean 'I sometimes skate'.",
    "The same verb-second rule holds whatever the subject is: **Av og til vinn vondskapen** means 'Evil sometimes wins', with **vinn** before **vondskapen**."
   ],
   "ex": [
    [
     "Eg spring kvar dag.",
     "I run every day."
    ],
    [
     "Eg les alltid høgt.",
     "I always read aloud."
    ],
    [
     "Tom slår meg aldri.",
     "Tom never beats me."
    ],
    [
     "Stundom skatar eg.",
     "I sometimes skate."
    ],
    [
     "Av og til skatar eg.",
     "I sometimes skate."
    ],
    [
     "Det regna kvar dag.",
     "It rained every day."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: I run every day.",
     [
      "Eg spring kvar dag."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I always read aloud.",
     [
      "Eg les alltid høgt."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: He never lies.",
     [
      "Han lyg aldri."
     ]
    ],
    [
     "Say in Norwegian Nynorsk, starting with the word for 'sometimes': I sometimes skate.",
     [
      "Stundom skatar eg.",
      "Av og til skatar eg."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: It rained every day.",
     [
      "Det regna kvar dag."
     ]
    ],
    [
     "Say in Norwegian Nynorsk, starting with av og til: Evil sometimes wins.",
     [
      "Av og til vinn vondskapen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kvar dag?",
   "lines": [
    [
     "A",
     "Spring du kvar dag?",
     "Do you run every day?"
    ],
    [
     "B",
     "Ja, eg spring kvar dag.",
     "Yes, I run every day."
    ],
    [
     "A",
     "Skatar du òg?",
     "Do you skate too?"
    ],
    [
     "B",
     "Av og til skatar eg.",
     "I sometimes skate."
    ],
    [
     "A",
     "Eg les ikkje bøker.",
     "I do not read books."
    ],
    [
     "B",
     "Les så mange bøker som mogeleg.",
     "Read as many books as possible."
    ]
   ],
   "qs": [
    {
     "q": "How often does B run?",
     "a": [
      "Every day"
     ]
    },
    {
     "q": "How often does B skate?",
     "a": [
      "Sometimes",
      "Now and then"
     ]
    }
   ]
  },
  "text": {
   "title": "Ei veke med Tom",
   "kind": "Story",
   "paras": [
    [
     "Tom bur i Boston. Han spring kvar dag, og han spelar trombone.",
     "Tom lives in Boston. He runs every day, and he plays the trombone."
    ],
    [
     "Det regna kvar dag. Tom les alltid høgt, og stundom skatar han.",
     "It rained every day. Tom always reads aloud, and sometimes he skates."
    ],
    [
     "Tom elskar hestar og kart. Av og til spelar han Minecraft med Mary. Han lyg aldri.",
     "Tom loves horses and maps. Now and then he plays Minecraft with Mary. He never lies."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom do every day?",
     "a": [
      "He runs",
      "Runs"
     ]
    },
    {
     "q": "Who does Tom sometimes play Minecraft with?",
     "a": [
      "Mary",
      "With Mary"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your week: what you do every day, what you always do, what you never do and what you do now and then.",
   "sub": "A good answer uses kvar dag, alltid, aldri and av og til or stundom, with the verb second when a frequency word starts the sentence.",
   "use": [
    "kvar dag",
    "alltid",
    "aldri"
   ],
   "model": [
    "Eg spring kvar dag. Eg les alltid høgt. Av og til skatar eg, og stundom spelar eg trombone. Eg les aldri bøker på engelsk.",
    "The model puts alltid and aldri after the verb and inverts subject and verb after av og til."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ho fortalde meg at …: reporting speech",
  "goal": "Report what someone said, asked or wondered.",
  "can": [
   "I can report a statement with at: Ho fortalde meg at ho allereie var gift.",
   "I can report a question with om or a question word: Eg lurar på om Tom likar jobben sin."
  ],
  "words": [
   [
    "fortalde",
    "told",
    "v"
   ],
   [
    "lurar på",
    "wonder(s)",
    "phrase"
   ],
   [
    "lurte på",
    "wondered, asked",
    "phrase"
   ],
   [
    "om",
    "whether, if",
    "conj"
   ],
   [
    "kva som",
    "what (as subject)",
    "phrase"
   ],
   [
    "gift",
    "married",
    "adj"
   ],
   [
    "trøytt",
    "tired, sleepy",
    "adj"
   ],
   [
    "grådig",
    "greedy",
    "adj"
   ],
   [
    "jobben",
    "the job",
    "n"
   ],
   [
    "hende",
    "happened",
    "v"
   ],
   [
    "rett og slett",
    "simply, just",
    "phrase"
   ],
   [
    "framleis",
    "still",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting statements and questions",
   "summary": "A reported statement starts with at: Ho fortalde meg at ho allereie var gift. (She told me she was already married.)",
   "body": [
    "To report a statement, use **at** (that) after a verb of saying: **Ho fortalde meg at ho allereie var gift** (She told me she was already married). Because the telling happened in the past, the reported verb is past too: **var**.",
    "To report a yes/no question, use **om** (whether, if): **Tom lurte på om eg var trøytt** (Tom asked me if I was sleepy), **Eg veit ikkje om George kjem** (I don't know if George is coming).",
    "To report a question with a question word, keep the question word: **Tom sa ikkje kor mange gonger han hadde vore der** (Tom didn't say how many times he had been there). When 'what' is the subject of the reported clause, say **kva som**: **Eg veit rett og slett ikkje kva som hende** (I just don't know what happened).",
    "Inside the reported clause, an adverb such as **framleis** comes before the verb: **Eg lurar på om Tom framleis er grådig** (I wonder if Tom is still greedy). Compare a main clause, where it follows the verb: **Fleire vegar er framleis stengde**."
   ],
   "ex": [
    [
     "Ho fortalde meg at ho allereie var gift.",
     "She told me she was already married."
    ],
    [
     "Tom lurte på om eg var trøytt.",
     "Tom asked me if I was sleepy."
    ],
    [
     "Eg veit ikkje om George kjem.",
     "I don't know if George is coming."
    ],
    [
     "Eg lurar på om Tom framleis er grådig.",
     "I wonder if Tom is still greedy."
    ],
    [
     "Eg veit rett og slett ikkje kva som hende.",
     "I just don't know what happened."
    ],
    [
     "Tom sa ikkje kor mange gonger han hadde vore der.",
     "Tom didn't say how many times he had been there."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: I wonder if Tom likes his job.",
     [
      "Eg lurar på om Tom likar jobben sin."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Tom asked me if I was sleepy.",
     [
      "Tom lurte på om eg var trøytt."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I don't know if George is coming.",
     [
      "Eg veit ikkje om George kjem."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: She told me she was already married.",
     [
      "Ho fortalde meg at ho allereie var gift."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I wonder if Tom is still greedy.",
     [
      "Eg lurar på om Tom framleis er grådig."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kvar er Tom?",
   "lines": [
    [
     "A",
     "Har Tom kome enno?",
     "Has Tom arrived yet?"
    ],
    [
     "B",
     "Nei, ikkje enno. Han sa at han var trøytt.",
     "No, not yet. He said that he was tired."
    ],
    [
     "A",
     "Eg lurar på om Tom likar jobben sin.",
     "I wonder if Tom likes his job."
    ],
    [
     "B",
     "Eg veit ikkje. Han sa ikkje noko.",
     "I don't know. He didn't say anything."
    ],
    [
     "A",
     "Kan nokon seia meg kva som skjer?",
     "Can somebody tell me what's going on?"
    ],
    [
     "B",
     "Eg veit rett og slett ikkje kva som hende.",
     "I just don't know what happened."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say, according to B?",
     "a": [
      "That he was tired",
      "He was tired"
     ]
    },
    {
     "q": "What does A wonder?",
     "a": [
      "Whether Tom likes his job",
      "If Tom likes his job"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Allereie, enno, nettopp: experiences and results",
  "goal": "Talk about experiences and results with har and the words for already, yet, just and ever.",
  "can": [
   "I can say what has happened with har and a participle: Mykje har endra seg.",
   "I can use allereie, enno, nettopp and nokon gong in the right place."
  ],
  "words": [
   [
    "allereie",
    "already",
    "adv"
   ],
   [
    "enno",
    "yet; still",
    "adv"
   ],
   [
    "nettopp",
    "just (a moment ago)",
    "adv"
   ],
   [
    "nokon gong",
    "ever",
    "phrase"
   ],
   [
    "endra seg",
    "changed",
    "phrase"
   ],
   [
    "kake",
    "cake",
    "n"
   ],
   [
    "funne",
    "found",
    "v"
   ],
   [
    "smelta",
    "melted",
    "v"
   ],
   [
    "ferien",
    "the vacation",
    "n"
   ],
   [
    "vågale",
    "daring",
    "adj"
   ],
   [
    "vore",
    "been",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences and results so far",
   "summary": "Har with a participle tells what has happened: Mykje har endra seg. (Much has changed.)",
   "body": [
    "**Har** with a past participle shows a result that still matters now: **Tom har ete kake** (Tom has eaten cake), **Mykje har endra seg** (Much has changed).",
    "**Nettopp** (just) goes between **har** and the participle: **Han har nettopp funne ho** means 'He's just found her'.",
    "**Enno** means 'yet' in questions and negatives and usually comes at the end: **Har Tom kome enno?** (Has Tom arrived yet?) and the answer **Nei, ikkje enno** (No, not yet).",
    "**Allereie** (already) follows the verb: **Ferien er allereie over** (Vacation's already over). With some verbs **er** shows the result state: **Isen er smelta** (The ice has melted).",
    "To ask about experience, use **nokon gong** (ever): **Kva er det mest vågale de nokon gong har gjort?** (What's the most daring thing you've ever done?). In this clause **nokon gong** stands before **har**."
   ],
   "ex": [
    [
     "Tom har ete kake.",
     "Tom has eaten cake."
    ],
    [
     "Mykje har endra seg.",
     "Much has changed."
    ],
    [
     "Han har nettopp funne ho.",
     "He's just found her."
    ],
    [
     "Har Tom kome enno?",
     "Has Tom arrived yet?"
    ],
    [
     "Ferien er allereie over.",
     "Vacation's already over."
    ],
    [
     "Kva er det mest vågale de nokon gong har gjort?",
     "What's the most daring thing you've ever done?"
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: Has Tom arrived yet?",
     [
      "Har Tom kome enno?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: No, not yet.",
     [
      "Nei, ikkje enno."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: He's just found her.",
     [
      "Han har nettopp funne ho."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Much has changed.",
     [
      "Mykje har endra seg."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Vacation's already over.",
     [
      "Ferien er allereie over."
     ]
    ],
    [
     "Say in Norwegian Nynorsk, using er: The ice has melted.",
     [
      "Isen er smelta."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Det mest vågale",
   "lines": [
    [
     "A",
     "Kva er det mest vågale du nokon gong har gjort?",
     "What's the most daring thing you've ever done?"
    ],
    [
     "B",
     "Eg har budd i Tokyo i tre år.",
     "I have lived in Tokyo for three years."
    ],
    [
     "A",
     "Har du vore i Boston?",
     "Have you been to Boston?"
    ],
    [
     "B",
     "Nei, ikkje enno.",
     "No, not yet."
    ],
    [
     "A",
     "Eg har nettopp vore der. Mykje har endra seg.",
     "I have just been there. Much has changed."
    ],
    [
     "B",
     "Ferien er allereie over.",
     "Vacation's already over."
    ]
   ],
   "qs": [
    {
     "q": "Has B been to Boston?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Where has B lived?",
     "a": [
      "In Tokyo",
      "Tokyo"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Då, før, etter at: events in order",
  "goal": "Tell events in order with time clauses.",
  "can": [
   "I can link past events with då, før and etter at.",
   "I can use når for repeated or future time and put the verb second after a time clause."
  ],
  "words": [
   [
    "då",
    "when (one past occasion)",
    "conj"
   ],
   [
    "før",
    "before; until (after a negative)",
    "conj"
   ],
   [
    "etter at",
    "after",
    "conj"
   ],
   [
    "når enn",
    "whenever",
    "phrase"
   ],
   [
    "rådhuset",
    "the city hall",
    "n"
   ],
   [
    "bygninga",
    "the building",
    "n"
   ],
   [
    "brann ned",
    "burned down",
    "phrase"
   ],
   [
    "bygt",
    "built",
    "v"
   ],
   [
    "begynte",
    "began, started",
    "v"
   ],
   [
    "tjue",
    "twenty",
    "n"
   ],
   [
    "gamal",
    "old",
    "adj"
   ],
   [
    "bryllaupet",
    "the wedding",
    "n"
   ],
   [
    "etterpå",
    "later, afterwards",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Time clauses: då, før, etter at, når",
   "summary": "Etter at links two events in order: Rådhuset vart bygt etter at den gamle bygninga brann ned. (The city hall was built after the old building burned down.)",
   "body": [
    "**Etter at** (after) introduces the earlier event: **Rådhuset vart bygt etter at den gamle bygninga brann ned** means 'The city hall was built after the old building burned down'.",
    "**Før** (before) introduces the later event. After a negative, **ikkje … før** means 'not until': **Tom begynte ikkje å spela trombone før han vart tjue år gamal** (Tom didn't start to play the trombone until he was twenty).",
    "**Då** means 'when' about one occasion in the past: **Blyanten var derfor ein god venn for mange då han blei funnen opp** (Thus, the pencil was a good friend to many people when it came out).",
    "**Når** is used for 'when' in the present, for repeated events and in questions: **Tom kan snakka fransk når han vil** (Tom can speak French when he wants to), **Når kjem vi fram?** (When do we arrive?). **Når enn** means 'whenever': **Et når enn du vil**.",
    "When a time clause comes first, the main verb still stands second, straight after the clause: **Etter at dei kom heim, spela dei Minecraft i lag** (After they came home, they played Minecraft together)."
   ],
   "ex": [
    [
     "Rådhuset vart bygt etter at den gamle bygninga brann ned.",
     "The city hall was built after the old building burned down."
    ],
    [
     "Tom begynte ikkje å spela trombone før han vart tjue år gamal.",
     "Tom didn't start to play the trombone until he was twenty."
    ],
    [
     "Blyanten var derfor ein god venn for mange då han blei funnen opp.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Tom kan snakka fransk når han vil.",
     "Tom can speak French when he wants to."
    ],
    [
     "Når kjem vi fram?",
     "When do we arrive?"
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: When do we arrive?",
     [
      "Når kjem vi fram?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: When's the wedding?",
     [
      "Når er bryllaupet?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Eat whenever you want.",
     [
      "Et når enn du vil."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: The city hall was built after the old building burned down.",
     [
      "Rådhuset vart bygt etter at den gamle bygninga brann ned."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Tom didn't start to play the trombone until he was twenty.",
     [
      "Tom begynte ikkje å spela trombone før han vart tjue år gamal."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Leave whenever you want.",
     [
      "Far når enn du vil."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Når kjem vi fram?",
   "lines": [
    [
     "A",
     "Når kjem vi fram?",
     "When do we arrive?"
    ],
    [
     "B",
     "Det tek ein time å koma seg dit, minst.",
     "It takes an hour to get there, at least."
    ],
    [
     "A",
     "Når er bryllaupet?",
     "When's the wedding?"
    ],
    [
     "B",
     "Bryllaupet er i dag.",
     "The wedding is today."
    ],
    [
     "A",
     "Eg tek ein tur innom etterpå.",
     "I'll stop by later."
    ],
    [
     "B",
     "Når enn du er klar.",
     "Whenever you're ready."
    ]
   ],
   "qs": [
    {
     "q": "How long does it take to get there?",
     "a": [
      "An hour",
      "At least an hour"
     ]
    },
    {
     "q": "When is the wedding?",
     "a": [
      "Today"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom og trombonen",
   "kind": "Story",
   "paras": [
    [
     "Tom begynte ikkje å spela trombone før han vart tjue år gamal. Før det elska han hestar og kart.",
     "Tom didn't start to play the trombone until he was twenty. Before that he loved horses and maps."
    ],
    [
     "Han bur i Boston no. Han spelar trombone kvar dag, og han les alltid høgt.",
     "He lives in Boston now. He plays the trombone every day, and he always reads aloud."
    ],
    [
     "I går gjekk Tom på kino med Mary. Etter at dei kom heim, spela dei Minecraft i lag.",
     "Yesterday Tom went to the cinema with Mary. After they came home, they played Minecraft together."
    ]
   ],
   "qs": [
    {
     "q": "When did Tom start to play the trombone?",
     "a": [
      "When he was twenty",
      "At twenty"
     ]
    },
    {
     "q": "What did Tom and Mary do after they came home?",
     "a": [
      "They played Minecraft",
      "Played Minecraft together"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Eg synest …: opinions and reasons",
  "goal": "Give an opinion, say what you believe and hope, and link a reason to a result.",
  "can": [
   "I can give an opinion with synest and a belief with trur.",
   "I can say what I hope with håpar and link reason and result with så."
  ],
  "words": [
   [
    "synest",
    "think, find (an opinion)",
    "v"
   ],
   [
    "fasinerande",
    "fascinating",
    "adj"
   ],
   [
    "samanlikna",
    "compare",
    "v"
   ],
   [
    "normalt",
    "normal",
    "adj"
   ],
   [
    "vakker",
    "beautiful",
    "adj"
   ],
   [
    "trur på",
    "believe(s) in",
    "phrase"
   ],
   [
    "magi",
    "magic",
    "n"
   ],
   [
    "håpar",
    "hope, hopes",
    "v"
   ],
   [
    "overlever",
    "survive",
    "v"
   ],
   [
    "stasjonen",
    "the station",
    "n"
   ],
   [
    "nær",
    "near",
    "adj"
   ],
   [
    "skeptikar",
    "skeptic",
    "n"
   ],
   [
    "romvesen",
    "aliens",
    "n"
   ]
  ],
  "grammar": {
   "title": "Opinions, beliefs and reasons",
   "summary": "Synest gives a personal opinion: Eg synest at dette er heilt normalt! (I think this is absolutely normal!)",
   "body": [
    "**Synest** gives your own opinion or impression: **Eg synest det er fasinerande å samanlikna færøysk og norsk** (I find it fascinating to compare Faroese and Norwegian). The word **at** may be used or left out: **Eg synest at dette er heilt normalt!** has it, the first example does not.",
    "**Synest** can also judge a person: **Fadil synest at Dania er vakker** (Fadil finds Dania beautiful).",
    "**Trur** gives a belief or a guess: **Trur du det kjem til å gå bra med Tom?** (Do you think Tom will be fine?). **Tru på** means 'believe in': **Tom trur på magi** (Tom believes in magic).",
    "**Håpar** says what you hope: **Eg håpar me overlever** (I hope we survive).",
    "To link a reason to its result, use **så** (so): **Stasjonen er nær, så lat oss gå** (The station is near, so let's walk). To ask for the cause, say **På grunn av kva?** (Because of what?)."
   ],
   "ex": [
    [
     "Eg synest det er fasinerande å samanlikna færøysk og norsk.",
     "I find it fascinating to compare Faroese and Norwegian."
    ],
    [
     "Eg synest at dette er heilt normalt!",
     "I think this is absolutely normal!"
    ],
    [
     "Trur du det kjem til å gå bra med Tom?",
     "Do you think Tom will be fine?"
    ],
    [
     "Tom trur på magi.",
     "Tom believes in magic."
    ],
    [
     "Eg håpar me overlever.",
     "I hope we survive."
    ],
    [
     "Stasjonen er nær, så lat oss gå.",
     "The station is near, so let's walk."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: Fadil finds Dania beautiful.",
     [
      "Fadil synest at Dania er vakker."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I think this is absolutely normal!",
     [
      "Eg synest at dette er heilt normalt!"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Tom believes in magic.",
     [
      "Tom trur på magi."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I hope we survive.",
     [
      "Eg håpar me overlever."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Do you think Tom will be fine?",
     [
      "Trur du det kjem til å gå bra med Tom?"
     ]
    ],
    [
     "Say in Norwegian Nynorsk: The station is near, so let's walk.",
     [
      "Stasjonen er nær, så lat oss gå."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Trur du på magi?",
   "lines": [
    [
     "A",
     "Trur du på magi?",
     "Do you believe in magic?"
    ],
    [
     "B",
     "Nei, eg trur ikkje på magi.",
     "No, I don't believe in magic."
    ],
    [
     "A",
     "Tom trur på magi.",
     "Tom believes in magic."
    ],
    [
     "B",
     "Pappa har alltid vore ein skeptikar. Han trur ikkje på romvesen.",
     "Dad has always been a skeptic. He doesn't believe in aliens."
    ],
    [
     "A",
     "Eg synest at dette er heilt normalt!",
     "I think this is absolutely normal!"
    ],
    [
     "B",
     "Trur du det kjem til å gå bra med Tom?",
     "Do you think Tom will be fine?"
    ],
    [
     "A",
     "Eg håpar det.",
     "I hope so."
    ]
   ],
   "qs": [
    {
     "q": "Who believes in magic?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What doesn't B's dad believe in?",
     "a": [
      "Aliens"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Give your opinion about learning languages. Say what you think, what you believe and what you hope, and give at least one reason.",
   "sub": "A good answer uses synest for an opinion, trur for a belief, håpar for a hope and så to link a reason and a result.",
   "use": [
    "synest",
    "håpar",
    "fasinerande"
   ],
   "model": [
    "Eg synest det er fasinerande å samanlikna færøysk og norsk. Eg trur at fransk er vanskeleg, men eg elskar å snakka fransk. Alle timane mine er på fransk, så eg studerer framleis fransk. Eg håpar at eg kan snakka fransk når eg vil.",
    "The model separates opinion (synest), belief (trur) and hope (håpar) and links a reason to a result with så."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Må ha, sikkert: deduction and evidence",
  "goal": "Draw conclusions from evidence and say how sure you are.",
  "can": [
   "I can deduce what must be or must have happened with må vera and må ha.",
   "I can say what is probably the case with sikkert and recognise formal evidence phrases such as noko som tyder på."
  ],
  "words": [
   [
    "må ha",
    "must have",
    "phrase"
   ],
   [
    "kasta opp",
    "threw up",
    "phrase"
   ],
   [
    "sikkert",
    "probably",
    "adv"
   ],
   [
    "skrivefeil",
    "typo",
    "n"
   ],
   [
    "sanneleg",
    "certainly",
    "adv"
   ],
   [
    "tilsynelatande",
    "apparently",
    "adv"
   ],
   [
    "tyder på",
    "indicates, suggests",
    "phrase"
   ],
   [
    "forskarar",
    "scientists, researchers",
    "n"
   ],
   [
    "oppdaga",
    "discovered",
    "v"
   ],
   [
    "krympar",
    "shrinks",
    "v"
   ],
   [
    "skorpe",
    "crust",
    "n"
   ],
   [
    "relativt",
    "relatively, fairly",
    "adv"
   ],
   [
    "lista",
    "the list",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability",
   "summary": "Må ha with a participle deduces a past event: Tom må ha kasta opp. (Tom must've thrown up.)",
   "body": [
    "**Må ha** with a past participle draws a conclusion about the past: **Tom må ha kasta opp** means 'Tom must've thrown up'.",
    "**Må vera** draws a conclusion about the present: **Tom må vera verkeleg dum** (Tom must be really stupid). The same **må** also expresses a requirement, as in **Alt må vera feilfritt** (Everything must be flawless); the context decides which reading is meant.",
    "**Sikkert** means 'probably', not 'certainly': **Det er sikkert ein skrivefeil** (It's probably a typo), **Det er sikkert berre pengar** (It's probably just money). For real certainty the course corpus uses **sanneleg**: **Tom var sanneleg høfleg** (Tom certainly was polite).",
    "**Kanskje** (maybe) can start the sentence, with the verb second: **Kanskje Tom fór til Boston** (Maybe Tom went to Boston).",
    "Formal texts mark deductions from evidence with **tilsynelatande** (apparently) and **noko som tyder på at** (which indicates that), as in the reading text: scarps that look little weathered, **noko som tyder på at** the event that made them was fairly recent."
   ],
   "ex": [
    [
     "Tom må ha kasta opp.",
     "Tom must've thrown up."
    ],
    [
     "Tom må vera verkeleg dum.",
     "Tom must be really stupid."
    ],
    [
     "Det er sikkert ein skrivefeil.",
     "It's probably a typo."
    ],
    [
     "Det er sikkert berre pengar.",
     "It's probably just money."
    ],
    [
     "Tom var sanneleg høfleg.",
     "Tom certainly was polite."
    ],
    [
     "Kanskje Tom fór til Boston.",
     "Maybe Tom went to Boston."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: Tom must've thrown up.",
     [
      "Tom må ha kasta opp."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: It's probably a typo.",
     [
      "Det er sikkert ein skrivefeil."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Tom must be really stupid.",
     [
      "Tom må vera verkeleg dum."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Maybe Tom went to Boston.",
     [
      "Kanskje Tom fór til Boston."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: It's probably just money.",
     [
      "Det er sikkert berre pengar."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: Tom certainly was polite.",
     [
      "Tom var sanneleg høfleg."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kor er Tom?",
   "lines": [
    [
     "A",
     "Tom er ikkje her.",
     "Tom isn't here."
    ],
    [
     "B",
     "Han må vera sjuk.",
     "He must be ill."
    ],
    [
     "A",
     "Kanskje Tom fór til Boston.",
     "Maybe Tom went to Boston."
    ],
    [
     "B",
     "Nei, han må ha vore heime i dag.",
     "No, he must have been at home today."
    ],
    [
     "A",
     "Men han står på lista: Boston.",
     "But he is on the list: Boston."
    ],
    [
     "B",
     "Det er sikkert ein skrivefeil.",
     "It's probably a typo."
    ]
   ],
   "qs": [
    {
     "q": "What does B think is wrong with Tom?",
     "a": [
      "He must be ill",
      "He is ill"
     ]
    },
    {
     "q": "How does B explain the list?",
     "a": [
      "It's probably a typo",
      "A typo"
     ]
    }
   ]
  },
  "text": {
   "title": "Jorda, sola og månen",
   "kind": "Article",
   "paras": [
    [
     "Jorda er ein planet. Det finst dyr i heile verda. Dei grev i jorda, sym i havet og flyg i lufta.",
     "Earth is a planet. Animals are found all over the earth. They dig in the ground, swim in the oceans, and fly in the sky."
    ],
    [
     "Sola har ikkje ei skorpe du kan stå på slik som jorda. Heile sola er utgjord av gassar, brann og plasma.",
     "The Sun doesn't have a crust like the Earth that you can stand on. The whole Sun is made out of gases, fire, and plasma."
    ],
    [
     "Forskarar har oppdaga landformar strødd rundt på månen sin overflate, kalla lobate scarps, som tilsynelatande er eit resultat av at månen sakte krympar. Desse skrentane vart funne over heile månen og verkar å vere minimalt forvitra, noko som tyder på at den geologiske hendinga som skapte dei var relativt nyleg.",
     "Scientists have discovered landforms littered across the moon's surface called lobate scarps that have apparently resulted from the moon's shrinking very slowly. These scarps were found all over the moon and appear to be minimally weathered, indicating that the geologic events that created them were fairly recent."
    ]
   ],
   "qs": [
    {
     "q": "What is the Sun made of?",
     "a": [
      "Gases, fire and plasma"
     ]
    },
    {
     "q": "What apparently caused the lobate scarps?",
     "a": [
      "The moon slowly shrinking",
      "The moon is shrinking"
     ]
    },
    {
     "q": "Why do scientists think the event that made the scarps was fairly recent?",
     "a": [
      "The scarps are minimally weathered",
      "They look minimally weathered"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Eg skulle ynskja …: wishes and regrets",
  "goal": "Express wishes, unreal past situations and regrets.",
  "can": [
   "I can wish someone something with ynskjer and express an unreal wish with skulle ynskja and kunne ha.",
   "I can express regret with skulle ikkje ha and an unreal past condition with om … hadde."
  ],
  "words": [
   [
    "ynskjer",
    "wish, wishes",
    "v"
   ],
   [
    "skulle ynskja",
    "wish (that something were different)",
    "phrase"
   ],
   [
    "nyttår",
    "new year",
    "n"
   ],
   [
    "nordljoset",
    "the northern lights",
    "n"
   ],
   [
    "kunne ha",
    "could have",
    "phrase"
   ],
   [
    "sunge",
    "sung",
    "v"
   ],
   [
    "ingenting",
    "nothing",
    "n"
   ],
   [
    "dykk",
    "you (plural object)",
    "phrase"
   ],
   [
    "synd",
    "a shame, a pity",
    "n"
   ],
   [
    "heime",
    "at home",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Wishes, regrets and unreal past situations",
   "summary": "Skulle ynskja with kunne ha expresses an unreal wish: Eg skulle ynskja du kunne ha vore der. (I wish you could've been there.)",
   "body": [
    "To wish someone something real, use **ynskjer** with the person and the thing: **Eg ynskjer deg eit godt nyttår** (I wish you a Happy New Year), **Eg ynskjer dykk alle eit godt nyttår** for several people.",
    "To wish that the past had been different, use **skulle ynskja** followed by **kunne ha** and a participle: **Eg skulle ynskja du kunne ha vore der** (I wish you could've been there). **At** may be added: **Eg skulle ynskja at Adriano kunne ha sett nordljoset**.",
    "To regret something you did, use **skulle ikkje ha** with a participle: **Eg skulle ikkje ha sunge** (I shouldn't have sung).",
    "An unreal past condition uses **om** … **kunne ha** in the first clause and **hadde** with a participle in the second; the verb **hadde** comes first in the second clause: **Om eg kunne ha gjort det, hadde eg gjort det** (If I could do that, I would). For a possibility that never existed, say **Det var ingenting vi kunne ha gjort** (There was nothing we could have done)."
   ],
   "ex": [
    [
     "Eg ynskjer deg eit godt nyttår.",
     "I wish you a Happy New Year."
    ],
    [
     "Eg skulle ynskja du kunne ha vore der.",
     "I wish you could've been there."
    ],
    [
     "Eg skulle ynskja at Adriano kunne ha sett nordljoset.",
     "I wish Adriano could see the northern lights."
    ],
    [
     "Eg skulle ikkje ha sunge.",
     "I shouldn't have sung."
    ],
    [
     "Om eg kunne ha gjort det, hadde eg gjort det.",
     "If I could do that, I would."
    ],
    [
     "Det var ingenting vi kunne ha gjort.",
     "There was nothing we could have done."
    ]
   ],
   "drills": [
    [
     "Say in Norwegian Nynorsk: I wish you a Happy New Year.",
     [
      "Eg ynskjer deg eit godt nyttår."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I wish you could've been there.",
     [
      "Eg skulle ynskja du kunne ha vore der."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: I shouldn't have sung.",
     [
      "Eg skulle ikkje ha sunge."
     ]
    ],
    [
     "Say in Norwegian Nynorsk: There was nothing we could have done.",
     [
      "Det var ingenting vi kunne ha gjort."
     ]
    ],
    [
     "Say in Norwegian Nynorsk, using om and hadde: If I could do that, I would.",
     [
      "Om eg kunne ha gjort det, hadde eg gjort det."
     ]
    ],
    [
     "Say in Norwegian Nynorsk, to several people: I wish you all a Happy New Year.",
     [
      "Eg ynskjer dykk alle eit godt nyttår."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nordljoset",
   "lines": [
    [
     "A",
     "Vi såg nordljoset i går!",
     "We saw the northern lights yesterday!"
    ],
    [
     "B",
     "Eg skulle ynskja eg kunne ha vore der.",
     "I wish I could have been there."
    ],
    [
     "A",
     "Kvifor kom du ikkje?",
     "Why didn't you come?"
    ],
    [
     "B",
     "Eg blei sjuk. Det var ingenting eg kunne ha gjort.",
     "I got sick. There was nothing I could have done."
    ],
    [
     "A",
     "Det var synd!",
     "What a shame!"
    ],
    [
     "B",
     "Eg ynskjer dykk alle eit godt nyttår.",
     "I wish you all a Happy New Year."
    ]
   ],
   "qs": [
    {
     "q": "What did A see yesterday?",
     "a": [
      "The northern lights"
     ]
    },
    {
     "q": "Why didn't B come?",
     "a": [
      "B got sick",
      "Because B was ill"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to friends about an event you missed. Say what you wish had happened, what you regret, and wish them well.",
   "sub": "A good answer uses skulle ynskja with kunne ha, an unreal condition with om … hadde, and ynskjer to wish the readers well.",
   "use": [
    "skulle ynskja",
    "nordljoset",
    "ynskjer"
   ],
   "model": [
    "Eg skulle ynskja eg kunne ha vore der i går. Eg blei sjuk, og det var ingenting eg kunne ha gjort. Om eg kunne ha kome, hadde eg sett nordljoset. Eg ynskjer dykk alle eit godt nyttår.",
    "The model combines an unreal wish, an unreal past condition with the verb first in the main clause, and a real wish."
   ]
  }
 }
]);
