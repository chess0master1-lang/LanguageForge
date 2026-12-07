import { advBlock } from './_adv.js';

// Galician B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GL_4 = advBlock('gl', 38, [
 {
  "level": "A1",
  "title": "De que cor é? Colours and sizes",
  "goal": "Describe things, animals and rooms by colour, size and age, with the adjective matching the noun.",
  "can": [
   "I can name colours and make them agree: o sal é branco, carne branca.",
   "I can make colour words plural: gatos negros, paredes verdes, pantalóns azuis.",
   "I can ask De que cor é? and describe a room."
  ],
  "words": [
   [
    "a cor",
    "the colour",
    "n"
   ],
   [
    "vermello",
    "red",
    "adj"
   ],
   [
    "verde",
    "green",
    "adj"
   ],
   [
    "azul",
    "blue",
    "adj"
   ],
   [
    "negro",
    "black",
    "adj"
   ],
   [
    "branco",
    "white",
    "adj"
   ],
   [
    "gris",
    "grey",
    "adj"
   ],
   [
    "grande",
    "big",
    "adj"
   ],
   [
    "pequeno",
    "small",
    "adj"
   ],
   [
    "vello",
    "old",
    "adj"
   ],
   [
    "redondo",
    "round",
    "adj"
   ],
   [
    "o gato",
    "the cat",
    "n"
   ],
   [
    "a mesa",
    "the table",
    "n"
   ],
   [
    "a árbore",
    "the tree",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjectives: colour, size and agreement",
   "summary": "The adjective matches its noun: Temos dous gatos negros means “We have two black cats”.",
   "body": [
    "Many adjectives end in **-o** with a masculine noun and **-a** with a feminine noun. You see both in one sentence: A pementa é **negra** e o sal é **branco**. (The pepper is black and the salt is white.) The word *pementa* is feminine and *sal* is masculine.",
    "With more than one thing, add **-s**: dous gatos **negros** (two black cats), Os paxaros son **vermellos**. (The birds are red.)",
    "**Verde** and **grande** have one form for masculine and feminine: A árbore é **verde**. (The tree is green.) In the plural they also take -s: paredes **verdes** (green walls).",
    "Two plurals to learn by heart: **azul** becomes **azuis** (Os meus pantalóns son azuis.) and **gris** becomes **grises** (Son grises.).",
    "The colour or size word usually comes after the noun, not before it as in English: Teño un gato **grande**. (I have a big cat.) Mercamos unha mesa **redonda**. (We bought a round table.) To ask about a colour, say **De que cor é?**"
   ],
   "ex": [
    [
     "A pementa é negra e o sal é branco.",
     "The pepper is black and the salt is white."
    ],
    [
     "Temos dous gatos negros.",
     "We have two black cats."
    ],
    [
     "Os meus pantalóns son azuis.",
     "My trousers are blue."
    ],
    [
     "O ascensor ten paredes verdes.",
     "The lift has green walls."
    ],
    [
     "Mercamos unha mesa redonda.",
     "We bought a round table."
    ],
    [
     "Teño un gato grande.",
     "I have a big cat."
    ]
   ],
   "drills": [
    [
     "Say in Galician: The tree is green.",
     [
      "A árbore é verde."
     ]
    ],
    [
     "Say in Galician: The birds are red.",
     [
      "Os paxaros son vermellos."
     ]
    ],
    [
     "Say in Galician: We have two black cats.",
     [
      "Temos dous gatos negros."
     ]
    ],
    [
     "Say in Galician: My trousers are blue.",
     [
      "Os meus pantalóns son azuis."
     ]
    ],
    [
     "Say in Galician: These books are very old.",
     [
      "Estes libros son moi vellos."
     ]
    ],
    [
     "Say in Galician: They are grey.",
     [
      "Son grises."
     ]
    ]
   ],
   "mistake": [
    "Os meus pantalóns son azul.",
    "Os meus pantalóns son azuis.",
    "Pantalóns is plural, so the colour is plural too: azul becomes azuis."
   ]
  },
  "dialogue": {
   "title": "Unha mesa nova",
   "lines": [
    [
     "A",
     "Temos unha mesa nova.",
     "We have a new table."
    ],
    [
     "B",
     "De que cor é?",
     "What colour is it?"
    ],
    [
     "A",
     "É branca.",
     "It is white."
    ],
    [
     "B",
     "É grande ou pequena?",
     "Is it big or small?"
    ],
    [
     "A",
     "É pequena e redonda. O cuarto non é grande.",
     "It is small and round. The room is not big."
    ],
    [
     "B",
     "E as cadeiras?",
     "And the chairs?"
    ],
    [
     "A",
     "As cadeiras son verdes. Son vellas, pero moi bonitas.",
     "The chairs are green. They are old, but very pretty."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the table?",
     "a": [
      "white",
      "it is white"
     ]
    },
    {
     "q": "What shape is the table?",
     "a": [
      "round",
      "it is round"
     ]
    },
    {
     "q": "What colour are the chairs?",
     "a": [
      "green",
      "they are green"
     ]
    }
   ]
  },
  "text": {
   "title": "A casa da miña avoa",
   "kind": "Story",
   "paras": [
    [
     "A miña avoa ten un gato. O gato é negro e moi vello. Ten os ollos verdes.",
     "My grandmother has a cat. The cat is black and very old. It has green eyes."
    ],
    [
     "A casa é pequena e branca. Na cociña hai unha mesa redonda e dúas cadeiras azuis.",
     "The house is small and white. In the kitchen there is a round table and two blue chairs."
    ],
    [
     "No xardín hai unha árbore moi grande e moitas flores vermellas. Este lugar é fermoso.",
     "In the garden there is a very big tree and many red flowers. This place is beautiful."
    ]
   ],
   "qs": [
    {
     "q": "What colour are the cat’s eyes?",
     "a": [
      "green"
     ]
    },
    {
     "q": "How many chairs are there in the kitchen?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What colour are the flowers?",
     "a": [
      "red"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your room in five or six short sentences in Galician: its size, the colour of the walls, two things in it and their colour or shape.",
   "sub": "Every adjective matches its noun (o cuarto pequeno, as paredes brancas); at least three colours or sizes.",
   "use": [
    "azul",
    "grande"
   ],
   "model": [
    "O meu cuarto é pequeno. As paredes son brancas. Teño unha mesa redonda e unha cadeira vella. A cadeira é azul. O meu gato é negro e moi grande.",
    "Short, complete sentences in which every adjective agrees: paredes brancas, mesa redonda, gato negro."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Que imos facer? Plans and invitations",
  "goal": "Say what you are going to do and invite someone along with ir + infinitive.",
  "can": [
   "I can talk about plans with vou, vas, vai, imos, ides, van + infinitive.",
   "I can invite a friend with Imos …? and Queres vir?",
   "I can agree a day, a time and a place."
  ],
  "words": [
   [
    "dar un paseo",
    "to go for a walk",
    "phrase"
   ],
   [
    "celebrar",
    "to celebrate",
    "v"
   ],
   [
    "a familia",
    "the family",
    "n"
   ],
   [
    "o centro",
    "the centre",
    "n"
   ],
   [
    "xantar",
    "to have lunch",
    "v"
   ],
   [
    "o teatro",
    "the theatre",
    "n"
   ],
   [
    "o museo",
    "the museum",
    "n"
   ],
   [
    "descansar",
    "to rest",
    "v"
   ],
   [
    "vémonos",
    "see you, we’ll see each other",
    "v"
   ],
   [
    "o domingo",
    "Sunday",
    "n"
   ],
   [
    "o sábado",
    "Saturday",
    "n"
   ],
   [
    "a fin de semana",
    "the weekend",
    "n"
   ],
   [
    "o aniversario",
    "the birthday",
    "n"
   ],
   [
    "comezar",
    "to start",
    "v"
   ]
  ],
  "grammar": {
   "title": "Near future: ir + infinitive",
   "summary": "Put a form of ir straight before the infinitive: Vou ler isto de novo means “I’m going to read this again”.",
   "body": [
    "To say what is going to happen, use **vou, vas, vai, imos, ides, van** and then the infinitive, with nothing in between: **Vou ler** isto de novo. (I’m going to read this again.) **Vai comezar** mañá. (He is going to start tomorrow.)",
    "If you know Spanish, note the difference: there is no **a** between the two verbs. The **a** belongs before a place, joined to the article: Agora case nunca vou **ao** cine. (Now I seldom go to the cinema.)",
    "**Imos** + infinitive also works as an invitation when you ask it as a question: **Imos ver** o partido? (Shall we go and see the match?)",
    "The same pattern gives predictions from what you can see: Caen unhas pingas, parece que **vai chover**. (A few drops are falling, it looks like it’s going to rain.)"
   ],
   "ex": [
    [
     "Vou ler isto de novo.",
     "I’m going to read this again."
    ],
    [
     "Imos dar un paseo pola cidade.",
     "We’re going for a stroll around town."
    ],
    [
     "Imos celebrar o Aninovo coa familia.",
     "We’re going to celebrate the New Year with the family."
    ],
    [
     "Vai comezar mañá.",
     "He is going to start tomorrow."
    ],
    [
     "Caen unhas pingas, parece que vai chover.",
     "A few drops are falling, it looks like it’s going to rain."
    ],
    [
     "Imos ver o partido?",
     "Shall we go and see the match?"
    ]
   ],
   "drills": [
    [
     "Say in Galician: Who is going to clean this?",
     [
      "Quen vai limpar isto?"
     ]
    ],
    [
     "Say in Galician: He is going to start tomorrow.",
     [
      "Vai comezar mañá.",
      "El vai comezar mañá."
     ]
    ],
    [
     "Say in Galician: I’m going to read this again.",
     [
      "Vou ler isto de novo."
     ]
    ],
    [
     "Invite a friend in Galician with imos: Shall we go and see the match?",
     [
      "Imos ver o partido?"
     ]
    ],
    [
     "Say in Galician: We’re going for a stroll around town. (use imos, paseo, cidade)",
     [
      "Imos dar un paseo pola cidade."
     ]
    ],
    [
     "Say to a friend in Galician: I know you’re going to say no.",
     [
      "Sei que vas dicir que non.",
      "Sei que vas dicir non."
     ]
    ]
   ],
   "mistake": [
    "Vou a ler isto de novo.",
    "Vou ler isto de novo.",
    "In Galician nothing stands between ir and the infinitive; the a is a carry-over from Spanish."
   ]
  },
  "dialogue": {
   "title": "Unha fin de semana en compaña",
   "lines": [
    [
     "A",
     "Que vas facer esta fin de semana?",
     "What are you going to do this weekend?"
    ],
    [
     "B",
     "O sábado vou descansar. E ti?",
     "On Saturday I’m going to rest. And you?"
    ],
    [
     "A",
     "Eu vou ver unha obra no teatro coa miña irmá.",
     "I’m going to see a play at the theatre with my sister."
    ],
    [
     "B",
     "E o domingo?",
     "And on Sunday?"
    ],
    [
     "A",
     "O domingo imos dar un paseo pola cidade. Queres vir?",
     "On Sunday we’re going for a stroll around town. Do you want to come?"
    ],
    [
     "B",
     "Si, claro! A que hora?",
     "Yes, of course! What time?"
    ],
    [
     "A",
     "Ás once, diante do museo.",
     "At eleven, in front of the museum."
    ],
    [
     "B",
     "Moi ben. Vémonos o domingo!",
     "Very good. See you on Sunday!"
    ]
   ],
   "qs": [
    {
     "q": "What is B going to do on Saturday?",
     "a": [
      "rest",
      "he is going to rest",
      "she is going to rest"
     ]
    },
    {
     "q": "Who is A going to the theatre with?",
     "a": [
      "her sister",
      "his sister",
      "with his sister",
      "with her sister"
     ]
    },
    {
     "q": "Where do they meet on Sunday?",
     "a": [
      "in front of the museum",
      "the museum",
      "at the museum"
     ]
    }
   ]
  },
  "text": {
   "title": "Un domingo coa familia",
   "kind": "Letter",
   "paras": [
    [
     "Ola, Antonio: O domingo imos celebrar o aniversario da miña avoa. Vai vir toda a familia.",
     "Hello, Antonio: On Sunday we’re going to celebrate my grandmother’s birthday. The whole family is going to come."
    ],
    [
     "Pola mañá vou axudar a miña nai na cociña. Despois imos xantar todos xuntos e pola tarde imos dar un paseo.",
     "In the morning I’m going to help my mother in the kitchen. Then we’re all going to have lunch together, and in the afternoon we’re going for a walk."
    ],
    [
     "Queres vir ti tamén? Podes chegar ás doce. Ata o domingo! Helena",
     "Do you want to come too? You can arrive at twelve. See you on Sunday! Helena"
    ]
   ],
   "qs": [
    {
     "q": "Whose birthday is it?",
     "a": [
      "her grandmother’s",
      "Helena’s grandmother’s",
      "the grandmother’s",
      "grandmother"
     ]
    },
    {
     "q": "What is Helena going to do in the morning?",
     "a": [
      "help her mother",
      "help her mother in the kitchen"
     ]
    },
    {
     "q": "What time can Antonio arrive?",
     "a": [
      "twelve",
      "at twelve",
      "12"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend in Galician inviting them to your birthday: say which day it is, name three things you are going to do, and ask them to come (6 to 8 sentences).",
   "sub": "At least four forms of ir + infinitive with no “a” in between; a day and a time; an invitation such as Queres vir?",
   "use": [
    "celebrar",
    "xantar",
    "dar un paseo"
   ],
   "model": [
    "Ola, María: O sábado vou celebrar o meu aniversario. Primeiro imos xantar na miña casa coa familia. Pola tarde imos dar un paseo polo centro e despois imos ver unha película. A cea vai ser ás nove. O meu irmán vai facer unha torta de chocolate. Queres vir? Podes traer a túa irmá tamén. Ata o sábado!",
    "Orders the plans with primeiro, pola tarde and despois, and uses ir + infinitive throughout."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Que estás a facer? What is going on now",
  "goal": "Say what is happening right now, and what was happening at a past moment.",
  "can": [
   "I can say what someone is doing with estar a + infinitive: Estou a cociñar.",
   "I can recognise and use estar + -ndo: Estou agardando o tren.",
   "I can say what was going on with estaba and estabamos."
  ],
  "words": [
   [
    "chorar",
    "to cry",
    "v"
   ],
   [
    "mirar",
    "to look, to watch",
    "v"
   ],
   [
    "chamar",
    "to call",
    "v"
   ],
   [
    "conducir",
    "to drive",
    "v"
   ],
   [
    "xogar",
    "to play",
    "v"
   ],
   [
    "escribir",
    "to write",
    "v"
   ],
   [
    "cantar",
    "to sing",
    "v"
   ],
   [
    "cociñar",
    "to cook",
    "v"
   ],
   [
    "o tren",
    "the train",
    "n"
   ],
   [
    "a novela",
    "the novel",
    "n"
   ],
   [
    "o parque",
    "the park",
    "n"
   ],
   [
    "a televisión",
    "the television",
    "n"
   ],
   [
    "fóra",
    "outside",
    "adv"
   ],
   [
    "alguén",
    "someone",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Actions in progress: estar a + infinitive",
   "summary": "Use estar a + infinitive for what is going on now: Por que estás a chorar? means “Why are you crying?”.",
   "body": [
    "For an action in progress, put **a** and the infinitive after a form of estar: Por que **estás a chorar**? (Why are you crying?) El **está a escribir** unha novela nova. (He’s writing a new novel.)",
    "You will also meet estar with a form in **-ndo**: **Estou agardando** o tren. (I’m waiting for the train.) The two patterns can say the same thing: the corpus has both **Estabamos a cociñar** tempura naquel momento and **Estabamos cociñando** tempura naquel momento for “We were cooking tempura at that time”.",
    "For the past, change only estar: **estaba, estabas, estaba, estabamos**. A nena **estaba lendo** un conto de fadas sobre un gato que fala. (The little girl was reading a fairy tale about a talking cat.)",
    "Look at the pronoun in Alguén **te** está a chamar. (Someone is calling you.) After **alguén** the pronoun stands before estar."
   ],
   "ex": [
    [
     "Por que estás a chorar?",
     "Why are you crying?"
    ],
    [
     "El está a escribir unha novela nova.",
     "He’s writing a new novel."
    ],
    [
     "Estabamos a cociñar tempura naquel momento.",
     "We were cooking tempura at that time."
    ],
    [
     "Estou agardando o tren.",
     "I’m waiting for the train."
    ],
    [
     "A nena estaba lendo un conto de fadas sobre un gato que fala.",
     "The little girl was reading a fairy tale about a talking cat."
    ],
    [
     "Alguén te está a chamar.",
     "Someone is calling you."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Galician: Why are you crying?",
     [
      "Por que estás a chorar?",
      "Por que estás chorando?"
     ]
    ],
    [
     "Say in Galician: She is driving her car. (begin with Ela)",
     [
      "Ela está a conducir o seu coche.",
      "Ela está conducindo o seu coche."
     ]
    ],
    [
     "Say in Galician: He is writing a new novel. (begin with El)",
     [
      "El está a escribir unha novela nova.",
      "El está escribindo unha novela nova."
     ]
    ],
    [
     "Say in Galician: I’m waiting for the train. (use agardar)",
     [
      "Estou agardando o tren.",
      "Estou a agardar o tren.",
      "Estou agardando polo tren.",
      "Estou a agardar polo tren."
     ]
    ],
    [
     "Say in Galician: It’s raining outside.",
     [
      "Está chovendo fóra.",
      "Está a chover fóra."
     ]
    ],
    [
     "Tell a friend in Galician: Someone is calling you.",
     [
      "Alguén te está a chamar.",
      "Alguén te está chamando."
     ]
    ]
   ],
   "mistake": [
    "Estou facer a cea.",
    "Estou a facer a cea.",
    "Estar needs either a before the infinitive or the form in -ndo."
   ]
  },
  "dialogue": {
   "title": "Unha chamada desde a estación",
   "lines": [
    [
     "A",
     "Ola, Tomé! Que estás a facer?",
     "Hello, Tomé! What are you doing?"
    ],
    [
     "B",
     "Estou a cociñar. E ti?",
     "I’m cooking. And you?"
    ],
    [
     "A",
     "Estou agardando o tren. Está chovendo moito.",
     "I’m waiting for the train. It’s raining a lot."
    ],
    [
     "B",
     "Aquí tamén. Os nenos están a ver a televisión.",
     "Here too. The children are watching television."
    ],
    [
     "A",
     "E María?",
     "And María?"
    ],
    [
     "B",
     "María está a escribir unha novela nova.",
     "María is writing a new novel."
    ],
    [
     "A",
     "Outra? Moi ben! Volvo nunha hora.",
     "Another one? Very good! I’ll be back in an hour."
    ],
    [
     "B",
     "Perfecto. Ata logo!",
     "Perfect. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "What is Tomé doing?",
     "a": [
      "cooking",
      "he is cooking"
     ]
    },
    {
     "q": "What are the children doing?",
     "a": [
      "watching television",
      "watching tv"
     ]
    },
    {
     "q": "When will A be back?",
     "a": [
      "in an hour",
      "in one hour"
     ]
    }
   ]
  },
  "text": {
   "title": "Unha tarde no parque",
   "kind": "Story",
   "paras": [
    [
     "Son as cinco da tarde e estou no parque. Fai sol e hai moita xente.",
     "It is five in the afternoon and I’m in the park. It’s sunny and there are a lot of people."
    ],
    [
     "Unha nena está a xogar cun can. Un home está a ler o xornal e unha muller está a falar por teléfono.",
     "A girl is playing with a dog. A man is reading the newspaper and a woman is talking on the phone."
    ],
    [
     "Os paxaros están a cantar nas árbores. Eu estou a mirar todo isto e a escribir no meu diario.",
     "The birds are singing in the trees. I’m watching all this and writing in my diary."
    ]
   ],
   "qs": [
    {
     "q": "What time is it?",
     "a": [
      "five",
      "five in the afternoon",
      "five o’clock"
     ]
    },
    {
     "q": "What is the man doing?",
     "a": [
      "reading the newspaper",
      "reading the paper",
      "reading"
     ]
    },
    {
     "q": "Where is the writer writing?",
     "a": [
      "in a diary",
      "in his diary",
      "in her diary",
      "in the diary"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Xa, aínda non, algunha vez: experiences and results",
  "goal": "Talk about what you have already done, have not done yet, have ever done and have just done.",
  "can": [
   "I can ask about experience with the preterite: Estiveches algunha vez en París?",
   "I can say what is done and not yet done with xa and aínda non.",
   "I can say what has just happened with acabar de + infinitive."
  ],
  "words": [
   [
    "algunha vez",
    "ever",
    "phrase"
   ],
   [
    "aínda non",
    "not yet",
    "phrase"
   ],
   [
    "acabar de",
    "to have just (done something)",
    "phrase"
   ],
   [
    "rematar",
    "to finish",
    "v"
   ],
   [
    "recuperarse",
    "to recover",
    "v"
   ],
   [
    "o arrefriado",
    "the cold (illness)",
    "n"
   ],
   [
    "ceaches",
    "you had dinner",
    "v"
   ],
   [
    "o xornal",
    "the newspaper",
    "n"
   ],
   [
    "a excursión",
    "the trip, the outing",
    "n"
   ],
   [
    "dúas veces",
    "twice",
    "phrase"
   ],
   [
    "a resposta",
    "the answer",
    "n"
   ],
   [
    "o aeroporto",
    "the airport",
    "n"
   ],
   [
    "ultimamente",
    "lately",
    "adv"
   ],
   [
    "responder",
    "to answer",
    "v"
   ]
  ],
  "grammar": {
   "title": "Have you ever? Xa, aínda non, acabar de",
   "summary": "Galician uses the simple past where English says “have done”: Estiveches algunha vez en París? means “Have you ever been to Paris?”.",
   "body": [
    "English “have you been”, “have you finished” is the ordinary preterite in Galician: **Estiveches** algunha vez en París? (Have you ever been to Paris?) El **foi** ao Reino Unido dúas veces. (He has been to the United Kingdom twice.) There is no helping verb.",
    "**Xa** (already, yet) marks the result. It can come before or after the verb: **Xa** comecei. (I’ve already started.) Remataches **xa** o traballo? (Have you finished the work yet?)",
    "**Aínda non** (not yet) goes before the verb: Esa pregunta **aínda non** tivo resposta. (That question has gone unanswered so far.) **Nunca** does too: **Nunca** coñeceu o amor. (He has never known love.)",
    "For something that happened a moment ago, use **acabar de** in the present + infinitive: **Acabo de volver** a casa e agora quero descansar un pouco. (I just got home and now I want to rest a little.)",
    "You may hear **ter** + participle, but look at what it says: Eu **teño bebido** moita auga ultimamente. (I have been drinking a lot of water lately.) Here it is about something done again and again over a period, not about one finished event."
   ],
   "ex": [
    [
     "Estiveches algunha vez en París?",
     "Have you ever been to Paris?"
    ],
    [
     "Remataches xa o traballo?",
     "Have you finished the work yet?"
    ],
    [
     "Esa pregunta aínda non tivo resposta.",
     "That question has gone unanswered so far."
    ],
    [
     "Acabo de volver a casa e agora quero descansar un pouco.",
     "I just got home and now I want to rest a little."
    ],
    [
     "El foi ao Reino Unido dúas veces.",
     "He has been to the United Kingdom twice."
    ],
    [
     "Eu teño bebido moita auga ultimamente.",
     "I have been drinking a lot of water lately."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Galician: Have you read today’s paper yet? (use xa)",
     [
      "Liches xa o xornal de hoxe?",
      "Xa liches o xornal de hoxe?"
     ]
    ],
    [
     "Say in Galician: I’ve already started. (use comezar)",
     [
      "Xa comecei.",
      "Comecei xa."
     ]
    ],
    [
     "Ask a friend in Galician: Have you ever been to Paris?",
     [
      "Estiveches algunha vez en París?"
     ]
    ],
    [
     "Ask a friend in Galician: Have you not had dinner yet?",
     [
      "Aínda non ceaches?"
     ]
    ],
    [
     "Say in Galician: He has never known love. (begin with Nunca)",
     [
      "Nunca coñeceu o amor."
     ]
    ],
    [
     "Complete with two words (I have just): … estar no aeroporto para despedirme del.",
     [
      "Acabo de"
     ]
    ]
   ],
   "mistake": [
    "Hei comezado xa.",
    "Xa comecei.",
    "“I have started” is the simple past comecei; Galician does not build this tense with a helping verb."
   ]
  },
  "dialogue": {
   "title": "Outra vez no traballo",
   "lines": [
    [
     "A",
     "Ola, Helena! Xa te recuperaches do teu arrefriado?",
     "Hello, Helena! Have you got over your cold yet?"
    ],
    [
     "B",
     "Si, grazas. Acabo de volver ao traballo.",
     "Yes, thanks. I’ve just come back to work."
    ],
    [
     "A",
     "E remataches xa aquela carta?",
     "And have you finished that letter yet?"
    ],
    [
     "B",
     "Aínda non. Comecei onte, pero é moi longa.",
     "Not yet. I started yesterday, but it’s very long."
    ],
    [
     "A",
     "Outra pregunta: estiveches algunha vez en París?",
     "Another question: have you ever been to Paris?"
    ],
    [
     "B",
     "Si, estiven alí dúas veces. Por que?",
     "Yes, I’ve been there twice. Why?"
    ],
    [
     "A",
     "Porque vou en abril e nunca saín do país.",
     "Because I’m going in April and I’ve never left the country."
    ],
    [
     "B",
     "Gustarache moito!",
     "You’ll like it a lot!"
    ]
   ],
   "qs": [
    {
     "q": "What was wrong with Helena?",
     "a": [
      "she had a cold",
      "a cold"
     ]
    },
    {
     "q": "Has she finished the letter?",
     "a": [
      "no",
      "not yet",
      "no, not yet"
     ]
    },
    {
     "q": "How many times has Helena been to Paris?",
     "a": [
      "twice",
      "two",
      "two times"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are back from a trip. Write a message in Galician to a friend (80–100 words): say that you have just got home, what you have already done, what you have not done yet, and ask whether they have ever been to a place you know.",
   "sub": "Preterite throughout (no helping verb), with xa, aínda non, acabar de and algunha vez each used at least once.",
   "use": [
    "algunha vez",
    "aínda non",
    "dúas veces"
   ],
   "model": [
    "Ola, Xoán: Acabo de volver a casa despois da viaxe e estou moi cansa. Xa falei coa miña tía e xa lavei a roupa, pero aínda non vin as fotos. Tampouco respondín á túa carta, porque non tiven tempo. Estiveches algunha vez en París? Eu estiven alí dúas veces e quero volver contigo. É unha cidade moi bonita, pero hai moita xente en todas partes. Merquei un libro para ti. Vémonos o sábado na miña casa e falamos de todo!",
    "Uses the simple past for every result and experience, and keeps the friendly ti form from start to finish."
   ]
  }
 },
 {
  "level": "B2",
  "title": "O tren xa marchara: what had happened before",
  "goal": "Tell a story that looks back from one past moment to an earlier one, using the one-word pluperfect.",
  "can": [
   "I can say what had already happened: Dixo que xa estivera en Hawai antes.",
   "I can form the pluperfect from the preterite: perderon, perdera.",
   "I can keep two past layers apart in a story."
  ],
  "words": [
   [
    "o accidente",
    "the accident",
    "n"
   ],
   [
    "compadecer",
    "to feel sorry for",
    "v"
   ],
   [
    "supoñer",
    "to suppose, to assume",
    "v"
   ],
   [
    "contestar",
    "to answer",
    "v"
   ],
   [
    "o paciente",
    "the patient",
    "n"
   ],
   [
    "a ameaza",
    "the threat",
    "n"
   ],
   [
    "desviado",
    "diverted",
    "adj"
   ],
   [
    "aterrar",
    "to land",
    "v"
   ],
   [
    "o efecto",
    "the effect",
    "n"
   ],
   [
    "o informe",
    "the report",
    "n"
   ],
   [
    "a chave",
    "the key",
    "n"
   ],
   [
    "o voo",
    "the flight",
    "n"
   ],
   [
    "o veciño",
    "the neighbour",
    "n"
   ],
   [
    "por sorte",
    "luckily",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The one-word pluperfect: estivera, perdera, gañara",
   "summary": "One verb form says “had done”: Dixo que xa estivera en Hawai antes means “He said he had been to Hawaii before”.",
   "body": [
    "When you are already in the past and need to step further back, English says “had been”. Galician uses a single form ending in **-ra**: Dixo que xa **estivera** en Hawai antes. (He said he had been to Hawaii before.) First he was in Hawaii, later he said so.",
    "To build it, take the **-ron** form of the preterite and replace -ron with **-ra, -ras, -ra, -ramos, -rades, -ran**. Estiveron gives **estivera**, perderon gives **perdera**, contestaron gives **contestara**. Irregular preterites need no extra learning: foron gives **fora**.",
    "The form often sits in a relative clause that explains the background: Non puiden máis que compadecer a rapaza que **perdera** os seus pais no accidente. (I couldn’t but sympathise with the girl who had lost her parents in the accident.)",
    "Reports can line up several of these forms: … o avión **recibira** unha ameaza de bomba e **fora desviado** de regreso a Afganistán (the plane had received a bomb threat and had been diverted back to Afghanistan).",
    "The same form can appear after **se** for a past that did not happen: Se lle **dixera** ao médico a verdade, o diagnóstico sería máis preciso. (If I’d told the doctor the truth, the diagnosis would have been more accurate.) Context tells the two uses apart."
   ],
   "ex": [
    [
     "Dixo que xa estivera en Hawai antes.",
     "He said he had been to Hawaii before."
    ],
    [
     "Supuxeron que eu non contestara.",
     "They assumed I hadn’t answered."
    ],
    [
     "Todo o café que tomara non tivo ningún efecto.",
     "All the coffee she had drunk had no effect."
    ],
    [
     "Non puiden máis que compadecer a rapaza que perdera os seus pais no accidente.",
     "I couldn’t but sympathise with the girl who had lost her parents in the accident."
    ],
    [
     "O paciente estivera en Nixeria, onde se declararon algúns casos do virus do ébola.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "Informes posteriores apuntaron que o avión recibira unha ameaza de bomba e fora desviado de regreso a Afganistán para aterrar en Kandahar.",
     "Later reports stated that the plane had received a bomb threat and had been diverted back to Afghanistan to land in Kandahar."
    ]
   ],
   "drills": [
    [
     "Say in Galician: He said he had been to Hawaii before. (use xa and antes)",
     [
      "Dixo que xa estivera en Hawai antes."
     ]
    ],
    [
     "Say in Galician: They assumed I hadn’t answered. (use supoñer, contestar)",
     [
      "Supuxeron que eu non contestara.",
      "Supuxeron que non contestara."
     ]
    ],
    [
     "Say in Galician: All the coffee she had drunk had no effect. (use tomar)",
     [
      "Todo o café que tomara non tivo ningún efecto."
     ]
    ],
    [
     "Give the pluperfect of perder for “she” (she had lost).",
     [
      "perdera",
      "ela perdera"
     ]
    ],
    [
     "Complete with estar (had been): O paciente … en Nixeria.",
     [
      "estivera"
     ]
    ],
    [
     "Complete with recibir (had received): Informes posteriores apuntaron que o avión … unha ameaza de bomba.",
     [
      "recibira"
     ]
    ]
   ],
   "mistake": [
    "Cando cheguei á estación, o tren xa había marchado.",
    "Cando cheguei á estación, o tren xa marchara.",
    "The pluperfect is one word in Galician: había + participle is a carry-over from Spanish."
   ]
  },
  "dialogue": {
   "title": "A porta pechada",
   "lines": [
    [
     "A",
     "Por que chegaches tan tarde onte?",
     "Why did you arrive so late yesterday?"
    ],
    [
     "B",
     "Cando cheguei á estación, o tren xa marchara.",
     "When I got to the station, the train had already left."
    ],
    [
     "A",
     "E por que non me chamaches?",
     "And why didn’t you call me?"
    ],
    [
     "B",
     "Porque deixara o móbil na casa. E ademais perdera a chave!",
     "Because I had left my phone at home. And I had lost my key too!"
    ],
    [
     "A",
     "E non che abriu ningún veciño?",
     "And did no neighbour open the door for you?"
    ],
    [
     "B",
     "Non. Supuxeron que eu xa entrara e foron durmir.",
     "No. They assumed I had already gone in and went to bed."
    ],
    [
     "A",
     "E como entraches?",
     "And how did you get in?"
    ],
    [
     "B",
     "Ao final chegou meu pai. Por sorte, el non perdera a súa chave.",
     "In the end my father arrived. Luckily, he hadn’t lost his key."
    ]
   ],
   "qs": [
    {
     "q": "Why did B miss the train?",
     "a": [
      "it had already left",
      "the train had already left"
     ]
    },
    {
     "q": "Why could B not call?",
     "a": [
      "he had left his phone at home",
      "she had left her phone at home",
      "the phone was at home"
     ]
    },
    {
     "q": "What did the neighbours assume?",
     "a": [
      "that B had already gone in",
      "that he had already gone in",
      "B was already inside"
     ]
    }
   ]
  },
  "text": {
   "title": "O voo que Helena perdeu",
   "kind": "Story",
   "paras": [
    [
     "Helena chegou ao aeroporto ás sete da mañá. Durmira só tres horas, e todo o café que tomara non tivo ningún efecto.",
     "Helena got to the airport at seven in the morning. She had slept only three hours, and all the coffee she had drunk had no effect."
    ],
    [
     "Cando chegou á porta, o avión xa saíra. Ninguén lle dixera que a compañía cambiara a hora do voo.",
     "When she got to the gate, the plane had already gone. Nobody had told her that the company had changed the time of the flight."
    ],
    [
     "Por sorte, un home que tamén perdera o avión convidouna a xantar. Anos despois, os dous aínda lembraban aquel día: nunca chegaran tarde con tanta sorte.",
     "Luckily, a man who had also missed the plane invited her to lunch. Years later the two of them still remembered that day: never had they been late with such good luck."
    ]
   ],
   "qs": [
    {
     "q": "How long had Helena slept?",
     "a": [
      "three hours",
      "only three hours"
     ]
    },
    {
     "q": "What had the company changed?",
     "a": [
      "the time of the flight",
      "the flight time",
      "the time"
     ]
    },
    {
     "q": "What did the man have in common with Helena?",
     "a": [
      "he had also missed the plane",
      "he missed the plane too",
      "both had missed the plane"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Pediulle que o lese: reported requests, advice and wishes",
  "goal": "Report what someone asked, advised or begged another person to do, and say how you wish things were.",
  "can": [
   "I can report a request: Mary pediulle a Tom que o lese.",
   "I can report advice: O doutor recomendoulle que se hospitalizase.",
   "I can express a wish with Ogallá and Gustaríame que."
  ],
  "words": [
   [
    "pedir",
    "to ask for, to request",
    "v"
   ],
   [
    "recomendoulle",
    "he or she advised him or her",
    "v"
   ],
   [
    "rogar",
    "to beg",
    "v"
   ],
   [
    "insistir",
    "to insist",
    "v"
   ],
   [
    "a saúde",
    "the health",
    "n"
   ],
   [
    "os manifestantes",
    "the protesters",
    "n"
   ],
   [
    "a acumulación",
    "the build-up",
    "n"
   ],
   [
    "a beirarrúa",
    "the pavement",
    "n"
   ],
   [
    "o equilibrio",
    "the balance",
    "n"
   ],
   [
    "defender",
    "to defend",
    "v"
   ],
   [
    "agradable",
    "nice, pleasant",
    "adj"
   ],
   [
    "ogallá",
    "if only, I wish",
    "particle"
   ],
   [
    "protestar",
    "to protest",
    "v"
   ],
   [
    "o dereito",
    "the right",
    "n"
   ]
  ],
  "grammar": {
   "title": "Pediu que + imperfect subjunctive",
   "summary": "After a past request the second verb goes into the -se form: Rogoume que o defendese means “He begged me to defend him”.",
   "body": [
    "English reports a request with “asked him to read”. Galician uses **que** and a new verb form: Mary pediulle a Tom que o **lese**. (Mary asked Tom to read it.) The form in **-se** is the imperfect subjunctive, used here because the request was made in the past.",
    "Build it from the **-ron** form of the preterite: leron gives **lese**, defenderon gives **defendese**, estiveron gives **estivese**, foron gives **fose**. For “they” add -n: afastaron gives **afastasen**.",
    "The person who receives the request is marked with **lle** or **lles** on the first verb: O doutor recomendou**lle** que se hospitalizase. (The doctor advised her to go into hospital.) … a policía pediu**lles** aos manifestantes que se afastasen cara á beirarrúa (the police asked the protesters to move back on to the pavement).",
    "The same form expresses wishes about how things are not: **Ogallá estiveses** preto de min. (I wish you were close to me.) **Gustaríame que** a xente **fose** máis agradable entre si. (I wish people were nicer to each other.)",
    "In the corpus you will also find a -ra form here: O doutor recomendoume que **fixera** máis exercicio. (The doctor advised me to exercise more.) In this unit write -se, and keep -ra for “had done”."
   ],
   "ex": [
    [
     "Mary pediulle a Tom que o lese.",
     "Mary asked Tom to read it."
    ],
    [
     "O doutor recomendoulle que se hospitalizase.",
     "The doctor advised her to go into hospital."
    ],
    [
     "Rogoume que o defendese.",
     "He begged me to defend him."
    ],
    [
     "Ás 11:20 h, a policía pediulles aos manifestantes que se afastasen cara á beirarrúa, indicando que era necesario atopar un equilibrio entre o dereito a protestar e a acumulación de tráfico.",
     "At 11:20, the police asked the protesters to move back on to the pavement, stating that a balance was needed between the right to protest and the traffic building up."
    ],
    [
     "Ogallá estiveses preto de min.",
     "I wish you were close to me."
    ],
    [
     "Gustaríame que a xente fose máis agradable entre si.",
     "I wish people were nicer to each other."
    ]
   ],
   "drills": [
    [
     "Say in Galician: He begged me to defend him. (use rogar)",
     [
      "Rogoume que o defendese."
     ]
    ],
    [
     "Say in Galician: The doctor advised her to go into hospital. (use doutor, recomendar, hospitalizar)",
     [
      "O doutor recomendoulle que se hospitalizase."
     ]
    ],
    [
     "Say in Galician: Mary asked Tom to read it.",
     [
      "Mary pediulle a Tom que o lese."
     ]
    ],
    [
     "Say to a friend in Galician: I wish you were close to me. (begin with Ogallá)",
     [
      "Ogallá estiveses preto de min."
     ]
    ],
    [
     "Complete with ser: Gustaríame que a xente … máis agradable entre si.",
     [
      "fose"
     ]
    ],
    [
     "Complete with afastarse (two words): A policía pediulles aos manifestantes que …",
     [
      "se afastasen"
     ]
    ]
   ],
   "mistake": [
    "Mary pediulle a Tom que o le.",
    "Mary pediulle a Tom que o lese.",
    "After pediu que the second verb reports a request, not a fact, so it takes the -se form."
   ]
  },
  "dialogue": {
   "title": "Que che dixo a médica?",
   "lines": [
    [
     "A",
     "Que che dixo a médica?",
     "What did the doctor say to you?"
    ],
    [
     "B",
     "Recomendoume que descansase máis.",
     "She advised me to rest more."
    ],
    [
     "A",
     "E o teu xefe?",
     "And your boss?"
    ],
    [
     "B",
     "Pediume que volvese ao traballo o luns.",
     "He asked me to come back to work on Monday."
    ],
    [
     "A",
     "O luns? E ti que lle dixeches?",
     "On Monday? And what did you say to him?"
    ],
    [
     "B",
     "Que a médica insistira en que quedase na casa.",
     "That the doctor had insisted that I stay at home."
    ],
    [
     "A",
     "Fixeches ben. Gustaríame que pensases máis na túa saúde.",
     "You did the right thing. I wish you would think more about your health."
    ],
    [
     "B",
     "Ogallá fose tan fácil!",
     "If only it were so easy!"
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise?",
     "a": [
      "to rest more",
      "rest more",
      "more rest"
     ]
    },
    {
     "q": "What did the boss ask?",
     "a": [
      "to come back on Monday",
      "to return to work on Monday",
      "to go back to work on Monday"
     ]
    },
    {
     "q": "What does A wish?",
     "a": [
      "that B thought more about health",
      "that B would think more about his health",
      "that B would think more about her health"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Por culpa do tráfico: cause and effect",
  "goal": "Explain why something happened and what it led to, choosing a link that shows blame, thanks or neutral cause.",
  "can": [
   "I can choose between por culpa de, grazas a and debido a.",
   "I can state a result with polo que and como resultado de.",
   "I can use provocar to say that one thing caused another."
  ],
  "words": [
   [
    "por culpa de",
    "because of (blame)",
    "phrase"
   ],
   [
    "grazas a",
    "thanks to",
    "phrase"
   ],
   [
    "debido a",
    "due to",
    "phrase"
   ],
   [
    "como resultado de",
    "as a result of",
    "phrase"
   ],
   [
    "polo que",
    "so, which is why",
    "conj"
   ],
   [
    "provocar",
    "to cause",
    "v"
   ],
   [
    "polución",
    "pollution",
    "n"
   ],
   [
    "o lago",
    "the lake",
    "n"
   ],
   [
    "o tráfico",
    "the traffic",
    "n"
   ],
   [
    "triunfar",
    "to succeed",
    "v"
   ],
   [
    "o cultivo",
    "the crop",
    "n"
   ],
   [
    "desastroso",
    "disastrous",
    "adj"
   ],
   [
    "toxina",
    "toxin",
    "n"
   ],
   [
    "o peixe",
    "the fish",
    "n"
   ],
   [
    "concentración",
    "concentration",
    "n"
   ]
  ],
  "grammar": {
   "title": "Por culpa de, grazas a, debido a, polo que",
   "summary": "The link shows your attitude: Cheguei tarde por culpa do tráfico means “I was late because of the traffic”, and it blames the traffic.",
   "body": [
    "English “because of” is neutral; Galician lets you take sides. **Por culpa de** blames: Cheguei tarde **por culpa do** tráfico. (I was late because of the traffic.) **Grazas a** gives credit: Fun capaz de triunfar **grazas ao** teu consello. (I was able to succeed because of your advice.)",
    "For neutral, more formal prose use **debido a**, **a causa de** or **como resultado de**: Os peixes adoitan morrer **a causa da** alta concentración da toxina na auga. (Fish often die because of the high concentration of the toxin in the water.) **Como resultado da** polución, o lago está sen ningunha forma de vida. (As a result of pollution, the lake is without any form of life.)",
    "In these examples a noun follows, and the last word of the link joins the article: de + o = **do**, a + o = **ao**, a + os = **aos**: **debido aos** danos na suspensión (because of the damage to the suspension).",
    "To move from the cause to the result inside one sentence, use **polo que** + a full clause: As galiñas evolucionaron a partir doutras aves que poñen ovos, **polo que** o ovo foi o primeiro. (Chickens evolved from other birds that lay eggs, so the egg came first.)",
    "The verb **provocar** makes the cause the subject: O seu rastro **provocou** choivas na maioría das illas … (Its remnants produced showers across most of the islands.)"
   ],
   "ex": [
    [
     "Cheguei tarde por culpa do tráfico.",
     "I was late because of the traffic."
    ],
    [
     "Fun capaz de triunfar grazas ao teu consello.",
     "I was able to succeed because of your advice."
    ],
    [
     "Como resultado da polución, o lago está sen ningunha forma de vida.",
     "As a result of pollution, the lake is without any form of life."
    ],
    [
     "Os peixes adoitan morrer a causa da alta concentración da toxina na auga.",
     "Fish often die because of the high concentration of the toxin in the water."
    ],
    [
     "As galiñas evolucionaron a partir doutras aves que poñen ovos, polo que o ovo foi o primeiro.",
     "Chickens evolved from other birds that lay eggs, so the egg came first."
    ],
    [
     "O seu rastro provocou choivas na maioría das illas, aínda que, de momento, non se notificaron danos nin inundacións.",
     "Its remnants produced showers across most of the islands, though as of yet no damage or flooding has been reported."
    ]
   ],
   "drills": [
    [
     "Say in Galician, blaming the traffic: I was late because of the traffic. (use chegar)",
     [
      "Cheguei tarde por culpa do tráfico."
     ]
    ],
    [
     "Say to a friend in Galician: I was able to succeed thanks to your advice. (begin with Fun capaz)",
     [
      "Fun capaz de triunfar grazas ao teu consello."
     ]
    ],
    [
     "Say in Galician: Pollution has a disastrous effect on the ecology of a region. (use polución, efecto)",
     [
      "A polución ten un efecto desastroso na ecoloxía dunha rexión."
     ]
    ],
    [
     "Complete with three words (as a result of the): … polución, o lago está sen ningunha forma de vida.",
     [
      "Como resultado da"
     ]
    ],
    [
     "Complete with debido + the right contraction: rematou a carreira … danos na suspensión.",
     [
      "debido aos"
     ]
    ],
    [
     "Complete with two words (so): As galiñas evolucionaron a partir doutras aves que poñen ovos, … o ovo foi o primeiro.",
     [
      "polo que"
     ]
    ]
   ],
   "mistake": [
    "Cheguei tarde grazas ao tráfico.",
    "Cheguei tarde por culpa do tráfico.",
    "Grazas a gives credit for something good; unless you are joking, a bad result takes por culpa de or debido a."
   ]
  },
  "dialogue": {
   "title": "O lago pechado",
   "lines": [
    [
     "A",
     "Por que xa non hai peixes no lago?",
     "Why are there no fish in the lake any more?"
    ],
    [
     "B",
     "Morreron por culpa da polución.",
     "They died because of the pollution."
    ],
    [
     "A",
     "E de onde vén a polución?",
     "And where does the pollution come from?"
    ],
    [
     "B",
     "Din que vén da fábrica nova, pero aínda non hai probas.",
     "They say it comes from the new factory, but there is no proof yet."
    ],
    [
     "A",
     "E que fixo o concello?",
     "And what did the council do?"
    ],
    [
     "B",
     "Pechou a praia, polo que este verán non podemos nadar alí.",
     "It closed the beach, so this summer we can’t swim there."
    ],
    [
     "A",
     "Que mágoa!",
     "What a pity!"
    ],
    [
     "B",
     "Si, pero grazas aos veciños agora todo o mundo fala do problema.",
     "Yes, but thanks to the local residents everybody is talking about the problem now."
    ]
   ],
   "qs": [
    {
     "q": "Why did the fish die?",
     "a": [
      "pollution",
      "because of pollution",
      "because of the pollution"
     ]
    },
    {
     "q": "Is it proven that the factory is to blame?",
     "a": [
      "no",
      "no, not yet",
      "not yet"
     ]
    },
    {
     "q": "Who made people talk about the problem?",
     "a": [
      "the neighbours",
      "the residents",
      "the local residents"
     ]
    }
   ]
  },
  "text": {
   "title": "Un río sen peixes",
   "kind": "Story",
   "paras": [
    [
     "Durante moitos anos, os veciños da aldea viviron da pesca. Hoxe case non quedan peixes no río, debido á polución da auga.",
     "For many years the people of the village lived from fishing. Today there are hardly any fish left in the river, owing to the pollution of the water."
    ],
    [
     "A toxina provocou tamén danos nos cultivos, polo que algunhas familias tiveron que marchar. Como resultado, a escola pechou o ano pasado.",
     "The toxin also caused damage to the crops, so some families had to leave. As a result, the school closed last year."
    ],
    [
     "Con todo, non todas as noticias son malas. Grazas ao traballo dos que quedaron, a auga está hoxe máis limpa, e o mes pasado un neno viu de novo un peixe no río.",
     "Even so, not all the news is bad. Thanks to the work of those who stayed, the water is cleaner today, and last month a child saw a fish in the river again."
    ]
   ],
   "qs": [
    {
     "q": "What did the village live from?",
     "a": [
      "fishing"
     ]
    },
    {
     "q": "Why did some families leave?",
     "a": [
      "the crops were damaged",
      "damage to the crops",
      "the toxin damaged the crops"
     ]
    },
    {
     "q": "What did a child see last month?",
     "a": [
      "a fish",
      "a fish in the river"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain a problem in a real or imagined town in Galician (80–120 words): what caused it, at least two effects, and one thing that is getting better and why.",
   "sub": "Por culpa de or debido a for the cause, polo que or como resultado for the effects, grazas a for the improvement, each followed by the right contraction.",
   "use": [
    "polo que",
    "polución",
    "toxina"
   ],
   "model": [
    "Este verán non puidemos nadar no lago por culpa da polución. A alta concentración dunha toxina provocou a morte de moitos peixes, polo que o concello pechou a praia. Debido a isto, o restaurante do lago perdeu moitos clientes e, como resultado, tres persoas quedaron sen traballo. Algúns veciños din que o problema vén da fábrica, aínda que de momento non hai probas. Por sorte, a auga xa está máis limpa grazas ao traballo dun grupo de rapaces da escola.",
    "Each link does its own job (blame, neutral cause, result, credit), so the reader can follow the chain of events."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Comezar a, deixar de, acabar por: phases of a process",
  "goal": "Describe how a process is about to begin, begins, continues, stops or ends up, and explain a simple procedure.",
  "can": [
   "I can mark the start with comezar a and empezar a.",
   "I can say that something is about to happen with estar a piques de.",
   "I can tell deixar de apart from deixar without de."
  ],
  "words": [
   [
    "comezar a",
    "to begin to",
    "phrase"
   ],
   [
    "deixar de",
    "to stop (doing something)",
    "phrase"
   ],
   [
    "estar a piques de",
    "to be about to",
    "phrase"
   ],
   [
    "seguir",
    "to continue, to keep on",
    "v"
   ],
   [
    "acabar por",
    "to end up, finally to",
    "phrase"
   ],
   [
    "derreterse",
    "to melt",
    "v"
   ],
   [
    "soar",
    "to sound, to ring",
    "v"
   ],
   [
    "a lámpada",
    "the light bulb, the lamp",
    "n"
   ],
   [
    "o filamento",
    "the filament",
    "n"
   ],
   [
    "quente",
    "hot",
    "adj"
   ],
   [
    "o interruptor",
    "the switch",
    "n"
   ],
   [
    "apagar",
    "to switch off",
    "v"
   ],
   [
    "o enchufe",
    "the socket",
    "n"
   ],
   [
    "o coidado",
    "care",
    "n"
   ]
  ],
  "grammar": {
   "title": "Phases: a piques de, comezar a, seguir, deixar de, acabar por",
   "summary": "A first verb shows the stage of the action: A neve empezou a derreterse means “The snow started to melt”.",
   "body": [
    "The start of an action takes **comezar a** or **empezar a** + infinitive: Soou o timbre e o tren **comezou a** moverse. (The bell rang, and the train began to move.) A neve **empezou a** derreterse. (The snow started to melt.)",
    "Just before the start, use **estar a piques de** + infinitive: Anne **estaba a piques de** saír de casa cando o teléfono comezou a soar. (Anne was just about to leave the house when the phone began ringing.)",
    "To continue is **seguir** + the form in -ndo: **Segue** aprendendo! (Keep learning!) To stop is **deixar de** + infinitive: **Deixa de** falar tonterías. (Stop talking nonsense.)",
    "Two traps. Negative **non deixes de** is an urgent “be sure to”: **Non deixes de** tomar o teu medicamento. (Make sure you take your medicine.) And **deixar** + infinitive without de means to let: Nin sequera me **deixou** bicala. (She didn’t even let me kiss her.)",
    "The outcome after some time is **acabar por** + infinitive: Un dos paneis **acabou por** romper … (One of the panes finally broke.)"
   ],
   "ex": [
    [
     "Soou o timbre e o tren comezou a moverse.",
     "The bell rang, and the train began to move."
    ],
    [
     "A neve empezou a derreterse.",
     "The snow started to melt."
    ],
    [
     "Anne estaba a piques de saír de casa cando o teléfono comezou a soar.",
     "Anne was just about to leave the house when the phone began ringing."
    ],
    [
     "Deixa de falar tonterías.",
     "Stop talking nonsense."
    ],
    [
     "Non deixes de tomar o teu medicamento.",
     "Make sure you take your medicine."
    ],
    [
     "«Un dos paneis acabou por romper e comezaron a saír pola ventá», afirmou o supervivente Franciszek Kowal.",
     "“One of the panes finally broke, and they started to get out by the window,” said survivor Franciszek Kowal."
    ]
   ],
   "drills": [
    [
     "Say in Galician: The snow started to melt.",
     [
      "A neve empezou a derreterse.",
      "A neve comezou a derreterse."
     ]
    ],
    [
     "Say in Galician: The bell rang, and the train began to move. (begin with Soou)",
     [
      "Soou o timbre e o tren comezou a moverse.",
      "Soou o timbre e o tren empezou a moverse."
     ]
    ],
    [
     "Tell a friend in Galician: Stop talking nonsense. (use tonterías)",
     [
      "Deixa de falar tonterías."
     ]
    ],
    [
     "Tell a friend in Galician: Keep learning!",
     [
      "Segue aprendendo!"
     ]
    ],
    [
     "Tell a friend in Galician: Make sure you take your medicine. (begin with Non)",
     [
      "Non deixes de tomar o teu medicamento."
     ]
    ],
    [
     "Complete with three words (about to): Anne estaba … saír de casa cando o teléfono comezou a soar.",
     [
      "a piques de"
     ]
    ]
   ],
   "mistake": [
    "Deixa falar tonterías.",
    "Deixa de falar tonterías.",
    "To stop doing something is deixar de; without de, deixar means to let someone do it."
   ]
  },
  "dialogue": {
   "title": "A lámpada da cociña",
   "lines": [
    [
     "A",
     "A lámpada da cociña deixou de funcionar.",
     "The kitchen light bulb has stopped working."
    ],
    [
     "B",
     "E non a cambiaches aínda?",
     "And you haven’t changed it yet?"
    ],
    [
     "A",
     "Estaba a piques de facelo, pero tiña medo.",
     "I was about to do it, but I was afraid."
    ],
    [
     "B",
     "En primeiro lugar, cómpre apagar o interruptor.",
     "First of all, you need to turn off the switch."
    ],
    [
     "A",
     "Xa está. E agora?",
     "Done. And now?"
    ],
    [
     "B",
     "Se a lámpada segue quente, agarda un pouco. Despois quítaa con coidado e pon a nova.",
     "If the bulb is still hot, wait a little. Then take it out carefully and put in the new one."
    ],
    [
     "A",
     "Xa funciona!",
     "It works now!"
    ],
    [
     "B",
     "Ves? Segue aprendendo!",
     "You see? Keep learning!"
    ]
   ],
   "qs": [
    {
     "q": "What has stopped working?",
     "a": [
      "the kitchen light bulb",
      "the light bulb",
      "the kitchen lamp"
     ]
    },
    {
     "q": "What must A do first?",
     "a": [
      "turn off the switch",
      "switch it off",
      "turn the switch off"
     ]
    },
    {
     "q": "When should A wait?",
     "a": [
      "if the bulb is still hot",
      "if it is hot",
      "if the bulb is hot"
     ]
    }
   ]
  },
  "text": {
   "title": "Como se cambia unha lámpada",
   "kind": "Article",
   "paras": [
    [
     "Transcorridos centos de horas de funcionamento, o filamento da lámpada finalmente quéimase e a lámpada deixa de funcionar. Entón cómpre cambiar a lámpada.",
     "After hundreds of hours of operation the filament in the bulb eventually burns out and the bulb stops working. The bulb then needs replacing."
    ],
    [
     "En primeiro lugar, cómpre apagar ou desconectar o cable do interruptor da lámpada. Se a lámpada segue quente, hai que agardar un pouco antes de tocala.",
     "First, the switch for the light needs to be turned off or the cable disconnected. If the bulb is still hot, you have to wait a little before touching it."
    ],
    [
     "A continuación, quítase a lámpada vella con coidado, sen tocar o interior do enchufe, e ponse a nova. Se esta non comeza a funcionar, pode que o problema estea no interruptor.",
     "Next, the old bulb is taken out carefully, without touching the inside of the socket, and the new one is put in. If this one does not start working, the problem may be in the switch."
    ]
   ],
   "qs": [
    {
     "q": "What burns out?",
     "a": [
      "the filament"
     ]
    },
    {
     "q": "What must you not touch?",
     "a": [
      "the inside of the socket",
      "the socket"
     ]
    },
    {
     "q": "Where may the problem be if the new bulb does not work?",
     "a": [
      "in the switch",
      "the switch"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Un terzo, o dobre, un 8 %: describing data and trends",
  "goal": "Report figures, shares and changes precisely, and say what the numbers do and do not show.",
  "can": [
   "I can express shares: dous terzos, case un cuarto, un 18 % de.",
   "I can separate a change by an amount (un 8 %) from a change to a level (ao seu nivel máis baixo).",
   "I can interpret a figure cautiously instead of only repeating it."
  ],
  "words": [
   [
    "a porcentaxe",
    "the percentage",
    "n"
   ],
   [
    "a cifra",
    "the figure, the number",
    "n"
   ],
   [
    "un terzo",
    "a third",
    "n"
   ],
   [
    "un cuarto",
    "a quarter",
    "n"
   ],
   [
    "un quinto",
    "a fifth",
    "n"
   ],
   [
    "o dobre",
    "double, twice as much",
    "n"
   ],
   [
    "incrementouse",
    "it increased",
    "v"
   ],
   [
    "descender",
    "to fall, to go down",
    "v"
   ],
   [
    "o nivel",
    "the level",
    "n"
   ],
   [
    "o paro",
    "unemployment",
    "n"
   ],
   [
    "a enquisa",
    "the survey",
    "n"
   ],
   [
    "a década",
    "the decade",
    "n"
   ],
   [
    "a economía somerxida",
    "the informal economy",
    "phrase"
   ],
   [
    "en comparación con",
    "in comparison with",
    "phrase"
   ],
   [
    "por si só",
    "by itself, on its own",
    "phrase"
   ],
   [
    "o incremento",
    "the increase",
    "n"
   ]
  ],
  "grammar": {
   "title": "Figures: shares, changes and comparisons",
   "summary": "Say by how much with un + percentage: o número … incrementouse un 8 % desde 2008 means “the number grew by 8 per cent since 2008”.",
   "body": [
    "Shares take **de** before the whole: **Un 18 % dos** venezolanos están no paro. (Eighteen per cent of Venezuelans are unemployed.) **Dous terzos dos** venezolanos que traballan fano no sector servizos, case **un cuarto** traballan no sector industrial e **un quinto** na agricultura. The verb is plural here because people are meant; the corpus also has the singular: só **un 1 % traballa** no sector petrolífero.",
    "Keep “by” and “to” apart. The size of the change has no preposition: o número … **incrementouse un 8 %** desde 2008. The point that is reached takes **a**: as exportacións de cru **descenderon ao** seu nivel máis baixo das últimas dúas décadas (exports of crude fell to their lowest level for two decades).",
    "For a ratio, use **o dobre de** + noun, with **ca** before the second group: as mulleres teñen **o dobre de** probabilidade de sufrir esclerose múltiple **ca** os homes. For a looser comparison: **en comparación coa** vida na cidade (in comparison with city life).",
    "Exact-looking numbers are often approximate, and good prose says so: **case** un cuarto (nearly a quarter), **polo menos** 15 (at least 15), **preto de** 100 persoas (about 100 people).",
    "A trend can continue in an added noun phrase: O reconto total de mortos é de polo menos 15, **cifra que se espera vaia en aumento**. (The death toll is at least 15, a figure which is expected to rise.) The noun *cifra* sums up the number just given and comments on it without starting a new sentence."
   ],
   "ex": [
    [
     "Dous terzos dos venezolanos que traballan fano no sector servizos, case un cuarto traballan no sector industrial e un quinto na agricultura.",
     "Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth work in agriculture."
    ],
    [
     "Das 1400 persoas consultadas antes das eleccións federais de 2010, o número que se opón a que Australia se converta nunha república incrementouse un 8 % desde 2008.",
     "Out of 1,400 people polled prior to the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ],
    [
     "No informe mensual máis actual, a OPEP afirmou que as exportacións de cru descenderon ao seu nivel máis baixo das últimas dúas décadas a 2,8 millóns de barrís diarios.",
     "In its most recent monthly report, OPEC said exports of crude had fallen to their lowest level for two decades at 2.8 million barrels per day."
    ],
    [
     "A investigación descubriu que as mulleres teñen o dobre de probabilidade de sufrir esclerose múltiple ca os homes.",
     "Research has found that women are twice as likely to have multiple sclerosis as men."
    ],
    [
     "O reconto total de mortos é de polo menos 15, cifra que se espera vaia en aumento.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A vida no campo é moi tranquila en comparación coa vida na cidade.",
     "Country life is very peaceful in comparison with city life."
    ]
   ],
   "drills": [
    [
     "Say in Galician: Country life is very peaceful in comparison with city life. (begin with A vida)",
     [
      "A vida no campo é moi tranquila en comparación coa vida na cidade."
     ]
    ],
    [
     "Say in Galician: The workers asked for an increase in pay. (use incremento, soldo)",
     [
      "Os traballadores pediron un incremento de soldo."
     ]
    ],
    [
     "Complete so that it means “grew BY 8 %”: o número de persoas incrementouse … 8 % desde 2008.",
     [
      "un"
     ]
    ],
    [
     "Complete so that it means “fell TO its lowest level”: as exportacións descenderon … seu nivel máis baixo.",
     [
      "ao"
     ]
    ],
    [
     "Complete with three words (twice the, literally “the double of”): as mulleres teñen … probabilidade ca os homes.",
     [
      "o dobre de"
     ]
    ],
    [
     "Say in Galician: Nearly a quarter work in industry. (use sector industrial, plural verb)",
     [
      "Case un cuarto traballan no sector industrial."
     ]
    ]
   ],
   "mistake": [
    "O número incrementouse ao 8 % desde 2008.",
    "O número incrementouse un 8 % desde 2008.",
    "Ao 8 % would name the final level. The amount of the change has no preposition: un 8 %."
   ]
  },
  "dialogue": {
   "title": "Que din as cifras?",
   "lines": [
    [
     "A",
     "Xa tes os resultados da enquisa?",
     "Do you have the survey results yet?"
    ],
    [
     "B",
     "Si. Das 1400 persoas consultadas, case un terzo quere marchar da cidade.",
     "Yes. Of the 1,400 people consulted, nearly a third want to leave the city."
    ],
    [
     "A",
     "É moito. Será por culpa do paro?",
     "That’s a lot. Could it be because of unemployment?"
    ],
    [
     "B",
     "Non parece. O paro descendeu ao seu nivel máis baixo das últimas dúas décadas.",
     "It doesn’t look like it. Unemployment fell to its lowest level in the last two decades."
    ],
    [
     "A",
     "Entón, que aumentou?",
     "Then what has gone up?"
    ],
    [
     "B",
     "O prezo do aluguer: hoxe é case o dobre ca hai dez anos.",
     "The price of rent: today it is almost double what it was ten years ago."
    ],
    [
     "A",
     "Coidado: que dúas cifras medren ao mesmo tempo non demostra por si só que unha sexa a causa da outra.",
     "Careful: the fact that two figures grow at the same time does not by itself prove that one is the cause of the other."
    ],
    [
     "B",
     "Tes razón. Escribirei que os datos apuntan a unha relación, non que a demostran.",
     "You’re right. I’ll write that the data point to a relationship, not that they prove it."
    ]
   ],
   "qs": [
    {
     "q": "What share of those surveyed want to leave the city?",
     "a": [
      "almost a third",
      "nearly a third",
      "nearly one third"
     ]
    },
    {
     "q": "Why does A doubt the link between rent and leaving?",
     "a": [
      "two figures growing together do not prove cause",
      "growing at the same time does not prove cause",
      "correlation does not prove cause",
      "correlation is not causation"
     ]
    },
    {
     "q": "How will B word the conclusion?",
     "a": [
      "the data point to a relationship",
      "that the data point to a relationship",
      "the data suggest a relationship"
     ]
    }
   ]
  },
  "text": {
   "title": "Ler as cifras con coidado",
   "kind": "Article",
   "paras": [
    [
     "Un 18 % dos venezolanos están no paro e a maioría dos que traballan fano na economía somerxida. Dous terzos dos venezolanos que traballan fano no sector servizos, case un cuarto traballan no sector industrial e un quinto na agricultura.",
     "Eighteen per cent of Venezuelans are unemployed, and most of those who work do so in the informal economy. Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth in agriculture."
    ],
    [
     "Así di un texto que atopei hai pouco. Parece preciso, pero, se sumamos dous terzos, un cuarto e un quinto, o resultado é máis do cen por cento. Algunha desas cifras, polo tanto, só pode ser aproximada.",
     "So says a text I came across recently. It looks precise, but if we add up two thirds, a quarter and a fifth, the result is more than a hundred per cent. One of those figures, therefore, can only be approximate."
    ],
    [
     "Ademais, o texto non di de que ano son os datos nin quen os recolleu. As cifras non menten por si soas; con todo, quen as le sen facer preguntas acaba por crer máis do que din.",
     "Besides, the text does not say what year the data are from or who collected them. Figures do not lie on their own; even so, anyone who reads them without asking questions ends up believing more than they say."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the three shares?",
     "a": [
      "they add up to more than 100 per cent",
      "they add up to more than 100%",
      "the total is more than a hundred per cent"
     ]
    },
    {
     "q": "What two things does the text fail to say?",
     "a": [
      "the year and who collected the data",
      "what year the data are from and who collected them"
     ]
    },
    {
     "q": "Who, according to the writer, ends up believing too much?",
     "a": [
      "people who read figures without asking questions",
      "those who do not ask questions",
      "readers who do not ask questions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A town asked 1,400 residents how they travel to work. Results: two thirds drive every day; one fifth take the bus; the share who walk is at its lowest level for a decade; bicycle use is up 8 % since 2020. Write a report in Galician (90–140 words): present the data, warn about one conclusion that they do not support, and recommend something.",
   "sub": "Correct un 8 % (by) versus ao seu nivel (to); at least two fractions; one cautious interpretation; a recommendation that follows from the data.",
   "use": [
    "un quinto",
    "a porcentaxe",
    "en comparación con"
   ],
   "model": [
    "Das 1400 persoas consultadas, dous terzos van ao traballo en coche todos os días e só un quinto colle o autobús. A porcentaxe de persoas que van a pé descendeu ao seu nivel máis baixo da última década, mentres que o uso da bicicleta se incrementou un 8 % desde 2020. Con todo, estas cifras non demostran por si soas que a xente prefira o coche: é posible que o autobús pase poucas veces. Antes de construír máis estradas, polo tanto, convén preguntarlles aos veciños que precisarían para deixar o coche na casa. En comparación con outras medidas, unha segunda enquisa sería barata e moi útil.",
    "Separates what the figures show from what they might mean, and bases the recommendation on that gap."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Tomar medidas, dar lugar a, poñer fin a: formal collocations",
  "goal": "Use the fixed verb + noun combinations of news and official language with the right verb and preposition.",
  "can": [
   "I can use tomar medidas, levar a cabo and poñer fin a with the right preposition.",
   "I can keep dar lugar a (lead to) apart from ter lugar (take place).",
   "I can follow and give a careful public statement."
  ],
  "words": [
   [
    "tomar medidas",
    "to take measures",
    "phrase"
   ],
   [
    "dar lugar a",
    "to lead to, to give rise to",
    "phrase"
   ],
   [
    "ter lugar",
    "to take place",
    "phrase"
   ],
   [
    "poñer fin a",
    "to put an end to",
    "phrase"
   ],
   [
    "levar a cabo",
    "to carry out",
    "phrase"
   ],
   [
    "ter en conta",
    "to take into account",
    "phrase"
   ],
   [
    "prestar atención",
    "to pay attention",
    "phrase"
   ],
   [
    "poñer en perigo",
    "to endanger",
    "phrase"
   ],
   [
    "chegar a un acordo",
    "to reach an agreement",
    "phrase"
   ],
   [
    "tomar a iniciativa",
    "to take the initiative",
    "phrase"
   ],
   [
    "a cooperación",
    "the cooperation",
    "n"
   ],
   [
    "a campaña",
    "the campaign",
    "n"
   ],
   [
    "o conflito",
    "the conflict",
    "n"
   ],
   [
    "a folga",
    "the strike",
    "n"
   ],
   [
    "o debate",
    "the debate",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verb + noun collocations of formal prose",
   "summary": "The verb in these phrases is fixed: O concerto terá lugar o próximo verán means “The concert will take place next summer”.",
   "body": [
    "In formal Galician an event often needs a light verb plus a noun, and the pairing cannot be guessed word by word. With **tomar**: … se estaban a **tomar medidas** para garantir a seguridade do público (steps were being taken to protect the public’s safety); Lakkha Singh **tomou a iniciativa** (took the lead).",
    "Two phrases share the noun *lugar* but not the meaning. **Ter lugar** is to take place, and the event is the subject: O lanzamento **terá lugar** mañá. (The launch will take place tomorrow.) **Dar lugar a** is to lead to, and the cause is the subject: Alemaña era un inimigo común na Segunda Guerra Mundial, o que **deu lugar á** cooperación entre a URSS e os EE. UU. (leading to cooperation between the USSR and the USA).",
    "Learn the preposition with the phrase. **Poñer fin a**: decidiu poñer fin **á** súa campaña. **Chegar a un acordo con**: logrou chegar a un acordo **con** Olaf. **Prestar atención a**: débese prestar atención **á** posición da vítima.",
    "Others take a direct object, with no preposition before it: sen **poñer en perigo** a súa educación (without compromising their education); a persoa ou obxecto que **leva a cabo** a acción (the person or object that carries out the action). **Ter en conta** can also introduce a clause: debe **terse en conta que** … (it must be borne in mind that …).",
    "These phrases suit reports, news and meetings. In a chat with a friend a plain verb does the same work: facer instead of levar a cabo, rematar instead of poñer fin a."
   ],
   "ex": [
    [
     "O concerto terá lugar o próximo verán.",
     "The concert will take place next summer."
    ],
    [
     "Toma todas as medidas posibles.",
     "Take all possible measures."
    ],
    [
     "Bachmann, que gañou a Ames Straw Poll no mes de agosto, decidiu poñer fin á súa campaña.",
     "Bachmann, who won the Ames Straw Poll in August, decided to end her campaign."
    ],
    [
     "En compaña das autoridades, aseguroulles aos cidadáns de Texas que se estaban a tomar medidas para garantir a seguridade do público.",
     "Accompanied by those officials, he assured Texas citizens that steps were being taken to protect the public’s safety."
    ],
    [
     "Despois duns contratempos militares iniciais, Ethelred logrou chegar a un acordo con Olaf, que retornou a Noruega para tratar de recuperar o seu reino con relativo éxito.",
     "After initial military setbacks, Ethelred was able to agree to terms with Olaf, who returned to Norway to try to gain his kingdom with mixed success."
    ],
    [
     "Isto resulta popular en particular entre os que rematan a escola, xa que así poden tomar un ano libre antes de entrar na universidade, sen poñer en perigo a súa educación.",
     "This is especially popular with school leavers, allowing them to take a year out before university without compromising their education."
    ]
   ],
   "drills": [
    [
     "Say in Galician: The concert will take place next summer. (use próximo)",
     [
      "O concerto terá lugar o próximo verán."
     ]
    ],
    [
     "Say in Galician: The launch will take place tomorrow.",
     [
      "O lanzamento terá lugar mañá."
     ]
    ],
    [
     "Tell a friend in Galician: Take all possible measures.",
     [
      "Toma todas as medidas posibles."
     ]
    ],
    [
     "Complete with three words (put an end to her): Bachmann decidiu poñer … campaña.",
     [
      "fin á súa"
     ]
    ],
    [
     "Complete with two words (led): Alemaña era un inimigo común, o que … á cooperación.",
     [
      "deu lugar"
     ]
    ],
    [
     "Complete with three words (endangering): poden tomar un ano libre sen … a súa educación.",
     [
      "poñer en perigo",
      "pór en perigo"
     ]
    ]
   ],
   "mistake": [
    "O concerto dará lugar o próximo verán.",
    "O concerto terá lugar o próximo verán.",
    "Dar lugar a means to lead to something. An event that happens ten lugar."
   ]
  },
  "dialogue": {
   "title": "Preguntas á presidenta",
   "lines": [
    [
     "A",
     "Señora presidenta, que pensa facer a empresa para poñer fin á folga?",
     "Madam President, what does the company intend to do to end the strike?"
    ],
    [
     "B",
     "Xa estamos a tomar medidas. O luns terá lugar unha reunión cos traballadores.",
     "We are already taking measures. On Monday a meeting with the workers will take place."
    ],
    [
     "A",
     "Quen tomou a iniciativa, a empresa ou eles?",
     "Who took the initiative, the company or them?"
    ],
    [
     "B",
     "Foron eles, e debo recoñecer que fixeron ben.",
     "It was them, and I must admit that they did the right thing."
    ],
    [
     "A",
     "Ten vostede en conta que o conflito podería poñer en perigo moitos postos de traballo?",
     "Do you take into account that the conflict could endanger many jobs?"
    ],
    [
     "B",
     "Por suposto. Por iso queremos chegar a un acordo antes de que remate o mes.",
     "Of course. That is why we want to reach an agreement before the month ends."
    ],
    [
     "A",
     "E se non chegan a un acordo?",
     "And if you do not reach an agreement?"
    ],
    [
     "B",
     "Prefiro non falar do que aínda non pasou: cada palabra miña podería dar lugar a outro conflito.",
     "I prefer not to speak about what has not happened yet: every word of mine could give rise to another conflict."
    ]
   ],
   "qs": [
    {
     "q": "Who took the initiative for the meeting?",
     "a": [
      "the workers",
      "workers"
     ]
    },
    {
     "q": "By when does the company want an agreement?",
     "a": [
      "before the end of the month",
      "before the month ends",
      "by the end of the month"
     ]
    },
    {
     "q": "Why does the president avoid the last question?",
     "a": [
      "her words could cause another conflict",
      "her words could lead to another conflict",
      "every word could give rise to another conflict"
     ]
    }
   ]
  },
  "text": {
   "title": "A vella estación",
   "kind": "Article",
   "paras": [
    [
     "O xoves pasado tivo lugar no concello unha reunión sobre o futuro da vella estación. Os veciños, que levan anos pedindo unha solución, tomaron a iniciativa e presentaron o seu propio plan.",
     "Last Thursday a meeting on the future of the old station took place at the town hall. The residents, who have been asking for a solution for years, took the initiative and presented their own plan."
    ],
    [
     "O alcalde prestou atención, pero non prometeu nada: antes de levar a cabo calquera proxecto, dixo, cómpre ter en conta o custo. A súa resposta deu lugar a un longo debate.",
     "The mayor paid attention but promised nothing: before carrying out any project, he said, the cost must be taken into account. His answer gave rise to a long debate."
    ],
    [
     "Ninguén quere poñer en perigo un edificio que forma parte da historia da vila. Con todo, se as dúas partes non chegan pronto a un acordo, será o tempo o que lle poña fin ao debate.",
     "Nobody wants to endanger a building that is part of the town’s history. Even so, if the two sides do not reach an agreement soon, it will be time that puts an end to the debate."
    ]
   ],
   "qs": [
    {
     "q": "Who presented a plan?",
     "a": [
      "the residents",
      "the neighbours",
      "the local residents"
     ]
    },
    {
     "q": "What did the mayor say must be taken into account?",
     "a": [
      "the cost",
      "cost"
     ]
    },
    {
     "q": "What does the last sentence imply about the building?",
     "a": [
      "it may fall down before they agree",
      "it could fall into ruin",
      "it will decay if they do not agree",
      "time may destroy it"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Cuxo, o cal, o que: cohesion in long sentences",
  "goal": "Link long sentences without ambiguity by choosing the relative that points to exactly the right noun or idea.",
  "can": [
   "I can use cuxo, cuxa, cuxos, cuxas in agreement with the thing possessed.",
   "I can use o cal, a cal to show which noun I mean.",
   "I can comment on a whole idea with o que and avoid repetition with o primeiro, a segunda, respectivamente."
  ],
  "words": [
   [
    "cuxo",
    "whose",
    "pron"
   ],
   [
    "o cal",
    "which, who (formal)",
    "pron"
   ],
   [
    "respectivamente",
    "respectively",
    "adv"
   ],
   [
    "a complexidade",
    "the complexity",
    "n"
   ],
   [
    "o requisito",
    "the requirement",
    "n"
   ],
   [
    "o organismo",
    "the organism",
    "n"
   ],
   [
    "a restauración",
    "the restoration",
    "n"
   ],
   [
    "a metade",
    "half",
    "n"
   ],
   [
    "a promesa",
    "the promise",
    "n"
   ],
   [
    "a mentira",
    "the lie",
    "n"
   ],
   [
    "aceptable",
    "acceptable",
    "adj"
   ],
   [
    "as madriñas",
    "the godmothers",
    "n"
   ],
   [
    "confiar",
    "to trust, to rely",
    "v"
   ],
   [
    "o convento",
    "the convent",
    "n"
   ],
   [
    "sobrevivir",
    "to survive",
    "v"
   ],
   [
    "a construción",
    "the construction",
    "n"
   ]
  ],
  "grammar": {
   "title": "Linking back: cuxo, o cal, o que, respectivamente",
   "summary": "Cuxo agrees with what is possessed: Esta é a rapaza cuxo pai é doutor means “That is the girl whose father is a doctor”.",
   "body": [
    "**Cuxo** joins two nouns and agrees with the second one, the thing possessed: a rapaza **cuxo pai** é doutor (the girl whose father is a doctor). Rapaza is feminine, but pai decides. In construcións de ollos distintas, **cuxa complexidade** varía segundo os requisitos do organismo, the feminine singular comes from complexidade.",
    "After a preposition, formal prose can use **o cal, a cal, os cales, as cales**: Hai condicións baixo **as cales** romper unha promesa ou dicir unha mentira é aceptable. (There are conditions under which breaking a promise or telling a lie is acceptable.) The preposition joins the article: El é o home **no cal** ti podes confiar. (He is the man you can rely on.)",
    "Because **o cal** shows gender and number, it can settle which noun you mean. In … un 30 % da restauración de Machu Picchu, **a cal** continúa ata hoxe en día, the feminine a cal points to restauración: it is the restoration that goes on.",
    "**O que** after a comma refers to no single noun but to the whole statement: Pequín … converterase na anfitrioa dos Xogos Olímpicos de Inverno de 2022, **o que** significa que será a primeira cidade en … (which means that it will be the first city to …).",
    "To pair two lists in order, add **respectivamente**: María e Helena son as madriñas dos meus dous fillos, **respectivamente**. (Mary is godmother to the first, Helen to the second.) In the text of this unit, watch **o primeiro … a segunda** do the same work: the gender tells you who is who, and the repeated verb is simply left out."
   ],
   "ex": [
    [
     "Esta é a rapaza cuxo pai é doutor.",
     "That is the girl whose father is a doctor."
    ],
    [
     "Existen moitas construcións de ollos distintas, cuxa complexidade varía segundo os requisitos do organismo.",
     "There are many different constructions of eyes, whose complexity varies depending on the requirements of the organism."
    ],
    [
     "Hai condicións baixo as cales romper unha promesa ou dicir unha mentira é aceptable.",
     "There are conditions under which breaking a promise or telling a lie is acceptable."
    ],
    [
     "En 1976, xa se completara un 30 % da restauración de Machu Picchu, a cal continúa ata hoxe en día.",
     "By 1976, thirty per cent of the restoration of Machu Picchu had been completed, and it continues to this day."
    ],
    [
     "A cidade de Pequín en China converterase na anfitrioa dos Xogos Olímpicos de Inverno de 2022, o que significa que será a primeira cidade en celebrar tanto os Xogos Olímpicos de verán coma os de inverno.",
     "The city of Beijing in China will be the host city of the 2022 Winter Olympics, which means that it will be the first city to have hosted both the summer and winter Olympics."
    ],
    [
     "María e Helena son as madriñas dos meus dous fillos, respectivamente.",
     "Mary and Helen are the godmothers of my two children, respectively."
    ]
   ],
   "drills": [
    [
     "Say in Galician: This is the girl whose father is a doctor. (use rapaza, doutor)",
     [
      "Esta é a rapaza cuxo pai é doutor."
     ]
    ],
    [
     "Say in Galician: Mary and Helen are the godmothers of my two children, respectively. (begin with María e Helena)",
     [
      "María e Helena son as madriñas dos meus dous fillos, respectivamente."
     ]
    ],
    [
     "Complete with the right form of cuxo: Existen moitas construcións de ollos distintas, … complexidade varía.",
     [
      "cuxa"
     ]
    ],
    [
     "Complete with two words (a form of o cal): Hai condicións baixo … dicir unha mentira é aceptable.",
     [
      "as cales"
     ]
    ],
    [
     "Complete with two words (a form of o cal), so that it is the restoration that continues: un 30 % da restauración de Machu Picchu, … continúa ata hoxe en día.",
     [
      "a cal"
     ]
    ],
    [
     "Complete with two words that refer to the whole statement: Pequín será a anfitrioa, … significa que será a primeira cidade en celebrar os dous Xogos.",
     [
      "o que"
     ]
    ]
   ],
   "mistake": [
    "Esta é a rapaza cuxa pai é doutor.",
    "Esta é a rapaza cuxo pai é doutor.",
    "Cuxo agrees with the thing possessed (pai), not with the possessor (rapaza)."
   ]
  },
  "dialogue": {
   "title": "Unha frase con dous sentidos",
   "lines": [
    [
     "A",
     "Lin o teu artigo. A idea é boa, pero hai unha frase con dous sentidos.",
     "I read your article. The idea is good, but there is a sentence with two meanings."
    ],
    [
     "B",
     "Cal?",
     "Which one?"
    ],
    [
     "A",
     "«O museo ten un xardín que está pechado.» Que está pechado, o museo ou o xardín?",
     "“The museum has a garden that is closed.” What is closed, the museum or the garden?"
    ],
    [
     "B",
     "O museo, claro.",
     "The museum, of course."
    ],
    [
     "A",
     "Pois non é iso o que di. Escribe: «O museo, cuxo xardín é moi fermoso, está pechado.»",
     "Well, that is not what it says. Write: “The museum, whose garden is very beautiful, is closed.”"
    ],
    [
     "B",
     "E esta outra: «O concello pechou o museo, o que sorprendeu a todos»?",
     "And this other one: “The council closed the museum, which surprised everyone”?"
    ],
    [
     "A",
     "Esa está ben: o que sorprende non é o museo, senón a decisión.",
     "That one is fine: what is surprising is not the museum but the decision."
    ],
    [
     "B",
     "Entendido. Unha frase longa non ten por que ser escura.",
     "Understood. A long sentence does not have to be obscure."
    ]
   ],
   "qs": [
    {
     "q": "What did the writer mean was closed?",
     "a": [
      "the museum",
      "museum"
     ]
    },
    {
     "q": "What does “o que” refer to in the second sentence?",
     "a": [
      "the decision to close the museum",
      "the decision",
      "the whole idea"
     ]
    },
    {
     "q": "What does B conclude?",
     "a": [
      "a long sentence need not be obscure",
      "long sentences do not have to be obscure",
      "a long sentence does not have to be unclear"
     ]
    }
   ]
  },
  "text": {
   "title": "O convento e os libros",
   "kind": "Article",
   "paras": [
    [
     "No centro da vila hai un convento do século XVII, do que só sobreviven a igrexa e a biblioteca. Esta última, cuxa restauración comezou hai dez anos, segue pechada.",
     "In the centre of the town there is a 17th-century convent, of which only the church and the library survive. The latter, whose restoration began ten years ago, is still closed."
    ],
    [
     "O concello e a universidade, que pagan a metade e un terzo das obras, respectivamente, non están de acordo sobre o seu uso. O primeiro quere un museo; a segunda, unha sala de lectura.",
     "The council and the university, which pay half and a third of the works respectively, do not agree on its use. The former wants a museum; the latter, a reading room."
    ],
    [
     "Mentres tanto, os libros seguen en caixas, o que preocupa moito os veciños. Hai promesas nas que xa ninguén confía, e esta parece ser unha delas.",
     "Meanwhile the books are still in boxes, which worries the residents a great deal. There are promises that nobody trusts any more, and this seems to be one of them."
    ]
   ],
   "qs": [
    {
     "q": "Which building is still closed?",
     "a": [
      "the library",
      "library"
     ]
    },
    {
     "q": "Who pays a third of the works?",
     "a": [
      "the university",
      "university"
     ]
    },
    {
     "q": "Who wants a reading room?",
     "a": [
      "the university",
      "university"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Segundo, apuntar, concluír: whose claim is it?",
  "goal": "Report other people’s claims in academic and journalistic style so that the reader knows who says what and how sure they are.",
  "can": [
   "I can name a source with segundo.",
   "I can choose between suxerir, apuntar, argumentar and concluír according to the strength of the claim.",
   "I can express doubt about a claim with escéptico de que + subjunctive."
  ],
  "words": [
   [
    "apuntar",
    "to point out, to indicate",
    "v"
   ],
   [
    "suxiren",
    "they suggest",
    "v"
   ],
   [
    "argumenta",
    "he or she argues",
    "v"
   ],
   [
    "concluímos",
    "we conclude, we concluded",
    "v"
   ],
   [
    "sustentar",
    "to support (a theory)",
    "v"
   ],
   [
    "rexeitar",
    "to reject",
    "v"
   ],
   [
    "demostrar",
    "to prove, to show",
    "v"
   ],
   [
    "escéptico",
    "sceptical",
    "adj"
   ],
   [
    "o achado",
    "the finding",
    "n"
   ],
   [
    "relevante",
    "relevant, important",
    "adj"
   ],
   [
    "a teoría",
    "the theory",
    "n"
   ],
   [
    "o experto",
    "the expert",
    "n"
   ],
   [
    "viable",
    "feasible",
    "adj"
   ],
   [
    "a cura",
    "the cure",
    "n"
   ],
   [
    "o titular",
    "the headline",
    "n"
   ],
   [
    "a predición",
    "the forecast, the prediction",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting claims: segundo, suxerir, argumentar, concluír",
   "summary": "The reporting verb shows how strong the claim is: Concluímos que este plan non é viable actualmente means “We have come to the conclusion that this plan is not feasible currently”.",
   "body": [
    "The shortest way to hand a claim to its source is **segundo** + noun: **Segundo** a policía, non se presentarán cargos contra o condutor. The statement that follows belongs to the police, not to the writer.",
    "Verbs grade the certainty. **Concluír** presents the end of a line of reasoning: **Concluímos que** este plan non é viable actualmente. **Suxerir** is more tentative and suits theories: Estas teorías **suxiren que** as persoas teñen certas necesidades … **Apuntar** adds an observation: … **apunta que** estes achados non son relevantes para as persoas que xa teñen diabetes de tipo 1.",
    "**Argumentar** presents a position that someone defends, and leaves room for the other side: Chambers … **argumenta que** a súa demanda é «frívola». Compare a source that takes sides openly: As compañías … menten sobre a finalidade disto, **argumentando que** é para «evitar o pirateo».",
    "In these examples, when the verb reports a claim the next verb is indicative (é, teñen, non son). When you express doubt it is subjunctive: amósase **escéptico de que** a diabetes **teña** cura (he is sceptical about whether diabetes can be cured).",
    "Evidence can be the subject too: As fases de Venus **sustentaron a teoría** de Copérnico … (The phases of Venus supported the theory of Copernicus.) To support a theory is not yet to prove it; for that, use **demostrar**."
   ],
   "ex": [
    [
     "Concluímos que este plan non é viable actualmente.",
     "We have come to the conclusion that this plan is not feasible currently."
    ],
    [
     "Do mesmo xeito que outros expertos, amósase escéptico de que a diabetes teña cura e apunta que estes achados non son relevantes para as persoas que xa teñen diabetes de tipo 1.",
     "Like some other experts, he is sceptical about whether diabetes can be cured, noting that these findings have no relevance to people who already have Type 1 diabetes."
    ],
    [
     "Estas teorías suxiren que as persoas teñen certas necesidades e/ou desexos que interiorizaron cando maduraron e se converteron en adultos.",
     "These theories suggest that people have certain needs and/or desires which they internalised as they matured to adulthood."
    ],
    [
     "Segundo a policía, non se presentarán cargos contra o condutor do vehículo que atropelou ao fotógrafo.",
     "According to police, no charges will be brought against the driver of the vehicle that hit the photographer."
    ],
    [
     "Chambers, un agnóstico, argumenta que a súa demanda é \"frívola\" e que \"calquera pode denunciar a calquera\".",
     "Chambers, an agnostic, argues that his lawsuit is “frivolous” and “anybody can sue anybody”."
    ],
    [
     "Segundo a predición meteorolóxica, a tempada de choiva comeza a vindeira semana.",
     "According to the weather report, the rainy season will start next week."
    ]
   ],
   "drills": [
    [
     "Say in Galician: We have come to the conclusion that this plan is not feasible currently. (one verb: concluír)",
     [
      "Concluímos que este plan non é viable actualmente."
     ]
    ],
    [
     "Say in Galician: My plan was rejected.",
     [
      "O meu plan foi rexeitado."
     ]
    ],
    [
     "Say in Galician: I can’t accept this theory.",
     [
      "Non podo aceptar esta teoría."
     ]
    ],
    [
     "Say in Galician: According to the weather report, the rainy season starts next week. (use predición, tempada, vindeira)",
     [
      "Segundo a predición meteorolóxica, a tempada de choiva comeza a vindeira semana."
     ]
    ],
    [
     "Complete with ter: amósase escéptico de que a diabetes … cura.",
     [
      "teña"
     ]
    ],
    [
     "Complete with ter: Estas teorías suxiren que as persoas … certas necesidades.",
     [
      "teñen"
     ]
    ]
   ],
   "mistake": [
    "Amósase escéptico de que a diabetes ten cura.",
    "Amósase escéptico de que a diabetes teña cura.",
    "Escéptico de que expresses doubt, so the verb is subjunctive; ten would state the cure as a fact."
   ]
  },
  "dialogue": {
   "title": "Na radio: unha cura nova?",
   "lines": [
    [
     "A",
     "Doutora, os xornais din que xa hai unha cura. É certo?",
     "Doctor, the newspapers say that there is already a cure. Is it true?"
    ],
    [
     "B",
     "Non exactamente. O estudo suxire que o medicamento axuda, pero non demostra que cure a enfermidade.",
     "Not exactly. The study suggests that the medicine helps, but it does not prove that it cures the disease."
    ],
    [
     "A",
     "Con todo, os autores conclúen que o achado é moi relevante.",
     "Even so, the authors conclude that the finding is very important."
    ],
    [
     "B",
     "Iso escriben eles. Eu non sería tan rápida: só participaron trinta persoas.",
     "That is what they write. I would not be so quick: only thirty people took part."
    ],
    [
     "A",
     "Entón, rexeita vostede o estudo?",
     "Do you reject the study, then?"
    ],
    [
     "B",
     "Non o rexeito. Son escéptica de que sirva para todos os pacientes, que é outra cousa.",
     "I don’t reject it. I am sceptical that it works for all patients, which is a different thing."
    ],
    [
     "A",
     "E que lles diría aos que nos escoitan?",
     "And what would you say to our listeners?"
    ],
    [
     "B",
     "Que non deixen o seu medicamento por culpa dun titular.",
     "Not to give up their medicine because of a headline."
    ]
   ],
   "qs": [
    {
     "q": "What does the study suggest?",
     "a": [
      "that the medicine helps",
      "the medicine helps"
     ]
    },
    {
     "q": "Why is the doctor cautious?",
     "a": [
      "only thirty people took part",
      "there were only thirty people",
      "only 30 people took part"
     ]
    },
    {
     "q": "What should listeners not do because of a headline?",
     "a": [
      "stop their medicine",
      "give up their medicine",
      "stop taking their medicine"
     ]
    }
   ]
  },
  "text": {
   "title": "Tres titulares e un café",
   "kind": "Opinion",
   "paras": [
    [
     "Imaxina un estudo e tres titulares. «O café cura a tristeza», afirma o primeiro. «O café podería axudar contra a tristeza», apunta o segundo. «Os expertos rexeitan un estudo sobre o café», di o terceiro.",
     "Imagine one study and three headlines. “Coffee cures sadness,” states the first. “Coffee could help against sadness,” notes the second. “Experts reject a study on coffee,” says the third."
    ],
    [
     "Que dicía en realidade o estudo? Que, segundo unha enquisa, as persoas que toman café todas as mañás se senten un pouco mellor. Os autores non conclúen que o café sexa a causa: só suxiren que paga a pena investigalo.",
     "What did the study really say? That, according to a survey, people who drink coffee every morning feel a little better. The authors do not conclude that coffee is the cause: they only suggest that it is worth investigating."
    ],
    [
     "Quen le só o titular non aprende nada do café, pero si do xornal. Por iso convén preguntarse sempre quen demostra, quen suxire e quen, simplemente, quere vender.",
     "Whoever reads only the headline learns nothing about coffee, but does learn something about the newspaper. That is why it is always worth asking who proves, who suggests and who simply wants to sell."
    ]
   ],
   "qs": [
    {
     "q": "Which headline is closest to the study?",
     "a": [
      "the second",
      "the second one",
      "second"
     ]
    },
    {
     "q": "What was the study based on?",
     "a": [
      "a survey",
      "survey"
     ]
    },
    {
     "q": "What does a reader of headlines learn about, according to the writer?",
     "a": [
      "the newspaper",
      "newspapers"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Non só… senón tamén: building a persuasive argument",
  "goal": "Shape an argument with paired structures that correct, add, balance and set limits.",
  "can": [
   "I can correct a claim with senón and add to it with non só … senón tamén.",
   "I can balance two elements with tanto … coma and link two changes with canto máis … máis.",
   "I can limit or concede with a non ser que and mesmo se."
  ],
  "words": [
   [
    "non só",
    "not only",
    "conj"
   ],
   [
    "senón",
    "but (rather)",
    "conj"
   ],
   [
    "canto máis",
    "the more",
    "conj"
   ],
   [
    "a non ser que",
    "unless",
    "conj"
   ],
   [
    "mesmo se",
    "even if",
    "conj"
   ],
   [
    "inútil",
    "useless",
    "adj"
   ],
   [
    "prexudicial",
    "harmful",
    "adj"
   ],
   [
    "obedecer",
    "to obey",
    "v"
   ],
   [
    "a regra",
    "the rule",
    "n"
   ],
   [
    "a raíz",
    "the root",
    "n"
   ],
   [
    "inalterable",
    "unchanged, unalterable",
    "adj"
   ],
   [
    "o mamífero",
    "the mammal",
    "n"
   ],
   [
    "a présa",
    "the haste, the hurry",
    "n"
   ],
   [
    "o costume",
    "the habit, the custom",
    "n"
   ],
   [
    "o autor",
    "the author",
    "n"
   ],
   [
    "paga a pena",
    "it is worth it",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Non só … senón, tanto … coma, canto máis … máis",
   "summary": "Paired words prepare the reader for the second half: Este libro non só é inútil senón que é incluso prexudicial means “This book is not only useless but even harmful”.",
   "body": [
    "**Senón** replaces what you have just denied: Estes non son peixes, **senón** mamíferos. (These aren’t fish but mammals.) Use **pero** when both halves remain true: O teatro do centro é vello, **pero** non está nada mal. (The theatre in the centre is old but it is not bad.)",
    "**Non só … senón tamén** raises the stakes: … serían capaces de esmagar **non só** as follas, **senón tamén** pólas e raíces moi duras. (would have been able to crush not only leaves but even very tough branches and roots.) Before a clause with its own verb, it becomes **senón que**: Este libro **non só** é inútil **senón que** é incluso prexudicial.",
    "**Tanto … coma** gives two elements equal weight, and two subjects take a plural verb: Está previsto que **tanto** o golf **coma** o rugby **volvan** formar parte dos Xogos Olímpicos. (Both golf and rugby are set to return to the Olympic Games.)",
    "**Canto máis … máis** ties two changes together: **Canto máis** temos, **máis** queremos. (The more we have, the more we want.) With an open condition the first verb is subjunctive: **Canto máis** baixo **sexa** o número Rossby, **menor** actividade terá a estrela …",
    "A strong argument also marks its limits. **A non ser que** + subjunctive names the exception: **A non ser que** un **sexa** diplomático … (Unless you are a diplomat …) **Mesmo se** grants a point without giving way: **Mesmo se** o seu estado físico varía, o seu estado químico permanece inalterable. (Even if its physical state varies, its chemical state remains the same.)"
   ],
   "ex": [
    [
     "Estes non son peixes, senón mamíferos.",
     "These aren’t fish but mammals."
    ],
    [
     "Este libro non só é inútil senón que é incluso prexudicial.",
     "This book is not only useless but even harmful."
    ],
    [
     "Os dentes dos tricerátops serían capaces de esmagar non só as follas, senón tamén pólas e raíces moi duras.",
     "A triceratops’ teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "Está previsto que tanto o golf coma o rugby volvan formar parte dos Xogos Olímpicos.",
     "Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "Canto máis temos, máis queremos.",
     "The more we have, the more we want."
    ],
    [
     "Mesmo se o seu estado físico varía, o seu estado químico permanece inalterable.",
     "Even if its physical state varies, its chemical state remains the same."
    ]
   ],
   "drills": [
    [
     "Say in Galician: These aren’t fish but mammals.",
     [
      "Estes non son peixes, senón mamíferos."
     ]
    ],
    [
     "Say in Galician: The more we have, the more we want.",
     [
      "Canto máis temos, máis queremos."
     ]
    ],
    [
     "Say in Galician: This book is not only useless but even harmful. (use incluso)",
     [
      "Este libro non só é inútil senón que é incluso prexudicial."
     ]
    ],
    [
     "Say in Galician: There is nothing to do but obey the rules. (begin with Non hai nada)",
     [
      "Non hai nada que facer senón obedecer as regras."
     ]
    ],
    [
     "Complete with ser: A non ser que un … diplomático, deberá presentar unha declaración da renda.",
     [
      "sexa"
     ]
    ],
    [
     "Complete with volver: Está previsto que tanto o golf coma o rugby … formar parte dos Xogos Olímpicos.",
     [
      "volvan"
     ]
    ]
   ],
   "mistake": [
    "Estes non son peixes, pero mamíferos.",
    "Estes non son peixes, senón mamíferos.",
    "After a negative that is being corrected, “but” is senón; pero would add a second statement, not a replacement."
   ]
  },
  "dialogue": {
   "title": "Un centro sen coches",
   "lines": [
    [
     "A",
     "Queren pechar o centro aos coches. Paréceme unha idea non só inútil, senón tamén prexudicial.",
     "They want to close the centre to cars. To me it seems not only a useless idea but also a harmful one."
    ],
    [
     "B",
     "Prexudicial para quen?",
     "Harmful for whom?"
    ],
    [
     "A",
     "Tanto para as tendas coma para os veciños. Canto máis lonxe quede o coche, menos xente virá.",
     "Both for the shops and for the residents. The further away the car is, the fewer people will come."
    ],
    [
     "B",
     "O mesmo dicían cando pecharon a nosa rúa, e hoxe hai máis tendas ca antes.",
     "They said the same when they closed our street, and today there are more shops than before."
    ],
    [
     "A",
     "Mesmo se tes razón, moita xente maior non pode vir a pé.",
     "Even if you are right, many older people cannot come on foot."
    ],
    [
     "B",
     "Por iso o autobús seguirá entrando. Non se trata de prohibir, senón de cambiar un costume.",
     "That is why the bus will keep coming in. It is not a matter of forbidding but of changing a habit."
    ],
    [
     "A",
     "Non me vas convencer, a non ser que pase un autobús cada dez minutos.",
     "You are not going to convince me unless there is a bus every ten minutes."
    ],
    [
     "B",
     "Entón xa estamos de acordo no máis importante: hai que mellorar o autobús.",
     "Then we already agree on the most important thing: the bus has to be improved."
    ]
   ],
   "qs": [
    {
     "q": "What evidence does B give?",
     "a": [
      "there are more shops on their street than before",
      "their street has more shops now",
      "more shops since their street was closed"
     ]
    },
    {
     "q": "Which group is A worried about?",
     "a": [
      "older people",
      "old people",
      "the elderly"
     ]
    },
    {
     "q": "What do they agree on in the end?",
     "a": [
      "the bus must be improved",
      "improving the bus",
      "that the bus has to be improved"
     ]
    }
   ]
  },
  "text": {
   "title": "Por que ler amodo",
   "kind": "Opinion",
   "paras": [
    [
     "Canto máis rápido lemos, menos lembramos. A culpa non é dos libros, senón da présa coa que pasamos dunha páxina a outra.",
     "The faster we read, the less we remember. The fault lies not with the books but with the haste with which we pass from one page to the next."
    ],
    [
     "Ler amodo non só nos axuda a entender, senón que nos obriga a discutir co autor. Tanto a novela máis sinxela coma o texto máis difícil cambian cando os lemos por segunda vez.",
     "Reading slowly not only helps us to understand but forces us to argue with the author. Both the simplest novel and the most difficult text change when we read them for the second time."
    ],
    [
     "Dirán que non temos tempo. Mesmo se iso é certo, paga a pena escoller: a non ser que un lea só para dicir que leu, un bo libro ao mes vale máis ca dez mal lidos.",
     "People will say that we have no time. Even if that is true, it is worth choosing: unless one reads only to say that one has read, one good book a month is worth more than ten badly read."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer blame for our forgetting?",
     "a": [
      "haste",
      "our haste",
      "hurry"
     ]
    },
    {
     "q": "What does slow reading force us to do?",
     "a": [
      "argue with the author",
      "to argue with the author",
      "discuss with the author"
     ]
    },
    {
     "q": "How does the writer answer the point about time?",
     "a": [
      "one good book is worth more than ten badly read",
      "it is worth choosing",
      "choose fewer books"
     ]
    }
   ]
  }
 }
]);
