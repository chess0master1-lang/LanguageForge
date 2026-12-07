import { advBlock } from './_adv.js';

// Spanish B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ES = advBlock('es', 36, [
 {
  "level": "B2",
  "title": "Debo de estar soñando: deduction and speculation",
  "goal": "Draw conclusions from what you see and speculate about what is going on, choosing between a firm deduction (debe de, tiene que ser) and a cautious guess (puede que, a lo mejor).",
  "can": [
   "Deduce with deber (de) + infinitive: Debo de estar soñando, Ella debe estar enojada",
   "State a firm conclusion with tener que ser and reject one with no puede ser: Esto tiene que ser mentira",
   "Leave room for doubt with puede que + subjunctive and a lo mejor + indicative: Puede que tengáis razón"
  ],
  "words": [
   [
    "probable",
    "likely, probable",
    "adj"
   ],
   [
    "improbable",
    "unlikely",
    "adj"
   ],
   [
    "mentira",
    "lie",
    "n"
   ],
   [
    "soñar",
    "to dream",
    "v"
   ],
   [
    "enojado",
    "angry, annoyed",
    "adj"
   ],
   [
    "equivocado",
    "mistaken, wrong",
    "adj"
   ],
   [
    "atasco",
    "traffic jam",
    "n"
   ],
   [
    "apagarse",
    "to go out, to switch off (lights, devices)",
    "v"
   ],
   [
    "torpe",
    "clumsy",
    "adj"
   ],
   [
    "vacío",
    "empty",
    "adj"
   ],
   [
    "suponer",
    "to suppose, to assume",
    "v"
   ],
   [
    "seguramente",
    "probably, most likely",
    "adv"
   ],
   [
    "a lo mejor",
    "maybe, perhaps",
    "phrase"
   ],
   [
    "un montón de",
    "a lot of, loads of",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: debe de, tiene que ser, puede que",
   "summary": "Debo de estar soñando means I must be dreaming: deber (de) + infinitive turns what you observe into a conclusion.",
   "body": [
    "To say that something must be the case because the evidence points that way, Spanish uses **deber** + infinitive, often with **de**: **Debo de estar soñando** (I must be dreaming), **Deben de estar bromeando** (They must be joking). The same verb without **de** also appears for deduction, **Ella debe estar enojada** (She must be angry), but plain **deber** can equally mean obligation: **Debes ser fuerte** is advice (You must be strong), not a guess. The **de** is therefore the safe marker when you want to be read as deducing, not ordering.",
    "For a deduction about the past, the infinitive becomes **haber** + participle: **Debe de haber sido muy hermosa** (She must have been very beautiful), **Jack no está aquí. Debe de haber perdido su autobús habitual** (Jack isn't here. He must have missed his usual bus). The imperfect **debía de** places the deduction in a past setting: **Ella debía de ser muy joven cuando escribió este poema**.",
    "A firmer conclusion uses **tener que ser**: **Esto tiene que ser mentira** (This must be a lie). Its negative counterpart rejects an explanation outright: **Eso no puede ser** (That can't be), **Esto no puede ser bueno** (This can't be good). Context tells you whether **tener que** is a conclusion or the obligation you already know from **Tengo que hacer cuentas**.",
    "When you are only guessing, **puede que** is followed by the present subjunctive: **Puede que tengáis razón** (Maybe you're right), **Puede que venga a vernos esta noche** (He may come and see us tonight), **Puede que me rinda pronto y simplemente me eche una siesta** (I may give up soon and just take a nap). Note the subjunctive forms **tengáis**, **venga**, **rinda**, **eche**.",
    "Adverbs grade the guess without changing the verb: **a lo mejor** and **seguramente** take the ordinary indicative, **A lo mejor puedo conseguirte un descuento** (I might be able to get you a discount), **Seguramente la habrás dejado en el coche** (You probably left it in your car). Likelihood itself is weighed with **probable**: **Parece probable** (It seems likely), **¿Es eso probable?** (Is that likely?), **¿Harto improbable?** (How likely is that?)."
   ],
   "ex": [
    [
     "Debo de estar soñando.",
     "I must be dreaming."
    ],
    [
     "Ella debe estar enojada.",
     "She must be angry."
    ],
    [
     "Deben de estar bromeando.",
     "They must be joking."
    ],
    [
     "Esto tiene que ser mentira.",
     "This must be a lie."
    ],
    [
     "Puede que tengáis razón.",
     "Maybe you're right."
    ],
    [
     "Jack no está aquí. Debe de haber perdido su autobús habitual.",
     "Jack isn't here. He must have missed his usual bus."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: I must be dreaming (use deber de).",
     [
      "Debo de estar soñando."
     ]
    ],
    [
     "Say in Spanish: She must be angry (use deber).",
     [
      "Ella debe estar enojada.",
      "Ella debe de estar enojada.",
      "Debe estar enojada."
     ]
    ],
    [
     "Say in Spanish: This must be a lie (use tener que).",
     [
      "Esto tiene que ser mentira."
     ]
    ],
    [
     "Say in Spanish: Maybe you're right (you plural, use puede que).",
     [
      "Puede que tengáis razón."
     ]
    ],
    [
     "Say in Spanish: He may come and see us tonight (use puede que).",
     [
      "Puede que venga a vernos esta noche."
     ]
    ],
    [
     "Say in Spanish: They must be joking (use deber de).",
     [
      "Deben de estar bromeando."
     ]
    ]
   ],
   "mistake": [
    "Puede que tenéis razón.",
    "Puede que tengáis razón.",
    "After puede que the verb is in the present subjunctive: tengáis, not the indicative tenéis."
   ]
  },
  "dialogue": {
   "title": "Se apagaron las luces",
   "lines": [
    [
     "A",
     "Se apagaron las luces.",
     "The lights went out."
    ],
    [
     "B",
     "Debe de ser un problema de electricidad. En toda la calle no hay luz.",
     "It must be an electricity problem. There's no light in the whole street."
    ],
    [
     "A",
     "Y Tom no ha llegado. Puede que venga más tarde.",
     "And Tom hasn't arrived. Maybe he'll come later."
    ],
    [
     "B",
     "Seguramente está en un atasco. Mi padre ha llegado demasiado tarde al trabajo esta mañana a causa de un atasco.",
     "He's probably stuck in a traffic jam. My dad arrived late at work this morning because of a traffic jam."
    ],
    [
     "A",
     "¿Y si se equivoca de día?",
     "What if he's got the wrong day?"
    ],
    [
     "B",
     "No, eso no puede ser. Tom nunca se equivoca. Tiene que ser el atasco.",
     "No, that can't be. Tom never gets it wrong. It must be the traffic jam."
    ],
    [
     "A",
     "Mira, ya hay luz. Y ahí llega Tom.",
     "Look, the light's back. And here comes Tom."
    ],
    [
     "B",
     "Debo de estar soñando: ¡llega con un helado con mucha nata!",
     "I must be dreaming: he's arriving with an ice cream with a lot of whipped cream!"
    ]
   ],
   "qs": [
    {
     "q": "What does B think caused the lights to go out?",
     "a": [
      "An electricity problem",
      "A problem with the electricity"
     ]
    },
    {
     "q": "Why does B think Tom is late?",
     "a": [
      "A traffic jam",
      "He is stuck in traffic"
     ]
    },
    {
     "q": "What does Tom bring when he arrives?",
     "a": [
      "An ice cream with a lot of whipped cream",
      "An ice cream"
     ]
    }
   ]
  },
  "text": {
   "title": "Una llamada a las diez",
   "kind": "Story",
   "paras": [
    [
     "Me estaba bañando cuando sonó el teléfono. Era Mary: Tom no había llegado a la cena y nadie sabía nada de él.",
     "I was taking a bath when the telephone rang. It was Mary: Tom hadn't arrived for dinner and nobody had heard anything from him."
    ],
    [
     "Pensé en las posibilidades. Puede que tuviera trabajo; Tom siempre dice que tiene trabajo el miércoles. O a lo mejor estaba en un atasco, como mi padre, que ha llegado demasiado tarde al trabajo esta mañana a causa de un atasco.",
     "I thought about the possibilities. Maybe he had work; Tom always says he has work on Wednesday. Or maybe he was in a traffic jam, like my father, who arrived late at work this morning because of a traffic jam."
    ],
    [
     "Al final, la explicación era muy simple. Tom había perdido su autobús habitual y se había dejado el teléfono en casa. Cuando por fin llegó, nos miró y dijo: «Estabais equivocados. Debo de ser el hombre más torpe del mundo».",
     "In the end, the explanation was very simple. Tom had missed his usual bus and had left his phone at home. When he finally arrived, he looked at us and said: 'You were mistaken. I must be the clumsiest man in the world.'"
    ]
   ],
   "qs": [
    {
     "q": "What was the narrator doing when the phone rang?",
     "a": [
      "Taking a bath",
      "Having a bath"
     ]
    },
    {
     "q": "Why had Tom not arrived?",
     "a": [
      "He missed his usual bus and left his phone at home",
      "He missed the bus"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not answered your messages for two days. Write 80–150 words speculating about what may have happened. Use deber (de), tener que ser and puede que + subjunctive at least once each, rule one explanation out, and say what you will do.",
   "sub": "Three or four different explanations, each introduced with a different deduction form; at least one puede que with a correct subjunctive; one explanation rejected with no puede ser or tiene que ser mentira; a closing decision.",
   "use": [
    "atasco",
    "suponer",
    "a lo mejor"
   ],
   "model": [
    "Hace dos días que Tom no contesta a mis mensajes y no sé qué pensar. Supongo que tiene mucho trabajo, porque esta semana tiene que terminar un informe. Puede que esté enfermo, o a lo mejor se le ha roto el teléfono. Su hermano dice que está en un atasco, pero eso tiene que ser mentira: ningún atasco dura dos días. De todos modos, debe de estar bien; si no, su madre nos habría llamado. Esta noche lo llamaré a casa y, si nadie contesta, mañana iré a verlo.",
    "Moves between confident guesses (supongo, debe de estar) and tentative ones (puede que esté, a lo mejor + indicative), rejects one explanation with a reason (tiene que ser mentira) and ends with a decision."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Según parece: hedging, stance and certainty",
  "goal": "Qualify a claim, attribute it to someone else and signal exactly how far you stand behind it, using parece que, según parece, supuestamente, me temo que and hasta cierto punto.",
  "can": [
   "Soften a claim with parece + adjective or parece que + indicative: Parece que iba durmiendo",
   "Attribute a claim to others with según, según parece, supuestamente and dicen que: Tom es, según parece, canadiense",
   "Mark your stance and its limits with me temo que, sin duda, al menos and hasta cierto punto"
  ],
  "words": [
   [
    "según",
    "according to",
    "prep"
   ],
   [
    "según parece",
    "apparently, so it seems",
    "phrase"
   ],
   [
    "supuestamente",
    "allegedly, supposedly",
    "adv"
   ],
   [
    "al parecer",
    "apparently",
    "phrase"
   ],
   [
    "me temo que",
    "I'm afraid that",
    "phrase"
   ],
   [
    "sin duda",
    "without a doubt, undoubtedly",
    "phrase"
   ],
   [
    "al menos",
    "at least",
    "phrase"
   ],
   [
    "hasta cierto punto",
    "up to a point, to some extent",
    "phrase"
   ],
   [
    "en alguna medida",
    "to some degree",
    "phrase"
   ],
   [
    "admitir",
    "to admit",
    "v"
   ],
   [
    "culpa",
    "guilt, fault, blame",
    "n"
   ],
   [
    "confuso",
    "confusing, confused",
    "adj"
   ],
   [
    "percibir",
    "to notice, to perceive",
    "v"
   ],
   [
    "conciso",
    "concise",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Hedging and attribution: parece que, según parece, supuestamente",
   "summary": "Tom es, según parece, canadiense means Tom is apparently Canadian: según parece marks the claim as something you have gathered, not something you vouch for.",
   "body": [
    "The simplest hedge is **parecer**. With an adjective it reports an impression: **Parece interesante** (It seems interesting), **Parece muy interesante**. With **que** it introduces a whole claim, and in affirmative sentences the verb that follows is in the indicative: **Parece que iba durmiendo** (It seems that I was sleeping), **Parece que a Cathy le gusta la música** (It seems that Cathy likes music), **Parece que te diviertes haciéndolo** (You apparently enjoy doing that). It even softens self-criticism: **Parece que debería haberlo hecho yo** (I apparently should have done that).",
    "To attribute a claim rather than make it, Spanish slips an attribution between commas: **Tom es, según parece, canadiense** (Tom is apparently a Canadian). **Según** + a source does the same at the front: **Según el periódico, parece que ha habido un gran incendio en Boston** (According to the paper, there was a big fire in Boston), **Según la radio, mañana lloverá**. **Al parecer** and **dicen que** are further ways of passing responsibility on: **Dicen que es un buen médico** (He is said to be a good doctor).",
    "**Supuestamente** (allegedly, supposedly) is the hedge of news and legal language, because it lets you report a serious accusation without endorsing it: **Ella supuestamente le mató** (She allegedly killed him). It sits before the verb, in the position an adverb normally takes between subject and verb.",
    "Stance verbs show how you feel about the claim. **Me temo que** + indicative announces bad news or a pessimistic judgement politely: **Me temo que él nunca admitirá su culpa** (I'm afraid he will never admit his guilt). Confidence is marked with **sin duda**, again between commas: **El transporte público es, sin duda, más rápido que el coche** (Public transport is, without a doubt, faster than a car).",
    "Finally, you can limit how far a claim goes. **Hasta cierto punto** restricts agreement: **Hasta cierto punto estoy de acuerdo contigo** (I agree with you to some extent); **al menos** rescues a minimum: **Al menos no está lloviendo** (At least it's not raining), **Mi hermano es muy importante. O al menos él piensa que lo es**; and **en alguna medida** scales down an outcome in formal prose: **luchar para aminorar, en alguna medida, el sufrimiento futuro** (fight to reduce future suffering to some degree)."
   ],
   "ex": [
    [
     "Tom es, según parece, canadiense.",
     "Tom is apparently a Canadian."
    ],
    [
     "Ella supuestamente le mató.",
     "She allegedly killed him."
    ],
    [
     "Parece que iba durmiendo.",
     "It seems that I was sleeping."
    ],
    [
     "Parece que debería haberlo hecho yo.",
     "I apparently should have done that."
    ],
    [
     "Me temo que él nunca admitirá su culpa.",
     "I'm afraid he will never admit his guilt."
    ],
    [
     "Hasta cierto punto estoy de acuerdo contigo.",
     "I agree with you to some extent."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: Tom is apparently Canadian (put según parece between commas).",
     [
      "Tom es, según parece, canadiense."
     ]
    ],
    [
     "Say in Spanish: She allegedly killed him (use supuestamente).",
     [
      "Ella supuestamente le mató.",
      "Ella supuestamente lo mató."
     ]
    ],
    [
     "Say in Spanish: It seems that Cathy likes music.",
     [
      "Parece que a Cathy le gusta la música."
     ]
    ],
    [
     "Say in Spanish: I'm afraid he will never admit his guilt.",
     [
      "Me temo que él nunca admitirá su culpa.",
      "Me temo que nunca admitirá su culpa."
     ]
    ],
    [
     "Say in Spanish: According to the radio, it will rain tomorrow.",
     [
      "Según la radio, mañana lloverá."
     ]
    ],
    [
     "Say in Spanish: I agree with you to some extent (use hasta cierto punto).",
     [
      "Hasta cierto punto estoy de acuerdo contigo.",
      "Estoy de acuerdo contigo hasta cierto punto."
     ]
    ]
   ],
   "mistake": [
    "Parece que Cathy le guste la música.",
    "Parece que a Cathy le gusta la música.",
    "After affirmative parece que the verb is indicative (gusta, not guste), and gustar needs a before the person who likes: a Cathy."
   ]
  },
  "dialogue": {
   "title": "Lo de Tom",
   "lines": [
    [
     "A",
     "¿Has oído lo de Tom? Según parece, se va a Canadá.",
     "Have you heard about Tom? Apparently he's going to Canada."
    ],
    [
     "B",
     "Eso dicen. Pero Tom es, según parece, canadiense, así que no me sorprende.",
     "So they say. But Tom is apparently Canadian, so it doesn't surprise me."
    ],
    [
     "A",
     "Yo no estoy tan segura. Supuestamente se va por trabajo, pero nadie ha visto el contrato.",
     "I'm not so sure. He's supposedly going for work, but nobody has seen the contract."
    ],
    [
     "B",
     "Me temo que él nunca admitirá la verdadera razón.",
     "I'm afraid he'll never admit the real reason."
    ],
    [
     "A",
     "Parece que debería haberlo preguntado yo. Somos amigos.",
     "It seems I should have been the one to ask him. We're friends."
    ],
    [
     "B",
     "Hasta cierto punto. Tom no habla de su vida con nadie.",
     "Up to a point. Tom doesn't talk about his life with anyone."
    ],
    [
     "A",
     "Al menos podemos invitarlo a cenar antes de que se vaya.",
     "At least we can invite him to dinner before he goes."
    ],
    [
     "B",
     "Sin duda.",
     "Without a doubt."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom said to be going, and why is B not surprised?",
     "a": [
      "To Canada; Tom is apparently Canadian",
      "Canada, because he is Canadian"
     ]
    },
    {
     "q": "What has nobody seen?",
     "a": [
      "The contract",
      "His work contract"
     ]
    },
    {
     "q": "How does B qualify the claim that A and Tom are friends?",
     "a": [
      "Up to a point",
      "Only to some extent; Tom talks to nobody about his life"
     ]
    }
   ]
  },
  "text": {
   "title": "Un sospechoso en el centro",
   "kind": "Article",
   "paras": [
    [
     "Christopher García, el portavoz del Departamento de Policía de Los Ángeles, dijo que están investigando al hombre sospechoso por invasión a la propiedad privada y no por vandalismo. Según parece, el hombre entró en el edificio por la noche.",
     "Christopher Garcia, a spokesperson of the Los Angeles Police Department, said the suspected man is being investigated for trespassing rather than vandalism. Apparently the man entered the building at night."
    ],
    [
     "Un vecino declaró que lo vio en el patio hacia las once. Supuestamente llevaba una bolsa, pero nadie ha confirmado ese dato.",
     "A neighbour stated that he saw him in the courtyard at around eleven. He was allegedly carrying a bag, but nobody has confirmed that detail."
    ],
    [
     "La policía no ha dado más detalles por el momento. Parece probable que el caso se cierre esta semana, aunque, hasta cierto punto, todo depende del juez.",
     "The police have given no further details for now. It seems likely that the case will be closed this week, although, to some extent, everything depends on the judge."
    ]
   ],
   "qs": [
    {
     "q": "What is the man being investigated for, and what is he not being investigated for?",
     "a": [
      "Trespassing, not vandalism",
      "Invasion of private property rather than vandalism"
     ]
    },
    {
     "q": "Which detail has nobody confirmed?",
     "a": [
      "That he was carrying a bag",
      "The bag"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece (100–130 words) on whether the cellphone is really an invention we cannot live without. Hedge your claims: attribute at least one to others, limit at least one with hasta cierto punto or en alguna medida, and mark one with me temo que.",
   "sub": "A clear opinion; one attributed claim (según, según parece, supuestamente or dicen que); one limited claim; one pessimistic stance with me temo que; a hedged conclusion rather than an absolute one.",
   "use": [
    "según parece",
    "supuestamente",
    "hasta cierto punto"
   ],
   "model": [
    "El teléfono móvil es, según parece, una invención imprescindible. Supuestamente no podemos vivir sin él, y hasta cierto punto es verdad: lo usamos para trabajar, para hablar con la familia y para encontrar el camino. Sin embargo, me temo que también nos quita mucho tiempo. En mi casa, por ejemplo, casi nadie habla durante la cena, y quizá debería haberlo pensado antes de comprarle uno a mi hijo. Por otra parte, nuestros abuelos vivieron sin móvil y, que yo sepa, no eran menos felices. Diría, pues, que es un invento muy útil, pero no indispensable. En alguna medida, el problema no es el teléfono, sino el uso que hacemos de él.",
    "Attributes the received view (según parece, supuestamente), concedes it only partly (hasta cierto punto), states the writer's own worry with me temo que, limits a claim with que yo sepa and closes with a scaled-down conclusion (diría, en alguna medida) instead of an absolute one."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Lo que hizo que…: building long sentences",
  "goal": "Build and unpack long sentences that chain circumstance, cause and result, using al + infinitive, de modo que, lo que hizo que + subjunctive and no solo… sino también.",
  "can": [
   "Pack a circumstance into al + infinitive: Él huyó al verme",
   "Chain a result onto its cause with de modo que, así que and lo que hizo / causó que + subjunctive",
   "Balance two causes with no solo… sino también, a causa de and debido a (que)"
  ],
  "words": [
   [
    "de modo que",
    "so that, so (result)",
    "conj"
   ],
   [
    "así que",
    "so, therefore",
    "conj"
   ],
   [
    "debido a",
    "due to, owing to",
    "prep"
   ],
   [
    "no solo… sino también",
    "not only… but also",
    "phrase"
   ],
   [
    "además de",
    "in addition to, besides",
    "prep"
   ],
   [
    "como resultado de",
    "as a result of",
    "phrase"
   ],
   [
    "permitirse",
    "to afford",
    "v"
   ],
   [
    "alimentar",
    "to feed",
    "v"
   ],
   [
    "regalar",
    "to give away, to give as a gift",
    "v"
   ],
   [
    "lograr",
    "to manage to, to achieve",
    "v"
   ],
   [
    "volverse",
    "to become, to turn into",
    "v"
   ],
   [
    "alejado",
    "distant, far away",
    "adj"
   ],
   [
    "devastador",
    "devastating",
    "adj"
   ],
   [
    "esfuerzo",
    "effort",
    "n"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: al + infinitive, de modo que, lo que hizo que",
   "summary": "Después de perder su trabajo, no podía permitirse alimentar a los perros, de modo que los regaló: de modo que hooks the result onto its cause inside a single sentence.",
   "body": [
    "Spanish compresses a 'when' clause into **al** + infinitive when the subject is the same as in the main clause: **Él huyó al verme** (He ran away at the sight of me), **Me duele la garganta al tragar** (My throat hurts when I swallow). The object pronoun attaches to the infinitive (**verme**). The same device appears in formal definitions: **al encontrarse cerca de alguien infectado** (by being near an infected person).",
    "A result is attached with **de modo que** or **así que** + indicative, after a comma: **Después de perder su trabajo, no podía permitirse alimentar a los perros, de modo que los regaló** (After she lost her job, she couldn't afford to feed her dogs, so she gave them away); **No echaban nada en la televisión, así que la apagué** (There was nothing on TV, so I turned it off). Notice how the first sentence already opens with a time phrase, **Después de perder su trabajo**, before the main clause begins.",
    "To make a whole clause the cause of what follows, Spanish uses **lo que** (which) and then **hacer que** or **causar que**, whose own clause takes the subjunctive: **…los mamíferos no lograban llegar hasta allí, lo que hizo que la tortuga gigante se volviera la principal criatura de pastoreo** (…mammals were unable to make the journey, which made the giant tortoise the primary grazing animal); **…el país firmó el ACTA, lo que causó que el gobierno polaco decidiera no ratificar el acuerdo** (…the country signed ACTA, which led the Polish government to decide not to ratify the agreement). **Se volviera** and **decidiera** are imperfect subjunctives because the main verb (**hizo**, **causó**) is past.",
    "The cause can also come first. **Debido a que** + clause opens the Galápagos sentence: **Debido a que se encuentran muy alejadas del continente, los mamíferos no lograban llegar hasta allí** (Due to the long distance from the continent, mammals were unable to get there). With a noun instead of a clause, use **a causa de** or **debido a** alone: **a causa de un atasco**, **debido a las condiciones climáticas extremas**; and **como resultado de**: **Se quedó sordo como resultado de un accidente** (He went deaf as a result of an accident).",
    "Two causes are balanced with **no solo… sino también**, each half built the same way: **Los esfuerzos de rescate no solo se han frustrado a causa del devastador hielo, sino también debido a las condiciones climáticas extremas** (Rescue efforts have been hampered not only by the crushing ice but also by extreme weather). For simple addition, **además de** fronts the extra item: **Además de inglés, él puede hablar francés** (In addition to English, he can speak French)."
   ],
   "ex": [
    [
     "Él huyó al verme.",
     "He ran away at the sight of me."
    ],
    [
     "No echaban nada en la televisión, así que la apagué.",
     "There was nothing interesting on TV, so I turned it off."
    ],
    [
     "Después de perder su trabajo, no podía permitirse alimentar a los perros, de modo que los regaló.",
     "After she lost her job, she couldn't afford to feed her dogs, so she gave them away."
    ],
    [
     "Debido a que se encuentran muy alejadas del continente, los mamíferos no lograban llegar hasta allí, lo que hizo que la tortuga gigante se volviera la principal criatura de pastoreo en las Galápagos.",
     "Due to the long distance from the continent, mammals were unable to make the journey, making the giant tortoise the primary grazing animal in the Galapagos."
    ],
    [
     "Los esfuerzos de rescate no solo se han frustrado a causa del devastador hielo, sino también debido a las condiciones climáticas extremas.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Se quedó sordo como resultado de un accidente.",
     "He went deaf as a result of an accident."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: He ran away at the sight of me (use al + infinitive).",
     [
      "Él huyó al verme.",
      "Huyó al verme."
     ]
    ],
    [
     "Say in Spanish: My throat hurts when I swallow (use al + infinitive).",
     [
      "Me duele la garganta al tragar."
     ]
    ],
    [
     "Say in Spanish: There was nothing on TV, so I turned it off (use así que).",
     [
      "No echaban nada en la televisión, así que la apagué."
     ]
    ],
    [
     "Say in Spanish: After losing her job, she couldn't afford to feed the dogs, so she gave them away (use de modo que).",
     [
      "Después de perder su trabajo, no podía permitirse alimentar a los perros, de modo que los regaló."
     ]
    ],
    [
     "Say in Spanish: In addition to English, he can speak French.",
     [
      "Además de inglés, él puede hablar francés.",
      "Además de inglés, puede hablar francés."
     ]
    ],
    [
     "Say in Spanish: He went deaf as a result of an accident.",
     [
      "Se quedó sordo como resultado de un accidente."
     ]
    ]
   ],
   "mistake": [
    "lo que hizo que la tortuga gigante se volvió la principal criatura de pastoreo",
    "lo que hizo que la tortuga gigante se volviera la principal criatura de pastoreo",
    "hacer que and causar que take the subjunctive in the clause they introduce; after a past main verb that is the imperfect subjunctive se volviera, not the preterite se volvió."
   ]
  },
  "dialogue": {
   "title": "Un día de esos",
   "lines": [
    [
     "A",
     "¿Por qué llegaste tan tarde anoche?",
     "Why did you arrive so late last night?"
    ],
    [
     "B",
     "Al salir del trabajo, vi que el coche estaba roto, de modo que cogí un taxi.",
     "When I left work, I saw the car was broken down, so I took a taxi."
    ],
    [
     "A",
     "¿Y el taxi?",
     "And the taxi?"
    ],
    [
     "B",
     "Hubo un atasco enorme, lo que hizo que tuviéramos que esperar una hora.",
     "There was a huge traffic jam, which meant we had to wait an hour."
    ],
    [
     "A",
     "No solo el coche, sino también el tráfico. Qué día.",
     "Not only the car but the traffic too. What a day."
    ],
    [
     "B",
     "Y al llegar a casa, me di cuenta de que me había dejado las llaves en la oficina.",
     "And when I got home, I realised I had left my keys at the office."
    ],
    [
     "A",
     "¿Así que dormiste fuera?",
     "So you slept outside?"
    ],
    [
     "B",
     "No, por suerte mi vecina tiene una copia.",
     "No, luckily my neighbour has a copy."
    ]
   ],
   "qs": [
    {
     "q": "Why did B take a taxi?",
     "a": [
      "The car was broken down",
      "Because the car was broken when B left work"
     ]
    },
    {
     "q": "What made B wait an hour in the taxi?",
     "a": [
      "A huge traffic jam",
      "A traffic jam"
     ]
    },
    {
     "q": "How did B get into the flat without the keys?",
     "a": [
      "The neighbour has a copy",
      "A neighbour had a spare key"
     ]
    }
   ]
  },
  "text": {
   "title": "Las tortugas de las Galápagos",
   "kind": "Article",
   "paras": [
    [
     "Debido a que se encuentran muy alejadas del continente, los mamíferos no lograban llegar hasta allí, lo que hizo que la tortuga gigante se volviera la principal criatura de pastoreo en las Galápagos. Hoy, sin embargo, la situación ha cambiado.",
     "Due to the long distance from the continent, mammals were unable to make the journey, making the giant tortoise the primary grazing animal in the Galapagos. Today, however, the situation has changed."
    ],
    [
     "Al llegar los primeros barcos, llegaron también las ratas, los perros y las cabras, de modo que las tortugas perdieron gran parte de su comida. No solo las especies nuevas, sino también la caza redujeron su número.",
     "When the first ships arrived, rats, dogs and goats arrived too, so the tortoises lost a large part of their food. Not only the new species but also hunting reduced their numbers."
    ],
    [
     "En la actualidad, varios programas de protección ayudan a las tortugas, lo que ha permitido que su población vuelva a crecer poco a poco. Es un sistema que funciona, aunque todavía queda mucho por hacer.",
     "Today, several protection programmes help the tortoises, which has allowed their population to grow again little by little. It is a system that works, although there is still much to do."
    ]
   ],
   "qs": [
    {
     "q": "Why did mammals not reach the Galápagos on their own?",
     "a": [
      "The islands are very far from the continent",
      "Because of the distance from the continent"
     ]
    },
    {
     "q": "Name two things that reduced the number of tortoises.",
     "a": [
      "New species (rats, dogs, goats) and hunting",
      "Introduced animals and hunting"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Se denomina…: specialist registers",
  "goal": "Read and reproduce the defining, legal and administrative Spanish of textbooks, police statements and official notices, with its impersonal formulas, noun chains and formal usted.",
  "can": [
   "Define a term the scientific way: Se denomina X a aquella que…, X se puede definir como…, mediante",
   "Report an official position: el portavoz dijo que están investigando a… por… y no por…",
   "Read and write administrative notices: estarán disponibles a partir del 1 de enero, dentro del mes de mayo, manténgase alerta"
  ],
  "words": [
   [
    "se denomina",
    "is called, is termed",
    "phrase"
   ],
   [
    "definir",
    "to define",
    "v"
   ],
   [
    "mediante",
    "by means of, through",
    "prep"
   ],
   [
    "contagioso",
    "contagious",
    "adj"
   ],
   [
    "infectado",
    "infected",
    "adj"
   ],
   [
    "portavoz",
    "spokesperson",
    "n"
   ],
   [
    "investigar",
    "to investigate",
    "v"
   ],
   [
    "sospechoso",
    "suspect, suspicious",
    "adj"
   ],
   [
    "vandalismo",
    "vandalism",
    "n"
   ],
   [
    "propiedad privada",
    "private property",
    "n"
   ],
   [
    "ratificar",
    "to ratify",
    "v"
   ],
   [
    "llevarse a cabo",
    "to take place, to be carried out",
    "phrase"
   ],
   [
    "permiso",
    "permit, permission",
    "n"
   ],
   [
    "a partir de",
    "from, starting on",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Specialist registers: definitions, official statements and notices",
   "summary": "Se denomina enfermedad contagiosa a aquella que se transmite con facilidad: the defining formula se denomina X a aquella que… names a term and then states its conditions.",
   "body": [
    "Scientific prose defines with impersonal **se**. One formula is **se denomina** + term + **a aquella que** + defining clause: **Se denomina enfermedad contagiosa a aquella que se transmite con facilidad al encontrarse cerca de alguien infectado** (A contagious disease is a disease which is easily transmitted by being near an infected person). Another is **se puede definir como** + noun phrase: **La música se puede definir como el arte de conmover mediante la combinación de sonidos** (Music can be defined as the art of producing emotion by the combination of sounds). **Mediante** is the formal equivalent of 'by means of'.",
    "Technical description stacks nouns and places each adjective after its noun, as Spanish word order requires: **un traumatismo agudo en su cabeza en una colisión** (a serious head injury in a crash), **un descalcificador para eliminar la cal** (a water softener to eliminate lime), **carriles estrechos y curvas cerradas** (narrow lanes and sharp curves). **Para** + infinitive states the function of a device.",
    "Police and legal statements identify their source with an appositive and then report: **Christopher García, el portavoz del Departamento de Policía de Los Ángeles, dijo que están investigando al hombre sospechoso por invasión a la propiedad privada y no por vandalismo**. The pattern **investigar a alguien por** + offence names the charge, and **y no por** narrows it by ruling another out. Sentencing uses **ser condenado a**: **Ese hombre debería ser condenado a muerte**.",
    "Administrative notices use the future tense for rules and precise prepositions for dates: **Por ello, los permisos de travesía para toda fecha de inicio dentro del mes de mayo estarán disponibles a partir del 1 de enero** (Thus, a backcountry permit for any start date in May becomes available on 1 January). **A partir de** gives the opening date, **dentro de** the range, and **por ello** ties the rule to the one before it.",
    "Public information addresses the reader as **usted** with the formal imperative and prefers **existen** to **hay**: **Si usted no suele conducir por carreteras rurales, manténgase alerta: existen muchas pendientes pronunciadas, carriles estrechos y curvas cerradas**. Political reporting has its own fixed verbs: **se llevaron a cabo importantes manifestaciones** (major protests took place), **decidiera no ratificar el acuerdo, por el momento** (decided not to ratify the agreement, for now), where **por el momento** hedges the decision."
   ],
   "ex": [
    [
     "Se denomina enfermedad contagiosa a aquella que se transmite con facilidad al encontrarse cerca de alguien infectado.",
     "A contagious disease is a disease which is easily transmitted by being in the vicinity of an infected person."
    ],
    [
     "La música se puede definir como el arte de conmover mediante la combinación de sonidos.",
     "Music can be defined as the art of producing emotion by the combination of sounds."
    ],
    [
     "Christopher García, el portavoz del Departamento de Policía de Los Ángeles, dijo que están investigando al hombre sospechoso por invasión a la propiedad privada y no por vandalismo.",
     "Christopher Garcia, a spokesperson of the Los Angeles Police Department, said the suspected male offender is being investigated for trespassing rather than vandalism."
    ],
    [
     "Por ello, los permisos de travesía para toda fecha de inicio dentro del mes de mayo estarán disponibles a partir del 1 de enero.",
     "Thus, a backcountry permit for any start date in May becomes available on 1 January."
    ],
    [
     "Si usted no suele conducir por carreteras rurales, manténgase alerta: existen muchas pendientes pronunciadas, carriles estrechos y curvas cerradas.",
     "If you're not used to driving on country roads, keep your wits about you: steep grades, narrow lanes, and sharp curves predominate."
    ],
    [
     "La tubería tiene un descalcificador para eliminar la cal.",
     "The plumbing has a water softener to eliminate lime."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: Music can be defined as the art of producing emotion by the combination of sounds.",
     [
      "La música se puede definir como el arte de conmover mediante la combinación de sonidos."
     ]
    ],
    [
     "Say in Spanish: A contagious disease is defined as one which is easily transmitted by being near an infected person (use se denomina).",
     [
      "Se denomina enfermedad contagiosa a aquella que se transmite con facilidad al encontrarse cerca de alguien infectado."
     ]
    ],
    [
     "Say in Spanish, addressing usted: Keep away from the fire.",
     [
      "Manténgase lejos del fuego."
     ]
    ],
    [
     "Say in Spanish: The plumbing has a water softener to eliminate lime.",
     [
      "La tubería tiene un descalcificador para eliminar la cal."
     ]
    ],
    [
     "Say in Spanish: Supplies were no problem.",
     [
      "Los suministros no eran ningún problema."
     ]
    ],
    [
     "Say in Spanish: That man should be sentenced to death.",
     [
      "Ese hombre debería ser condenado a muerte."
     ]
    ]
   ],
   "mistake": [
    "Se denomina enfermedad contagiosa la que se transmite con facilidad.",
    "Se denomina enfermedad contagiosa a aquella que se transmite con facilidad.",
    "In the attested defining formula the thing being named is introduced by a and the formal pronoun aquella: se denomina X a aquella que…"
   ]
  },
  "dialogue": {
   "title": "En la oficina de permisos",
   "lines": [
    [
     "A",
     "Buenos días. Quisiera solicitar un permiso de travesía para el mes de mayo.",
     "Good morning. I would like to apply for a backcountry permit for the month of May."
    ],
    [
     "B",
     "Los permisos para toda fecha de inicio dentro del mes de mayo estarán disponibles a partir del 1 de enero.",
     "Permits for any start date in May become available from 1 January."
    ],
    [
     "A",
     "Entiendo. ¿Qué documentación necesito?",
     "I see. What documentation do I need?"
    ],
    [
     "B",
     "Su pasaporte y un documento con su dirección. Y si usted no suele conducir por carreteras rurales, manténgase alerta: existen muchas pendientes pronunciadas y curvas cerradas.",
     "Your passport and a document showing your address. And if you are not used to driving on country roads, stay alert: there are many steep slopes and sharp bends."
    ],
    [
     "A",
     "¿Y el agua de la zona se puede beber?",
     "And can the water in the area be drunk?"
    ],
    [
     "B",
     "Sí. La tubería tiene un descalcificador para eliminar la cal, de modo que no hay ningún problema.",
     "Yes. The plumbing has a water softener to eliminate the lime, so there is no problem."
    ],
    [
     "A",
     "Perfecto. Volveré en enero.",
     "Perfect. I will come back in January."
    ]
   ],
   "qs": [
    {
     "q": "When do the permits for May become available?",
     "a": [
      "From 1 January",
      "On the first of January"
     ]
    },
    {
     "q": "What documents does A need?",
     "a": [
      "A passport and a document with the address",
      "Passport and proof of address"
     ]
    },
    {
     "q": "Why is the water safe to drink?",
     "a": [
      "The plumbing has a water softener that removes the lime",
      "A water softener eliminates the lime"
     ]
    }
   ]
  },
  "text": {
   "title": "Noticias breves",
   "kind": "Article",
   "paras": [
    [
     "El mes pasado, se llevaron a cabo importantes manifestaciones en Polonia cuando el país firmó el ACTA, lo que causó que el gobierno polaco decidiera no ratificar el acuerdo, por el momento. La predisposición de los gobiernos extranjeros para honrar estos documentos varía mucho.",
     "Last month, there were major protests in Poland when that country signed ACTA, which has led the Polish government to decide not to ratify the agreement, for now. The willingness of foreign governments to honour these documents varies widely."
    ],
    [
     "Christopher García, el portavoz del Departamento de Policía de Los Ángeles, dijo que están investigando al hombre sospechoso por invasión a la propiedad privada y no por vandalismo. La policía no ha dado más detalles por el momento.",
     "Christopher Garcia, a spokesperson of the Los Angeles Police Department, said the suspected man is being investigated for trespassing rather than vandalism. The police have given no further details for now."
    ],
    [
     "Con aproximadamente 800 habitantes, la Ciudad del Vaticano es el país independiente más pequeño del mundo y el de menor población. En 2002, la lava del volcán Nyiragongo destruyó Goma y dejó gran parte de sus calles sumergidas, especialmente en el centro de la ciudad.",
     "With around 800 inhabitants, Vatican City is the smallest independent country in the world and the one with the lowest population. In 2002, lava from the Nyiragongo volcano destroyed Goma and left most of its streets buried, particularly in the town centre."
    ]
   ],
   "qs": [
    {
     "q": "What did the Polish government decide after the protests?",
     "a": [
      "Not to ratify the agreement for now",
      "To postpone ratifying ACTA"
     ]
    },
    {
     "q": "What is the man in Los Angeles being investigated for?",
     "a": [
      "Trespassing on private property, not vandalism",
      "Trespassing"
     ]
    },
    {
     "q": "What happened to Goma in 2002?",
     "a": [
      "Lava from the Nyiragongo volcano destroyed it and buried most of its streets",
      "It was destroyed by lava"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Démonos la mano: rhetoric and public speaking",
  "goal": "Shape a short speech in the manner of the attested maxims: rally listeners with nosotros commands, balance ideas in antithesis and tricolon, and open or close with a rhetorical question.",
  "can": [
   "Rally listeners with nosotros commands: Démonos la mano y seamos amigos; Hagamos esto antes que nada",
   "Build antithesis and parallel structure: Mejor ser odiado por lo que eres que querido por lo que no eres",
   "Ask rhetorical questions and close on a maxim: ¿A quién queremos engañar? Si no es ahora, ¿cuándo?"
  ],
  "words": [
   [
    "orador",
    "orator, speaker",
    "n"
   ],
   [
    "filósofo",
    "philosopher",
    "n"
   ],
   [
    "tolerante",
    "tolerant",
    "adj"
   ],
   [
    "débil",
    "weak",
    "adj"
   ],
   [
    "término medio",
    "middle ground, happy medium",
    "n"
   ],
   [
    "engañar",
    "to deceive, to kid",
    "v"
   ],
   [
    "odiado",
    "hated",
    "adj"
   ],
   [
    "consumir",
    "to consume",
    "v"
   ],
   [
    "respirar",
    "to breathe",
    "v"
   ],
   [
    "en absoluto",
    "at all, not at all",
    "phrase"
   ],
   [
    "antes que nada",
    "first of all",
    "phrase"
   ],
   [
    "darse la mano",
    "to shake hands",
    "phrase"
   ],
   [
    "capaz",
    "capable, able",
    "adj"
   ],
   [
    "incluso",
    "even",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Rhetoric: nosotros commands, antithesis and rhetorical questions",
   "summary": "Démonos la mano y seamos amigos means Let's shake hands and be friends: the nosotros command invites the audience to act together with the speaker.",
   "body": [
    "A speaker who wants the audience on the same side uses the **nosotros** command, which is the present subjunctive doing the work of an imperative: **Hagamos esto antes que nada** (Let's do this first of all), **Volvamos al principio** (Let's go back to the beginning), **Cojamos un taxi** (Let's take a taxi), **seamos amigos** (let's be friends). Spanish has imperative forms only for the second person, so this 'let's' is borrowed from the subjunctive.",
    "When **nos** attaches to such a command the verb loses its final **-s** and the stress is written: **demos** + **nos** gives **Démonos la mano** (Let's shake hands), **vayamos** + **nos** gives **Vayámonos a casa** (Let's go home). The pronoun always follows an affirmative command, as in **Déjame hablar** and **Avísame**.",
    "Antithesis sets two balanced halves against each other, often with the second half echoing the first: **Mejor ser odiado por lo que eres que querido por lo que no eres** (Better to be hated for who you are than loved for who you're not), **La madera flota, pero el hierro se hunde** (Wood floats, but iron sinks). In **Sé muy tolerante o no lo seas en absoluto, elige el camino del bien o el del mal, eres demasiado débil para el término medio**, each clause offers two extremes, and **el del mal** drops the repeated noun **camino**.",
    "A list of three builds to a climax, with **o, incluso,** marking the top step: **Podemos comenzar a llevar una vida más amigable con el planeta, formar parte de movimientos ambientalistas o, incluso, podemos volvernos activistas y luchar para aminorar, en alguna medida, el sufrimiento futuro**. A mock syllogism does the same with a semicolon and **por lo tanto**: **Cicerón fue un gran orador y un gran filósofo; por lo tanto, un gran poeta** (Cicero was a great orator and a great philosopher; therefore, a great poet).",
    "Rhetorical questions expect no answer, and the opening **¿** shows exactly where the question begins: **¿A quién queremos engañar?** (Who are we kidding?), **Si no es ahora, ¿cuándo?** (If not now, when?), **Pero, ¿qué demonios pasa aquí?**. Maxims close a point in the compact present or with an infinitive as subject: **Ser es consumir** (To be is to consume), **Mientras respiro, espero** (As long as I breathe, I hope), **Si no lo intentas, nunca sabrás lo que eres capaz de hacer**."
   ],
   "ex": [
    [
     "Démonos la mano y seamos amigos.",
     "Let's shake hands and be friends."
    ],
    [
     "Hagamos esto antes que nada.",
     "Let's do this first of all."
    ],
    [
     "Mejor ser odiado por lo que eres que querido por lo que no eres.",
     "Better to be hated for who you are than loved for who you're not."
    ],
    [
     "Cicerón fue un gran orador y un gran filósofo; por lo tanto, un gran poeta.",
     "Cicero was a great orator and a great philosopher; therefore, a great poet."
    ],
    [
     "¿A quién queremos engañar?",
     "Who are we kidding?"
    ],
    [
     "Si no es ahora, ¿cuándo?",
     "If not now, when?"
    ]
   ],
   "drills": [
    [
     "Say in Spanish: Let's shake hands and be friends.",
     [
      "Démonos la mano y seamos amigos."
     ]
    ],
    [
     "Say in Spanish: Let's do this first of all.",
     [
      "Hagamos esto antes que nada."
     ]
    ],
    [
     "Say in Spanish: Let's go back to the beginning.",
     [
      "Volvamos al principio."
     ]
    ],
    [
     "Say in Spanish: Let's go home (one word for 'let's go', with nos attached).",
     [
      "Vayámonos a casa."
     ]
    ],
    [
     "Say in Spanish: Who are we kidding?",
     [
      "¿A quién queremos engañar?"
     ]
    ],
    [
     "Say in Spanish: If not now, when?",
     [
      "Si no es ahora, ¿cuándo?"
     ]
    ]
   ],
   "mistake": [
    "Vayamosnos a casa.",
    "Vayámonos a casa.",
    "When nos attaches to a nosotros command the verb drops its final -s and the stress is written: vayamos + nos becomes vayámonos, demos + nos becomes démonos."
   ]
  },
  "dialogue": {
   "title": "El discurso de mañana",
   "lines": [
    [
     "A",
     "Mañana hablo delante de toda la clase. ¿Cómo empiezo?",
     "Tomorrow I speak in front of the whole class. How do I start?"
    ],
    [
     "B",
     "Con una pregunta. Por ejemplo: ¿A quién queremos engañar?",
     "With a question. For example: Who are we kidding?"
    ],
    [
     "A",
     "Bien. Y después, ¿qué digo?",
     "Good. And then what do I say?"
    ],
    [
     "B",
     "Algo claro y corto: Ser es consumir. Luego lo explicas.",
     "Something clear and short: To be is to consume. Then you explain it."
    ],
    [
     "A",
     "¿Y el final?",
     "And the ending?"
    ],
    [
     "B",
     "Termina con nosotros: Hagamos esto antes que nada. Démonos la mano y seamos amigos.",
     "End with 'we': Let's do this first of all. Let's shake hands and be friends."
    ],
    [
     "A",
     "Me gusta. Si no es ahora, ¿cuándo?",
     "I like it. If not now, when?"
    ],
    [
     "B",
     "¡Eso! Hablad claramente y mirad al público.",
     "That's it! Speak clearly and look at the audience."
    ]
   ],
   "qs": [
    {
     "q": "How does B suggest the speech should begin?",
     "a": [
      "With a question",
      "With a rhetorical question such as Who are we kidding?"
     ]
    },
    {
     "q": "What kind of sentence should follow the opening?",
     "a": [
      "Something clear and short, like To be is to consume",
      "A short maxim"
     ]
    },
    {
     "q": "What should the ending use?",
     "a": [
      "Nosotros commands (let's)",
      "We-forms like Hagamos and Démonos"
     ]
    }
   ]
  },
  "text": {
   "title": "Si no es ahora, ¿cuándo?",
   "kind": "Opinion",
   "paras": [
    [
     "Sé muy tolerante o no lo seas en absoluto, elige el camino del bien o el del mal, eres demasiado débil para el término medio. Así hablaba mi abuelo, que era poeta y, según él, filósofo.",
     "Be very tolerant or don't be at all; go the good way or the bad way; you are too weak for the middle path. That is how my grandfather spoke, and he was a poet and, according to him, a philosopher."
    ],
    [
     "Hoy quiero decir algo parecido. Podemos comenzar a llevar una vida más amigable con el planeta, formar parte de movimientos ambientalistas o, incluso, podemos volvernos activistas y luchar para aminorar, en alguna medida, el sufrimiento futuro. Si no lo intentas, nunca sabrás lo que eres capaz de hacer.",
     "Today I want to say something similar. We can start living in a way that is friendlier to the planet, join environmental movements or even become activists and fight to reduce, to some degree, future suffering. If you don't try, you will never know what you are capable of."
    ],
    [
     "¿A quién queremos engañar? Mientras respiro, espero. Démonos la mano y hagamos esto antes que nada: si no es ahora, ¿cuándo?",
     "Who are we kidding? As long as I breathe, I hope. Let's shake hands and do this first of all: if not now, when?"
    ]
   ],
   "qs": [
    {
     "q": "What did the grandfather say about the middle path?",
     "a": [
      "You are too weak for it",
      "That people are too weak for the middle ground"
     ]
    },
    {
     "q": "Which three options does the speaker offer, from mildest to strongest?",
     "a": [
      "Living in a planet-friendlier way, joining environmental movements, becoming activists",
      "A greener life, joining movements, becoming an activist"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write the opening of a two-minute speech (80–150 words) persuading your neighbours to join a clean-up of your street. Open with a rhetorical question, use at least two nosotros commands, set up one antithesis (two extremes with no middle ground) and close on a maxim.",
   "sub": "A rhetorical question at the start; two nosotros commands with correct forms (hagamos, démonos, seamos…); one balanced either/or sentence; a concrete time and place; a short closing maxim or question.",
   "use": [
    "engañar",
    "antes que nada",
    "término medio"
   ],
   "model": [
    "¿A quién queremos engañar? Nuestra calle está sucia, todos lo vemos cada mañana y todos esperamos que la limpie otro. Ese otro, vecinos, no va a venir. Podemos quedarnos en casa y quejarnos o podemos salir y limpiar la calle, pero no hay término medio. No os pido un milagro; os pido dos horas, una escoba y un poco de orgullo. Hagamos, antes que nada, lo más sencillo: encontrémonos el sábado, a las nueve, en la plaza. Habrá guantes y bolsas para todos, y café para quienes odien madrugar. Démonos la mano, seamos vecinos de verdad y demostremos a nuestros hijos que lo que es de todos también es nuestro. Quien quiere una calle limpia empieza por su puerta. Si no es ahora, ¿cuándo?",
    "Opens on a rhetorical question, poses a two-way choice with no middle ground (antithesis), gives a concrete time and place, uses nosotros commands (hagamos, encontrémonos, démonos, seamos, demostremos) and closes on a maxim and a short question."
   ]
  }
 }
]);
