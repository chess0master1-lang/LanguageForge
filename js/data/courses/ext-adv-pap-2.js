import { advBlock } from './_adv.js';

// Papiamento B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PAP_2 = advBlock('pap', 36, [
 {
  "level": "A1",
  "title": "Mi gusta, mi stima, bo ke: likes and wants",
  "goal": "Say what you like or love with gusta and stima, and ask what someone wants with Bo ke ...?",
  "can": [
   "Say Mi gusta bo and Mi stima bo",
   "Ask Bo ke bebe algu? and Bo ke baila ku mi?",
   "Say Mi tambe stima bo"
  ],
  "words": [
   [
    "gusta",
    "to like",
    "v"
   ],
   [
    "stima",
    "to love",
    "v"
   ],
   [
    "kier",
    "to want",
    "v"
   ],
   [
    "bebe",
    "to drink",
    "v"
   ],
   [
    "algu",
    "something",
    "pron"
   ],
   [
    "baila",
    "to dance",
    "v"
   ],
   [
    "tambe",
    "also, too",
    "adv"
   ],
   [
    "sunchi",
    "kiss",
    "n"
   ],
   [
    "sonrisa",
    "smile",
    "n"
   ],
   [
    "kabei",
    "hair",
    "n"
   ]
  ],
  "grammar": {
   "title": "Likes, love and wants",
   "summary": "Say what you like with gusta, as in Mi gusta bo (I like you), and ask what someone wants with Bo ke ..., as in Bo ke bebe algu? (Do you want something to drink?).",
   "body": [
    "To say you like someone or something, put **gusta** after **mi**: **Mi gusta bo.** (I like you.) The course also has **Mi ta gusta bo.** with the same meaning, so **ta** can be added. To say you love, use **stima**: **Mi stima bo.** (I love you.) and **Mi ta stima bo!**",
    "The word **tambe** (also, too) can come before the verb or at the end: **Mi tambe ta stima bo.** and **Mi stima 'bo tambe.** both mean I love you, too.",
    "To ask what someone wants, start with **bo ke** or **bo kier** plus a verb: **Bo ke bebe algu?** (Do you want something to drink?) and **Bo kier algo di bebe?** (Want a drink?). A question about dancing is built the same way: **Bo ke baila ku mi?** (Do you want to dance with me?)",
    "To say what you want, use **mi ke**: **Mi ke un sunchi.** (I want a kiss.) A compliment names the thing with an adjective before the noun: **Bo tin bunita sonrisa.** (You have a beautiful smile.)"
   ],
   "ex": [
    [
     "Mi gusta bo.",
     "I like you."
    ],
    [
     "Mi ta stima bo!",
     "I love you."
    ],
    [
     "Mi tambe ta stima bo.",
     "I love you, too."
    ],
    [
     "Bo ke bebe algu?",
     "Do you want something to drink?"
    ],
    [
     "Bo ke baila ku mi?",
     "Do you want to dance with me?"
    ],
    [
     "Bo tin bunita sonrisa.",
     "You have a beautiful smile."
    ]
   ],
   "drills": [
    [
     "Say in Papiamento: I like you.",
     [
      "Mi gusta bo."
     ]
    ],
    [
     "Say in Papiamento: I love you.",
     [
      "Mi stima bo."
     ]
    ],
    [
     "Say in Papiamento: Do you want something to drink?",
     [
      "Bo ke bebe algu?"
     ]
    ],
    [
     "Say in Papiamento: Do you want to dance with me?",
     [
      "Bo ke baila ku mi?"
     ]
    ],
    [
     "Say in Papiamento: You have a beautiful smile.",
     [
      "Bo tin bunita sonrisa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bon tardi",
   "lines": [
    [
     "A",
     "Bon tardi.",
     "Good afternoon."
    ],
    [
     "B",
     "Bon tardi.",
     "Good afternoon."
    ],
    [
     "A",
     "Bo ke bebe algu?",
     "Do you want something to drink?"
    ],
    [
     "B",
     "Si. Masha danki.",
     "Yes. Thank you so much!"
    ],
    [
     "A",
     "Bo ke baila ku mi?",
     "Do you want to dance with me?"
    ],
    [
     "B",
     "Mi gusta bo.",
     "I like you."
    ]
   ],
   "qs": [
    {
     "q": "What does A offer B?",
     "a": [
      "Something to drink",
      "a drink"
     ]
    },
    {
     "q": "What does A ask B to do?",
     "a": [
      "Dance",
      "dance with A"
     ]
    },
    {
     "q": "What does B say at the end?",
     "a": [
      "I like you",
      "Mi gusta bo"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a few short lines to a friend. Offer a drink, ask your friend to dance, and say what you like. Use gusta or stima for one feeling and Bo ke ...? for one question. Keep every sentence short and simple. Aim for about 50 to 80 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer has one Bo ke ...? question, one sentence with gusta or stima, and a closing thanks.",
   "use": [
    "gusta",
    "stima",
    "baila"
   ],
   "model": [
    "Mi gusta bo. Bo ke bebe algu? Bo ke baila ku mi? Mi tambe ta stima bo. Masha danki.",
    "The model uses gusta and stima for feelings, asks two Bo ke questions and ends with thanks."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal: halo, bon tardi and por fabor",
  "goal": "Choose between short informal greetings and polite time-of-day greetings, and ask for a number politely.",
  "can": [
   "Greet with Halo or Bon tardi",
   "Say Por fabor, Masha danki and Di nada",
   "Ask Mi por haña bo number di telefòn?"
  ],
  "words": [
   [
    "halo",
    "hi",
    "phrase"
   ],
   [
    "bon nochi",
    "good evening",
    "phrase"
   ],
   [
    "bonbini",
    "welcome",
    "phrase"
   ],
   [
    "di nada",
    "you're welcome",
    "phrase"
   ],
   [
    "masha danki",
    "thank you so much",
    "phrase"
   ],
   [
    "por haña",
    "can I have",
    "phrase"
   ],
   [
    "number di telefòn",
    "telephone number",
    "phrase"
   ],
   [
    "lenga",
    "language",
    "n"
   ],
   [
    "oficial",
    "official",
    "adj"
   ],
   [
    "skirbimentu",
    "writing",
    "n"
   ],
   [
    "fonétiko",
    "phonetic",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Short and polite greetings and requests",
   "summary": "A polite request often adds por fabor or masha danki, as in Mi por haña bo number di telefòn? (Can I have your telephone number?).",
   "body": [
    "A short, easy greeting is **Halo.** (Hi.) A greeting that names the time of day sounds more careful: **Bon tardi.** (Good afternoon.) and **Bon nochi.** (Good evening.) A visitor is welcomed with **Bonbini.** (Welcome.)",
    "A polite request adds **por fabor**: **Por fabor.** (Please.) Thanks have two strengths in the course: **Danki!** (Thank you!) and **Masha danki.** (Thank you so much!) The answer is **Di nada.** (You're welcome.)",
    "A request for information can be a question with **mi por**: **Mi por haña bo number di telefòn?** (Can I have your telephone number?) and the shorter **Mi por haña bo number?** (Can I have your number?) The word **bo** (your) addresses one person directly.",
    "Learner note: the course shows these forms side by side. Which ones suit a stranger, a shop or a close friend is awaiting native-speaker review."
   ],
   "ex": [
    [
     "Halo.",
     "Hi."
    ],
    [
     "Bon tardi.",
     "Good afternoon."
    ],
    [
     "Masha danki.",
     "Thank you so much!"
    ],
    [
     "Di nada.",
     "You're welcome."
    ],
    [
     "Mi por haña bo number di telefòn?",
     "Can I have your telephone number?"
    ]
   ],
   "drills": [
    [
     "Say in Papiamento, as a short greeting: Hi.",
     [
      "Halo."
     ]
    ],
    [
     "Say in Papiamento, naming the time of day: Good afternoon.",
     [
      "Bon tardi."
     ]
    ],
    [
     "Say in Papiamento: Thank you so much!",
     [
      "Masha danki."
     ]
    ],
    [
     "Say in Papiamento: You're welcome.",
     [
      "Di nada."
     ]
    ],
    [
     "Say in Papiamento: Can I have your telephone number?",
     [
      "Mi por haña bo number di telefòn?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bonbini",
   "lines": [
    [
     "A",
     "Bon tardi.",
     "Good afternoon."
    ],
    [
     "B",
     "Bonbini.",
     "Welcome."
    ],
    [
     "A",
     "Mi por haña bo number di telefòn?",
     "Can I have your telephone number?"
    ],
    [
     "B",
     "Por fabor.",
     "Please."
    ],
    [
     "A",
     "Masha danki.",
     "Thank you so much!"
    ],
    [
     "B",
     "Di nada.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "How does B welcome A?",
     "a": [
      "Bonbini",
      "with Bonbini"
     ]
    },
    {
     "q": "What does A ask for?",
     "a": [
      "A telephone number",
      "B's telephone number"
     ]
    },
    {
     "q": "What does B say to thanks?",
     "a": [
      "Di nada",
      "You're welcome"
     ]
    }
   ]
  },
  "text": {
   "title": "Papiamento",
   "kind": "Article",
   "paras": [
    [
     "Papiamento ta un lenga oficial na Aruba. Kòrsou ta usa un sistema di skirbimentu fonétiko.",
     "Papiamento is an official language in Aruba. Curacao uses a phonetic writing system."
    ],
    [
     "Mi por papia Papiamento. Mi por sinta aki?",
     "I can speak Papiamento. Can I sit here?"
    ],
    [
     "Mi por haña bo number di telefòn? Mi ta yama bo mañan.",
     "Can I have your telephone number? I'll call you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Where is Papiamento an official language?",
     "a": [
      "Aruba",
      "in Aruba"
     ]
    },
    {
     "q": "What kind of writing system does Curacao use?",
     "a": [
      "A phonetic one",
      "phonetic"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short polite exchange with someone you have just met. Greet them politely, welcome or thank them, and ask for their telephone number. Use at least one polite word such as por fabor or masha danki. Aim for about 50 to 80 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer greets with a time of day, asks for the number with mi por haña, and closes with thanks.",
   "use": [
    "masha danki",
    "di nada"
   ],
   "model": [
    "Bon tardi. Bonbini. Mi por haña bo number di telefòn? Por fabor. Masha danki. Di nada.",
    "The model opens with a time-of-day greeting, makes a polite request and closes with thanks and the reply."
   ]
  },
  "situations": [
   {
    "prompt": "You meet a customer in a shop in the afternoon and want to greet them in a more careful way that names the time of day.",
    "criteria": [
     "Names the time of day in the greeting",
     "Does not use the short casual greeting"
    ],
    "model": [
     "Bon tardi.",
     "Good afternoon."
    ],
    "evidence": [
     "Bon tardi.",
     "Good afternoon."
    ]
   },
   {
    "prompt": "A friend meets you in the street and you want to give a short, easy hello.",
    "criteria": [
     "Uses the short easy greeting",
     "Does not name a time of day"
    ],
    "model": [
     "Halo.",
     "Hi."
    ],
    "evidence": [
     "Halo.",
     "Hi."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal address in news and work: sr., dr. and ofisialnan a bisa",
  "goal": "Name and quote professional people formally with titles, and tell this from informal speech with bo.",
  "can": [
   "Say Sr. Costello a bisa ku …",
   "Say Dr. Moll ta pensa ku …",
   "Say ofisialnan a bisa to end a formal report"
  ],
  "words": [
   [
    "sr.",
    "Mr",
    "n"
   ],
   [
    "dr.",
    "Dr",
    "n"
   ],
   [
    "ofisialnan",
    "officials",
    "n"
   ],
   [
    "evento",
    "event",
    "n"
   ],
   [
    "formal",
    "formal",
    "adj"
   ],
   [
    "pashènt",
    "patient",
    "n"
   ],
   [
    "deskubrí",
    "discovered",
    "v"
   ],
   [
    "aspirá",
    "to pursue, to aspire",
    "v"
   ],
   [
    "fecha",
    "date",
    "n"
   ]
  ],
  "grammar": {
   "title": "Titles and formal reporting",
   "summary": "A formal report names its speaker with a title, as in Sr. Costello a bisa ku … (Mr Costello said that …).",
   "body": [
    "In the course sentences a speaker in a formal report carries a title. **Sr.** is Mr: **Sr. Costello a bisa ku ora produkshon di energia nuklear bira ekonómikamente faktibel, Australia mester aspirá su uso.** (Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.)",
    "**Dr.** names a doctor, here with a view or a finding: **Dr. Moll ta pensa, ku algun pashènt lo por kontraé e vírùs na hòspital, i por lo ménos dos tabata empleado di salubridat di e hospital.** (Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers.) and **Dr.Tony Moll a deskubrí e Extremely Drug Resistant Tuberculosis (XDR-TB) den e region surafrikano KwaZulu-Natal.** (Dr. Tony Moll discovered the Extremely Drug Resistant Tuberculosis (XDR-TB) in the South African region KwaZulu-Natal.)",
    "Officials can be named as a group at the end of a formal report: **A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa.** (A formal anniversary event was scheduled for a later date, officials said.) A named person can also be quoted in a statement: **“Mi ta ferwagt di regresá na tur mi obligashonnan djaluna”, Arias a bisa den un komunikado.** (I expect to return to all my duties on Monday, Arias said in a statement.)",
    "Informal speech between people uses **bo** (you, your) and short questions: **Mi por haña bo number?** (Can I have your number?) Learner note: these register labels describe the course sentences and are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Sr. Costello a bisa ku ora produkshon di energia nuklear bira ekonómikamente faktibel, Australia mester aspirá su uso.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Dr. Moll ta pensa, ku algun pashènt lo por kontraé e vírùs na hòspital, i por lo ménos dos tabata empleado di salubridat di e hospital.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "“Mi ta ferwagt di regresá na tur mi obligashonnan djaluna”, Arias a bisa den un komunikado.",
     "I expect to return to all my duties on Monday, Arias said in a statement."
    ],
    [
     "Mi por haña bo number?",
     "Can I have your number?"
    ]
   ],
   "drills": [
    [
     "Say in Papiamento: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Sr. Costello a bisa ku ora produkshon di energia nuklear bira ekonómikamente faktibel, Australia mester aspirá su uso."
     ]
    ],
    [
     "Say in Papiamento: Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers.",
     [
      "Dr. Moll ta pensa, ku algun pashènt lo por kontraé e vírùs na hòspital, i por lo ménos dos tabata empleado di salubridat di e hospital."
     ]
    ],
    [
     "Say in Papiamento: A formal anniversary event was scheduled for a later date, officials said.",
     [
      "A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa."
     ]
    ],
    [
     "Say in Papiamento: I expect to return to all my duties on Monday, Arias said in a statement.",
     [
      "“Mi ta ferwagt di regresá na tur mi obligashonnan djaluna”, Arias a bisa den un komunikado."
     ]
    ],
    [
     "Say in Papiamento, as informal speech: Can I have your number?",
     [
      "Mi por haña bo number?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Notisia i komunikado",
   "lines": [
    [
     "A",
     "A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "B",
     "Masha danki.",
     "Thank you so much!"
    ],
    [
     "A",
     "Dr. Moll ta pensa, ku algun pashènt lo por kontraé e vírùs na hòspital, i por lo ménos dos tabata empleado di salubridat di e hospital.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "B",
     "Mi por haña bo number?",
     "Can I have your number?"
    ],
    [
     "A",
     "Por fabor.",
     "Please."
    ],
    [
     "B",
     "Di nada.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "Who said the anniversary event was scheduled for a later date?",
     "a": [
      "Officials",
      "the officials"
     ]
    },
    {
     "q": "Whose view about the patients is reported?",
     "a": [
      "Dr. Moll's",
      "Dr. Moll"
     ]
    },
    {
     "q": "Which of B's lines is informal?",
     "a": [
      "Can I have your number",
      "Mi por haña bo number"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal report in which two named professionals speak. Name one man with sr. and one doctor with dr., report what each said or thinks, and end one sentence with ofisialnan a bisa. Then add one informal question with bo. Aim for about 80 to 100 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer gives each speaker a title, ends a report with ofisialnan a bisa, and keeps the informal question with bo apart at the end.",
   "use": [
    "sr.",
    "dr.",
    "ofisialnan"
   ],
   "model": [
    "Sr. Costello a bisa ku ora produkshon di energia nuklear bira ekonómikamente faktibel, Australia mester aspirá su uso. Dr. Moll ta pensa, ku algun pashènt lo por kontraé e vírùs na hòspital, i por lo ménos dos tabata empleado di salubridat di e hospital. A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa. Mi por haña bo number?",
    "The model gives each speaker a title, ends a report with the officials and closes with an informal question."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal news report that a man called Costello, with the title Mr, said Australia should pursue nuclear power once viable.",
    "criteria": [
     "Puts the title for Mr before the name",
     "Reports the statement with the formal speech verb"
    ],
    "model": [
     "Sr. Costello a bisa ku ora produkshon di energia nuklear bira ekonómikamente faktibel, Australia mester aspirá su uso.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Sr. Costello a bisa ku ora produkshon di energia nuklear bira ekonómikamente faktibel, Australia mester aspirá su uso.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "You are reporting that a formal anniversary event was scheduled for a later date and you name the source as a group of officials at the end.",
    "criteria": [
     "Names the officials as the group at the end",
     "Says the event was scheduled for a later date"
    ],
    "model": [
     "A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    "evidence": [
     "A planea un evento di aniversario formal pa un fecha mas lat, ofisialnan a bisa.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: announcements against personal speech",
  "goal": "Tell impersonal formal announcements from personal speech with mi and bo.",
  "can": [
   "Say A anunsiá ku e kousa di morto tabata …",
   "Say A identifiká e piloto komo …",
   "Say Mi ta kontentu ku tin hende ku ke sostené mi in personal speech"
  ],
  "words": [
   [
    "identifiká",
    "identified",
    "v"
   ],
   [
    "kousa di morto",
    "cause of death",
    "phrase"
   ],
   [
    "kanser",
    "cancer",
    "n"
   ],
   [
    "piloto",
    "pilot",
    "n"
   ],
   [
    "lider",
    "leader",
    "n"
   ],
   [
    "ratifiká",
    "to ratify",
    "v"
   ],
   [
    "enkuentro",
    "meeting",
    "n"
   ],
   [
    "sostené",
    "to support",
    "v"
   ],
   [
    "buk",
    "to book",
    "v"
   ],
   [
    "kompania di aviashon",
    "airline",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Impersonal announcements and personal speech",
   "summary": "A formal announcement leaves out the speaker, as in A anunsiá ku e kousa di morto tabata kanser (The cause of death was announced as cancer).",
   "body": [
    "A formal announcement starts with the verb and names no one: **A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal.** (The cause of death was announced as intrahepatic bile duct cancer.) Identification works the same way: **A identifiká e piloto komo Lider di Eskuadron Dilokrit Pattavee.** (The pilot was identified as Squadron Leader Dilokrit Pattavee.)",
    "A formal procedure is stated with an impersonal obligation: **Ainda mester ratifiká e voto pa e IOC kompleto na su enkuentro di òktober na Kopenhagen.** (The vote must still be ratified by the full IOC at it's October meeting in Copenhagen.)",
    "Advice to a reader speaks to **bo** directly: **Den tur e kasonan, bo mester buk via telefòn direktamente ku e kompania di aviashon.** (In all cases, you must book by phone directly with the airline.) Personal speech uses **mi**: **Mi ta kontentu ku tin hende ku ke sostené mi.** (I am happy that there are people willing to support me.)",
    "Learner note: the contrast is described from the course sentences and is awaiting native-speaker review."
   ],
   "ex": [
    [
     "A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "A identifiká e piloto komo Lider di Eskuadron Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Ainda mester ratifiká e voto pa e IOC kompleto na su enkuentro di òktober na Kopenhagen.",
     "The vote must still be ratified by the full IOC at it's October meeting in Copenhagen."
    ],
    [
     "Den tur e kasonan, bo mester buk via telefòn direktamente ku e kompania di aviashon.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Mi ta kontentu ku tin hende ku ke sostené mi.",
     "I am happy that there are people willing to support me."
    ]
   ],
   "drills": [
    [
     "Say in Papiamento, in formal announcement style: The cause of death was announced as intrahepatic bile duct cancer.",
     [
      "A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal."
     ]
    ],
    [
     "Say in Papiamento, in formal announcement style: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "A identifiká e piloto komo Lider di Eskuadron Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Papiamento: The vote must still be ratified by the full IOC at it's October meeting in Copenhagen.",
     [
      "Ainda mester ratifiká e voto pa e IOC kompleto na su enkuentro di òktober na Kopenhagen."
     ]
    ],
    [
     "Say in Papiamento, advising a reader: In all cases, you must book by phone directly with the airline.",
     [
      "Den tur e kasonan, bo mester buk via telefòn direktamente ku e kompania di aviashon."
     ]
    ],
    [
     "Say in Papiamento, in personal speech: I am happy that there are people willing to support me.",
     [
      "Mi ta kontentu ku tin hende ku ke sostené mi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Anunsio i palabra personal",
   "lines": [
    [
     "A",
     "A identifiká e piloto komo Lider di Eskuadron Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "B",
     "Mi ta kontentu ku tin hende ku ke sostené mi.",
     "I am happy that there are people willing to support me."
    ],
    [
     "A",
     "Ainda mester ratifiká e voto pa e IOC kompleto na su enkuentro di òktober na Kopenhagen.",
     "The vote must still be ratified by the full IOC at it's October meeting in Copenhagen."
    ],
    [
     "B",
     "Masha danki.",
     "Thank you so much!"
    ],
    [
     "A",
     "Den tur e kasonan, bo mester buk via telefòn direktamente ku e kompania di aviashon.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Di nada.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "How was the pilot identified?",
     "a": [
      "As Squadron Leader Dilokrit Pattavee"
     ]
    },
    {
     "q": "What must still be ratified?",
     "a": [
      "The vote",
      "the vote by the IOC"
     ]
    },
    {
     "q": "Which of B's lines is personal speech?",
     "a": [
      "I am happy that there are people willing to support me"
     ]
    }
   ]
  },
  "text": {
   "title": "Anunsio rasmi",
   "kind": "Article",
   "paras": [
    [
     "A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal. A identifiká e piloto komo Lider di Eskuadron Dilokrit Pattavee.",
     "The cause of death was announced as intrahepatic bile duct cancer. The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Ainda mester ratifiká e voto pa e IOC kompleto na su enkuentro di òktober na Kopenhagen. Den tur e kasonan, bo mester buk via telefòn direktamente ku e kompania di aviashon.",
     "The vote must still be ratified by the full IOC at it's October meeting in Copenhagen. In all cases, you must book by phone directly with the airline."
    ],
    [
     "Mi ta kontentu ku tin hende ku ke sostené mi.",
     "I am happy that there are people willing to support me."
    ]
   ],
   "qs": [
    {
     "q": "What was announced as the cause of death?",
     "a": [
      "Intrahepatic bile duct cancer",
      "cancer"
     ]
    },
    {
     "q": "How must you book, according to the second paragraph?",
     "a": [
      "By phone directly with the airline",
      "by phone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text in two registers. First give two impersonal formal statements, one with a anunsiá and one with a identifiká, then add one line of advice to a reader with bo mester, and end with one personal sentence with mi. Aim for about 100 to 120 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer keeps the formal statements free of a speaker, addresses the reader with bo in the advice, and ends with a personal mi sentence.",
   "use": [
    "identifiká"
   ],
   "model": [
    "A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal. A identifiká e piloto komo Lider di Eskuadron Dilokrit Pattavee. Den tur e kasonan, bo mester buk via telefòn direktamente ku e kompania di aviashon. Mi ta kontentu ku tin hende ku ke sostené mi.",
    "The model gives two impersonal announcements, one piece of advice to bo and one personal sentence."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal announcement of the cause of death, naming no one who announced it.",
    "criteria": [
     "Starts with the verb and names no one",
     "Uses the announcement verb"
    ],
    "model": [
     "A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    "evidence": [
     "A anunsiá ku e kousa di morto tabata kanser intrahepátiko di tubu di hal.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ]
   },
   {
    "prompt": "You are telling a friend about yourself that you are happy there are people willing to support you.",
    "criteria": [
     "Speaks in the first person",
     "Uses the word for I"
    ],
    "model": [
     "Mi ta kontentu ku tin hende ku ke sostené mi.",
     "I am happy that there are people willing to support me."
    ],
    "evidence": [
     "Mi ta kontentu ku tin hende ku ke sostené mi.",
     "I am happy that there are people willing to support me."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Advice and persuasion: sea firme, chèk and sigurá ku",
  "goal": "Give firm advice with imperatives such as sea firme, chèk and sigurá ku, and with si bo clauses.",
  "can": [
   "Say Sea firme den rechasá …",
   "Say Si bo tin tempu adishonal pa biaha, chèk pa mira …",
   "Say Sigurá ku bo man ta mas relahá posibel"
  ],
  "words": [
   [
    "firme",
    "firm",
    "adj"
   ],
   [
    "rechasá",
    "to turn down, to reject",
    "v"
   ],
   [
    "sea",
    "be",
    "v"
   ],
   [
    "chèk",
    "check",
    "v"
   ],
   [
    "sigurá",
    "make sure",
    "v"
   ],
   [
    "purba",
    "try",
    "v"
   ],
   [
    "adishonal",
    "additional",
    "adj"
   ],
   [
    "tarifa",
    "fare",
    "n"
   ],
   [
    "kompará",
    "to compare",
    "v"
   ],
   [
    "relahá",
    "relaxed",
    "adj"
   ],
   [
    "moveshon",
    "movement",
    "n"
   ],
   [
    "wèker",
    "alarm clock",
    "n"
   ],
   [
    "obligá",
    "to force",
    "v"
   ]
  ],
  "grammar": {
   "title": "Imperatives and si bo advice",
   "summary": "Firm advice opens with an imperative, as in Sea firme den rechasá e hòmbernan (Be firm in turning down men).",
   "body": [
    "An imperative gives direct advice. **Sea firme** (be firm) opens a statement of stance: **Sea firme den rechasá e hòmbernan, i no tene miedu di para firme (diferensia kultural òf no, esaki no ta hasi ku e ta oke!).** (Be firm in turning down men, and don't be afraid to stand your ground (cultural differences or not, it doesn't make it ok!).)",
    "A condition with **si bo** gives the reason for the advice, and the imperative **chèk** follows: **Si bo tin tempu adishonal pa biaha, chèk pa mira kon bo tarifa di pasashi total pa Áfrika ta kompará ku un tarifa di rònt mundu.** (If you have additional travel time, check to see how your total fare quote to Africa compares with a round-the-world fare.)",
    "**Sigurá ku** (make sure that) opens a requirement and **purba di no** (try not to) adds a caution: **Sigurá ku bo man ta mas relahá posibel miéntras ku bo ta primi tur e notnan korektamente – tambe purba di no hasi hopi moveshon straño ku bo dedenan.** (Make sure your hand is as relaxed as possible while still hitting all the notes correctly - also try not to make much extraneous motion with your fingers.)",
    "A practical tip can also be built with **si bo haña ku** (if you find that): **Si bo haña ku bo ta pone bo wèker di nobo den bo soño, bo por pone e wèker na otro banda di e kamber, esei ta obligá bo di baha for di kama pa bo por pagué.** (If you find yourself resetting the clock in your sleep, it can be placed on the other side of the room, forcing you to get out of bed to turn it off.) Learner note: these forms are described from advice sentences in the course and are awaiting native-speaker review."
   ],
   "ex": [
    [
     "Sea firme den rechasá e hòmbernan, i no tene miedu di para firme (diferensia kultural òf no, esaki no ta hasi ku e ta oke!).",
     "Be firm in turning down men, and don't be afraid to stand your ground (cultural differences or not, it doesn't make it ok!)."
    ],
    [
     "Si bo tin tempu adishonal pa biaha, chèk pa mira kon bo tarifa di pasashi total pa Áfrika ta kompará ku un tarifa di rònt mundu.",
     "If you have additional travel time, check to see how your total fare quote to Africa compares with a round-the-world fare."
    ],
    [
     "Sigurá ku bo man ta mas relahá posibel miéntras ku bo ta primi tur e notnan korektamente – tambe purba di no hasi hopi moveshon straño ku bo dedenan.",
     "Make sure your hand is as relaxed as possible while still hitting all the notes correctly - also try not to make much extraneous motion with your fingers."
    ],
    [
     "Si bo haña ku bo ta pone bo wèker di nobo den bo soño, bo por pone e wèker na otro banda di e kamber, esei ta obligá bo di baha for di kama pa bo por pagué.",
     "If you find yourself resetting the clock in your sleep, it can be placed on the other side of the room, forcing you to get out of bed to turn it off."
    ]
   ],
   "drills": [
    [
     "Say in Papiamento: Be firm in turning down men, and don't be afraid to stand your ground (cultural differences or not, it doesn't make it ok!).",
     [
      "Sea firme den rechasá e hòmbernan, i no tene miedu di para firme (diferensia kultural òf no, esaki no ta hasi ku e ta oke!)."
     ]
    ],
    [
     "Say in Papiamento: If you have additional travel time, check to see how your total fare quote to Africa compares with a round-the-world fare.",
     [
      "Si bo tin tempu adishonal pa biaha, chèk pa mira kon bo tarifa di pasashi total pa Áfrika ta kompará ku un tarifa di rònt mundu."
     ]
    ],
    [
     "Say in Papiamento: Make sure your hand is as relaxed as possible while still hitting all the notes correctly - also try not to make much extraneous motion with your fingers.",
     [
      "Sigurá ku bo man ta mas relahá posibel miéntras ku bo ta primi tur e notnan korektamente – tambe purba di no hasi hopi moveshon straño ku bo dedenan."
     ]
    ],
    [
     "Say in Papiamento: If you find yourself resetting the clock in your sleep, it can be placed on the other side of the room, forcing you to get out of bed to turn it off.",
     [
      "Si bo haña ku bo ta pone bo wèker di nobo den bo soño, bo por pone e wèker na otro banda di e kamber, esei ta obligá bo di baha for di kama pa bo por pagué."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Konseho",
   "lines": [
    [
     "A",
     "Si bo tin tempu adishonal pa biaha, chèk pa mira kon bo tarifa di pasashi total pa Áfrika ta kompará ku un tarifa di rònt mundu.",
     "If you have additional travel time, check to see how your total fare quote to Africa compares with a round-the-world fare."
    ],
    [
     "B",
     "Masha danki.",
     "Thank you so much!"
    ],
    [
     "A",
     "Sea firme den rechasá e hòmbernan, i no tene miedu di para firme (diferensia kultural òf no, esaki no ta hasi ku e ta oke!).",
     "Be firm in turning down men, and don't be afraid to stand your ground (cultural differences or not, it doesn't make it ok!)."
    ],
    [
     "B",
     "Di nada.",
     "You're welcome."
    ],
    [
     "A",
     "Si bo haña ku bo ta pone bo wèker di nobo den bo soño, bo por pone e wèker na otro banda di e kamber, esei ta obligá bo di baha for di kama pa bo por pagué.",
     "If you find yourself resetting the clock in your sleep, it can be placed on the other side of the room, forcing you to get out of bed to turn it off."
    ],
    [
     "B",
     "Mi ta spera.",
     "I hope so."
    ]
   ],
   "qs": [
    {
     "q": "What does A advise checking about the fare?",
     "a": [
      "How the fare to Africa compares with a round-the-world fare",
      "the round-the-world fare"
     ]
    },
    {
     "q": "What should you not be afraid to do?",
     "a": [
      "Stand your ground",
      "stand firm"
     ]
    },
    {
     "q": "Where can the alarm clock be placed?",
     "a": [
      "On the other side of the room",
      "across the room"
     ]
    }
   ]
  },
  "text": {
   "title": "Konseho pa biahero",
   "kind": "Article",
   "paras": [
    [
     "Si bo tin tempu adishonal pa biaha, chèk pa mira kon bo tarifa di pasashi total pa Áfrika ta kompará ku un tarifa di rònt mundu. Sea firme den rechasá e hòmbernan, i no tene miedu di para firme (diferensia kultural òf no, esaki no ta hasi ku e ta oke!).",
     "If you have additional travel time, check to see how your total fare quote to Africa compares with a round-the-world fare. Be firm in turning down men, and don't be afraid to stand your ground (cultural differences or not, it doesn't make it ok!)."
    ],
    [
     "Sigurá ku bo man ta mas relahá posibel miéntras ku bo ta primi tur e notnan korektamente – tambe purba di no hasi hopi moveshon straño ku bo dedenan.",
     "Make sure your hand is as relaxed as possible while still hitting all the notes correctly - also try not to make much extraneous motion with your fingers."
    ],
    [
     "Si bo haña ku bo ta pone bo wèker di nobo den bo soño, bo por pone e wèker na otro banda di e kamber, esei ta obligá bo di baha for di kama pa bo por pagué.",
     "If you find yourself resetting the clock in your sleep, it can be placed on the other side of the room, forcing you to get out of bed to turn it off."
    ]
   ],
   "qs": [
    {
     "q": "What does the first paragraph tell you to compare?",
     "a": [
      "Your fare to Africa with a round-the-world fare",
      "the fares"
     ]
    },
    {
     "q": "What does the second paragraph tell you to make sure of?",
     "a": [
      "That your hand is as relaxed as possible",
      "your hand is relaxed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short piece of firm advice for a traveller, in four or five sentences. Open one with an imperative such as sea firme or chèk, use one si bo clause, and add one sigurá ku requirement with a purba di no caution. Keep the tone firm but polite and address one reader only. Aim for about 120 to 150 words in English if you were writing it freely; here, build your answer only from forms you have met in this unit.",
   "sub": "A good answer uses an imperative, a si bo condition and sigurá ku with purba di no, all addressed to one reader with bo.",
   "use": [
    "chèk",
    "sigurá"
   ],
   "model": [
    "Si bo tin tempu adishonal pa biaha, chèk pa mira kon bo tarifa di pasashi total pa Áfrika ta kompará ku un tarifa di rònt mundu. Sea firme den rechasá e hòmbernan, i no tene miedu di para firme (diferensia kultural òf no, esaki no ta hasi ku e ta oke!). Sigurá ku bo man ta mas relahá posibel miéntras ku bo ta primi tur e notnan korektamente – tambe purba di no hasi hopi moveshon straño ku bo dedenan. Masha danki.",
    "The model combines an si bo clause with chèk, a firm sea firme and a sigurá ku requirement."
   ]
  }
 }
]);
