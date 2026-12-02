import { advBlock } from './_adv.js';

// Lingala B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LN = advBlock('ln', 31, [
 {
  "level": "A2",
  "title": "Okoki? Saying what you can and may do",
  "goal": "Say what someone can, may or cannot do with -koki followed by an infinitive.",
  "can": [
   "Say okoki koyekola (you can learn) and akoki kokima (he may flee)",
   "Use ekoki for things and situations: ekoki kokwea (it can collapse)",
   "Say cannot with te after -koki: bakoki te"
  ],
  "words": [
   [
    "okoki",
    "you can, you may",
    "v"
   ],
   [
    "akoki",
    "he or she can, may",
    "v"
   ],
   [
    "ekoki",
    "it can, it may",
    "v"
   ],
   [
    "bakoki",
    "they can, may",
    "v"
   ],
   [
    "nakoki",
    "I can, I may",
    "v"
   ],
   [
    "ndingisa",
    "permission, permit",
    "n"
   ],
   [
    "kosomba",
    "to buy",
    "v"
   ],
   [
    "kokima",
    "to flee, to run away",
    "v"
   ],
   [
    "kokwea",
    "to fall, to collapse",
    "v"
   ],
   [
    "kobongwana",
    "to change",
    "v"
   ],
   [
    "kotala",
    "to look at, to visit",
    "v"
   ],
   [
    "kokota",
    "to go in, to enter",
    "v"
   ],
   [
    "biro",
    "office",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ability and permission with -koki",
   "summary": "Put -koki before an infinitive to say what is possible: Yɔ̌ mpɛ́, okokí koyékola falansé (You, too, can learn French).",
   "body": [
    "**-koki** means can or may. It takes the ordinary subject prefixes (**na-**, **o-**, **a-**, **to-**, **bo-**, **ba-**, and **e-** for things) and is followed by a verb in the infinitive with **ko-**. In **Yɔ̌ mpɛ́, okokí koyékola falansé** (You, too, can learn French), **okoki** is followed by **koyekola** (to learn).",
    "For things and situations use **ekoki**. It often expresses possibility (may) rather than skill: **Atako nzoto na yango ekoki kobongwana, ezaleli na yango ebongwanaka te** (Although its physical state may change, its chemical state remains the same). Two **ekoki** clauses can be joined with **mpe**: **Bifelo na likolo ya mabulu ya glace ekoki kokwea mpe bisika efungwama ekoki kokangama** (The walls and roofs of ice caves can collapse and cracks can get closed).",
    "For people use **akoki** (he, she) and **bakoki** (they): **Hsieh alobaki na ntango ya maponi ete Ma akoki kokima mboka na ntango ya mpasi** (Hsieh implied during the election that Ma might flee the country during a time of crisis). **Bakoki** with no named subject often means one can, as in **Bakoki kobeta yango marto** (It can be hammered).",
    "To say cannot, Lingala uses its negative particle **te** after the verb. With **-koki** the corpus places **te** straight after it, before the infinitive: **mpo bakoki te kopusa boongo na bango** (since their brain cannot be stimulated)."
   ],
   "ex": [
    [
     "Yɔ̌ mpɛ́, okokí koyékola falansé.",
     "You, too, can learn French."
    ],
    [
     "Okoki kolanda ba tournois mpe bamatch ya mike awa ntango nyonso, mbula mobimba.",
     "Smaller tournaments and matches can also be seen here at other times of the year."
    ],
    [
     "Atako nzoto na yango ekoki kobongwana, ezaleli na yango ebongwanaka te.",
     "Although its physical state may change, its chemical state remains the same."
    ],
    [
     "Bifelo na likolo ya mabulu ya glace ekoki kokwea mpe bisika efungwama ekoki kokangama.",
     "The walls and roofs of ice caves can collapse and cracks can get closed."
    ],
    [
     "Hsieh alobaki na ntango ya maponi ete Ma akoki kokima mboka na ntango ya mpasi.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis."
    ],
    [
     "Banzela ya mai ekoki kozala likanisi malamu mpona kobongisa conge.",
     "Inland waterways can be a good theme to base a holiday around."
    ]
   ],
   "drills": [
    [
     "Say in Lingala: You, too, can learn French.",
     [
      "Yɔ̌ mpɛ́, okokí koyékola falansé."
     ]
    ],
    [
     "Translate: In one year's time, an infected person may infect 10 to 15 close contacts.",
     [
      "nsima ya mbula moko, moto oyo aza na maladi akoki kopesa maladi na bato 10 to 15 oyo bazalaki pembeni na ye."
     ]
    ],
    [
     "Translate: During blizzards, enough snow to get you stuck can fall in very little time.",
     [
      "Na ntango ya mbula ya mopepe makasi, neige mingi oyo ekoki kokanga yo nzela, ekoki kokwea na ntango moke."
     ]
    ],
    [
     "Translate: A curry can be either dry or wet depending on the amount of liquid.",
     [
      "Curry ekoki koza ya \"kokauka\" to ya \"mai\" na kotalela mai oyo eza na kati."
     ]
    ],
    [
     "Translate: Inland waterways can be a good theme to base a holiday around.",
     [
      "Banzela ya mai ekoki kozala likanisi malamu mpona kobongisa conge."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na esika ya kotala banyama (At the wildlife park)",
   "lines": [
    [
     "A",
     "Mbote! Okoki kosalisa ngai?",
     "Hello! Can you help me?"
    ],
    [
     "B",
     "Mbote! Olingi nini?",
     "Hello! What do you want?"
    ],
    [
     "A",
     "Nalingi kotala banyama. Nakoki kokota awa?",
     "I want to see the animals. May I go in here?"
    ],
    [
     "B",
     "Esengaka kozwa ndingisa liboso. Osengeli kozala na ndingisa po olala na Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "A",
     "Nakoki kosomba ndingisa awa?",
     "Can I buy a permit here?"
    ],
    [
     "B",
     "Te, okoki kozwa yango na biro.",
     "No, you can get it at the office."
    ],
    [
     "A",
     "Bana bakoki kobeta mai na ebale?",
     "Can the children swim in the river?"
    ],
    [
     "B",
     "Te, bakoki te. Ezali likama.",
     "No, they cannot. It is dangerous."
    ]
   ],
   "qs": [
    {
     "q": "Where can the visitor get a permit?",
     "a": [
      "At the office",
      "the office",
      "in the office"
     ]
    },
    {
     "q": "Can the children swim in the river?",
     "a": [
      "No",
      "No, it is dangerous"
     ]
    }
   ]
  },
  "text": {
   "title": "Mokanda: na ebale ya Kongo",
   "kind": "Letter",
   "paras": [
    [
     "Mbote ndeko na ngai! Lobi nakendaki kotala ebale ya Kongo elongo na baboti na ngai. Esika yango ezali kitoko mingi.",
     "Hello, my dear sibling! Yesterday I went to visit the Congo River with my parents. That place is very beautiful."
    ],
    [
     "Okoki kosala mobembo na masuwa na ebale. Kasi bana bakoki te kobeta mai, mpo ezali likama.",
     "You can take a boat trip on the river. But children cannot swim, because it is dangerous."
    ],
    [
     "Soki olingi, okoki koya elongo na biso poso ezoya. Tokomonana!",
     "If you like, you can come with us next week. See you!"
    ]
   ],
   "qs": [
    {
     "q": "Who did the writer go to the river with?",
     "a": [
      "With their parents",
      "parents",
      "their parents"
     ]
    },
    {
     "q": "Why can children not swim there?",
     "a": [
      "Because it is dangerous",
      "it is dangerous"
     ]
    },
    {
     "q": "When can the friend come along?",
     "a": [
      "Next week",
      "next week"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend (80 to 150 words) about a place you know: say what visitors can do there, what they cannot do, and whether they need permission.",
   "sub": "A good answer uses okoki or bakoki with an infinitive, has at least one negative with te, and mentions ndingisa (permission).",
   "use": [
    "okoki",
    "ndingisa"
   ],
   "model": [
    "Mbote ndeko na ngai! Na esika oyo, okoki kotala banyama mpe banzete. Kasi osengeli kozala na ndingisa. Okoki kozwa yango na biro. Bana bakoki te kobeta mai, mpo ezali likama. Tokomonana!",
    "The model uses -koki for both permission and possibility and places te directly after bakoki."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Alobaki ete: reporting what people said",
  "goal": "Report what a person or an institution said with alobaki ete, balobaki and elobi ete.",
  "can": [
   "Report a statement with alobaki ete (he or she said that)",
   "Use elobi ete and elobaki ete for what an organisation said",
   "Quote exact words after alobaki ete with quotation marks"
  ],
  "words": [
   [
    "alobaki",
    "he or she said",
    "v"
   ],
   [
    "balobaki",
    "they said",
    "v"
   ],
   [
    "elobi",
    "it has said, it says",
    "v"
   ],
   [
    "elobaki",
    "it said",
    "v"
   ],
   [
    "ete",
    "that (introducing a clause)",
    "conj"
   ],
   [
    "basango",
    "news",
    "n"
   ],
   [
    "mbeba",
    "damage",
    "n"
   ],
   [
    "kolandela",
    "to follow up, to investigate",
    "v"
   ],
   [
    "ekobonga",
    "it will improve",
    "v"
   ],
   [
    "mopepe makasi",
    "storm",
    "phrase"
   ],
   [
    "bakonzi",
    "authorities, leaders",
    "n"
   ],
   [
    "kokeba",
    "to be careful",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported speech with ete",
   "summary": "After a verb of saying, ete introduces what was said: Pittman alobaki ete makambo ekobonga te liboso ya poso ezoya (Pittman suggested that conditions wouldn't improve until sometime next week).",
   "body": [
    "Lingala reports speech with a verb of saying followed by **ete** (that). The verb is **-loba** (say) with a subject prefix: **alobaki** (he or she said), **balobaki** (they said), **elobaki** (it said, for an office or organisation). Example: **Pittman alobaki ete makambo ekobonga te liboso ya poso ezoya** (Pittman suggested that conditions wouldn't improve until sometime next week).",
    "The reported clause keeps the tense the speaker used. In the Pittman sentence the future **ekobonga** (will improve) stays future after the past **alobaki**, where English shifts to would. In **Alobaki ete, asalaki eloko esalaka makelele ya WiFi** (He built a WiFi door bell, he said), the past **asalaki** is simply kept.",
    "Organisations and things take the **e-** prefix: **Polisi elobi ete emonanaki neti ebembe ezalaki wana mokolo mobimba** (Police said that the body appeared to have been there for about a day). **Elobi**, with the ending **-i** that marks a present result (compare **Akeí ndɔ́bɔ**, He has gone fishing), is the form news uses for a fresh statement; **elobaki** is the plain past, as in **Biro ya kolandela makambo ya mbalakaka ya Marianas ya nordi elobaki ete mbeba moko te esalemaki na mboka wana**.",
    "**Ete** can be left out when the content follows directly: **Basoda ya Etats-Unis oyo babundaka na mai balobaki bazolandela likambo wana** (The US Navy also said they were investigating the incident). To quote exact words, keep **ete** and add quotation marks: **Guvernere alobaki lisusu ete, \"Lelo, toyebi ete ...\"** (The governor also stated, \"Today, we learned that ...\")."
   ],
   "ex": [
    [
     "Polisi elobi ete emonanaki neti ebembe ezalaki wana mokolo mobimba.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Pittman alobaki ete makambo ekobonga te liboso ya poso ezoya.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Alobaki ete, asalaki eloko esalaka makelele ya WiFi.",
     "He built a WiFi door bell, he said."
    ],
    [
     "Biro ya kolandela makambo ya mbalakaka ya Marianas ya nordi elobaki ete mbeba moko te esalemaki na mboka wana.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "Basoda ya Etats-Unis oyo babundaka na mai balobaki bazolandela likambo wana.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Bankoto ya bambula eleki, moto moko babengi Aristarchus alobaki ete Ebongiseli ya moi etambolaka zingazinga ya moi.",
     "Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ]
   ],
   "drills": [
    [
     "Translate: Police said that the body appeared to have been there for about a day.",
     [
      "Polisi elobi ete emonanaki neti ebembe ezalaki wana mokolo mobimba."
     ]
    ],
    [
     "Translate: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Pittman alobaki ete makambo ekobonga te liboso ya poso ezoya."
     ]
    ],
    [
     "Translate: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Polisi elobi ete bazokanisa ete Daesh (ISIL) nde moto abimisaki bitumba wana."
     ]
    ],
    [
     "Translate: He built a WiFi door bell, he said.",
     [
      "Alobaki ete, asalaki eloko esalaka makelele ya WiFi."
     ]
    ],
    [
     "Translate: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "M Costello alobaki ete ntango kosala nguya ya nikleyere ekokoma ntina mingi mpona kozwa mosola, Australie ekokoba kosalela yango."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Basango ya lelo (Today's news)",
   "lines": [
    [
     "A",
     "Oyebi basango ya lelo?",
     "Do you know today's news?"
    ],
    [
     "B",
     "Iyo. Mopepe makasi ezali kokende na nordi.",
     "Yes. A storm is moving north."
    ],
    [
     "A",
     "Bakonzi balobaki nini?",
     "What did the authorities say?"
    ],
    [
     "B",
     "Biro ya kolandela makambo ya mbalakaka ya Marianas ya nordi elobaki ete mbeba moko te esalemaki na mboka wana.",
     "The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "A",
     "Mpe Pittman alobaki nini?",
     "And what did Pittman say?"
    ],
    [
     "B",
     "Pittman alobaki ete makambo ekobonga te liboso ya poso ezoya.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "Bongo, esengeli kokeba.",
     "So we must be careful."
    ],
    [
     "B",
     "Ezali solo. Alobaki lisusu ete bana basengeli kozala na ndako.",
     "That's true. He also said that children should stay at home."
    ]
   ],
   "qs": [
    {
     "q": "What did the Marianas office report?",
     "a": [
      "No damage",
      "That there was no damage",
      "no damages"
     ]
    },
    {
     "q": "According to Pittman, when will conditions improve?",
     "a": [
      "Not before next week",
      "not until next week",
      "next week"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Liboso, nsima, ntango: telling events in order",
  "goal": "Narrate events in sequence with liboso, na nsima, nsima ya, ntango, banda and kino.",
  "can": [
   "Order events with liboso ya (before) and nsima ya (after)",
   "Link events with na nsima (then) and ntango (when)",
   "Mark a starting point with banda (since) and an end point with kino (until)"
  ],
  "words": [
   [
    "nsima",
    "after, afterwards",
    "adv"
   ],
   [
    "na nsima",
    "then, afterwards",
    "phrase"
   ],
   [
    "nsima ya",
    "after",
    "prep"
   ],
   [
    "liboso ya",
    "before",
    "prep"
   ],
   [
    "ntango",
    "when; time",
    "n"
   ],
   [
    "banda",
    "since; to begin",
    "prep"
   ],
   [
    "kino",
    "until",
    "prep"
   ],
   [
    "eleko",
    "period, season",
    "n"
   ],
   [
    "ebandeli",
    "beginning",
    "n"
   ],
   [
    "naino",
    "still, yet",
    "adv"
   ],
   [
    "mpókwa",
    "evening",
    "n"
   ],
   [
    "mbala ya mibale",
    "the second time",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Sequencing events in time",
   "summary": "Use nsima ya for after: Angleterre ezalaki na eleko molai ya kimia nsima ya kobotola lisusu Danelaw (England had a long period of peace after the reconquest of the Danelaw).",
   "body": [
    "**Liboso ya** + noun means before: **Liboso ya baSimpsons, Simon asalaki na ba émissions ebele na mikumba ekeseni** (Before The Simpsons, Simon had worked on several shows in various positions). Before a whole clause, **liboso** is followed directly by a verb with no tense marker: **Libosó ókɛndɛ, sombɛla ngáí eloko** (Before you go, buy me something).",
    "**Nsima ya** + noun or infinitive means after: **nsima ya kobotola lisusu Danelaw** (after reconquering the Danelaw). On its own, **na nsima** means then, afterwards, and opens a sentence: **Na nsima Whirling Dervishes amataki na ebayelo** (Then Whirling Dervishes took to the stage).",
    "**Ntango** (when) introduces a time clause, often after the main clause: **Yango wana, crayon ezalaki moninga malamu ya bato mingi ntango ebimaki** (Thus, the pencil was a good friend to many people when it came out). With **-zalaki ko-** it means while: **motuka moko ya aeroport ... ebalukaki ntango ezalaki kosalisa** (an airport fire vehicle rolled over while responding).",
    "**Banda** marks a starting point (since) and **kino** an end point (until): **Banda ntango wana, nkita ya Chine emata mbala 90** (Since then, China's economic size has grown by 90 times); **Etuluku ya rock elingaki kotambola na Etats-Unis mpe na Canada kino na kolo ya 16 sanza ya libwa** (The rock band was due to tour the United States and Canada until September 16)."
   ],
   "ex": [
    [
     "Libosó ókɛndɛ, sombɛla ngáí eloko.",
     "Before you go, buy me something."
    ],
    [
     "Liboso ya baSimpsons, Simon asalaki na ba émissions ebele na mikumba ekeseni.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Na nsima Whirling Dervishes amataki na ebayelo.",
     "Then Whirling Dervishes took to the stage."
    ],
    [
     "Angleterre ezalaki na eleko molai ya kimia nsima ya kobotola lisusu Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Yango wana, crayon ezalaki moninga malamu ya bato mingi ntango ebimaki.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Banda ntango wana, nkita ya Chine emata mbala 90.",
     "Since then, China's economic size has grown by 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Lingala: Before you go, buy me something.",
     [
      "Libosó ókɛndɛ, sombɛla ngáí eloko."
     ]
    ],
    [
     "Translate: Then Whirling Dervishes took to the stage.",
     [
      "Na nsima Whirling Dervishes amataki na ebayelo."
     ]
    ],
    [
     "Translate: Since then, China's economic size has grown by 90 times.",
     [
      "Banda ntango wana, nkita ya Chine emata mbala 90."
     ]
    ],
    [
     "Translate: The rock band was due to tour the United States and Canada until September 16.",
     [
      "Etuluku ya rock elingaki kotambola na Etats-Unis mpe na Canada kino na kolo ya 16 sanza ya libwa."
     ]
    ],
    [
     "Translate: About ten minutes before it was due to land from its second approach it disappeared.",
     [
      "Pene ya miniti zomi liboso ya ngonga oyo esengaki ete ekita na mbala ya mibale, elimwaki."
     ]
    ],
    [
     "Translate: Maroochydore then defeated Caboolture in the Preliminary Final.",
     [
      "Na nsima Maroochydore alongaki Caboolture na masano ya suka ya ebandeli."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lɛlɔ́ na mpókwa (This evening)",
   "lines": [
    [
     "A",
     "Okɛndɛ wápi lɛlɔ́ na mpókwa?",
     "Where are you planning on going this evening?"
    ],
    [
     "B",
     "Liboso, nakokende na zando. Na nsima, nakokende na ndako ya ndeko na ngai.",
     "First I will go to the market. Then I will go to my sibling's house."
    ],
    [
     "A",
     "Libosó ókɛndɛ, sombɛla ngáí eloko.",
     "Before you go, buy me something."
    ],
    [
     "B",
     "Olingi nini?",
     "What do you want?"
    ],
    [
     "A",
     "Nalingi mbisi. Nsima ya zando, okosala nini?",
     "I want fish. After the market, what will you do?"
    ],
    [
     "B",
     "Nsima ya zando, nakokende na ndako ya ndeko na ngai kino na butu.",
     "After the market, I will go to my sibling's house until night."
    ],
    [
     "A",
     "Malamu. Tokomonana lobi.",
     "Good. See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Where will B go first?",
     "a": [
      "To the market",
      "the market"
     ]
    },
    {
     "q": "What does A want B to buy?",
     "a": [
      "Fish",
      "fish"
     ]
    },
    {
     "q": "How long will B stay at the sibling's house?",
     "a": [
      "Until night",
      "until the night"
     ]
    }
   ]
  },
  "text": {
   "title": "Mokolo ya mbula (A rainy day)",
   "kind": "Story",
   "paras": [
    [
     "Lobi na ntongo, mbula ezalaki konoka. Liboso ya mosala, nakendaki na zando mpo na kosomba mbisi.",
     "Yesterday morning it was raining. Before work, I went to the market to buy fish."
    ],
    [
     "Ntango nazalaki na zando, namonaki moninga na ngai ya kala. Na nsima, tokendeki elongo na nganda moko.",
     "While I was at the market, I saw an old friend of mine. Then we went together to a restaurant."
    ],
    [
     "Nsima ya kolia, nakendaki na mosala. Nasalaki kino na mpókwa.",
     "After eating, I went to work. I worked until the evening."
    ]
   ],
   "qs": [
    {
     "q": "What was the weather like yesterday morning?",
     "a": [
      "It was raining",
      "rainy",
      "raining"
     ]
    },
    {
     "q": "Whom did the narrator see at the market?",
     "a": [
      "An old friend",
      "old friend",
      "a friend"
     ]
    },
    {
     "q": "What did the narrator do after eating?",
     "a": [
      "Went to work",
      "went to work"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mbala mingi, ntango mosusu: how often things happen",
  "goal": "Say how often something happens and describe change with mbala mingi, ntango mosusu, ntango nyonso and -bongola.",
  "can": [
   "Say how often with mbala mingi (often), ntango mosusu (sometimes) and ntango nyonso (always)",
   "Combine frequency words with the habitual ending -aka",
   "Describe regular change with ebongolaka and a new state with ekomi"
  ],
  "words": [
   [
    "mbala mingi",
    "often",
    "phrase"
   ],
   [
    "ntango mosusu",
    "sometimes",
    "phrase"
   ],
   [
    "ntango nyonso",
    "always, all the time",
    "phrase"
   ],
   [
    "mbala mibale",
    "twice",
    "phrase"
   ],
   [
    "mbula mobimba",
    "all year round",
    "phrase"
   ],
   [
    "na moi",
    "by day",
    "phrase"
   ],
   [
    "na butu",
    "at night",
    "phrase"
   ],
   [
    "mobulu",
    "disorder, violence",
    "n"
   ],
   [
    "ebongolaka",
    "it changes (regularly)",
    "v"
   ],
   [
    "ekomi",
    "it has become",
    "v"
   ],
   [
    "kolala",
    "to sleep, to lie down",
    "v"
   ],
   [
    "kopema",
    "to breathe, to rest",
    "v"
   ]
  ],
  "grammar": {
   "title": "Frequency words and change",
   "summary": "Mbala mingi (often) usually opens the sentence: Mbala mingi bambisi bakufaka mpo toxine ezalaka mingi na mai (Fish often die because of the high concentrations of the toxin in the waters).",
   "body": [
    "**Mbala** means time, occasion, so **mbala mingi** (many times) means often. It usually stands at the start of the sentence, and the verb takes the habitual ending **-aka**: **Mbala mingi basalelaka hangi mpona kolamba bilei ya mboka na lolenge ya kotumba** (The hangi is often used to cook a traditional roast style dinner).",
    "**Ntango mosusu** (another time) means sometimes and can be slipped in as an aside: **Bato babandaki kotomboka, ntango mosusu na mobulu** (The sometimes-violent protests were triggered). **Ntango nyonso** (all the time) means always; with **te** it gives not always: **babare ya bamboka ya mike ezalaka te ntango nyonso bisika ya malamu** (small-town bars are not always good places).",
    "Frequency can also be counted with **mbala** + number, as in **mbala mibale** (twice) or **mbala 90** (ninety times), and spread over a period with **mbula mobimba** (all year) or **na moi pe na butu** (day and night): **mbala mingi ezalaka na misala mingi, na moi pe na butu** (always has a lot of things going on, day and night).",
    "For change, **-bongola** means to change something, and with **-aka** it describes a change that happens regularly: **Jus ya chou ebongolaka langi na kolanda mingi ya aside** (The cabbage juice changes color depending on how acidic it is). For a new state, use **-koma** (become) with the ending **-i**: **mibale mosusu ekomi na likama** (two others have become endangered)."
   ],
   "ex": [
    [
     "Mbala mingi bambisi bakufaka mpo toxine ezalaka mingi na mai.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Mbala mingi basalelaka hangi mpona kolamba bilei ya mboka na lolenge ya kotumba.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Sikoyo ezosala lokola esika monene ya plaza, mpe mbala mingi ezalaka na misala mingi, na moi pe na butu.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ],
    [
     "Keba: babare ya bamboka ya mike ezalaka te ntango nyonso bisika ya malamu oyo bapaya bauti mboka mosusu basengeli kokende.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Jus ya chou ebongolaka langi na kolanda mingi ya aside to eloko mosusu (alcaline) ya chimie.",
     "The cabbage juice changes color depending on how acidic or basic (alkaline) the chemical is."
    ]
   ],
   "drills": [
    [
     "Translate: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Mbala mingi bambisi bakufaka mpo toxine ezalaka mingi na mai."
     ]
    ],
    [
     "Translate: Music is often recorded using sophisticated computers to process and mix sounds together.",
     [
      "Mbala mingi basalaka enregistrement ya miziki na nzela ya ba ordinatere ya mindondomindondo mpona kobongisa mpe kosangisa mingongo."
     ]
    ],
    [
     "Translate: Virtual team members often function as the point of contact for their immediate physical group.",
     [
      "Mbala mingi, bato ya ekipe oyo bamonanaka te basalisaka na kosangisa bato na bango ya etuluku na bango oyo bamonanaka."
     ]
    ],
    [
     "Translate: It now functions as the central plaza, and always has a lot of things going on, day and night.",
     [
      "Sikoyo ezosala lokola esika monene ya plaza, mpe mbala mingi ezalaka na misala mingi, na moi pe na butu."
     ]
    ],
    [
     "Translate: There are no particular rainy and dry seasons: the amount of rain stays roughly the same throughout the year.",
     [
      "Ezalaka mpenza te na eleko ya \"mbula\" mpe ya \"elanga\" mbula ebetaka ndenge moko na bileko nyonso mbula mobimba."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na monganga (At the doctor's)",
   "lines": [
    [
     "A",
     "Posa nayo ebongwani?",
     "Has your appetite changed?"
    ],
    [
     "B",
     "Iyo. Ntango mosusu nalingi kolia te.",
     "Yes. Sometimes I don't want to eat."
    ],
    [
     "A",
     "Ozali kolala malamu na butu?",
     "Are you sleeping well at night?"
    ],
    [
     "B",
     "Te. Mbala mingi nakoki kolala te.",
     "No. Often I can't sleep."
    ],
    [
     "A",
     "Osalaka mosala mingi?",
     "Do you work a lot?"
    ],
    [
     "B",
     "Iyo, nasalaka ntango nyonso, na moi pe na butu.",
     "Yes, I work all the time, day and night."
    ],
    [
     "A",
     "Esengeli kopema mwa moke.",
     "You need to rest a little."
    ]
   ],
   "qs": [
    {
     "q": "What happens to the patient sometimes?",
     "a": [
      "They don't want to eat",
      "no appetite",
      "does not want to eat"
     ]
    },
    {
     "q": "How often does the patient work?",
     "a": [
      "All the time",
      "always",
      "day and night"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your usual week (80 to 150 words): what you do often, what you do sometimes, what you always do, and one thing that has changed in your life.",
   "sub": "A good answer uses mbala mingi, ntango mosusu and ntango nyonso with -aka verbs, and ends with one sentence about change.",
   "use": [
    "mbala mingi",
    "ntango mosusu",
    "ntango nyonso"
   ],
   "model": [
    "Mbala mingi nakendaka na mosala na ntongo. Ntango mosusu nakendaka na makolo, mpo nalingaka kotambola. Ntango nyonso nalobaka na baboti na ngai na butu. Na mpókwa nazali koyekola Lingala. Sikoyo bomoi na ngai ebongwani: nazali na mosala ya sika.",
    "The model places each frequency word first in its sentence, keeps the habitual -aka on the verbs and closes with a change in -i (ebongwani)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Akeí ndɔ́bɔ: what has happened so far",
  "goal": "Talk about results and recent events with the -i perfect, and say already with -si.",
  "can": [
   "Say what has happened with the -i ending: akeí (he has gone), akufi (he has died), ebongwani (it has changed)",
   "Contrast the -i perfect with the -aki past",
   "Say already with osi or esi before a second verb"
  ],
  "words": [
   [
    "akeí",
    "he or she has gone",
    "v"
   ],
   [
    "akufi",
    "he or she has died",
    "v"
   ],
   [
    "ebongwani",
    "it has changed",
    "v"
   ],
   [
    "emoni",
    "it has found, it has seen",
    "v"
   ],
   [
    "esi",
    "it already (with a second verb)",
    "particle"
   ],
   [
    "osi",
    "you already (with a second verb)",
    "particle"
   ],
   [
    "omesana",
    "you are used to",
    "v"
   ],
   [
    "bolukiluki",
    "research",
    "n"
   ],
   [
    "posa",
    "appetite, desire",
    "n"
   ],
   [
    "ndɔ́bɔ",
    "fishing",
    "n"
   ],
   [
    "akozonga",
    "he or she will come back",
    "v"
   ],
   [
    "nayebi",
    "I know",
    "v"
   ]
  ],
  "grammar": {
   "title": "The -i perfect and -si (already)",
   "summary": "A verb ending in -i reports an event whose result still holds: Akeí ndɔ́bɔ (He has gone fishing).",
   "body": [
    "Lingala marks a completed action with a present result by a verb ending in **-i** instead of **-a**. **-bongwana** (change) gives **ebongwani** in **Posa nayo ebongwani?** (Has your appetite changed?). The common verb **-kende** (go) has the short form **akeí**: **Akeí ndɔ́bɔ** (He has gone fishing), meaning he is away now.",
    "The **-aki** past simply narrates a finished event, while **-i** links it to now. One news sentence shows both: **Moto ya Japon judoka Hitoshi Saito, oyo alongaki mitole mibale ya wolo na masano ya Olympique akufi na mibu 54** (Japanese judoka Hitoshi Saito, winner of two Olympic gold medals, has died at the age of 54). The old victories take **alongaki**; the fresh news takes **akufi**.",
    "The **-i** form is also used for things that happened today: **Mwána na ngáí ya mobáli akeí lɛlɔ́** (My son left today). Reports of new findings use it too: **Bolukiluki emoni ete basi baza na bachance mbala mibale koleka mibali ya kobela MS** (Research has found that females are two times more likely to have MS than males).",
    "**-si** before a second verb means already; both verbs carry the subject prefix. **Osi omesana** means you are already used to: **mbala mosusu osi omesana kokumba motuka na yo** (you are probably already familiar with driving your car). With a thing as subject: **likanisi oyo esi epanzana mingi** (a theory already widespread)."
   ],
   "ex": [
    [
     "Akeí ndɔ́bɔ.",
     "He has gone fishing."
    ],
    [
     "Mwána na ngáí ya mobáli akeí lɛlɔ́.",
     "My son left today."
    ],
    [
     "Posa nayo ebongwani?",
     "Has your appetite changed?"
    ],
    [
     "Moto ya Japon judoka Hitoshi Saito, oyo alongaki mitole mibale ya wolo na masano ya Olympique akufi na mibu 54.",
     "Japanese judoka Hitoshi Saito, winner of two Olympic gold medals, has died at the age of 54."
    ],
    [
     "Na kokesena na mituka ya minene, mbala mosusu osi omesana kokumba motuka na yo pe oyebi bandelo na yango.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Bolukiluki emoni ete basi baza na bachance mbala mibale koleka mibali ya kobela MS.",
     "Research has found that females are two times more likely to have MS than males."
    ]
   ],
   "drills": [
    [
     "Translate: He has gone fishing.",
     [
      "Akeí ndɔ́bɔ."
     ]
    ],
    [
     "Translate: My son left today.",
     [
      "Mwána na ngáí ya mobáli akeí lɛlɔ́."
     ]
    ],
    [
     "Ask in Lingala: Has your appetite changed?",
     [
      "Posa nayo ebongwani?"
     ]
    ],
    [
     "Translate: Research has found that females are two times more likely to have MS than males.",
     [
      "Bolukiluki emoni ete basi baza na bachance mbala mibale koleka mibali ya kobela MS."
     ]
    ],
    [
     "Translate: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "Longola baglace oyo esanganaka esika moko, makambo mabe ya mopepe ebebisi makasi mosala ya kobikisa bato."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tata azali wapi? (Where is Dad?)",
   "lines": [
    [
     "A",
     "Mbote! Tata azali awa?",
     "Hello! Is Dad here?"
    ],
    [
     "B",
     "Akeí ndɔ́bɔ.",
     "He has gone fishing."
    ],
    [
     "A",
     "Mpe mwana na yo ya mobali?",
     "And your son?"
    ],
    [
     "B",
     "Mwána na ngáí ya mobáli akeí lɛlɔ́.",
     "My son left today."
    ],
    [
     "A",
     "Akeí wapi?",
     "Where has he gone?"
    ],
    [
     "B",
     "Akeí na Kinshasa mpo na mosala.",
     "He has gone to Kinshasa for work."
    ],
    [
     "A",
     "Akozonga ntango nini?",
     "When will he come back?"
    ],
    [
     "B",
     "Nayebi naino te.",
     "I don't know yet."
    ]
   ],
   "qs": [
    {
     "q": "Where is Dad?",
     "a": [
      "He has gone fishing",
      "fishing",
      "gone fishing"
     ]
    },
    {
     "q": "Why has the son gone to Kinshasa?",
     "a": [
      "For work",
      "work"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Bomoi, bokonzi, boyebi: abstract nouns with bo-",
  "goal": "Recognise and use abstract nouns formed with bo-, and read a short opinion piece built on them.",
  "can": [
   "Recognise bo- abstract nouns such as bokonzi (authority), boyebi (knowledge) and boyangeli (government)",
   "Link an abstract noun to its root: mokonzi and bokonzi, -longa and bolongi",
   "Use abstract nouns as subjects and objects in formal sentences"
  ],
  "words": [
   [
    "bokonzi",
    "authority, power",
    "n"
   ],
   [
    "boyebi",
    "knowledge",
    "n"
   ],
   [
    "boyokani",
    "agreement, alliance",
    "n"
   ],
   [
    "boyangeli",
    "government, rule",
    "n"
   ],
   [
    "bolongi",
    "victory, success",
    "n"
   ],
   [
    "botomboki",
    "revolt, revolution",
    "n"
   ],
   [
    "bobola",
    "poverty",
    "n"
   ],
   [
    "bonsomi",
    "freedom",
    "n"
   ],
   [
    "bomoto",
    "identity, humanity",
    "n"
   ],
   [
    "lipanda",
    "independence",
    "n"
   ],
   [
    "biteyelo",
    "schools",
    "n"
   ],
   [
    "kobima",
    "to come out, to escape",
    "v"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns with bo-",
   "summary": "The prefix bo- forms abstract nouns, as in Mbongwana ya liboso ya nkita esalemaki na nse ya boyangeli ya Deng Xiaoping (The first economic reforms were made under the leadership of Deng Xiaoping).",
   "body": [
    "Lingala has a noun class with the prefix **bo-** for abstract ideas, qualities and states. Many of these share a root with a person noun: **mokonzi** (chief) and **bokonzi** (authority); **moto** (person) and **bomoto** (identity), as in **Paraguay elonga kobatele bizaleli mingi ya kala pe bomoto na yango** (Paraguay has managed to keep a lot of its indigenous character and identity).",
    "Others share a root with a verb: **-yeba** (know) and **boyebi** (knowledge); **-longa** (win) and **bolongi** (success), as in **Mpona bolongi na bango na basoda babundaka na mai** (Because of their success with submarines); **-tomboka** (rebel) and **botomboki** (revolution), as in **nsima ya botomboki ya Belgique ya mibu 1830** (after the 1830s Belgian Revolution).",
    "Abstract nouns behave like any other noun. They can be the subject of a verb, as in **Bolukiluki emoni ete ...** (Research has found that ...), or follow **na** and **ya**: **Congrès ezalaki te na bokonzi ata moko ya kosenga bampako** (Congress lacked any power to impose taxes) uses **kozala na bokonzi** (to have authority) in the negative.",
    "In formal writing they let a sentence name a whole situation in one word: **na nse ya boyangeli ya Deng Xiaoping** (under the leadership of Deng Xiaoping), **Banda na lipanda ya Pakistan** (Since Pakistani independence). Note that **lipanda** (independence) is an abstract noun in a different class, so not every abstract idea takes **bo-**."
   ],
   "ex": [
    [
     "Mbongwana ya liboso ya nkita esalemaki na nse ya boyangeli ya Deng Xiaoping.",
     "The first economic reforms were made under the leadership of Deng Xiaoping."
    ],
    [
     "Banda na ebandeli ya Asunción na 1537, Paraguay elonga kobatele bizaleli mingi ya kala pe bomoto na yango.",
     "Since the foundation of Asunción in 1537, Paraguay has managed to keep a lot of its indigenous character and identity."
    ],
    [
     "Mpona bolongi na bango na basoda babundaka na mai, nsima ya bitumba, eza neti bato ya Allemagne baza na yango ebele te.",
     "Because of their success with submarines, after the war Germans aren't trusted to have many of them."
    ],
    [
     "Biteni ya Belgique ya lelo ezalaki naino na Luxembourg na kala kasi ekoma ya Belgique nsima ya botomboki ya Belgique ya mibu 1830.",
     "Present-day parts of Belgium were part of Luxembourg in the past but became Belgian after the 1830s Belgian Revolution."
    ],
    [
     "Mabota ebele ya Baebele bazalaki kolekisa bomoi na bango na libanda.",
     "Most of the life of the Hebrew family happened in the open air."
    ]
   ],
   "drills": [
    [
     "Translate: The first economic reforms were made under the leadership of Deng Xiaoping.",
     [
      "Mbongwana ya liboso ya nkita esalemaki na nse ya boyangeli ya Deng Xiaoping."
     ]
    ],
    [
     "Translate: Present-day parts of Belgium were part of Luxembourg in the past but became Belgian after the 1830s Belgian Revolution.",
     [
      "Biteni ya Belgique ya lelo ezalaki naino na Luxembourg na kala kasi ekoma ya Belgique nsima ya botomboki ya Belgique ya mibu 1830."
     ]
    ],
    [
     "Translate: Since the foundation of Asunción in 1537, Paraguay has managed to keep a lot of its indigenous character and identity.",
     [
      "Banda na ebandeli ya Asunción na 1537, Paraguay elonga kobatele bizaleli mingi ya kala pe bomoto na yango."
     ]
    ],
    [
     "Translate: Most of the life of the Hebrew family happened in the open air.",
     [
      "Mabota ebele ya Baebele bazalaki kolekisa bomoi na bango na libanda."
     ]
    ],
    [
     "Translate: These hotels were where the rich and the famous of the day would stay, and often had fine dining and nightlife.",
     [
      "Bahotel ezalaki bisika oyo bazwi na bato ya lokumu bazalaki kofanda, mpe mbala mingi ezalaki na bilei kitoko mpe bomoi malamu na butu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Boyebi to mbongo? (Knowledge or money?)",
   "lines": [
    [
     "A",
     "Na makanisi na yo, nini eleki ntina: boyebi to mbongo?",
     "In your opinion, what matters most: knowledge or money?"
    ],
    [
     "B",
     "Boyebi. Bomoi ezali mpasi soki ozali na boyebi te.",
     "Knowledge. Life is hard if you have no knowledge."
    ],
    [
     "A",
     "Kasi bobola ezali likama monene.",
     "But poverty is a great danger."
    ],
    [
     "B",
     "Ezali solo, kasi boyebi epesaka bokonzi.",
     "That's true, but knowledge gives power."
    ],
    [
     "A",
     "Mpe bonsomi?",
     "And freedom?"
    ],
    [
     "B",
     "Bonsomi ezali na ntina mingi lokola bolingo.",
     "Freedom is as important as love."
    ]
   ],
   "qs": [
    {
     "q": "What does B think matters most?",
     "a": [
      "Knowledge",
      "knowledge"
     ]
    },
    {
     "q": "What does B say knowledge gives?",
     "a": [
      "Power",
      "authority"
     ]
    }
   ]
  },
  "text": {
   "title": "Boyebi ezali bokonzi (Knowledge is power)",
   "kind": "Opinion",
   "paras": [
    [
     "Na makanisi na ngai, boyebi ezali eloko ya ntina mingi na bomoi. Moto oyo azali na boyebi akoki kosalisa libota na ye mpe mboka na ye.",
     "In my opinion, knowledge is a very important thing in life. A person who has knowledge can help his or her family and country."
    ],
    [
     "Bobola ezali likama monene na mikili mingi. Kasi bana oyo bayekolaka malamu bakoki kobima na bobola.",
     "Poverty is a great danger in many countries. But children who study well can escape poverty."
    ],
    [
     "Yango wana, boyangeli esengeli kosalisa biteyelo. Bonsomi ya mboka ebandaka na boyebi ya bato na yango.",
     "That is why the government must support schools. A country's freedom begins with the knowledge of its people."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, who can help their family and country?",
     "a": [
      "A person who has knowledge",
      "someone with knowledge"
     ]
    },
    {
     "q": "What can children who study well do?",
     "a": [
      "Escape poverty",
      "come out of poverty"
     ]
    },
    {
     "q": "What should the government do?",
     "a": [
      "Support schools",
      "help schools"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece (80 to 150 words) on what matters most for a country: knowledge, freedom or the fight against poverty. Give at least one reason.",
   "sub": "A good answer uses at least three bo- abstract nouns as subjects or objects, gives a reason with mpo, and concludes with yango wana.",
   "use": [
    "boyebi",
    "bonsomi",
    "bobola"
   ],
   "model": [
    "Na makanisi na ngai, boyebi eleki ntina. Mboka oyo ezali na boyebi ekoki kolonga bobola. Bonsomi mpe ezali na ntina, mpo bato basengeli koloba makanisi na bango. Kasi bonsomi ezali makasi kaka soki bato bayebi makambo. Yango wana, boyangeli esengeli kosalisa biteyelo.",
    "The model makes abstract nouns the subjects of its claims and links reason and conclusion with mpo and yango wana."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Bakanisi ete: reporting thoughts and beliefs",
  "goal": "Report what people think, believe, suspect or have found with -kanisa ete, -ndima ete and -monisa ete.",
  "can": [
   "Report thoughts with akanisi ete and bakanisaka ete",
   "Report beliefs with bandimaka ete and suspicions with bazokanisa",
   "Report findings with emonisi ete"
  ],
  "words": [
   [
    "kokanisa",
    "to think, to consider",
    "v"
   ],
   [
    "akanisi",
    "he or she thinks",
    "v"
   ],
   [
    "bakanisi",
    "they think",
    "v"
   ],
   [
    "bakanisaka",
    "they generally think",
    "v"
   ],
   [
    "bazokanisa",
    "they suspect, they are thinking",
    "v"
   ],
   [
    "bandimaka",
    "they believe, they accept",
    "v"
   ],
   [
    "likanisi",
    "idea, theory",
    "n"
   ],
   [
    "emonisi",
    "it shows",
    "v"
   ],
   [
    "bandimisami",
    "they have been confirmed",
    "v"
   ],
   [
    "nakanisi",
    "I think",
    "v"
   ],
   [
    "virisi",
    "virus",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported thoughts and beliefs",
   "summary": "-kanisa ete reports a thought: Talo ya bato bakufi eza 15, bato bakanisi ete motango wana ekomata (The death toll is at least 15, a figure which is expected to rise).",
   "body": [
    "Thoughts and beliefs are reported like speech: a verb of thinking, then **ete**, then the content clause. **-kanisa** means think or suppose: **Monganga Moll akanisi ete mbala mosusu, bato mosusu ya maladi bazwaki virisi wana na lopitalo** (Some patients might have contracted the bug in the hospital, Dr. Moll thinks). **Mbala mosusu** inside the clause marks it as a possibility, not a fact.",
    "The form of the thinking verb matters. The habitual **-aka** gives a general, lasting belief: **ntango mosusu bato bakanisaka ete bisanga wana \"eza na se ya boyangeli ya Hawaii\"** (the islands are sometimes thought of as \"Hawaii down under\"). The progressive **-zo-** gives a current suspicion: **Bato oyo bazokanisa baza na H5N1 na Croatie pe na Danemark** (Suspected cases of H5N1 in Croatia and Denmark).",
    "**-ndima ete** means believe or accept that, and its derived form **-ndimisama** means be confirmed: **bandimisami naino kaka te** (remain unconfirmed). A long sentence can contrast two beliefs with **atako**: **Bato ya Shikhs bamonaka bindimeli na bango ete ekabwana na ya lingomba ya Hindu atako bandimaka ete euta na Hindu** (Sikhs consider their faith separate from Hinduism though they acknowledge its Hindu roots).",
    "Findings are reported with **-monisa ete** (show that): **Bilili ya infrarouges ezomonisa bambongwana ya temperature na kati ya butu pe moi, emonisi ete mbala mosusu eza libulu** (Infrared images show the temperature variations and show that they are likely caves)."
   ],
   "ex": [
    [
     "Talo ya bato bakufi eza 15, bato bakanisi ete motango wana ekomata.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Monganga Moll akanisi ete mbala mosusu, bato mosusu ya maladi bazwaki virisi wana na lopitalo, mpe mibale kati na bango bazalaki basali ya lopitalo.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "Bato oyo bazokanisa baza na H5N1 na Croatie pe na Danemark, bandimisami naino kaka te.",
     "Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed."
    ],
    [
     "Lokola baza na ngonga moko na Hawaii, ntango mosusu bato bakanisaka ete bisanga wana \"eza na se ya boyangeli ya Hawaii\".",
     "With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\"."
    ],
    [
     "Bato ya Shikhs bamonaka bindimeli na bango ete ekabwana na ya lingomba ya Hindu atako bandimaka ete euta na Hindu pe balandaka mimeseno na yango.",
     "Sikhs consider their faith to be a separate religion from Hinduism though they acknowledge its Hindu roots and traditions."
    ],
    [
     "Bilili ya infrarouges ezomonisa bambongwana ya temperature na kati ya butu pe moi, emonisi ete mbala mosusu eza libulu.",
     "Infrared images show that the temperature variations from night and day show that they are likely caves."
    ]
   ],
   "drills": [
    [
     "Translate: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Talo ya bato bakufi eza 15, bato bakanisi ete motango wana ekomata."
     ]
    ],
    [
     "Translate: Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed.",
     [
      "Bato oyo bazokanisa baza na H5N1 na Croatie pe na Danemark, bandimisami naino kaka te."
     ]
    ],
    [
     "Translate: With the same time zone as Hawaii, the islands are sometimes thought of as \"Hawaii down under\".",
     [
      "Lokola baza na ngonga moko na Hawaii, ntango mosusu bato bakanisaka ete bisanga wana \"eza na se ya boyangeli ya Hawaii\"."
     ]
    ],
    [
     "Translate: Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers.",
     [
      "Danielle Lantagne, nganga-mayele ya ONU na makambo ya maladi, alobaki ete mbala mosusu maladi mabe eutaki na basoda oyo batiaka kimia."
     ]
    ],
    [
     "Translate: Anyone who's going to drive at high latitudes or over mountain passes should consider the possibility of snow, ice, or freezing temperatures.",
     [
      "Moto nyonso oyo alingi kokumba na bisika ya likolo to na bangomba asengeli kokanisa akokutana na neige, glace to malili ya makasi mpenza."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Virisi na lopitalo (A virus in the hospital)",
   "lines": [
    [
     "A",
     "Monganga Moll akanisi nini?",
     "What does Dr Moll think?"
    ],
    [
     "B",
     "Monganga Moll akanisi ete mbala mosusu, bato mosusu ya maladi bazwaki virisi wana na lopitalo, mpe mibale kati na bango bazalaki basali ya lopitalo.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "A",
     "Bato nyonso bandimi likanisi yango?",
     "Does everyone accept that idea?"
    ],
    [
     "B",
     "Te. Bato mosusu bakanisi ete virisi eutaki libanda.",
     "No. Some people think that the virus came from outside."
    ],
    [
     "A",
     "Yo, ozali na likanisi nini?",
     "And you, what is your view?"
    ],
    [
     "B",
     "Nakanisi ete esengeli kozela bolukiluki.",
     "I think we must wait for the research."
    ],
    [
     "A",
     "Ezali solo. Makambo endimisami naino te.",
     "That's true. The facts have not been confirmed yet."
    ]
   ],
   "qs": [
    {
     "q": "Where does Dr Moll think the patients caught the virus?",
     "a": [
      "In the hospital",
      "at the hospital",
      "the hospital"
     ]
    },
    {
     "q": "What does B think should be done?",
     "a": [
      "Wait for the research",
      "wait for research"
     ]
    }
   ]
  }
 }
]);
