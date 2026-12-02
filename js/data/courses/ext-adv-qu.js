import { advBlock } from './_adv.js';

// Quechua (Southern) B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_QU = advBlock('qu', 24, [
 {
  "level": "A1",
  "title": "Paniykunayuq kani: family with -yuq",
  "goal": "You can say who in your family you have, ask whether someone is married, and say what someone does not have.",
  "can": [
   "I can say what someone has with -yuq + kay: Paniykunayuq kani",
   "I can ask Warmiyuq kankichu? and Qusayuq kankichu?",
   "I can say someone lacks something with mana … -yuq … -chu"
  ],
  "words": [
   [
    "aylluyuq",
    "having a family",
    "adj"
   ],
   [
    "warmiyuq",
    "married (of a man), having a wife",
    "adj"
   ],
   [
    "qusayuq",
    "married (of a woman), having a husband",
    "adj"
   ],
   [
    "ñañayuq",
    "having a sister (said of a woman)",
    "adj"
   ],
   [
    "paniykunayuq",
    "having sisters (said of a man; my sisters)",
    "adj"
   ],
   [
    "paninkunayuq",
    "having sisters (said of a man; his sisters)",
    "adj"
   ],
   [
    "warmi",
    "woman, wife",
    "n"
   ],
   [
    "qusa",
    "husband",
    "n"
   ],
   [
    "ayllu",
    "family",
    "n"
   ],
   [
    "tawa",
    "four",
    "adj"
   ],
   [
    "paykuna",
    "they",
    "n"
   ],
   [
    "ñuqapis",
    "me too, I also",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Having with -yuq",
   "summary": "Add -yuq to a noun and use kay (to be) to say what someone has: Paniykunayuq kani means I have sisters.",
   "body": [
    "The suffix **-yuq** turns a noun into a word meaning 'having X'. Used with **kay** (to be), it says what someone has: **Paniykunayuq kani** (I have sisters) is literally 'I am sisters-having'. In the same way **Paykuna aylluyuqmi kanku** means 'They have a family': ayllu (family) + -yuq, then -mi and kanku (they are).",
    "Being married is said this way too. A man is **warmiyuq** (having a wife) and a woman is **qusayuq** (having a husband). Both questions are attested and both mean 'Are you married?': **Warmiyuq kankichu?** and **Qusayuq kankichu?**. The answer can be **Arí, warmiyuq kani** (Yes, I am married).",
    "To say someone does not have something, use the negation you already know, **mana … -chu**, with -chu on the verb: **Mana warmiyuq kanichu** (I have no wife) and **Anaqa mana ñañayuq kanchu** (Ana doesn't have a sister).",
    "Possessive and plural endings go inside the word, before -yuq: in **Juanitoqa tawa paninkunayuq kan** (Juanito has four sisters), pani- (sister of a man) takes -n (his) and -kuna (plural) before -yuq, and the number **tawa** (four) comes first. In **Paniykunayuq kani** the same word has -y (my). Notice that Ana, a woman, has a **ñaña**, while Juanito, a man, has **pani-** (the course word is pana)."
   ],
   "ex": [
    [
     "Paniykunayuq kani.",
     "I have sisters."
    ],
    [
     "Warmiyuq kankichu?",
     "Are you married?"
    ],
    [
     "Qusayuq kankichu?",
     "Are you married?"
    ],
    [
     "Paykuna aylluyuqmi kanku.",
     "They have a family."
    ],
    [
     "Anaqa mana ñañayuq kanchu.",
     "Ana doesn't have a sister."
    ],
    [
     "Juanitoqa tawa paninkunayuq kan.",
     "Juanito has four sisters."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): I have sisters.",
     [
      "Paniykunayuq kani."
     ]
    ],
    [
     "Ask a man in Quechua (Southern) whether he is married (does he have a wife?).",
     [
      "Warmiyuq kankichu?"
     ]
    ],
    [
     "Ask a woman in Quechua (Southern) whether she is married (does she have a husband?).",
     [
      "Qusayuq kankichu?"
     ]
    ],
    [
     "Say in Quechua (Southern): They have a family.",
     [
      "Paykuna aylluyuqmi kanku."
     ]
    ],
    [
     "Say in Quechua (Southern): I have no wife.",
     [
      "Mana warmiyuq kanichu."
     ]
    ],
    [
     "Say in Quechua (Southern): Ana doesn't have a sister.",
     [
      "Anaqa mana ñañayuq kanchu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Warmiyuq kankichu?",
   "lines": [
    [
     "A",
     "Allillanchu, Mike?",
     "How are you, Mike?"
    ],
    [
     "B",
     "Allinmi kashani.",
     "I'm good."
    ],
    [
     "A",
     "Warmiyuq kankichu?",
     "Are you married?"
    ],
    [
     "B",
     "Arí, warmiyuq kani.",
     "Yes, I am married."
    ],
    [
     "B",
     "Paniykunayuq kani.",
     "I have sisters."
    ],
    [
     "A",
     "Ñuqapis paniykunayuq kani.",
     "I also have sisters."
    ],
    [
     "A",
     "Mana warmiyuq kanichu.",
     "I have no wife."
    ],
    [
     "B",
     "Haku wasiyta!",
     "Let's go to my house!"
    ]
   ],
   "qs": [
    {
     "q": "Is Mike married?",
     "a": [
      "Yes",
      "Yes, he is married"
     ]
    },
    {
     "q": "Does the first speaker have a wife?",
     "a": [
      "No",
      "No, he has no wife"
     ]
    },
    {
     "q": "What do both speakers have?",
     "a": [
      "Sisters",
      "They both have sisters"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short introduction of your family for a new Quechua-speaking friend: where you live, whether you are married, and which brothers or sisters you have or do not have.",
   "sub": "Uses -yuq with kay at least three times, one negative sentence with mana … -chu, and one sentence about another person.",
   "use": [
    "warmiyuq",
    "paniykunayuq",
    "aylluyuq"
   ],
   "model": [
    "Llaqtachapi yachani. Arí, warmiyuq kani. Paniykunayuq kani. Paykuna aylluyuqmi kanku. Anaqa mana ñañayuq kanchu.",
    "The model moves from me to my sisters to another person, and uses -yuq in a statement, a plural and a negative."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Atini: saying what you can do",
  "goal": "You can say what you are able to do, say what you cannot do, and ask permission to come in or leave.",
  "can": [
   "I can say Atini qillqasqata tikrayta (I can translate a text)",
   "I can say what I cannot do: Mana uyarikuyta atinichu",
   "I can ask permission with -yman + -chu: Yaykuymanchu? Lluqsiymanchu?"
  ],
  "words": [
   [
    "atiy",
    "to be able, can",
    "v"
   ],
   [
    "atini",
    "I can",
    "v"
   ],
   [
    "qillqay",
    "to write",
    "v"
   ],
   [
    "tikray",
    "to translate, to turn",
    "v"
   ],
   [
    "maskhay",
    "to look for, to gather",
    "v"
   ],
   [
    "qillqasqa",
    "written text, document",
    "n"
   ],
   [
    "willakuy",
    "information, story",
    "n"
   ],
   [
    "uyariy",
    "to hear",
    "v"
   ],
   [
    "lluqsiy",
    "to leave, to go out",
    "v"
   ],
   [
    "yaykuy",
    "to come in, to enter",
    "v"
   ],
   [
    "yachakuy",
    "to learn",
    "v"
   ],
   [
    "kuti",
    "time, occasion (as in twice)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ability and permission with atiy and -yman",
   "summary": "Put the activity in -y + -ta before atiy to say what you can do: Atini qillqasqata tikrayta means I can translate a text.",
   "body": [
    "**Atiy** means 'to be able'. The activity is a verb in its dictionary form in **-y**, marked as the object with **-ta**: **Atini qillqasqata tikrayta** (I can translate a text), where tikray (translate) becomes **tikrayta**. The verb atiy can also come first or last; in the corpus it opens the sentence: **Atini maskhayta willakuyta** (I can gather information).",
    "The thing you act on keeps its own **-ta** as well, so a sentence can have two -ta words: **qillqasqata** (the text) and **tikrayta** (to translate). Compare **Atini huk correo electronicota qillqayta** (I can write an email).",
    "To say you cannot, use **mana … -chu** with -chu on atiy: **Mana uyarikuyta atinichu!** (I can't hear myself!). Here the activity comes before the verb.",
    "To ask permission, add **-man** (would, could) after the -y form and then the question marker **-chu**: **Lluqsiymanchu?** (Can I leave?) and **Yaykuymanchu?** (Can I come in?). Literally they mean 'Could I leave?' and 'Could I come in?'."
   ],
   "ex": [
    [
     "Atini qillqasqata tikrayta.",
     "I can translate a text."
    ],
    [
     "Atini huk correo electronicota qillqayta.",
     "I can write an email."
    ],
    [
     "Atini maskhayta willakuyta.",
     "I can gather information."
    ],
    [
     "Mana uyarikuyta atinichu!",
     "I can't hear myself!"
    ],
    [
     "Lluqsiymanchu?",
     "Can I leave?"
    ],
    [
     "Yaykuymanchu?",
     "Can I come in?"
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): I can translate a text.",
     [
      "Atini qillqasqata tikrayta."
     ]
    ],
    [
     "Say in Quechua (Southern): I can write an email.",
     [
      "Atini huk correo electronicota qillqayta."
     ]
    ],
    [
     "Say in Quechua (Southern): I can gather information.",
     [
      "Atini maskhayta willakuyta."
     ]
    ],
    [
     "Say in Quechua (Southern): I can't hear myself!",
     [
      "Mana uyarikuyta atinichu!"
     ]
    ],
    [
     "Ask in Quechua (Southern): Can I come in?",
     [
      "Yaykuymanchu?"
     ]
    ],
    [
     "Ask in Quechua (Southern): Can I leave?",
     [
      "Lluqsiymanchu?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Yaykuymanchu?",
   "lines": [
    [
     "A",
     "Yaykuymanchu?",
     "Can I come in?"
    ],
    [
     "B",
     "Hamuy laruypi tiyay!",
     "Come, sit next to me."
    ],
    [
     "A",
     "Imataq ruwashanki?",
     "What are you doing?"
    ],
    [
     "B",
     "Ñuqa computadorapi llamk'ashani.",
     "I'm using the computer."
    ],
    [
     "B",
     "Atini qillqasqata tikrayta.",
     "I can translate a text."
    ],
    [
     "A",
     "Ñuqapis atini huk correo electronicota qillqayta.",
     "I can also write an email."
    ],
    [
     "A",
     "Lluqsiymanchu?",
     "Can I leave?"
    ],
    [
     "B",
     "Paqarinkama.",
     "See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What can B do?",
     "a": [
      "Translate a text",
      "B can translate a text"
     ]
    },
    {
     "q": "What can A also do?",
     "a": [
      "Write an email",
      "A can write an email"
     ]
    },
    {
     "q": "What does A ask at the end?",
     "a": [
      "Whether A can leave",
      "Can I leave"
     ]
    }
   ]
  },
  "text": {
   "title": "Runasimita yachakuni",
   "kind": "Story",
   "paras": [
    [
     "Llaqtachapi yachani. Sapa killam ñuqa runasimita yachakuni.",
     "I live in a small town. I learn Quechua each month."
    ],
    [
     "Kunan atini qillqasqata tikrayta. Atini huk correo electronicota qillqayta.",
     "Now I can translate a text. I can write an email."
    ],
    [
     "Iskay kutillan Machupikchutaqa rirqani. Rimaspay runasimita kusikuni.",
     "I went to Machu Picchu only twice. I am glad when I speak Quechua."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live?",
     "a": [
      "In a small town",
      "A small town"
     ]
    },
    {
     "q": "What can the writer do now?",
     "a": [
      "Translate a text and write an email",
      "Translate a text"
     ]
    },
    {
     "q": "How many times has the writer been to Machu Picchu?",
     "a": [
      "Twice",
      "Only twice",
      "Two times"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note for a Quechua class about what you can do in Quechua now and what you are still learning. Say how often you study.",
   "sub": "At least three sentences with atini + -y + -ta, one sentence about how often you learn, and one feeling.",
   "use": [
    "atini",
    "qillqasqa",
    "willakuy"
   ],
   "model": [
    "Sapa killam ñuqa runasimita yachakuni. Atini qillqasqata tikrayta. Atini maskhayta willakuyta. Atini huk correo electronicota qillqayta. Rimaspay runasimita kusikuni.",
    "The model lists three abilities with the same atini pattern and frames them with a habit and a feeling."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Rimaspay, rimaptiyku: when-clauses and what comes next",
  "goal": "You can join two events with -spa (same subject) or -pti / -qti (different subject) and ask what happens next with chaymantaraq.",
  "can": [
   "I can use -spa when both clauses share a subject: Rimaspay runasimita kusikuni",
   "I can use -pti / -qti when the subjects differ: Rimaptiyku runasimita, Cuscopi runakuna kusikunku",
   "I can sequence events with chaymanta and ask ¿Chaymantaraq imata ruwamunki?"
  ],
  "words": [
   [
    "chaymanta",
    "then, after that",
    "adv"
   ],
   [
    "chaymantaraq",
    "and then (asking what comes next)",
    "adv"
   ],
   [
    "kusikuy",
    "to be glad",
    "v"
   ],
   [
    "wañuy",
    "to die; death",
    "v"
   ],
   [
    "waqay",
    "to weep, to cry",
    "v"
   ],
   [
    "chayamuy",
    "to arrive",
    "v"
   ],
   [
    "samay",
    "to rest",
    "v"
   ],
   [
    "rimaspay",
    "when I speak (same subject)",
    "phrase"
   ],
   [
    "rimaptiyku",
    "when we speak (different subject)",
    "phrase"
   ],
   [
    "wañuptiy",
    "when I die (different subject)",
    "phrase"
   ],
   [
    "kaypi",
    "here",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Linking events: -spa, -pti and chaymanta",
   "summary": "Quechua marks whether two linked clauses share a subject: Rimaspay runasimita kusikuni means I am glad when I speak Quechua.",
   "body": [
    "When the subject of the 'when' clause is the same as the subject of the main verb, the verb takes **-spa**, here with the possessive -y for 'I': **Rimaspay runasimita kusikuni** (I am glad when I speak Quechua). I speak and I am glad: one subject.",
    "When the subjects are different, the verb takes **-pti**, followed by a possessive ending for its own subject: **Rimaptiyku runasimita, Cuscopi runakuna kusikunku** (People in Cusco are glad when we speak Quechua). Rimaptiyku has -yku (we), while kusikunku is about the people. Another example: **Wañuptiy, pitaq waqanqa?** (Who will weep when I die?), where -y marks 'I' and waqanqa is about someone else.",
    "Some varieties write this different-subject ending **-qti**: **Llamkaq chayarqamuqtin, apartamento wasi patarparqan** (When the official arrived, the apartment exploded). Chayarqamuqtin has -rqa- (past) and -n (he) before it ends; the apartment is a different subject.",
    "To put events in order, start the next sentence with **chaymanta** (then, after that): **Chaymanta Lakkha Sing qallarin takiyta bhajans nisqata** (Then Lakkha Singh took the lead in singing the bhajans). With **-raq** it asks what comes next: **¿Chaymantaraq imata ruwamunki?** (And what will you do next?)."
   ],
   "ex": [
    [
     "Rimaspay runasimita kusikuni.",
     "I am glad when I speak Quechua."
    ],
    [
     "Rimaptiyku runasimita, Cuscopi runakuna kusikunku.",
     "People in Cusco are glad when we speak Quechua."
    ],
    [
     "Wañuptiy, pitaq waqanqa?",
     "Who will weep when I die?"
    ],
    [
     "Llamkaq chayarqamuqtin, apartamento wasi patarparqan.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Chaymanta Lakkha Sing qallarin takiyta bhajans nisqata.",
     "Then, Lakkha Singh took the lead in singing the bhajans."
    ],
    [
     "¿Chaymantaraq imata ruwamunki?",
     "And what will you do next?"
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): I am glad when I speak Quechua.",
     [
      "Rimaspay runasimita kusikuni."
     ]
    ],
    [
     "Say in Quechua (Southern): People in Cusco are glad when we speak Quechua.",
     [
      "Rimaptiyku runasimita, Cuscopi runakuna kusikunku."
     ]
    ],
    [
     "Ask in Quechua (Southern): Who will weep when I die?",
     [
      "Wañuptiy, pitaq waqanqa?"
     ]
    ],
    [
     "Ask in Quechua (Southern): What will you do tomorrow?",
     [
      "¿Imataq ruwamunki paqarin?",
      "Imataq ruwamunki paqarin?"
     ]
    ],
    [
     "Ask in Quechua (Southern): And what will you do next?",
     [
      "¿Chaymantaraq imata ruwamunki?",
      "Chaymantaraq imata ruwamunki?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "¿Imataq ruwamunki paqarin?",
   "lines": [
    [
     "A",
     "¿Imataq ruwamunki paqarin?",
     "What will you do tomorrow?"
    ],
    [
     "B",
     "Ñuqa mikhusaq.",
     "I will eat."
    ],
    [
     "A",
     "¿Chaymantaraq imata ruwamunki?",
     "And what will you do next?"
    ],
    [
     "B",
     "Samayta munasani.",
     "I want to take a rest."
    ],
    [
     "A",
     "Rimaspay runasimita kusikuni.",
     "I am glad when I speak Quechua."
    ],
    [
     "B",
     "Rimaptiyku runasimita, Cuscopi runakuna kusikunku.",
     "People in Cusco are glad when we speak Quechua."
    ],
    [
     "A",
     "Kusikuni kaypi kasanki.",
     "I'm glad you are here."
    ],
    [
     "B",
     "Paqarinkama.",
     "See you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What will B do tomorrow first?",
     "a": [
      "Eat",
      "B will eat"
     ]
    },
    {
     "q": "What does B want to do next?",
     "a": [
      "Rest",
      "Take a rest"
     ]
    },
    {
     "q": "Who is glad when they speak Quechua?",
     "a": [
      "People in Cusco",
      "The people in Cusco"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yanapakuq runakuna: the person who…",
  "goal": "You can describe people and things by what they do or what someone did to them, using -q and -sqa before a noun.",
  "can": [
   "I can form 'the one who does' with -q: yanapakuq runakuna, camion apaq",
   "I can place a -q clause before its noun: kuyuq rikch'a",
   "I can say 'the things you see' with -sqa + possessive: qawasqaykikuna"
  ],
  "words": [
   [
    "yanapakuq",
    "helper, one who helps",
    "n"
   ],
   [
    "llamkaq",
    "worker, one who works",
    "n"
   ],
   [
    "apaq",
    "driver, one who carries",
    "n"
   ],
   [
    "pukllaq",
    "player",
    "n"
   ],
   [
    "ruraq",
    "one who does or makes",
    "n"
   ],
   [
    "kuyuq",
    "moving",
    "adj"
   ],
   [
    "puriq",
    "traveller, one who travels",
    "n"
   ],
   [
    "qawasqa",
    "seen",
    "adj"
   ],
   [
    "yanapay",
    "to help",
    "v"
   ],
   [
    "rikch'a",
    "picture, image",
    "n"
   ],
   [
    "runakuna",
    "people",
    "n"
   ]
  ],
  "grammar": {
   "title": "Relative clauses with -q and -sqa",
   "summary": "A verb with -q placed before a noun describes it: yanapakuq runakuna means people who help.",
   "body": [
    "Adding **-q** to a verb stem makes 'one who does it'. On its own it is a noun: **Camion apaq** (the truck driver, literally 'truck carrier'). Placed before a noun it works like an English 'who' clause: **Kusikuni yanapakuq runakuna kaptin yanapanawankupaq** (I am happy that there are people willing to support me), where **yanapakuq runakuna** is 'people who help'.",
    "The -q clause can contain its own object and details, all before the noun it describes: **Pisi takayta ruraq pukllaqmi … paymi llallin** (The player who takes the fewest strokes … wins). Pisi takayta (few strokes) is the object of ruraq, and the whole phrase describes pukllaq (player). A short example: **kuyuq rikch'a** (moving picture, video) in **Antañiqiqniypiqa kuyuq rikch'a pukllakuna pukllani** (I play video games on my computer).",
    "To describe a thing by what someone does to it, use **-sqa** plus a possessive ending for the doer: **qawasqaykikuna** 'the things you see' in **Kayrayku, llapan televisionpi qawasqaykikuna tawa rikrankunapi kuchusqa kachkan** (For that reason, everything you see on the TV had the borders cut). Likewise **qawasqanchik** 'what we see' in the photosphere sentence below.",
    "Remember the order: the describing clause always comes first and the noun last, as in **puriq runakuna** (people who travel) in the sentence about Walt Disney World."
   ],
   "ex": [
    [
     "Kusikuni yanapakuq runakuna kaptin yanapanawankupaq.",
     "I am happy that there are people willing to support me."
    ],
    [
     "Camion apaq, 64, mana kirikusqachu qaqapayninpi.",
     "The truck driver, who is aged 64, was not injured in the crash."
    ],
    [
     "Antañiqiqniypiqa kuyuq rikch'a pukllakuna pukllani.",
     "I play video games on my computer."
    ],
    [
     "Kayrayku, llapan televisionpi qawasqaykikuna tawa rikrankunapi kuchusqa kachkan.",
     "For that reason, everything you see on the TV had the borders cut, top, bottom and sides."
    ],
    [
     "Fotosferan sutin Intiq hawan qawasqanchik, “nina sinku” nispan sutiyakun.",
     "The outer part we see when we look at the Sun is called the photosphere, which means ball of light."
    ],
    [
     "Walt Disney chiqaman chusayqa Estados Unidos puriq runakunapaq.",
     "Traveling to Walt Disney World represents a major pilgrimage for many American families."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): I play video games on my computer.",
     [
      "Antañiqiqniypiqa kuyuq rikch'a pukllakuna pukllani."
     ]
    ],
    [
     "Say in Quechua (Southern): I am happy that there are people willing to support me.",
     [
      "Kusikuni yanapakuq runakuna kaptin yanapanawankupaq."
     ]
    ],
    [
     "Give the Quechua (Southern) phrase for 'people who help'.",
     [
      "yanapakuq runakuna"
     ]
    ],
    [
     "Give the Quechua (Southern) phrase for 'the truck driver'.",
     [
      "Camion apaq"
     ]
    ],
    [
     "Give the Quechua (Southern) phrase for 'a person who works in a garage'.",
     [
      "garajipi llamkaq runa"
     ]
    ],
    [
     "Give the Quechua (Southern) phrase for 'people who travel'.",
     [
      "puriq runakuna"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pitaq pay?",
   "lines": [
    [
     "A",
     "Imataq ruwashanki?",
     "What are you doing?"
    ],
    [
     "B",
     "Antañiqiqniypiqa kuyuq rikch'a pukllakuna pukllani.",
     "I play video games on my computer."
    ],
    [
     "A",
     "Pitaq pay?",
     "Who is she?"
    ],
    [
     "B",
     "Payqa garajipi llamkaq runa.",
     "She is a person who works in a garage."
    ],
    [
     "B",
     "Kusikuni yanapakuq runakuna kaptin yanapanawankupaq.",
     "I am happy that there are people willing to support me."
    ],
    [
     "A",
     "¡Kusam!",
     "How nice!"
    ],
    [
     "B",
     "Haku mikhusun.",
     "Let's go eat."
    ]
   ],
   "qs": [
    {
     "q": "What is B doing?",
     "a": [
      "Playing video games on the computer",
      "Playing video games"
     ]
    },
    {
     "q": "Where does the woman work?",
     "a": [
      "In a garage",
      "A garage"
     ]
    },
    {
     "q": "Why is B happy?",
     "a": [
      "There are people willing to help",
      "Because people help B"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Sapa killa, pasaqlla: habits and change",
  "goal": "You can say how often you do something, count occasions, and contrast how things were with how they are now.",
  "can": [
   "I can say every month with sapa killa and month after month with killan killan",
   "I can say often with pasaqlla and count occasions with kuti",
   "I can contrast the past (karqa) with now (kunanqa)"
  ],
  "words": [
   [
    "pasaqlla",
    "often, constantly",
    "adv"
   ],
   [
    "pantay",
    "to confuse, to make a mistake",
    "v"
   ],
   [
    "qillqana",
    "pencil, writing tool",
    "n"
   ],
   [
    "musuq",
    "new",
    "adj"
   ],
   [
    "killan killan",
    "month after month",
    "phrase"
   ],
   [
    "sapa killa",
    "every month",
    "phrase"
   ],
   [
    "Kastilla simi",
    "the Spanish language",
    "phrase"
   ],
   [
    "rikurimuy",
    "to appear, to come out",
    "v"
   ],
   [
    "lapiz",
    "pencil",
    "n"
   ],
   [
    "achka",
    "many, a lot",
    "adj"
   ],
   [
    "kunanqa",
    "now, nowadays (in contrast)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Frequency, occasions and change over time",
   "summary": "Sapa before a time word means every: Sapa killam ñuqa runasimita yachakuni means I learn Quechua each month.",
   "body": [
    "**Sapa** (each) before a time word says how often: **Sapa killam ñuqa runasimita yachakuni** (I learn Quechua each month). Doubling the time word with **-n** gives a steady repetition: **Killan killan ñuqa runasimita yachakuni** (I learn Quechua month after month).",
    "**Pasaqlla** means 'often': **Kastilla simip hanllallinta pasaqlla pantani** (I often confuse Spanish vowels). It sits before the verb it describes.",
    "To count occasions use a number with **kuti** (time): **Iskay kutillan Machupikchutaqa rirqani** (I went to Machu Picchu only twice). The ending **-lla** adds 'only', and **-n** is the evidential you know from -mi.",
    "To show change, set a past sentence with **karqa** (was) against a present one opened by **kunanqa** (now, as for now): **Chaynapim, qillqana karqa allin masi achka runapaq rikurimusqan pachapi** (Thus, the pencil was a good friend to many people when it came out) against **Kunanqa runakuna qillqanku computadora nisqa paltanpi** (People now write on computer screens). The topic marker **-qa** on kunan underlines the contrast."
   ],
   "ex": [
    [
     "Sapa killam ñuqa runasimita yachakuni.",
     "I learn Quechua each month."
    ],
    [
     "Killan killan ñuqa runasimita yachakuni.",
     "I learn Quechua month after month."
    ],
    [
     "Kastilla simip hanllallinta pasaqlla pantani.",
     "I often confuse Spanish vowels."
    ],
    [
     "Iskay kutillan Machupikchutaqa rirqani.",
     "I went to Machu Picchu only twice."
    ],
    [
     "Chaynapim, qillqana karqa allin masi achka runapaq rikurimusqan pachapi.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Kunanqa runakuna qillqanku computadora nisqa paltanpi sacapuntas nisqaman mana anchuykuspa.",
     "People now write messages on computer screens, never having to come close to a sharpener."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): I learn Quechua each month.",
     [
      "Sapa killam ñuqa runasimita yachakuni."
     ]
    ],
    [
     "Say in Quechua (Southern): I learn Quechua month after month.",
     [
      "Killan killan ñuqa runasimita yachakuni."
     ]
    ],
    [
     "Say in Quechua (Southern): I often confuse Spanish vowels.",
     [
      "Kastilla simip hanllallinta pasaqlla pantani."
     ]
    ],
    [
     "Say in Quechua (Southern): I went to Machu Picchu only twice.",
     [
      "Iskay kutillan Machupikchutaqa rirqani."
     ]
    ],
    [
     "Say in Quechua (Southern): Thus, the pencil was a good friend to many people when it came out.",
     [
      "Chaynapim, qillqana karqa allin masi achka runapaq rikurimusqan pachapi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sapa killam",
   "lines": [
    [
     "A",
     "Imataq ruwashanki?",
     "What are you doing?"
    ],
    [
     "B",
     "Sapa killam ñuqa runasimita yachakuni.",
     "I learn Quechua each month."
    ],
    [
     "A",
     "Kastilla simip hanllallinta pasaqlla pantani.",
     "I often confuse Spanish vowels."
    ],
    [
     "B",
     "Killan killan ñuqa runasimita yachakuni.",
     "I learn Quechua month after month."
    ],
    [
     "B",
     "Iskay kutillan Machupikchutaqa rirqani.",
     "I went to Machu Picchu only twice."
    ],
    [
     "A",
     "¡Kusam!",
     "How nice!"
    ]
   ],
   "qs": [
    {
     "q": "How often does B learn Quechua?",
     "a": [
      "Each month",
      "Every month",
      "Month after month"
     ]
    },
    {
     "q": "What does A often confuse?",
     "a": [
      "Spanish vowels",
      "The vowels of Spanish"
     ]
    },
    {
     "q": "How many times has B been to Machu Picchu?",
     "a": [
      "Twice",
      "Only twice"
     ]
    }
   ]
  },
  "text": {
   "title": "Qillqana",
   "kind": "Article",
   "paras": [
    [
     "Chaynapim, qillqana karqa allin masi achka runapaq rikurimusqan pachapi.",
     "Thus, the pencil was a good friend to many people when it came out."
    ],
    [
     "Llakisqalla, musuq ñankuna hinami qillqaykuna rikurimuchkanku, lapiz nisqa huk pisi runakunallamanña rurasqa.",
     "Sadly, as newer methods of writing have emerged, the pencil has been relegated to lesser status and uses."
    ],
    [
     "Kunanqa runakuna qillqanku computadora nisqa paltanpi sacapuntas nisqaman mana anchuykuspa.",
     "People now write messages on computer screens, never having to come close to a sharpener."
    ]
   ],
   "qs": [
    {
     "q": "What was the pencil to many people when it came out?",
     "a": [
      "A good friend",
      "A good friend to many people"
     ]
    },
    {
     "q": "What has happened to the pencil as new ways of writing appeared?",
     "a": [
      "It is used less",
      "It has lost status"
     ]
    },
    {
     "q": "Where do people write messages now?",
     "a": [
      "On computer screens",
      "On computers"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about your language-learning habits: how often you study, what you often get wrong, how many times you have visited a place where the language is spoken, and how you feel when you speak it.",
   "sub": "Uses sapa killa or killan killan, pasaqlla, a number with kuti, and one sentence about how you feel.",
   "use": [
    "sapa killa",
    "killan killan",
    "pasaqlla"
   ],
   "model": [
    "Sapa killam ñuqa runasimita yachakuni. Killan killan ñuqa runasimita yachakuni. Kastilla simip hanllallinta pasaqlla pantani. Iskay kutillan Machupikchutaqa rirqani. Rimaspay runasimita kusikuni.",
    "The model covers frequency, a common error, a count of visits and a feeling, each in its own sentence."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yanapaway! Requests and object markers",
  "goal": "You can make polite requests involving 'me', and say who does something to me or to you with -wa-, -yki and -sunki.",
  "can": [
   "I can make requests with -wa- (me): Yanapaway! Uyapaway.",
   "I can say what someone does to me: Lliwmi qawawarqaku",
   "I can distinguish qupuyki (I give you) from qupuwanki (you give me) and ask Pitaq munakusunki?"
  ],
  "words": [
   [
    "yanapaway",
    "help me",
    "phrase"
   ],
   [
    "uyapaway",
    "listen to me, please",
    "phrase"
   ],
   [
    "qoyamuway",
    "give me",
    "phrase"
   ],
   [
    "kutin",
    "again",
    "adv"
   ],
   [
    "quy",
    "to give",
    "v"
   ],
   [
    "munawanki",
    "you love me",
    "phrase"
   ],
   [
    "qupuyki",
    "I give you",
    "phrase"
   ],
   [
    "qupuwanki",
    "you give me",
    "phrase"
   ],
   [
    "munakusunki",
    "(he or she) loves you",
    "phrase"
   ],
   [
    "qawawarqaku",
    "they looked at me",
    "phrase"
   ],
   [
    "waka",
    "cow, beef",
    "n"
   ],
   [
    "pisillata",
    "just a little",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Object markers: -wa- (me), -yki and -sunki (you)",
   "summary": "Put -wa- in a command to make 'me' the object: Yanapaway! means Please help me.",
   "body": [
    "In a command, **-wa-** before the final **-y** makes 'me' the object: **Yanapaway!** (Please help me), **Uyapaway** (Listen to me, please) and **Pisillata qoyamuway allichu** (Please, just give me a little bit). Without -wa-, the command has no 'me': compare **Kutin rimapay** (Please, speak again).",
    "The same **-wa-** appears in ordinary sentences and questions, before the person ending: **Kuyawankichu?** (Do you love me?) and the answer **Arí, munawanki** (Yes, you love me). It also combines with the past **-rqa-**: **Lliwmi qawawarqaku** (Everybody looked at me).",
    "For 'I … you' the verb ends in **-yki**, and for 'you … me' it has **-wanki**; compare **Wasitaqa qupuyki** (It's a house that I give to you) with **Wasitaqa qupuwanki** (It's a house that you give to me).",
    "When someone else acts on 'you', the ending is **-sunki**: **Pitaq munakusunki?** (Who loves you?). Many polite requests in the corpus also carry **-pa-** (Uyapaway, rimapay), which the English translations render with 'please'."
   ],
   "ex": [
    [
     "Yanapaway!",
     "Please help me."
    ],
    [
     "Uyapaway.",
     "Listen to me, please."
    ],
    [
     "Pisillata qoyamuway allichu.",
     "Please, just give me a little bit."
    ],
    [
     "Kuyawankichu?",
     "Do you love me?"
    ],
    [
     "Lliwmi qawawarqaku.",
     "Everybody looked at me."
    ],
    [
     "Wasitaqa qupuyki.",
     "It's a house that I give to you."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): Please help me!",
     [
      "Yanapaway!"
     ]
    ],
    [
     "Say in Quechua (Southern): Listen to me, please.",
     [
      "Uyapaway."
     ]
    ],
    [
     "Say in Quechua (Southern): Please, speak again.",
     [
      "Kutin rimapay."
     ]
    ],
    [
     "Ask in Quechua (Southern): Do you love me?",
     [
      "Kuyawankichu?"
     ]
    ],
    [
     "Ask in Quechua (Southern): Who loves you?",
     [
      "Pitaq munakusunki?"
     ]
    ],
    [
     "Say in Quechua (Southern): Everybody looked at me.",
     [
      "Lliwmi qawawarqaku."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Qhatupi: yanapaway!",
   "lines": [
    [
     "A",
     "Yanapaway!",
     "Please help me."
    ],
    [
     "B",
     "Imatataq munanki?",
     "What do you want?"
    ],
    [
     "A",
     "Hayk'ataq chay waka chakan aychari?",
     "How much does that leg of beef cost?"
    ],
    [
     "B",
     "Iskay pesoslla valen.",
     "It only costs two pesos."
    ],
    [
     "A",
     "Kutin rimapay.",
     "Please, speak again."
    ],
    [
     "B",
     "Iskay pesoslla valen.",
     "It only costs two pesos."
    ],
    [
     "A",
     "Pisillata qoyamuway allichu.",
     "Please, just give me a little bit."
    ],
    [
     "B",
     "Sulpayki.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the price of?",
     "a": [
      "A leg of beef",
      "That leg of beef"
     ]
    },
    {
     "q": "How much does it cost?",
     "a": [
      "Two pesos",
      "Only two pesos"
     ]
    },
    {
     "q": "How much does A want?",
     "a": [
      "Just a little",
      "A little bit"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Rurakun: passive and impersonal statements",
  "goal": "You can say what is done or made without naming who does it, using -ku- forms, -sqa + kay and subjectless 'they'.",
  "can": [
   "I can use -ku- for 'is done': rurakun, ruwakun, riqsikun",
   "I can use -chi-ku- for 'is produced / is shown': qispichikun, qawarichikun",
   "I can describe a resulting state with -sqa + kay: riqsisqa kasqa, kirisqa karqan"
  ],
  "words": [
   [
    "rurakun",
    "is made, is done",
    "v"
   ],
   [
    "ruwakun",
    "is done, is used",
    "v"
   ],
   [
    "riqsikun",
    "is known",
    "v"
   ],
   [
    "qispichikun",
    "is produced, is recorded",
    "v"
   ],
   [
    "qawarichikun",
    "is shown",
    "v"
   ],
   [
    "riqsisqa",
    "known, identified",
    "adj"
   ],
   [
    "kirisqa",
    "injured, wounded",
    "adj"
   ],
   [
    "churasqaku",
    "they placed (it has been placed)",
    "v"
   ],
   [
    "computadora",
    "computer",
    "n"
   ],
   [
    "takikuna",
    "songs, music",
    "n"
   ],
   [
    "imaymana",
    "all kinds of things",
    "n"
   ],
   [
    "kunan punchaw",
    "today, nowadays",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Passive and impersonal with -ku-, -sqa and 'they'",
   "summary": "A verb in -ku-n with no doer says what is done: Hangiwanqa ruwakun … tuta mikuypi means the hangi is used for dinner.",
   "body": [
    "Adding **-ku-** to a verb and using the third-person ending **-n** without naming a doer gives an impersonal or passive meaning: **Kunan punchawmi computadoras nisqakunawanqa rurakun rikchaykuna** (Computers today are used to make pictures), where **rurakun** is 'is made'. Likewise **Hangiwanqa ruwakun waykunapaq** (The hangi is used to cook).",
    "Causative **-chi-** plus **-ku-** gives 'is produced' or 'is shown': **Takikunaqa qispichikun computadorakuna sofisticada nisqawan** (Music is recorded using sophisticated computers) and **pasaqlla qawarichikun television pelicula nisqakunapipas** (is increasingly shown in television and films).",
    "To describe a state that results from an action, use the participle **-sqa** with **kay** (to be): **Wanpuq runaqa umalliqhina Dilokrit Pattavee Escuadronmanta riqsisqa kasqa** (The pilot was identified as Squadron Leader Dilokrit Pattavee) and **Ichaqa, apaq umanpi kirisqa karqan** (However, the driver was seriously injured in the head).",
    "A third-person plural verb with no stated subject works like English 'they' or a passive: **Iskay ñawchi kanchanakunata churasqaku tutanpi hanaq pachaman kanchananpaq** (Two beams of light have been rigged up to point skywards overnight), literally 'they placed two beams of light'."
   ],
   "ex": [
    [
     "Kunan punchawmi computadoras nisqakunawanqa rurakun rikchaykuna, videokunawanta imaymanata ruranapaq.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "Hangiwanqa ruwakun waykunapaq ñawpa pachapi hina kankanapaqmi tuta mikuypi.",
     "The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "Takikunaqa qispichikun computadorakuna sofisticada nisqawan, takiyninta tupachispa apanapaq.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "Wanpuq runaqa umalliqhina Dilokrit Pattavee Escuadronmanta riqsisqa kasqa.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Ichaqa, apaq umanpi kirisqa karqan.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Iskay ñawchi kanchanakunata churasqaku tutanpi hanaq pachaman kanchananpaq.",
     "Two beams of light have been rigged up to point skywards overnight."
    ]
   ],
   "drills": [
    [
     "Give the Quechua (Southern) impersonal form of ruray meaning 'it is made'.",
     [
      "rurakun"
     ]
    ],
    [
     "Give the Quechua (Southern) impersonal form of riqsiy meaning 'it is known'.",
     [
      "riqsikun"
     ]
    ],
    [
     "Give the Quechua (Southern) form meaning 'it is produced / recorded' (from qispichiy).",
     [
      "qispichikun"
     ]
    ],
    [
     "Give the Quechua (Southern) form meaning 'it is shown' (from qawarichiy).",
     [
      "qawarichikun"
     ]
    ],
    [
     "Say in Quechua (Southern): However, the driver sustained serious injuries to the head.",
     [
      "Ichaqa, apaq umanpi kirisqa karqan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Computadorapi",
   "lines": [
    [
     "A",
     "Imataq ruwashanki?",
     "What are you doing?"
    ],
    [
     "B",
     "Ñuqa computadorapi llamk'ashani.",
     "I'm using the computer."
    ],
    [
     "B",
     "Takikunaqa qispichikun computadorakuna sofisticada nisqawan, takiyninta tupachispa apanapaq.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ],
    [
     "A",
     "Haku mikhusun.",
     "Let's go eat."
    ],
    [
     "B",
     "Imataq hakay?",
     "What is that over there?"
    ],
    [
     "A",
     "Hangiwanqa ruwakun waykunapaq ñawpa pachapi hina kankanapaqmi tuta mikuypi.",
     "The hangi is often used to cook a traditional roast style dinner."
    ]
   ],
   "qs": [
    {
     "q": "What is B using?",
     "a": [
      "The computer",
      "A computer"
     ]
    },
    {
     "q": "What does B say music is recorded with?",
     "a": [
      "Sophisticated computers",
      "Computers"
     ]
    },
    {
     "q": "What is the hangi used for?",
     "a": [
      "Cooking a traditional roast dinner",
      "To cook dinner"
     ]
    }
   ]
  },
  "text": {
   "title": "Computadorakuna",
   "kind": "Article",
   "paras": [
    [
     "Kunan punchawmi computadoras nisqakunawanqa rurakun rikchaykuna, videokunawanta imaymanata ruranapaq.",
     "Computers today are used to manipulate pictures and videos."
    ],
    [
     "Qispichikunmanmi computadora nisqakunapi ima wakinpas kuyuchiy aswan chiqaqpi hina, chanta kay ruwaymi pasaqlla qawarichikun television pelicula nisqakunapipas.",
     "Sophisticated animations can be constructed on computers, and this kind of animation is increasingly being used in television and films."
    ],
    [
     "Takikunaqa qispichikun computadorakuna sofisticada nisqawan, takiyninta tupachispa apanapaq.",
     "Music is often recorded using sophisticated computers to process and mix sounds together."
    ]
   ],
   "qs": [
    {
     "q": "What are computers used for today, according to the first paragraph?",
     "a": [
      "Pictures and videos",
      "Making pictures and videos"
     ]
    },
    {
     "q": "Where is computer animation increasingly shown?",
     "a": [
      "In television and films",
      "On television and in films"
     ]
    },
    {
     "q": "How is music often recorded?",
     "a": [
      "Using sophisticated computers",
      "With computers"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kasqan rayku: cause and effect",
  "goal": "You can give causes with rayku after a noun or a whole clause, and link a cause in one sentence to its effect in the next.",
  "can": [
   "I can give a cause with noun + rayku: tensión superficial rayku",
   "I can give a clause as cause with -sqan rayku: achka miyu yakupi kasqan rayku",
   "I can link sentences with kayrayku and chayraykus"
  ],
  "words": [
   [
    "rayku",
    "because of",
    "particle"
   ],
   [
    "kasqan rayku",
    "because it is (there)",
    "phrase"
   ],
   [
    "kayrayku",
    "for this reason",
    "conj"
   ],
   [
    "challwa",
    "fish",
    "n"
   ],
   [
    "challwakuna",
    "fish (plural)",
    "n"
   ],
   [
    "miyu",
    "poison, toxin",
    "n"
   ],
   [
    "yaku",
    "water",
    "n"
   ],
   [
    "qucha",
    "lake",
    "n"
   ],
   [
    "millay",
    "bad, unpleasant",
    "adj"
   ],
   [
    "chiqappuni",
    "certainly, truly",
    "adv"
   ],
   [
    "chanin",
    "fair, right",
    "adj"
   ],
   [
    "imaraykutaq",
    "why? (asking for the cause)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Cause and effect with rayku",
   "summary": "Rayku after a noun or a -sqan clause gives the cause: tensión superficial rayku means because of surface tension.",
   "body": [
    "**Rayku** follows the noun that is the cause: **Awqas yakupa hawallanpi tensión superficial rayku** (The steel needle floats on top of the water because of surface tension). The effect comes first and the cause, with rayku, closes the sentence.",
    "When the cause is a whole situation, its verb becomes a noun with **-sqa** plus a possessive ending, and rayku follows: **challwakunaqa wañunku pasaqlla achka miyu yakupi kasqan rayku** (Fish often die because of the high concentrations of the toxin in the waters), literally 'because of there being a lot of toxin in the water'. With the hearsay **-s** it reports a cause: **Achka runa kasqan raykus** (because there were so many people, it is said).",
    "For a cause that is still to come, the verb takes **-na-** + possessive + **-paq** before **kasqan rayku**: **Manchakuypaq wayra karu allpaman chayamunanpaq kasqan raykus** (as the storm is still far from landfall). Adding **-lla** narrows it to 'only because': **hatunyarisqanraykulla** (only because of its expansion).",
    "To carry a cause across into the next sentence, start the effect with **kayrayku** (for this reason) or **chayraykus** (so, it is said): **Canaan allpapiqa manan hatun sacha sachakunaqa kasqachu, chayraykus sasa tarina kurkukunaqa karqan** (There were no large forests in the land of Canaan, so wood was hard to find)."
   ],
   "ex": [
    [
     "Awqas yakupa hawallanpi tensión superficial rayku.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "challwakunaqa wañunku pasaqlla achka miyu yakupi kasqan rayku.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Achka runa kasqan raykus mana lliw runakuna yakuyta atisqakuchu velakuyman San Pedro Plazapi.",
     "The number of people present was so large that it was not possible for everybody to gain access to the funeral in St. Peter's Square."
    ],
    [
     "Manchakuypaq wayra karu allpaman chayamunanpaq kasqan raykus, sasa hina rikurin yupay imay mana allin ruwananmanta Estados Unidosta utaq Caribeta.",
     "As the storm is far from landfall, it remains difficult to assess potential impact to the United States or Caribbean."
    ],
    [
     "Imapas kapninqa riqsikun kaypacha hatunyarisqanraykulla.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "Canaan allpapiqa manan hatun sacha sachakunaqa kasqachu, chayraykus sasa tarina kurkukunaqa karqan.",
     "There were no large forests in the land of Canaan, so wood was hard to find."
    ]
   ],
   "drills": [
    [
     "Say in Quechua (Southern): The steel needle floats on top of the water because of surface tension.",
     [
      "Awqas yakupa hawallanpi tensión superficial rayku."
     ]
    ],
    [
     "Say in Quechua (Southern): Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "challwakunaqa wañunku pasaqlla achka miyu yakupi kasqan rayku."
     ]
    ],
    [
     "Give the Quechua (Southern) phrase meaning 'because it is (there)', built from kay + -sqan + rayku.",
     [
      "kasqan rayku"
     ]
    ],
    [
     "Give the Quechua (Southern) word that opens a sentence with 'for this reason'.",
     [
      "Kayrayku"
     ]
    ],
    [
     "Say in Quechua (Southern): That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Chaynaqa manam allinchu; chiqappuni manam chaninchu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Imaraykutaq?",
   "lines": [
    [
     "A",
     "Imataq kay?",
     "What is this?"
    ],
    [
     "B",
     "Awqas yakupa hawallanpi tensión superficial rayku.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "A",
     "Imaraykutaq challwakunaqa wañunku?",
     "Why do the fish die?"
    ],
    [
     "B",
     "challwakunaqa wañunku pasaqlla achka miyu yakupi kasqan rayku.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "A",
     "Chaynaqa manam allinchu; chiqappuni manam chaninchu.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "B",
     "Arí, manam allinchu.",
     "Yes, it is not good."
    ]
   ],
   "qs": [
    {
     "q": "Why does the needle float?",
     "a": [
      "Because of surface tension",
      "Surface tension"
     ]
    },
    {
     "q": "Why do the fish die?",
     "a": [
      "Because there is a lot of toxin in the water",
      "Toxin in the water"
     ]
    },
    {
     "q": "Does B agree that it is not good?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph for a local newsletter about a polluted lake: say what is in the water, what happens to the fish and why, and give your judgment of the situation.",
   "sub": "States a cause with kasqan rayku, describes the situation, and ends with an evaluation.",
   "use": [
    "miyu",
    "kasqan rayku",
    "chiqappuni"
   ],
   "model": [
    "Kay quchapi achka miyu kan. challwakunaqa wañunku pasaqlla achka miyu yakupi kasqan rayku. Kay yakuqa millaymi. Chaynaqa manam allinchu; chiqappuni manam chaninchu.",
    "The model states the situation, gives the cause with kasqan rayku, then judges it, so cause and effect are easy to follow."
   ]
  }
 }
]);
