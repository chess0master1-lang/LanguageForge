import { advBlock } from './_adv.js';

// Czech B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CS_4 = advBlock('cs', 40, [
 {
  "level": "A1",
  "title": "Moje rodina: Tomův bratr, Tomova sestra",
  "goal": "The learner can name family members and say whose relative someone is with Tomův, Tomova and Tomovo.",
  "can": [
   "I can name family members: syn, dcera, manžel, manželka, rodiče, strýc, teta.",
   "I can say whose relative someone is: Tomův bratr, Tomova sestra, Tomovi rodiče.",
   "I can say how many relatives I have: Mám tři syny; Tom má tři bratry a sestru."
  ],
  "words": [
   [
    "rodina",
    "family",
    "n"
   ],
   [
    "syn",
    "son",
    "n"
   ],
   [
    "dcera",
    "daughter",
    "n"
   ],
   [
    "manžel",
    "husband",
    "n"
   ],
   [
    "rodiče",
    "parents",
    "n"
   ],
   [
    "strýc",
    "uncle",
    "n"
   ],
   [
    "teta",
    "aunt",
    "n"
   ],
   [
    "sourozence",
    "siblings (object form)",
    "n"
   ],
   [
    "starší",
    "older",
    "adj"
   ],
   [
    "Tomův",
    "Tom's (with a masculine noun)",
    "adj"
   ],
   [
    "Tomova",
    "Tom's (with a feminine noun)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Whose relative: Tomův, Tomova, Tomovo",
   "summary": "Add -ův, -ova or -ovo to a man's name to say whose: Tomův bratr je lékař (Tom's brother is a doctor).",
   "body": [
    "Czech usually says \"Tom's\" with an adjective made from the name. With a masculine noun it ends in **-ův**: **Tomův bratr je lékař** (Tom's brother is a doctor), **Tomův starší syn je policista** (Tom's older son is a policeman).",
    "With a feminine noun the ending is **-ova**, and with a neuter noun **-ovo**: **Mary je Tomova matka** (Mary is Tom's mother), **Tomova dcera je těhotná** (Tom's daughter is pregnant), **Můžeš si vzít Tomovo auto** (You can take Tom's car).",
    "The ending follows the case of the noun, like any adjective. When a feminine noun is the object it ends in **-u**, and so does the possessive: **Budu si brát Tomovu sestru** (I am going to marry Tom's sister). With the plural word **rodiče** (parents) the form is **Tomovi**: **Tomovi rodiče mají hodně peněz**. Careful: **Tomovi** on its own also means \"to Tom\", as in **Řekni Tomovi, co potřebuješ** (Tell Tom what you need).",
    "To say which relatives you have, use **mám / má** with the object form: **sestra** becomes **sestru**, **dcera** becomes **dceru**, and **syn** in the plural becomes **syny**: **Mám tři syny** (I have three sons), **Tom má tři bratry a sestru** (Tom has three brothers and a sister), **Je dobré, že mám dceru** (It's good that I have a daughter)."
   ],
   "ex": [
    [
     "Tomův bratr je lékař.",
     "Tom's brother is a doctor."
    ],
    [
     "Mary je Tomova matka.",
     "Mary is Tom's mother."
    ],
    [
     "Můžeš si vzít Tomovo auto.",
     "You can take Tom's car."
    ],
    [
     "Tomovi rodiče mají hodně peněz.",
     "Tom's parents have a lot of money."
    ],
    [
     "Budu si brát Tomovu sestru.",
     "I am going to marry Tom's sister."
    ],
    [
     "Tom má tři bratry a sestru.",
     "Tom has three brothers and a sister."
    ]
   ],
   "drills": [
    [
     "Say in Czech: Tom's daughter is pregnant.",
     [
      "Tomova dcera je těhotná."
     ]
    ],
    [
     "Say in Czech: Tom's older son is a policeman.",
     [
      "Tomův starší syn je policista."
     ]
    ],
    [
     "Say in Czech: Tom's sister told me that.",
     [
      "Řekla mi to Tomova sestra."
     ]
    ],
    [
     "Say in Czech: Where's Tom's dog?",
     [
      "Kde je Tomův pes?"
     ]
    ],
    [
     "Say in Czech: I have three sons.",
     [
      "Mám tři syny."
     ]
    ],
    [
     "Say in Czech: My uncle and aunt live in France.",
     [
      "Můj strýc a moje teta žijí ve Francii."
     ]
    ]
   ],
   "mistake": [
    "Tomův sestra",
    "Tomova sestra",
    "sestra is feminine, so the possessive made from Tom ends in -ova."
   ]
  },
  "dialogue": {
   "title": "Fotka rodiny",
   "lines": [
    [
     "A",
     "Je tady to tvoje rodina?",
     "Is this your family?"
    ],
    [
     "B",
     "Ano. Moje rodina není moc velká.",
     "Yes. My family is not very large."
    ],
    [
     "A",
     "Kdo je to?",
     "Who is that?"
    ],
    [
     "B",
     "Je to moje dcera. Moje dcera je zdravotní sestra.",
     "She is my daughter. My daughter is a nurse."
    ],
    [
     "A",
     "A tvůj syn?",
     "And your son?"
    ],
    [
     "B",
     "Můj syn není doma, je ve škole.",
     "My son is not at home, he is at school."
    ],
    [
     "A",
     "Máš sourozence?",
     "Do you have siblings?"
    ],
    [
     "B",
     "Ne. Ale můj strýc a moje teta žijí ve Francii.",
     "No. But my uncle and aunt live in France."
    ]
   ],
   "qs": [
    {
     "q": "What does B's daughter do?",
     "a": [
      "She is a nurse",
      "a nurse",
      "nurse"
     ]
    },
    {
     "q": "Where is B's son?",
     "a": [
      "at school",
      "in school",
      "school"
     ]
    },
    {
     "q": "Where do B's uncle and aunt live?",
     "a": [
      "in France",
      "France"
     ]
    }
   ]
  },
  "text": {
   "title": "Moje rodina",
   "kind": "Story",
   "paras": [
    [
     "Moje rodina není moc velká. Můj manžel je učitel. Moje dcera studuje v zahraničí.",
     "My family is not very large. My husband is a teacher. My daughter is studying abroad."
    ],
    [
     "Tom je můj bratr. Tomův syn je doktor a jeho dcera je zdravotní sestra.",
     "Tom is my brother. Tom's son is a doctor and his daughter is a nurse."
    ],
    [
     "Můj strýc a moje teta žijí ve Francii. Je dobré, že mám rodinu.",
     "My uncle and aunt live in France. It's good that I have a family."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer's husband do?",
     "a": [
      "He is a teacher",
      "a teacher",
      "teacher"
     ]
    },
    {
     "q": "Who is Tom?",
     "a": [
      "the writer's brother",
      "her brother",
      "brother"
     ]
    },
    {
     "q": "What does Tom's son do?",
     "a": [
      "He is a doctor",
      "a doctor",
      "doctor"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of your family for a new friend: who is in it, what they do and where they live (5–6 short sentences).",
   "sub": "Names at least four family members, uses můj / moje, one possessive such as Tomův or Tomova, and mám with the object form of a family word.",
   "use": [
    "rodina",
    "dcera",
    "manžel"
   ],
   "model": [
    "Moje rodina není moc velká. Můj manžel je učitel. Moje dcera je zdravotní sestra a můj syn studuje v zahraničí. Mám jednoho bratra, Toma. Tomův syn je doktor. Můj strýc a moje teta žijí ve Francii.",
    "Uses short sentences, possessives můj / moje and one Tomův, and mám with the object form (jednoho bratra)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Pozvání: inviting and arranging to meet",
  "goal": "The learner can invite someone with pozvat na + accusative, accept or decline, and fix a time and place to meet.",
  "can": [
   "I can invite: Můžu tě pozvat na večeři? Pozval jsem Toma na kávu.",
   "I can accept with Přijdu v neděli and Těším se na to, or decline: Pozval jsem ji na večeři, ale ona odmítla.",
   "I can arrange a meeting: Sejdeme se tady."
  ],
  "words": [
   [
    "pozvat",
    "to invite",
    "v"
   ],
   [
    "pozvání",
    "invitation",
    "n"
   ],
   [
    "večeře",
    "dinner",
    "n"
   ],
   [
    "oběd",
    "lunch",
    "n"
   ],
   [
    "oslava",
    "celebration, party",
    "n"
   ],
   [
    "narozeniny",
    "birthday",
    "n"
   ],
   [
    "svatba",
    "wedding",
    "n"
   ],
   [
    "schůzka",
    "meeting, appointment",
    "n"
   ],
   [
    "odmítla",
    "she declined (past of odmítnout)",
    "v"
   ],
   [
    "těšit se",
    "to look forward",
    "v"
   ],
   [
    "sejdeme se",
    "we'll meet",
    "phrase"
   ],
   [
    "bohužel",
    "unfortunately",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining",
   "summary": "Use pozvat + person + na + accusative: Pozval jsem Toma na kávu (I invited Tom for coffee).",
   "body": [
    "To invite someone, use **pozvat** with the person as the object and **na** + the accusative for the event: **Pozval jsem Toma na kávu** (I invited Tom for coffee; káva becomes **kávu**), **Můj šéf mě pozval na večeři** (My boss invited me to dinner), **Tom mě pozval na oběd** (Tom invited me for lunch).",
    "To ask, put **pozvat** after **můžu**: **Můžu tě pozvat na večeři?** (May I invite you to dinner?). To suggest inviting someone together, use **Co kdybychom**: **Co kdybychom pozvali Toma na večeři?** (How about we invite Tom for dinner?).",
    "To accept, say when you will come with a perfective verb, which points to the future: **Přijdu v neděli** (I will come on Sunday). **Těšit se na** + accusative means \"look forward to\": **Těším se na to** (I'm looking forward to it), **Těším se na letní prázdniny**.",
    "To decline, Czech uses **odmítnout**: **Odmítla pozvání** (She declined the invitation), **Pozval jsem ji na večeři, ale ona odmítla**. To fix the place, say **Sejdeme se tady** (Let's just meet here); a time follows with **v**: **Řekl mi, že se sejdeme v jednu na letišti** (He told me to meet him at one o'clock at the airport)."
   ],
   "ex": [
    [
     "Pozval jsem Toma na kávu.",
     "I invited Tom for coffee."
    ],
    [
     "Můžu tě pozvat na večeři?",
     "May I invite you to dinner?"
    ],
    [
     "Přijdu v neděli.",
     "I will come on Sunday."
    ],
    [
     "Těším se na to.",
     "I'm looking forward to it."
    ],
    [
     "Pozval jsem ji na večeři, ale ona odmítla.",
     "I invited her for dinner but she refused."
    ],
    [
     "Sejdeme se tady.",
     "Let's just meet here."
    ]
   ],
   "drills": [
    [
     "Say in Czech: Tom invited me for lunch.",
     [
      "Tom mě pozval na oběd."
     ]
    ],
    [
     "Say in Czech: My friends invited me to dinner.",
     [
      "Moji přátelé mě pozvali na večeři."
     ]
    ],
    [
     "Say in Czech: He invited us to his wedding.",
     [
      "Pozval nás na svoji svatbu."
     ]
    ],
    [
     "Say in Czech: I'm looking forward to the summer vacation.",
     [
      "Těším se na letní prázdniny."
     ]
    ],
    [
     "Say in Czech: She declined the invitation.",
     [
      "Odmítla pozvání."
     ]
    ],
    [
     "Say in Czech: I hope you'll come to my birthday party.",
     [
      "Doufám, že přijdeš na moji oslavu narozenin."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Máš čas v sobotu?",
   "lines": [
    [
     "A",
     "Ahoj, můžu tě pozvat na večeři?",
     "Hi, may I invite you to dinner?"
    ],
    [
     "B",
     "Díky za pozvání. Kdy?",
     "Thanks for the invitation. When?"
    ],
    [
     "A",
     "V neděli. Pozval jsem i Toma.",
     "On Sunday. I invited Tom too."
    ],
    [
     "B",
     "Bohužel v neděli nemůžu, mám schůzku.",
     "Unfortunately I can't on Sunday, I have a meeting."
    ],
    [
     "A",
     "Co kdybychom šli v sobotu na oběd?",
     "How about we go for lunch on Saturday?"
    ],
    [
     "B",
     "Dobře, přijdu v sobotu. Těším se na to.",
     "Fine, I'll come on Saturday. I'm looking forward to it."
    ],
    [
     "A",
     "Sejdeme se tady v jednu.",
     "Let's meet here at one."
    ],
    [
     "B",
     "Dobře. Díky!",
     "Fine. Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Why can't B come on Sunday?",
     "a": [
      "B has a meeting",
      "a meeting",
      "meeting"
     ]
    },
    {
     "q": "When and where will they meet?",
     "a": [
      "here on Saturday at one",
      "on Saturday at one",
      "Saturday at one o'clock"
     ]
    }
   ]
  },
  "text": {
   "title": "Pozvání na oslavu",
   "kind": "Letter",
   "paras": [
    [
     "Ahoj Tome, v sobotu mám narozeniny. Doufám, že přijdeš na moji oslavu narozenin.",
     "Hi Tom, it's my birthday on Saturday. I hope you'll come to my birthday party."
    ],
    [
     "Pozval jsem jen své nejbližší přátele. Sejdeme se u mě doma v sedm.",
     "I only invited my closest friends. We'll meet at my place at seven."
    ],
    [
     "Jestli nemůžeš přijít, napiš mi. Těším se na tebe.",
     "If you can't come, write to me. I'm looking forward to seeing you."
    ]
   ],
   "qs": [
    {
     "q": "Why is there a party?",
     "a": [
      "It's the writer's birthday",
      "a birthday",
      "birthday"
     ]
    },
    {
     "q": "Who is invited?",
     "a": [
      "only the closest friends",
      "closest friends",
      "the writer's closest friends"
     ]
    },
    {
     "q": "Where and when do they meet?",
     "a": [
      "at the writer's home at seven",
      "at home at seven",
      "at seven"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message inviting a friend to dinner for your birthday: say what, when and where, who else is coming, and ask them to reply (6–8 sentences).",
   "sub": "Uses pozvat na + accusative, a day with v, a meeting place with Sejdeme se, and a closing with Těším se.",
   "use": [
    "pozvat",
    "narozeniny",
    "sejdeme se"
   ],
   "model": [
    "Ahoj Mary! Chci tě pozvat na večeři, protože mám v sobotu narozeniny. Pozval jsem jen své nejbližší přátele. Přijde Tom a taky moje sestra. Sejdeme se v sobotu v sedm u mě doma. Prosím, napiš mi do pátku, jestli můžeš přijít. Těším se na tebe!",
    "States the event, the day, the time, the place and the other guests, asks for a reply, and closes warmly with Těším se na tebe."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nejprve, pak, poté, co: telling events in order",
  "goal": "The learner can narrate past events in sequence with nejprve, pak, poté, co, předtím, než and jakmile.",
  "can": [
   "I can order steps with nejprve / nejdřív and pak / potom: Nejprve jsem Tomovi všechno vysvětlil.",
   "I can link events with poté, co and předtím, než: Mary začala plakat poté, co si přečetla dopis od Toma.",
   "I can say 'as soon as' with jakmile: Jakmile se o tom dozvěděla, ihned sem přišla."
  ],
  "words": [
   [
    "nejprve",
    "first, at first",
    "adv"
   ],
   [
    "nejdřív",
    "first",
    "adv"
   ],
   [
    "pak",
    "then",
    "adv"
   ],
   [
    "potom",
    "then, afterwards",
    "adv"
   ],
   [
    "poté, co",
    "after (linking two events)",
    "conj"
   ],
   [
    "potom, co",
    "after (linking two events)",
    "conj"
   ],
   [
    "předtím, než",
    "before (linking two events)",
    "conj"
   ],
   [
    "jakmile",
    "as soon as",
    "conj"
   ],
   [
    "krátce",
    "shortly",
    "adv"
   ],
   [
    "příště",
    "next time",
    "adv"
   ],
   [
    "dopis",
    "letter",
    "n"
   ],
   [
    "přečetla",
    "she read (past of přečíst)",
    "v"
   ],
   [
    "posadil se",
    "he sat down",
    "v"
   ],
   [
    "přijel",
    "he arrived",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: nejprve, pak, poté, co, předtím, než",
   "summary": "Order events with nejprve … pak: Nejprve jsem Tomovi všechno vysvětlil (First I explained everything to Tom).",
   "body": [
    "Open the first step with **nejprve** or **nejdřív** (both mean \"first\"): **Nejprve jsem Tomovi všechno vysvětlil** (First I explained everything to Tom), **Příště se nejdřív zeptej Toma** (Next time ask Tom first).",
    "Give the next step with **pak** or **potom** (then): **Rozhlédl se a pak se posadil na židli** (He looked around, then he sat on the chair), **A potom se sám posadil** (And then he sat down himself).",
    "To tie one event to another, use **poté, co** or **potom, co** (after) with a past verb. Note the comma inside the linker: **Mary začala plakat poté, co si přečetla dopis od Toma** (Mary started crying after reading Tom's letter), **Tom přijel krátce potom, co Mary odešla** (Tom arrived shortly after Mary left).",
    "For \"before\" use **předtím, než** or just **než**: **Kde jsi pracoval předtím, než jsi přišel sem?** (Where did you work before you came here?). With a perfective verb in the present form it points to the future: **Než odejdeš, ukliď si pokoj** (Before you go, clean your room). For \"as soon as\" use **jakmile**: **Jakmile se o tom dozvěděla, ihned sem přišla** (She came here as soon as she heard of it)."
   ],
   "ex": [
    [
     "Nejprve jsem Tomovi všechno vysvětlil.",
     "First I explained everything to Tom."
    ],
    [
     "Rozhlédl se a pak se posadil na židli.",
     "He looked around, then he sat on the chair."
    ],
    [
     "Mary začala plakat poté, co si přečetla dopis od Toma.",
     "Mary started crying after reading Tom's letter."
    ],
    [
     "Tom přijel krátce potom, co Mary odešla.",
     "Tom arrived shortly after Mary left."
    ],
    [
     "Kde jsi pracoval předtím, než jsi přišel sem?",
     "Where did you work before you came here?"
    ],
    [
     "Jakmile se o tom dozvěděla, ihned sem přišla.",
     "She came here as soon as she heard of it."
    ]
   ],
   "drills": [
    [
     "Say in Czech: Next time ask Tom first.",
     [
      "Příště se nejdřív zeptej Toma."
     ]
    ],
    [
     "Say in Czech: Tom finished his speech, and then he collapsed.",
     [
      "Tom dokončil svůj proslov, a pak se zhroutil."
     ]
    ],
    [
     "Say in Czech: Before you go, clean your room.",
     [
      "Než odejdeš, ukliď si pokoj."
     ]
    ],
    [
     "Say in Czech: As soon as he opened the door, he smelled something burning.",
     [
      "Jakmile otevřel dveře, ucítil, že se něco pálí."
     ]
    ],
    [
     "Say in Czech: Wash your hands and face first.",
     [
      "Nejprve si umyjte ruce a obličej."
     ]
    ],
    [
     "Say in Czech, using předtím, než: I rode a motorcycle for three years before I started driving a car.",
     [
      "Tři roky jsem jezdil na motorce předtím, než jsem začal řídit auto."
     ]
    ]
   ],
   "mistake": [
    "Mary začala plakat poté si přečetla dopis.",
    "Mary začala plakat poté, co si přečetla dopis od Toma.",
    "As a linker, 'after' is poté, co: the word co is needed before the second clause."
   ]
  },
  "dialogue": {
   "title": "Co se stalo včera?",
   "lines": [
    [
     "A",
     "Co se stalo včera večer?",
     "What happened last night?"
    ],
    [
     "B",
     "Nejprve jsem přišel domů a pak jsem si přečetl dopis od Toma.",
     "First I came home and then I read Tom's letter."
    ],
    [
     "A",
     "A potom?",
     "And then?"
    ],
    [
     "B",
     "Jakmile jsem ho přečetl, zavolal jsem Mary.",
     "As soon as I had read it, I called Mary."
    ],
    [
     "A",
     "Co ti řekla?",
     "What did she tell you?"
    ],
    [
     "B",
     "Řekla, že Tom odešel krátce potom, co jsem odjel.",
     "She said that Tom left shortly after I had gone."
    ],
    [
     "A",
     "Kde jsi byl předtím, než jsi přišel domů?",
     "Where were you before you came home?"
    ],
    [
     "B",
     "V práci. Nejdřív jsem musel všechno vysvětlit Tomovi.",
     "At work. First I had to explain everything to Tom."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first after coming home?",
     "a": [
      "read Tom's letter",
      "read a letter from Tom",
      "read the letter"
     ]
    },
    {
     "q": "Whom did B call?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "Where was B before coming home?",
     "a": [
      "at work",
      "work"
     ]
    }
   ]
  },
  "text": {
   "title": "Cesta do zoo",
   "kind": "Story",
   "paras": [
    [
     "Nejprve jsem jel vlakem, a pak autobusem. Krátce potom, co jsem přijel, začalo pršet.",
     "First I went by train, and then by bus. Shortly after I arrived, it started to rain."
    ],
    [
     "Než jsem našel vchod, byl jsem úplně mokrý. Jakmile jsem vešel dovnitř, posadil jsem se a dal si kávu.",
     "Before I found the entrance, I was completely wet. As soon as I went inside, I sat down and had a coffee."
    ],
    [
     "Potom přestalo pršet. Nakonec jsem viděl všechna zvířata a večer jsem jel domů.",
     "Then it stopped raining. In the end I saw all the animals and in the evening I went home."
    ]
   ],
   "qs": [
    {
     "q": "How did the writer travel?",
     "a": [
      "by train and then by bus",
      "train and bus"
     ]
    },
    {
     "q": "What happened shortly after the writer arrived?",
     "a": [
      "it started to rain",
      "it rained",
      "rain"
     ]
    },
    {
     "q": "What did the writer do as soon as he went inside?",
     "a": [
      "sat down and had a coffee",
      "had a coffee",
      "sat down"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short story (80–150 words) about a trip or an unexpected day, telling the events in the order they happened.",
   "sub": "Orders at least four events with nejprve / nejdřív, pak / potom, one clause with poté, co or předtím, než, and one with jakmile.",
   "use": [
    "nejprve",
    "pak",
    "jakmile"
   ],
   "model": [
    "V sobotu jsem jel na výlet do hor. Nejprve jsem jel vlakem, a pak autobusem. Krátce potom, co jsem přijel, začalo pršet. Neměl jsem deštník, a tak jsem běžel do malé kavárny. Jakmile jsem vešel dovnitř, uviděl jsem starého kamaráda ze školy! Dali jsme si kávu a dlouho jsme si povídali. Potom přestalo pršet a šli jsme spolu do lesa. Našli jsme tam spoustu hub a domluvili jsme se, že příští víkend pojedeme na výlet spolu. Večer mě kamarád odvezl autem domů.",
    "Each sentence moves the story forward with a sequence word, and the clauses with potom, co and jakmile tie events together."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Určitě, musel, nemohl: deduction about the past",
  "goal": "The learner can say what must have, might have and cannot have happened with určitě, musel, možná and nemohl.",
  "can": [
   "I can deduce the present: Ty musíš být Tom; To nemůže být Tomovo auto.",
   "I can deduce the past with určitě or musel: Okno určitě rozbil ten chlapec; Tom to musel nechat někde jinde.",
   "I can rule out or allow a possibility: Mary to nemohla udělat; Možná zmeškal poslední vlak."
  ],
  "words": [
   [
    "určitě",
    "surely, must (in deductions)",
    "adv"
   ],
   [
    "musel",
    "he must have (with an infinitive)",
    "v"
   ],
   [
    "musela",
    "she must have (with an infinitive)",
    "v"
   ],
   [
    "nemohl",
    "he can't have, he couldn't (with an infinitive)",
    "v"
   ],
   [
    "nemohla",
    "she can't have, she couldn't (with an infinitive)",
    "v"
   ],
   [
    "zmeškal",
    "he missed (a train or bus)",
    "v"
   ],
   [
    "klíče",
    "keys",
    "n"
   ],
   [
    "vzhůru",
    "awake, up",
    "adv"
   ],
   [
    "rozbil",
    "he broke",
    "v"
   ],
   [
    "někde jinde",
    "somewhere else",
    "phrase"
   ],
   [
    "nechal",
    "he left (something somewhere)",
    "v"
   ],
   [
    "ublížit",
    "to hurt",
    "v"
   ],
   [
    "chlapec",
    "boy",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction: určitě, musel, nemohl, možná",
   "summary": "For 'must have', Czech uses určitě with the past tense: Určitě jsem udělal chybu (I must have made a mistake).",
   "body": [
    "About the present, **musí / musíš** + **být** states a confident guess, and **nemůže být** rules one out: **Ty musíš být Tom** (You must be Tom), **To nemůže být Tomovo auto. Musí být někoho jiného** (It cannot be Tom's car. It must be someone else's). **Určitě** with the present does the same job: **Tom je určitě osamělý** (Tom must be lonely).",
    "Czech has no separate \"must have\" tense. The commonest way is **určitě** with the ordinary past tense: **Určitě jsem udělal chybu** (I must have made a mistake), **Okno určitě rozbil ten chlapec** (The boy must have broken the window).",
    "The past of **muset** with an infinitive gives the same meaning: **Tom to musel nechat někde jinde** and **Tom to určitě nechal někde jinde** are both glossed \"Tom must have left it somewhere else\". The participle agrees with the subject: **Musela tam být přesně v pět** (She must have been there at five precisely).",
    "To say something cannot have happened, use the past of **moci** in the negative, **nemohl / nemohla** + infinitive: **Mary to nemohla udělat** (Mary couldn't have done it), **Tom nám nemohl rozumět** (Tom couldn't have understood us). For a weaker guess, **možná** + past means \"may have\": **Možná zmeškal poslední vlak** (He may have missed the last train)."
   ],
   "ex": [
    [
     "Ty musíš být Tom.",
     "You must be Tom."
    ],
    [
     "Okno určitě rozbil ten chlapec.",
     "The boy must have broken the window."
    ],
    [
     "Tom to musel nechat někde jinde.",
     "Tom must have left it somewhere else."
    ],
    [
     "Tom to určitě nechal někde jinde.",
     "Tom must have left it somewhere else."
    ],
    [
     "Mary to nemohla udělat.",
     "Mary couldn't have done it."
    ],
    [
     "Možná zmeškal poslední vlak.",
     "He may have missed the last train."
    ]
   ],
   "drills": [
    [
     "Say in Czech with určitě: You must be tired after such a long trip (to a man).",
     [
      "Po tak dlouhé cestě jsi určitě unavený."
     ]
    ],
    [
     "Say in Czech with musela: She must have been there at five precisely.",
     [
      "Musela tam být přesně v pět."
     ]
    ],
    [
     "Say in Czech: Tom couldn't have hurt her.",
     [
      "Tom jí nemohl ublížit."
     ]
    ],
    [
     "Say in Czech with možná: He may have taken the wrong train.",
     [
      "Možná jel špatným vlakem."
     ]
    ],
    [
     "Say in Czech with určitě: You must have stayed up late (to a woman).",
     [
      "Určitě jsi zůstala dlouho vzhůru."
     ]
    ],
    [
     "Say in Czech: It cannot be Tom's car. It must be someone else's.",
     [
      "To nemůže být Tomovo auto. Musí být někoho jiného."
     ]
    ]
   ],
   "mistake": [
    "Mary to nemůže udělat.",
    "Mary to nemohla udělat.",
    "For 'couldn't have done', the negative modal itself goes into the past: nemohla + infinitive. Nemůže udělat means 'can't do'."
   ]
  },
  "dialogue": {
   "title": "Kde jsou moje klíče?",
   "lines": [
    [
     "A",
     "Hledám své klíče. Možná jsem je nechal doma.",
     "I'm looking for my keys. I might have left them at home."
    ],
    [
     "B",
     "Doma nejsou. Určitě jsi je nechal v práci.",
     "They aren't at home. You must have left them at work."
    ],
    [
     "A",
     "To nemůže být. V práci jsem dnes nebyl.",
     "That can't be. I wasn't at work today."
    ],
    [
     "B",
     "Tak je musel vzít Tom.",
     "Then Tom must have taken them."
    ],
    [
     "A",
     "Tom je nemohl vzít. Je v Bostonu.",
     "Tom can't have taken them. He's in Boston."
    ],
    [
     "B",
     "Tak se podívej do auta.",
     "Then look in the car."
    ],
    [
     "A",
     "Tady jsou! Určitě jsem je tam nechal ráno.",
     "Here they are! I must have left them there in the morning."
    ]
   ],
   "qs": [
    {
     "q": "Where does B first think the keys are?",
     "a": [
      "at work",
      "work"
     ]
    },
    {
     "q": "Why can't Tom have taken the keys?",
     "a": [
      "He is in Boston",
      "Tom is in Boston",
      "in Boston"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague did not come to an important meeting and nobody knows why. Write a note to your team (80–150 words) guessing what must have, might have and cannot have happened.",
   "sub": "Makes at least one strong guess with určitě or musel, one weaker guess with možná, and rules one possibility out with nemohl.",
   "use": [
    "určitě",
    "musel",
    "nemohl"
   ],
   "model": [
    "Milí kolegové, Tom dnes nepřišel na důležitou schůzku a nikdo neví proč. Zapomenout na ni nemohl, protože jsem s ním včera večer mluvil a všechno měl připravené. Musel mít nějaký problém. Možná zmeškal vlak, nebo jel špatným vlakem. Taky je možné, že je nemocný, protože už včera nevypadal dobře. Telefon nebere, takže ho určitě nechal doma. Za chvíli zavolám jeho ženě a hned vám napíšu, co jsem se dozvěděl. Snad se mu nic nestalo. Začněte zatím bez něj, prosím. Petr",
    "Moves between strong guesses (musel, určitě) and weaker ones (možná, je možné) and rules one cause out with nemohl."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Byl to Tom, kdo…: emphasis and focus",
  "goal": "The learner can put the stress on one person or thing with Byl to … kdo / co, To ty jsi …, and frame a fact with Je jasné, že.",
  "can": [
   "I can single out a person: Byl to Tom, kdo mi to doručil.",
   "I can single out a thing: Byl to alkohol, co mu zničilo život; Byla to chyba, která Toma stála život.",
   "I can frame a fact with Je jasné, že / Je smutné, že / Není to náhoda, že."
  ],
  "words": [
   [
    "trápení",
    "misery, suffering",
    "n"
   ],
   [
    "doručil",
    "he delivered",
    "v"
   ],
   [
    "vyprávěl",
    "he told (a story)",
    "v"
   ],
   [
    "navrhl",
    "he suggested",
    "v"
   ],
   [
    "zničilo",
    "it destroyed",
    "v"
   ],
   [
    "alkohol",
    "alcohol",
    "n"
   ],
   [
    "jasné",
    "clear, obvious",
    "adj"
   ],
   [
    "smutné",
    "sad",
    "adj"
   ],
   [
    "škoda",
    "pity, shame",
    "n"
   ],
   [
    "náhoda",
    "coincidence, chance",
    "n"
   ],
   [
    "zpěvák",
    "singer",
    "n"
   ],
   [
    "způsobil",
    "he caused",
    "v"
   ]
  ],
  "grammar": {
   "title": "Emphasis: Byl to … kdo / co, To ty jsi …",
   "summary": "To stress who did something, say Byl to Tom, kdo mi to doručil (It was Tom who delivered it to me).",
   "body": [
    "To single out a person, Czech uses **Byl to** + the person + **kdo** + the rest: **Byl to Tom, kdo mi to doručil** (It was Tom who delivered it to me), **Byl to Tom, kdo mi vyprávěl tenhle příběh** (It was Tom that told me this story).",
    "To single out a thing, **co** can follow: **Byl to alkohol, co mu zničilo život** (It was alcohol that destroyed his life); the verb after **co** is neuter (**zničilo**). A relative word that agrees with the noun also works: **Byla to chyba, která Toma stála život** (It was a mistake that cost Tom his life). Here **byla** and **která** agree with the feminine **chyba**.",
    "In speech the focus can be put first with **To** + a pronoun: **To ty jsi navrhl tento film** (It was you who suggested this film), **To ty jsi s tím začal** (You're the one who started this).",
    "To frame a whole fact, use **Je / Bylo** + an adjective in **-é** + **že**: **Je jasné, že Tom tam nebyl** (It's clear that Tom wasn't there), **Je smutné, že jsi nepřijel** (It is sad that you did not come). A noun works the same way: **Není to náhoda, že jsem ve svém životě poznal Toma** (It's not a coincidence that I have met Tom in my life)."
   ],
   "ex": [
    [
     "Byl to Tom, kdo mi to doručil.",
     "It was Tom who delivered it to me."
    ],
    [
     "Byl to alkohol, co mu zničilo život.",
     "It was alcohol that destroyed his life."
    ],
    [
     "Byla to chyba, která Toma stála život.",
     "It was a mistake that cost Tom his life."
    ],
    [
     "To ty jsi navrhl tento film.",
     "It was you who suggested this film."
    ],
    [
     "Je jasné, že Tom tam nebyl.",
     "It's clear that Tom wasn't there."
    ],
    [
     "Je smutné, že jsi nepřijel.",
     "It is sad that you did not come."
    ]
   ],
   "drills": [
    [
     "Say in Czech, stressing Tom: It was Tom that told me this story.",
     [
      "Byl to Tom, kdo mi vyprávěl tenhle příběh."
     ]
    ],
    [
     "Say in Czech, stressing Tom: It was Tom who put Mary through this misery.",
     [
      "Byl to Tom, kdo způsobil Mary tohle trápení."
     ]
    ],
    [
     "Say in Czech, stressing 'you': You're the one who started this.",
     [
      "To ty jsi s tím začal."
     ]
    ],
    [
     "Say in Czech: It was obvious that Tom didn't like them.",
     [
      "Bylo jasné, že je Tom nemá rád."
     ]
    ],
    [
     "Say in Czech: It is a pity that the singer died so young.",
     [
      "Je to škoda, že ten zpěvák zemřel tak mladý."
     ]
    ],
    [
     "Say in Czech: It's not a coincidence that I have met Tom in my life.",
     [
      "Není to náhoda, že jsem ve svém životě poznal Toma."
     ]
    ]
   ],
   "mistake": [
    "Byl to alkohol, co mu zničil život.",
    "Byl to alkohol, co mu zničilo život.",
    "After co the verb is neuter: zničilo, not zničil."
   ]
  },
  "dialogue": {
   "title": "Kdo to udělal?",
   "lines": [
    [
     "A",
     "Kdo to udělal?",
     "Who did it?"
    ],
    [
     "B",
     "Byl to Tom, kdo to udělal.",
     "It was Tom who did it."
    ],
    [
     "A",
     "To nemůže být pravda. Je jasné, že Tom tam nebyl.",
     "That can't be true. It's clear that Tom wasn't there."
    ],
    [
     "B",
     "Ne, to ty jsi s tím začal.",
     "No, you're the one who started this."
    ],
    [
     "A",
     "Já? Byl to Tom, kdo mi to řekl.",
     "Me? It was Tom who told me."
    ],
    [
     "B",
     "Je smutné, že si nevěříme.",
     "It's sad that we don't trust each other."
    ],
    [
     "A",
     "Máš pravdu. Není to náhoda, že se hádáme.",
     "You're right. It's no coincidence that we're arguing."
    ]
   ],
   "qs": [
    {
     "q": "Whom does B blame first?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does B find sad?",
     "a": [
      "that they don't trust each other",
      "they don't trust each other"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kvůli, díky, takže: cause and effect",
  "goal": "The learner can name causes with kvůli and díky + dative or kvůli tomu, že, and state results with takže, a tak and způsobit.",
  "can": [
   "I can give a cause with kvůli + dative: Opozdil se kvůli sněhu; Silnice je kvůli nehodě uzavřena.",
   "I can give a whole-clause cause: Tom se dostal do potíží kvůli tomu, že řekl pravdu.",
   "I can state a result with takže / a tak: Byl jsem unavený, a tak jsem šel domů."
  ],
  "words": [
   [
    "kvůli",
    "because of",
    "prep"
   ],
   [
    "díky",
    "thanks to; thanks",
    "prep"
   ],
   [
    "takže",
    "so (as a result)",
    "conj"
   ],
   [
    "a tak",
    "and so",
    "conj"
   ],
   [
    "způsobilo",
    "it caused",
    "v"
   ],
   [
    "nehodě",
    "accident (after kvůli: nehoda)",
    "n"
   ],
   [
    "uzavřena",
    "closed (of a road)",
    "adj"
   ],
   [
    "odložen",
    "postponed",
    "adj"
   ],
   [
    "nemoci",
    "illness (after kvůli: nemoc)",
    "n"
   ],
   [
    "termín",
    "deadline",
    "n"
   ],
   [
    "hluku",
    "noise (after kvůli: hluk)",
    "n"
   ],
   [
    "vichřice",
    "windstorm",
    "n"
   ],
   [
    "škody",
    "damage",
    "n"
   ],
   [
    "potíží",
    "trouble",
    "n"
   ],
   [
    "zpoždění",
    "delay",
    "n"
   ],
   [
    "ujel",
    "drove off, was missed (of a train or bus)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: kvůli, díky, takže, a tak",
   "summary": "Kvůli + dative names a cause: Opozdil se kvůli sněhu (He was late because of the snow).",
   "body": [
    "**Kvůli** (because of) takes the dative: **sníh** becomes **sněhu**, **nehoda** becomes **nehodě**. **Opozdil se kvůli sněhu** (He was late because of the snow), **Silnice je kvůli nehodě uzavřena** (The road is blocked because of an accident). It often sits in the middle of the sentence, before the verb form: **Zápas byl kvůli počasí odložen**.",
    "**Díky** + dative means \"thanks to\": **Díky internetu žijeme v érě prokrastinace** (Thanks to the internet, we're living in the era of procrastination). For thanking someone for something, Czech uses **díky za** + accusative instead: **Díky za pomoc** (Thanks for the help).",
    "When the cause is a whole clause, use **kvůli tomu, že**: **Tom se dostal do potíží kvůli tomu, že řekl pravdu** (Tom got in trouble for telling the truth), **Vyhodili ho ze školy kvůli tomu, že se pral** (He was expelled from school for fighting).",
    "To state the result, put **takže** or **a tak** (so) before the second clause, after a comma: **Ukradli mi peněženku, takže zavolám policii** (My wallet has been stolen, so I'm going to call the police), **Byl jsem unavený, a tak jsem šel domů** (I was tired, so I went home). The verb **způsobit** names the cause directly: **Co to způsobilo?** (What caused this?)."
   ],
   "ex": [
    [
     "Opozdil se kvůli sněhu.",
     "He was late because of the snow."
    ],
    [
     "Silnice je kvůli nehodě uzavřena.",
     "The road is blocked because of an accident."
    ],
    [
     "Díky internetu žijeme v érě prokrastinace.",
     "Thanks to the internet, we're living in the era of procrastination."
    ],
    [
     "Tom se dostal do potíží kvůli tomu, že řekl pravdu.",
     "Tom got in trouble for telling the truth."
    ],
    [
     "Ukradli mi peněženku, takže zavolám policii.",
     "My wallet has been stolen, so I'm going to call the police."
    ],
    [
     "Byl jsem unavený, a tak jsem šel domů.",
     "I was tired, so I went home."
    ]
   ],
   "drills": [
    [
     "Say in Czech, with kvůli and počasí: The game was put off because of the weather.",
     [
      "Zápas byl kvůli počasí odložen."
     ]
    ],
    [
     "Say in Czech: We can't sleep because of the noise.",
     [
      "Kvůli tomu hluku nemůžeme spát."
     ]
    ],
    [
     "Say in Czech: Tom won't be able to meet the deadline due to his illness.",
     [
      "Tom nebude schopen dodržet termín kvůli své nemoci."
     ]
    ],
    [
     "Say in Czech with takže: It's warm today so you can swim in the sea.",
     [
      "Dnes je teplo, takže si můžeš zaplavat v moři."
     ]
    ],
    [
     "Say in Czech with a tak: Tom forgot his umbrella, so I lent him mine.",
     [
      "Tom si zapomněl deštník, a tak jsem mu půjčil svůj."
     ]
    ],
    [
     "Say in Czech: What caused this?",
     [
      "Co to způsobilo?"
     ]
    ]
   ],
   "mistake": [
    "Opozdil se kvůli sníh.",
    "Opozdil se kvůli sněhu.",
    "Kvůli takes the dative, so sníh becomes sněhu."
   ]
  },
  "dialogue": {
   "title": "Proč jdeš pozdě?",
   "lines": [
    [
     "A",
     "Proč jdeš tak pozdě?",
     "Why are you so late?"
    ],
    [
     "B",
     "Mám zpoždění, protože mi ujel vlak.",
     "I'm late since I missed my train."
    ],
    [
     "A",
     "Zase? Minulý týden ses opozdil kvůli sněhu.",
     "Again? Last week you were late because of the snow."
    ],
    [
     "B",
     "Dnes je silnice kvůli nehodě uzavřena, takže autobus nejel.",
     "Today the road is closed because of an accident, so the bus didn't run."
    ],
    [
     "A",
     "Kvůli tobě jsme začali pozdě.",
     "Because of you we started late."
    ],
    [
     "B",
     "Promiň. Díky za pochopení.",
     "Sorry. Thanks for understanding."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late last week?",
     "a": [
      "because of the snow",
      "the snow",
      "snow"
     ]
    },
    {
     "q": "Why didn't the bus run today?",
     "a": [
      "the road was closed because of an accident",
      "an accident",
      "accident"
     ]
    }
   ]
  },
  "text": {
   "title": "Bouřka",
   "kind": "Article",
   "paras": [
    [
     "Kvůli silnému dešti se mi porouchalo auto. Silnice je kvůli nehodě uzavřena, takže jsem musel jít pěšky.",
     "Because of heavy rain my car broke down. The road is closed because of an accident, so I had to walk."
    ],
    [
     "Zápas byl kvůli počasí odložen. Způsobila vichřice nějaké škody? To zatím nikdo neví.",
     "The game was put off because of the weather. Did the storm cause any damage? Nobody knows that yet."
    ],
    [
     "Moji rodiče bydlí blízko řeky, a tak jsem jim zavolal. Díky bohu, jsou v pořádku.",
     "My parents live near the river, so I called them. Thank God, they are all right."
    ]
   ],
   "qs": [
    {
     "q": "Why did the writer have to walk?",
     "a": [
      "the road was closed because of an accident",
      "the car broke down and the road was closed",
      "an accident"
     ]
    },
    {
     "q": "What happened to the game?",
     "a": [
      "it was put off",
      "it was postponed",
      "postponed"
     ]
    },
    {
     "q": "Why did the writer call his parents?",
     "a": [
      "they live near the river",
      "because they live near the river"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Vzrostl o deset procent: figures and trends",
  "goal": "The learner can describe figures and trends precisely: rise and fall with vzrůst, zvýšit se, snížit se o, shares in procent, and approximations.",
  "can": [
   "I can describe a rise or fall: Trumanova popularita vzrostla; Směnný kurz dolaru se dramaticky zvýšil.",
   "I can give the size of a change with o + accusative: Můj příjem se snížil o deset procent.",
   "I can give shares and approximations: Osmnáct procent Venezuelců je nezaměstnaných; přibližně, téměř, nejméně."
  ],
  "words": [
   [
    "vzrostla",
    "rose, increased (feminine past of vzrůst)",
    "v"
   ],
   [
    "roste",
    "is growing, is rising",
    "v"
   ],
   [
    "zvýšil",
    "raised; with se: rose",
    "v"
   ],
   [
    "snížil",
    "lowered; with se: fell",
    "v"
   ],
   [
    "omezit",
    "to reduce, to limit",
    "v"
   ],
   [
    "procent",
    "percent (after numbers)",
    "n"
   ],
   [
    "počet",
    "number, count",
    "n"
   ],
   [
    "přibližně",
    "approximately",
    "adv"
   ],
   [
    "téměř",
    "almost, nearly",
    "adv"
   ],
   [
    "nejméně",
    "at least",
    "adv"
   ],
   [
    "průměru",
    "average (in v průměru: on average)",
    "n"
   ],
   [
    "populace",
    "population",
    "n"
   ],
   [
    "příjem",
    "income",
    "n"
   ],
   [
    "dramaticky",
    "dramatically",
    "adv"
   ],
   [
    "obyvatel",
    "inhabitants (after počet)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing figures and trends: vzrůst, zvýšit se, snížit se o",
   "summary": "The size of a change follows o + accusative: Můj příjem se snížil o deset procent (My income has decreased ten percent).",
   "body": [
    "For something that rises on its own, use **vzrůst** (past **vzrostl / vzrostla**) or, for an ongoing trend, **růst** (**roste**): **Trumanova popularita vzrostla** (Truman's popularity increased), **Populace roste** (The population is growing), **Cena roste** (The price is rising).",
    "**Zvýšit** and **snížit** need **se** when the figure itself rises or falls: **Směnný kurz dolaru se dramaticky zvýšil** (The dollar exchange rate has increased dramatically). Without **se** someone raises something: **Tom zvýšil hlas** (Tom raised his voice).",
    "The size of the change follows **o** + accusative: **Můj příjem se snížil o deset procent** (My income has decreased ten percent), **Oslo chce do roku 2030 omezit silniční dopravu o 30%** (Oslo wants to reduce car traffic by 30% by 2030). A multiple is given with **-krát**: **Ekonomická velikost Číny od té doby 90krát vzrostla** (China's economic size has grown by 90 times).",
    "After numbers such as **osmnáct** the noun **procent** is in the genitive plural and the verb is singular: **Osmnáct procent Venezuelců je nezaměstnaných** (Eighteen percent of Venezuelans are unemployed); compare **bylo evakuováno téměř 100 stálých obyvatel** (nearly 100 residents were evacuated). Hedge figures with **přibližně** (approximately), **téměř** (nearly) and **nejméně** (at least): **Počet obětí činí nejméně 15** (The death toll is at least 15)."
   ],
   "ex": [
    [
     "Trumanova popularita vzrostla.",
     "Truman's popularity increased."
    ],
    [
     "Směnný kurz dolaru se dramaticky zvýšil.",
     "The dollar exchange rate has increased dramatically."
    ],
    [
     "Můj příjem se snížil o deset procent.",
     "My income has decreased ten percent."
    ],
    [
     "Oslo chce do roku 2030 omezit silniční dopravu o 30%.",
     "Oslo wants to reduce car traffic by 30% by 2030."
    ],
    [
     "Osmnáct procent Venezuelců je nezaměstnaných a většina zaměstnaných pracuje v šedé ekonomice.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "Počet obětí činí nejméně 15 a očekává se, že toto číslo bude vzrůstat.",
     "The death toll is at least 15, a figure which is expected to rise."
    ]
   ],
   "drills": [
    [
     "Say in Czech: The population is growing.",
     [
      "Populace roste."
     ]
    ],
    [
     "Say in Czech: Alcohol abuse among the young has increased.",
     [
      "Zneužívání alkoholu u mladistvých se zvýšilo."
     ]
    ],
    [
     "Say in Czech: I make an average of ten mistakes a day.",
     [
      "V průměru udělám deset chyb za den."
     ]
    ],
    [
     "Say in Czech: The number of visible stars is very great.",
     [
      "Počet viditelných hvězd je velmi vysoký."
     ]
    ],
    [
     "Say in Czech: Since then, China's economic size has grown by 90 times.",
     [
      "Ekonomická velikost Číny od té doby 90krát vzrostla."
     ]
    ],
    [
     "Say in Czech: Tokyo has a larger population than any other city in Japan.",
     [
      "Tokio má počet obyvatel větší než jakékoli jiné město v Japonsku."
     ]
    ]
   ],
   "mistake": [
    "Můj příjem snížil o deset procent.",
    "Můj příjem se snížil o deset procent.",
    "When a figure falls by itself, snížit needs se; without se someone lowers something."
   ]
  },
  "dialogue": {
   "title": "Nová čísla",
   "lines": [
    [
     "A",
     "Co říkají nová čísla o naší firmě?",
     "What do the new figures say about our firm?"
    ],
    [
     "B",
     "Počet zaměstnanců vzrostl přibližně o třetinu.",
     "The number of employees rose by about a third."
    ],
    [
     "A",
     "A můj příjem se snížil o deset procent.",
     "And my income has decreased ten percent."
    ],
    [
     "B",
     "To je škoda. Cena roste, ale platy ne.",
     "That’s a pity. The price is rising, but salaries aren’t."
    ],
    [
     "A",
     "Kolik lidí je s tím spokojených?",
     "How many people are satisfied with that?"
    ],
    [
     "B",
     "Téměř nikdo. Většina zaměstnanců chce odejít.",
     "Almost nobody. Most employees want to leave."
    ]
   ],
   "qs": [
    {
     "q": "By how much did the number of employees rise?",
     "a": [
      "by about a third",
      "about a third",
      "a third"
     ]
    },
    {
     "q": "What happened to A's income?",
     "a": [
      "it fell by ten percent",
      "it decreased ten percent",
      "ten percent less"
     ]
    }
   ]
  },
  "text": {
   "title": "Japonsko v číslech",
   "kind": "Article",
   "paras": [
    [
     "Japonsko je země, která je obklopená mořem. Japonsko má téměř 7 000 ostrovů.",
     "Japan is a country surrounded by sea. Japan has nearly 7,000 islands."
    ],
    [
     "Tokio má počet obyvatel větší než jakékoli jiné město v Japonsku. Zdá se, že v Japonsku je velký počet lidí s vysokým krevním tlakem.",
     "Tokyo has a larger population than any other city in Japan. There seems to be a large number of people in Japan with high blood pressure."
    ],
    [
     "Japonsko musí naftu dovážet. V Japonsku začíná nový školní rok v dubnu.",
     "Japan has to import oil. In Japan, the new school year begins in April."
    ]
   ],
   "qs": [
    {
     "q": "About how many islands does Japan have?",
     "a": [
      "nearly 7,000",
      "almost 7000",
      "7000"
     ]
    },
    {
     "q": "Which Japanese city has the largest population?",
     "a": [
      "Tokyo"
     ]
    },
    {
     "q": "When does the school year begin in Japan?",
     "a": [
      "in April",
      "April"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Zatímco, aniž, jelikož: building long sentences",
  "goal": "The learner can build long, formal sentences with zatímco, aniž by, jelikož, neboť, ačkoliv and přičemž.",
  "can": [
   "I can contrast or overlap two actions with zatímco: Tom je tady doma, zatímco vy jste tu jen hosté.",
   "I can say 'without doing' with aniž + conditional: Včera jsem šel spát, aniž bych si vyčistil zuby.",
   "I can give a formal reason with jelikož or neboť and add a detail with přičemž."
  ],
  "words": [
   [
    "zatímco",
    "while; whereas",
    "conj"
   ],
   [
    "aniž",
    "without (with by, bych, bychom)",
    "conj"
   ],
   [
    "jelikož",
    "since, because (formal)",
    "conj"
   ],
   [
    "neboť",
    "for, as (formal)",
    "conj"
   ],
   [
    "ačkoliv",
    "although",
    "conj"
   ],
   [
    "přičemž",
    "while, and at the same time",
    "conj"
   ],
   [
    "vzhledem k tomu, že",
    "given that",
    "phrase"
   ],
   [
    "hosté",
    "guests",
    "n"
   ],
   [
    "zdarma",
    "for free",
    "adv"
   ],
   [
    "výletě",
    "trip (after na: výlet)",
    "n"
   ],
   [
    "zloděj",
    "thief, burglar",
    "n"
   ],
   [
    "cokoliv",
    "anything",
    "pron"
   ],
   [
    "prakticky",
    "practically",
    "adv"
   ],
   [
    "jednat",
    "to act",
    "v"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: zatímco, aniž by, jelikož, přičemž",
   "summary": "Aniž + conditional means 'without doing': Včera jsem šel spát, aniž bych si vyčistil zuby (Last night, I went to bed without brushing my teeth).",
   "body": [
    "**Zatímco** has two uses. With two actions at the same time it means \"while\": **Ukradli mi peněženku, zatímco jsem spal** (My wallet was stolen while I was asleep). Between two contrasting facts it means \"whereas\": **Tom je tady doma, zatímco vy jste tu jen hosté** (Tom lives here, whereas you are only guests).",
    "**Aniž** (without doing) is followed by the conditional, which agrees with the subject: **bych** for I, **by** for he or she, **bychom** for we. **Včera jsem šel spát, aniž bych si vyčistil zuby** (Last night, I went to bed without brushing my teeth); **Snažte se přejít přes pole, aniž by vás někdo viděl** (Try to cross the field without being seen).",
    "**Jelikož** gives a reason and can open the sentence: **Jelikož jsem nevěděl, co udělat, požádal jsem ho o radu** (Because I didn't know what to do, I asked him for advice). **Neboť** follows the main clause and sounds bookish: **Tento problém se zmenšuje, neboť výrobci objektivů dosahují při jejich výrobě vyšších standardů** (This is becoming less of an issue as lens manufacturers achieve higher standards). **Ačkoliv** concedes: **Ačkoliv se fyzický stav může měnit, chemická podoba zůstává stejná**.",
    "**Přičemž** adds a further fact about the same situation, a typical device of long written sentences: **Tato hra se hraje na trávě, přičemž tráva kolem jamky je posekaná na krátko a říká se jí zeleň** (The game is played on grass, and the grass around the hole is mown shorter and called the green). **Vzhledem k tomu, že** (given that) supplies background: **Je tu mnoho pláží vzhledem k tomu, že Auckland leží mezi dvěma přístavy**."
   ],
   "ex": [
    [
     "Ukradli mi peněženku, zatímco jsem spal.",
     "My wallet was stolen while I was asleep."
    ],
    [
     "Tom je tady doma, zatímco vy jste tu jen hosté.",
     "Tom lives here, whereas you are only guests."
    ],
    [
     "Včera jsem šel spát, aniž bych si vyčistil zuby.",
     "Last night, I went to bed without brushing my teeth."
    ],
    [
     "Snažte se přejít přes pole, aniž by vás někdo viděl.",
     "Try to cross the field without being seen."
    ],
    [
     "Jelikož jsem nevěděl, co udělat, požádal jsem ho o radu.",
     "Because I didn't know what to do, I asked him for advice."
    ],
    [
     "Tato hra se hraje na trávě, přičemž tráva kolem jamky je posekaná na krátko a říká se jí zeleň.",
     "The game is played on grass, and the grass around the hole is mown shorter and called the green."
    ]
   ],
   "drills": [
    [
     "Say in Czech with zatímco: Tom smokes up to twenty cigarettes a day, whereas Mary doesn't smoke at all.",
     [
      "Tom vykouří až dvacet cigaret denně, zatímco Mary nekouří vůbec."
     ]
    ],
    [
     "Say in Czech, opening with zatímco: A burglar broke into my house while I was away on a trip.",
     [
      "Zatímco jsem byl na výletě, zloděj se vloupal do mého domu."
     ]
    ],
    [
     "Say in Czech with aniž: Tom sat there for a moment without saying anything, and then he got up and left the room.",
     [
      "Tom tam chvilku seděl, aniž by cokoliv řekl, a pak vstal a odešel z místnosti."
     ]
    ],
    [
     "Say in Czech with ačkoliv: I don't speak English well even though I took it for six years at school.",
     [
      "Nemluvím anglicky dobře, ačkoliv jsem se angličtinu učil šest let ve škole."
     ]
    ],
    [
     "Say in Czech with jelikož: He has been unable to take the drugs needed to overcome his pain as they are banned from the Games.",
     [
      "Nemohl si vzít lék potřebný pro překonání bolesti, jelikož léčiva jsou na Hrách zakázána."
     ]
    ],
    [
     "Say in Czech with zatímco: Tom got it for free, whereas we had to pay for it.",
     [
      "Tom to dostal zdarma, zatímco my jsme za to museli zaplatit."
     ]
    ]
   ],
   "mistake": [
    "Včera jsem šel spát, aniž si vyčistil zuby.",
    "Včera jsem šel spát, aniž bych si vyčistil zuby.",
    "Aniž needs the conditional form that matches the subject: bych for I."
   ]
  },
  "dialogue": {
   "title": "Po poradě",
   "lines": [
    [
     "A",
     "Stalo se toho hodně, zatímco jsi byl pryč.",
     "A lot of things happened while you were away."
    ],
    [
     "B",
     "Proč Tom odešel, aniž by cokoliv řekl?",
     "Why did Tom leave without saying anything?"
    ],
    [
     "A",
     "Jelikož nevěděl, co říct, raději mlčel.",
     "Since he didn't know what to say, he preferred to keep quiet."
    ],
    [
     "B",
     "Zatímco my jsme pracovali, on nedělal prakticky nic.",
     "While we were working, he did practically nothing."
    ],
    [
     "A",
     "Ačkoliv to tak vypadá, Tom pracoval celou noc.",
     "Although it looks that way, Tom worked all night."
    ],
    [
     "B",
     "Nemůžeme jednat, aniž bychom s ním mluvili.",
     "We can't act without talking to him."
    ]
   ],
   "qs": [
    {
     "q": "Why did Tom say nothing, according to A?",
     "a": [
      "he didn't know what to say",
      "because he didn't know what to say"
     ]
    },
    {
     "q": "What does A say Tom actually did?",
     "a": [
      "he worked all night",
      "worked all night"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal account of an incident at work or while travelling for a report, linking the events in long sentences (100–130 words).",
   "sub": "Uses zatímco for simultaneous or contrasting actions, aniž + the right conditional form, and a formal reason with jelikož or neboť.",
   "use": [
    "zatímco",
    "aniž",
    "jelikož"
   ],
   "model": [
    "Dne 12. května jsem byl na služební cestě v Brně. Zatímco jsem byl odpoledne na jednání, zloděj se vloupal do mého pokoje v hotelu. Ukradl mi počítač a peněženku, aniž by ho někdo viděl. Když jsem se kolem šesté hodiny vrátil, byly dveře pokoje otevřené. Jelikož v počítači byly důležité dokumenty, zavolal jsem nejprve svému vedoucímu a hned potom policii. Zatímco policisté prohlíželi pokoj, napsal jsem seznam ukradených věcí. Žena z recepce řekla, že si ničeho nevšimla, neboť měla celé odpoledne mnoho práce. Ačkoliv policie přijela rychle, zloděje zatím nenašla. Musím přiznat, že jsem ráno odešel, aniž bych zkontroloval, zda jsou dveře opravdu zamčené. Za tuto chybu se omlouvám. Všechna hesla jsem ještě ten večer změnil.",
    "The sentences join events with different linkers, and aniž takes the conditional that matches its subject (by for the thief, bych for the writer). The date and the incident are invented for the exercise."
   ]
  }
 }
]);
