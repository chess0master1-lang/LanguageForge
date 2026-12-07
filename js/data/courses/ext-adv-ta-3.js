import { advBlock } from './_adv.js';

// Tamil B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TA_3 = advBlock('ta', 38, [
 {
  "level": "A1",
  "title": "எனக்கு நீலம் பிடிக்கும்: colours and likes",
  "goal": "Name the main colours and say what you like and do not like.",
  "can": [
   "I can name colours: நீலம், பச்சை, சிவப்பு, மஞ்சள்.",
   "I can say எனக்கு … பிடிக்கும் and எனக்கு … பிடிக்காது.",
   "I can ask உனக்கு என்ன நிறம் பிடிக்கும்?"
  ],
  "words": [
   [
    "நீலம்",
    "blue",
    "n",
    "nīlam"
   ],
   [
    "பச்சை",
    "green",
    "n",
    "paccai"
   ],
   [
    "சிவப்பு",
    "red",
    "n",
    "civappu"
   ],
   [
    "மஞ்சள்",
    "yellow",
    "n",
    "mañcaḷ"
   ],
   [
    "ஊதா",
    "purple",
    "n",
    "ūtā"
   ],
   [
    "நிறம்",
    "colour",
    "n",
    "niṟam"
   ],
   [
    "வண்ணம்",
    "colour (another common word)",
    "n",
    "vaṇṇam"
   ],
   [
    "பிடிக்கும்",
    "(I, you, he …) like it; literally: it is pleasing",
    "v",
    "piṭikkum"
   ],
   [
    "பிடிக்காது",
    "(I, you, he …) do not like it",
    "v",
    "piṭikkātu"
   ],
   [
    "ஆங்கிலம்",
    "English (language)",
    "n",
    "āṅkilam"
   ],
   [
    "பூனை",
    "cat",
    "n",
    "pūṉai"
   ],
   [
    "நாய்",
    "dog",
    "n",
    "nāy"
   ],
   [
    "நண்பர்கள்",
    "friends",
    "n",
    "naṇparkaḷ"
   ]
  ],
  "grammar": {
   "title": "Liking: பிடிக்கும் and பிடிக்காது",
   "summary": "The person who likes something takes the “to” form: எனக்கு நீலம் பிடிக்கும். (I like blue.)",
   "body": [
    "In Tamil you do not “do” liking. The thing is pleasing **to** you. So the person is in the “to” form that you know from எனக்கு … வேண்டும்: **எனக்கு நீலம் பிடிக்கும்.** (I like blue.)",
    "The verb never changes for the person. Only the first word changes: **எனக்கு** (to me), **உனக்கு** (to you, familiar), **உங்களுக்கு** (to you, polite), **அவருக்கு** (to him or her, respectful). Compare **எனக்கு பச்சை பிடிக்கும்.** (I like green.) and **அவருக்கு ஆங்கிலம் பிடிக்காது.** (He does not like English.)",
    "For “do not like”, use **பிடிக்காது**: **எனக்கு மசாலாப் பொருட்கள் பிடிக்காது.** (I do not like spices.)",
    "For a yes or no question, add -ā at the end: **உனக்கு பாடல்கள் பிடிக்குமா?** (Do you like songs?) To ask “which colour”, put **என்ன நிறம்** before the verb: **உனக்கு என்ன நிறம் பிடிக்கும்?** The word வண்ணம் means the same as நிறம் here. The sentences in this unit are in written (standard) Tamil."
   ],
   "ex": [
    [
     "எனக்கு நீலம் பிடிக்கும்.",
     "eṉakku nīlam piṭikkum. — I like blue."
    ],
    [
     "எனக்கு சிவப்பு பிடிக்கும்.",
     "eṉakku civappu piṭikkum. — I like red."
    ],
    [
     "உனக்கு என்ன வண்ணம் பிடிக்கும்?",
     "uṉakku eṉṉa vaṇṇam piṭikkum? — What colour do you like?"
    ],
    [
     "உங்களுக்கு பாடல்கள் பிடிக்குமா?",
     "uṅkaḷukku pāṭalkaḷ piṭikkumā? — Do you like songs? (polite)"
    ],
    [
     "அவருக்கு ஆங்கிலம் பிடிக்காது.",
     "avarukku āṅkilam piṭikkātu. — He does not like English."
    ],
    [
     "எனக்கு ஊதா பிடிக்கும்.",
     "eṉakku ūtā piṭikkum. — I like purple."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: I like green.",
     [
      "எனக்கு பச்சை பிடிக்கும்."
     ]
    ],
    [
     "Say in Tamil: I like yellow.",
     [
      "எனக்கு மஞ்சள் பிடிக்கும்."
     ]
    ],
    [
     "Ask a friend: What colour do you like?",
     [
      "உனக்கு என்ன நிறம் பிடிக்கும்?",
      "உனக்கு என்ன வண்ணம் பிடிக்கும்?"
     ]
    ],
    [
     "Ask a friend: Do you like songs?",
     [
      "உனக்கு பாடல்கள் பிடிக்குமா?"
     ]
    ],
    [
     "Say in Tamil: He does not like English. (Use அவருக்கு.)",
     [
      "அவருக்கு ஆங்கிலம் பிடிக்காது."
     ]
    ],
    [
     "Say in Tamil: I do not like spices.",
     [
      "எனக்கு மசாலாப் பொருட்கள் பிடிக்காது."
     ]
    ]
   ],
   "mistake": [
    "நான் நீலம் பிடிக்கும்.",
    "எனக்கு நீலம் பிடிக்கும்.",
    "The person who likes something is not the subject. Use the “to” form எனக்கு, not நான்."
   ]
  },
  "dialogue": {
   "title": "உனக்கு என்ன நிறம் பிடிக்கும்?",
   "lines": [
    [
     "A",
     "உனக்கு என்ன நிறம் பிடிக்கும்?",
     "uṉakku eṉṉa niṟam piṭikkum? — What colour do you like?"
    ],
    [
     "B",
     "எனக்கு நீலம் பிடிக்கும். உனக்கு?",
     "eṉakku nīlam piṭikkum. uṉakku? — I like blue. And you?"
    ],
    [
     "A",
     "எனக்கு மஞ்சள் பிடிக்கும்.",
     "eṉakku mañcaḷ piṭikkum. — I like yellow."
    ],
    [
     "B",
     "எனக்கு மஞ்சள் பிடிக்காது.",
     "eṉakku mañcaḷ piṭikkātu. — I do not like yellow."
    ],
    [
     "A",
     "உனக்கு பாடல்கள் பிடிக்குமா?",
     "uṉakku pāṭalkaḷ piṭikkumā? — Do you like songs?"
    ],
    [
     "B",
     "ஆம், எனக்கு பாடல்கள் பிடிக்கும்.",
     "ām, eṉakku pāṭalkaḷ piṭikkum. — Yes, I like songs."
    ],
    [
     "A",
     "உனக்கு பூனை பிடிக்குமா?",
     "uṉakku pūṉai piṭikkumā? — Do you like cats?"
    ],
    [
     "B",
     "இல்லை. எனக்கு நாய் பிடிக்கும்.",
     "illai. eṉakku nāy piṭikkum. — No. I like dogs."
    ]
   ],
   "qs": [
    {
     "q": "Which colour does A like?",
     "a": [
      "yellow"
     ]
    },
    {
     "q": "Which animal does B like?",
     "a": [
      "dogs",
      "the dog",
      "dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce yourself to a new friend in five or six short sentences. Give your name and age, then say which colours and things you like and do not like.",
   "sub": "Name and age, at least two things with பிடிக்கும், and at least one with பிடிக்காது. Each sentence about liking starts with எனக்கு.",
   "use": [
    "நீலம்",
    "பிடிக்கும்",
    "பிடிக்காது"
   ],
   "model": [
    "என் பெயர் அனு. எனக்கு பத்து வயது. எனக்கு நீலம் பிடிக்கும். எனக்கு பாடல்கள் பிடிக்கும். எனக்கு மசாலாப் பொருட்கள் பிடிக்காது. எனக்கு பல நண்பர்கள் உண்டு.",
    "The model keeps every sentence short and uses எனக்கு for age, likes, dislikes and having friends."
   ]
  }
 },
 {
  "level": "A2",
  "title": "வந்தான், சிரித்தாள், வந்தது: who did it?",
  "goal": "Tell a short story in the past about a man, a woman, several people or an animal.",
  "can": [
   "I can choose the past ending: -ஆன் (he), -ஆள் (she), -ஆர் (he or she, respectful).",
   "I can use -அது for an animal or thing and -அனர் or -ஆர்கள் for several people.",
   "I can read a very short animal story."
  ],
  "words": [
   [
    "மான்குட்டி",
    "fawn, young deer",
    "n",
    "māṉkuṭṭi"
   ],
   [
    "மான்",
    "deer",
    "n",
    "māṉ"
   ],
   [
    "முயல்",
    "rabbit, hare",
    "n",
    "muyal"
   ],
   [
    "யானை",
    "elephant",
    "n",
    "yāṉai"
   ],
   [
    "தாய்",
    "mother (written)",
    "n",
    "tāy"
   ],
   [
    "காட்டில்",
    "in the forest",
    "n",
    "kāṭṭil"
   ],
   [
    "பந்தயம்",
    "race, competition",
    "n",
    "pantayam"
   ],
   [
    "சிரித்தாள்",
    "she smiled, she laughed",
    "v",
    "cirittāḷ"
   ],
   [
    "வந்தான்",
    "he came (familiar)",
    "v",
    "vantāṉ"
   ],
   [
    "வந்தது",
    "it came",
    "v",
    "vantatu"
   ],
   [
    "ஓடினர்",
    "they ran (written)",
    "v",
    "ōṭiṉar"
   ],
   [
    "சென்றார்கள்",
    "they went",
    "v",
    "ceṉṟārkaḷ"
   ],
   [
    "தொடங்கியது",
    "it began",
    "v",
    "toṭaṅkiyatu"
   ],
   [
    "சீக்கிரம்",
    "soon, quickly",
    "adv",
    "cīkkiram"
   ]
  ],
  "grammar": {
   "title": "Past tense: he, she, it and they",
   "summary": "The ending of the verb shows who acted: அவள் சிரித்தாள். (She smiled.)",
   "body": [
    "You know the “I” ending of the past: தூங்கினேன் (I slept). For other people, only the ending changes. **-ஆன்** is “he”: **அவன் சீக்கிரம் திரும்பி வந்தான்.** (He came back soon.) **-ஆள்** is “she”: **அவள் சிரித்தாள்.** (She smiled.)",
    "அவன் and அவள் are familiar. To speak of an adult with respect, use **-ஆர்** for a man or a woman: **டாம் கால்பந்தை எடுத்தார்.** (Tom picked up the football.)",
    "Animals and things take the “it” ending **-அது**: **அந்த மானின் தாய் அங்கே வந்தது.** (The deer’s mother came there.) The mother is a deer, so the verb is வந்தது, not வந்தாள்.",
    "Several people take **-ஆர்கள்** or, mostly in writing, the shorter **-அனர்** / **-இனர்**. Compare **அவர்கள் எல்லோரும் அங்கே சென்றார்கள்.** (They all went there.) and **அனைவரும் வெளியே ஓடினர்.** (Everyone ran outside.)"
   ],
   "ex": [
    [
     "அவள் சிரித்தாள்.",
     "avaḷ cirittāḷ. — She smiled."
    ],
    [
     "அவன் சீக்கிரம் திரும்பி வந்தான்.",
     "avaṉ cīkkiram tirumpi vantāṉ. — He came back soon."
    ],
    [
     "டாம் கால்பந்தை எடுத்தார்.",
     "ṭām kālpantai eṭuttār. — Tom picked up the football. (respectful)"
    ],
    [
     "அந்த மானின் தாய் அங்கே வந்தது.",
     "anta māṉiṉ tāy aṅkē vantatu. — The deer’s mother came there."
    ],
    [
     "அவர்கள் எல்லோரும் அங்கே சென்றார்கள்.",
     "avarkaḷ ellōrum aṅkē ceṉṟārkaḷ. — They all went there."
    ],
    [
     "அனைவரும் வெளியே ஓடினர்.",
     "aṉaivarum veḷiyē ōṭiṉar. — Everyone ran outside."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: She smiled.",
     [
      "அவள் சிரித்தாள்.",
      "சிரித்தாள்."
     ]
    ],
    [
     "Say in Tamil: He came back soon. (familiar; use சீக்கிரம்)",
     [
      "அவன் சீக்கிரம் திரும்பி வந்தான்."
     ]
    ],
    [
     "Say in Tamil: They all went there. (Use எல்லோரும்.)",
     [
      "அவர்கள் எல்லோரும் அங்கே சென்றார்கள்."
     ]
    ],
    [
     "Say in Tamil: Everyone ran outside. (Use அனைவரும் and the short written ending.)",
     [
      "அனைவரும் வெளியே ஓடினர்."
     ]
    ],
    [
     "Ask in Tamil: What did he say? (familiar)",
     [
      "அவன் என்ன சொன்னான்?"
     ]
    ],
    [
     "Say in Tamil: The fawn began to cry.",
     [
      "மான்குட்டி அழத் தொடங்கியது."
     ]
    ]
   ],
   "mistake": [
    "மான்குட்டி வந்தாள்.",
    "மான்குட்டி வந்தது.",
    "Animals take the “it” ending -அது in ordinary written Tamil, even when the animal is female."
   ]
  },
  "dialogue": {
   "title": "அவன் எங்கே?",
   "lines": [
    [
     "A",
     "அவள் ஏன் சிரித்தாள்?",
     "avaḷ ēṉ cirittāḷ? — Why did she smile?"
    ],
    [
     "B",
     "அவன் அவளிடம் ஏதோ சொன்னான்.",
     "avaṉ avaḷiṭam ētō coṉṉāṉ. — He told her something."
    ],
    [
     "A",
     "அவன் என்ன சொன்னான்?",
     "avaṉ eṉṉa coṉṉāṉ? — What did he say?"
    ],
    [
     "B",
     "எனக்குத் தெரியாது.",
     "eṉakkut teriyātu. — I don’t know."
    ],
    [
     "A",
     "அவன் இப்போது எங்கே?",
     "avaṉ ippōtu eṅkē? — Where is he now?"
    ],
    [
     "B",
     "அவன் போய்விட்டான்.",
     "avaṉ pōyviṭṭāṉ. — He has left."
    ],
    [
     "A",
     "அவள் எங்கே?",
     "avaḷ eṅkē? — Where is she?"
    ],
    [
     "B",
     "அவள் அறையை விட்டு வெளியே சென்றாள்.",
     "avaḷ aṟaiyai viṭṭu veḷiyē ceṉṟāḷ. — She went out of the room."
    ]
   ],
   "qs": [
    {
     "q": "Why did she smile?",
     "a": [
      "he told her something",
      "because he told her something",
      "he said something to her"
     ]
    },
    {
     "q": "Where did she go?",
     "a": [
      "out of the room",
      "she went out of the room",
      "outside"
     ]
    }
   ]
  },
  "text": {
   "title": "மான்குட்டியின் பந்தயம் (from “சிரி, மானே, சிரி!” by Sanjiv Jaiswal ‘Sanjay’, translated by N. Chokkan, Pratham Books, CC BY 4.0; shortened)",
   "kind": "Story",
   "paras": [
    [
     "காட்டில் ஒரு மான்குட்டி ஓட்டப் பந்தயத்தில் கலந்துகொண்டது. அந்த மான்குட்டி முயலை முந்திச் சென்றது.",
     "kāṭṭil oru māṉkuṭṭi ōṭṭap pantayattil kalantukoṇṭatu. anta māṉkuṭṭi muyalai muntic ceṉṟatu. — In the forest a fawn took part in a running race. The fawn got ahead of the rabbit."
    ],
    [
     "அந்த மான் யானையை முந்திச் சென்றது. ஒரே தாவலில் ஆற்றைக் கடந்தது.",
     "anta māṉ yāṉaiyai muntic ceṉṟatu. orē tāvalil āṟṟaik kaṭantatu. — The deer got ahead of the elephant. It crossed the river in a single leap."
    ],
    [
     "மான்குட்டி அழத் தொடங்கியது. அந்த மானின் தாய் அங்கே வந்தது.",
     "māṉkuṭṭi aḻat toṭaṅkiyatu. anta māṉiṉ tāy aṅkē vantatu. — The fawn began to cry. The deer’s mother came there."
    ]
   ],
   "qs": [
    {
     "q": "Which two animals did the fawn pass?",
     "a": [
      "the rabbit and the elephant",
      "rabbit and elephant",
      "a rabbit and an elephant"
     ]
    },
    {
     "q": "Who came when the fawn began to cry?",
     "a": [
      "its mother",
      "the mother",
      "the fawn’s mother"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "என்ன செய்யப் போகிறேன்? Plans for a holiday",
  "goal": "Say what you are going to do, what is about to happen, and what you want or have to do.",
  "can": [
   "I can say “going to” with the infinitive + போகிறேன்: செய்யப் போகிறேன்.",
   "I can say “about to” with the infinitive + இருக்கிறார்கள்.",
   "I can write a short message about my plans."
  ],
  "words": [
   [
    "விடுமுறை",
    "holiday, day off",
    "n",
    "viṭumuṟai"
   ],
   [
    "பண்டிகை",
    "festival",
    "n",
    "paṇṭikai"
   ],
   [
    "கடை",
    "shop",
    "n",
    "kaṭai"
   ],
   [
    "காய்கறி",
    "vegetables",
    "n",
    "kāykaṟi"
   ],
   [
    "மாலையில்",
    "in the evening",
    "adv",
    "mālaiyil"
   ],
   [
    "நாளைக்கு",
    "tomorrow (also: for tomorrow)",
    "adv",
    "nāḷaikku"
   ],
   [
    "செய்யப் போகிறேன்",
    "I am going to do",
    "phrase",
    "ceyyap pōkiṟēṉ"
   ],
   [
    "கிளம்ப",
    "to leave, to set off",
    "v",
    "kiḷampa"
   ],
   [
    "உதவுவேன்",
    "I will help; I help (as a habit)",
    "v",
    "utavuvēṉ"
   ],
   [
    "விரும்புகிறேன்",
    "I want to, I like to",
    "v",
    "virumpukiṟēṉ"
   ],
   [
    "வெளி நாடு",
    "foreign country",
    "n",
    "veḷi nāṭu"
   ],
   [
    "முதலில்",
    "first, at first",
    "adv",
    "mutalil"
   ],
   [
    "விளையாடுவோம்",
    "we will play",
    "v",
    "viḷaiyāṭuvōm"
   ]
  ],
  "grammar": {
   "title": "Going to and about to: infinitive + போ or இரு",
   "summary": "Infinitive + போகிறேன் means “going to”: நான் என்ன செய்யப் போகிறேன்? (What am I going to do?)",
   "body": [
    "Tamil makes “going to” as English does. Take the infinitive in -அ and add the present tense of போ (go): **நான் என்ன செய்யப் போகிறேன்?** (What am I going to do?) The ending of போ shows the person: போகிறேன் (I), போகிறீர்கள் (you, polite), போகிறோம் (we).",
    "The two verbs are often written as one word: **டோம் நாள் முழுதும் இங்கு இருக்கப்போகிறான்.** (Tom is going to be here all day.) Notice the extra ப் between them.",
    "For something that is just about to happen, use the infinitive with இரு (be): **அவர்கள் கிளம்ப இருக்கிறார்கள்.** (They are about to leave.)",
    "The same infinitive goes before வேண்டும் (must) and விரும்புகிறேன் (I want): **நான் இப்பொழுது கிளம்ப வேண்டும்.** (I have to leave now.) **நான் வெளி நாட்டிற்குச் செல்ல விரும்புகிறேன்.** (I want to go abroad.) These are written forms."
   ],
   "ex": [
    [
     "நான் என்ன செய்யப் போகிறேன்?",
     "nāṉ eṉṉa ceyyap pōkiṟēṉ? — What am I going to do?"
    ],
    [
     "டோம் நாள் முழுதும் இங்கு இருக்கப்போகிறான்.",
     "ṭōm nāḷ muḻutum iṅku irukkappōkiṟāṉ. — Tom is going to be here all day."
    ],
    [
     "அவர்கள் கிளம்ப இருக்கிறார்கள்.",
     "avarkaḷ kiḷampa irukkiṟārkaḷ. — They are about to leave."
    ],
    [
     "நான் இப்பொழுது கிளம்ப வேண்டும்.",
     "nāṉ ippoḻutu kiḷampa vēṇṭum. — I have to leave now."
    ],
    [
     "நான் வெளி நாட்டிற்குச் செல்ல விரும்புகிறேன்.",
     "nāṉ veḷi nāṭṭiṟkuc cella virumpukiṟēṉ. — I want to go abroad."
    ],
    [
     "மாலையில், அப்பாவின் கடையில் உதவுவேன்.",
     "mālaiyil, appāviṉ kaṭaiyil utavuvēṉ. — In the evening I help in my father’s shop."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: What am I going to do?",
     [
      "நான் என்ன செய்யப் போகிறேன்?",
      "என்ன செய்யப் போகிறேன்?"
     ]
    ],
    [
     "Say in Tamil: They are about to leave.",
     [
      "அவர்கள் கிளம்ப இருக்கிறார்கள்."
     ]
    ],
    [
     "Say in Tamil: I have to leave now. (Use கிளம்ப.)",
     [
      "நான் இப்பொழுது கிளம்ப வேண்டும்.",
      "நான் இப்போது கிளம்ப வேண்டும்."
     ]
    ],
    [
     "Say in Tamil: Today is a holiday. (Use நாள்.)",
     [
      "இன்று விடுமுறை நாள்."
     ]
    ],
    [
     "Say in Tamil: I want to sleep. (Use விரும்புகிறேன்.)",
     [
      "நான் தூங்க விரும்புகிறேன்."
     ]
    ],
    [
     "Say in Tamil: I want to go abroad.",
     [
      "நான் வெளி நாட்டிற்குச் செல்ல விரும்புகிறேன்."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "நாளை விடுமுறை",
   "lines": [
    [
     "A",
     "நாளை விடுமுறை. நீங்கள் என்ன செய்யப் போகிறீர்கள்?",
     "nāḷai viṭumuṟai. nīṅkaḷ eṉṉa ceyyap pōkiṟīrkaḷ? — Tomorrow is a holiday. What are you going to do?"
    ],
    [
     "B",
     "முதலில் நான் கடைக்கு செல்ல வேண்டும்.",
     "mutalil nāṉ kaṭaikku cella vēṇṭum. — First I have to go to the shop."
    ],
    [
     "A",
     "என்ன வாங்க வேண்டும்?",
     "eṉṉa vāṅka vēṇṭum? — What do you have to buy?"
    ],
    [
     "B",
     "காய்கறி. நீங்கள் என்ன செய்யப் போகிறீர்கள்?",
     "kāykaṟi. nīṅkaḷ eṉṉa ceyyap pōkiṟīrkaḷ? — Vegetables. What are you going to do?"
    ],
    [
     "A",
     "மாலையில், அப்பாவின் கடையில் உதவுவேன்.",
     "mālaiyil, appāviṉ kaṭaiyil utavuvēṉ. — In the evening I will help in my father’s shop."
    ],
    [
     "B",
     "நாம் எப்போது கடைக்கு செல்லலாம்?",
     "nām eppōtu kaṭaikku cellalām? — When can we go to the shop?"
    ],
    [
     "A",
     "காலை பத்து மணிக்கு செல்லலாம்.",
     "kālai pattu maṇikku cellalām. — We can go at ten in the morning."
    ],
    [
     "B",
     "சரி, நாளைக்கு வருகிறேன்.",
     "cari, nāḷaikku varukiṟēṉ. — All right, I’ll come tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does B have to buy?",
     "a": [
      "vegetables"
     ]
    },
    {
     "q": "When can they go to the shop?",
     "a": [
      "at ten in the morning",
      "ten in the morning",
      "at ten",
      "10 am"
     ]
    }
   ]
  },
  "text": {
   "title": "இன்று விடுமுறை நாள் (first paragraph from “என் உடல் பேசுவதைக் கேளுங்கள்” by Rohini Nilekani, translated by S. Jayaraman, Pratham Books, CC BY 4.0)",
   "kind": "Story",
   "paras": [
    [
     "இன்று விடுமுறை நாள். நான் இன்று பள்ளிக்குச் செல்லவில்லை. நான் என்ன செய்யப் போகிறேன்?",
     "iṉṟu viṭumuṟai nāḷ. nāṉ iṉṟu paḷḷikkuc cellavillai. nāṉ eṉṉa ceyyap pōkiṟēṉ? — Today is a holiday. I am not going to school today. What am I going to do?"
    ],
    [
     "முதலில் நான் கடைக்கு செல்ல வேண்டும். காய்கறி வாங்க வேண்டும். மாலையில் அப்பாவின் கடையில் உதவுவேன்.",
     "mutalil nāṉ kaṭaikku cella vēṇṭum. kāykaṟi vāṅka vēṇṭum. mālaiyil appāviṉ kaṭaiyil utavuvēṉ. — First I have to go to the shop. I have to buy vegetables. In the evening I will help in my father’s shop."
    ],
    [
     "நாளை பண்டிகை. நண்பர்கள் வீட்டிற்கு வருவார்கள். நாங்கள் நாள் முழுவதும் விளையாடுவோம்.",
     "nāḷai paṇṭikai. naṇparkaḷ vīṭṭiṟku varuvārkaḷ. nāṅkaḷ nāḷ muḻuvatum viḷaiyāṭuvōm. — Tomorrow is a festival. Friends will come to the house. We will play all day."
    ]
   ],
   "qs": [
    {
     "q": "Why is the writer not at school?",
     "a": [
      "it is a holiday",
      "today is a holiday",
      "holiday"
     ]
    },
    {
     "q": "Where will the writer help in the evening?",
     "a": [
      "in father’s shop",
      "in the father’s shop",
      "at dad’s shop"
     ]
    },
    {
     "q": "What is happening tomorrow?",
     "a": [
      "a festival",
      "festival",
      "friends are coming"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend about your next day off. Say what you are going to do, what you have to do, and invite your friend. Write six to eight short sentences.",
   "sub": "“Going to” with செய்யப் போகிறேன், one thing you must do with வேண்டும், a time, and an invitation.",
   "use": [
    "விடுமுறை",
    "காய்கறி",
    "மாலையில்"
   ],
   "model": [
    "நாளை விடுமுறை. நான் என்ன செய்யப் போகிறேன்? முதலில் கடைக்கு செல்ல வேண்டும். காய்கறி வாங்க வேண்டும். மாலையில் நண்பர்கள் வீட்டிற்கு வருவார்கள். நீ ஆறு மணிக்கு வா. நாம் விளையாடுவோம்.",
    "The model opens with the plan, orders the day with முதலில் and மாலையில், and ends with an invitation to a friend (வா, familiar)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "என்ன செய்வது என்று தெரியவில்லை: knowing and not knowing",
  "goal": "Report a question inside another sentence: say whether you know who, what, when and how.",
  "can": [
   "I can put a whole question before என்று தெரியும் / தெரியாது / தெரியவில்லை.",
   "I can say “what to do” and “how to …” with -வது.",
   "I can ask for advice in a difficult situation."
  ],
  "words": [
   [
    "என்ன செய்வது",
    "what to do",
    "phrase",
    "eṉṉa ceyvatu"
   ],
   [
    "தெரியும்",
    "(I, you, he …) know",
    "v",
    "teriyum"
   ],
   [
    "தெரியாது",
    "(I, you, he …) do not know",
    "v",
    "teriyātu"
   ],
   [
    "தெரியவில்லை",
    "do not know, cannot tell",
    "v",
    "teriyavillai"
   ],
   [
    "தெரியுமா",
    "do you know?",
    "v",
    "teriyumā"
   ],
   [
    "சூழ்நிலை",
    "situation, circumstances",
    "n",
    "cūḻnilai"
   ],
   [
    "பதில்",
    "answer, reply",
    "n",
    "patil"
   ],
   [
    "உறுதியாக",
    "firmly; sure, certain",
    "adv",
    "uṟutiyāka"
   ],
   [
    "அவ்வளவு",
    "that much",
    "adv",
    "avvaḷavu"
   ],
   [
    "நடந்தது",
    "it happened",
    "v",
    "naṭantatu"
   ],
   [
    "தவறு",
    "mistake, fault",
    "n",
    "tavaṟu"
   ],
   [
    "சொல்லுங்கள்",
    "tell (me), say (polite)",
    "v",
    "colluṅkaḷ"
   ],
   [
    "நினைக்கிறீர்கள்",
    "you think (polite)",
    "v",
    "niṉaikkiṟīrkaḷ"
   ],
   [
    "கடினமான",
    "hard, difficult",
    "adj",
    "kaṭiṉamāṉa"
   ]
  ],
  "grammar": {
   "title": "Questions inside sentences: … என்று தெரியும்",
   "summary": "Keep the question whole and close it with என்று: நான் என்ன செய்கிறேன் என்று டோமுக்குத் தெரியாது. (Tom doesn’t know what I do.)",
   "body": [
    "English changes the word order in “What does he do?” → “I know what he does.” Tamil changes nothing. The question stays whole, with its own verb ending, and **என்று** closes it: **நான் என்ன செய்கிறேன் என்று டோமுக்குத் தெரியாது.** (Tom doesn’t know what I do.)",
    "The person who knows is in the “to” form, as with பிடிக்கும்: **டோமுக்கு**, **எனக்கு**, **உங்களுக்கு**. The verb is **தெரியும்** (know), **தெரியாது** (do not know) or **தெரியவில்லை** (do not know, cannot tell).",
    "For “how to” and “what to”, use the form in **-வது**: சொல்வது, செய்வது. **எப்படி உங்களுக்கு நன்றி சொல்வது என்று தெரியவில்லை.** (I don’t know how to thank you.)",
    "You can also close the question with **என்பது** and make it the thing that is known: **என்ன செய்வது என்பது எனக்குத் தெரியும்.** (I know what to do.)",
    "Other verbs work in the same way: சொல் (tell) and பார் (see). **நான் என்ன செய்ய வேண்டும் என்று சொல்.** (Tell me what I should do.) **போய் யார் என்று பார்.** (Go and see who it is.) Both commands are familiar. To a stranger, say சொல்லுங்கள்."
   ],
   "ex": [
    [
     "நான் என்ன செய்கிறேன் என்று டோமுக்குத் தெரியாது.",
     "nāṉ eṉṉa ceykiṟēṉ eṉṟu ṭōmukkut teriyātu. — Tom doesn’t know what I do."
    ],
    [
     "எப்படி உங்களுக்கு நன்றி சொல்வது என்று தெரியவில்லை.",
     "eppaṭi uṅkaḷukku naṉṟi colvatu eṉṟu teriyavillai. — I don’t know how to thank you."
    ],
    [
     "என்ன செய்வது என்பது எனக்குத் தெரியும்.",
     "eṉṉa ceyvatu eṉpatu eṉakkut teriyum. — I know what to do."
    ],
    [
     "நான் என்ன செய்ய வேண்டும் என்று சொல்.",
     "nāṉ eṉṉa ceyya vēṇṭum eṉṟu col. — Tell me what I should do. (familiar)"
    ],
    [
     "போய் யார் என்று பார்.",
     "pōy yār eṉṟu pār. — Go and see who it is. (familiar)"
    ],
    [
     "எப்படி பதில் சொல்வது என்பதில் நான் உறுதியாக இல்லை.",
     "eppaṭi patil colvatu eṉpatil nāṉ uṟutiyāka illai. — I’m not sure how to answer."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: Tom doesn’t know what I do. (Use டோமுக்கு…)",
     [
      "நான் என்ன செய்கிறேன் என்று டோமுக்குத் தெரியாது."
     ]
    ],
    [
     "Say politely in Tamil: I don’t know how to thank you. (Start with எப்படி.)",
     [
      "எப்படி உங்களுக்கு நன்றி சொல்வது என்று தெரியவில்லை."
     ]
    ],
    [
     "Say in Tamil: I know what to do. (Use என்பது.)",
     [
      "என்ன செய்வது என்பது எனக்குத் தெரியும்."
     ]
    ],
    [
     "Tell a friend: Go and see who it is.",
     [
      "போய் யார் என்று பார்."
     ]
    ],
    [
     "Say in Tamil: I know that much.",
     [
      "எனக்கு அவ்வளவு தெரியும்."
     ]
    ],
    [
     "Ask in Tamil: Who knows?",
     [
      "யாருக்குத் தெரியும்?"
     ]
    ]
   ],
   "mistake": [
    "நான் அவ்வளவு தெரியும்.",
    "எனக்கு அவ்வளவு தெரியும்.",
    "The person who knows goes into the “to” form: எனக்கு, not நான்."
   ]
  },
  "dialogue": {
   "title": "இந்த சூழ்நிலையில் என்ன செய்வது?",
   "lines": [
    [
     "A",
     "டாம் இன்னும் வரவில்லை. அவன் எங்கே இருக்கிறான் என்று உங்களுக்குத் தெரியுமா?",
     "ṭām iṉṉum varavillai. avaṉ eṅkē irukkiṟāṉ eṉṟu uṅkaḷukkut teriyumā? — Tom hasn’t come yet. Do you know where he is?"
    ],
    [
     "B",
     "எனக்குத் தெரியாது. யாருக்குத் தெரியும்?",
     "eṉakkut teriyātu. yārukkut teriyum? — I don’t know. Who knows?"
    ],
    [
     "A",
     "என்ன நடந்தது என்று தெரியவில்லை.",
     "eṉṉa naṭantatu eṉṟu teriyavillai. — I can’t tell what has happened."
    ],
    [
     "B",
     "அவன் என்ன சொன்னான்?",
     "avaṉ eṉṉa coṉṉāṉ? — What did he say?"
    ],
    [
     "A",
     "ஆறு மணிக்கு வருவான் என்று எனக்குத் தெரியும்.",
     "āṟu maṇikku varuvāṉ eṉṟu eṉakkut teriyum. — I know that he was to come at six."
    ],
    [
     "B",
     "இப்போது மணி என்ன ஆகிறது?",
     "ippōtu maṇi eṉṉa ākiṟatu? — What time is it now?"
    ],
    [
     "A",
     "எட்டு மணி. நான் என்ன செய்ய வேண்டும் என்று சொல்லுங்கள்.",
     "eṭṭu maṇi. nāṉ eṉṉa ceyya vēṇṭum eṉṟu colluṅkaḷ. — Eight o’clock. Tell me what I should do."
    ],
    [
     "B",
     "கவலைப்படாதீர்கள். அதை நான் பார்க்கிறேன்.",
     "kavalaippaṭātīrkaḷ. atai nāṉ pārkkiṟēṉ. — Don’t worry. I’ll see to it."
    ]
   ],
   "qs": [
    {
     "q": "What time is it now?",
     "a": [
      "eight",
      "eight o’clock",
      "8"
     ]
    },
    {
     "q": "What does B offer to do?",
     "a": [
      "see to it",
      "deal with it",
      "take care of it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter (80–100 words) to an older colleague. Explain a problem, say what you do not know, and ask politely for advice. Write at least six sentences.",
   "sub": "At least two questions inside sentences with என்று தெரியவில்லை or என்று சொல்லுங்கள், the polite “you” throughout, and thanks at the end.",
   "use": [
    "சூழ்நிலை",
    "தெரியவில்லை",
    "சொல்லுங்கள்"
   ],
   "model": [
    "மதிப்பிற்குரிய ஐயா, வணக்கம். உங்கள் அறிவுரை எனக்குத் தேவை. நேற்று நான் வேலையில் ஒரு தவறு செய்தேன். ஒரு முக்கியமான கடிதத்தைத் தவறான முகவரிக்கு அனுப்பிவிட்டேன். இன்று காலை அந்த வாடிக்கையாளர் என்னைத் தொலைபேசியில் அழைத்தார். அவர் மிகவும் கோபமாக இருந்தார். இது ஒரு கடினமான சூழ்நிலை. என்ன செய்வது என்று எனக்குத் தெரியவில்லை. அவருக்கு எப்படிப் பதில் சொல்வது என்றும் தெரியவில்லை. மேலாளரிடம் இதை எப்போது சொல்ல வேண்டும் என்று சொல்லுங்கள். கடிதத்தை மீண்டும் அனுப்பினால் போதுமா என்றும் சொல்லுங்கள். உங்களுக்கு இந்த வேலையில் நிறைய அனுபவம் இருக்கிறது. அதனால்தான் நான் உங்களிடம் கேட்கிறேன். உங்களுக்கு நேரம் இருந்தால், நாளை மதியம் உங்களைச் சந்திக்க விரும்புகிறேன். எத்தனை மணிக்கு நான் வரலாம் என்று தயவுசெய்து சொல்லுங்கள். உங்கள் உதவிக்கு மிக்க நன்றி. இப்படிக்கு, மாலா.",
    "The model keeps each inner question whole before என்று and stays polite with நீங்கள் and சொல்லுங்கள்."
   ]
  }
 },
 {
  "level": "B2",
  "title": "பாட்டிதான்: emphasis with -தான், -ஏ, மட்டும், கூட",
  "goal": "Put the weight of a sentence on one word: “it was Grandma who …”, “only”, “even”, “himself”.",
  "can": [
   "I can single out a word with -தான் and -ஏ.",
   "I can build “it was X who …” with a verbal noun in -அது.",
   "I can say “only” with மட்டும் and “even” with கூட."
  ],
  "words": [
   [
    "பாட்டி",
    "grandmother",
    "n",
    "pāṭṭi"
   ],
   [
    "இப்பொழுதுதான்",
    "only just now",
    "adv",
    "ippoḻututāṉ"
   ],
   [
    "மட்டும்",
    "only",
    "adv",
    "maṭṭum"
   ],
   [
    "அவனே",
    "he himself",
    "n",
    "avaṉē"
   ],
   [
    "அவரே",
    "he himself, she herself (respectful)",
    "n",
    "avarē"
   ],
   [
    "எதுவும்",
    "anything; (with a negative) nothing",
    "n",
    "etuvum"
   ],
   [
    "வெறும்",
    "mere, only, just",
    "adj",
    "veṟum"
   ],
   [
    "கிணறு",
    "well (for water)",
    "n",
    "kiṇaṟu"
   ],
   [
    "ஓட்டை",
    "hole, crack",
    "n",
    "ōṭṭai"
   ],
   [
    "எல்லாவற்றிற்கும் மேலாக",
    "above all, after all",
    "phrase",
    "ellāvaṟṟiṟkum mēlāka"
   ],
   [
    "பொறுப்பு",
    "responsibility; responsible",
    "n",
    "poṟuppu"
   ],
   [
    "தலைவர்",
    "leader, head",
    "n",
    "talaivar"
   ],
   [
    "அணி",
    "team",
    "n",
    "aṇi"
   ],
   [
    "வெற்றி",
    "victory, success",
    "n",
    "veṟṟi"
   ],
   [
    "தோல்வி",
    "defeat, failure",
    "n",
    "tōlvi"
   ]
  ],
  "grammar": {
   "title": "Focus: -தான், -ஏ, மட்டும், கூட",
   "summary": "-தான் points at one word: அதை முதலில் பார்த்தது பாட்டிதான். (It was Grandma who saw it first.)",
   "body": [
    "**-தான்** follows the word that matters and says “this one, not another”: **அவன் இப்பொழுதுதான் வந்தான்.** (He has only just arrived.) **உன் கையில்தான் இருக்கிறது.** (It is up to you; literally: it is in your hand.) The corpus writes it both attached and as a separate word.",
    "To say “it was X who …”, turn the action into a verbal noun in **-அது** and put X last: **அதை முதலில் பார்த்தது பாட்டிதான்.** (It was Grandma who saw it first.) Here பார்த்தது does not agree with பாட்டி; it means “the one that saw”.",
    "**-ஏ** is another marker of emphasis. With a person it can mean “himself”: **டாம் அதைப் பற்றி அவனே என்னிடம் சொன்னான்.** (Tom told me about it himself.) With a negative it means “not at all”: **அவனால் உதவவே முடியாது.** (He cannot help at all.)",
    "**மட்டும்** is “only”, and **கூட** is “even”. Both follow their word: **அங்கே மட்டும் போகாதே.** (Just don’t go there.) **நான் சின்ன ஓட்டையில் கூட போவேனே!** (I can go through even a small crack!) The final -ஏ there adds lively feeling to the verb."
   ],
   "ex": [
    [
     "அதை முதலில் பார்த்தது பாட்டிதான்.",
     "atai mutalil pārttatu pāṭṭitāṉ. — It was Grandma who saw it first."
    ],
    [
     "அவன் இப்பொழுதுதான் வந்தான்.",
     "avaṉ ippoḻututāṉ vantāṉ. — He has only just arrived."
    ],
    [
     "அது வெறும் கிணறு தான்.",
     "atu veṟum kiṇaṟu tāṉ. — It is only the well."
    ],
    [
     "டாம் அதைப் பற்றி அவனே என்னிடம் சொன்னான்.",
     "ṭām ataip paṟṟi avaṉē eṉṉiṭam coṉṉāṉ. — Tom told me about it himself."
    ],
    [
     "நான் சின்ன ஓட்டையில் கூட போவேனே!",
     "nāṉ ciṉṉa ōṭṭaiyil kūṭa pōvēṉē! — I can go through even a small crack!"
    ],
    [
     "எல்லாவற்றிற்கும் மேலாக, அணியின் வெற்றி மற்றும் தோல்விக்கு தலைவர் தான் பொறுப்பு.",
     "ellāvaṟṟiṟkum mēlāka, aṇiyiṉ veṟṟi maṟṟum tōlvikku talaivar tāṉ poṟuppu. — After all, it is the leader who is responsible for the team’s success and failure."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: It was Grandma who saw it first.",
     [
      "அதை முதலில் பார்த்தது பாட்டிதான்."
     ]
    ],
    [
     "Say in Tamil: He has only just arrived. (familiar “he”)",
     [
      "அவன் இப்பொழுதுதான் வந்தான்."
     ]
    ],
    [
     "Say in Tamil: It is only the well. (Use வெறும்.)",
     [
      "அது வெறும் கிணறு தான்."
     ]
    ],
    [
     "Say in Tamil: He cannot help at all. (Use அவனால்.)",
     [
      "அவனால் உதவவே முடியாது."
     ]
    ],
    [
     "Tell a friend: Just don’t go there. (Use மட்டும்.)",
     [
      "அங்கே மட்டும் போகாதே."
     ]
    ],
    [
     "Tell a friend: It is up to you. (literally: it is in your hand)",
     [
      "உன் கையில்தான் இருக்கிறது."
     ]
    ]
   ],
   "mistake": [
    "அதை முதலில் பார்த்தாள் பாட்டிதான்.",
    "அதை முதலில் பார்த்தது பாட்டிதான்.",
    "In the “it was X who …” pattern the action is a verbal noun in -அது. It does not take the person ending -ஆள்."
   ]
  },
  "dialogue": {
   "title": "யார் பொறுப்பு?",
   "lines": [
    [
     "A",
     "அணியின் தோல்விக்கு யார் பொறுப்பு?",
     "aṇiyiṉ tōlvikku yār poṟuppu? — Who is responsible for the team’s defeat?"
    ],
    [
     "B",
     "தலைவர் தான் பொறுப்பு.",
     "talaivar tāṉ poṟuppu. — It is the leader who is responsible."
    ],
    [
     "A",
     "அவர் மட்டும் தான் பொறுப்பு, இல்லையா?",
     "avar maṭṭum tāṉ poṟuppu, illaiyā? — Only he is responsible, isn’t he?"
    ],
    [
     "B",
     "இல்லை. ஆனால் பிரச்சினையை முதலில் பார்த்தது அவர் தான்.",
     "illai. āṉāl piracciṉaiyai mutalil pārttatu avar tāṉ. — No. But it was he who saw the problem first."
    ],
    [
     "A",
     "அது உங்களுக்கு எப்படி தெரியும்?",
     "atu uṅkaḷukku eppaṭi teriyum? — How do you know that?"
    ],
    [
     "B",
     "அவரே என்னிடம் சொன்னார்.",
     "avarē eṉṉiṭam coṉṉār. — He told me himself."
    ],
    [
     "A",
     "அப்போது அவர் என்ன செய்தார்?",
     "appōtu avar eṉṉa ceytār? — What did he do then?"
    ],
    [
     "B",
     "அவர் எதுவும் செய்யவில்லை. அது தான் பிரச்சினை.",
     "avar etuvum ceyyavillai. atu tāṉ piracciṉai. — He did nothing. That is the problem."
    ]
   ],
   "qs": [
    {
     "q": "How does B know that the leader saw the problem?",
     "a": [
      "he told B himself",
      "the leader told him himself",
      "he said so himself"
     ]
    },
    {
     "q": "What did the leader do about it?",
     "a": [
      "nothing",
      "nothing at all"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "வருவது நிச்சயம்: turning actions into nouns",
  "goal": "Use an action as a thing that you can notice, enjoy, spend time on or explain.",
  "can": [
   "I can make an action noun in -வது / -ப்பது: வருவது, பார்ப்பது.",
   "I can give it case endings: -வதை, -வதில், -வதற்கு.",
   "I can read a short text about listening to the body."
  ],
  "words": [
   [
    "நிச்சயம்",
    "certain, certainty",
    "n",
    "niccayam"
   ],
   [
    "உடல்",
    "body",
    "n",
    "uṭal"
   ],
   [
    "மூச்சு",
    "breath",
    "n",
    "mūccu"
   ],
   [
    "இதயம்",
    "heart",
    "n",
    "itayam"
   ],
   [
    "சத்தம்",
    "sound, noise",
    "n",
    "cattam"
   ],
   [
    "செயல்",
    "action, deed",
    "n",
    "ceyal"
   ],
   [
    "செலவிடுகிறேன்",
    "I spend (time, money)",
    "v",
    "celaviṭukiṟēṉ"
   ],
   [
    "மகிழ்ச்சி",
    "happiness, joy",
    "n",
    "makiḻcci"
   ],
   [
    "கடல் மட்டம்",
    "sea level",
    "n",
    "kaṭal maṭṭam"
   ],
   [
    "தட்பவெப்ப மாற்றம்",
    "climate change",
    "phrase",
    "taṭpaveppa māṟṟam"
   ],
   [
    "காரணம்",
    "reason, cause",
    "n",
    "kāraṇam"
   ],
   [
    "அறிக்கைகள்",
    "reports",
    "n",
    "aṟikkaikaḷ"
   ],
   [
    "வெண்ணிறப் புகை",
    "white smoke",
    "phrase",
    "veṇṇiṟap pukai"
   ],
   [
    "துடிக்கிறது",
    "is beating, throbs",
    "v",
    "tuṭikkiṟatu"
   ],
   [
    "முயற்சி",
    "attempt, effort",
    "n",
    "muyaṟci"
   ]
  ],
  "grammar": {
   "title": "Action nouns in -வது and their cases",
   "summary": "The form in -வது makes an action into a noun: அவன் வருவது நிச்சயம். (He is sure to come.)",
   "body": [
    "Forms such as வருவது (coming), சொல்வது (saying) and பார்ப்பது (seeing) are nouns made from verbs. Such a noun can be the subject of a sentence: **அவன் வருவது நிச்சயம்.** (He is sure to come; literally: his coming is certain.) Note that “he” stays அவன், where English can say “his”.",
    "As an object it takes **-ஐ** and becomes **-வதை**: **அவள் சொல்வதைக் கேட்காதீர்.** (Don’t listen to what she says.) **தொலைக்காட்சி அறிக்கைகள் ஆலையிலிருந்து வெண்ணிறப் புகை வெளிவருவதை காண்பித்தன.** (Television reports showed white smoke coming out of the plant.)",
    "With **-இல்** it means “in doing”: **இதுபோன்ற செயல்களைச் செய்வதில் நான் நிறைய நேரம் செலவிடுகிறேன்.** (I spend a lot of time doing things like this.) **உன்னைப் பார்ப்பதில் நான் மகிழ்ச்சி அடைகிறேன்.** (I am glad to see you.)",
    "With **-ற்கு** it means “for doing” or “to the doing”: **கடல் மட்டம் உயர்வதற்கு தட்பவெப்ப மாற்றம் காரணமாக இருக்கிறது.** (Climate change is the cause of the rise in sea level.) The whole phrase, “the sea level’s rising”, takes the ending."
   ],
   "ex": [
    [
     "அவன் வருவது நிச்சயம்.",
     "avaṉ varuvatu niccayam. — He is sure to come."
    ],
    [
     "அவள் சொல்வதைக் கேட்காதீர்.",
     "avaḷ colvataik kēṭkātīr. — Don’t listen to what she says."
    ],
    [
     "தொலைக்காட்சி அறிக்கைகள் ஆலையிலிருந்து வெண்ணிறப் புகை வெளிவருவதை காண்பித்தன.",
     "tolaikkāṭci aṟikkaikaḷ ālaiyiliruntu veṇṇiṟap pukai veḷivaruvatai kāṇpittaṉa. — Television reports showed white smoke coming out of the plant."
    ],
    [
     "இதுபோன்ற செயல்களைச் செய்வதில் நான் நிறைய நேரம் செலவிடுகிறேன்.",
     "itupōṉṟa ceyalkaḷaic ceyvatil nāṉ niṟaiya nēram celaviṭukiṟēṉ. — I spend a lot of time doing things like this."
    ],
    [
     "உன்னைப் பார்ப்பதில் நான் மகிழ்ச்சி அடைகிறேன்.",
     "uṉṉaip pārppatil nāṉ makiḻcci aṭaikiṟēṉ. — I am glad to see you."
    ],
    [
     "கடல் மட்டம் உயர்வதற்கு தட்பவெப்ப மாற்றம் காரணமாக இருக்கிறது.",
     "kaṭal maṭṭam uyarvataṟku taṭpaveppa māṟṟam kāraṇamāka irukkiṟatu. — Climate change is the cause of the rise in sea level."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: He is sure to come. (familiar “he”; use நிச்சயம்)",
     [
      "அவன் வருவது நிச்சயம்."
     ]
    ],
    [
     "Tell a friend: I am glad to see you. (Use மகிழ்ச்சி அடைகிறேன்.)",
     [
      "உன்னைப் பார்ப்பதில் நான் மகிழ்ச்சி அடைகிறேன்."
     ]
    ],
    [
     "Say in Tamil: I spend a lot of time doing things like this.",
     [
      "இதுபோன்ற செயல்களைச் செய்வதில் நான் நிறைய நேரம் செலவிடுகிறேன்."
     ]
    ],
    [
     "Say in Tamil: Don’t listen to what she says. (Use கேட்காதீர்.)",
     [
      "அவள் சொல்வதைக் கேட்காதீர்."
     ]
    ],
    [
     "Say in Tamil: I am trying to sleep. (Use தூங்குவதற்கு முயற்சி.)",
     [
      "நான் தூங்குவதற்கு முயற்சி செய்து கொண்டிருக்கிறேன்."
     ]
    ]
   ],
   "mistake": [
    "அவனுடைய வருவது நிச்சயம்.",
    "அவன் வருவது நிச்சயம்.",
    "The person who does the action stays in the plain subject form. Do not use the possessive, as English does in “his coming”."
   ]
  },
  "dialogue": {
   "title": "நேரம் எங்கே போகிறது?",
   "lines": [
    [
     "A",
     "உங்களைப் பார்ப்பதில் நான் மகிழ்ச்சி அடைகிறேன்.",
     "uṅkaḷaip pārppatil nāṉ makiḻcci aṭaikiṟēṉ. — I am glad to see you."
    ],
    [
     "B",
     "நன்றி. உங்கள் வேலை எப்படி போகிறது?",
     "naṉṟi. uṅkaḷ vēlai eppaṭi pōkiṟatu? — Thank you. How is your work going?"
    ],
    [
     "A",
     "அறிக்கைகள் படிப்பதில் நான் நிறைய நேரம் செலவிடுகிறேன்.",
     "aṟikkaikaḷ paṭippatil nāṉ niṟaiya nēram celaviṭukiṟēṉ. — I spend a lot of time reading reports."
    ],
    [
     "B",
     "அந்த அறிக்கைகள் எதைப் பற்றி?",
     "anta aṟikkaikaḷ etaip paṟṟi? — What are those reports about?"
    ],
    [
     "A",
     "கடல் மட்டம் உயர்வதற்கு என்ன காரணம் என்பது பற்றி.",
     "kaṭal maṭṭam uyarvataṟku eṉṉa kāraṇam eṉpatu paṟṟi. — About what causes the sea level to rise."
    ],
    [
     "B",
     "என்ன காரணம்?",
     "eṉṉa kāraṇam? — What is the cause?"
    ],
    [
     "A",
     "தட்பவெப்ப மாற்றம் தான் காரணம். ஆனால் அதைப் புரிந்து கொள்வது கடினம்.",
     "taṭpaveppa māṟṟam tāṉ kāraṇam. āṉāl ataip purintu koḷvatu kaṭiṉam. — Climate change is the cause. But understanding it is hard."
    ],
    [
     "B",
     "நீங்கள் சொல்வது உண்மை தான்.",
     "nīṅkaḷ colvatu uṇmai tāṉ. — What you say is true."
    ]
   ],
   "qs": [
    {
     "q": "What does A spend a lot of time doing?",
     "a": [
      "reading reports",
      "reading"
     ]
    },
    {
     "q": "What are the reports about?",
     "a": [
      "the rise in sea level",
      "sea level rise",
      "rising sea levels"
     ]
    }
   ]
  },
  "text": {
   "title": "என் உடல் (from “என் உடல் பேசுவதைக் கேளுங்கள்” by Rohini Nilekani, translated by S. Jayaraman, Pratham Books, CC BY 4.0; shortened)",
   "kind": "Story",
   "paras": [
    [
     "எப்படியும் மின்சாரமும் இல்லை. நான் என்ன செய்யப் போகிறேன்? முதலில் நான் அமைதியாக இருக்க வேண்டும்.",
     "eppaṭiyum miṉcāramum illai. nāṉ eṉṉa ceyyap pōkiṟēṉ? mutalil nāṉ amaitiyāka irukka vēṇṭum. — There is no electricity anyway. What am I going to do? First I have to be quiet."
    ],
    [
     "ஆம், இப்பொழுது என் மூச்சு சத்தம் கேட்கிறது. இப்பொழுது என் இதயம் துடிப்பது எனக்கு கேட்கிறது. பாருங்கள் இப்போது! என் இதயம் வேகமாக துடிக்கிறது!",
     "ām, ippoḻutu eṉ mūccu cattam kēṭkiṟatu. ippoḻutu eṉ itayam tuṭippatu eṉakku kēṭkiṟatu. pāruṅkaḷ ippōtu! eṉ itayam vēkamāka tuṭikkiṟatu! — Yes, now I can hear the sound of my breath. Now I can hear my heart beating. Look now! My heart is beating fast!"
    ],
    [
     "நான் சிரிப்பது எனக்கு கேட்கிறது. இதற்கெல்லாம் மேலாக என் வயிற்றின் இரைச்சலை நான் கேட்கிறேன். என் உடல் பேசுவதை கவனிப்பதே குஷிதான்.",
     "nāṉ cirippatu eṉakku kēṭkiṟatu. itaṟkellām mēlāka eṉ vayiṟṟiṉ iraiccalai nāṉ kēṭkiṟēṉ. eṉ uṭal pēcuvatai kavaṉippatē kuṣitāṉ. — I can hear myself laughing. Above all this, I hear the rumbling of my stomach. Just listening to my body talk is fun."
    ]
   ],
   "qs": [
    {
     "q": "What must the child do first?",
     "a": [
      "be quiet",
      "stay quiet",
      "keep quiet"
     ]
    },
    {
     "q": "Which part of the body is beating fast?",
     "a": [
      "the heart",
      "heart"
     ]
    },
    {
     "q": "Which part of the body is rumbling?",
     "a": [
      "the stomach",
      "stomach"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "வரச் சொன்னேன்: reporting requests, advice and refusals",
  "goal": "Report what someone told, asked, advised or wanted another person to do.",
  "can": [
   "I can report a command with the infinitive + சொல்: வரச் சொன்னேன்.",
   "I can report a request with -ும்படி or -மாறு + கேள்.",
   "I can report a wish or a “don’t” with வேண்டும் என்று / வேண்டாம் என."
  ],
  "words": [
   [
    "உதவி செய்யும்படி",
    "(asked) to help",
    "phrase",
    "utavi ceyyumpaṭi"
   ],
   [
    "தருமாறு",
    "(asked) to give (written)",
    "v",
    "tarumāṟu"
   ],
   [
    "மறுத்து",
    "refusing, having refused",
    "v",
    "maṟuttu"
   ],
   [
    "எதிர்ப்பு",
    "opposition, objection",
    "n",
    "etirppu"
   ],
   [
    "திட்டம்",
    "plan, scheme",
    "n",
    "tiṭṭam"
   ],
   [
    "பூங்கா",
    "park",
    "n",
    "pūṅkā"
   ],
   [
    "அதிகாரி",
    "officer, official",
    "n",
    "atikāri"
   ],
   [
    "அறிவுரை",
    "advice",
    "n",
    "aṟivurai"
   ],
   [
    "எச்சரிக்கை",
    "warning",
    "n",
    "eccarikkai"
   ],
   [
    "பாதுகாப்பு",
    "safety, protection",
    "n",
    "pātukāppu"
   ],
   [
    "கவனம்",
    "attention, care",
    "n",
    "kavaṉam"
   ],
   [
    "அறிவுறுத்தல்",
    "instruction",
    "n",
    "aṟivuṟuttal"
   ],
   [
    "முன்பதிவு",
    "advance booking",
    "n",
    "muṉpativu"
   ],
   [
    "அனுமதி",
    "permission, permit",
    "n",
    "aṉumati"
   ],
   [
    "விரும்புகிறார்",
    "he / she wants (respectful)",
    "v",
    "virumpukiṟār"
   ]
  ],
  "grammar": {
   "title": "Reported requests: -ச் சொன்னேன், -ும்படி, -மாறு, வேண்டாம் என",
   "summary": "A command is reported with the infinitive + சொல்: நான் அவனை வரச் சொன்னேன். (I told him to come.)",
   "body": [
    "**Telling someone to do something**: the person takes **-ஐ**, and the action is an infinitive before சொல்: **நான் அவனை வரச் சொன்னேன்.** (I told him to come.)",
    "**Asking someone to do something**: add **-படி** to the form in -உம், then use கேள்: **எங்களை உதவி செய்யும்படி கேட்டான்.** (He asked us to help.) The ending **-மாறு** does the same work: **எடுத்துத் தருமாறு ஒரு சிறுவனைக் கேட்டேன், அவன் மறுத்து விட்டான்.** (I asked a boy to fetch it for me; he refused.)",
    "**Reporting “don’t”**: keep வேண்டாம் and close it with **என** or **என்று**: **நீங்களா டொமிடம் அதை செய்ய வேண்டாம் என சொன்னது?** (Were you the one who told Tom not to do that?)",
    "**What someone wants another person to do**: make a clause with வேண்டும் என்று. The second person is the subject of that clause: **நான் அவனுக்காக அதைச் செய்ய வேண்டும் என்று டாம் விரும்புகிறார்.** (Tom wants me to do that for him.)",
    "**Official advice** often pairs a noun with a verb: **அறிவுரை பெற்று** (taking advice), **கவனம் செலுத்துங்கள்** (pay attention). The last example is a long written sentence of this kind."
   ],
   "ex": [
    [
     "நான் அவனை வரச் சொன்னேன்.",
     "nāṉ avaṉai varac coṉṉēṉ. — I told him to come."
    ],
    [
     "எங்களை உதவி செய்யும்படி கேட்டான்.",
     "eṅkaḷai utavi ceyyumpaṭi kēṭṭāṉ. — He asked us to help."
    ],
    [
     "எடுத்துத் தருமாறு ஒரு சிறுவனைக் கேட்டேன், அவன் மறுத்து விட்டான்.",
     "eṭuttut tarumāṟu oru ciṟuvaṉaik kēṭṭēṉ, avaṉ maṟuttu viṭṭāṉ. — I asked a boy to fetch it for me; he refused."
    ],
    [
     "நான் அவனுக்காக அதைச் செய்ய வேண்டும் என்று டாம் விரும்புகிறார்.",
     "nāṉ avaṉukkāka ataic ceyya vēṇṭum eṉṟu ṭām virumpukiṟār. — Tom wants me to do that for him."
    ],
    [
     "எங்களுடைய திட்டத்திற்கு எதிர்ப்புத் தெரிவித்தான்.",
     "eṅkaḷuṭaiya tiṭṭattiṟku etirpput terivittāṉ. — He objected to our plan."
    ],
    [
     "எனினும், அதிகாரிகளிடம் அறிவுரை பெற்று, அறிவுறுத்தல்களை மதித்து நடந்து, பாதுகாப்பு தொடர்பான எச்சரிக்கைகளுக்குக் கூடுதல் கவனம் செலுத்துங்கள்.",
     "eṉiṉum, atikārikaḷiṭam aṟivurai peṟṟu, aṟivuṟuttalkaḷai matittu naṭantu, pātukāppu toṭarpāṉa eccarikkaikaḷukkuk kūṭutal kavaṉam celuttuṅkaḷ. — However, take advice from the authorities, respect instructions, and pay extra attention to safety warnings."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: I told him to come. (familiar “him”)",
     [
      "நான் அவனை வரச் சொன்னேன்."
     ]
    ],
    [
     "Say in Tamil: He asked us to help. (Use -ும்படி.)",
     [
      "எங்களை உதவி செய்யும்படி கேட்டான்.",
      "அவன் எங்களை உதவி செய்யும்படி கேட்டான்."
     ]
    ],
    [
     "Say in Tamil: He objected to our plan. (familiar)",
     [
      "எங்களுடைய திட்டத்திற்கு எதிர்ப்புத் தெரிவித்தான்.",
      "அவன் எங்களுடைய திட்டத்திற்கு எதிர்ப்புத் தெரிவித்தான்."
     ]
    ],
    [
     "Say in Tamil: Tom wants me to do that for him.",
     [
      "நான் அவனுக்காக அதைச் செய்ய வேண்டும் என்று டாம் விரும்புகிறார்."
     ]
    ],
    [
     "Say in Tamil: I want you to come. (familiar; use வேண்டுமென)",
     [
      "நீ வர வேண்டுமென விரும்புகிறேன்.",
      "நீ வர வேண்டுமென நான் விரும்புகிறேன்."
     ]
    ]
   ],
   "mistake": [
    "நான் அவன் வரச் சொன்னேன்.",
    "நான் அவனை வரச் சொன்னேன்.",
    "The person who receives the order takes -ஐ: அவனை."
   ]
  },
  "dialogue": {
   "title": "அதிகாரி என்ன சொன்னார்?",
   "lines": [
    [
     "A",
     "பூங்கா அதிகாரி என்ன சொன்னார்?",
     "pūṅkā atikāri eṉṉa coṉṉār? — What did the park official say?"
    ],
    [
     "B",
     "எங்களை முன்பதிவு செய்யச் சொன்னார்.",
     "eṅkaḷai muṉpativu ceyyac coṉṉār. — She told us to book in advance."
    ],
    [
     "A",
     "இன்று செல்ல முடியுமா?",
     "iṉṟu cella muṭiyumā? — Can we go today?"
    ],
    [
     "B",
     "முடியாது. அனுமதி இல்லாமல் உள்ளே செல்ல வேண்டாம் என்று சொன்னார்.",
     "muṭiyātu. aṉumati illāmal uḷḷē cella vēṇṭām eṉṟu coṉṉār. — No. She said not to go in without a permit."
    ],
    [
     "A",
     "அவரை உதவி செய்யும்படி கேட்க முடியுமா?",
     "avarai utavi ceyyumpaṭi kēṭka muṭiyumā? — Could we ask her to help?"
    ],
    [
     "B",
     "நான் கேட்டேன். ஆனால் அவர் மறுத்து விட்டார்.",
     "nāṉ kēṭṭēṉ. āṉāl avar maṟuttu viṭṭār. — I asked. But she refused."
    ],
    [
     "A",
     "வேறு என்ன அறிவுரை கொடுத்தார்?",
     "vēṟu eṉṉa aṟivurai koṭuttār? — What other advice did she give?"
    ],
    [
     "B",
     "எச்சரிக்கைகளுக்குக் கூடுதல் கவனம் செலுத்த வேண்டும் என்று சொன்னார்.",
     "eccarikkaikaḷukkuk kūṭutal kavaṉam celutta vēṇṭum eṉṟu coṉṉār. — She said we should pay extra attention to the warnings."
    ]
   ],
   "qs": [
    {
     "q": "What did the official tell them to do?",
     "a": [
      "book in advance",
      "to book in advance",
      "make a booking"
     ]
    },
    {
     "q": "What did the official refuse to do?",
     "a": [
      "help",
      "to help",
      "help them"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are planning a trip with friends and have spoken to an official at a park. Write to your friends (about 80 words) and report what the official told you to do, what she told you not to do, what you asked her, and what you want your friends to do.",
   "sub": "One order with -ச் சொன்னார், one request with -ும்படி, one “don’t” with வேண்டாம் என்று, and one wish with வேண்டும் என்று.",
   "use": [
    "அனுமதி",
    "முன்பதிவு",
    "எச்சரிக்கை"
   ],
   "model": [
    "வணக்கம் நண்பர்களே. இன்று நான் பூங்கா அதிகாரியிடம் நமது பயணம் பற்றிப் பேசினேன். அவர் நம்மை முன்கூட்டியே முன்பதிவு செய்யச் சொன்னார். அனைவரையும் அடையாள அட்டையைக் கொண்டு வரச் சொன்னார். அனுமதி இல்லாமல் உள்ளே செல்ல வேண்டாம் என்று சொன்னார். விலங்குகளுக்கு உணவு கொடுக்க வேண்டாம் என்றும் சொன்னார். இது ஒரு முக்கியமான எச்சரிக்கை. இரவில் பூங்காவில் தங்க அனுமதி கொடுக்கும்படி நான் அவரைக் கேட்டேன், ஆனால் அவர் மறுத்து விட்டார். ஒரு நல்ல வழிகாட்டி பற்றிய தகவலை நமக்கு அனுப்பும்படி நான் கேட்டேன்; அதற்கு அவர் ஒப்புக்கொண்டார். நீங்கள் அனைவரும் இந்த விதிகளைக் கவனிக்க வேண்டும் என்று நான் விரும்புகிறேன். யார் யார் வருகிறீர்கள் என்று நாளை எனக்குச் சொல்லுங்கள். அதன் பிறகு நான் முன்பதிவு செய்கிறேன். சனிக்கிழமை காலை ஆறு மணிக்கு ரயில் நிலையத்தில் சந்திப்போம்.",
    "The model reports orders, prohibitions and two requests (one refused, one accepted), each with its own pattern, in neutral written Tamil."
   ]
  }
 },
 {
  "level": "C1",
  "title": "அதிகரித்துள்ளது: describing figures and trends",
  "goal": "Report how a quantity has changed, how large it is and how exact the figure is.",
  "can": [
   "I can report a change that still holds with -உள்ளது: அதிகரித்துள்ளது, வளர்ந்துள்ளது.",
   "I can give shares and multiples with சதவீதம் and மடங்கு.",
   "I can mark a figure as rough or minimal with சுமார், கிட்டத்தட்ட and குறைந்தது."
  ],
  "words": [
   [
    "சதவீதம்",
    "per cent",
    "n",
    "catavītam"
   ],
   [
    "எண்ணிக்கை",
    "number, count",
    "n",
    "eṇṇikkai"
   ],
   [
    "மக்கள் தொகை",
    "population",
    "phrase",
    "makkaḷ tokai"
   ],
   [
    "சுமார்",
    "about, approximately",
    "adv",
    "cumār"
   ],
   [
    "கிட்டத்தட்ட",
    "almost, nearly",
    "adv",
    "kiṭṭattaṭṭa"
   ],
   [
    "குறைந்தது",
    "at least",
    "adv",
    "kuṟaintatu"
   ],
   [
    "அப்போதிருந்து",
    "since then",
    "adv",
    "appōtiruntu"
   ],
   [
    "கடந்த",
    "past, last",
    "adj",
    "kaṭanta"
   ],
   [
    "பொருளாதார",
    "economic",
    "adj",
    "poruḷātāra"
   ],
   [
    "வருகை",
    "arrival, visit",
    "n",
    "varukai"
   ],
   [
    "சுற்றுலா",
    "tourism, tour",
    "n",
    "cuṟṟulā"
   ],
   [
    "அதிவேகமாக",
    "very fast",
    "adv",
    "ativēkamāka"
   ],
   [
    "அதிகரித்துள்ளது",
    "has increased",
    "v",
    "atikarittuḷḷatu"
   ],
   [
    "வளர்ந்துள்ளது",
    "has grown",
    "v",
    "vaḷarntuḷḷatu"
   ],
   [
    "எதிர்பார்க்கப்படுகிறது",
    "is expected",
    "v",
    "etirpārkkappaṭukiṟatu"
   ]
  ],
  "grammar": {
   "title": "Trends: -உள்ளது, மடங்கு, சதவீதம்",
   "summary": "-உள்ளது presents a change whose result still holds: சுற்றுலா பயணிகளின் வருகை அதிகரித்துள்ளது. (Tourist arrivals have increased.)",
   "body": [
    "Written reports add **-உள்ளது** to the past participle. It tells the reader that the change has happened and still holds: **சுற்றுலா பயணிகளின் வருகை அதிகரித்துள்ளது.** (Tourist arrivals have increased.) You already know அதிகரித்துக் கொண்டிருக்கிறது, “is going up”, for a change that is still in progress.",
    "Say when the change began. **அப்போதிருந்து** means “since then”, and **கடந்த … ஆண்டுகளில்** means “in the past … years”: **அப்போதிருந்து, சீனாவின் பொருளாதார அளவு 90 மடங்கு அதிகரித்துள்ளது.** (Since then, the size of China’s economy has grown by 90 times.) The multiple, மடங்கு, stands directly before the verb.",
    "A share uses **சதவீதம்**. Before a noun it becomes **சதவீத**: compare 34 சதவீதம் பேர் (34 per cent of people) and **முப்பது சதவீத** மச்சு பிச்சு (thirty per cent of Machu Picchu).",
    "Show how exact a figure is. **சுமார்** and **கிட்டத்தட்ட** mark an estimate; **குறைந்தது** marks a minimum. **இறப்பு எண்ணிக்கை குறைந்தது 15 ஆகும், இந்த எண்ணிக்கை உயரும் என்று எதிர்பார்க்கப்படுகிறது.** (The death toll is at least 15, and this figure is expected to rise.) The forecast is a future verb + என்று எதிர்பார்க்கப்படுகிறது. All these forms belong to written and broadcast Tamil."
   ],
   "ex": [
    [
     "சுற்றுலா பயணிகளின் வருகை அதிகரித்துள்ளது.",
     "cuṟṟulā payaṇikaḷiṉ varukai atikarittuḷḷatu. — Tourist arrivals have increased."
    ],
    [
     "அப்போதிருந்து, சீனாவின் பொருளாதார அளவு 90 மடங்கு அதிகரித்துள்ளது.",
     "appōtiruntu, cīṉāviṉ poruḷātāra aḷavu 90 maṭaṅku atikarittuḷḷatu. — Since then, the size of China’s economy has grown by 90 times."
    ],
    [
     "இறப்பு எண்ணிக்கை குறைந்தது 15 ஆகும், இந்த எண்ணிக்கை உயரும் என்று எதிர்பார்க்கப்படுகிறது.",
     "iṟappu eṇṇikkai kuṟaintatu 15 ākum, inta eṇṇikkai uyarum eṉṟu etirpārkkappaṭukiṟatu. — The death toll is at least 15, and this figure is expected to rise."
    ],
    [
     "இந்தக் கோளின் நதிகளிலிருந்து கடலில் கொட்டுவதில் ஒரு முழு 20 சதவீதத் தண்ணீர் அமேசானிலிருந்து வருகிறது.",
     "intak kōḷiṉ natikaḷiliruntu kaṭalil koṭṭuvatil oru muḻu 20 catavītat taṇṇīr amēcāṉiliruntu varukiṟatu. — Of what this planet’s rivers pour into the sea, a full 20 per cent of the water comes from the Amazon."
    ],
    [
     "கடந்த 20 ஆண்டுகளில், அப்டவுன் சார்லோட்டில் குழந்தைகளுக்கு ஏற்ற விருப்பங்களின் அளவு அதிவேகமாக வளர்ந்துள்ளது.",
     "kaṭanta 20 āṇṭukaḷil, apṭavuṉ cārlōṭṭil kuḻantaikaḷukku ēṟṟa viruppaṅkaḷiṉ aḷavu ativēkamāka vaḷarntuḷḷatu. — In the past 20 years, the number of options suitable for children in Uptown Charlotte has grown very fast."
    ]
   ],
   "drills": [
    [
     "Write in Tamil: Tourist arrivals have increased.",
     [
      "சுற்றுலா பயணிகளின் வருகை அதிகரித்துள்ளது."
     ]
    ],
    [
     "Write in Tamil: Since then, the size of China’s economy has grown by 90 times.",
     [
      "அப்போதிருந்து, சீனாவின் பொருளாதார அளவு 90 மடங்கு அதிகரித்துள்ளது."
     ]
    ],
    [
     "Write in Tamil: The price of eggs is going up. (still in progress)",
     [
      "முட்டைகளின் விலை அதிகரித்துக் கொண்டிருக்கிறது."
     ]
    ],
    [
     "Give one word: about, approximately (before a number)",
     [
      "சுமார்"
     ]
    ],
    [
     "Give one word: at least (before a number)",
     [
      "குறைந்தது"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "அறிக்கையில் என்ன எழுதலாம்?",
   "lines": [
    [
     "A",
     "சுற்றுலா பயணிகளின் வருகை பற்றி என்ன தெரியும்?",
     "cuṟṟulā payaṇikaḷiṉ varukai paṟṟi eṉṉa teriyum? — What do we know about tourist arrivals?"
    ],
    [
     "B",
     "கடந்த ஆண்டில் வருகை அதிகரித்துள்ளது.",
     "kaṭanta āṇṭil varukai atikarittuḷḷatu. — Arrivals have increased in the past year."
    ],
    [
     "A",
     "எவ்வளவு? சதவீதம் தெரியுமா?",
     "evvaḷavu? catavītam teriyumā? — By how much? Do you know the percentage?"
    ],
    [
     "B",
     "சுமார் இருபது சதவீதம்.",
     "cumār irupatu catavītam. — About twenty per cent."
    ],
    [
     "A",
     "அது உண்மையான எண்ணிக்கை, இல்லையா?",
     "atu uṇmaiyāṉa eṇṇikkai, illaiyā? — That is the actual figure, isn’t it?"
    ],
    [
     "B",
     "இல்லை, அது கிட்டத்தட்ட சரி. ஆனால் குறைந்தது பத்து சதவீதம் என்று சொல்லலாம்.",
     "illai, atu kiṭṭattaṭṭa cari. āṉāl kuṟaintatu pattu catavītam eṉṟu collalām. — No, it is nearly right. But we can say at least ten per cent."
    ],
    [
     "A",
     "இந்த எண்ணிக்கை மேலும் உயரும், இல்லையா?",
     "inta eṇṇikkai mēlum uyarum, illaiyā? — This figure will rise further, won’t it?"
    ],
    [
     "B",
     "ஆம், உயரும் என்று எதிர்பார்க்கப்படுகிறது. சுற்றுலா அதிவேகமாக வளர்ந்துள்ளது.",
     "ām, uyarum eṉṟu etirpārkkappaṭukiṟatu. cuṟṟulā ativēkamāka vaḷarntuḷḷatu. — Yes, it is expected to rise. Tourism has grown very fast."
    ]
   ],
   "qs": [
    {
     "q": "What is B’s estimate of the increase?",
     "a": [
      "about twenty per cent",
      "20 per cent",
      "twenty percent",
      "about 20%"
     ]
    },
    {
     "q": "What is the minimum figure B is ready to state?",
     "a": [
      "ten per cent",
      "at least ten per cent",
      "10%",
      "10 percent"
     ]
    }
   ]
  },
  "text": {
   "title": "எண்கள் சொல்வது என்ன? Figures in the news (sentences from FLORES-200, CC BY-SA 4.0)",
   "kind": "Article",
   "paras": [
    [
     "முதல் பொருளாதார சீர்திருத்தங்கள் டெங் சியாவோபிங் தலைமையில் அமைக்கப்பட்டன. அப்போதிருந்து, சீனாவின் பொருளாதார அளவு 90 மடங்கு அதிகரித்துள்ளது.",
     "mutal poruḷātāra cīrtiruttaṅkaḷ ṭeṅ ciyāvōpiṅ talaimaiyil amaikkappaṭṭaṉa. appōtiruntu, cīṉāviṉ poruḷātāra aḷavu 90 maṭaṅku atikarittuḷḷatu. — The first economic reforms were set up under the leadership of Deng Xiaoping. Since then, the size of China’s economy has grown by 90 times."
    ],
    [
     "இந்தக் கோளின் நதிகளிலிருந்து கடலில் கொட்டுவதில் ஒரு முழு 20 சதவீதத் தண்ணீர் அமேசானிலிருந்து வருகிறது.",
     "intak kōḷiṉ natikaḷiliruntu kaṭalil koṭṭuvatil oru muḻu 20 catavītat taṇṇīr amēcāṉiliruntu varukiṟatu. — Of what this planet’s rivers pour into the sea, a full 20 per cent of the water comes from the Amazon."
    ],
    [
     "ஏபியா சமோவாவின் தலைநகரம். இந்த நகரம் உபோலு தீவில் உள்ளது மற்றும் அதன் மக்கள் தொகை 40,000க்கும் குறைவாக இருக்கிறது.",
     "ēpiyā camōvāviṉ talainakaram. inta nakaram upōlu tīvil uḷḷatu maṟṟum ataṉ makkaḷ tokai 40,000kkum kuṟaivāka irukkiṟatu. — Apia is the capital of Samoa. The town is on the island of Upolu, and its population is less than 40,000."
    ]
   ],
   "qs": [
    {
     "q": "By how many times has China’s economy grown since the first reforms, according to the text?",
     "a": [
      "90 times",
      "90",
      "ninety"
     ]
    },
    {
     "q": "What share of the river water that reaches the sea comes from the Amazon?",
     "a": [
      "20 per cent",
      "20%",
      "twenty per cent"
     ]
    },
    {
     "q": "Is the population of Apia above or below 40,000?",
     "a": [
      "below",
      "under",
      "less than 40,000"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "வாருங்கள், வாங்க: formal written and informal spoken register",
  "goal": "Choose between written Tamil, polite spoken Tamil and very formal address, and switch between them within one task.",
  "can": [
   "I can match written forms to spoken ones: வேகமாக வாருங்கள் / வேகமா வாங்க.",
   "I can tell polite speech (-ங்க) from familiar speech (வா).",
   "I can use formal wording in a note or to a respected person: தங்களுடைய, தந்தையார், -அவும்."
  ],
  "words": [
   [
    "வேகமா",
    "quickly (spoken; written வேகமாக)",
    "adv",
    "vēkamā"
   ],
   [
    "வாங்க",
    "come (spoken, polite; written வாருங்கள்)",
    "v",
    "vāṅka"
   ],
   [
    "காட்டுங்க",
    "show (spoken, polite; written காட்டுங்கள்)",
    "v",
    "kāṭṭuṅka"
   ],
   [
    "இருக்கா",
    "is there? (spoken; written இருக்கிறதா)",
    "v",
    "irukkā"
   ],
   [
    "உங்க கிட்ட",
    "with you, you have (spoken; written உங்களிடம்)",
    "phrase",
    "uṅka kiṭṭa"
   ],
   [
    "இன்னிக்கு",
    "today (spoken; written இன்று)",
    "adv",
    "iṉṉikku"
   ],
   [
    "நம்மகிட்ட",
    "with us, we have (spoken; written நம்மிடம்)",
    "adv",
    "nammakiṭṭa"
   ],
   [
    "தெரியல",
    "does not seem; do not know (spoken; written தெரியவில்லை)",
    "v",
    "teriyala"
   ],
   [
    "மாதிரி",
    "like, as if (common in speech)",
    "particle",
    "mātiri"
   ],
   [
    "தங்களுடைய",
    "your (very formal)",
    "adj",
    "taṅkaḷuṭaiya"
   ],
   [
    "தந்தையார்",
    "father (respectful)",
    "n",
    "tantaiyār"
   ],
   [
    "பார்க்கவும்",
    "please see (written instruction)",
    "v",
    "pārkkavum"
   ],
   [
    "உடனே",
    "at once, immediately",
    "adv",
    "uṭaṉē"
   ],
   [
    "இறந்தார்",
    "he / she died (respectful, neutral)",
    "v",
    "iṟantār"
   ],
   [
    "காலமானார்",
    "he / she passed away (formal)",
    "v",
    "kālamāṉār"
   ]
  ],
  "grammar": {
   "title": "Switching register: written, polite spoken, very formal",
   "summary": "Writing has வேகமாக வாருங்கள்; polite speech has வேகமா வாங்க. (Come quickly.)",
   "body": [
    "Two choices are separate. The first is the channel: **written** or **spoken** Tamil. The second is **respect**: familiar or polite. “Come quickly” shows all four: **வேகமாக வா.** (written, familiar), **வேகமாக வாருங்கள்.** (written, polite), **வேகமா வா.** (spoken, familiar), **வேகமா வாங்க.** (spoken, polite). So spoken Tamil is not impolite: -ங்க is as respectful as -ங்கள்.",
    "Some regular shortenings: -ஆக → **-ஆ**, -ங்கள் → **-ங்க** (கருணை காட்டுங்கள் → **கருணை காட்டுங்க!**), -இல் → **-ல**, இருக்கிறதா → **இருக்கா**. A shop question has several of them: **இது உங்க கிட்ட சின்ன அளவுல இருக்கா?** (Do you have this in a smaller size?) In **டாம் ஒத்துக்கற மாதிரி தெரியல.** (Tom doesn’t seem to agree), தெரியல is the spoken form of தெரியவில்லை.",
    "Very formal address replaces உங்களுடைய with **தங்களுடைய** and அப்பா with **தந்தையார்**, and the verb takes -ஆர்கள் even for one person: **தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?** (How is your father?)",
    "A written note or sign gives instructions with **-அவும்**: **உடனே வந்து என்னைப் பார்க்கவும்.** (Come and see me at once.) It is correct on paper but cold if you say it to a guest.",
    "Choice of word also marks register. **இறந்தார்** states a death neutrally: **அவர் ஒசாகாவில் செவ்வாய் கிழமையன்று இறந்தார்.** (He died in Osaka on Tuesday.) Headlines and condolences prefer **காலமானார்** (passed away)."
   ],
   "ex": [
    [
     "வேகமாக வாருங்கள்.",
     "vēkamāka vāruṅkaḷ. — Come quickly. (written, polite)"
    ],
    [
     "வேகமா வாங்க.",
     "vēkamā vāṅka. — Come quickly. (spoken, polite)"
    ],
    [
     "இது உங்க கிட்ட சின்ன அளவுல இருக்கா?",
     "itu uṅka kiṭṭa ciṉṉa aḷavula irukkā? — Do you have this in a smaller size? (spoken, polite)"
    ],
    [
     "இன்னிக்கு நம்மகிட்ட நிறைய சாப்பாடு இருக்கு.",
     "iṉṉikku nammakiṭṭa niṟaiya cāppāṭu irukku. — Today we have a lot of food. (spoken)"
    ],
    [
     "தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?",
     "taṅkaḷuṭaiya tantaiyār eppaṭi irukkiṟārkaḷ? — How is your father? (very formal)"
    ],
    [
     "உடனே வந்து என்னைப் பார்க்கவும்.",
     "uṭaṉē vantu eṉṉaip pārkkavum. — Come and see me at once. (written instruction)"
    ]
   ],
   "drills": [
    [
     "Give the polite written form: Come quickly.",
     [
      "வேகமாக வாருங்கள்."
     ]
    ],
    [
     "Give the polite spoken form: Come quickly.",
     [
      "வேகமா வாங்க."
     ]
    ],
    [
     "Ask a shop assistant in spoken Tamil: Do you have this in a smaller size?",
     [
      "இது உங்க கிட்ட சின்ன அளவுல இருக்கா?"
     ]
    ],
    [
     "Ask a respected person very formally: How is your father?",
     [
      "தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?"
     ]
    ],
    [
     "Write an instruction for a note: Come and see me at once.",
     [
      "உடனே வந்து என்னைப் பார்க்கவும்."
     ]
    ],
    [
     "Say in spoken Tamil: Today we have a lot of food.",
     [
      "இன்னிக்கு நம்மகிட்ட நிறைய சாப்பாடு இருக்கு."
     ]
    ]
   ],
   "mistake": [
    "தங்களுடைய தந்தையார் எப்படி இருக்கான்?",
    "தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?",
    "Formal address must run through the whole sentence. After தந்தையார், a familiar spoken verb in -ஆன் is rude."
   ]
  },
  "dialogue": {
   "title": "கடையில்: one voice for the visitor, another for a friend",
   "lines": [
    [
     "A",
     "வணக்கம் ஐயா. உங்களை வரவேற்கிறோம். இங்கே அமருங்கள்.",
     "vaṇakkam aiyā. uṅkaḷai varavēṟkiṟōm. iṅkē amaruṅkaḷ. — Good day, sir. Welcome. Please sit here. (formal, to a guest)"
    ],
    [
     "B",
     "நன்றி. தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?",
     "naṉṟi. taṅkaḷuṭaiya tantaiyār eppaṭi irukkiṟārkaḷ? — Thank you. How is your father? (very formal)"
    ],
    [
     "A",
     "அவர்கள் நலம். உங்களுக்கு என்ன வேண்டும்?",
     "avarkaḷ nalam. uṅkaḷukku eṉṉa vēṇṭum? — He is well. What would you like? (formal)"
    ],
    [
     "B",
     "இன்னும் கொஞ்சம் பெரியதைக் காட்டுங்கள்.",
     "iṉṉum koñcam periyataik kāṭṭuṅkaḷ. — Please show me something a little larger. (formal)"
    ],
    [
     "A",
     "டாம், வேகமா வா! இது சின்ன அளவுல இருக்கு.",
     "ṭām, vēkamā vā! itu ciṉṉa aḷavula irukku. — Tom, come quickly! This is in a small size. (spoken, to a friend)"
    ],
    [
     "C",
     "சரி சரி! வரேன்.",
     "cari cari! varēṉ. — All right, all right! I’m coming. (spoken)"
    ],
    [
     "A",
     "மன்னிக்கவும் ஐயா. தயவுசெய்து காத்திருங்கள்.",
     "maṉṉikkavum aiyā. tayavuceytu kāttiruṅkaḷ. — I am sorry, sir. Please wait. (formal again)"
    ]
   ],
   "qs": [
    {
     "q": "Which two people get formal Tamil from each other: A and B, or A and C?",
     "a": [
      "A and B",
      "a and b"
     ]
    },
    {
     "q": "What does A ask the guest to do at the end?",
     "a": [
      "wait",
      "to wait",
      "please wait"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a busy clothes shop in Chennai. Speak to the assistant, an adult you do not know, and ask whether this comes in a smaller size. Use natural spoken Tamil.",
    "criteria": [
     "Uses spoken forms such as அளவுல and இருக்கா",
     "Uses the polite உங்க, not உன்",
     "Does not use written instructions in -அவும்"
    ],
    "model": [
     "வணக்கம். இது உங்க கிட்ட சின்ன அளவுல இருக்கா?",
     "vaṇakkam. itu uṅka kiṭṭa ciṉṉa aḷavula irukkā? — Hello. Do you have this in a smaller size?"
    ],
    "evidence": [
     "இது உங்க கிட்ட சின்ன அளவுல இருக்கா?",
     "itu uṅka kiṭṭa ciṉṉa aḷavula irukkā? — Do you have this in a smaller size?"
    ]
   },
   {
    "prompt": "At an official function you meet the elderly head of an institution, whom you respect highly. Greet her and ask after her father in very formal Tamil.",
    "criteria": [
     "Uses தங்களுடைய, not உன் or உங்க",
     "Says தந்தையார், not அப்பா",
     "Keeps the respectful verb ending -ஆர்கள்"
    ],
    "model": [
     "வணக்கம். தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?",
     "vaṇakkam. taṅkaḷuṭaiya tantaiyār eppaṭi irukkiṟārkaḷ? — Good day. How is your father?"
    ],
    "evidence": [
     "தங்களுடைய தந்தையார் எப்படி இருக்கிறார்கள்?",
     "taṅkaḷuṭaiya tantaiyār eppaṭi irukkiṟārkaḷ? — How is your father?"
    ]
   },
   {
    "prompt": "An older guest is standing outside your house and it has started to rain. Call to him to come quickly. Then give the same message as you would write it in a polite text in standard Tamil.",
    "criteria": [
     "The call uses spoken polite வாங்க, not வா",
     "The written message uses வேகமாக and வாருங்கள்",
     "Both versions stay respectful"
    ],
    "model": [
     "வேகமா வாங்க! வேகமாக வாருங்கள்.",
     "vēkamā vāṅka! vēkamāka vāruṅkaḷ. — Come quickly! (spoken) Come quickly. (written)"
    ],
    "evidence": [
     "வேகமாக வாருங்கள்.",
     "vēkamāka vāruṅkaḷ. — Come quickly. (written, polite)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "நடந்ததாகக் கூறப்படுகிறது: reporting at a distance with -ஆக",
  "goal": "Pass on statements in news style without vouching for them, and say who made them.",
  "can": [
   "I can turn a statement into a report with -தாக / -வதாக + கூறு, தெரிவி, அறிவி.",
   "I can leave out the source with கூறப்படுகிறது and தெரிவிக்கப்பட்டுள்ளது.",
   "I can keep a reported claim apart from a confirmed fact."
  ],
  "words": [
   [
    "நடந்ததாக",
    "(said) that it happened",
    "v",
    "naṭantatāka"
   ],
   [
    "இருப்பதாக",
    "(said) that there is, that it is",
    "v",
    "iruppatāka"
   ],
   [
    "தெரிவித்தன",
    "they (organisations) reported",
    "v",
    "terivittaṉa"
   ],
   [
    "அறிவித்தார்",
    "he / she announced",
    "v",
    "aṟivittār"
   ],
   [
    "செய்தி நிறுவனங்கள்",
    "news organisations",
    "phrase",
    "ceyti niṟuvaṉaṅkaḷ"
   ],
   [
    "உள்ளூர்",
    "local",
    "adj",
    "uḷḷūr"
   ],
   [
    "தீயணைப்பு வாகனம்",
    "fire engine",
    "phrase",
    "tīyaṇaippu vākaṉam"
   ],
   [
    "நபர்",
    "person, individual",
    "n",
    "napar"
   ],
   [
    "கூட்டம்",
    "crowd; meeting",
    "n",
    "kūṭṭam"
   ],
   [
    "வாகனம்",
    "vehicle",
    "n",
    "vākaṉam"
   ],
   [
    "கைது",
    "arrest",
    "n",
    "kaitu"
   ],
   [
    "நடவடிக்கை",
    "action, measure",
    "n",
    "naṭavaṭikkai"
   ],
   [
    "அதிகாரப்பூர்வமாக",
    "officially",
    "adv",
    "atikārappūrvamāka"
   ],
   [
    "உறுதி செய்",
    "confirm, make sure",
    "v",
    "uṟuti cey"
   ],
   [
    "தீ விபத்து",
    "fire accident",
    "phrase",
    "tī vipattu"
   ],
   [
    "போலீஸ்",
    "police",
    "n",
    "pōlīs"
   ]
  ],
  "grammar": {
   "title": "Reports in -தாக: … கூறினார், … கூறப்படுகிறது",
   "summary": "Verbal noun in -அது + -ஆக + a verb of saying: அவர், தான் வைஃபை கதவு அறிவிப்பு மணியை உருவாக்கியதாகக் கூறினார். (He said that he had created a WiFi doorbell.)",
   "body": [
    "With என்று you can quote a speaker’s words as they were. News Tamil often prefers **-ஆக** on a verbal noun: உருவாக்கியது → **உருவாக்கியதாக**. It summarises what was claimed: **அவர், தான் வைஃபை கதவு அறிவிப்பு மணியை உருவாக்கியதாகக் கூறினார்.** (He said that he had created a WiFi doorbell.) The reported speaker is **தான்**, “himself”, not நான்.",
    "The verbal noun shows time. Past **-அதாக**: நடந்ததாக (that it happened), கவிழ்ந்ததாக (that it overturned). Present state **இருப்பதாக**: that there is. Plan or future **-போவதாக**: **சேரப்போவதாக** அறிவித்தார் (announced that it was going to join).",
    "Name the source as the subject: **உள்ளூர் செய்தி நிறுவனங்கள் தெரிவித்தன** (local news organisations reported). Without a source, use the passive. **கூறப்படுகிறது** keeps the claim at arm’s length, like “allegedly”: **அந்த நபர், வெடிகுண்டுகள் உள்ள ஒரு மூன்று சக்கர வாகனத்தை ஒரு கூட்டத்தில் ஓட்டிவந்ததாகக் கூறப்படுகிறது.** (The man allegedly drove a three-wheeler with bombs in it into a crowd.)",
    "Use **உறுதி செய்யப்பட்டுள்ளது** (has been confirmed) only when someone has checked the fact. Compare the neutral **தெரிவிக்கப்பட்டுள்ளது** (has been reported). This is written and broadcast style; in conversation, people use என்று or spoken -னு."
   ],
   "ex": [
    [
     "அவர், தான் வைஃபை கதவு அறிவிப்பு மணியை உருவாக்கியதாகக் கூறினார்.",
     "avar, tāṉ vaiḵpai katavu aṟivippu maṇiyai uruvākkiyatākak kūṟiṉār. — He said that he had created a WiFi doorbell."
    ],
    [
     "தீயை அணைக்கச் சென்ற விமான நிலைய தீயணைப்பு வாகனம் கவிழ்ந்ததாக உள்ளூர் செய்தி நிறுவனங்கள் தெரிவித்தன.",
     "tīyai aṇaikkac ceṉṟa vimāṉa nilaiya tīyaṇaippu vākaṉam kaviḻntatāka uḷḷūr ceyti niṟuvaṉaṅkaḷ terivittaṉa. — Local news organisations reported that an airport fire engine on its way to put out the fire had overturned."
    ],
    [
     "அந்த நபர், வெடிகுண்டுகள் உள்ள ஒரு மூன்று சக்கர வாகனத்தை ஒரு கூட்டத்தில் ஓட்டிவந்ததாகக் கூறப்படுகிறது.",
     "anta napar, veṭikuṇṭukaḷ uḷḷa oru mūṉṟu cakkara vākaṉattai oru kūṭṭattil ōṭṭivantatākak kūṟappaṭukiṟatu. — The man allegedly drove a three-wheeler with bombs in it into a crowd."
    ],
    [
     "அந்த உடல் அங்கேயே ஒருநாள் முழுவதும் இருந்ததாக போலீஸ் தரப்பில் கூறப்பட்டது.",
     "anta uṭal aṅkēyē orunāḷ muḻuvatum iruntatāka pōlīs tarappil kūṟappaṭṭatu. — The police side said that the body had been there for a whole day."
    ],
    [
     "இன்றைய கைது நடவடிக்கையை உறுதிப்படுத்தியதைத் தவிர, அதிகாரிகள் அதிகாரப்பூர்வமாக எதையும் கூறவில்லை.",
     "iṉṟaiya kaitu naṭavaṭikkaiyai uṟutippaṭuttiyatait tavira, atikārikaḷ atikārappūrvamāka etaiyum kūṟavillai. — Apart from confirming today’s arrest, the authorities said nothing officially."
    ]
   ],
   "drills": [
    [
     "Write in news style: He said that he had created a WiFi doorbell. (Use தான்.)",
     [
      "அவர், தான் வைஃபை கதவு அறிவிப்பு மணியை உருவாக்கியதாகக் கூறினார்."
     ]
    ],
    [
     "Write in Tamil: The cause of the fire accident is not known.",
     [
      "தீ விபத்துக்கான காரணம் தெரியவில்லை."
     ]
    ],
    [
     "Give the closing verb that means “it is said, allegedly”.",
     [
      "கூறப்படுகிறது"
     ]
    ],
    [
     "Turn நடந்தது (it happened) into the report form: “(said) that it happened”.",
     [
      "நடந்ததாக"
     ]
    ],
    [
     "Write in Tamil: Local news organisations reported. (Use தெரிவித்தன.)",
     [
      "உள்ளூர் செய்தி நிறுவனங்கள் தெரிவித்தன."
     ]
    ]
   ],
   "mistake": [
    "அவர், நான் உருவாக்கியதாகக் கூறினார்.",
    "அவர், தான் உருவாக்கியதாகக் கூறினார்.",
    "In a -தாக report the speaker is summarised, not quoted. If the claim is about himself, use தான்; நான் would mean the person who writes the report."
   ]
  },
  "dialogue": {
   "title": "செய்தி உண்மையா?",
   "lines": [
    [
     "A",
     "தீ விபத்து பற்றிய செய்தி உங்களுக்குத் தெரியுமா?",
     "tī vipattu paṟṟiya ceyti uṅkaḷukkut teriyumā? — Do you know the news about the fire?"
    ],
    [
     "B",
     "ஆம். உள்ளூர் செய்தி நிறுவனங்கள் கூறுவது என்ன?",
     "ām. uḷḷūr ceyti niṟuvaṉaṅkaḷ kūṟuvatu eṉṉa? — Yes. What do the local news organisations say?"
    ],
    [
     "A",
     "ஒரு தீயணைப்பு வாகனம் கவிழ்ந்ததாக கூறப்படுகிறது.",
     "oru tīyaṇaippu vākaṉam kaviḻntatāka kūṟappaṭukiṟatu. — A fire engine is said to have overturned."
    ],
    [
     "B",
     "அதிகாரிகள் அதை உறுதி செய்ய வேண்டும், இல்லையா?",
     "atikārikaḷ atai uṟuti ceyya vēṇṭum, illaiyā? — The authorities have to confirm it, don’t they?"
    ],
    [
     "A",
     "ஆம். ஆனால் அதிகாரிகள் அதிகாரப்பூர்வமாக எதையும் கூறவில்லை.",
     "ām. āṉāl atikārikaḷ atikārappūrvamāka etaiyum kūṟavillai. — Yes. But the authorities have said nothing officially."
    ],
    [
     "B",
     "விபத்துக்கான காரணம் என்ன?",
     "vipattukkāṉa kāraṇam eṉṉa? — What was the cause of the accident?"
    ],
    [
     "A",
     "தீ விபத்துக்கான காரணம் தெரியவில்லை.",
     "tī vipattukkāṉa kāraṇam teriyavillai. — The cause of the fire is not known."
    ],
    [
     "B",
     "அப்படியென்றால் நாம் “கூறப்படுகிறது” என்று சொல்ல வேண்டும்.",
     "appaṭiyeṉṟāl nām “kūṟappaṭukiṟatu” eṉṟu colla vēṇṭum. — In that case we must say “it is said”."
    ]
   ],
   "qs": [
    {
     "q": "What is said to have overturned?",
     "a": [
      "a fire engine",
      "fire engine",
      "the fire engine"
     ]
    },
    {
     "q": "Why must they use “it is said”?",
     "a": [
      "it is not confirmed",
      "the authorities have not confirmed it",
      "nothing is official"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "இச்சம்பவம், இவ்வாறு: linking sentences and paragraphs",
  "goal": "Refer back to what you have just said with compact written forms instead of repeating it.",
  "can": [
   "I can fuse இந்த and அந்த with a noun: இச்சம்பவம், இப்பகுதி, அச்சிறுவர்கள்.",
   "I can refer back with இவ்வாறு, அத்தகைய, முந்தைய and இதனால்.",
   "I can write a short, well-linked report."
  ],
  "words": [
   [
    "சம்பவம்",
    "incident, event",
    "n",
    "campavam"
   ],
   [
    "இச்சம்பவம்",
    "this incident (written)",
    "n",
    "iccampavam"
   ],
   [
    "இப்பகுதியில்",
    "in this area (written)",
    "adv",
    "ippakutiyil"
   ],
   [
    "இக்கோட்பாடு",
    "this theory (written)",
    "n",
    "ikkōṭpāṭu"
   ],
   [
    "கூற்று",
    "claim, statement",
    "n",
    "kūṟṟu"
   ],
   [
    "முரணானது",
    "contradictory, in conflict (with)",
    "adj",
    "muraṇāṉatu"
   ],
   [
    "சந்திரன்",
    "moon",
    "n",
    "cantiraṉ"
   ],
   [
    "முற்றிலும்",
    "completely",
    "adv",
    "muṟṟilum"
   ],
   [
    "இவ்வாறு",
    "thus, in this way",
    "adv",
    "ivvāṟu"
   ],
   [
    "அத்தகைய",
    "such, of that kind",
    "adj",
    "attakaiya"
   ],
   [
    "முந்தைய",
    "previous, earlier",
    "adj",
    "muntaiya"
   ],
   [
    "இதனால்",
    "because of this, as a result",
    "conj",
    "itaṉāl"
   ],
   [
    "அந்தச் சமயத்தில்",
    "at that time",
    "phrase",
    "antac camayattil"
   ],
   [
    "சட்டம்",
    "law",
    "n",
    "caṭṭam"
   ],
   [
    "குடியிருப்பு",
    "residence, housing",
    "n",
    "kuṭiyiruppu"
   ],
   [
    "வெளியேற்றப்பட்டனர்",
    "they were evacuated",
    "v",
    "veḷiyēṟṟappaṭṭaṉar"
   ]
  ],
  "grammar": {
   "title": "Reference: இ-, அ- + noun, இவ்வாறு, அத்தகைய",
   "summary": "இந்த + சம்பவம் fuses into இச்சம்பவம் (this incident) and points back to the sentence before.",
   "body": [
    "Formal writing shortens இந்த and அந்த to **இ-** and **அ-** and doubles the first consonant of the noun: சம்பவம் → **இச்சம்பவம்**, கோட்பாடு → **இக்கோட்பாடு**, பகுதியில் → **இப்பகுதியில்**, சிறுவர்கள் → **அச்சிறுவர்கள்**. The meaning does not change: **அச்சிறுவர்கள் பள்ளிக்குச் செல்லவில்லை.** (Those children did not go to school.)",
    "The form is most useful in a second sentence. First you name an event; then இச்சம்பவம் carries it on: **இச்சம்பவம் குறித்து விசாரணை நடத்தி வருவதாகவும் US கடற்படை கூறியது.** (The US Navy also said that it was investigating this incident.)",
    "To point back to a whole idea, use **இவ்வாறு** (thus): **இவ்வாறு, பென்சில் தயாரித்து வெளிவந்த காலத்தில் பல மக்களுக்கு ஒரு நல்ல நண்பராக இருந்தது.** (Thus, when it came out, the pencil was a good friend to many people.) **அத்தகைய** means “of the kind just mentioned”: அத்தகைய சட்டத்தைக் கொண்ட பல நாடுகளில் (in many countries with such a law).",
    "**முந்தைய** points to something earlier, for example முந்தைய அறிக்கைகள் (the earlier reports), and **இதனால்** links a result to the sentence before it. In conversation, people say இந்த சம்பவம் as two words; the fused forms belong to written and formal Tamil."
   ],
   "ex": [
    [
     "அச்சிறுவர்கள் பள்ளிக்குச் செல்லவில்லை.",
     "acciṟuvarkaḷ paḷḷikkuc cellavillai. — Those children did not go to school."
    ],
    [
     "இச்சம்பவம் குறித்து விசாரணை நடத்தி வருவதாகவும் US கடற்படை கூறியது.",
     "iccampavam kuṟittu vicāraṇai naṭatti varuvatākavum US kaṭaṟpaṭai kūṟiyatu. — The US Navy also said that it was investigating this incident."
    ],
    [
     "இக்கோட்பாடு சந்திரன் புவியியல் செயல்களில் இருந்து முற்றிலும் விலகியுள்ளது என்ற கூற்றுக்கு முரணானது.",
     "ikkōṭpāṭu cantiraṉ puviyiyal ceyalkaḷil iruntu muṟṟilum vilakiyuḷḷatu eṉṟa kūṟṟukku muraṇāṉatu. — This theory contradicts the claim that the moon is completely free of geological activity."
    ],
    [
     "இவ்வாறு, பென்சில் தயாரித்து வெளிவந்த காலத்தில் பல மக்களுக்கு ஒரு நல்ல நண்பராக இருந்தது.",
     "ivvāṟu, peṉcil tayārittu veḷivanta kālattil pala makkaḷukku oru nalla naṇparāka iruntatu. — Thus, when it was made and came out, the pencil was a good friend to many people."
    ],
    [
     "அத்தகைய சட்டத்தைக் கொண்ட பல நாடுகளில், உள்ளூர் ஹோட்டல்கள் பதிவைக் கையாளும் (கேட்பதை உறுதிசெய்க).",
     "attakaiya caṭṭattaik koṇṭa pala nāṭukaḷil, uḷḷūr hōṭṭalkaḷ pativaik kaiyāḷum (kēṭpatai uṟuticeyka). — In many countries with such a law, local hotels will handle the registration (make sure to ask)."
    ],
    [
     "அந்தச் சமயத்தில், கிட்டத்தட்ட குடியிருப்புகளைச் சேர்ந்த 100 பேர் இப்பகுதியில் இருந்து வெளியேற்றப்பட்டனர்.",
     "antac camayattil, kiṭṭattaṭṭa kuṭiyiruppukaḷaic cērnta 100 pēr ippakutiyil iruntu veḷiyēṟṟappaṭṭaṉar. — At that time, nearly 100 people from the residences were evacuated from this area."
    ]
   ],
   "drills": [
    [
     "Fuse into one formal word: இந்த + சம்பவம்",
     [
      "இச்சம்பவம்"
     ]
    ],
    [
     "Fuse into one formal word: இந்த + கோட்பாடு",
     [
      "இக்கோட்பாடு"
     ]
    ],
    [
     "Write in formal Tamil: Those children did not go to school.",
     [
      "அச்சிறுவர்கள் பள்ளிக்குச் செல்லவில்லை."
     ]
    ],
    [
     "Write in formal Tamil: These cows look bored.",
     [
      "இப்பசுக்கள் சலிப்படைந்து காணப்படுகின்றன."
     ]
    ],
    [
     "Give one word that means “thus, in this way”.",
     [
      "இவ்வாறு"
     ]
    ]
   ],
   "mistake": [
    "இந்த இச்சம்பவம்",
    "இச்சம்பவம்",
    "The இ- already means “this”. Do not add இந்த as well."
   ]
  },
  "dialogue": {
   "title": "அறிக்கையை மாற்றலாம்",
   "lines": [
    [
     "A",
     "என் அறிக்கை எப்படி இருக்கிறது?",
     "eṉ aṟikkai eppaṭi irukkiṟatu? — How is my report?"
    ],
    [
     "B",
     "நன்றாக இருக்கிறது. ஆனால் “இந்த சம்பவம்” என்பது பல முறை வருகிறது.",
     "naṉṟāka irukkiṟatu. āṉāl “inta campavam” eṉpatu pala muṟai varukiṟatu. — It is good. But “this incident” comes up many times."
    ],
    [
     "A",
     "அதை எப்படி மாற்றலாம்?",
     "atai eppaṭi māṟṟalām? — How can I change it?"
    ],
    [
     "B",
     "இரண்டாவது முறை “இச்சம்பவம்” என்று சொல்லலாம்.",
     "iraṇṭāvatu muṟai “iccampavam” eṉṟu collalām. — The second time, you can say இச்சம்பவம்."
    ],
    [
     "A",
     "என் அறிக்கை முந்தைய அறிக்கைகளுக்கு முரணானது, இல்லையா?",
     "eṉ aṟikkai muntaiya aṟikkaikaḷukku muraṇāṉatu, illaiyā? — My report contradicts the earlier reports, doesn’t it?"
    ],
    [
     "B",
     "ஆம். இதனால் குழப்பம் ஏற்படும்.",
     "ām. itaṉāl kuḻappam ēṟpaṭum. — Yes. Because of this, there will be confusion."
    ],
    [
     "A",
     "சரி, இப்போது அதை மாற்ற வேண்டும்.",
     "cari, ippōtu atai māṟṟa vēṇṭum. — All right, I must change it now."
    ]
   ],
   "qs": [
    {
     "q": "What should A use the second time?",
     "a": [
      "இச்சம்பவம்",
      "iccampavam",
      "this incident (fused form)",
      "this incident"
     ]
    },
    {
     "q": "What does the new report contradict?",
     "a": [
      "the earlier reports",
      "earlier reports",
      "previous reports",
      "the previous report"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report (80–120 words) about an accident or fire in your area. Say what happened, who was moved out, what is known about the cause, and what the authorities have said. Link every sentence to the one before it.",
   "sub": "At least one fused form (இச்சம்பவம், இப்பகுதியில்), one time link (அந்தச் சமயத்தில்), one result link (இதனால்) and one report with கூறப்படுகிறது or கூறினார்.",
   "use": [
    "இச்சம்பவம்",
    "இப்பகுதியில்",
    "இதனால்"
   ],
   "model": [
    "நேற்று இரவு சுமார் பத்து மணிக்கு நகரத்தின் பழைய சந்தையில் ஒரு தீ விபத்து ஏற்பட்டது. இந்தத் தீ முதலில் ஒரு கடையில் தொடங்கியது என்று கூறப்படுகிறது. அங்கிருந்து அது அருகிலுள்ள மூன்று கடைகளுக்கு வேகமாகப் பரவியது. இதனால் பல வீடுகளில் மின்சாரம் துண்டிக்கப்பட்டது. அந்தச் சமயத்தில், சுமார் 100 பேர் இப்பகுதியில் இருந்து வெளியேற்றப்பட்டனர். அவர்கள் அனைவரும் அருகிலுள்ள ஒரு பள்ளியில் தங்க வைக்கப்பட்டனர். அதே நேரத்தில், தீயணைப்பு வீரர்கள் விரைவாக வந்து தீயை அணைக்க முயன்றனர். மூன்று மணி நேரத்திற்குப் பிறகு அவர்கள் தீயைக் கட்டுப்பாட்டுக்குள் கொண்டு வந்தனர். இவ்வாறு ஒரு பெரிய ஆபத்து தவிர்க்கப்பட்டது. எனினும், இச்சம்பவத்தில் இரண்டு பேர் காயம் அடைந்தனர்; அவர்கள் மருத்துவமனையில் சிகிச்சை பெற்று வருகிறார்கள். தீ விபத்துக்கான காரணம் இன்னும் தெரியவில்லை என்றும், இச்சம்பவம் குறித்து விசாரணை நடத்தி வருவதாகவும் அதிகாரிகள் கூறினர். இந்த விசாரணை முடியும் வரை, சந்தை மூடப்பட்டிருக்கும் என்றும் அவர்கள் தெரிவித்தனர்.",
    "The model names the event once and then carries it through with இதனால், அந்தச் சமயத்தில், இப்பகுதியில், இவ்வாறு and இச்சம்பவம்; sources are reported with கூறப்படுகிறது, என்றும் and -தாக. The fire and its figures are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "என்பது … ஆகும்: defining and classifying in academic Tamil",
  "goal": "Define a term, say which class it belongs to and what sets it apart, in academic style.",
  "can": [
   "I can define with X என்பது … ஆகும்.",
   "I can say what something is based on or regarded as: அடிப்படையாகக் கொண்ட, -ஆகக் கருதப்படுகிறது.",
   "I can introduce a point with யாதெனில்."
  ],
  "words": [
   [
    "கறி",
    "curry",
    "n",
    "kaṟi"
   ],
   [
    "இறைச்சி",
    "meat",
    "n",
    "iṟaicci"
   ],
   [
    "மூலிகைகள்",
    "herbs",
    "n",
    "mūlikaikaḷ"
   ],
   [
    "அடிப்படையாகக் கொண்ட",
    "based on",
    "phrase",
    "aṭippaṭaiyākak koṇṭa"
   ],
   [
    "உயிரணு",
    "cell (biology)",
    "n",
    "uyiraṇu"
   ],
   [
    "உயிரினம்",
    "organism, living being",
    "n",
    "uyiriṉam"
   ],
   [
    "அலகு",
    "unit",
    "n",
    "alaku"
   ],
   [
    "உறுப்பு",
    "organ, part of the body",
    "n",
    "uṟuppu"
   ],
   [
    "இரத்த ஓட்டம்",
    "circulation of the blood",
    "phrase",
    "iratta ōṭṭam"
   ],
   [
    "ஆற்றல்",
    "energy, power",
    "n",
    "āṟṟal"
   ],
   [
    "கண்ணுக்குத் தெரியாத",
    "invisible",
    "phrase",
    "kaṇṇukkut teriyāta"
   ],
   [
    "பிரபஞ்சம்",
    "universe",
    "n",
    "pirapañcam"
   ],
   [
    "தொடர்ச்சியாக",
    "continuously",
    "adv",
    "toṭarcciyāka"
   ],
   [
    "குறைபாடு",
    "defect, disadvantage",
    "n",
    "kuṟaipāṭu"
   ],
   [
    "யாதெனில்",
    "is that …, namely (formal)",
    "conj",
    "yāteṉil"
   ],
   [
    "கருதப்படுகிறது",
    "is regarded, is considered",
    "v",
    "karutappaṭukiṟatu"
   ]
  ],
  "grammar": {
   "title": "Definitions: என்பது, ஆகும், யாதெனில்",
   "summary": "X என்பது … ஆகும் is the frame of a definition: “X is …”.",
   "body": [
    "Everyday Tamil needs no verb “to be”. A definition adds two markers: **என்பது** after the term, “what is called X”, and **ஆகும்** (or joined **-ஆகும்**) at the end: **ஒரு உயிரணு என்பது ஒரு வாழும் உயிரினத்தின் மிகச்சிறிய கட்டமைப்பு மற்றும் செயல்பாட்டு அலகு ஆகும்.** (A cell is the smallest structural and functional unit of a living organism.)",
    "The details that set the thing apart come **before** the class noun, because Tamil relative clauses precede the noun. In **கறி என்பது இறைச்சி அல்லது காய்கறிகளுடன், மூலிகைகள் மற்றும் மசாலாப் பொருட்களை அடிப்படையாகக் கொண்ட ஒரு உணவாகும்.** the class noun உணவு (dish) comes at the very end. Read such a sentence from the end backwards.",
    "To report how something is classified, put **-ஆக** on the class and add **கருதப்படுகிறது**: **மடகாஸ்கர் மிகப்பெரியது, வனவிலங்குகளுக்கென்று வரும் நிலையில், இது ஒரு தனிக்கண்டமாக கருதப்படுகிறது.** (Madagascar is very large and, when it comes to wildlife, is regarded as a continent of its own.)",
    "**யாதெனில்** announces a point: “… is this, that”: **பெரிதாக்கு லென்சுகளின் மற்றொரு குறைபாடு யாதெனில் லென்சுகளின் அதிகபட்ச இடைவெளி (வேகம்) பொதுவாக குறைவாக உள்ளது.** (Another disadvantage of zoom lenses is that their maximum aperture is usually lower.) It belongs to formal writing and lectures, not to conversation."
   ],
   "ex": [
    [
     "கறி என்பது இறைச்சி அல்லது காய்கறிகளுடன், மூலிகைகள் மற்றும் மசாலாப் பொருட்களை அடிப்படையாகக் கொண்ட ஒரு உணவாகும்.",
     "kaṟi eṉpatu iṟaicci allatu kāykaṟikaḷuṭaṉ, mūlikaikaḷ maṟṟum macālāp poruṭkaḷai aṭippaṭaiyākak koṇṭa oru uṇavākum. — A curry is a dish based on herbs and spices, with meat or vegetables."
    ],
    [
     "ஒரு உயிரணு என்பது ஒரு வாழும் உயிரினத்தின் மிகச்சிறிய கட்டமைப்பு மற்றும் செயல்பாட்டு அலகு ஆகும்.",
     "oru uyiraṇu eṉpatu oru vāḻum uyiriṉattiṉ mikacciṟiya kaṭṭamaippu maṟṟum ceyalpāṭṭu alaku ākum. — A cell is the smallest structural and functional unit of a living organism."
    ],
    [
     "இரத்த ஓட்ட மண்டலத்தின் முக்கிய உறுப்பு இதயம் ஆகும், இது இரத்தத்தை உடலுக்குள் அனுப்புகிறது.",
     "iratta ōṭṭa maṇṭalattiṉ mukkiya uṟuppu itayam ākum, itu irattattai uṭalukkuḷ aṉuppukiṟatu. — The main organ of the circulatory system is the heart, which sends blood through the body."
    ],
    [
     "இருண்ட ஆற்றல் என்பது முற்றிலும் கண்ணுக்குத் தெரியாத சக்தியாகும், இது தொடர்ச்சியாகப் பிரபஞ்சத்தின் மீது செயல்படுகிறது.",
     "iruṇṭa āṟṟal eṉpatu muṟṟilum kaṇṇukkut teriyāta caktiyākum, itu toṭarcciyākap pirapañcattiṉ mītu ceyalpaṭukiṟatu. — Dark energy is a completely invisible force that acts continuously on the universe."
    ],
    [
     "மடகாஸ்கர் மிகப்பெரியது, வனவிலங்குகளுக்கென்று வரும் நிலையில், இது ஒரு தனிக்கண்டமாக கருதப்படுகிறது.",
     "maṭakāskar mikapperiyatu, vaṉavilaṅkukaḷukkeṉṟu varum nilaiyil, itu oru taṉikkaṇṭamāka karutappaṭukiṟatu. — Madagascar is very large and, when it comes to wildlife, is regarded as a continent of its own."
    ],
    [
     "பெரிதாக்கு லென்சுகளின் மற்றொரு குறைபாடு யாதெனில் லென்சுகளின் அதிகபட்ச இடைவெளி (வேகம்) பொதுவாக குறைவாக உள்ளது.",
     "peritākku leṉcukaḷiṉ maṟṟoru kuṟaipāṭu yāteṉil leṉcukaḷiṉ atikapaṭca iṭaiveḷi (vēkam) potuvāka kuṟaivāka uḷḷatu. — Another disadvantage of zoom lenses is that the maximum aperture (the speed) of the lenses is usually lower."
    ]
   ],
   "drills": [
    [
     "Give the word that follows the term in a definition: X ____ … ஆகும்.",
     [
      "என்பது"
     ]
    ],
    [
     "Write in academic Tamil: A curry is a dish based on herbs and spices, with meat or vegetables. (Start with கறி என்பது இறைச்சி.)",
     [
      "கறி என்பது இறைச்சி அல்லது காய்கறிகளுடன், மூலிகைகள் மற்றும் மசாலாப் பொருட்களை அடிப்படையாகக் கொண்ட ஒரு உணவாகும்."
     ]
    ],
    [
     "Give the formal word that means “… is that” and introduces a point.",
     [
      "யாதெனில்"
     ]
    ],
    [
     "Write in Tamil: The Pamban bridge is a railway bridge. (Use இரயில்வே மேம்பாலம் and ஆகும்.)",
     [
      "பாம்பன் பாலம் ஒரு இரயில்வே மேம்பாலம் ஆகும்."
     ]
    ],
    [
     "Give the verb that means “is regarded (as)”.",
     [
      "கருதப்படுகிறது"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "வகுப்பில்: what is a cell?",
   "lines": [
    [
     "A",
     "உயிரணு என்பது என்ன?",
     "uyiraṇu eṉpatu eṉṉa? — What is a cell?"
    ],
    [
     "B",
     "அது உயிரினத்தின் மிகச்சிறிய அலகு ஆகும்.",
     "atu uyiriṉattiṉ mikacciṟiya alaku ākum. — It is the smallest unit of an organism."
    ],
    [
     "A",
     "சரி. இரத்த ஓட்ட மண்டலத்தின் முக்கிய உறுப்பு எது?",
     "cari. iratta ōṭṭa maṇṭalattiṉ mukkiya uṟuppu etu? — Good. What is the main organ of the circulatory system?"
    ],
    [
     "B",
     "இதயம் ஆகும். இது இரத்தத்தை உடலுக்குள் அனுப்புகிறது.",
     "itayam ākum. itu irattattai uṭalukkuḷ aṉuppukiṟatu. — It is the heart. It sends blood through the body."
    ],
    [
     "A",
     "இருண்ட ஆற்றல் என்பது என்ன?",
     "iruṇṭa āṟṟal eṉpatu eṉṉa? — What is dark energy?"
    ],
    [
     "B",
     "அது கண்ணுக்குத் தெரியாத சக்தியாகும்.",
     "atu kaṇṇukkut teriyāta caktiyākum. — It is an invisible force."
    ],
    [
     "A",
     "சரி. அது எதன் மீது செயல்படுகிறது?",
     "cari. atu etaṉ mītu ceyalpaṭukiṟatu? — Good. What does it act on?"
    ],
    [
     "B",
     "அது தொடர்ச்சியாகப் பிரபஞ்சத்தின் மீது செயல்படுகிறது.",
     "atu toṭarcciyākap pirapañcattiṉ mītu ceyalpaṭukiṟatu. — It acts continuously on the universe."
    ]
   ],
   "qs": [
    {
     "q": "What does the heart send through the body?",
     "a": [
      "blood"
     ]
    },
    {
     "q": "What is dark energy, according to B?",
     "a": [
      "an invisible force",
      "invisible force",
      "a force that cannot be seen"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "கொட்டிவிட்டது: what விடு, கொள் and போ add",
  "goal": "Catch and use the shade of meaning that a helper verb gives a story: over and done, for oneself, gone for good.",
  "can": [
   "I can mark an action as complete, sometimes with regret or relief, with -விடு.",
   "I can mark an action that returns to the doer with -கொள்.",
   "I can mark loss or an unwelcome change with -போ, and read a short comic story."
  ],
  "words": [
   [
    "ஆகிவிட்டார்",
    "he / she has become (respectful)",
    "v",
    "ākiviṭṭār"
   ],
   [
    "கொட்டிவிட்டது",
    "it all fell out",
    "v",
    "koṭṭiviṭṭatu"
   ],
   [
    "சென்றுவிட்டது",
    "it went off, it has gone",
    "v",
    "ceṉṟuviṭṭatu"
   ],
   [
    "கற்றுக்கொண்டேன்",
    "I learnt",
    "v",
    "kaṟṟukkoṇṭēṉ"
   ],
   [
    "படுத்துக் கொண்டாள்",
    "she lay down",
    "phrase",
    "paṭuttuk koṇṭāḷ"
   ],
   [
    "மறைந்து போனது",
    "it disappeared",
    "phrase",
    "maṟaintu pōṉatu"
   ],
   [
    "காணாமல்",
    "missing; without being seen",
    "adv",
    "kāṇāmal"
   ],
   [
    "வருடாந்திர",
    "annual",
    "adj",
    "varuṭāntira"
   ],
   [
    "முடி",
    "hair",
    "n",
    "muṭi"
   ],
   [
    "மனைவி",
    "wife",
    "n",
    "maṉaivi"
   ],
   [
    "தையல்காரரும்",
    "the tailor too",
    "n",
    "taiyalkārarum"
   ],
   [
    "தச்சரும்",
    "the carpenter too",
    "n",
    "taccarum"
   ],
   [
    "கண்ணீர்",
    "tears",
    "n",
    "kaṇṇīr"
   ],
   [
    "குகை",
    "cave",
    "n",
    "kukai"
   ],
   [
    "புலி",
    "tiger",
    "n",
    "puli"
   ],
   [
    "கிராமம்",
    "village",
    "n",
    "kirāmam"
   ]
  ],
  "grammar": {
   "title": "Helper verbs: -விடு, -கொள், -போ",
   "summary": "The helper verb colours the action: முடி கொட்டிவிட்டது means that the hair fell out, all of it, and that was that.",
   "body": [
    "After a past participle, **விடு** (let go) says that the action is over and cannot be taken back: **இப்போது, குண்டு ராஜா ஒல்லி ராஜா ஆகிவிட்டார்.** (Now the fat king has become a thin king.) The feeling, surprise, relief or regret, comes from the context: **அந்தப் பயத்தில் அவர் தலையிலிருந்து எல்லா முடியும் கொட்டிவிட்டது.** (In that fright all the hair fell off his head.)",
    "**கொள்** (hold) turns the action back to the doer. It is done to oneself or for oneself: **கெளரி உள்ளேபோய் தன் கட்டிலில் படுத்துக் கொண்டாள்.** (Gauri went inside and lay down on her cot.) **கடைசியாக, நான் கீழே இறங்கவும் கற்றுக்கொண்டேன்!** (At last I have learnt to climb down too!) Do not confuse it with கொண்டிரு, “be doing”, which you already know.",
    "**போ** (go) marks something lost or changed for the worse: **அவளது முன் பற்கள் நான்கு காணாமல் போயிருந்தன!** (Four of her front teeth had gone missing!) It also gives மறைந்து போனது (disappeared).",
    "The helper verb carries the tense and the person, and the main verb stays a participle. You can often leave the helper out without changing the facts, but the story becomes flat. Compare அவன் போனான் (he went) and **அவன் போய்விட்டான்.** (he has gone, he is no longer here)."
   ],
   "ex": [
    [
     "இப்போது, குண்டு ராஜா ஒல்லி ராஜா ஆகிவிட்டார்.",
     "ippōtu, kuṇṭu rājā olli rājā ākiviṭṭār. — Now the fat king has become a thin king."
    ],
    [
     "அந்தப் பயத்தில் அவர் தலையிலிருந்து எல்லா முடியும் கொட்டிவிட்டது.",
     "antap payattil avar talaiyiliruntu ellā muṭiyum koṭṭiviṭṭatu. — In that fright all the hair fell off his head."
    ],
    [
     "கெளரி உள்ளேபோய் தன் கட்டிலில் படுத்துக் கொண்டாள்.",
     "keḷari uḷḷēpōy taṉ kaṭṭilil paṭuttuk koṇṭāḷ. — Gauri went inside and lay down on her cot."
    ],
    [
     "கடைசியாக, நான் கீழே இறங்கவும் கற்றுக்கொண்டேன்!",
     "kaṭaiciyāka, nāṉ kīḻē iṟaṅkavum kaṟṟukkoṇṭēṉ! — At last I have learnt to climb down too!"
    ],
    [
     "அவளது முன் பற்கள் நான்கு காணாமல் போயிருந்தன!",
     "avaḷatu muṉ paṟkaḷ nāṉku kāṇāmal pōyiruntaṉa! — Four of her front teeth had gone missing!"
    ],
    [
     "அதன் இரண்டாவது அணுகுமுறையில், தரையிறங்குவதற்கு சுமார் பத்து நிமிடங்களுக்கு முன்பாக, அது மறைந்து போனது.",
     "ataṉ iraṇṭāvatu aṇukumuṟaiyil, taraiyiṟaṅkuvataṟku cumār pattu nimiṭaṅkaḷukku muṉpāka, atu maṟaintu pōṉatu. — On its second approach, about ten minutes before landing, it disappeared."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: He has gone (he is no longer here). (familiar, one-word verb)",
     [
      "அவன் போய்விட்டான்.",
      "போய்விட்டான்."
     ]
    ],
    [
     "Say in Tamil: Now the fat king has become a thin king.",
     [
      "இப்போது, குண்டு ராஜா ஒல்லி ராஜா ஆகிவிட்டார்."
     ]
    ],
    [
     "Say in Tamil: Four of her front teeth had gone missing!",
     [
      "அவளது முன் பற்கள் நான்கு காணாமல் போயிருந்தன!"
     ]
    ],
    [
     "Say in Tamil: At last I have learnt to climb down too! (Start with கடைசியாக.)",
     [
      "கடைசியாக, நான் கீழே இறங்கவும் கற்றுக்கொண்டேன்!"
     ]
    ],
    [
     "Which helper verb marks an action done for oneself: விடு, கொள் or போ?",
     [
      "கொள்"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "என் பை எங்கே?",
   "lines": [
    [
     "A",
     "என் பை காணாமல் போய்விட்டது!",
     "eṉ pai kāṇāmal pōyviṭṭatu! — My bag has gone missing!"
    ],
    [
     "B",
     "எங்கே வைத்திருக்கிறாய்?",
     "eṅkē vaittirukkiṟāy? — Where have you put it?"
    ],
    [
     "A",
     "தெரியவில்லை. மறந்து விட்டேன்.",
     "teriyavillai. maṟantu viṭṭēṉ. — I don’t know. I’ve forgotten."
    ],
    [
     "B",
     "அமைதியாக இரு. அந்த நாற்காலியில் உட்கார்ந்து கொள்.",
     "amaitiyāka iru. anta nāṟkāliyil uṭkārntu koḷ. — Stay calm. Sit yourself down on that chair."
    ],
    [
     "A",
     "பேருந்து சென்று விட்டது. இப்போது என்னிடம் பை இல்லை.",
     "pēruntu ceṉṟu viṭṭatu. ippōtu eṉṉiṭam pai illai. — The bus has gone. And now I don’t have my bag."
    ],
    [
     "B",
     "இது யாருடைய பை? உன் கையில்தான் இருக்கிறது!",
     "itu yāruṭaiya pai? uṉ kaiyiltāṉ irukkiṟatu! — Whose bag is this? It’s in your hand!"
    ],
    [
     "A",
     "ஓ! நான் ஒரு முட்டாள் ஆகிவிட்டேன்.",
     "ō! nāṉ oru muṭṭāḷ ākiviṭṭēṉ. — Oh! I’ve made a fool of myself."
    ]
   ],
   "qs": [
    {
     "q": "What does A think is lost?",
     "a": [
      "a bag",
      "the bag",
      "his bag",
      "her bag",
      "my bag"
     ]
    },
    {
     "q": "Where is it really?",
     "a": [
      "in A’s hand",
      "in the hand",
      "in his hand",
      "in her hand"
     ]
    }
   ]
  },
  "text": {
   "title": "வருடாந்திர முடிதிருத்தும் நாள் (from the book by Rohini Nilekani, translated by S. Jayaraman, Pratham Books, CC BY 4.0; shortened)",
   "kind": "Story",
   "paras": [
    [
     "சிருங்கேரி சீனிவாசனுக்கு அன்று வருடாந்திர முடிதிருத்தும் நாள். ஆனால் அவர் மனைவியோ “இத்தனை நீளமான முடியை வெட்ட இன்று நேரமில்லை” என்றார். ஆனால் தையல்காரரும் “இத்தனை நீளமான முடியை வெட்ட இன்று நேரமில்லை” என்றார். ஆனால் தச்சரும் “இத்தனை நீளமான முடியை வெட்ட இன்று நேரமில்லை” என்றார்.",
     "ciruṅkēri cīṉivācaṉukku aṉṟu varuṭāntira muṭitiruttum nāḷ. āṉāl avar maṉaiviyō “ittaṉai nīḷamāṉa muṭiyai veṭṭa iṉṟu nēramillai” eṉṟār. āṉāl taiyalkārarum “ittaṉai nīḷamāṉa muṭiyai veṭṭa iṉṟu nēramillai” eṉṟār. āṉāl taccarum “ittaṉai nīḷamāṉa muṭiyai veṭṭa iṉṟu nēramillai” eṉṟār. — That day was Sringeri Srinivas’s annual haircut day. But his wife said, “There is no time today to cut such long hair.” But the tailor also said, “There is no time today to cut such long hair.” But the carpenter also said, “There is no time today to cut such long hair.”"
    ],
    [
     "பாவம் சிருங்கேரி சீனிவாசன். கண்ணீருடன் அவர் கால் போன போக்கில் நடந்து, கிராமத்து காட்டையும் கடந்தார். ஒரு குகையினருகில் உட்கார்ந்து கொண்டு உரக்க அழுதார்.",
     "pāvam ciruṅkēri cīṉivācaṉ. kaṇṇīruṭaṉ avar kāl pōṉa pōkkil naṭantu, kirāmattu kāṭṭaiyum kaṭantār. oru kukaiyiṉarukil uṭkārntu koṇṭu urakka aḻutār. — Poor Sringeri Srinivas. In tears he walked wherever his feet took him, and passed the village forest. He sat down near a cave and cried loudly."
    ],
    [
     "அந்தப் பயத்தில் அவர் தலையிலிருந்து எல்லா முடியும் கொட்டிவிட்டது. சிருங்கேரி சீனிவாசன் தன் கிராமம் வரை ஓடியே சென்றார். புலி திரும்ப குகைக்குள் தூங்க சென்றுவிட்டது. சிருங்கேரி சீனிவாசனுக்கு இனி வெகு நாட்களுக்கு முடிதிருத்த வேண்டிய அவசியமே வராது!",
     "antap payattil avar talaiyiliruntu ellā muṭiyum koṭṭiviṭṭatu. ciruṅkēri cīṉivācaṉ taṉ kirāmam varai ōṭiyē ceṉṟār. puli tirumpa kukaikkuḷ tūṅka ceṉṟuviṭṭatu. ciruṅkēri cīṉivācaṉukku iṉi veku nāṭkaḷukku muṭitirutta vēṇṭiya avaciyamē varātu! — In that fright (a tiger has appeared) all the hair fell off his head. Sringeri Srinivas ran all the way to his village. The tiger went back into the cave to sleep. Sringeri Srinivas will not need a haircut for a very long time now!"
    ]
   ],
   "qs": [
    {
     "q": "Why did the wife, the tailor and the carpenter refuse?",
     "a": [
      "no time",
      "they had no time",
      "there was no time"
     ]
    },
    {
     "q": "Where did Srinivas sit and cry?",
     "a": [
      "near a cave",
      "by a cave",
      "outside a cave"
     ]
    },
    {
     "q": "What happened to his hair?",
     "a": [
      "it all fell out",
      "it fell off",
      "all his hair fell off"
     ]
    }
   ]
  }
 }
]);
