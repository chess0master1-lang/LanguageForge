import { advBlock } from './_adv.js';

// Samoan B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SM_2 = advBlock('sm', 37, [
 {
  "level": "A1",
  "title": "Pei: saying 'like'",
  "goal": "Say what something is like or looks like, using pei, e pei o and foliga.",
  "can": [
   "Say 'like' with e pei o and pei ni",
   "Say what something looks like with foliga e pei ni",
   "Say 'not like' with e le pei o"
  ],
  "words": [
   [
    "pei",
    "like",
    "prep"
   ],
   [
    "foliga",
    "appearance, to look",
    "n"
   ],
   [
    "tutusa",
    "the same",
    "adj"
   ],
   [
    "taika",
    "tiger",
    "n"
   ],
   [
    "leona",
    "lion",
    "n"
   ],
   [
    "fetu",
    "star",
    "n"
   ],
   [
    "lagi",
    "sky",
    "n"
   ],
   [
    "potu",
    "rooms",
    "n"
   ],
   [
    "kaponi",
    "carbon",
    "n"
   ],
   [
    "tagi",
    "roar, cry",
    "n"
   ],
   [
    "fuaiupu",
    "sentence",
    "n"
   ],
   [
    "pei foi o",
    "just like",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Pei: like and not like",
   "summary": "Use e pei o for 'like': E foliga e pei ni potu means They looked like rooms.",
   "body": [
    "The word **pei** means 'like'. In **I le taimi nei mo Iapani. O Iapani o se atunuu motu, pei foi o Peretania** (Now for Japan. Japan was an island country, just like Britain), **pei foi o** adds 'just like' before a place. For things, the sentence **E mafai ona e ūmīa u’amea e iai ni aofa’iga laiti o elemeni e le o ni metal e pei o le kaponi** (You can also have alloys that include small amounts of non-metallic elements like carbon) shows **e pei o** before a noun.",
    "To say what something looks like, the examples use **foliga**: **E foliga e pei ni potu** (They looked like rooms), with **ni** for 'some' (plural). **O le pusa o le a foliga tutusa lava ma se fetu** (The capsule will look much like a shooting star) uses **foliga tutusa lava ma** 'look just the same as'.",
    "To say 'not like', put **le** before pei: **O le tagi a le taika e le pei o le tagi leoleoā a le leona, ae pei o se fuaiupu e taufaʻafefe** (The tiger's roar is not like the full-voiced roar of a lion, but more like a sentence of snarly, shouted words). Here ae turns to what it is like."
   ],
   "ex": [
    [
     "O le tagi a le taika e le pei o le tagi leoleoā a le leona, ae pei o se fuaiupu e taufaʻafefe, ma upu tauvalaau.",
     "The tiger's roar is not like the full-voiced roar of a lion, but more like a sentence of snarly, shouted words."
    ],
    [
     "E mafai ona e ūmīa u’amea e iai ni aofa’iga laiti o elemeni e le o ni metal e pei o le kaponi.",
     "You can also have alloys that include small amounts of non-metallic elements like carbon."
    ],
    [
     "I le taimi nei mo Iapani. O Iapani o se atunuu motu, pei foi o Peretania.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "E foliga e pei ni potu. O ia o le tagata muamua na iloaina sela pēpē.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "O le pusa o le a foliga tutusa lava ma se fetu e fana i luga o le lagi",
     "The capsule will look much like a shooting star going across the sky."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: The tiger's roar is not like the full-voiced roar of a lion, but more like a sentence of snarly, shouted words.",
     [
      "O le tagi a le taika e le pei o le tagi leoleoā a le leona, ae pei o se fuaiupu e taufaʻafefe, ma upu tauvalaau."
     ]
    ],
    [
     "Say in Samoan: You can also have alloys that include small amounts of non-metallic elements like carbon.",
     [
      "E mafai ona e ūmīa u’amea e iai ni aofa’iga laiti o elemeni e le o ni metal e pei o le kaponi."
     ]
    ],
    [
     "Say in Samoan: Now for Japan. Japan was an island country, just like Britain.",
     [
      "I le taimi nei mo Iapani. O Iapani o se atunuu motu, pei foi o Peretania."
     ]
    ],
    [
     "Say in Samoan: They looked like rooms. He was the first person to observe dead cells.",
     [
      "E foliga e pei ni potu. O ia o le tagata muamua na iloaina sela pēpē."
     ]
    ],
    [
     "Say in Samoan: The capsule will look much like a shooting star going across the sky.",
     [
      "O le pusa o le a foliga tutusa lava ma se fetu e fana i luga o le lagi"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Like what?",
   "lines": [
    [
     "A",
     "E foliga e pei ni potu. O ia o le tagata muamua na iloaina sela pēpē.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "B",
     "O le pusa o le a foliga tutusa lava ma se fetu e fana i luga o le lagi",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "A",
     "I le taimi nei mo Iapani. O Iapani o se atunuu motu, pei foi o Peretania.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "B",
     "O le tagi a le taika e le pei o le tagi leoleoā a le leona, ae pei o se fuaiupu e taufaʻafefe, ma upu tauvalaau.",
     "The tiger's roar is not like the full-voiced roar of a lion, but more like a sentence of snarly, shouted words."
    ],
    [
     "A",
     "E mafai ona e ūmīa u’amea e iai ni aofa’iga laiti o elemeni e le o ni metal e pei o le kaponi.",
     "You can also have alloys that include small amounts of non-metallic elements like carbon."
    ],
    [
     "B",
     "Ia manuia le aso!",
     "Have a nice day!"
    ]
   ],
   "qs": [
    {
     "q": "What was Japan like, according to the dialogue?",
     "a": [
      "an island country, just like Britain",
      "an island country"
     ]
    },
    {
     "q": "What will the capsule look like?",
     "a": [
      "a shooting star"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two or three things using pei: what something looks like, what a country is like, and what something is not like. Write a few sentences in Samoan, about 80 to 150 words if you can, reusing the patterns from this unit.",
   "sub": "A good answer uses foliga e pei ni for appearance, e pei o or pei foi o for a comparison, and e le pei o for 'not like', in short clear sentences.",
   "use": [
    "pei",
    "foliga"
   ],
   "model": [
    "E foliga e pei ni potu. O ia o le tagata muamua na iloaina sela pēpē. O le pusa o le a foliga tutusa lava ma se fetu e fana i luga o le lagi. I le taimi nei mo Iapani. O Iapani o se atunuu motu, pei foi o Peretania. E mafai ona e ūmīa u’amea e iai ni aofa’iga laiti o elemeni e le o ni metal e pei o le kaponi.",
    "The model quotes attested sentences that use foliga e pei ni, foliga tutusa lava ma, pei foi o and e pei o."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal register: titles and roles before names",
  "goal": "Recognise how news Samoan introduces a person with a title or a role and contrast it with a bare name.",
  "can": [
   "Introduce a speaker with a title such as Mr or a role such as le fa’amasino",
   "Describe a person with o se tagata … after the name",
   "Contrast a title or role with a bare name after fautua mai"
  ],
  "words": [
   [
    "ta’ita’i",
    "leader",
    "n"
   ],
   [
    "pailate",
    "pilot",
    "n"
   ],
   [
    "tomai",
    "skill, expertise",
    "n"
   ],
   [
    "fautua",
    "to advise, to suggest",
    "v"
   ],
   [
    "pulega",
    "authorities",
    "n"
   ],
   [
    "sui",
    "member, representative",
    "n"
   ],
   [
    "fa’ailoa",
    "to announce, to identify",
    "v"
   ],
   [
    "fa’alavelave",
    "incident, accident",
    "n"
   ],
   [
    "fa’ama’i",
    "disease",
    "n"
   ]
  ],
  "grammar": {
   "title": "Titles and formal address in news register",
   "summary": "A formal sentence names a person with a title: Na fai mai Mr Costello means Mr Costello said.",
   "body": [
    "In news Samoan a speaker is often named with a title, as in **Na fai mai Mr Costello afai e fa’atupulaia le tamaoaiga o augatupulaga o le malosiaga fa’aniukilia ...** (Mr Costello said that when nuclear power generation becomes economically viable ...). Note that these examples come from news writing, not everyday speech.",
    "A role can come before the name: **Sa fai atu le fa’amasino ia Blake ...** (The judge told Blake ...) uses the role **le fa’amasino** 'the judge' as the speaker, and **ia** before the name of the person addressed. A description can follow the name: **O Danielle Lantagne, o se tagata UN e i ai lona tomai tele i le fa’ama'i, na ia ta'ua ...** (Danielle Lantagne, a UN expert on the disease, stated ...). **O le pailate sa fa’ailoaina o le ta’ita’i o Squadron o Dilokrit Pattavee** says the pilot was identified as Squadron Leader Dilokrit Pattavee.",
    "Compare the bare name in **Na fautua mai Pittman e fa’apea o ia tulaga e lē mafai ona suia ...** (Pittman suggested that conditions wouldn't improve ...). No title or role is added. The sources do not say which is more polite, so read the title or role as the fuller, formal choice only in this news register."
   ],
   "ex": [
    [
     "Na fai mai Mr Costello afai e fa’atupulaia le tamaoaiga o augatupulaga o le malosiaga fa’aniukilia, e tatau ia Ausetalia ona tulimata’I lona fa’aaogaina.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "O Danielle Lantagne, o se tagata UN e i ai lona tomai tele i le fa’ama'i, na ia ta'ua o le amataga o le fa’ama’i na mafua mai i ē tausia le filemu.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Sa fai atu le fa’amasino ia Blake \"e mautinoa lava e tupu\" o le a auina atu o ia i le falepuipui.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "O le pailate sa fa’ailoaina o le ta’ita’i o Squadron o Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Na fautua mai Pittman e fa’apea o ia tulaga e lē mafai ona suia seia iai se taimi o le vaiaso fou.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Na fai mai Mr Costello afai e fa’atupulaia le tamaoaiga o augatupulaga o le malosiaga fa’aniukilia, e tatau ia Ausetalia ona tulimata’I lona fa’aaogaina."
     ]
    ],
    [
     "Say in Samoan: Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers.",
     [
      "O Danielle Lantagne, o se tagata UN e i ai lona tomai tele i le fa’ama'i, na ia ta'ua o le amataga o le fa’ama’i na mafua mai i ē tausia le filemu."
     ]
    ],
    [
     "Say in Samoan (the judge as speaker): The judge told Blake it was almost inevitable he was going to be sent to jail.",
     [
      "Sa fai atu le fa’amasino ia Blake \"e mautinoa lava e tupu\" o le a auina atu o ia i le falepuipui."
     ]
    ],
    [
     "Say in Samoan: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "O le pailate sa fa’ailoaina o le ta’ita’i o Squadron o Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Samoan, with no title, only the surname: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Na fautua mai Pittman e fa’apea o ia tulaga e lē mafai ona suia seia iai se taimi o le vaiaso fou."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the news",
   "lines": [
    [
     "A",
     "O le pailate sa fa’ailoaina o le ta’ita’i o Squadron o Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "B",
     "Sa fai atu le fa’amasino ia Blake \"e mautinoa lava e tupu\" o le a auina atu o ia i le falepuipui.",
     "The judge told Blake it was \"almost inevitable\" he was going to be sent to jail."
    ],
    [
     "A",
     "Na fai mai Mr Costello afai e fa’atupulaia le tamaoaiga o augatupulaga o le malosiaga fa’aniukilia, e tatau ia Ausetalia ona tulimata’I lona fa’aaogaina.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "B",
     "Na fautua mai Pittman e fa’apea o ia tulaga e lē mafai ona suia seia iai se taimi o le vaiaso fou.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "O Danielle Lantagne, o se tagata UN e i ai lona tomai tele i le fa’ama'i, na ia ta'ua o le amataga o le fa’ama’i na mafua mai i ē tausia le filemu.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "B",
     "Ia manuia le aso!",
     "Have a nice day!"
    ]
   ],
   "qs": [
    {
     "q": "Who was identified as the pilot?",
     "a": [
      "Dilokrit Pattavee",
      "Squadron Leader Dilokrit Pattavee"
     ]
    },
    {
     "q": "Who was said to be a UN expert on the disease?",
     "a": [
      "Danielle Lantagne"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report that a man called Costello, with the title Mr, said Australia should pursue nuclear power once viable.",
    "criteria": [
     "Puts the title before the name",
     "Uses the reporting verb phrase for said"
    ],
    "model": [
     "Na fai mai Mr Costello afai e fa’atupulaia le tamaoaiga o augatupulaga o le malosiaga fa’aniukilia, e tatau ia Ausetalia ona tulimata’I lona fa’aaogaina.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Na fai mai Mr Costello afai e fa’atupulaia le tamaoaiga o augatupulaga o le malosiaga fa’aniukilia, e tatau ia Ausetalia ona tulimata’I lona fa’aaogaina.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "You are reporting that Pittman suggested conditions would not improve until next week, naming him with no title or role.",
    "criteria": [
     "Uses the bare name with no title or role",
     "Reports the forecast about conditions"
    ],
    "model": [
     "Na fautua mai Pittman e fa’apea o ia tulaga e lē mafai ona suia seia iai se taimi o le vaiaso fou.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    "evidence": [
     "Na fautua mai Pittman e fa’apea o ia tulaga e lē mafai ona suia seia iai se taimi o le vaiaso fou.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register in advice: ia, bare commands and e tatau ona",
  "goal": "Give advice with e tatau ona and ia, and tell it apart from a bare command in the same guide.",
  "can": [
   "Advise with e tatau ona … (you must, you should)",
   "Recognise ia + verb in wishes and instructions such as Ia manuia le aso and ia mautinoa",
   "Recognise bare commands such as Fa’aeteete and fa’aaogā fautuaga"
  ],
  "words": [
   [
    "fautuaga",
    "advice",
    "n"
   ],
   [
    "usita’ia",
    "to obey",
    "v"
   ],
   [
    "fa’ailoilo",
    "signs, notices",
    "n"
   ],
   [
    "lapata’iga",
    "warnings",
    "n"
   ],
   [
    "saogalemū",
    "safety",
    "n"
   ],
   [
    "mautinoa",
    "certain, sure",
    "adj"
   ],
   [
    "fa’aeteete",
    "to beware, to be careful",
    "v"
   ],
   [
    "kamupanī",
    "company",
    "n"
   ],
   [
    "telefoni",
    "telephone",
    "n"
   ],
   [
    "avanoa",
    "opportunity, booking",
    "n"
   ],
   [
    "fesoota’i",
    "to contact",
    "v"
   ],
   [
    "fa’ataua",
    "to value, to pay attention to",
    "v"
   ]
  ],
  "grammar": {
   "title": "Advice register: e tatau ona, ia and bare commands",
   "summary": "For measured advice use e tatau ona: I malaga uma, e tatau ona faia lou avanoa means in all cases you must book.",
   "body": [
    "Travel and guide writing gives advice in three ways. The first is **e tatau ona** + verb, as in **I malaga uma, e tatau ona faia lou avanoa e ala i le fesoota’i sa’o i le telefoni a le kamupanī vaalele** (In all cases, you must book by phone directly with the airline). A noun subject takes the same pattern: **O le kamupanī telefoni i lou nofoaga e tatau ona avatuina le tele o fa’amatalaga ...** (Your local telephone service provider should give more information ...).",
    "The second way is **ia** + verb, which appears in wishes and instructions: **Ia manuia le aso!** (Have a nice day!) and **E le gata i lea, ia mautinoa e fa’aleoina ‘ese’ese le r ma le rr** (Also, make sure to pronounce r and rr differently). In **Peita’i, fa’aaogā fautuaga mai pulega, usita’ia fa’ailoilo uma, ma ia fa’ataua lapata’iga mo le saogalemū** (Still, take advice from authorities, obey all signs, and pay close attention to safety warnings), the first two verbs are bare commands and the last has ia.",
    "The third way is a bare command, as in **Fa’aeteete: o pa laiti i le taulaga iinei ...** (Beware: small-town bars here ...). These styles sit side by side in guide writing. The attested sentences come from guide and reference texts and do not say which is more polite, so use e tatau ona for measured advice and expect bare commands in warnings."
   ],
   "ex": [
    [
     "I malaga uma, e tatau ona faia lou avanoa e ala i le fesoota’i sa’o i le telefoni a le kamupanī vaalele.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "O le kamupanī telefoni i lou nofoaga e tatau ona avatuina le tele o fa’amatalaga e fa’atatau i le fesoota’i atu i lenei ‘au’aunaga.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ],
    [
     "Peita’i, fa’aaogā fautuaga mai pulega, usita’ia fa’ailoilo uma, ma ia fa’ataua lapata’iga mo le saogalemū.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Fa’aeteete: o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga a tagata asiasi mai i isi nofoaga.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Ia manuia le aso!",
     "Have a nice day!"
    ]
   ],
   "drills": [
    [
     "Say in Samoan ('you must'): In all cases, you must book by phone directly with the airline.",
     [
      "I malaga uma, e tatau ona faia lou avanoa e ala i le fesoota’i sa’o i le telefoni a le kamupanī vaalele."
     ]
    ],
    [
     "Say in Samoan ('should'): Your local telephone service provider should be able to give more information about connecting to this service.",
     [
      "O le kamupanī telefoni i lou nofoaga e tatau ona avatuina le tele o fa’amatalaga e fa’atatau i le fesoota’i atu i lenei ‘au’aunaga."
     ]
    ],
    [
     "Say in Samoan (commands): Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "Peita’i, fa’aaogā fautuaga mai pulega, usita’ia fa’ailoilo uma, ma ia fa’ataua lapata’iga mo le saogalemū."
     ]
    ],
    [
     "Say in Samoan (a command opening with a verb): Beware: small-town bars here are not always good places for the out-of-state visitor to hang out.",
     [
      "Fa’aeteete: o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga a tagata asiasi mai i isi nofoaga."
     ]
    ],
    [
     "Say in Samoan (a wish with ia): Have a nice day!",
     [
      "Ia manuia le aso!",
      "Ia manuia le aso"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Travel advice",
   "lines": [
    [
     "A",
     "I malaga uma, e tatau ona faia lou avanoa e ala i le fesoota’i sa’o i le telefoni a le kamupanī vaalele.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "B",
     "Fa’aeteete: o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga a tagata asiasi mai i isi nofoaga.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "A",
     "Peita’i, fa’aaogā fautuaga mai pulega, usita’ia fa’ailoilo uma, ma ia fa’ataua lapata’iga mo le saogalemū.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "B",
     "O le kamupanī telefoni i lou nofoaga e tatau ona avatuina le tele o fa’amatalaga e fa’atatau i le fesoota’i atu i lenei ‘au’aunaga.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ],
    [
     "A",
     "E le gata i lea, ia mautinoa e fa’aleoina ‘ese’ese le r ma le rr: caro o lona uiga o le pele, ae o le carro o lona uiga o le kariota.",
     "Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ],
    [
     "B",
     "Ia manuia le aso!",
     "Have a nice day!"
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
     "q": "What should you pronounce differently?",
     "a": [
      "r and rr"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing travel guide advice, in measured wording, that in all cases the traveller must book directly by phone with the airline.",
    "criteria": [
     "Uses the measured advice pattern for must",
     "Mentions booking by phone with the airline"
    ],
    "model": [
     "I malaga uma, e tatau ona faia lou avanoa e ala i le fesoota’i sa’o i le telefoni a le kamupanī vaalele.",
     "In all cases, you must book by phone directly with the airline."
    ],
    "evidence": [
     "I malaga uma, e tatau ona faia lou avanoa e ala i le fesoota’i sa’o i le telefoni a le kamupanī vaalele.",
     "In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "You are writing a short guide warning with a bare command that small-town bars are not always good places for visitors.",
    "criteria": [
     "Opens with a bare command word",
     "Warns about small-town bars"
    ],
    "model": [
     "Fa’aeteete: o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga a tagata asiasi mai i isi nofoaga.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    "evidence": [
     "Fa’aeteete: o pa laiti i le taulaga iinei e le o taimi uma e lelei ai mo tafaoga a tagata asiasi mai i isi nofoaga.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: e te (you) versus so o se tasi (anyone)",
  "goal": "Contrast addressing the reader as e te with the impersonal so o se tasi lava (anyone) in guide and reference writing.",
  "can": [
   "Address the reader with e te and pe a e (if you)",
   "Speak impersonally with so o se tasi lava and e maofa le loto",
   "Choose between the two in a short text"
  ],
  "words": [
   [
    "sūsū",
    "wet",
    "adj"
   ],
   [
    "kolosi",
    "to cross",
    "v"
   ],
   [
    "savali",
    "to walk",
    "v"
   ],
   [
    "asiasi",
    "to visit",
    "v"
   ],
   [
    "mauaina",
    "to find, to obtain",
    "v"
   ],
   [
    "ituaiga",
    "kinds",
    "n"
   ],
   [
    "toleniga",
    "training",
    "n"
   ],
   [
    "sa’ili",
    "to look for, to seek",
    "v"
   ]
  ],
  "grammar": {
   "title": "Direct and impersonal address: e te and so o se tasi",
   "summary": "Guide texts say e te for 'you' and so o se tasi lava for 'anyone': E mautinoa lou sūsū pe a e kolosi le auala laupapa means you will get wet if you cross the bridge.",
   "body": [
    "Guide and reference writing can speak straight to the reader or stay impersonal. The direct form uses **e te** or **e** with 'you', as in **E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu** (You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls) and **e masalo e te ono mauaina le tele o ituaiga ‘ese’ese i lou atunuu** (you can probably find many types in your home region).",
    "The impersonal form names no reader: **So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa** (Anyone planning a visit to a country that could be considered a war zone should get professional training) and **E maofa le loto pe o le a se mea e oo i le keyboard pe a iai se isi mea fou e alia’e mai** (One can only wonder what the keyboard will become when something newer comes along).",
    "In these attested texts the direct form appears in practical tips for travellers, while the impersonal form appears in general statements. Treat that as a pattern in these guide and reference sources only. One more direct example is **Afai e te lavea i lou taumafai e fesoasoani atu ...** (If you get hurt trying to help ...). The two forms can share one text, so a learner should switch between them on purpose."
   ],
   "ex": [
    [
     "E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "O le kofe o se tasi o ‘oloa e sili ona fa’atauina i le lalolagi, ma e masalo e te ono mauaina le tele o ituaiga ‘ese’ese i lou atunuu.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "E maofa le loto pe o le a se mea e oo i le keyboard pe a iai se isi mea fou e alia’e mai.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "Afai e te lavea i lou taumafai e fesoasoani atu, ua na o na e galue ina ia atili fa’ateleina ai le fa’alavelave.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ]
   ],
   "drills": [
    [
     "Say in Samoan (addressing 'you'): You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls.",
     [
      "E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu."
     ]
    ],
    [
     "Say in Samoan (addressing 'you'): Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "O le kofe o se tasi o ‘oloa e sili ona fa’atauina i le lalolagi, ma e masalo e te ono mauaina le tele o ituaiga ‘ese’ese i lou atunuu."
     ]
    ],
    [
     "Say in Samoan (impersonal, 'anyone'): Anyone planning a visit to a country that could be considered a war zone should get professional training.",
     [
      "So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa."
     ]
    ],
    [
     "Say in Samoan (impersonal): One can only wonder what the keyboard will become when something newer comes along.",
     [
      "E maofa le loto pe o le a se mea e oo i le keyboard pe a iai se isi mea fou e alia’e mai."
     ]
    ],
    [
     "Say in Samoan (addressing 'you', with afai e te): If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Afai e te lavea i lou taumafai e fesoasoani atu, ua na o na e galue ina ia atili fa’ateleina ai le fa’alavelave."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tips and general statements",
   "lines": [
    [
     "A",
     "E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    [
     "B",
     "O le kofe o se tasi o ‘oloa e sili ona fa’atauina i le lalolagi, ma e masalo e te ono mauaina le tele o ituaiga ‘ese’ese i lou atunuu.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "A",
     "So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "B",
     "E maofa le loto pe o le a se mea e oo i le keyboard pe a iai se isi mea fou e alia’e mai.",
     "One can only wonder what the keyboard will become when something newer comes along."
    ],
    [
     "A",
     "Afai e te lavea i lou taumafai e fesoasoani atu, ua na o na e galue ina ia atili fa’ateleina ai le fa’alavelave.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "B",
     "Ia manuia le aso!",
     "Have a nice day!"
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
     "q": "What can you probably find in your home region?",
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
     "E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu. O le kofe o se tasi o ‘oloa e sili ona fa’atauina i le lalolagi, ma e masalo e te ono mauaina le tele o ituaiga ‘ese’ese i lou atunuu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls. Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "E maofa le loto pe o le a se mea e oo i le keyboard pe a iai se isi mea fou e alia’e mai. Afai e te lavea i lou taumafai e fesoasoani atu, ua na o na e galue ina ia atili fa’ateleina ai le fa’alavelave.",
     "One can only wonder what the keyboard will become when something newer comes along. If you get hurt trying to help, you may only serve to make matters worse."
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
     "q": "What can make matters worse?",
     "a": [
      "getting hurt while trying to help"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a tip speaking straight to the reader that they will get wet if they cross the bridge near the Falls.",
    "criteria": [
     "Addresses the reader directly with the you form",
     "Says they are sure to get wet"
    ],
    "model": [
     "E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ],
    "evidence": [
     "E mautinoa lou sūsū pe a e kolosi le auala laupapa pe savali i tafāala ta’amilomilo i autafa o afu.",
     "You are guaranteed to get wet if you cross the bridge or walk along the trails winding near the Falls."
    ]
   },
   {
    "prompt": "You are writing a general statement about anyone planning a visit to a war zone, without addressing the reader.",
    "criteria": [
     "Uses the impersonal phrase for anyone",
     "Does not address the reader as you"
    ],
    "model": [
     "So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    "evidence": [
     "So o se tasi lava e fuafua e asiasi i se atunuu e ta’ua o le nofoaga o taua e tatau ona sa’ili ni toleniga fa’apōlofesa.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: tusa ma, fa’a and latalata i",
  "goal": "Report numbers, growth and estimates precisely, and write a short digest of figures from attested patterns.",
  "can": [
   "Give an estimate with tusa ma and latalata i",
   "Say 'by N times' with fa’a 90",
   "Give a count after a noun with e 49 and a measure with e 100 futu"
  ],
  "words": [
   [
    "fa’atupulaia",
    "to increase, to grow",
    "v"
   ],
   [
    "tamaoaiga",
    "economy, wealth",
    "n"
   ],
   [
    "tusa",
    "equal, about",
    "adv"
   ],
   [
    "numera",
    "number",
    "n"
   ],
   [
    "fa’amoemoe",
    "to expect",
    "v"
   ],
   [
    "lautele",
    "wide",
    "adj"
   ],
   [
    "kilomita",
    "kilometre",
    "n"
   ],
   [
    "taaloga",
    "games, matches",
    "n"
   ]
  ],
  "grammar": {
   "title": "Precise figures: tusa ma, fa’a and e + number",
   "summary": "Estimates use tusa ma: pe tusa ma le 6,500 tagata means about 6,500 people.",
   "body": [
    "An estimate is marked with **tusa ma** 'about': **I Perelini, na tāua e leoleo pe tusa ma le 6,500 tagata na solo tete’e** (In Berlin, police estimated 6,500 protestors) and **O tagata maliliu e tusa ma le to’a 15, o se numera o lo o fa’amoemoe e toe siitia** (The death toll is at least 15, a figure which is expected to rise). 'Nearly' uses **latalata i**: **na ‘ave’esea mai ai le latalata i le 100 tagata** (nearly 100 residents were evacuated).",
    "A count after a noun uses **e** and the number: **sa taalo ai Vidal i taaloga e 49 mo le kalapu** (Vidal played 49 games for the club). Growth by a factor uses **fa’a** before the number: **ua fa’a 90 ona fa’atupulaia le telē o le tamaoaiga o Saina** (China's economic size has grown by 90 times).",
    "Size and comparison use **sili atu** 'more than', as in **O le teritori o Turkey e sili atu i le 1,600 kilomita (1,000 mi) le umi ma le 800 km (500 mi) lautele** (The territory of Turkey is more than 1,600 kilometres long and 800 km wide). Here **le umi** gives the length and **lautele** the width."
   ],
   "ex": [
    [
     "Talu mai lena taimi, ua fa’a 90 ona fa’atupulaia le telē o le tamaoaiga o Saina.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "O tagata maliliu e tusa ma le to’a 15, o se numera o lo o fa’amoemoe e toe siitia.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Talu ona me’i atu i le laumua o Catalan, sa taalo ai Vidal i taaloga e 49 mo le kalapu.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "I Perelini, na tāua e leoleo pe tusa ma le 6,500 tagata na solo tete’e.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "O le teritori o Turkey e sili atu i le 1,600 kilomita (1,000 mi) le umi ma le 800 km (500 mi) lautele, ma foliga fa’atafafā.",
     "The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape."
    ],
    [
     "I lena taimi, na ‘ave’esea mai ai le latalata i le 100 tagata mai lea eria.",
     "At the time, nearly 100 residents were evacuated from the area."
    ]
   ],
   "drills": [
    [
     "Say in Samoan: Since then, China's economic size has grown by 90 times.",
     [
      "Talu mai lena taimi, ua fa’a 90 ona fa’atupulaia le telē o le tamaoaiga o Saina."
     ]
    ],
    [
     "Say in Samoan: The death toll is at least 15, a figure which is expected to rise.",
     [
      "O tagata maliliu e tusa ma le to’a 15, o se numera o lo o fa’amoemoe e toe siitia."
     ]
    ],
    [
     "Say in Samoan: Since moving to the Catalan-capital, Vidal had played 49 games for the club.",
     [
      "Talu ona me’i atu i le laumua o Catalan, sa taalo ai Vidal i taaloga e 49 mo le kalapu."
     ]
    ],
    [
     "Say in Samoan: In Berlin, police estimated 6,500 protestors.",
     [
      "I Perelini, na tāua e leoleo pe tusa ma le 6,500 tagata na solo tete’e."
     ]
    ],
    [
     "Say in Samoan: At the time, nearly 100 residents were evacuated from the area.",
     [
      "I lena taimi, na ‘ave’esea mai ai le latalata i le 100 tagata mai lea eria."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Figures",
   "lines": [
    [
     "A",
     "Talu mai lena taimi, ua fa’a 90 ona fa’atupulaia le telē o le tamaoaiga o Saina.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "O tagata maliliu e tusa ma le to’a 15, o se numera o lo o fa’amoemoe e toe siitia.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "I Perelini, na tāua e leoleo pe tusa ma le 6,500 tagata na solo tete’e.",
     "In Berlin, police estimated 6,500 protestors."
    ],
    [
     "B",
     "Talu ona me’i atu i le laumua o Catalan, sa taalo ai Vidal i taaloga e 49 mo le kalapu.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "A",
     "I lena taimi, na ‘ave’esea mai ai le latalata i le 100 tagata mai lea eria.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "B",
     "Ia manuia le aso!",
     "Have a nice day!"
    ]
   ],
   "qs": [
    {
     "q": "By how much has China's economic size grown?",
     "a": [
      "90 times"
     ]
    },
    {
     "q": "How many games did Vidal play for the club?",
     "a": [
      "49"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Talu mai lena taimi, ua fa’a 90 ona fa’atupulaia le telē o le tamaoaiga o Saina. O tagata maliliu e tusa ma le to’a 15, o se numera o lo o fa’amoemoe e toe siitia.",
     "Since then, China's economic size has grown by 90 times. The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "I Perelini, na tāua e leoleo pe tusa ma le 6,500 tagata na solo tete’e. I lena taimi, na ‘ave’esea mai ai le latalata i le 100 tagata mai lea eria.",
     "In Berlin, police estimated 6,500 protestors. At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "Talu ona me’i atu i le laumua o Catalan, sa taalo ai Vidal i taaloga e 49 mo le kalapu. O le teritori o Turkey e sili atu i le 1,600 kilomita (1,000 mi) le umi ma le 800 km (500 mi) lautele, ma foliga fa’atafafā.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club. The territory of Turkey is more than 1,600 kilometres (1,000 mi) long and 800 km (500 mi) wide, with a roughly rectangular shape."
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
     "q": "How wide is the territory of Turkey?",
     "a": [
      "800 km",
      "800 km (500 mi)"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news digest of figures: a growth factor, a minimum, an estimate and a count. Use the patterns from this unit and keep each sentence to one figure. Aim for about 80 to 150 words if you can.",
   "sub": "A good digest uses fa’a before a growth factor, tusa ma for an estimate, latalata i for 'nearly' and e plus a number for a count.",
   "use": [
    "tamaoaiga",
    "taaloga"
   ],
   "model": [
    "Talu mai lena taimi, ua fa’a 90 ona fa’atupulaia le telē o le tamaoaiga o Saina. O tagata maliliu e tusa ma le to’a 15, o se numera o lo o fa’amoemoe e toe siitia. I Perelini, na tāua e leoleo pe tusa ma le 6,500 tagata na solo tete’e. Talu ona me’i atu i le laumua o Catalan, sa taalo ai Vidal i taaloga e 49 mo le kalapu. I lena taimi, na ‘ave’esea mai ai le latalata i le 100 tagata mai lea eria.",
    "The model quotes five attested sentences, one for each pattern: a growth factor, a minimum, an estimate, a count and nearly."
   ]
  }
 }
]);
