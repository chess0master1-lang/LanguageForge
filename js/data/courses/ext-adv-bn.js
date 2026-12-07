import { advBlock } from './_adv.js';

// Bengali B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BN = advBlock('bn', 28, [
 {
  "level": "B1",
  "title": "যখন … তখন: telling events in order",
  "goal": "Narrate past and future events in order with যখন … তখন, আগে, পরে and the repeated -তে form for 'while'.",
  "can": [
   "Link two events with যখন … তখন and তখনই: যখন আমার শেষ হবে তখনই ফিরে আসবো",
   "Say 'before', 'ago' and 'after' with আগে and পরে: সকালের আগে, তিন দিন আগে",
   "Say 'while doing' with a repeated -তে form: পড়তে পড়তে"
  ],
  "words": [
   [
    "যখন",
    "when (linking clause)",
    "conj",
    "jôkhon"
   ],
   [
    "তখন",
    "then, at that time",
    "adv",
    "tôkhon"
   ],
   [
    "সময়",
    "time; while (after a verbal noun)",
    "n",
    "sômoy"
   ],
   [
    "আগে",
    "before; ago",
    "adv",
    "age"
   ],
   [
    "পরে",
    "after, later",
    "adv",
    "pôre"
   ],
   [
    "তারপর",
    "then, after that",
    "adv",
    "tarpor"
   ],
   [
    "প্রথমে",
    "at first",
    "adv",
    "prôthome"
   ],
   [
    "শেষ",
    "end; finished",
    "n",
    "shesh"
   ],
   [
    "ফিরে আসবো",
    "I'll come back",
    "phrase",
    "phire asbo"
   ],
   [
    "ঘুমিয়ে গিয়েছিলাম",
    "I had fallen asleep",
    "phrase",
    "ghumiye giyechhilam"
   ],
   [
    "রওনা দিয়েছেন",
    "has set off (polite)",
    "phrase",
    "rôona diyechhen"
   ],
   [
    "গত পরশু",
    "the day before yesterday",
    "phrase",
    "gôto pôrshu"
   ],
   [
    "সকালের",
    "of the morning",
    "n",
    "sôkaler"
   ]
  ],
  "grammar": {
   "title": "Time clauses: যখন … তখন, আগে, পরে, -তে -তে",
   "summary": "যখন … তখন links two events in time: যখন আমার শেষ হবে তখনই ফিরে আসবো (I'll be back when I'm done).",
   "body": [
    "To join two events in time, Bengali puts **যখন** (when) in the first clause and **তখন** (then) at the start of the second, just as the B1 relative pattern pairs যে with সে: **যখন টম খুশি, তখন আমিও খুশি** (When Tom's happy, I'm happy). The যখন clause comes first and the main clause follows it.",
    "Adding the emphatic **-ই** gives **তখনই**, 'right then, at that very moment': **যখন আমার শেষ হবে তখনই ফিরে আসবো** (I'll be back when I'm done). Notice that the যখন clause itself uses the future **হবে** for an event that has not happened yet, where English says 'when I'm done'.",
    "**আগে** means 'before' after a noun in the genitive: **সকালের আগে** (before morning), as in **আমি সকালের আগে ফিরে আসবো**. After an amount of time it means 'ago': **তিন দিন আগে তিনি বাংলাদেশে এসেছেন** (He came to Bangladesh three days ago). Its partner **পরে** 'after' also follows the genitive: **বেলজিয়ান বিপ্লবের পরে** (after the Belgian Revolution).",
    "To say that one thing happened while another was going on, repeat the **-তে** form of the verb: **পড়তে পড়তে** 'while reading', as in **আমি পড়তে পড়তে ঘুমিয়ে গিয়েছিলাম** (I fell asleep while reading). A noun in the genitive with **সময়** does a similar job: **মঠগুলো পরিদর্শনের সময়** 'while visiting the monasteries'.",
    "To tell a story in steps, use **প্রথমে** (at first) and **তারপর** (then): **মহাকাশে উপগ্রহটি কলটি পেয়েছে তারপর তখনই তা প্রতিফলিত করেছে** (The satellite gets the call and then reflects it back almost at once)."
   ],
   "ex": [
    [
     "যখন আমার শেষ হবে তখনই ফিরে আসবো।",
     "jôkhon amar shesh hobe tôkhoni phire asbo — I'll be back when I'm done."
    ],
    [
     "যখন টম খুশি, তখন আমিও খুশি।",
     "jôkhon ṭôm khushi, tôkhon amio khushi — When Tom's happy, I'm happy."
    ],
    [
     "আমি সকালের আগে ফিরে আসবো।",
     "ami sôkaler age phire asbo — I'll be back before morning."
    ],
    [
     "তিন দিন আগে তিনি বাংলাদেশে এসেছেন।",
     "tin din age tini bangladeshe eshechhen — He came to Bangladesh three days ago."
    ],
    [
     "আমি পড়তে পড়তে ঘুমিয়ে গিয়েছিলাম।",
     "ami pôṛte pôṛte ghumiye giyechhilam — I fell asleep while reading."
    ],
    [
     "মহাকাশে উপগ্রহটি কলটি পেয়েছে তারপর তখনই তা প্রতিফলিত করেছে।",
     "môhakashe upogrôhoṭi kôlṭi peyechhe tarpor tôkhoni ta protiphôlito kôrechhe — The satellite in space gets the call and then reflects it back down, almost instantly."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I'll be back when I'm done.",
     [
      "যখন আমার শেষ হবে তখনই ফিরে আসবো।"
     ]
    ],
    [
     "Say in Bengali: I fell asleep while reading.",
     [
      "আমি পড়তে পড়তে ঘুমিয়ে গিয়েছিলাম।"
     ]
    ],
    [
     "Say in Bengali: I'll be back before morning.",
     [
      "আমি সকালের আগে ফিরে আসবো।"
     ]
    ],
    [
     "Say in Bengali (polite, about a man): He came to Bangladesh three days ago.",
     [
      "তিন দিন আগে তিনি বাংলাদেশে এসেছেন।"
     ]
    ],
    [
     "Say in Bengali: When Tom's happy, I'm happy too.",
     [
      "যখন টম খুশি, তখন আমিও খুশি।"
     ]
    ],
    [
     "Say in Bengali: I'll be back in ten minutes.",
     [
      "আমি দশ মিনিটের মধ্যে ফিরে আসবো।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "টম কোথায়?",
   "lines": [
    [
     "A",
     "তুমি কটার সময় ঘুমাতে যাও?",
     "tumi kôṭar sômoy ghumate jao? — What time do you go to bed?"
    ],
    [
     "B",
     "কাল আমি পড়তে পড়তে ঘুমিয়ে গিয়েছিলাম।",
     "kal ami pôṛte pôṛte ghumiye giyechhilam — Yesterday I fell asleep while reading."
    ],
    [
     "A",
     "টম কোথায়?",
     "ṭôm kothay? — Where is Tom?"
    ],
    [
     "B",
     "উনি গত পরশু লন্ডনের উদ্দেশ্যে রওনা দিয়েছেন।",
     "uni gôto pôrshu lôndôner uddeshshe rôona diyechhen — He left for London the day before yesterday."
    ],
    [
     "A",
     "উনি কখন ফিরে আসবেন?",
     "uni kôkhon phire asben? — When will he come back?"
    ],
    [
     "B",
     "যখন তার কাজ শেষ হবে তখনই ফিরে আসবেন।",
     "jôkhon tar kaj shesh hobe tôkhoni phire asben — He'll come back as soon as his work is done."
    ],
    [
     "A",
     "ঠিক আছে। আমি দশ মিনিটের মধ্যে ফিরে আসবো।",
     "ṭhik achhe. ami dôsh miniṭer môddhe phire asbo — OK. I'll be back in ten minutes."
    ]
   ],
   "qs": [
    {
     "q": "When did Tom leave for London?",
     "a": [
      "the day before yesterday",
      "day before yesterday"
     ]
    },
    {
     "q": "What happened to B while reading?",
     "a": [
      "B fell asleep",
      "fell asleep"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "আমি ওখানে গিয়েছি: experiences and results",
  "goal": "Talk about what you have done and seen, how long you spent somewhere, and what has not happened yet.",
  "can": [
   "Report experiences with the perfect: আমি ওখানে গিয়েছি, টম ওটা দেখেছে",
   "Say 'not yet' with এখনো + -নি: সে এখনো আসেনি",
   "Say how long it has been with … অনেকদিন হয়ে গেছে"
  ],
  "words": [
   [
    "ঘুরেছো",
    "you (have) visited, toured",
    "v",
    "ghurechho"
   ],
   [
    "কাটিয়েছি",
    "I (have) spent (time)",
    "v",
    "kaṭiyechhi"
   ],
   [
    "জাদুঘর",
    "museum",
    "n",
    "jadughôr"
   ],
   [
    "কতগুলো",
    "how many",
    "adj",
    "kôtogulo"
   ],
   [
    "এখনো",
    "still; (with a negative) yet",
    "adv",
    "ekhono"
   ],
   [
    "আসেনি",
    "has not come",
    "v",
    "asheni"
   ],
   [
    "আগেও",
    "before too, previously",
    "adv",
    "ageo"
   ],
   [
    "আগেই",
    "already, earlier",
    "adv",
    "agei"
   ],
   [
    "অনেকদিন",
    "a long time",
    "adv",
    "ônekdin"
   ],
   [
    "একসাথে",
    "together",
    "adv",
    "æksathe"
   ],
   [
    "দুপুরের খাবার",
    "lunch",
    "phrase",
    "dupurer khabar"
   ],
   [
    "আমন্ত্রণ",
    "invitation",
    "n",
    "amôntrôn"
   ],
   [
    "গিয়েছি",
    "I have been, I have gone",
    "v",
    "giyechhi"
   ],
   [
    "দেখেছে",
    "has seen",
    "v",
    "dekhechhe"
   ]
  ],
  "grammar": {
   "title": "Experiences: the perfect, এখনো … -নি, আগেই",
   "summary": "The perfect reports an experience that still counts now: আমি ওখানে গিয়েছি (I've been there).",
   "body": [
    "For something you have done or seen whose result still counts now, Bengali uses the perfect, with the ending **-েছি** for আমি, **-েছো** for তুমি, **-েছে** for সে or a name, and **-েছেন** for আপনি or তিনি. Compare **আমি ওখানে গিয়েছি** (I've been there), **টম ওটা দেখেছে** (Tom has seen it) and **তিনি বাংলাদেশে এসেছেন** (He has come to Bangladesh).",
    "Questions about experiences use the same form: **তুমি কতগুলো জাদুঘর ঘুরেছো?** (How many museums did you visit?). With a length of time it says how long you spent somewhere: **আমি অস্ট্রেলিয়ায় তিন সপ্তাহ কাটিয়েছি** (I spent three weeks in Australia). There is no separate word for 'for' before **তিন সপ্তাহ**.",
    "'Not yet' is **এখনো** with the negative **-নি** you learned at A2 (করিনি): **সে এখনো আসেনি** (He hasn't come yet). Without a negative, এখনো means 'still': **আমরা এখনও কাজ করছি** (We're still working); both spellings, এখনো and এখনও, occur.",
    "**আগেও** means 'before too, on an earlier occasion': **আবার আগেও এরকম ব্যথা লেগেছে** (I've had this pain before). **আগেই** means 'already, earlier': **যারা দুই সপ্তাহ আগেই ট্রফি জিতেছিল** (who had already won the trophy two weeks ago).",
    "To say how long it has been since something happened, put the event in the perfect and add **অনেকদিন হয়ে গেছে** (a long time has gone by): **আমরা একসাথে দুপুরের খাবার খেয়েছি অনেকদিন হয়ে গেছে** (It's been a while since we've had lunch together)."
   ],
   "ex": [
    [
     "আমি ওখানে গিয়েছি।",
     "ami okhane giyechhi — I've been there."
    ],
    [
     "টম ওটা দেখেছে।",
     "ṭôm oṭa dekhechhe — Tom has seen it."
    ],
    [
     "তুমি কতগুলো জাদুঘর ঘুরেছো?",
     "tumi kôtogulo jadughôr ghurechho? — How many museums did you visit?"
    ],
    [
     "আমি অস্ট্রেলিয়ায় তিন সপ্তাহ কাটিয়েছি।",
     "ami ôsṭreliyay tin sôptaho kaṭiyechhi — I spent three weeks in Australia."
    ],
    [
     "সে এখনো আসেনি।",
     "she ekhono asheni — He hasn't come yet."
    ],
    [
     "আমরা একসাথে দুপুরের খাবার খেয়েছি অনেকদিন হয়ে গেছে।",
     "amra æksathe dupurer khabar kheyechhi ônekdin hoye gechhe — It's been a while since we've had lunch together."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I've been there.",
     [
      "আমি ওখানে গিয়েছি।"
     ]
    ],
    [
     "Say in Bengali: Tom has seen it.",
     [
      "টম ওটা দেখেছে।"
     ]
    ],
    [
     "Say in Bengali: He hasn't come yet.",
     [
      "সে এখনো আসেনি।",
      "ও এখনো আসেনি।"
     ]
    ],
    [
     "Say in Bengali: I spent three weeks in Australia.",
     [
      "আমি অস্ট্রেলিয়ায় তিন সপ্তাহ কাটিয়েছি।"
     ]
    ],
    [
     "Ask a friend (তুমি): How many museums did you visit?",
     [
      "তুমি কতগুলো জাদুঘর ঘুরেছো?"
     ]
    ],
    [
     "Say in Bengali: I invited my friends.",
     [
      "আমি আমার বন্ধুদের আমন্ত্রণ জানিয়েছি।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "অনেকদিন পরে",
   "lines": [
    [
     "A",
     "আমরা একসাথে দুপুরের খাবার খেয়েছি অনেকদিন হয়ে গেছে।",
     "amra æksathe dupurer khabar kheyechhi ônekdin hoye gechhe — It's been a while since we've had lunch together."
    ],
    [
     "B",
     "হ্যাঁ, আমি অস্ট্রেলিয়ায় তিন সপ্তাহ কাটিয়েছি।",
     "hæ̃, ami ôsṭreliyay tin sôptaho kaṭiyechhi — Yes, I spent three weeks in Australia."
    ],
    [
     "A",
     "তুমি কতগুলো জাদুঘর ঘুরেছো?",
     "tumi kôtogulo jadughôr ghurechho? — How many museums did you visit?"
    ],
    [
     "B",
     "তিনটে। আর তুমি?",
     "tinṭe. ar tumi? — Three. And you?"
    ],
    [
     "A",
     "আমি ওখানে গিয়েছি।",
     "ami okhane giyechhi — I've been there."
    ],
    [
     "B",
     "তুমি আজ রাতে খাবারের জন্য আমার বাসায় আসো না কেন? আমি আমার বন্ধুদের আমন্ত্রণ জানিয়েছি।",
     "tumi aj rate khabarer jonno amar basay asho na kæno? ami amar bondhuder amôntrôn janiyechhi — Why don't you come to my place for dinner tonight? I invited my friends."
    ],
    [
     "A",
     "টম কি আসবে?",
     "ṭôm ki asbe? — Will Tom come?"
    ],
    [
     "B",
     "আমি জানিনা।",
     "ami janina — I don't know."
    ]
   ],
   "qs": [
    {
     "q": "Where did B spend three weeks?",
     "a": [
      "in Australia",
      "Australia"
     ]
    },
    {
     "q": "How many museums did B visit?",
     "a": [
      "three",
      "3"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message (80–100 words) to a friend you have not seen for a long time. Say where you have been, how long you spent there and what you saw, mention someone who has not come yet, and invite your friend to dinner.",
   "sub": "Perfect forms (কাটিয়েছি, দেখেছি), এখনো + -নি for 'not yet', অনেকদিন হয়ে গেছে, and an invitation.",
   "use": [
    "কাটিয়েছি",
    "জাদুঘর",
    "আমন্ত্রণ"
   ],
   "model": [
    "প্রিয় রিতা, কেমন আছো? আমরা একসাথে দুপুরের খাবার খেয়েছি অনেকদিন হয়ে গেছে। আমি অস্ট্রেলিয়ায় গিয়েছিলাম, ওখানে তিন সপ্তাহ কাটিয়েছি। আমি তিনটে জাদুঘর দেখেছি, আর সমুদ্রের ধারে অনেক হেঁটেছি। আমি অনেক ছবিও তুলেছি, কিন্তু এখনো কাউকে দেখাইনি। তুমি আজ রাতে আমার বাসায় খেতে আসো না! আমি আমার বন্ধুদের আমন্ত্রণ জানিয়েছি। মিনা এসে গেছে, কিন্তু টম এখনো আসেনি। আমি মাছ আর ভাত রান্না করেছি, আর তোমার জন্য একটা ছোট উপহারও এনেছি। রাত আটটার মধ্যে চলে এসো। আমরা খেতে খেতে গল্প করব আর ছবিগুলো দেখব।",
    "Opens with অনেকদিন হয়ে গেছে, reports experiences in the perfect, uses এখনো … দেখাইনি / আসেনি and makes the invitation warm with আসো না!"
   ]
  }
 },
 {
  "level": "B1",
  "title": "কারণ, তাই, -র জন্য: reasons and purposes",
  "goal": "Give reasons and purposes with -র জন্য, কারণ, যেহেতু, তাই and সেজন্য.",
  "can": [
   "State a purpose with a verbal noun + জন্য: পৌঁছানোর জন্য",
   "Give a reason with কারণ or যেহেতু",
   "State a result with তাই or সেজন্য"
  ],
  "words": [
   [
    "জন্য",
    "for; in order to (after a verbal noun)",
    "prep",
    "jonno"
   ],
   [
    "যেহেতু",
    "since, because",
    "conj",
    "jehetu"
   ],
   [
    "সেজন্য",
    "that's why, for that reason",
    "adv",
    "sejonno"
   ],
   [
    "তাই",
    "so, therefore",
    "conj",
    "tai"
   ],
   [
    "সময়মতো",
    "on time",
    "adv",
    "sômoymoto"
   ],
   [
    "পৌঁছানোর",
    "of reaching (verbal noun)",
    "n",
    "pouchhanor"
   ],
   [
    "দৌঁড়েছিলাম",
    "I ran",
    "v",
    "dounṛechhilam"
   ],
   [
    "বেছে নিয়েছি",
    "I have chosen",
    "phrase",
    "bechhe niyechhi"
   ],
   [
    "মজার",
    "interesting, fun",
    "adj",
    "môjar"
   ],
   [
    "শিক্ষামূলক",
    "instructive, educational",
    "adj",
    "shikkhamulok"
   ],
   [
    "দরকার",
    "need; necessary",
    "n",
    "dôrkar"
   ],
   [
    "সাহায্য",
    "help",
    "n",
    "sahajjo"
   ]
  ],
  "grammar": {
   "title": "Purpose and reason: -র জন্য, কারণ, যেহেতু, তাই",
   "summary": "A verbal noun with জন্য gives a purpose: সময়মতো পৌঁছানোর জন্য আমি দৌঁড়েছিলাম (I ran in order to be on time).",
   "body": [
    "To give a purpose, put the verbal noun in the genitive and add **জন্য**: **পৌঁছানোর জন্য** 'in order to reach'. The purpose phrase comes before the main verb, in line with Bengali's verb-final order: **সময়মতো পৌঁছানোর জন্য আমি দৌঁড়েছিলাম** (I ran in order to be on time). With an ordinary noun, -এর জন্য means 'for': **খাবারের জন্য** 'for dinner'.",
    "**কারণ** introduces a reason after the main statement: **আমি এটা বেছে নিয়েছি কারণ এটা যেমন মজার তেমনি শিক্ষামূলক** (I have chosen it because it is both interesting and instructive). The pair **যেমন … তেমনি** in that sentence means 'both … and'.",
    "**যেহেতু** 'since' puts the reason first, and it can follow the subject: **টম যেহেতু ফরাসি ভাষায় কথা বলছিলো, আমি ওর কথা কিছুই বুঝতে পারছিলাম না** (Since Tom was speaking in French, I couldn't understand what he was saying).",
    "To state the result in a second clause, use **তাই** 'so' or **সেজন্য** 'that's why': **ট্রেনটা সময় মতোই এসেছিলো, তাই আমাদের একদমই অপেক্ষা করতে হয়নি** (The train arrived on time, so we didn't have to wait at all); **সেজন্য আমাদের আপনার সাহায্য দরকার** (That's why we need your help). With **দরকার** 'need' the person who needs is in the genitive, **আমাদের**, just as Bengali expresses 'having' with the genitive."
   ],
   "ex": [
    [
     "সময়মতো পৌঁছানোর জন্য আমি দৌঁড়েছিলাম।",
     "sômoymoto pouchhanor jonno ami dounṛechhilam — I ran in order to be on time."
    ],
    [
     "আমি এটা বেছে নিয়েছি কারণ এটা যেমন মজার তেমনি শিক্ষামূলক।",
     "ami eṭa bechhe niyechhi karon eṭa jæmon môjar temni shikkhamulok — I have chosen it because it is both interesting and instructive."
    ],
    [
     "টম যেহেতু ফরাসি ভাষায় কথা বলছিলো, আমি ওর কথা কিছুই বুঝতে পারছিলাম না।",
     "ṭôm jehetu phôrashi bhashay kôtha bôlchhilo, ami or kôtha kichhui bujhte parchhilam na — Since Tom was speaking in French, I couldn't understand what he was saying."
    ],
    [
     "ট্রেনটা সময় মতোই এসেছিলো, তাই আমাদের একদমই অপেক্ষা করতে হয়নি।",
     "ṭrenṭa sômoy motoi eshechhilo, tai amader ekdômi opekkha kôrte hoyni — The train arrived on time, so we didn't have to wait at all."
    ],
    [
     "সেজন্য আমাদের আপনার সাহায্য দরকার।",
     "sejonno amader apnar sahajjo dôrkar — That's why we need your help."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: I ran in order to be on time.",
     [
      "সময়মতো পৌঁছানোর জন্য আমি দৌঁড়েছিলাম।"
     ]
    ],
    [
     "Say in Bengali (polite): That's why we need your help.",
     [
      "সেজন্য আমাদের আপনার সাহায্য দরকার।"
     ]
    ],
    [
     "Say in Bengali: I have chosen it because it is both interesting and instructive.",
     [
      "আমি এটা বেছে নিয়েছি কারণ এটা যেমন মজার তেমনি শিক্ষামূলক।"
     ]
    ],
    [
     "Say in Bengali: Sami needs to do something about that.",
     [
      "সামির ঐ বিষয়ে কিছু করা দরকার।"
     ]
    ],
    [
     "Say in Bengali: The train arrived on time, so we didn't have to wait at all.",
     [
      "ট্রেনটা সময় মতোই এসেছিলো, তাই আমাদের একদমই অপেক্ষা করতে হয়নি।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "এত তাড়াতাড়ি কেন?",
   "lines": [
    [
     "A",
     "এত তাড়াতাড়ি কেন?",
     "æto taṛataṛi kæno? — Why are you so early?"
    ],
    [
     "B",
     "ট্রেনটা সময় মতোই এসেছিলো, তাই আমাদের একদমই অপেক্ষা করতে হয়নি।",
     "ṭrenṭa sômoy motoi eshechhilo, tai amader ekdômi opekkha kôrte hoyni — The train arrived on time, so we didn't have to wait at all."
    ],
    [
     "A",
     "আর টম?",
     "ar ṭôm? — And Tom?"
    ],
    [
     "B",
     "টম যেহেতু ফরাসি ভাষায় কথা বলছিলো, আমি ওর কথা কিছুই বুঝতে পারছিলাম না।",
     "ṭôm jehetu phôrashi bhashay kôtha bôlchhilo, ami or kôtha kichhui bujhte parchhilam na — Since Tom was speaking in French, I couldn't understand what he was saying."
    ],
    [
     "A",
     "আমি ফরাসি ভাষায় কথা বলতে পারি।",
     "ami phôrashi bhashay kôtha bôlte pari — I can speak French."
    ],
    [
     "B",
     "সেজন্য আমাদের আপনার সাহায্য দরকার।",
     "sejonno amader apnar sahajjo dôrkar — That's why we need your help."
    ],
    [
     "A",
     "ঠিক আছে।",
     "ṭhik achhe — OK."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B have to wait?",
     "a": [
      "the train arrived on time",
      "the train was on time"
     ]
    },
    {
     "q": "Why does B need A's help?",
     "a": [
      "A can speak French",
      "because A speaks French"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-এর চেয়ে, সবচেয়ে: comparing",
  "goal": "Compare people, things and languages with -এর চেয়ে, থেকে, বেশি and সবচেয়ে, and read a short article that compares languages.",
  "can": [
   "Compare two things with -এর চেয়ে or থেকে: ব্যাকটেরিয়ার চেয়ে ভাইরাস অনেক ছোট",
   "Say 'more' and 'far more' with বেশি and অনেক বেশি",
   "Say 'the most' with সবচেয়ে … হলো"
  ],
  "words": [
   [
    "চেয়ে",
    "than",
    "prep",
    "cheye"
   ],
   [
    "সবচেয়ে",
    "most (of all)",
    "adv",
    "sôbcheye"
   ],
   [
    "থেকে",
    "than; from",
    "prep",
    "theke"
   ],
   [
    "বেশি",
    "more",
    "adv",
    "beshi"
   ],
   [
    "কঠিন",
    "difficult",
    "adj",
    "kôṭhin"
   ],
   [
    "সহজ",
    "easy",
    "adj",
    "sôhoj"
   ],
   [
    "প্রাচীন",
    "ancient, old",
    "adj",
    "prachin"
   ],
   [
    "গুরুত্বপূর্ণ",
    "important",
    "adj",
    "gurutwopurno"
   ],
   [
    "অপেক্ষাকৃত",
    "relatively",
    "adv",
    "ôpekkhakrito"
   ],
   [
    "জটিল",
    "complex",
    "adj",
    "jôṭil"
   ],
   [
    "সমৃদ্ধ",
    "rich",
    "adj",
    "sômriddho"
   ],
   [
    "উৎস",
    "source",
    "n",
    "utsho"
   ],
   [
    "বিদেশী",
    "foreign",
    "adj",
    "bideshi"
   ],
   [
    "ব্যাকরণ",
    "grammar",
    "n",
    "bækorôn"
   ]
  ],
  "grammar": {
   "title": "Comparison: -এর চেয়ে, থেকে, সবচেয়ে",
   "summary": "The standard of comparison takes the genitive and চেয়ে: ব্যাকটেরিয়ার চেয়ে ভাইরাস অনেক ছোট (Viruses are much smaller than bacteria).",
   "body": [
    "To say 'X is more … than Y', put Y in the genitive and add **চেয়ে**; the adjective itself does not change: **ব্যাকটেরিয়ার চেয়ে ভাইরাস অনেক ছোট** (Viruses are much smaller than bacteria). The standard can come before the subject, as here, or after it.",
    "**থেকে** can take the place of চেয়ে: **আমার ভাই আমার থেকে দু' বছরের বড়** (My brother is two years older than I am). The size of the difference goes in the genitive, **দু' বছরের** 'by two years'.",
    "**বেশি** 'more' goes before an adjective or a verb: **অন্যান্য বিদেশী ভাষার চেয়ে চীনা ভাষা বেশি কঠিন** (Chinese is more difficult than other foreign languages), **আমি আপেলের চেয়ে কলা বেশি পছন্দ করি** (I like bananas more than apples). **অনেক** 'much, far' raises it further: **এটা অনেক বেশি গুরুত্বপূর্ণ** (That's far more important).",
    "For 'the most', put **সবচেয়ে** before the adjective; a common frame is 'X's most … is Y' with **হলো**: **বাংলাদেশের সবচেয়ে প্রাচীন জাদুঘর হলো বরেন্দ্র গবেষণা জাদুঘর** (The Varendra Research Museum is the oldest museum in Bangladesh). The variant **সবথেকে** also occurs: **বিশ্বের সবথেকে প্রাচীনতম বইটি** (the earliest known book in the world).",
    "In written Bengali, **অপেক্ষাকৃত** 'relatively' compares without naming a standard: **ফার্সি ভাষার একটি অপেক্ষাকৃত সহজ এবং প্রায় সাধারণ ব্যাকরণ আছে** (Persian has a relatively easy and mostly regular grammar)."
   ],
   "ex": [
    [
     "আমার ভাই আমার থেকে দু' বছরের বড়।",
     "amar bhai amar theke du' bôchhorer bôṛo — My brother is two years older than I am."
    ],
    [
     "আমি আপেলের চেয়ে কলা বেশি পছন্দ করি।",
     "ami apeler cheye kôla beshi pôchhondo kori — I like bananas more than apples."
    ],
    [
     "ব্যাকটেরিয়ার চেয়ে ভাইরাস অনেক ছোট।",
     "bækṭeriyar cheye bhairas ônek chhoṭo — Viruses are much smaller than bacteria."
    ],
    [
     "অন্যান্য বিদেশী ভাষার চেয়ে চীনা ভাষা বেশি কঠিন।",
     "ônnanno bideshi bhashar cheye china bhasha beshi kôṭhin — Chinese is more difficult than other foreign languages."
    ],
    [
     "বাংলাদেশের সবচেয়ে প্রাচীন জাদুঘর হলো বরেন্দ্র গবেষণা জাদুঘর।",
     "bangladesher sôbcheye prachin jadughôr holo bôrendro gobeshona jadughôr — The Varendra Research Museum is the oldest museum in Bangladesh."
    ],
    [
     "এটা অনেক বেশি গুরুত্বপূর্ণ।",
     "eṭa ônek beshi gurutwopurno — That's far more important."
    ]
   ],
   "drills": [
    [
     "Say in Bengali: My brother is two years older than I am.",
     [
      "আমার ভাই আমার থেকে দু' বছরের বড়।"
     ]
    ],
    [
     "Say in Bengali: I like bananas more than apples.",
     [
      "আমি আপেলের চেয়ে কলা বেশি পছন্দ করি।"
     ]
    ],
    [
     "Say in Bengali: Viruses are much smaller than bacteria.",
     [
      "ব্যাকটেরিয়ার চেয়ে ভাইরাস অনেক ছোট।"
     ]
    ],
    [
     "Say in Bengali: Chinese is more difficult than other foreign languages.",
     [
      "অন্যান্য বিদেশী ভাষার চেয়ে চীনা ভাষা বেশি কঠিন।"
     ]
    ],
    [
     "Say in Bengali: That's far more important.",
     [
      "এটা অনেক বেশি গুরুত্বপূর্ণ।"
     ]
    ],
    [
     "Say in Bengali: The beginning is the most important part of the work.",
     [
      "কোনো কাজের সবচেয়ে গুরুত্বপূর্ণ অংশ হলো কাজটি শুরু করা।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "কোন ভাষা বেশি কঠিন?",
   "lines": [
    [
     "A",
     "আপনি কোন ভাষা পড়ছেন?",
     "apni kon bhasha pôṛchhen? — Which language are you studying?"
    ],
    [
     "B",
     "চীনা। অন্যান্য বিদেশী ভাষার চেয়ে চীনা ভাষা বেশি কঠিন।",
     "china. ônnanno bideshi bhashar cheye china bhasha beshi kôṭhin — Chinese. Chinese is more difficult than other foreign languages."
    ],
    [
     "A",
     "ফার্সি ভাষার একটি অপেক্ষাকৃত সহজ এবং প্রায় সাধারণ ব্যাকরণ আছে।",
     "pharsi bhashar ekṭi ôpekkhakrito sôhoj ebong prae sadharon bækorôn achhe — Persian has a relatively easy and mostly regular grammar."
    ],
    [
     "B",
     "কিন্তু আমি চীনা ভাষা বেশি পছন্দ করি।",
     "kintu ami china bhasha beshi pôchhondo kori — But I like Chinese more."
    ],
    [
     "A",
     "আমার ভাই আমার থেকে দু' বছরের বড়। সে চীনা ভাষা পড়ছে।",
     "amar bhai amar theke du' bôchhorer bôṛo. she china bhasha pôṛchhe — My brother is two years older than me. He is studying Chinese."
    ],
    [
     "B",
     "কোনো কাজের সবচেয়ে গুরুত্বপূর্ণ অংশ হলো কাজটি শুরু করা।",
     "kono kajer sôbcheye gurutwopurno ôngsho holo kajṭi shuru kôra — The beginning is the most important part of the work."
    ]
   ],
   "qs": [
    {
     "q": "Which language does B find more difficult than other foreign languages?",
     "a": [
      "Chinese"
     ]
    },
    {
     "q": "Who else is studying Chinese?",
     "a": [
      "A's brother",
      "the brother"
     ]
    }
   ]
  },
  "text": {
   "title": "ভাষার তুলনা",
   "kind": "Article",
   "paras": [
    [
     "সংস্কৃত একটি খুব জটিল এবং সমৃদ্ধ ভাষা, যা অনেক আধুনিক ভারতীয় ভাষার উৎস, যেমন লাতিন হল ফরাসি এবং স্প্যানিশের মতো ইউরোপীয় ভাষার উৎস। বিশ্বের সবথেকে প্রাচীনতম বইটি সংস্কৃত-এ লেখা হয়েছিল।",
     "sôngskrito ekṭi khub jôṭil ebong sômriddho bhasha, ja ônek adhunik bharotiyo bhashar utsho, jæmon latin hôlo phôrashi ebong spænisher moto iuropiyo bhashar utsho. bishwer sôbtheke prachinotomo boiṭi sôngskrite lekha hoyechhilo — Sanskrit is a very complex and rich language, the source of many modern Indian languages, just as Latin is the source of European languages like French and Spanish. The earliest known book in the world was written in Sanskrit."
    ],
    [
     "ফার্সি ভাষার একটি অপেক্ষাকৃত সহজ এবং প্রায় সাধারণ ব্যাকরণ আছে। অন্যান্য বিদেশী ভাষার চেয়ে চীনা ভাষা বেশি কঠিন।",
     "pharsi bhashar ekṭi ôpekkhakrito sôhoj ebong prae sadharon bækorôn achhe. ônnanno bideshi bhashar cheye china bhasha beshi kôṭhin — Persian has a relatively easy and mostly regular grammar. Chinese is more difficult than other foreign languages."
    ],
    [
     "কতগুলো বই পড়ছেন তার চেয়ে কী বই পড়ছেন সেটা গুরুত্বপূর্ণ। কোনো কাজের সবচেয়ে গুরুত্বপূর্ণ অংশ হলো কাজটি শুরু করা।",
     "kôtogulo boi pôṛchhen tar cheye ki boi pôṛchhen seṭa gurutwopurno. kono kajer sôbcheye gurutwopurno ôngsho holo kajṭi shuru kôra — What is important is not how many books you read, but what books you read. The beginning is the most important part of the work."
    ]
   ],
   "qs": [
    {
     "q": "Which language is Sanskrit compared to?",
     "a": [
      "Latin"
     ]
    },
    {
     "q": "According to the article, what matters more than how many books you read?",
     "a": [
      "what books you read",
      "which books you read"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "যদি … পারতাম: wishes and unreal situations",
  "goal": "Express wishes, regrets and things that could have happened with the -তাম form and উচিত ছিল.",
  "can": [
   "Make a wish with যদি + -তাম: যদি আমি তোমার সাথে পার্টিতে যেতে পারতাম",
   "Say what could have happened: জিরি এটা পনেরো মিনিটে করতে পারতো",
   "Say what should have happened: আমার আগেই হাল ছেড়ে দেওয়া উচিত ছিল"
  ],
  "words": [
   [
    "পারতাম",
    "I could (have)",
    "v",
    "partam"
   ],
   [
    "পারতো",
    "(he/she) could have",
    "v",
    "parto"
   ],
   [
    "কাঁদতাম",
    "(if) I had cried",
    "v",
    "kãdtam"
   ],
   [
    "উচিত ছিল",
    "should have",
    "phrase",
    "uchit chhilo"
   ],
   [
    "হাল ছেড়ে দেওয়া",
    "to give up",
    "phrase",
    "hal chheṛe dewa"
   ],
   [
    "পার্টিতে",
    "to the party",
    "n",
    "parṭite"
   ],
   [
    "শিল্পকলা",
    "art",
    "n",
    "shilpokola"
   ],
   [
    "সুযোগ",
    "chance, opportunity",
    "n",
    "sujog"
   ],
   [
    "ইচ্ছা",
    "wish, willingness",
    "n",
    "ichchha"
   ],
   [
    "চেষ্টা",
    "attempt, try",
    "n",
    "cheshṭa"
   ],
   [
    "ঠিকঠাক",
    "all right, in order",
    "adj",
    "ṭhikṭhak"
   ]
  ],
  "grammar": {
   "title": "Unreal situations: যদি … -তাম and উচিত ছিল",
   "summary": "যদি with a -তাম verb makes a wish about something unreal: যদি আমি তোমার সাথে পার্টিতে যেতে পারতাম (I wish I could go to the party with you).",
   "body": [
    "Bengali has a verb form ending in **-তাম** for আমি and **-তো** for সে or a name, which the examples here use for things that did not or cannot happen: **জিরি এটা পনেরো মিনিটে করতে পারতো** (Ziri could have done this in fifteen minutes). With **পারা** 'be able' it gives **পারতাম** 'I could (have)'.",
    "A **যদি** clause with a -তাম verb and no main clause works as a wish, 'if only': **যদি আমি তোমার সাথে পার্টিতে যেতে পারতাম** (I wish I could go to the party with you). In a negative wish **না** comes before the verb: **আমি যদি না কাঁদতাম** (I wish I hadn't cried), unlike ordinary sentences, where the negative follows the verb.",
    "To say that something could have happened but did not, add **কিন্তু** and the real reason: **আমি তোমার সাথে যেতে পারতাম, কিন্তু আমার সময় ছিল না** (I would have liked to come with you, but I didn't have time). The pronoun shows the register: **তোমার**, **আপনার** or **তোমাদের সাথে**.",
    "For 'should have', use the verbal noun with **উচিত ছিল** and put the person in the genitive: **আমার আগেই হাল ছেড়ে দেওয়া উচিত ছিল** (I should've quit earlier). Without ছিল it is a present 'should': **তার আমাকে ধন্যবাদ দেওয়া উচিত** (He should thank me).",
    "Compare a real condition from B1, which uses **-লে**: **সবকিছু ঠিকঠাক থাকলে আমি আপনার সাথে দেখা করব** (If all goes well, I'll visit you). That one can still happen; the -তাম sentences above talk about what did not happen."
   ],
   "ex": [
    [
     "যদি আমি তোমার সাথে পার্টিতে যেতে পারতাম।",
     "jodi ami tomar sathe parṭite jete partam — I wish I could go to the party with you."
    ],
    [
     "আমি যদি না কাঁদতাম।",
     "ami jodi na kãdtam — I wish I hadn't cried."
    ],
    [
     "জিরি এটা পনেরো মিনিটে করতে পারতো।",
     "jiri eṭa ponero miniṭe kôrte parto — Ziri could have done this in fifteen minutes."
    ],
    [
     "আমি তোমার সাথে যেতে পারতাম, কিন্তু আমার সময় ছিল না।",
     "ami tomar sathe jete partam, kintu amar sômoy chhilo na — I would have liked to come with you, but I didn't have time."
    ],
    [
     "আমার আগেই হাল ছেড়ে দেওয়া উচিত ছিল।",
     "amar agei hal chheṛe dewa uchit chhilo — I should've quit earlier."
    ],
    [
     "তার আমাকে ধন্যবাদ দেওয়া উচিত।",
     "tar amake dhonnobad dewa uchit — He should thank me."
    ]
   ],
   "drills": [
    [
     "Say to a friend (তুমি): I wish I could go to the party with you.",
     [
      "যদি আমি তোমার সাথে পার্টিতে যেতে পারতাম।"
     ]
    ],
    [
     "Say in Bengali: I wish I hadn't cried.",
     [
      "আমি যদি না কাঁদতাম।"
     ]
    ],
    [
     "Say in Bengali: Ziri could have done this in fifteen minutes.",
     [
      "জিরি এটা পনেরো মিনিটে করতে পারতো।"
     ]
    ],
    [
     "Say politely to one person (আপনি): I would have liked to come with you, but I didn't have time.",
     [
      "আমি আপনার সাথে যেতে পারতাম, কিন্তু আমার সময় ছিল না।"
     ]
    ],
    [
     "Say in Bengali: I should've quit earlier.",
     [
      "আমার আগেই হাল ছেড়ে দেওয়া উচিত ছিল।"
     ]
    ],
    [
     "Say in Bengali: He should thank me.",
     [
      "তার আমাকে ধন্যবাদ দেওয়া উচিত।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "প্যারিসে শিল্পকলা",
   "lines": [
    [
     "A",
     "তুমি কি পরের মাসে আমেরিকা যাবে?",
     "tumi ki pôrer mashe amerika jabe? — Will you go to America next month?"
    ],
    [
     "B",
     "না। আমি প্যারিসে গিয়ে শিল্পকলা পড়তে চাই।",
     "na. ami pærise giye shilpokola pôṛte chai — No. I wish to go to Paris to study art."
    ],
    [
     "A",
     "যদি আমি তোমার সাথে যেতে পারতাম।",
     "jodi ami tomar sathe jete partam — I wish I could go with you."
    ],
    [
     "B",
     "তুমি চাইলে আমাদের সাথে যোগ দিতে পারো।",
     "tumi chaile amader sathe jog dite paro — You can join us if you want."
    ],
    [
     "A",
     "আমি জানিনা আমার সময় হবে কি না।",
     "ami janina amar sômoy hobe ki na — I don't know if I have the time."
    ],
    [
     "B",
     "আমার আগেই তোমাকে বলা উচিত ছিল।",
     "amar agei tomake bôla uchit chhilo — I should have told you earlier."
    ],
    [
     "A",
     "সবকিছু ঠিকঠাক থাকলে আমি তোমার সাথে দেখা করব।",
     "sôbkichhu ṭhikṭhak thakle ami tomar sathe dækha kôrbo — If all goes well, I'll visit you."
    ]
   ],
   "qs": [
    {
     "q": "Where does B want to study art?",
     "a": [
      "in Paris",
      "Paris"
     ]
    },
    {
     "q": "What does B say they should have done?",
     "a": [
      "told A earlier",
      "told them earlier"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (100–130 words) about an event you missed. Say what you wish had been possible, what you could have done, why it did not happen, what you should have done, and what you will do if all goes well next time.",
   "sub": "A wish with যদি … পারতাম, a 'could have … but' sentence with কিন্তু, a 'should have' sentence with উচিত ছিল, and a real condition with -লে.",
   "use": [
    "পারতাম",
    "পার্টিতে",
    "উচিত ছিল"
   ],
   "model": [
    "প্রিয় রানা, তোমার পার্টির ছবিগুলো দেখে আমার মন খারাপ হয়ে গেল। যদি আমি তোমার সাথে পার্টিতে যেতে পারতাম! তাহলে পুরোনো বন্ধুদের সাথে দেখা হতো, আর আমরা আগের মতো একসাথে গান গাইতাম। আমি কাজ শেষ করে একটু দেরিতে যেতে পারতাম, কিন্তু সেদিন অফিসে অনেক কাজ ছিল, আর বাড়ি ফিরতে রাত এগারোটা বেজে গেল। তখন এত ক্লান্ত ছিলাম যে তোমাকে ফোনও করিনি। আসলে আমার আগেই তোমাকে বলা উচিত ছিল যে আমি হয়তো আসতে পারব না। তুমি আমার জন্য অপেক্ষা করেছ শুনে আরও খারাপ লাগছে। দয়া করে রাগ কোরো না। সামনের মাসে তোমার বোনের জন্মদিন, তাই না? সবকিছু ঠিকঠাক থাকলে আমি সেদিন সবার আগে এসে তোমাকে রান্নায় সাহায্য করব। আর কোনো সমস্যা হলে অন্তত দুই দিন আগে তোমাকে জানাব। ভালো থেকো।",
    "Moves from an unreal wish to a real plan, contrasting the unreal forms পারতাম, হতো and গাইতাম with the real conditions থাকলে and হলে."
   ]
  }
 },
 {
  "level": "B2",
  "title": "আপনি তো কিছুই খাচ্ছেন না: emphasis and focus",
  "goal": "Put focus and emphasis on words with -ই, -ও and তো, and use fronted frames such as এটা স্পষ্ট যে … and … সেটা জরুরি.",
  "can": [
   "Focus a word with -ই: পাড়াতেই, সেটাই, তখনই",
   "Say 'too, also' with -ও and 'nothing at all' with কিছুই … না",
   "Add surprise or reassurance with তো: আপনি তো কিছুই খাচ্ছেন না"
  ],
  "words": [
   [
    "তো",
    "(emphatic particle) after all, really",
    "particle",
    "to"
   ],
   [
    "কিছুই",
    "nothing at all (with a negative)",
    "n",
    "kichhui"
   ],
   [
    "তখনই",
    "right then, at that very moment",
    "adv",
    "tôkhoni"
   ],
   [
    "এরপরই",
    "right after this",
    "adv",
    "erpori"
   ],
   [
    "পাড়াতেই",
    "in this very neighbourhood",
    "n",
    "paṛatei"
   ],
   [
    "সেটাই",
    "exactly that",
    "n",
    "seṭai"
   ],
   [
    "আমিও",
    "I too, me too",
    "n",
    "amio"
   ],
   [
    "একদমই",
    "at all (with a negative)",
    "adv",
    "ekdômi"
   ],
   [
    "খালি",
    "just, only",
    "adv",
    "khali"
   ],
   [
    "কেবল",
    "only, merely",
    "adv",
    "kebol"
   ],
   [
    "আবিষ্কার",
    "discovery",
    "n",
    "abishkar"
   ],
   [
    "স্পষ্ট",
    "clear, obvious",
    "adj",
    "spôshṭo"
   ],
   [
    "জরুরি",
    "important, urgent",
    "adj",
    "joruri"
   ],
   [
    "একমাত্র",
    "only, sole",
    "adj",
    "ækmatro"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: -ই, -ও and তো",
   "summary": "The suffix -ই focuses a word: মেরি কুরিই রেডিয়াম আবিষ্কার করেছিলেন (It was Marie Curie who discovered radium).",
   "body": [
    "Where English uses a cleft ('It was … who'), Bengali keeps its verb-final order and adds **-ই** to the word in focus: **মেরি কুরিই রেডিয়াম আবিষ্কার করেছিলেন** (It was Marie Curie who discovered radium). -ই goes after any case ending: **তুমি কি এই পাড়াতেই থাকো?** (Do you live in this very neighbourhood?), and **অধিকাংশ লোক সেটাই ভাবে** (Most people think exactly that).",
    "With time words -ই means 'right, exactly': **তখনই** 'right then', **এরপরই** 'right after this', as in **এরপরই সামিকে গ্রেপ্তার করা হয়** (Sami was arrested soon after). With a negative verb it means 'at all': **কিছুই … না** 'nothing at all' and **একদমই … না** 'not at all', as in **ট্রেনটা সময় মতোই এসেছিলো, তাই আমাদের একদমই অপেক্ষা করতে হয়নি**.",
    "The suffix **-ও** adds rather than singles out: 'too, also'. **যখন টম খুশি, তখন আমিও খুশি** (When Tom's happy, I'm happy too); **আপনি আমাকে কামড় দিলে আমিও আপনাকে কামড়াবো** (If you bite me, I'll bite back).",
    "**তো** is a separate particle placed after the word or phrase it colours. It adds a tone of 'really, after all', often protesting or reassuring: **আপনি তো কিছুই খাচ্ছেন না** (You are not eating anything!), **ওরা কোনো ভুল কিছু তো করেনি** (They haven't done anything wrong), **এ তো খালি রক্ত** (It's just blood).",
    "A whole clause can be fronted and picked up again by **সেটা** before the comment: **তোমার বন্ধু কারা সেটা মনে রাখাটা জরুরি** (It is important to remember who your friends are). A judgement can also open the sentence and introduce the clause with **যে**: **এটা স্পষ্ট যে ব্যাটারিচালিত রিকশা বিদ্যুৎ খরচ করবে** (It is obvious that battery-driven rickshaws will consume electricity)."
   ],
   "ex": [
    [
     "মেরি কুরিই রেডিয়াম আবিষ্কার করেছিলেন।",
     "meri kurii reḍiyam abishkar kôrechhilen — It was Marie Curie who discovered radium."
    ],
    [
     "তুমি কি এই পাড়াতেই থাকো?",
     "tumi ki ei paṛatei thako? — Do you live in this neighborhood?"
    ],
    [
     "আপনি তো কিছুই খাচ্ছেন না।",
     "apni to kichhui khachchhen na — You are not eating anything."
    ],
    [
     "ওরা কোনো ভুল কিছু তো করেনি।",
     "ora kono bhul kichhu to kôreni — They haven't done anything wrong."
    ],
    [
     "অধিকাংশ লোক সেটাই ভাবে।",
     "ôdhikangsho lok seṭai bhabe — So most people think."
    ],
    [
     "তোমার বন্ধু কারা সেটা মনে রাখাটা জরুরি।",
     "tomar bondhu kara seṭa mone rakhaṭa joruri — It is important to remember who your friends are."
    ]
   ],
   "drills": [
    [
     "Ask a friend (তুমি): Do you live in this very neighbourhood?",
     [
      "তুমি কি এই পাড়াতেই থাকো?"
     ]
    ],
    [
     "Say politely (আপনি): You're not eating anything!",
     [
      "আপনি তো কিছুই খাচ্ছেন না।"
     ]
    ],
    [
     "Say in Bengali: They haven't done anything wrong.",
     [
      "ওরা কোনো ভুল কিছু তো করেনি।"
     ]
    ],
    [
     "Say in Bengali: It was Marie Curie who discovered radium.",
     [
      "মেরি কুরিই রেডিয়াম আবিষ্কার করেছিলেন।"
     ]
    ],
    [
     "Say in Bengali: It's just blood.",
     [
      "এ তো খালি রক্ত।"
     ]
    ],
    [
     "Say in Bengali: It is important to remember who your friends are.",
     [
      "তোমার বন্ধু কারা সেটা মনে রাখাটা জরুরি।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "খাবার টেবিলে",
   "lines": [
    [
     "A",
     "আপনি তো কিছুই খাচ্ছেন না।",
     "apni to kichhui khachchhen na — You're not eating anything!"
    ],
    [
     "B",
     "আমার মাথা ব্যথা করছে।",
     "amar matha bætha kôrchhe — I have a headache."
    ],
    [
     "A",
     "আপনি চাইলে এখানে ঘুমাতে পারেন।",
     "apni chaile ekhane ghumate paren — You can sleep here if you want."
    ],
    [
     "B",
     "না, ধন্যবাদ। আমি এই পাড়াতেই থাকি।",
     "na, dhonnobad. ami ei paṛatei thaki — No, thank you. I live right in this neighbourhood."
    ],
    [
     "A",
     "আপনার স্ত্রী কোথায়?",
     "apnar stri kothay? — Where is your wife?"
    ],
    [
     "B",
     "সে এখনো আসেনি।",
     "she ekhono asheni — She hasn't come yet."
    ],
    [
     "A",
     "যখন টম খুশি, তখন আমিও খুশি।",
     "jôkhon ṭôm khushi, tôkhon amio khushi — When Tom's happy, I'm happy too."
    ]
   ],
   "qs": [
    {
     "q": "Why isn't B eating?",
     "a": [
      "B has a headache",
      "a headache"
     ]
    },
    {
     "q": "Where does B live?",
     "a": [
      "in this neighbourhood",
      "nearby"
     ]
    }
   ]
  },
  "text": {
   "title": "কী জরুরি?",
   "kind": "Opinion",
   "paras": [
    [
     "তোমার বন্ধু কারা সেটা মনে রাখাটা জরুরি। প্রয়োজনের সময় আমাদের পরস্পরকে সহযোগিতা করা উচিত।",
     "tomar bondhu kara seṭa mone rakhaṭa joruri. proyojoner sômoy amader pôrosporke sohojogita kôra uchit — It is important to remember who your friends are. We should help each other in times of need."
    ],
    [
     "এই পৃথিবীতে ধ্রুবক একমাত্র জিনিস হলো পরিবর্তন। এটা কেবল এক অধ্যায়ের শেষ, এবং আরেক অধ্যায়ের শুরু।",
     "ei prithibite dhrubok ækmatro jinish holo poriborton. eṭa kebol æk ôddhayer shesh, ebong arek ôddhayer shuru — The only thing constant in this world is change. This is only the closing of one chapter and the opening of another."
    ],
    [
     "অধিকাংশ লোক সেটাই ভাবে। আমিও সেটাই ভাবি।",
     "ôdhikangsho lok seṭai bhabe. amio seṭai bhabi — Most people think exactly that. I think so too."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer say is the only constant thing in the world?",
     "a": [
      "change"
     ]
    },
    {
     "q": "What should we do in times of need?",
     "a": [
      "help each other",
      "help one another"
     ]
    }
   ]
  }
 }
]);
