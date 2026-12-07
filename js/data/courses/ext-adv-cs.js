import { advBlock } from './_adv.js';

// Czech B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CS = advBlock('cs', 29, [
 {
  "level": "B1",
  "title": "Pokud můžeš: real conditions",
  "goal": "You can state real conditions with pokud and jestliže and ask 'what if' with co když.",
  "can": [
   "Say a real condition with pokud or jestliže: Uteč, pokud můžeš.",
   "Ask 'what if' about a real possibility with co když: Co když to Tom potřebuje?",
   "Tell co když (real) from co kdyby (less real)."
  ],
  "words": [
   [
    "pokud",
    "if",
    "conj"
   ],
   [
    "jestliže",
    "if",
    "conj"
   ],
   [
    "co když",
    "what if",
    "phrase"
   ],
   [
    "co kdyby",
    "what if (less likely)",
    "phrase"
   ],
   [
    "uteč",
    "escape! (to one person)",
    "v"
   ],
   [
    "jezte",
    "eat! (to several people)",
    "v"
   ],
   [
    "hlad",
    "hunger",
    "n"
   ],
   [
    "potřebuje",
    "needs",
    "v"
   ],
   [
    "ublíží",
    "will hurt",
    "v"
   ],
   [
    "řekne",
    "will say",
    "v"
   ],
   [
    "souhlasí",
    "agrees",
    "v"
   ],
   [
    "neváhej",
    "don't hesitate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions: pokud, jestliže, co když",
   "summary": "Pokud introduces a real condition: Uteč, pokud můžeš means 'Escape if you can'.",
   "body": [
    "To state a real condition, put **pokud** (if) before the condition and keep its verb in the ordinary present: **Uteč, pokud můžeš.** (Escape if you can.) The main clause here is a command, and a comma separates the two clauses.",
    "**Jestliže** does the same job: **Jezte, jestliže máte hlad.** (Eat if you're hungry.) In both examples the verb of the if-clause is a plain present form: **můžeš**, **máte**.",
    "The condition can also come first, followed by a comma: **Pokud chcete být v centru dění, budete muset přijet co nejdříve** (If you want to be close to the action you're going to have to get in early). Here the main clause uses the future **budete muset**.",
    "**Co když** with an ordinary verb asks 'what if' about a real possibility: **Co když to Tom potřebuje?** (What if Tom needs it?) With a perfective verb the present form points to the future: **Ale co když řekne ne?** (But what if she says no?), **Co když Tom Mary ublíží?** (What if Tom hurts Mary?)",
    "Compare the less real **Co kdyby to Tom potřeboval?** (What if Tom needed it?), which uses **kdyby** and the past form from the conditional unit. Use **co když** when you think the situation may really happen."
   ],
   "ex": [
    [
     "Uteč, pokud můžeš.",
     "Escape if you can."
    ],
    [
     "Jezte, jestliže máte hlad.",
     "Eat if you're hungry."
    ],
    [
     "Co když to Tom potřebuje?",
     "What if Tom needs it?"
    ],
    [
     "Ale co když řekne ne?",
     "But what if she says no?"
    ],
    [
     "Co když Tom Mary ublíží?",
     "What if Tom hurts Mary?"
    ],
    [
     "Co kdyby to Tom potřeboval?",
     "What if Tom needed it?"
    ]
   ],
   "drills": [
    [
     "Say in Czech, using pokud: Escape if you can.",
     [
      "Uteč, pokud můžeš."
     ]
    ],
    [
     "Say in Czech to several people, using jestliže: Eat if you're hungry.",
     [
      "Jezte, jestliže máte hlad."
     ]
    ],
    [
     "Ask in Czech about a real possibility: What if Tom needs it?",
     [
      "Co když to Tom potřebuje?"
     ]
    ],
    [
     "Ask in Czech: But what if she says no?",
     [
      "Ale co když řekne ne?"
     ]
    ],
    [
     "Ask in Czech about a real possibility: What if Tom hurts Mary?",
     [
      "Co když Tom Mary ublíží?"
     ]
    ],
    [
     "Ask in Czech, as a less likely idea, using kdyby: What if Tom needed it?",
     [
      "Co kdyby to Tom potřeboval?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Co když řekne ne?",
   "lines": [
    [
     "A",
     "Myslím, že Tom to nezvládne.",
     "I don't think that Tom can handle it."
    ],
    [
     "B",
     "Co když to Tom potřebuje?",
     "What if Tom needs it?"
    ],
    [
     "A",
     "Zeptej se Toma, jestli souhlasí.",
     "Ask Tom if he agrees."
    ],
    [
     "B",
     "Ale co když řekne ne?",
     "But what if he says no?"
    ],
    [
     "A",
     "Tak neváhej.",
     "So don't hesitate."
    ],
    [
     "B",
     "Jak chceš.",
     "As you wish."
    ]
   ],
   "qs": [
    {
     "q": "What does A tell B to do?",
     "a": [
      "Ask Tom if he agrees",
      "Ask Tom"
     ]
    },
    {
     "q": "What is B afraid Tom will say?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Musíš, měl bys: obligation and advice",
  "goal": "You can say what someone must do, give advice with měl bys, regret with měl jsem, and say what cannot be done with nelze.",
  "can": [
   "Say what must be done with musím, musíš, musí, musíte.",
   "Give advice with měl bys, měli byste, měli bychom.",
   "Say what you should have done with měl jsem + infinitive, and what is impossible with nelze."
  ],
  "words": [
   [
    "musíš",
    "you must",
    "v"
   ],
   [
    "musí",
    "he or she must",
    "v"
   ],
   [
    "musíte",
    "you must (several people or polite)",
    "v"
   ],
   [
    "odejít",
    "to leave",
    "v"
   ],
   [
    "zaplatit",
    "to pay",
    "v"
   ],
   [
    "měl bys",
    "you should",
    "phrase"
   ],
   [
    "měli byste",
    "you should (several people or polite)",
    "phrase"
   ],
   [
    "měli bychom",
    "we should",
    "phrase"
   ],
   [
    "měl jsem",
    "I should have (with an infinitive)",
    "phrase"
   ],
   [
    "počkat",
    "to wait",
    "v"
   ],
   [
    "nelze",
    "it is impossible",
    "adv"
   ],
   [
    "napravit",
    "to put right",
    "v"
   ],
   [
    "dříve",
    "earlier",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Must, should, should have, cannot",
   "summary": "Měl bys gives advice: Měl bys jíst means 'You should eat'.",
   "body": [
    "Obligation uses a form of **muset** followed by an infinitive: **Musíš odejít.** (You must leave.), **Musíte pracovat.** (You must work.), **Tom musí zaplatit.** (Tom has to pay.) The ending changes with the person: **musím, musíš, musí, musíte**, as in **Už musím jít.** (I have to go.)",
    "Advice uses the past form of **mít** together with the conditional words: **Měl bys jíst.** (You should eat.) to one person, **Měli byste jíst.** to several people or politely, and **Měli bychom mluvit o jiných věcech.** (We should speak about other things.) for 'we'. About yourself: **Měl bych chodit spát dříve.** (I should go to bed earlier.)",
    "To say what you should have done, use **měl jsem** with an infinitive: **Měl jsem počkat.** (I should've waited.)",
    "In the future, obligation becomes **budeš muset**: **Budeš si muset na práci s Tomem zvyknout.** (You will have to get used to working with Tom.) To say something cannot be done at all, use **nelze** with an infinitive: **Nelze to napravit.** (It cannot be rectified.)"
   ],
   "ex": [
    [
     "Musíš odejít.",
     "You must leave."
    ],
    [
     "Tom musí zaplatit.",
     "Tom has to pay."
    ],
    [
     "Měl bys jíst.",
     "You should eat."
    ],
    [
     "Měli bychom mluvit o jiných věcech.",
     "We should speak about other things."
    ],
    [
     "Měl jsem počkat.",
     "I should've waited."
    ],
    [
     "Nelze to napravit.",
     "It cannot be rectified."
    ]
   ],
   "drills": [
    [
     "Say in Czech to a friend: You must leave.",
     [
      "Musíš odejít."
     ]
    ],
    [
     "Advise one friend in Czech: You should eat.",
     [
      "Měl bys jíst."
     ]
    ],
    [
     "Advise several people in Czech: You should eat.",
     [
      "Měli byste jíst."
     ]
    ],
    [
     "Say in Czech: Tom has to pay.",
     [
      "Tom musí zaplatit."
     ]
    ],
    [
     "Say in Czech, as a man: I should've waited.",
     [
      "Měl jsem počkat."
     ]
    ],
    [
     "Say in Czech, using nelze: It cannot be rectified.",
     [
      "Nelze to napravit."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Měl bys jíst",
   "lines": [
    [
     "A",
     "Ráno jsem se probudil s bolestí hlavy.",
     "I woke up with a headache this morning."
    ],
    [
     "B",
     "Piješ moc kávy. Měl bys jíst.",
     "You drink too much coffee. You should eat."
    ],
    [
     "A",
     "Už musím jít. Nikdy nechodím pozdě do kanceláře.",
     "I have to go. I never come late to my office."
    ],
    [
     "B",
     "Měl bys chodit spát dříve.",
     "You should go to bed earlier."
    ],
    [
     "A",
     "Máš pravdu. Měl bych chodit spát dříve.",
     "You're right. I should go to bed earlier."
    ],
    [
     "B",
     "Tak neváhej.",
     "So don't hesitate."
    ]
   ],
   "qs": [
    {
     "q": "What does B say A drinks too much of?",
     "a": [
      "Coffee"
     ]
    },
    {
     "q": "What advice does B give about sleep?",
     "a": [
      "Go to bed earlier",
      "Go to sleep earlier"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Hodně jsem se zlepšil: experiences and results",
  "goal": "You can talk about results and experiences so far with the past tense, už, ještě, dosud and nikdy.",
  "can": [
   "Report results with the past tense: Udělal jsem tu práci, Hodně jsem se zlepšil.",
   "Ask and answer with už, ještě ne and dosud.",
   "Say what someone has never done with nikdy and a negative verb."
  ],
  "words": [
   [
    "dosud",
    "so far; still",
    "adv"
   ],
   [
    "dosáhl",
    "achieved",
    "v"
   ],
   [
    "zlepšil",
    "improved",
    "v"
   ],
   [
    "změnila",
    "changed (said of a woman)",
    "v"
   ],
   [
    "čekal",
    "waited, was waiting",
    "v"
   ],
   [
    "jedl",
    "ate",
    "v"
   ],
   [
    "naučil",
    "learned",
    "v"
   ],
   [
    "báseň",
    "poem",
    "n"
   ],
   [
    "nazpaměť",
    "by heart",
    "adv"
   ],
   [
    "dvakrát",
    "twice",
    "adv"
   ],
   [
    "navštívil",
    "visited",
    "v"
   ],
   [
    "letos",
    "this year",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Results and experiences so far",
   "summary": "The ordinary past covers English 'have done': Hodně jsem se zlepšil means 'I've improved a lot'.",
   "body": [
    "Czech has no separate 'have done' tense: the ordinary past covers it. **Udělal jsem tu práci.** (I've done the work.), **Změnila jsem se.** (I have changed.) The ending of the past form shows the speaker: **udělal** for a man, **změnila** for a woman.",
    "Perfective past verbs present a finished result: **Hodně jsem toho dosáhl.** (I've achieved a lot.), **Hodně jsem se zlepšil.** (I've improved a lot.) An imperfective past can describe an activity that has been going on: **Čekal jsem.** (I've been waiting.)",
    "**Už** asks 'yet' in questions: **Už jsi jedl?** (Did you eat yet?) **Ještě** with a negative verb, or **dosud**, says 'still not': **Ještě nevím.** and **Dosud nevím.** both mean 'I still don't know'.",
    "**Nikdy** (never) goes with a negative verb, because Czech marks negation on the verb with **ne-**: **Tom nikdy nenavštívil Mary v nemocnici.** (Tom never visited Mary in the hospital.) **Dosud** can also count experiences so far: **Tom byl dosud dvakrát pokutován.** (So far, Tom has been penalised twice.)"
   ],
   "ex": [
    [
     "Udělal jsem tu práci.",
     "I've done the work."
    ],
    [
     "Hodně jsem se zlepšil.",
     "I've improved a lot."
    ],
    [
     "Už jsi jedl?",
     "Did you eat yet?"
    ],
    [
     "Dosud nevím.",
     "I still don't know."
    ],
    [
     "Tom nikdy nenavštívil Mary v nemocnici.",
     "Tom never visited Mary in the hospital."
    ],
    [
     "Naučil jsem se báseň nazpaměť.",
     "I memorized the poem."
    ]
   ],
   "drills": [
    [
     "Say in Czech, as a man: I've improved a lot.",
     [
      "Hodně jsem se zlepšil."
     ]
    ],
    [
     "Say in Czech, as a woman: I have changed.",
     [
      "Změnila jsem se."
     ]
    ],
    [
     "Ask a male friend in Czech: Did you eat yet?",
     [
      "Už jsi jedl?"
     ]
    ],
    [
     "Say in Czech, using dosud: I still don't know.",
     [
      "Dosud nevím."
     ]
    ],
    [
     "Say in Czech, as a man: I've achieved a lot.",
     [
      "Hodně jsem toho dosáhl."
     ]
    ],
    [
     "Say in Czech, as a man: I memorized the poem.",
     [
      "Naučil jsem se báseň nazpaměť."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Už jsi jedl?",
   "lines": [
    [
     "A",
     "Už jsi jedl?",
     "Did you eat yet?"
    ],
    [
     "B",
     "Ještě ne. Čekal jsem.",
     "Not yet. I've been waiting."
    ],
    [
     "A",
     "Udělal jsem tu práci.",
     "I've done the work."
    ],
    [
     "B",
     "Hodně jsi toho dosáhl.",
     "You've achieved a lot."
    ],
    [
     "A",
     "Hodně jsem se zlepšil.",
     "I've improved a lot."
    ],
    [
     "B",
     "Konečně jsme to zvládli!",
     "We finally did it!"
    ]
   ],
   "qs": [
    {
     "q": "Has B eaten yet?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "What has A done?",
     "a": [
      "The work",
      "He has done the work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (50–80 words) about what you have achieved, changed or learned this year. Say what you have done, what you still do not know, and one thing you never do.",
   "sub": "A good answer uses past-tense verbs for results (dosáhl, zlepšil), dosud or ještě with a negative verb, and nikdy with a negative verb.",
   "use": [
    "dosud",
    "dosáhl",
    "zlepšil"
   ],
   "model": [
    "Ahoj Petře, letos jsem se hodně zlepšil v angličtině. Na začátku roku jsem rozuměl jen pár slovům, ale teď už čtu anglické noviny. Hodně jsem toho dosáhl i v práci: udělal jsem důležitou zkoušku a dostal jsem lepší místo. Taky jsem se naučil jednu báseň nazpaměť. Dosud ale nevím, co budu dělat v létě. A jedna věc se nezměnila: nikdy nechodím pozdě do kanceláře. Co je nového u tebe?",
    "The model reports results with perfective past verbs, marks what is still open with dosud, and pairs nikdy with a negative verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Obvykle, pravidelně: habits and change",
  "goal": "You can describe habits and how often you do things, and talk about starting, stopping and changing.",
  "can": [
   "Describe habits with obvykle, pravidelně and nikdy + negative verb.",
   "Say what someone started doing with začít + imperfective infinitive.",
   "Describe change with zlepšuje se / zhoršuje and stali se + instrumental."
  ],
  "words": [
   [
    "obvykle",
    "usually",
    "adv"
   ],
   [
    "pravidelně",
    "regularly",
    "adv"
   ],
   [
    "vstávám",
    "I get up",
    "v"
   ],
   [
    "brzy",
    "early",
    "adv"
   ],
   [
    "navštěvovat",
    "to visit (regularly)",
    "v"
   ],
   [
    "začal",
    "started",
    "v"
   ],
   [
    "kouřit",
    "to smoke",
    "v"
   ],
   [
    "zlepšuje se",
    "is getting better",
    "phrase"
   ],
   [
    "zhoršuje",
    "is getting worse",
    "v"
   ],
   [
    "stali",
    "became",
    "v"
   ],
   [
    "přáteli",
    "friends (after became)",
    "n"
   ],
   [
    "nepoznávám",
    "I don't recognise",
    "v"
   ],
   [
    "zvyknout",
    "to get used to",
    "v"
   ],
   [
    "chápat",
    "to understand",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "Frequency words describe habits: Obvykle vstávám brzy means 'I usually get up early'.",
   "body": [
    "A frequency word often comes before the verb: **Obvykle vstávám brzy.** (I usually get up early.) **Pravidelně** (regularly) can come at the end: **Tom nás začal navštěvovat pravidelně.** (Tom started to visit us regularly.)",
    "After **začal** (started) Czech puts an imperfective infinitive for the new habit: **navštěvovat** in the sentence above, **kouřit** in **V jakém věku jste začali kouřit?** (At what age did you start smoking?), and **chápat** in **Začínám francouzštinu lépe chápat.** (I'm getting good at understanding French.)",
    "**Nikdy** with a negative verb describes something you never do: **Nikdy nechodím pozdě do kanceláře.** (I never come late to my office.) **Už** with a negative verb says something has stopped: **Některé kamarády z dětství už nepoznávám.** (I can no longer recognize some of my childhood friends.)",
    "Change is often a reflexive verb: **Zlepšuje se svět, nebo zhoršuje?** (Is the world getting better, or worse?) What someone became goes in the instrumental: **Kdy jste se stali přáteli?** (When did you become friends?) Getting used to something uses **zvyknout si na**: **Budeš si muset na práci s Tomem zvyknout.** (You will have to get used to working with Tom.)"
   ],
   "ex": [
    [
     "Obvykle vstávám brzy.",
     "I usually get up early."
    ],
    [
     "Tom nás začal navštěvovat pravidelně.",
     "Tom started to visit us regularly."
    ],
    [
     "Zlepšuje se svět, nebo zhoršuje?",
     "Is the world getting better, or worse?"
    ],
    [
     "Kdy jste se stali přáteli?",
     "When did you become friends?"
    ],
    [
     "Některé kamarády z dětství už nepoznávám.",
     "I can no longer recognize some of my childhood friends."
    ],
    [
     "Budeš si muset na práci s Tomem zvyknout.",
     "You will have to get used to working with Tom."
    ]
   ],
   "drills": [
    [
     "Say in Czech: I usually get up early.",
     [
      "Obvykle vstávám brzy."
     ]
    ],
    [
     "Say in Czech: Tom started to visit us regularly.",
     [
      "Tom nás začal navštěvovat pravidelně."
     ]
    ],
    [
     "Ask in Czech: Is the world getting better, or worse?",
     [
      "Zlepšuje se svět, nebo zhoršuje?"
     ]
    ],
    [
     "Ask two people in Czech: When did you become friends?",
     [
      "Kdy jste se stali přáteli?"
     ]
    ],
    [
     "Say in Czech: I never come late to my office.",
     [
      "Nikdy nechodím pozdě do kanceláře."
     ]
    ],
    [
     "Ask in Czech, politely: At what age did you start smoking?",
     [
      "V jakém věku jste začali kouřit?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kdy jste se stali přáteli?",
   "lines": [
    [
     "A",
     "Kdy jste se stali přáteli?",
     "When did you become friends?"
    ],
    [
     "B",
     "Nedávno. Tom nás začal navštěvovat pravidelně.",
     "Recently. Tom started to visit us regularly."
    ],
    [
     "A",
     "Budeš si muset na práci s Tomem zvyknout.",
     "You will have to get used to working with Tom."
    ],
    [
     "B",
     "Obvykle vstávám brzy, ale Tom ne.",
     "I usually get up early, but Tom doesn't."
    ],
    [
     "A",
     "Nikdy nechodím pozdě do kanceláře.",
     "I never come late to my office."
    ],
    [
     "B",
     "Začínám Toma lépe chápat.",
     "I'm starting to understand Tom better."
    ]
   ],
   "qs": [
    {
     "q": "Who started visiting B regularly?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When does B usually get up?",
     "a": [
      "Early"
     ]
    }
   ]
  },
  "text": {
   "title": "Život tady",
   "kind": "Story",
   "paras": [
    [
     "Obvykle vstávám brzy. Nikdy nechodím pozdě do kanceláře. Mám mizerný plat, ale rád poslouchám dobrou hudbu.",
     "I usually get up early. I never come late to my office. I have a miserly salary, but I like listening to good music."
    ],
    [
     "Tom nás začal navštěvovat pravidelně. Začínám francouzštinu lépe chápat.",
     "Tom started to visit us regularly. I'm getting good at understanding French."
    ],
    [
     "Některé kamarády z dětství už nepoznávám. Život tady je drahý, ale teď se cítím silnější.",
     "I can no longer recognize some of my childhood friends. Life is expensive here, but I feel stronger now."
    ]
   ],
   "qs": [
    {
     "q": "When does the narrator usually get up?",
     "a": [
      "Early"
     ]
    },
    {
     "q": "Who started visiting regularly?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "How does the narrator feel now?",
     "a": [
      "Stronger"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kéž by: wishes and hypothetical results",
  "goal": "You can express wishes about the present with kéž by and přeji si, aby, and talk about hypothetical results with bych.",
  "can": [
   "Wish for something different with kéž by and kéž bych + past form.",
   "Say the same wish with přeji si, aby or chtěl bych, aby.",
   "Talk about hypothetical results with bych and about a wish coming true with splnilo se."
  ],
  "words": [
   [
    "kéž",
    "if only",
    "particle"
   ],
   [
    "přání",
    "wish",
    "n"
   ],
   [
    "přeji si",
    "I wish",
    "phrase"
   ],
   [
    "ochladilo",
    "got colder",
    "v"
   ],
   [
    "skončilo",
    "ended, was over",
    "v"
   ],
   [
    "splnilo",
    "came true",
    "v"
   ],
   [
    "ptákem",
    "a bird (after was)",
    "n"
   ],
   [
    "dneska",
    "today",
    "adv"
   ],
   [
    "schopen",
    "able",
    "adj"
   ],
   [
    "věřím",
    "I believe",
    "v"
   ],
   [
    "následovalo",
    "would follow",
    "v"
   ],
   [
    "hněvu",
    "anger",
    "n"
   ],
   [
    "vyhnul",
    "avoided",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wishes and hypothetical results",
   "summary": "Kéž by with the past form wishes for something different: Kéž by to bylo dneska means 'I wish it was today'.",
   "body": [
    "To wish that something were different, Czech puts **kéž by** before the past form of the verb: **Kéž by to bylo dneska.** (I wish it was today.) **By** is the same conditional word you met in **bych**, **kdyby** and **aby**.",
    "When the wish is about yourself, **by** takes the person ending: **Kéž bych byl ptákem.** (I wish I was a bird.) Note that **ptákem** is instrumental after **byl**, just as **pilotem** is in **Mám přítele, který je pilotem.**",
    "The same wish can be said with **přeji si** or **chtěl bych** followed by **aby** and the past form: **Kéž by se ochladilo.** and **Přeji si, aby se ochladilo.** both mean 'I wish it got colder'; **Chtěl bych, aby to už skončilo.** means 'I wish this was over'.",
    "For a hypothetical result, use **bych** with the past form: **Měl bych chodit spát dříve. Věřím, že pak bych byl i schopen dříve vstát.** (I should go to bed earlier. Then, I believe I would be able to get up earlier.) For a past hypothetical, **kdyby** sets the condition: **Tom věděl, co by následovalo, kdyby to neudělal.** (Tom knew what would have happened if he hadn't done it.)",
    "The noun **přání** (wish) pairs with the reflexive verb in **Splnilo se vám vaše přání?** (Did you get your wish?), and with a possessive in **Bylo to Tomovo přání.** (It was Tom's wish.)"
   ],
   "ex": [
    [
     "Kéž by to bylo dneska.",
     "I wish it was today."
    ],
    [
     "Kéž bych byl ptákem.",
     "I wish I was a bird."
    ],
    [
     "Kéž by se ochladilo.",
     "I wish it got colder."
    ],
    [
     "Přeji si, aby se ochladilo.",
     "I wish it got colder."
    ],
    [
     "Chtěl bych, aby to už skončilo.",
     "I wish this was over."
    ],
    [
     "Splnilo se vám vaše přání?",
     "Did you get your wish?"
    ]
   ],
   "drills": [
    [
     "Say in Czech, using kéž: I wish it was today.",
     [
      "Kéž by to bylo dneska."
     ]
    ],
    [
     "Say in Czech, as a man, using kéž: I wish I was a bird.",
     [
      "Kéž bych byl ptákem."
     ]
    ],
    [
     "Say in Czech, using přeji si: I wish it got colder.",
     [
      "Přeji si, aby se ochladilo."
     ]
    ],
    [
     "Say in Czech, using kéž: I wish it got colder.",
     [
      "Kéž by se ochladilo."
     ]
    ],
    [
     "Say in Czech, as a man, using chtěl bych: I wish this was over.",
     [
      "Chtěl bych, aby to už skončilo."
     ]
    ],
    [
     "Ask in Czech, politely: Did you get your wish?",
     [
      "Splnilo se vám vaše přání?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kéž by se ochladilo",
   "lines": [
    [
     "A",
     "Kéž by se ochladilo.",
     "I wish it got colder."
    ],
    [
     "B",
     "Podle předpovědi počasí bude zítra odpoledne pršet.",
     "The weather report says it will rain tomorrow afternoon."
    ],
    [
     "A",
     "Kéž by to bylo dneska. Chtěl bych, aby to už skončilo.",
     "I wish it was today. I wish this was over."
    ],
    [
     "B",
     "Měl bych chodit spát dříve. Věřím, že pak bych byl i schopen dříve vstát.",
     "I should go to bed earlier. Then, I believe I would be able to get up earlier."
    ],
    [
     "A",
     "Rád bych věděl, co mám dělat.",
     "I wonder what I should do."
    ],
    [
     "B",
     "Kéž bych byl ptákem.",
     "I wish I was a bird."
    ]
   ],
   "qs": [
    {
     "q": "What does A wish about the weather?",
     "a": [
      "That it got colder",
      "Colder weather"
     ]
    },
    {
     "q": "When does the forecast say it will rain?",
     "a": [
      "Tomorrow afternoon"
     ]
    }
   ]
  },
  "text": {
   "title": "Přání",
   "kind": "Opinion",
   "paras": [
    [
     "Měl bych chodit spát dříve. Věřím, že pak bych byl i schopen dříve vstát.",
     "I should go to bed earlier. Then, I believe I would be able to get up earlier."
    ],
    [
     "Rád bych věděl, co mám dělat, abych se vyhnul hněvu Toma. Kéž by to bylo jednoduché.",
     "I wonder what I should do to avoid Tom's anger. I wish it was simple."
    ],
    [
     "Tom věděl, co by následovalo, kdyby to neudělal. Chtěl bych, aby to už skončilo.",
     "Tom knew what would have happened if he hadn't done it. I wish this was over."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer think he should do?",
     "a": [
      "Go to bed earlier",
      "Go to sleep earlier"
     ]
    },
    {
     "q": "Whose anger does the writer want to avoid?",
     "a": [
      "Tom's",
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text (70–100 words) about things you wish were different in your life now, and what would happen if they were. Use at least three wishes.",
   "sub": "A good answer uses kéž by or kéž bych with the past form, přeji si or chtěl bych with aby, and bych for a hypothetical result.",
   "use": [
    "kéž",
    "přeji si",
    "schopen"
   ],
   "model": [
    "Bydlím ve velkém městě a pracuji často až do noci. Kéž bych měl víc času! Chodil bych každý den plavat a večer bych dětem četl pohádky. Kéž by byl náš byt větší. Pak by u nás mohla bydlet i babička. Teď v létě je tu navíc strašné horko, a spát se skoro nedá. Přeji si, aby se konečně ochladilo. Něco ale můžu změnit hned. Měl bych chodit spát dříve. Věřím, že pak bych byl i schopen dříve vstát a v klidu se nasnídat s rodinou.",
    "The model varies its wishes between kéž by, kéž bych and přeji si, aby, and follows each changed situation with a hypothetical result (chodil bych, by mohla, bych byl schopen)."
   ]
  }
 }
]);
