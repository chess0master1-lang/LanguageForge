import { advBlock } from './_adv.js';

// Tamil B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TA = advBlock('ta', 27, [
 {
  "level": "B1",
  "title": "-போது, பிறகு, முன்பு: telling events in order",
  "goal": "Tell what happened in order, saying when, after, before and until something happened.",
  "can": [
   "Say 'when X happened' with the past form + -போது / பொழுது (பார்த்தபோது)",
   "Say 'after' and 'before' with பிறகு and முன்பு (மணி ஒலித்தப் பிறகு, ஆறு மணிக்கு முன்பு)",
   "Say 'until' with வரை and move the story on with பின்னர்"
  ],
  "words": [
   [
    "முன்பு",
    "before",
    "prep",
    "muṉpu"
   ],
   [
    "பிறகு",
    "after",
    "prep",
    "piṟaku"
   ],
   [
    "பின்னால்",
    "behind, after",
    "prep",
    "piṉṉāl"
   ],
   [
    "பொழுது",
    "when, at the time (that)",
    "conj",
    "poḻutu"
   ],
   [
    "பார்த்தபோது",
    "when (we) watched",
    "phrase",
    "pārttapōtu"
   ],
   [
    "எழுப்பியபோது",
    "when (I) woke (you)",
    "phrase",
    "eḻuppiyapōtu"
   ],
   [
    "வரை",
    "until, up to",
    "prep",
    "varai"
   ],
   [
    "நள்ளிரவு",
    "midnight",
    "n",
    "naḷḷiravu"
   ],
   [
    "அழுதோம்",
    "we cried",
    "v",
    "aḻutōm"
   ],
   [
    "ஓடினோம்",
    "we ran",
    "v",
    "ōṭiṉōm"
   ],
   [
    "பின்னர்",
    "afterwards, then, later",
    "adv",
    "piṉṉar"
   ],
   [
    "கல்யாணம்",
    "wedding",
    "n",
    "kalyāṇam"
   ],
   [
    "அனைவரும்",
    "all, everyone",
    "pron",
    "aṉaivarum"
   ]
  ],
  "grammar": {
   "title": "Time clauses: -போது, பிறகு, முன்பு, வரை",
   "summary": "Put -போது after a past verb form to say 'when': அத்திரைப்படத்தைப் பார்த்தபோது நாங்கள் அனைவரும் அழுதோம் (We all cried when we watched the movie).",
   "body": [
    "To say 'when something happened', Tamil takes the past form you already use before nouns (the relative participle, as in நான் படித்த புத்தகம்) and adds **-போது**: **பார்த்த** + போது → **பார்த்தபோது** 'when (we) watched', **எழுப்பிய** + போது → **எழுப்பியபோது** 'when (I) woke (you)'. Example: அத்திரைப்படத்தைப் பார்த்தபோது நாங்கள் அனைவரும் அழுதோம் 'We all cried when we watched the movie.'",
    "The same idea can be written with the separate word **பொழுது**: அவன் பேசியப் பொழுது எல்லோரும் அமைதி காத்தார்கள் 'When he spoke, everyone became silent.' Tamil is verb-final (SOV), so the 'when' clause always comes first and the main event closes the sentence.",
    "**பிறகு** 'after' follows the same past form: மணி ஒலித்தப் பிறகு அவன் வந்தான் 'He arrived after the bell rang.' After a noun of time it follows the dative -க்கு: இரண்டு ஆண்டுகளுக்கு பிறகு 'after two years'. **பின்னால்** after a dative means 'behind, after (in space)': நாங்கள் திருடனுக்குப் பின்னால் ஓடினோம் 'We ran after the thief.'",
    "**முன்பு** 'before' also follows the dative: ஆறு மணிக்கு முன்பு வீட்டிற்கு வா 'Come home before six.' **வரை** 'until' follows the bare noun: டாம் நள்ளிரவு வரை எங்களுடன் குடித்தார் 'Tom drank with us until midnight.' To start the next step of a story, open the sentence with **பின்னர்** 'afterwards': பின்னர் அவர் … மருத்துவமனைக்கு மாற்றப்பட்டார் 'He was subsequently moved to … hospital.'"
   ],
   "ex": [
    [
     "அத்திரைப்படத்தைப் பார்த்தபோது நாங்கள் அனைவரும் அழுதோம்.",
     "attiraippaṭattaip pārttapōtu nāṅkaḷ aṉaivarum aḻutōm. — We all cried when we watched the movie."
    ],
    [
     "அவன் பேசியப் பொழுது எல்லோரும் அமைதி காத்தார்கள்",
     "avaṉ pēciyap poḻutu ellōrum amaiti kāttārkaḷ — When he spoke, everyone became silent."
    ],
    [
     "மணி ஒலித்தப் பிறகு அவன் வந்தான்",
     "maṇi olittap piṟaku avaṉ vantāṉ — He arrived after the bell rang."
    ],
    [
     "ஆறு மணிக்கு முன்பு வீட்டிற்கு வா",
     "āṟu maṇikku muṉpu vīṭṭiṟku vā — Come home before six."
    ],
    [
     "டாம் நள்ளிரவு வரை எங்களுடன் குடித்தார்.",
     "ṭām naḷḷiravu varai eṅkaḷuṭaṉ kuṭittār. — Tom drank with us until midnight."
    ],
    [
     "நான் உன்னை எழுப்பியபோது நீ எதைப் பற்றி கனவு கண்டுகொண்டிருந்தாய்?",
     "nāṉ uṉṉai eḻuppiyapōtu nī etaip paṟṟi kaṉavu kaṇṭukoṇṭiruntāy? — What were you dreaming about when I woke you?"
    ]
   ],
   "drills": [
    [
     "Say in Tamil: Come home before six.",
     [
      "ஆறு மணிக்கு முன்பு வீட்டிற்கு வா"
     ]
    ],
    [
     "Say in Tamil: He arrived after the bell rang.",
     [
      "மணி ஒலித்தப் பிறகு அவன் வந்தான்"
     ]
    ],
    [
     "Say in Tamil: We all cried when we watched the movie.",
     [
      "அத்திரைப்படத்தைப் பார்த்தபோது நாங்கள் அனைவரும் அழுதோம்."
     ]
    ],
    [
     "Say in Tamil: When he spoke, everyone became silent.",
     [
      "அவன் பேசியப் பொழுது எல்லோரும் அமைதி காத்தார்கள்"
     ]
    ],
    [
     "Say in Tamil: We ran after the thief.",
     [
      "நாங்கள் திருடனுக்குப் பின்னால் ஓடினோம்"
     ]
    ],
    [
     "Say in Tamil: Tom drank with us until midnight.",
     [
      "டாம் நள்ளிரவு வரை எங்களுடன் குடித்தார்."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the wedding",
   "lines": [
    [
     "A",
     "கல்யாணம் எப்பொழுது நடைப் பெற்றது?",
     "kalyāṇam eppoḻutu naṭaip peṟṟatu? — When did the wedding take place?"
    ],
    [
     "B",
     "ஆறு மணிக்கு முன்பு.",
     "āṟu maṇikku muṉpu. — Before six."
    ],
    [
     "A",
     "அவன் எப்பொழுது வந்தான்?",
     "avaṉ eppoḻutu vantāṉ? — When did he arrive?"
    ],
    [
     "B",
     "மணி ஒலித்தப் பிறகு அவன் வந்தான்.",
     "maṇi olittap piṟaku avaṉ vantāṉ. — He arrived after the bell rang."
    ],
    [
     "A",
     "பின்னர்?",
     "piṉṉar? — And then?"
    ],
    [
     "B",
     "அவன் பேசியப் பொழுது எல்லோரும் அமைதி காத்தார்கள்.",
     "avaṉ pēciyap poḻutu ellōrum amaiti kāttārkaḷ. — When he spoke, everyone became silent."
    ],
    [
     "A",
     "டாம்?",
     "ṭām? — And Tom?"
    ],
    [
     "B",
     "டாம் நள்ளிரவு வரை எங்களுடன் குடித்தார்.",
     "ṭām naḷḷiravu varai eṅkaḷuṭaṉ kuṭittār. — Tom drank with us until midnight."
    ]
   ],
   "qs": [
    {
     "q": "When did the wedding take place?",
     "a": [
      "Before six",
      "before six o'clock"
     ]
    },
    {
     "q": "What happened when he spoke?",
     "a": [
      "Everyone became silent",
      "everyone was silent"
     ]
    },
    {
     "q": "How long did Tom stay drinking?",
     "a": [
      "Until midnight",
      "till midnight"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short account (80–150 words) of an evening event you attended, such as a wedding, a film night or a party, telling what happened in order. Say when people arrived, what happened when someone spoke, and how long things went on.",
   "sub": "A good answer keeps the events in time order, uses at least one -போது or பொழுது clause, one பிறகு or முன்பு, and one வரை, and moves the story on with பின்னர்.",
   "use": [
    "பிறகு",
    "முன்பு",
    "வரை"
   ],
   "model": [
    "சென்ற சனிக்கிழமை மாலை என் நண்பன் ரவியின் கல்யாணம் நடைபெற்றது. நான் ஆறு மணிக்கு முன்பு அங்கே சென்றேன். அப்போது சில விருந்தினர்கள் மட்டுமே இருந்தார்கள். ஆறு மணிக்குப் பிறகு மற்ற விருந்தினர்கள் வந்தார்கள். முதலில் ஒரு பெண் ஒரு பழைய பாடலைப் பாடினாள். பின்னர் ரவியின் அப்பா பேசினார். அவர் பேசிய பொழுது எல்லோரும் அமைதியாக இருந்தார்கள். அவருடைய பேச்சு முடிந்த பிறகு நாங்கள் அனைவரும் சேர்ந்து சாப்பிட்டோம். சாப்பாடு மிகவும் சுவையாக இருந்தது. பின்னர் ரவியின் பழைய படங்களை எல்லோருக்கும் காட்டினார்கள். அந்தப் படங்களைப் பார்த்தபோது அவன் அம்மா அழுதார். பத்து மணிக்குப் பலர் கிளம்பிச் சென்றார்கள். ஆனால் நானும் டாமும் நள்ளிரவு வரை அங்கே இருந்தோம். பழைய நண்பர்கள் அனைவரும் நீண்ட நேரம் பேசினோம். வீட்டிற்கு வருவதற்கு முன்பு நான் ரவிக்கு என் வாழ்த்துக்களைச் சொன்னேன். அது மிகவும் மகிழ்ச்சியான ஒரு மாலை.",
    "The model tells an evening wedding in time order with முன்பு, பிறகு, பொழுது, -போது and வரை, and moves the story on with பின்னர். The people are invented."
   ]
  }
 },
 {
  "level": "B1",
  "title": "-ததால், காரணமாக: giving reasons",
  "goal": "Ask why and give reasons with -ததால், -ஆல், காரணமாக and ஏனென்றால்.",
  "can": [
   "Ask why with ஏன் (நீ ஏன் தூங்கவில்லை?)",
   "Give a reason with a verb + -ததால் (பசிக்காததால், கிடைத்ததால்) or a noun + -ஆல் / காரணமாக",
   "Add a reason after a statement with ஏனென்றால்"
  ],
  "words": [
   [
    "பசிக்காததால்",
    "because (I) was not hungry",
    "phrase",
    "pacikkātatāl"
   ],
   [
    "வராததால்",
    "because (it) did not come",
    "phrase",
    "varātatāl"
   ],
   [
    "தூக்கம்",
    "sleep, sleepiness",
    "n",
    "tūkkam"
   ],
   [
    "உண்ணவில்லை",
    "did not eat",
    "v",
    "uṇṇavillai"
   ],
   [
    "தூங்கவில்லை",
    "did not sleep",
    "v",
    "tūṅkavillai"
   ],
   [
    "காரணமாக",
    "because of, due to",
    "prep",
    "kāraṇamāka"
   ],
   [
    "காரணத்தால்",
    "for the reason that, because",
    "prep",
    "kāraṇattāl"
   ],
   [
    "பளுவினால்",
    "because of the load",
    "phrase",
    "paḷuviṉāl"
   ],
   [
    "செய்வதால்",
    "because (they) make / do",
    "phrase",
    "ceyvatāl"
   ],
   [
    "கிடைத்ததால்",
    "because (it) was obtained",
    "phrase",
    "kiṭaittatāl"
   ],
   [
    "மிதக்கும்",
    "floats",
    "v",
    "mitakkum"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: -ததால், -ஆல், காரணமாக, ஏனென்றால்",
   "summary": "Turn the verb into a noun and add -ஆல் to say 'because': எனக்குப் பசிக்காததால் நான் உண்ணவில்லை (I didn't eat because I wasn't hungry).",
   "body": [
    "The question word **ஏன்** 'why' does not have to open the sentence; it sits just before the verb: நீ ஏன் தூங்கவில்லை? 'Why didn't you sleep?' This fits the documented pattern that Tamil question words are not placed first.",
    "To answer 'because …', Tamil puts the reason first and turns its verb into a noun ending in **-அது** ('the fact that …'), then adds the instrumental **-ஆல்** 'by, through': **வராததால்** 'because (it) didn't come', **பசிக்காததால்** 'because (I) wasn't hungry'. Example: எனக்குத் தூக்கம் வராததால் நான் தூங்கவில்லை 'I didn't sleep because I wasn't sleepy.' Positive verbs work the same way: குறைந்த விளைவே **கிடைத்ததால்** 'since there was limited response', லென்ஸ் உற்பத்தி **செய்வதால்** 'because they produce lenses'. Do not confuse this with the conditional -ஆல் you learned earlier (போனால் 'if (I) go'): here the -ஆல் sits on a verbal noun (-ததால், -வதால்).",
    "A plain noun can take **-ஆல்** directly to give a cause: நான் வேலை **பளுவினால்** சோர்வாகயிருக்கிறேன் 'I am tired because of my workload.' More formally, put **காரணமாக** 'because of' after the noun: எஃகு ஊசி மேற்பரப்பு இழுவிசை **காரணமாக** தண்ணீரின் மேல் மிதக்கும் 'The steel needle floats on the water because of surface tension.' After a clause, use **காரணத்தால்**: மக்களின் எண்ணிக்கை மிகவும் அதிகமாக இருந்த **காரணத்தால்** 'because the number of people was so large'.",
    "When you have already made a statement and want to add the reason afterwards, start a new clause with **ஏனென்றால்** 'because': இது விவேகமானதாகத் தோன்றுகிறது, **ஏனென்றால்** பூமி நகர்வதைப் போல உணரவில்லை, இல்லையா? 'This seems sensible, because the Earth doesn't feel as if it's moving, does it?'"
   ],
   "ex": [
    [
     "எனக்குப் பசிக்காததால் நான் உண்ணவில்லை.",
     "eṉakkup pacikkātatāl nāṉ uṇṇavillai. — I didn't eat because I wasn't hungry."
    ],
    [
     "எனக்குத் தூக்கம் வராததால் நான் தூங்கவில்லை.",
     "eṉakkut tūkkam varātatāl nāṉ tūṅkavillai. — I didn't sleep because I wasn't sleepy."
    ],
    [
     "நான் வேலை பளுவினால் சோர்வாகயிருக்கிறேன்",
     "nāṉ vēlai paḷuviṉāl cōrvākayirukkiṟēṉ — I am tired because of my workload."
    ],
    [
     "எஃகு ஊசி மேற்பரப்பு இழுவிசை காரணமாக தண்ணீரின் மேல் மிதக்கும்.",
     "eḵku ūci mēṟparappu iḻuvicai kāraṇamāka taṇṇīriṉ mēl mitakkum. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "லென்ஸ் உற்பத்தியாளர்கள் உயர்தரமான லென்ஸ் உற்பத்தி செய்வதால் இதில் பிரச்சினை குறைவாக உள்ளது.",
     "leṉs uṟpattiyāḷarkaḷ uyartaramāṉa leṉs uṟpatti ceyvatāl itil piraccinai kuṟaivāka uḷḷatu. — This is less of a problem because lens makers produce high-quality lenses."
    ],
    [
     "இது விவேகமானதாகத் தோன்றுகிறது, ஏனென்றால் பூமி நகர்வதைப் போல உணரவில்லை, இல்லையா?",
     "itu vivēkamāṉatākat tōṉṟukiṟatu, ēṉeṉṟāl pūmi nakarvataip pōla uṇaravillai, illaiyā? — This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ]
   ],
   "drills": [
    [
     "Say in Tamil, to a friend (நீ): Why didn't you sleep?",
     [
      "நீ ஏன் தூங்கவில்லை?"
     ]
    ],
    [
     "Say in Tamil, to a friend (நீ): Why didn't you eat?",
     [
      "நீ ஏன் உண்ணவில்லை?"
     ]
    ],
    [
     "Say in Tamil: I didn't eat because I wasn't hungry.",
     [
      "எனக்குப் பசிக்காததால் நான் உண்ணவில்லை."
     ]
    ],
    [
     "Say in Tamil: I didn't sleep because I wasn't sleepy.",
     [
      "எனக்குத் தூக்கம் வராததால் நான் தூங்கவில்லை."
     ]
    ],
    [
     "Say in Tamil, using -ஆல் on a noun: I am tired because of my workload.",
     [
      "நான் வேலை பளுவினால் சோர்வாகயிருக்கிறேன்"
     ]
    ],
    [
     "Say in Tamil, using காரணமாக: The steel needle floats on top of the water because of surface tension.",
     [
      "எஃகு ஊசி மேற்பரப்பு இழுவிசை காரணமாக தண்ணீரின் மேல் மிதக்கும்."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why so tired?",
   "lines": [
    [
     "A",
     "என்ன ஆச்சு? நீ ஏன் உண்ணவில்லை?",
     "eṉṉa āccu? nī ēṉ uṇṇavillai? — What's wrong? Why didn't you eat?"
    ],
    [
     "B",
     "எனக்குப் பசிக்காததால் நான் உண்ணவில்லை.",
     "eṉakkup pacikkātatāl nāṉ uṇṇavillai. — I didn't eat because I wasn't hungry."
    ],
    [
     "A",
     "நீ ஏன் தூங்கவில்லை?",
     "nī ēṉ tūṅkavillai? — Why didn't you sleep?"
    ],
    [
     "B",
     "எனக்குத் தூக்கம் வராததால் நான் தூங்கவில்லை.",
     "eṉakkut tūkkam varātatāl nāṉ tūṅkavillai. — I didn't sleep because I wasn't sleepy."
    ],
    [
     "A",
     "ஏன்?",
     "ēṉ? — Why not?"
    ],
    [
     "B",
     "நான் வேலை பளுவினால் சோர்வாகயிருக்கிறேன்.",
     "nāṉ vēlai paḷuviṉāl cōrvākayirukkiṟēṉ. — I'm worn out by my workload."
    ],
    [
     "A",
     "ஆகவே நான் என்ன செய்ய வேண்டும்?",
     "ākavē nāṉ eṉṉa ceyya vēṇṭum? — So what should I do?"
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B eat?",
     "a": [
      "B wasn't hungry",
      "because B was not hungry"
     ]
    },
    {
     "q": "Why is B tired?",
     "a": [
      "Because of the workload",
      "too much work"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-க்கொண்டிருக்கிறான்: what has been going on",
  "goal": "Say what someone has been doing all day, what is going on right now, and what someone has never done.",
  "can": [
   "Describe an ongoing action with a verb + கொண்டு + இரு (பாடிக்கொண்டிருக்கிறான், அதிகரித்துக் கொண்டிருக்கிறது)",
   "Stress that something keeps on happening with -கொண்டே (அழுதுகொண்டேயிருக்கிறான்)",
   "Say 'has never' with -ததில்லை (இருந்ததில்லை) and ask how long with எத்தனை வருடங்கள்"
  ],
  "words": [
   [
    "நாள் முழுதும்",
    "all day",
    "phrase",
    "nāḷ muḻutum"
   ],
   [
    "மதியம்",
    "afternoon",
    "n",
    "matiyam"
   ],
   [
    "முழுவதும்",
    "all through, the whole",
    "adv",
    "muḻuvatum"
   ],
   [
    "பாடிக்கொண்டிருக்கிறான்",
    "he has been singing",
    "v",
    "pāṭikkoṇṭirukkiṟāṉ"
   ],
   [
    "தூங்கிக்கொண்டிருக்கிறான்",
    "he has been sleeping",
    "v",
    "tūṅkikkoṇṭirukkiṟāṉ"
   ],
   [
    "செய்துகொண்டிருக்கிறான்",
    "he has been doing",
    "v",
    "ceytukoṇṭirukkiṟāṉ"
   ],
   [
    "அழுதுகொண்டேயிருக்கிறான்",
    "he keeps on crying",
    "v",
    "aḻutukoṇṭēyirukkiṟāṉ"
   ],
   [
    "அதிகரித்துக் கொண்டிருக்கிறது",
    "is going up",
    "v",
    "atikarittuk koṇṭirukkiṟatu"
   ],
   [
    "இருந்ததில்லை",
    "has never been",
    "v",
    "iruntatillai"
   ],
   [
    "எப்பொழுதும்",
    "ever, always",
    "adv",
    "eppoḻutum"
   ],
   [
    "வருடங்கள்",
    "years",
    "n",
    "varuṭaṅkaḷ"
   ],
   [
    "கண்டுகொண்டிருந்தாய்",
    "you were (dreaming)",
    "v",
    "kaṇṭukoṇṭiruntāy"
   ],
   [
    "பையன்",
    "boy",
    "n",
    "paiyaṉ"
   ]
  ],
  "grammar": {
   "title": "Ongoing actions and 'never': கொண்டிரு and -ததில்லை",
   "summary": "Join a verb to கொண்டு + இரு to say what has been going on: டோம் நாள் முழுதும் பாடிக்கொண்டிருக்கிறான் (Tom has been singing all day).",
   "body": [
    "To describe an action that is going on, take the verb's joining form (பாடி 'having sung', தூங்கி, செய்து) and add **கொண்டு** + **இருக்கிறான்**: **பாடிக்கொண்டிருக்கிறான்** 'he is / has been singing'. With **நாள் முழுதும்** 'all day' it means 'has been … all day': டோம் நாள் முழுதும் வேலை செய்துகொண்டிருக்கிறான் 'Tom has been working all day.'",
    "The pieces may be written as one word or apart: நீ வழி **காட்டிக் கொண்டு இருக்கிறாய்** 'You have been showing the way.' The ending on இரு agrees with the subject: -கிறான் for 'he', -கிறாய் for 'you', -கிறது for things: முட்டைகளின் விலை **அதிகரித்துக் கொண்டிருக்கிறது** 'The price of eggs is going up.' Put இரு in the past for 'was …-ing': நான் உன்னை எழுப்பியபோது நீ எதைப் பற்றி கனவு **கண்டுகொண்டிருந்தாய்**? 'What were you dreaming about when I woke you?'",
    "Adding the emphatic **-ஏ** to கொண்டு (**கொண்டே**) stresses that the action goes on and on: டாம் மதியம் முழுவதும் **அழுதுகொண்டேயிருக்கிறான்** 'Tom has been crying all afternoon.'",
    "For 'has never', Tamil turns the past verb into a noun (**இருந்தது** 'having been') and adds the negative **இல்லை**: **இருந்ததில்லை** 'has never been'. With **எப்பொழுதும்** 'ever' this gives: அவன் ஒட்டினக் காரில் அவள் எப்பொழுதும் இருந்ததில்லை 'She has never been in a car driven by him.' To ask how long, use **எத்தனை** + a plural time word: நீங்கள் எத்தனை வருடங்கள் அங்கே இருந்தீர்கள்? 'How many years were you over there?'"
   ],
   "ex": [
    [
     "டோம் நாள் முழுதும் பாடிக்கொண்டிருக்கிறான்.",
     "ṭōm nāḷ muḻutum pāṭikkoṇṭirukkiṟāṉ. — Tom has been singing all day."
    ],
    [
     "டோம் நாள் முழுதும் தூங்கிக்கொண்டிருக்கிறான்.",
     "ṭōm nāḷ muḻutum tūṅkikkoṇṭirukkiṟāṉ. — Tom has been sleeping all day."
    ],
    [
     "முட்டைகளின் விலை அதிகரித்துக் கொண்டிருக்கிறது",
     "muṭṭaikaḷiṉ vilai atikarittuk koṇṭirukkiṟatu — The price of eggs is going up."
    ],
    [
     "டாம் மதியம் முழுவதும் அழுதுகொண்டேயிருக்கிறான்.",
     "ṭām matiyam muḻuvatum aḻutukoṇṭēyirukkiṟāṉ. — Tom has been crying all afternoon."
    ],
    [
     "அவன் ஒட்டினக் காரில் அவள் எப்பொழுதும் இருந்ததில்லை",
     "avaṉ oṭṭiṉak kāril avaḷ eppoḻutum iruntatillai — She has never been in a car driven by him."
    ],
    [
     "நீங்கள் எத்தனை வருடங்கள் அங்கே இருந்தீர்கள்?",
     "nīṅkaḷ ettaṉai varuṭaṅkaḷ aṅkē iruntīrkaḷ? — How many years were you over there?"
    ]
   ],
   "drills": [
    [
     "Say in Tamil: Tom has been singing all day.",
     [
      "டோம் நாள் முழுதும் பாடிக்கொண்டிருக்கிறான்."
     ]
    ],
    [
     "Say in Tamil: Tom has been sleeping all day.",
     [
      "டோம் நாள் முழுதும் தூங்கிக்கொண்டிருக்கிறான்."
     ]
    ],
    [
     "Say in Tamil: Tom has been working all day.",
     [
      "டோம் நாள் முழுதும் வேலை செய்துகொண்டிருக்கிறான்."
     ]
    ],
    [
     "Say in Tamil: The price of eggs is going up.",
     [
      "முட்டைகளின் விலை அதிகரித்துக் கொண்டிருக்கிறது"
     ]
    ],
    [
     "Say in Tamil, to a friend (நீ): You have been showing the way.",
     [
      "நீ வழி காட்டிக் கொண்டு இருக்கிறாய்"
     ]
    ],
    [
     "Say in Tamil, politely (நீங்கள்): How many years were you over there?",
     [
      "நீங்கள் எத்தனை வருடங்கள் அங்கே இருந்தீர்கள்?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A phone call home",
   "lines": [
    [
     "A",
     "என்ன ஆச்சு?",
     "eṉṉa āccu? — What's been going on?"
    ],
    [
     "B",
     "அந்த பையன் மதியம் முழுவதும் அழுதுகொண்டேயிருக்கிறான்.",
     "anta paiyaṉ matiyam muḻuvatum aḻutukoṇṭēyirukkiṟāṉ. — The boy has been crying all afternoon."
    ],
    [
     "A",
     "டோம்?",
     "ṭōm? — And Tom?"
    ],
    [
     "B",
     "டோம் நாள் முழுதும் வேலை செய்துகொண்டிருக்கிறான்.",
     "ṭōm nāḷ muḻutum vēlai ceytukoṇṭirukkiṟāṉ. — Tom has been working all day."
    ],
    [
     "A",
     "ஆகவே நான் என்ன செய்ய வேண்டும்?",
     "ākavē nāṉ eṉṉa ceyya vēṇṭum? — So what should I do?"
    ],
    [
     "B",
     "உடனே வந்து என்னைப் பார்க்கவும்.",
     "uṭaṉē vantu eṉṉaip pārkkavum. — Come and see me right now."
    ]
   ],
   "qs": [
    {
     "q": "What has the boy been doing all afternoon?",
     "a": [
      "Crying",
      "He has been crying"
     ]
    },
    {
     "q": "What has Tom been doing all day?",
     "a": [
      "Working",
      "He has been working"
     ]
    },
    {
     "q": "What does B ask A to do?",
     "a": [
      "Come and see B right now",
      "come right away"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-ஐ விட, மிக: comparing",
  "goal": "Compare people, places and things: taller than, the longest, eight times more, just like.",
  "can": [
   "Say 'than' with -ஐ விட (நான் உன்னை விட உயரமாக இருக்கிறேன்)",
   "Say 'the most' with மிக (மிக நீளமான) and 'one of' with -களில் ஒன்றாகும்",
   "Say 'like' with -ஐப் போன்ற / போலவே and 'times more' with மடங்கு"
  ],
  "words": [
   [
    "விட",
    "than",
    "prep",
    "viṭa"
   ],
   [
    "உயரமாக",
    "tall",
    "adv",
    "uyaramāka"
   ],
   [
    "உயரமான",
    "tall, high",
    "adj",
    "uyaramāṉa"
   ],
   [
    "முக்கியமான",
    "important",
    "adj",
    "mukkiyamāṉa"
   ],
   [
    "மிக",
    "most, very",
    "adv",
    "mika"
   ],
   [
    "நீளமான",
    "long",
    "adj",
    "nīḷamāṉa"
   ],
   [
    "மிகப்பெரிய",
    "biggest, very big",
    "adj",
    "mikapperiya"
   ],
   [
    "இரண்டாவது",
    "second",
    "adj",
    "iraṇṭāvatu"
   ],
   [
    "மடங்கு",
    "times (as much)",
    "n",
    "maṭaṅku"
   ],
   [
    "அதிகமான",
    "more, greater",
    "adj",
    "atikamāṉa"
   ],
   [
    "குறைவாக",
    "less, lower",
    "adv",
    "kuṟaivāka"
   ],
   [
    "போன்ற",
    "like, such as",
    "adj",
    "pōṉṟa"
   ],
   [
    "போலவே",
    "just like",
    "prep",
    "pōlavē"
   ],
   [
    "நதி",
    "river",
    "n",
    "nati"
   ]
  ],
  "grammar": {
   "title": "Comparing with -ஐ விட, மிக and போல",
   "summary": "Put the thing you compare against in the accusative and add விட: நான் உன்னை விட உயரமாக இருக்கிறேன் (I'm taller than you).",
   "body": [
    "Tamil adjectives have no '-er' ending. To say 'taller than you', put the standard of comparison in the accusative **-ஐ** and follow it with **விட** 'than'; the adjective stays as it is: நான் **உன்னை விட** உயரமாக இருக்கிறேன் 'I'm taller than you.' The two words may be written together: டோமிடம் **என்னைவிட** ஒரு நல்ல கார் இருக்கிறது 'Tom has a nicer car than I do.' A question adds -ஆ to the predicate: அன்பை விட நட்புதான் **முக்கியமானதா**? 'Is friendship more important than love?'",
    "For 'the most …', put **மிக** before the adjective, and name the group with the genitive -இன்: அமேசான் நதி **பூமியின்** இரண்டாவது **மிக நீளமான** மற்றும் **மிகப்பெரிய** நதியாகும் 'The Amazon is the second longest and the biggest river on Earth.' For 'one of', put the group in the plural locative **-களில்** and add **ஒன்றாகும்**: ஏழு அதிசயங்களில் ஒன்றாகும் 'is one of the seven wonders'.",
    "To say how much more, give a number with **மடங்கு** 'times': இது, இரண்டாவது பெரிய நதியை விட 8 **மடங்கு அதிகமான** தண்ணீரைக் கொண்டுள்ளது 'It carries 8 times as much water as the second biggest river.' For 'less', use **குறைவாக**: வயது வரம்பு ஐரோப்பாவை விட வட அமெரிக்கா போன்ற இடங்களில் **குறைவாக** இருக்கலாம் 'The age limit may be lower in places such as North America than in Europe.'",
    "For likeness, use the accusative with **போன்ற** 'like' before a noun: இது தண்ணீரைப் **போன்ற** தன்மையுடையது 'It has a nature like water.' **போலவே**, with the emphatic -ஏ, means 'just like': ஷெங்கன் மண்டலம் இந்த விஷயத்தில் ஒரு நாட்டைப் **போலவே** செயல்படுகிறது 'The Schengen zone works just like one country in this respect.'"
   ],
   "ex": [
    [
     "நான் உன்னை விட உயரமாக இருக்கிறேன்",
     "nāṉ uṉṉai viṭa uyaramāka irukkiṟēṉ — I'm taller than you."
    ],
    [
     "அன்பை விட நட்புதான் முக்கியமானதா?",
     "aṉpai viṭa naṭputāṉ mukkiyamāṉatā? — Is friendship more important than love?"
    ],
    [
     "டோமிடம் என்னைவிட ஒரு நல்ல கார் இருக்கிறது.",
     "ṭōmiṭam eṉṉaiviṭa oru nalla kār irukkiṟatu. — Tom has a nicer car than I do."
    ],
    [
     "அமேசான் நதி பூமியின் இரண்டாவது மிக நீளமான மற்றும் மிகப்பெரிய நதியாகும்.",
     "amēcāṉ nati pūmiyiṉ iraṇṭāvatu mika nīḷamāṉa maṟṟum mikapperiya natiyākum. — The Amazon River is the second longest and the biggest river on Earth."
    ],
    [
     "இது தண்ணீரைப் போன்ற தன்மையுடையது.",
     "itu taṇṇīraip pōṉṟa taṉmaiyuṭaiyatu. — It has a nature like water."
    ],
    [
     "கிசாவில் உள்ள பெரிய பிரமிடு, இன்றும் நிலைத்திருக்கும் ஏழு அதிசயங்களில் ஒன்றாகும்.",
     "kicāvil uḷḷa periya piramiṭu, iṉṟum nilaittirukkum ēḻu aticayaṅkaḷil oṉṟākum. — The Great Pyramid at Giza is one of the seven wonders still standing today."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: I'm taller than you.",
     [
      "நான் உன்னை விட உயரமாக இருக்கிறேன்"
     ]
    ],
    [
     "Say in Tamil: Is friendship more important than love?",
     [
      "அன்பை விட நட்புதான் முக்கியமானதா?"
     ]
    ],
    [
     "Say in Tamil: Tom has a nicer car than I do.",
     [
      "டோமிடம் என்னைவிட ஒரு நல்ல கார் இருக்கிறது."
     ]
    ],
    [
     "Say in Tamil: It has a nature like water.",
     [
      "இது தண்ணீரைப் போன்ற தன்மையுடையது."
     ]
    ],
    [
     "Say in Tamil: The Amazon River is the second longest and the biggest river on Earth.",
     [
      "அமேசான் நதி பூமியின் இரண்டாவது மிக நீளமான மற்றும் மிகப்பெரிய நதியாகும்."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "It isn't fair",
   "lines": [
    [
     "A",
     "என்ன ஆச்சு?",
     "eṉṉa āccu? — What's the matter?"
    ],
    [
     "B",
     "டோமிடம் என்னைவிட ஒரு நல்ல கார் இருக்கிறது.",
     "ṭōmiṭam eṉṉaiviṭa oru nalla kār irukkiṟatu. — Tom has a nicer car than I do."
    ],
    [
     "A",
     "அது நியாயமானதாக இல்லை.",
     "atu niyāyamāṉatāka illai. — That isn't fair."
    ],
    [
     "B",
     "அவன் என்னைவிட உயரமாக இருக்கிறான்.",
     "avaṉ eṉṉaiviṭa uyaramāka irukkiṟāṉ. — And he is taller than me."
    ],
    [
     "A",
     "நான் உன்னை விட உயரமாக இருக்கிறேன்.",
     "nāṉ uṉṉai viṭa uyaramāka irukkiṟēṉ. — Well, I'm taller than you."
    ],
    [
     "B",
     "நான் இப்பொழுது போக வேண்டும்.",
     "nāṉ ippoḻutu pōka vēṇṭum. — I have to go now."
    ]
   ],
   "qs": [
    {
     "q": "Who has the nicer car?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Who is taller than B?",
     "a": [
      "Tom and A",
      "both Tom and A",
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Rivers, wonders and a small capital",
   "kind": "Article",
   "paras": [
    [
     "அமேசான் நதி பூமியின் இரண்டாவது மிக நீளமான மற்றும் மிகப்பெரிய நதியாகும். இது, இரண்டாவது பெரிய நதியை விட 8 மடங்கு அதிகமான தண்ணீரைக் கொண்டுள்ளது.",
     "amēcāṉ nati pūmiyiṉ iraṇṭāvatu mika nīḷamāṉa maṟṟum mikapperiya natiyākum. itu, iraṇṭāvatu periya natiyai viṭa 8 maṭaṅku atikamāṉa taṇṇīraik koṇṭuḷḷatu. — The Amazon River is the second longest and the biggest river on Earth. It carries more than 8 times as much water as the second biggest river."
    ],
    [
     "இந்தக் கோளின் நதிகளிலிருந்து கடலில் கொட்டுவதில் ஒரு முழு 20 சதவீதத் தண்ணீர் அமேசானிலிருந்து வருகிறது. சிந்து நதியின் படுகையில் நாகரிகம் வளர்ந்தது எனவே அதன் பெயர் வந்தது.",
     "intak kōḷiṉ natikaḷiliruntu kaṭalil koṭṭuvatil oru muḻu 20 catavītat taṇṇīr amēcāṉiliruntu varukiṟatu. cintu natiyiṉ paṭukaiyil nākarikam vaḷarntatu eṉavē ataṉ peyar vantatu. — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon. The Indus civilisation flourished in the basin of the Indus River, which is where its name comes from."
    ],
    [
     "கிசாவில் உள்ள பெரிய பிரமிடு, இன்றும் நிலைத்திருக்கும் ஏழு அதிசயங்களில் ஒன்றாகும். ஏபியா சமோவாவின் தலைநகரம். இந்த நகரம் உபோலு தீவில் உள்ளது மற்றும் அதன் மக்கள் தொகை 40,000 கும் குறைவாக இருக்கிறது.",
     "kicāvil uḷḷa periya piramiṭu, iṉṟum nilaittirukkum ēḻu aticayaṅkaḷil oṉṟākum. ēpiyā camōvāviṉ talainakaram. inta nakaram upōlu tīvil uḷḷatu maṟṟum ataṉ makkaḷ tokai 40,000 kum kuṟaivāka irukkiṟatu. — The Great Pyramid at Giza is one of the seven wonders still standing today. Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ]
   ],
   "qs": [
    {
     "q": "How much more water does the Amazon carry than the second biggest river?",
     "a": [
      "8 times as much",
      "eight times more"
     ]
    },
    {
     "q": "What share of river water reaching the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "a fifth"
     ]
    },
    {
     "q": "What is the population of Apia?",
     "a": [
      "just under 40,000",
      "less than 40,000"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ப்பட்டது: the passive",
  "goal": "Read and write factual reports in the passive: what was made, introduced, called or reported.",
  "can": [
   "Form the passive with the infinitive + படு (நிறுவப்பட்டது, அழைக்கப்படுகிறது)",
   "Name the doer with -ஆல் (எதிரிகளால்) and negate with -ப்படவில்லை",
   "Use … என்று அழைக்கப்படுகிறது and … என்று யூகிக்கப்படுகிறது for naming and impersonal statements"
  ],
  "words": [
   [
    "நிறுவப்பட்டது",
    "was established",
    "v",
    "niṟuvappaṭṭatu"
   ],
   [
    "அழைக்கப்படுகிறது",
    "is called",
    "v",
    "aḻaikkappaṭukiṟatu"
   ],
   [
    "பயன்படுத்தப்படுகின்றன",
    "are used",
    "v",
    "payaṉpaṭuttappaṭukiṉṟaṉa"
   ],
   [
    "உருவாக்கப்பட்டன",
    "were made, were developed",
    "v",
    "uruvākkappaṭṭaṉa"
   ],
   [
    "அறிமுகப்படுத்தப்பட்டது",
    "was introduced",
    "v",
    "aṟimukappaṭuttappaṭṭatu"
   ],
   [
    "மாற்றப்பட்டார்",
    "was moved (respectful)",
    "v",
    "māṟṟappaṭṭār"
   ],
   [
    "வளைக்கப்பட்டுள்ளது",
    "has been surrounded",
    "v",
    "vaḷaikkappaṭṭuḷḷatu"
   ],
   [
    "யூகிக்கப்படுகிறது",
    "is speculated",
    "v",
    "yūkikkappaṭukiṟatu"
   ],
   [
    "அறிவிக்கப்படவில்லை",
    "was not reported",
    "v",
    "aṟivikkappaṭavillai"
   ],
   [
    "எதிரிகளால்",
    "by the enemy",
    "n",
    "etirikaḷāl"
   ],
   [
    "விசாரணை",
    "inquiry",
    "n",
    "vicāraṇai"
   ],
   [
    "கணினிகள்",
    "computers",
    "n",
    "kaṇiṉikaḷ"
   ],
   [
    "தொலைநோக்கிகள்",
    "telescopes",
    "n",
    "tolainōkkikaḷ"
   ],
   [
    "ஆனது",
    "is made (of)",
    "v",
    "āṉatu"
   ]
  ],
  "grammar": {
   "title": "The passive with படு and impersonal statements",
   "summary": "Add படு to a verb's infinitive to make it passive: ஆய்வு செய்வதற்காக விசாரணை நிறுவப்பட்டது (An inquiry was established to investigate).",
   "body": [
    "Tamil makes a passive by taking the infinitive of a verb (நிறுவ 'to establish', அழைக்க 'to call') and adding the verb **படு**, which then carries the tense and person endings: நிறுவ + ப்பட்டது → **நிறுவப்பட்டது** 'was established'. Example: ஆய்வு செய்வதற்காக விசாரணை நிறுவப்பட்டது 'An inquiry was established to investigate.'",
    "The ending agrees with the new subject, just as in active sentences: plural things take -அன (முதல் உண்மையான தொலைநோக்கிகள் … **உருவாக்கப்பட்டன** 'the first true telescopes were made'; கணினிகள் **பயன்படுத்தப்படுகின்றன** 'computers are used'), and a respected person takes -ஆர் (அவர் … மருத்துவமனைக்கு **மாற்றப்பட்டார்** 'he was moved to … hospital'). The negative adds -அவில்லை: பெரிய அளவு காயங்கள் எதுவும் **அறிவிக்கப்படவில்லை** 'No major injuries were reported.'",
    "The doer, when it is named at all, takes the instrumental **-ஆல்** 'by': நகரம் **எதிரிகளால்** சுற்றி வளைக்கப்பட்டுள்ளது 'The town is encircled by the enemy.' The ending **-ப்பட்டுள்ளது** combines the passive with உள்ளது to say the state still holds ('has been encircled'). The same -ஆல் appears with **ஆனது** 'made of': சந்திரனின் மேற்பரப்பு பாறைகள் மற்றும் தூசுகளால் ஆனது 'The surface of the Moon is made of rocks and dust.'",
    "With **என்று**, the passive gives names and impersonal statements: சந்திரனின் வெளிப்புற அடுக்கு க்ரஸ்ட் என்று **அழைக்கப்படுகிறது** 'The outer layer of the Moon is called the crust'; அவர் 2016-இல் அதிபராகப் போட்டியிடுவார் என்று **யூகிக்கப்படுகிறது** 'He is speculated to make a run for president in 2016.' Passive can also join the ongoing கொண்டு இரு: நீ வழி காட்டப் பட்டுக் கொண்டு இருக்கிறாய் 'You are being guided.'"
   ],
   "ex": [
    [
     "ஆய்வு செய்வதற்காக விசாரணை நிறுவப்பட்டது.",
     "āyvu ceyvataṟkāka vicāraṇai niṟuvappaṭṭatu. — An inquiry was established to investigate."
    ],
    [
     "நகரம் எதிரிகளால் சுற்றி வளைக்கப்பட்டுள்ளது.",
     "nakaram etirikaḷāl cuṟṟi vaḷaikkappaṭṭuḷḷatu. — The town is encircled by the enemy."
    ],
    [
     "சந்திரனின் வெளிப்புற அடுக்கு க்ரஸ்ட் என்று அழைக்கப்படுகிறது.",
     "cantiraṉiṉ veḷippuṟa aṭukku krasṭ eṉṟu aḻaikkappaṭukiṟatu. — The outer layer of the Moon is called the crust."
    ],
    [
     "படங்கள் மற்றும் வீடியோக்களை மாற்றித் திரிப்பதற்கு, இன்றைய காலத்தில் கணினிகள் பயன்படுத்தப்படுகின்றன.",
     "paṭaṅkaḷ maṟṟum vīṭiyōkkaḷai māṟṟit tirippataṟku, iṉṟaiya kālattil kaṇiṉikaḷ payaṉpaṭuttappaṭukiṉṟaṉa. — Computers today are used to manipulate pictures and videos."
    ],
    [
     "அவர் 2016-இல் அதிபராகப் போட்டியிடுவார் என்று யூகிக்கப்படுகிறது.",
     "avar 2016-il atiparākap pōṭṭiyiṭuvār eṉṟu yūkikkappaṭukiṟatu. — He is speculated to make a run for president in 2016."
    ],
    [
     "நீ வழி காட்டப் பட்டுக் கொண்டு இருக்கிறாய்",
     "nī vaḻi kāṭṭap paṭṭuk koṇṭu irukkiṟāy — You are being guided."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: An inquiry was established to investigate.",
     [
      "ஆய்வு செய்வதற்காக விசாரணை நிறுவப்பட்டது."
     ]
    ],
    [
     "Say in Tamil: The town is encircled by the enemy.",
     [
      "நகரம் எதிரிகளால் சுற்றி வளைக்கப்பட்டுள்ளது."
     ]
    ],
    [
     "Say in Tamil: The outer layer of the Moon is called the crust.",
     [
      "சந்திரனின் வெளிப்புற அடுக்கு க்ரஸ்ட் என்று அழைக்கப்படுகிறது."
     ]
    ],
    [
     "Say in Tamil, to a friend (நீ): You are being guided.",
     [
      "நீ வழி காட்டப் பட்டுக் கொண்டு இருக்கிறாய்"
     ]
    ],
    [
     "Say in Tamil: No major injuries were reported.",
     [
      "பெரிய அளவு காயங்கள் எதுவும் அறிவிக்கப்படவில்லை."
     ]
    ],
    [
     "Say in Tamil: The surface of the Moon is made of rocks and dust.",
     [
      "சந்திரனின் மேற்பரப்பு பாறைகள் மற்றும் தூசுகளால் ஆனது."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the news desk",
   "lines": [
    [
     "A",
     "என்ன ஆச்சு?",
     "eṉṉa āccu? — What happened?"
    ],
    [
     "B",
     "பெரிய அளவு காயங்கள் எதுவும் அறிவிக்கப்படவில்லை.",
     "periya aḷavu kāyaṅkaḷ etuvum aṟivikkappaṭavillai. — No major injuries were reported."
    ],
    [
     "A",
     "யாருக்கும் காயம் ஏற்படவில்லை?",
     "yārukkum kāyam ēṟpaṭavillai? — Nobody was hurt?"
    ],
    [
     "B",
     "வெடி நிகழ்ந்த இடத்தில் ஐந்து பேருக்கு அதிர்ச்சி காரணமாக சிகிச்சை அளிக்கப்பட்டது.",
     "veṭi nikaḻnta iṭattil aintu pērukku atircci kāraṇamāka cikiccai aḷikkappaṭṭatu. — Five people at the scene of the explosion were treated for shock."
    ],
    [
     "A",
     "பின்னர்?",
     "piṉṉar? — And after that?"
    ],
    [
     "B",
     "ஆய்வு செய்வதற்காக விசாரணை நிறுவப்பட்டது.",
     "āyvu ceyvataṟkāka vicāraṇai niṟuvappaṭṭatu. — An inquiry was established to investigate."
    ]
   ],
   "qs": [
    {
     "q": "Were any major injuries reported?",
     "a": [
      "No",
      "none were reported"
     ]
    },
    {
     "q": "How many people were treated for shock?",
     "a": [
      "Five",
      "5"
     ]
    },
    {
     "q": "What was set up afterwards?",
     "a": [
      "An inquiry",
      "an investigation"
     ]
    }
   ]
  },
  "text": {
   "title": "Made, named and introduced",
   "kind": "Article",
   "paras": [
    [
     "சந்திரனின் மேற்பரப்பு பாறைகள் மற்றும் தூசுகளால் ஆனது. சந்திரனின் வெளிப்புற அடுக்கு க்ரஸ்ட் என்று அழைக்கப்படுகிறது.",
     "cantiraṉiṉ mēṟparappu pāṟaikaḷ maṟṟum tūcukaḷāl āṉatu. cantiraṉiṉ veḷippuṟa aṭukku krasṭ eṉṟu aḻaikkappaṭukiṟatu. — The surface of the Moon is made of rocks and dust. The outer layer of the Moon is called the crust."
    ],
    [
     "இருப்பினும், முதல் உண்மையான தொலைநோக்கிகள் 16 ஆம் நூற்றாண்டின் பிற்பகுதியில் ஐரோப்பாவில் உருவாக்கப்பட்டன. படங்கள் மற்றும் வீடியோக்களை மாற்றித் திரிப்பதற்கு, இன்றைய காலத்தில் கணினிகள் பயன்படுத்தப்படுகின்றன.",
     "iruppiṉum, mutal uṇmaiyāṉa tolainōkkikaḷ 16 ām nūṟṟāṇṭiṉ piṟpakutiyil airōppāvil uruvākkappaṭṭaṉa. paṭaṅkaḷ maṟṟum vīṭiyōkkaḷai māṟṟit tirippataṟku, iṉṟaiya kālattil kaṇiṉikaḷ payaṉpaṭuttappaṭukiṉṟaṉa. — However, the first true telescopes were made in Europe in the late 16th century. Computers today are used to manipulate pictures and videos."
    ],
    [
     "காலப்போக்கில், மரச்சக்கரங்கள் இரும்புச் சக்கரங்களாக மாறின. 1767 ல் முதல் முழு இரும்புப் பாதை அறிமுகப்படுத்தப்பட்டது.",
     "kālappōkkil, maraccakkaraṅkaḷ irumpuc cakkaraṅkaḷāka māṟiṉa. 1767 l mutal muḻu irumpup pātai aṟimukappaṭuttappaṭṭatu. — Eventually, wooden wheels were replaced by iron wheels. In 1767, the first full-iron rails were introduced."
    ]
   ],
   "qs": [
    {
     "q": "What is the surface of the Moon made of?",
     "a": [
      "Rocks and dust",
      "rock and dust"
     ]
    },
    {
     "q": "Where and when were the first true telescopes made?",
     "a": [
      "In Europe in the late 16th century",
      "Europe, late 1500s"
     ]
    },
    {
     "q": "When were the first full-iron rails introduced?",
     "a": [
      "1767",
      "in 1767"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual paragraph (80–150 words), like an encyclopedia entry or a news brief, about things that were made, named or introduced. Use at least three passive verbs and one … என்று அழைக்கப்படுகிறது.",
   "sub": "A good answer states facts without naming who did them, uses -ப்பட்டது / -ப்பட்டன / -ப்படுகிறது with the right agreement, uses என்று அழைக்கப்படுகிறது for a name, and may use -ஆல் ஆனது for 'made of'.",
   "use": [
    "அழைக்கப்படுகிறது",
    "உருவாக்கப்பட்டன",
    "அறிமுகப்படுத்தப்பட்டது"
   ],
   "model": [
    "சந்திரன் பூமியைச் சுற்றி வருகிறது. சந்திரனின் மேற்பரப்பு பாறைகள் மற்றும் தூசுகளால் ஆனது. அதன் வெளிப்புற அடுக்கு மேலோடு என்று அழைக்கப்படுகிறது. முதல் தொலைநோக்கிகள் 17 ஆம் நூற்றாண்டின் தொடக்கத்தில் ஐரோப்பாவில் உருவாக்கப்பட்டன. அதன் பிறகு, சந்திரனில் உள்ள மலைகள் மற்றும் பள்ளங்கள் கண்டுபிடிக்கப்பட்டன. 1969 ஆம் ஆண்டில் மனிதர்கள் முதல் முறையாகச் சந்திரனில் இறங்கினார்கள். ஆராய்ச்சிக்காக அங்கிருந்து சில பாறைகள் பூமிக்குக் கொண்டு வரப்பட்டன.\n\nபோக்குவரத்திலும் பல மாற்றங்கள் ஏற்பட்டன. பழைய காலத்தில் ரயில் பாதைகள் மரத்தால் செய்யப்பட்டன. 1767 ஆம் ஆண்டில் முதல் முழு இரும்புப் பாதை அறிமுகப்படுத்தப்பட்டது. பின்னர் நீராவி ரயில்கள் உருவாக்கப்பட்டன. இன்று பல நாடுகளில் மின்சார ரயில்கள் பயன்படுத்தப்படுகின்றன. விண்வெளி ஆராய்ச்சி, போக்குவரத்து ஆகிய இரண்டிலும் இன்றைய காலத்தில் கணினிகள் பயன்படுத்தப்படுகின்றன.",
    "The model states facts without naming who did them, matches -அன to plural subjects, and uses என்று அழைக்கப்படுகிறது and -ஆல் ஆனது. The first paragraph is about the Moon, the second about railways."
   ]
  }
 },
 {
  "level": "B2",
  "title": "-இருக்கலாம், -கூடும்: might and must have",
  "goal": "Speculate and draw conclusions: something may be, may have happened, could happen, or is probably already so.",
  "can": [
   "Say 'may be' and 'may have …' with இருக்கலாம் and -இருக்கலாம் (அனுபவித்திருக்கலாம்)",
   "Say 'could, is liable to' with the infinitive + கூடும் (ஏற்படக்கூடும்)",
   "Make a confident guess with -இருப்பீர்கள் and frame a belief with … என்று எண்ணுகிறேன் / தோன்றுகிறது"
  ],
  "words": [
   [
    "இருக்கலாம்",
    "may be, might be",
    "v",
    "irukkalām"
   ],
   [
    "அனுபவித்திருக்கலாம்",
    "may have experienced",
    "v",
    "aṉupavittirukkalām"
   ],
   [
    "சேர்க்கப்பட்டிருக்கலாம்",
    "may have been added",
    "v",
    "cērkkappaṭṭirukkalām"
   ],
   [
    "ஏற்படக்கூடும்",
    "could be caused, could arise",
    "v",
    "ēṟpaṭakkūṭum"
   ],
   [
    "திறக்கக்கூடும்",
    "could open",
    "v",
    "tiṟakkakkūṭum"
   ],
   [
    "அறிந்திருப்பீர்கள்",
    "you will (probably) already know",
    "v",
    "aṟintiruppīrkaḷ"
   ],
   [
    "ஏற்கனவே",
    "already",
    "adv",
    "ēṟkaṉavē"
   ],
   [
    "தோன்றுகிறது",
    "seems",
    "v",
    "tōṉṟukiṟatu"
   ],
   [
    "எண்ணுகிறேன்",
    "I suppose, I think",
    "v",
    "eṇṇukiṟēṉ"
   ],
   [
    "உயிருடனிருக்கிறான்",
    "he is alive",
    "v",
    "uyiruṭaṉirukkiṟāṉ"
   ],
   [
    "நேரிடலாம்",
    "may happen (to one)",
    "v",
    "nēriṭalām"
   ],
   [
    "ஈரமானதாக",
    "wet",
    "adv",
    "īramāṉatāka"
   ],
   [
    "நினைக்கிறேன்",
    "I think",
    "v",
    "niṉaikkiṟēṉ"
   ],
   [
    "அதிர்ச்சி",
    "shock, trauma",
    "n",
    "atircci"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: -லாம், -இருக்கலாம், -கூடும்",
   "summary": "Add -இருக்கலாம் to a verb to say 'may have': காட்டுக் குழந்தைகள் … அதிர்ச்சியையோ அனுபவித்திருக்கலாம் (Feral children may have experienced trauma).",
   "body": [
    "The ending **-லாம்** that you met in போகலாம் 'let's go' also expresses possibility. On இரு it gives **இருக்கலாம்** 'may be, might be': ஒரு குழம்பு திரவத்தின் அளவைப் பொறுத்து உலர்ந்த அல்லது ஈரமானதாக **இருக்கலாம்** 'A curry can be dry or wet depending on the amount of liquid.' It also softens a claim: சஃபாரிகள் ஆப்பிரிக்காவின் சிறந்த வகை சுற்றுப் பயணமாக **இருக்கலாம்** 'Safaris are perhaps the greatest tourism draw in Africa.' On other verbs: சந்திக்க **நேரிடலாம்** '(travellers) may encounter'.",
    "For a guess about the past ('may have', 'must have'), put the verb in its joining form and add **இருக்கலாம்**: அனுபவித்து + இருக்கலாம் → **அனுபவித்திருக்கலாம்** 'may have experienced'. It works with the passive too: எனவே, இக்குறியிடல் வெறுமனே ஒரு லேபிளாகச் **சேர்க்கப்பட்டிருக்கலாம்** 'So it is likely that the notation was added simply as a label.'",
    "**கூடும்** after an infinitive means 'could, is liable to': இந்த அமைதியின்மை, அமைதி காக்கும் படையினரால் **ஏற்படக்கூடும்** 'the outbreak could have been caused by the peacekeepers'; எதிர்காலத்தில் … கதவுகளைத் **திறக்கக்கூடும்** 'could open the door in the future'.",
    "For a confident guess about what is already true, Tamil can use the future of the -இரு form: நீங்கள் ஓட்டும் காரைப்பற்றியும் அதன் வரம்புகளைப் பற்றியும் **ஏற்கனவே அறிந்திருப்பீர்கள்** 'You are probably already familiar with your car and its limits.' To frame a belief, end with **என்று எண்ணுகிறேன்** 'I suppose' or **என்று நினைக்கிறேன்** 'I think': டாம் இன்னும் உயிருடனிருக்கிறான் என்று எண்ணுகிறேன் 'I suppose Tom is still alive.' **தோன்றுகிறது** says how things seem: இது விவேகமானதாகத் தோன்றுகிறது 'This seems sensible.'"
   ],
   "ex": [
    [
     "ஒரு குழம்பு திரவத்தின் அளவைப் பொறுத்து உலர்ந்த அல்லது ஈரமானதாக இருக்கலாம்.",
     "oru kuḻampu tiravattiṉ aḷavaip poṟuttu ularnta allatu īramāṉatāka irukkalām. — A curry can be either dry or wet depending on the amount of liquid."
    ],
    [
     "காட்டுக் குழந்தைகள் அவர்கள் கைவிடப்படுவதற்கு அல்லது ஓடிப்போவதற்கு முன் கடுமையான துஷ்பிரயோகங்களையோ அல்லது அதிர்ச்சியையோ அனுபவித்திருக்கலாம்.",
     "kāṭṭuk kuḻantaikaḷ avarkaḷ kaiviṭappaṭuvataṟku allatu ōṭippōvataṟku muṉ kaṭumaiyāṉa tuṣpirayōkaṅkaḷaiyō allatu atircciyaiyō aṉupavittirukkalām. — Feral children may have experienced severe abuse or trauma before being abandoned or running away."
    ],
    [
     "எனவே, இக்குறியிடல் வெறுமனே ஒரு லேபிளாகச் சேர்க்கப்பட்டிருக்கலாம்.",
     "eṉavē, ikkuṟiyiṭal veṟumaṉē oru lēpiḷākac cērkkappaṭṭirukkalām. — So it is likely that the notation was added simply as a label."
    ],
    [
     "பெரிய வாகனங்களைப் போலல்லாமல், நீங்கள் ஓட்டும் காரைப்பற்றியும் அதன் வரம்புகளைப் பற்றியும் ஏற்கனவே அறிந்திருப்பீர்கள்.",
     "periya vākaṉaṅkaḷaip pōlallāmal, nīṅkaḷ ōṭṭum kāraippaṟṟiyum ataṉ varampukaḷaip paṟṟiyum ēṟkaṉavē aṟintiruppīrkaḷ. — Unlike larger vehicles, you are probably already familiar with driving your car and know its limits."
    ],
    [
     "டாம் இன்னும் உயிருடனிருக்கிறான் என்று எண்ணுகிறேன்.",
     "ṭām iṉṉum uyiruṭaṉirukkiṟāṉ eṉṟu eṇṇukiṟēṉ. — I suppose Tom is still alive."
    ],
    [
     "பயணிகள் தங்கள் வீட்டுப் பகுதிகளில் தெரியாத விலங்குகளை அழிக்கும் பூச்சிகளைச் சந்திக்க நேரிடலாம்.",
     "payaṇikaḷ taṅkaḷ vīṭṭup pakutikaḷil teriyāta vilaṅkukaḷai aḻikkum pūccikaḷaic cantikka nēriṭalām. — Travellers may encounter animal pests that they are not familiar with in their home regions."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: I suppose Tom is still alive.",
     [
      "டாம் இன்னும் உயிருடனிருக்கிறான் என்று எண்ணுகிறேன்."
     ]
    ],
    [
     "Say in Tamil: So it is likely that the notation was added simply as a label.",
     [
      "எனவே, இக்குறியிடல் வெறுமனே ஒரு லேபிளாகச் சேர்க்கப்பட்டிருக்கலாம்."
     ]
    ],
    [
     "Say in Tamil: A curry can be either dry or wet depending on the amount of liquid.",
     [
      "ஒரு குழம்பு திரவத்தின் அளவைப் பொறுத்து உலர்ந்த அல்லது ஈரமானதாக இருக்கலாம்."
     ]
    ],
    [
     "Say in Tamil: I think it'll rain tonight.",
     [
      "இன்று இரவு மழை பெய்யும் என்று நினைக்கிறேன்."
     ]
    ],
    [
     "Say in Tamil: This seems sensible.",
     [
      "இது விவேகமானதாகத் தோன்றுகிறது"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the drive",
   "lines": [
    [
     "A",
     "நீங்கள் ஒரு பயணம் செல்லும் முன்னர் மற்றும் செல்லும் போது, பல விஷயங்களைக் கவனத்தில் கொள்ள வேண்டும்.",
     "nīṅkaḷ oru payaṇam cellum muṉṉar maṟṟum cellum pōtu, pala viṣayaṅkaḷaik kavaṉattil koḷḷa vēṇṭum. — There are many things you have to consider before and while you travel."
    ],
    [
     "B",
     "ஆகவே நான் என்ன செய்ய வேண்டும்?",
     "ākavē nāṉ eṉṉa ceyya vēṇṭum? — So what should I do?"
    ],
    [
     "A",
     "பெரிய வாகனங்களைப் போலல்லாமல், நீங்கள் ஓட்டும் காரைப்பற்றியும் அதன் வரம்புகளைப் பற்றியும் ஏற்கனவே அறிந்திருப்பீர்கள்.",
     "periya vākaṉaṅkaḷaip pōlallāmal, nīṅkaḷ ōṭṭum kāraippaṟṟiyum ataṉ varampukaḷaip paṟṟiyum ēṟkaṉavē aṟintiruppīrkaḷ. — Unlike larger vehicles, you probably already know your car and its limits."
    ],
    [
     "B",
     "இன்று இரவு மழை பெய்யும் என்று நினைக்கிறேன்.",
     "iṉṟu iravu maḻai peyyum eṉṟu niṉaikkiṟēṉ. — I think it'll rain tonight."
    ],
    [
     "A",
     "உங்களுக்கு நாட்டுப்புற சாலைகளில் பயணம் செய்யும் பழக்கம் இல்லையெனில் விழிப்பாக இருங்கள்.",
     "uṅkaḷukku nāṭṭuppuṟa cālaikaḷil payaṇam ceyyum paḻakkam illaiyeṉil viḻippāka iruṅkaḷ. — If you're not used to travelling on country roads, stay alert."
    ],
    [
     "B",
     "நான் இப்பொழுது கிளம்ப வேண்டும்.",
     "nāṉ ippoḻutu kiḷampa vēṇṭum. — I have to leave now."
    ]
   ],
   "qs": [
    {
     "q": "What does A say B probably already knows?",
     "a": [
      "B's own car and its limits",
      "the car and its limitations"
     ]
    },
    {
     "q": "What does B think will happen tonight?",
     "a": [
      "It will rain",
      "rain"
     ]
    }
   ]
  }
 }
]);
