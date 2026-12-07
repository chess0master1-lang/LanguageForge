import { advBlock } from './_adv.js';

// Portuguese B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PT = advBlock('pt', 29, [
 {
  "level": "B1",
  "title": "Já, ainda não, acabar de: experiences and results",
  "goal": "Say what has just happened, what you have already done and what you have not done yet.",
  "can": [
   "I can say what has just happened with acabar de + infinitive: acabei de machucar.",
   "I can use já and ainda não to talk about experiences and results so far.",
   "I can recognise tem estudado (has been doing) and tinha comido (had done)."
  ],
  "words": [
   [
    "já",
    "already",
    "adv"
   ],
   [
    "ainda não",
    "not yet",
    "adv"
   ],
   [
    "acabar de",
    "to have just (done something)",
    "phrase"
   ],
   [
    "nem mesmo",
    "not even",
    "adv"
   ],
   [
    "tentamos",
    "we tried",
    "v"
   ],
   [
    "chegou",
    "arrived, has arrived",
    "v"
   ],
   [
    "causou",
    "caused",
    "v"
   ],
   [
    "machucar",
    "to hurt, to injure",
    "v"
   ],
   [
    "costas",
    "back (of the body)",
    "n"
   ],
   [
    "acontecer",
    "to happen",
    "v"
   ],
   [
    "estudado",
    "studied (past participle)",
    "v"
   ],
   [
    "tinha comido",
    "had eaten",
    "phrase"
   ],
   [
    "antes de",
    "before",
    "prep"
   ],
   [
    "ferida",
    "wounded, hurt (feminine)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Experiences and recent results: já, ainda não, acabar de",
   "summary": "Use acabar de + infinitive for something that has only just happened: Eu acabei de machucar minhas costas (I just hurt my back).",
   "body": [
    "Portuguese usually reports a finished experience or result with the simple preterite, where English uses “have done”. **Eu fiz** means “I've done it”, **O Tom viu isso** means “Tom has seen it”, and **Tom chegou** means “Tom has arrived”. You already know these preterite forms; here you learn the little words that place them in time.",
    "**Já** means “already” and comes before the verb: **Ela já me causou muitos problemas** (She's caused me a lot of trouble). **Ainda não** means “not yet” and also comes before the verb: **Tom ainda não foi mordido por uma cascavel** (Tom hasn't been bitten by a rattlesnake yet); **Ainda não sabemos** (We still don't know). **Nem mesmo** strengthens a negative: **Nós nem mesmo tentamos** (We haven't even tried).",
    "For something that has only just happened, use **acabar de** + infinitive, with **acabar** in the preterite: **Eu acabei de machucar minhas costas** (I just hurt my back); **Viste o que acabou de acontecer?** (Did you see what just happened?). The **de** is required before the infinitive.",
    "Present **ter** + past participle does not mean a single finished event. It describes something that has been going on up to now: **Tom tem estudado** means “Tom has been studying”, not “Tom studied once”.",
    "To show that one past event came before another, use imperfect **tinha** + participle: **Eu já tinha comido antes de chegar à festa** (I had already eaten before I arrived at the party). Notice **já** again, and **antes de** + infinitive for “before doing”."
   ],
   "ex": [
    [
     "Eu acabei de machucar minhas costas.",
     "I just hurt my back."
    ],
    [
     "Viste o que acabou de acontecer?",
     "Did you see what just happened?"
    ],
    [
     "Ela já me causou muitos problemas.",
     "She's caused me a lot of trouble."
    ],
    [
     "Tom ainda não foi mordido por uma cascavel.",
     "Tom hasn't been bitten by a rattlesnake yet."
    ],
    [
     "Tom tem estudado.",
     "Tom has been studying."
    ],
    [
     "Eu já tinha comido antes de chegar à festa.",
     "I had already eaten before I arrived at the party."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese: I just hurt my back.",
     [
      "Eu acabei de machucar minhas costas.",
      "Acabei de machucar minhas costas."
     ]
    ],
    [
     "Say in Portuguese: Tom has been studying.",
     [
      "Tom tem estudado.",
      "O Tom tem estudado."
     ]
    ],
    [
     "Say in Portuguese: We still don't know.",
     [
      "Ainda não sabemos.",
      "Nós ainda não sabemos."
     ]
    ],
    [
     "Say in Portuguese: Tom has arrived.",
     [
      "Tom chegou.",
      "O Tom chegou."
     ]
    ],
    [
     "Say in Portuguese: I had already eaten before I arrived at the party.",
     [
      "Eu já tinha comido antes de chegar à festa.",
      "Já tinha comido antes de chegar à festa."
     ]
    ],
    [
     "Say in Portuguese, using nem mesmo: We haven't even tried.",
     [
      "Nós nem mesmo tentamos.",
      "Nem mesmo tentamos."
     ]
    ]
   ],
   "mistake": [
    "Eu acabei machucar minhas costas.",
    "Eu acabei de machucar minhas costas.",
    "When acabar means “to have just done”, it needs de before the infinitive."
   ]
  },
  "dialogue": {
   "title": "Acabou de acontecer",
   "lines": [
    [
     "A",
     "Você está ferida?",
     "Are you hurt?"
    ],
    [
     "B",
     "Eu acabei de machucar minhas costas.",
     "I just hurt my back."
    ],
    [
     "A",
     "Quando aconteceu?",
     "When did it happen?"
    ],
    [
     "B",
     "Agora mesmo, no carro.",
     "Just now, in the car."
    ],
    [
     "A",
     "Você já foi ao médico?",
     "Have you been to the doctor yet?"
    ],
    [
     "B",
     "Ainda não. Eu nem mesmo tentei.",
     "Not yet. I haven't even tried."
    ],
    [
     "A",
     "Ok, escuta. Vou dar uma olhada.",
     "OK, listen. I'll take a look."
    ]
   ],
   "qs": [
    {
     "q": "What has just happened to B?",
     "a": [
      "She just hurt her back",
      "She hurt her back"
     ]
    },
    {
     "q": "Has B been to the doctor?",
     "a": [
      "Not yet",
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about your week. Say one thing you have just done, one thing you had already done before something else happened, and one thing you have not done yet. Finish with a question for your friend.",
   "sub": "A good answer uses acabar de + infinitive, já, ainda não, and tinha + participle or ter + participle, and ends with a question.",
   "use": [
    "já",
    "ainda não",
    "nem mesmo"
   ],
   "model": [
    "Oi, Ana! Acabei de chegar a Lisboa e estou cansado, mas feliz. Já tinha comido antes de sair, então não preciso jantar agora. Ainda não vi a casa dos pais do meu amigo, mas vou lá amanhã. O Tom tem estudado francês todos os dias. Eu nem mesmo abri o livro esta semana! E você, já terminou o seu trabalho? Quando foi a última vez que você viajou?",
    "The model places each event in time with acabei de, já tinha comido, ainda não and tem estudado."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Deve estar…: deduction and speculation",
  "goal": "Make confident and cautious guesses about the present and the past.",
  "can": [
   "I can make a deduction with dever + infinitive: deve estar, deve ser.",
   "I can speculate with talvez and é possível que + subjunctive.",
   "I can say what probably will happen or could have happened: provavelmente, poderia ter feito."
  ],
  "words": [
   [
    "deve",
    "must (a deduction); should",
    "v"
   ],
   [
    "linda",
    "beautiful",
    "adj"
   ],
   [
    "louco",
    "crazy, out of one's mind",
    "adj"
   ],
   [
    "provavelmente",
    "probably",
    "adv"
   ],
   [
    "é possível que",
    "it is possible that, maybe",
    "phrase"
   ],
   [
    "errado",
    "wrong, wrongly",
    "adj"
   ],
   [
    "valer a pena",
    "to be worth it",
    "phrase"
   ],
   [
    "poderia",
    "could, might",
    "v"
   ],
   [
    "pouco provável",
    "unlikely",
    "phrase"
   ],
   [
    "frustrado",
    "frustrated",
    "adj"
   ],
   [
    "esteja",
    "is (present subjunctive of estar)",
    "v"
   ],
   [
    "doente",
    "ill, sick",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: dever, talvez, é possível que",
   "summary": "Use dever + infinitive for a confident guess: Paris deve ser linda (Paris must be beautiful).",
   "body": [
    "When you are fairly sure of something you cannot see, use **dever** + infinitive: **Tom deve estar mais feliz agora** (Tom must be happier now), **Paris deve ser linda** (Paris must be beautiful), **Devo estar louco** (I must be out of my mind). The same verb also gives advice, as in **O que devo fazer?** (What should I do?), so context tells you whether it is a deduction or a duty.",
    "For a weaker guess, put **talvez** before the verb and use the subjunctive. For a past guess the subjunctive is **tenha** + participle: **Talvez você tenha feito errado** (Maybe you did it wrong), **Talvez tenha valido a pena** (Perhaps it was worth it).",
    "**É possível que** and **é pouco provável que** also take the subjunctive: **É possível que neve** (Maybe it will snow), where **neve** is the subjunctive of **nevar**; and in the news, **é pouco provável que o motorista do veículo que atingiu o fotógrafo seja acusado criminalmente** (the driver is unlikely to face criminal charges).",
    "**Provavelmente** is an adverb, so the verb stays in the indicative: **Isso provavelmente vai acontecer** (That'll probably happen). For a possibility in the past that did not happen, use **poderia ter** + participle: **Você poderia ter feito** (You could have done it)."
   ],
   "ex": [
    [
     "Tom deve estar mais feliz agora.",
     "Tom must be happier now."
    ],
    [
     "Paris deve ser linda.",
     "Paris must be beautiful."
    ],
    [
     "Talvez você tenha feito errado.",
     "Maybe you did it wrong."
    ],
    [
     "É possível que neve.",
     "Maybe it will snow."
    ],
    [
     "Isso provavelmente vai acontecer.",
     "That'll probably happen."
    ],
    [
     "Você poderia ter feito.",
     "You could have done it."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese: Paris must be beautiful.",
     [
      "Paris deve ser linda."
     ]
    ],
    [
     "Say in Portuguese (a man speaking): I must be out of my mind.",
     [
      "Devo estar louco.",
      "Eu devo estar louco."
     ]
    ],
    [
     "Say in Portuguese, starting with Talvez: Maybe you did it wrong.",
     [
      "Talvez você tenha feito errado."
     ]
    ],
    [
     "Say in Portuguese, starting with É possível que: Maybe it will snow.",
     [
      "É possível que neve."
     ]
    ],
    [
     "Say in Portuguese, using provavelmente: That'll probably happen.",
     [
      "Isso provavelmente vai acontecer.",
      "Provavelmente isso vai acontecer."
     ]
    ],
    [
     "Say in Portuguese: You could have done it.",
     [
      "Você poderia ter feito.",
      "Você poderia ter feito isso."
     ]
    ]
   ],
   "mistake": [
    "Talvez você tem feito errado.",
    "Talvez você tenha feito errado.",
    "With talvez before the verb, use the subjunctive tenha, not the indicative tem."
   ]
  },
  "dialogue": {
   "title": "Onde está o Tom?",
   "lines": [
    [
     "A",
     "Você sabe onde o carro de Tom está estacionado?",
     "Do you know where Tom's car is parked?"
    ],
    [
     "B",
     "Não sei. Ele deve estar em casa.",
     "I don't know. He must be at home."
    ],
    [
     "A",
     "Ele não disse quando voltaria.",
     "He didn't say when he would return."
    ],
    [
     "B",
     "Talvez ele tenha esquecido.",
     "Maybe he forgot."
    ],
    [
     "A",
     "Você parece frustrado.",
     "You look frustrated."
    ],
    [
     "B",
     "É possível que ele esteja doente.",
     "It's possible that he's ill."
    ],
    [
     "A",
     "Isso provavelmente vai passar. Vou dar uma olhada.",
     "That'll probably pass. I'll go take a look."
    ]
   ],
   "qs": [
    {
     "q": "Where does B think Tom must be?",
     "a": [
      "At home",
      "Home"
     ]
    },
    {
     "q": "What does B think is possible?",
     "a": [
      "That Tom is ill",
      "That he is sick"
     ]
    }
   ]
  },
  "text": {
   "title": "O motorista e o fotógrafo",
   "kind": "Article",
   "paras": [
    [
     "Segundo a polícia, é pouco provável que o motorista do veículo que atingiu o fotógrafo seja acusado criminalmente. O caso ainda está sendo investigado.",
     "According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges. The case is still being investigated."
    ],
    [
     "Ninguém sabe onde o motorista está agora. Ele deve estar com medo, e talvez tenha deixado a cidade.",
     "No one knows where the driver is now. He must be afraid, and maybe he has left the city."
    ],
    [
     "O fotógrafo está no hospital. Os médicos acham que ele provavelmente vai ficar bem.",
     "The photographer is in hospital. The doctors think he will probably be fine."
    ]
   ],
   "qs": [
    {
     "q": "What do the police think is unlikely?",
     "a": [
      "That the driver will be charged",
      "That the driver faces criminal charges"
     ]
    },
    {
     "q": "Where is the photographer now?",
     "a": [
      "In hospital",
      "In the hospital"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Disse para não…: reporting requests and advice",
  "goal": "Report what people told, asked, begged or allowed someone to do.",
  "can": [
   "I can report an instruction with dizer a alguém para + infinitive.",
   "I can report a request in the past with para que + imperfect subjunctive: implorou para que voltasse.",
   "I can say that someone forced or let someone do something: forçou a, deixe-me."
  ],
  "words": [
   [
    "implorou",
    "begged",
    "v"
   ],
   [
    "forçou",
    "forced",
    "v"
   ],
   [
    "aconselha",
    "advises",
    "v"
   ],
   [
    "anotações",
    "notes",
    "n"
   ],
   [
    "terminar",
    "to finish",
    "v"
   ],
   [
    "deixe-me",
    "let me",
    "phrase"
   ],
   [
    "de boca aberta",
    "with one's mouth open",
    "phrase"
   ],
   [
    "voltasse",
    "came back (imperfect subjunctive)",
    "v"
   ],
   [
    "desistisse",
    "gave up (imperfect subjunctive)",
    "v"
   ],
   [
    "bastante",
    "a lot, hard",
    "adv"
   ],
   [
    "teste",
    "test",
    "n"
   ],
   [
    "descansar",
    "to rest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported requests, advice and permission",
   "summary": "Report an instruction with dizer a alguém para + infinitive: Tom disse ao filho para não comer de boca aberta (Tom told his son not to eat with his mouth open).",
   "body": [
    "To report an instruction, use **dizer a** + person + **para** + infinitive: **Tom disse ao filho para não comer de boca aberta** (Tom told his son not to eat with his mouth open). A negative instruction simply puts **não** before the infinitive.",
    "A stronger request in the past can use **para que** + imperfect subjunctive: **Tom implorou para que a Mary voltasse para casa** (Tom begged Mary to come home). The same tense follows a past wish or expectation: **Esperava que Tom desistisse** (I expected Tom to give up).",
    "To make someone do something, use **forçar** + person + **a** + infinitive: **Ela o forçou a se sentar** (She forced him to sit down). To let someone do something, use **deixar** + person + infinitive: **Você me deixa ver suas anotações?** (Could you let me see your notes?), **Deixe-me terminar** (Let me finish).",
    "Compare a direct quotation with a report. The direct words are **Ele me disse: “Estude bastante que você passará no teste.”** The report turns the imperative into **para** + infinitive: **Ele me disse para estudar bastante.** To ask for advice, use **aconselhar**: **O que você me aconselha?** (What do you suggest that I do?)"
   ],
   "ex": [
    [
     "Tom disse ao filho para não comer de boca aberta.",
     "Tom told his son not to eat with his mouth open."
    ],
    [
     "Tom implorou para que a Mary voltasse para casa.",
     "Tom begged Mary to come home."
    ],
    [
     "Esperava que Tom desistisse.",
     "I expected Tom to give up."
    ],
    [
     "Ela o forçou a se sentar.",
     "She forced him to sit down."
    ],
    [
     "Você me deixa ver suas anotações?",
     "Could you let me see your notes?"
    ],
    [
     "O que você me aconselha?",
     "What do you suggest that I do?"
    ]
   ],
   "drills": [
    [
     "Say in Portuguese: Tom told his son not to eat with his mouth open.",
     [
      "Tom disse ao filho para não comer de boca aberta.",
      "O Tom disse ao filho para não comer de boca aberta."
     ]
    ],
    [
     "Say in Portuguese, using implorar: Tom begged Mary to come home.",
     [
      "Tom implorou para que a Mary voltasse para casa.",
      "Tom implorou para que Mary voltasse para casa."
     ]
    ],
    [
     "Say in Portuguese: She forced him to sit down.",
     [
      "Ela o forçou a se sentar."
     ]
    ],
    [
     "Say in Portuguese, with the pronoun after the verb: Let me finish.",
     [
      "Deixe-me terminar."
     ]
    ],
    [
     "Ask in Portuguese, using aconselhar: What do you suggest that I do?",
     [
      "O que você me aconselha?"
     ]
    ],
    [
     "Say in Portuguese: I expected Tom to give up.",
     [
      "Esperava que Tom desistisse.",
      "Eu esperava que Tom desistisse.",
      "Esperava que o Tom desistisse."
     ]
    ]
   ],
   "mistake": [
    "Tom implorou para que a Mary volta para casa.",
    "Tom implorou para que a Mary voltasse para casa.",
    "After a past request verb with para que, use the imperfect subjunctive voltasse, not the present indicative."
   ]
  },
  "dialogue": {
   "title": "O que o médico disse?",
   "lines": [
    [
     "A",
     "O que o médico disse?",
     "What did the doctor say?"
    ],
    [
     "B",
     "Ele me disse para descansar e beber muita água.",
     "He told me to rest and drink a lot of water."
    ],
    [
     "A",
     "E para não trabalhar?",
     "And not to work?"
    ],
    [
     "B",
     "Sim, ele também me disse para não trabalhar esta semana.",
     "Yes, he also told me not to work this week."
    ],
    [
     "A",
     "Você devia estar descansando, então!",
     "You should be resting, then!"
    ],
    [
     "B",
     "Eu sei. Minha mãe implorou para que eu voltasse para casa.",
     "I know. My mother begged me to come home."
    ],
    [
     "A",
     "Deixe-me ajudar.",
     "Let me help."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor tell B to do?",
     "a": [
      "Rest and drink a lot of water",
      "To rest"
     ]
    },
    {
     "q": "What did B's mother beg B to do?",
     "a": [
      "Come home",
      "To come home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend asks what advice people gave you before an important exam. Report at least three pieces of advice or requests, saying who gave each one, and say whether anyone forced you to do anything.",
   "sub": "A good answer reports instructions with dizer para + infinitive, one request with para que + imperfect subjunctive, and uses forçar a or deixar.",
   "use": [
    "bastante",
    "teste",
    "implorou"
   ],
   "model": [
    "Antes do exame, todo mundo quis me ajudar. Meu professor me disse para estudar bastante e para ler cada pergunta duas vezes. Ele sempre repetia: “Estude bastante que você passará no teste.” Minha mãe implorou para que eu dormisse cedo, e meu amigo Tom me disse para não beber café à noite. Meu pai só pediu que eu ficasse calmo. Ninguém me forçou a estudar, e meus pais até me deixaram sair no sábado. No dia do exame, eu estava tranquilo e terminei tudo a tempo.",
    "The model mixes a report with dizer para, a direct quotation, and implorar para que + imperfect subjunctive."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Parece que…: hedging and stance",
  "goal": "Show exactly how sure you are of a claim and whose claim it is.",
  "can": [
   "I can soften a statement with parecer: parece óbvio, parece ser, parece que.",
   "I can mark doubt with aparentemente, supostamente and provavelmente.",
   "I can attribute a claim to a source with segundo and divulgar que."
  ],
  "words": [
   [
    "parece que",
    "it seems that",
    "phrase"
   ],
   [
    "óbvio",
    "obvious",
    "adj"
   ],
   [
    "aparentemente",
    "apparently",
    "adv"
   ],
   [
    "supostamente",
    "supposedly",
    "adv"
   ],
   [
    "interessante",
    "interesting",
    "adj"
   ],
   [
    "relutante",
    "reluctant",
    "adj"
   ],
   [
    "concordar",
    "to agree",
    "v"
   ],
   [
    "tem certeza",
    "are you sure, is sure",
    "phrase"
   ],
   [
    "para dizer o mínimo",
    "to say the least",
    "phrase"
   ],
   [
    "segundo",
    "according to",
    "prep"
   ],
   [
    "divulgou",
    "announced, made public",
    "v"
   ],
   [
    "pelo menos",
    "at least",
    "adv"
   ],
   [
    "inquieto",
    "uneasy, alarmed",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Hedging: parecer, aparentemente, segundo",
   "summary": "Soften a claim with parece que: Parece que ela está feliz (It seems that she's happy).",
   "body": [
    "**Parecer** lets you present a claim as an impression. It works in three patterns: with an adjective, **Parece óbvio** (It seems obvious); with **ser** or **estar** + adjective, **Isso parece ser muito interessante** (It seems very interesting); and with **que** + a full clause, **Parece que ela está feliz** (It seems that she's happy). Add a pronoun to make it your personal view: **Me parece interessante** (It seems interesting to me).",
    "Adverbs place the claim at a distance. **Aparentemente** says the evidence points one way: **Tom aparentemente não conseguiu o que queria** (Tom apparently couldn't get what he wanted). **Supostamente** says this is what is expected or claimed: **Ela supostamente deveria voltar na hora do almoço** (She's supposed to be back by lunchtime).",
    "The conditional softens a judgement further: **Eu acho que Tom poderia estar relutante em fazê-lo** (I think Tom might be reluctant to do it). At the other end of the scale, **Tem certeza de que o livro está nesta estante?** (Are you sure the book is on this shelf?) asks for full certainty, while **Eu não sei se Tom vai concordar com isso** openly admits doubt.",
    "In reports, name the source rather than vouching for the claim yourself: **Segundo a polícia, …** (According to police, …), or use a reporting verb such as **divulgar**: **Na semana passada, o METI divulgou que a Apple o havia informado de mais 34 incidentes de superaquecimento.** Notice **havia informado**: the report moves the earlier event one step back in time.",
    "Fixed phrases can hedge in the opposite direction, signalling that the real situation is worse than the words: **seria desconfortável, para dizer o mínimo** (would be uncomfortable, to say the least). **Pelo menos** (at least) sets a lower limit: **levaria pelo menos uma hora** (it took at least an hour)."
   ],
   "ex": [
    [
     "Parece que ela está feliz.",
     "It seems that she's happy."
    ],
    [
     "Isso parece ser muito interessante.",
     "It seems very interesting."
    ],
    [
     "Tom aparentemente não conseguiu o que queria.",
     "Tom apparently couldn't get what he wanted."
    ],
    [
     "Ela supostamente deveria voltar na hora do almoço.",
     "She's supposed to be back by lunchtime."
    ],
    [
     "Eu acho que Tom poderia estar relutante em fazê-lo.",
     "I think Tom might be reluctant to do it."
    ],
    [
     "Eu não sei se Tom vai concordar com isso.",
     "I'm not sure that Tom is going to agree to this."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese, using parece que: It seems that she's happy.",
     [
      "Parece que ela está feliz."
     ]
    ],
    [
     "Say in Portuguese: It seems obvious.",
     [
      "Parece óbvio."
     ]
    ],
    [
     "Say in Portuguese, using aparentemente: Tom apparently couldn't get what he wanted.",
     [
      "Tom aparentemente não conseguiu o que queria.",
      "O Tom aparentemente não conseguiu o que queria."
     ]
    ],
    [
     "Say in Portuguese, with the pronoun first: It seems interesting to me.",
     [
      "Me parece interessante."
     ]
    ],
    [
     "Say in Portuguese, using supostamente: She's supposed to be back by lunchtime.",
     [
      "Ela supostamente deveria voltar na hora do almoço."
     ]
    ],
    [
     "Say in Portuguese, using não sei se: I'm not sure Tom is going to agree to this.",
     [
      "Eu não sei se Tom vai concordar com isso.",
      "Não sei se Tom vai concordar com isso.",
      "Não sei se o Tom vai concordar com isso."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Depois da reunião",
   "lines": [
    [
     "A",
     "Como foi a reunião?",
     "How was the meeting?"
    ],
    [
     "B",
     "Parece que o projeto foi aprovado.",
     "It seems the project was approved."
    ],
    [
     "A",
     "Tem certeza?",
     "Are you sure?"
    ],
    [
     "B",
     "Não totalmente. Segundo o Tom, o chefe gostou da ideia.",
     "Not totally. According to Tom, the boss liked the idea."
    ],
    [
     "A",
     "Mas Tom parece inquieto.",
     "But Tom looks uneasy."
    ],
    [
     "B",
     "Eu acho que ele poderia estar relutante em mudar de equipe.",
     "I think he might be reluctant to change teams."
    ],
    [
     "A",
     "Eu não sei se ele vai concordar com isso.",
     "I'm not sure he's going to agree to that."
    ],
    [
     "B",
     "Pelo menos o projeto foi aprovado.",
     "At least the project was approved."
    ]
   ],
   "qs": [
    {
     "q": "How sure is B that the project was approved?",
     "a": [
      "Not totally sure",
      "Not completely sure"
     ]
    },
    {
     "q": "Who is B's source?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Incidentes “não graves”",
   "kind": "Article",
   "paras": [
    [
     "Na semana passada, o METI divulgou que a Apple o havia informado de mais 34 incidentes de superaquecimento, os quais a empresa classificou como “não graves”.",
     "Last week, METI announced that Apple had informed it of 34 additional overheating incidents, which the company called “non-serious”."
    ],
    [
     "Segundo a empresa, o problema está sendo resolvido. No entanto, parece que alguns clientes não estão satisfeitos.",
     "According to the company, the problem is being solved. However, it seems that some customers are not satisfied."
    ],
    [
     "Provavelmente é cedo para tirar conclusões. Mas um telefone que está superaquecendo seria desconfortável, para dizer o mínimo.",
     "It is probably too early to draw conclusions. But a phone that is overheating would be uncomfortable, to say the least."
    ]
   ],
   "qs": [
    {
     "q": "How did the company describe the incidents?",
     "a": [
      "Non-serious",
      "Not serious"
     ]
    },
    {
     "q": "What does the writer say about drawing conclusions?",
     "a": [
      "It is probably too early",
      "Probably too early"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Primeiro de tudo…: structuring an argument",
  "goal": "Open, build, highlight and close an argument with the right connecting phrases.",
  "can": [
   "I can open and close an argument with primeiro de tudo, finalmente and até que enfim.",
   "I can add points with além de and além disso, and highlight one with sobretudo.",
   "I can state causes and results with como resultado de and devido a."
  ],
  "words": [
   [
    "primeiro de tudo",
    "first of all",
    "phrase"
   ],
   [
    "além de",
    "in addition to, besides",
    "prep"
   ],
   [
    "além disso",
    "furthermore, moreover",
    "adv"
   ],
   [
    "sobretudo",
    "above all",
    "adv"
   ],
   [
    "como resultado de",
    "as a result of",
    "phrase"
   ],
   [
    "devido a",
    "due to",
    "prep"
   ],
   [
    "finalmente",
    "finally",
    "adv"
   ],
   [
    "até que enfim",
    "at last, finally",
    "phrase"
   ],
   [
    "deste modo",
    "thus, in this way",
    "adv"
   ],
   [
    "poluição",
    "pollution",
    "n"
   ],
   [
    "preocupado",
    "worried",
    "adj"
   ],
   [
    "saúde",
    "health",
    "n"
   ],
   [
    "especialista",
    "specialist, expert, scholar",
    "n"
   ]
  ],
  "grammar": {
   "title": "Structuring an argument: opening, adding, highlighting and closing",
   "summary": "Open an argument with primeiro de tudo: Primeiro de tudo, estou muito preocupado com a saúde de minha filha (First of all, I'm very worried about my daughter's health).",
   "body": [
    "An argument needs a clear first step. **Primeiro de tudo** opens the most important point, followed by a comma: **Primeiro de tudo, estou muito preocupado com a saúde de minha filha** (First of all, I'm very worried about my daughter's health).",
    "To add a point inside the same sentence, use **além de** + infinitive or noun: **Além de ser uma boa professora, ela era uma grande especialista**; with a noun, **de** contracts with the article: **Além do gelo esmagador, …**. To add a point in a new sentence, use **além disso**: **Além disso, a aparência externa e a forma do esqueleto da rã contribuem para o seu carácter distintivo.**",
    "To state a cause, use **como resultado de** or **devido a**, again contracting with the article: **Como resultado da poluição, o lago está sem qualquer forma de vida**; **devido ao seu amplo uso nos Estados Unidos** (due to its widespread use within the United States).",
    "**Sobretudo** highlights the point that matters most. It can open the sentence, **Sobretudo não se esqueça de me escrever** (Above all, don't forget to write me), or follow the verb, **Eu amo sobretudo esse livro** (I love this book above all).",
    "To close, **finalmente** marks the last step or the end of a long wait: **Tom finalmente acordou** (Tom finally woke up). **Até que enfim** sounds like “at last!”: **Até que enfim, é sexta-feira.** **Deste modo** draws a conclusion from what came before: **E deste modo o leão se apaixonou pela ovelha** (And thus the lion fell in love with the ewe)."
   ],
   "ex": [
    [
     "Primeiro de tudo, estou muito preocupado com a saúde de minha filha.",
     "First of all, I'm very worried about my daughter's health."
    ],
    [
     "Além de ser uma boa professora, ela era uma grande especialista.",
     "In addition to being a good teacher, she was a great scholar."
    ],
    [
     "Além disso, a aparência externa e a forma do esqueleto da rã contribuem para o seu carácter distintivo.",
     "Furthermore, the frog's external appearance and skeletal shape add to its distinctiveness."
    ],
    [
     "Como resultado da poluição, o lago está sem qualquer forma de vida.",
     "As a result of pollution, the lake is without any form of life."
    ],
    [
     "Sobretudo não se esqueça de me escrever.",
     "Above all, don't forget to write me."
    ],
    [
     "Até que enfim, é sexta-feira.",
     "Finally, it's Friday."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese (a man speaking): First of all, I'm very worried about my daughter's health.",
     [
      "Primeiro de tudo, estou muito preocupado com a saúde de minha filha.",
      "Primeiro de tudo, estou muito preocupado com a saúde da minha filha."
     ]
    ],
    [
     "Say in Portuguese, using como resultado de: As a result of pollution, the lake is without any form of life.",
     [
      "Como resultado da poluição, o lago está sem qualquer forma de vida."
     ]
    ],
    [
     "Say in Portuguese, starting with sobretudo: Above all, don't forget to write me.",
     [
      "Sobretudo não se esqueça de me escrever.",
      "Sobretudo, não se esqueça de me escrever."
     ]
    ],
    [
     "Say in Portuguese, with sobretudo after the verb: I love this book above all.",
     [
      "Eu amo sobretudo esse livro.",
      "Amo sobretudo esse livro."
     ]
    ],
    [
     "Say in Portuguese, using finalmente: Tom finally woke up.",
     [
      "Tom finalmente acordou.",
      "O Tom finalmente acordou."
     ]
    ],
    [
     "Say in Portuguese, using até que enfim: Finally, it's Friday.",
     [
      "Até que enfim, é sexta-feira.",
      "Até que enfim é sexta-feira."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Preparando a apresentação",
   "lines": [
    [
     "A",
     "Como vamos começar a apresentação?",
     "How are we going to start the presentation?"
    ],
    [
     "B",
     "Primeiro de tudo, falamos da poluição do lago.",
     "First of all, we talk about the pollution of the lake."
    ],
    [
     "A",
     "Além disso, temos que mostrar os dados.",
     "Furthermore, we have to show the data."
    ],
    [
     "B",
     "Como resultado da poluição, o lago está sem qualquer forma de vida.",
     "As a result of pollution, the lake is without any form of life."
    ],
    [
     "A",
     "Isso é aquilo em que nos devemos focar agora.",
     "That's what we ought to be focused on now."
    ],
    [
     "B",
     "Concordo. E finalmente, o que podemos fazer?",
     "I agree. And finally, what can we do?"
    ],
    [
     "A",
     "Sobretudo, temos que proteger a saúde das crianças.",
     "Above all, we have to protect the children's health."
    ]
   ],
   "qs": [
    {
     "q": "What will they talk about first?",
     "a": [
      "The pollution of the lake",
      "Pollution"
     ]
    },
    {
     "q": "What matters above all, according to A?",
     "a": [
      "Protecting the children's health",
      "The children's health"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece for a local newsletter arguing that the town must protect its lake. Open with your main point, add at least two further reasons, highlight the most important one, and close with a request to the town council.",
   "sub": "A good answer opens with primeiro de tudo, adds points with além disso or além de, states a cause with como resultado de, highlights with sobretudo and closes with finalmente.",
   "use": [
    "primeiro de tudo",
    "além disso",
    "sobretudo"
   ],
   "model": [
    "Primeiro de tudo, o lago é importante para todos nós e a cidade tem o dever de protegê-lo. Como resultado da poluição, a água está escura e já quase não se veem peixes. Além disso, os turistas não vêm mais à cidade, e os restaurantes e hotéis perdem clientes a cada verão. Há quem diga que limpar o lago custa caro demais. No entanto, não fazer nada vai custar ainda mais. Sobretudo, temos que proteger a saúde das crianças, que sempre nadaram ali e agora só podem olhar a água de longe. Finalmente, peço à câmara municipal que proíba o despejo de lixo no lago e que tome uma decisão antes do próximo verão.",
    "The model signals each step with a connector: opening, cause, addition, an objection answered with no entanto, highlight and closing request. The town and its lake are invented."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Sede amigáveis: tu, vós and older forms of address",
  "goal": "Recognise tu and vós verb forms in texts and relate them to the everyday você and vocês.",
  "can": [
   "I can recognise vós forms such as sabeis, sede, deliráveis, prometais and fareis.",
   "I can use tu forms with teus and te, and the negative tu imperative: não devores.",
   "I can restate a vós sentence with vocês."
  ],
  "words": [
   [
    "vós",
    "you (plural, older form)",
    "particle"
   ],
   [
    "sabeis",
    "you (vós) know",
    "v"
   ],
   [
    "sede",
    "be! (vós imperative of ser)",
    "v"
   ],
   [
    "deliráveis",
    "you (vós) were delirious",
    "v"
   ],
   [
    "prometais",
    "you (vós) promise (subjunctive)",
    "v"
   ],
   [
    "fareis",
    "you (vós) will do",
    "v"
   ],
   [
    "amigáveis",
    "friendly (plural)",
    "adj"
   ],
   [
    "teus",
    "your (tu, plural possessions)",
    "adj"
   ],
   [
    "traem",
    "betray",
    "v"
   ],
   [
    "pensamentos",
    "thoughts",
    "n"
   ],
   [
    "devores",
    "devour, wolf down (tu subjunctive)",
    "v"
   ],
   [
    "deverias",
    "you (tu) should",
    "v"
   ],
   [
    "devagar",
    "slowly",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Tu and vós: second-person forms across varieties and periods",
   "summary": "Recognise the vós imperative: Sede amigáveis (Be friendly).",
   "body": [
    "Portuguese marks politeness in its pronouns with a binary distinction, and it addresses people in more than one way. With **você**, the verb takes third-person endings; with **tu**, it has its own endings. Compare two ways of asking the same question: **Foi você quem encontrou?** and **Foste tu que encontraste?** (Were you the one who found it?).",
    "**Tu** has its own possessive and object pronoun: **Teus pensamentos te traem** (Your thoughts betray you). The tu imperative can carry the pronoun after it: **Vai-te daqui, Satanás!** (Go away, Satan!).",
    "The prohibitive is a special form plus the normal negative: for **tu**, **não** + the subjunctive ending **-es**: **Não devores a comida. Deverias comer mais devagar.** (Don't wolf your food down. You should eat more slowly.) **Deverias** is the tu conditional of **dever**.",
    "**Vós** is the older second-person plural with its own endings. In the present: **Sabeis ler?** (Can you read?); in the imperfect: **Vós deliráveis** (You were delirious); in the imperative: **Sede amigáveis** (Be friendly); in the subjunctive and future together: **Quero que me prometais que fareis isso** (I want you to promise me that you'll do that).",
    "In everyday sentences, plural “you” is **vocês** with third-person plural verbs: **Vocês estão perdidos?** (Are you all lost?), **Vocês gostaram de Boston?** (Did you like Boston?). Learn to recognise the vós endings **-is**, **-eis**, **-ais** and **-de** when reading, and use vocês when you speak."
   ],
   "ex": [
    [
     "Sabeis ler?",
     "Can you read? (vós)"
    ],
    [
     "Sede amigáveis.",
     "Be friendly. (vós)"
    ],
    [
     "Vós deliráveis.",
     "You were delirious."
    ],
    [
     "Quero que me prometais que fareis isso.",
     "I want you to promise me that you'll do that."
    ],
    [
     "Teus pensamentos te traem.",
     "Your thoughts betray you."
    ],
    [
     "Não devores a comida. Deverias comer mais devagar.",
     "Don't wolf your food down. You should eat more slowly."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese, using the vós imperative: Be friendly.",
     [
      "Sede amigáveis."
     ]
    ],
    [
     "Ask in Portuguese, using vós: Can you read?",
     [
      "Sabeis ler?"
     ]
    ],
    [
     "Say in Portuguese, using the tu possessive: Your thoughts betray you.",
     [
      "Teus pensamentos te traem.",
      "Os teus pensamentos te traem."
     ]
    ],
    [
     "Say in Portuguese, addressing one person as tu: Don't wolf your food down.",
     [
      "Não devores a comida."
     ]
    ],
    [
     "Ask in Portuguese, using tu: Were you the one who found it?",
     [
      "Foste tu que encontraste?"
     ]
    ],
    [
     "Ask in Portuguese, using vocês, to a group of men: Are you all lost?",
     [
      "Vocês estão perdidos?"
     ]
    ]
   ],
   "mistake": [
    "Vós sabem ler?",
    "Sabeis ler?",
    "Vós takes its own ending, sabeis; the ending -em belongs with vocês, as in Vocês estão perdidos?"
   ]
  },
  "dialogue": {
   "title": "Uma frase antiga",
   "lines": [
    [
     "A",
     "Olha esta frase antiga: Sede amigáveis.",
     "Look at this old sentence: Be friendly."
    ],
    [
     "B",
     "Sede? Isso é do verbo ser?",
     "Sede? Is that from the verb ser?"
    ],
    [
     "A",
     "Sim, é o imperativo de vós.",
     "Yes, it's the vós imperative."
    ],
    [
     "B",
     "E como dizemos isso hoje?",
     "And how do we say that today?"
    ],
    [
     "A",
     "Dizemos: sejam amigáveis. Usamos vocês.",
     "We say: be friendly. We use vocês."
    ],
    [
     "B",
     "E Sabeis ler? quer dizer Vocês sabem ler?",
     "And does Sabeis ler? mean Vocês sabem ler?"
    ],
    [
     "A",
     "Exatamente.",
     "Exactly."
    ]
   ],
   "qs": [
    {
     "q": "Which verb does sede come from here?",
     "a": [
      "Ser",
      "The verb ser"
     ]
    },
    {
     "q": "Which pronoun do they use today instead of vós?",
     "a": [
      "Vocês"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A classmate has found an old text full of vós forms. Write a short explanation in Portuguese of how three of its sentences would be said today with vocês, and say when it is useful to know the older forms.",
   "sub": "A good answer quotes at least three vós forms, gives the vocês equivalent of each, and ends with a sentence on reading older texts.",
   "use": [
    "sede",
    "sabeis",
    "deliráveis"
   ],
   "model": [
    "No texto que você encontrou há três formas de vós que hoje quase ninguém usa quando fala. “Sede amigáveis” não tem nada a ver com a sede de quem quer beber água: é o imperativo do verbo ser, e hoje dizemos “sejam amigáveis”. “Sabeis ler?” é uma pergunta no presente; atualmente perguntamos “vocês sabem ler?”. Por fim, “vós deliráveis” está no imperfeito e quer dizer “vocês deliravam” ou, numa conversa, “vocês estavam delirando”. Como você vê, o sentido não muda; o que muda é o pronome e, com ele, o verbo. Não é preciso falar assim, mas convém reconhecer essas formas, pois elas ainda aparecem em orações, na poesia e em muitos textos antigos.",
    "The model pairs each vós form with its vocês equivalent, names the tense or mood, and closes with when the older forms matter."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Colar na prova: humour, wordplay and allusion",
  "goal": "Understand and use jokes, aphorisms, proverbs and allusions that depend on double meanings or a twist.",
  "can": [
   "I can explain a joke that turns on a double meaning, such as colar na prova de metafísica.",
   "I can recognise the twist in an aphorism: exceto os seus, não é senão.",
   "I can use fixed images such as um colírio para os olhos and estava uma droga."
  ],
  "words": [
   [
    "colírio",
    "eye drops",
    "n"
   ],
   [
    "droga",
    "drug; (colloquial) rubbish, a flop",
    "n"
   ],
   [
    "filósofo",
    "philosopher",
    "n"
   ],
   [
    "exceto",
    "except",
    "prep"
   ],
   [
    "senão",
    "but, except (after a negative)",
    "conj"
   ],
   [
    "brinquedo",
    "toy, plaything",
    "n"
   ],
   [
    "mente",
    "mind",
    "n"
   ],
   [
    "adie",
    "put off (subjunctive and imperative of adiar)",
    "v"
   ],
   [
    "expulso",
    "expelled, thrown out",
    "adj"
   ],
   [
    "colar",
    "to glue; (colloquial) to cheat in an exam",
    "v"
   ],
   [
    "metafísica",
    "metaphysics",
    "n"
   ],
   [
    "espiando",
    "peeping, spying",
    "v"
   ],
   [
    "alma",
    "soul",
    "n"
   ]
  ],
  "grammar": {
   "title": "Humour and allusion: double meanings, twists and proverbs",
   "summary": "Fixed images are not translated word for word: Você é um colírio para os olhos (literally “you are eye drops for the eyes”) means “You're a sight for sore eyes”.",
   "body": [
    "Much everyday humour rests on fixed images that you must learn whole. **Você é um colírio para os olhos** uses **colírio** (eye drops) where English says “a sight for sore eyes”. **A festa estava uma droga** (The party was a flop) uses **droga** as a colloquial verdict, with **estar** + **uma** + noun.",
    "Jokes often turn on a word with two meanings. In **Fui expulso do colégio por colar na prova de metafísica: eu estava espiando dentro da alma do garoto que se sentava ao meu lado**, **colar** is colloquial for cheating in an exam, but the subject, **metafísica**, turns ordinary copying into **espiando dentro da alma** (looking into the soul). The joke is a translation of a line often attributed to Woody Allen, so it is also an allusion.",
    "Aphorisms hide their twist at the end. **Um filósofo é um homem que pode resolver todos os problemas, exceto os seus** builds up a grand claim and undoes it with **exceto os seus** (except for his own). **A mente não é senão um brinquedo do corpo** uses **não é senão** (is nothing but) to reverse the usual ranking of mind over body.",
    "Allusion borrows a famous form. **Assim falava Zaratustra** (Thus spoke Zarathustra) echoes the title of Nietzsche's book, and a writer can reuse the frame **Assim falava …** for anyone. Proverbs are a favourite target, because the listener already knows the ending: **Não adie até amanhã o que você pode fazer hoje** (Never put off until tomorrow what you can do today).",
    "Borrowed phrases also travel into Portuguese unchanged and carry their tone with them: **C'est la vie.** is used as it is, to shrug at bad luck."
   ],
   "ex": [
    [
     "Você é um colírio para os olhos.",
     "You're a sight for sore eyes."
    ],
    [
     "A festa estava uma droga.",
     "The party was a flop."
    ],
    [
     "Um filósofo é um homem que pode resolver todos os problemas, exceto os seus.",
     "A philosopher is a man who can solve all problems, except for his own."
    ],
    [
     "A mente não é senão um brinquedo do corpo.",
     "The mind is nothing but a plaything of the body."
    ],
    [
     "Não adie até amanhã o que você pode fazer hoje.",
     "Never put off until tomorrow what you can do today."
    ],
    [
     "Fui expulso do colégio por colar na prova de metafísica: eu estava espiando dentro da alma do garoto que se sentava ao meu lado.",
     "I was thrown out of college for cheating on the metaphysics exam; I looked into the soul of the boy sitting next to me."
    ]
   ],
   "drills": [
    [
     "Say in Portuguese, with the eye-drops image: You're a sight for sore eyes.",
     [
      "Você é um colírio para os olhos."
     ]
    ],
    [
     "Say in Portuguese, using droga: The party was a flop.",
     [
      "A festa estava uma droga."
     ]
    ],
    [
     "Say the proverb in Portuguese: Never put off until tomorrow what you can do today.",
     [
      "Não adie até amanhã o que você pode fazer hoje."
     ]
    ],
    [
     "Say in Portuguese, using não é senão: The mind is nothing but a plaything of the body.",
     [
      "A mente não é senão um brinquedo do corpo."
     ]
    ],
    [
     "Say the aphorism in Portuguese: A philosopher is a man who can solve all problems, except for his own.",
     [
      "Um filósofo é um homem que pode resolver todos os problemas, exceto os seus."
     ]
    ],
    [
     "Say in Portuguese, using the imperfect falava: Thus spoke Zarathustra.",
     [
      "Assim falava Zaratustra."
     ]
    ]
   ],
   "mistake": [
    "Você é uma visão para olhos doloridos.",
    "Você é um colírio para os olhos.",
    "A fixed image is not translated word for word: Portuguese uses its own picture, colírio (eye drops), for “a sight for sore eyes”."
   ]
  },
  "dialogue": {
   "title": "Uma piada",
   "lines": [
    [
     "A",
     "Fui expulso do colégio por colar na prova de metafísica.",
     "I was thrown out of college for cheating on the metaphysics exam."
    ],
    [
     "B",
     "Colar numa prova de metafísica? Como?",
     "Cheating on a metaphysics exam? How?"
    ],
    [
     "A",
     "Eu estava espiando dentro da alma do garoto que se sentava ao meu lado.",
     "I was looking into the soul of the boy sitting next to me."
    ],
    [
     "B",
     "Ri. Essa é boa!",
     "I laughed. That's a good one!"
    ],
    [
     "A",
     "E como foi a festa de ontem?",
     "And how was yesterday's party?"
    ],
    [
     "B",
     "A festa estava uma droga.",
     "The party was a flop."
    ],
    [
     "A",
     "C'est la vie.",
     "C'est la vie."
    ]
   ],
   "qs": [
    {
     "q": "Why does A say he was thrown out of college?",
     "a": [
      "For cheating on a metaphysics exam",
      "For cheating"
     ]
    },
    {
     "q": "How was the party?",
     "a": [
      "A flop",
      "Bad",
      "Terrible"
     ]
    }
   ]
  },
  "text": {
   "title": "O filósofo e a piada",
   "kind": "Opinion",
   "paras": [
    [
     "Um filósofo é um homem que pode resolver todos os problemas, exceto os seus. A frase é engraçada porque as últimas palavras mudam tudo.",
     "A philosopher is a man who can solve all problems, except for his own. The sentence is funny because the last words change everything."
    ],
    [
     "Muitas piadas funcionam assim. Primeiro vem uma ideia séria, e depois uma surpresa.",
     "Many jokes work like that. First comes a serious idea, and then a surprise."
    ],
    [
     "Não adie até amanhã o que você pode fazer hoje, diz o provérbio. Um amigo responde: e se eu puder fazer depois de amanhã?",
     "Never put off until tomorrow what you can do today, says the proverb. A friend replies: and what if I can do it the day after tomorrow?"
    ]
   ],
   "qs": [
    {
     "q": "Why is the philosopher sentence funny, according to the writer?",
     "a": [
      "The last words change everything",
      "Because of the ending"
     ]
    },
    {
     "q": "How do many jokes work?",
     "a": [
      "A serious idea, then a surprise",
      "First a serious idea and then a surprise"
     ]
    }
   ]
  }
 }
]);
