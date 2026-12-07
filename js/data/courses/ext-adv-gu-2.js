import { advBlock } from './_adv.js';

// Gujarati B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GU_2 = advBlock('gu', 32, [
 {
  "level": "A1",
  "title": "Saying no: નથી, ન હતું and કોઈ",
  "goal": "Make negative statements in the present with નથી and in the past with ન હતું, and say “no one” and “never”.",
  "can": [
   "Say હું સમજતો નથી (I do not understand)",
   "Say ઍપાર્ટમેન્ટની અંદર કોઈ ન હતું (No one was inside the apartment)",
   "Say ક્યારેય … નથી (never) in a sentence such as મેં ટોમને આવો ખુશ ક્યારેય જોયો નથી"
  ],
  "words": [
   [
    "નથી",
    "is not, does not (present negative)",
    "particle",
    "nathī"
   ],
   [
    "ન",
    "not (before હતું)",
    "particle",
    "na"
   ],
   [
    "કોઈ",
    "anyone, no one",
    "pron",
    "koī"
   ],
   [
    "ક્યારેય",
    "ever, never",
    "adv",
    "kayārey"
   ],
   [
    "સમજતો",
    "understanding (m.)",
    "adj",
    "samajato"
   ],
   [
    "પરવા",
    "concern, care",
    "n",
    "parvā"
   ],
   [
    "હંમેશા",
    "always",
    "adv",
    "hammeśā"
   ],
   [
    "ગમતો",
    "liked (m.)",
    "adj",
    "gamato"
   ],
   [
    "સમર્થન",
    "support",
    "n",
    "samarthan"
   ],
   [
    "સમાવેશ",
    "inclusion",
    "n",
    "samāveś"
   ],
   [
    "અંદર",
    "inside",
    "adv",
    "andar"
   ],
   [
    "ખુશ",
    "happy",
    "adj",
    "khusa"
   ]
  ],
  "grammar": {
   "title": "Negation: નથી and ન હતું",
   "summary": "Use નથી to deny a present or perfect statement (હું સમજતો નથી, “I do not understand”) and ન હતું / ન હતા for the past (કોઈ ન હતું, “there was no one”).",
   "body": [
    "The negative word for the present is **નથી**, and it comes last in the sentence, in the place of છે or છું. With a participle it gives a negative present: હું સમજતો **નથી** (I do not understand) and તે કોઈને ગમતો **નથી** (Nobody likes him). The participle ends in -તો because the subject is masculine; you can see the same -તો in ગમતો.",
    "The same નથી negates the perfect (“has not …”): મેં ટોમને આવો ખુશ ક્યારેય જોયો **નથી** (I’ve never seen Tom so happy). **ક્યારેય** (“ever”) makes the sentence mean “never”, and it stands before the verb. In a sentence about caring, the noun comes first: મને તેની પરવા **નથી** (I don’t care).",
    "For the past, put **ન** before the past of “to be”: ઍપાર્ટમેન્ટની અંદર કોઈ **ન હતું** (No one was inside the apartment) and તે એટલું સરળ **ન હતું** (It didn’t look that easy). **કોઈ** means “anyone” in a question and “no one” when the verb is negative. The ending of હતું changes with the thing described: neuter હતું above, plural **હતા** in બધા જ મહિલાઓની રેન્કના સમાવેશને સમર્થન આપતા **ન હતા** (Not all were supportive of the inclusion of the women’s ranks)."
   ],
   "ex": [
    [
     "હું સમજતો નથી",
     "hũ samajato nathī. — I do not understand."
    ],
    [
     "મેં ટોમને આવો ખુશ ક્યારેય જોયો નથી.",
     "me ṭom ne āvo khusa kayārey joyo nathī. — I've never seen Tom so happy."
    ],
    [
     "ઍપાર્ટમેન્ટની અંદર કોઈ ન હતું.",
     "ĕpārṭmenṭnī andar koī na hatũ. — No one was inside the apartment."
    ],
    [
     "તે કોઈને ગમતો નથી, હંમેશા પોતાની ડીંગ હાંકે છે.",
     "te koine gamato nathī, hammeśā potānī ḍīṅg hāke che. — Nobody likes him, because he is always blowing his own horn."
    ],
    [
     "તે એટલું સરળ ન હતું",
     "te eṭalũ saraḷ na hatũ. — It didn't look that easy."
    ],
    [
     "બધા જ મહિલાઓની રેન્કના સમાવેશને સમર્થન આપતા ન હતા.",
     "badhā ja mahilāonī renkanā samāveśane samarthan āpatā na hatā. — Not all were supportive of the inclusion of the women’s ranks."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: “I do not understand.”",
     [
      "હું સમજતો નથી"
     ]
    ],
    [
     "Say in Gujarati: “No one was inside the apartment.”",
     [
      "ઍપાર્ટમેન્ટની અંદર કોઈ ન હતું."
     ]
    ],
    [
     "Say in Gujarati: “It didn’t look that easy.”",
     [
      "તે એટલું સરળ ન હતું"
     ]
    ],
    [
     "Say in Gujarati: “I’ve never seen Tom so happy.”",
     [
      "મેં ટોમને આવો ખુશ ક્યારેય જોયો નથી."
     ]
    ],
    [
     "Say in Gujarati: “Nobody likes him, because he is always blowing his own horn.”",
     [
      "તે કોઈને ગમતો નથી, હંમેશા પોતાની ડીંગ હાંકે છે."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "નથી",
   "lines": [
    [
     "A",
     "તમે સમજો છો?",
     "tame samajo cho? — Do you understand?"
    ],
    [
     "B",
     "હું સમજતો નથી",
     "hũ samajato nathī. — I do not understand."
    ],
    [
     "A",
     "ઍપાર્ટમેન્ટની અંદર કોઈ ન હતું.",
     "ĕpārṭmenṭnī andar koī na hatũ. — No one was inside the apartment."
    ],
    [
     "B",
     "તે એટલું સરળ ન હતું",
     "te eṭalũ saraḷ na hatũ. — It didn't look that easy."
    ],
    [
     "A",
     "મેં ટોમને આવો ખુશ ક્યારેય જોયો નથી.",
     "me ṭom ne āvo khusa kayārey joyo nathī. — I've never seen Tom so happy."
    ],
    [
     "B",
     "તે કોઈને ગમતો નથી, હંમેશા પોતાની ડીંગ હાંકે છે.",
     "te koine gamato nathī, hammeśā potānī ḍīṅg hāke che. — Nobody likes him, because he is always blowing his own horn."
    ]
   ],
   "qs": [
    {
     "q": "Does B understand?",
     "a": [
      "No",
      "No, B does not understand"
     ]
    },
    {
     "q": "Who was inside the apartment?",
     "a": [
      "No one",
      "Nobody"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short negative sentences, among them one about something you do not understand, one about a place where no one was, one saying that something was not easy and one with “never”. Use at least two words from the list.",
   "sub": "A good answer uses નથી in the present, ન હતું in the past and કોઈ for “no one”.",
   "use": [
    "ક્યારેય"
   ],
   "model": [
    "હું સમજતો નથી. ઍપાર્ટમેન્ટની અંદર કોઈ ન હતું. તે એટલું સરળ ન હતું. મેં ટોમને આટલો ખુશ ક્યારેય જોયો નથી. હું ચા પીતો નથી. મારી પાસે કાર નથી.",
    "The model uses નથી in the present and after “never”, and ન હતું in the past, with કોઈ and ક્યારેય as the negative words."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal તું and polite તમે: names, homes and ages",
  "goal": "Ask basic questions in the informal તું style (to a friend) and the polite તમે style (to an older or unfamiliar person).",
  "can": [
   "Ask a friend તારું નામ શું છે? and a stranger તમારું નામ શું છે?",
   "Ask તું ક્યાં રહે છે? (informal) and તમે … ક્યાં રહો છો? (polite)",
   "Say તું સારો સહોદર છે to one person and તમે સારા ભાઈ-બહેન છો politely"
  ],
  "words": [
   [
    "તારું",
    "your (informal)",
    "pron",
    "tāruṃ"
   ],
   [
    "તારી",
    "your (informal, f.)",
    "pron",
    "tārī"
   ],
   [
    "તમારું",
    "your (polite)",
    "pron",
    "tamāruṃ"
   ],
   [
    "તમારી",
    "your (polite, f.)",
    "pron",
    "tamārī"
   ],
   [
    "તું",
    "you (informal)",
    "pron",
    "tu"
   ],
   [
    "રહે",
    "lives (informal question)",
    "v",
    "rahe"
   ],
   [
    "રહો",
    "live (polite)",
    "v",
    "raho"
   ],
   [
    "ઉંમર",
    "age",
    "n",
    "ummar"
   ],
   [
    "શાળા",
    "school",
    "n",
    "śāḷā"
   ],
   [
    "સહોદર",
    "sibling",
    "n",
    "sahodar"
   ],
   [
    "એકલો",
    "alone (m.)",
    "adj",
    "ekalo"
   ],
   [
    "તુર્કીમાં",
    "in Turkey",
    "n",
    "turkīmāṃ"
   ],
   [
    "સારા",
    "good (plural, polite)",
    "adj",
    "sārā"
   ],
   [
    "ભાઈ-બહેન",
    "brothers and sisters",
    "n",
    "bhāī-bahen"
   ]
  ],
  "grammar": {
   "title": "Two registers for “you”: તું and તમે",
   "summary": "તું (with તારું, તારી) is the informal “you” for one friend, and તમે (with તમારું, તમારી) is the polite one: તારું નામ શું છે? to a friend, તમારું નામ શું છે? to a stranger.",
   "body": [
    "Gujarati has an informal and a polite “you”. **તું** and its possessive **તારું / તારી** are for one person you know well; **તમે** and **તમારું / તમારી** are polite and also used for several people. The same question about a name shows the pair: **તારું** નામ શું છે? and **તમારું** નામ શું છે? (both: What is your name?).",
    "The verb changes with the pronoun. Compare **તું** ક્યાં **રહે છે**? (Where do you live? — informal) with **તમે** તુર્કીમાં ક્યાં **રહો છો**? (Where in Turkey do you live? — polite). Informal verbs end in -ે છે here and polite verbs end in -ો છો. For possessives, look at the nouns of the questions: **તારી** ઉંમર કેટલી છે? (What is your age?) and **તમારી** શાળા ક્યાં છે? (Where is your school?). The feminine noun takes the feminine -ી in both registers.",
    "The same contrast works for a description: **તું** સારો સહોદર **છો** (You’re a good sibling, to one person) and **તમે** સારા ભાઈ-બહેન **છો** (You’re a good sibling, polite). In both of these sentences the “to be” word is છો. Use તું only with friends, family and children; with strangers, older people and in shops use તમે. If you are unsure, તમે is the safe choice."
   ],
   "ex": [
    [
     "તારું નામ શું છે?",
     "tāruṃ nām śuṃ che? — What is your name?"
    ],
    [
     "તમારું નામ શું છે?",
     "tamāruṃ nām śuṃ che? — What is your name?"
    ],
    [
     "તું ક્યાં રહે છે?",
     "tu kyāṃ rahe che? — Where do you live?"
    ],
    [
     "તમે તુર્કીમાં ક્યાં રહો છો?",
     "tame turkīmāṃ kyāṃ raho cho? — Where in Turkey do you live?"
    ],
    [
     "તારી ઉંમર કેટલી છે?",
     "tārī umar keṭalī che? — What is your age?"
    ],
    [
     "તમારી શાળા ક્યાં છે?",
     "tamārī śāḷā kyāṃ che? — Where is your school?"
    ],
    [
     "તું સારો સહોદર છે.",
     "tuṃ sāro sahodar cho. — You're a good sibling."
    ],
    [
     "તમે સારા ભાઈ-બહેન છો.",
     "tame sārā bhāī-bahen cho. — You're a good sibling."
    ]
   ],
   "drills": [
    [
     "Ask a friend: “What is your name?”",
     [
      "તારું નામ શું છે?"
     ]
    ],
    [
     "Ask a stranger politely: “What is your name?”",
     [
      "તમારું નામ શું છે?"
     ]
    ],
    [
     "Ask a friend: “Where do you live?”",
     [
      "તું ક્યાં રહે છે?"
     ]
    ],
    [
     "Ask a stranger politely: “Where in Turkey do you live?”",
     [
      "તમે તુર્કીમાં ક્યાં રહો છો?"
     ]
    ],
    [
     "Ask a friend: “What is your age?”",
     [
      "તારી ઉંમર કેટલી છે?"
     ]
    ],
    [
     "Ask a stranger politely: “Where is your school?”",
     [
      "તમારી શાળા ક્યાં છે?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "તું કે તમે?",
   "lines": [
    [
     "A",
     "તારું નામ શું છે?",
     "tāruṃ nām śuṃ che? — What is your name?"
    ],
    [
     "B",
     "મારું નામ સાશા છે.",
     "māruṃ nām sāśā che. — My name is Sasha."
    ],
    [
     "A",
     "તું ક્યાં રહે છે?",
     "tu kyāṃ rahe che? — Where do you live?"
    ],
    [
     "B",
     "હું તુર્કીમાં રહું છું.",
     "hũ turkīmāṃ rahũ chũ. — I live in Turkey."
    ],
    [
     "A",
     "તું એકલો છે?",
     "tuṃ ekalo cho? — Are you alone?"
    ],
    [
     "B",
     "હું એકલો છું.",
     "hũ ekalo chũ. — I am alone."
    ]
   ],
   "qs": [
    {
     "q": "What is B’s name?",
     "a": [
      "Sasha"
     ]
    },
    {
     "q": "Where does B live?",
     "a": [
      "In Turkey"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older man at a wedding and want to ask where he lives. Ask politely.",
    "criteria": [
     "Uses તમે, not તું",
     "Ends the verb in -ો છો (રહો છો)"
    ],
    "model": [
     "તમે તુર્કીમાં ક્યાં રહો છો?",
     "tame turkīmāṃ kyāṃ raho cho? — Where in Turkey do you live?"
    ],
    "evidence": [
     "તું ક્યાં રહે છે?",
     "tu kyāṃ rahe che? — Where do you live?"
    ]
   },
   {
    "prompt": "Held back: ask a classmate his age, then ask a shopkeeper whose school it is: where the school is, politely.",
    "criteria": [
     "Uses તારી with the classmate",
     "Uses તમારી with the shopkeeper"
    ],
    "model": [
     "તારી ઉંમર કેટલી છે?",
     "tārī umar keṭalī che? — What is your age?"
    ],
    "evidence": [
     "તમારી શાળા ક્યાં છે?",
     "tamārī śāḷā kyāṃ che? — Where is your school?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register in writing: advice to “you” with -ો commands",
  "goal": "Recognise and write the formal register of guides and notices: -ો commands and polite “you” instead of the informal તું.",
  "can": [
   "Give advice with a -ો command: પીવો, કરો, પહોંચો",
   "Write સલાહ આપવામાં આવે છે (it is advised) for an impersonal notice",
   "Contrast a formal notice with an informal remark such as તું તારું કર"
  ],
  "words": [
   [
    "પીવો",
    "drink (polite command)",
    "v",
    "pīvo"
   ],
   [
    "પહોંચો",
    "arrive, reach (polite command)",
    "v",
    "pahoṃco"
   ],
   [
    "કરો",
    "do (polite command)",
    "v",
    "karo"
   ],
   [
    "તપાસ",
    "check, investigation",
    "n",
    "tapās"
   ],
   [
    "જરૂરિયાત",
    "requirement",
    "n",
    "jarūriyāt"
   ],
   [
    "કડક",
    "strict, strong",
    "adj",
    "kaḍak"
   ],
   [
    "પ્રવાસીઓને",
    "to travellers",
    "n",
    "pravāsīone"
   ],
   [
    "જાગૃત",
    "aware",
    "adj",
    "jāgṛt"
   ],
   [
    "ઇચ્છતા",
    "wishing (polite)",
    "adj",
    "icchatā"
   ],
   [
    "વહેલા",
    "early",
    "adv",
    "vahelā"
   ],
   [
    "યોજના",
    "plan",
    "n",
    "yojanā"
   ]
  ],
  "grammar": {
   "title": "Formal register: advice in guides and notices",
   "summary": "Guides speak to “you” with -ો commands (સંયમ સાથે આલ્કોહોલિક પીણાં પીવો, “Drink alcoholic drinks with moderation”), where speech with a friend would use an informal verb.",
   "body": [
    "In travel guides and notices the writer addresses the reader as **તમે** and gives advice with a command that ends in **-ો**: સંયમ સાથે આલ્કોહોલિક પીણાં **પીવો** (Drink alcoholic drinks with moderation), વહેલા **પહોંચો** (get in early) and તપાસ **કરો** (check). These are the same -ો forms that you met in the unit on commands (આવો, બેસો), used here for a general reader.",
    "The reader is also addressed with **તમે … હો** or **તમારું**: જો **તમે** જે ક્રિયા થવાની છે તેની નજીક રહેવા ઇચ્છતા **હો** તો … (If you want to be close to the action …) and **તમારી** મર્યાદા જાણવી ખૂબ જ મહત્વપૂર્ણ (knowing your limit is very important). A more impersonal and strongly formal style avoids “you” altogether: પ્રવાસીઓને … જાગૃત રહેવાની કડક **સલાહ આપવામાં આવે છે** (Travellers are strongly advised to be aware …). This uses the passive -વામાં આવે છે from the B2 passive unit.",
    "Compare the informal register of speech: **તું તારું કર** (It’s none of your business) uses તું and the bare verb કર. A formal notice would never use that; it uses તમે, -ો commands or the impersonal passive. When you write for readers you do not know, choose these formal patterns, and keep the same register through the whole text."
   ],
   "ex": [
    [
     "સંયમ સાથે આલ્કોહોલિક પીણાં પીવો. આલ્કોહોલ દરેકને અલગ રીતે અસર કરે છે, અને તમારી મર્યાદા જાણવી ખૂબ જ મહત્વપૂર્ણ.",
     "saṃyam sāthe ālkohalik pīṇāṃ pīvo. ālkohal darekne alag rīte asar kare che, ane tamārī maryādā jāṇavī khūb ja mahatvapūrṇ. — Drink alcoholic drinks with moderation. Alcohol affects everyone differently, and knowing your limit is very important."
    ],
    [
     "જો તમે જે ક્રિયા થવાની છે તેની નજીક રહેવા ઇચ્છતા હો તો સંગીતની નજીકની કૅમ્પિંગ સાઇટ મેળવવા માટે વહેલા પહોંચો.",
     "jo tame je kriyā thavānī che tenī najīk rahevā icchatā ho to saṃgītnī najīknī kæmping sāiṭ meḷavavā māṭe vahelā pahoṃco. — If you want to be close to the action you're going to have to get in early to get a camping site close to the music."
    ],
    [
     "તમે જે દેશમાં અભ્યાસ કરવા ઈચ્છો છો તે માટે ઈમિગ્રેશન વિભાગ અને સંસ્થા પાસેથી ત્યાંની જરૂરિયાત અંગે વિગતવાર તપાસ કરો.",
     "tame je deśmāṃ abhyās karvā icchho cho te māṭe imigreśan vibhāg ane saṃsthā pāsethī tyāṃnī jarūriyāt aṅge vigatvār tapās karo. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ],
    [
     "પ્રવાસીઓને તેમના વિસ્તારને અસર કરતાં ખરાબ હવામાનના કોઈપણ જોખમ વિશે જાગૃત રહેવાની કડક સલાહ આપવામાં આવે છે કારણ કે તેઓ કોઈ પણ મુસાફરી યોજનાઓને અસર કરી શકે છે.",
     "pravāsīone temanā vistārne asar kartā kharāb havāmānnā koīpaṇ jokham viśe jāgṛt rahevānī kaḍak salāh āpavāmāṃ āve che kāraṇ ke teo koī paṇ musāfarī yojanāone asar karī śake che. — Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ],
    [
     "તું તારું કર",
     "tuṃ tāruṃ kar. — It's none of your business."
    ]
   ],
   "drills": [
    [
     "Give the sentence that says to drink alcoholic drinks with moderation.",
     [
      "સંયમ સાથે આલ્કોહોલિક પીણાં પીવો. આલ્કોહોલ દરેકને અલગ રીતે અસર કરે છે, અને તમારી મર્યાદા જાણવી ખૂબ જ મહત્વપૂર્ણ."
     ]
    ],
    [
     "Give the sentence about getting in early to camp close to the music.",
     [
      "જો તમે જે ક્રિયા થવાની છે તેની નજીક રહેવા ઇચ્છતા હો તો સંગીતની નજીકની કૅમ્પિંગ સાઇટ મેળવવા માટે વહેલા પહોંચો."
     ]
    ],
    [
     "Give the sentence telling the reader to check the requirements of the country they wish to study in.",
     [
      "તમે જે દેશમાં અભ્યાસ કરવા ઈચ્છો છો તે માટે ઈમિગ્રેશન વિભાગ અને સંસ્થા પાસેથી ત્યાંની જરૂરિયાત અંગે વિગતવાર તપાસ કરો."
     ]
    ],
    [
     "Give the notice that travellers are strongly advised to be aware of severe weather.",
     [
      "પ્રવાસીઓને તેમના વિસ્તારને અસર કરતાં ખરાબ હવામાનના કોઈપણ જોખમ વિશે જાગૃત રહેવાની કડક સલાહ આપવામાં આવે છે કારણ કે તેઓ કોઈ પણ મુસાફરી યોજનાઓને અસર કરી શકે છે."
     ]
    ],
    [
     "Say the informal remark “It’s none of your business.”",
     [
      "તું તારું કર"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "તમે કે તું?",
   "lines": [
    [
     "A",
     "તમારું નામ શું છે?",
     "tamāruṃ nām śuṃ che? — What is your name?"
    ],
    [
     "B",
     "મારું નામ રાહુલ છે.",
     "māruṃ nām rāhul che. — My name is Rahul."
    ],
    [
     "A",
     "તમે તુર્કીમાં ક્યાં રહો છો?",
     "tame turkīmāṃ kyāṃ raho cho? — Where in Turkey do you live?"
    ],
    [
     "B",
     "હું તુર્કીમાં રહું છું.",
     "hũ turkīmāṃ rahũ chũ. — I live in Turkey."
    ],
    [
     "B",
     "તારું નામ શું છે?",
     "tāruṃ nām śuṃ che? — What is your name?"
    ],
    [
     "A",
     "મારું નામ સાશા છે.",
     "māruṃ nām sāśā che. — My name is Sasha."
    ]
   ],
   "qs": [
    {
     "q": "What is B’s name?",
     "a": [
      "Rahul"
     ]
    },
    {
     "q": "Which form of “your” does A use at the start?",
     "a": [
      "તમારું",
      "The polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a notice for students you do not know and want to tell them to check the requirements of the country they wish to study in. Use the formal register.",
    "criteria": [
     "Uses તમે, not the informal તું",
     "Ends the instruction with a -ો command such as કરો"
    ],
    "model": [
     "તમે જે દેશમાં અભ્યાસ કરવા ઈચ્છો છો તે માટે ઈમિગ્રેશન વિભાગ અને સંસ્થા પાસેથી ત્યાંની જરૂરિયાત અંગે વિગતવાર તપાસ કરો.",
     "tame je deśmāṃ abhyās karvā icchho cho te māṭe imigreśan vibhāg ane saṃsthā pāsethī tyāṃnī jarūriyāt aṅge vigatvār tapās karo. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ],
    "evidence": [
     "જો તમે જે ક્રિયા થવાની છે તેની નજીક રહેવા ઇચ્છતા હો તો સંગીતની નજીકની કૅમ્પિંગ સાઇટ મેળવવા માટે વહેલા પહોંચો.",
     "jo tame je kriyā thavānī che tenī najīk rahevā icchatā ho to saṃgītnī najīknī kæmping sāiṭ meḷavavā māṭe vahelā pahoṃco. — If you want to be close to the action you're going to have to get in early to get a camping site close to the music."
    ]
   },
   {
    "prompt": "Held back: write a guide sentence telling visitors you do not know to drink alcohol with moderation, mentioning their own limit politely.",
    "criteria": [
     "Uses the -ો command પીવો",
     "Uses તમારી (polite “your”), not તારી"
    ],
    "model": [
     "સંયમ સાથે આલ્કોહોલિક પીણાં પીવો. આલ્કોહોલ દરેકને અલગ રીતે અસર કરે છે, અને તમારી મર્યાદા જાણવી ખૂબ જ મહત્વપૂર્ણ.",
     "saṃyam sāthe ālkohalik pīṇāṃ pīvo. ālkohal darekne alag rīte asar kare che, ane tamārī maryādā jāṇavī khūb ja mahatvapūrṇ. — Drink alcoholic drinks with moderation. Alcohol affects everyone differently, and knowing your limit is very important."
    ],
    "evidence": [
     "આ રીતે, તમે તમારી જાતને શક્ય તેટલી ઓછી થકવશો. યાદ રાખો કે પિયાનોની જેમ મોટા અવાજ માટે ખૂબ બળ કરીને કળ દબાવવાની જરૂર નથી.",
     "ā rīte, tame tamārī jātne śakya teṭalī ochī thakavaśo. yād rākho ke piyānonī jem moṭā avāj māṭe khūb baḷ karīne kaḷ dabāvavānī jarūr nathī. — This way, you will tire yourself out as little as possible. Remember there's no need to hit the keys with a lot of force for extra volume like on the piano."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Means and agent with દ્વારા (“by”, “through”)",
  "goal": "Say how something is done or who does it with દ્વારા, in both active and passive sentences.",
  "can": [
   "Say ફોટોસિન્થેસિસ દ્વારા (by photosynthesis) for means",
   "Say આંતરિક દળો દ્વારા … કરવામાં આવી રહ્યું હતું for the agent of a passive verb",
   "Say ધી એટલાન્ટા જર્નલ-કન્સ્ટિટ્યુશન દ્વારા એક અહેવાલ પ્રકાશિત થયો for who published something"
  ],
  "words": [
   [
    "દ્વારા",
    "by, through",
    "postp",
    "dvārā"
   ],
   [
    "ફોટોસિન્થેસિસ",
    "photosynthesis",
    "n",
    "phoṭosinthesis"
   ],
   [
    "સંચાલન",
    "operation, management",
    "n",
    "saṃcālan"
   ],
   [
    "આંતરિક",
    "internal, interior",
    "adj",
    "āntarik"
   ],
   [
    "દળો",
    "forces, troops",
    "n",
    "daḷo"
   ],
   [
    "પ્રકાશિત",
    "published",
    "adj",
    "prakāśit"
   ],
   [
    "પરીક્ષાના",
    "of the exam",
    "n",
    "parīkṣānā"
   ],
   [
    "પરિણામો",
    "results",
    "n",
    "pariṇāmo"
   ],
   [
    "બેકપેકિંગ",
    "backpacking",
    "n",
    "bekapekiṅg"
   ],
   [
    "પ્રવૃત્તિ",
    "activity",
    "n",
    "pravṛtti"
   ],
   [
    "ખોરાક",
    "food",
    "n",
    "khorāk"
   ],
   [
    "છાંયડો",
    "shade",
    "n",
    "chāṃyaḍo"
   ],
   [
    "સૂર્યમાંથી",
    "from the sun",
    "n",
    "sūryamāṃthī"
   ]
  ],
  "grammar": {
   "title": "Means and agent: દ્વારા",
   "summary": "દ્વારા follows a noun and means “by / through”: it marks the means (ફોટોસિન્થેસિસ દ્વારા, “by photosynthesis”) or the agent of a passive sentence (આંતરિક દળો દ્વારા …, “by interior troops”).",
   "body": [
    "**દ્વારા** is a postposition, so it comes after the noun. When the noun is a method or tool, દ્વારા means “by” or “through”: વનસ્પતિઓ ફોટોસિન્થેસિસ **દ્વારા** સૂર્યમાંથી પોતાનો ખોરાક બનાવે છે (Plants make their food from the sun by photosynthesis) and **સ્કી દ્વારા** બેકપેકિંગ (Backpacking by ski).",
    "When the sentence is passive, દ્વારા marks the doer: વિમાન … **આંતરિક દળો દ્વારા** તેનું સંચાલન કરવામાં આવી રહ્યું હતું (The aircraft … was being operated by interior troops). The passive verb is formed with the -વામાં આવ્યું pattern from the B2 passive unit, and the agent is put before it with દ્વારા. A news-style example with a different verb: **ધી એટલાન્ટા જર્નલ-કન્સ્ટિટ્યુશન દ્વારા** એક અહેવાલ પ્રકાશિત થયો (A report was published by The Atlanta Journal-Constitution).",
    "Notice the order in all three: the noun, then દ્વારા, then the rest of the clause. દ્વારા is formal and written; for a simple tool or instrument in speech you will also meet other words, but in newspapers, guides and reference texts દ્વારા is the standard way of saying “by” or “through”."
   ],
   "ex": [
    [
     "વનસ્પતિઓ ફોટોસિન્થેસિસ દ્વારા સૂર્યમાંથી પોતાનો ખોરાક બનાવે છે. તે છાંયડો પણ આપે છે.",
     "vanaspatio phoṭosinthesis dvārā sūryamāṃthī potāno khorāk banāve che. te chāṃyaḍo paṇ āpe che. — Plants make their food from the sun by photosynthesis. They also provide shade."
    ],
    [
     "વિમાન ઇરકુત્સ્ક તરફ જઈ રહ્યું હતું અને આંતરિક દળો દ્વારા તેનું સંચાલન કરવામાં આવી રહ્યું હતું.",
     "vimān irakutsk taraph jaī rahyuṃ hatuṃ ane āntarik daḷo dvārā tenuṃ saṃcālan karavāmāṃ āvī rahyuṃ hatuṃ. — The aircraft had been headed to Irkutsk and was being operated by interior troops."
    ],
    [
     "થોડા સમય પછી, ધી એટલાન્ટા જર્નલ-કન્સ્ટિટ્યુશન દ્વારા એક અહેવાલ પ્રકાશિત થયો જેમાં પરીક્ષાના પરિણામો સાથેની સમસ્યાઓ દર્શાવવામાં આવી હતી.",
     "thoḍā samay pachī, dhī eṭlāṇṭā jarnal-kanstiṭyuśan dvārā ek ahevāl prakāśit thayo jemāṃ parīkṣānā pariṇāmo sāthenī samasyāo darśāvavāmāṃ āvī hatī. — Shortly after, The Atlanta Journal-Constitution published a report showing problems with test results."
    ],
    [
     "સ્કી દ્વારા બેકપેકિંગ: આ પ્રવૃત્તિને બેકકન્ટ્રી સ્કી, સ્કી ટૂરિંગ અથવા સ્કી હાઇકિંગ પણ કહેવામાં આવે છે.",
     "skī dvārā bekapekiṅg: ā pravṛttine bekakanṭrī skī, skī ṭūriṅg athavā skī hāikiṅg paṇ kahevāmāṃ āve che. — Backpacking by ski: This activity is also called backcountry ski, ski touring or ski hiking."
    ]
   ],
   "drills": [
    [
     "Give the sentence about how plants make their food.",
     [
      "વનસ્પતિઓ ફોટોસિન્થેસિસ દ્વારા સૂર્યમાંથી પોતાનો ખોરાક બનાવે છે. તે છાંયડો પણ આપે છે."
     ]
    ],
    [
     "Give the sentence about the aircraft headed to Irkutsk.",
     [
      "વિમાન ઇરકુત્સ્ક તરફ જઈ રહ્યું હતું અને આંતરિક દળો દ્વારા તેનું સંચાલન કરવામાં આવી રહ્યું હતું."
     ]
    ],
    [
     "Give the sentence about the report published by The Atlanta Journal-Constitution.",
     [
      "થોડા સમય પછી, ધી એટલાન્ટા જર્નલ-કન્સ્ટિટ્યુશન દ્વારા એક અહેવાલ પ્રકાશિત થયો જેમાં પરીક્ષાના પરિણામો સાથેની સમસ્યાઓ દર્શાવવામાં આવી હતી."
     ]
    ],
    [
     "Give the sentence that begins “Backpacking by ski”.",
     [
      "સ્કી દ્વારા બેકપેકિંગ: આ પ્રવૃત્તિને બેકકન્ટ્રી સ્કી, સ્કી ટૂરિંગ અથવા સ્કી હાઇકિંગ પણ કહેવામાં આવે છે."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "દ્વારા",
   "lines": [
    [
     "A",
     "વનસ્પતિઓ ખોરાક કેવી રીતે બનાવે છે?",
     "vanaspatio khorāk kevī rīte banāve che? — How do plants make food?"
    ],
    [
     "B",
     "ફોટોસિન્થેસિસ દ્વારા.",
     "phoṭosinthesis dvārā. — By photosynthesis."
    ],
    [
     "A",
     "શું તે છાંયડો પણ આપે છે?",
     "śuṃ te chāṃyaḍo paṇ āpe che? — Do they also give shade?"
    ],
    [
     "B",
     "તે છાંયડો પણ આપે છે.",
     "te chāṃyaḍo paṇ āpe che. — They also give shade."
    ],
    [
     "A",
     "વિમાન ક્યાં જઈ રહ્યું હતું?",
     "vimān kyāṃ jaī rahyuṃ hatuṃ? — Where was the aircraft going?"
    ],
    [
     "B",
     "ઇરકુત્સ્ક તરફ.",
     "irakutsk taraph. — Towards Irkutsk."
    ]
   ],
   "qs": [
    {
     "q": "How do plants make food?",
     "a": [
      "By photosynthesis",
      "Through photosynthesis"
     ]
    },
    {
     "q": "Where was the aircraft headed?",
     "a": [
      "Irkutsk",
      "Towards Irkutsk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text that explains how something is done and who does it: say how plants make food, what the aircraft was doing and who operated it. Use દ્વારા in most sentences and at least two words from the list. Aim for roughly 80 to 150 words.",
   "sub": "A good answer puts the means or the agent before દ્વારા and keeps the passive verb at the end of the clause.",
   "use": [
    "ફોટોસિન્થેસિસ",
    "સંચાલન"
   ],
   "model": [
    "વનસ્પતિઓ ફોટોસિન્થેસિસ દ્વારા પોતાનો ખોરાક બનાવે છે. તેઓ મૂળ દ્વારા જમીનમાંથી પાણી લે છે અને પાંદડાં દ્વારા હવામાંથી કાર્બન ડાયોક્સાઇડ લે છે. સૂર્યના પ્રકાશની મદદથી આ બંનેમાંથી ખાંડ બને છે, અને ઓક્સિજન હવામાં છોડવામાં આવે છે. આમ, વનસ્પતિઓ દ્વારા માત્ર તેમનો જ નહીં, પણ આપણો ખોરાક પણ તૈયાર કરવામાં આવે છે. હવે બીજું ઉદાહરણ જોઈએ. પૂર પછી રસ્તાઓ બંધ હતા, તેથી એક ગામમાં વિમાન દ્વારા દવાઓ મોકલવામાં આવી. વિમાન ઉત્તર તરફ જઈ રહ્યું હતું અને સેના દ્વારા તેનું સંચાલન કરવામાં આવી રહ્યું હતું. પાઇલટને રેડિયો દ્વારા હવામાનની માહિતી આપવામાં આવતી હતી. ગામમાં ડૉક્ટરો દ્વારા આ દવાઓ બીમાર લોકોને આપવામાં આવી. એક કલાક પછી વિમાન સુરક્ષિત રીતે પાછું આવ્યું.",
    "The model puts means (ફોટોસિન્થેસિસ, મૂળ, વિમાન, રેડિયો) and agents (વનસ્પતિઓ, સેના, ડૉક્ટરો) before દ્વારા, with the passive (-વામાં આવવું) at the end of the clause for agents. The flight is invented for the exercise."
   ]
  }
 }
]);
