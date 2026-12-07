import { advBlock } from './_adv.js';

// Dutch B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NL_5 = advBlock('nl', 52, [
 {
  "level": "A2",
  "title": "Er hangt een klok aan de muur: things at home",
  "goal": "Say where things are at home with staan, liggen, hangen and zitten.",
  "can": [
   "I can say where something is: Mijn auto staat in de garage., Mijn rugzak ligt op tafel.",
   "I can say what there is in a room with er: Er hangt een klok aan de muur.",
   "I can ask about things I have lost: Waar zijn mijn sleutels?"
  ],
  "words": [
   [
    "staan",
    "to stand; to be (of upright things)",
    "v"
   ],
   [
    "liggen",
    "to lie; to be (of flat things)",
    "v"
   ],
   [
    "hangen",
    "to hang",
    "v"
   ],
   [
    "de muur",
    "the wall",
    "n"
   ],
   [
    "de tafel",
    "the table",
    "n"
   ],
   [
    "de kast",
    "the cupboard, the bookcase",
    "n"
   ],
   [
    "de klok",
    "the clock",
    "n"
   ],
   [
    "de sleutel",
    "the key",
    "n"
   ],
   [
    "de keuken",
    "the kitchen",
    "n"
   ],
   [
    "de slaapkamer",
    "the bedroom",
    "n"
   ],
   [
    "de badkamer",
    "the bathroom",
    "n"
   ],
   [
    "de tuin",
    "the garden",
    "n"
   ],
   [
    "de buurman",
    "the (male) neighbour",
    "n"
   ],
   [
    "verhuizen",
    "to move house",
    "v"
   ]
  ],
  "grammar": {
   "title": "Where things are: staan, liggen, hangen, zitten",
   "summary": "Dutch often says how a thing is placed where English just says “is”: Er ligt een boek op tafel. (A book is on the table.)",
   "body": [
    "English says a clock or a book “is” somewhere. Dutch often chooses a verb that shows how the thing is placed. **Staan** is for things that stand, such as cars and bikes: “Mijn auto **staat** in de garage.”, “Er **stond** een oude fiets tegen de muur van de garage.”",
    "**Liggen** is for things that lie: “Er **ligt** een boek op tafel.”, “Mijn rugzak **ligt** op tafel.” **Hangen** is for things that hang: “Er **hangt** een klok aan de muur.” Notice **aan** de muur for “on the wall”, but **op** tafel for “on the table”.",
    "**Zitten** is used here for things inside something: “Waar zijn mijn sleutels?” “Ze **zitten** in mijn handtas.” In the same way: “Er **zit** geen water in de emmer.” (There’s no water in the bucket.)",
    "To say that there is something somewhere, start with **er**: “**Er** hangt een klok aan de muur.” When you talk about a thing your listener already knows, start with that thing: “**Mijn auto** staat in de garage.” You will also hear plain **is**: “Er **is** een kat in de keuken.”",
    "The verb matches the thing: one book **ligt**, more things **liggen**: “Op mijn bed **liggen** nog wat kleren.” (There are still some clothes on top of my bed.) In the past, say **stond**, **lag**, **hing**: “Er **hing** een lamp boven de tafel.”"
   ],
   "ex": [
    [
     "Er hangt een klok aan de muur.",
     "There is a clock on the wall."
    ],
    [
     "Er ligt een boek op tafel.",
     "A book is on the table."
    ],
    [
     "Mijn auto staat in de garage.",
     "My car is in the garage."
    ],
    [
     "“Waar zijn mijn sleutels?” “Ze zitten in mijn handtas.”",
     "\"Where are my keys?\" \"They are in my handbag.\""
    ],
    [
     "Er hing een lamp boven de tafel.",
     "There was a lamp hanging above the table."
    ],
    [
     "Er stond een oude fiets tegen de muur van de garage.",
     "There was an old bicycle leaning against the wall of the garage."
    ]
   ],
   "drills": [
    [
     "Say in Dutch (with hangen): There is a clock on the wall.",
     [
      "Er hangt een klok aan de muur."
     ]
    ],
    [
     "Say in Dutch (with er and liggen): A book is on the table.",
     [
      "Er ligt een boek op tafel.",
      "Er ligt een boek op de tafel."
     ]
    ],
    [
     "Say in Dutch (with staan): My car is in the garage.",
     [
      "Mijn auto staat in de garage."
     ]
    ],
    [
     "Say in Dutch (with liggen; backpack = de rugzak): My backpack is on the table.",
     [
      "Mijn rugzak ligt op tafel.",
      "Mijn rugzak ligt op de tafel."
     ]
    ],
    [
     "Say in Dutch (with er and zitten; bucket = de emmer): There’s no water in the bucket.",
     [
      "Er zit geen water in de emmer."
     ]
    ],
    [
     "Say in Dutch (with er): There was a lamp hanging above the table.",
     [
      "Er hing een lamp boven de tafel."
     ]
    ]
   ],
   "mistake": [
    "Er hangt een klok op de muur.",
    "Er hangt een klok aan de muur.",
    "A thing that hangs on a wall hangs aan de muur; op is the word in op tafel, where a thing lies on top."
   ]
  },
  "dialogue": {
   "title": "Waar zijn mijn sleutels?",
   "lines": [
    [
     "A",
     "Waar zijn mijn sleutels?",
     "Where are my keys?"
    ],
    [
     "B",
     "Liggen ze niet op tafel?",
     "Aren’t they on the table?"
    ],
    [
     "A",
     "Nee, daar ligt alleen een boek.",
     "No, there’s only a book there."
    ],
    [
     "B",
     "Hangen ze niet aan de muur?",
     "Aren’t they hanging on the wall?"
    ],
    [
     "A",
     "Nee, daar hangt alleen de klok.",
     "No, only the clock is hanging there."
    ],
    [
     "B",
     "Heb je onder de tafel gekeken?",
     "Did you look under the table?"
    ],
    [
     "A",
     "Ja. Wacht even! Ze zitten in mijn jas.",
     "Yes. Hang on! They’re in my coat."
    ],
    [
     "B",
     "Goed zo. De auto staat in de garage.",
     "Good. The car is in the garage."
    ]
   ],
   "qs": [
    {
     "q": "What is on the table?",
     "a": [
      "a book",
      "only a book"
     ]
    },
    {
     "q": "Where are the keys?",
     "a": [
      "in the coat",
      "in A’s coat",
      "in his coat",
      "in her coat"
     ]
    },
    {
     "q": "Where is the car?",
     "a": [
      "in the garage",
      "the garage"
     ]
    }
   ]
  },
  "text": {
   "title": "Ons nieuwe huis",
   "kind": "Story",
   "paras": [
    [
     "We zijn vorig jaar verhuisd. Ons nieuwe huis is niet groot, maar het heeft twee slaapkamers, een keuken en een badkamer. In de tuin staat een oude boom.",
     "We moved last year. Our new house is not big, but it has two bedrooms, a kitchen and a bathroom. There is an old tree in the garden."
    ],
    [
     "In de keuken staat een grote tafel. Boven de tafel hangt een lamp en aan de muur hangt een klok. Er ligt altijd een krant op tafel.",
     "There is a big table in the kitchen. A lamp hangs above the table and there is a clock on the wall. There is always a newspaper on the table."
    ],
    [
     "Tom is onze buurman. Gisteren stond hij met zijn hond voor de deur. “Mijn sleutels liggen thuis op tafel en mijn deur is dicht!” zei hij. Dus Tom dronk koffie in onze keuken en zijn hond lag onder de tafel.",
     "Tom is our neighbour. Yesterday he was standing at the door with his dog. “My keys are at home on the table and my door is shut!” he said. So Tom drank coffee in our kitchen and his dog lay under the table."
    ]
   ],
   "qs": [
    {
     "q": "What is in the garden?",
     "a": [
      "an old tree",
      "a tree"
     ]
    },
    {
     "q": "What hangs on the kitchen wall?",
     "a": [
      "a clock",
      "the clock"
     ]
    },
    {
     "q": "Why could Tom not get into his house?",
     "a": [
      "his keys were inside",
      "his keys were at home on the table",
      "his keys were on the table and the door was shut"
     ]
    },
    {
     "q": "Where was the dog?",
     "a": [
      "under the table",
      "under the kitchen table"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your room or your home for a friend who has never seen it (6–8 sentences). Say which rooms there are and where five things are.",
   "sub": "Uses staan, liggen and hangen for different things, at least one sentence with er, and says what you think of your home.",
   "use": [
    "de muur",
    "de slaapkamer",
    "de kast"
   ],
   "model": [
    "Ik woon in een klein huis met een tuin. Beneden zijn de keuken en de woonkamer, en boven zijn de badkamer en de slaapkamer. In de slaapkamer staat een groot bed en aan de muur hangt een klok. Mijn boeken staan in de kast, maar er liggen ook altijd boeken op mijn bed. In de woonkamer staat een oude tafel met vier stoelen. Mijn fiets staat in de tuin. Ik vind mijn huis gezellig.",
    "Each thing gets the verb that fits it (staan, hangen, liggen), and some sentences start with the place so that they do not all sound the same."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ze vroeg of …: reporting questions, requests and advice",
  "goal": "Report what someone asked, requested, ordered or advised, choosing between of, a question word, om … te and dat … moest.",
  "can": [
   "I can report a question: Ze vroeg mij of ze kon telefoneren.; Ik vroeg Tom wat er aan de hand was.",
   "I can report a request or advice: Tom vroeg me om langs te komen.; De dokter adviseerde mijn vader om te stoppen met roken.",
   "I can report an instruction with zei dat … moest: Tom zei tegen Mary dat ze dat zo snel mogelijk moest doen."
  ],
  "words": [
   [
    "zich afvragen",
    "to wonder",
    "v"
   ],
   [
    "antwoorden",
    "to answer, to reply",
    "v"
   ],
   [
    "aanraden",
    "to advise, to recommend",
    "v"
   ],
   [
    "waarschuwen",
    "to warn",
    "v"
   ],
   [
    "overwerken",
    "to work late, to work overtime",
    "v"
   ],
   [
    "weigeren",
    "to refuse",
    "v"
   ],
   [
    "toegeven",
    "to admit",
    "v"
   ],
   [
    "bevelen",
    "to order, to command",
    "v"
   ],
   [
    "ondertekenen",
    "to sign",
    "v"
   ],
   [
    "afwijzen",
    "to turn down, to reject",
    "v"
   ],
   [
    "het voorstel",
    "the proposal",
    "n"
   ],
   [
    "het verzoek",
    "the request",
    "n"
   ],
   [
    "het rooster",
    "the schedule",
    "n"
   ],
   [
    "van tevoren",
    "in advance",
    "adv"
   ],
   [
    "zo snel mogelijk",
    "as soon as possible",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reported questions, requests, orders and advice",
   "summary": "A reported yes/no question takes of, with the verb at the end: Ze vroeg mij of ze kon telefoneren. (She asked me if she could use the phone.)",
   "body": [
    "**Yes/no questions** become a clause with **of**, and its verbs go to the end: “Ze vroeg mij **of** ze **kon** telefoneren.” The same pattern reports your own doubts with **zich afvragen**: “Ik vroeg me af **of** je vandaag **zou** komen opdagen.” (I was wondering if you were going to show up today.)",
    "**Questions with a question word** keep that word as the link, and the verb again goes to the end: “Ik vroeg Tom **wat** er aan de hand **was**.” Compare the direct question, where the verb comes second: Wat **is** er aan de hand?",
    "**Requests** use **vragen om … te**: “Tom vroeg me **om** langs **te** komen.” A request can also be reported as a question with **of … wilde**. “Tom vroeg Mary **of** ze zijn dochter rijles **wilde** geven.” is in English “Tom asked Mary to teach his daughter how to drive”: the form is a question, the meaning is a request.",
    "**Orders and instructions** are often reported with **zei dat … moest**: “Tom zei tegen Mary **dat** ze dat zo snel mogelijk **moest** doen.” (Tom told Mary to do that as soon as possible.) In the same way Dutch says “Ze zei dat ik het **aan niemand moest** vertellen” for “She told me not to tell anyone”. With **bevelen** the infinitive follows with **te**: “Hij beval me op **te** staan.”",
    "**Advice** follows the request pattern: “De dokter adviseerde mijn vader **om te** stoppen met roken.” The verb you choose shows how you understood the words: **vroeg** presents them as a request, **adviseerde** as advice, and **zei dat … moest** or **beval** as something the other person had to do."
   ],
   "ex": [
    [
     "Ze vroeg mij of ze kon telefoneren.",
     "She asked me if she could use the phone."
    ],
    [
     "Ik vroeg Tom wat er aan de hand was.",
     "I asked Tom what was going on."
    ],
    [
     "Tom vroeg Mary of ze zijn dochter rijles wilde geven.",
     "Tom asked Mary to teach his daughter how to drive."
    ],
    [
     "Tom zei tegen Mary dat ze dat zo snel mogelijk moest doen.",
     "Tom told Mary to do that as soon as possible."
    ],
    [
     "De dokter adviseerde mijn vader om te stoppen met roken.",
     "The doctor advised my father to give up smoking."
    ],
    [
     "Ik vroeg me af of je vandaag zou komen opdagen.",
     "I was wondering if you were going to show up today."
    ]
   ],
   "drills": [
    [
     "Say in Dutch (with telefoneren): She asked me if she could use the phone.",
     [
      "Ze vroeg mij of ze kon telefoneren.",
      "Ze vroeg me of ze kon telefoneren."
     ]
    ],
    [
     "Say in Dutch: I asked Tom what was going on.",
     [
      "Ik vroeg Tom wat er aan de hand was.",
      "Ik vroeg aan Tom wat er aan de hand was."
     ]
    ],
    [
     "Say in Dutch (with om … te and langskomen): Tom asked me to drop by.",
     [
      "Tom vroeg me om langs te komen.",
      "Tom vroeg mij om langs te komen."
     ]
    ],
    [
     "Say in Dutch (with adviseren): The doctor advised my father to give up smoking.",
     [
      "De dokter adviseerde mijn vader om te stoppen met roken.",
      "De dokter adviseerde mijn vader te stoppen met roken."
     ]
    ],
    [
     "Say in Dutch (with zei tegen … dat … moest): Tom told Mary to do that as soon as possible.",
     [
      "Tom zei tegen Mary dat ze dat zo snel mogelijk moest doen."
     ]
    ],
    [
     "Say in Dutch (with zich afvragen): We all wondered where Tom was.",
     [
      "We vroegen ons allemaal af waar Tom was.",
      "Wij vroegen ons allemaal af waar Tom was."
     ]
    ]
   ],
   "mistake": [
    "Ze vroeg mij als ze kon telefoneren.",
    "Ze vroeg mij of ze kon telefoneren.",
    "After vragen, English “if” means “whether”, and that is of. Als introduces a condition: Als ik jou was …"
   ]
  },
  "dialogue": {
   "title": "Wat zei de baas?",
   "lines": [
    [
     "A",
     "Wat is er aan de hand?",
     "What’s going on?"
    ],
    [
     "B",
     "De baas vroeg me waarom mijn rapport nog niet klaar was.",
     "The boss asked me why my report wasn’t finished yet."
    ],
    [
     "A",
     "En wat heb je geantwoord?",
     "And what did you answer?"
    ],
    [
     "B",
     "Ik heb toegegeven dat ik het vergeten was.",
     "I admitted that I had forgotten it."
    ],
    [
     "A",
     "Zei hij dat je vanavond moest overwerken?",
     "Did he tell you to work late tonight?"
    ],
    [
     "B",
     "Nee, hij vroeg alleen of ik het morgen kon brengen.",
     "No, he only asked if I could bring it tomorrow."
    ],
    [
     "A",
     "Je had me moeten vragen om je te helpen.",
     "You should have asked me to help you."
    ],
    [
     "B",
     "Dat wilde ik, maar ik vroeg me af of je wel tijd had.",
     "I wanted to, but I wondered whether you had time."
    ]
   ],
   "qs": [
    {
     "q": "What did the boss want to know first?",
     "a": [
      "why the report was not finished",
      "why the report wasn’t ready",
      "why his report was not finished yet"
     ]
    },
    {
     "q": "What did B admit?",
     "a": [
      "forgetting the report",
      "that he had forgotten it",
      "that she had forgotten it",
      "he forgot it"
     ]
    },
    {
     "q": "Why did B not ask A for help?",
     "a": [
      "B was not sure A had time",
      "he wondered whether A had time",
      "she wondered if A had time"
     ]
    }
   ]
  },
  "text": {
   "title": "Een vreemd verzoek",
   "kind": "Story",
   "paras": [
    [
     "Vorige week kreeg Maria een brief van haar buurman. Hij vroeg of ze haar tuin wilde verkopen. Hij schreef ook dat ze zo snel mogelijk moest antwoorden.",
     "Last week Maria got a letter from her neighbour. He asked if she wanted to sell her garden. He also wrote that she had to answer as soon as possible."
    ],
    [
     "Maria vroeg zich af waarom hij zo'n haast had. Haar broer raadde haar aan om eerst met een advocaat te praten. Hij zei ook dat ze niets moest ondertekenen zonder het gelezen te hebben.",
     "Maria wondered why he was in such a hurry. Her brother advised her to talk to a lawyer first. He also told her not to sign anything without having read it."
    ],
    [
     "De advocaat waarschuwde haar: de prijs was veel te laag. Maria wees het verzoek dus af. Toen haar buurman vroeg waarom, gaf ze toe dat het haar niet om het geld ging. Ze hield gewoon van haar tuin.",
     "The lawyer warned her: the price was much too low. So Maria turned down the request. When her neighbour asked why, she admitted that it was not about the money for her. She simply loved her garden."
    ]
   ],
   "qs": [
    {
     "q": "What did the neighbour want Maria to do?",
     "a": [
      "sell her garden",
      "sell him her garden",
      "to sell the garden"
     ]
    },
    {
     "q": "What was she not to do without reading it first?",
     "a": [
      "sign anything",
      "sign a document",
      "to sign something"
     ]
    },
    {
     "q": "What was the lawyer’s objection?",
     "a": [
      "the price was too low",
      "the price was much too low",
      "too low a price"
     ]
    },
    {
     "q": "What was Maria’s own reason for refusing?",
     "a": [
      "she loved her garden",
      "she simply loved her garden",
      "she loves her garden"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A manager phoned while your colleague Tom was out. Write Tom a message (100–150 words) reporting what the manager asked, requested and advised, and how you answered.",
   "sub": "At least one reported question with of, one with a question word, one request or piece of advice with om … te, and a clear next step for Tom.",
   "use": [
    "het rooster",
    "het voorstel",
    "van tevoren"
   ],
   "model": [
    "Beste Tom, vanmorgen belde de manager. Hij vroeg of we de vergadering op vrijdag konden houden. Ik vroeg hem waarom dat nodig was. Hij antwoordde dat twee collega's ziek waren en vroeg ons om het rooster te veranderen. Ik heb gezegd dat ik het voorstel goed vond, maar dat jij vrijdag pas om twee uur kunt komen. Hij raadde ons aan om van tevoren een lijst met vragen te maken. Ik heb beloofd dat we dat morgen doen. Kun jij het rooster aanpassen en me vanavond laten weten of dat lukt? Dan begin ik alvast met de vragen. Groetjes, Sanne",
    "Each reporting verb (vroeg of, vroeg waarom, vroeg om … te, antwoordde dat, raadde aan om … te) tells Tom whether he is reading a question, a request, an answer or advice."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hierdoor, wat, die van: holding a text together",
  "goal": "Link sentences and paragraphs by pointing back, substituting and leaving out, instead of repeating nouns.",
  "can": [
   "I can comment on a whole statement with wat: Hij zei niets, wat haar boos maakte.",
   "I can replace a noun with die van or dat van and leave out what is understood: ik in januari, hij in december.",
   "I can point back and judge at the same time: Een dergelijke reactie is niet gerechtvaardigd.; Dat berust echter op een misvatting."
  ],
  "words": [
   [
    "hierdoor",
    "because of this, as a result",
    "adv"
   ],
   [
    "daarbij",
    "in the process; in doing so",
    "adv"
   ],
   [
    "dergelijke",
    "such, of that kind",
    "adj"
   ],
   [
    "de misvatting",
    "the misconception",
    "n"
   ],
   [
    "dat berust op",
    "that rests on, that is based on",
    "phrase"
   ],
   [
    "gerechtvaardigd",
    "justified, warranted",
    "adj"
   ],
   [
    "ervoor zorgen dat",
    "to ensure that, to see to it that",
    "phrase"
   ],
   [
    "namelijk",
    "you see; for (gives the reason)",
    "adv"
   ],
   [
    "zich aanpassen",
    "to adapt, to adjust",
    "v"
   ],
   [
    "de gewoonte",
    "the habit",
    "n"
   ],
   [
    "kwijtraken",
    "to lose",
    "v"
   ],
   [
    "terugkeren",
    "to return",
    "v"
   ],
   [
    "begripvol",
    "understanding, sympathetic",
    "adj"
   ],
   [
    "heimwee hebben",
    "to be homesick",
    "phrase"
   ],
   [
    "de vreemdeling",
    "the stranger, the foreigner",
    "n"
   ],
   [
    "eenzaam",
    "lonely",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cohesion: hierdoor, wat, die van and leaving words out",
   "summary": "Wat after a comma can refer to everything just said: Hij zei niets, wat haar boos maakte. (He said nothing, which made her angry.)",
   "body": [
    "Words with **hier-** and **daar-** can pick up a whole sentence. In the tax example below, **hierdoor** stands for the entire previous statement, that income tax is levied at two levels, and presents it as the cause of what follows. It opens the sentence, so the verb comes next: **hierdoor kunnen** de tarieven … verschillen. Inside a clause the same kind of word points back more quietly: “Het antwoord **daarop** is ja.” (The answer to that is yes.)",
    "**Wat** after a comma comments on the whole clause before it, and its own verb goes to the end: “Hij zei niets, **wat** haar boos **maakte**.” No single noun made her angry; his silence did. Writers use it to add a consequence: “Eenzame mensen zijn vaak bang om anderen te ontmoeten, **wat ervoor zorgt dat** ze altijd eenzaam zullen blijven.”",
    "**Die van** and **dat van** save you from repeating a noun in a comparison. A de-word gives **die**: “De auto van Tom kost veel meer dan **die van** Maria.” A het-word gives **dat**: “Is het schoolsysteem van Boston anders dan **dat van** Chicago?”",
    "**Leaving out** is cohesion too. In “We zijn in hetzelfde jaar geboren: **ik in januari, hij in december**.” the verb is not repeated; the parallel halves let the reader supply it. **De ene … de andere** leaves out the noun: “Tom heeft twee katten. **De ene** is wit en **de andere** is zwart.”",
    "Pointing back can carry your **judgement**. In “Een **dergelijke reactie** is niet gerechtvaardigd.” the writer refers to something that was said or done, and the noun **reactie** sums it up for the reader. Compare a sentence from an article about a popular belief: “**Dat berust** echter **op een misvatting**.” It refers to the belief and rejects it in the same breath. When you read, ask what the pointing word refers to and what label the writer has put on it."
   ],
   "ex": [
    [
     "Hij zei niets, wat haar boos maakte.",
     "He said nothing, which made her angry."
    ],
    [
     "In bepaalde federale landen, waaronder de VS en Canada, wordt de inkomstenbelasting zowel op federaal als plaatselijk niveau geheven. Hierdoor kunnen de toepasselijke tarieven en schijven erg verschillen tussen regio's.",
     "In some federal countries, such as the United States and Canada, income tax is levied both at the federal level and at the local level, so the rates and brackets can vary from region to region."
    ],
    [
     "Eenzame mensen zijn vaak bang om anderen te ontmoeten, wat ervoor zorgt dat ze altijd eenzaam zullen blijven.",
     "Lonely people tend to be afraid of meeting others, which ensures they will always be lonely."
    ],
    [
     "Is het schoolsysteem van Boston anders dan dat van Chicago?",
     "Is Boston's school system different from Chicago's?"
    ],
    [
     "We zijn in hetzelfde jaar geboren: ik in januari, hij in december.",
     "We were born in the same year: I in January, he in December."
    ],
    [
     "Een dergelijke reactie is niet gerechtvaardigd.",
     "Such a response is not warranted."
    ]
   ],
   "drills": [
    [
     "Say in Dutch, as one sentence: He said nothing, which made her angry.",
     [
      "Hij zei niets, wat haar boos maakte."
     ]
    ],
    [
     "Say in Dutch without repeating the noun (begin: De auto van Tom …): Tom’s car costs a lot more than Maria’s.",
     [
      "De auto van Tom kost veel meer dan die van Maria."
     ]
    ],
    [
     "Say in Dutch without repeating the noun (school system = het schoolsysteem): Is Boston’s school system different from Chicago’s?",
     [
      "Is het schoolsysteem van Boston anders dan dat van Chicago?"
     ]
    ],
    [
     "Say in Dutch, using the verb only once: We were born in the same year: I in January, he in December.",
     [
      "We zijn in hetzelfde jaar geboren: ik in januari, hij in december.",
      "Wij zijn in hetzelfde jaar geboren: ik in januari, hij in december."
     ]
    ],
    [
     "Say in Dutch (with dergelijke and reactie): Such a response is not warranted.",
     [
      "Een dergelijke reactie is niet gerechtvaardigd."
     ]
    ],
    [
     "Say in Dutch (one word for “to that”): The answer to that is yes.",
     [
      "Het antwoord daarop is ja."
     ]
    ]
   ],
   "mistake": [
    "Hij zei niets, dat haar boos maakte.",
    "Hij zei niets, wat haar boos maakte.",
    "Here the relative word refers to the whole statement (his silence), not to a het-noun, so it is wat, not dat."
   ]
  },
  "dialogue": {
   "title": "Weer thuis",
   "lines": [
    [
     "A",
     "Je bent nu drie maanden terug. Ben je er al aan gewend?",
     "You’ve been back for three months now. Are you used to it yet?"
    ],
    [
     "B",
     "Nee. In het buitenland hielp iedereen me, wat ik toen heel normaal vond.",
     "No. Abroad everyone helped me, which I thought quite normal at the time."
    ],
    [
     "A",
     "En hier niet?",
     "And not here?"
    ],
    [
     "B",
     "Hier denkt niemand dat ik me weer moet aanpassen. Hierdoor voel ik me soms een vreemdeling in mijn eigen stad.",
     "Nobody here thinks I need to adapt again. Because of this I sometimes feel like a stranger in my own city."
    ],
    [
     "A",
     "Heb je heimwee?",
     "Are you homesick?"
    ],
    [
     "B",
     "Een beetje wel. Mijn baan daar was interessanter dan die van nu.",
     "A little, yes. My job there was more interesting than my present one."
    ],
    [
     "A",
     "Veel mensen denken dat terugkeren makkelijk is.",
     "Many people think that returning is easy."
    ],
    [
     "B",
     "Dat berust op een misvatting. Vertrekken is makkelijk, terugkeren niet.",
     "That rests on a misconception. Leaving is easy, returning isn’t."
    ]
   ],
   "qs": [
    {
     "q": "What did B find quite normal while abroad?",
     "a": [
      "that everyone helped",
      "everyone helping",
      "that everybody helped B",
      "being helped by everyone"
     ]
    },
    {
     "q": "What does “die van nu” refer to?",
     "a": [
      "B’s present job",
      "the job B has now",
      "his current job",
      "her current job"
     ]
    },
    {
     "q": "“Vertrekken is makkelijk, terugkeren niet.” What is B saying about returning?",
     "a": [
      "it is not easy",
      "that it is not easy",
      "returning is not easy",
      "it isn’t easy",
      "it is hard"
     ]
    }
   ]
  },
  "text": {
   "title": "De tweede cultuurshock",
   "kind": "Article",
   "paras": [
    [
     "Wie naar het buitenland verhuist, verwacht problemen. Wie na een paar jaar terugkeert, verwacht die niet. Dat je thuis niets meer hoeft te leren, berust echter op een misvatting.",
     "People who move abroad expect problems. People who return after a few years do not expect them. The idea that you have nothing left to learn at home, however, rests on a misconception."
    ],
    [
     "Reizigers die zich gemakkelijk aan nieuwe culturen aanpassen, hebben soms juist moeite om zich weer aan te passen aan hun eigen cultuur. Ze hebben namelijk nieuwe gewoonten gekregen en zijn daarbij enkele oude kwijtgeraakt. Hierdoor lijkt hun eigen stad opeens vreemd.",
     "Travellers who had an easy time adjusting to the new culture sometimes have a particularly hard time readjusting to their native culture. They have, you see, picked up new habits and lost some old ones in the process. As a result their own city suddenly seems strange."
    ],
    [
     "In het buitenland zijn mensen vaak begripvol: ze weten dat een vreemdeling tijd nodig heeft. Thuis denkt niemand daaraan, wat ervoor zorgt dat een reiziger zich juist daar eenzaam kan voelen. De ene cultuurshock herkent iedereen, de andere bijna niemand.",
     "Abroad, people are often understanding: they know that a stranger needs time. At home nobody thinks of that, which means that a traveller can feel lonely there of all places. One culture shock is recognised by everyone, the other by almost no one."
    ]
   ],
   "qs": [
    {
     "q": "In the first paragraph, what does “die” in “verwacht die niet” refer to?",
     "a": [
      "problems",
      "the problems"
     ]
    },
    {
     "q": "In the second paragraph, “enkele oude” means “some old …” what?",
     "a": [
      "habits",
      "old habits",
      "gewoonten"
     ]
    },
    {
     "q": "In the third paragraph, what does nobody at home think of?",
     "a": [
      "that a stranger needs time",
      "that the traveller needs time",
      "that a returning traveller needs time"
     ]
    },
    {
     "q": "Which culture shock does almost nobody recognise?",
     "a": [
      "the shock of returning home",
      "returning home",
      "the second one",
      "coming home"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Van een mug een olifant: idioms that make your point",
  "goal": "Understand and use idioms and proverbs to judge, warn and criticise without saying everything literally.",
  "can": [
   "I can say that someone exaggerates or judges too quickly: Hij maakt van een mug een olifant.; te kort door de bocht",
   "I can fit an idiom into a longer sentence: De kwestie is voorlopig op de lange baan geschoven.",
   "I can work out what a speaker implies with a proverb: Waar rook is, is vuur."
  ],
  "words": [
   [
    "van een mug een olifant maken",
    "to make a mountain out of a molehill",
    "phrase"
   ],
   [
    "de spijker op zijn kop slaan",
    "to be exactly right",
    "phrase"
   ],
   [
    "twee vliegen in één klap slaan",
    "to kill two birds with one stone",
    "phrase"
   ],
   [
    "geen blad voor de mond nemen",
    "not to pull any punches",
    "phrase"
   ],
   [
    "op de lange baan schuiven",
    "to shelve, to leave in abeyance",
    "phrase"
   ],
   [
    "slapende honden wakker maken",
    "to wake sleeping dogs",
    "phrase"
   ],
   [
    "je kop in het zand steken",
    "to bury your head in the sand",
    "phrase"
   ],
   [
    "te kort door de bocht",
    "too hasty, unfair as a judgement",
    "phrase"
   ],
   [
    "de top van de ijsberg",
    "the tip of the iceberg",
    "phrase"
   ],
   [
    "een fluitje van een cent",
    "a piece of cake, something very easy",
    "phrase"
   ],
   [
    "andere koek",
    "a different kettle of fish",
    "phrase"
   ],
   [
    "waar rook is, is vuur",
    "where there’s smoke there’s fire",
    "phrase"
   ],
   [
    "onder de knie krijgen",
    "to master, to get the hang of",
    "phrase"
   ],
   [
    "de kwestie",
    "the matter, the question",
    "n"
   ],
   [
    "de uitdrukking",
    "the expression",
    "n"
   ],
   [
    "overdrijven",
    "to exaggerate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Idioms in a sentence: what moves and what stays fixed",
   "summary": "In an idiom the verb changes and the picture stays the same: Hij maakt van een mug een olifant. (He’s making a mountain out of a molehill.)",
   "body": [
    "Think of an idiom as a **fixed picture with a living verb**. The verb takes person, tense and position like any other verb, while the picture keeps its wording: Hij **maakt** van een mug een olifant; with the verb before its subject, **sla** je **twee vliegen in één klap**; and as an infinitive, om het Engels **onder de knie te krijgen**.",
    "When the verb stands at the end, the picture comes right before it. Look at “De kwestie is voorlopig **op de lange baan geschoven**.” The free information (**voorlopig**) comes earlier; nothing stands between **op de lange baan** and **geschoven**. The same holds for **onder de knie te krijgen**.",
    "“**Idiomatische uitdrukkingen kunnen zelden letterlijk worden vertaald**.” (Idiomatic expressions can seldom be translated word for word.) Dutch makes an elephant out of a mosquito where English makes a mountain out of a molehill, and an easy job is not a piece of cake but **een fluitje van een cent**, word for word “a little whistle of one cent”.",
    "An idiom carries an **attitude**. “Hij maakt van een mug een olifant. Dat typfoutje is echt niet zo erg als hij beweert.” does not just describe him; it dismisses his complaint. **Te kort door de bocht** (word for word “too short through the bend”) rejects a judgement about people in the example below. And “En dit rapport **neemt geen blad voor de mond**.” tells you how openly the report speaks, not what it says.",
    "A **proverb** leaves the conclusion to the listener. Someone who answers a rumour with “**Waar rook is, is vuur**.” has not said that the rumour is true, but you are meant to think so. “**Je moet geen slapende honden wakker maken**.” is advice to leave a subject alone, without saying who the dogs are."
   ],
   "ex": [
    [
     "Hij maakt van een mug een olifant. Dat typfoutje is echt niet zo erg als hij beweert.",
     "He's making a mountain out of a molehill. That typo really isn't as bad as he claims."
    ],
    [
     "Als je het geel verft, sla je twee vliegen in één klap: én het valt goed op, én je bespaart geld omdat je verf kunt gebruiken die je al in huis hebt.",
     "If you paint it yellow, you'll kill two birds with one stone: it'll stand out, and you'll save money because you can use paint you already have."
    ],
    [
     "De kwestie is voorlopig op de lange baan geschoven.",
     "The question is left in abeyance."
    ],
    [
     "Het is te kort door de bocht om alle jongeren als mogelijke onruststokers te stereotyperen.",
     "It's unfair to stereotype all young people as potential troublemakers."
    ],
    [
     "Het zal je veel tijd kosten om het Engels onder de knie te krijgen.",
     "English will take you a long time to master."
    ],
    [
     "Je slaat de spijker op z'n kop.",
     "You're exactly right."
    ]
   ],
   "drills": [
    [
     "Tell a friend, with the idiom about a nail: You’re exactly right.",
     [
      "Je slaat de spijker op z'n kop.",
      "Je slaat de spijker op zijn kop."
     ]
    ],
    [
     "Say with the idiom about a whistle (begin: Dat is …): That’s a piece of cake.",
     [
      "Dat is een fluitje van een cent."
     ]
    ],
    [
     "Warn someone politely (begin: Steek uw …): Don’t bury your head in the sand.",
     [
      "Steek uw kop niet in het zand."
     ]
    ],
    [
     "Say in Dutch (begin: Dit is …): This is the tip of the iceberg.",
     [
      "Dit is de top van de ijsberg."
     ]
    ],
    [
     "Give this advice with the Dutch idiom (begin: Je moet …): Let sleeping dogs lie.",
     [
      "Je moet geen slapende honden wakker maken."
     ]
    ],
    [
     "Say with an idiom that the matter has been shelved for now (begin: De kwestie is voorlopig …).",
     [
      "De kwestie is voorlopig op de lange baan geschoven."
     ]
    ]
   ],
   "mistake": [
    "Dat is een stuk taart.",
    "Dat is een fluitje van een cent.",
    "Translated word for word, the English idiom only means a real piece of cake. Dutch has its own picture."
   ]
  },
  "dialogue": {
   "title": "Na het rapport",
   "lines": [
    [
     "A",
     "Heb je het rapport over de klachten gelezen? Het neemt geen blad voor de mond.",
     "Have you read the report about the complaints? It doesn’t pull any punches."
    ],
    [
     "B",
     "Ik vind het overdreven. Eén boze brief, en ze maken van een mug een olifant.",
     "I think it’s exaggerated. One angry letter, and they make a mountain out of a molehill."
    ],
    [
     "A",
     "Eén brief? Dat is de top van de ijsberg. En waar rook is, is vuur.",
     "One letter? That’s the tip of the iceberg. And where there’s smoke there’s fire."
    ],
    [
     "B",
     "Toch is het te kort door de bocht om ons de schuld te geven.",
     "Still, it’s unfair to put the blame on us."
    ],
    [
     "A",
     "Dat zei je vorig jaar ook, en toen is de kwestie op de lange baan geschoven.",
     "You said that last year too, and then the matter was shelved."
    ],
    [
     "B",
     "Misschien wilde ik geen slapende honden wakker maken.",
     "Maybe I didn’t want to wake sleeping dogs."
    ],
    [
     "A",
     "Je slaat de spijker op z’n kop. We steken al jaren onze kop in het zand.",
     "You’re exactly right. We’ve been burying our heads in the sand for years."
    ],
    [
     "B",
     "Goed. Een brief schrijven is een fluitje van een cent. Het probleem oplossen is andere koek.",
     "All right. Writing a letter is a piece of cake. Solving the problem is a different kettle of fish."
    ]
   ],
   "qs": [
    {
     "q": "What does B mean by “van een mug een olifant”?",
     "a": [
      "they are exaggerating",
      "the problem is being exaggerated",
      "the report exaggerates",
      "it is an exaggeration"
     ]
    },
    {
     "q": "What does A imply with “de top van de ijsberg”?",
     "a": [
      "there are many more complaints",
      "there are more complaints",
      "the problem is much bigger",
      "the problem is bigger"
     ]
    },
    {
     "q": "What does B admit between the lines about last year?",
     "a": [
      "avoiding the problem",
      "that B avoided the problem",
      "that B did not want to stir up trouble",
      "B did not want to deal with it"
     ]
    },
    {
     "q": "According to B, what will be hard?",
     "a": [
      "solving the problem",
      "to solve the problem"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Eerlijk gezegd, kennelijk, merkwaardig genoeg: showing your stance",
  "goal": "Comment on your own statements: evaluate a fact, show that you are inferring, limit a claim or present it as obvious.",
  "can": [
   "I can open with a comment and keep the verb second: Eerlijk gezegd denk ik dat hij een goede baas is.",
   "I can tell a fact from an inference or a limited claim: Hij is kennelijk aan het liegen!; Voor zover ik weet, heeft Tom nooit iets illegaals gedaan.",
   "I can recognise when uiteraard and het spreekt voor zich dat present an opinion as beyond discussion."
  ],
  "words": [
   [
    "eerlijk gezegd",
    "frankly, to be honest",
    "phrase"
   ],
   [
    "jammer genoeg",
    "unfortunately",
    "phrase"
   ],
   [
    "merkwaardig genoeg",
    "curiously enough",
    "phrase"
   ],
   [
    "tot mijn spijt",
    "to my regret",
    "phrase"
   ],
   [
    "tot mijn verbazing",
    "to my surprise",
    "phrase"
   ],
   [
    "voor zover ik weet",
    "as far as I know",
    "phrase"
   ],
   [
    "strikt genomen",
    "strictly speaking",
    "phrase"
   ],
   [
    "het spreekt voor zich",
    "it goes without saying; it is self-explanatory",
    "phrase"
   ],
   [
    "uiteraard",
    "obviously, of course",
    "adv"
   ],
   [
    "kennelijk",
    "evidently, obviously",
    "adv"
   ],
   [
    "klaarblijkelijk",
    "clearly, obviously",
    "adv"
   ],
   [
    "wellicht",
    "maybe, perhaps",
    "adv"
   ],
   [
    "daadwerkelijk",
    "actually, really",
    "adv"
   ],
   [
    "ronduit",
    "downright",
    "adv"
   ],
   [
    "het gerucht",
    "the rumour",
    "n"
   ],
   [
    "ontslag nemen",
    "to resign",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Comment phrases: eerlijk gezegd, kennelijk, strikt genomen, uiteraard",
   "summary": "A comment phrase at the front counts as the first element, so the verb follows: Jammer genoeg is dat geen optie. (Unfortunately, that’s not an option.)",
   "body": [
    "**Position.** Put the comment first and the verb comes straight after it: “**Eerlijk gezegd denk** ik dat hij een goede baas is.”, “**Tot mijn verbazing waren** de deuren open.” You can also slip it into the middle, as an aside between commas (bracht, **merkwaardig genoeg**, weinig op) or without commas: “Fundamentele mensenrechten behoren **uiteraard** gerespecteerd te worden.”",
    "**Judging a fact or inferring one?** **Jammer genoeg**, **merkwaardig genoeg** and **tot mijn spijt** give your reaction to something you present as true: “**Tot mijn spijt** moet ik u mededelen dat uw sollicitatie geweigerd is.” (I regret to inform you that your application has been refused.) **Kennelijk** and **klaarblijkelijk** present a conclusion that seems plain from the signs: “Hij is **kennelijk** aan het liegen!” (He’s obviously lying!), “Tom verstaat **klaarblijkelijk** niet zo goed Frans.”",
    "**Limiting a claim.** “**Voor zover ik weet**, heeft Tom nooit iets illegaals gedaan.” defends Tom, but only up to the edge of what the speaker knows. “**Strikt genomen** zijn tomaten geen groenten. Het zijn vruchten.” is correct by definition, and quietly admits that in everyday life people see it differently.",
    "**Presenting something as obvious.** “**Het spreekt voor zich dat** onze plannen afhangen van het weer.” treats the statement as shared ground, and so does **uiteraard** (“**Uiteraard** was ik bang.”, Obviously, I was scared). That is fair when the ground really is shared, and a persuasive trick when it is not: as a reader, stop there and ask whether you agree.",
    "**Turning the volume up or down.** **Ronduit** removes all softness: “Dat is **ronduit** gevaarlijk.” (That’s downright dangerous.) **Wellicht** does the opposite. “Denk je niet dat het **wellicht** een beetje zwaar is?” looks like a question about a possibility; with **denk je niet** and **een beetje** around it, the listener can hear a polite objection."
   ],
   "ex": [
    [
     "Eerlijk gezegd denk ik dat hij een goede baas is.",
     "Frankly speaking, I think he's a good boss."
    ],
    [
     "De achtergrondcheck op Tom bracht, merkwaardig genoeg, weinig op.",
     "The background check on Tom turned up suspiciously little."
    ],
    [
     "Tom verstaat klaarblijkelijk niet zo goed Frans.",
     "Tom clearly doesn't understand French very well."
    ],
    [
     "Voor zover ik weet, heeft Tom nooit iets illegaals gedaan.",
     "As far as I know, Tom has never done anything illegal."
    ],
    [
     "Het spreekt voor zich dat onze plannen afhangen van het weer.",
     "It goes without saying that our plans depend on the weather."
    ],
    [
     "Denk je niet dat het wellicht een beetje zwaar is?",
     "Don't you think it might be a bit heavy?"
    ]
   ],
   "drills": [
    [
     "Say in Dutch (begin: Jammer genoeg …): Unfortunately, that’s not an option.",
     [
      "Jammer genoeg is dat geen optie."
     ]
    ],
    [
     "Say in Dutch (begin: Tot …): To my surprise, the doors were open.",
     [
      "Tot mijn verbazing waren de deuren open."
     ]
    ],
    [
     "Say in Dutch (begin: Eerlijk …): Frankly speaking, I think he’s a good boss.",
     [
      "Eerlijk gezegd denk ik dat hij een goede baas is."
     ]
    ],
    [
     "Say in Dutch (begin: Voor zover …; anything illegal = iets illegaals): As far as I know, Tom has never done anything illegal.",
     [
      "Voor zover ik weet, heeft Tom nooit iets illegaals gedaan."
     ]
    ],
    [
     "Say in Dutch, with no softening: That’s downright dangerous.",
     [
      "Dat is ronduit gevaarlijk."
     ]
    ],
    [
     "Say in Dutch (with het spreekt voor zich and afhangen van): It goes without saying that our plans depend on the weather.",
     [
      "Het spreekt voor zich dat onze plannen afhangen van het weer.",
      "Het spreekt voor zich dat onze plannen van het weer afhangen."
     ]
    ]
   ],
   "mistake": [
    "Eerlijk gezegd ik denk dat hij een goede baas is.",
    "Eerlijk gezegd denk ik dat hij een goede baas is.",
    "Eerlijk gezegd fills the first position, so the verb comes next and the subject after it."
   ]
  },
  "dialogue": {
   "title": "Tom neemt ontslag",
   "lines": [
    [
     "A",
     "Heb je het gehoord? Tom heeft ontslag genomen.",
     "Have you heard? Tom has resigned."
    ],
    [
     "B",
     "Ja, tot mijn verbazing. Voor zover ik weet was hij hier heel gelukkig.",
     "Yes, to my surprise. As far as I know he was very happy here."
    ],
    [
     "A",
     "Kennelijk niet.",
     "Evidently not."
    ],
    [
     "B",
     "Merkwaardig genoeg zei hij gisteren nog dat alles goed ging.",
     "Curiously enough, only yesterday he was saying that everything was going well."
    ],
    [
     "A",
     "Eerlijk gezegd begrijp ik hem wel. De laatste vergadering was ronduit afschuwelijk.",
     "To be honest, I do understand him. The last meeting was downright awful."
    ],
    [
     "B",
     "Denk je niet dat hij wellicht een andere baan heeft gevonden?",
     "Don’t you think he may have found another job?"
    ],
    [
     "A",
     "Strikt genomen weten we niets. Het zijn maar geruchten.",
     "Strictly speaking, we know nothing. They’re only rumours."
    ],
    [
     "B",
     "Uiteraard. Maar wie neemt er nu ontslag zonder reden?",
     "Of course. But who resigns without a reason?"
    ]
   ],
   "qs": [
    {
     "q": "“Kennelijk niet”: does A know for a fact that Tom was unhappy, or is A inferring it?",
     "a": [
      "inferring it",
      "A is inferring it",
      "inferring",
      "it is an inference"
     ]
    },
    {
     "q": "What made B find the news curious?",
     "a": [
      "Tom said yesterday that everything was going well",
      "yesterday Tom said all was well",
      "Tom said everything was going well"
     ]
    },
    {
     "q": "B agrees with “uiteraard” but then asks a question. What does the question imply?",
     "a": [
      "that Tom had a reason",
      "there must be a reason",
      "Tom must have a reason",
      "that there was a reason"
     ]
    }
   ]
  },
  "text": {
   "title": "Te weinig bezoekers?",
   "kind": "Opinion",
   "paras": [
    [
     "De stad wil de bibliotheek in onze buurt sluiten. Er komen, zo lees ik in de krant, te weinig bezoekers. Merkwaardig genoeg moest ik er gisteren een half uur wachten op een vrije stoel.",
     "The city wants to close the library in our neighbourhood. It gets, so I read in the newspaper, too few visitors. Curiously enough, I had to wait half an hour there yesterday for a free chair."
    ],
    [
     "Strikt genomen klopt het dat mensen minder boeken lenen. Maar een bibliotheek is kennelijk meer dan een kast met boeken. Kinderen maken er hun huiswerk en mijn buurman leest er elke ochtend de krant. Zij lenen niets, en dus telt niemand hen.",
     "Strictly speaking, it is true that people are borrowing fewer books. But a library is evidently more than a case of books. Children do their homework there and my neighbour reads the newspaper there every morning. They borrow nothing, and so nobody counts them."
    ],
    [
     "Het spreekt voor zich dat de stad geld moet besparen. Voor zover ik weet heeft echter niemand de bezoekers daadwerkelijk gevraagd wat zij nodig hebben. Dat is jammer. Eerlijk gezegd vind ik het ronduit dom.",
     "It goes without saying that the city has to save money. As far as I know, however, nobody has actually asked the visitors what they need. That is a pity. To be honest, I think it is downright stupid."
    ]
   ],
   "qs": [
    {
     "q": "What does the half-hour wait suggest about the city’s claim?",
     "a": [
      "that it is wrong",
      "the library is busy",
      "that the library is busy",
      "it is not true"
     ]
    },
    {
     "q": "Which point does the writer concede with “strikt genomen”?",
     "a": [
      "people borrow fewer books",
      "that people borrow fewer books",
      "fewer books are borrowed"
     ]
    },
    {
     "q": "Why does nobody count the children and the neighbour?",
     "a": [
      "they borrow nothing",
      "they do not borrow books",
      "they don’t borrow anything"
     ]
    },
    {
     "q": "How does the judgement change in the last two sentences?",
     "a": [
      "it gets stronger",
      "it becomes harsher",
      "from a pity to downright stupid",
      "it becomes stronger"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A local service you use is to be cut (a bus line, a pool, a post office). Write an opinion piece for the local newspaper (120–150 words). Concede one point, question one claim and let the reader feel your position before you state it.",
   "sub": "At least four comment phrases with different jobs (evaluating, inferring, limiting, presenting as obvious), correct verb-second order after them, and one place where irony or understatement does the work.",
   "use": [
    "eerlijk gezegd",
    "kennelijk",
    "voor zover ik weet"
   ],
   "model": [
    "Vorige week las ik in de krant dat de laatste bus naar ons dorp verdwijnt. Het spreekt voor zich dat een bus geld kost, en ik geef toe dat hij niet elke avond vol zit. Er zou echter \"nauwelijks iemand\" gebruik van maken. Merkwaardig genoeg moet ik op vrijdag meestal staan. Voor zover ik weet is er geen andere manier om ’s avonds thuis te komen, tenzij je een auto hebt. Kennelijk denkt men dat iedereen er een heeft. We kunnen natuurlijk ook fietsen, zegt men. Dat is gezond, en in de winter ronduit gevaarlijk. Eerlijk gezegd zou ik de burgemeester graag eens in januari met ons naar huis zien fietsen. Wellicht wordt het dan duidelijk waarom deze bus moet blijven.",
    "The writer concedes the cost first, questions the claim that nobody takes the bus with merkwaardig genoeg, marks an inference with kennelijk, and states the position only in the last line, after an ironic wellicht."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Nauwelijks … toen: moving through time in a story",
  "goal": "Tell a story that looks back, looks ahead and slips into a character’s thoughts, using had, zou, had moeten and alsof.",
  "can": [
   "I can place one event just before another: Tom had nauwelijks zijn jas uitgetrokken toen ze vragen begonnen te stellen.",
   "I can look ahead from a moment in the past and look back with regret: Ik wist dat je terug zou komen.; Ik had hen moeten waarschuwen.",
   "I can show what a character thinks or pretends: Hij deed alsof hij me niet had opgemerkt."
  ],
  "words": [
   [
    "nauwelijks",
    "hardly, barely",
    "adv"
   ],
   [
    "kort daarna",
    "shortly afterwards",
    "phrase"
   ],
   [
    "uiteindelijk",
    "eventually, in the end",
    "adv"
   ],
   [
    "voorgoed",
    "for good, forever",
    "adv"
   ],
   [
    "niet eens",
    "not even",
    "phrase"
   ],
   [
    "op het punt staan",
    "to be about to, to be on the verge of",
    "phrase"
   ],
   [
    "beseffen",
    "to realise",
    "v"
   ],
   [
    "vermoeden",
    "to suspect",
    "v"
   ],
   [
    "aarzelen",
    "to hesitate",
    "v"
   ],
   [
    "zwijgen",
    "to be silent, to say nothing",
    "v"
   ],
   [
    "opmerken",
    "to notice",
    "v"
   ],
   [
    "afscheid nemen",
    "to say goodbye",
    "phrase"
   ],
   [
    "doodse stilte",
    "dead silence",
    "phrase"
   ],
   [
    "voetstappen",
    "footsteps",
    "n"
   ],
   [
    "de envelop",
    "the envelope",
    "n"
   ],
   [
    "het perron",
    "the platform",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrative time: had, zou, had moeten and alsof",
   "summary": "Nauwelijks … toen lets a second event cut into the first: Tom had nauwelijks zijn jas uitgetrokken toen ze vragen begonnen te stellen. (Tom had barely taken his coat off when they started asking questions.)",
   "body": [
    "**One step back.** A story in the simple past uses **had** or **was** with a participle for what came before: “Toen ik in het station aankwam, **was** de trein al **vertrokken**.” With **nauwelijks … toen** the gap shrinks to almost nothing: “Tom **had nauwelijks** zijn jas **uitgetrokken toen** ze vragen begonnen te stellen.” The reader feels how little time he was given.",
    "**One step ahead.** **Zou** looks forward from a past moment. In “Ik wist dat je terug **zou** komen.” (I knew you’d come back.) the person in the story looks ahead. In “Ze **zouden** elkaar nooit meer kunnen treffen.” (The two of them were never to meet again.) it is the narrator, who already knows how things end.",
    "**Looking back with a judgement.** **Had** + **moeten**, **kunnen** or **hoeven** + infinitive says what was right, possible or unnecessary, and implies that something else happened. “Ik **had** hen **moeten waarschuwen**.” (I should’ve warned them.) implies that I did not. “Tom **had** geen taxi **hoeven nemen**. Hij **had kunnen lopen**.” implies that he took one. Both verbs after **had** are infinitives.",
    "**Appearance and pretence.** **Alsof** gives an impression without vouching for it: “Ze zag eruit **alsof** ze al dagen niet gegeten had.” (She looked as if she hadn’t eaten in days.) is a guess from how she looked. After **doen** it is a pretence: “Hij deed **alsof** hij me niet had opgemerkt.” lets you understand that he had in fact seen me.",
    "**Inside a character’s head.** A question in a story need not be spoken aloud. “**Had** ik dit gewoon **moeten** negeren?” (Was I supposed to just ignore it?) can stand on its own, with no “I thought”, and the reader hears the doubt directly. In the text of this unit, look for two questions that work in this way."
   ],
   "ex": [
    [
     "Tom had nauwelijks zijn jas uitgetrokken toen ze vragen begonnen te stellen.",
     "Tom had barely taken his coat off when they started asking questions."
    ],
    [
     "Toen ik in het station aankwam, was de trein al vertrokken.",
     "When I got to the station, the train had already gone."
    ],
    [
     "Ze zouden elkaar nooit meer kunnen treffen.",
     "The two of them were never to meet again."
    ],
    [
     "Tom had geen taxi hoeven nemen. Hij had kunnen lopen.",
     "Tom didn't need to take a taxi. He could have walked."
    ],
    [
     "Hij deed alsof hij me niet had opgemerkt.",
     "He pretended he didn't notice me."
    ],
    [
     "Tom, zich ervan bewust dat hij spoedig de trein naar Boston zou moeten nemen, had zich op het perron hartstochtelijk vastgeklampt aan Maria.",
     "Tom, aware that he would soon have to board the train to Boston, had passionately clung to Mary on the station platform."
    ]
   ],
   "drills": [
    [
     "Say in Dutch (begin: Toen ik in het station aankwam, …): When I got to the station, the train had already gone.",
     [
      "Toen ik in het station aankwam, was de trein al vertrokken."
     ]
    ],
    [
     "Say in Dutch (them = hen): I should’ve warned them.",
     [
      "Ik had hen moeten waarschuwen."
     ]
    ],
    [
     "Say in Dutch (to a friend): I knew you’d come back.",
     [
      "Ik wist dat je terug zou komen.",
      "Ik wist dat je zou terugkomen."
     ]
    ],
    [
     "Say in Dutch with alsof (begin: Hij deed …; to notice = opmerken): He pretended he hadn’t noticed me.",
     [
      "Hij deed alsof hij me niet had opgemerkt.",
      "Hij deed alsof hij mij niet had opgemerkt.",
      "Hij deed alsof hij me niet opgemerkt had."
     ]
    ],
    [
     "Say in Dutch, in two sentences with had hoeven and had kunnen: Tom didn’t need to take a taxi. He could have walked.",
     [
      "Tom had geen taxi hoeven nemen. Hij had kunnen lopen.",
      "Tom had geen taxi hoeven te nemen. Hij had kunnen lopen."
     ]
    ],
    [
     "Say in Dutch (with op het punt staan): She was on the verge of crying.",
     [
      "Ze stond op het punt te huilen.",
      "Ze stond op het punt om te huilen."
     ]
    ]
   ],
   "mistake": [
    "Ik had hen moeten gewaarschuwd.",
    "Ik had hen moeten waarschuwen.",
    "After had moeten the main verb is an infinitive, not a participle; English “should have warned” misleads here."
   ]
  },
  "dialogue": {
   "title": "Een brief van vader",
   "lines": [
    [
     "A",
     "Heb je de brief van je vader ooit gelezen?",
     "Did you ever read your father’s letter?"
    ],
    [
     "B",
     "Pas jaren later. Ik had de envelop niet eens geopend.",
     "Only years later. I hadn’t even opened the envelope."
    ],
    [
     "A",
     "Waarom niet?",
     "Why not?"
    ],
    [
     "B",
     "Ik vermoedde wat hij zou schrijven: dat hij voorgoed wegging.",
     "I suspected what he would write: that he was leaving for good."
    ],
    [
     "A",
     "En wat schreef hij?",
     "And what did he write?"
    ],
    [
     "B",
     "Dat hij op het punt stond om naar huis te komen.",
     "That he was about to come home."
    ],
    [
     "A",
     "Je had hem kunnen bellen.",
     "You could have called him."
    ],
    [
     "B",
     "Ik had hem moeten bellen. Maar toen ik dat besefte, was hij al overleden.",
     "I should have called him. But by the time I realised that, he had already died."
    ]
   ],
   "qs": [
    {
     "q": "What did B expect the letter to say?",
     "a": [
      "that his father was leaving for good",
      "that her father was leaving for good",
      "that he was leaving for good",
      "that father was leaving forever"
     ]
    },
    {
     "q": "What did it really say?",
     "a": [
      "that he was about to come home",
      "he was about to come home",
      "he was coming home"
     ]
    },
    {
     "q": "A says “had kunnen”, B answers “had moeten”. What does the change show?",
     "a": [
      "B feels guilty",
      "regret",
      "B regrets it",
      "B blames himself",
      "B blames herself"
     ]
    }
   ]
  },
  "text": {
   "title": "De envelop",
   "kind": "Story",
   "paras": [
    [
     "Toen Maria op het perron aankwam, was de trein al vertrokken. Er heerste doodse stilte. Tom had beloofd dat hij op haar zou wachten, maar er was niemand. Ze had niet eens afscheid kunnen nemen.",
     "When Maria got to the platform, the train had already gone. There was dead silence. Tom had promised that he would wait for her, but there was nobody. She had not even been able to say goodbye."
    ],
    [
     "Kort daarna zag ze op een stoel een envelop met haar naam erop. Ze aarzelde. Wat zou hij geschreven hebben? Had ze hem gisteren de waarheid moeten vertellen? Ze had de envelop nauwelijks gepakt toen ze voetstappen hoorde.",
     "Shortly afterwards she saw an envelope on a chair with her name on it. She hesitated. What would he have written? Should she have told him the truth yesterday? She had barely picked up the envelope when she heard footsteps."
    ],
    [
     "Het was Tom. Hij deed alsof hij haar tranen niet had opgemerkt, en zweeg. Uiteindelijk zei hij dat ze de brief niet meer hoefde te lezen. Jaren later zou ze de envelop terugvinden in een oud boek. Ze had hem nooit geopend.",
     "It was Tom. He pretended he had not noticed her tears, and said nothing. In the end he told her that she no longer needed to read the letter. Years later she would find the envelope again in an old book. She had never opened it."
    ]
   ],
   "qs": [
    {
     "q": "Whose thoughts are the two questions in the second paragraph?",
     "a": [
      "Maria’s",
      "Maria",
      "hers"
     ]
    },
    {
     "q": "Had Tom seen that Maria was crying?",
     "a": [
      "yes",
      "yes, he only pretended not to",
      "yes, he pretended not to notice"
     ]
    },
    {
     "q": "Had Tom left on the train?",
     "a": [
      "no",
      "no, he stayed",
      "no, he was still there"
     ]
    },
    {
     "q": "Did Maria ever find out what Tom had written in the letter?",
     "a": [
      "no",
      "no, she never read it",
      "no, she never opened it"
     ]
    }
   ]
  }
 }
]);
