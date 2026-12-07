import { advBlock } from './_adv.js';

// Spanish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ES_4 = advBlock('es', 45, [
 {
  "level": "A1",
  "title": "Es muy bonito: describing things",
  "goal": "Describe objects, pets and places by colour, size and quality, and grade the description with muy, bastante, demasiado and un poco.",
  "can": [
   "Describe something with ser + adjective: Ese perro es grande, El Sol es rojo",
   "Grade an adjective with muy, bastante, demasiado and un poco: Era bastante bueno, Está demasiado alto",
   "Ask and say what colour something is: ¿De qué color es esto?"
  ],
  "words": [
   [
    "grande",
    "big, large",
    "adj"
   ],
   [
    "pequeño",
    "small, short",
    "adj"
   ],
   [
    "largo",
    "long",
    "adj"
   ],
   [
    "viejo",
    "old",
    "adj"
   ],
   [
    "nuevo",
    "new",
    "adj"
   ],
   [
    "bonito",
    "pretty, nice",
    "adj"
   ],
   [
    "difícil",
    "difficult",
    "adj"
   ],
   [
    "rojo",
    "red",
    "adj"
   ],
   [
    "azul",
    "blue",
    "adj"
   ],
   [
    "verde",
    "green",
    "adj"
   ],
   [
    "negro",
    "black",
    "adj"
   ],
   [
    "bastante",
    "quite, pretty (fairly)",
    "adv"
   ],
   [
    "demasiado",
    "too (excessively)",
    "adv"
   ],
   [
    "un poco",
    "a bit, a little",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing things: muy, bastante, demasiado, un poco",
   "summary": "An adjective after ser describes a thing, and a word before the adjective says how much: Está demasiado alto means 'It's too loud'.",
   "body": [
    "To say what something is like, use **ser** and an adjective: **Ese perro es grande.** (That dog is big.), **El camino es largo.** (The road is long.), **Este libro es viejo.** (This book is old.). Colours work the same way: **El Sol es rojo.** (The sun is red.). To ask about colour, say **¿De qué color es esto?** (What colour is this?). Spanish puts the adjective after the noun when the two stand together, as in **un gato negro** (a black cat).",
    "The adjective still agrees with the noun it describes, as you learned in the agreement unit: **Esta rosa es muy bonita.** (This rose is very beautiful.) has feminine **bonita**, while **Es muy bonito.** describes a masculine thing. In **Mi familia es pequeña.** (My family is small.) the adjective is feminine because familia is.",
    "To grade an adjective, put a degree word in front of it. **muy** means 'very': **Soy muy pequeño.** (I'm very short.), **Esto es muy grande.** (This is really big.). **bastante** means 'quite' or 'pretty', a good but not extreme degree: **Era bastante bueno.** (It was pretty good.), **Es bastante caro.** (It's pretty expensive.).",
    "**demasiado** means 'too', more than is good: **Está demasiado alto.** (It's too loud.), **Es demasiado rápido.** (It's too fast.), **El riesgo es demasiado grande.** (The risk is too great.). **un poco** means 'a bit': **Es un poco celoso.** (He's a bit jealous.), **Ya es un poco tarde para eso.** (It's already a little late for that.). The degree word always comes before the adjective, never after it.",
    "A colour can also be used as a noun with **el**: **Mi color favorito es el azul.** (My favourite colour is blue.), **El color del esperanto es el verde.** (The colour of Esperanto is green.)."
   ],
   "ex": [
    [
     "Ese perro es grande.",
     "That dog is big."
    ],
    [
     "El camino es largo.",
     "The road is long."
    ],
    [
     "Soy muy pequeño.",
     "I'm very short."
    ],
    [
     "Era bastante bueno.",
     "It was pretty good."
    ],
    [
     "Está demasiado alto.",
     "It's too loud."
    ],
    [
     "Es un poco celoso.",
     "He's a bit jealous."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: That dog is big.",
     [
      "Ese perro es grande."
     ]
    ],
    [
     "Say in Spanish: The road is long.",
     [
      "El camino es largo."
     ]
    ],
    [
     "Say in Spanish: It was pretty good.",
     [
      "Era bastante bueno."
     ]
    ],
    [
     "Say in Spanish: It's too fast.",
     [
      "Es demasiado rápido."
     ]
    ],
    [
     "Say in Spanish: This rose is very beautiful.",
     [
      "Esta rosa es muy bonita."
     ]
    ],
    [
     "Ask in Spanish: What colour is this?",
     [
      "¿De qué color es esto?"
     ]
    ]
   ],
   "mistake": [
    "Esto es grande muy.",
    "Esto es muy grande.",
    "Degree words such as muy, bastante and demasiado go before the adjective, never after it."
   ]
  },
  "dialogue": {
   "title": "En la tienda",
   "lines": [
    [
     "A",
     "¿Tiene esto en otros colores?",
     "Do you have this in other colours?"
    ],
    [
     "B",
     "Sí. Tenemos el rojo y el azul.",
     "Yes. We have the red one and the blue one."
    ],
    [
     "A",
     "¿De qué color es esto?",
     "What colour is this?"
    ],
    [
     "B",
     "Es verde. Es muy bonito.",
     "It's green. It's very nice."
    ],
    [
     "A",
     "Sí, pero es demasiado grande.",
     "Yes, but it's too big."
    ],
    [
     "B",
     "Este es pequeño.",
     "This one is small."
    ],
    [
     "A",
     "Es bastante caro.",
     "It's pretty expensive."
    ],
    [
     "B",
     "Es muy barato.",
     "It is really cheap."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the thing the customer asks about?",
     "a": [
      "green",
      "it is green"
     ]
    },
    {
     "q": "What is wrong with the first item for the customer?",
     "a": [
      "it is too big",
      "too big"
     ]
    },
    {
     "q": "Do the shop assistant and the customer agree about the price?",
     "a": [
      "no",
      "no, the customer thinks it is pretty expensive and the assistant says it is cheap"
     ]
    }
   ]
  },
  "text": {
   "title": "Mi casa",
   "kind": "Story",
   "paras": [
    [
     "Mi familia es pequeña. La casa es grande. Tengo un gato negro y un perro.",
     "My family is small. The house is big. I have a black cat and a dog."
    ],
    [
     "Ese perro es grande. Es muy rápido. El gato es muy pequeño y un poco viejo.",
     "That dog is big. It is very fast. The cat is very small and a bit old."
    ],
    [
     "Mi color favorito es el azul. Mi casa es azul. Es muy bonita.",
     "My favourite colour is blue. My house is blue. It is very pretty."
    ]
   ],
   "qs": [
    {
     "q": "How big is the family?",
     "a": [
      "small"
     ]
    },
    {
     "q": "What colour is the cat?",
     "a": [
      "black"
     ]
    },
    {
     "q": "What colour is the house?",
     "a": [
      "blue"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and one thing in it that you like, for example a pet, a book or a car. Say what colour and size things are, and grade at least two adjectives with muy, bastante, demasiado or un poco.",
   "sub": "A good answer uses ser + adjective for each thing, makes the adjective agree with the noun, puts the degree word before the adjective, and names at least one colour.",
   "use": [
    "grande",
    "bastante",
    "un poco"
   ],
   "model": [
    "La casa es grande. Mi dormitorio es pequeño pero es muy bonito. Tengo un perro. Es negro y es bastante grande. Mi coche es rojo y es un poco viejo. Este libro es muy bueno.",
    "Each sentence describes one thing with ser, the adjectives agree with their nouns, and muy, bastante and un poco each come before the adjective they grade."
   ]
  }
 },
 {
  "level": "A2",
  "title": "¿Quieres venir? Invitations and arrangements",
  "goal": "Invite a friend to do something, suggest a plan, accept or decline with a reason, and fix when you will meet.",
  "can": [
   "Invite with ¿Quieres + infinitive? and ¿Te gustaría + infinitive?: ¿Quieres venir con nosotros?, ¿Te gustaría cenar conmigo esta noche?",
   "Suggest a plan with ¿Por qué no…? and Vayamos…: ¿Por qué no vienes a Boston?, Vayamos juntos al teatro",
   "Accept, decline with a reason and arrange a time: ¡Me parece bien!, Estoy ocupado, así que no puedo ir, Nos vemos esta noche"
  ],
  "words": [
   [
    "venir",
    "to come",
    "v"
   ],
   [
    "cenar",
    "to have dinner",
    "v"
   ],
   [
    "conmigo",
    "with me",
    "phrase"
   ],
   [
    "juntos",
    "together",
    "adj"
   ],
   [
    "ocupado",
    "busy",
    "adj"
   ],
   [
    "el concierto",
    "concert",
    "n"
   ],
   [
    "la piscina",
    "swimming pool",
    "n"
   ],
   [
    "el teatro",
    "theatre",
    "n"
   ],
   [
    "la fiesta",
    "party",
    "n"
   ],
   [
    "la película",
    "film, movie",
    "n"
   ],
   [
    "nos vemos",
    "see you (we'll meet)",
    "phrase"
   ],
   [
    "me encantaría",
    "I'd love to",
    "phrase"
   ],
   [
    "tomar algo",
    "to have a drink",
    "phrase"
   ],
   [
    "esta noche",
    "tonight",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining: ¿Quieres…?, ¿Te gustaría…?, ¿Por qué no…?",
   "summary": "¿Te gustaría cenar conmigo esta noche? means 'Would you like to have dinner with me tonight?': the invitation is a question with an infinitive.",
   "body": [
    "The simplest invitation is **¿Quieres + infinitive?** (Do you want to…?): **¿Quieres venir?** (Do you want to come along?), **¿Quieres venir con nosotros?** (Do you want to come with us?), **¿Quieres ir conmigo al concierto?** (Do you want to go to the concert with me?). Note **conmigo**, the special form of con + mí.",
    "**¿Te gustaría + infinitive?** (Would you like to…?) is softer, because gustaría is the conditional of gustar: **¿Te gustaría cenar conmigo esta noche?** (Would you like to have dinner with me tonight?), **¿Te gustaría ir a tomar algo?** (Would you like to go have a drink?). With a stranger or an older person use **le**: **¿Le gustaría comer algo?** (Would you like anything to eat?).",
    "To suggest a plan, ask **¿Por qué no + present?** (Why don't you…?): **¿Por qué no vienes a Boston?** (Why don't you come to Boston?). A 'let's' suggestion uses **Vayamos** (let's go): **Vayamos juntos al teatro.** (Let's go to the theatre together.), or a tú command: **Ven con nosotros.** (Come along with us.). You can also leave the choice open: **Puedes venir si quieres.** (You may come if you like.).",
    "To accept, say **¡Me parece bien!** (It sounds great!) or **Me encantaría + infinitive** (I'd love to…): **Me encantaría ver la película.** (I'd love to see the movie.). Then fix the time with **Nos vemos + time**: **Nos vemos esta noche.** (See you tonight.), **Nos vemos el lunes.** (See you on Monday.), **Nos vemos en el teatro.** (We'll meet in the theatre.).",
    "To decline politely, give a reason with **así que** (so) or **ahora**: **Estoy ocupado, así que no puedo ir.** (I'm busy, so I can't go.), **Ahora no puedo ir.** (I can't come now.), **No me puedo quedar mucho tiempo.** (I can't stay for long.)."
   ],
   "ex": [
    [
     "¿Quieres venir con nosotros?",
     "Do you want to come with us?"
    ],
    [
     "¿Te gustaría cenar conmigo esta noche?",
     "Would you like to have dinner with me tonight?"
    ],
    [
     "¿Por qué no vienes a Boston?",
     "Why don't you come to Boston?"
    ],
    [
     "Vayamos juntos al teatro.",
     "Let's go to the theatre together."
    ],
    [
     "Estoy ocupado, así que no puedo ir.",
     "I'm busy, so I can't go."
    ],
    [
     "Nos vemos esta noche.",
     "See you tonight."
    ]
   ],
   "drills": [
    [
     "Invite a friend in Spanish: Do you want to come with us?",
     [
      "¿Quieres venir con nosotros?"
     ]
    ],
    [
     "Ask a friend softly in Spanish: Would you like to have dinner with me tonight?",
     [
      "¿Te gustaría cenar conmigo esta noche?"
     ]
    ],
    [
     "Suggest in Spanish: Why don't you come to Boston?",
     [
      "¿Por qué no vienes a Boston?"
     ]
    ],
    [
     "Suggest in Spanish: Let's go to the theatre together.",
     [
      "Vayamos juntos al teatro."
     ]
    ],
    [
     "Decline in Spanish: I'm busy, so I can't go.",
     [
      "Estoy ocupado, así que no puedo ir."
     ]
    ],
    [
     "Arrange in Spanish: See you tonight.",
     [
      "Nos vemos esta noche."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Una invitación",
   "lines": [
    [
     "A",
     "¿Quieres ir conmigo al concierto?",
     "Do you want to go to the concert with me?"
    ],
    [
     "B",
     "Estoy ocupado, así que no puedo ir.",
     "I'm busy, so I can't go."
    ],
    [
     "A",
     "¿Te gustaría cenar conmigo?",
     "Would you like to have dinner with me?"
    ],
    [
     "B",
     "¡Me parece bien!",
     "It sounds great!"
    ],
    [
     "A",
     "¿Por qué no vienes a mi casa a las ocho?",
     "Why don't you come to my house at eight?"
    ],
    [
     "B",
     "Me encantaría. ¿Puedo ir con mi hermana?",
     "I'd love to. Can I come with my sister?"
    ],
    [
     "A",
     "Sí, claro. Nos vemos esta noche.",
     "Yes, of course. See you tonight."
    ],
    [
     "B",
     "Vale, nos vemos.",
     "OK, see you."
    ]
   ],
   "qs": [
    {
     "q": "Why can't B go to the concert?",
     "a": [
      "B is busy",
      "busy"
     ]
    },
    {
     "q": "What does A suggest instead?",
     "a": [
      "dinner at A's house at eight",
      "dinner"
     ]
    },
    {
     "q": "Who does B want to bring?",
     "a": [
      "B's sister",
      "the sister"
     ]
    }
   ]
  },
  "text": {
   "title": "Un mensaje de Marta",
   "kind": "Letter",
   "paras": [
    [
     "Hola, Ana. El sábado es mi cumpleaños. ¿Quieres venir a mi casa?",
     "Hi, Ana. Saturday is my birthday. Do you want to come to my house?"
    ],
    [
     "La fiesta es a las ocho. Vamos a cenar y después vamos a bailar. ¿Te gustaría venir con tu hermano?",
     "The party is at eight. We are going to have dinner and afterwards we are going to dance. Would you like to come with your brother?"
    ],
    [
     "Si no puedes venir, no hay problema. Nos vemos el lunes en la escuela. Un abrazo, Marta.",
     "If you can't come, no problem. See you on Monday at school. A hug, Marta."
    ]
   ],
   "qs": [
    {
     "q": "What is Marta celebrating?",
     "a": [
      "her birthday"
     ]
    },
    {
     "q": "At what time does the party start?",
     "a": [
      "at eight",
      "eight o'clock"
     ]
    },
    {
     "q": "When will they see each other if Ana cannot come?",
     "a": [
      "on Monday at school",
      "Monday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message inviting a friend to do something this weekend. Say what, where and when, and offer a second option in case they cannot come. Finish by arranging when you will see each other.",
   "sub": "A good answer has an invitation with ¿Quieres…? or ¿Te gustaría…?, a time and place, a second suggestion with si or ¿Por qué no…?, and a closing nos vemos.",
   "use": [
    "venir",
    "esta noche",
    "nos vemos"
   ],
   "model": [
    "Hola, Tom. ¿Quieres venir conmigo al concierto esta noche? Es a las nueve. Si no puedes, ¿te gustaría cenar conmigo el sábado? Me encantaría ir juntos al teatro después. Nos vemos esta noche.",
    "The message invites with ¿Quieres…?, gives the time, offers a second plan with si and ¿te gustaría…?, and closes by arranging the meeting with nos vemos."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Si llueve, me quedo: real conditions",
  "goal": "State a real condition and its consequence, choosing the present after si and a present, future or command in the main clause.",
  "can": [
   "Build a real condition with si + present: Me quedaré si llueve, ¿Qué harás si llueve?",
   "Choose the main clause: future, present or a command: Si te vas ahora, estarás en Boston mañana por la tarde; Si vas al cine, llévate a tu hermana",
   "Put the si-clause first or last: Puedes venir si quieres"
  ],
  "words": [
   [
    "llover",
    "to rain",
    "v"
   ],
   [
    "quedarse",
    "to stay",
    "v"
   ],
   [
    "pronto",
    "early, soon",
    "adv"
   ],
   [
    "evitar",
    "to avoid",
    "v"
   ],
   [
    "el tráfico",
    "traffic",
    "n"
   ],
   [
    "la hora punta",
    "rush hour",
    "n"
   ],
   [
    "la multa",
    "fine (penalty)",
    "n"
   ],
   [
    "hacer caso",
    "to pay attention, to heed",
    "phrase"
   ],
   [
    "prometer",
    "to promise",
    "v"
   ],
   [
    "perdonar",
    "to forgive",
    "v"
   ],
   [
    "el pasaporte",
    "passport",
    "n"
   ],
   [
    "tener éxito",
    "to succeed",
    "phrase"
   ],
   [
    "el extranjero",
    "abroad, foreign country",
    "n"
   ],
   [
    "los detalles",
    "details",
    "n"
   ]
  ],
  "grammar": {
   "title": "Real conditions: si + present, then present, future or command",
   "summary": "Me quedaré si llueve means 'I'll stay if it rains': the si-clause takes the present even though the whole sentence is about the future.",
   "body": [
    "A real condition says what will happen if something is the case. After **si** Spanish uses the present indicative, never the future and never the subjunctive: **Me quedaré si llueve.** (I'll stay if it rains.), **¿Qué harás si llueve?** (What'll you do if it rains?). The verb after si is **llueve**, present, while the main verb (quedaré, harás) is future.",
    "The main clause takes the future when the result lies ahead: **Si te vas ahora, estarás en Boston mañana por la tarde.** (If you leave now, you'll be in Boston by tomorrow evening.), **Si quieres más detalles sobre eso, tendrás que preguntar a mi jefe.** (If you want more details about that, you'll have to ask my boss.). It takes the present for a general truth or a possibility: **Si salimos pronto, podemos evitar el tráfico de la hora punta.** (If we leave early, we can avoid the rush-hour traffic.), **Si te vas al extranjero, necesitas tener un pasaporte.** (If you are going abroad, you need to have a passport.).",
    "The main clause can also be a command: **Si vas al cine, llévate a tu hermana.** (If you go to the movies, take your sister with you.), **Si prometes algo, mantén tu palabra.** (If you promise something, keep your word.), **Si esa situación cambia, házmelo saber.** (If that situation changes, let me know.). The si-clause still has the present (vas, prometes, cambia).",
    "The si-clause may come first, followed by a comma, or last with no comma: **Puedes venir si quieres.** (You may come if you like.), **Debes trabajar duro si quieres tener éxito.** (You have to work hard if you want to succeed.). A negative condition simply adds no: **Si no lo intentas, nunca sabrás lo que eres capaz de hacer.** (If you don't try, you'll never know what you can do.).",
    "Real conditions differ from the hypothetical si tuviera… …-ría pattern of the B2 unit: there the situation is imagined or unlikely; here it is a live possibility, so the indicative is used. A warning is a typical real condition: **Si la policía te para, y no haces caso, tendrás una buena multa.** (If the police stop you and you don't pay attention, you'll get a big fine.)."
   ],
   "ex": [
    [
     "Me quedaré si llueve.",
     "I'll stay if it rains."
    ],
    [
     "¿Qué harás si llueve?",
     "What'll you do if it rains?"
    ],
    [
     "Si salimos pronto, podemos evitar el tráfico de la hora punta.",
     "If we leave early, we can avoid the rush-hour traffic."
    ],
    [
     "Si te vas ahora, estarás en Boston mañana por la tarde.",
     "If you leave now, you'll be in Boston by tomorrow evening."
    ],
    [
     "Si te vas al extranjero, necesitas tener un pasaporte.",
     "If you are going abroad, you need to have a passport."
    ],
    [
     "Si vas al cine, llévate a tu hermana.",
     "If you go to the movies, take your sister with you."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: I'll stay if it rains.",
     [
      "Me quedaré si llueve."
     ]
    ],
    [
     "Ask a friend in Spanish: What will you do if it rains?",
     [
      "¿Qué harás si llueve?"
     ]
    ],
    [
     "Say in Spanish: If you leave now, you'll be in Boston by tomorrow evening.",
     [
      "Si te vas ahora, estarás en Boston mañana por la tarde."
     ]
    ],
    [
     "Say in Spanish: If you go to the movies, take your sister with you.",
     [
      "Si vas al cine, llévate a tu hermana."
     ]
    ],
    [
     "Say in Spanish: If we leave early, we can avoid the rush-hour traffic.",
     [
      "Si salimos pronto, podemos evitar el tráfico de la hora punta."
     ]
    ],
    [
     "Tell a friend in Spanish: You can come if you want.",
     [
      "Puedes venir si quieres."
     ]
    ]
   ],
   "mistake": [
    "Me quedaré si lloverá.",
    "Me quedaré si llueve.",
    "After si in a real condition Spanish uses the present (llueve), not the future, even when the main clause is future."
   ]
  },
  "dialogue": {
   "title": "Un fin de semana en Boston",
   "lines": [
    [
     "A",
     "¿Qué harás este fin de semana?",
     "What will you do this weekend?"
    ],
    [
     "B",
     "Si no llueve, voy a Boston. ¿Vienes conmigo?",
     "If it doesn't rain, I'm going to Boston. Are you coming with me?"
    ],
    [
     "A",
     "Me encantaría. ¿Y si llueve?",
     "I'd love to. And if it rains?"
    ],
    [
     "B",
     "Si llueve, nos quedamos en casa y vemos una película.",
     "If it rains, we stay at home and watch a film."
    ],
    [
     "A",
     "Si salimos pronto, podemos evitar el tráfico de la hora punta.",
     "If we leave early, we can avoid the rush-hour traffic."
    ],
    [
     "B",
     "Sí. Y si quieres más detalles, llámame esta noche.",
     "Yes. And if you want more details, call me tonight."
    ],
    [
     "A",
     "Puedes contar conmigo si quieres.",
     "You can count on me if you want."
    ],
    [
     "B",
     "Si esa situación cambia, házmelo saber.",
     "If that situation changes, let me know."
    ]
   ],
   "qs": [
    {
     "q": "Under what condition will B go to Boston?",
     "a": [
      "if it doesn't rain",
      "if it does not rain"
     ]
    },
    {
     "q": "What will they do if it rains?",
     "a": [
      "stay at home and watch a film",
      "watch a film at home"
     ]
    },
    {
     "q": "Why does A want to leave early?",
     "a": [
      "to avoid the rush-hour traffic",
      "to avoid traffic"
     ]
    }
   ]
  },
  "text": {
   "title": "Consejos para el viaje",
   "kind": "Article",
   "paras": [
    [
     "Si vas a viajar al extranjero, necesitas tener un pasaporte. Si no lo tienes, no puedes salir del país.",
     "If you are going to travel abroad, you need to have a passport. If you don't have one, you can't leave the country."
    ],
    [
     "Si vas en coche, sal pronto: si sales pronto, puedes evitar el tráfico de la hora punta. Si la policía te para, y no haces caso, tendrás una buena multa.",
     "If you go by car, leave early: if you leave early, you can avoid the rush-hour traffic. If the police stop you and you don't pay attention, you'll get a big fine."
    ],
    [
     "¿Qué harás si llueve? Si llueve, puedes ir a un museo o al cine. Y si tienes un problema, llámame.",
     "What will you do if it rains? If it rains, you can go to a museum or to the cinema. And if you have a problem, call me."
    ]
   ],
   "qs": [
    {
     "q": "What do you need if you travel abroad?",
     "a": [
      "a passport"
     ]
    },
    {
     "q": "What happens if the police stop you and you ignore them?",
     "a": [
      "you get a big fine",
      "a fine"
     ]
    },
    {
     "q": "What can you do if it rains?",
     "a": [
      "go to a museum or the cinema",
      "museum or cinema"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is visiting your city next weekend. Write them a message (50–80 words) with advice: what to do if it rains, what to do if they have little time, and where to eat if they want to eat well. Use si + present in every piece of advice.",
   "sub": "A good answer has four or five real conditions with si + present, main clauses in the present, future or a command, and the si-clause both first and last at least once.",
   "use": [
    "pronto",
    "evitar",
    "el tráfico"
   ],
   "model": [
    "¡Hola, Ana! Si sales pronto de casa, puedes evitar el tráfico de la hora punta. Si llueve el sábado, podemos ir al museo. Si tienes poco tiempo, visita solo el centro, porque todo está muy cerca. Te llevaré a un restaurante muy bueno al lado de la plaza si quieres comer bien. Y si tienes algún problema, llámame. ¡Hasta el sábado!",
    "Every condition keeps the present after si, and the main clauses vary between present (puedes, podemos), future (te llevaré) and a command (visita, llámame); one si-clause comes last."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Fue ella la que me lo dijo: emphasis and clefts",
  "goal": "Put the spotlight on one part of a sentence with ser + el que / quien, lo que… es… and es aquí donde….",
  "can": [
   "Emphasise a person with ser + pronoun + el/la que or quien: Fue ella la que me lo dijo, Fue Janet quien ganó el primer premio",
   "Front an action or need with lo que… es/fue…: Lo que hiciste fue deshonesto, Lo que necesitamos ahora es un descanso",
   "Emphasise a place or reason with es aquí donde and es por eso que: Es aquí donde suelen cenar"
  ],
  "words": [
   [
    "iniciar",
    "to start, to initiate",
    "v"
   ],
   [
    "deshonesto",
    "dishonest",
    "adj"
   ],
   [
    "el descanso",
    "rest, break",
    "n"
   ],
   [
    "pulsar",
    "to press, to push (a button)",
    "v"
   ],
   [
    "el botón",
    "button",
    "n"
   ],
   [
    "el premio",
    "prize",
    "n"
   ],
   [
    "educar",
    "to raise, to educate",
    "v"
   ],
   [
    "medir",
    "to measure",
    "v"
   ],
   [
    "el nivel",
    "level",
    "n"
   ],
   [
    "el aceite",
    "oil",
    "n"
   ],
   [
    "dejar en paz",
    "to leave alone, to leave in peace",
    "phrase"
   ],
   [
    "lo único",
    "the only thing",
    "phrase"
   ],
   [
    "injusto",
    "unfair",
    "adj"
   ],
   [
    "la censura",
    "criticism, censure",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: fue ella la que…, lo que… es…, es aquí donde…",
   "summary": "Fue ella la que me lo dijo means 'It was her that told me': ser picks out the person, and la que carries the rest of the sentence.",
   "body": [
    "To stress who did something, Spanish splits the sentence in two with **ser**: **Fue ella la que me lo dijo.** (It was her that told me.). The article agrees with the person stressed (**la que** for ella). When the stressed word is yo or tú, ser agrees with it while the relative verb stays third person: **Eres tú el que inició esto.** (You're the one who started this.), **Soy yo el que lo suele hacer.** (I'm the one who usually does that.).",
    "For a person, **quien** can replace el que / la que: **Fue Janet quien ganó el primer premio.** (It was Janet that won first prize.). The tense of ser matches the event: fue for the past, es or eres for the present.",
    "To stress an action or a need, start with **lo que** and join the stressed part with **es** or **fue**: **Lo que hiciste fue deshonesto.** (What you did was dishonest.), **Lo que necesitamos ahora es un descanso.** (What we need now is a rest.), **Lo que queremos hacer es medir el nivel de aceite.** (What we want to do is check the oil level.), **Lo que más me gusta es el fútbol.** (What I like most is football.).",
    "**Lo único que** (the only thing that) and **Todo lo que** (all that) narrow the focus: **Lo único que tienes que hacer es pulsar el botón rojo.** (All you have to do is push the red button.), **Todo lo que tienes que hacer es pulsar el botón.** (All you have to do is press the button.). When the stressed part is a wish, it takes es que + subjunctive: **Lo único que quiero es que me dejen en paz.** (All I want is to be left alone.).",
    "Places, reasons and manner are stressed the same way, with **donde**, **por eso que** and **la forma en la que**: **Es aquí donde suelen cenar.** (Here's where they usually have dinner.), **Es por eso que vine a hablar con usted.** (That's why I came to talk to you.), **Es la forma en la que me educaron.** (That's the way I was raised.). The same frame can carry an evaluation: **Es una censura injusta la que usted me hace.** (Your criticism is very unfair.)."
   ],
   "ex": [
    [
     "Fue ella la que me lo dijo.",
     "It was her that told me."
    ],
    [
     "Eres tú el que inició esto.",
     "You're the one who started this."
    ],
    [
     "Fue Janet quien ganó el primer premio.",
     "It was Janet that won first prize."
    ],
    [
     "Lo que hiciste fue deshonesto.",
     "What you did was dishonest."
    ],
    [
     "Lo que necesitamos ahora es un descanso.",
     "What we need now is a rest."
    ],
    [
     "Es aquí donde suelen cenar.",
     "Here's where they usually have dinner."
    ]
   ],
   "drills": [
    [
     "Stress the person in Spanish: It was her that told me.",
     [
      "Fue ella la que me lo dijo."
     ]
    ],
    [
     "Stress the person in Spanish: You're the one who started this.",
     [
      "Eres tú el que inició esto."
     ]
    ],
    [
     "Say in Spanish using quien: It was Janet who won first prize.",
     [
      "Fue Janet quien ganó el primer premio."
     ]
    ],
    [
     "Front the action in Spanish: What you did was dishonest.",
     [
      "Lo que hiciste fue deshonesto."
     ]
    ],
    [
     "Say in Spanish: All you have to do is push the red button.",
     [
      "Lo único que tienes que hacer es pulsar el botón rojo."
     ]
    ],
    [
     "Stress the place in Spanish: Here's where they usually have dinner.",
     [
      "Es aquí donde suelen cenar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "¿Quién inició esto?",
   "lines": [
    [
     "A",
     "Pero, ¿qué demonios pasa aquí?",
     "What on earth is going on here?"
    ],
    [
     "B",
     "Eres tú el que inició esto.",
     "You're the one who started this."
    ],
    [
     "A",
     "Fue ella la que me lo dijo.",
     "It was her that told me."
    ],
    [
     "B",
     "Lo que hiciste fue deshonesto.",
     "What you did was dishonest."
    ],
    [
     "A",
     "Lo único que quiero es que me dejen en paz.",
     "All I want is to be left alone."
    ],
    [
     "B",
     "Lo que necesitamos ahora es un descanso.",
     "What we need now is a rest."
    ],
    [
     "A",
     "Tienes razón. Es por eso que vine a hablar contigo.",
     "You're right. That's why I came to talk to you."
    ],
    [
     "B",
     "Vale. Lo que más me gusta es que seamos amigos.",
     "OK. What I like most is that we are friends."
    ]
   ],
   "qs": [
    {
     "q": "Who does B say started the argument?",
     "a": [
      "A",
      "the person B is talking to"
     ]
    },
    {
     "q": "What does A say they want?",
     "a": [
      "to be left alone",
      "to be left in peace"
     ]
    },
    {
     "q": "What does B suggest they both need?",
     "a": [
      "a rest",
      "a break"
     ]
    }
   ]
  },
  "text": {
   "title": "Lo que importa",
   "kind": "Opinion",
   "paras": [
    [
     "Lo que es importante no es cuántos libros lees, sino cuáles libros lees. Es la forma en la que me educaron.",
     "What is important is not how many books you read, but what books you read. That's the way I was raised."
    ],
    [
     "Hoy mucha gente lee poco. Lo que necesitamos ahora es un descanso de las pantallas. Lo único que tienes que hacer es abrir un libro.",
     "Today many people read little. What we need now is a rest from screens. All you have to do is open a book."
    ],
    [
     "«Lo que dijiste es totalmente insustancial», me dijo un amigo. Pero fue él quien me regaló mi primer libro. Es por eso que sigo leyendo.",
     "'What you said is absolute nonsense,' a friend told me. But it was he who gave me my first book. That's why I keep reading."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what matters about books?",
     "a": [
      "which books you read, not how many",
      "what you read"
     ]
    },
    {
     "q": "What does the writer say people need a rest from?",
     "a": [
      "screens"
     ]
    },
    {
     "q": "Who gave the writer their first book?",
     "a": [
      "a friend",
      "the friend who criticised them"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "¿Estás de acuerdo? Degrees of agreement",
  "goal": "Agree fully or partly, concede a point and disagree politely, choosing the right strength of expression.",
  "can": [
   "Agree fully with tener razón and estar convencido de que: Estoy convencido de que tienes razón",
   "Agree partly with hasta cierto punto and no del todo: Estoy de acuerdo con lo que dices hasta cierto punto",
   "Disagree politely after conceding: Comprendo lo que usted dice, pero no puedo estar de acuerdo; No comparto tu opinión"
  ],
  "words": [
   [
    "tener razón",
    "to be right",
    "phrase"
   ],
   [
    "estar convencido",
    "to be convinced",
    "phrase"
   ],
   [
    "la opinión",
    "opinion",
    "n"
   ],
   [
    "compartir",
    "to share",
    "v"
   ],
   [
    "coincidir",
    "to agree, to coincide",
    "v"
   ],
   [
    "cambiar de opinión",
    "to change one's mind",
    "phrase"
   ],
   [
    "totalmente",
    "totally, completely",
    "adv"
   ],
   [
    "completamente",
    "completely",
    "adv"
   ],
   [
    "exactamente",
    "exactly",
    "adv"
   ],
   [
    "del todo",
    "entirely, altogether",
    "phrase"
   ],
   [
    "razonable",
    "reasonable",
    "adj"
   ],
   [
    "evidente",
    "obvious, evident",
    "adj"
   ],
   [
    "similar",
    "similar",
    "adj"
   ],
   [
    "comprender",
    "to understand",
    "v"
   ]
  ],
  "grammar": {
   "title": "Degrees of agreement: tener razón, hasta cierto punto, no del todo, pero no puedo estar de acuerdo",
   "summary": "Estoy de acuerdo con lo que dices hasta cierto punto means 'I agree with what you say to some extent': the phrase at the end limits how far you agree.",
   "body": [
    "Full agreement is expressed with **tener razón** (to be right) and **estar convencido de que**: **Por supuesto, él tiene razón.** (Of course, he is right.), **Es evidente que él tiene razón.** (It is obvious that he is right.), **Estoy convencido de que tienes razón.** (I'm convinced that you're right.). You can also say that your opinions match: **Ella y yo solemos tener la misma opinión.** (She and I usually have the same opinion.), **Mi opinión es similar a la suya.** (My opinion is similar to yours.).",
    "Partial agreement adds a limit. **hasta cierto punto** (to some extent) closes the sentence: **Estoy de acuerdo con lo que dices hasta cierto punto.** (I agree with what you say to some extent.). **no … del todo** (not entirely) softens a negative: **No es del todo raro vivir más de 90 años.** (It is not rare at all to live over ninety years.). A general reservation uses no siempre: **El cliente no siempre tiene razón.** (The customer isn't always right.), and doubt uses puede que: **Puede que tengáis razón.** (Maybe you're right.).",
    "Polite disagreement first concedes, then turns with **pero**: **Comprendo lo que usted dice, pero no puedo estar de acuerdo.** (While I see what you say, I can't agree with you.), **Entiendo, pero no puedo estar de acuerdo.** (I understand, but I cannot agree.). Direct but calm refusals are **No comparto tu opinión.** (I don't share your opinion.) and **No coincido con esa opinión.** (I don't agree with that opinion.).",
    "After estar de acuerdo a clause is introduced by **en que** with the indicative: **¿Estás de acuerdo en que ahora deberíamos irnos?** (Do you agree that we should leave now?). When agreement is the object of a feeling or a wish, the subjunctive follows: **Es extraño que Ken no esté de acuerdo con nosotros.** (It is strange for Ken not to agree with us.), **Espero que cambies de opinión.** (I hope you change your mind.).",
    "Adverbs grade how strong the judgement is. **totalmente**, **completamente** and **exactamente** push it to the top: **Lo que dijiste es totalmente insustancial.** (What you said is absolute nonsense.), **Eso es exactamente lo que dije que ocurriría.** (That's exactly what I said would happen.), **Es mejor estar aproximadamente en lo cierto que estar completamente equivocado.** (It's better to be approximately right than completely wrong.)."
   ],
   "ex": [
    [
     "Estoy convencido de que tienes razón.",
     "I'm convinced that you're right."
    ],
    [
     "Estoy de acuerdo con lo que dices hasta cierto punto.",
     "I agree with what you say to some extent."
    ],
    [
     "Comprendo lo que usted dice, pero no puedo estar de acuerdo.",
     "While I see what you say, I can't agree with you."
    ],
    [
     "No comparto tu opinión.",
     "I don't share your opinion."
    ],
    [
     "Por supuesto, él tiene razón.",
     "Of course, he is right."
    ],
    [
     "Mi opinión es similar a la suya.",
     "My opinion is similar to yours."
    ]
   ],
   "drills": [
    [
     "Agree fully in Spanish: I'm convinced that you're right.",
     [
      "Estoy convencido de que tienes razón."
     ]
    ],
    [
     "Agree partly in Spanish: I agree with what you say to some extent.",
     [
      "Estoy de acuerdo con lo que dices hasta cierto punto."
     ]
    ],
    [
     "Disagree politely with a stranger (usted) in Spanish: I understand what you say, but I can't agree.",
     [
      "Comprendo lo que usted dice, pero no puedo estar de acuerdo."
     ]
    ],
    [
     "Say to a friend in Spanish: I don't share your opinion.",
     [
      "No comparto tu opinión."
     ]
    ],
    [
     "Say in Spanish: Of course, he is right.",
     [
      "Por supuesto, él tiene razón."
     ]
    ],
    [
     "Say in Spanish: I hope you change your mind.",
     [
      "Espero que cambies de opinión."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "¿Coche o transporte público?",
   "lines": [
    [
     "A",
     "El transporte público es, sin duda, más rápido que el coche.",
     "Public transport is, without a doubt, faster than a car."
    ],
    [
     "B",
     "Estoy de acuerdo con lo que dices hasta cierto punto.",
     "I agree with what you say to some extent."
    ],
    [
     "A",
     "Pero en el centro es evidente: el coche es más lento.",
     "But in the centre it's obvious: the car is slower."
    ],
    [
     "B",
     "Comprendo lo que dices, pero no puedo estar de acuerdo del todo.",
     "I understand what you say, but I can't entirely agree."
    ],
    [
     "A",
     "¿Por qué? Dime tu opinión.",
     "Why? Tell me your opinion."
    ],
    [
     "B",
     "Yo vivo lejos de la estación. Si salgo pronto, en coche llego antes.",
     "I live far from the station. If I leave early, I get there sooner by car."
    ],
    [
     "A",
     "Puede que tengas razón. Nunca estaremos de acuerdo.",
     "You may be right. We will never agree."
    ],
    [
     "B",
     "Es verdad. Pero espero que cambies de opinión.",
     "That's true. But I hope you change your mind."
    ]
   ],
   "qs": [
    {
     "q": "How far does B agree with A at first?",
     "a": [
      "to some extent",
      "partly"
     ]
    },
    {
     "q": "Why does B prefer the car?",
     "a": [
      "B lives far from the station and gets there sooner by car",
      "lives far from the station"
     ]
    },
    {
     "q": "What does A conclude?",
     "a": [
      "they will never agree",
      "that they will never agree"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague has written to you saying that working from home is better for everyone. Reply in 80–150 words: say how far you agree, concede one point with a reason, disagree politely with another, and end with what you hope.",
   "sub": "A good answer grades its agreement (hasta cierto punto, del todo, totalmente), concedes with tener razón en que, turns with pero or sin embargo, and uses the subjunctive after espero que.",
   "use": [
    "tener razón",
    "compartir",
    "del todo"
   ],
   "model": [
    "Comprendo lo que dices y hasta cierto punto estoy de acuerdo, pero no del todo. Tienes razón en que trabajar en casa evita el tráfico de la hora punta: yo mismo gano casi una hora al día. Sin embargo, no comparto tu opinión sobre las reuniones, porque en la oficina hablamos más y nos entendemos mejor. Además, no todos tienen en casa un lugar tranquilo para trabajar. Estoy convencido de que lo mejor es un término medio. Espero que lo pienses y que podamos hablar de ello el lunes.",
    "The reply concedes before disagreeing, limits agreement with hasta cierto punto and del todo, gives a reason for each position and closes with espero que + subjunctive."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ha aumentado un 20%: describing data and trends",
  "goal": "Report figures, proportions and changes precisely: how much something rose or fell, by how many times, and roughly how many there are.",
  "can": [
   "Report a change with its amount: La producción de esta fábrica ha aumentado un 20%, El precio del arroz subió más de un tres por ciento",
   "Compare sizes with el doble de … que and X veces más … que: Mi habitación es el doble de grande que la tuya",
   "Approximate and qualify figures with aproximadamente, alrededor de, más de and la mayoría de: Hay más de seis mil millones de personas en el mundo"
  ],
  "words": [
   [
    "aumentar",
    "to increase, to rise",
    "v"
   ],
   [
    "bajar",
    "to fall, to go down",
    "v"
   ],
   [
    "crecer",
    "to grow",
    "v"
   ],
   [
    "la producción",
    "output, production",
    "n"
   ],
   [
    "la población",
    "population",
    "n"
   ],
   [
    "el coste de la vida",
    "the cost of living",
    "n"
   ],
   [
    "la tasa",
    "rate",
    "n"
   ],
   [
    "la cifra",
    "figure, number",
    "n"
   ],
   [
    "las estadísticas",
    "statistics",
    "n"
   ],
   [
    "la mayoría",
    "the majority, most",
    "n"
   ],
   [
    "el doble",
    "twice as much, double",
    "n"
   ],
   [
    "la mitad",
    "half",
    "n"
   ],
   [
    "aproximadamente",
    "approximately, about",
    "adv"
   ],
   [
    "alrededor de",
    "around, about (a number)",
    "prep"
   ],
   [
    "por ciento",
    "percent",
    "phrase"
   ],
   [
    "drásticamente",
    "drastically",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing quantities and trends: ha aumentado un 20%, el doble de, aproximadamente",
   "summary": "La producción de esta fábrica ha aumentado un 20% means 'The output of this factory has increased by 20%': the amount of change follows the verb with un.",
   "body": [
    "A change is reported with **aumentar**, **subir**, **bajar** or **crecer**, and the size of the change follows directly with **un** + percentage: **La producción de esta fábrica ha aumentado un 20%.** (The output of this factory has increased by 20%.), **El precio del arroz subió más de un tres por ciento.** (The price of rice rose by more than three percent.). The level reached is introduced by **a**: **La temperatura ha bajado a dos grados bajo cero.** (The temperature has gone down to two degrees below zero.). A manner adverb grades the change: **El coste de la vida ha aumentado drásticamente.** (The cost of living has increased drastically.). The subject may follow the verb: **Han aumentado las matriculaciones de vehículos.** (Vehicle registrations have gone up.).",
    "Multiples use **el doble de + adjective + que** or **X veces más + adjective + que**: **Mi habitación es el doble de grande que la tuya.** (My room is twice as large as yours.), **La población de Tokio es aproximadamente cinco veces más grande que la de nuestra ciudad.** (The population of Tokyo is about five times as large as that of our city.). With a verb, **el triple que** stands alone: **Él gana el triple que yo.** (He earns three times as much as I.). Fractions and multiples can be nouns on their own: **Tengo cinco copias, pero necesito el doble.** (I have five copies, but I need twice as many.), **Como mínimo, tiene que votar la mitad.** (At least half must vote.).",
    "To approximate, put **aproximadamente**, **alrededor de**, **casi** or **más de** before the number: **Hay más de seis mil millones de personas en el mundo.** (There are more than six billion people in the world.), **Tengo alrededor de treinta primos segundos.** (I have about thirty second cousins.), **Costó alrededor de treinta pesos.** (It cost about thirty pesos.), **Con aproximadamente 800 habitantes, la Ciudad del Vaticano es el país independiente más pequeño del mundo y el de menor población.** (With about 800 inhabitants, Vatican City is the smallest independent country in the world and the one with the lowest population.). Note **el de menor población**, where el replaces el país.",
    "A share of a group is **el X por ciento de** or **la mayoría de**; the attested sentence keeps the verb singular after a percentage: **El dieciocho por ciento de los venezolanos no tiene empleo y la mayor parte de quienes sí lo tienen, trabajan en la informalidad.** (Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy.), **Ya se ha extendido a la mayoría de los países.** (It's already spread to most countries.).",
    "The figures themselves are **las cifras**, **las estadísticas** and **la tasa**: **¿Cuáles son las cifras reales?** (What are the real figures?), **Nadie se cree las cifras oficiales.** (No one believes the official numbers.), **Las estadísticas son alarmantes.** (The statistics are shocking.), **¿Cuál es la tasa de alfabetización de Argelia?** (What's Algeria's literacy rate?)."
   ],
   "ex": [
    [
     "La producción de esta fábrica ha aumentado un 20%.",
     "The output of this factory has increased by 20%."
    ],
    [
     "El coste de la vida ha aumentado drásticamente.",
     "The cost of living has increased drastically."
    ],
    [
     "El precio del arroz subió más de un tres por ciento.",
     "The price of rice rose by more than three percent."
    ],
    [
     "La temperatura ha bajado a dos grados bajo cero.",
     "The temperature has gone down to two degrees below zero."
    ],
    [
     "La población de Tokio es aproximadamente cinco veces más grande que la de nuestra ciudad.",
     "The population of Tokyo is about five times as large as that of our city."
    ],
    [
     "Mi habitación es el doble de grande que la tuya.",
     "My room is twice as large as yours."
    ]
   ],
   "drills": [
    [
     "Say in Spanish: The output of this factory has increased by 20%.",
     [
      "La producción de esta fábrica ha aumentado un 20%."
     ]
    ],
    [
     "Say in Spanish: The cost of living has increased drastically.",
     [
      "El coste de la vida ha aumentado drásticamente."
     ]
    ],
    [
     "Say in Spanish: The price of rice rose by more than three percent.",
     [
      "El precio del arroz subió más de un tres por ciento."
     ]
    ],
    [
     "Say in Spanish: My room is twice as large as yours.",
     [
      "Mi habitación es el doble de grande que la tuya."
     ]
    ],
    [
     "Say in Spanish: There are more than six billion people in the world.",
     [
      "Hay más de seis mil millones de personas en el mundo."
     ]
    ],
    [
     "Say in Spanish: The statistics are shocking.",
     [
      "Las estadísticas son alarmantes."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Las cifras reales",
   "lines": [
    [
     "A",
     "¿Cuáles son las cifras reales?",
     "What are the real figures?"
    ],
    [
     "B",
     "La producción de esta fábrica ha aumentado un 20%.",
     "The output of this factory has increased by 20%."
    ],
    [
     "A",
     "Nadie se cree las cifras oficiales.",
     "No one believes the official numbers."
    ],
    [
     "B",
     "Las estadísticas están a nuestro favor.",
     "The statistics are in our favour."
    ],
    [
     "A",
     "El coste de la vida ha aumentado drásticamente.",
     "The cost of living has increased drastically."
    ],
    [
     "B",
     "El precio del arroz subió más de un tres por ciento.",
     "The price of rice rose by more than three percent."
    ],
    [
     "A",
     "Y los salarios no han subido ni la mitad.",
     "And wages haven't risen by even half of that."
    ],
    [
     "B",
     "Las estadísticas son alarmantes. Hay que actuar.",
     "The statistics are shocking. We must act."
    ]
   ],
   "qs": [
    {
     "q": "By how much has the factory's output increased, according to B?",
     "a": [
      "by 20%",
      "20 percent"
     ]
    },
    {
     "q": "What does A say about the official figures?",
     "a": [
      "nobody believes them",
      "no one believes the official numbers"
     ]
    },
    {
     "q": "By how much did the price of rice rise?",
     "a": [
      "by more than three percent",
      "more than 3%"
     ]
    }
   ]
  },
  "text": {
   "title": "Cifras del mundo",
   "kind": "Article",
   "paras": [
    [
     "Hay más de seis mil millones de personas en el mundo. Con aproximadamente 800 habitantes, la Ciudad del Vaticano es el país independiente más pequeño del mundo y el de menor población.",
     "There are more than six billion people in the world. With about 800 inhabitants, Vatican City is the smallest independent country in the world and the one with the lowest population."
    ],
    [
     "El volumen económico de China ha crecido mucho en los últimos años. La población de Tokio es aproximadamente cinco veces más grande que la de nuestra ciudad.",
     "China's economic size has grown a great deal in recent years. The population of Tokyo is about five times as large as that of our city."
    ],
    [
     "El dieciocho por ciento de los venezolanos no tiene empleo y la mayor parte de quienes sí lo tienen, trabajan en la informalidad. Las estadísticas son alarmantes.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy. The statistics are shocking."
    ]
   ],
   "qs": [
    {
     "q": "Which is the smallest independent country in the world?",
     "a": [
      "Vatican City"
     ]
    },
    {
     "q": "How does Tokyo's population compare with the writer's city?",
     "a": [
      "about five times as large",
      "roughly five times bigger"
     ]
    },
    {
     "q": "What share of Venezuelans has no job, according to the text?",
     "a": [
      "eighteen percent",
      "18%"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ésta o aquélla: cohesion, reference and substitution",
  "goal": "Refer back to people and things already mentioned without repeating the noun, using pronouns and substitute phrases that hold a paragraph together.",
  "can": [
   "Point back with demonstrative and article pronouns: ¿Ésta o aquélla?, ésta y la otra, el de menor población",
   "Substitute with lo mismo, el mismo, ambos and los demás: Mírame, y haz lo mismo; Compara ambos atentamente",
   "Order references with el primero, la última and este último, and carry a negative over with tampoco: Jane nunca olvidará este último año. Nosotros tampoco."
  ],
  "words": [
   [
    "ambos",
    "both",
    "det"
   ],
   [
    "los demás",
    "the others, everyone else",
    "phrase"
   ],
   [
    "el otro",
    "the other one",
    "phrase"
   ],
   [
    "lo mismo",
    "the same thing",
    "phrase"
   ],
   [
    "el mismo",
    "the same",
    "adj"
   ],
   [
    "este último",
    "the latter, this last",
    "phrase"
   ],
   [
    "el primero",
    "the first (one)",
    "phrase"
   ],
   [
    "ésta",
    "this one",
    "particle"
   ],
   [
    "aquélla",
    "that one (over there)",
    "particle"
   ],
   [
    "comparar",
    "to compare",
    "v"
   ],
   [
    "criticar",
    "to criticise",
    "v"
   ],
   [
    "la diferencia",
    "difference",
    "n"
   ],
   [
    "señalar",
    "to point at, to point out",
    "v"
   ],
   [
    "el uno en el otro",
    "in each other",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Cohesion: ésta, la otra, lo mismo, ambos, los demás, este último",
   "summary": "Deja que yo me coma ésta y tú puedes comerte la otra means 'Let me eat this one and you can eat the other one': ésta and la otra stand for the noun without naming it again.",
   "body": [
    "Spanish avoids repeating a noun by pointing back with a demonstrative pronoun. In these sentences the pronoun carries an accent that the adjective does not: **¿Cuál prefieres? ¿Ésta o aquélla?** (Which one do you prefer, this one or that one?). The second of two items is **el otro / la otra**: **Deja que yo me coma ésta y tú puedes comerte la otra.** (Let me eat this one and you can eat the other one.), **A él, siempre le entra por un oído y le sale por el otro.** (For him, it always goes in one ear and out the other.). The bare article can carry a whole noun phrase: **la de nuestra ciudad** (that of our city) in **La población de Tokio es aproximadamente cinco veces más grande que la de nuestra ciudad.**",
    "**el mismo / la misma** (the same) and **lo mismo** (the same thing) substitute for something already said: **Cometiste el mismo error.** (You made the same mistake.), **Ella y yo solemos tener la misma opinión.** (She and I usually have the same opinion.), **Mírame, y haz lo mismo.** (Look at me, and do likewise.), **Si miras alrededor, verás a muchas personas haciendo lo mismo.** (If you look around, you'll see many people doing the same thing.).",
    "**ambos / ambas** (both) and **los demás** (the others) gather up people or things already in view: **Compara ambos atentamente y verás la diferencia.** (Compare the two carefully, and you will see the difference.), **La frase alemana puede significar ambas cosas.** (The German phrase could mean both things.), **Nada es más fácil que criticar a los demás.** (Nothing is as easy as to criticize others.), **Es de mala educación señalar a los demás.** (It is rude to point at others.), **Yo quería cambiarme de sitio, pero todos los demás asientos estaban ocupados.** (I wanted to change my seat, but all the other ones were full.). Reciprocity is **el uno en el otro**: **Ellos no confían el uno en el otro.** (They don't trust each other.).",
    "Items in a sequence are picked out with **el primero**, **la última** and **este último** (the latter): **Él fue el primero en ayudarla.** (He was the first to help her.), **María no es la primera mujer que se enamora de un hombre casado, ni será la última.** (Mary's not the first woman to fall in love with a married man, and she won't be the last.), **Jane nunca olvidará este último año. Nosotros tampoco.** (Jane will never forget this past year. Neither will we.). In the last example **tampoco** carries the whole negative predicate over to a new subject without repeating the verb.",
    "To refer back to a whole stretch of text or to set two statements against each other, use **lo anterior** and **por el contrario**: **Con respecto a lo anterior, debo recalcar que no he tenido nada que ver en ese asunto.** (That being said, I must emphasize that I had nothing to do with that matter.), **Tú eres joven. Yo, por el contrario, soy muy viejo.** (You are young. I, on the contrary, am very old.)."
   ],
   "ex": [
    [
     "¿Cuál prefieres? ¿Ésta o aquélla?",
     "Which one do you prefer, this one or that one?"
    ],
    [
     "Deja que yo me coma ésta y tú puedes comerte la otra.",
     "Let me eat this one and you can eat the other one."
    ],
    [
     "Compara ambos atentamente y verás la diferencia.",
     "Compare the two carefully, and you will see the difference."
    ],
    [
     "Mírame, y haz lo mismo.",
     "Look at me, and do likewise."
    ],
    [
     "Jane nunca olvidará este último año. Nosotros tampoco.",
     "Jane will never forget this past year. Neither will we."
    ],
    [
     "Nada es más fácil que criticar a los demás.",
     "Nothing is as easy as to criticize others."
    ]
   ],
   "drills": [
    [
     "Ask in Spanish which one someone prefers, this one or that one.",
     [
      "¿Cuál prefieres? ¿Ésta o aquélla?"
     ]
    ],
    [
     "Say in Spanish: Compare the two carefully, and you will see the difference.",
     [
      "Compara ambos atentamente y verás la diferencia."
     ]
    ],
    [
     "Say in Spanish: Look at me, and do the same.",
     [
      "Mírame, y haz lo mismo."
     ]
    ],
    [
     "Say in Spanish: Nothing is as easy as criticising others.",
     [
      "Nada es más fácil que criticar a los demás."
     ]
    ],
    [
     "Say in Spanish: They don't trust each other.",
     [
      "Ellos no confían el uno en el otro."
     ]
    ],
    [
     "Say in Spanish: He was the first to help her.",
     [
      "Él fue el primero en ayudarla."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dos pisos",
   "lines": [
    [
     "A",
     "¿Cuál prefieres? ¿Ésta o aquélla?",
     "Which one do you prefer, this one or that one?"
    ],
    [
     "B",
     "Ésta es más grande, pero la otra es más barata.",
     "This one is bigger, but the other one is cheaper."
    ],
    [
     "A",
     "Compara ambos atentamente y verás la diferencia.",
     "Compare the two carefully, and you will see the difference."
    ],
    [
     "B",
     "Las dos tienen el mismo problema: están lejos de la estación.",
     "Both have the same problem: they are far from the station."
    ],
    [
     "A",
     "Sí, ambas están lejos. Pero los demás eran demasiado caros.",
     "Yes, both are far away. But the others were too expensive."
    ],
    [
     "B",
     "Entonces me quedo con ésta. ¿Tú harías lo mismo?",
     "Then I'll keep this one. Would you do the same?"
    ],
    [
     "A",
     "Yo, por el contrario, prefiero la otra.",
     "I, on the contrary, prefer the other one."
    ],
    [
     "B",
     "Nunca estaremos de acuerdo.",
     "We will never agree."
    ]
   ],
   "qs": [
    {
     "q": "What is the difference between the two flats according to B?",
     "a": [
      "one is bigger, the other is cheaper",
      "size and price"
     ]
    },
    {
     "q": "What problem do both flats share?",
     "a": [
      "they are far from the station",
      "far from the station"
     ]
    },
    {
     "q": "Which flat does A prefer?",
     "a": [
      "the other one, not the one B chooses",
      "the other one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Compare two cities, courses or jobs you know well in 100–130 words. Avoid repeating the nouns: refer back with ésta, la otra, ambos, los demás, lo mismo, este último and el primero, and set the two against each other with por el contrario.",
   "sub": "A good answer names each thing once and then refers back with pronouns and substitute phrases, uses ambos or los demás at least once, and contrasts the two with por el contrario.",
   "use": [
    "ambos",
    "los demás",
    "lo mismo"
   ],
   "model": [
    "Conozco bien dos ciudades: Madrid y Barcelona. Ambas son grandes y en las dos he vivido varios años. La primera está en el centro del país; la segunda, a orillas del mar, y quizá por eso casi todos mis amigos prefieren esta última. Yo, por el contrario, me quedo con la otra. No es por la vida nocturna, pues en las dos se puede hacer lo mismo: cenar tarde y pasear hasta la medianoche. La razón es ésta: allí viven todavía Ana y Luis. Ambos me ayudaron cuando llegué sin conocer a nadie; los demás vinieron después. Al final, lo que importa no es el tamaño de un lugar ni su clima, sino quién te espera en él.",
    "The cities are named once, then referred to with ambas, la primera, la segunda, esta última and la otra; ésta points forward to the reason, ambos and los demás stand for people, lo mismo for actions, and por el contrario sets the two views against each other."
   ]
  }
 }
]);
