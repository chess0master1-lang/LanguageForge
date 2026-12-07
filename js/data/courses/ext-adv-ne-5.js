import { advBlock } from './_adv.js';

// Nepali B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NE_5 = advBlock('ne', 50, [
 {
  "level": "A2",
  "title": "घुम्न जाऔं: invitations and arrangements",
  "goal": "Invite someone out, say what you are going somewhere to do, and fix a time and place.",
  "can": [
   "Say why you go or come with verb + -न + जानु / आउनु: म घुम्न गएँ",
   "Suggest an outing: फूल फुलेको हेर्न जाऔं।",
   "Ask to be picked up and say when an event starts"
  ],
  "words": [
   [
    "जन्मदिन",
    "birthday",
    "n",
    "janmadina"
   ],
   [
    "पार्टी",
    "party",
    "n",
    "pārṭī"
   ],
   [
    "कार्यक्रम",
    "programme, event",
    "n",
    "kāryakram"
   ],
   [
    "सुरु",
    "start, beginning (सुरु हुन्छ: it starts)",
    "n",
    "suru"
   ],
   [
    "आफन्तहरू",
    "relatives, family members",
    "n",
    "āphantaharū"
   ],
   [
    "बिदा",
    "day off, holiday",
    "n",
    "bidā"
   ],
   [
    "स्टेशन",
    "station",
    "n",
    "sṭeśan"
   ],
   [
    "रेस्टुरेन्ट",
    "restaurant",
    "n",
    "resṭurenṭa"
   ],
   [
    "किनमेल",
    "shopping",
    "n",
    "kinmel"
   ],
   [
    "तरकारी",
    "vegetables, vegetable curry",
    "n",
    "tarkārī"
   ],
   [
    "माछा",
    "fish",
    "n",
    "māchā"
   ],
   [
    "फूल",
    "flower",
    "n",
    "phūl"
   ],
   [
    "चाँडै",
    "soon",
    "adv",
    "cā̃ḍai"
   ],
   [
    "लिन",
    "to fetch, to pick up (-न form of लिनु)",
    "v",
    "lina"
   ]
  ],
  "grammar": {
   "title": "Going and coming to do something: -न + जानु / आउनु",
   "summary": "Put the purpose first with -न, then जानु or आउनु: म घुम्न गएँ । means “I went sightseeing”.",
   "body": [
    "To say what you go somewhere to do, use the **-न** form of the first verb and then a form of **जानु** (go): म **घुम्न गएँ** । is “I went sightseeing”, and म **माछा मार्न गएँ**। is “I went fishing”. Only the second verb changes for person and time.",
    "The person or thing involved comes before the **-न** verb. In म प्रायः मेरा आफन्तहरूलाई **भेट्न जान्छु**। (“I often visit my relatives”) the relatives take **-लाई**, and the whole purpose stands before जान्छु.",
    "With **आउनु** (come) the movement is towards the meeting point. In के मलाई स्टेशनमा **लिन आउन** सक्छौ? (“Can you pick me up at the station?”) there are two -न forms: लिन gives the purpose, and आउन depends on सक्छौ.",
    "For an invitation, use **जाऔं** (“let’s go”) after the purpose: फूल फुलेको **हेर्न जाऔं**। is “Let’s go and see the flowers in bloom.” In सक्नुहुन्छ भने मंगलबार **आउनुहोस्**। (“Come on Tuesday, if you can”) the polite form आउनुहोस् invites someone you call तपाईं."
   ],
   "ex": [
    [
     "म घुम्न गएँ ।",
     "ma ghumna gaẽ. — I went sightseeing."
    ],
    [
     "म प्रायः मेरा आफन्तहरूलाई भेट्न जान्छु।",
     "ma prāya merā āphantaharūlāī bheṭna jānchu. — I often visit my relatives."
    ],
    [
     "फूल फुलेको हेर्न जाऔं।",
     "phūl phuleko herna jāaũ. — Let’s go and see the flowers in bloom."
    ],
    [
     "के मलाई स्टेशनमा लिन आउन सक्छौ?",
     "ke malāī sṭeśanmā lina āuna sakchau? — Can you pick me up at the station?"
    ],
    [
     "सक्नुहुन्छ भने मंगलबार आउनुहोस्।",
     "saknuhuncha bhane maṅgalbār āunuhos. — Come on Tuesday, if you can."
    ],
    [
     "सांगीतिक कार्यक्रम बेलुका ८ बजे सुरु हुन्छ ।",
     "sāṅgītik kāryakram belukā 8 baje suru huncha. — The concert starts at 8 p.m."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: I went sightseeing. (घुम्नु)",
     [
      "म घुम्न गएँ ।",
      "घुम्न गएँ ।"
     ]
    ],
    [
     "Say in Nepali: I went fishing. (माछा मार्नु)",
     [
      "म माछा मार्न गएँ।",
      "माछा मार्न गएँ।"
     ]
    ],
    [
     "Suggest it in Nepali: Let’s go and see the flowers in bloom. (फूल फुलेको …)",
     [
      "फूल फुलेको हेर्न जाऔं।"
     ]
    ],
    [
     "Ask a friend (तिमी) in Nepali: Can you pick me up at the station? (के मलाई …)",
     [
      "के मलाई स्टेशनमा लिन आउन सक्छौ?",
      "मलाई स्टेशनमा लिन आउन सक्छौ?"
     ]
    ],
    [
     "Complete with the right form of भेट्नु: म प्रायः मेरा आफन्तहरूलाई … जान्छु।",
     [
      "भेट्न",
      "म प्रायः मेरा आफन्तहरूलाई भेट्न जान्छु।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A day off",
   "lines": [
    [
     "A",
     "म भोलि बिदामा छु।",
     "ma bholi bidāmā chu. — I’m off tomorrow."
    ],
    [
     "B",
     "फूल फुलेको हेर्न जाऔं।",
     "phūl phuleko herna jāaũ. — Let’s go and see the flowers in bloom."
    ],
    [
     "A",
     "हुन्छ। कति बजे जाने?",
     "huncha. kati baje jāne? — All right. What time shall we go?"
    ],
    [
     "B",
     "बिहान नौ बजे।",
     "bihān nau baje. — At nine in the morning."
    ],
    [
     "A",
     "के मलाई स्टेशनमा लिन आउन सक्छौ?",
     "ke malāī sṭeśanmā lina āuna sakchau? — Can you pick me up at the station?"
    ],
    [
     "B",
     "सक्छु। म नौ बजे त्यहाँ हुनेछु।",
     "sakchu. ma nau baje tyahā̃ hunechu. — I can. I’ll be there at nine."
    ],
    [
     "A",
     "धन्यवाद। फेरी भेटौला!",
     "dhanyavād. pherī bheṭaulā! — Thank you. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "What does B suggest doing?",
     "a": [
      "seeing the flowers in bloom",
      "going to see the flowers",
      "see the flowers"
     ]
    },
    {
     "q": "Where will B pick A up?",
     "a": [
      "at the station",
      "the station"
     ]
    }
   ]
  },
  "text": {
   "title": "मेरो जन्मदिन",
   "kind": "Story",
   "paras": [
    [
     "भोलि मेरो जन्मदिन हो। म भोलि बिदामा छु। मेरा आफन्तहरू मलाई भेट्न आउँदै छन्।",
     "bholi mero janmadin ho. ma bholi bidāmā chu. merā āphantaharū malāī bheṭna āũdai chan. — Tomorrow is my birthday. I’m off tomorrow. My relatives are coming to see me."
    ],
    [
     "बिहान म किनमेल गर्न जान्छु। म तरकारी र माछा किन्छु। त्यसपछि म बुबालाई लिन स्टेशन जान्छु।",
     "bihān ma kinmel garna jānchu. ma tarkārī ra māchā kinchu. tyaspachi ma bubālāī lina sṭeśan jānchu. — In the morning I’ll go shopping. I’ll buy vegetables and fish. After that I’ll go to the station to pick up my father."
    ],
    [
     "बेलुका हामी खाना खान रेस्टुरेन्ट जान्छौं। त्यसपछि हामी एउटा सांगीतिक कार्यक्रम हेर्न जान्छौं। कार्यक्रम बेलुका ८ बजे सुरु हुन्छ।",
     "belukā hāmī khānā khāna resṭurenṭ jānchaũ. tyaspachi hāmī euṭā sāṅgītik kāryakram herna jānchaũ. kāryakram belukā 8 baje suru huncha. — In the evening we’ll go to a restaurant to eat. After that we’ll go to see a concert. It starts at 8 p.m."
    ]
   ],
   "qs": [
    {
     "q": "Who is coming to see the writer?",
     "a": [
      "relatives",
      "the relatives",
      "family",
      "the writer’s relatives"
     ]
    },
    {
     "q": "Why does the writer go to the station?",
     "a": [
      "to pick up father",
      "to fetch father",
      "to pick up his father",
      "to pick up her father"
     ]
    },
    {
     "q": "When does the concert start?",
     "a": [
      "8 p.m.",
      "at 8",
      "8",
      "eight in the evening"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message inviting someone you call तपाईं to your birthday party. Say what they are invited to come and do, when it starts, and offer to pick them up.",
   "sub": "Uses -न + आउनु for the purpose, gives a day and a time, and keeps the polite तपाईं forms.",
   "use": [
    "जन्मदिन",
    "पार्टी",
    "लिन"
   ],
   "model": [
    "मेरो जन्मदिन चाँडै आउँदैछ। शनिबार मेरो घरमा पार्टी हुनेछ। कृपया खाना खान मेरो घरमा आउनुहोस्। पार्टी बेलुका ६ बजे सुरु हुन्छ। म तपाईंलाई लिन स्टेशन आउन सक्छु। फेरी भेटौला!",
    "States the occasion, invites with खान … आउनुहोस्, gives the time and offers to fetch the guest with लिन … आउन सक्छु."
   ]
  }
 },
 {
  "level": "B2",
  "title": "मात्र, नै and -ने … हो: putting the focus where you want it",
  "goal": "Single out exactly the person, thing or time you mean, and correct a wrong assumption.",
  "can": [
   "Place मात्र (“only”) and नै (“exactly, the very”) right after the part you single out",
   "Say “the one who …” with -ने … हो / हुनुहुन्छ: मलाई सहयोग गर्ने उहाँ नै हुनुहुन्छ।",
   "Contrast with होइन: मेरो नाम जोन होइन, टम हो।"
  ],
  "words": [
   [
    "मात्र",
    "only, just",
    "particle",
    "mātra"
   ],
   [
    "नै",
    "exactly, the very (emphasis)",
    "particle",
    "nai"
   ],
   [
    "पहिले नै",
    "already",
    "phrase",
    "pahile nai"
   ],
   [
    "आफैं",
    "oneself, by oneself",
    "adv",
    "āphaĩ"
   ],
   [
    "व्यक्ति",
    "person",
    "n",
    "vyakti"
   ],
   [
    "सहयोग",
    "help, support",
    "n",
    "sahayog"
   ],
   [
    "समाधान",
    "solution (समाधान गर्नु: to solve)",
    "n",
    "samādhān"
   ],
   [
    "आवेदन",
    "application",
    "n",
    "āvedan"
   ],
   [
    "स्वयंसेवक",
    "volunteer",
    "n",
    "svayamsevak"
   ],
   [
    "स्वस्थ",
    "healthy",
    "adj",
    "svastha"
   ],
   [
    "ताजा",
    "fresh",
    "adj",
    "tājā"
   ],
   [
    "स्वास्थ्य",
    "health",
    "n",
    "svāsthya"
   ],
   [
    "पर्याप्त",
    "enough, sufficient",
    "adj",
    "paryāpta"
   ],
   [
    "अन्त्यमा",
    "in the end",
    "adv",
    "antyamā"
   ]
  ],
  "grammar": {
   "title": "Focus: मात्र, नै and the -ने … हो sentence",
   "summary": "मात्र stands right after what it limits: टमलाई मात्र जवाफ थाहा छ। means “Only Tom knows the answer.”",
   "body": [
    "**मात्र** (“only”) follows the part it limits, after the case ending. Compare टमलाई **मात्र** जवाफ थाहा छ। (“Only Tom knows the answer”) with मलाई उहाँको नाम **मात्र** थाहा छ। (“I know only his name”): the position of मात्र tells the listener what is being singled out.",
    "**नै** picks out one thing as exactly the one meant. In मेरो जन्मदिन पनि आज **नै** हो। (“My birthday is today too”) it marks आज, and in यो मैले चाहेको **नै** हो। (“This is exactly what I wanted”) it marks the whole phrase मैले चाहेको. With पहिले it makes the fixed phrase **पहिले नै**, “already”: ढोका **पहिले नै** खोलिएको छ। (“The door is already unlocked”).",
    "English says “It’s he who helped me”. Nepali can put the action first as a **-ने** phrase and the person last, before हो or its respectful form हुनुहुन्छ: मलाई सहयोग **गर्ने** उहाँ **नै हुनुहुन्छ**। The same order is used in चिया **पिउने** मेरो बुवा हुनुहुन्छ। (“My father is the one drinking tea”).",
    "With a noun after -ने you define a person or a thing: तपाईलाई मद्दत गर्न **सक्ने व्यक्ति** टम हो। (“The person who can help you is Tom”). To correct someone, deny one option with **होइन** and give the other with **हो**: मेरो नाम जोन **होइन**, टम **हो**। (“My name is not John but Tom”)."
   ],
   "ex": [
    [
     "टमलाई मात्र जवाफ थाहा छ।",
     "ṭamlāī mātra javāph thāhā cha. — Only Tom knows the answer."
    ],
    [
     "मलाई उहाँको नाम मात्र थाहा छ।",
     "malāī uhā̃ko nām mātra thāhā cha. — I know only his name."
    ],
    [
     "मलाई सहयोग गर्ने उहाँ नै हुनुहुन्छ।",
     "malāī sahayog garne uhā̃ nai hunuhuncha. — It’s he who helped me."
    ],
    [
     "तपाईलाई मद्दत गर्न सक्ने व्यक्ति टम हो।",
     "tapāīlāī maddat garna sakne vyakti ṭam ho. — The person who can help you is Tom."
    ],
    [
     "यो मैले चाहेको नै हो।",
     "yo maile cāheko nai ho. — This is exactly what I wanted."
    ],
    [
     "मेरो नाम जोन होइन, टम हो।",
     "mero nām jon hoina, ṭam ho. — My name is Tom, not John."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Only Tom knows the answer. (टमलाई …)",
     [
      "टमलाई मात्र जवाफ थाहा छ।",
      "टमलाई मात्रै जवाफ थाहा छ।"
     ]
    ],
    [
     "Say in Nepali, with उहाँ: I know only his name. (मलाई …)",
     [
      "मलाई उहाँको नाम मात्र थाहा छ।",
      "मलाई उहाँको नाम मात्रै थाहा छ।"
     ]
    ],
    [
     "Say in Nepali: This is exactly what I wanted. (यो मैले …)",
     [
      "यो मैले चाहेको नै हो।"
     ]
    ],
    [
     "Say in Nepali: The person who can help you is Tom. (तपाईलाई मद्दत …)",
     [
      "तपाईलाई मद्दत गर्न सक्ने व्यक्ति टम हो।"
     ]
    ],
    [
     "Correct someone in Nepali: My name is not John but Tom. (मेरो नाम …)",
     [
      "मेरो नाम जोन होइन, टम हो।"
     ]
    ],
    [
     "Say in Nepali: We should eat only healthy food. (हामीले …)",
     [
      "हामीले स्वस्थ खाना मात्र खानुपर्छ।",
      "हामीले स्वस्थ खाना मात्रै खानुपर्छ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who can solve it?",
   "lines": [
    [
     "A",
     "तपाईंको आवेदन कहाँ छ?",
     "tapāī̃ko āvedan kahā̃ cha? — Where is your application?"
    ],
    [
     "B",
     "मैले आफैंले आवेदन बुझाएँ।",
     "maile āphaĩle āvedan bujhāẽ. — I submitted the application myself."
    ],
    [
     "A",
     "तपाईलाई मद्दत गर्न सक्ने व्यक्ति टम हो।",
     "tapāīlāī maddat garna sakne vyakti ṭam ho. — The person who can help you is Tom."
    ],
    [
     "B",
     "के टमलाई मात्र जवाफ थाहा छ?",
     "ke ṭamlāī mātra javāph thāhā cha? — Does only Tom know the answer?"
    ],
    [
     "A",
     "होइन, मलाई पनि थाहा छ। तर यो समस्या समाधान गर्ने व्यक्ति टम नै हो।",
     "hoina, malāī pani thāhā cha. tara yo samasyā samādhān garne vyakti ṭam nai ho. — No, I know it too. But the one who solves this problem is Tom."
    ],
    [
     "B",
     "हामीलाई स्वयंसेवक पनि चाहिन्छ।",
     "hāmīlāī svayamsevak pani cāhincha. — We need a volunteer too."
    ],
    [
     "A",
     "मैले पहिले नै स्वयंसेवक फेला पारेको छु।",
     "maile pahile nai svayamsevak phelā pāreko chu. — I’ve already found a volunteer."
    ],
    [
     "B",
     "धन्यवाद। यो मैले चाहेको नै हो।",
     "dhanyavād. yo maile cāheko nai ho. — Thank you. This is exactly what I wanted."
    ]
   ],
   "qs": [
    {
     "q": "Who submitted the application?",
     "a": [
      "B",
      "B did",
      "B himself",
      "B herself"
     ]
    },
    {
     "q": "Does only Tom know the answer?",
     "a": [
      "no",
      "no, A knows it too"
     ]
    },
    {
     "q": "What has A already found?",
     "a": [
      "a volunteer",
      "volunteer"
     ]
    }
   ]
  },
  "text": {
   "title": "स्वस्थ खाना",
   "kind": "Opinion",
   "paras": [
    [
     "हामीले स्वस्थ खाना मात्र खानुपर्छ। तर स्वस्थ खाना मात्र पर्याप्त छैन। व्यायाम पनि स्वास्थ्यको लागि आवश्यक छ।",
     "hāmīle svastha khānā mātra khānuparcha. tara svastha khānā mātra paryāpta chaina. vyāyām pani svāsthyako lāgi āvaśyak cha. — We should eat only healthy food. But healthy food alone is not enough. Exercise is also essential for health."
    ],
    [
     "म ताजा तरकारी मात्र खान्छु। मेरो बुबा माछा पनि खानुहुन्छ। हाम्रो घरमा सबैभन्दा धेरै चिया पिउने मेरो बुबा नै हुनुहुन्छ।",
     "ma tājā tarkārī mātra khānchu. mero bubā māchā pani khānuhuncha. hāmro gharmā sabaibhandā dherai ciyā piune mero bubā nai hunuhuncha. — I eat only fresh vegetables. My father eats fish too. The one who drinks the most tea in our house is my father."
    ],
    [
     "मलाई खाना पकाउन सिकाउने मेरी आमा नै हुनुहुन्छ। तर उहाँले मलाई सबै कुरा सिकाउन सक्नुहुन्न। अन्त्यमा सबैले आफैं सिक्नुपर्छ।",
     "malāī khānā pakāuna sikāune merī āmā nai hunuhuncha. tara uhā̃le malāī sabai kurā sikāuna saknuhunna. antyamā sabaile āphaĩ siknuparcha. — The one who teaches me to cook is my mother. But she can’t teach me everything. In the end everyone must learn on their own."
    ]
   ],
   "qs": [
    {
     "q": "What else is essential for health, according to the writer?",
     "a": [
      "exercise"
     ]
    },
    {
     "q": "Who drinks the most tea in the house?",
     "a": [
      "the father",
      "father",
      "the writer’s father",
      "my father"
     ]
    },
    {
     "q": "What does the writer conclude?",
     "a": [
      "everyone must learn on their own",
      "everyone must learn by themselves",
      "you must learn by yourself"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "के गर्ने भन्ने: reporting what you think, know and wonder",
  "goal": "Report thoughts, doubts, wishes and open questions inside one sentence.",
  "can": [
   "Put a question inside a sentence with भनेर or भन्ने: मलाई बक्समा के छ भनेर थाहा छ।",
   "Give an impression with … भन्ने लाग्छ and a doubt with … भन्ने कुरामा म विश्वस्त छैन",
   "Say “whether or not” with -ने कि न-…-ने and a wish for others with … भन्ने चाहन्छु"
  ],
  "words": [
   [
    "भन्ने",
    "that (links a thought or question to the main clause)",
    "particle",
    "bhanne"
   ],
   [
    "थाहा",
    "knowledge (मलाई थाहा छ: I know)",
    "n",
    "thāhā"
   ],
   [
    "वास्तवमा",
    "actually, in reality",
    "adv",
    "vāstavmā"
   ],
   [
    "विश्वस्त",
    "convinced",
    "adj",
    "viśvasta"
   ],
   [
    "सुरक्षित",
    "safe",
    "adj",
    "surakṣit"
   ],
   [
    "शंका",
    "doubt",
    "n",
    "śaṅkā"
   ],
   [
    "जानाजानी",
    "on purpose",
    "adv",
    "jānājānī"
   ],
   [
    "पौडी",
    "swimming (पौडी खेल्नु: to swim)",
    "n",
    "pauḍī"
   ],
   [
    "भिडियो",
    "video",
    "n",
    "bhiḍiyo"
   ],
   [
    "भूतहरू",
    "ghosts",
    "n",
    "bhūtharū"
   ],
   [
    "परिवार",
    "family",
    "n",
    "pariwār"
   ],
   [
    "ठाउँ",
    "place",
    "n",
    "ṭhāũ"
   ],
   [
    "त्यसो भए",
    "in that case, then",
    "phrase",
    "tyaso bhae"
   ]
  ],
  "grammar": {
   "title": "Thoughts and open questions inside a sentence: … भनेर, … भन्ने",
   "summary": "The thought comes first, then भनेर or भन्ने, then the verb of knowing: मलाई बक्समा के छ भनेर थाहा छ। means “I know what’s in the box.”",
   "body": [
    "An open question can be part of a longer sentence. Keep it as a question with its own verb, close it with **भनेर**, and add the main verb: मलाई बक्समा **के छ भनेर** थाहा छ। is “I know what’s in the box.” The word के stays in its usual place.",
    "When you ask what to do, the inner verb ends in **-ने**: मैले के **गर्ने भन्ने** निर्णय गरेको छैन। (“I haven’t decided what to do”). Both भन्ने and भनेर occur here: कहाँ **जाने भनेर** मैले अझै निर्णय गरेको छैन। (“I still haven’t decided where to go”). For “whether or not”, repeat the verb with न-: पार्टीमा **जाने कि नजाने भन्ने** मैले अहिलेसम्म निर्णय गरेको छैन।",
    "For an impression, use **… भन्ने लाग्छ** with -लाई on the person who has it: के तपाईलाई यो पानी पिउन सुरक्षित छ **भन्ने लाग्छ**? (“Do you think it’s safe to drink this water?”).",
    "To treat the thought as a thing, add **कुरा** and a case ending: भूतहरू वास्तवमा छन् **भन्ने कुरामा** म विश्वस्त छैन। (“I’m not convinced ghosts actually exist”). In टमले त्यो जानाजानी गरेको हो **भन्नेमा** मलाई धेरै गम्भीर शंका छ। (“I doubt very seriously that Tom did that on purpose”) the ending -मा goes straight onto भन्ने.",
    "For a wish about something or someone else, the inner verb takes a wishing form, as in म यो सफल **होस् भन्ने चाहन्छु**। (“I want it to be a success”) and म तपाईले यो भिडियो **हेर्नुहोस् भन्ने चाहन्छु**। (“I want you to watch this video”)."
   ],
   "ex": [
    [
     "मलाई बक्समा के छ भनेर थाहा छ।",
     "malāī baksamā ke cha bhanera thāhā cha. — I know what’s in the box."
    ],
    [
     "मैले के गर्ने भन्ने निर्णय गरेको छैन।",
     "maile ke garne bhanne nirṇaya gareko chaina. — I haven’t decided what to do."
    ],
    [
     "पार्टीमा जाने कि नजाने भन्ने मैले अहिलेसम्म निर्णय गरेको छैन।",
     "pārṭīmā jāne ki najāne bhanne maile ahilesamma nirṇaya gareko chaina. — I haven’t decided yet whether I will attend the party."
    ],
    [
     "के तपाईलाई यो पानी पिउन सुरक्षित छ भन्ने लाग्छ?",
     "ke tapāīlāī yo pānī piuna surakṣit cha bhanne lāgcha? — Do you think it’s safe to drink this water?"
    ],
    [
     "भूतहरू वास्तवमा छन् भन्ने कुरामा म विश्वस्त छैन।",
     "bhūtharū vāstavmā chan bhanne kurāmā ma viśvasta chaina. — I’m not convinced ghosts actually exist."
    ],
    [
     "म यो सफल होस् भन्ने चाहन्छु।",
     "ma yo saphal hos bhanne cāhanchu. — I want it to be a success."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: I know what’s in the box. (मलाई बक्समा …)",
     [
      "मलाई बक्समा के छ भनेर थाहा छ।",
      "मलाई बक्समा के छ भन्ने थाहा छ।"
     ]
    ],
    [
     "Say in Nepali: I haven’t decided what to do. (मैले के …)",
     [
      "मैले के गर्ने भन्ने निर्णय गरेको छैन।",
      "मैले के गर्ने भनेर निर्णय गरेको छैन।"
     ]
    ],
    [
     "Say in Nepali: I still haven’t decided where to go. (कहाँ …)",
     [
      "कहाँ जाने भनेर मैले अझै निर्णय गरेको छैन।",
      "कहाँ जाने भन्ने मैले अझै निर्णय गरेको छैन।"
     ]
    ],
    [
     "Say in Nepali: I want it to be a success. (म यो …)",
     [
      "म यो सफल होस् भन्ने चाहन्छु।"
     ]
    ],
    [
     "Complete with “whether to go or not”: पार्टीमा … भन्ने मैले अहिलेसम्म निर्णय गरेको छैन।",
     [
      "जाने कि नजाने",
      "पार्टीमा जाने कि नजाने भन्ने मैले अहिलेसम्म निर्णय गरेको छैन।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where to go?",
   "lines": [
    [
     "A",
     "कहाँ जाने भनेर मैले अझै निर्णय गरेको छैन।",
     "kahā̃ jāne bhanera maile ajhai nirṇaya gareko chaina. — I still haven’t decided where to go."
    ],
    [
     "B",
     "टमसँग पौडी खेल्न जाऔं।",
     "ṭamsãga pauḍī khelna jāaũ. — Let’s go swimming with Tom."
    ],
    [
     "A",
     "टम पौडी खेल्न जान्दैनन्।",
     "ṭam pauḍī khelna jāndainan. — Tom doesn’t know how to swim."
    ],
    [
     "B",
     "टम पौडी खेल्न जान्दैनन् भन्ने मलाई थाहा थिएन।",
     "ṭam pauḍī khelna jāndainan bhanne malāī thāhā thiena. — I didn’t realize Tom didn’t know how to swim."
    ],
    [
     "A",
     "के तपाईलाई त्यो ठाउँ सुरक्षित छ भन्ने लाग्छ?",
     "ke tapāīlāī tyo ṭhāũ surakṣit cha bhanne lāgcha? — Do you think that place is safe?"
    ],
    [
     "B",
     "मलाई सुरक्षित छ भन्ने लाग्छ। तर टमलाई के मन पर्छ भनेर मलाई थाहा छैन।",
     "malāī surakṣit cha bhanne lāgcha. tara ṭamlāī ke man parcha bhanera malāī thāhā chaina. — I think it’s safe. But I don’t know what Tom likes."
    ],
    [
     "A",
     "त्यसो भए हामीले टमलाई सोध्नु पर्छ।",
     "tyaso bhae hāmīle ṭamlāī sodhnu parcha. — Then we should ask Tom."
    ]
   ],
   "qs": [
    {
     "q": "What did B not know about Tom?",
     "a": [
      "he can’t swim",
      "that he can’t swim",
      "Tom can’t swim",
      "Tom doesn’t know how to swim"
     ]
    },
    {
     "q": "What do they decide to do in the end?",
     "a": [
      "ask Tom",
      "to ask Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You have been offered a job in another town. Write to a friend (100–130 words) about what you have not decided yet, what you think, what you doubt and what you hope.",
   "sub": "Contains an open question with भन्ने or भनेर, an impression with भन्ने लाग्छ, a doubt, and a wish with भन्ने चाहन्छु.",
   "use": [
    "भन्ने",
    "विश्वस्त",
    "परिवार"
   ],
   "model": [
    "प्रिय सरिता, मैले अर्को सहरमा एउटा काम पाएको छु, तर मैले के गर्ने भन्ने निर्णय गरेको छैन। मलाई नयाँ काम राम्रो छ भन्ने लाग्छ, किनभने तलब बढी छ र म धेरै नयाँ कुरा सिक्न सक्छु। तर म त्यहाँ खुसी हुन्छु भन्ने कुरामा म विश्वस्त छैन। त्यो सहरमा म कसैलाई चिन्दिनँ, र घरको भाडा कति हुन्छ भन्ने पनि मलाई थाहा छैन। मेरो परिवार के चाहन्छ भन्ने कुरा पनि महत्त्वपूर्ण छ। मेरो बुबा जानुपर्छ भन्नुहुन्छ, तर आमा केही भन्नुहुन्न। मलाई आमा दुखी हुनुहुन्छ भन्ने लाग्छ। जाने कि नजाने भनेर म शनिबार मेरो परिवारसँग कुरा गर्नेछु, किनभने मैले सोमबारसम्म जवाफ दिनुपर्छ। म गएँ भने सबै कुरा सफल होस् भन्ने चाहन्छु। तिमीलाई के लाग्छ? मलाई चाँडै लेख।",
    "Moves from the open question to an impression, a doubt and a wish, each closed with भन्ने or भनेर."
   ]
  }
 },
 {
  "level": "C1",
  "title": "भनेको … हो, -लाई … भनिन्छ: defining and classifying",
  "goal": "Define a term, name a category and describe what something is made of in an academic style.",
  "can": [
   "Define with X भनेको Y हो: मैले सबैभन्दा धेरै पिउने पेय भनेको कफी हो।",
   "Give a technical name with -लाई … भनिन्छ and, inside a noun phrase, … भनिने",
   "Classify with -को रूपमा and say what something is made of with बनेको"
  ],
  "words": [
   [
    "पदार्थ",
    "matter, substance",
    "n",
    "padārtha"
   ],
   [
    "परमाणु",
    "atom",
    "n",
    "paramāṇu"
   ],
   [
    "ब्रह्माण्ड",
    "universe",
    "n",
    "brahmāṇḍa"
   ],
   [
    "आधारभूत",
    "basic, fundamental",
    "adj",
    "ādhārbhūt"
   ],
   [
    "एकाइ",
    "unit",
    "n",
    "ekāi"
   ],
   [
    "सतह",
    "surface",
    "n",
    "satah"
   ],
   [
    "बाहिरी",
    "outer",
    "adj",
    "bāhirī"
   ],
   [
    "चट्टानहरू",
    "rocks",
    "n",
    "caṭṭānharū"
   ],
   [
    "धमनी",
    "artery",
    "n",
    "dhamnī"
   ],
   [
    "नसा",
    "vein",
    "n",
    "nasā"
   ],
   [
    "केशिका",
    "capillary",
    "n",
    "keśikā"
   ],
   [
    "चन्द्रमा",
    "the Moon",
    "n",
    "candramā"
   ],
   [
    "पेय",
    "drink, beverage",
    "n",
    "peya"
   ],
   [
    "रूपमा",
    "as, in the form of (after -को)",
    "adv",
    "rūpmā"
   ],
   [
    "निर्माण",
    "construction (निर्माण गर्नु: to build)",
    "n",
    "nirmāṇ"
   ]
  ],
  "grammar": {
   "title": "Definitions: भनेको … हो, -लाई … भनिन्छ, -को रूपमा",
   "summary": "X भनेको Y हो defines X: मैले सबैभन्दा धेरै पिउने पेय भनेको कफी हो। means “The drink I drink the most is coffee.”",
   "body": [
    "**X भनेको Y हो** introduces a term or topic and then says what it is. It works in conversation, as in मैले सबैभन्दा धेरै पिउने पेय **भनेको** कफी **हो**। (“The drink I drink the most is coffee”), and in textbook definitions, as in जनसङ्ख्या **भनेको** … जीवहरूको संग्रह **हो**। (“A population is the collection of organisms …”).",
    "To give the name of something you have just described, mark it with **-लाई** and end with **भनिन्छ**: चन्द्रमाको बाहिरी **सतहलाई** क्रस्ट **भनिन्छ**। (“The outer layer of the Moon is called the crust”). The description comes first and the new term directly before भनिन्छ.",
    "The form **भनिने** puts the name inside a noun phrase: सबै कुरा परमाणु **भनिने** साना कणहरूद्वारा बनेको हुन्छ। speaks of “tiny particles called atoms”. One sentence can then both name a thing and say something about it.",
    "**-को रूपमा** means “as”, for a role or category. परमाणुलाई … एउटा आधारभूत **ब्लकको रूपमा** लिन सकिन्छ। is “The atom can be considered to be one of the fundamental building blocks”, and … येशुको **जन्मदिनको रूपमा** मनाइन्छ। is “… is celebrated as the birthday of Jesus”.",
    "For composition, use **बनेको** with **-ले**, **-बाट** or **-द्वारा** on the material: चन्द्रमाको सतह चट्टानहरू र **धूलोले बनेको** छ। (“The surface of the Moon is made of rocks and dust”), and ब्रह्माण्डमा सबै सामग्री **पदार्थबाट बनेको** हुन्छ। (“Everything in the Universe is made of matter”)."
   ],
   "ex": [
    [
     "मैले सबैभन्दा धेरै पिउने पेय भनेको कफी हो।",
     "maile sabaibhandā dherai piune peya bhaneko kaphī ho. — The drink I drink the most is coffee."
    ],
    [
     "जनसङ्ख्या भनेको कुनै निर्दिष्ट भौगोलिक क्षेत्र भित्रका विशिष्ट प्रजातिहरूका जीवहरूको संग्रह हो।",
     "jansaṅkhyā bhaneko kunai nirdiṣṭa bhaugolik kṣetra bhitrakā viśiṣṭa prajātiharūkā jīvharūko saṅgrah ho. — A population is the collection of organisms of a particular species within a given geographic area."
    ],
    [
     "चन्द्रमाको सतह चट्टानहरू र धूलोले बनेको छ। चन्द्रमाको बाहिरी सतहलाई क्रस्ट भनिन्छ।",
     "candramāko satah caṭṭānharū ra dhūlole baneko cha. candramāko bāhirī satahlāī krasṭ bhanincha. — The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "परमाणुलाई सबै पदार्थ निर्माण गर्ने एउटा आधारभूत ब्लकको रूपमा लिन सकिन्छ।",
     "paramāṇulāī sabai padārtha nirmāṇ garne euṭā ādhārbhūt blakko rūpmā lina sakincha. — The atom can be considered to be one of the fundamental building blocks of all matter."
    ],
    [
     "क्रिसमस इसाई धर्मको सबैभन्दा महत्त्वपूर्ण बिदाहरूमध्ये एक हो र येशुको जन्मदिनको रूपमा मनाइन्छ।",
     "krismas isāī dharmako sabaibhandā mahattvapūrṇa bidāharūmadhye ek ho ra yeśuko janmadinko rūpmā manāincha. — Christmas is one of the most important holidays of Christianity, and is celebrated as the birthday of Jesus."
    ],
    [
     "सबै जीवित वस्तुहरूको आधारभूत एकाइ सेल हो र सबै जीवहरू एक वा बढी सेलहरू मिलेर बनेका हुन्छन्।",
     "sabai jīvit vastuharūko ādhārbhūt ekāi sel ho ra sabai jīvharū ek vā baḍhī selharū milera banekā hunchan. — The cell is the basic unit of all living things, and all organisms are composed of one or more cells."
    ]
   ],
   "drills": [
    [
     "Say in Nepali with भनेको: The drink I drink the most is coffee. (मैले सबैभन्दा …)",
     [
      "मैले सबैभन्दा धेरै पिउने पेय भनेको कफी हो।"
     ]
    ],
    [
     "Say in Nepali: The outer layer of the Moon is called the crust. (चन्द्रमाको बाहिरी …)",
     [
      "चन्द्रमाको बाहिरी सतहलाई क्रस्ट भनिन्छ।"
     ]
    ],
    [
     "Say in Nepali with -ले: The surface of the Moon is made of rocks and dust. (चन्द्रमाको सतह …)",
     [
      "चन्द्रमाको सतह चट्टानहरू र धूलोले बनेको छ।"
     ]
    ],
    [
     "Complete with “called”: सबै कुरा परमाणु … साना कणहरूद्वारा बनेको हुन्छ।",
     [
      "भनिने",
      "सबै कुरा परमाणु भनिने साना कणहरूद्वारा बनेको हुन्छ।"
     ]
    ],
    [
     "Ask in Nepali with भनेको: What is an atom? (परमाणु …)",
     [
      "परमाणु भनेको के हो?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the science class",
   "lines": [
    [
     "A",
     "परमाणु भनेको के हो?",
     "paramāṇu bhaneko ke ho? — What is an atom?"
    ],
    [
     "B",
     "परमाणुलाई सबै पदार्थ निर्माण गर्ने एउटा आधारभूत ब्लकको रूपमा लिन सकिन्छ।",
     "paramāṇulāī sabai padārtha nirmāṇ garne euṭā ādhārbhūt blakko rūpmā lina sakincha. — The atom can be considered to be one of the fundamental building blocks of all matter."
    ],
    [
     "A",
     "के चन्द्रमा पनि पदार्थबाट बनेको हो?",
     "ke candramā pani padārthabāṭa baneko ho? — Is the Moon made of matter too?"
    ],
    [
     "B",
     "हो। ब्रह्माण्डमा सबै सामग्री पदार्थबाट बनेको हुन्छ।",
     "ho. brahmāṇḍamā sabai sāmagrī padārthabāṭa baneko huncha. — Yes. Everything in the Universe is made of matter."
    ],
    [
     "A",
     "चन्द्रमाको बाहिरी सतहलाई के भनिन्छ?",
     "candramāko bāhirī satahlāī ke bhanincha? — What is the outer layer of the Moon called?"
    ],
    [
     "B",
     "चन्द्रमाको बाहिरी सतहलाई क्रस्ट भनिन्छ।",
     "candramāko bāhirī satahlāī krasṭ bhanincha. — The outer layer of the Moon is called the crust."
    ]
   ],
   "qs": [
    {
     "q": "What can the atom be considered to be?",
     "a": [
      "a basic building block of matter",
      "a building block of all matter",
      "a fundamental building block",
      "a building block"
     ]
    },
    {
     "q": "What is the Moon’s outer layer called?",
     "a": [
      "the crust",
      "crust"
     ]
    }
   ]
  },
  "text": {
   "title": "परमाणु, चन्द्रमा र रगत: giving things their names",
   "kind": "Article",
   "paras": [
    [
     "ब्रह्माण्डमा सबै सामग्री पदार्थबाट बनेको हुन्छ। सबै कुरा परमाणु भनिने साना कणहरूद्वारा बनेको हुन्छ।",
     "brahmāṇḍamā sabai sāmagrī padārthabāṭa baneko huncha. sabai kurā paramāṇu bhanine sānā kaṇharūdvārā baneko huncha. — Everything in the Universe is made of matter. All matter is made of tiny particles called atoms."
    ],
    [
     "चन्द्रमाको सतह चट्टानहरू र धूलोले बनेको छ। चन्द्रमाको बाहिरी सतहलाई क्रस्ट भनिन्छ।",
     "candramāko satah caṭṭānharū ra dhūlole baneko cha. candramāko bāhirī satahlāī krasṭ bhanincha. — The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "रगत मुटुबाट धमनी भनिने नलीहरूमा जान्छ र नसा भनिने नलीहरूमा मुटुमा फर्कन्छ। सबैभन्दा साना नलीलाई केशिका भनिन्छ।",
     "ragat muṭubāṭa dhamnī bhanine nalīharūmā jāncha ra nasā bhanine nalīharūmā muṭumā pharkancha. sabaibhandā sānā nalīlāī keśikā bhanincha. — Blood goes away from the heart in tubes called arteries and comes back to the heart in tubes called veins. The smallest tubes are called capillaries."
    ]
   ],
   "qs": [
    {
     "q": "What are the tiny particles that make up matter called?",
     "a": [
      "atoms"
     ]
    },
    {
     "q": "In which tubes does blood return to the heart?",
     "a": [
      "veins",
      "in veins",
      "the veins"
     ]
    },
    {
     "q": "What are the smallest tubes called?",
     "a": [
      "capillaries"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "जति … त्यति, जबसम्म, जबकि: degree, duration and contrast in long sentences",
  "goal": "Build long sentences that relate two amounts, set a lasting condition, or hold whatever the case may be.",
  "can": [
   "Relate amounts with जति … त्यति and say “however …” with जति … भए पनि",
   "Set a condition that must last with जबसम्म and contrast two facts with जबकि",
   "Say “whatever” with जस्तोसुकै … पनि and “whether … or …” with चाहे … जे भएपनि"
  ],
  "words": [
   [
    "जति",
    "as much as, however much",
    "conj",
    "jati"
   ],
   [
    "त्यति",
    "that much",
    "adv",
    "tyati"
   ],
   [
    "जति सक्दो",
    "as … as possible",
    "phrase",
    "jati sakdo"
   ],
   [
    "जबसम्म",
    "as long as",
    "conj",
    "jabsamma"
   ],
   [
    "जबकि",
    "while, whereas",
    "conj",
    "jabki"
   ],
   [
    "चाहे",
    "whether",
    "conj",
    "cāhe"
   ],
   [
    "जस्तोसुकै",
    "whatever kind of, no matter what",
    "adj",
    "jastosukai"
   ],
   [
    "उमेर",
    "age",
    "n",
    "umer"
   ],
   [
    "पढाइ",
    "studies, studying",
    "n",
    "paḍhāi"
   ],
   [
    "उस्तै",
    "the same, similar",
    "adj",
    "ustai"
   ],
   [
    "संरचना",
    "structure",
    "n",
    "samracanā"
   ],
   [
    "ठोस",
    "solid",
    "adj",
    "ṭhos"
   ],
   [
    "तरल",
    "liquid",
    "adj",
    "taral"
   ],
   [
    "ग्याँस",
    "gas",
    "n",
    "gyā̃s"
   ],
   [
    "सकारात्मक",
    "positive",
    "adj",
    "sakārātmak"
   ],
   [
    "नकारात्मक",
    "negative",
    "adj",
    "nakārātmak"
   ]
  ],
  "grammar": {
   "title": "Paired and open-ended clauses: जति … त्यति, जबसम्म, जबकि, चाहे",
   "summary": "जति … भए पनि means “however …”: तपाईं जति उमेरको भए पनि सिक्न सक्नुहुन्छ। is “No matter how old you get, you can still learn.”",
   "body": [
    "**जति** (“as much as”) opens a clause of amount, and **त्यति** (“that much”) answers it in the main clause: पढाइमा **जति** समय दिनुपर्थ्यो, **त्यति** खर्च गर्न सकिनँ । is literally “as much time as should have been given to studies, that much I could not spend”. Here the जति clause comes first.",
    "With **भए पनि** the same word means “however”: तपाईं **जति** उमेरको **भए पनि** सिक्न सक्नुहुन्छ। (“No matter how old you get, you can still learn”). For “whatever kind”, use **जस्तोसुकै** with a verb in -ए and **पनि**: टमले **जस्तोसुकै** लगाए **पनि** राम्रो देखिन्छ। (“Tom looks cool no matter what he wears”). The fixed phrase **जति सक्दो** is “as … as possible”: **जति सक्दो** चाँडो त्यहाँ भेट्छु। (“I’ll meet you there as soon as I can”).",
    "**जबसम्म** with a positive verb gives a condition that has to last, “as long as”: **जबसम्म** तपाइँ त्यो गर्न सम्झनुहुन्छ, तपाइँ ठीक हुनुहुनेछ। (“As long as you remember to do that, you’ll be OK”).",
    "**जबकि** (“while, whereas”) sets two facts side by side: प्रोटोनहरूमा सकारात्मक विद्युतीय चार्ज हुन्छ **जबकि** न्यूट्रोनहरूमा कुनै चार्ज हुँदैन। (“Protons have a positive electric charge while neutrons have no charge”).",
    "**चाहे … वा … जे भएपनि** lists the options and says that the result is the same for each: **चाहे** यो ग्याँस, तरल **वा** ठोस **जे भएपनि** यसको उस्तै आणविक संरचना रहेको छ। (“It has the same molecular structure whether it is a gas, liquid, or solid”)."
   ],
   "ex": [
    [
     "तपाईं जति उमेरको भए पनि सिक्न सक्नुहुन्छ।",
     "tapāī̃ jati umerko bhae pani sikna saknuhuncha. — No matter how old you get, you can still learn."
    ],
    [
     "पढाइमा जति समय दिनुपर्थ्यो, त्यति खर्च गर्न सकिनँ ।",
     "paḍhāimā jati samay dinuparthyo, tyati kharca garna sakinã. — I didn’t spend as much time studying as I should’ve."
    ],
    [
     "टमले जस्तोसुकै लगाए पनि राम्रो देखिन्छ।",
     "ṭamle jastosukai lagāe pani rāmro dekhincha. — Tom looks cool no matter what he wears."
    ],
    [
     "जबसम्म तपाइँ त्यो गर्न सम्झनुहुन्छ, तपाइँ ठीक हुनुहुनेछ।",
     "jabsamma tapāĩ tyo garna samjhanuhuncha, tapāĩ ṭhīk hunuhunecha. — As long as you remember to do that, you’ll be OK."
    ],
    [
     "प्रोटोनहरूमा सकारात्मक विद्युतीय चार्ज हुन्छ जबकि न्यूट्रोनहरूमा कुनै चार्ज हुँदैन। इलेक्ट्रोनहरूमा नकारात्मक विद्युतीय चार्ज हुन्छ।",
     "proṭonharūmā sakārātmak vidyutīya cārj huncha jabki nyūṭronharūmā kunai cārj hũdaina. ilekṭronharūmā nakārātmak vidyutīya cārj huncha. — Protons have a positive electric charge while neutrons have no charge. The electrons have a negative electric charge."
    ],
    [
     "चाहे यो ग्याँस, तरल वा ठोस जे भएपनि यसको उस्तै आणविक संरचना रहेको छ।",
     "cāhe yo gyā̃s, taral vā ṭhos je bhaepani yasko ustai āṇvik samracanā raheko cha. — It has the same molecular structure whether it is a gas, liquid, or solid."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: No matter how old you get, you can still learn. (तपाईं जति …)",
     [
      "तपाईं जति उमेरको भए पनि सिक्न सक्नुहुन्छ।"
     ]
    ],
    [
     "Complete with the word that answers जति: पढाइमा जति समय दिनुपर्थ्यो, … खर्च गर्न सकिनँ ।",
     [
      "त्यति",
      "पढाइमा जति समय दिनुपर्थ्यो, त्यति खर्च गर्न सकिनँ ।"
     ]
    ],
    [
     "Say in Nepali: I’ll meet you there as soon as I can. (जति …)",
     [
      "जति सक्दो चाँडो त्यहाँ भेट्छु।",
      "जति सक्दो चाँडो म त्यहाँ भेट्छु।"
     ]
    ],
    [
     "Say in Nepali: Tom looks good no matter what he wears. (टमले …)",
     [
      "टमले जस्तोसुकै लगाए पनि राम्रो देखिन्छ।"
     ]
    ],
    [
     "Complete with “while, whereas”: प्रोटोनहरूमा सकारात्मक विद्युतीय चार्ज हुन्छ … न्यूट्रोनहरूमा कुनै चार्ज हुँदैन।",
     [
      "जबकि",
      "प्रोटोनहरूमा सकारात्मक विद्युतीय चार्ज हुन्छ जबकि न्यूट्रोनहरूमा कुनै चार्ज हुँदैन।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Never too old to learn",
   "lines": [
    [
     "A",
     "के म अझै नेपाली सिक्न सक्छु?",
     "ke ma ajhai nepālī sikna sakchu? — Can I still learn Nepali?"
    ],
    [
     "B",
     "तपाईं जति उमेरको भए पनि सिक्न सक्नुहुन्छ।",
     "tapāī̃ jati umerko bhae pani sikna saknuhuncha. — No matter how old you get, you can still learn."
    ],
    [
     "A",
     "पढाइमा जति समय दिनुपर्थ्यो, त्यति खर्च गर्न सकिनँ ।",
     "paḍhāimā jati samay dinuparthyo, tyati kharca garna sakinã. — I didn’t spend as much time studying as I should’ve."
    ],
    [
     "B",
     "कृपया चिन्ता नगर्नुहोस्। जति धेरै पढ्नुहुन्छ, त्यति राम्रो बोल्नुहुन्छ।",
     "kripayā cintā nagarnuhos. jati dherai paḍhnuhuncha, tyati rāmro bolnuhuncha. — Please don’t worry. The more you study, the better you speak."
    ],
    [
     "A",
     "त्यसो भए म जति सक्दो धेरै सिक्नेछु।",
     "tyaso bhae ma jati sakdo dherai siknechu. — Then I’ll learn as much as I can."
    ],
    [
     "B",
     "जबसम्म तपाइँ त्यो गर्न सम्झनुहुन्छ, तपाइँ ठीक हुनुहुनेछ।",
     "jabsamma tapāĩ tyo garna samjhanuhuncha, tapāĩ ṭhīk hunuhunecha. — As long as you remember to do that, you’ll be OK."
    ]
   ],
   "qs": [
    {
     "q": "What does A regret?",
     "a": [
      "not studying enough",
      "not spending enough time studying",
      "too little study time"
     ]
    },
    {
     "q": "What does A decide to do?",
     "a": [
      "learn as much as possible",
      "to learn as much as possible",
      "learn as much as A can",
      "study as much as possible"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion piece (120–150 words) on learning a language as an adult. Relate effort to progress, compare learning from books with talking to people, and end with the condition for success.",
   "sub": "Uses जति … त्यति, जबकि and जबसम्म, each in a full sentence, and keeps one clear line of argument.",
   "use": [
    "जति",
    "जबकि",
    "जबसम्म"
   ],
   "model": [
    "भाषा सिक्न सजिलो छैन, तर जुनसुकै उमेरमा पनि सिक्न सकिन्छ। धेरै मानिसहरू भन्छन् कि ठूलो भएपछि नयाँ भाषा सिक्न ढिलो हुन्छ। मलाई त्यस्तो लाग्दैन। बच्चाहरूसँग धेरै समय हुन्छ, जबकि ठूला मानिसहरूसँग अनुभव र स्पष्ट लक्ष्य हुन्छ। तपाईं जति धेरै अभ्यास गर्नुहुन्छ, त्यति राम्रो बोल्नुहुन्छ। तर किताब पढ्नु मात्र अभ्यास होइन। किताबबाट व्याकरण सिक्न सकिन्छ, जबकि बोल्न सिक्न मानिसहरूसँग कुरा गर्नुपर्छ। किताबले तपाईंलाई जति पनि समय दिन्छ, तर साथीले तुरुन्तै जवाफ खोज्छ। त्यही बेला हामी साँच्चै बोल्न सिक्छौं। कुरा गर्दा गल्ती पनि हुन्छ, तर गल्तीसँग डराउनु हुँदैन। यसबाहेक, मानिसहरूसँग कुरा गर्दा हामी भाषा मात्र होइन, संस्कृति पनि सिक्छौं। त्यसैले किताब र कुराकानी दुवै चाहिन्छ: बिहान बीस मिनेट पढ्नुहोस्, अनि साँझ कसैसँग नयाँ शब्दहरू प्रयोग गर्नुहोस्। सफल हुन एउटा कुरा नभई हुँदैन। जबसम्म तपाईं हरेक दिन अलिकति भए पनि अभ्यास गर्नुहुन्छ, तबसम्म तपाईं अगाडि बढिरहनुहुन्छ।",
    "Opens with a concession, links effort and progress with जति … त्यति, contrasts twice with जबकि and closes on a lasting condition with जबसम्म … तबसम्म."
   ]
  }
 }
]);
