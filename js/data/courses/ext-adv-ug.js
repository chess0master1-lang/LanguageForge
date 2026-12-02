import { advBlock } from './_adv.js';

// Uyghur B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UG = advBlock('ug', 25, [
 {
  "level": "A2",
  "title": "قىلالايمەن، بولامدۇ؟ Can and may",
  "goal": "Say what you can and cannot do, and ask politely whether you may do something.",
  "can": [
   "Say what I can do with -ala- / -ele-: قىلالايمەن, سۆزلىيەلەيمەن",
   "Say what I cannot do with -alma-: پىشۇرالمايمەن",
   "Ask permission with -sa bolamdu: بۇ تورتنى يېسەم بولامدۇ؟"
  ],
  "words": [
   [
    "قىلالايمەن",
    "I can (do it)",
    "v",
    "qilalaymen"
   ],
   [
    "سەكرىيەلەيمەن",
    "I can jump",
    "v",
    "sekriyeleymen"
   ],
   [
    "سۆزلىيەلەيمەن",
    "I can speak",
    "v",
    "sözliyeleymen"
   ],
   [
    "پىشۇرالمايمەن",
    "I can't cook",
    "v",
    "pishuralmaymen"
   ],
   [
    "قىلالايدۇ",
    "(he, she) can do",
    "v",
    "qilalaydu"
   ],
   [
    "بولامدۇ",
    "is it all right? may I?",
    "v",
    "bolamdu"
   ],
   [
    "يېسەم",
    "if I eat",
    "v",
    "yésem"
   ],
   [
    "ئىچسەم",
    "if I drink",
    "v",
    "ichsem"
   ],
   [
    "كىرىش مۇمكىن",
    "you may come in",
    "phrase",
    "kirish mumkin"
   ],
   [
    "تورتنى",
    "the cake (object)",
    "n",
    "tortni"
   ],
   [
    "كاۋاپ",
    "kebab",
    "n",
    "kawap"
   ],
   [
    "ھاراق",
    "alcohol, spirits",
    "n",
    "haraq"
   ],
   [
    "پەقەتلا",
    "only, just",
    "adv",
    "peqetla"
   ],
   [
    "ئىنگلىزچە",
    "(in) English",
    "n",
    "in'glizche"
   ]
  ],
  "grammar": {
   "title": "Can, cannot and may I: -ala-, -alma-, -sa bolamdu",
   "summary": "Add -ala- / -ele- to a verb to say you can do it: ھەئە، قىلالايمەن (he'e, qilalaymen) — Yes, I can.",
   "body": [
    "To say you **can** do something, put **-ala-** or **-ele-** between the verb stem and the present-tense personal ending. The stem **qil-** (do) gives **قىلالايمەن** (qilalaymen, I can do it), as in **ھەئە، قىلالايمەن.** (Yes, I can.), and **kör-** (see) gives **كۆرەلەيسىز** (köreleysiz, you can see). The vowel follows the harmony you already know: back **-ala-** after **qil-**, front **-ele-** after **kör-**.",
    "When the verb stem ends in a vowel, a **y** appears before the suffix: **sözle-** (speak) becomes **سۆزلىيەلەيمەن** (sözliyeleymen, I can speak) in **مەن پەقەتلا ئىنگلىزچە سۆزلىيەلەيمەن.** (I can only speak English.), and **سەكرىيەلەيمەن** (sekriyeleymen) means I can jump. With he or she the ending is **-du**: **خۇدا ھەرنېمىنى قىلالايدۇ!** (God can do anything!).",
    "To say you **cannot** do something, use **-alma-** / **-elme-** before the ending: **pishur-** (cook) gives **پىشۇرالمايمەن** (pishuralmaymen, I can't cook), as in **ئەمما مەن كاۋاپ پىشۇرالمايمەن!** (But I don't know how to cook kebabs!).",
    "To ask **permission**, put the verb in the -sa form with your personal ending (**yésem**, if I eat; **ichsem**, if I drink) and add **بولامدۇ** (bolamdu, is it all right?): **بۇ تورتنى يېسەم بولامدۇ؟** (May I eat this cake?), **ھاراق ئىچسەم بولامدۇ؟** (Can I drink alcohol?). To give permission impersonally, a verb noun plus **مۇمكىن** works: **كىرىش مۇمكىن.** (You can come in.)"
   ],
   "ex": [
    [
     "ھەئە، قىلالايمەن.",
     "he'e, qilalaymen. — Yes, I can."
    ],
    [
     "مەن پەقەتلا ئىنگلىزچە سۆزلىيەلەيمەن.",
     "men peqetla in'glizche sözliyeleymen. — I can only speak English."
    ],
    [
     "ئەمما مەن كاۋاپ پىشۇرالمايمەن!",
     "emma men kawap pishuralmaymen! — But I don't know how to cook kebabs!"
    ],
    [
     "بۇ تورتنى يېسەم بولامدۇ؟",
     "bu tortni yésem bolamdu? — May I eat this cake?"
    ],
    [
     "ھاراق ئىچسەم بولامدۇ؟",
     "haraq ichsem bolamdu? — Can I drink alcohol?"
    ],
    [
     "كىرىش مۇمكىن.",
     "kirish mumkin. — You can come in."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: I can jump.",
     [
      "سەكرىيەلەيمەن."
     ]
    ],
    [
     "Answer in Uyghur: Yes, I can.",
     [
      "ھەئە، قىلالايمەن."
     ]
    ],
    [
     "Ask permission in Uyghur: May I eat this cake?",
     [
      "بۇ تورتنى يېسەم بولامدۇ؟"
     ]
    ],
    [
     "Ask permission in Uyghur: Can I drink alcohol?",
     [
      "ھاراق ئىچسەم بولامدۇ؟"
     ]
    ],
    [
     "Say in Uyghur: But I can't cook kebabs!",
     [
      "ئەمما مەن كاۋاپ پىشۇرالمايمەن!"
     ]
    ],
    [
     "Say in Uyghur: God can do anything!",
     [
      "خۇدا ھەرنېمىنى قىلالايدۇ!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "مېھمان: a guest at the door",
   "lines": [
    [
     "A",
     "ئۆيۈمگە كېلىڭ.",
     "öyümge kéling. — Come to my house."
    ],
    [
     "B",
     "رەھمەت. بۇ تورتنى يېسەم بولامدۇ؟",
     "rehmet. bu tortni yésem bolamdu? — Thank you. May I eat this cake?"
    ],
    [
     "A",
     "ھەئە، بۇ سىز ئۈچۈن.",
     "he'e, bu siz üchün. — Yes, this is for you."
    ],
    [
     "B",
     "بۇ بەك ياخشى!",
     "bu bek yaxshi! — This is very good!"
    ],
    [
     "A",
     "رەھمەت. ئەمما مەن كاۋاپ پىشۇرالمايمەن!",
     "rehmet. emma men kawap pishuralmaymen! — Thanks. But I can't cook kebabs!"
    ],
    [
     "B",
     "ھېچ گەپ يوق. سۇ ئىچسەم بولامدۇ؟",
     "héch gep yoq. su ichsem bolamdu? — Never mind. May I drink some water?"
    ],
    [
     "A",
     "ئەلۋەتتە.",
     "elwette. — Of course."
    ]
   ],
   "qs": [
    {
     "q": "What does the guest ask to eat?",
     "a": [
      "the cake",
      "cake"
     ]
    },
    {
     "q": "What can the host not cook?",
     "a": [
      "kebabs",
      "kebab"
     ]
    },
    {
     "q": "What does the guest ask to drink?",
     "a": [
      "water"
     ]
    }
   ]
  },
  "text": {
   "title": "مەن ۋە دوستۇم",
   "kind": "Story",
   "paras": [
    [
     "مەن بىر چوڭ شەھەردە تۇرىمەن. مەن دوختۇرخانىدا ئىشلەيمەن. مەن پەقەتلا ئىنگلىزچە سۆزلىيەلەيمەن.",
     "men bir chong sheherde turimen. men doxturxanida ishleymen. men peqetla in'glizche sözliyeleymen. — I live in a big city. I work in a hospital. I can only speak English."
    ],
    [
     "بۈگۈن دوستۇم ئۆيۈمگە كېلىدۇ. ئەمما مەن كاۋاپ پىشۇرالمايمەن! ماڭا ياردەم كېرەك.",
     "bügün dostum öyümge kélidu. emma men kawap pishuralmaymen! manga yardem kérek. — Today my friend is coming to my house. But I can't cook kebabs! I need help."
    ],
    [
     "ئۇ دائىم باشقىلارغا ياردەم بېرىدۇ. ئۇ ھەممە ئىشنى قىلالايدۇ! بۇ بەك ياخشى.",
     "u da'im bashqilargha yardem béridu. u hemme ishni qilalaydu! bu bek yaxshi. — He often helps others. He can do everything! This is very good."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer work?",
     "a": [
      "in a hospital",
      "a hospital",
      "hospital"
     ]
    },
    {
     "q": "Which language can the writer speak?",
     "a": [
      "only English",
      "English"
     ]
    },
    {
     "q": "What can the writer not cook?",
     "a": [
      "kebabs",
      "kebab"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note introducing yourself to a new Uyghur-speaking neighbour: say which language you can speak, one thing you can do, one thing you cannot do, and ask permission for something.",
   "sub": "A good answer uses at least one -ala-/-ele- form, one -alma- form and one question with -sa bolamdu.",
   "use": [
    "سۆزلىيەلەيمەن",
    "پىشۇرالمايمەن",
    "سەكرىيەلەيمەن"
   ],
   "model": [
    "مەن بىر چوڭ شەھەردە تۇرىمەن. مەن پەقەتلا ئىنگلىزچە سۆزلىيەلەيمەن. سەكرىيەلەيمەن. ئەمما مەن كاۋاپ پىشۇرالمايمەن! بۇ تورتنى يېسەم بولامدۇ؟",
    "The model moves from can (sözliyeleymen, sekriyeleymen) to cannot (pishuralmaymen) and ends with a polite -sa bolamdu request."
   ]
  }
 },
 {
  "level": "B1",
  "title": "… دېدى: reporting what people said",
  "goal": "Report what someone said, told you to do, asked or thinks, using دېدى, سورىدى and دەپ.",
  "can": [
   "Report words and commands with … دېدى: دادام ماڭا ئوبدان ئارام ئېلىڭ دېدى",
   "Say who asked whom with -din … سورىدى: ئۇ مەندىن بىر سوئال سورىدى",
   "Report a thought with … دەپ ئويلايمەن"
  ],
  "words": [
   [
    "دېدى",
    "(he, she) said",
    "v",
    "dédi"
   ],
   [
    "سورىدى",
    "(he, she) asked",
    "v",
    "soridi"
   ],
   [
    "سوئال",
    "question",
    "n",
    "so'al"
   ],
   [
    "ئېيتقان",
    "(have) told",
    "v",
    "éytqan"
   ],
   [
    "ئىلگىرى",
    "before, previously",
    "adv",
    "ilgiri"
   ],
   [
    "كۆپ قېتىم",
    "many times",
    "phrase",
    "köp qétim"
   ],
   [
    "كېچىكىپ قالما",
    "don't be late",
    "phrase",
    "kéchikip qalma"
   ],
   [
    "ئارام ئېلىڭ",
    "rest (polite)",
    "phrase",
    "aram éling"
   ],
   [
    "ئوبدان",
    "well, properly",
    "adv",
    "obdan"
   ],
   [
    "دەپ ئويلايمەن",
    "I think that …",
    "phrase",
    "dep oylaymen"
   ],
   [
    "ئىشەنىمەن",
    "I believe",
    "v",
    "ishenimen"
   ],
   [
    "ئوكۇل",
    "injection, shot",
    "n",
    "okul"
   ],
   [
    "نېمە دېدىڭلار؟",
    "what did you (all) say?",
    "phrase",
    "néme dédinglar?"
   ],
   [
    "دەيمەن",
    "I say",
    "v",
    "deymen"
   ]
  ],
  "grammar": {
   "title": "Reporting speech, questions and thoughts",
   "summary": "Quote the words, then add دېدى (said): دادام ماڭا ئوبدان ئارام ئېلىڭ دېدى (dadam manga obdan aram éling dédi) — My father told me to rest well.",
   "body": [
    "Uyghur reports speech by putting the words that were said **before** the verb **دېدى** (dédi, said), matching the verb-final order of the language (SOV). The person spoken to takes the dative -غا / -گە: **دادام ماڭا ئوبدان ئارام ئېلىڭ دېدى.** (My father told me to rest well.) Notice that the father's own polite command **ئارام ئېلىڭ** (rest) is kept as it was spoken.",
    "A reported 'don't' works the same way: the original negative command stays in front of **دېدى**. In **توم مارىيەگە يەنە كېچىكىپ قالما دېدى.** (Tom told Mary not to be late again.) the words **كېچىكىپ قالما** (don't be late) are Tom's own, and **مارىيەگە** (to Mary) is in the dative.",
    "With **سورىدى** (soridi, asked), the person you ask goes in the ablative **-دىن** (from): **ئۇ مەندىن بىر سوئال سورىدى.** (He asked me a question.) The corpus also has **مېنىڭدىن** in the same sentence: **ئۇ مېنىڭدىن بىر سوئال سورىدى.**",
    "To report a **thought**, end the thought with **دەپ** (dep) and then the verb of thinking: **سىز بەك ئوبدان ئۇخلايسىز دەپ ئويلايمەن.** (I think you sleep well.) For things you have told someone repeatedly, the -غان form works as a perfect: **مەن ساڭا ئىلگىرى كۆپ قېتىم ئېيتقان.** (I've told you many times before.)"
   ],
   "ex": [
    [
     "دادام ماڭا ئوبدان ئارام ئېلىڭ دېدى.",
     "dadam manga obdan aram éling dédi. — My father told me to rest well."
    ],
    [
     "توم مارىيەگە يەنە كېچىكىپ قالما دېدى.",
     "Tom Mariyege yene kéchikip qalma dédi. — Tom told Mary not to be late again."
    ],
    [
     "ئۇ مەندىن بىر سوئال سورىدى.",
     "u mendin bir so'al soridi. — He asked me a question."
    ],
    [
     "سىز بەك ئوبدان ئۇخلايسىز دەپ ئويلايمەن.",
     "siz bek obdan uxlaysiz dep oylaymen. — I think you sleep well."
    ],
    [
     "مەن ساڭا ئىلگىرى كۆپ قېتىم ئېيتقان.",
     "men sanga ilgiri köp qétim éytqan. — I've told you many times before."
    ]
   ],
   "drills": [
    [
     "Report in Uyghur: My father told me to rest well.",
     [
      "دادام ماڭا ئوبدان ئارام ئېلىڭ دېدى."
     ]
    ],
    [
     "Say in Uyghur: He asked me a question.",
     [
      "ئۇ مەندىن بىر سوئال سورىدى.",
      "ئۇ مېنىڭدىن بىر سوئال سورىدى."
     ]
    ],
    [
     "Say in Uyghur, using dep: I think you sleep well.",
     [
      "سىز بەك ئوبدان ئۇخلايسىز دەپ ئويلايمەن."
     ]
    ],
    [
     "Say in Uyghur: I've told you many times before.",
     [
      "مەن ساڭا ئىلگىرى كۆپ قېتىم ئېيتقان."
     ]
    ],
    [
     "Ask a group in Uyghur: What did you say?",
     [
      "نېمە دېدىڭلار؟"
     ]
    ],
    [
     "Say in Uyghur: Enough, I said.",
     [
      "بولدى دەيمەن."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "دوختۇر نېمە دېدى؟",
   "lines": [
    [
     "A",
     "قايتىپ كەلدىڭمۇ؟",
     "qaytip keldingmu? — You've come back?"
    ],
    [
     "B",
     "ھەئە. دوختۇر ماڭا ئوكۇل سالدى.",
     "he'e. doxtur manga okul saldi. — Yes. The doctor gave me a shot."
    ],
    [
     "A",
     "دوختۇر نېمە دېدى؟",
     "doxtur néme dédi? — What did the doctor say?"
    ],
    [
     "B",
     "ئوبدان ئارام ئېلىڭ دېدى.",
     "obdan aram éling dédi. — He told me to rest well."
    ],
    [
     "A",
     "مەن ساڭا ئىلگىرى كۆپ قېتىم ئېيتقان.",
     "men sanga ilgiri köp qétim éytqan. — I've told you many times before."
    ],
    [
     "B",
     "ھەئە، ساڭا ئىشەنىمەن.",
     "he'e, sanga ishenimen. — Yes, I believe you."
    ],
    [
     "A",
     "ئەلۋەتتە ساڭا ياردەم بېرىمەن.",
     "elwette sanga yardem bérimen. — I will help you, of course."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor do?",
     "a": [
      "gave B a shot",
      "gave an injection",
      "a shot"
     ]
    },
    {
     "q": "What did the doctor tell B to do?",
     "a": [
      "rest well",
      "to rest"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "بېرىپ باقمىغان: experiences, already and not yet",
  "goal": "Talk about what you have and have never done, and what has just or not yet happened.",
  "can": [
   "Say I've never been with -ip baqmighan: ئۇ ئامېرىكىغا بېرىپ باقمىغان",
   "Say already and just with ئاللىقاچان and ئەمدى",
   "Say not yet with تېخى + negative: تاماق تېخى پىشمىدى"
  ],
  "words": [
   [
    "بېرىپ باقمىغان",
    "has never been (to)",
    "phrase",
    "bérip baqmighan"
   ],
   [
    "ھېچقاچان",
    "never, ever",
    "adv",
    "héchqachan"
   ],
   [
    "ئاللىقاچان",
    "already, before now",
    "adv",
    "alliqachan"
   ],
   [
    "تېخى",
    "still; (not) yet",
    "adv",
    "téxi"
   ],
   [
    "تېخىچە",
    "so far, as yet",
    "adv",
    "téxiche"
   ],
   [
    "يېتىپ كەلدى",
    "arrived",
    "phrase",
    "yétip keldi"
   ],
   [
    "پىشمىدى",
    "was not cooked, not ready",
    "v",
    "pishmidi"
   ],
   [
    "كىيىپ بېقىڭ",
    "try it on",
    "phrase",
    "kiyip béqing"
   ],
   [
    "يەپ باقاي",
    "let me taste",
    "phrase",
    "yep baqay"
   ],
   [
    "بارغانلار",
    "people who have been",
    "n",
    "barghanlar"
   ],
   [
    "پىلاننى",
    "the plan (object)",
    "n",
    "pilanni"
   ],
   [
    "ئۆزگەرتتىم",
    "I changed",
    "v",
    "özgerttim"
   ],
   [
    "بىلەتنى",
    "the ticket (object)",
    "n",
    "biletni"
   ],
   [
    "ئۇنۇتماڭ",
    "don't forget",
    "v",
    "unutmang"
   ]
  ],
  "grammar": {
   "title": "Experience and results: -ip baq-, ئاللىقاچان, ئەمدى, تېخى",
   "summary": "-ip baqmighan says you have never done something: ئۇ ئامېرىكىغا بېرىپ باقمىغان (u amérikigha bérip baqmighan) — He's never been to America.",
   "body": [
    "The helper verb **baq-** (look) after a verb in **-ip** means **try**: **سىز بىر كىيىپ بېقىڭ.** (Give the clothes a try.) and **بىر يەپ باقاي.** (Let me have a taste.).",
    "Made negative in the -غان form, the same helper says you have **never** had the experience: **ئۇ ئامېرىكىغا بېرىپ باقمىغان.** (He's never been to America.) Adding **ھېچقاچان** (never) makes it stronger: **مەن ئۇ يەرگە ھېچقاچان بېرىپ باقمىغان.** (I've never been there.)",
    "The -غان form on its own also reports a past experience or result: **مەن ئاللىقاچان بۇ يەرگە كەلگەن.** (I've come here before.), **مەن سەمىرىگەن.** (I have gained weight.). As a noun, **بارغانلار** means 'people who have been': **گاۋايغا بارغانلار بارمۇ؟** (Has anybody here been to Hawaii?)",
    "**ئەمدى** (emdi) with the simple past means **just**: **ئۇلار ئەمدى يېتىپ كەلدى.** (They have just arrived.) **تېخى** (téxi) with a negative past means **not yet**: **تاماق تېخى پىشمىدى.** (The food's not ready yet.), and **تېخىچە** means 'so far': **تېخىچە ھېچنىمە ئۆزگەرگىنى يوق.** (Nothing's changed yet.)"
   ],
   "ex": [
    [
     "ئۇ ئامېرىكىغا بېرىپ باقمىغان.",
     "u amérikigha bérip baqmighan. — He's never been to America."
    ],
    [
     "مەن ئۇ يەرگە ھېچقاچان بېرىپ باقمىغان.",
     "men u yerge héchqachan bérip baqmighan. — I've never been there."
    ],
    [
     "مەن ئاللىقاچان بۇ يەرگە كەلگەن.",
     "men alliqachan bu yerge kelgen. — I've come here before."
    ],
    [
     "ئۇلار ئەمدى يېتىپ كەلدى.",
     "ular emdi yétip keldi. — They have just arrived."
    ],
    [
     "تاماق تېخى پىشمىدى.",
     "tamaq téxi pishmidi. — The food's not ready yet."
    ],
    [
     "گاۋايغا بارغانلار بارمۇ؟",
     "Gawaygha barghanlar barmu? — Has anybody here been to Hawaii?"
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: He's never been to America.",
     [
      "ئۇ ئامېرىكىغا بېرىپ باقمىغان."
     ]
    ],
    [
     "Say in Uyghur, using héchqachan: I've never been there.",
     [
      "مەن ئۇ يەرگە ھېچقاچان بېرىپ باقمىغان."
     ]
    ],
    [
     "Say in Uyghur: They have just arrived.",
     [
      "ئۇلار ئەمدى يېتىپ كەلدى."
     ]
    ],
    [
     "Say in Uyghur: Mother has not cooked dinner yet.",
     [
      "ئاپام تېخى كەچلىك تاماق قىلمىدى."
     ]
    ],
    [
     "Say in Uyghur: Let me have a taste.",
     [
      "بىر يەپ باقاي."
     ]
    ],
    [
     "Say in Uyghur: I've changed the plan.",
     [
      "مەن پىلاننى ئۆزگەرتتىم."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "گاۋايغا بارغانلار بارمۇ؟",
   "lines": [
    [
     "A",
     "گاۋايغا بارغانلار بارمۇ؟",
     "Gawaygha barghanlar barmu? — Has anybody here been to Hawaii?"
    ],
    [
     "B",
     "ياق، مەن ئۇ يەرگە ھېچقاچان بېرىپ باقمىغان.",
     "yaq, men u yerge héchqachan bérip baqmighan. — No, I've never been there."
    ],
    [
     "A",
     "مەن پىلاننى ئۆزگەرتتىم. ئەتە بارىمەن.",
     "men pilanni özgerttim. ete barimen. — I've changed the plan. I'm going tomorrow."
    ],
    [
     "B",
     "ھوي! راستمۇ؟",
     "hoy! rastmu? — Oh! Really?"
    ],
    [
     "A",
     "ھەئە، ئەلۋەتتە بارىمەن.",
     "he'e, elwette barimen. — Yes, of course I will go."
    ],
    [
     "B",
     "بىلەتنى ئۇنۇتماڭ.",
     "biletni unutmang. — Don't forget the ticket."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever been to Hawaii?",
     "a": [
      "no",
      "never"
     ]
    },
    {
     "q": "When is A going?",
     "a": [
      "tomorrow"
     ]
    },
    {
     "q": "What does B remind A not to forget?",
     "a": [
      "the ticket",
      "ticket"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about experiences: a place you have never been, something you have already done, something that has just happened and something that has not happened yet.",
   "sub": "A good answer uses -ip baqmighan with héchqachan, alliqachan with a -ghan form, emdi with a past verb and téxi with a negative.",
   "use": [
    "ھېچقاچان",
    "ئاللىقاچان",
    "تېخى"
   ],
   "model": [
    "ئۇ ئامېرىكىغا بېرىپ باقمىغان. مەن ئۇ يەرگە ھېچقاچان بېرىپ باقمىغان. ئەمما مەن ئاللىقاچان بۇ يەرگە كەلگەن. ئۇلار ئەمدى يېتىپ كەلدى. تاماق تېخى پىشمىدى. بىر يەپ باقاي.",
    "The model contrasts never (bérip baqmighan) with already (alliqachan … kelgen), then moves to just (emdi) and not yet (téxi pishmidi)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ئۇنىڭدىن بۇرۇن، ئاندىن: telling events in order",
  "goal": "Tell a short story in order, saying what happened before, after and when.",
  "can": [
   "Say after with -din kéyin: دەرستىن كېيىن",
   "Link sentences with ئۇنىڭدىن بۇرۇن (before that) and ئاندىن (then)",
   "Say when with -ghanda: مەن ئىشقا ماڭغاندا"
  ],
  "words": [
   [
    "دەرستىن كېيىن",
    "after class, after school",
    "phrase",
    "derstin kéyin"
   ],
   [
    "ئۇنىڭدىن بۇرۇن",
    "before that",
    "phrase",
    "uningdin burun"
   ],
   [
    "ئاندىن",
    "then, after that",
    "conj",
    "andin"
   ],
   [
    "بىر مەزگىلدىن كېيىن",
    "after a while",
    "phrase",
    "bir mezgildin kéyin"
   ],
   [
    "ماڭغاندا",
    "when (I) set off",
    "v",
    "mangghanda"
   ],
   [
    "ئاياغلاشقاندىن كېيىن",
    "after (it) ended",
    "phrase",
    "ayaghlashqandin kéyin"
   ],
   [
    "باشلىدى",
    "began",
    "v",
    "bashlidi"
   ],
   [
    "باغچىدا",
    "in the park",
    "n",
    "baghchida"
   ],
   [
    "ئوينىدىم",
    "I played",
    "v",
    "oynidim"
   ],
   [
    "چويلا توپ",
    "tennis",
    "n",
    "choyla top"
   ],
   [
    "ئوينايمىز",
    "we play",
    "v",
    "oynaymiz"
   ],
   [
    "ئورنۇمدىن تۇردۇم",
    "I got up",
    "phrase",
    "ornumdin turdum"
   ],
   [
    "كېلىۋىدى",
    "(when it) came",
    "v",
    "kéliwidi"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: -din kéyin, ئۇنىڭدىن بۇرۇن, -ghanda",
   "summary": "A noun in -din plus كېيىن means after it: دەرستىن كېيىن چويلا توپ ئوينايمىز (derstin kéyin choyla top oynaymiz) — We play tennis after school.",
   "body": [
    "**After** a thing is the ablative **-دىن / -تىن** plus **كېيىن** (kéyin): **دەرستىن كېيىن چويلا توپ ئوينايمىز.** (We play tennis after school.) A clock time works the same way: **11:00 دىن كېيىن** (just after 11:00).",
    "**After doing** something puts the verb in the -غان form before **-دىن كېيىن**: **فىرانسىيە ئۇرۇشى ئاياغلاشقاندىن كېيىن، گېرمانىيە بىرىتانىيە ئارىلىغا تاجاۋاز قىلىشقا تەييارلىق كۆرۈشنى باشلىدى.** (With the battle for France over, Germany began to get ready to invade the island of Britain.) The same pattern gives **بىر مەزگىلدىن كېيىن** (after a while).",
    "To step **back** in a story, start the next sentence with **ئۇنىڭدىن بۇرۇن** (before that): **ئۇنىڭدىن بۇرۇن ئاچام بىلەن باغچىدا ئوينىدىم.** (Before that I played with my sister in the park.) To step **forward**, use **ئاندىن** (then), as in the corpus sentence **… ئاندىن 1977-يىلدىن 1981-يىلغىچە … مەسلىھەتچىسى بولدى** (… then served as adviser from 1977 to 1981).",
    "**When** something happened is the -غان form plus the locative **-دا**: **مەن ئىشقا ماڭغاندا، سىلەر تېخى ئۇخلاۋاتقانىكەنسىلەر.** (When I went off to work, I saw that you were still sleeping.) A related form in **-ۋىدى** joins two events where the first leads into the second: **ياز كېلىۋىدى، ئىسسىق بەك بولدى.** (Summer came, and it got really hot.)"
   ],
   "ex": [
    [
     "دەرستىن كېيىن چويلا توپ ئوينايمىز.",
     "derstin kéyin choyla top oynaymiz. — We play tennis after school."
    ],
    [
     "ئۇنىڭدىن بۇرۇن ئاچام بىلەن باغچىدا ئوينىدىم.",
     "uningdin burun acham bilen baghchida oynidim. — Before that I played with my sister in the park."
    ],
    [
     "مەن ئىشقا ماڭغاندا، سىلەر تېخى ئۇخلاۋاتقانىكەنسىلەر.",
     "men ishqa mangghanda, siler téxi uxlawatqanikensiler. — I saw that you were still sleeping when I went off to work."
    ],
    [
     "ياز كېلىۋىدى، ئىسسىق بەك بولدى.",
     "yaz kéliwidi, issiq bek boldi. — Summer came, and it got really hot."
    ],
    [
     "فىرانسىيە ئۇرۇشى ئاياغلاشقاندىن كېيىن، گېرمانىيە بىرىتانىيە ئارىلىغا تاجاۋاز قىلىشقا تەييارلىق كۆرۈشنى باشلىدى.",
     "Firansiye urushi ayaghlashqandin kéyin, Gérmaniye Biritaniye ariligha tajawaz qilishqa teyyarliq körüshni bashlidi. — With the battle for France over, Germany began to get ready to invade the island of Britain."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: We play tennis after school.",
     [
      "دەرستىن كېيىن چويلا توپ ئوينايمىز."
     ]
    ],
    [
     "Say in Uyghur: Before that I played with my sister in the park.",
     [
      "ئۇنىڭدىن بۇرۇن ئاچام بىلەن باغچىدا ئوينىدىم."
     ]
    ],
    [
     "Say in Uyghur: I just got up.",
     [
      "مەن ئەمدى ئورنۇمدىن تۇردۇم."
     ]
    ],
    [
     "Say in Uyghur: Summer came, and it got really hot.",
     [
      "ياز كېلىۋىدى، ئىسسىق بەك بولدى."
     ]
    ],
    [
     "Say in Uyghur: When I went off to work, I saw you (all) were still sleeping.",
     [
      "مەن ئىشقا ماڭغاندا، سىلەر تېخى ئۇخلاۋاتقانىكەنسىلەر."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "تۈنۈگۈن نەگە باردىڭلار؟",
   "lines": [
    [
     "A",
     "تۈنۈگۈن نەگە باردىڭلار؟",
     "tünügün nege barding­lar? — Where did you go yesterday?"
    ],
    [
     "B",
     "مەن ئاچام بىلەن باغچىدا ئوينىدىم.",
     "men acham bilen baghchida oynidim. — I played with my sister in the park."
    ],
    [
     "A",
     "ئۇنىڭدىن بۇرۇن؟",
     "uningdin burun? — And before that?"
    ],
    [
     "B",
     "ئۇنىڭدىن بۇرۇن كىتاب ئوقۇدۇم.",
     "uningdin burun kitab oqudum. — Before that I read a book."
    ],
    [
     "A",
     "مەن ئىشقا ماڭغاندا، سىلەر تېخى ئۇخلاۋاتقانىكەنسىلەر.",
     "men ishqa mangghanda, siler téxi uxlawatqanikensiler. — When I went off to work, you were still sleeping."
    ],
    [
     "B",
     "توغرا. دەرستىن كېيىن چويلا توپ ئوينايمىز.",
     "toghra. derstin kéyin choyla top oynaymiz. — That's right. After school we play tennis."
    ]
   ],
   "qs": [
    {
     "q": "Who did B play with in the park?",
     "a": [
      "their sister",
      "sister",
      "older sister"
     ]
    },
    {
     "q": "What did B do before that?",
     "a": [
      "read a book",
      "read"
     ]
    },
    {
     "q": "What were B and the sister doing when A left for work?",
     "a": [
      "sleeping",
      "still sleeping"
     ]
    }
   ]
  },
  "text": {
   "title": "تۈنۈگۈن",
   "kind": "Letter",
   "paras": [
    [
     "تۈنۈگۈن ھاۋا ئىسسىق ئىدى. مەن ئىشقا ماڭغاندا، سىلەر تېخى ئۇخلاۋاتقانىكەنسىلەر.",
     "tünügün hawa issiq idi. men ishqa mangghanda, siler téxi uxlawatqanikensiler. — It was hot yesterday. When I went off to work, you were still sleeping."
    ],
    [
     "دەرستىن كېيىن ئاچام بىلەن باغچىدا ئوينىدىم. ئۇنىڭدىن بۇرۇن مەن كىتاب ئوقۇدۇم.",
     "derstin kéyin acham bilen baghchida oynidim. uningdin burun men kitab oqudum. — After class I played with my sister in the park. Before that I read a book."
    ],
    [
     "بىر مەزگىلدىن كېيىن ئۆيۈمگە قايتىپ كەلدىم. ھېرىپ كەتتىم.",
     "bir mezgildin kéyin öyümge qaytip keldim. hérip kettim. — After a while I came back home. I was tired."
    ]
   ],
   "qs": [
    {
     "q": "What was the weather like yesterday?",
     "a": [
      "hot",
      "it was hot"
     ]
    },
    {
     "q": "What did the writer do before playing in the park?",
     "a": [
      "read a book",
      "read"
     ]
    },
    {
     "q": "How did the writer feel at the end of the day?",
     "a": [
      "tired"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "پات-پات، ھەر كۈنى: habits and change",
  "goal": "Describe your habits and how often you do things, and say that something is changing.",
  "can": [
   "Say how often with ھەر كۈنى, پات-پات, دائىم, ئادەتتە",
   "Describe an ongoing change with -mekte: كۈچەيمەكتە",
   "Describe a past state with -etti: ياخشى كۆرەتتۇق"
  ],
  "words": [
   [
    "پات-پات",
    "often",
    "adv",
    "pat-pat"
   ],
   [
    "ھەر كۈنى",
    "every day",
    "phrase",
    "her küni"
   ],
   [
    "ئۈزىمەن",
    "I swim",
    "v",
    "üzimen"
   ],
   [
    "چۈشتە",
    "at noon",
    "adv",
    "chüshte"
   ],
   [
    "يەيمىز",
    "we eat",
    "v",
    "yeymiz"
   ],
   [
    "زۇكام بولۇپ قالىمەن",
    "I catch a cold",
    "phrase",
    "zukam bolup qalimen"
   ],
   [
    "باشقىلارغا",
    "to others",
    "n",
    "bashqilargha"
   ],
   [
    "تېلېفون قىلىدۇ",
    "(he, she) phones",
    "phrase",
    "télefon qilidu"
   ],
   [
    "چىشىڭلارنى",
    "your (pl.) teeth",
    "n",
    "chishinglarni"
   ],
   [
    "چوتكىلاڭلار",
    "brush (pl.)",
    "v",
    "chotkilanglar"
   ],
   [
    "كۈچەيمەكتە",
    "is growing stronger",
    "v",
    "kücheymekte"
   ],
   [
    "دۆلىتىمىز",
    "our country",
    "n",
    "dölitimiz"
   ],
   [
    "تىت-تىت",
    "worried, anxious",
    "adj",
    "tit-tit"
   ],
   [
    "كۆرەتتۇق",
    "we (used to) love; we loved",
    "v",
    "köréttuq"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "The present-future tense with a frequency word describes a habit: مەن ھەر كۈنى سۇ ئۈزىمەن (men her küni su üzimen) — I swim every day.",
   "body": [
    "The present-future tense you know from A1 also describes **habits**. Put the frequency word before the verb phrase: **مەن ھەر كۈنى سۇ ئۈزىمەن.** (I swim every day.), **ئادەتتە چۈشتە تاماق يەيمىز.** (We usually have lunch at noon.).",
    "**پات-پات** (pat-pat) and **دائىم** (da'im) both translate as 'often' in the corpus: **ئۇ پات-پات ماڭا تېلېفون قىلىدۇ.** (She calls me often.), **ئۇ دائىم باشقىلارغا ياردەم بېرىدۇ.** (He often helps others.), **مەن دائىم زۇكام بولۇپ قالىمەن.** (I often catch colds.). A habit given as an instruction uses the imperative: **ھەر كۈنى چىشىڭلارنى چوتكىلاڭلار.** (Brush your teeth every day.)",
    "An **ongoing change** can be described with **-ماقتا / -مەكتە**, a formal progressive: **دۆلىتىمىز كۈندىن_كۈنگە كۈچەيمەكتە.** (Our country grows stronger day by day.) For a change that has happened, **بولۇپ كەتتى** (became) is common: **ئۇ تېخىمۇ تىت-تىت بولۇپ كەتتى.** (She grew even more worried.)",
    "A **past** ongoing state uses **-اتتى / -ەتتى** with a personal ending: **بىز بىر بىرىمىزنى ياخشى كۆرەتتۇق.** (We loved one another.) Compare the present **بىز بىرسى-بىرسىمىزنى ياخشى كۆرىمىز.** (We love each other.)"
   ],
   "ex": [
    [
     "مەن ھەر كۈنى سۇ ئۈزىمەن.",
     "men her küni su üzimen. — I swim every day."
    ],
    [
     "ئۇ پات-پات ماڭا تېلېفون قىلىدۇ.",
     "u pat-pat manga télefon qilidu. — She calls me often."
    ],
    [
     "ئادەتتە چۈشتە تاماق يەيمىز.",
     "adette chüshte tamaq yeymiz. — We usually have lunch at noon."
    ],
    [
     "دۆلىتىمىز كۈندىن_كۈنگە كۈچەيمەكتە.",
     "dölitimiz kündin-kün'ge kücheymekte. — Our country grows stronger day by day."
    ],
    [
     "ئۇ تېخىمۇ تىت-تىت بولۇپ كەتتى.",
     "u téximu tit-tit bolup ketti. — She grew even more worried."
    ],
    [
     "بىز بىر بىرىمىزنى ياخشى كۆرەتتۇق.",
     "biz bir birimizni yaxshi körettuq. — We loved one another."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: I swim every day.",
     [
      "مەن ھەر كۈنى سۇ ئۈزىمەن."
     ]
    ],
    [
     "Say in Uyghur, using pat-pat: She calls me often.",
     [
      "ئۇ پات-پات ماڭا تېلېفون قىلىدۇ."
     ]
    ],
    [
     "Say in Uyghur, using da'im: He often helps others.",
     [
      "ئۇ دائىم باشقىلارغا ياردەم بېرىدۇ."
     ]
    ],
    [
     "Say in Uyghur: We usually have lunch at noon.",
     [
      "ئادەتتە چۈشتە تاماق يەيمىز."
     ]
    ],
    [
     "Tell a group in Uyghur: Brush your teeth every day.",
     [
      "ھەر كۈنى چىشىڭلارنى چوتكىلاڭلار."
     ]
    ],
    [
     "Say in Uyghur, using da'im: I often catch colds.",
     [
      "مەن دائىم زۇكام بولۇپ قالىمەن."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ھەر كۈنى نېمە قىلىسىز؟",
   "lines": [
    [
     "A",
     "سىز ھەر كۈنى نېمە قىلىسىز؟",
     "siz her küni néme qilisiz? — What do you do every day?"
    ],
    [
     "B",
     "مەن ھەر كۈنى سۇ ئۈزىمەن.",
     "men her küni su üzimen. — I swim every day."
    ],
    [
     "A",
     "ياخشى! مەن دائىم زۇكام بولۇپ قالىمەن.",
     "yaxshi! men da'im zukam bolup qalimen. — Good! I often catch colds."
    ],
    [
     "B",
     "مېنىڭ ئاتام دوختۇر. ئۇ دائىم باشقىلارغا ياردەم بېرىدۇ.",
     "méning atam doxtur. u da'im bashqilargha yardem béridu. — My father is a doctor. He often helps others."
    ],
    [
     "A",
     "راستمۇ؟",
     "rastmu? — Really?"
    ],
    [
     "B",
     "ھەئە. ئۇ پات-پات ماڭا تېلېفون قىلىدۇ. مۇمكىن بولسا، كېلىڭ.",
     "he'e. u pat-pat manga télefon qilidu. mumkin bolsa, kéling. — Yes. He often phones me. Come if possible."
    ]
   ],
   "qs": [
    {
     "q": "What does B do every day?",
     "a": [
      "swims",
      "swim",
      "swimming"
     ]
    },
    {
     "q": "What is B's father's job?",
     "a": [
      "doctor",
      "he is a doctor"
     ]
    },
    {
     "q": "What happens to A often?",
     "a": [
      "catches colds",
      "catches a cold",
      "gets colds"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "چوقۇم، بولۇشى مۇمكىن: deduction and speculation",
  "goal": "Say what must be true, what might be true, and what seems likely from what you see or hear.",
  "can": [
   "Draw a firm conclusion with چوقۇم: ئۇ چوقۇم جەنۇبلۇق",
   "Speculate with -ishi mumkin: ئادىل بولۇشى مۇمكىن",
   "Infer from appearances with -ghudek: ئەمگەك قىلمىغۇدەكسىز"
  ],
  "words": [
   [
    "چوقۇم",
    "certainly, must (be)",
    "adv",
    "choqum"
   ],
   [
    "جەنۇبلۇق",
    "from the south, a southerner",
    "adj",
    "jenubluq"
   ],
   [
    "بولۇشى مۇمكىن",
    "might be, may be",
    "phrase",
    "bolushi mumkin"
   ],
   [
    "ئاغىرىشى مۇمكىن",
    "it may hurt",
    "phrase",
    "aghirishi mumkin"
   ],
   [
    "كىمكى",
    "someone",
    "pron",
    "kimki"
   ],
   [
    "چاقىرىۋاتىدۇ",
    "is calling",
    "v",
    "chaqiriwatidu"
   ],
   [
    "ئەمگەك",
    "work, labour",
    "n",
    "emgek"
   ],
   [
    "قىلمىغۇدەكسىز",
    "it seems you won't do",
    "v",
    "qilmighudeksiz"
   ],
   [
    "ئوقۇغۇدەكسىلەر",
    "it seems you (pl.) study",
    "v",
    "oqughudeksiler"
   ],
   [
    "زۇكامداپ قالامسىزكىن",
    "you might catch a cold",
    "phrase",
    "zukamdap qalamsizkin"
   ],
   [
    "قېلىنراق",
    "more warmly, thicker",
    "adv",
    "qélinraq"
   ],
   [
    "بومبا ساقىلى",
    "thick beard",
    "n",
    "bomba saqili"
   ],
   [
    "ھەقىقەتەن",
    "truly, certainly",
    "adv",
    "heqiqeten"
   ],
   [
    "قالتىس",
    "excellent",
    "adj",
    "qaltis"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: چوقۇم, -ishi mumkin, -ghudek",
   "summary": "-ishi mumkin says something might be so: ئادىل بولۇشى مۇمكىن (Adil bolushi mumkin) — It might be Adil.",
   "body": [
    "For a **firm conclusion** put **چوقۇم** (choqum) before the predicate: **ئۇ چوقۇم جەنۇبلۇق.** (He must be from the South.) With a verb it means 'definitely': **بىز چوقۇم بارىمىز، سەنچۇ؟** (We're definitely going. You?). **ھەقىقەتەن** (heqiqeten) affirms something that did happen: **توم ھەقىقەتەن قالتىس ئىش قىلدى.** (Tom certainly did an excellent job.)",
    "For a **possibility**, turn the verb into a verb noun in **-ish** with a third-person possessive ending (**-ishi**) and add **مۇمكىن** (mumkin, possible): **كىمكى مېنى چاقىرىۋاتىدۇ، ئادىل بولۇشى مۇمكىن.** (Someone is calling me. It might be Adil.) and **ئاغىرىشى مۇمكىن.** (It may hurt.).",
    "For a possibility about the **past**, use the -غان form with **بولۇشى مۇمكىن**: **ئۈچمۈڭگۈزلۈك دىنوزاۋر دەرەخ غولىنى يېيىشتىن بۇرۇن كۈچلۈك تۇمشۇقى ئارقىلىق يوپۇرماقلارنى تارتىپ ئالغان بولۇشى مۇمكىن.** (A Triceratops could have used its strong beak to strip off the leaves before eating the trunk.)",
    "To infer something **from what you see or hear**, add **-غۇدەك** plus a personal ending to the verb: **بۈگۈن ئەمگەك قىلمىغۇدەكسىز.** (It doesn't sound like you'll be working today.), **شەنبە كۈنىمۇ دەرس ئوقۇغۇدەكسىلەر.** (It sounds like you have class on Saturdays as well.). A worried guess can end in **-امسىزكىن**: **… قېلىنراق كىيىۋېلىڭ، زۇكامداپ قالامسىزكىن.** (… dress warmer or you might catch a cold.)"
   ],
   "ex": [
    [
     "ئۇ چوقۇم جەنۇبلۇق.",
     "u choqum jenubluq. — He must be from the South."
    ],
    [
     "كىمكى مېنى چاقىرىۋاتىدۇ، ئادىل بولۇشى مۇمكىن.",
     "kimki méni chaqiriwatidu, Adil bolushi mumkin. — Someone is calling me. It might be Adil."
    ],
    [
     "ئاغىرىشى مۇمكىن.",
     "aghirishi mumkin. — It may hurt."
    ],
    [
     "بۈگۈن ئەمگەك قىلمىغۇدەكسىز.",
     "bügün emgek qilmighudeksiz. — It doesn't sound like you'll be working today."
    ],
    [
     "شەنبە كۈنىمۇ دەرس ئوقۇغۇدەكسىلەر.",
     "shenbe künimu ders oqughudeksiler. — It sounds like you have class on Saturdays as well."
    ],
    [
     "بۈگۈن ھاۋا بەك سوغۇق، قېلىنراق كىيىۋېلىڭ، زۇكامداپ قالامسىزكىن.",
     "bügün hawa bek soghuq, qélinraq kiyiwéling, zukamdap qalamsizkin. — It's really cold today. You should dress warmer or you might catch a cold."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: He must be from the South.",
     [
      "ئۇ چوقۇم جەنۇبلۇق."
     ]
    ],
    [
     "Say in Uyghur: It may hurt.",
     [
      "ئاغىرىشى مۇمكىن."
     ]
    ],
    [
     "Say in Uyghur: Someone is calling me. It might be Adil.",
     [
      "كىمكى مېنى چاقىرىۋاتىدۇ، ئادىل بولۇشى مۇمكىن."
     ]
    ],
    [
     "Say in Uyghur (to one person, politely): It doesn't sound like you'll be working today.",
     [
      "بۈگۈن ئەمگەك قىلمىغۇدەكسىز."
     ]
    ],
    [
     "Say in Uyghur: We're definitely going. You?",
     [
      "بىز چوقۇم بارىمىز، سەنچۇ؟"
     ]
    ],
    [
     "Say in Uyghur: Tom certainly did an excellent job.",
     [
      "توم ھەقىقەتەن قالتىس ئىش قىلدى."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "كىم چاقىرىۋاتىدۇ؟",
   "lines": [
    [
     "A",
     "كىمكى مېنى چاقىرىۋاتىدۇ، ئادىل بولۇشى مۇمكىن.",
     "kimki méni chaqiriwatidu, Adil bolushi mumkin. — Someone is calling me. It might be Adil."
    ],
    [
     "B",
     "ياق، ئۇ ئادىل ئەمەس. ئۇنىڭ بومبا ساقىلى بار.",
     "yaq, u Adil emes. uning bomba saqili bar. — No, that's not Adil. He's got a thick beard."
    ],
    [
     "A",
     "ئۇ چوقۇم جەنۇبلۇق.",
     "u choqum jenubluq. — He must be from the South."
    ],
    [
     "B",
     "بولۇشى مۇمكىن. بۈگۈن ئەمگەك قىلمىغۇدەكسىز.",
     "bolushi mumkin. bügün emgek qilmighudeksiz. — Could be. It doesn't look like you'll be working today."
    ],
    [
     "A",
     "ھەئە، مەن ھازىر ئالدىراش ئەمەس.",
     "he'e, men hazir aldirash emes. — Yes, I'm not busy now."
    ],
    [
     "B",
     "بۈگۈن ھاۋا بەك سوغۇق، قېلىنراق كىيىۋېلىڭ، زۇكامداپ قالامسىزكىن.",
     "bügün hawa bek soghuq, qélinraq kiyiwéling, zukamdap qalamsizkin. — It's really cold today. Dress warmer or you might catch a cold."
    ],
    [
     "A",
     "رەھمەت.",
     "rehmet. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Who does A first think is calling?",
     "a": [
      "Adil"
     ]
    },
    {
     "q": "What does B notice about the man?",
     "a": [
      "he has a thick beard",
      "a thick beard",
      "beard"
     ]
    },
    {
     "q": "What does B advise A to do?",
     "a": [
      "dress warmer",
      "wear warmer clothes",
      "dress warmly"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You hear someone outside and see a stranger. Write a short paragraph guessing who it is and where they are from, saying what seems likely about a friend's day, and adding a warning about the weather.",
   "sub": "A good answer uses choqum for a firm conclusion, -ishi mumkin for a possibility and -ghudek for an inference.",
   "use": [
    "جەنۇبلۇق",
    "بولۇشى مۇمكىن",
    "قىلمىغۇدەكسىز"
   ],
   "model": [
    "كىمكى مېنى چاقىرىۋاتىدۇ، ئادىل بولۇشى مۇمكىن. ئۇنىڭ بومبا ساقىلى بار. ئۇ چوقۇم جەنۇبلۇق. بۈگۈن ئەمگەك قىلمىغۇدەكسىز. بۈگۈن ھاۋا بەك سوغۇق، قېلىنراق كىيىۋېلىڭ، زۇكامداپ قالامسىزكىن.",
    "The model grades its certainty: a possibility (bolushi mumkin), a firm conclusion (choqum), an inference (-ghudek) and a worried guess (-amsizkin)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "نېمىدېگەن، -پلا قالماي: emphasis",
  "goal": "Add emphasis with not only … but also, as soon as, exclamations with نېمىدېگەن, and could have … but.",
  "can": [
   "Say not only … but also with -ipla qalmay … -mu: پولۇ يەپلا قالماي، كاۋابمۇ يېدىم",
   "Say as soon as with -ipla: كۆرۈپلا",
   "Exclaim with نېمىدېگەن and concede with -nighu … -atti, lékin"
  ],
  "words": [
   [
    "يەپلا قالماي",
    "not only eating",
    "phrase",
    "yepla qalmay"
   ],
   [
    "كاۋابمۇ",
    "kebabs too",
    "n",
    "kawabmu"
   ],
   [
    "يېدىم",
    "I ate",
    "v",
    "yédim"
   ],
   [
    "قۇلاقچا",
    "hat with ear-flaps",
    "n",
    "qulaqcha"
   ],
   [
    "مودا",
    "fashion, in style",
    "n",
    "moda"
   ],
   [
    "ترېنىر",
    "coach, trainer",
    "n",
    "trénir"
   ],
   [
    "نېمىدېگەن",
    "how (very) …!",
    "particle",
    "némidégen"
   ],
   [
    "يۇمۇرلۇق",
    "funny, humorous",
    "adj",
    "yumurluq"
   ],
   [
    "كۆرۈپلا",
    "as soon as (I) saw",
    "v",
    "körüpla"
   ],
   [
    "ئوغلۇمنى",
    "my son (object)",
    "n",
    "oghlumni"
   ],
   [
    "يىغلاپ كەتتىم",
    "I burst out crying",
    "phrase",
    "yighlap kettim"
   ],
   [
    "باراتتىم",
    "I would have gone",
    "v",
    "baráttim"
   ],
   [
    "خۇش ياقمىدى",
    "didn't feel like it",
    "phrase",
    "xush yaqmidi"
   ],
   [
    "قىلاتتى",
    "(he) would have done",
    "v",
    "qilatti"
   ]
  ],
  "grammar": {
   "title": "Emphasis: not only, as soon as, how …!, could have … but",
   "summary": "-ipla qalmay … -mu means not only … but also: مەن پولۇ يەپلا قالماي، كاۋابمۇ يېدىم (men polu yepla qalmay, kawabmu yédim) — Not only did I eat pilaf, but I also ate kebabs.",
   "body": [
    "**Not only … but also**: put the first verb in **-ip** with the particle **-لا** and add **قالماي**, then mark the second item with **-مۇ** or **يەنە**: **مەن پولۇ يەپلا قالماي، كاۋابمۇ يېدىم.** (Not only did I eat pilaf, but I also ate kebabs.) and **بۇ قۇلاقچا مودا بولۇپلا قالماي، يەنە ناھايىتى ئىسسىق.** (Not only is this hat in style, but it's really warm as well.)",
    "**As soon as**: the same **-ip** + **-لا** without قالماي means the second event followed at once: **مەن ئوغلۇمنى كۆرۈپلا يىغلاپ كەتتىم.** (No sooner did I see my son than I broke out crying.)",
    "**Exclamations**: **نېمىدېگەن** before an adjective means 'how …!' or 'so …!': **پۇرچاق ئەپەندى نېمىدېگەن يۇمۇرلۇق!** (Mr. Bean is so funny!), **ئۇ يىگىت نېمىدېگەن ئېگىز-ھە!** (That guy is so tall!).",
    "**Could have … but didn't**: name the action as a verb noun in the accusative with **-غۇ** (**بېرىشنىغۇ**, **قىلىشنىغۇ**), repeat the verb in **-اتتى**, then contrast with **لېكىن**: **بېرىشنىغۇ باراتتىم، لېكىن خۇش ياقمىدى.** (Of course I could have gone, but I didn't feel like it.) and **ئۇ ماڭا ياردەم قىلىشنىغۇ قىلاتتى، لېكىن ئۇنداق قىلمىدى.** (He certainly could have helped me, but didn't.)"
   ],
   "ex": [
    [
     "مەن پولۇ يەپلا قالماي، كاۋابمۇ يېدىم.",
     "men polu yepla qalmay, kawabmu yédim. — Not only did I eat pilaf, but I also ate kebabs."
    ],
    [
     "بۇ قۇلاقچا مودا بولۇپلا قالماي، يەنە ناھايىتى ئىسسىق.",
     "bu qulaqcha moda bolupla qalmay, yene nahayiti issiq. — Not only is this hat in style, but it's really warm as well."
    ],
    [
     "مەن ئوغلۇمنى كۆرۈپلا يىغلاپ كەتتىم.",
     "men oghlumni körüpla yighlap kettim. — No sooner did I see my son than I broke out crying."
    ],
    [
     "پۇرچاق ئەپەندى نېمىدېگەن يۇمۇرلۇق!",
     "Purchaq ependi némidégen yumurluq! — Mr. Bean is so funny!"
    ],
    [
     "بېرىشنىغۇ باراتتىم، لېكىن خۇش ياقمىدى.",
     "bérishnighu barattim, lékin xush yaqmidi. — Of course I could have gone, but I didn't feel like it."
    ],
    [
     "ئۇ ماڭا ياردەم قىلىشنىغۇ قىلاتتى، لېكىن ئۇنداق قىلمىدى.",
     "u manga yardem qilishnighu qilatti, lékin undaq qilmidi. — He certainly could have helped me, but didn't."
    ]
   ],
   "drills": [
    [
     "Say in Uyghur: Not only did I eat pilaf, but I also ate kebabs.",
     [
      "مەن پولۇ يەپلا قالماي، كاۋابمۇ يېدىم."
     ]
    ],
    [
     "Say in Uyghur: Not only is this hat in style, but it's really warm as well.",
     [
      "بۇ قۇلاقچا مودا بولۇپلا قالماي، يەنە ناھايىتى ئىسسىق."
     ]
    ],
    [
     "Say in Uyghur: No sooner did I see my son than I broke out crying.",
     [
      "مەن ئوغلۇمنى كۆرۈپلا يىغلاپ كەتتىم."
     ]
    ],
    [
     "Say in Uyghur: Mr. Bean is so funny!",
     [
      "پۇرچاق ئەپەندى نېمىدېگەن يۇمۇرلۇق!"
     ]
    ],
    [
     "Say in Uyghur: Of course I could have gone, but I didn't feel like it.",
     [
      "بېرىشنىغۇ باراتتىم، لېكىن خۇش ياقمىدى."
     ]
    ],
    [
     "Say in Uyghur: He certainly could have helped me, but didn't.",
     [
      "ئۇ ماڭا ياردەم قىلىشنىغۇ قىلاتتى، لېكىن ئۇنداق قىلمىدى."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "نېمە ئىش يۈز بەردى؟",
   "lines": [
    [
     "A",
     "نېمە ئىش يۈز بەردى؟",
     "néme ish yüz berdi? — What happened?"
    ],
    [
     "B",
     "مەن ئوغلۇمنى كۆرۈپلا يىغلاپ كەتتىم.",
     "men oghlumni körüpla yighlap kettim. — As soon as I saw my son I burst out crying."
    ],
    [
     "A",
     "ھوي! راستمۇ؟",
     "hoy! rastmu? — Oh! Really?"
    ],
    [
     "B",
     "ھەئە. ئۇ قايتىپ كەلدى.",
     "he'e. u qaytip keldi. — Yes. He came back."
    ],
    [
     "A",
     "سىلەر خۇشالمۇ؟",
     "siler xushalmu? — Are you happy?"
    ],
    [
     "B",
     "ھەئە. ئۇ ياخشى ترېنىر، بىزگە تاماق ئېتىپ بېرىشىچۇ تېخى.",
     "he'e. u yaxshi trénir, bizge tamaq ëtip bérishichu téxi. — Yes. Not only is he a good coach, but he cooks for us as well."
    ],
    [
     "A",
     "نېمىدېگەن ياخشى!",
     "némidégen yaxshi! — How good!"
    ]
   ],
   "qs": [
    {
     "q": "What did B do as soon as they saw their son?",
     "a": [
      "burst out crying",
      "cried"
     ]
    },
    {
     "q": "What does the son do besides being a good coach?",
     "a": [
      "cooks for them",
      "he cooks",
      "cooks"
     ]
    }
   ]
  },
  "text": {
   "title": "تۇرسۇنجان",
   "kind": "Story",
   "paras": [
    [
     "تۇرسۇنجان ياخشى ترېنىر، بىزگە تاماق ئېتىپ بېرىشىچۇ تېخى. ئۇ دائىم باشقىلارغا ياردەم بېرىدۇ.",
     "Tursunjan yaxshi trénir, bizge tamaq étip bérishichu téxi. u da'im bashqilargha yardem béridu. — Not only is Tursun a good coach, but he cooks for us as well. He often helps others."
    ],
    [
     "تۈنۈگۈن ئۇ بىزگە پولۇ ئېتىپ بەردى. مەن پولۇ يەپلا قالماي، كاۋابمۇ يېدىم.",
     "tünügün u bizge polu étip berdi. men polu yepla qalmay, kawabmu yédim. — Yesterday he cooked pilaf for us. Not only did I eat pilaf, but I also ate kebabs."
    ],
    [
     "ئولتۇرۇشقا بېرىشنىغۇ باراتتىم، لېكىن خۇش ياقمىدى. تۇرسۇنجان نېمىدېگەن يۇمۇرلۇق!",
     "olturushqa bérishnighu barattim, lékin xush yaqmidi. Tursunjan némidégen yumurluq! — Of course I could have gone to the party, but I didn't feel like it. Tursun is so funny!"
    ]
   ],
   "qs": [
    {
     "q": "What does Tursun do besides coaching?",
     "a": [
      "he cooks for them",
      "cooks",
      "he often helps others"
     ]
    },
    {
     "q": "What did the writer eat?",
     "a": [
      "pilaf and kebabs",
      "pilaf and kebab"
     ]
    },
    {
     "q": "Why did the writer not go to the party?",
     "a": [
      "didn't feel like it",
      "did not feel like it"
     ]
    }
   ]
  }
 }
]);
