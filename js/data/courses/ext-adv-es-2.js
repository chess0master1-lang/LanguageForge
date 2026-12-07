import { advBlock } from './_adv.js';

// Spanish B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ES_2 = advBlock('es', 41, [
 {
  "level": "A1",
  "title": "Wanting and needing: quiero, necesito, tengo ganas de",
  "goal": "Say what you want, need or feel like doing with short attested patterns.",
  "can": [
   "Say what you want with quiero and what you need with lo necesito",
   "Say you feel like doing something with tengo ganas de + infinitive",
   "Refuse something with no quiero … nada"
  ],
  "words": [
   [
    "necesito",
    "I need",
    "v"
   ],
   [
    "quería",
    "I wanted",
    "v"
   ],
   [
    "ganas",
    "wish, feeling like doing something (tener ganas de)",
    "n"
   ],
   [
    "adoro",
    "I love, I adore",
    "v"
   ],
   [
    "uno",
    "one (pronoun)",
    "pron"
   ],
   [
    "algo",
    "something",
    "pron"
   ],
   [
    "nada",
    "nothing, not anything",
    "pron"
   ],
   [
    "comprar",
    "to buy",
    "v"
   ],
   [
    "viaje",
    "trip",
    "n"
   ],
   [
    "cosas",
    "things",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wanting and needing",
   "summary": "Use quiero or necesito plus a thing or an infinitive: Quiero uno. means I want one.",
   "body": [
    "To say what you want, use **quiero** (I want): **Quiero uno.** means I want one. The same verb is used with a person it can mean love: **Te quiero.** means I love you.",
    "To say what you need, put the small word **lo** before **necesito**: **Lo necesito.** means I need it. The object word comes before the verb.",
    "To say you feel like doing something, use **tengo ganas de** and an infinitive: **Tengo ganas de ir de viaje.** means I feel like going on a trip.",
    "To refuse, put **no** before the verb and keep **nada** after it: **No quiero comprar nada de eso.** means I don't want to buy anything like that. For the past, **quería** gives I wanted: **Quería decir gracias.**"
   ],
   "ex": [
    [
     "Quiero uno.",
     "I want one."
    ],
    [
     "Lo necesito.",
     "I need it."
    ],
    [
     "Tengo ganas de ir de viaje.",
     "I feel like going on a trip."
    ],
    [
     "No quiero comprar nada de eso.",
     "I don't want to buy anything like that."
    ],
    [
     "Quería decir gracias.",
     "I wanted to say thanks."
    ],
    [
     "Te quiero.",
     "I love you."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: I need it.",
     [
      "Lo necesito."
     ]
    ],
    [
     "Say in Spanish: I want one.",
     [
      "Quiero uno.",
      "Yo quiero uno."
     ]
    ],
    [
     "Say in Spanish: I feel like going on a trip.",
     [
      "Tengo ganas de ir de viaje."
     ]
    ],
    [
     "Say in Spanish: I wanted to say thanks.",
     [
      "Quería decir gracias."
     ]
    ],
    [
     "Say in Spanish: I don't want to buy anything like that.",
     [
      "No quiero comprar nada de eso."
     ]
    ],
    [
     "Say in Spanish: I love it!",
     [
      "¡Lo adoro!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Plans for today",
   "lines": [
    [
     "A",
     "¿Qué quieres que haga?",
     "What is it that you want me to do?"
    ],
    [
     "B",
     "Hoy tengo muchas cosas que hacer.",
     "I have a lot of things to do today."
    ],
    [
     "A",
     "Hoy no tienes que trabajar.",
     "You don't have to work today."
    ],
    [
     "B",
     "Tengo ganas de ir de viaje.",
     "I feel like going on a trip."
    ],
    [
     "A",
     "Quería decir gracias.",
     "I wanted to say thanks."
    ],
    [
     "B",
     "Ahora me acuerdo.",
     "Now I remember."
    ]
   ],
   "qs": [
    {
     "q": "What does B have a lot of today?",
     "a": [
      "Things to do",
      "Many things to do"
     ]
    },
    {
     "q": "What does B feel like doing?",
     "a": [
      "Going on a trip",
      "Taking a trip"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 short sentences about your day: what you have to do, what you feel like doing, and one thing you do not want. Use only the patterns of this unit.",
   "sub": "A good answer uses tengo ganas de + infinitive, one object word with a verb, and no quiero + nada.",
   "use": [
    "necesito",
    "ganas",
    "nada"
   ],
   "model": [
    "Hoy tengo muchas cosas que hacer. Tengo que comprar un libro. Lo necesito para la clase. Tengo ganas de ver a mis amigos. También tengo ganas de dormir. No quiero comer nada.",
    "The model uses tengo que, tengo ganas de + infinitive, lo necesito and no quiero … nada."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite or informal: usted and tú commands",
  "goal": "Choose the usted or the tú command form for a stranger or a friend.",
  "can": [
   "Give a command to a stranger with the usted form, e.g. espere, diga",
   "Give a command to a friend with the tú form, e.g. abre, ven",
   "Keep the pronoun on the verb: cállate, póngase, cuéntanos"
  ],
  "words": [
   [
    "espere",
    "wait (to usted)",
    "v"
   ],
   [
    "diga",
    "say (to usted)",
    "v"
   ],
   [
    "póngase",
    "put on (to usted)",
    "v"
   ],
   [
    "cuéntenos",
    "tell us (to usted)",
    "v"
   ],
   [
    "cuéntanos",
    "tell us (to tú)",
    "v"
   ],
   [
    "cállate",
    "be quiet (to tú)",
    "v"
   ],
   [
    "abre",
    "open (to tú)",
    "v"
   ],
   [
    "ven",
    "come (to tú)",
    "v"
   ],
   [
    "bata",
    "robe",
    "n"
   ],
   [
    "boca",
    "mouth",
    "n"
   ],
   [
    "lunes",
    "Monday",
    "n"
   ]
  ],
  "grammar": {
   "title": "Commands to a stranger and to a friend",
   "summary": "Por favor, espere. is for a stranger (usted); Cállate, por favor. is for a friend (tú).",
   "body": [
    "Spanish has two command forms for one person. The tú form is for a friend, the usted form for a stranger. Compare **Por favor, abre la boca.** (to a friend) with **Por favor, diga que sí.** (to a stranger).",
    "The endings differ: **espere** (from esperar) and **diga** (from decir) are usted commands. Friends hear **ven** and **abre**. See **Por favor, ven el lunes.** and **Por favor, espere.**",
    "Words like me, te, se, nos stay on the end of the command: **Cállate, por favor.** (tú), **Póngase una bata.** (usted), **Cuéntanos más.** (tú) and **Cuéntenos más.** (usted). The only change is the verb ending (cuéntanos / cuéntenos).",
    "For several people you can say **Cuéntennos más.** with an extra n. The situation tells you which form is right: friend, tú; stranger, usted."
   ],
   "ex": [
    [
     "Por favor, abre la boca.",
     "Please speak up."
    ],
    [
     "Por favor, diga que sí.",
     "Please say yes."
    ],
    [
     "Cuéntanos más.",
     "Tell us more."
    ],
    [
     "Cuéntenos más.",
     "Tell us more."
    ],
    [
     "Por favor, espere.",
     "Please hold on."
    ],
    [
     "Cállate, por favor.",
     "Please shut up."
    ]
   ],
   "drills": [
    [
     "To a stranger (usted), say in Spanish: Please hold on.",
     [
      "Por favor, espere."
     ]
    ],
    [
     "To a friend (tú), say in Spanish: Please be quiet.",
     [
      "Cállate, por favor.",
      "Por favor, cállate."
     ]
    ],
    [
     "To a friend (tú), say in Spanish: Tell us more.",
     [
      "Cuéntanos más."
     ]
    ],
    [
     "To a stranger (usted), say in Spanish: Tell us more.",
     [
      "Cuéntenos más."
     ]
    ],
    [
     "To a friend (tú), say in Spanish: Please come on Monday.",
     [
      "Por favor, ven el lunes."
     ]
    ],
    [
     "To a stranger (usted), say in Spanish: Put on a robe.",
     [
      "Póngase una bata."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Between friends",
   "lines": [
    [
     "A",
     "Cuéntanos más.",
     "Tell us more."
    ],
    [
     "B",
     "Un poco más.",
     "A little more."
    ],
    [
     "A",
     "Por favor, ven el lunes.",
     "Please come on Monday."
    ],
    [
     "B",
     "Tengo trabajo el miércoles.",
     "I have work on Wednesday."
    ],
    [
     "A",
     "Ven si puedes.",
     "Come if you can."
    ],
    [
     "B",
     "Sí, puedo.",
     "Yes, I can."
    ]
   ],
   "qs": [
    {
     "q": "What day does A ask B to come?",
     "a": [
      "Monday"
     ]
    },
    {
     "q": "When does B have work?",
     "a": [
      "Wednesday",
      "On Wednesday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You work at a clinic. Write 6 to 8 short polite instructions to a patient you do not know. Use the usted form each time.",
   "sub": "A good answer uses only usted commands: espere, póngase, diga, cuéntenos.",
   "use": [
    "espere",
    "póngase",
    "cuéntenos"
   ],
   "model": [
    "Buenos días, pase y siéntese, por favor. Diga su nombre. Espere aquí un momento. Ahora póngase esta bata. Abra la boca, por favor. Cuéntenos más sobre el dolor. Tome esta medicina por la noche. Llame a la clínica si tiene fiebre.",
    "Every instruction uses the usted command form for a stranger; the pronoun is attached in siéntese, póngase and cuéntenos."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a reception desk. A stranger arrives and you must ask them politely to wait.",
    "criteria": [
     "Uses the usted command form espere",
     "Includes por favor"
    ],
    "model": [
     "Por favor, espere.",
     "Please hold on."
    ],
    "evidence": [
     "Por favor, espere.",
     "Please hold on."
    ]
   },
   {
    "prompt": "You are with a close friend who has just started a story. Ask the group to hear more of it.",
    "criteria": [
     "Uses the tú command form cuéntanos",
     "Does not use the usted form cuéntenos"
    ],
    "model": [
     "Cuéntanos más.",
     "Tell us more."
    ],
    "evidence": [
     "Cuéntanos más.",
     "Tell us more."
    ]
   },
   {
    "prompt": "You invite a close friend to visit on Monday. Say please and ask them to come.",
    "criteria": [
     "Uses the tú command ven",
     "Includes por favor"
    ],
    "model": [
     "Por favor, ven el lunes.",
     "Please come on Monday."
    ],
    "evidence": [
     "Por favor, ven el lunes.",
     "Please come on Monday."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal and informal: usted and tú in questions",
  "goal": "Ask and answer with the usted or tú forms and the right verb ending.",
  "can": [
   "Ask a stranger with usted and a third-person verb: ¿Cree usted…?",
   "Ask a friend with tú and a second-person verb: ¿Crees que…?",
   "Keep the pronoun with the right verb ending"
  ],
  "words": [
   [
    "usted",
    "you (polite, one person)",
    "pron"
   ],
   [
    "tú",
    "you (informal, one person)",
    "pron"
   ],
   [
    "cree",
    "believes (usted)",
    "v"
   ],
   [
    "crees",
    "believe (tú)",
    "v"
   ],
   [
    "come",
    "eats (usted)",
    "v"
   ],
   [
    "sabes",
    "you know (tú)",
    "v"
   ],
   [
    "acuerdas",
    "you remember (tú)",
    "v"
   ],
   [
    "consciente",
    "aware",
    "adj"
   ],
   [
    "duda",
    "doubt",
    "n"
   ],
   [
    "significa",
    "means",
    "v"
   ],
   [
    "tienes",
    "you have (tú)",
    "v"
   ],
   [
    "Dios",
    "God",
    "n"
   ]
  ],
  "grammar": {
   "title": "Usted and tú with their verb endings",
   "summary": "¿Cree usted en Dios? uses usted; ¿Crees que significa algo? uses tú.",
   "body": [
    "The pronoun and the verb ending go together. For a stranger the verb is third person: **¿Cree usted en Dios?** and **Usted come.** For a friend it is second person: **¿Crees que significa algo?**",
    "Compare **cree** (usted) with **crees** (tú). The pronoun can be repeated for emphasis with tú: **Tú lo sabes.**",
    "The informal pronoun also appears inside a longer sentence: **Veo que tú te acuerdas de mí.** and **¿Eras tú consciente de eso?** In both, tú is paired with a second-person verb.",
    "Choose by the person you speak to. The question **¿Tienes alguna duda?** is addressed to a friend, as the ending of tienes shows."
   ],
   "ex": [
    [
     "¿Cree usted en Dios?",
     "Do you believe in God?"
    ],
    [
     "¿Crees que significa algo?",
     "Do you think it means something?"
    ],
    [
     "Usted come.",
     "You eat."
    ],
    [
     "Tú lo sabes.",
     "You know that."
    ],
    [
     "Veo que tú te acuerdas de mí.",
     "I see you remember me."
    ],
    [
     "¿Eras tú consciente de eso?",
     "Were you aware of that?"
    ]
   ],
   "drills": [
    [
     "To a stranger (usted), say in Spanish: Do you believe in God?",
     [
      "¿Cree usted en Dios?"
     ]
    ],
    [
     "To a friend (tú), say in Spanish: Do you think it means something?",
     [
      "¿Crees que significa algo?"
     ]
    ],
    [
     "To a friend (tú), say in Spanish: You know that.",
     [
      "Tú lo sabes."
     ]
    ],
    [
     "To a stranger (usted), say in Spanish: You eat.",
     [
      "Usted come."
     ]
    ],
    [
     "To a friend (tú), say in Spanish: Were you aware of that?",
     [
      "¿Eras tú consciente de eso?"
     ]
    ],
    [
     "To a friend (tú), say in Spanish: I see you remember me.",
     [
      "Veo que tú te acuerdas de mí."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two friends talk",
   "lines": [
    [
     "A",
     "¿Tienes alguna duda?",
     "Do you have any doubts?"
    ],
    [
     "B",
     "¿Crees que significa algo?",
     "Do you think it means something?"
    ],
    [
     "A",
     "Tú lo sabes.",
     "You know that."
    ],
    [
     "B",
     "¿Eras tú consciente de eso?",
     "Were you aware of that?"
    ],
    [
     "A",
     "Veo que tú te acuerdas de mí.",
     "I see you remember me."
    ],
    [
     "B",
     "Ahora me acuerdo.",
     "Now I remember."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "If B has any doubts",
      "Whether B has doubts"
     ]
    },
    {
     "q": "What does B finally say?",
     "a": [
      "Now I remember"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message (80–150 words) inviting a friend to something. Use the informal tú and second-person verbs throughout.",
   "sub": "A good answer uses tú or a second-person verb such as tienes and crees, and no usted.",
   "use": [
    "tienes",
    "crees",
    "sabes"
   ],
   "model": [
    "¡Hola, Luis! ¿Cómo estás? Ya sabes que el sábado es mi cumpleaños, y quiero que vengas a cenar a mi casa. ¿Tienes tiempo? ¿Crees que puedes llegar a las ocho? Si quieres, trae a tu hermana. ¿Te acuerdas de la pizza del restaurante italiano? Pues vas a probar una todavía mejor. Tú no tienes que traer nada. Después de cenar podemos ver una película o salir a bailar, lo que tú prefieras. Hace mucho que no te veo. Si tienes alguna duda, llámame.",
    "Every sentence addresses a friend with tú or a second-person verb (sabes, vengas, tienes, crees, te acuerdas) or a tú command (trae, llámame)."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger and want to ask whether they believe in God. Address them with the polite pronoun.",
    "criteria": [
     "Uses usted",
     "Uses the third-person verb cree"
    ],
    "model": [
     "¿Cree usted en Dios?",
     "Do you believe in God?"
    ],
    "evidence": [
     "¿Cree usted en Dios?",
     "Do you believe in God?"
    ]
   },
   {
    "prompt": "You are talking to your best friend. Ask whether they think it means something.",
    "criteria": [
     "Uses the tú verb form crees",
     "Does not use usted"
    ],
    "model": [
     "¿Crees que significa algo?",
     "Do you think it means something?"
    ],
    "evidence": [
     "¿Crees que significa algo?",
     "Do you think it means something?"
    ]
   },
   {
    "prompt": "Your friend smiles at you. Say you see that they remember you, using the informal pronoun.",
    "criteria": [
     "Uses the informal pronoun tú in the sentence",
     "Uses the second-person verb form te acuerdas"
    ],
    "model": [
     "Veo que tú te acuerdas de mí.",
     "I see you remember me."
    ],
    "evidence": [
     "Veo que tú te acuerdas de mí.",
     "I see you remember me."
    ]
   }
  ]
 }
]);
