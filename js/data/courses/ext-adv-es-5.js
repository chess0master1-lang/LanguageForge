import { advBlock } from './_adv.js';

// Spanish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ES_5 = advBlock('es', 52, [
 {
  "level": "A2",
  "title": "Deja un mensaje: phone calls and messages",
  "goal": "Ask for someone on the phone, leave a message, and say when you will call again.",
  "can": [
   "Leave a message with dejar un mensaje: ¿Le puedo dejar un mensaje?",
   "Pass a message on with dile que…: Dile que estoy hablando por teléfono",
   "Say when you will call with te llamo and volveré a llamar: Te llamo mañana"
  ],
  "words": [
   [
    "dejar un mensaje",
    "to leave a message",
    "phrase"
   ],
   [
    "llamar por teléfono",
    "to phone",
    "phrase"
   ],
   [
    "volver a llamar",
    "to call back, to call again",
    "phrase"
   ],
   [
    "el mensaje",
    "message",
    "n"
   ],
   [
    "el móvil",
    "mobile phone, cell phone",
    "n"
   ],
   [
    "la batería",
    "battery",
    "n"
   ],
   [
    "sonar",
    "to ring",
    "v"
   ],
   [
    "contestar",
    "to answer",
    "v"
   ],
   [
    "de mi parte",
    "from me, on my behalf",
    "phrase"
   ],
   [
    "dile que…",
    "tell him / her that…",
    "phrase"
   ],
   [
    "quedar poca batería",
    "to be low on battery",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Phone messages: ¿le puedo dejar un mensaje?, dile que…, te llamo",
   "summary": "Use dile que + an ordinary verb to pass a message on: Dile que estoy comiendo means “Tell her that I am eating”.",
   "body": [
    "To leave a message, use **dejar un mensaje**. In a call to someone’s home, **le** can be the person who will get it: **¿Le puedo dejar un mensaje?** means “Can I leave a message?” (for him or her). To a friend, the command is **Deja un mensaje.**",
    "To pass information on through someone else, say **dile que** + a normal verb: **Dile que estoy hablando por teléfono.** If you name the person, add **a**: **Dile a Tom que voy.** English can leave out “that”, but **que** stays in Spanish.",
    "To say when you will call, you can use the present: **Te llamo mañana** is “I’ll call you tomorrow”. The future works too. **Volver a** + infinitive means “again”: **Volveré a llamar más tarde.**",
    "To explain a missed call or message, use the imperfect for what you were doing and the preterite for what happened: **Perdona, estaba cenando y no vi el mensaje.** The same pair tells how a call interrupted you: **Estaba comiendo cuando sonó el teléfono.**"
   ],
   "ex": [
    [
     "¿Le puedo dejar un mensaje?",
     "Can I leave a message?"
    ],
    [
     "Dile que estoy hablando por teléfono.",
     "Tell her that I am talking on the phone."
    ],
    [
     "Dile a Tom que voy.",
     "Tell Tom I'm coming."
    ],
    [
     "Te llamo mañana.",
     "I'll call you tomorrow."
    ],
    [
     "Volveré a llamar más tarde.",
     "I'll call again later."
    ],
    [
     "Perdona, estaba cenando y no vi el mensaje.",
     "Sorry, I was dining and I didn't see the message."
    ]
   ],
   "drills": [
    [
     "Say in Spanish to a friend: Leave a message.",
     [
      "Deja un mensaje."
     ]
    ],
    [
     "Say in Spanish to a friend: Tell Tom I'm coming.",
     [
      "Dile a Tom que voy."
     ]
    ],
    [
     "Say in Spanish to a friend, with the present tense: I'll call you tomorrow.",
     [
      "Te llamo mañana.",
      "Mañana te llamo."
     ]
    ],
    [
     "Say in Spanish, with volver a in the future: I'll call again later.",
     [
      "Volveré a llamar más tarde.",
      "Más tarde volveré a llamar."
     ]
    ],
    [
     "Fill the gap with one word: Dile ___ estoy comiendo. (Tell her that I am eating.)",
     [
      "que"
     ]
    ],
    [
     "Say in Spanish to a friend, with acabo de: I just got your message.",
     [
      "Acabo de recibir tu mensaje."
     ]
    ]
   ],
   "mistake": [
    "Dile a Tom voy.",
    "Dile a Tom que voy.",
    "English can drop “that” (Tell Tom I’m coming). Spanish keeps que before the message."
   ]
  },
  "dialogue": {
   "title": "¿Está Ana en casa?",
   "lines": [
    [
     "A",
     "Hola, soy Luis. ¿Está Ana en casa?",
     "Hello, it's Luis. Is Ana at home?"
    ],
    [
     "B",
     "No, mi hermana no está en casa. ¿Por qué no la llamas al móvil?",
     "No, my sister isn't at home. Why don't you call her on her mobile?"
    ],
    [
     "A",
     "La llamé, pero no contesta. ¿Le puedo dejar un mensaje?",
     "I called her, but she isn't answering. Can I leave a message?"
    ],
    [
     "B",
     "Sí, claro.",
     "Yes, of course."
    ],
    [
     "A",
     "Dile que mañana no puedo ir al cine.",
     "Tell her that I can't go to the cinema tomorrow."
    ],
    [
     "B",
     "Muy bien. Se lo digo esta noche.",
     "All right. I'll tell her tonight."
    ],
    [
     "A",
     "Gracias. Dile hola de mi parte.",
     "Thanks. Say hello to her for me."
    ],
    [
     "B",
     "De acuerdo. ¡Adiós, Luis!",
     "OK. Goodbye, Luis!"
    ]
   ],
   "qs": [
    {
     "q": "Luis asks for Ana. Why can he not talk to her?",
     "a": [
      "she is not at home",
      "she isn't at home",
      "she is out"
     ]
    },
    {
     "q": "What can Luis not do tomorrow?",
     "a": [
      "go to the cinema",
      "go to the movies"
     ]
    }
   ]
  },
  "text": {
   "title": "Un mensaje para Ana",
   "kind": "Letter",
   "paras": [
    [
     "Hola, Ana: Te llamé por teléfono esta tarde, pero no estabas en casa. Hablé con tu hermano y le dejé un mensaje para ti. Mañana no puedo ir al cine, porque tengo que trabajar.",
     "Hi Ana, I phoned you this afternoon, but you weren't at home. I talked to your brother and left a message for you with him. I can't go to the cinema tomorrow, because I have to work."
    ],
    [
     "¿Quieres ir el domingo? La película empieza a las ocho y podemos cenar antes. Llámame esta noche, por favor. Luis",
     "Do you want to go on Sunday? The film starts at eight and we can have dinner before. Call me tonight, please. Luis"
    ],
    [
     "Ana contesta a las diez: Perdona, estaba cenando y no vi el mensaje. El domingo me parece bien. Ahora no puedo hablar, porque me queda poca batería. ¡Te llamo mañana!",
     "Ana answers at ten: Sorry, I was having dinner and I didn't see the message. Sunday is fine with me. I can't talk now, because I have little battery left. I'll call you tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "Why can Luis not go to the cinema tomorrow?",
     "a": [
      "he has to work",
      "because he has to work",
      "work"
     ]
    },
    {
     "q": "What was Ana doing when the message arrived?",
     "a": [
      "having dinner",
      "eating dinner",
      "dining"
     ]
    },
    {
     "q": "Why does Ana not phone tonight?",
     "a": [
      "her battery is low",
      "low battery",
      "she has little battery left"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You phoned a friend, but he or she did not answer. Write a message of 50–80 words: say when you called and who you talked to, give your news about a plan, suggest a new day, and say when you will call again.",
   "sub": "A greeting, one sentence in the past, a reason with porque, a new suggestion, and te llamo or volveré a llamar with a time.",
   "use": [
    "contestar",
    "de mi parte"
   ],
   "model": [
    "Hola, Marta: Te llamé a las seis, pero no estabas en casa y hablé con tu madre. Esta noche no puedo cenar contigo, porque tengo que estudiar para un examen. ¿Quieres venir a mi casa el sábado? Podemos cenar y ver una película. Si no puedes contestar hoy, te llamo mañana por la tarde. Dile hola a tu madre de mi parte. ¡Hasta pronto!",
    "The model gives the reason straight after the bad news (porque…), offers a new day with ¿Quieres…? and closes with the present tense for a promise: te llamo mañana."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Permítame… / Déjame…: formal and informal in one conversation",
  "goal": "Move between a formal exchange with a client and an informal aside to a colleague without carrying the wrong words across.",
  "can": [
   "Offer, introduce and ask formally with permítame and ¿le importaría…?",
   "Do the same things informally with déjame, quiero que conozcas and oye",
   "Switch opener, verb and vocabulary together when you turn from one person to the other"
  ],
  "words": [
   [
    "permítame…",
    "allow me to… (formal)",
    "phrase"
   ],
   [
    "perdone que le moleste",
    "I'm sorry to trouble you (formal)",
    "phrase"
   ],
   [
    "lamentar",
    "to regret, to be sorry about",
    "v"
   ],
   [
    "la interrupción",
    "interruption",
    "n"
   ],
   [
    "haga el favor de…",
    "please… (formal)",
    "phrase"
   ],
   [
    "indicar el camino",
    "to show the way",
    "phrase"
   ],
   [
    "la encargada",
    "person in charge, manager (woman)",
    "n"
   ],
   [
    "atender",
    "to attend to, to serve",
    "v"
   ],
   [
    "ir con retraso",
    "to be running late",
    "phrase"
   ],
   [
    "la sala de espera",
    "waiting room",
    "n"
   ],
   [
    "el informe",
    "report",
    "n"
   ],
   [
    "echar una mano",
    "to lend a hand (informal)",
    "phrase"
   ],
   [
    "echar la bronca",
    "to tell somebody off (informal)",
    "phrase"
   ],
   [
    "¡qué rollo!",
    "how annoying!, what a hassle! (informal)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register shift: permítame, ¿le importaría…? beside déjame, oye, ¡qué rollo!",
   "summary": "One act, two registers: Permítame presentarle a mi familia (Let me introduce you to my family) and Quiero que conozcas a mi familia (I want you to meet my family).",
   "body": [
    "You already match **tú** and **usted** with their verbs. The next step is to notice that the whole sentence changes plan. Formally you ask leave to act: **Permítame presentarle a mi familia.** Informally you can simply say what you want: **Quiero que conozcas a mi familia.**",
    "**Permítame** and **déjame** are a pair. In these examples both take an infinitive, with the other person’s pronoun on the end: compare **Permítame presentarle a mi amigo Yamada** with **Déjame llevarte la maleta**. The first verb and the pronoun (**-le**, **-te**) move together.",
    "A formal request is often wrapped more than once. **Perdone que le moleste, ¿le importaría indicarme el camino hasta la estación?** apologises first, then uses the conditional, and only then names the action. To someone close, one short wrapping is enough: **¿Te importaría ayudarme?**",
    "A polite formula does not always sound polite. **Haga el favor de encender la luz** is translated as a plain “Please turn on the light”, but in **Hazme el favor de callarte** (Do me a favor and shut up) the same wording shows impatience. Listen to what is being asked, not only to the formula.",
    "Some words belong to one side. **Lamento la interrupción** suits the client; **¡Qué rollo!** and **Me van a echar la bronca** suit the colleague beside you. When you turn your head, change the opener (**perdone** to **oye**), the verb and these words all at once."
   ],
   "ex": [
    [
     "Permítame presentarle a mi familia.",
     "Let me introduce you to my family."
    ],
    [
     "Quiero que conozcas a mi familia.",
     "I want you to meet my family."
    ],
    [
     "Perdone que le moleste, ¿le importaría indicarme el camino hasta la estación?",
     "I'm sorry to trouble you, but could you tell me the way to the station?"
    ],
    [
     "Déjame llevarte la maleta.",
     "Let me carry your suitcase for you."
    ],
    [
     "Lamento la interrupción.",
     "Sorry for the interruption."
    ],
    [
     "Me van a echar la bronca.",
     "I'll get told off."
    ]
   ],
   "drills": [
    [
     "To a client, with permítame: Let me introduce you to my family.",
     [
      "Permítame presentarle a mi familia."
     ]
    ],
    [
     "To a close friend, with quiero que…: I want you to meet my family.",
     [
      "Quiero que conozcas a mi familia."
     ]
    ],
    [
     "To a friend, with déjame: Let me carry your suitcase for you.",
     [
      "Déjame llevarte la maleta."
     ]
    ],
    [
     "Rewrite for a stranger you call usted: ¿Te importaría ayudarme?",
     [
      "¿Le importaría ayudarme?",
      "¿Le importaría a usted ayudarme?"
     ]
    ],
    [
     "To a formal visitor, with lamentar: Sorry for the interruption.",
     [
      "Lamento la interrupción."
     ]
    ],
    [
     "Aside to a colleague, with echar: I'll get told off.",
     [
      "Me van a echar la bronca."
     ]
    ]
   ],
   "mistake": [
    "Permítame presentarte a mi familia.",
    "Permítame presentarle a mi familia.",
    "Permítame treats the listener as usted, so the pronoun on the second verb must be -le, not -te."
   ]
  },
  "dialogue": {
   "title": "Un cliente en la sala de espera",
   "lines": [
    [
     "A",
     "Buenos días, señor Vega. Perdone que le moleste: la encargada va con retraso. Por favor, siéntese.",
     "Good morning, Mr Vega. I'm sorry to trouble you: the manager is running late. Please sit down."
    ],
    [
     "B",
     "No se preocupe. No tengo ninguna prisa.",
     "Don't worry. I'm in no hurry."
    ],
    [
     "A",
     "Oye, Diego, ¿me echas una mano? Tengo un cliente esperando en la sala de espera.",
     "Hey, Diego, will you give me a hand? I have a client waiting in the waiting room."
    ],
    [
     "C",
     "Ahora no puedo. Si no acabo este informe, me van a echar la bronca.",
     "I can't right now. If I don't finish this report, I'll get told off."
    ],
    [
     "A",
     "¡Qué rollo! Pues déjame usar tu teléfono y llamo yo a la jefa.",
     "What a hassle! Well, let me use your phone and I'll call the boss myself."
    ],
    [
     "C",
     "Venga, toma. Dile que es urgente.",
     "Go on, here you are. Tell her it's urgent."
    ],
    [
     "A",
     "Lamento la interrupción, señor Vega. La encargada le atenderá en cinco minutos. Permítame acompañarle a la sala de reuniones.",
     "Sorry for the interruption, Mr Vega. The manager will see you in five minutes. Allow me to accompany you to the meeting room."
    ],
    [
     "B",
     "Muchas gracias. Es usted muy amable.",
     "Thank you very much. You are very kind."
    ]
   ],
   "qs": [
    {
     "q": "Why must Señor Vega wait?",
     "a": [
      "the manager is running late",
      "the manager is late"
     ]
    },
    {
     "q": "A calls the manager “la encargada” to the client. What does A call her when talking to Diego?",
     "a": [
      "la jefa",
      "jefa",
      "the boss"
     ]
    },
    {
     "q": "What will happen to Diego if he does not finish his report?",
     "a": [
      "he will get told off",
      "he will be told off"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a reception desk. A phone call has just interrupted your talk with an older client, Señor Vega. Apologise to him and offer to accompany him to the meeting room. Then turn to your friend Diego at the next desk and ask him to give you a hand.",
    "criteria": [
     "Uses lamento or perdone, and permítame + infinitive with -le, to the client",
     "Switches to oye or the first name and a tú verb for Diego",
     "Keeps echar una mano for the colleague only"
    ],
    "model": [
     "Lamento la interrupción, señor Vega. Permítame acompañarle a la sala de reuniones. Oye, Diego, ¿me echas una mano?",
     "Sorry for the interruption, Mr Vega. Allow me to accompany you to the meeting room. Hey, Diego, will you give me a hand?"
    ],
    "evidence": [
     "Permítame presentarle a mi familia.",
     "Let me introduce you to my family."
    ]
   },
   {
    "prompt": "You are travelling with your cousin and you are lost. Stop an elderly stranger and ask the way to the station. Then turn to your cousin and say, as you would in the family, that you are both running late and that it is a hassle.",
    "criteria": [
     "Opens with an apology to the stranger and uses le with a conditional request",
     "Drops the formal wrapping completely when speaking to the cousin",
     "Uses an informal reaction such as ¡qué rollo! only to the cousin"
    ],
    "model": [
     "Perdone que le moleste, ¿le importaría indicarme el camino hasta la estación? Oye, vamos con retraso. ¡Qué rollo!",
     "I'm sorry to trouble you, but could you tell me the way to the station? Hey, we're running late. What a hassle!"
    ],
    "evidence": [
     "Perdone que le moleste, ¿le importaría indicarme el camino hasta la estación?",
     "I'm sorry to trouble you, but could you tell me the way to the station?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Se puso, se volvió, se quedó, se hizo: saying “become”",
  "goal": "Say how people and things change, choose a suitable verb for “become”, and name what caused the change.",
  "can": [
   "Describe a reaction, an illness or a colour with ponerse and a deeper change with volverse",
   "Say what state an event left someone in with quedarse, and what someone became with hacerse",
   "Add the cause with a causa de, como resultado de or tanto que"
  ],
  "words": [
   [
    "ponerse nervioso",
    "to get nervous",
    "phrase"
   ],
   [
    "ponerse enfermo",
    "to fall ill",
    "phrase"
   ],
   [
    "ponerse rojo",
    "to turn red",
    "phrase"
   ],
   [
    "volverse loco",
    "to go crazy",
    "phrase"
   ],
   [
    "volverse popular",
    "to become popular",
    "phrase"
   ],
   [
    "quedarse sin",
    "to run out of, to be left without",
    "phrase"
   ],
   [
    "quedarse dormido",
    "to fall asleep",
    "phrase"
   ],
   [
    "sordo",
    "deaf",
    "adj"
   ],
   [
    "hacerse médico",
    "to become a doctor",
    "phrase"
   ],
   [
    "hacerse famoso",
    "to become famous",
    "phrase"
   ],
   [
    "hacerse realidad",
    "to come true",
    "phrase"
   ],
   [
    "convertirse en",
    "to turn into",
    "phrase"
   ],
   [
    "de la noche a la mañana",
    "overnight",
    "phrase"
   ],
   [
    "la conmoción",
    "shock",
    "n"
   ],
   [
    "el semáforo",
    "traffic light",
    "n"
   ],
   [
    "la gasolina",
    "gasoline, petrol",
    "n"
   ]
  ],
  "grammar": {
   "title": "Becoming: ponerse, volverse, quedarse, hacerse and convertirse en",
   "summary": "Spanish has no single verb for “become”: Se quedó sordo como resultado de un accidente means “He went deaf as a result of an accident”.",
   "body": [
    "In the examples **ponerse** + adjective goes with moods, health and colour: **Ellas se pusieron nerviosas** (They became nervous), **Trabajó demasiado y se puso enfermo** (He worked too hard, and became sick), **El semáforo se puso rojo** (The light turned red).",
    "**Volverse** + adjective presents a deeper or more general change: **Ella se volvió loca a causa de la conmoción** (She went mad because of the shock); **La vida se ha vuelto muy dura** (Life has become very hard).",
    "**Quedarse** shows the state that an event leaves behind, often a loss: **Se quedó sordo como resultado de un accidente**. With **sin** it means “run out of”: **Nos hemos quedado sin gasolina**. It also gives the ordinary phrase **quedarse dormido**: **Su discurso duró tanto que uno se quedó dormido** (His speech went on for so long that someone fell asleep).",
    "**Hacerse** goes with professions (**Tom se hizo médico**) and with **rico**, **famoso** and **realidad**: **Mi sueño se hizo realidad** (My dream came true). When one thing turns into another, use **convertirse en** + noun: **A bajas temperaturas, el agua se convierte en hielo.**",
    "These are tendencies, not walls: autumn leaves **se ponen rojas y doradas** in one attested sentence and **se vuelven amarillas** in another. Without the reflexive, the cause becomes the subject and acts on the person: **El ruido me está volviendo loco** (The noise is driving me crazy)."
   ],
   "ex": [
    [
     "Trabajó demasiado y se puso enfermo.",
     "He worked too hard, and became sick."
    ],
    [
     "Ella se volvió loca a causa de la conmoción.",
     "She went mad because of the shock."
    ],
    [
     "Se quedó sordo como resultado de un accidente.",
     "He went deaf as a result of an accident."
    ],
    [
     "Tras su muerte, se hizo famoso.",
     "After his death, he became famous."
    ],
    [
     "A bajas temperaturas, el agua se convierte en hielo.",
     "At low temperatures, water turns to ice."
    ],
    [
     "El ruido me está volviendo loco.",
     "The noise is driving me crazy."
    ]
   ],
   "drills": [
    [
     "Say in Spanish, with ponerse: He worked too hard, and became sick.",
     [
      "Trabajó demasiado y se puso enfermo.",
      "Él trabajó demasiado y se puso enfermo."
     ]
    ],
    [
     "Say in Spanish, with quedarse in the present perfect: We have run out of gasoline.",
     [
      "Nos hemos quedado sin gasolina."
     ]
    ],
    [
     "Say in Spanish, with hacerse in the preterite: My dream came true.",
     [
      "Mi sueño se hizo realidad."
     ]
    ],
    [
     "A man is speaking. Say in Spanish: The noise is driving me crazy.",
     [
      "El ruido me está volviendo loco.",
      "El ruido está volviéndome loco."
     ]
    ],
    [
     "Fill the gap with quedarse in the preterite: ___ sordo como resultado de un accidente. (He went deaf.)",
     [
      "Se quedó"
     ]
    ],
    [
     "Fill the gap with convertirse en in the present: A bajas temperaturas, el agua ___ hielo.",
     [
      "se convierte en"
     ]
    ]
   ],
   "mistake": [
    "Tom se puso médico.",
    "Tom se hizo médico.",
    "Ponerse goes with adjectives for moods, health or colour. For taking up a profession, use hacerse."
   ]
  },
  "dialogue": {
   "title": "¿Sabes algo de Raúl?",
   "lines": [
    [
     "A",
     "¿Sabes algo de Raúl? Hace meses que no lo veo.",
     "Have you heard anything about Raúl? I haven't seen him for months."
    ],
    [
     "B",
     "Su empresa cerró en enero y se quedó sin trabajo.",
     "His company closed in January and he was left without a job."
    ],
    [
     "A",
     "¡Qué mala suerte! Me pone triste escucharlo.",
     "What bad luck! I am sad to hear it."
    ],
    [
     "B",
     "Al principio se puso muy nervioso, pero luego se hizo cocinero.",
     "At first he got very nervous, but then he became a cook."
    ],
    [
     "A",
     "¿Cocinero? ¿Se ha vuelto loco?",
     "A cook? Has he gone crazy?"
    ],
    [
     "B",
     "Al contrario. Abrió un restaurante pequeño que se volvió popular de la noche a la mañana.",
     "On the contrary. He opened a small restaurant that became popular overnight."
    ],
    [
     "A",
     "Entonces, su sueño se ha hecho realidad.",
     "So his dream has come true."
    ],
    [
     "B",
     "Sí, pero trabaja tanto que se queda dormido en la silla.",
     "Yes, but he works so much that he falls asleep in his chair."
    ]
   ],
   "qs": [
    {
     "q": "What happened to Raúl in January?",
     "a": [
      "he lost his job",
      "his company closed",
      "he was left without a job"
     ]
    },
    {
     "q": "What is his new job?",
     "a": [
      "cook",
      "a cook",
      "chef",
      "he is a cook"
     ]
    },
    {
     "q": "What is the bad side of his success?",
     "a": [
      "he works too much",
      "he falls asleep in his chair",
      "he works so much that he falls asleep"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "El pan se hace con harina: explaining a process",
  "goal": "Explain how something is made, step by step, so that the order and the reason for each step are clear.",
  "can": [
   "Name the material with se hace con, se obtiene de and a partir de",
   "Order steps with a continuación, antes de and después de + infinitive, and una vez + participle",
   "Show gradual change with a medida que"
  ],
  "words": [
   [
    "la harina",
    "flour",
    "n"
   ],
   [
    "la levadura",
    "yeast",
    "n"
   ],
   [
    "el trigo",
    "wheat",
    "n"
   ],
   [
    "la masa",
    "dough",
    "n"
   ],
   [
    "el horno",
    "oven",
    "n"
   ],
   [
    "el ingrediente",
    "ingredient",
    "n"
   ],
   [
    "mezclar",
    "to mix",
    "v"
   ],
   [
    "añadir",
    "to add",
    "v"
   ],
   [
    "hervir",
    "to boil",
    "v"
   ],
   [
    "moler",
    "to grind",
    "v"
   ],
   [
    "enfriar",
    "to cool",
    "v"
   ],
   [
    "obtenerse de",
    "to be obtained from",
    "phrase"
   ],
   [
    "a continuación",
    "next, then",
    "phrase"
   ],
   [
    "a medida que",
    "as, while (gradual change)",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Explaining a process: se hace con, antes de añadirla, una vez terminada, a medida que",
   "summary": "Use se + verb for what is done and antes de + infinitive for the order: El pan se hace con harina, agua y levadura means “Bread is made from flour, water and yeast”.",
   "body": [
    "Start with the material. **El pan se hace con harina, agua y levadura** lists ingredients; **La mantequilla se obtiene de la leche** says what a product is obtained from; **El vidrio se hace a partir de arena** names the starting point of a transformation.",
    "Put two steps in order with **antes de** or **después de** + infinitive, and use a pronoun so you do not repeat the noun: **Mary mezcló la levadura con el agua antes de añadirla a la harina y la sal.** Here **-la** is **la levadura**.",
    "**Una vez** + participle closes one step and opens the next, like “once done”. The participle agrees with its noun: **Una vez perdido, el tiempo no se puede recuperar** has **perdido** for **el tiempo**, and a news sentence has **una vez concluidas las lluvias**. So **la masa** gives **una vez terminada**.",
    "**A continuación** announces the next step, as in **¿Qué vamos a hacer a continuación?** **A medida que** is different: two things change together, little by little. **El tiempo va empeorando a medida que avanza el día.**"
   ],
   "ex": [
    [
     "El pan se hace con harina, agua y levadura.",
     "Bread is made from flour, water and yeast."
    ],
    [
     "El vidrio se hace a partir de arena.",
     "Glass is made from sand."
    ],
    [
     "Mary mezcló la levadura con el agua antes de añadirla a la harina y la sal.",
     "Mary mixed the yeast with the water, before adding it to the flour and salt."
    ],
    [
     "Una vez perdido, el tiempo no se puede recuperar.",
     "Once lost, time cannot be recalled."
    ],
    [
     "¿Qué vamos a hacer a continuación?",
     "What are we going to do next?"
    ],
    [
     "El tiempo va empeorando a medida que avanza el día.",
     "The weather is getting worse as the day draws on."
    ]
   ],
   "drills": [
    [
     "Say in Spanish, with hacerse con: Bread is made from flour, water and yeast.",
     [
      "El pan se hace con harina, agua y levadura."
     ]
    ],
    [
     "Say in Spanish, with a partir de: Glass is made from sand.",
     [
      "El vidrio se hace a partir de arena."
     ]
    ],
    [
     "Say in Spanish, with obtenerse: Butter is made from milk.",
     [
      "La mantequilla se obtiene de la leche."
     ]
    ],
    [
     "Fill the gap with añadir and a pronoun for la levadura: Mary mezcló la levadura con el agua antes de ___ a la harina y la sal.",
     [
      "añadirla"
     ]
    ],
    [
     "Fill the gap with the participle of terminar: Una vez ___ la masa, se mete en el horno.",
     [
      "terminada"
     ]
    ],
    [
     "Fill the gap with the phrase for “as” (gradual change): El tiempo va empeorando ___ avanza el día.",
     [
      "a medida que"
     ]
    ]
   ],
   "mistake": [
    "Una vez terminado la masa, se mete en el horno.",
    "Una vez terminada la masa, se mete en el horno.",
    "After una vez the participle agrees with its noun: la masa needs terminada."
   ]
  },
  "dialogue": {
   "title": "¿Me puedes dar la receta?",
   "lines": [
    [
     "A",
     "¡Esta sopa está muy buena! ¿Me puedes dar la receta?",
     "This soup is very good! Can you give me the recipe?"
    ],
    [
     "B",
     "Claro, es muy fácil. Primero hierve un poco de agua.",
     "Of course, it's very easy. First boil some water."
    ],
    [
     "A",
     "¿Y qué hago a continuación?",
     "And what do I do next?"
    ],
    [
     "B",
     "Corta las verduras antes de añadirlas al agua. La sal se añade al final.",
     "Cut the vegetables before adding them to the water. The salt is added at the end."
    ],
    [
     "A",
     "¿Por qué al final?",
     "Why at the end?"
    ],
    [
     "B",
     "Porque, a medida que hierve, la sopa pierde agua. Si la sal se añade antes, es fácil poner demasiada.",
     "Because, as it boils, the soup loses water. If the salt is added earlier, it is easy to put in too much."
    ],
    [
     "A",
     "Entiendo. ¿Y una vez terminada?",
     "I see. And once it is finished?"
    ],
    [
     "B",
     "Una vez terminada, déjala enfriar unos minutos antes de servirla.",
     "Once it is finished, let it cool for a few minutes before serving it."
    ]
   ],
   "qs": [
    {
     "q": "When are the vegetables cut?",
     "a": [
      "before adding them to the water",
      "before they go into the water",
      "before they are added"
     ]
    },
    {
     "q": "Why is the salt added at the end?",
     "a": [
      "the soup loses water as it boils",
      "because the soup loses water",
      "it is easy to put in too much earlier"
     ]
    }
   ]
  },
  "text": {
   "title": "Del trigo al pan",
   "kind": "Article",
   "paras": [
    [
     "El pan se hace con harina, agua, levadura y un poco de sal. La harina, a su vez, se obtiene del trigo: se limpia el grano y, a continuación, se muele. Son ingredientes simples, así que el resultado depende sobre todo del tiempo y de la temperatura.",
     "Bread is made from flour, water, yeast and a little salt. The flour, in turn, is obtained from wheat: the grain is cleaned and then ground. They are simple ingredients, so the result depends above all on time and temperature."
    ],
    [
     "Primero se mezcla la levadura con el agua antes de añadirla a la harina y la sal. Después se trabaja la masa con las manos durante unos diez minutos. Una vez terminada, se deja en un lugar cálido: a medida que pasa el tiempo, la levadura produce gas y la masa crece.",
     "First the yeast is mixed with the water before it is added to the flour and the salt. Then the dough is worked by hand for about ten minutes. Once finished, it is left in a warm place: as time passes, the yeast produces gas and the dough grows."
    ],
    [
     "Cuando la masa es el doble de grande, se mete en el horno, que ya debe estar muy caliente. Después de sacar el pan, hay que dejarlo enfriar antes de cortarlo. Es quizás el paso más difícil, porque a esas alturas toda la casa huele a pan.",
     "When the dough is twice as big, it is put in the oven, which must already be very hot. After taking the bread out, you have to let it cool before cutting it. It is perhaps the hardest step, because by that point the whole house smells of bread."
    ]
   ],
   "qs": [
    {
     "q": "What does the result mainly depend on?",
     "a": [
      "time and temperature",
      "the time and the temperature"
     ]
    },
    {
     "q": "What makes the dough grow?",
     "a": [
      "gas produced by the yeast",
      "the yeast produces gas",
      "gas",
      "the yeast"
     ]
    },
    {
     "q": "Why does the writer call the last step the hardest?",
     "a": [
      "the house smells of bread",
      "because the bread smells so good",
      "you want to eat it but must wait"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A cooking page for beginners asks for a simple recipe or an explanation of how a product is made. Explain the process in 100–150 words: ingredients or materials, the steps in order, and the reason for at least one step.",
   "sub": "Se + verb for the steps, antes de or después de + infinitive with a pronoun, una vez + participle, a continuación, and one reason with porque or así que.",
   "use": [
    "a continuación",
    "el horno",
    "a medida que"
   ],
   "model": [
    "Los ingredientes necesarios para esta tarta de manzana son harina, azúcar, leche, dos huevos y tres manzanas. Primero se calienta el horno a 180 grados, porque debe estar caliente cuando entre la tarta. Mientras se calienta, se lavan las manzanas y se cortan en dados. A continuación, se mezcla la harina con el azúcar antes de añadir los huevos y la leche. Una vez mezclado todo, se añaden las manzanas y se mete la tarta en el horno durante unos cuarenta minutos. No hay que abrir la puerta antes de tiempo, porque la temperatura baja rápidamente. Después de sacarla, es mejor dejarla enfriar: a medida que se enfría, resulta más fácil cortarla. Se puede servir con una taza de café.",
    "The model gives a reason for the steps that need one (why the oven is heated first, why the door stays closed, why the cake must cool) instead of only listing actions."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal complaint, informal grumble: one problem in two registers",
  "goal": "Argue a complaint in formal Spanish, voice the same frustration informally to a friend, and hear what a polite formula really implies.",
  "can": [
   "Build a formal complaint with nouns and solicito que + subjunctive: Le escribo para expresarle mi insatisfacción",
   "Grumble idiomatically to a friend: estar hasta las narices, es la gota que colma el vaso",
   "Recognise politeness used as delay, warning or sarcasm: Apreciamos su paciencia; Gracias por señalar lo que es obvio"
  ],
  "words": [
   [
    "la insatisfacción",
    "dissatisfaction",
    "n"
   ],
   [
    "solicitar",
    "to request (formal)",
    "v"
   ],
   [
    "recalcar",
    "to stress, to emphasise",
    "v"
   ],
   [
    "con respecto a",
    "with respect to, regarding",
    "prep"
   ],
   [
    "lo anterior",
    "the above, the aforementioned (formal)",
    "phrase"
   ],
   [
    "el asunto",
    "matter",
    "n"
   ],
   [
    "aclarar",
    "to clarify",
    "v"
   ],
   [
    "apreciar",
    "to appreciate",
    "v"
   ],
   [
    "lo antes posible",
    "as soon as possible",
    "phrase"
   ],
   [
    "agotarse",
    "to run out",
    "v"
   ],
   [
    "así pues",
    "therefore (formal)",
    "phrase"
   ],
   [
    "dimitir",
    "to resign",
    "v"
   ],
   [
    "estar hasta las narices de",
    "to be fed up with (colloquial)",
    "phrase"
   ],
   [
    "la gota que colma el vaso",
    "the last straw",
    "phrase"
   ],
   [
    "¿se te ha ido la pinza?",
    "are you out of your mind? (colloquial)",
    "phrase"
   ],
   [
    "maldito",
    "damned",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Complaining across registers: solicito que…, debo recalcar que… / estoy hasta las narices",
   "summary": "Formal Spanish can turn the feeling into a noun: Le escribo para expresarle mi insatisfacción means “I am writing to express my dissatisfaction”.",
   "body": [
    "In a formal complaint the feeling becomes a **noun**, something you hand over calmly: **Le escribo para expresarle mi insatisfacción.** To people you know, the same feeling is a picture: **Estamos hasta las narices de tus lamentos** (We’re fed up with your complaining). Changing **tus** to **sus** would not make the second sentence formal; the whole idea has to be rebuilt.",
    "Formal argument also shows its joints. **Con respecto a lo anterior, debo recalcar que no he tenido nada que ver en ese asunto** links back, announces the emphasis and then makes the point. The demand follows **así pues**, with **solicito que** + subjunctive, as in this official letter: **Así pues, solicito también que se realice un buen repaso a todos estos servicios**… To a friend, the same demand appears as advice: **Deberías pedir que te devolvieran el dinero.**",
    "Register is built from several parts, and they can be mixed on purpose. **Agradecería cualquier información que puedas enviarnos** joins the courteous conditional **agradecería** to a **tú** verb, **puedas**: careful but not distant.",
    "Read what a formula does, not only what it says. A company that writes **Apreciamos su paciencia** (We appreciate your patience) may be telling you to go on waiting. **Mi paciencia se está agotando** (I’m running out of patience) states a fact, yet it can work as a warning. **Gracias por señalar lo que es obvio** (Thanks for pointing out the obvious) is hardly thanks at all."
   ],
   "ex": [
    [
     "Le escribo para expresarle mi insatisfacción.",
     "I am writing to express my dissatisfaction."
    ],
    [
     "Con respecto a lo anterior, debo recalcar que no he tenido nada que ver en ese asunto.",
     "With respect to the aforementioned, I must stress that I've had nothing to do with that issue."
    ],
    [
     "Permítame que se lo aclare.",
     "Let me just clarify that."
    ],
    [
     "Estamos hasta las narices de tus lamentos.",
     "We're fed up with your complaining."
    ],
    [
     "Deberías pedir que te devolvieran el dinero.",
     "You should ask for a refund."
    ],
    [
     "Gracias por señalar lo que es obvio.",
     "Thanks for pointing out the obvious."
    ]
   ],
   "drills": [
    [
     "Open a formal letter of complaint to someone you call usted: I am writing to express my dissatisfaction.",
     [
      "Le escribo para expresarle mi insatisfacción.",
      "Le escribo para expresar mi insatisfacción."
     ]
    ],
    [
     "In a tense meeting, to someone you call usted, with permítame que: Let me just clarify that.",
     [
      "Permítame que se lo aclare."
     ]
    ],
    [
     "Give a controlled warning, with mi paciencia and agotarse: I'm running out of patience.",
     [
      "Mi paciencia se está agotando.",
      "Mi paciencia está agotándose."
     ]
    ],
    [
     "Fill the gap with reparar in the right form: Así pues, solicito que se ___ la lavadora lo antes posible.",
     [
      "repare"
     ]
    ],
    [
     "To a friend, with pedir que + devolver: You should ask for a refund.",
     [
      "Deberías pedir que te devolvieran el dinero.",
      "Deberías pedir que te devuelvan el dinero."
     ]
    ],
    [
     "To a close friend with a wild idea, with the idiom of the unit: Are you out of your mind?",
     [
      "¿Se te ha ido la pinza?"
     ]
    ]
   ],
   "mistake": [
    "Solicito que se repara la lavadora.",
    "Solicito que se repare la lavadora.",
    "Solicitar que asks for something that has not happened yet, so the next verb is subjunctive, as in solicito también que se realice un buen repaso."
   ]
  },
  "dialogue": {
   "title": "Apreciamos su paciencia",
   "lines": [
    [
     "A",
     "Buenos días. Llamo con respecto a mi lavadora. Ya les escribí la semana pasada para expresarles mi insatisfacción, y todavía no he recibido ninguna respuesta.",
     "Good morning. I am calling with regard to my washing machine. I already wrote to you last week to express my dissatisfaction, and I still have not received any answer."
    ],
    [
     "B",
     "Lamentamos el retraso, señora. Estamos estudiando el asunto. Apreciamos su paciencia.",
     "We regret the delay, madam. We are looking into the matter. We appreciate your patience."
    ],
    [
     "A",
     "¿Has oído, Pablo? «Apreciamos su paciencia». O sea, que siga esperando. ¡Estoy hasta las narices!",
     "Did you hear that, Pablo? “We appreciate your patience.” In other words, go on waiting. I’m fed up!"
    ],
    [
     "C",
     "Vaya decepción. Deberías pedir que te devolvieran el dinero.",
     "What a letdown! You should ask for a refund."
    ],
    [
     "A",
     "Señor, permítame que se lo aclare: mi paciencia se está agotando. Solicito que se me devuelva el dinero lo antes posible.",
     "Sir, let me just clarify that: I’m running out of patience. I request that my money be returned to me as soon as possible."
    ],
    [
     "B",
     "Me temo que, sin el recibo, eso no va a ser posible.",
     "I am afraid that, without the receipt, that is not going to be possible."
    ],
    [
     "A",
     "Debo recalcar que les mandé el recibo con la carta. Le agradecería que la leyera.",
     "I must stress that I sent you the receipt with the letter. I would be grateful if you read it."
    ],
    [
     "C",
     "¿Ni siquiera han leído tu carta? Es la gota que colma el vaso.",
     "They haven’t even read your letter? It’s the last straw."
    ]
   ],
   "qs": [
    {
     "q": "How does A interpret “Apreciamos su paciencia”?",
     "a": [
      "she has to go on waiting",
      "keep waiting",
      "it means she should keep waiting"
     ]
    },
    {
     "q": "What does the company say is missing?",
     "a": [
      "the receipt",
      "a receipt"
     ]
    },
    {
     "q": "What does A imply in her last turn?",
     "a": [
      "nobody has read her letter",
      "the company has not read her letter",
      "they did not read the letter"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Something you bought stopped working and the shop has not answered you. Write two texts, about 150 words in all: (1) a formal e-mail to the shop with the facts, one point you stress and a clear request; (2) a short message to a close friend about the same problem.",
   "sub": "E-mail: the feeling as a noun, dated facts, debo recalcar que, solicito que + subjunctive, atentamente. Message: a different structure, not only tú, with at least one colloquial idiom from the unit.",
   "use": [
    "la insatisfacción",
    "lo antes posible",
    "la gota que colma el vaso"
   ],
   "model": [
    "Estimados señores: Les escribo para expresarles la insatisfacción que me ha causado su servicio. El 3 de marzo compré en su tienda una lavadora que, una semana más tarde, dejó de funcionar. Desde entonces les he llamado tres veces sin obtener ninguna respuesta. Debo recalcar que ya les envié una copia del recibo. Así pues, solicito que se repare la lavadora lo antes posible o que, en caso contrario, se me devuelva el dinero. Les agradecería que me contestaran por escrito antes del viernes. Quedo a la espera de su respuesta y les doy las gracias de antemano por su atención. Atentamente, Marta Ruiz. Mensaje a un amigo: Diego, ¿te acuerdas de la maldita lavadora? Pues sigue sin funcionar, y los de la tienda, ni una palabra. Tres llamadas y nada. ¡Es la gota que colma el vaso! Estoy hasta las narices, así que esta tarde voy a hablar con el encargado. ¿Me acompañas?",
    "The two texts share facts but not sentences: the e-mail reports and requests (solicito que se repare), while the message reacts, drops a verb (los de la tienda, ni una palabra) and ends with an invitation."
   ]
  },
  "situations": [
   {
    "prompt": "You are on the phone to a company about a broken washing machine, and your flatmate Pablo is sitting beside you. Tell the employee, formally, that you want to clarify something and that your patience is running out; then cover the phone and tell Pablo how fed up you really are.",
    "criteria": [
     "Uses permítame que or an equally formal opening to the employee",
     "Expresses the warning as a controlled statement, not an insult",
     "Uses a colloquial idiom such as estar hasta las narices only with Pablo"
    ],
    "model": [
     "Permítame que se lo aclare: mi paciencia se está agotando. Pablo, estoy hasta las narices de esta maldita lavadora.",
     "Let me just clarify that: I’m running out of patience. Pablo, I’m fed up with this damned washing machine."
    ],
    "evidence": [
     "Permítame que se lo aclare.",
     "Let me just clarify that."
    ]
   },
   {
    "prompt": "In a formal meeting the director has linked you to a decision you had no part in. Reply to her, linking back to what was said and stressing that you had nothing to do with the matter. Right afterwards, in the corridor, a close colleague suggests that you resign in protest; react jokingly that he must be out of his mind.",
    "criteria": [
     "Links back formally, e.g. con respecto a lo anterior, and announces the emphasis with debo recalcar que",
     "Denies involvement with no tener nada que ver",
     "Switches to a colloquial tú reaction such as ¿se te ha ido la pinza? with the colleague"
    ],
    "model": [
     "Con respecto a lo anterior, debo recalcar que no he tenido nada que ver en ese asunto. ¿Dimitir yo? ¿Se te ha ido la pinza?",
     "With respect to the aforementioned, I must stress that I've had nothing to do with that issue. Me, resign? Are you out of your mind?"
    ],
    "evidence": [
     "Con respecto a lo anterior, debo recalcar que no he tenido nada que ver en ese asunto.",
     "With respect to the aforementioned, I must stress that I've had nothing to do with that issue."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Con pelos y señales: idioms and what they imply",
  "goal": "Use common Spanish idioms with the right grammar around them, and read the judgement a speaker hides inside one.",
  "can": [
   "Inflect the verb and leave the image alone: tiré la toalla, no tires la toalla",
   "Put the person in the right slot: hice el ridículo, ¿me estás tomando el pelo?, se me han pegado las sábanas",
   "Infer criticism or advice that is not stated: ¡No tienes abuela!, En boca cerrada no entran moscas"
  ],
  "words": [
   [
    "tirar la toalla",
    "to throw in the towel, to give up",
    "phrase"
   ],
   [
    "meter la pata",
    "to goof, to put one’s foot in it",
    "phrase"
   ],
   [
    "por los pelos",
    "only just; that was a close call",
    "phrase"
   ],
   [
    "tomar el pelo a",
    "to kid, to pull somebody’s leg",
    "phrase"
   ],
   [
    "salirse con la suya",
    "to get away with it",
    "phrase"
   ],
   [
    "con dos dedos de frente",
    "in one’s right mind, with any sense",
    "phrase"
   ],
   [
    "no tener abuela",
    "to be full of oneself (ironic)",
    "phrase"
   ],
   [
    "coger el toro por los cuernos",
    "to take the bull by the horns",
    "phrase"
   ],
   [
    "ir directo al grano",
    "to come straight to the point",
    "phrase"
   ],
   [
    "con pelos y señales",
    "in full detail",
    "phrase"
   ],
   [
    "hacer el ridículo",
    "to make a fool of oneself",
    "phrase"
   ],
   [
    "se mordió la lengua",
    "he held his tongue",
    "phrase"
   ],
   [
    "ir de mal en peor",
    "to get worse and worse",
    "phrase"
   ],
   [
    "al pie de la letra",
    "to the letter",
    "phrase"
   ],
   [
    "se me han pegado las sábanas",
    "I overslept",
    "phrase"
   ],
   [
    "en boca cerrada no entran moscas",
    "silence is golden; a closed mouth catches no flies",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Idioms at work: fixed image, moving verb, hidden judgement",
   "summary": "The verb changes and the image stays fixed: Tiré la toalla (I gave up), No tires la toalla (Don’t give up!).",
   "body": [
    "In these idioms the **image is fixed** and the **verb is alive**. **Tiré la toalla** and **No tires la toalla** change tense, mood and person, but always keep **la toalla**. Fit the verb to your sentence, and do not swap the noun for a synonym.",
    "What differs from idiom to idiom is **where the person goes**. The person can be the subject (**Hice el ridículo**, I made a fool of myself); the one affected, shown by a pronoun (**¿Me estás tomando el pelo?**, Are you kidding me?); or a pronoun beside **se**, while the thing is the subject: **Lo siento, pero se me han pegado las sábanas** has a plural verb because of **las sábanas**.",
    "Idioms let a speaker **judge without saying so**. **Nadie con dos dedos de frente caminaría por este bosque llegada la noche** is about a wood, but it also calls anyone who walks there at night a fool. **¡No tienes abuela!** (You’re full of yourself) hints that you praise yourself because you have no grandmother to do it for you.",
    "A proverb can work as advice or as an excuse, and the listener supplies the link. **En boca cerrada no entran moscas** may mean “say nothing” or “that is why I said nothing”. In **Iré directo al grano. Estás despedida** (I’ll come straight to the point. You’re fired) the idiom warns the listener that a blow is coming.",
    "In much of Latin America the verb coger is vulgar, so keep “coger el toro por los cuernos” for Spain."
   ],
   "ex": [
    [
     "No tires la toalla.",
     "Don't give up!"
    ],
    [
     "Hice el ridículo.",
     "I made a fool of myself."
    ],
    [
     "¿Me estás tomando el pelo?",
     "Are you kidding me?"
    ],
    [
     "Lo siento, pero se me han pegado las sábanas.",
     "I'm sorry, I overslept."
    ],
    [
     "Nadie con dos dedos de frente caminaría por este bosque llegada la noche.",
     "No one in their right mind would walk in those woods at night."
    ],
    [
     "Él describió con pelos y señales lo que ocurrió.",
     "He described exactly what happened."
    ]
   ],
   "drills": [
    [
     "Encourage a friend, with the idiom: Don't throw in the towel.",
     [
      "No tires la toalla."
     ]
    ],
    [
     "Say with the idiom: I made a fool of myself.",
     [
      "Hice el ridículo.",
      "He hecho el ridículo."
     ]
    ],
    [
     "React to a friend who cannot be serious, with the pelo idiom and estar + gerund: Are you kidding me?",
     [
      "¿Me estás tomando el pelo?",
      "¿Estás tomándome el pelo?"
     ]
    ],
    [
     "Fill the gap with pegar in the present perfect: Lo siento, pero se me ___ las sábanas.",
     [
      "han pegado"
     ]
    ],
    [
     "Say to a friend: Follow my instructions to the letter.",
     [
      "Sigue mis instrucciones al pie de la letra."
     ]
    ],
    [
     "A friend has spent ten minutes praising his own cooking. Tease him with the idiom about a grandmother.",
     [
      "¡No tienes abuela!",
      "Tú no tienes abuela."
     ]
    ]
   ],
   "mistake": [
    "Se me ha pegado las sábanas.",
    "Se me han pegado las sábanas.",
    "The sheets are the subject, so the verb is plural; the sleeper is only the pronoun me."
   ]
  },
  "dialogue": {
   "title": "¿Qué tal la presentación?",
   "lines": [
    [
     "A",
     "¿Qué tal la presentación? Cuéntamelo todo con pelos y señales.",
     "How did the presentation go? Tell me everything in full detail."
    ],
    [
     "B",
     "Fatal. Se me pegaron las sábanas y llegué a tiempo por los pelos.",
     "Terrible. I overslept and only just arrived on time."
    ],
    [
     "A",
     "Bueno, pero llegaste. ¿Y luego?",
     "Well, but you got there. And then?"
    ],
    [
     "B",
     "Luego metí la pata: creí que el cliente era el camarero y le pedí un café.",
     "Then I put my foot in it: I thought the client was the waiter and I asked him for a coffee."
    ],
    [
     "A",
     "¿Me estás tomando el pelo?",
     "Are you kidding me?"
    ],
    [
     "B",
     "Ojalá. Hice el ridículo delante de todo el mundo. Estuve a punto de tirar la toalla.",
     "I wish. I made a fool of myself in front of everybody. I nearly gave up."
    ],
    [
     "A",
     "No hay que darle más vueltas. Llama al cliente, ve directo al grano y pídele disculpas.",
     "There's no point in dwelling on it any further. Call the client, come straight to the point and apologise to him."
    ],
    [
     "B",
     "Tienes razón: hay que coger el toro por los cuernos. Pero esta vez el café lo pago yo.",
     "You are right: one has to take the bull by the horns. But this time the coffee is on me."
    ]
   ],
   "qs": [
    {
     "q": "How did B put his or her foot in it?",
     "a": [
      "took the client for the waiter",
      "asked the client for a coffee",
      "thought the client was the waiter"
     ]
    },
    {
     "q": "What does A advise?",
     "a": [
      "call the client and apologise",
      "apologise to the client",
      "apologize"
     ]
    },
    {
     "q": "What does “Ojalá” tell A?",
     "a": [
      "it is true",
      "B is not joking",
      "B wishes it were a joke"
     ]
    }
   ]
  },
  "text": {
   "title": "Un compañero sin abuela",
   "kind": "Opinion",
   "paras": [
    [
     "En mi oficina hay un hombre que no tiene abuela. Según él, todo lo que funciona en la empresa es obra suya; lo que va de mal en peor, en cambio, siempre es culpa de los demás.",
     "In my office there is a man who is full of himself. According to him, everything that works in the company is his doing; what is going from bad to worse, on the other hand, is always the fault of others."
    ],
    [
     "El lunes metió la pata ante un cliente importante. Cualquiera con dos dedos de frente habría pedido disculpas. Él no: habló durante una hora de sus propios éxitos y, como siempre, se salió con la suya.",
     "On Monday he put his foot in it in front of an important client. Anyone with any sense would have apologised. Not him: he talked for an hour about his own successes and, as always, got away with it."
    ],
    [
     "Yo me mordí la lengua, porque en boca cerrada no entran moscas. Eso sí, al día siguiente la directora me pidió un informe detallado de la reunión. Seguí sus instrucciones al pie de la letra: lo conté todo con pelos y señales.",
     "I held my tongue, because a closed mouth catches no flies. That said, the next day the director asked me for a detailed report on the meeting. I followed her instructions to the letter: I told everything in full detail."
    ]
   ],
   "qs": [
    {
     "q": "What did the colleague do instead of apologising?",
     "a": [
      "talked about his own successes",
      "he talked about his successes for an hour",
      "praised himself"
     ]
    },
    {
     "q": "What does the last sentence imply for the colleague?",
     "a": [
      "he may not get away with it this time",
      "the director now knows about his mistake",
      "the director will find out"
     ]
    },
    {
     "q": "Which two things the writer does pull in opposite directions?",
     "a": [
      "keeping quiet and reporting everything",
      "staying silent in the meeting and telling everything in the report",
      "holding his tongue and telling the director everything"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Estuvo a punto de…: shifting time and viewpoint in a story",
  "goal": "Tell a story that looks back, looks ahead and enters a character’s thoughts without losing the reader.",
  "can": [
   "Look back and ahead from a past moment: ya había partido, dijo que vendría",
   "Separate an interrupted intention from a near miss: estaba a punto de irme, estuvo a punto de ahogarse",
   "Give a character’s thoughts or the narrator’s comment without “he thought”: ¿Cómo iba a saberlo?, por extraño que parezca"
  ],
  "words": [
   [
    "partir",
    "to leave, to depart",
    "v"
   ],
   [
    "el andén",
    "platform",
    "n"
   ],
   [
    "el anciano",
    "old man",
    "n"
   ],
   [
    "la cerradura",
    "lock",
    "n"
   ],
   [
    "sin dejar rastro",
    "without a trace",
    "phrase"
   ],
   [
    "ahogarse",
    "to drown",
    "v"
   ],
   [
    "atreverse",
    "to dare",
    "v"
   ],
   [
    "han transcurrido",
    "(time) has passed, have gone by",
    "phrase"
   ],
   [
    "el silencio reinó",
    "silence reigned",
    "phrase"
   ],
   [
    "quemarse",
    "to burn, to burn down",
    "v"
   ],
   [
    "desde entonces",
    "since then",
    "phrase"
   ],
   [
    "a la mañana siguiente",
    "the next morning",
    "phrase"
   ],
   [
    "por extraño que parezca",
    "strange to say, strange as it may seem",
    "phrase"
   ],
   [
    "¿cómo iba a saberlo?",
    "how was I supposed to know?",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Narrative viewpoint: ya había partido, dijo que vendría, estuvo a punto de, ¿cómo iba a saberlo?",
   "summary": "From one past moment a story can look back or ahead: Cuando llegué a la estación, mi tren ya había partido means “By the time I got to the station, my train had already left”.",
   "body": [
    "A story needs a **now** in the past. From there, **había** + participle looks back: **Cuando llegué a la estación, mi tren ya había partido.** The time words move too. Seen from inside the story, **ayer** becomes **el día anterior** (**Ella dijo que lo había conocido el día anterior**) and the next morning is **a la mañana siguiente**, as in **A la mañana siguiente, se había ido.**",
    "To look ahead from that same point, use the conditional: in **Dijo que vendría y vino** (He said he would come and he did come), **vendría** was still the future when he spoke, and **vino** brings the story up to it. Until the second verb the reader does not know.",
    "**Estar a punto de** changes meaning with its tense. The imperfect sets a scene that something interrupts: **Estaba a punto de irme cuando llamaste por teléfono.** The preterite closes the episode as a near miss: **Ella estuvo a punto de ahogarse** means that she nearly drowned, but did not.",
    "You can enter a character’s mind without “he thought”. A question such as **¿Cómo iba a saberlo?** (How was I supposed to know?) or **¿Quién se habría atrevido?** (Who would have dared?) expects no answer: it is a defence, or a thought overheard. The narrator can also step in to comment: **Por extraño que parezca, ella de repente desapareció.**"
   ],
   "ex": [
    [
     "Cuando llegué a la estación, mi tren ya había partido.",
     "By the time I got to the station, my train had already left."
    ],
    [
     "Ella dijo que lo había conocido el día anterior.",
     "She said she had met him on the previous day."
    ],
    [
     "Estaba a punto de irme cuando llamaste por teléfono.",
     "I was about to leave when you telephoned."
    ],
    [
     "Ella estuvo a punto de ahogarse.",
     "She came near being drowned."
    ],
    [
     "¿Quién se habría atrevido?",
     "Who would have dared?"
    ],
    [
     "Por extraño que parezca, ella de repente desapareció.",
     "Strange to say, she suddenly disappeared."
    ]
   ],
   "drills": [
    [
     "Look back from the past, with cuando and partir: By the time I got to the station, my train had already left.",
     [
      "Cuando llegué a la estación, mi tren ya había partido."
     ]
    ],
    [
     "Say in Spanish, with venir twice: He said he would come and he did come.",
     [
      "Dijo que vendría y vino.",
      "Él dijo que vendría y vino."
     ]
    ],
    [
     "A near miss, with estar a punto de: She nearly drowned.",
     [
      "Ella estuvo a punto de ahogarse.",
      "Estuvo a punto de ahogarse."
     ]
    ],
    [
     "Fill the gap with estar (I) in the right past tense: ___ a punto de irme cuando llamaste por teléfono.",
     [
      "Estaba"
     ]
    ],
    [
     "Defend yourself with a question, using ir a + saber: How was I supposed to know?",
     [
      "¿Cómo iba a saberlo?",
      "¿Cómo lo iba a saber?"
     ]
    ],
    [
     "Retell years later, changing the time word: «Lo conocí ayer». Ella dijo que lo había conocido ___.",
     [
      "el día anterior"
     ]
    ]
   ],
   "mistake": [
    "Hace años, ella me dijo que lo había conocido ayer.",
    "Hace años, ella me dijo que lo había conocido el día anterior.",
    "Ayer is counted from the moment you are speaking. From a moment inside the story, use el día anterior."
   ]
  },
  "dialogue": {
   "title": "Dijiste que vendrías",
   "lines": [
    [
     "A",
     "Dijiste que vendrías anoche. Te esperé hasta las once.",
     "You said you would come last night. I waited for you until eleven."
    ],
    [
     "B",
     "Lo siento. Estaba a punto de salir cuando llamó mi vecina.",
     "I am sorry. I was about to go out when my neighbour called."
    ],
    [
     "A",
     "¿A esas horas? ¿Qué le había pasado?",
     "At that hour? What had happened to her?"
    ],
    [
     "B",
     "Había roto la cerradura al abrir la puerta y no podía entrar en casa.",
     "She had broken the lock when opening the door and she could not get into her house."
    ],
    [
     "A",
     "¿Y no podía esperar hasta el día siguiente?",
     "And couldn’t it wait until the next day?"
    ],
    [
     "B",
     "¿Cómo iba a esperar? Se había dejado el horno encendido. La cocina estuvo a punto de quemarse.",
     "How could it wait? She had left the oven on. The kitchen nearly burned down."
    ],
    [
     "A",
     "Vale, pero podrías haberme avisado.",
     "All right, but you could have let me know."
    ],
    [
     "B",
     "Iba a hacerlo. Pero cuando por fin volví a casa, pensé que ya te habrías dormido.",
     "I was going to. But when I finally got back home, I thought you would already have fallen asleep."
    ]
   ],
   "qs": [
    {
     "q": "Why could the neighbour’s problem not wait?",
     "a": [
      "the oven was on",
      "she had left the oven on",
      "the kitchen could burn"
     ]
    },
    {
     "q": "Did the kitchen burn down?",
     "a": [
      "no",
      "no, it nearly did",
      "no, but almost"
     ]
    },
    {
     "q": "Why did B not call after getting home?",
     "a": [
      "B thought A was asleep",
      "it was late and A might be asleep",
      "thought A would be asleep"
     ]
    }
   ]
  },
  "text": {
   "title": "Dos tazas de café",
   "kind": "Story",
   "paras": [
    [
     "Aquella noche, cuando llegué a la estación, mi tren ya había partido y el siguiente no saldría hasta la mañana. De repente se apagaron casi todas las luces y reinó el silencio. Estaba a punto de irme cuando vi, al final del andén, a un anciano sentado junto a una maleta.",
     "That night, when I got to the station, my train had already left and the next one would not leave until morning. Suddenly almost all the lights went out and silence reigned. I was about to go when I saw, at the end of the platform, an old man sitting beside a suitcase."
    ],
    [
     "Me dijo que esperaba a su hermana. Se habían despedido allí mismo cuarenta años antes, y ella le había prometido que volvería. ¿Quién se habría atrevido a decirle que esa noche ya no llegaría ningún tren? Yo, desde luego, no. Le di las buenas noches y busqué un hotel.",
     "He told me that he was waiting for his sister. They had said goodbye in that very place forty years before, and she had promised him that she would come back. Who would have dared to tell him that no more trains would arrive that night? Not me, certainly. I said good night to him and looked for a hotel."
    ],
    [
     "A la mañana siguiente, el anciano se había ido sin dejar rastro. Por extraño que parezca, nadie lo había visto. Pero en el banco quedaban dos tazas de café, todavía calientes. Han transcurrido tres años desde entonces, y aún hoy, cuando paso por aquel andén, miro hacia atrás.",
     "The next morning, the old man was gone without a trace. Strange to say, nobody had seen him. But on the bench there were two cups of coffee left, still warm. Three years have passed since then, and even today, when I pass along that platform, I look back."
    ]
   ],
   "qs": [
    {
     "q": "Why did the narrator not tell the old man the truth?",
     "a": [
      "he or she did not dare",
      "the narrator did not dare",
      "did not want to hurt him"
     ]
    },
    {
     "q": "What do the two warm cups suggest?",
     "a": [
      "the sister came",
      "his sister had come",
      "someone had been with him",
      "the old man was not alone"
     ]
    },
    {
     "q": "From which moment are the “forty years before” counted?",
     "a": [
      "from the night at the station",
      "from that night",
      "the night of the story"
     ]
    }
   ]
  }
 }
]);
