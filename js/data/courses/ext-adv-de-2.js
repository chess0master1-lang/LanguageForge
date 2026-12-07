import { advBlock } from './_adv.js';

// German B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DE_2 = advBlock('de', 36, [
 {
  "level": "A1",
  "title": "Loving and wanting: lieben, wollen and mich, dich, ihn, sie",
  "goal": "Say who loves, likes or wants whom with short object pronouns.",
  "can": [
   "Say who loves whom: Er liebt sie.",
   "Use mich, dich, ihn, sie as objects",
   "Say I want them all with ich will sie alle"
  ],
  "words": [
   [
    "liebt",
    "loves",
    "v"
   ],
   [
    "lieben",
    "love (plural)",
    "v"
   ],
   [
    "liebe",
    "I love",
    "v"
   ],
   [
    "will",
    "I want",
    "v"
   ],
   [
    "verstehe",
    "I understand",
    "v"
   ],
   [
    "kenne",
    "I know (a person or thing)",
    "v"
   ],
   [
    "mich",
    "me (object)",
    "pron"
   ],
   [
    "dich",
    "you (friend, object)",
    "pron"
   ],
   [
    "ihn",
    "him (object)",
    "pron"
   ],
   [
    "alle",
    "all",
    "pron"
   ],
   [
    "Namen",
    "names",
    "n"
   ],
   [
    "dafür",
    "for that",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Object pronouns: mich, dich, ihn, sie",
   "summary": "Er liebt sie. means He loves her; Sie lieben mich. means They love me.",
   "body": [
    "In German the verb comes second and the object follows it. In **Er liebt sie.** (He loves her) the doer is er and the person loved is sie.",
    "The same verb with another object word: **Sie lieben mich.** means They love me. The object form for I is **mich**. The object form for you (a friend) is **dich**: **Ich liebe dich dafür.**",
    "For he, the object is **ihn**: **Ich verstehe ihn nicht.** means I don't understand him. The word nicht comes at the end.",
    "To say you want something, use **will**: **Ich will sie alle.** means I want them all. Here sie means they, and alle means all."
   ],
   "ex": [
    [
     "Er liebt sie.",
     "He loves her."
    ],
    [
     "Sie lieben mich.",
     "They love me."
    ],
    [
     "Ich liebe dich dafür.",
     "I love you for that."
    ],
    [
     "Ich verstehe ihn nicht.",
     "I don't understand him."
    ],
    [
     "Ich will sie alle.",
     "I want them all."
    ],
    [
     "Ich kenne ihre Namen nicht.",
     "I don't know their names."
    ]
   ],
   "drills": [
    [
     "Say in German: He loves her.",
     [
      "Er liebt sie."
     ]
    ],
    [
     "Say in German: They love me.",
     [
      "Sie lieben mich."
     ]
    ],
    [
     "Say in German: I love you for that.",
     [
      "Ich liebe dich dafür."
     ]
    ],
    [
     "Say in German: I don't understand him.",
     [
      "Ich verstehe ihn nicht."
     ]
    ],
    [
     "Say in German: I want them all.",
     [
      "Ich will sie alle."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who loves whom",
   "lines": [
    [
     "A",
     "Sie lieben mich.",
     "They love me."
    ],
    [
     "B",
     "Er liebt sie.",
     "He loves her."
    ],
    [
     "A",
     "Ich verstehe ihn nicht.",
     "I don't understand him."
    ],
    [
     "B",
     "Ich kenne ihre Namen nicht.",
     "I don't know their names."
    ],
    [
     "A",
     "Ich liebe dich dafür.",
     "I love you for that."
    ],
    [
     "B",
     "Ich will sie alle.",
     "I want them all."
    ]
   ],
   "qs": [
    {
     "q": "Who loves A?",
     "a": [
      "They",
      "They do"
     ]
    },
    {
     "q": "Whose names does B not know?",
     "a": [
      "Their names",
      "Theirs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about who loves, wants or understands whom. Use an object pronoun in each.",
   "sub": "A good answer uses mich, dich, ihn or sie as the object and puts the verb second.",
   "use": [
    "liebt",
    "lieben",
    "will"
   ],
   "model": [
    "Meine Eltern lieben mich. Ich liebe sie auch. Tom liebt dich. Er will dich heiraten. Aber du liebst ihn nicht. Ich verstehe dich.",
    "The model puts the verb second (aber does not count as a place) and uses mich, dich, ihn and sie as objects."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite: dir, dich and Ihnen",
  "goal": "Choose dir or Ihnen as the object for a friend or a stranger.",
  "can": [
   "Offer help to a friend with Darf ich dir helfen?",
   "Say I can't tell you to a stranger with Ihnen",
   "Choose dich or dir for a friend, Ihnen for a stranger"
  ],
  "words": [
   [
    "dir",
    "to you (friend)",
    "pron"
   ],
   [
    "Ihnen",
    "to you (polite)",
    "pron"
   ],
   [
    "helfen",
    "to help",
    "v"
   ],
   [
    "geben",
    "to give",
    "v"
   ],
   [
    "sprechen",
    "to speak",
    "v"
   ],
   [
    "kurz",
    "briefly",
    "adj"
   ],
   [
    "alles",
    "everything",
    "pron"
   ],
   [
    "hier",
    "here",
    "adv"
   ],
   [
    "außer",
    "except",
    "prep"
   ],
   [
    "gerne",
    "gladly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "dir or Ihnen after the verb",
   "summary": "Darf ich dir helfen? is for a friend; Ich kann Ihnen nicht alles erzählen. is for a stranger.",
   "body": [
    "When you give, tell or help someone, the person is the indirect object. For a friend use **dir**: **Darf ich dir helfen?** (May I help you?) and **Ich gebe dir alles außer dem hier.**",
    "For a stranger use **Ihnen**, with a capital letter: **Ich kann es Ihnen nicht geben.** (I can't give it to you) and **Ich kann Ihnen nicht alles erzählen.**",
    "With some verbs the object is **dich** (a friend) and not dir: **Ich liebe dich dafür.** Do not assume a verb takes dir: learn each example.",
    "With a friend you may add a preposition: **Darf ich kurz mit dir sprechen?** means May I have a word with you? The pronoun after mit is dir."
   ],
   "ex": [
    [
     "Darf ich dir helfen?",
     "May I help you?"
    ],
    [
     "Ich kann es Ihnen nicht geben.",
     "I can't give it to you."
    ],
    [
     "Ich kann Ihnen nicht alles erzählen.",
     "I can't tell you everything."
    ],
    [
     "Ich gebe dir alles außer dem hier.",
     "I'll give you anything but this."
    ],
    [
     "Darf ich kurz mit dir sprechen?",
     "May I have a word with you?"
    ],
    [
     "Ich liebe dich dafür.",
     "I love you for that."
    ]
   ],
   "drills": [
    [
     "To a friend (du), say in German: May I help you?",
     [
      "Darf ich dir helfen?"
     ]
    ],
    [
     "To a stranger (Sie), say in German: I can't give it to you.",
     [
      "Ich kann es Ihnen nicht geben."
     ]
    ],
    [
     "To a stranger (Sie), say in German: I can't tell you everything.",
     [
      "Ich kann Ihnen nicht alles erzählen."
     ]
    ],
    [
     "To a friend (du), say in German: I'll give you anything but this.",
     [
      "Ich gebe dir alles außer dem hier."
     ]
    ],
    [
     "To a friend (du), say in German: May I have a word with you?",
     [
      "Darf ich kurz mit dir sprechen?"
     ]
    ],
    [
     "To a friend (du), say in German: I love you for that.",
     [
      "Ich liebe dich dafür."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A stranger at the door",
   "lines": [
    [
     "A",
     "Fragen Sie später noch mal.",
     "Ask again later."
    ],
    [
     "B",
     "Ich kann es Ihnen nicht geben.",
     "I can't give it to you."
    ],
    [
     "A",
     "Lassen Sie das mich machen.",
     "Let me do this."
    ],
    [
     "B",
     "Ich kann Ihnen nicht alles erzählen.",
     "I can't tell you everything."
    ],
    [
     "A",
     "Sie dürfen gerne Fragen stellen.",
     "Please feel free to ask questions."
    ],
    [
     "B",
     "Bitte erzählen Sie weiter!",
     "Please go on with your story."
    ]
   ],
   "qs": [
    {
     "q": "What can B not give?",
     "a": [
      "It",
      "The thing",
      "Something"
     ]
    },
    {
     "q": "What does A invite B to do at the end?",
     "a": [
      "Ask questions",
      "To ask questions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You talk to someone you do not know. Write 6–8 sentences. Use Sie or Ihnen each time.",
   "sub": "A good answer uses Ihnen and Sie-forms, and no du or dir.",
   "use": [
    "Ihnen",
    "geben",
    "alles"
   ],
   "model": [
    "Guten Tag, kann ich Ihnen helfen? Suchen Sie den Bahnhof? Gehen Sie hier geradeaus und dann nach links. Ich kann Ihnen auch meinen Stadtplan geben. Leider kann ich Ihnen nicht alles erklären, denn mein Bus kommt gleich. Fragen Sie bitte die Frau dort, sie hilft Ihnen gern. Ich wünsche Ihnen einen schönen Tag!",
    "Every sentence addresses a stranger with Sie or Ihnen: Ihnen after helfen, geben, erklären and wünschen, Sie after the verb in questions and requests."
   ]
  },
  "situations": [
   {
    "prompt": "A stranger asks you for something you cannot hand over. Tell them you can't give it to them.",
    "criteria": [
     "Uses the polite pronoun Ihnen",
     "Does not use dir"
    ],
    "model": [
     "Ich kann es Ihnen nicht geben.",
     "I can't give it to you."
    ],
    "evidence": [
     "Ich kann es Ihnen nicht geben.",
     "I can't give it to you."
    ]
   },
   {
    "prompt": "A friend looks stuck. Offer help to your friend.",
    "criteria": [
     "Uses the informal pronoun dir",
     "Does not use Ihnen"
    ],
    "model": [
     "Darf ich dir helfen?",
     "May I help you?"
    ],
    "evidence": [
     "Darf ich dir helfen?",
     "May I help you?"
    ]
   },
   {
    "prompt": "A stranger wants the whole story. Say you cannot tell them everything.",
    "criteria": [
     "Uses the polite pronoun Ihnen",
     "Says alles in the sentence"
    ],
    "model": [
     "Ich kann Ihnen nicht alles erzählen.",
     "I can't tell you everything."
    ],
    "evidence": [
     "Ich kann Ihnen nicht alles erzählen.",
     "I can't tell you everything."
    ]
   },
   {
    "prompt": "You want a short private word with a friend. Ask for it.",
    "criteria": [
     "Uses mit dir",
     "Does not use Ihnen"
    ],
    "model": [
     "Darf ich kurz mit dir sprechen?",
     "May I have a word with you?"
    ],
    "evidence": [
     "Darf ich kurz mit dir sprechen?",
     "May I have a word with you?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal: können Sie, dürfen Sie, du kannst",
  "goal": "Use the right verb ending for du and for Sie when you permit, ask or advise.",
  "can": [
   "Ask a stranger with Können Sie… ?",
   "Permit a stranger with Sie dürfen…",
   "Advise a friend with du kannst, du solltest"
  ],
  "words": [
   [
    "kannst",
    "can (du form)",
    "v"
   ],
   [
    "solltest",
    "should (du form)",
    "v"
   ],
   [
    "scheinst",
    "you seem (du form)",
    "v"
   ],
   [
    "beweisen",
    "to prove",
    "v"
   ],
   [
    "zählen",
    "to count",
    "v"
   ],
   [
    "Fragen",
    "questions",
    "n"
   ],
   [
    "mögen",
    "to like",
    "v"
   ],
   [
    "Arbeitsplatz",
    "job, workplace",
    "n"
   ]
  ],
  "grammar": {
   "title": "du forms and Sie forms of the modal verbs",
   "summary": "Sie dürfen gerne Fragen stellen. is polite; Du kannst auf sie zählen. is informal.",
   "body": [
    "With Sie, the verb keeps the plain plural form: **Sie dürfen gerne Fragen stellen.** (Please feel free to ask questions) and in a question the verb comes first: **Können Sie das beweisen?**",
    "With du, the verb ends in -st: **Du kannst auf sie zählen.** (You can count on her), **Du solltest in Erwägung ziehen, dir einen neuen Arbeitsplatz zu suchen.** and **Du scheinst das nicht sehr zu mögen.**",
    "So the verb ending shows the register: **kannst** and **solltest** are du forms, **können** and **dürfen** are Sie forms in these sentences.",
    "Do not mix the two. If you started a conversation with Sie, keep Sie and the plain ending; with du, keep the -st ending."
   ],
   "ex": [
    [
     "Sie dürfen gerne Fragen stellen.",
     "Please feel free to ask questions."
    ],
    [
     "Können Sie das beweisen?",
     "Can you prove it?"
    ],
    [
     "Du kannst auf sie zählen.",
     "You can count on her."
    ],
    [
     "Du solltest in Erwägung ziehen, dir einen neuen Arbeitsplatz zu suchen.",
     "You should consider looking for another job."
    ],
    [
     "Du scheinst das nicht sehr zu mögen.",
     "You don't seem to like this very much."
    ]
   ],
   "drills": [
    [
     "To a stranger (Sie), say in German: Please feel free to ask questions.",
     [
      "Sie dürfen gerne Fragen stellen."
     ]
    ],
    [
     "To a stranger (Sie), say in German: Can you prove it?",
     [
      "Können Sie das beweisen?"
     ]
    ],
    [
     "To a friend (du), say in German: You can count on her.",
     [
      "Du kannst auf sie zählen."
     ]
    ],
    [
     "To a friend (du), say in German: You should consider looking for another job.",
     [
      "Du solltest in Erwägung ziehen, dir einen neuen Arbeitsplatz zu suchen."
     ]
    ],
    [
     "To a friend (du), say in German: You don't seem to like this very much.",
     [
      "Du scheinst das nicht sehr zu mögen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the office",
   "lines": [
    [
     "A",
     "Sie dürfen gerne Fragen stellen.",
     "Please feel free to ask questions."
    ],
    [
     "B",
     "Können Sie das beweisen?",
     "Can you prove it?"
    ],
    [
     "A",
     "Das kann nicht Ihr Ernst sein!",
     "You're kidding!"
    ],
    [
     "B",
     "Bitte erzählen Sie weiter!",
     "Please go on with your story."
    ],
    [
     "A",
     "Fragen Sie später noch mal.",
     "Ask again later."
    ],
    [
     "B",
     "Lassen Sie das mich machen.",
     "Let me do this."
    ]
   ],
   "qs": [
    {
     "q": "What may B do?",
     "a": [
      "Ask questions",
      "Feel free to ask questions"
     ]
    },
    {
     "q": "What does B ask A to do with the story?",
     "a": [
      "Go on",
      "Continue",
      "Go on with the story"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of advice to a friend (80–150 words). Use du and the -st verb forms throughout.",
   "sub": "A good answer uses du-forms such as kannst, machst, and no Sie.",
   "use": [
    "kannst",
    "zählen"
   ],
   "model": [
    "Hallo Anna, du machst dir zu viele Sorgen. Du hast für die Prüfung viel gelernt, und du kannst mehr, als du denkst. Geh heute früh ins Bett, dann bist du morgen nicht müde. Wenn du etwas nicht verstehst, kannst du mich jederzeit anrufen. Du kannst auch auf Maria zählen, sie hilft dir bestimmt gern. Trink morgen früh einen Kaffee und iss etwas, bevor du gehst. Und vergiss nicht, dass du am Samstag frei hast: Dann kannst du mit uns feiern!",
    "The message addresses a friend with du, -st forms (machst, kannst, verstehst) and dir, and uses the short du imperatives geh and vergiss."
   ]
  },
  "situations": [
   {
    "prompt": "You are the host and tell a stranger that questions are welcome. Use the polite form.",
    "criteria": [
     "Uses Sie with the plain verb form dürfen",
     "Includes gerne"
    ],
    "model": [
     "Sie dürfen gerne Fragen stellen.",
     "Please feel free to ask questions."
    ],
    "evidence": [
     "Sie dürfen gerne Fragen stellen.",
     "Please feel free to ask questions."
    ]
   },
   {
    "prompt": "You doubt a claim from someone you do not know. Ask whether they can prove it.",
    "criteria": [
     "Starts with the verb können",
     "Uses Sie after the verb"
    ],
    "model": [
     "Können Sie das beweisen?",
     "Can you prove it?"
    ],
    "evidence": [
     "Können Sie das beweisen?",
     "Can you prove it?"
    ]
   },
   {
    "prompt": "Tell a close friend that they can count on someone.",
    "criteria": [
     "Uses du with kannst",
     "Does not use Sie"
    ],
    "model": [
     "Du kannst auf sie zählen.",
     "You can count on her."
    ],
    "evidence": [
     "Du kannst auf sie zählen.",
     "You can count on her."
    ]
   },
   {
    "prompt": "Tell a close friend that they do not seem to like something very much.",
    "criteria": [
     "Uses du with the -st form scheinst",
     "Does not use Sie"
    ],
    "model": [
     "Du scheinst das nicht sehr zu mögen.",
     "You don't seem to like this very much."
    ],
    "evidence": [
     "Du scheinst das nicht sehr zu mögen.",
     "You don't seem to like this very much."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Informal and polite reflexives: dich, dir, sich, euch",
  "goal": "Choose the reflexive pronoun that goes with du, Sie or ihr.",
  "can": [
   "Use dich and dir with du",
   "Use sich with Sie",
   "Use euch with ihr"
  ],
  "words": [
   [
    "sich",
    "yourself (Sie)",
    "pron"
   ],
   [
    "euch",
    "yourselves (ihr)",
    "pron"
   ],
   [
    "interessierst",
    "you are interested (du)",
    "v"
   ],
   [
    "Politik",
    "politics",
    "n"
   ],
   [
    "anschließen",
    "to join",
    "v"
   ],
   [
    "entschuldigen",
    "to apologize",
    "v"
   ],
   [
    "einfach",
    "simply",
    "adv"
   ],
   [
    "Sorgen",
    "worries",
    "n"
   ],
   [
    "gefürchtet",
    "feared",
    "v"
   ],
   [
    "Team",
    "team",
    "n"
   ]
  ],
  "grammar": {
   "title": "The reflexive pronoun follows the person",
   "summary": "Interessierst du dich für Politik? uses dich; Entschuldigen Sie sich einfach! uses sich.",
   "body": [
    "A reflexive verb needs a pronoun that matches the subject. With du the pronoun is **dich**: **Interessierst du dich für Politik?** and **Möchtest du dich unserem Team anschließen?**",
    "With the polite Sie the pronoun is **sich**: **Entschuldigen Sie sich einfach!** (Just apologize). Sie takes the plain verb form and sich.",
    "Some reflexives use the dative **dir** with du: **Du machst dir Sorgen.** means You're worried.",
    "For several friends the pronoun is **euch**: **Habt ihr euch gefürchtet?** means Were you scared? So the pronoun repeats the person of the subject."
   ],
   "ex": [
    [
     "Interessierst du dich für Politik?",
     "Are you concerned with politics?"
    ],
    [
     "Möchtest du dich unserem Team anschließen?",
     "Would you like to join our team?"
    ],
    [
     "Entschuldigen Sie sich einfach!",
     "Just apologize."
    ],
    [
     "Du machst dir Sorgen.",
     "You're worried."
    ],
    [
     "Habt ihr euch gefürchtet?",
     "Were you scared?"
    ]
   ],
   "drills": [
    [
     "To a friend (du), say in German: Are you concerned with politics?",
     [
      "Interessierst du dich für Politik?"
     ]
    ],
    [
     "To a friend (du), say in German: Would you like to join our team?",
     [
      "Möchtest du dich unserem Team anschließen?"
     ]
    ],
    [
     "To a stranger (Sie), say in German: Just apologize.",
     [
      "Entschuldigen Sie sich einfach!"
     ]
    ],
    [
     "To a friend (du), say in German: You're worried.",
     [
      "Du machst dir Sorgen."
     ]
    ],
    [
     "To two friends (ihr), say in German: Were you scared?",
     [
      "Habt ihr euch gefürchtet?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Politics and the team",
   "lines": [
    [
     "A",
     "Interessierst du dich für Politik?",
     "Are you concerned with politics?"
    ],
    [
     "B",
     "Du machst dir Sorgen.",
     "You're worried."
    ],
    [
     "A",
     "Möchtest du dich unserem Team anschließen?",
     "Would you like to join our team?"
    ],
    [
     "B",
     "Habt ihr euch gefürchtet?",
     "Were you scared?"
    ],
    [
     "A",
     "Entschuldigen Sie sich einfach!",
     "Just apologize."
    ],
    [
     "B",
     "Vergessen Sie nicht, die Pflanzen zu gießen!",
     "Don't forget to water the plants!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "If B is interested in politics",
      "Whether B is concerned with politics"
     ]
    },
    {
     "q": "Which team question does A ask?",
     "a": [
      "Whether B would like to join the team",
      "Would you like to join our team"
     ]
    }
   ]
  },
  "text": {
   "title": "Three pronouns, three people",
   "kind": "Article",
   "paras": [
    [
     "Interessierst du dich für Politik? Du machst dir Sorgen.",
     "Are you concerned with politics? You're worried."
    ],
    [
     "Möchtest du dich unserem Team anschließen? Habt ihr euch gefürchtet?",
     "Would you like to join our team? Were you scared?"
    ],
    [
     "Entschuldigen Sie sich einfach! Vergessen Sie nicht, die Pflanzen zu gießen!",
     "Just apologize. Don't forget to water the plants!"
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does the third paragraph use for the polite you?",
     "a": [
      "Sie"
     ]
    },
    {
     "q": "Which reflexive pronoun goes with ihr?",
     "a": [
      "Euch"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are with a close friend. Ask whether they are interested in politics.",
    "criteria": [
     "Uses du with the reflexive pronoun dich",
     "Does not use sich"
    ],
    "model": [
     "Interessierst du dich für Politik?",
     "Are you concerned with politics?"
    ],
    "evidence": [
     "Interessierst du dich für Politik?",
     "Are you concerned with politics?"
    ]
   },
   {
    "prompt": "You tell a stranger to apologize. Use the polite form.",
    "criteria": [
     "Uses Sie after the verb",
     "Uses the reflexive pronoun sich"
    ],
    "model": [
     "Entschuldigen Sie sich einfach!",
     "Just apologize."
    ],
    "evidence": [
     "Entschuldigen Sie sich einfach!",
     "Just apologize."
    ]
   },
   {
    "prompt": "You invite a friend to join your team.",
    "criteria": [
     "Uses du with dich",
     "Mentions the team (Team)"
    ],
    "model": [
     "Möchtest du dich unserem Team anschließen?",
     "Would you like to join our team?"
    ],
    "evidence": [
     "Möchtest du dich unserem Team anschließen?",
     "Would you like to join our team?"
    ]
   }
  ]
 }
]);
