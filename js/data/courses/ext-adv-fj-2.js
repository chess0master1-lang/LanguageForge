import { advBlock } from './_adv.js';

// Fijian B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FJ_2 = advBlock('fj', 37, [
 {
  "level": "A1",
  "title": "Vaka: saying 'like'",
  "goal": "Say what something looks like or is like, using vaka and me vaka.",
  "can": [
   "Say that something is like something else with e vaka",
   "Say what something looks like with rairai tu vaka",
   "Use irairai for 'appearance'"
  ],
  "words": [
   [
    "vaka",
    "like, as",
    "prep"
   ],
   [
    "irairai",
    "appearance",
    "n"
   ],
   [
    "rumu",
    "room",
    "n"
   ],
   [
    "kalokalo",
    "star",
    "n"
   ],
   [
    "lomalagi",
    "sky",
    "n"
   ],
   [
    "draunikau",
    "leaf",
    "n"
   ],
   [
    "raibasikati",
    "transparent",
    "adj"
   ],
   [
    "tautauvata",
    "same, equal",
    "adj"
   ],
   [
    "sela",
    "cell",
    "n"
   ]
  ],
  "grammar": {
   "title": "Vaka: like and as",
   "summary": "Use vaka for 'like': E vaka ga e dua na matanitu means It is just like one country.",
   "body": [
    "The word **vaka** means 'like' or 'as'. In **Na Schengen zone, e vaka ga e dua na matanitu** (The Schengen zone works somewhat like one country), **e vaka** is followed by what the thing is like. In **Sa na vaka na wai na kena ivukivuki** (It's going to behave like water) the form is **vaka na** before the noun.",
    "To say how something looks, the examples use **irairai** 'appearance' or **rairai tu vaka**. **Ia e levu na ka e kune vei ira na manumanu e vaka tu ga na irairai ni dinosaur** says that things about birds still look like a dinosaur. **O ira na vunikau qo era rairai tu vaka na vuni niu lailai** (These plants look like a small palm tree) uses rairai tu vaka.",
    "The long form **me vaka** also appears, as in **E mamare ka raibasikati me vaka na wai** (It's transparent just the way water is). In every example the thing compared comes after vaka, so vaka introduces the comparison."
   ],
   "ex": [
    [
     "Na Schengen zone, e vaka ga e dua na matanitu.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "Ia e levu na ka e kune vei ira na manumanu e vaka tu ga na irairai ni dinosaur.",
     "But there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "O ira na vunikau qo era rairai tu vaka na vuni niu lailai vakaisalataki ena dua na draunikau gata ka votovotoa.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "Na waqa ena vaka e dua na kalokalo ka sa lutu sobu mai ni takosova mai na lomalagi.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "E vaka na irairai ni rumu. E matai ni tamata me dikeva na sela mate.",
     "They looked like rooms. He was the first person to observe dead cells"
    ]
   ],
   "drills": [
    [
     "Say in Fijian: The Schengen zone, however, works somewhat like one country in this respect.",
     [
      "Na Schengen zone, e vaka ga e dua na matanitu."
     ]
    ],
    [
     "Say in Fijian: But there are a lot of things about birds that still look like a dinosaur.",
     [
      "Ia e levu na ka e kune vei ira na manumanu e vaka tu ga na irairai ni dinosaur."
     ]
    ],
    [
     "Say in Fijian: These plants look like a small palm tree with a crown of sharp, spiky leaves.",
     [
      "O ira na vunikau qo era rairai tu vaka na vuni niu lailai vakaisalataki ena dua na draunikau gata ka votovotoa."
     ]
    ],
    [
     "Say in Fijian: The capsule will look much like a shooting star going across the sky.",
     [
      "Na waqa ena vaka e dua na kalokalo ka sa lutu sobu mai ni takosova mai na lomalagi."
     ]
    ],
    [
     "Say in Fijian: They looked like rooms. He was the first person to observe dead cells.",
     [
      "E vaka na irairai ni rumu. E matai ni tamata me dikeva na sela mate."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Like what?",
   "lines": [
    [
     "A",
     "O ira na vunikau qo era rairai tu vaka na vuni niu lailai vakaisalataki ena dua na draunikau gata ka votovotoa.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "B",
     "Ia e levu na ka e kune vei ira na manumanu e vaka tu ga na irairai ni dinosaur.",
     "But there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "A",
     "Na waqa ena vaka e dua na kalokalo ka sa lutu sobu mai ni takosova mai na lomalagi.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "B",
     "E vaka na irairai ni rumu. E matai ni tamata me dikeva na sela mate.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "A",
     "Na Schengen zone, e vaka ga e dua na matanitu.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "B",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What do the plants look like?",
     "a": [
      "a small palm tree"
     ]
    },
    {
     "q": "What is the capsule compared to?",
     "a": [
      "a shooting star"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two or three things using vaka: what a plant or an object looks like, and what a group or place is like. Write a few sentences in Fijian, about 80 to 150 words if you can, reusing the patterns from this unit.",
   "sub": "A good answer uses vaka after e or rairai tu for appearance, names the thing compared after vaka, and keeps each sentence short.",
   "use": [
    "vaka",
    "irairai"
   ],
   "model": [
    "O ira na vunikau qo era rairai tu vaka na vuni niu lailai vakaisalataki ena dua na draunikau gata ka votovotoa. Ia e levu na ka e kune vei ira na manumanu e vaka tu ga na irairai ni dinosaur. Na waqa ena vaka e dua na kalokalo ka sa lutu sobu mai ni takosova mai na lomalagi. E vaka na irairai ni rumu. E matai ni tamata me dikeva na sela mate. Na Schengen zone, e vaka ga e dua na matanitu.",
    "The model quotes attested sentences that each use vaka for appearance or for a comparison with a country."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal register: titles before names",
  "goal": "Recognise how people are named with a title in formal news Fijian and contrast it with a bare name.",
  "can": [
   "Name a person with a title such as Mr, Dr or Paraiminisita",
   "Join an office and a name with o",
   "Contrast a title plus name with a bare name after o"
  ],
  "words": [
   [
    "paraiminisita",
    "prime minister",
    "n"
   ],
   [
    "dauqito",
    "player",
    "n"
   ],
   [
    "liuliu",
    "leader",
    "n"
   ],
   [
    "pailate",
    "pilot",
    "n"
   ],
   [
    "koroturaga",
    "capital city",
    "n"
   ],
   [
    "daunivakadidike",
    "scientist",
    "n"
   ],
   [
    "peresitedi",
    "president",
    "n"
   ],
   [
    "komisina",
    "commissioner",
    "n"
   ]
  ],
  "grammar": {
   "title": "Titles and formal address in news register",
   "summary": "A formal sentence names a person with a title: E tukuna o Mr Costello ni ... means Mr Costello said that.",
   "body": [
    "In news Fijian a person is often named with a title, as in **E tukuna o Mr Costello ni ...** (Mr Costello said that ...) and **E dikeva mai o Dr. Tony Moll na Extremely Drug Resistant Tuberculosis** (Dr. Tony Moll discovered Extremely Drug Resistant Tuberculosis). The title and name come after **o**, the marker for proper nouns. Note that these examples come from news writing, not everyday speech.",
    "An office can come before the name, as in **Mai kilai ni pailate o Liuliu ni Squadron o Dilokrit Pattavee** (The pilot was identified as Squadron Leader Dilokrit Pattavee). The long title **Paraiminisita Veivuke ni Sigapore o Wong Kan Seng** is also followed by o and the name.",
    "Compare the bare name in **E vakaraitaka o Pittman ni ituvaki oqo ena sega ni vinaka me yacova na macawa ka tarava** (Pittman suggested that conditions wouldn't improve until next week). Both patterns use **o** before the name. The sources do not say which is more polite, so read the title as the formal choice only in this news register."
   ],
   "ex": [
    [
     "E tukuna o Mr Costello ni sa rawa ni yaco na ivakatagedegede vinaka ni veivoli na kaukauwa vakarautaki, e dodonu me na vakayagataka o Ositerelia.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "E dikeva mai o Dr. Tony Moll na Extremely Drug Resistant Tuberculosis (XDR-TB) e yasayasa o KwaZulu-Natal mai Sauca Aferika.",
     "Dr. Tony Moll discovered the Extremely Drug Resistant Tuberculosis (XDR-TB) in the South African region KwaZulu-Natal."
    ],
    [
     "Mai kilai ni pailate o Liuliu ni Squadron o Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Na Dauqito Nikua o Alex Ovechkin mai na Koro-turaga e Washington.",
     "Today's Player of the Day is Alex Ovechkin of the Washington Capitals."
    ],
    [
     "E vakaraitaka o Pittman ni ituvaki oqo ena sega ni vinaka me yacova na macawa ka tarava.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "E tukuna o Mr Costello ni sa rawa ni yaco na ivakatagedegede vinaka ni veivoli na kaukauwa vakarautaki, e dodonu me na vakayagataka o Ositerelia."
     ]
    ],
    [
     "Say in Fijian: Dr. Tony Moll discovered the Extremely Drug Resistant Tuberculosis (XDR-TB) in the South African region KwaZulu-Natal.",
     [
      "E dikeva mai o Dr. Tony Moll na Extremely Drug Resistant Tuberculosis (XDR-TB) e yasayasa o KwaZulu-Natal mai Sauca Aferika."
     ]
    ],
    [
     "Say in Fijian: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Mai kilai ni pailate o Liuliu ni Squadron o Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Fijian: Today's Player of the Day is Alex Ovechkin of the Washington Capitals.",
     [
      "Na Dauqito Nikua o Alex Ovechkin mai na Koro-turaga e Washington."
     ]
    ],
    [
     "Say in Fijian, with no title, only the surname: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "E vakaraitaka o Pittman ni ituvaki oqo ena sega ni vinaka me yacova na macawa ka tarava."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the news",
   "lines": [
    [
     "A",
     "Mai kilai ni pailate o Liuliu ni Squadron o Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "B",
     "E tukuna o Mr Costello ni sa rawa ni yaco na ivakatagedegede vinaka ni veivoli na kaukauwa vakarautaki, e dodonu me na vakayagataka o Ositerelia.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "A",
     "E dikeva mai o Dr. Tony Moll na Extremely Drug Resistant Tuberculosis (XDR-TB) e yasayasa o KwaZulu-Natal mai Sauca Aferika.",
     "Dr. Tony Moll discovered the Extremely Drug Resistant Tuberculosis (XDR-TB) in the South African region KwaZulu-Natal."
    ],
    [
     "B",
     "E vakaraitaka o Pittman ni ituvaki oqo ena sega ni vinaka me yacova na macawa ka tarava.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "Na Dauqito Nikua o Alex Ovechkin mai na Koro-turaga e Washington.",
     "Today's Player of the Day is Alex Ovechkin of the Washington Capitals."
    ],
    [
     "B",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Which person is identified as a pilot?",
     "a": [
      "Dilokrit Pattavee",
      "Squadron Leader Dilokrit Pattavee"
     ]
    },
    {
     "q": "Which title is used before Tony Moll?",
     "a": [
      "Dr",
      "Dr."
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report that Mr Costello said nuclear power should be pursued once it is viable, naming him with his title.",
    "criteria": [
     "Puts the title before the name",
     "Uses the reporting verb with o before the name"
    ],
    "model": [
     "E tukuna o Mr Costello ni sa rawa ni yaco na ivakatagedegede vinaka ni veivoli na kaukauwa vakarautaki, e dodonu me na vakayagataka o Ositerelia.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "E tukuna o Mr Costello ni sa rawa ni yaco na ivakatagedegede vinaka ni veivoli na kaukauwa vakarautaki, e dodonu me na vakayagataka o Ositerelia.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "You are reporting that Pittman suggested conditions would not improve until next week, naming him with no title.",
    "criteria": [
     "Uses the bare name with no title",
     "Reports the forecast about conditions"
    ],
    "model": [
     "E vakaraitaka o Pittman ni ituvaki oqo ena sega ni vinaka me yacova na macawa ka tarava.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    "evidence": [
     "E vakaraitaka o Pittman ni ituvaki oqo ena sega ni vinaka me yacova na macawa ka tarava.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register in advice: mo na and kua ni",
  "goal": "Give formal advice with mo na and ena vinakati mo na, and tell it apart from a direct command in the same guide.",
  "can": [
   "Advise with mo na + verb (you should)",
   "Say it is needed with ena vinakati mo na and se bibi ga mo",
   "Recognise direct commands such as Qarauna and Kua ni"
  ],
  "words": [
   [
    "tikite",
    "ticket",
    "n"
   ],
   [
    "kabani",
    "company",
    "n"
   ],
   [
    "waqavuka",
    "aircraft",
    "n"
   ],
   [
    "digitaka",
    "to choose",
    "v"
   ],
   [
    "qirita",
    "to phone",
    "v"
   ],
   [
    "sauma",
    "to pay",
    "v"
   ],
   [
    "gade",
    "trip, tour",
    "n"
   ],
   [
    "sitoa",
    "shop",
    "n"
   ],
   [
    "vulagi",
    "visitor",
    "n"
   ],
   [
    "vakarorogo",
    "to listen",
    "v"
   ],
   [
    "bibi",
    "important",
    "adj"
   ],
   [
    "qarauna",
    "to beware, to take care",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal advice: mo na versus direct commands",
   "summary": "For measured advice use mo na: Mo na digitaka vakamatau na nomu kabani means You should choose your airline carefully.",
   "body": [
    "Travel and guide writing gives advice in two ways. The first is **mo na** + verb, as in **Mo na digitaka vakamatau na nomu kabani ni waqavuka ...** (You should choose your Frequent Flyer airline in an alliance carefully). A stronger form is **Ia ena vinakati mo na qirita sara ga na kabani ni waqavuka mo sauma kina nomu tikite** (In all cases, you must book by phone directly with the airline), and **se bibi ga mo vakarorogo vei ira na veiliutaki** says it is still important that you listen to the authorities.",
    "The second way is a direct command. **Qarauna: na vanua ni gunu ena veitaoni lalai ...** (Beware: small-town bars here ...) opens with the verb, and **Kua ni vakacacana vanua qori se volavola e lalaga** (Do not deface the site by marking or scratching graffiti into structures) uses **kua ni** for a prohibition.",
    "Both styles sit side by side in guide writing, so a learner should be able to read each. The attested sentences come from guide and reference texts and do not say which is more polite. Use mo na when you want to advise in a measured way, as the guides do, and expect bare commands in warnings."
   ],
   "ex": [
    [
     "Mo na digitaka vakamatau na nomu kabani ni waqavuka mo vuka kina ka biuta kina nomu Frequent Flyer.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "Ia ena vinakati mo na qirita sara ga na kabani ni waqavuka mo sauma kina nomu tikite.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Mo raica rawa na mataqali gade vakacava e volitaka tiko, ena nona website se ena iloilo ni nona sitoa.",
     "Take a look at what trips the agent is promoting, whether on a website or in a shop window."
    ],
    [
     "Qarauna: na vanua ni gunu ena veitaoni lalai e sega ni vanua vinaka mera lai gunu kina na vulagi.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Kua ni vakacacana vanua qori se volavola e lalaga.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ]
   ],
   "drills": [
    [
     "Say in Fijian (a 'should' sentence): You should choose your Frequent Flyer airline in an alliance carefully.",
     [
      "Mo na digitaka vakamatau na nomu kabani ni waqavuka mo vuka kina ka biuta kina nomu Frequent Flyer."
     ]
    ],
    [
     "Say in Fijian ('it is needed that you'): In all cases, you must book by phone directly with the airline.",
     [
      "Ia ena vinakati mo na qirita sara ga na kabani ni waqavuka mo sauma kina nomu tikite."
     ]
    ],
    [
     "Say in Fijian (mo + verb): Take a look at what trips the agent is promoting, whether on a website or in a shop window.",
     [
      "Mo raica rawa na mataqali gade vakacava e volitaka tiko, ena nona website se ena iloilo ni nona sitoa."
     ]
    ],
    [
     "Say in Fijian (a command opening with a verb): Beware: small-town bars here are not always good places for the out-of-state visitor to hang out.",
     [
      "Qarauna: na vanua ni gunu ena veitaoni lalai e sega ni vanua vinaka mera lai gunu kina na vulagi."
     ]
    ],
    [
     "Say in Fijian (a prohibition): Do not deface the site by marking or scratching graffiti into structures.",
     [
      "Kua ni vakacacana vanua qori se volavola e lalaga."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Travel advice",
   "lines": [
    [
     "A",
     "Ia ena vinakati mo na qirita sara ga na kabani ni waqavuka mo sauma kina nomu tikite.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Mo na digitaka vakamatau na nomu kabani ni waqavuka mo vuka kina ka biuta kina nomu Frequent Flyer.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "A",
     "Mo raica rawa na mataqali gade vakacava e volitaka tiko, ena nona website se ena iloilo ni nona sitoa.",
     "Take a look at what trips the agent is promoting, whether on a website or in a shop window."
    ],
    [
     "B",
     "Qarauna: na vanua ni gunu ena veitaoni lalai e sega ni vanua vinaka mera lai gunu kina na vulagi.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "A",
     "Kua ni vakacacana vanua qori se volavola e lalaga.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ],
    [
     "B",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How should you book with the airline?",
     "a": [
      "by phone",
      "by phone directly"
     ]
    },
    {
     "q": "Which sentence in the dialogue is a prohibition?",
     "a": [
      "Kua ni vakacacana vanua qori",
      "the one about not defacing the site"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing guide text advising in a measured way that the reader should choose their frequent flyer airline carefully.",
    "criteria": [
     "Uses the measured advice pattern for should",
     "Mentions choosing the airline carefully"
    ],
    "model": [
     "Mo na digitaka vakamatau na nomu kabani ni waqavuka mo vuka kina ka biuta kina nomu Frequent Flyer.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    "evidence": [
     "Mo na digitaka vakamatau na nomu kabani ni waqavuka mo vuka kina ka biuta kina nomu Frequent Flyer.",
     "You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   },
   {
    "prompt": "You are writing a notice that forbids visitors from defacing the site with graffiti.",
    "criteria": [
     "Uses the prohibition phrase",
     "Names defacing the site or structures"
    ],
    "model": [
     "Kua ni vakacacana vanua qori se volavola e lalaga.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ],
    "evidence": [
     "Kua ni vakacacana vanua qori se volavola e lalaga.",
     "Do not deface the site by marking or scratching graffiti into structures."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: o (you) versus dua (anyone)",
  "goal": "Contrast addressing the reader as o with the impersonal ke dua e (if anyone) in guide and reference writing.",
  "can": [
   "Address the reader with o and ke o (if you)",
   "Speak impersonally with ke dua e (if anyone)",
   "Choose between the two in a short text"
  ],
  "words": [
   [
    "suasua",
    "wet",
    "adj"
   ],
   [
    "takosova",
    "to cross",
    "v"
   ],
   [
    "wavu",
    "bridge",
    "n"
   ],
   [
    "sikova",
    "to visit",
    "v"
   ],
   [
    "veimataqali",
    "kinds",
    "n"
   ],
   [
    "vuata",
    "fruit",
    "n"
   ],
   [
    "draivataka",
    "to drive",
    "v"
   ],
   [
    "tovolea",
    "to try",
    "v"
   ],
   [
    "basika",
    "to appear",
    "v"
   ],
   [
    "yaco",
    "to happen",
    "v"
   ],
   [
    "kenadau",
    "experts",
    "n"
   ],
   [
    "volekata",
    "near",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Direct and impersonal address: o and ke dua e",
   "summary": "Guide texts say ke o for 'if you' and ke dua e for 'if anyone': O na suasua ke o takosova na wavu means You will get wet if you cross the bridge.",
   "body": [
    "Guide and reference writing can speak straight to the reader or stay impersonal. The direct form uses **o** 'you', as in **O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu** (You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls) and **Ke o via cakava tale eso na ka, tovolea mo blend taka ga na memu gunu** (If you're feeling more adventurous, take the opportunity to blend up some smoothies). The coffee sentence says **o rawa ni raica e vica na mataqali ena nomu vanua** (you can find many types in your home region).",
    "The impersonal form uses **dua** 'one, someone': **Ke dua e nanuma tiko me sikova e dua na matanitu ...** (Anyone planning a visit to a country ... should get professional training) and **Ke dua tale na ka ena basika ena gauna mai muri, ena yaco na ka vata ga qori ena keyboard** (One can only wonder what the keyboard will become when something newer comes along).",
    "In these attested texts the direct o appears in practical tips for travellers, while ke dua e appears in general statements. Treat that as a pattern in these guide and reference sources only. The two can share one text, so a learner should switch between them on purpose."
   ],
   "ex": [
    [
     "O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "Na Kofi e dua vei ira na kakana e dau vakayagataki ena veisau ivoli e veiyasai vuravura, o rawa ni raica e vica na mataqali ena nomu vanua.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Ke dua e nanuma tiko me sikova e dua na matanitu e caka tiko kina na veivaluvaluti me na terenitaki rawa vei ira na kenadau.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "Ke dua tale na ka ena basika ena gauna mai muri, ena yaco na ka vata ga qori ena keyboard.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "Ke o via cakava tale eso na ka, tovolea mo blend taka ga na memu gunu se so na veimataqali vuata:",
     "If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies:"
    ]
   ],
   "drills": [
    [
     "Say in Fijian (addressing 'you'): You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls.",
     [
      "O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu."
     ]
    ],
    [
     "Say in Fijian (addressing 'you'): Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "Na Kofi e dua vei ira na kakana e dau vakayagataki ena veisau ivoli e veiyasai vuravura, o rawa ni raica e vica na mataqali ena nomu vanua."
     ]
    ],
    [
     "Say in Fijian (impersonal, 'anyone'): Anyone planning a visit to a country that could be considered a war zone should get professional training.",
     [
      "Ke dua e nanuma tiko me sikova e dua na matanitu e caka tiko kina na veivaluvaluti me na terenitaki rawa vei ira na kenadau."
     ]
    ],
    [
     "Say in Fijian (impersonal): One can only wonder what the keyboard will become when something newer comes along.",
     [
      "Ke dua tale na ka ena basika ena gauna mai muri, ena yaco na ka vata ga qori ena keyboard."
     ]
    ],
    [
     "Say in Fijian (addressing 'you', with ke o): If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies.",
     [
      "Ke o via cakava tale eso na ka, tovolea mo blend taka ga na memu gunu se so na veimataqali vuata:"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tips and general statements",
   "lines": [
    [
     "A",
     "O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "B",
     "Na Kofi e dua vei ira na kakana e dau vakayagataki ena veisau ivoli e veiyasai vuravura, o rawa ni raica e vica na mataqali ena nomu vanua.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "A",
     "Ke dua e nanuma tiko me sikova e dua na matanitu e caka tiko kina na veivaluvaluti me na terenitaki rawa vei ira na kenadau.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "B",
     "Ke dua tale na ka ena basika ena gauna mai muri, ena yaco na ka vata ga qori ena keyboard.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "A",
     "Ke o via cakava tale eso na ka, tovolea mo blend taka ga na memu gunu se so na veimataqali vuata:",
     "If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies:"
    ],
    [
     "B",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What will happen if you cross the bridge near the Falls?",
     "a": [
      "you will get wet"
     ]
    },
    {
     "q": "What can you find in your home region, according to speaker B?",
     "a": [
      "many types of coffee",
      "many types"
     ]
    }
   ]
  },
  "text": {
   "title": "Tips and general statements",
   "kind": "Article",
   "paras": [
    [
     "O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu. Na Kofi e dua vei ira na kakana e dau vakayagataki ena veisau ivoli e veiyasai vuravura, o rawa ni raica e vica na mataqali ena nomu vanua.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls. Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Ke dua e nanuma tiko me sikova e dua na matanitu e caka tiko kina na veivaluvaluti me na terenitaki rawa vei ira na kenadau.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "Ke dua tale na ka ena basika ena gauna mai muri, ena yaco na ka vata ga qori ena keyboard. Ke o via cakava tale eso na ka, tovolea mo blend taka ga na memu gunu se so na veimataqali vuata:",
     "One can only wonder what the keyboard will become when something newer comes along. If you're feeling more adventurous, take the opportunity to juice or blend up some smoothies:"
    ]
   ],
   "qs": [
    {
     "q": "Who should get professional training, according to the second paragraph?",
     "a": [
      "anyone planning to visit a war zone",
      "anyone visiting a country that could be a war zone"
     ]
    },
    {
     "q": "What does the first paragraph say about coffee?",
     "a": [
      "many types can be found in your home region",
      "it is one of the most traded commodities"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a tip speaking straight to the reader, warning that they will get wet if they cross the bridge near the Falls.",
    "criteria": [
     "Addresses the reader with the word for you",
     "Says they are guaranteed to get wet"
    ],
    "model": [
     "O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    "evidence": [
     "O na suasua ke o takosova na wavu se muria na gaunisala volekata na Baranisavu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ]
   },
   {
    "prompt": "You are writing a general statement about anyone planning a visit to a war zone, not addressing the reader directly.",
    "criteria": [
     "Uses the impersonal word for one or anyone",
     "Does not address the reader as you"
    ],
    "model": [
     "Ke dua e nanuma tiko me sikova e dua na matanitu e caka tiko kina na veivaluvaluti me na terenitaki rawa vei ira na kenadau.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    "evidence": [
     "Ke dua e nanuma tiko me sikova e dua na matanitu e caka tiko kina na veivaluvaluti me na terenitaki rawa vei ira na kenadau.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: na iwiliwili, sivia and rauta",
  "goal": "Report numbers, scores and percentages precisely, and write a short digest of figures from attested patterns.",
  "can": [
   "Attach a number to a noun with na: e 49 na qito",
   "Say 'over' with sivia and 'about' with rauta ni",
   "Give a percentage with pasede and a minimum with na iwiliwili"
  ],
  "words": [
   [
    "iwiliwili",
    "number, count",
    "n"
   ],
   [
    "sivia",
    "over, more than",
    "prep"
   ],
   [
    "rauta",
    "about, approximately",
    "adv"
   ],
   [
    "pasede",
    "percent",
    "n"
   ],
   [
    "milioni",
    "million",
    "n"
   ],
   [
    "walega",
    "only",
    "adv"
   ],
   [
    "tubu",
    "to grow",
    "v"
   ],
   [
    "namaki",
    "expected",
    "v"
   ],
   [
    "sivita",
    "to exceed",
    "v"
   ],
   [
    "okata",
    "to include",
    "v"
   ]
  ],
  "grammar": {
   "title": "Precise figures: number + na, sivia and rauta ni",
   "summary": "A number goes before na and the noun: e 49 na qito means 49 games.",
   "body": [
    "A number comes before its noun, linked with **na**, as in **e 403 na kai ena 468 na qito** (403 goals in 468 appearances) and **e qitora rawa e 49 na qito** (had played 49 games). The same frame gives **sivia e va na milioni na tamata** (over four million people) and **e 3% ni vanua** (3% of the country).",
    "Quantity words come before the number. **sivia** means 'over', as in **Sivia e va na milioni na tamata era gole ki Roma** (Over four million people went to Rome). **rauta ni** means 'about', as in **era sema vinaka ena internet e rauta ni 93 na pasede na lewe i Greenland** (93% of the population having internet access). **E rawa ni sivita na GDP ni Amerika o Jaina** says China's GDP could be larger than that of the United States.",
    "A figure can be marked as expected to change: **Na iwiliwili ni tamata mate na 15, ka namaki me na tubu tale na iwiliwili oqo** (The death toll is at least 15, a figure which is expected to rise). Here **namaki me na tubu** means expected to grow and the clause after ka comments on the figure."
   ],
   "ex": [
    [
     "Na iwiliwili ni tamata mate na 15, ka namaki me na tubu tale na iwiliwili oqo.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Ena nona gauna kei na timi, e rawata o koya e 403 na kai ena 468 na qito.",
     "During his time with the team, he scored 403 goals in 468 appearances."
    ],
    [
     "Ena nona toki mai ki na koroturaga-Katalani, e qitora rawa e 49 na qito ena kalavo oya.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "E rawa ni sivita na GDP ni Amerika o Jaina ena loma ni ruasagavulu na yabaki mai oqo.",
     "China's GDP could be larger than the United States within two decades."
    ],
    [
     "Sivia e va na milioni na tamata era gole ki Roma me ra tiko ena veibulu.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "O Turkey e Iurope (vualiku kei Thrace se Rumelia ena toba ko Balkan) e okata e 3% ni vanua.",
     "European Turkey (eastern Thrace or Rumelia in the Balkan peninsula) includes 3% of the country."
    ]
   ],
   "drills": [
    [
     "Say in Fijian: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Na iwiliwili ni tamata mate na 15, ka namaki me na tubu tale na iwiliwili oqo."
     ]
    ],
    [
     "Say in Fijian: During his time with the team, he scored 403 goals in 468 appearances.",
     [
      "Ena nona gauna kei na timi, e rawata o koya e 403 na kai ena 468 na qito."
     ]
    ],
    [
     "Say in Fijian: Since moving to the Catalan-capital, Vidal had played 49 games for the club.",
     [
      "Ena nona toki mai ki na koroturaga-Katalani, e qitora rawa e 49 na qito ena kalavo oya."
     ]
    ],
    [
     "Say in Fijian: China's GDP could be larger than the United States within two decades.",
     [
      "E rawa ni sivita na GDP ni Amerika o Jaina ena loma ni ruasagavulu na yabaki mai oqo."
     ]
    ],
    [
     "Say in Fijian: Over four million people went to Rome to attend the funeral.",
     [
      "Sivia e va na milioni na tamata era gole ki Roma me ra tiko ena veibulu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Figures",
   "lines": [
    [
     "A",
     "Na iwiliwili ni tamata mate na 15, ka namaki me na tubu tale na iwiliwili oqo.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "B",
     "Sivia e va na milioni na tamata era gole ki Roma me ra tiko ena veibulu.",
     "Over four million people went to Rome to attend the funeral."
    ],
    [
     "A",
     "E rawa ni sivita na GDP ni Amerika o Jaina ena loma ni ruasagavulu na yabaki mai oqo.",
     "China's GDP could be larger than the United States within two decades."
    ],
    [
     "B",
     "Ena nona gauna kei na timi, e rawata o koya e 403 na kai ena 468 na qito.",
     "During his time with the team, he scored 403 goals in 468 appearances."
    ],
    [
     "A",
     "Ena nona toki mai ki na koroturaga-Katalani, e qitora rawa e 49 na qito ena kalavo oya.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "B",
     "Vinaka vaka levu!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "How many people went to Rome?",
     "a": [
      "over four million"
     ]
    },
    {
     "q": "How many matches did the player score 403 goals in?",
     "a": [
      "468"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Na iwiliwili ni tamata mate na 15, ka namaki me na tubu tale na iwiliwili oqo. Sivia e va na milioni na tamata era gole ki Roma me ra tiko ena veibulu.",
     "The death toll is at least 15, a figure which is expected to rise. Over four million people went to Rome to attend the funeral."
    ],
    [
     "E rawa ni sivita na GDP ni Amerika o Jaina ena loma ni ruasagavulu na yabaki mai oqo. O Turkey e Iurope (vualiku kei Thrace se Rumelia ena toba ko Balkan) e okata e 3% ni vanua.",
     "China's GDP could be larger than the United States within two decades. European Turkey (eastern Thrace or Rumelia in the Balkan peninsula) includes 3% of the country."
    ],
    [
     "Ena nona gauna kei na timi, e rawata o koya e 403 na kai ena 468 na qito. Ena nona toki mai ki na koroturaga-Katalani, e qitora rawa e 49 na qito ena kalavo oya.",
     "During his time with the team, he scored 403 goals in 468 appearances. Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ]
   ],
   "qs": [
    {
     "q": "What is expected to happen to the death toll?",
     "a": [
      "it is expected to rise"
     ]
    },
    {
     "q": "How many games had Vidal played for the club?",
     "a": [
      "49"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news digest of figures: a minimum, a count, a comparison and a share. Use the patterns from this unit and keep each sentence to one figure. Aim for about 80 to 150 words if you can.",
   "sub": "A good digest puts the number before na and the noun, uses sivia for 'over', e rawa ni sivita for a comparison and a percentage with pasede or %.",
   "use": [
    "iwiliwili",
    "sivia"
   ],
   "model": [
    "Na iwiliwili ni tamata mate na 15, ka namaki me na tubu tale na iwiliwili oqo. Sivia e va na milioni na tamata era gole ki Roma me ra tiko ena veibulu. E rawa ni sivita na GDP ni Amerika o Jaina ena loma ni ruasagavulu na yabaki mai oqo. Ena nona gauna kei na timi, e rawata o koya e 403 na kai ena 468 na qito. O Turkey e Iurope (vualiku kei Thrace se Rumelia ena toba ko Balkan) e okata e 3% ni vanua.",
    "The model quotes five attested sentences, one for each pattern: a minimum, over, a comparison, a count and a share."
   ]
  }
 }
]);
