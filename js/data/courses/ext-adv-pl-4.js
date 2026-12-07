import { advBlock } from './_adv.js';

// Polish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PL_4 = advBlock('pl', 47, [
 {
  "level": "A1",
  "title": "Nikt nie przyszedł: saying nobody, nothing, nowhere",
  "goal": "Say that nobody came, that you see or need nothing and that you are going nowhere, using nie with nikt, nic and nigdzie.",
  "can": [
   "Say Nikt nie przyszedł and Nic nie widzę with nie before the verb",
   "Use nikogo, niczego and nikomu: Nie znam tu nikogo, Niczego nie potrzebuję",
   "Combine several negative words: Nikt mi nic nie powiedział"
  ],
  "words": [
   [
    "nikt",
    "nobody, no one",
    "pron"
   ],
   [
    "nic",
    "nothing",
    "pron"
   ],
   [
    "nikogo",
    "nobody, anybody (object form)",
    "pron"
   ],
   [
    "niczego",
    "nothing, anything (object form)",
    "pron"
   ],
   [
    "nikomu",
    "to nobody, to anybody",
    "pron"
   ],
   [
    "nigdzie",
    "nowhere, anywhere",
    "adv"
   ],
   [
    "wcale",
    "not at all",
    "adv"
   ],
   [
    "powiedział",
    "said, told (he)",
    "v"
   ],
   [
    "potrzebuję",
    "I need",
    "v"
   ],
   [
    "nic nowego",
    "nothing new",
    "phrase"
   ],
   [
    "nie mam nic przeciwko",
    "I don't mind",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Double negation: nikt, nic and nigdzie with nie",
   "summary": "Polish says 'nobody not came': Nikt nie przyszedł. (Nobody came.)",
   "body": [
    "In Polish the word **nie** stands directly before the verb it negates: **Nic nie widzę.** (I don't see anything.) Nothing else comes between nie and the verb except small words like się.",
    "Negative words such as **nikt** (nobody), **nic** (nothing) and **nigdzie** (nowhere) do not replace nie; they come *with* it. English says 'Nobody came', Polish says **Nikt nie przyszedł.** and **Nigdzie nie mogę jechać.** (I can't go anywhere.) A sentence with nikt but without nie is wrong.",
    "Several negative words can stand in one sentence, and nie still appears once, before the verb: **Nikt mi nic nie powiedział.** (No one's told me anything.) and **Nikomu nic nie powiedziałem.** (I haven't told anyone anything.)",
    "Nikt changes its form like other words. As the object you use **nikogo**: **Nie znam tu nikogo.** (I don't know anyone here.) For 'to nobody' you use **nikomu**, as above. Nic also has the form **niczego**: **Niczego nie potrzebuję.** (I don't need anything.) Both **Nic nie widzę.** and **Niczego nie widzę.** are used for 'I can't see anything'.",
    "**Wcale** strengthens a negative to 'not at all': **Wcale nie mam pieniędzy.** (I don't have any money.)"
   ],
   "ex": [
    [
     "Nikt nie przyszedł.",
     "Nobody came."
    ],
    [
     "Nic nie widzę.",
     "I don't see anything."
    ],
    [
     "Nie znam tu nikogo.",
     "I don't know anyone here."
    ],
    [
     "Nikt mi nic nie powiedział.",
     "No one's told me anything."
    ],
    [
     "Niczego nie potrzebuję.",
     "I don't need anything."
    ],
    [
     "Nigdzie nie mogę jechać.",
     "I can't go anywhere."
    ]
   ],
   "drills": [
    [
     "Say in Polish: Nobody came.",
     [
      "Nikt nie przyszedł."
     ]
    ],
    [
     "Say in Polish: I don't know anyone here.",
     [
      "Nie znam tu nikogo."
     ]
    ],
    [
     "Say in Polish: I don't need anything. (use niczego)",
     [
      "Niczego nie potrzebuję."
     ]
    ],
    [
     "Say in Polish: No one's told me anything.",
     [
      "Nikt mi nic nie powiedział."
     ]
    ],
    [
     "Say in Polish: I can't go anywhere.",
     [
      "Nigdzie nie mogę jechać."
     ]
    ],
    [
     "Say in Polish: Nobody knows why.",
     [
      "Nikt nie wie dlaczego."
     ]
    ]
   ],
   "mistake": [
    "Nikt przyszedł.",
    "Nikt nie przyszedł.",
    "Negative words like nikt need nie before the verb as well."
   ]
  },
  "dialogue": {
   "title": "Pusta impreza",
   "lines": [
    [
     "A",
     "Nikt nie przyszedł.",
     "Nobody came."
    ],
    [
     "B",
     "Naprawdę!?",
     "Really?!"
    ],
    [
     "A",
     "W pokoju nie ma nikogo.",
     "There's no one in the room."
    ],
    [
     "B",
     "Nikt mi nic nie powiedział.",
     "No one's told me anything."
    ],
    [
     "A",
     "Nam też nikt nie powiedział.",
     "Nobody told us either."
    ],
    [
     "B",
     "Nikt nie wie dlaczego.",
     "Nobody knows why."
    ],
    [
     "A",
     "Chcesz coś do jedzenia?",
     "Would you like anything to eat?"
    ],
    [
     "B",
     "Niczego nie chcę.",
     "I don't want anything."
    ]
   ],
   "qs": [
    {
     "q": "How many people came?",
     "a": [
      "Nobody",
      "No one",
      "None"
     ]
    },
    {
     "q": "Does B want something to eat?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Cichy dzień",
   "kind": "Story",
   "paras": [
    [
     "Jestem w domu. W domu nie ma nikogo. Nic się nie dzieje.",
     "I am at home. There is no one at home. Nothing is happening."
    ],
    [
     "Nikt nie dzwonił. Nikt nie przyszedł. Nie ma tu nic do roboty.",
     "Nobody called. Nobody came. There's nothing to do here."
    ],
    [
     "Nie jestem zmęczony, ale nigdzie nie idę. Nie chce mi się nic.",
     "I am not tired, but I am not going anywhere. I don't feel like doing anything."
    ]
   ],
   "qs": [
    {
     "q": "Who called?",
     "a": [
      "Nobody",
      "No one"
     ]
    },
    {
     "q": "Is the writer tired?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend about a quiet day at home: say that nobody came, nobody called, you did nothing and you are going nowhere.",
   "sub": "Each negative word (nikt, nic, nigdzie) is followed later by nie before the verb; at least four short sentences.",
   "use": [
    "nikt",
    "nic",
    "nigdzie"
   ],
   "model": [
    "Jestem w domu. Nikt nie przyszedł i nikt nie dzwonił. Nic nie zrobiłem. Nie jestem zmęczony, ale nigdzie nie idę.",
    "Every negative word keeps nie before the verb, and the note stays in short, clear sentences."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Jak wygląda? Describing people",
  "goal": "Describe what a person looks like: height, hair, face and age, and say who they look like.",
  "can": [
   "Ask Jak on wygląda? and answer Wygląda jak jej matka",
   "Describe features with mieć: Ona ma długie, czarne włosy",
   "Say Ona wygląda młodo and On nie wygląda na swój wiek"
  ],
  "words": [
   [
    "wygląda",
    "looks (he, she, it)",
    "v"
   ],
   [
    "wyglądasz",
    "you look",
    "v"
   ],
   [
    "włosy",
    "hair",
    "n"
   ],
   [
    "oczy",
    "eyes",
    "n"
   ],
   [
    "długie",
    "long (plural)",
    "adj"
   ],
   [
    "krótkie",
    "short (plural)",
    "adj"
   ],
   [
    "czarne",
    "black (plural)",
    "adj"
   ],
   [
    "przystojny",
    "handsome",
    "adj"
   ],
   [
    "ładną",
    "pretty (feminine object form)",
    "adj"
   ],
   [
    "twarz",
    "face",
    "n"
   ],
   [
    "brodę",
    "beard (object form)",
    "n"
   ],
   [
    "młodo",
    "young (looking)",
    "adv"
   ],
   [
    "wiek",
    "age",
    "n"
   ],
   [
    "uśmiech",
    "smile",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing appearance: wyglądać jak, wyglądać na and mieć",
   "summary": "Use wyglądać jak to compare: Wygląda jak jej matka. (She looks just like her mother.)",
   "body": [
    "To ask about someone's appearance use **jak** with **wyglądać**: **Nikt nie wie jak wygląda Tom.** (No one knows what Tom looks like.) The verb goes **wyglądam, wyglądasz, wygląda**.",
    "To say who or what someone resembles, use **wygląda jak** + the nominative: **Wygląda jak jej matka.** (She looks just like her mother.) The negative works the usual way: **On ani trochę nie wygląda jak jego ojciec.** (He doesn't look like his father at all.)",
    "To say how someone looks, add an adverb: **Ona wygląda młodo.** (She looks young.) and **Wyglądasz dzisiaj bardzo dobrze.** (You look very nice tonight.) With **na** + the accusative you say what someone looks like they are: **On nie wygląda na swój wiek.** (He doesn't look his age.)",
    "Features are described with **mieć** + the accusative: **Ona ma długie, czarne włosy.** (She has long, black hair.) and **Mój ojciec ma czerwoną brodę.** (My father has a red beard.) The feminine object form ends in **-ą**: czerwoną brodę, **bardzo ładną twarz**.",
    "**Włosy** (hair) is plural in Polish, so it takes **są** and plural adjectives: **Jej włosy są bardzo krótkie.** (Her hair is very short.)"
   ],
   "ex": [
    [
     "Wygląda jak jej matka.",
     "She looks just like her mother."
    ],
    [
     "On nie wygląda na swój wiek.",
     "He doesn't look his age."
    ],
    [
     "Ona ma długie, czarne włosy.",
     "She has long, black hair."
    ],
    [
     "Jej włosy są bardzo krótkie.",
     "Her hair is very short."
    ],
    [
     "Mój ojciec ma czerwoną brodę.",
     "My father has a red beard."
    ],
    [
     "Ona wygląda młodo.",
     "She looks young."
    ]
   ],
   "drills": [
    [
     "Say in Polish: She looks just like her mother.",
     [
      "Wygląda jak jej matka."
     ]
    ],
    [
     "Say in Polish: She has long hair.",
     [
      "Ona ma długie włosy."
     ]
    ],
    [
     "Say in Polish: Her hair is very short.",
     [
      "Jej włosy są bardzo krótkie."
     ]
    ],
    [
     "Say in Polish: He doesn't look his age.",
     [
      "On nie wygląda na swój wiek."
     ]
    ],
    [
     "Say in Polish: Who's that handsome man?",
     [
      "Kim jest ten przystojny mężczyzna?"
     ]
    ],
    [
     "Say in Polish to a friend: You look very nice tonight.",
     [
      "Wyglądasz dzisiaj bardzo dobrze."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kto to jest?",
   "lines": [
    [
     "A",
     "Nikt tutaj nie wie, jak wygląda Tom.",
     "Nobody here knows what Tom looks like."
    ],
    [
     "B",
     "Jest wysoki jak mój ojciec.",
     "He is as tall as my father."
    ],
    [
     "A",
     "Ma długie włosy?",
     "Does he have long hair?"
    ],
    [
     "B",
     "Nie, jego włosy są bardzo krótkie.",
     "No, his hair is very short."
    ],
    [
     "A",
     "Kim jest ten przystojny mężczyzna?",
     "Who's that handsome man?"
    ],
    [
     "B",
     "To Tom! On nie wygląda na swój wiek.",
     "That's Tom! He doesn't look his age."
    ],
    [
     "A",
     "On młodo wygląda.",
     "He looks young."
    ]
   ],
   "qs": [
    {
     "q": "How tall is Tom?",
     "a": [
      "As tall as B's father",
      "Tall"
     ]
    },
    {
     "q": "What is Tom's hair like?",
     "a": [
      "Very short",
      "Short"
     ]
    }
   ]
  },
  "text": {
   "title": "Moja rodzina",
   "kind": "Letter",
   "paras": [
    [
     "Moja siostra jest wysoka i szczupła. Ma długie, czarne włosy i bardzo ładną twarz.",
     "My sister is tall and slim. She has long, black hair and a very pretty face."
    ],
    [
     "Mój ojciec ma czerwoną brodę. On nie wygląda na swój wiek, wygląda młodo.",
     "My father has a red beard. He doesn't look his age; he looks young."
    ],
    [
     "Mój brat jest niski. Wygląda jak nasza matka i ma ładny uśmiech.",
     "My brother is short. He looks like our mother and has a nice smile."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the father's beard?",
     "a": [
      "Red"
     ]
    },
    {
     "q": "Who does the brother look like?",
     "a": [
      "Their mother",
      "The mother",
      "His mother"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two members of your family or two friends: how tall they are, their hair and face, whether they look their age and who they look like.",
   "sub": "Uses wygląda jak or wygląda młodo, describes hair with mieć or with są, and makes adjectives agree.",
   "use": [
    "włosy",
    "wygląda",
    "twarz"
   ],
   "model": [
    "Moja siostra jest wysoka i szczupła. Ma długie, czarne włosy i bardzo ładną twarz. Wygląda jak nasza matka. Mój ojciec ma czerwoną brodę, ale wygląda młodo.",
    "Combines mieć with the accusative, a plural adjective for włosy and a comparison with wygląda jak."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Zamierzam, planuję: plans and arrangements",
  "goal": "Talk about intentions, plans, decisions and fixed arrangements with zamierzać, planować, mieć zamiar, postanowić and the present tense.",
  "can": [
   "Say Zamierzam mu powiedzieć and ask Kiedy zamierzasz wyjechać?",
   "Say Planuję spędzić urlop w Bostonie and Nie mam zamiaru zostawać",
   "State an arrangement with the present: Jadę w przyszłym tygodniu do Bostonu"
  ],
  "words": [
   [
    "zamierzam",
    "I'm going to, I intend to",
    "v"
   ],
   [
    "zamierzasz",
    "you're going to, you intend to",
    "v"
   ],
   [
    "planuję",
    "I plan to",
    "v"
   ],
   [
    "planują",
    "they plan to",
    "v"
   ],
   [
    "zamiar",
    "intention",
    "n"
   ],
   [
    "postanowiłem",
    "I decided (man speaking)",
    "v"
   ],
   [
    "plany",
    "plans",
    "n"
   ],
   [
    "urlop",
    "holiday, leave",
    "n"
   ],
   [
    "spędzić",
    "to spend (time)",
    "v"
   ],
   [
    "wyjechać",
    "to leave, to go away",
    "v"
   ],
   [
    "przeprowadzić się",
    "to move (house)",
    "v"
   ],
   [
    "ślub",
    "wedding",
    "n"
   ],
   [
    "w przyszłym tygodniu",
    "next week",
    "phrase"
   ],
   [
    "w przyszłym roku",
    "next year",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Plans and intentions: zamierzać, planować, mieć zamiar",
   "summary": "Zamierzać + infinitive states an intention: Zamierzam mu powiedzieć. (I'm going to tell him.)",
   "body": [
    "The usual way to say 'I'm going to' is **zamierzam** + an infinitive: **Zamierzam mu powiedzieć.** (I'm going to tell him.) The question form is **zamierzasz**: **Kiedy zamierzasz wyjechać?** (When are you going to leave?)",
    "**Planować** + infinitive talks about a plan: **Planuję spędzić trzy miesiące w Bostonie.** (I plan to spend three months in Boston.) and **Tom i Maria planują przeprowadzić się do Bostonu.** (Tom and Mary are planning to move to Boston.) The infinitive is often perfective (spędzić, przeprowadzić się) because the plan is for one completed action.",
    "**Mieć zamiar** + infinitive means the same as zamierzać: **Mam zamiar łowić z nim ryby.** (I'm going fishing with him.) In the negative, zamiar takes the genitive **zamiaru**, as nouns do after nie: **Nie mam zamiaru zostawać tu w Bostonie.** (I have no intention of staying here in Boston.)",
    "For a fixed arrangement Polish often uses the plain present with a time phrase, much like English 'I'm going': **Jadę w przyszłym tygodniu do Bostonu.** (I'm going to Boston next week.) and **Biorę ślub w przyszłym tygodniu.** (I'm getting married next week.)",
    "A decision already made is reported with the past of **postanowić**: **Postanowiłem uczyć się dziś Esperanto.** (I decided to learn Esperanto today.) A woman says **postanowiłam**."
   ],
   "ex": [
    [
     "Zamierzam z nimi porozmawiać.",
     "I'm going to speak to them."
    ],
    [
     "Planuję spędzić trzy miesiące w Bostonie.",
     "I plan to spend three months in Boston."
    ],
    [
     "Mam zamiar łowić z nim ryby.",
     "I'm going fishing with him."
    ],
    [
     "Nie mam zamiaru zostawać tu w Bostonie.",
     "I have no intention of staying here in Boston."
    ],
    [
     "Jadę w przyszłym tygodniu do Bostonu.",
     "I'm going to Boston next week."
    ],
    [
     "Biorę ślub w przyszłym tygodniu.",
     "I'm getting married next week."
    ]
   ],
   "drills": [
    [
     "Say in Polish: I'm going to tell him. (use zamierzać)",
     [
      "Zamierzam mu powiedzieć."
     ]
    ],
    [
     "Ask a friend in Polish: When are you going to leave?",
     [
      "Kiedy zamierzasz wyjechać?"
     ]
    ],
    [
     "Say in Polish: I plan to go there. (use planować)",
     [
      "Planuję tam pojechać."
     ]
    ],
    [
     "Say in Polish: I'm getting married next week.",
     [
      "Biorę ślub w przyszłym tygodniu."
     ]
    ],
    [
     "Say in Polish: Tom isn't going to argue. (use mieć zamiar)",
     [
      "Tom nie ma zamiaru się kłócić."
     ]
    ],
    [
     "Say in Polish, as a man: I decided to learn Esperanto today.",
     [
      "Postanowiłem uczyć się dziś Esperanto."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Plany na urlop",
   "lines": [
    [
     "A",
     "Co planujesz robić?",
     "What are you planning to do?"
    ],
    [
     "B",
     "Planuję spędzić urlop w Bostonie.",
     "I plan to spend my vacation in Boston."
    ],
    [
     "A",
     "Kiedy zamierzasz wyjechać?",
     "When are you going to leave?"
    ],
    [
     "B",
     "Jadę w przyszłym tygodniu do Bostonu.",
     "I'm going to Boston next week."
    ],
    [
     "A",
     "A Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Tom i Maria planują przeprowadzić się do Bostonu.",
     "Tom and Mary are planning to move to Boston."
    ],
    [
     "A",
     "Mam nadzieję, że zobaczymy się w przyszłym roku.",
     "Hope to see you again next year."
    ]
   ],
   "qs": [
    {
     "q": "When is B leaving?",
     "a": [
      "Next week"
     ]
    },
    {
     "q": "What are Tom and Maria planning?",
     "a": [
      "To move to Boston",
      "Moving to Boston"
     ]
    }
   ]
  },
  "text": {
   "title": "Mój plan na przyszły rok",
   "kind": "Letter",
   "paras": [
    [
     "Mam plany na przyszły rok. Planuję spędzić trzy miesiące w Bostonie i uczyć się angielskiego.",
     "I have plans for next year. I plan to spend three months in Boston and learn English."
    ],
    [
     "Postanowiłem też kupić nowy samochód. Nie mam zamiaru zostawać w domu.",
     "I have also decided to buy a new car. I have no intention of staying at home."
    ],
    [
     "Mój brat bierze ślub w przyszłym miesiącu. Mam nadzieję, że zobaczymy się w przyszłym roku.",
     "My brother is getting married next month. I hope we'll see each other next year."
    ]
   ],
   "qs": [
    {
     "q": "How long does the writer plan to stay in Boston?",
     "a": [
      "Three months"
     ]
    },
    {
     "q": "What is happening next month?",
     "a": [
      "The brother's wedding",
      "His brother is getting married"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (50–80 words) about your plans for next year: what you intend to do, what you have already decided and one arrangement that is already fixed.",
   "sub": "Uses zamierzam or planuję with an infinitive, postanowiłem / postanowiłam for a decision, and the present tense with w przyszłym tygodniu / miesiącu / roku.",
   "use": [
    "zamierzam",
    "planuję",
    "postanowiłem"
   ],
   "model": [
    "Cześć, Mary! Mam już plany na przyszły rok. Zamierzam uczyć się angielskiego, bo potrzebuję go w pracy. Pierwszą lekcję mam już w przyszłym tygodniu. Planuję też spędzić urlop w Bostonie, ale jeszcze nie kupiłem biletu. Postanowiłem również kupić nowy samochód, bo stary ciągle się psuje. A jakie ty masz plany? Mam nadzieję, że zobaczymy się w przyszłym roku.",
    "Separates an intention (zamierzam), a plan (planuję), a fixed arrangement in the present tense (mam w przyszłym tygodniu) and a decision (postanowiłem)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Musiał, mógł, niemożliwe: deduction and speculation",
  "goal": "Draw conclusions about the present and the past with musi być, musiał, mógł, możliwe, że and niemożliwe, by.",
  "can": [
   "Say Pies musi być głodny and To musiał być on",
   "Say what may have happened: To mógł być każdy, Możliwe, że spóźniła się na pociąg",
   "Rule something out: Niemożliwe, by to zrobiła"
  ],
  "words": [
   [
    "musi być",
    "must be",
    "phrase"
   ],
   [
    "musiał",
    "must have, had to (he)",
    "v"
   ],
   [
    "musiała",
    "must have, had to (she, it)",
    "v"
   ],
   [
    "musieli",
    "must have, had to (they)",
    "v"
   ],
   [
    "mógł",
    "could have, might have (he)",
    "v"
   ],
   [
    "możliwe",
    "possible",
    "adj"
   ],
   [
    "niemożliwe",
    "impossible",
    "adj"
   ],
   [
    "wypadek",
    "accident",
    "n"
   ],
   [
    "parasolkę",
    "umbrella (object form)",
    "n"
   ],
   [
    "zostawiłeś",
    "you left (behind)",
    "v"
   ],
   [
    "fortunę",
    "fortune (object form)",
    "n"
   ],
   [
    "każdy",
    "anybody, everyone",
    "pron"
   ],
   [
    "pewnie",
    "probably",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Deduction about the present and the past: musi być, musiał, mógł",
   "summary": "The past of musieć draws a conclusion about the past: To musiał być on. (It must've been him.)",
   "body": [
    "For a confident conclusion about the present, use **musi być** + an adjective or noun: **Pies musi być głodny.** (The dog must be hungry.) and **To musi być trudne.** (That must be hard.)",
    "For a conclusion about the past, Polish uses the past of musieć + an infinitive: **To musiał być on.** (It must've been him.) and **Musieli mieć wypadek.** (They must have had an accident.) The form agrees with the subject: **Ta kurtka musiała cię kosztować fortunę.** (That jacket must've cost you an arm and a leg.) Context decides between 'must have' and 'had to': **Tom musiał to zrobić.** means 'Tom had to do it'.",
    "For a possibility in the past use the past of móc + infinitive: **To mógł być każdy.** (It could have been anybody.) and **Tom mógł zostawić parasolkę w samochodzie Mary.** (Tom might have left his umbrella in Mary's car.)",
    "A whole clause can be hedged with **Możliwe, że** or **Może**: **Możliwe, że spóźniła się na pociąg.** (She may have missed the train.) and **Może zostawiłeś to w samochodzie.** (You might have left it in the car.) **Pewnie** marks a likely guess: **Pewnie mu powiedziała.** (She could have told him.)",
    "To rule something out, use **Niemożliwe, by** + the past form: **Niemożliwe, by to zrobiła.** (She can't have done it.)"
   ],
   "ex": [
    [
     "Pies musi być głodny.",
     "The dog must be hungry."
    ],
    [
     "To musiał być on.",
     "It must've been him."
    ],
    [
     "Ta kurtka musiała cię kosztować fortunę.",
     "That jacket must've cost you an arm and a leg."
    ],
    [
     "To mógł być każdy.",
     "It could have been anybody."
    ],
    [
     "Możliwe, że spóźniła się na pociąg.",
     "She may have missed the train."
    ],
    [
     "Niemożliwe, by to zrobiła.",
     "She can't have done it."
    ]
   ],
   "drills": [
    [
     "Say in Polish: The dog must be hungry.",
     [
      "Pies musi być głodny."
     ]
    ],
    [
     "Say in Polish: It must've been him.",
     [
      "To musiał być on."
     ]
    ],
    [
     "Say in Polish: It could have been anybody.",
     [
      "To mógł być każdy."
     ]
    ],
    [
     "Say in Polish: She can't have done it.",
     [
      "Niemożliwe, by to zrobiła."
     ]
    ],
    [
     "Say in Polish: They must have had an accident.",
     [
      "Musieli mieć wypadek."
     ]
    ],
    [
     "Say in Polish: She may have missed the train. (use możliwe)",
     [
      "Możliwe, że spóźniła się na pociąg."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Gdzie jest parasolka?",
   "lines": [
    [
     "A",
     "Tom nie mógł znaleźć kluczy.",
     "Tom couldn't find his keys."
    ],
    [
     "B",
     "Może zostawiłeś to w samochodzie.",
     "You might have left it in the car."
    ],
    [
     "A",
     "Niemożliwe. Nie byłem dziś w samochodzie.",
     "Impossible. I wasn't in the car today."
    ],
    [
     "B",
     "Tom mógł zostawić parasolkę w samochodzie Mary.",
     "Tom might have left his umbrella in Mary's car."
    ],
    [
     "A",
     "To musiał być on.",
     "It must've been him."
    ],
    [
     "B",
     "To mógł być każdy.",
     "It could have been anybody."
    ]
   ],
   "qs": [
    {
     "q": "Why does A say it is impossible?",
     "a": [
      "He wasn't in the car today",
      "A was not in the car today"
     ]
    },
    {
     "q": "Where might Tom have left the umbrella?",
     "a": [
      "In Mary's car"
     ]
    }
   ]
  },
  "text": {
   "title": "Pusty dom",
   "kind": "Story",
   "paras": [
    [
     "Tom wrócił do domu późno. W domu nie było nikogo.",
     "Tom came home late. There was nobody at home."
    ],
    [
     "Mary musiała wyjść. Możliwe, że spóźniła się na pociąg.",
     "Mary must have gone out. She may have missed the train."
    ],
    [
     "Musieli mieć wypadek? Niemożliwe, by Mary nic mu nie powiedziała.",
     "Had they had an accident? It is impossible that Mary told him nothing."
    ]
   ],
   "qs": [
    {
     "q": "Who was at home when Tom came back?",
     "a": [
      "Nobody",
      "No one"
     ]
    },
    {
     "q": "What may have happened to Mary?",
     "a": [
      "She may have missed the train",
      "She missed the train"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Zgadzam się całkowicie: degrees of agreement",
  "goal": "Agree fully, partly or not at all, with a person or with a proposal, using zgadzać się z / na, mieć rację, częściowo and nie do końca.",
  "can": [
   "Say Zgadzam się całkowicie and W pełni się zgadzam",
   "Choose zgadzam się z (with a person) and zgadzam się na (to a proposal)",
   "Agree in part: Możesz mieć rację, Nie jestem do końca przekonany"
  ],
  "words": [
   [
    "zgadzam się",
    "I agree",
    "phrase"
   ],
   [
    "nie zgadzam się",
    "I disagree",
    "phrase"
   ],
   [
    "zgadzamy się",
    "we agree",
    "phrase"
   ],
   [
    "całkowicie",
    "completely, totally",
    "adv"
   ],
   [
    "w pełni",
    "fully",
    "phrase"
   ],
   [
    "częściowo",
    "partly",
    "adv"
   ],
   [
    "do końca",
    "entirely, fully",
    "phrase"
   ],
   [
    "masz rację",
    "you're right",
    "phrase"
   ],
   [
    "mieć rację",
    "to be right",
    "phrase"
   ],
   [
    "propozycję",
    "proposal (object form)",
    "n"
   ],
   [
    "przekonany",
    "convinced",
    "adj"
   ],
   [
    "pewni",
    "sure (plural)",
    "adj"
   ],
   [
    "zgodzić się",
    "to agree (once, perfective)",
    "v"
   ],
   [
    "wina",
    "fault",
    "n"
   ]
  ],
  "grammar": {
   "title": "Agreeing by degrees: zgadzać się z and na, mieć rację",
   "summary": "Zgadzać się z + instrumental agrees with a person: Nie zgadzam się z nim. (I don't agree with him.)",
   "body": [
    "Full agreement: **Zgadzam się całkowicie.** (I agree completely.) or **W pełni się zgadzam.** (I totally agree.) With a person you can also say **Masz rację.** (You're right.) or, about someone else, **Tom ma całkowitą rację.** (Tom is absolutely right.)",
    "With a person, **zgadzać się** takes **z** + the instrumental: **Nie zgadzam się z nim.** (I don't agree with him.) and **Wszyscy zgadzamy się z tobą.** (We all agree with you.) To accept a proposal you use **na** + the accusative: **Zgadzamy się na twoją propozycję.** (We agree to your proposal.) **Nie zgadzam się na to.** therefore means 'I won't stand for this', not just 'I disagree'.",
    "Partial agreement: **Możesz mieć rację.** (You may be right.) leaves room for doubt; **częściowo** means 'partly': **To częściowo moja wina.** (It's partly my fault.) **Nie do końca** means 'not entirely': **Tom nie jest do końca przekonany do tego pomysłu.** (Tom is still not entirely sold on the idea.)",
    "Disagreement ranges from soft to flat: **Tom i ja nie bardzo się ze sobą zgadzamy.** (Tom and I don't exactly see eye to eye.) against **Nie zgadzam się.** (I disagree.) The perfective **zgodzić się** is used for a single act of agreeing: **Muszę się zgodzić.** (I have to agree.) and **Tomek nigdy się na to nie zgodzi.** (Tom will never agree to it.)"
   ],
   "ex": [
    [
     "Zgadzam się całkowicie.",
     "I agree completely."
    ],
    [
     "Nie zgadzam się z nim.",
     "I don't agree with him."
    ],
    [
     "Zgadzamy się na twoją propozycję.",
     "We agree to your proposal."
    ],
    [
     "Możesz mieć rację.",
     "You may be right."
    ],
    [
     "Tom nie jest do końca przekonany do tego pomysłu.",
     "Tom is still not entirely sold on the idea."
    ],
    [
     "To częściowo moja wina.",
     "It's partly my fault."
    ]
   ],
   "drills": [
    [
     "Say in Polish: I agree completely.",
     [
      "Zgadzam się całkowicie."
     ]
    ],
    [
     "Say in Polish: I don't agree with him.",
     [
      "Nie zgadzam się z nim."
     ]
    ],
    [
     "Say in Polish: We agree to your proposal.",
     [
      "Zgadzamy się na twoją propozycję."
     ]
    ],
    [
     "Say in Polish to a friend: You may be right.",
     [
      "Możesz mieć rację."
     ]
    ],
    [
     "Say in Polish: We're not exactly sure.",
     [
      "Nie jesteśmy do końca pewni."
     ]
    ],
    [
     "Say in Polish: It's partly my fault.",
     [
      "To częściowo moja wina."
     ]
    ]
   ],
   "mistake": [
    "Zgadzamy się z twoją propozycję.",
    "Zgadzamy się na twoją propozycję.",
    "To accept a proposal use na + accusative; z + instrumental is for agreeing with a person."
   ]
  },
  "dialogue": {
   "title": "Na zebraniu",
   "lines": [
    [
     "A",
     "Myślę, że powinniśmy trzymać się planu.",
     "I think we should stick to the plan."
    ],
    [
     "B",
     "Zgadzam się całkowicie.",
     "I agree completely."
    ],
    [
     "A",
     "Tom się nie zgadza.",
     "Tom disagrees."
    ],
    [
     "B",
     "Tom nie jest do końca przekonany do tego pomysłu.",
     "Tom is still not entirely sold on the idea."
    ],
    [
     "A",
     "Możesz mieć rację. Nie jesteśmy do końca pewni.",
     "You may be right. We're not exactly sure."
    ],
    [
     "B",
     "Tomek nigdy się na to nie zgodzi.",
     "Tom will never agree to it."
    ],
    [
     "A",
     "Wiedziałem, że się zgodzi.",
     "I knew he would accept."
    ]
   ],
   "qs": [
    {
     "q": "Does B agree with A's plan?",
     "a": [
      "Yes",
      "Completely"
     ]
    },
    {
     "q": "What does B think Tom will do?",
     "a": [
      "Never agree to it",
      "He will never agree"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague sends you a proposal for a new project. Reply in 70–100 words: say what you fully agree with, what you agree with only partly, and what you do not accept.",
   "sub": "Uses zgadzam się z (with the person) and zgadzam się na or nie zgadzam się na (to a proposal), and at least one partial form such as częściowo or nie do końca.",
   "use": [
    "całkowicie",
    "częściowo",
    "do końca"
   ],
   "model": [
    "Cześć, Adam! Dziękuję za propozycję nowego projektu. Zgadzam się z tobą całkowicie, że potrzebujemy nowej strony internetowej. Zgadzam się też na spotkanie w poniedziałek. Jeśli chodzi o reklamę, zgadzam się z tobą tylko częściowo: reklama w internecie to dobry pomysł, ale reklama w gazecie kosztuje za dużo. Nie jestem też do końca przekonany, że skończymy przed latem. Nie zgadzam się natomiast na kupno nowego samochodu. Mamy już dwa i to nam wystarczy. Porozmawiajmy o tym jutro. Pozdrawiam, Tom",
    "Moves from full agreement through partial doubt to a clear refusal, keeping z for the person and na for the proposal."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Najpierw należy…: procedures and instructions",
  "goal": "Describe a procedure step by step with należy, trzeba and warto + infinitive and the sequence words najpierw, następnie and potem.",
  "can": [
   "Give impersonal instructions: Najpierw należy wyłączyć światło",
   "Use trzeba and warto: Trzeba przetłumaczyć tekst, Warto zobaczyć jego nowy film",
   "Order steps with najpierw, następnie, potem and state the aim with aby"
  ],
  "words": [
   [
    "należy",
    "one should, it is necessary",
    "v"
   ],
   [
    "trzeba",
    "it is necessary, one has to",
    "v"
   ],
   [
    "warto",
    "it is worth",
    "adv"
   ],
   [
    "najpierw",
    "first",
    "adv"
   ],
   [
    "następnie",
    "next, then",
    "adv"
   ],
   [
    "potem",
    "afterwards, then",
    "adv"
   ],
   [
    "wyłączyć",
    "to switch off",
    "v"
   ],
   [
    "odłączyć",
    "to disconnect",
    "v"
   ],
   [
    "kabel",
    "cable",
    "n"
   ],
   [
    "żarówki",
    "light bulb (genitive)",
    "n"
   ],
   [
    "wymiana",
    "replacement",
    "n"
   ],
   [
    "ostrożność",
    "caution, care",
    "n"
   ],
   [
    "zachować",
    "to keep, to maintain",
    "v"
   ],
   [
    "konieczna",
    "necessary",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Instructions with należy, trzeba and warto",
   "summary": "Należy + infinitive gives an impersonal instruction: Najpierw należy wyłączyć światło lub odłączyć kabel. (First, switch off the light or disconnect the cable.)",
   "body": [
    "Written instructions in Polish usually have no subject: **należy** + an infinitive means 'one should / it is necessary to'. **Najpierw należy wyłączyć światło lub odłączyć kabel.** (First, the switch for the light fixture needs to be turned off or the cable disconnected.) and **Podczas wymieniania żarówki należy zachować ostrożność.** (It is necessary to be careful in replacing the light bulb.) Do not confuse it with **należeć do** 'to belong to': **To należy do Toma.** (This belongs to Tom.)",
    "**Trzeba** + infinitive is the everyday equivalent: **Trzeba przetłumaczyć tekst na język białoruski.** (The text needs to be translated into Belarusian.) and **Zawsze trzeba mierzyć wysoko.** (We must always aim high.) Its past is **trzeba było**: **To trzeba było zrobić.** (It had to be done.)",
    "**Warto** + infinitive recommends a step as worthwhile: **Warto zobaczyć jego nowy film.** (His new film is worth seeing.)",
    "Steps are ordered with **najpierw** (first), **następnie** (next) and **potem** (then): **Pomyśl, potem mów.** (Think, then speak.) and **Nosicielami choroby są świnie, a następnie komary przenoszą ją na ludzi.** (The disease is carried by pigs, which then migrates to humans through mosquitos.)",
    "The aim of a step can come first with **aby** + infinitive: **Aby to zrobić, trzeba podjąć ryzyko.** (In order to do that, you have to take risks.)"
   ],
   "ex": [
    [
     "Najpierw należy wyłączyć światło lub odłączyć kabel.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Podczas wymieniania żarówki należy zachować ostrożność.",
     "It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Trzeba przetłumaczyć tekst na język białoruski.",
     "The text needs to be translated into Belarusian."
    ],
    [
     "Warto zobaczyć jego nowy film.",
     "His new film is worth seeing."
    ],
    [
     "Pomyśl, potem mów.",
     "Think, then speak."
    ],
    [
     "Aby to zrobić, trzeba podjąć ryzyko.",
     "In order to do that, you have to take risks."
    ]
   ],
   "drills": [
    [
     "Say in Polish: It had to be done. (use trzeba)",
     [
      "To trzeba było zrobić."
     ]
    ],
    [
     "Say in Polish: His new film is worth seeing.",
     [
      "Warto zobaczyć jego nowy film."
     ]
    ],
    [
     "Say in Polish: Think, then speak.",
     [
      "Pomyśl, potem mów."
     ]
    ],
    [
     "Say in Polish: We must always aim high. (use trzeba)",
     [
      "Zawsze trzeba mierzyć wysoko."
     ]
    ],
    [
     "Say in Polish: In order to do that, you have to take risks.",
     [
      "Aby to zrobić, trzeba podjąć ryzyko."
     ]
    ],
    [
     "Write the instruction in Polish: First, switch off the light or disconnect the cable. (use należy)",
     [
      "Najpierw należy wyłączyć światło lub odłączyć kabel."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Żarówka",
   "lines": [
    [
     "A",
     "To dalej nie działa.",
     "It still doesn't work."
    ],
    [
     "B",
     "Wtedy konieczna jest wymiana żarówki.",
     "Then the light bulb needs replacing."
    ],
    [
     "A",
     "Czy wiesz jak to zrobić?",
     "Do you know how to do that?"
    ],
    [
     "B",
     "Najpierw należy wyłączyć światło lub odłączyć kabel.",
     "First, the switch needs to be turned off or the cable disconnected."
    ],
    [
     "A",
     "A potem?",
     "And then?"
    ],
    [
     "B",
     "Podczas wymieniania żarówki należy zachować ostrożność.",
     "It is necessary to be careful in replacing the light bulb."
    ],
    [
     "A",
     "Pomóż mi, proszę.",
     "Help me, please."
    ],
    [
     "B",
     "Oczywiście. Ale najpierw zjedzmy obiad.",
     "Sure, but let's eat dinner first."
    ]
   ],
   "qs": [
    {
     "q": "What is the first step?",
     "a": [
      "Switch off the light or disconnect the cable",
      "Turn off the light"
     ]
    },
    {
     "q": "What does B want to do before helping?",
     "a": [
      "Eat dinner",
      "Have dinner"
     ]
    }
   ]
  },
  "text": {
   "title": "Jak wymienić żarówkę",
   "kind": "Article",
   "paras": [
    [
     "Setki godzin pracy powodują, że żarnik w żarówce ostatecznie się wypala i żarówka przestaje świecić.",
     "After hundreds of hours of operation the filament in the bulb eventually burns out and the light bulb no longer works."
    ],
    [
     "Wtedy konieczna jest wymiana żarówki. Podczas wymieniania żarówki należy zachować ostrożność.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Najpierw należy wyłączyć światło lub odłączyć kabel. Następnie trzeba wymienić żarówkę.",
     "First, the light needs to be switched off or the cable disconnected. Next, the bulb has to be replaced."
    ]
   ],
   "qs": [
    {
     "q": "Why does a bulb stop working?",
     "a": [
      "The filament burns out",
      "After hundreds of hours the filament burns out"
     ]
    },
    {
     "q": "What should you do before changing the bulb?",
     "a": [
      "Switch off the light or disconnect the cable",
      "Switch off the light"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Liczba, procent, wzrosła: describing data and trends",
  "goal": "Describe figures, proportions and changes precisely with liczba, procent, wynosić, wzrosnąć, ponad and około.",
  "can": [
   "Give a value with liczba + genitive and wynosi: Liczba ofiar śmiertelnych wynosi 15 osób",
   "Give proportions with procent + genitive: Więcej niż 40 procent studentów wybiera uniwersytet",
   "Describe change with wzrosła / wzrosły, znacznie and do: Jej waga wzrosła do 50 kg"
  ],
  "words": [
   [
    "liczba",
    "number",
    "n"
   ],
   [
    "liczby",
    "number (genitive)",
    "n"
   ],
   [
    "procent",
    "percent",
    "n"
   ],
   [
    "odsetek",
    "percentage, proportion",
    "n"
   ],
   [
    "wynosi",
    "amounts to, stands at",
    "v"
   ],
   [
    "wyniosła",
    "amounted to (feminine)",
    "v"
   ],
   [
    "wzrosła",
    "rose, increased (feminine)",
    "v"
   ],
   [
    "wzrosły",
    "rose, increased (plural)",
    "v"
   ],
   [
    "wzrosnąć",
    "to rise, to increase",
    "v"
   ],
   [
    "znacznie",
    "significantly, considerably",
    "adv"
   ],
   [
    "ponad",
    "more than, over",
    "prep"
   ],
   [
    "około",
    "about, approximately",
    "prep"
   ],
   [
    "mniej więcej",
    "roughly",
    "phrase"
   ],
   [
    "ludności",
    "population (genitive)",
    "n"
   ],
   [
    "mieszkańców",
    "inhabitants (genitive)",
    "n"
   ],
   [
    "koszty utrzymania",
    "cost of living",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends: liczba, procent, wynosić, wzrosnąć",
   "summary": "Wynosić gives the value of a figure: Liczba ofiar śmiertelnych wynosi 15 osób. (The death toll is 15.)",
   "body": [
    "**Liczba** (number) is followed by the genitive of what is counted: **Liczba ludności Chin jest większa niż Japonii.** (The population of China is larger than that of Japan.) Liczba is a feminine singular noun, so a verb agrees with it, not with the counted noun: **W ciągu ostatnich dwóch dekad znacznie wzrosła liczba atrakcji przyjaznych dzieciom w centrum miasta Charlotte.** (In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially.)",
    "**Wynosić** + accusative states the value: **Liczba ofiar śmiertelnych wynosi 15 osób i może jeszcze wzrosnąć.** (The death toll is at least 15, a figure which is expected to rise.) Its past agrees with the subject: **Według szacunków policji liczba protestujących wyniosła 6500.** (In Berlin, police estimated 6,500 protestors.)",
    "**Procent** is also followed by the genitive, and the verb stays singular: **Więcej niż 40 procent studentów wybiera uniwersytet.** (More than 40 percent of the students go to university.) and **34 procent respondentów zgadza się z tym i chce, by królowa Elżbieta była ostatnim monarchą Australii.** (34 per cent of those in the poll share this view.) **Ponad**, **około** and **mniej więcej** mark the precision of a figure: **odbija mniej więcej 90 procent światła słonecznego** (reflecting about 90 percent of the sunlight).",
    "Change is described with the perfective **wzrosnąć** (to rise), which agrees with its subject: **Wzrosły koszty utrzymania.** (The cost of living has risen.) and **Jej waga wzrosła do 50 kg.** (Her weight increased to 50 kilograms.) **Do** + genitive gives the new level. The noun is **wzrost**: **Wzrost populacji stał się prawdziwym problemem w kraju.** (The increase in population has become a serious problem in the country.)"
   ],
   "ex": [
    [
     "Liczba ofiar śmiertelnych wynosi 15 osób i może jeszcze wzrosnąć.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Więcej niż 40 procent studentów wybiera uniwersytet.",
     "More than 40 percent of the students go to university."
    ],
    [
     "Wzrosły koszty utrzymania.",
     "The cost of living has risen."
    ],
    [
     "Jej waga wzrosła do 50 kg.",
     "Her weight increased to 50 kilograms."
    ],
    [
     "Liczba ludności Chin jest większa niż Japonii.",
     "The population of China is larger than that of Japan."
    ],
    [
     "Ponad 90 procent osób odwiedzających stronę internetową trafia tam dzięki wyszukiwarkom.",
     "More than 90 percent of visits to a web page are from search engines."
    ]
   ],
   "drills": [
    [
     "Say in Polish: The cost of living has risen.",
     [
      "Wzrosły koszty utrzymania."
     ]
    ],
    [
     "Say in Polish: Her weight increased to 50 kilograms.",
     [
      "Jej waga wzrosła do 50 kg."
     ]
    ],
    [
     "Say in Polish: The population of China is larger than that of Japan.",
     [
      "Liczba ludności Chin jest większa niż Japonii."
     ]
    ],
    [
     "Say in Polish: More than 40 percent of the students go to university. (use więcej niż)",
     [
      "Więcej niż 40 procent studentów wybiera uniwersytet."
     ]
    ],
    [
     "Say in Polish: The increase in population has become a serious problem in the country.",
     [
      "Wzrost populacji stał się prawdziwym problemem w kraju."
     ]
    ],
    [
     "Say in Polish: He got 90% in English.",
     [
      "Dostał z angielskiego 90 procent."
     ]
    ]
   ],
   "mistake": [
    "Wzrosła koszty utrzymania.",
    "Wzrosły koszty utrzymania.",
    "The verb agrees with its subject: koszty is plural, so the form is wzrosły; liczba is feminine singular, so it takes wzrosła."
   ]
  },
  "dialogue": {
   "title": "Miasto w liczbach",
   "lines": [
    [
     "A",
     "Twierdzi, że miasto zaczyna podupadać z powodu silnego wzrostu liczby mieszkańców.",
     "He thinks that the city's breaking down because of the rapid increase of people."
    ],
    [
     "B",
     "Wzrost populacji stał się prawdziwym problemem w kraju.",
     "The increase in population has become a serious problem in the country."
    ],
    [
     "A",
     "Wzrosły koszty utrzymania.",
     "The cost of living has risen."
    ],
    [
     "B",
     "To prawda, ale w ciągu ostatnich dwóch dekad znacznie wzrosła liczba atrakcji przyjaznych dzieciom.",
     "That's true, but in the past two decades the number of child-friendly attractions has grown considerably."
    ],
    [
     "A",
     "Więcej niż 40 procent studentów wybiera uniwersytet.",
     "More than 40 percent of the students go to university."
    ],
    [
     "B",
     "Liczba ludności Chin jest większa niż Japonii.",
     "The population of China is larger than that of Japan."
    ]
   ],
   "qs": [
    {
     "q": "Why does 'he' think the city is declining?",
     "a": [
      "Because of the rapid increase in inhabitants",
      "The population is growing fast"
     ]
    },
    {
     "q": "What has grown in the past two decades?",
     "a": [
      "The number of child-friendly attractions"
     ]
    }
   ]
  },
  "text": {
   "title": "Ludność i gospodarka",
   "kind": "Article",
   "paras": [
    [
     "Liczba ludności Japonii jest dużo większa niż Australii. Liczba ludności Chin jest większa niż Japonii.",
     "The population of Japan is much larger than that of Australia. The population of China is larger than that of Japan."
    ],
    [
     "Od tamtej pory gospodarka Chin urosła 90 razy. Ich populacja rośnie, dlatego potrzebują coraz więcej żywności.",
     "Since then, China's economy has grown 90 times. Their population is growing; therefore they need more and more food."
    ],
    [
     "Wzrost populacji stał się prawdziwym problemem w kraju. Wzrosły koszty utrzymania.",
     "The increase in population has become a serious problem in the country. The cost of living has risen."
    ]
   ],
   "qs": [
    {
     "q": "By how much has China's economy grown?",
     "a": [
      "90 times",
      "Ninety times"
     ]
    },
    {
     "q": "Why do they need more and more food?",
     "a": [
      "Their population is growing",
      "Because the population grows"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (100–130 words) on how your town or region has changed over the past twenty years: the number of inhabitants, a proportion given in percent, and the cost of living.",
   "sub": "Uses liczba + genitive with a verb agreeing with liczba, procent + genitive with a singular verb, and wzrosła / wzrosły agreeing with the subject; marks precision with ponad or około.",
   "use": [
    "liczba",
    "wzrosły",
    "ponad"
   ],
   "model": [
    "W ciągu ostatnich dwóch dekad nasze miasto bardzo się zmieniło. Liczba mieszkańców wzrosła z 80 do 100 tysięcy, czyli o 25 procent. Najszybciej rosła liczba młodych rodzin, które przyjeżdżają tu do pracy. Ponad 40 procent mieszkańców pracuje dziś w centrum miasta, a około 15 procent pracuje w domu. Wzrosły też koszty utrzymania. Ceny mieszkań są ponad dwa razy wyższe niż dwadzieścia lat temu, natomiast pensje wzrosły tylko o około 60 procent. Wzrost populacji stał się prawdziwym problemem, ponieważ brakuje mieszkań, szkół i miejsc w przedszkolach. Dlatego miasto chce zbudować około dwóch tysięcy nowych mieszkań. Czy to wystarczy? Jeśli liczba mieszkańców będzie rosła tak szybko jak dotychczas, prawdopodobnie nie. Trzeba zatem już dziś myśleć o następnych dwudziestu latach.",
    "Agrees each verb with its true subject (liczba → wzrosła, koszty → wzrosły, 40 procent → pracuje) and qualifies figures with ponad and około. All figures are invented for the exercise."
   ]
  }
 }
]);
