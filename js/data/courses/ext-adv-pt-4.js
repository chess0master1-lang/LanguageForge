import { advBlock } from './_adv.js';

// Portuguese B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PT_4 = advBlock('pt', 50, [
 {
  "level": "A2",
  "title": "O senhor tem bagagem? Polite and informal address when you travel",
  "goal": "I can choose o senhor, a senhora, os senhores or você at a hotel or station, and switch between them when the person changes.",
  "can": [
   "I can ask a guest or an older stranger O senhor tem bagagem? and use você with a friend.",
   "I can keep the polite form after a preposition: Depois eu falo com o senhor.",
   "I can open politely with Com licença or Por gentileza, and greet and leave friends with Como vai? and Tchau! Se cuida!"
  ],
  "words": [
   [
    "os senhores",
    "you (polite, several people)",
    "phrase"
   ],
   [
    "a bagagem",
    "luggage",
    "n"
   ],
   [
    "a mala",
    "suitcase",
    "n"
   ],
   [
    "a reserva",
    "reservation, booking",
    "n"
   ],
   [
    "o hotel",
    "hotel",
    "n"
   ],
   [
    "o quarto",
    "room, bedroom",
    "n"
   ],
   [
    "a estação",
    "station",
    "n"
   ],
   [
    "a chave",
    "key",
    "n"
   ],
   [
    "com licença",
    "excuse me (polite)",
    "phrase"
   ],
   [
    "por gentileza",
    "please, if you would be so kind (polite)",
    "phrase"
   ],
   [
    "repetir",
    "to repeat",
    "v"
   ],
   [
    "gentil",
    "kind",
    "adj"
   ],
   [
    "como vai?",
    "how’s it going?",
    "phrase"
   ],
   [
    "tchau",
    "bye (informal)",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite or informal address: o senhor, a senhora, os senhores, você",
   "summary": "Change the word for “you”, keep the verb: Você é o gerente? and O senhor é o gerente? both mean “Are you the manager?”",
   "body": [
    "**Você** and **o senhor / a senhora** take the same verb form. **Você é o gerente?** and **O senhor é o gerente?** both mean “Are you the manager?” The second one shows respect. In Brazil it is the safe choice with an older stranger or an older guest; você is the everyday form with friends and people of your own age.",
    "The polite form shows who you are talking to. To a man: **A que horas o senhor pode vir?** To a woman: **A que horas a senhora pode vir?** To several people the verb is plural too: **A que horas os senhores podem vir?** All three mean “What time can you come?”",
    "After a preposition the polite form stays as it is: **Depois eu falo com o senhor.** (I’ll talk to you later.) With de it contracts, de + o = do: **Eu gostaria de ser amigo do senhor.** Compare the everyday version: **Eu gostaria de ser seu amigo.** Both mean “I’d like to be your friend.”",
    "The first words should match. To a stranger: **Com licença, como se chama este lugar?** (Pardon me, what’s the name of this place?) or **Por gentileza, para que lado fica a estação?** (Excuse me, which way is the station?) To a friend: **Oi, Mimi! Como vai?** (Hey, Mimi! How’s it going?) and, when you leave, **Tchau! Se cuida!** (Bye! Take care!)"
   ],
   "ex": [
    [
     "O senhor tem bagagem?",
     "Do you have any luggage? (polite, to a man)"
    ],
    [
     "A senhora é a gerente?",
     "Are you the manager? (polite, to a woman)"
    ],
    [
     "A que horas os senhores podem vir?",
     "What time can you come? (polite, to several people)"
    ],
    [
     "Depois eu falo com o senhor.",
     "I’ll talk to you later. (polite, to a man)"
    ],
    [
     "O senhor poderia repetir isso mais lentamente?",
     "Could you repeat that slower? (polite, to a man)"
    ],
    [
     "Tchau! Se cuida!",
     "Bye! Take care! (informal)"
    ]
   ],
   "drills": [
    [
     "Ask an older man politely: Do you have any luggage?",
     [
      "O senhor tem bagagem?"
     ]
    ],
    [
     "Ask a woman you do not know, politely: What time can you come? (start with A que horas)",
     [
      "A que horas a senhora pode vir?"
     ]
    ],
    [
     "Ask two older guests, politely: What time can you come? (start with A que horas, use os senhores)",
     [
      "A que horas os senhores podem vir?"
     ]
    ],
    [
     "Tell an older man politely: I’ll talk to you later. (start with Depois eu)",
     [
      "Depois eu falo com o senhor."
     ]
    ],
    [
     "Say to a friend as you leave: Bye! Take care!",
     [
      "Tchau! Se cuida!"
     ]
    ],
    [
     "Stop a stranger politely: Excuse me, what’s the name of this place? (start with Com licença, use se chama)",
     [
      "Com licença, como se chama este lugar?"
     ]
    ]
   ],
   "mistake": [
    "A que horas os senhores pode vir?",
    "A que horas os senhores podem vir?",
    "Os senhores is plural, so the verb is plural: podem, as with vocês."
   ]
  },
  "dialogue": {
   "title": "No hotel",
   "lines": [
    [
     "A",
     "Boa noite. O senhor tem uma reserva?",
     "Good evening. Do you have a reservation?"
    ],
    [
     "B",
     "Eu tenho uma reserva neste hotel. Meu nome é Carlos.",
     "I have a reservation at this hotel. My name is Carlos."
    ],
    [
     "A",
     "O senhor tem bagagem?",
     "Do you have any luggage?"
    ],
    [
     "B",
     "Sim, tenho duas malas.",
     "Yes, I have two suitcases."
    ],
    [
     "A",
     "O senhor quer que eu o ajude com as malas?",
     "Would you like me to help you with your suitcases?"
    ],
    [
     "B",
     "Sim, por favor. Com licença, é a minha filha. Oi, Ana! Já estou no hotel. Ligo para você mais tarde. Tchau!",
     "Yes, please. Excuse me, it’s my daughter. Hi, Ana! I’m at the hotel now. I’ll call you later. Bye!"
    ],
    [
     "A",
     "Aqui está a chave do quarto. O café da manhã é às sete.",
     "Here is the key to the room. Breakfast is at seven."
    ],
    [
     "B",
     "Muito obrigado. Boa noite.",
     "Thank you very much. Good night."
    ]
   ],
   "qs": [
    {
     "q": "How many suitcases does Carlos have?",
     "a": [
      "two",
      "two suitcases"
     ]
    },
    {
     "q": "What does the receptionist offer to do?",
     "a": [
      "help with the suitcases",
      "help him with his suitcases",
      "carry the suitcases"
     ]
    },
    {
     "q": "Which word for “you” does Carlos use with his daughter?",
     "a": [
      "você"
     ]
    }
   ]
  },
  "text": {
   "title": "Uma mensagem do Rio",
   "kind": "Letter",
   "paras": [
    [
     "Oi, Ana! Como vai? Estou no Rio de Janeiro com a minha avó. O nosso quarto é pequeno, mas a praia não fica longe do hotel.",
     "Hi, Ana! How’s it going? I’m in Rio de Janeiro with my grandmother. Our room is small, but the beach isn’t far from the hotel."
    ],
    [
     "Ontem chegamos muito tarde. Um homem do hotel perguntou à minha avó: “A senhora quer que eu a ajude com as malas?” Depois ele olhou para mim e disse: “E você, quer ajuda também?”",
     "Yesterday we arrived very late. A man from the hotel asked my grandmother: “Would you like me to help you with your suitcases?” Then he looked at me and said: “And you, do you want help too?”"
    ],
    [
     "Minha avó gostou muito dele. Hoje de manhã ela disse a ele: “O senhor é muito gentil!” Voltamos na segunda-feira. Tchau! Se cuida!",
     "My grandmother liked him a lot. This morning she said to him: “You are very kind!” We’re coming back on Monday. Bye! Take care!"
    ]
   ],
   "qs": [
    {
     "q": "Who is the writer travelling with?",
     "a": [
      "grandmother",
      "the grandmother",
      "her grandmother",
      "his grandmother"
     ]
    },
    {
     "q": "How does the man from the hotel address the grandmother?",
     "a": [
      "a senhora"
     ]
    },
    {
     "q": "And how does he address the writer?",
     "a": [
      "você"
     ]
    },
    {
     "q": "When are they coming back?",
     "a": [
      "on Monday",
      "Monday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tomorrow you travel by train. Write two short messages (three or four sentences each, plus greetings): one to the woman who runs your hotel, whom you have never met, and one to a friend who can meet you at the station.",
   "sub": "The first message uses a senhora throughout and opens and closes politely; the second uses você and friendly words such as Oi and Tchau.",
   "use": [
    "o hotel",
    "a estação",
    "tchau"
   ],
   "model": [
    "Bom dia, senhora. Eu tenho uma reserva para amanhã e chego às oito da noite. A senhora pode me dizer se o hotel fica perto da estação de trem? Eu também gostaria de jantar no hotel, se for possível. Muito obrigado. Oi, Tom! Como vai? Amanhã chego às oito com duas malas. Você pode me esperar? Eu vou estar na frente da estação. Tchau!",
    "The same arrival is told twice: a senhora pode to the hotel owner, você pode to the friend, with a matching greeting each time."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel desk. An older woman you do not know comes in with three heavy suitcases. Offer to help her with them.",
    "criteria": [
     "Addresses her as a senhora, not você",
     "Offers help with as malas",
     "If a pronoun is used, it is feminine: a ajude"
    ],
    "model": [
     "A senhora quer que eu a ajude com as malas?",
     "Would you like me to help you with your suitcases?"
    ],
    "evidence": [
     "O senhor quer que eu o ajude com as malas?",
     "Would you like me to help you with your suitcases? (to a man)"
    ]
   },
   {
    "prompt": "Your classmate Mimi is getting on her bus after school. Say goodbye to her and tell her to take care.",
    "criteria": [
     "Uses tchau, not a formal farewell",
     "Uses se cuida",
     "Does not use a senhora"
    ],
    "model": [
     "Tchau, Mimi! Se cuida!",
     "Bye, Mimi! Take care!"
    ],
    "evidence": [
     "Tchau! Se cuida!",
     "Bye! Take care!"
    ]
   },
   {
    "prompt": "At the station an elderly man at the ticket window answers your question, but he speaks too fast. Ask him to say it again a little more slowly.",
    "criteria": [
     "Addresses him as o senhor",
     "Asks with pode or poderia, not a command",
     "Uses repetir"
    ],
    "model": [
     "O senhor pode repetir um pouco mais devagar?",
     "Can you repeat that a little more slowly?"
    ],
    "evidence": [
     "O senhor poderia repetir isso mais lentamente?",
     "Could you repeat that slower?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Desculpe incomodá-lo: Polite complaints and informal grumbles",
  "goal": "I can ask for a problem to be solved politely in a hotel or shop, apologise to a customer, and drop the formality with friends and family.",
  "can": [
   "I can soften a request with Se importa de …? and Você se importaria de …? instead of a command such as Conserte isto.",
   "I can apologise to a man or a woman I address formally: Desculpe por tê-lo feito esperar, Desculpe-me por incomodá-la.",
   "I can switch from a polite complaint to a manager to Para de reclamar! with a friend."
  ],
  "words": [
   [
    "o gerente",
    "manager",
    "n"
   ],
   [
    "reclamar",
    "to complain",
    "v"
   ],
   [
    "o barulho",
    "noise",
    "n"
   ],
   [
    "consertar",
    "to fix, to repair",
    "v"
   ],
   [
    "quebrado",
    "broken",
    "adj"
   ],
   [
    "funcionar",
    "to work, to function",
    "v"
   ],
   [
    "devolver",
    "to give back, to return",
    "v"
   ],
   [
    "incomodar",
    "to bother, to disturb",
    "v"
   ],
   [
    "resolver",
    "to solve, to sort out",
    "v"
   ],
   [
    "a solução",
    "solution",
    "n"
   ],
   [
    "o favor",
    "favour",
    "n"
   ],
   [
    "a demora",
    "delay, wait",
    "n"
   ],
   [
    "se importa de …?",
    "would you mind …?",
    "phrase"
   ],
   [
    "peço mil desculpas",
    "I’m terribly sorry",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Polite or direct: requests, complaints and apologies",
   "summary": "Se importa de me fazer um favor? (Would you mind doing me a favour?) asks politely; Conserte isto. (Fix this.) simply orders.",
   "body": [
    "A bare command is the most direct way to get something done: **Conserte isto.** (Fix this.) In a shop it sounds like an order. A question leaves the other person a choice: **O senhor não acha que é possível consertar isso?** (Don’t you think you can fix this?)",
    "**Se importa de** + infinitive asks whether somebody minds. **Se importa de me fazer um favor?** (Would you mind doing me a favour?) With the conditional it is softer still: **Você se importaria de me dizer quem você é?** (Would you mind telling me who you are?) You will also meet em instead of de: **Você se importaria em vir mais cedo da próxima vez?** (Would you mind coming earlier next time?) That is a complaint dressed as a request.",
    "Apologise before you disturb somebody. The pronoun agrees with the person you address as o senhor or a senhora: **Desculpe incomodá-lo.** (Sorry to bother you.) to a man, **Desculpe-me por incomodá-la.** (Excuse me for bothering you.) to a woman. To a friend the pronoun is te: **Espero não estar te incomodando.** (I hope I’m not bothering you.)",
    "The same -lo and -la appear when you apologise for something that has already happened: **Desculpe por tê-lo feito esperar.** (to a man) and **Desculpe por tê-la feito esperar.** (to a woman) both mean “Sorry to have kept you waiting.” A short form that needs no pronoun is **Desculpe a demora.** (Sorry for the delay.)",
    "With friends you can be direct. **Para de reclamar do tempo.** (Stop complaining about the weather.) uses the informal command para, and **Devolve!** (Give it back!) is enough between brothers."
   ],
   "ex": [
    [
     "Se importa de me fazer um favor?",
     "Would you mind doing me a favour? (polite)"
    ],
    [
     "Você se importaria em vir mais cedo da próxima vez?",
     "Would you mind coming earlier next time? (polite complaint)"
    ],
    [
     "Desculpe incomodá-lo.",
     "Sorry to bother you. (formal, to a man)"
    ],
    [
     "Desculpe por tê-lo feito esperar.",
     "Sorry to have kept you waiting. (formal, to a man)"
    ],
    [
     "Espero não estar te incomodando.",
     "I hope I’m not bothering you. (to a friend)"
    ],
    [
     "Para de reclamar do tempo.",
     "Stop complaining about the weather. (to a friend)"
    ]
   ],
   "drills": [
    [
     "Ask politely: Would you mind doing me a favour? (start with Se importa)",
     [
      "Se importa de me fazer um favor?"
     ]
    ],
    [
     "Say formally to a man: Sorry to bother you. (two words)",
     [
      "Desculpe incomodá-lo."
     ]
    ],
    [
     "Say formally to a woman: Sorry to have kept you waiting. (start with Desculpe por)",
     [
      "Desculpe por tê-la feito esperar."
     ]
    ],
    [
     "Say to a friend: Stop complaining about the weather. (use the informal command)",
     [
      "Para de reclamar do tempo."
     ]
    ],
    [
     "Say without any pronoun: Sorry for the delay. (use demora)",
     [
      "Desculpe a demora."
     ]
    ],
    [
     "Turn this order into a polite question starting with Você se importaria em: Venha mais cedo da próxima vez.",
     [
      "Você se importaria em vir mais cedo da próxima vez?"
     ]
    ]
   ],
   "mistake": [
    "Senhora, desculpe por tê-lo feito esperar.",
    "Senhora, desculpe por tê-la feito esperar.",
    "The pronoun agrees with the person you are speaking to: -lo for o senhor, -la for a senhora."
   ]
  },
  "dialogue": {
   "title": "O barulho no quarto ao lado",
   "lines": [
    [
     "A",
     "Com licença. O senhor é o gerente?",
     "Excuse me. Are you the manager?"
    ],
    [
     "B",
     "Sim, eu sou o gerente. Em que posso ajudar a senhora?",
     "Yes, I’m the manager. How can I help you?"
    ],
    [
     "A",
     "Desculpe incomodá-lo, mas eu não consegui dormir por causa do barulho no quarto ao lado.",
     "Sorry to bother you, but I couldn’t sleep because of the noise in the next room."
    ],
    [
     "B",
     "Peço mil desculpas. Vou resolver esse problema imediatamente.",
     "I’m terribly sorry. I’ll sort out that problem immediately."
    ],
    [
     "A",
     "E o telefone não funciona. O senhor não acha que é possível consertar isso?",
     "And the phone doesn’t work. Don’t you think you can fix this?"
    ],
    [
     "B",
     "Claro. A senhora se importaria de esperar um momento?",
     "Of course. Would you mind waiting a moment?"
    ],
    [
     "C",
     "Que hotel horrível! Cadê o gerente?",
     "What a horrible hotel! Where’s the manager?"
    ],
    [
     "A",
     "Para de reclamar, Tom! Eu já conversei com o gerente.",
     "Stop complaining, Tom! I’ve already talked to the manager."
    ]
   ],
   "qs": [
    {
     "q": "Why couldn’t the woman sleep?",
     "a": [
      "because of the noise",
      "the noise in the next room",
      "noise"
     ]
    },
    {
     "q": "What else is wrong?",
     "a": [
      "the phone doesn’t work",
      "the phone",
      "the telephone does not work"
     ]
    },
    {
     "q": "What does she tell Tom to do?",
     "a": [
      "stop complaining",
      "to stop complaining"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A phone you bought yesterday does not work. Write a polite message to the manager of the shop, a woman you do not know, asking for a solution. Then tell a friend about it. (80–120 words together)",
   "sub": "A good answer says what is wrong, asks with poderia or se importaria, uses a senhora, and changes to short, direct sentences for the friend.",
   "use": [
    "consertar",
    "devolver",
    "reclamar"
   ],
   "model": [
    "Bom dia, senhora. Desculpe-me por incomodá-la, mas o telefone que eu comprei ontem na sua loja não funciona: não consigo ouvir nada. A senhora poderia consertar o telefone ou devolver o meu dinheiro? Preciso de uma solução até amanhã, porque uso o telefone para trabalhar. Muito obrigada. Oi, Tom! O meu telefone novo já está quebrado. Eu não gosto de reclamar, mas que dia horrível! Já escrevi para a gerente e agora estou esperando a resposta. Você me ajuda a escolher outro?",
    "The complaint opens with an apology and offers two solutions; the note to Tom drops a senhora and says the same thing bluntly."
   ]
  },
  "situations": [
   {
    "prompt": "You work in a clinic. An older woman has been waiting for half an hour because of you. Greet her with an apology for keeping her waiting.",
    "criteria": [
     "Uses the formal desculpe",
     "If a pronoun is used, it is feminine: tê-la",
     "Mentions the wait: feito esperar or a demora"
    ],
    "model": [
     "Desculpe por tê-la feito esperar.",
     "Sorry to have kept you waiting."
    ],
    "evidence": [
     "Desculpe por tê-lo feito esperar.",
     "Sorry to have kept you waiting. (to a man)"
    ]
   },
   {
    "prompt": "You share a flat with your best friend, who has been moaning about the street noise all evening. Tell him to stop.",
    "criteria": [
     "Uses the informal command para de",
     "Uses reclamar",
     "Does not use o senhor or se importaria"
    ],
    "model": [
     "Para de reclamar do barulho!",
     "Stop complaining about the noise!"
    ],
    "evidence": [
     "Para de reclamar do tempo.",
     "Stop complaining about the weather."
    ]
   },
   {
    "prompt": "It is late at night in a hotel. You call the manager, a man you have never met, because the phone by your bed does not work. Apologise for disturbing him and state the problem.",
    "criteria": [
     "Apologises first with desculpe",
     "Uses the masculine pronoun: incomodá-lo",
     "States the problem as a fact, without a command"
    ],
    "model": [
     "Desculpe-me por incomodá-lo, mas o telefone não funciona.",
     "Excuse me for bothering you, but the phone doesn’t work."
    ],
    "evidence": [
     "Desculpe incomodá-lo.",
     "Sorry to bother you."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "A gente ou nós? Formal and informal register at work",
  "goal": "I can give the same message twice, in spoken Brazilian style to a colleague and in neutral formal Portuguese to a client or director.",
  "can": [
   "I can turn Tem alguma coisa que a gente possa fazer? into Há algo que possamos fazer? and back.",
   "I can use pra, pro, tá and né in a chat and replace them with para, para o, está and não é in formal writing.",
   "I can announce a change without naming who made it: A reunião desta tarde foi cancelada."
  ],
  "words": [
   [
    "a gente",
    "we, us (informal)",
    "phrase"
   ],
   [
    "pra",
    "to, for (informal para)",
    "prep"
   ],
   [
    "pro",
    "to the, for the (informal para o)",
    "prep"
   ],
   [
    "tá",
    "is; OK? (informal está)",
    "v"
   ],
   [
    "né",
    "right?, isn’t it? (informal não é)",
    "particle"
   ],
   [
    "há",
    "there is, there are",
    "v"
   ],
   [
    "a reunião",
    "meeting",
    "n"
   ],
   [
    "o relatório",
    "report",
    "n"
   ],
   [
    "o chefe",
    "boss",
    "n"
   ],
   [
    "o cliente",
    "customer, client",
    "n"
   ],
   [
    "o prazo",
    "deadline",
    "n"
   ],
   [
    "os detalhes",
    "details",
    "n"
   ],
   [
    "incompleto",
    "incomplete",
    "adj"
   ],
   [
    "adiar",
    "to postpone",
    "v"
   ],
   [
    "cancelar",
    "to cancel",
    "v"
   ],
   [
    "realizar",
    "to hold, to carry out",
    "v"
   ]
  ],
  "grammar": {
   "title": "One message, two registers: a gente / nós, tem / há, pra / para, tá / está",
   "summary": "Tem alguma coisa que a gente possa fazer? and Há algo que possamos fazer? both mean “Is there something we can do?”, the first in a chat, the second in a formal message.",
   "body": [
    "**A gente** means “we” but takes the verb of ele or ela. Compare **Eu acho que a gente vai descer na próxima estação.** with **Eu acho que vamos descer na próxima estação.** (I think that we’ll get off at the next station.) A gente is normal in Brazilian conversation; a formal text uses nós or just the nós ending.",
    "For “there is” Brazilian conversation prefers **tem** and formal writing prefers **há**: **Tem alguma coisa que a gente possa fazer?** and **Há algo que possamos fazer?** The grammar behind the two is the same here: possa and possamos are both subjunctive. Informal does not mean careless.",
    "**Pra**, **pro**, **tá** and **né** write down what people say. **Diga pro Tom que eu quero ir também.** (Tell Tom that I want to go, too.), **Ainda tá ocupado?** (Are you still busy?) and **Então eu posso ir, né?** (So I can go, right?) are fine in a chat. In a report or a message to a client write para, para o, está and não é.",
    "A formal announcement often leaves out the person who acted. **Estou cancelando a reunião.** (I’m calling the meeting off.) puts the speaker in front; **A reunião desta tarde foi cancelada.** (This afternoon’s meeting has been cancelled.) and **A reunião será realizada esta tarde.** (The meeting will be held this afternoon.) put the meeting in front.",
    "Change everything together. A single pra in a letter to a director, or a solemn será realizada in a chat with a friend, is enough to sound out of place."
   ],
   "ex": [
    [
     "Tem alguma coisa que a gente possa fazer?",
     "Is there something we can do? (informal)"
    ],
    [
     "Há algo que possamos fazer?",
     "Is there something we can do? (formal)"
    ],
    [
     "Eu acho que a gente vai descer na próxima estação.",
     "I think that we’ll get off at the next station. (informal)"
    ],
    [
     "Então eu posso ir, né?",
     "So I can go, right? (informal)"
    ],
    [
     "Estou cancelando a reunião.",
     "I’m calling the meeting off."
    ],
    [
     "A reunião desta tarde foi cancelada.",
     "This afternoon’s meeting has been cancelled. (formal notice)"
    ]
   ],
   "drills": [
    [
     "Write to a client: Is there something we can do? (start with Há algo, no pronoun)",
     [
      "Há algo que possamos fazer?"
     ]
    ],
    [
     "Ask a colleague in a chat: Is there something we can do? (use tem, alguma coisa and a gente)",
     [
      "Tem alguma coisa que a gente possa fazer?"
     ]
    ],
    [
     "Rewrite with a gente: Eu acho que vamos descer na próxima estação.",
     [
      "Eu acho que a gente vai descer na próxima estação."
     ]
    ],
    [
     "Rewrite as a formal notice that does not say who decided: Estou cancelando a reunião desta tarde. (use foi)",
     [
      "A reunião desta tarde foi cancelada."
     ]
    ],
    [
     "Write a formal notice: The meeting will be held this afternoon. (use realizada)",
     [
      "A reunião será realizada esta tarde."
     ]
    ],
    [
     "Say in a chat: So I can go, right? (start with Então eu)",
     [
      "Então eu posso ir, né?"
     ]
    ]
   ],
   "mistake": [
    "A gente vamos esperar por eles.",
    "A gente vai esperar por eles.",
    "A gente means “we” but takes the third-person singular verb: a gente vai. With vamos, use nós or no pronoun."
   ]
  },
  "dialogue": {
   "title": "A reunião desta tarde",
   "lines": [
    [
     "A",
     "Oi, Tom. Ainda tá ocupado?",
     "Hi, Tom. Are you still busy?"
    ],
    [
     "B",
     "Tô, sim. O chefe quer o nosso relatório antes do almoço.",
     "Yes, I am. The boss wants our report before lunch."
    ],
    [
     "A",
     "Mas a gente tem uma reunião às duas e meia, né?",
     "But we have a meeting at half past two, right?"
    ],
    [
     "B",
     "Não tem mais. O cliente ligou e disse que não pode vir.",
     "Not any more. The client called and said he can’t come."
    ],
    [
     "C",
     "Bom dia. Há algo que devamos fazer antes da reunião desta tarde?",
     "Good morning. Is there anything we need to do before this afternoon’s meeting?"
    ],
    [
     "B",
     "Bom dia, senhora. A reunião desta tarde foi cancelada, pois o cliente não poderá vir.",
     "Good morning, ma’am. This afternoon’s meeting has been cancelled, as the client will not be able to come."
    ],
    [
     "C",
     "Entendo. E quando será a próxima reunião?",
     "I see. And when will the next meeting be?"
    ],
    [
     "B",
     "Ainda não sabemos. Vamos informar a senhora assim que houver uma nova data.",
     "We don’t know yet. We will inform you as soon as there is a new date."
    ]
   ],
   "qs": [
    {
     "q": "What does the boss want before lunch?",
     "a": [
      "the report",
      "their report"
     ]
    },
    {
     "q": "Why is there no meeting this afternoon?",
     "a": [
      "the client can’t come",
      "the client cannot come"
     ]
    },
    {
     "q": "The third speaker is the director. Which passive form does Tom use to tell her about the meeting?",
     "a": [
      "foi cancelada",
      "a reunião foi cancelada"
     ]
    }
   ]
  },
  "text": {
   "title": "Um problema, duas mensagens",
   "kind": "Story",
   "paras": [
    [
     "Na segunda-feira à tarde, Ana percebeu que o relatório ainda estava incompleto e que o prazo era o dia seguinte. Ela precisava de duas coisas: da ajuda de um colega e de mais tempo. Escreveu, então, duas mensagens.",
     "On Monday afternoon Ana realised that the report was still incomplete and that the deadline was the next day. She needed two things: a colleague’s help and more time. So she wrote two messages."
    ],
    [
     "A primeira foi para o Tom: “Oi, Tom! O prazo é amanhã e a gente ainda tem muita coisa pra fazer. Você pode ficar até mais tarde hoje? Eu levo o café, tá?”",
     "The first was to Tom: “Hi, Tom! The deadline is tomorrow and we still have a lot to do. Can you stay later today? I’ll bring the coffee, OK?”"
    ],
    [
     "A segunda foi para a diretora: “Boa tarde, senhora. O relatório está quase pronto, mas ainda há alguns detalhes que precisamos discutir com o cliente. Seria possível adiar a entrega até quarta-feira? Se a senhora tiver alguma pergunta, estarei no escritório até as oito.” Tom respondeu em um minuto; a diretora, só no dia seguinte, com uma única palavra: “Aprovado.”",
     "The second was to the director: “Good afternoon, ma’am. The report is almost ready, but there are still some details that we need to discuss with the client. Would it be possible to postpone the delivery until Wednesday? If you have any questions, I will be in the office until eight.” Tom answered within a minute; the director only the next day, with a single word: “Approved.”"
    ]
   ],
   "qs": [
    {
     "q": "What two things does Ana need?",
     "a": [
      "help and more time",
      "a colleague’s help and more time"
     ]
    },
    {
     "q": "Ana tells Tom there is a lot to do. How does she describe the report to the director?",
     "a": [
      "almost ready",
      "the report is almost ready",
      "it is almost ready"
     ]
    },
    {
     "q": "Name one informal form she uses only with Tom.",
     "a": [
      "a gente",
      "pra",
      "tá"
     ]
    },
    {
     "q": "Does the director agree?",
     "a": [
      "yes",
      "yes, she approves"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Tomorrow’s meeting has been postponed because a report is not finished. Write a chat message to a colleague and then a formal message to the client, Mr Wang, proposing a new time. (120–150 words together)",
   "sub": "The chat uses a gente, pra and tá or né; the formal message uses há, the passive and o senhor, and never mixes the two sets.",
   "use": [
    "a gente",
    "pra",
    "o prazo"
   ],
   "model": [
    "Oi, Ana! A reunião de amanhã foi adiada, tá? O relatório ainda não tá pronto. Agora a gente tem mais dois dias pra terminar tudo, então você não precisa ficar até tarde hoje. Bom dia, senhor Wang. Lamento informar que a reunião de amanhã foi adiada, pois o relatório ainda está incompleto. Há alguns detalhes que precisamos discutir com o senhor antes que o prazo termine. O senhor poderia vir ao nosso escritório na quinta-feira às duas e meia? Se esse horário não for conveniente, podemos marcar a reunião para sexta-feira de manhã. O relatório completo será enviado ao senhor na véspera, para que possa lê-lo com toda a calma. Peço desculpas por qualquer inconveniente. Agradeço desde já a sua compreensão.",
    "The fact is the same; tá, a gente and pra in the chat give way to há, precisamos and o senhor poderia in the message to the client."
   ]
  },
  "situations": [
   {
    "prompt": "You answer a written message from an important client whose delivery has gone wrong. On behalf of your company, ask whether there is anything you can do to help.",
    "criteria": [
     "Uses há, not tem",
     "Uses the nós form possamos, not a gente",
     "Keeps the subjunctive after que"
    ],
    "model": [
     "Há algo que possamos fazer para ajudar?",
     "Is there anything we can do to help?"
    ],
    "evidence": [
     "Há algo que possamos fazer?",
     "Is there something we can do?"
    ]
   },
   {
    "prompt": "A colleague you joke with every day starts discussing the report in a chat while you are with your boss. Tell her the two of you will talk about it later.",
    "criteria": [
     "Uses a gente with a third-person singular verb",
     "Keeps the message short and informal",
     "Does not address her as a senhora"
    ],
    "model": [
     "A gente fala disso mais tarde.",
     "We’ll talk about it later."
    ],
    "evidence": [
     "Eu acho que a gente vai descer na próxima estação.",
     "I think that we’ll get off at the next station."
    ]
   },
   {
    "prompt": "You are writing the notice for the entrance of your company, which clients and directors will read: the meeting is going ahead this afternoon.",
    "criteria": [
     "Puts the meeting first and names no organiser",
     "Uses a passive or impersonal form such as será realizada",
     "Contains no tá, pra or a gente"
    ],
    "model": [
     "A reunião será realizada esta tarde.",
     "The meeting will be held this afternoon."
    ],
    "evidence": [
     "A reunião desta tarde foi cancelada.",
     "This afternoon’s meeting has been cancelled."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Ficaria muito grato: Professional register in letters and complaints",
  "goal": "I can request, remind, refuse and complain in formal correspondence, choosing how hard to press, and discuss the same letter informally with a colleague.",
  "can": [
   "I can request with a conditional and a noun: Ficaria muito grato pela sua aprovação deste pedido.",
   "I can refuse without blame: Lamentamos não poder ajudá-los.",
   "I can remind or complain with built-in tact (Se um equívoco é a razão pela qual não pagou …) and keep exijo que + subjunctive as the last resort."
  ],
  "words": [
   [
    "a fatura",
    "invoice, bill",
    "n"
   ],
   [
    "o lembrete",
    "reminder",
    "n"
   ],
   [
    "amigável",
    "friendly, amicable",
    "adj"
   ],
   [
    "o equívoco",
    "mistake, oversight (formal)",
    "n"
   ],
   [
    "o valor devido",
    "the amount due",
    "phrase"
   ],
   [
    "a aprovação",
    "approval",
    "n"
   ],
   [
    "o pedido",
    "request, order",
    "n"
   ],
   [
    "grato",
    "grateful",
    "adj"
   ],
   [
    "lamentar",
    "to regret, to be sorry",
    "v"
   ],
   [
    "dividir",
    "to divide, to split",
    "v"
   ],
   [
    "solicitar",
    "to request (formal)",
    "v"
   ],
   [
    "o reembolso",
    "refund, repayment",
    "n"
   ],
   [
    "a proposta",
    "proposal",
    "n"
   ],
   [
    "disposto a",
    "willing to",
    "phrase"
   ],
   [
    "exigir",
    "to demand",
    "v"
   ],
   [
    "por engano",
    "by mistake",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Formal correspondence: requesting, reminding, refusing, demanding",
   "summary": "Ficaria muito grato pela sua aprovação deste pedido. (I would be grateful for your approval of this request.) turns a plain “please approve this” into a courtesy.",
   "body": [
    "Formal requests put the action into a noun and the thanks into the conditional: **Ficaria muito grato pela sua aprovação deste pedido.** and **Eu agradeceria sua aprovação a este pedido.** (I would be grateful for your approval of this request.) A woman writes **grata**. If you keep a verb, follow the conditional with se + imperfect subjunctive: **Eu agradeceria muito se você pudesse resolver esse problema.** (I’d really appreciate it if you could fix that problem.)",
    "To refuse, **lamentar** takes a plain infinitive when the same people regret and cannot act: **Lamentamos não poder ajudá-los.** (We are sorry we can’t help you.) When the two subjects differ, use que + subjunctive: **Eu lamento que você e Tom tenham brigado.** (I’m sorry that you and Tom had a fight.) The refusal can also stand openly after mas: **Lamentamos, mas não podemos aceitar o seu pedido.** (Sorry, but we can’t accept your request.)",
    "A good reminder gives the reader a way out. **Se um equívoco é a razão pela qual não pagou, por favor envie-nos o valor devido, e deixe-nos resolver o problema imediatamente.** (If an oversight is the reason why you have not paid, please send us the amount due, and let us solve the problem immediately.) The subject of the first clause is um equívoco, not the customer. The formal commands carry the pronoun after the verb: envie-nos, deixe-nos. Brazilian conversation happily starts a sentence with the pronoun, as in **Me desculpe pelo atraso.** (Sorry for the delay.); the written norm avoids that.",
    "To chase an answer, put distance between you and the question. In **Já que eu não recebi nenhuma resposta, eu estava me perguntando se, talvez, o meu e-mail nunca foi entregue a você.** (Since I haven’t received an answer, I was wondering if maybe my mail never got delivered to you.) the imperfect estava, the word talvez and the passive foi entregue all suggest that nobody is at fault.",
    "**Exigir que** + subjunctive leaves the other person no choice: **Eu exijo que você corrija essa observação, Sr. Charles.** (I demand that you correct that observation, Mr Charles.) After exijo a courteous ficaria grato rings hollow, so keep it for the moment when courtesy has failed."
   ],
   "ex": [
    [
     "Ficaria muito grato pela sua aprovação deste pedido.",
     "I would be grateful for your approval of this request."
    ],
    [
     "Lamentamos não poder ajudá-los.",
     "We are sorry we can’t help you."
    ],
    [
     "Este é um lembrete amigável sobre uma fatura atrasada.",
     "This is a friendly reminder about an overdue invoice."
    ],
    [
     "Se um equívoco é a razão pela qual não pagou, por favor envie-nos o valor devido, e deixe-nos resolver o problema imediatamente.",
     "If an oversight is the reason why you have not paid, please send us the amount due, and let us solve the problem immediately."
    ],
    [
     "Agradeço a você pela pronta resposta à minha mensagem.",
     "Thank you for the quick response to my message."
    ],
    [
     "Eu exijo que você corrija essa observação, Sr. Charles.",
     "I demand that you correct that observation, Mr Charles."
    ]
   ],
   "drills": [
    [
     "Write as a man, starting with Ficaria muito: I would be grateful for your approval of this request.",
     [
      "Ficaria muito grato pela sua aprovação deste pedido."
     ]
    ],
    [
     "Rewrite as one clause, starting with Lamentamos: Não podemos ajudá-los.",
     [
      "Lamentamos não poder ajudá-los."
     ]
    ],
    [
     "Refuse openly, starting with Lamentamos, mas: Sorry, but we can’t accept your request.",
     [
      "Lamentamos, mas não podemos aceitar o seu pedido.",
      "Lamentamos, mas nós não podemos aceitar o seu pedido."
     ]
    ],
    [
     "Write the opening line of a reminder, starting with Este é: This is a friendly reminder about an overdue invoice.",
     [
      "Este é um lembrete amigável sobre uma fatura atrasada."
     ]
    ],
    [
     "Soften this command, starting with Eu agradeceria muito se você (use poder): Resolva esse problema.",
     [
      "Eu agradeceria muito se você pudesse resolver esse problema."
     ]
    ],
    [
     "Last resort, to Mr Charles, starting with Eu exijo: I demand that you correct that observation, Mr Charles.",
     [
      "Eu exijo que você corrija essa observação, Sr. Charles."
     ]
    ]
   ],
   "mistake": [
    "Lamentamos que não podemos ajudá-los.",
    "Lamentamos não poder ajudá-los.",
    "Lamentar que calls for the subjunctive, not podemos; and when the subject is the same, the infinitive is the natural choice."
   ]
  },
  "dialogue": {
   "title": "Um lembrete amigável",
   "lines": [
    [
     "A",
     "Tom, aquele cliente ainda não pagou a fatura. A gente liga pra ele?",
     "Tom, that client still hasn’t paid the invoice. Shall we call him?"
    ],
    [
     "B",
     "Calma. Primeiro a gente manda uma carta: “Este é um lembrete amigável sobre uma fatura atrasada.”",
     "Take it easy. First we send a letter: “This is a friendly reminder about an overdue invoice.”"
    ],
    [
     "A",
     "Amigável? É a terceira fatura atrasada! Eu prefiro assim: “Exijo que o senhor pague hoje.”",
     "Friendly? It’s the third overdue invoice! I prefer it like this: “I demand that you pay today.”"
    ],
    [
     "B",
     "E se for tudo um grande mal-entendido? Depois de “exijo”, não há mais nada a dizer.",
     "And what if it’s all a big misunderstanding? After “I demand” there is nothing more to say."
    ],
    [
     "A",
     "Tá bom. “Se um equívoco é a razão pela qual não pagou, por favor envie-nos o valor devido.”",
     "All right. “If an oversight is the reason why you have not paid, please send us the amount due.”"
    ],
    [
     "B",
     "Perfeito. Assim a culpa é do equívoco, e não do cliente.",
     "Perfect. That way the oversight is to blame, and not the client."
    ],
    [
     "A",
     "E se, mesmo assim, ele não responder?",
     "And what if he still doesn’t answer?"
    ],
    [
     "B",
     "Aí a gente deixa de ser amigável, né?",
     "Then we stop being friendly, don’t we?"
    ]
   ],
   "qs": [
    {
     "q": "According to Tom, what is the trouble with writing “exijo”?",
     "a": [
      "there is nothing more to say after it",
      "after it there is nothing more to say",
      "it leaves nothing more to say"
     ]
    },
    {
     "q": "In the final wording, what is to blame instead of the client?",
     "a": [
      "the oversight",
      "an oversight",
      "the mistake",
      "o equívoco"
     ]
    },
    {
     "q": "What will happen if the client ignores the letter?",
     "a": [
      "they will stop being friendly",
      "they stop being friendly"
     ]
    }
   ]
  },
  "text": {
   "title": "Uma mala em Boston",
   "kind": "Letter",
   "paras": [
    [
     "Senhor gerente: no dia 12 de outubro, a sua companhia aérea levou minha mala a Boston por engano, embora o meu destino fosse Paris. Escrevi aos senhores no dia seguinte e, já que não recebi nenhuma resposta, pergunto-me se a minha mensagem chegou a ser lida.",
     "Dear manager, on 12 October your airline took my suitcase to Boston by mistake, although my destination was Paris. I wrote to you the next day and, since I have received no answer, I wonder whether my message was ever read."
    ],
    [
     "Reconheço que qualquer um pode cometer um erro, e não quero dar ao caso mais importância do que ele tem. O que me parece difícil de aceitar não é tanto o equívoco, mas o silêncio que veio depois. Ao ligar para o seu escritório, ouvi que a mala já estava a caminho; duas semanas mais tarde, continuo esperando.",
     "I recognise that anyone can make a mistake, and I do not want to give the matter more importance than it has. What I find hard to accept is not so much the mistake as the silence that came afterwards. When I called your office, I was told that the suitcase was already on its way; two weeks later, I am still waiting."
    ],
    [
     "Ficaria muito grato se os senhores pudessem me dizer, até o fim desta semana, onde está a mala e quando ela será entregue em minha casa. Caso isso não seja possível, devo solicitar o reembolso das roupas que fui obrigado a comprar durante a viagem. Continuo disposto a encontrar uma solução amigável, e é por isso que esta carta ainda não foi escrita por um advogado.",
     "I would be very grateful if you could tell me, by the end of this week, where the suitcase is and when it will be delivered to my home. Should this not be possible, I must request a refund for the clothes I was obliged to buy during the trip. I remain willing to find an amicable solution, and that is why this letter has not yet been written by a lawyer."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what is harder to accept than the mistake itself?",
     "a": [
      "the silence",
      "the silence afterwards",
      "the silence that came afterwards"
     ]
    },
    {
     "q": "What does he ask for if the suitcase cannot be returned?",
     "a": [
      "a refund",
      "a refund for the clothes he bought",
      "a refund for the clothes"
     ]
    },
    {
     "q": "The last sentence is polite on the surface. What does “ainda” hint at?",
     "a": [
      "he may go to a lawyer",
      "the next letter may come from a lawyer",
      "a lawyer may write next",
      "legal action"
     ]
    },
    {
     "q": "What does he concede before he criticises the company?",
     "a": [
      "anyone can make a mistake",
      "that anyone can make a mistake"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You work for a small company. A client, Mrs Lee, has asked for more time to pay an invoice that is already two months overdue. Write a formal letter (about 150 words) that refuses, gives the reason and makes an alternative proposal. End with a two-line note to your colleague Tom about the decision.",
   "sub": "A strong answer thanks first, refuses with lamentamos + infinitive, makes a concrete proposal with estamos dispostos a, uses caso + subjunctive, and switches completely to informal Portuguese in the note.",
   "use": [
    "dividir",
    "o valor devido",
    "a fatura"
   ],
   "model": [
    "Senhora Lee: agradecemos a pronta resposta ao nosso lembrete. Entendemos as dificuldades que a senhora descreve, mas lamentamos não poder conceder-lhe mais tempo, uma vez que a fatura está atrasada há dois meses e que, como empresa pequena, também temos contas a pagar. Estamos, no entanto, dispostos a dividir o valor devido: a metade agora e o resto em janeiro, sem juros. Caso a senhora esteja de acordo com esta proposta, pedimos que nos escreva até sexta-feira. Enviaremos então uma nova fatura com as duas datas de pagamento. Se não recebermos uma resposta até esse dia, teremos de exigir o pagamento do valor total. Esperamos, porém, que isso não seja necessário, pois a senhora é nossa cliente há muitos anos. Continuamos à sua disposição para qualquer dúvida. Atenciosamente, Ana Silva. Oi, Tom! Falei com a cliente: mais tempo, não, mas ela pode pagar a metade agora. A gente fala disso mais tarde, tá?",
    "Thanks, concession, refusal, reason and offer follow in that order; the note to Tom keeps only the decision. The company, the client and the debt are invented."
   ]
  },
  "situations": [
   {
    "prompt": "You answer in writing, for your organisation, people you do not know whose request has to be turned down. Refuse in one sentence that expresses regret and blames nobody.",
    "criteria": [
     "Opens with lamentamos",
     "Continues with an infinitive or with mas, not with que + podemos",
     "Contains no a gente, tá or pra"
    ],
    "model": [
     "Lamentamos, mas não podemos aceitar o seu pedido.",
     "Sorry, but we can’t accept your request."
    ],
    "evidence": [
     "Lamentamos não poder ajudá-los.",
     "We are sorry we can’t help you."
    ]
   },
   {
    "prompt": "You write to the head of another department, whom you hardly know, about a request that has been on her desk for a week. Ask for her approval without giving an order.",
    "criteria": [
     "Uses a conditional: agradeceria or ficaria grato / grata",
     "Puts the action in the noun aprovação",
     "Does not use a command or exijo"
    ],
    "model": [
     "Eu agradeceria sua aprovação a este pedido.",
     "I would be grateful for your approval of this request."
    ],
    "evidence": [
     "Ficaria muito grato pela sua aprovação deste pedido.",
     "I would be grateful for your approval of this request."
    ]
   },
   {
    "prompt": "An older woman who runs a supplier you have never met answered your enquiry within the hour, but left out most of what you need. Write back on behalf of your company: thank her for the speed, then get the rest, without sounding critical.",
    "criteria": [
     "Thanks her first for the pronta resposta",
     "Addresses her consistently as a senhora",
     "Asks for more with poderia or a similar conditional, without calling her answer incomplete"
    ],
    "model": [
     "Agradeço à senhora pela pronta resposta à minha mensagem. A senhora poderia nos dar mais detalhes?",
     "Thank you for the quick response to my message. Could you give us more details?"
    ],
    "evidence": [
     "Agradeço a você pela pronta resposta à minha mensagem.",
     "Thank you for the quick response to my message."
    ]
   }
  ]
 }
]);
