import { advBlock } from './_adv.js';

// Portuguese B1–C2 depth block: 11 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PT_3 = advBlock('pt', 39, [
 {
  "level": "A1",
  "title": "A família: Family and people",
  "goal": "Talk about your family: who they are, how old they are and where they live.",
  "can": [
   "Ask Você tem irmãos? and answer Temos dois filhos",
   "Introduce someone with Esta é a minha filha",
   "Ask Quantos anos você tem? and say Sou o mais velho dos três"
  ],
  "words": [
   [
    "a filha",
    "daughter",
    "n"
   ],
   [
    "a esposa",
    "wife",
    "n"
   ],
   [
    "o marido",
    "husband",
    "n"
   ],
   [
    "o tio",
    "uncle",
    "n"
   ],
   [
    "a tia",
    "aunt",
    "n"
   ],
   [
    "o primo",
    "cousin (male)",
    "n"
   ],
   [
    "a prima",
    "cousin (female)",
    "n"
   ],
   [
    "a criança",
    "child",
    "n"
   ],
   [
    "o menino",
    "boy",
    "n"
   ],
   [
    "a menina",
    "girl",
    "n"
   ],
   [
    "os pais",
    "parents",
    "n"
   ],
   [
    "os irmãos",
    "brothers and sisters, siblings",
    "n"
   ],
   [
    "mais velho",
    "older, oldest",
    "adj"
   ],
   [
    "a avó",
    "grandmother",
    "n"
   ]
  ],
  "grammar": {
   "title": "Family and people: ter, ser and quantos anos",
   "summary": "Você tem irmãos? means Do you have brothers or sisters?: ter names the people in your family and gives ages.",
   "body": [
    "Ask about someone's family with ter (to have): **Você tem irmãos?** (Do you have brothers or sisters?), **Quantos filhos você tem?** (How many children do you have?). Answer with ter as well: **Temos dois filhos.**, **Eu também tenho um irmão.** The plural **irmãos** covers brothers and sisters together, as the attested gloss shows.",
    "Introduce a person with este / esta and a possessive: **Esta é a minha filha.** (This is my daughter.), **Este é o meu primo.** (This is my cousin.). The demonstrative comes before the noun (Demonstrative-Noun order) and agrees with the person: esta for a woman or girl, este for a man or boy.",
    "Ages use ter, never ser: **Quantos anos você tem?** (How old are you?); with tu, **Quantos anos tens?**. Being the eldest uses ser plus mais velho: **Sou o mais velho dos três.** (I am the oldest of the three.); a woman says **Eu sou a mais velha das três.** The adjective changes its ending for her.",
    "Say where people live with morar: **Onde você mora?** (Where do you live?), **Tom mora em uma casa.**, **Moro na casa do meu tio.** (I live in my uncle's house). Speak of the family as a unit: **Somos uma família.**, **Há cinco pessoas em nossa família.** (There are five people in our family)."
   ],
   "ex": [
    [
     "Você tem irmãos?",
     "Do you have brothers or sisters?"
    ],
    [
     "Esta é a minha filha.",
     "This is my daughter."
    ],
    [
     "Quantos anos você tem?",
     "How old are you?"
    ],
    [
     "Sou o mais velho dos três.",
     "I am the oldest of the three."
    ],
    [
     "Temos dois filhos.",
     "We have two kids."
    ],
    [
     "Há cinco pessoas em nossa família.",
     "There are five people in our family."
    ]
   ],
   "drills": [
    [
     "Ask a friend: Do you have brothers or sisters?",
     [
      "Você tem irmãos?",
      "Você tem irmão?"
     ]
    ],
    [
     "Say: This is my daughter.",
     [
      "Esta é a minha filha.",
      "Esta é minha filha."
     ]
    ],
    [
     "Ask: How old are you?",
     [
      "Quantos anos você tem?",
      "Quantos anos tens?"
     ]
    ],
    [
     "Say: We have two kids.",
     [
      "Temos dois filhos."
     ]
    ],
    [
     "Say, as a man: I am the oldest of the three.",
     [
      "Sou o mais velho dos três."
     ]
    ],
    [
     "Ask: Where do you live?",
     [
      "Onde você mora?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uma família grande",
   "lines": [
    [
     "A",
     "Você tem irmãos?",
     "Do you have brothers or sisters?"
    ],
    [
     "B",
     "Sim, tenho um irmão e uma irmã. Sou o mais velho dos três.",
     "Yes, I have a brother and a sister. I am the oldest of the three."
    ],
    [
     "A",
     "Quantos anos você tem?",
     "How old are you?"
    ],
    [
     "B",
     "Tenho vinte anos. E você?",
     "I am twenty. And you?"
    ],
    [
     "A",
     "Esses são seus pais?",
     "Are those your parents?"
    ],
    [
     "B",
     "Sim. E esta é a minha filha.",
     "Yes. And this is my daughter."
    ],
    [
     "A",
     "Quantos anos tem a sua filha?",
     "How old is your daughter?"
    ],
    [
     "B",
     "Ela tem dois anos. Somos uma família grande.",
     "She is two. We are a big family."
    ]
   ],
   "qs": [
    {
     "q": "How many brothers and sisters does B have?",
     "a": [
      "two",
      "a brother and a sister"
     ]
    },
    {
     "q": "Who does B introduce at the end?",
     "a": [
      "his daughter",
      "a daughter"
     ]
    }
   ]
  },
  "text": {
   "title": "A minha família",
   "kind": "Story",
   "paras": [
    [
     "Somos uma família. Há cinco pessoas em nossa família. Eu sou o mais velho dos três.",
     "We are a family. There are five people in our family. I am the oldest of the three."
    ],
    [
     "Minha irmã é uma menina muito bonita. Meu irmão gosta de música. Eu amo o meu pai.",
     "My sister is a very beautiful girl. My brother likes music. I love my dad."
    ],
    [
     "Tenho família em Boston. Moro na casa do meu tio. Gosto muito da minha tia.",
     "I have family in Boston. I live in my uncle's house. I like my aunt a lot."
    ]
   ],
   "qs": [
    {
     "q": "How many people are in the family?",
     "a": [
      "five"
     ]
    },
    {
     "q": "Whose house does the narrator live in?",
     "a": [
      "the uncle's",
      "his uncle's house"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Quero, preciso, gosto: Likes, wants and needs",
  "goal": "Say what you want, need, like and love, and ask others the same.",
  "can": [
   "Say Eu quero isso and Quero ficar melhor",
   "Say Preciso de água and Precisamos de tempo",
   "Say Gosto muito desse, Adoro francês and Não gosto de café"
  ],
  "words": [
   [
    "querer",
    "to want",
    "v"
   ],
   [
    "precisar de",
    "to need",
    "v"
   ],
   [
    "a ajuda",
    "help",
    "n"
   ],
   [
    "adorar",
    "to love (something)",
    "v"
   ],
   [
    "odiar",
    "to hate",
    "v"
   ],
   [
    "preferir",
    "to prefer",
    "v"
   ],
   [
    "o chá",
    "tea",
    "n"
   ],
   [
    "os animais",
    "animals",
    "n"
   ],
   [
    "o plano",
    "plan",
    "n"
   ],
   [
    "alguma coisa",
    "something, anything",
    "phrase"
   ],
   [
    "nada",
    "nothing",
    "pron"
   ],
   [
    "só",
    "only, just",
    "adv"
   ],
   [
    "o computador",
    "computer",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wanting, needing, liking: querer, precisar de, gostar de",
   "summary": "Preciso de água means I need water: precisar takes de before its object, querer takes none.",
   "body": [
    "querer takes its object directly, with no preposition: **Eu quero isso.** (I want it.), **Nós queremos isso.**; an infinitive follows the same way: **Quero ficar melhor.** (I want to get better.). The negative puts não before the verb: **Tom não quer ir sozinho.**",
    "precisar takes **de** before a noun: **Preciso de água.** (I need water.), **Precisamos de tempo.**, **Eu preciso da sua ajuda.** (de + a = da). Before an infinitive there is no de: **Preciso dormir.**, **Precisamos comer.**",
    "gostar also takes de, and de merges with a following word: **Gosto muito desse.** (de + esse = desse), **Não gosto de café.**, **Você gosta de ler?** Stronger feelings: **Adoro francês.**, **Eu adoro os animais.**; the opposite, **Odeio vinho.**; a preference, **Prefiro vê-lo.** (I'd prefer to see him).",
    "Ask what people want or need: **Você sabe o que eu quero?**, **De quanto você precisa?** (How much do you need?), **Alguém precisa de alguma coisa?** (Does anybody need anything?). A negative question with nada: **Não precisa de nada?** (Don't you need anything?)."
   ],
   "ex": [
    [
     "Eu quero isso.",
     "I want it."
    ],
    [
     "Preciso de água.",
     "I need water."
    ],
    [
     "Eu preciso da sua ajuda.",
     "I need your help."
    ],
    [
     "Gosto muito desse.",
     "I really like this one."
    ],
    [
     "Adoro francês.",
     "I love French."
    ],
    [
     "Não gosto de café.",
     "I don't like coffee."
    ]
   ],
   "drills": [
    [
     "Say: I need water.",
     [
      "Preciso de água.",
      "Eu preciso de água."
     ]
    ],
    [
     "Say: We need time.",
     [
      "Precisamos de tempo.",
      "Nós precisamos de tempo."
     ]
    ],
    [
     "Say: I love animals.",
     [
      "Eu adoro os animais."
     ]
    ],
    [
     "Say: I hate wine.",
     [
      "Odeio vinho.",
      "Detesto vinho"
     ]
    ],
    [
     "Say: I want to get better.",
     [
      "Quero ficar melhor.",
      "Eu quero ficar melhor."
     ]
    ],
    [
     "Ask the group: Does anybody need anything?",
     [
      "Alguém precisa de alguma coisa?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "No café",
   "lines": [
    [
     "A",
     "Alguém precisa de alguma coisa?",
     "Does anybody need anything?"
    ],
    [
     "B",
     "Preciso de mais café.",
     "I need more coffee."
    ],
    [
     "A",
     "Você gosta de beber café?",
     "Do you enjoy coffee?"
    ],
    [
     "B",
     "Gosto muito desse. E você?",
     "I really like this one. And you?"
    ],
    [
     "A",
     "Não gosto de café. Eu adoro chá.",
     "I don't like coffee. I love tea."
    ],
    [
     "B",
     "Você precisa de alguma coisa?",
     "Do you need anything?"
    ],
    [
     "A",
     "Não, só precisamos de água.",
     "No, we just need water."
    ]
   ],
   "qs": [
    {
     "q": "What does B need?",
     "a": [
      "more coffee",
      "coffee"
     ]
    },
    {
     "q": "What does A love?",
     "a": [
      "tea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (five or six short sentences) to a new flatmate about what you like, love, hate and need at home: drinks, food, quiet time, help with something.",
   "sub": "Uses querer, precisar de and gostar de / adorar / odiar with the right preposition; at least one negative; one question for the flatmate.",
   "use": [
    "precisar de",
    "adorar"
   ],
   "model": [
    "Oi! Eu adoro chá, mas não gosto de café. Quero comer peixe hoje. Odeio barulho à noite, porque preciso dormir. Preciso da sua ajuda com a mesa nova. Você vai precisar de alguma coisa? Acho que você vai adorar a casa!",
    "Short sentences; de after precisar and gostar before a noun, none after querer or before an infinitive; includes a question for the flatmate."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Vamos jantar? Invitations and arrangements",
  "goal": "Invite someone, accept or decline politely, and fix a time and place.",
  "can": [
   "Invite with Vamos jantar, Que tal amanhã? and Você quer ir pescar comigo?",
   "Accept with Claro! or Que boa ideia!, or decline with Infelizmente, não posso vir na segunda-feira",
   "Fix the time with Que tal amanhã às nove da noite? and Venha segunda à tarde, se possível"
  ],
  "words": [
   [
    "que tal",
    "how about",
    "phrase"
   ],
   [
    "infelizmente",
    "unfortunately",
    "adv"
   ],
   [
    "livre",
    "free, not busy",
    "adj"
   ],
   [
    "o jantar",
    "dinner",
    "n"
   ],
   [
    "o cinema",
    "cinema, the movies",
    "n"
   ],
   [
    "o restaurante",
    "restaurant",
    "n"
   ],
   [
    "pescar",
    "to fish",
    "v"
   ],
   [
    "claro",
    "of course, sure",
    "adv"
   ],
   [
    "a ideia",
    "idea",
    "n"
   ],
   [
    "se possível",
    "if possible",
    "phrase"
   ],
   [
    "mais tarde",
    "later",
    "adv"
   ],
   [
    "hoje à noite",
    "tonight",
    "phrase"
   ],
   [
    "venha",
    "come (polite imperative)",
    "v"
   ],
   [
    "conosco",
    "with us",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining",
   "summary": "Que tal amanhã? means How about tomorrow?: que tal plus a time or a thing makes a quick suggestion.",
   "body": [
    "Invite with vamos + infinitive (let's): **Vamos jantar.** (Let's have dinner.), **Vamos tomar um café.**, or as a question, **Por que não vamos jantar?** You can also ask directly with querer or poder: **Você quer ir pescar comigo?**, **Você pode vir jantar esta noite?**, **Vocês não querem vir?**",
    "Suggest a time with **que tal**: **Que tal amanhã?**, **Que tal amanhã às nove da noite?** (How about tomorrow night at nine?), or **Pode ser amanhã?** Check that the person is free with livre: **Você está livre hoje à noite?**, **Meu pai está livre no sábado.**",
    "Accept warmly: **Claro!**, **Que boa ideia!**, **Parece uma boa ideia.**, or echo the suggestion: **\"Vamos beber algo, que tal?\" \"Sim, vamos.\"** Decline politely with infelizmente and não posso: **Infelizmente, não posso vir na segunda-feira.** (I'm afraid I can't come on Monday.); show regret with **É uma pena que Tom não pode vir.**",
    "Arrange the details with the polite imperative **venha** (from vir): **Venha segunda à tarde, se possível.**, **Venha amanhã de manhã.** Promise to confirm: **Vou te ligar hoje mesmo, mais tarde.** (I'll call you later today.), **Quando chegar lá, me liga.**"
   ],
   "ex": [
    [
     "Vamos jantar.",
     "Let's have dinner."
    ],
    [
     "Que tal amanhã às nove da noite?",
     "How about tomorrow night at nine?"
    ],
    [
     "Você está livre hoje à noite?",
     "Are you free tonight?"
    ],
    [
     "Infelizmente, não posso vir na segunda-feira.",
     "I'm afraid I can't come on Monday."
    ],
    [
     "Venha segunda à tarde, se possível.",
     "Come on Monday afternoon, if possible."
    ],
    [
     "Você quer ir pescar comigo?",
     "Do you want to go fishing with me?"
    ]
   ],
   "drills": [
    [
     "Suggest: Let's get some coffee.",
     [
      "Vamos tomar um café."
     ]
    ],
    [
     "Ask: How about tomorrow?",
     [
      "Que tal amanhã?",
      "Pode ser amanhã?"
     ]
    ],
    [
     "Ask a friend: Are you free tonight?",
     [
      "Você está livre hoje à noite?",
      "Estás livre hoje à noite?"
     ]
    ],
    [
     "Decline: I'm afraid I can't come on Monday.",
     [
      "Infelizmente, não posso vir na segunda-feira.",
      "Infelizmente, na segunda-feira eu não posso vir."
     ]
    ],
    [
     "Accept: What a good idea!",
     [
      "Que boa ideia!"
     ]
    ],
    [
     "Tell someone politely: Come tomorrow morning.",
     [
      "Venha amanhã de manhã.",
      "Venha amanhã pela manhã."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Um convite para jantar",
   "lines": [
    [
     "A",
     "Você está livre hoje à noite?",
     "Are you free tonight?"
    ],
    [
     "B",
     "Infelizmente, hoje não. Que tal amanhã?",
     "Unfortunately not tonight. How about tomorrow?"
    ],
    [
     "A",
     "Claro! Que tal amanhã às nove da noite?",
     "Sure! How about tomorrow night at nine?"
    ],
    [
     "B",
     "Parece uma boa ideia. Onde?",
     "That sounds like a good idea. Where?"
    ],
    [
     "A",
     "Adoro este restaurante.",
     "I love this restaurant."
    ],
    [
     "B",
     "Esse restaurante é caro?",
     "Is this restaurant expensive?"
    ],
    [
     "A",
     "Não. Venha amanhã às nove da noite, se possível.",
     "No. Come tomorrow at nine in the evening, if possible."
    ],
    [
     "B",
     "Combinado. Vou te ligar hoje mesmo, mais tarde.",
     "Agreed. I'll call you later today."
    ]
   ],
   "qs": [
    {
     "q": "Why can't B come tonight?",
     "a": [
      "B is not free tonight",
      "unfortunately not tonight"
     ]
    },
    {
     "q": "When do they agree to meet?",
     "a": [
      "tomorrow at nine in the evening",
      "tomorrow at 9 pm"
     ]
    }
   ]
  },
  "text": {
   "title": "Uma mensagem para a Mary",
   "kind": "Letter",
   "paras": [
    [
     "Mary, você está livre no sábado? Nós vamos para a praia. Você quer ir conosco?",
     "Mary, are you free on Saturday? We're going to the beach. Would you like to go with us?"
    ],
    [
     "Depois, vamos jantar. Adoro este restaurante. Esse restaurante não é caro.",
     "Afterwards, let's have dinner. I love this restaurant. That restaurant is not expensive."
    ],
    [
     "Infelizmente, o Tom não pode vir. É uma pena que Tom não pode vir. Me liga mais tarde!",
     "Unfortunately Tom can't come. It's a pity that Tom can't come. Call me later!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the group going on Saturday?",
     "a": [
      "to the beach",
      "the beach"
     ]
    },
    {
     "q": "Who can't come?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message (six to eight sentences) inviting a friend to do something this weekend: say what, suggest a day and time, ask if they are free, and say how they can answer you.",
   "sub": "An invitation with vamos or você quer; a time with que tal; a question with livre; a polite way to decline or confirm.",
   "use": [
    "que tal",
    "livre",
    "infelizmente"
   ],
   "model": [
    "Oi, Tom! Você está livre no fim de semana? Vamos ver um filme e depois jantar. Adoro o restaurante perto do cinema. Que tal no sábado às sete da noite? Infelizmente, não posso no domingo, porque vou trabalhar. Você pode me ligar hoje à noite ou me mandar uma mensagem. Se não puder vir, não tem problema: vamos outro dia!",
    "Opens with a question about availability, suggests with que tal, rules out one day with infelizmente, says how to answer and makes it easy to decline."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Primeiro, depois, então: Narrating in sequence",
  "goal": "Tell a past story in order with sequence words and time clauses.",
  "can": [
   "Order events with primeiro, depois, em seguida, então, por fim and finalmente",
   "Link events with depois de + infinitive, antes de + infinitive and assim que",
   "Open and close a story with ontem, no ano passado, de repente, naquele dia and no fim das contas"
  ],
  "words": [
   [
    "primeiro",
    "first",
    "adv"
   ],
   [
    "depois de",
    "after",
    "prep"
   ],
   [
    "em seguida",
    "next, then",
    "adv"
   ],
   [
    "então",
    "then, so",
    "adv"
   ],
   [
    "por fim",
    "in the end, finally",
    "adv"
   ],
   [
    "de repente",
    "suddenly",
    "adv"
   ],
   [
    "enquanto",
    "while",
    "conj"
   ],
   [
    "naquele dia",
    "that day",
    "phrase"
   ],
   [
    "no dia seguinte",
    "the next day",
    "phrase"
   ],
   [
    "mais cedo ou mais tarde",
    "sooner or later",
    "phrase"
   ],
   [
    "no fim das contas",
    "at the end of the day",
    "phrase"
   ],
   [
    "logo",
    "soon, right away",
    "adv"
   ],
   [
    "a carta",
    "letter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing a narrative: primeiro, depois, então, por fim",
   "summary": "Primeiro pego o ônibus, depois o metrô means First I take the bus, then the subway: primeiro and depois put events in order.",
   "body": [
    "Order steps with primeiro … depois: **Primeiro pego o ônibus, depois o metrô.**; **Primeiro, vamos falar sobre o que Tom fez.** What comes next is em seguida: **Todos nós sabemos o que vai acontecer em seguida.** Then: **Então a caneta caiu da minha mão e eu apenas ouvi.** Close with por fim or finalmente: **Por fim, decidimos pedir conselhos ao professor.**, **Tom finalmente concordou em assinar o contrato.**",
    "Link two events inside one sentence with depois de + infinitive: **Depois de ler a carta de Tom, Mary começou a chorar.**, also **Depois de ter lido a carta de Tom, Mary começou a chorar.** Before: **Tom fechou as cortinas antes de tirar a roupa.** While: **Enquanto trabalhava, ele sofreu um acidente.** The background takes the imperfeito (trabalhava), the event the perfeito (sofreu), as the course taught at B1.",
    "For one thing right after another use assim que + perfeito: **Eu o reconheci assim que o vi.**, **Ele ficou pálido assim que viu ela.** A sudden turn: **De repente, o céu ficou nublado.**",
    "Anchor the story in time at the start: **Ontem saí de casa sem tomar café da manhã.**, **No ano passado, eu li duzentos livros.**, **Naquele dia, na praia, eu a vi com meus próprios olhos.**; move forward with **Ela me ligou no dia seguinte.** Sum up with **No fim das contas, fizeram a escolha certa.**"
   ],
   "ex": [
    [
     "Primeiro pego o ônibus, depois o metrô.",
     "First I take the bus, then I take the subway."
    ],
    [
     "Depois de ler a carta de Tom, Mary começou a chorar.",
     "After reading Tom's letter, Mary started crying."
    ],
    [
     "Então a caneta caiu da minha mão e eu apenas ouvi.",
     "Then the pen fell from my hand and I just listened."
    ],
    [
     "Eu o reconheci assim que o vi.",
     "I recognized him as soon as I saw him."
    ],
    [
     "De repente, o céu ficou nublado.",
     "Suddenly the sky clouded over."
    ],
    [
     "Por fim, decidimos pedir conselhos ao professor.",
     "Finally we decided to ask the teacher for advice."
    ]
   ],
   "drills": [
    [
     "Say: First I take the bus, then the subway.",
     [
      "Primeiro pego o ônibus, depois o metrô."
     ]
    ],
    [
     "Say: She called me the following day.",
     [
      "Ela me ligou no dia seguinte."
     ]
    ],
    [
     "Say: Suddenly the sky clouded over.",
     [
      "De repente, o céu ficou nublado."
     ]
    ],
    [
     "Say: I recognized him as soon as I saw him.",
     [
      "Eu o reconheci assim que o vi."
     ]
    ],
    [
     "Say: While working, he had an accident.",
     [
      "Enquanto trabalhava, ele sofreu um acidente."
     ]
    ],
    [
     "Say: At the end of the day, they made the right choice.",
     [
      "No fim das contas, fizeram a escolha certa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "O que aconteceu ontem?",
   "lines": [
    [
     "A",
     "O que aconteceu ontem?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Ontem me encontrei com o Tom lá no mercado.",
     "Yesterday I met Tom there at the market."
    ],
    [
     "A",
     "E depois?",
     "And then?"
    ],
    [
     "B",
     "Depois, fomos ao cinema. De repente, o céu ficou nublado.",
     "Then we went to the cinema. Suddenly the sky clouded over."
    ],
    [
     "A",
     "E então?",
     "And then what?"
    ],
    [
     "B",
     "Então, fomos a um restaurante. No fim das contas, foi um dia perfeito.",
     "So we went to a restaurant. At the end of the day, it was a perfect day."
    ],
    [
     "A",
     "E o Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Ele vai me ligar mais tarde.",
     "He is going to call me later."
    ]
   ],
   "qs": [
    {
     "q": "Where did B meet Tom?",
     "a": [
      "at the market",
      "the market"
     ]
    },
    {
     "q": "What happened suddenly?",
     "a": [
      "the sky clouded over",
      "it got cloudy"
     ]
    }
   ]
  },
  "text": {
   "title": "Um dia difícil",
   "kind": "Story",
   "paras": [
    [
     "Ontem saí de casa sem tomar café da manhã. Eu andei pelo Park Street. De repente, o céu ficou nublado.",
     "Yesterday I left home without having breakfast. I walked along Park Street. Suddenly the sky clouded over."
    ],
    [
     "Enquanto andava, eu lia um livro. Então a caneta caiu da minha mão e eu apenas ouvi. Eu o reconheci assim que o vi.",
     "As I walked, I was reading a book. Then the pen fell from my hand and I just listened. I recognized him as soon as I saw him."
    ],
    [
     "Quando cheguei em casa, estava com muita fome. Depois do jantar, fui me deitar à meia-noite. Mais cedo ou mais tarde, tudo vai dar certo.",
     "When I got home, I was very hungry. After dinner, I went to bed at midnight. Sooner or later, everything will turn out well."
    ]
   ],
   "qs": [
    {
     "q": "What did the narrator skip in the morning?",
     "a": [
      "breakfast"
     ]
    },
    {
     "q": "What happened to the pen?",
     "a": [
      "it fell from the narrator's hand",
      "it fell"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Narrate a day that went wrong (80 to 150 words): what you did first, what happened next, a sudden event, and how it ended. Use at least four sequence words.",
   "sub": "Events in order with primeiro, depois, então, por fim; one depois de + infinitive; one de repente or assim que; perfeito for events and imperfeito for background.",
   "use": [
    "primeiro",
    "de repente",
    "por fim"
   ],
   "model": [
    "Ontem acordei tarde e saí de casa sem tomar café da manhã. Primeiro, perdi o ônibus e tive que ir ao trabalho a pé. Fazia sol e eu não tinha guarda-chuva. De repente, o céu ficou nublado e começou a chover muito. Então entrei numa loja e esperei. Depois de chegar ao escritório, vi que a porta estava fechada: era feriado! Fiquei com raiva, mas depois comecei a rir. Liguei para minha mãe. Por fim, voltei para casa e fui me deitar.",
    "The sequence words keep the events in order; imperfeito (fazia, tinha, estava) gives the background, a sudden event breaks the walk, and por fim closes the story."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Foi Tom quem…: Emphasis, focus and clefts",
  "goal": "Put the spotlight on one part of a sentence with clefts, é por isso que and mesmo / próprio.",
  "can": [
   "Focus the doer with Foi Tom quem… and É você que…",
   "Focus a time, place or companion with Foi ontem que… and Foi com a minha namorada que…",
   "Front what matters with O que … é / era … and stress with eu mesmo, o próprio"
  ],
  "words": [
   [
    "eu mesmo",
    "I myself",
    "pron"
   ],
   [
    "ela mesma",
    "she herself",
    "pron"
   ],
   [
    "o próprio",
    "the very, their own",
    "adj"
   ],
   [
    "é por isso que",
    "that's why",
    "phrase"
   ],
   [
    "foi assim que",
    "that's how",
    "phrase"
   ],
   [
    "exatamente",
    "exactly",
    "adv"
   ],
   [
    "justamente",
    "precisely, just",
    "adv"
   ],
   [
    "os morangos",
    "strawberries",
    "n"
   ],
   [
    "a namorada",
    "girlfriend",
    "n"
   ],
   [
    "enganar-se",
    "to be mistaken",
    "v"
   ],
   [
    "inevitável",
    "unavoidable",
    "adj"
   ],
   [
    "a jornada",
    "journey",
    "n"
   ],
   [
    "a garagem",
    "garage",
    "n"
   ],
   [
    "o bolo",
    "cake",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: clefts with foi … que / quem",
   "summary": "Foi Tom quem comeu todos os morangos means It was Tom who ate all the strawberries: ser + the focused part + que or quem.",
   "body": [
    "To single out the doer, open with ser (é / foi), then the person, then **quem** or **que**: **Foi Tom quem comeu todos os morangos.**, **Fui eu quem pintou a garagem.** (the verb after quem stays in the third person), **É você que se engana.** (It's you who are mistaken.). Both relativisers are attested with people: **Foi você quem desistiu.** and **Foi você que desistiu.**; quem is only for people.",
    "Any other part of the sentence can be focused the same way, and its preposition travels with it: time, **Foi ontem que o Tom foi.**; companion, **Foi com a minha namorada que eu jantei num restaurante sexta passada.**; recipient, **É apenas ao indivíduo que uma alma é dada.** Ser matches the tense of the clause: é for the present, foi for the past.",
    "Two fixed clefts give cause and manner: **É por isso que você ainda está solteiro.**, **É por isso que você insiste em jogar tênis.** (that's why), and **Foi assim que conheci sua mãe.**, **É assim que funciona.** (that's how).",
    "Front the whole point with o que … é / era: **O que Tom queria mesmo era ter um encontro com Mary.**, **O que é importante não é o fim mas sim a jornada.**, **O que aconteceu foi inevitável.** Add weight to a subject with mesmo / mesma or próprio after it: **Eu mesmo fiz esta casinha de cachorro.**, **Estes são bolos que ela mesma preparou.**, **Eles amam o próprio trabalho.**"
   ],
   "ex": [
    [
     "Foi Tom quem comeu todos os morangos.",
     "It was Tom who ate all the strawberries."
    ],
    [
     "É você que se engana.",
     "It's you who are mistaken."
    ],
    [
     "Foi com a minha namorada que eu jantei num restaurante sexta passada.",
     "It was with my girlfriend that I had dinner in a restaurant last Friday."
    ],
    [
     "É por isso que você insiste em jogar tênis.",
     "That's why you insist on playing tennis."
    ],
    [
     "O que Tom queria mesmo era ter um encontro com Mary.",
     "What Tom really wanted was a date with Mary."
    ],
    [
     "Eu mesmo fiz esta casinha de cachorro.",
     "I made this doghouse by myself."
    ]
   ],
   "drills": [
    [
     "Say, stressing the doer: It was Tom who ate all the strawberries.",
     [
      "Foi Tom quem comeu todos os morangos."
     ]
    ],
    [
     "Say: I'm the one who painted the garage.",
     [
      "Fui eu quem pintou a garagem."
     ]
    ],
    [
     "Say: That's how I met your mother.",
     [
      "Foi assim que conheci sua mãe."
     ]
    ],
    [
     "Say: You're the one who quit.",
     [
      "Foi você quem desistiu.",
      "Foi você que desistiu."
     ]
    ],
    [
     "Say: What happened was unavoidable.",
     [
      "O que aconteceu foi inevitável."
     ]
    ],
    [
     "Say: It was yesterday that Tom went.",
     [
      "Foi ontem que o Tom foi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Quem comeu os morangos?",
   "lines": [
    [
     "A",
     "Quem comeu os morangos?",
     "Who ate the strawberries?"
    ],
    [
     "B",
     "Foi Tom quem comeu todos os morangos.",
     "It was Tom who ate all the strawberries."
    ],
    [
     "A",
     "Não foi o Tom. É você que se engana.",
     "It wasn't Tom. It's you who are mistaken."
    ],
    [
     "B",
     "Não fui eu. Eu mesmo fiz o bolo, mas não comi nada.",
     "It wasn't me. I made the cake myself, but I didn't eat anything."
    ],
    [
     "A",
     "É por isso que você ainda está solteiro.",
     "That's why you're still single."
    ],
    [
     "B",
     "O que aconteceu foi inevitável. Eu estava com fome.",
     "What happened was unavoidable. I was hungry."
    ]
   ],
   "qs": [
    {
     "q": "Who does B blame at first?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Does B admit it in the end?",
     "a": [
      "yes",
      "yes, he was hungry"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Concordo totalmente, discordo: Expressing degrees of agreement",
  "goal": "Agree fully, partly or not at all, and say on which point.",
  "can": [
   "Agree fully with Concordo totalmente, Você está absolutamente certo, Tens toda a razão",
   "Agree partly with Concordo com algumas das suas opiniões, pelo menos parcialmente, Não sei se concordo",
   "Disagree with Discordo de você neste ponto and Eu entendo o seu ponto de vista, mas ainda não estou de acordo"
  ],
  "words": [
   [
    "concordar com",
    "to agree with",
    "v"
   ],
   [
    "discordar de",
    "to disagree with",
    "v"
   ],
   [
    "estar de acordo",
    "to agree, to be in agreement",
    "phrase"
   ],
   [
    "totalmente",
    "totally",
    "adv"
   ],
   [
    "completamente",
    "completely",
    "adv"
   ],
   [
    "absolutamente",
    "absolutely",
    "adv"
   ],
   [
    "parcialmente",
    "partially",
    "adv"
   ],
   [
    "a opinião",
    "opinion",
    "n"
   ],
   [
    "o ponto de vista",
    "point of view",
    "n"
   ],
   [
    "neste ponto",
    "on this point",
    "phrase"
   ],
   [
    "ter razão",
    "to be right",
    "phrase"
   ],
   [
    "nesta questão",
    "on this issue",
    "phrase"
   ],
   [
    "reconhecer",
    "to admit, to recognise",
    "v"
   ],
   [
    "o fato",
    "fact",
    "n"
   ],
   [
    "nem sempre",
    "not always",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Degrees of agreement: concordar, discordar, totalmente, parcialmente",
   "summary": "Concordo com você nesta questão means I agree with you on this issue: concordar takes com, discordar takes de.",
   "body": [
    "Full agreement: **Concordo totalmente.** or **Estou totalmente de acordo.**; **Você está absolutamente certo.**, **Tens toda a razão!** Name the person with **com** and the topic with nesta questão or sobre isso: **Eu concordo com você nesta questão.**, **Concordo com você sobre isso.**",
    "Partial agreement limits what you accept: **Concordo com algumas das suas opiniões.** (some of them), **Acho que o Tom é, pelo menos, parcialmente culpado.** (at least partially). concordar que takes a clause: **Eu concordo que deveria ser ilegal.** Hedge with **Não sei se concordo com o Tom.** or **Eu não estou certo se concordo com Tom.**",
    "Disagreement uses discordar **de** or não concordar com: **Discordo de você neste ponto.**, **Não concordo com vocês neste ponto.**; strongest, **Discordo completamente de você.** A polite frame acknowledges first: **Eu entendo o seu ponto de vista, mas ainda não estou de acordo.**; concede a point with **Eu reconheço que ele tem razão.**",
    "Ask for a position with **Você concorda?**, **Está de acordo?**, **Você não concorda, Tom?** Mark opinion against fact: **Esse jornal é, em minha opinião, o melhor do Brasil.**; **Isto não é uma opinião, é um fato.**; and qualify a generalisation with nem sempre: **Nem sempre o homem é forte e a mulher é fraca.**"
   ],
   "ex": [
    [
     "Concordo totalmente.",
     "I totally agree."
    ],
    [
     "Eu concordo com você nesta questão.",
     "I agree with you on this issue."
    ],
    [
     "Concordo com algumas das suas opiniões.",
     "I agree with some of your opinions."
    ],
    [
     "Discordo de você neste ponto.",
     "I don't agree with you on this point."
    ],
    [
     "Eu entendo o seu ponto de vista, mas ainda não estou de acordo.",
     "I get your point, but I still don't agree."
    ],
    [
     "Eu reconheço que ele tem razão.",
     "I admit that he is right."
    ]
   ],
   "drills": [
    [
     "Agree fully: I totally agree.",
     [
      "Concordo totalmente.",
      "Eu concordo totalmente.",
      "Estou totalmente de acordo."
     ]
    ],
    [
     "Agree in part: I agree with some of your opinions.",
     [
      "Concordo com algumas das suas opiniões."
     ]
    ],
    [
     "Disagree on one point: I don't agree with you on this point.",
     [
      "Discordo de você neste ponto.",
      "Não concordo com vocês neste ponto."
     ]
    ],
    [
     "Say: You are absolutely right.",
     [
      "Você está absolutamente certo.",
      "Tens toda a razão!",
      "Você está coberto de razão."
     ]
    ],
    [
     "Hedge: I'm not sure that I agree with Tom.",
     [
      "Não sei se concordo com o Tom.",
      "Não sei se concordo com Tom.",
      "Eu não estou certo se concordo com Tom."
     ]
    ],
    [
     "Concede: I admit that he is right.",
     [
      "Eu reconheço que ele tem razão."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uma discussão sobre o jornal",
   "lines": [
    [
     "A",
     "Esse jornal é, em minha opinião, o melhor do Brasil.",
     "This newspaper is, in my opinion, the best in Brazil."
    ],
    [
     "B",
     "Discordo de você neste ponto.",
     "I don't agree with you on this point."
    ],
    [
     "A",
     "Você não concorda, Tom?",
     "Don't you agree, Tom?"
    ],
    [
     "B",
     "Concordo com algumas das suas opiniões. Mas isto não é uma opinião, é um fato.",
     "I agree with some of your opinions. But this is not an opinion, it is a fact."
    ],
    [
     "A",
     "Eu entendo o seu ponto de vista, mas ainda não estou de acordo.",
     "I get your point, but I still don't agree."
    ],
    [
     "B",
     "Eu reconheço que você tem razão em parte.",
     "I admit that you are partly right."
    ],
    [
     "A",
     "Então, está de acordo?",
     "So, do you agree?"
    ],
    [
     "B",
     "Concordo totalmente.",
     "I totally agree."
    ]
   ],
   "qs": [
    {
     "q": "What is A's opinion about the newspaper?",
     "a": [
      "it is the best in Brazil",
      "the best in Brazil"
     ]
    },
    {
     "q": "How does B end the discussion?",
     "a": [
      "agreeing totally",
      "he agrees completely"
     ]
    }
   ]
  },
  "text": {
   "title": "Opinião ou fato?",
   "kind": "Opinion",
   "paras": [
    [
     "Esse jornal é, em minha opinião, o melhor do Brasil. Sei que muita gente não concorda comigo. Eu entendo o seu ponto de vista, mas ainda não estou de acordo.",
     "This newspaper is, in my opinion, the best in Brazil. I know a lot of people don't agree with me. I get their point, but I still don't agree."
    ],
    [
     "Em última análise, a opinião é determinada pelos sentimentos, e não pelo intelecto. Cada um dos estudantes expressou sua opinião. Eu concordo com algumas das ideias de vocês.",
     "Opinion is ultimately determined by feelings, not by the intellect. Each student expressed their opinion. I agree with some of your ideas."
    ],
    [
     "Eu reconheço que ele tem razão em alguns pontos. Mas, se você concorda ou não, não posso mudar de ideia. Isso não é uma opinião; são fatos.",
     "I admit that he is right on some points. But whether you agree or not, I cannot change my mind. This is not an opinion; these are facts."
    ]
   ],
   "qs": [
    {
     "q": "According to the text, what ultimately determines opinion?",
     "a": [
      "feelings",
      "feelings, not the intellect"
     ]
    },
    {
     "q": "Will the writer change their mind?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Da decisão à construção: Nominalisation and abstract nouns",
  "goal": "Turn verbs and adjectives into nouns to write denser, more formal sentences.",
  "can": [
   "Form -ção nouns from verbs: construir gives a construção, traduzir gives a tradução",
   "Form -dade and -eza nouns from adjectives: feliz gives a felicidade, pobre gives a pobreza",
   "Use the noun with de instead of a clause: a decisão do juiz, a chegada do inverno"
  ],
  "words": [
   [
    "a decisão",
    "decision",
    "n"
   ],
   [
    "a construção",
    "construction",
    "n"
   ],
   [
    "a tradução",
    "translation",
    "n"
   ],
   [
    "a explicação",
    "explanation",
    "n"
   ],
   [
    "a descoberta",
    "discovery",
    "n"
   ],
   [
    "a destruição",
    "destruction",
    "n"
   ],
   [
    "a invenção",
    "invention",
    "n"
   ],
   [
    "a mudança",
    "change",
    "n"
   ],
   [
    "a chegada",
    "arrival",
    "n"
   ],
   [
    "a partida",
    "departure; match",
    "n"
   ],
   [
    "a felicidade",
    "happiness",
    "n"
   ],
   [
    "a pobreza",
    "poverty",
    "n"
   ],
   [
    "a riqueza",
    "wealth",
    "n"
   ],
   [
    "a liberdade",
    "freedom",
    "n"
   ],
   [
    "a dificuldade",
    "difficulty",
    "n"
   ],
   [
    "a redução",
    "reduction",
    "n"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: from verb and adjective to noun",
   "summary": "Tom tomou a decisão correta means Tom made the right decision: decidir becomes a decisão, a noun you can qualify and attach with de.",
   "body": [
    "Many verbs have a noun in **-ção**: construir, **A construção do edifício começará no ano que vem.** (compare **Quem construiu esta casa?**); traduzir, **Algumas palavras não têm uma tradução direta para todas as línguas.** (compare **Tom traduziu o contrato em francês.**); explicar, **Não entendi sua explicação.**; destruir, **A destruição das florestas tropicais afeta nosso meio ambiente.**; inventar, **A máquina de lavar é uma invenção maravilhosa.**; reduzir, **através da redução dos impostos**. decidir has **a decisão**: **Tom tomou a decisão correta.**",
    "Other verbs use **-da** or **-ança**: descobrir, **Eu fiz uma descoberta.**; chegar, **As andorinhas vão embora com a chegada do inverno.**; partir, **A partida do trem irá atrasar.**; mudar, **A mudança climática não é uma farsa.**",
    "Adjectives give nouns in **-dade** and **-eza**: feliz, **Todos desejam a felicidade.**; difícil, **Como posso superar esta dificuldade?**; livre, **Eles lutaram pela liberdade religiosa.**; pobre and rico, **A pobreza é cinzenta, o amarelo dourado é a cor da riqueza.** All the nouns in this unit are feminine: a decisão, a felicidade.",
    "The noun packs a whole clause into a phrase: instead of saying when winter arrives, **com a chegada do inverno**; instead of what the judge decides, **Sua vida depende da decisão do juiz.** The agent or object follows with de (Noun-Genitive order): **a construção do edifício**, **a destruição das florestas tropicais**. This is how formal and academic Portuguese stays compact."
   ],
   "ex": [
    [
     "Tom tomou a decisão correta.",
     "Tom made the right decision."
    ],
    [
     "A construção do edifício começará no ano que vem.",
     "The construction of the building will start next year."
    ],
    [
     "Não entendi sua explicação.",
     "I didn't understand your explanation."
    ],
    [
     "As andorinhas vão embora com a chegada do inverno.",
     "Swallows fly away at the approach of winter."
    ],
    [
     "Todos desejam a felicidade.",
     "Everybody desires happiness."
    ],
    [
     "Eles lutaram pela liberdade religiosa.",
     "They fought for freedom of religion."
    ]
   ],
   "drills": [
    [
     "Say: I've made a discovery.",
     [
      "Eu fiz uma descoberta."
     ]
    ],
    [
     "Say: Find a solution.",
     [
      "Encontre uma solução.",
      "Ache uma solução."
     ]
    ],
    [
     "Say: The train's departure will be delayed.",
     [
      "A partida do trem irá atrasar."
     ]
    ],
    [
     "Say: Climate change is not a hoax.",
     [
      "A mudança climática não é uma farsa."
     ]
    ],
    [
     "Say: How can I overcome this difficulty?",
     [
      "Como posso superar esta dificuldade?",
      "Como eu posso superar esta dificuldade?"
     ]
    ],
    [
     "Say: His life hangs on the judge's decision.",
     [
      "Sua vida depende da decisão do juiz."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A decisão",
   "lines": [
    [
     "A",
     "Você tem uma explicação?",
     "Do you have an explanation?"
    ],
    [
     "B",
     "Tom tomou a decisão correta. A construção do edifício começará no ano que vem.",
     "Tom made the right decision. The construction of the building will start next year."
    ],
    [
     "A",
     "Como essa decisão poderá nos afetar?",
     "How will that decision affect us?"
    ],
    [
     "B",
     "A construção vai causar a destruição da floresta.",
     "The construction will cause the destruction of the forest."
    ],
    [
     "A",
     "Exijo uma explicação agora.",
     "I demand an explanation now."
    ],
    [
     "B",
     "Encontre uma solução. A decisão está em suas mãos.",
     "Find a solution. The decision is in your hands."
    ],
    [
     "A",
     "Foi uma decisão sábia?",
     "Was it a wise decision?"
    ],
    [
     "B",
     "Não sei. Como posso superar esta dificuldade?",
     "I don't know. How can I overcome this difficulty?"
    ]
   ],
   "qs": [
    {
     "q": "When will the construction begin?",
     "a": [
      "next year"
     ]
    },
    {
     "q": "What does A demand?",
     "a": [
      "an explanation"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal paragraph (80 to 150 words) for a town newsletter about a planned building project: the decision, the construction, its effect on the environment and the change it will bring. Use nouns rather than clauses where you can.",
   "sub": "At least four abstract nouns (-ção, -da, -ança, -dade); de-phrases such as a construção do edifício; a formal tone without eu.",
   "use": [
    "a decisão",
    "a construção",
    "a mudança"
   ],
   "model": [
    "A construção do novo edifício da biblioteca começará no ano que vem. A decisão foi tomada depois de uma longa discussão com a população. Durante a obra, haverá barulho e mais trânsito no centro da cidade. A destruição de uma parte do jardim afetará o meio ambiente; por isso, o projeto inclui a proteção das árvores mais antigas e a criação de um pequeno parque. A mudança trará mais segurança para as crianças, mais tranquilidade para a leitura e a possibilidade de estudar à noite.",
    "Most sentences are built around a noun (construção, decisão, destruição, proteção, mudança) rather than a verb clause, and eu never appears. The project is invented."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Tomar uma decisão, prestar atenção: Collocations with light verbs",
  "goal": "Use the verb that Portuguese pairs with a noun (tomar, fazer, dar, ter, prestar, levar, perder) instead of translating word for word.",
  "can": [
   "Use tomar uma decisão, tomar banho, tomar conta; fazer uma pergunta, fazer sentido, fazer parte, fazer compras",
   "Use dar uma olhada, dar certo, dar um jeito, dar conta; prestar atenção; ter razão, ter cuidado, ter em mente",
   "Use levar em consideração, perder tempo, perder a paciência, chegar a uma conclusão, correr o risco"
  ],
  "words": [
   [
    "tomar uma decisão",
    "to make a decision",
    "phrase"
   ],
   [
    "tomar conta de",
    "to take care of",
    "phrase"
   ],
   [
    "fazer sentido",
    "to make sense",
    "phrase"
   ],
   [
    "fazer parte de",
    "to be part of, to belong to",
    "phrase"
   ],
   [
    "fazer uma pergunta",
    "to ask a question",
    "phrase"
   ],
   [
    "fazer compras",
    "to go shopping",
    "phrase"
   ],
   [
    "dar uma olhada",
    "to take a look",
    "phrase"
   ],
   [
    "dar certo",
    "to work out, to turn out well",
    "phrase"
   ],
   [
    "dar um jeito",
    "to find a way, to sort it out",
    "phrase"
   ],
   [
    "prestar atenção",
    "to pay attention",
    "phrase"
   ],
   [
    "ter em mente",
    "to keep in mind",
    "phrase"
   ],
   [
    "levar em consideração",
    "to take into consideration",
    "phrase"
   ],
   [
    "perder tempo",
    "to waste time",
    "phrase"
   ],
   [
    "perder a paciência",
    "to lose one's patience",
    "phrase"
   ],
   [
    "chegar a uma conclusão",
    "to come to a conclusion",
    "phrase"
   ],
   [
    "correr o risco",
    "to run the risk",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Light-verb collocations: tomar, fazer, dar, prestar, ter, levar",
   "summary": "O Tom concorda que isso faz sentido means Tom agrees that this makes sense: sentido goes with fazer, as decisão goes with tomar.",
   "body": [
    "**tomar** pairs with decisions, baths and care, where English says make or take: **Tom tomou a decisão correta.**, **Ela gosta de tomar banho com pétalas de rosas.**, **Você tem certeza de que o Tom e a Mary conseguem tomar conta deles mesmos?**",
    "**fazer** pairs with sense, questions, membership, shopping and trips: **O Tom concorda que isso faz sentido.**, **Eu preciso lhe fazer uma pergunta tola.**, **Faço parte do clube de natação.**, **A menina insistiu em ir fazer compras com a sua mãe.**, **Uma amiga nossa fez uma viagem para um pequeno vilarejo na semana passada.**",
    "**dar** and **prestar**: a look, success and coping take dar, **Vou dar uma olhada.**, **O homem deu uma olhada no programa de notícias e ficou chocado.**, **Eu aposto que tudo vai dar certo.**, **Eu tenho certeza de que o Tom vai dar um jeito.**, **Acho que ele não vai dar conta.**; attention takes prestar, never pagar: **O Tom não prestou atenção ao que a Mary disse.**, **Preste atenção quando atravessar uma rua movimentada!**",
    "**ter**, **levar**, **perder**, **chegar**, **correr**: **Eu reconheço que ele tem razão.**, **Tenha em mente que aquele idioma é seu amigo e não o seu inimigo.**, **Há muitas coisas que você deve levar em consideração antes e quando você viaja para algum lugar.**, **Não perca tempo.**, **Não perca a paciência.**, **O Tom chegou a uma conclusão semelhante.**, **Não quero correr o risco de quebrar minha perna.** English take, make and pay do not map one to one, so learn the pair, not the verb."
   ],
   "ex": [
    [
     "Tom tomou a decisão correta.",
     "Tom made the right decision."
    ],
    [
     "O Tom concorda que isso faz sentido.",
     "Tom agrees that this makes sense."
    ],
    [
     "O Tom não prestou atenção ao que a Mary disse.",
     "Tom paid no attention to what Mary said."
    ],
    [
     "Eu aposto que tudo vai dar certo.",
     "I bet that everything will turn out well."
    ],
    [
     "O Tom chegou a uma conclusão semelhante.",
     "Tom came to a similar conclusion."
    ],
    [
     "Não quero correr o risco de quebrar minha perna.",
     "I don't want to risk breaking my leg."
    ]
   ],
   "drills": [
    [
     "Say: Tom made the right decision.",
     [
      "Tom tomou a decisão correta.",
      "O Tom tomou a decisão certa."
     ]
    ],
    [
     "Say: Pay attention.",
     [
      "Preste atenção.",
      "Prestem atenção."
     ]
    ],
    [
     "Say: Don't waste time.",
     [
      "Não perca tempo."
     ]
    ],
    [
     "Say: I'll go take a look.",
     [
      "Vou dar uma olhada."
     ]
    ],
    [
     "Say: I belong to the swimming club.",
     [
      "Faço parte do clube de natação."
     ]
    ],
    [
     "Say: Tom came to a similar conclusion.",
     [
      "O Tom chegou a uma conclusão semelhante."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uma decisão difícil",
   "lines": [
    [
     "A",
     "Eu preciso te fazer uma pergunta boba. Você já tomou uma decisão?",
     "I need to ask you a silly question. Have you made a decision yet?"
    ],
    [
     "B",
     "Ainda não. Há muitas coisas que você deve levar em consideração antes e quando você viaja para algum lugar.",
     "Not yet. There are many things you have to take into consideration before and when you travel somewhere."
    ],
    [
     "A",
     "Isso faz sentido. Mas não perca tempo.",
     "That makes sense. But don't waste time."
    ],
    [
     "B",
     "Não quero correr o risco de quebrar minha perna.",
     "I don't want to risk breaking my leg."
    ],
    [
     "A",
     "Preste atenção: tenho certeza de que tudo vai dar certo.",
     "Pay attention: I'm sure everything will turn out well."
    ],
    [
     "B",
     "Vou dar uma olhada no mapa e tomar a decisão hoje.",
     "I'll take a look at the map and make the decision today."
    ],
    [
     "A",
     "Você tem razão. Não perca a paciência.",
     "You're right. Don't lose your patience."
    ]
   ],
   "qs": [
    {
     "q": "Has B decided yet?",
     "a": [
      "no",
      "not yet"
     ]
    },
    {
     "q": "What risk does B mention?",
     "a": [
      "breaking a leg",
      "breaking his leg"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Cerca de, em média, por cento: Describing data and trends",
  "goal": "Report figures, proportions and changes precisely and with their source.",
  "can": [
   "Give approximate figures with cerca de, aproximadamente, mais de",
   "Give proportions with a maioria de, metade, um terço, por cento, o dobro and em média",
   "Describe change with aumentar, diminuir, cair, o aumento, a queda and em comparação com"
  ],
  "words": [
   [
    "cerca de",
    "about, around",
    "phrase"
   ],
   [
    "aproximadamente",
    "approximately",
    "adv"
   ],
   [
    "mais de",
    "more than, over",
    "phrase"
   ],
   [
    "a maioria de",
    "most of, the majority of",
    "phrase"
   ],
   [
    "a metade",
    "half",
    "n"
   ],
   [
    "um terço",
    "a third",
    "n"
   ],
   [
    "por cento",
    "percent",
    "phrase"
   ],
   [
    "o dobro",
    "double, twice as much",
    "n"
   ],
   [
    "em média",
    "on average",
    "phrase"
   ],
   [
    "aumentar",
    "to increase, to rise",
    "v"
   ],
   [
    "diminuir",
    "to decrease",
    "v"
   ],
   [
    "o aumento",
    "increase, rise",
    "n"
   ],
   [
    "a queda",
    "fall, drop",
    "n"
   ],
   [
    "em comparação com",
    "in comparison with",
    "phrase"
   ],
   [
    "o número de",
    "the number of",
    "phrase"
   ],
   [
    "a percentagem",
    "percentage",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures, proportions and trends",
   "summary": "Cerca de 15 pessoas apareceram means About fifteen people showed up: cerca de softens a figure; a maioria, metade and por cento give proportions.",
   "body": [
    "Approximate a figure with **cerca de** or **aproximadamente**: **Cerca de 15 pessoas apareceram.**, **Milão tem cerca de 2.400 anos de idade.**, **Aproximadamente 300 casas foram construídas aqui no ano passado.** Give a bound with **mais de**: **Ele tem mais de cinco dicionários.**, **Hoje temos mais de três vezes o número de veículos nas estradas em 1950.**",
    "Proportions: **a maioria de** + plural noun, often with a plural verb, **A maioria das vítimas eram criancinhas.**; percentages with **por cento**, **O partido mais votado obteve cinquenta e um por cento dos votos.**, **Oitenta por cento de todas as informações em computadores ao redor do mundo estão em inglês.**; multiples and averages, **Tom ganha o dobro do que eu ganho.**, **Hoje vivemos em média trinta e quatro anos mais que os nossos bisavós.**; fractions, **cerca de um terço dos quais ainda não foram contidos**.",
    "Change as a verb: **Os preços continuam a aumentar.**, **A sua popularidade está a diminuir.**, **O número de estudantes está caindo a cada ano.**, **Se o número de carros aumentar, o tráfego também vai.** Change as a noun: **Tem havido um aumento na extração de areia de sílica no Estado americano de Ilinois.**, **Uma colheita maior deve ajudar a compensar a queda esperada nos preços das safras.**",
    "Compare and attribute: **A Terra é pequena em comparação ao Sol.**; **Mais de três milhões de indonésios tornaram-se novos contribuintes fiscais no último ano, segundo a Direção Geral dos Impostos.** Name the period (no último ano, a cada ano, no ano passado) and the source with segundo, which the course taught for hedging."
   ],
   "ex": [
    [
     "Cerca de 15 pessoas apareceram.",
     "About fifteen people showed up."
    ],
    [
     "A maioria das vítimas eram criancinhas.",
     "Most of the victims were small children."
    ],
    [
     "O partido mais votado obteve cinquenta e um por cento dos votos.",
     "The party with the most votes got fifty-one percent of the votes."
    ],
    [
     "O número de estudantes está caindo a cada ano.",
     "The number of students is decreasing year by year."
    ],
    [
     "Os preços continuam a aumentar.",
     "Prices continue to climb."
    ],
    [
     "A Terra é pequena em comparação ao Sol.",
     "The earth is small in comparison with the sun."
    ]
   ],
   "drills": [
    [
     "Say: About fifteen people showed up.",
     [
      "Cerca de 15 pessoas apareceram."
     ]
    ],
    [
     "Say: Prices continue to climb.",
     [
      "Os preços continuam a aumentar."
     ]
    ],
    [
     "Say: The number of students is decreasing year by year.",
     [
      "O número de estudantes está caindo a cada ano."
     ]
    ],
    [
     "Say: Tom earns twice as much as I do.",
     [
      "Tom ganha o dobro do que eu ganho.",
      "Tom ganha o dobro que eu."
     ]
    ],
    [
     "Say: Most of the victims were small children.",
     [
      "A maioria das vítimas eram criancinhas."
     ]
    ],
    [
     "Say: Its popularity is decreasing.",
     [
      "A sua popularidade está a diminuir."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Os números da cidade",
   "lines": [
    [
     "A",
     "Quantas pessoas vieram à reunião?",
     "How many people came to the meeting?"
    ],
    [
     "B",
     "Cerca de 15 pessoas apareceram. A maioria dos moradores deste edifício são artistas.",
     "About fifteen people showed up. Most of this building's tenants are artists."
    ],
    [
     "A",
     "E o número de estudantes?",
     "And the number of students?"
    ],
    [
     "B",
     "O número de estudantes está caindo a cada ano.",
     "The number of students is decreasing year by year."
    ],
    [
     "A",
     "Os preços continuam a aumentar. Isso explica muito.",
     "Prices continue to climb. That explains a lot."
    ],
    [
     "B",
     "Hoje temos mais de três vezes o número de veículos nas estradas em 1950.",
     "Today we have more than three times as many vehicles on the roads as in 1950."
    ],
    [
     "A",
     "Em comparação com o ano passado, é o dobro?",
     "Compared with last year, is it double?"
    ],
    [
     "B",
     "Aproximadamente 300 casas foram construídas aqui no ano passado.",
     "Approximately 300 houses were built here last year."
    ]
   ],
   "qs": [
    {
     "q": "How many people came?",
     "a": [
      "about fifteen",
      "around 15"
     ]
    },
    {
     "q": "What is happening to student numbers?",
     "a": [
      "falling every year",
      "decreasing"
     ]
    }
   ]
  },
  "text": {
   "title": "Mudanças em números",
   "kind": "Article",
   "paras": [
    [
     "O número de turistas na Indonésia aumentou o ano passado graças à publicidade no estrangeiro e ao desenvolvimento das infraestruturas. Mais de três milhões de indonésios tornaram-se novos contribuintes fiscais no último ano, segundo a Direção Geral dos Impostos.",
     "Tourist numbers in Indonesia rose last year thanks to overseas advertising and infrastructure development. Over three million Indonesians became new taxpayers in the last year, according to the Directorate General of Taxation."
    ],
    [
     "Hoje temos mais de três vezes o número de veículos nas estradas em 1950. O aumento repentino de carros está causando um alto número de acidentes de trânsito diariamente. Se o número de carros aumentar, o tráfego também vai.",
     "Today we have more than three times as many vehicles on the roads as in 1950. The sudden increase in cars is causing a high number of traffic accidents every day. If the number of cars increases, so will the traffic."
    ],
    [
     "Hoje vivemos em média trinta e quatro anos mais que os nossos bisavós. Oitenta por cento de todas as informações em computadores ao redor do mundo estão em inglês. Em comparação, o número de estudantes está caindo a cada ano.",
     "Today we live on average thirty-four years longer than our great-grandparents. Eighty percent of all information on computers around the world is in English. By comparison, the number of students is falling every year."
    ]
   ],
   "qs": [
    {
     "q": "Why did tourist numbers in Indonesia rise?",
     "a": [
      "overseas advertising and infrastructure development",
      "advertising abroad and infrastructure"
     ]
    },
    {
     "q": "How much longer do we live than our great-grandparents, on average?",
     "a": [
      "thirty-four years",
      "34 years"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Frases longas: Complex subordination and long sentences",
  "goal": "Build and unpack long sentences with several embedded clauses.",
  "can": [
   "Chain a relative clause, a time clause and a reduced clause in one sentence",
   "Use reduced clauses: ao + infinitive, a gerund (provocando…) and embora a + infinitive",
   "Use relative pronouns after prepositions: para o qual, a quem, os quais"
  ],
  "words": [
   [
    "ao ver",
    "on seeing",
    "phrase"
   ],
   [
    "provocando",
    "provoking, causing",
    "v"
   ],
   [
    "a ira",
    "anger, wrath",
    "n"
   ],
   [
    "ordenar",
    "to order",
    "v"
   ],
   [
    "a vizinha",
    "neighbour (woman)",
    "n"
   ],
   [
    "para o qual",
    "for which",
    "phrase"
   ],
   [
    "a quem",
    "to whom",
    "phrase"
   ],
   [
    "os quais",
    "which (plural)",
    "pron"
   ],
   [
    "uma vez que",
    "once, since",
    "conj"
   ],
   [
    "obrigando",
    "forcing, obliging",
    "v"
   ],
   [
    "a presença",
    "presence",
    "n"
   ],
   [
    "prejudicar",
    "to hamper, to harm",
    "v"
   ],
   [
    "comprometer",
    "to compromise",
    "v"
   ],
   [
    "o dispositivo",
    "device",
    "n"
   ],
   [
    "a borboleta",
    "butterfly",
    "n"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: stacking clauses in one sentence",
   "summary": "O menino, ao ver uma borboleta, começou a correr atrás dela, provocando a ira de sua mãe means The boy, on seeing a butterfly, ran after it, provoking his mother's anger: one sentence, several clauses.",
   "body": [
    "Take the attested sentence apart: the main clause is **O menino … começou a correr atrás dela**; inside it sits a reduced time clause, **ao ver uma borboleta** (ao + infinitive, on seeing); after it a gerund clause gives the result, **provocando a ira de sua mãe**; a relative follows, **que lhe ordenou que ficasse quieto** (with its own subjunctive object clause); and a time clause closes it, **enquanto ela fofocava com a vizinha**. Every piece is a device the course already teaches; the C1 skill is stacking them.",
    "Reduced clauses save a conjunction and a finite verb. With embora a + infinitive (European usage): **Seus olhos brilhavam qual estrelas cintilantes, e seu cabelo, embora a pingar água, ondulava em bonitos cachos.** With a gerund carrying the consequence: **A nossa conversa foi prejudicada pela presença do condutor da carroça alugada, obrigando-nos a conversar sobre assuntos triviais enquanto os nossos nervos estavam tensos com a emoção e a antecipação.**",
    "A relative pronoun after a preposition carries the link back: **Minha vida é como exame, para o qual não estudei.**; **Duvall, que é casado e tem dois filhos adultos, não deixou grande impressão em Miller, a quem a história foi relatada.**; **Na semana passada, o METI divulgou que a Apple o havia informado de mais 34 incidentes de superaquecimento, os quais a empresa classificou como \"não graves\".** (os quais for a plural non-human antecedent, after a comma).",
    "Long sentences still follow SVO and Noun-Relative clause order; commas mark where a clause is inserted. Find the main verb first, then attach the rest: **A segurança dos pedestres está sendo comprometida por pessoas que olham para seus celulares ou outros dispositivos enquanto atravessam a rua.** Build your own by adding one clause at a time: **Eu não gosto de brócolis, e não gosto desde criança, quando minha mãe me obrigava a comê-los.**"
   ],
   "ex": [
    [
     "O menino, ao ver uma borboleta, começou a correr atrás dela, provocando a ira de sua mãe, que lhe ordenou que ficasse quieto enquanto ela fofocava com a vizinha.",
     "The boy, on seeing a butterfly, ran after it, provoking the anger of his mother, who ordered him to stay quiet while she gossiped with the neighbour."
    ],
    [
     "Seus olhos brilhavam qual estrelas cintilantes, e seu cabelo, embora a pingar água, ondulava em bonitos cachos.",
     "His eyes shone like twinkling stars, and his hair, although dripping with water, curled in beautiful ringlets."
    ],
    [
     "Minha vida é como exame, para o qual não estudei.",
     "My life is like an exam for which I did not study."
    ],
    [
     "Duvall, que é casado e tem dois filhos adultos, não deixou grande impressão em Miller, a quem a história foi relatada.",
     "Duvall, who is married with two adult children, did not leave a big impression on Miller, to whom the story was related."
    ],
    [
     "A segurança dos pedestres está sendo comprometida por pessoas que olham para seus celulares ou outros dispositivos enquanto atravessam a rua.",
     "Pedestrian safety is being compromised by people who look at their mobile phones or other devices while crossing the road."
    ],
    [
     "Eu não gosto de brócolis, e não gosto desde criança, quando minha mãe me obrigava a comê-los.",
     "I do not like broccoli, and I haven't since I was a child, when my mother made me eat it."
    ]
   ],
   "drills": [
    [
     "Say in one sentence: My life is like an exam for which I did not study.",
     [
      "Minha vida é como exame, para o qual não estudei."
     ]
    ],
    [
     "Say: Pedestrian safety is being compromised by people who look at their mobile phones or other devices while crossing the road.",
     [
      "A segurança dos pedestres está sendo comprometida por pessoas que olham para seus celulares ou outros dispositivos enquanto atravessam a rua."
     ]
    ],
    [
     "Say: I do not like broccoli, and I haven't since I was a child, when my mother made me eat it.",
     [
      "Eu não gosto de brócolis, e não gosto desde criança, quando minha mãe me obrigava a comê-los."
     ]
    ],
    [
     "Say: She has been matron and acting superintendent ever since the hospital was opened, five years ago.",
     [
      "Ela é matriarca e superintendente interina desde que o hospital foi aberto, há cinco anos."
     ]
    ],
    [
     "Say: In case of persecution, everyone has the right to seek asylum and to enjoy it in any country.",
     [
      "Em caso de perseguição, toda pessoa tem o direito de procurar asilo e de gozar dele em qualquer país."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uma frase muito longa",
   "lines": [
    [
     "A",
     "Leia esta frase: O menino, ao ver uma borboleta, começou a correr atrás dela, provocando a ira de sua mãe, que lhe ordenou que ficasse quieto enquanto ela fofocava com a vizinha.",
     "Read this sentence: The boy, on seeing a butterfly, ran after it, provoking his mother's anger; she ordered him to stay quiet while she gossiped with the neighbour."
    ],
    [
     "B",
     "É uma frase longa. Qual é o verbo principal?",
     "It is a long sentence. What is the main verb?"
    ],
    [
     "A",
     "Começou a correr. O resto são frases menores.",
     "Began to run. The rest are smaller clauses."
    ],
    [
     "B",
     "Ao ver uma borboleta quer dizer quando viu uma borboleta?",
     "Does ao ver uma borboleta mean when he saw a butterfly?"
    ],
    [
     "A",
     "Exatamente. E provocando a ira de sua mãe explica o resultado.",
     "Exactly. And provocando a ira de sua mãe explains the result."
    ],
    [
     "B",
     "Minha vida é como exame, para o qual não estudei.",
     "My life is like an exam for which I did not study."
    ],
    [
     "A",
     "Perfeito. Agora escreva você uma frase assim.",
     "Perfect. Now you write a sentence like that."
    ]
   ],
   "qs": [
    {
     "q": "What does A say the main verb is?",
     "a": [
      "começou a correr",
      "began to run"
     ]
    },
    {
     "q": "What does ao ver mean, according to B?",
     "a": [
      "when he saw",
      "on seeing"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ou seja, em suma: Summarising and paraphrasing",
  "goal": "Restate and condense what was said, marking each move clearly.",
  "can": [
   "Reword with ou seja, isto é, em outras palavras and o que ela quer dizer é que",
   "Condense with em suma, em resumo, resumindo, basicamente, em geral and em termos gerais",
   "Draw the consequence with isso significa que, o que significa que, em última análise and afinal de contas"
  ],
  "words": [
   [
    "isto é",
    "that is",
    "phrase"
   ],
   [
    "em outras palavras",
    "in other words",
    "phrase"
   ],
   [
    "quer dizer",
    "that is to say; means",
    "phrase"
   ],
   [
    "em suma",
    "in short",
    "phrase"
   ],
   [
    "em resumo",
    "in summary",
    "phrase"
   ],
   [
    "resumindo",
    "summing up",
    "phrase"
   ],
   [
    "basicamente",
    "basically",
    "adv"
   ],
   [
    "em geral",
    "in general",
    "phrase"
   ],
   [
    "em termos gerais",
    "generally speaking",
    "phrase"
   ],
   [
    "isso significa que",
    "this means that",
    "phrase"
   ],
   [
    "o que significa que",
    "which means that",
    "phrase"
   ],
   [
    "em última análise",
    "ultimately, in the final analysis",
    "phrase"
   ],
   [
    "afinal de contas",
    "after all",
    "phrase"
   ],
   [
    "essencialmente",
    "essentially",
    "adv"
   ],
   [
    "o equilíbrio",
    "balance",
    "n"
   ]
  ],
  "grammar": {
   "title": "Summarising and paraphrasing: ou seja, em suma, isso significa que",
   "summary": "Em suma, usar seu carro é uma ótima maneira de fazer uma viagem por terra means In short, using your car is a great way to take a road trip: em suma announces the condensed version.",
   "body": [
    "Reword the previous idea with **ou seja** or **isto é**: **A ciência descobriu que o código genético é binário, ou seja, é do mesmo tipo do código utilizado pelos computadores.**; **\"Se isso se tornar comercial, nós devemos tê-lo. Ou seja, em tese não há impedimento à energia nuclear\", informou o senhor Costello.**; or **em outras palavras**: **Os scaffolds podem ser virtuais ou presenciais, em outras palavras, um professor pode ser considerado um scaffold, assim como aquele clipezinho falante do Microsoft Office.** Explain what someone meant with **quer dizer**: **O que ela quer dizer é que você é um idiota.**",
    "Condense with **em suma** or **basicamente**: **Em suma, usar seu carro é uma ótima maneira de fazer uma viagem por terra, mas raramente, por si só, uma maneira de \"acampar\".**; **Basicamente, o Renascimento fez uma mudança significativa na abordagem da aprendizagem e da disseminação do conhecimento.** Generalise with **em geral** and **em termos gerais**: **Em geral, os japoneses são trabalhadores muito diligentes.**",
    "Draw the consequence with **o que significa que**, which attaches to the whole preceding clause: **Minha irmã mais nova tem dois filhos, o que significa que eu tenho dois sobrinhos.**; or start a new sentence with **isso significa que**: **Isso significa que você pode visitar a cidade histórica por dois dias inteiros e retornar ao navio para dormir à noite.** In the negative the verb after que is subjunctive: **Isso não significa que você não deva fazer isso.**",
    "Close an argument with **em última análise** or **afinal de contas**: **Em última análise, a opinião é determinada pelos sentimentos, e não pelo intelecto.**, **Afinal de contas, o líder é responsável pelo sucesso e fracasso de uma equipe.** A good summary keeps the source's claim and drops its detail: the long sentence about pedestrians and their phones becomes **Em suma, os celulares são um perigo para os pedestres.**"
   ],
   "ex": [
    [
     "A ciência descobriu que o código genético é binário, ou seja, é do mesmo tipo do código utilizado pelos computadores.",
     "Science has discovered that the genetic code is binary, that is, of the same type as the code used by computers."
    ],
    [
     "O que ela quer dizer é que você é um idiota.",
     "What she means is that you're an idiot."
    ],
    [
     "Em suma, usar seu carro é uma ótima maneira de fazer uma viagem por terra, mas raramente, por si só, uma maneira de \"acampar\".",
     "In short, using your car is a great way to take a road trip but seldom, in itself, a way to camp."
    ],
    [
     "Em geral, os japoneses são trabalhadores muito diligentes.",
     "Generally, the Japanese are very diligent workers."
    ],
    [
     "Minha irmã mais nova tem dois filhos, o que significa que eu tenho dois sobrinhos.",
     "My younger sister has two sons, which means I have two nephews."
    ],
    [
     "Em última análise, a opinião é determinada pelos sentimentos, e não pelo intelecto.",
     "Opinion is ultimately determined by feelings, and not by the intellect."
    ]
   ],
   "drills": [
    [
     "Say: Generally, the Japanese are very diligent workers.",
     [
      "Em geral, os japoneses são trabalhadores muito diligentes."
     ]
    ],
    [
     "Say: My younger sister has two sons, which means I have two nephews.",
     [
      "Minha irmã mais nova tem dois filhos, o que significa que eu tenho dois sobrinhos."
     ]
    ],
    [
     "Say: After all, the leader is responsible for the success and failure of a team.",
     [
      "Afinal de contas, o líder é responsável pelo sucesso e fracasso de uma equipe."
     ]
    ],
    [
     "Say: It doesn't mean you shouldn't do it.",
     [
      "Isso não significa que você não deva fazer isso.",
      "Isto não significa que você não deva fazer isso."
     ]
    ],
    [
     "Say: What she means is that you're an idiot.",
     [
      "O que ela quer dizer é que você é um idiota.",
      "O que ela quer dizer é que você é um imbecil."
     ]
    ],
    [
     "Say: Opinion is ultimately determined by feelings, and not by the intellect.",
     [
      "Em última análise, a opinião é determinada pelos sentimentos, e não pelo intelecto.",
      "Opinião é ultimamente definida por sentimentos e não pelo intelecto."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "O que você quer dizer?",
   "lines": [
    [
     "A",
     "O que você quer dizer com isso?",
     "What do you mean by that?"
    ],
    [
     "B",
     "Em geral, os japoneses são trabalhadores muito diligentes. Ou seja, trabalham muito.",
     "Generally, the Japanese are very diligent workers. That is, they work a lot."
    ],
    [
     "A",
     "Isso significa que eles trabalham o tempo todo?",
     "Does that mean they work all the time?"
    ],
    [
     "B",
     "Não. Isso não significa que você não deva descansar.",
     "No. It doesn't mean you shouldn't rest."
    ],
    [
     "A",
     "Em outras palavras, trabalham muito, mas também descansam?",
     "In other words, they work a lot but also rest?"
    ],
    [
     "B",
     "Exatamente. Em suma, é uma questão de equilíbrio.",
     "Exactly. In short, it is a question of balance."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about Japanese workers?",
     "a": [
      "they are very diligent",
      "they work a lot"
     ]
    },
    {
     "q": "How does B sum up?",
     "a": [
      "it is a question of balance",
      "balance"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Summarise the article Mudanças em números from the previous unit in 100–130 words for a colleague who has not read it: restate its three main points in your own words, mark each restatement, and end with the overall consequence.",
   "sub": "Uses ou seja or em outras palavras to paraphrase, em suma or resumindo to condense, and isso significa que or em última análise for the consequence; no detail copied beyond the figures.",
   "use": [
    "em suma",
    "isso significa que",
    "em outras palavras"
   ],
   "model": [
    "O artigo apresenta três grandes mudanças. A primeira diz respeito à Indonésia, que recebeu mais turistas e ganhou mais de três milhões de contribuintes em um ano, ou seja, mais gente visita o país e mais gente paga impostos. A segunda está nas estradas, onde há mais do triplo dos veículos de 1950. Em outras palavras, mais carros, mais trânsito e mais acidentes. A terceira é a nossa própria vida: vivemos, em média, trinta e quatro anos mais que os nossos bisavós e encontramos em inglês oitenta por cento da informação digital, mas há cada vez menos estudantes. Em suma, quase tudo aumenta, menos o número de quem estuda. Isso significa que, em última análise, as cidades e as escolas terão de se adaptar.",
    "Each marker signals a move: ou seja and em outras palavras reword, em suma condenses, isso significa que and em última análise draw the consequence. The figures come from the article."
   ]
  }
 }
]);
