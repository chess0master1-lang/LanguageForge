import { advBlock } from './_adv.js';

// Persian (Farsi) B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FA_3 = advBlock('fa', 42, [
 {
  "level": "A1",
  "title": "خانواده‌ی من: family, sizes and colours",
  "goal": "Describe your family, your home and your pets with simple adjectives.",
  "can": [
   "Put the adjective after the noun: خواهر کوچک من",
   "Say what someone has: او خانواده‌ی بزرگی دارد",
   "Name colours: قرمز، آبی، سیاه، زرد"
  ],
  "words": [
   [
    "خانواده",
    "family",
    "n",
    "xānevāde"
   ],
   [
    "کوچک",
    "small; younger (of brothers and sisters)",
    "adj",
    "kučak"
   ],
   [
    "سگ",
    "dog",
    "n",
    "sag"
   ],
   [
    "باغ",
    "garden",
    "n",
    "bāq"
   ],
   [
    "زیبا",
    "beautiful",
    "adj",
    "zibā"
   ],
   [
    "قرمز",
    "red",
    "adj",
    "qermez"
   ],
   [
    "آبی",
    "blue",
    "adj",
    "ābi"
   ],
   [
    "سیاه",
    "black",
    "adj",
    "siyāh"
   ],
   [
    "سفید",
    "white",
    "adj",
    "sefid"
   ],
   [
    "زرد",
    "yellow",
    "adj",
    "zard"
   ],
   [
    "نو",
    "new",
    "adj",
    "now"
   ],
   [
    "جدید",
    "new, recent",
    "adj",
    "jadid"
   ],
   [
    "مادربزرگ",
    "grandmother",
    "n",
    "mādarbozorg"
   ],
   [
    "سقف",
    "roof, ceiling",
    "n",
    "saqf"
   ]
  ],
  "grammar": {
   "title": "Describing: the adjective follows the noun",
   "summary": "The adjective comes after the noun: او یک سگ کوچک سیاه دارد means “She has a small black dog.”",
   "body": [
    "In English the adjective comes first (“a black dog”). In Persian the noun comes first: **سگ سیاه** (sag-e siyāh), “black dog”. The two are joined by the ezafe, the short sound **-e**, which is usually not written.",
    "You can add a second adjective with another ezafe: **یک سگ کوچک سیاه** (yek sag-e kučak-e siyāh), “a small black dog”. The owner comes last: **خواهر کوچک من** (xāhar-e kučak-e man), “my younger sister”.",
    "To say “a beautiful garden” you can put **-i** on the adjective: **باغ زیبایی** (bāq-e zibāyi), as in تام باغ زیبایی دارد. You can also use **یک** before the noun: یک سگ جدید, “a new dog”.",
    "To say that something is new or red, put the adjective before **است**: خانه نو است, “The house is new”; سقف خانه قرمز است, “The roof of the house is red”. The adjective never changes for he or she, or for one or many."
   ],
   "ex": [
    [
     "مری خواهر کوچک من است.",
     "meri xāhar-e kučak-e man ast. — Mary is my younger sister."
    ],
    [
     "او یک سگ کوچک سیاه دارد.",
     "u yek sag-e kučak-e siyāh dārad. — She has a small black dog."
    ],
    [
     "تام باغ زیبایی دارد.",
     "tām bāq-e zibāyi dārad. — Tom has a beautiful garden."
    ],
    [
     "او خانواده‌ی بزرگی دارد.",
     "u xānevāde-ye bozorgi dārad. — He has a big family."
    ],
    [
     "سقف خانه قرمز است.",
     "saqf-e xāne qermez ast. — The roof of the house is red."
    ],
    [
     "یک سگ جدید می‌خواهم.",
     "yek sag-e jadid mixāham. — I want a new dog."
    ]
   ],
   "drills": [
    [
     "Say in Persian: The house is new. (use نو)",
     [
      "خانه نو است."
     ]
    ],
    [
     "Say in Persian: Mary is my younger sister.",
     [
      "مری خواهر کوچک من است."
     ]
    ],
    [
     "Say in Persian: I want a new dog. (use جدید)",
     [
      "یک سگ جدید می‌خواهم.",
      "من یک سگ جدید می‌خواهم."
     ]
    ],
    [
     "Say in Persian: The roof of the house is red.",
     [
      "سقف خانه قرمز است."
     ]
    ],
    [
     "Say in Persian: Tom has a beautiful garden. (use -i on the adjective)",
     [
      "تام باغ زیبایی دارد."
     ]
    ],
    [
     "Say in Persian: She has a small black dog. (start with او; put “small” first)",
     [
      "او یک سگ کوچک سیاه دارد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at a family photo",
   "lines": [
    [
     "A",
     "این خانواده‌ی تو است؟",
     "in xānevāde-ye to ast? — Is this your family?"
    ],
    [
     "B",
     "بله. این مادربزرگ من است.",
     "bale. in mādarbozorg-e man ast. — Yes. This is my grandmother."
    ],
    [
     "A",
     "این دختر کی است؟",
     "in doxtar ki ast? — Who is this girl?"
    ],
    [
     "B",
     "مری خواهر کوچک من است.",
     "meri xāhar-e kučak-e man ast. — Mary is my younger sister."
    ],
    [
     "A",
     "او یک سگ دارد؟",
     "u yek sag dārad? — Does she have a dog?"
    ],
    [
     "B",
     "بله، او یک سگ کوچک سیاه دارد.",
     "bale, u yek sag-e kučak-e siyāh dārad. — Yes, she has a small black dog."
    ],
    [
     "A",
     "خانه‌ی شما باغ زیبایی دارد!",
     "xāne-ye šomā bāq-e zibāyi dārad! — Your house has a beautiful garden!"
    ]
   ],
   "qs": [
    {
     "q": "Who is Mary?",
     "a": [
      "his younger sister",
      "B's younger sister",
      "a younger sister"
     ]
    },
    {
     "q": "What colour is the dog?",
     "a": [
      "black"
     ]
    }
   ]
  },
  "text": {
   "title": "خانه و خانواده‌ی من",
   "kind": "Story",
   "paras": [
    [
     "من خانواده‌ی بزرگی دارم. پدر من معلم است و مادر من پرستار است. خواهر کوچک من هفت سال دارد.",
     "man xānevāde-ye bozorgi dāram. pedar-e man mo'allem ast va mādar-e man parastār ast. xāhar-e kučak-e man haft sāl dārad. — I have a big family. My father is a teacher and my mother is a nurse. My younger sister is seven years old."
    ],
    [
     "خانه‌ی ما بزرگ نیست. سقف خانه قرمز است و ما یک باغ زیبا داریم.",
     "xāne-ye mā bozorg nist. saqf-e xāne qermez ast va mā yek bāq-e zibā dārim. — Our house is not big. The roof of the house is red and we have a beautiful garden."
    ],
    [
     "ما یک سگ سیاه و یک گربه‌ی سفید داریم. من گربه ها را دوست دارم. خواهر من سگ را دوست دارد.",
     "mā yek sag-e siyāh va yek gorbe-ye sefid dārim. man gorbehā rā dust dāram. xāhar-e man sag rā dust dārad. — We have a black dog and a white cat. I like cats. My sister likes the dog."
    ]
   ],
   "qs": [
    {
     "q": "What is the mother's job?",
     "a": [
      "nurse",
      "a nurse"
     ]
    },
    {
     "q": "What colour is the roof?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Which animal does the sister like?",
     "a": [
      "the dog",
      "dog"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about your family and your home: who is in the family, what the house is like, and an animal or a thing with its colour.",
   "sub": "Nouns before adjectives, at least one colour, دارم or داریم for what you have, and است for what something is like.",
   "use": [
    "خانواده",
    "کوچک",
    "باغ"
   ],
   "model": [
    "من خانواده‌ی بزرگی دارم. مادر من معلم است و پدر من پزشک است. مری خواهر کوچک من است. خانه‌ی ما یک باغ زیبا دارد. سقف خانه قرمز است. ما یک گربه‌ی سفید داریم.",
    "Every adjective follows its noun, and the model moves simply from people to the house to the cat."
   ]
  }
 },
 {
  "level": "A2",
  "title": "بیا برویم! Invitations and arrangements",
  "goal": "Invite a friend, suggest what to do together and fix a day and a time.",
  "can": [
   "Suggest something with بیا + a -یم verb: بیا تلویزیون ببینیم",
   "Propose a day: من پیشنهاد می کنم جمعه بیرون برویم",
   "Thank someone for an invitation: متشکرم که مرا به سینما دعوت کردی"
  ],
  "words": [
   [
    "بیا",
    "come; let's (to one friend)",
    "v",
    "biyā"
   ],
   [
    "پیشنهاد",
    "suggestion, offer",
    "n",
    "pišnahād"
   ],
   [
    "جمعه",
    "Friday",
    "n",
    "jom'e"
   ],
   [
    "یکشنبه",
    "Sunday",
    "n",
    "yekšanbe"
   ],
   [
    "سینما",
    "cinema",
    "n",
    "sinemā"
   ],
   [
    "دعوت",
    "invitation",
    "n",
    "da'vat"
   ],
   [
    "مهمانی",
    "party",
    "n",
    "mehmāni"
   ],
   [
    "پارک",
    "park",
    "n",
    "pārk"
   ],
   [
    "تلویزیون",
    "television",
    "n",
    "televizion"
   ],
   [
    "فنجان",
    "cup",
    "n",
    "fenjān"
   ],
   [
    "قهوه",
    "coffee",
    "n",
    "qahve"
   ],
   [
    "ملاقات",
    "meeting",
    "n",
    "molāqāt"
   ],
   [
    "بیرون",
    "out, outside",
    "adv",
    "birun"
   ],
   [
    "متشکرم",
    "thank you (I am grateful)",
    "phrase",
    "motešakkeram"
   ]
  ],
  "grammar": {
   "title": "Let’s …: بیا and the “we” form",
   "summary": "Use بیا and a verb ending in -یم for “let’s”: بیا تلویزیون ببینیم means “Let’s watch TV.”",
   "body": [
    "To suggest something to a friend, say **بیا** (“come”) and then a verb in the “we” form of the subjunctive: **بیا تلویزیون ببینیم**, “Let’s watch TV”. The verb has **be-/bi-** at the front and **-im** at the end: be-bin-im.",
    "The verb can also stand without بیا: **یک بار دیگر سعی کنیم**, “Let’s try it again”. With compound verbs such as سعی کردن the **be-** is usually left out: سعی کنیم.",
    "**بگذار** (“let”) works in the same way: **بگذار با اتوبوس برویم**, “Let’s go by bus”.",
    "To propose a plan more carefully, use **پیشنهاد می‌کنم** and the same verb form: **من پیشنهاد می کنم جمعه بیرون برویم**, “I suggest that we go out on Friday”.",
    "To say thank you, use **متشکرم که** and the past tense: **متشکرم که مرا به سینما دعوت کردی**. The place you are invited to comes after **به**."
   ],
   "ex": [
    [
     "بیا تلویزیون ببینیم.",
     "biyā televizion bebinim. — Let's watch TV."
    ],
    [
     "بگذار با اتوبوس برویم.",
     "begozār bā otobus beravim. — Let's go by bus."
    ],
    [
     "یک بار دیگر سعی کنیم.",
     "yek bār-e digar sa'y konim. — Let's try it again."
    ],
    [
     "من پیشنهاد می کنم جمعه بیرون برویم.",
     "man pišnahād mikonam jom'e birun beravim. — I suggest that we go out on Friday."
    ],
    [
     "متشکرم که مرا به سینما دعوت کردی.",
     "motešakkeram ke marā be sinemā da'vat kardi. — Thanks for inviting me to the movies."
    ],
    [
     "یکشنبه ملاقات خواهیم کرد.",
     "yekšanbe molāqāt xāhim kard. — We'll meet on Sunday."
    ]
   ],
   "drills": [
    [
     "Say in Persian: Let's watch TV. (use بیا)",
     [
      "بیا تلویزیون ببینیم."
     ]
    ],
    [
     "Say in Persian: Let's go by bus. (use بگذار)",
     [
      "بگذار با اتوبوس برویم."
     ]
    ],
    [
     "Say in Persian: I suggest that we go out on Friday.",
     [
      "من پیشنهاد می کنم جمعه بیرون برویم.",
      "پیشنهاد می کنم جمعه بیرون برویم."
     ]
    ],
    [
     "Say in Persian: Thanks for inviting me to the movies. (to a friend, use متشکرم)",
     [
      "متشکرم که مرا به سینما دعوت کردی."
     ]
    ],
    [
     "Say in Persian: We'll meet on Sunday. (use ملاقات and خواهیم)",
     [
      "یکشنبه ملاقات خواهیم کرد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What shall we do on Friday?",
   "lines": [
    [
     "A",
     "سلام! جمعه وقت داری؟",
     "salām! jom'e vaqt dāri? — Hi! Do you have time on Friday?"
    ],
    [
     "B",
     "بله، وقت دارم. چرا؟",
     "bale, vaqt dāram. čerā? — Yes, I have time. Why?"
    ],
    [
     "A",
     "من پیشنهاد می کنم جمعه بیرون برویم.",
     "man pišnahād mikonam jom'e birun beravim. — I suggest that we go out on Friday."
    ],
    [
     "B",
     "چه فکر خوبی! بیا به سینما برویم.",
     "če fekr-e xubi! biyā be sinemā beravim. — What a good idea! Let's go to the cinema."
    ],
    [
     "A",
     "فیلم ساعت شش شروع می‌شود. با ماشین برویم؟",
     "film sā'at-e šeš šoru' mišavad. bā māšin beravim? — The film starts at six. Shall we go by car?"
    ],
    [
     "B",
     "نه، بگذار با اتوبوس برویم.",
     "na, begozār bā otobus beravim. — No, let's go by bus."
    ],
    [
     "A",
     "خوب است. بعد از فیلم یک فنجان قهوه می‌نوشیم.",
     "xub ast. ba'd az film yek fenjān qahve minušim. — Good. After the film we'll have a cup of coffee."
    ],
    [
     "B",
     "متشکرم که مرا به سینما دعوت کردی.",
     "motešakkeram ke marā be sinemā da'vat kardi. — Thanks for inviting me to the cinema."
    ]
   ],
   "qs": [
    {
     "q": "When does the film start?",
     "a": [
      "at six",
      "six o'clock",
      "6"
     ]
    },
    {
     "q": "How will they get there?",
     "a": [
      "by bus",
      "bus"
     ]
    }
   ]
  },
  "text": {
   "title": "دعوت به یک مهمانی",
   "kind": "Letter",
   "paras": [
    [
     "سلام ماری! حالت خوب است؟ من جمعه در خانه یک مهمانی کوچک دارم و می‌خواهم تو را دعوت کنم.",
     "salām māri! hālat xub ast? man jom'e dar xāne yek mehmāni-ye kučak dāram va mixāham to rā da'vat konam. — Hi Mary! Are you well? I'm having a small party at home on Friday and I want to invite you."
    ],
    [
     "مهمانی ساعت هفت شروع می‌شود. خواهرم هم می‌آید و مادرم برای ما کیک می‌پزد. بعد از شام موسیقی گوش می‌دهیم.",
     "mehmāni sā'at-e haft šoru' mišavad. xāharam ham miāyad va mādaram barāye mā keyk mipazad. ba'd az šām musiqi guš midahim. — The party starts at seven. My sister is coming too and my mother is baking a cake for us. After dinner we'll listen to music."
    ],
    [
     "خانه‌ی ما نزدیک پارک است. بیا و با همه آشنا شو! اگر وقت داری، لطفاً به من زنگ بزن.",
     "xāne-ye mā nazdik-e pārk ast. biyā va bā hame āšnā šow! agar vaqt dāri, lotfan be man zang bezan. — Our house is near the park. Come and meet everyone! If you have time, please call me."
    ]
   ],
   "qs": [
    {
     "q": "What day is the party?",
     "a": [
      "Friday",
      "on Friday"
     ]
    },
    {
     "q": "Who is making the cake?",
     "a": [
      "her mother",
      "the mother",
      "mother"
     ]
    },
    {
     "q": "What is the house near?",
     "a": [
      "the park",
      "a park",
      "park"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend (6–8 sentences). Suggest going out on a particular day, say where you want to go, when it starts and how you will get there, and ask your friend to call you.",
   "sub": "A greeting, one suggestion with پیشنهاد می‌کنم, one with بیا or بگذار, a day, a time and a closing request.",
   "use": [
    "پیشنهاد",
    "جمعه",
    "سینما"
   ],
   "model": [
    "سلام علی! حالت خوب است؟ من پیشنهاد می‌کنم جمعه بیرون برویم. بیا به سینما برویم. یک فیلم خوب هست که ساعت شش شروع می‌شود. بگذار با اتوبوس برویم، چون سینما دور است. بعد از فیلم می‌توانیم با هم شام بخوریم. اگر وقت داری، لطفاً به من زنگ بزن.",
    "The suggestion, the place, the time and the transport come in a clear order, and the verbs برویم all carry the “we” ending."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal requests: می‌شود … کنید؟",
  "goal": "Ask for things politely with strangers and informally with friends, and switch between the two.",
  "can": [
   "Ask a stranger politely: می‌شود یکی از پنجره‌ها را باز کنید؟",
   "Ask a friend informally: چراغ را خاموش می‌کنی؟",
   "Switch between the formal -ید ending and the informal -ی ending in one conversation"
  ],
  "words": [
   [
    "می‌شود",
    "is it possible …?, may I …?, could you …?",
    "phrase",
    "mišavad"
   ],
   [
    "منو",
    "menu",
    "n",
    "meno"
   ],
   [
    "چراغ",
    "light, lamp",
    "n",
    "čerāq"
   ],
   [
    "خاموش",
    "off (of a light); silent",
    "adj",
    "xāmuš"
   ],
   [
    "توضیح",
    "explanation",
    "n",
    "towzih"
   ],
   [
    "مقداری",
    "some, a certain amount of",
    "adj",
    "meqdāri"
   ],
   [
    "نمک",
    "salt",
    "n",
    "namak"
   ],
   [
    "بقالی",
    "grocer's shop",
    "n",
    "baqqāli"
   ],
   [
    "زنگ",
    "bell; ring, phone call",
    "n",
    "zang"
   ],
   [
    "ببخشید",
    "excuse me, sorry (polite)",
    "phrase",
    "bebaxšid"
   ],
   [
    "نقدی",
    "in cash",
    "adv",
    "naqdi"
   ],
   [
    "فروشگاه",
    "store, shop",
    "n",
    "forušgāh"
   ],
   [
    "بسته",
    "closed",
    "adj",
    "baste"
   ]
  ],
  "grammar": {
   "title": "Polite and informal requests",
   "summary": "The ending shows the register: می‌شود یکی از پنجره‌ها را باز کنید؟ is polite, and چراغ را خاموش می‌کنی؟ is for a friend.",
   "body": [
    "With a stranger, a waiter or an older person, use the **-id** ending: **کنید، دهید، بدهید**. With one friend, use the **-i** ending in a question (**می‌کنی**) or the short command (**کن، بزن**).",
    "**می‌شود** (“is it possible”) makes a request softer. What follows is a subjunctive verb: می‌شود یکی از پنجره‌ها را باز **کنید**؟, “Would you mind opening one of the windows?” If you are asking for yourself, the verb ends in -am: می‌شود یک منو را **ببینم**، لطفاً؟",
    "می‌شود also works with a friend; only the ending changes: می شود مقداری دارو به من **بدهی**؟, “Could you give me some medicine?” So the softness comes from می‌شود, and the formality comes from the ending.",
    "**لطفاً** (“please”) fits both registers. Compare لطفاً آن را توضیح **دهید** (polite) with به من زنگ **بزن** (informal).",
    "Keep the greeting and the verb in the same register: **سلام، حالت خوب است؟** goes with تو forms, and **حال شما چطور است؟** goes with شما forms."
   ],
   "ex": [
    [
     "می‌شود یکی از پنجره‌ها را باز کنید؟",
     "mišavad yeki az panjerehā rā bāz konid? — Would you mind opening one of the windows? (polite)"
    ],
    [
     "چراغ را خاموش می‌کنی؟",
     "čerāq rā xāmuš mikoni? — Will you turn off the light? (informal)"
    ],
    [
     "لطفاً آن را توضیح دهید.",
     "lotfan ān rā towzih dahid. — Please explain that. (polite)"
    ],
    [
     "به من زنگ بزن!",
     "be man zang bezan! — Call me! (informal)"
    ],
    [
     "می‌شود یک منو را ببینم، لطفاً؟",
     "mišavad yek meno rā bebinam, lotfan? — May I see a menu, please?"
    ],
    [
     "می‌توانی از بقالی برایم مقداری نمک بخری؟",
     "mitavāni az baqqāli barāyam meqdāri namak bexari? — Will you get me some salt at the grocer's? (informal)"
    ]
   ],
   "drills": [
    [
     "Say in Persian: Would you mind opening one of the windows? (polite, use می‌شود)",
     [
      "می‌شود یکی از پنجره‌ها را باز کنید؟"
     ]
    ],
    [
     "Say in Persian: Will you turn off the light? (to a friend)",
     [
      "چراغ را خاموش می‌کنی؟"
     ]
    ],
    [
     "Say in Persian: Please explain that. (to a stranger; use دهید)",
     [
      "لطفاً آن را توضیح دهید."
     ]
    ],
    [
     "Say in Persian: Call me! (to a friend)",
     [
      "به من زنگ بزن!"
     ]
    ],
    [
     "Say in Persian: May I see a menu, please? (use می‌شود and یک منو را)",
     [
      "می‌شود یک منو را ببینم، لطفاً؟"
     ]
    ],
    [
     "Say in Persian: Can I pay in cash?",
     [
      "می‌توانم نقدی بپردازم؟",
      "آیا می‌توانم نقدی بپردازم؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In a restaurant with a friend",
   "lines": [
    [
     "A",
     "ببخشید، می‌شود یک منو را ببینم، لطفاً؟",
     "bebaxšid, mišavad yek meno rā bebinam, lotfan? — Excuse me, may I see a menu, please?"
    ],
    [
     "B",
     "بفرمایید منوی شما.",
     "befarmāyid meno-ye šomā. — Here is your menu."
    ],
    [
     "A",
     "آیا چیزی برای نوشیدن می خواهی؟",
     "āyā čizi barāye nušidan mixāhi? — Would you like something to drink? (to the friend)"
    ],
    [
     "C",
     "من چای می‌نوشم. تو چطور؟",
     "man čāy minušam. to četowr? — I'll have tea. How about you?"
    ],
    [
     "A",
     "من هم چای می‌نوشم.",
     "man ham čāy minušam. — I'll have tea, too."
    ],
    [
     "A",
     "ببخشید، می‌شود یکی از پنجره‌ها را باز کنید؟",
     "bebaxšid, mišavad yeki az panjerehā rā bāz konid? — Excuse me, would you mind opening one of the windows? (to the waiter)"
    ],
    [
     "B",
     "البته.",
     "albatte. — Of course."
    ],
    [
     "A",
     "ممنون. آیا می‌توانم نقدی بپردازم؟",
     "mamnun. āyā mitavānam naqdi bepardāzam? — Thank you. Can I pay in cash?"
    ]
   ],
   "qs": [
    {
     "q": "Who does A address with the informal می خواهی?",
     "a": [
      "the friend",
      "a friend",
      "C"
     ]
    },
    {
     "q": "What does A ask the waiter to open?",
     "a": [
      "one of the windows",
      "a window",
      "window"
     ]
    }
   ]
  },
  "text": {
   "title": "سه پیام",
   "kind": "Letter",
   "paras": [
    [
     "سلام علی! حالم خوب نیست. می‌شود مقداری دارو برای من بخری؟ لطفاً به من زنگ بزن.",
     "salām ali! hālam xub nist. mišavad meqdāri dāru barāye man bexari? lotfan be man zang bezan. — Hi Ali! I'm not well. Could you buy some medicine for me? Please call me."
    ],
    [
     "سلام آقای احمدی. حال شما چطور است؟ ببخشید، من امروز به کلاس نمی‌آیم، چون تب دارم. می‌شود درس امروز را برای من توضیح دهید؟",
     "salām āqā-ye ahmadi. hāl-e šomā četowr ast? bebaxšid, man emruz be kelās nemiāyam, čon tab dāram. mišavad dars-e emruz rā barāye man towzih dahid? — Hello Mr Ahmadi. How are you? I'm sorry, I'm not coming to class today because I have a fever. Could you explain today's lesson to me?"
    ],
    [
     "سلام. البته. لطفاً فردا ساعت ده با من تماس بگیرید. امروز در خانه بمانید و چای بنوشید.",
     "salām. albatte. lotfan fardā sā'at-e dah bā man tamās begirid. emruz dar xāne bemānid va čāy benušid. — Hello. Of course. Please contact me tomorrow at ten. Stay at home today and drink tea."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer ask Ali to buy?",
     "a": [
      "medicine",
      "some medicine"
     ]
    },
    {
     "q": "Why is the writer not going to class?",
     "a": [
      "a fever",
      "he has a fever",
      "she has a fever",
      "fever"
     ]
    },
    {
     "q": "Which message uses informal verbs: the one to Ali or the one to Mr Ahmadi?",
     "a": [
      "Ali",
      "to Ali",
      "the one to Ali"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are on a hot bus. Ask an older passenger you do not know to open one of the windows.",
    "criteria": [
     "Uses the polite ending: باز کنید, not باز کن",
     "Softens the request with می‌شود or لطفاً"
    ],
    "model": [
     "می‌شود یکی از پنجره‌ها را باز کنید؟",
     "mišavad yeki az panjerehā rā bāz konid? — Would you mind opening one of the windows?"
    ],
    "evidence": [
     "می‌شود یک منو را ببینم، لطفاً؟",
     "mišavad yek meno rā bebinam, lotfan? — May I see a menu, please?"
    ]
   },
   {
    "prompt": "Your flatmate, a close friend, is nearest to the switch. Ask them to turn off the light.",
    "criteria": [
     "Uses an informal “you” form: می‌کنی or کن",
     "Does not use the polite -ید ending"
    ],
    "model": [
     "چراغ را خاموش می‌کنی؟",
     "čerāq rā xāmuš mikoni? — Will you turn off the light?"
    ],
    "evidence": [
     "می‌توانی از بقالی برایم مقداری نمک بخری؟",
     "mitavāni az baqqāli barāyam meqdāri namak bexari? — Will you get me some salt at the grocer’s?"
    ]
   },
   {
    "prompt": "At the end of a lesson you did not understand a word. Ask your teacher, whom you call شما, to explain it.",
    "criteria": [
     "Uses the polite ending: توضیح دهید",
     "Adds لطفاً or می‌شود"
    ],
    "model": [
     "لطفاً آن را توضیح دهید.",
     "lotfan ān rā towzih dahid. — Please explain that."
    ],
    "evidence": [
     "می‌شود یکی از پنجره‌ها را باز کنید؟",
     "mišavad yeki az panjerehā rā bāz konid? — Would you mind opening one of the windows?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "قصد دارم، تصمیم گرفتم، قرار است: plans and decisions",
  "goal": "Talk about what you intend to do, what you have decided and what is arranged.",
  "can": [
   "State an intention with قصد دارم + subjunctive",
   "Report a decision with تصمیم گرفتم (که) + subjunctive",
   "Say what is arranged or expected with قرار است"
  ],
  "words": [
   [
    "قصد",
    "intention",
    "n",
    "qasd"
   ],
   [
    "تصمیم",
    "decision",
    "n",
    "tasmim"
   ],
   [
    "قرار است",
    "it is arranged that, is due to",
    "phrase",
    "qarār ast"
   ],
   [
    "در حال حاضر",
    "at present, for the time being",
    "phrase",
    "dar hāl-e hāzer"
   ],
   [
    "هتل",
    "hotel",
    "n",
    "hotel"
   ],
   [
    "ورزش",
    "sport, exercise",
    "n",
    "varzeš"
   ],
   [
    "بمانم",
    "(that) I stay",
    "v",
    "bemānam"
   ],
   [
    "تعطیلات",
    "holidays",
    "n",
    "ta'tilāt"
   ],
   [
    "اتفاق",
    "event, happening",
    "n",
    "ettefāq"
   ],
   [
    "آینده",
    "future; next, coming",
    "n",
    "āyande"
   ],
   [
    "فارغ التحصیل",
    "graduate, graduated",
    "adj",
    "fāreq-ot-tahsil"
   ],
   [
    "سفر",
    "journey, trip",
    "n",
    "safar"
   ],
   [
    "لغو",
    "cancellation",
    "n",
    "laqv"
   ],
   [
    "فوتبال",
    "football",
    "n",
    "futbāl"
   ]
  ],
  "grammar": {
   "title": "Intentions, decisions and arrangements",
   "summary": "The plan goes into the subjunctive: در حال حاضر قصد دارم در هتل بمانم means “For the time being, I intend to stay at a hotel.”",
   "body": [
    "**قصد دارم** means “I intend”. The action follows in the subjunctive: در حال حاضر قصد دارم در هتل **بمانم**. Both verbs show the person: دارم and بمانم both end in -am for “I”.",
    "**تصمیم گرفتن** means “to make a decision”. It is usually in the past, but the decided action stays in the subjunctive: او تصمیم گرفت که از خانه **فرار کند**. The word **که** is optional: یک روز تصمیم گرفتند با هم فوتبال **بازی کنند**.",
    "**قرار است** means that something is arranged or expected. It does not change for the person; the second verb does: قرار است گلف و راگبی هر دو به بازی های المپیک **بازگردند**.",
    "An unfulfilled plan can be told with a past verb: من همیشه **دوست داشتم** معلم **شوم**، ولی این اتفاق نیفتاد, “I have always wanted to become a teacher, but it didn’t happen”. Notice that **شوم** is still subjunctive."
   ],
   "ex": [
    [
     "در حال حاضر قصد دارم در هتل بمانم.",
     "dar hāl-e hāzer qasd dāram dar hotel bemānam. — For the time being, I intend to stay at a hotel."
    ],
    [
     "وقتی بهار آمد، قصد دارم ورزش جدیدی را شروع کنم.",
     "vaqti bahār āmad, qasd dāram varzeš-e jadidi rā šoru' konam. — When spring arrives, I am going to take up a new sport."
    ],
    [
     "او تصمیم گرفت که از خانه فرار کند.",
     "u tasmim gereft ke az xāne farār konad. — She decided to run away from home."
    ],
    [
     "قرار است گلف و راگبی هر دو به بازی های المپیک بازگردند.",
     "qarār ast golf va rāgbi har do be bāzihā-ye olampik bāz gardand. — Both golf and rugby are set to return to the Olympic Games."
    ],
    [
     "من همیشه دوست داشتم معلم شوم، ولی این اتفاق نیفتاد.",
     "man hamiše dust dāštam mo'allem šavam, vali in ettefāq nayoftād. — I have always wanted to become a teacher, but it didn't happen."
    ]
   ],
   "drills": [
    [
     "Say in Persian: For the time being, I intend to stay at a hotel. (start with در حال حاضر)",
     [
      "در حال حاضر قصد دارم در هتل بمانم."
     ]
    ],
    [
     "Say in Persian: She decided to run away from home.",
     [
      "او تصمیم گرفت که از خانه فرار کند.",
      "او تصمیم گرفت از خانه فرار کند."
     ]
    ],
    [
     "Say in Persian: When spring arrives, I am going to take up a new sport. (use قصد دارم)",
     [
      "وقتی بهار آمد، قصد دارم ورزش جدیدی را شروع کنم."
     ]
    ],
    [
     "Say in Persian: What are you going to do when you graduate? (to a friend; start with وقتی and use می‌خواهی)",
     [
      "وقتی فارغ التحصیل شدی می خواهی چه کنی؟"
     ]
    ],
    [
     "Say in Persian: I have always wanted to become a teacher, but it didn't happen. (use دوست داشتم)",
     [
      "من همیشه دوست داشتم معلم شوم، ولی این اتفاق نیفتاد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After graduation",
   "lines": [
    [
     "A",
     "وقتی فارغ التحصیل شدی می خواهی چه کنی؟",
     "vaqti fāreq-ot-tahsil šodi mixāhi če koni? — What are you going to do when you graduate?"
    ],
    [
     "B",
     "قصد دارم یک سال در تهران بمانم و فارسی یاد بگیرم.",
     "qasd dāram yek sāl dar tehrān bemānam va fārsi yād begiram. — I intend to stay in Tehran for a year and learn Persian."
    ],
    [
     "A",
     "چه فکر خوبی! کجا زندگی می‌کنی؟",
     "če fekr-e xubi! kojā zendegi mikoni? — What a good idea! Where will you live?"
    ],
    [
     "B",
     "در ابتدا قصد دارم در هتل بمانم.",
     "dar ebtedā qasd dāram dar hotel bemānam. — At first I intend to stay at a hotel."
    ],
    [
     "A",
     "و بعد؟ می‌خواهی کار کنی؟",
     "va ba'd? mixāhi kār koni? — And then? Do you want to work?"
    ],
    [
     "B",
     "بله، تصمیم گرفته‌ام معلم شوم.",
     "bale, tasmim gerefte-am mo'allem šavam. — Yes, I have decided to become a teacher."
    ],
    [
     "A",
     "من همیشه دوست داشتم معلم شوم، ولی این اتفاق نیفتاد.",
     "man hamiše dust dāštam mo'allem šavam, vali in ettefāq nayoftād. — I have always wanted to become a teacher, but it didn't happen."
    ]
   ],
   "qs": [
    {
     "q": "How long does B intend to stay in Tehran?",
     "a": [
      "a year",
      "one year"
     ]
    },
    {
     "q": "What has B decided to become?",
     "a": [
      "a teacher",
      "teacher"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend about your plans for the next year (80–120 words): one thing you have decided, one thing you intend to do, one thing that is already arranged, and one old plan that did not happen.",
   "sub": "تصمیم گرفته‌ام، قصد دارم and قرار است, each followed by a subjunctive verb, with time words such as ماه آینده.",
   "use": [
    "قصد",
    "تصمیم",
    "سفر"
   ],
   "model": [
    "سلام علی! من تصمیم گرفته‌ام زبان فارسی یاد بگیرم، چون می‌خواهم با خانواده‌ی همسرم حرف بزنم. قرار است ماه آینده به تهران سفر کنم. بلیت را خریده‌ام و کلاس من روز شنبه شروع می‌شود. در حال حاضر قصد دارم در هتل بمانم، ولی بعد می‌خواهم یک آپارتمان کوچک پیدا کنم. وقتی بهار آمد، قصد دارم ورزش جدیدی را شروع کنم. من همیشه دوست داشتم خلبان شوم، ولی این اتفاق نیفتاد، چون چشم‌هایم ضعیف بود. حالا حداقل می‌توانم با هواپیما سفر کنم! تو برای سال آینده چه تصمیمی گرفته‌ای؟",
    "Decision, arrangement and intention are kept apart (تصمیم گرفته‌ام، قرار است، قصد دارم), and every planned action is in the subjunctive."
   ]
  }
 },
 {
  "level": "B2",
  "title": "باعث، موجب، منجر به: cause and effect",
  "goal": "Explain causes and results in reports and articles.",
  "can": [
   "Link a cause to its result with باعث / موجب / سبب … شدن",
   "Say what something led to with منجر به … شد",
   "Name a cause before a result with به دلیل and به خاطر"
  ],
  "words": [
   [
    "باعث",
    "cause (باعث … شدن: to cause)",
    "n",
    "bā'es"
   ],
   [
    "موجب",
    "cause, occasion (formal)",
    "n",
    "mujeb"
   ],
   [
    "سبب",
    "cause, reason (formal)",
    "n",
    "sabab"
   ],
   [
    "منجر",
    "leading (منجر به … شدن: to lead to)",
    "adj",
    "monjar"
   ],
   [
    "تصادف",
    "accident, collision",
    "n",
    "tasādof"
   ],
   [
    "رانندگی",
    "driving",
    "n",
    "rānandegi"
   ],
   [
    "دقت",
    "care, attention",
    "n",
    "deqqat"
   ],
   [
    "بی دقتی",
    "carelessness",
    "n",
    "bi-deqqati"
   ],
   [
    "نتیجه",
    "result",
    "n",
    "natije"
   ],
   [
    "انتقاد",
    "criticism",
    "n",
    "enteqād"
   ],
   [
    "آزمایش",
    "experiment, test",
    "n",
    "āzmāyeš"
   ],
   [
    "کشف",
    "discovery",
    "n",
    "kašf"
   ],
   [
    "حادثه",
    "accident, incident",
    "n",
    "hādese"
   ],
   [
    "سرعت",
    "speed",
    "n",
    "sor'at"
   ],
   [
    "به دلیل",
    "because of",
    "prep",
    "be dalil-e"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: باعث، موجب، منجر به",
   "summary": "Cause + موجب + result + می‌شود: رانندگی بدون دقت موجب تصادف می شود means “Careless driving causes accidents.”",
   "body": [
    "**موجب … شدن** puts the cause first and the result between موجب and the verb: رانندگی بدون دقت **موجب** تصادف **می شود**. An ezafe links موجب to the result (mujeb-e tasādof).",
    "**سبب** and **باعث** follow the same pattern: این اعلام **سبب** تندبادی از انتقاد **شد**. In the dialogue below, باعث is used in the same way: این تصادف **باعث** ترافیک زیادی **شد**.",
    "**منجر به … شدن** means “to lead to”. It needs the preposition **به**: این آزمایش **منجر به** کشف بزرگی **شد**.",
    "To begin with the reason, use **به خاطر** or the more formal **به دلیل** with a noun: **به خاطر باران**، پیک نیک کنسل شد; یک آپارتمان … **به دلیل نشت گاز** منفجر شد. In these examples a noun follows, not a full clause.",
    "You can also name the result as a noun: یک تصادف معمولا **نتیجه ی** بی دقتی است, “An accident often comes of carelessness”."
   ],
   "ex": [
    [
     "رانندگی بدون دقت موجب تصادف می شود.",
     "rānandegi-ye bedun-e deqqat mujeb-e tasādof mišavad. — Careless driving causes accidents."
    ],
    [
     "این آزمایش منجر به کشف بزرگی شد.",
     "in āzmāyeš monjar be kašf-e bozorgi šod. — That experiment led to a great discovery."
    ],
    [
     "این اعلام سبب تندبادی از انتقاد شد.",
     "in e'lām sabab-e tondbādi az enteqād šod. — This statement caused a flurry of criticism."
    ],
    [
     "یک تصادف معمولا نتیجه ی بی دقتی است.",
     "yek tasādof ma'mulan natije-ye bi-deqqati ast. — An accident often comes of carelessness."
    ],
    [
     "به خاطر باران، پیک نیک کنسل شد.",
     "be xāter-e bārān, piknik kansel šod. — The picnic was cancelled due to rain."
    ],
    [
     "براساس گزارش‌ها، یک آپارتمان در خیابان مکبث به دلیل نشت گاز منفجر شد.",
     "bar asās-e gozārešhā, yek āpārtemān dar xiyābān-e makbes be dalil-e našt-e gāz monfajer šod. — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   ],
   "drills": [
    [
     "Say in Persian: Careless driving causes accidents. (use موجب)",
     [
      "رانندگی بدون دقت موجب تصادف می شود."
     ]
    ],
    [
     "Say in Persian: This experiment led to a great discovery.",
     [
      "این آزمایش منجر به کشف بزرگی شد."
     ]
    ],
    [
     "Say in Persian: The picnic was cancelled due to rain. (use به خاطر and کنسل)",
     [
      "به خاطر باران، پیک نیک کنسل شد."
     ]
    ],
    [
     "Say in Persian: An accident is usually the result of carelessness.",
     [
      "یک تصادف معمولا نتیجه ی بی دقتی است."
     ]
    ],
    [
     "Say in Persian: This statement caused a flurry of criticism. (use سبب and تندبادی)",
     [
      "این اعلام سبب تندبادی از انتقاد شد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why were you late?",
   "lines": [
    [
     "A",
     "چرا دیر آمدی؟ چه اتفاقی افتاد؟",
     "čerā dir āmadi? če ettefāqi oftād? — Why did you come late? What happened?"
    ],
    [
     "B",
     "در خیابان یک تصادف بود.",
     "dar xiyābān yek tasādof bud. — There was an accident in the street."
    ],
    [
     "A",
     "سبب چیست؟",
     "sabab čist? — What's the cause?"
    ],
    [
     "B",
     "راننده به تلفن نگاه می‌کرد.",
     "rānande be telefon negāh mikard. — The driver was looking at the phone."
    ],
    [
     "A",
     "رانندگی بدون دقت موجب تصادف می شود.",
     "rānandegi-ye bedun-e deqqat mujeb-e tasādof mišavad. — Careless driving causes accidents."
    ],
    [
     "B",
     "بله، و این تصادف باعث ترافیک زیادی شد.",
     "bale, va in tasādof bā'es-e terāfik-e ziyādi šod. — Yes, and this accident caused a lot of traffic."
    ],
    [
     "A",
     "به خاطر ترافیک، من هم دیر رسیدم.",
     "be xāter-e terāfik, man ham dir residam. — Because of the traffic, I arrived late too."
    ]
   ],
   "qs": [
    {
     "q": "What was the driver doing?",
     "a": [
      "looking at the phone",
      "looking at a phone"
     ]
    },
    {
     "q": "What did the accident cause?",
     "a": [
      "a lot of traffic",
      "traffic"
     ]
    }
   ]
  },
  "text": {
   "title": "یک تصادف در شهر",
   "kind": "Article",
   "paras": [
    [
     "دیروز صبح در مرکز شهر یک تصادف اتفاق افتاد. راننده‌ی ماشین با سرعت زیاد رانندگی می‌کرد و به تلفن نگاه می‌کرد. یک تصادف معمولا نتیجه ی بی دقتی است.",
     "diruz sobh dar markaz-e šahr yek tasādof ettefāq oftād. rānande-ye māšin bā sor'at-e ziyād rānandegi mikard va be telefon negāh mikard. yek tasādof ma'mulan natije-ye bi-deqqati ast. — Yesterday morning an accident happened in the city centre. The driver of the car was driving at high speed and looking at the phone. An accident is usually the result of carelessness."
    ],
    [
     "خوشبختانه کسی کشته نشد، اما این حادثه باعث ترافیک زیادی شد. به دلیل ترافیک، بسیاری از مردم دیر به سر کار رسیدند.",
     "xošbaxtāne kasi košte našod, ammā in hādese bā'es-e terāfik-e ziyādi šod. be dalil-e terāfik, besyāri az mardom dir be sar-e kār residand. — Fortunately nobody was killed, but this incident caused a lot of traffic. Because of the traffic, many people arrived late at work."
    ],
    [
     "پلیس گفت که رانندگی بدون دقت موجب تصادف می شود. این حادثه منجر به بحث درباره‌ی سرعت در مرکز شهر شد.",
     "polis goft ke rānandegi-ye bedun-e deqqat mujeb-e tasādof mišavad. in hādese monjar be bahs darbāre-ye sor'at dar markaz-e šahr šod. — The police said that careless driving causes accidents. This incident led to a discussion about speed in the city centre."
    ]
   ],
   "qs": [
    {
     "q": "Where did the accident happen?",
     "a": [
      "in the city centre",
      "city centre",
      "the city center"
     ]
    },
    {
     "q": "Why were many people late for work?",
     "a": [
      "because of the traffic",
      "traffic"
     ]
    },
    {
     "q": "What discussion did the incident lead to?",
     "a": [
      "about speed in the city centre",
      "speed"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "خواستن توانستن است: the infinitive as a noun",
  "goal": "Talk about activities in general by using infinitives as nouns.",
  "can": [
   "Use an infinitive as a subject: خریدن بهتر از قرض گرفتن است",
   "Use an infinitive after a preposition: بعد از برگشتن به خانه",
   "Read notices such as پارک کردن ممنوع!"
  ],
  "words": [
   [
    "خریدن",
    "to buy; buying",
    "v",
    "xaridan"
   ],
   [
    "قرض گرفتن",
    "to borrow; borrowing",
    "v",
    "qarz gereftan"
   ],
   [
    "خواستن",
    "to want; wanting",
    "v",
    "xāstan"
   ],
   [
    "سیگار کشیدن",
    "to smoke; smoking",
    "v",
    "sigār kešidan"
   ],
   [
    "ممنوع",
    "forbidden",
    "adj",
    "mamnu'"
   ],
   [
    "چانه زدن",
    "to haggle; haggling",
    "v",
    "čāne zadan"
   ],
   [
    "بازار",
    "bazaar, market",
    "n",
    "bāzār"
   ],
   [
    "معمول",
    "common, customary",
    "adj",
    "ma'mul"
   ],
   [
    "برگشتن",
    "to return; returning",
    "v",
    "bargaštan"
   ],
   [
    "پنهان کردن",
    "to hide; hiding",
    "v",
    "penhān kardan"
   ],
   [
    "حقیقت",
    "truth",
    "n",
    "haqiqat"
   ],
   [
    "خودداری",
    "refraining, refusal",
    "n",
    "xoddāri"
   ],
   [
    "پیگیر",
    "persistent",
    "adj",
    "peygir"
   ],
   [
    "مسیر",
    "path, route",
    "n",
    "masir"
   ],
   [
    "موفقیت",
    "success",
    "n",
    "movaffaqiyat"
   ]
  ],
  "grammar": {
   "title": "The infinitive as a noun",
   "summary": "The infinitive in -dan or -tan works as a noun: خریدن بهتر از قرض گرفتن است means “Better buy than borrow.”",
   "body": [
    "The Persian infinitive ends in **-dan** or **-tan**. It also works as a noun, like English “buying” or “smoking”: **خریدن** بهتر از **قرض گرفتن** است. The same form stands as the subject and after **از**.",
    "With compound verbs the whole expression is the noun: **چانه زدن** در بازار معمول است, “Haggling is common in markets”; **سیگار کشیدن** ممنوع شده است, “Smoking is prohibited”. Notices can leave out the verb است: پارک کردن ممنوع!",
    "After a preposition Persian can use the infinitive where English has “-ing”: درست **بعد از برگشتن** به خانه خوابم برد, “I fell asleep right after returning home”.",
    "An ezafe links the infinitive to its object: تام از **پنهان کردن** حقیقت خودداری کرد (penhān kardan-e haqiqat), “Tom refused to conceal the truth”. There is no را here.",
    "The proverb **خواستن توانستن است** is literally “wanting is being able”: where there’s a will, there’s a way."
   ],
   "ex": [
    [
     "خریدن بهتر از قرض گرفتن است.",
     "xaridan behtar az qarz gereftan ast. — Better buy than borrow."
    ],
    [
     "خواستن توانستن است.",
     "xāstan tavānestan ast. — Where there's a will, there's a way."
    ],
    [
     "چانه زدن در بازار معمول است.",
     "čāne zadan dar bāzār ma'mul ast. — Haggling is common in markets."
    ],
    [
     "سیگار کشیدن ممنوع شده است.",
     "sigār kešidan mamnu' šode ast. — Smoking is prohibited."
    ],
    [
     "تام از پنهان کردن حقیقت خودداری کرد.",
     "tām az penhān kardan-e haqiqat xoddāri kard. — Tom refused to conceal the truth."
    ],
    [
     "پیگیر بودن کوتاهترین مسیر به موفقیت است.",
     "peygir budan kutāhtarin masir be movaffaqiyat ast. — Persistence is the shortest path to success."
    ]
   ],
   "drills": [
    [
     "Say in Persian: Better buy than borrow.",
     [
      "خریدن بهتر از قرض گرفتن است."
     ]
    ],
    [
     "Say in Persian: Haggling is common in markets.",
     [
      "چانه زدن در بازار معمول است."
     ]
    ],
    [
     "Say in Persian: Where there's a will, there's a way. (literally: wanting is being able)",
     [
      "خواستن توانستن است."
     ]
    ],
    [
     "Say in Persian: Parking prohibited! (a notice without a verb)",
     [
      "پارک کردن ممنوع!"
     ]
    ],
    [
     "Say in Persian: Tom refused to conceal the truth. (use خودداری)",
     [
      "تام از پنهان کردن حقیقت خودداری کرد."
     ]
    ],
    [
     "Say in Persian: Smoking is prohibited. (use شده است)",
     [
      "سیگار کشیدن ممنوع شده است."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the bazaar",
   "lines": [
    [
     "A",
     "این لباس خیلی گران است.",
     "in lebās xeyli gerān ast. — This dress is very expensive."
    ],
    [
     "B",
     "چانه زدن در بازار معمول است.",
     "čāne zadan dar bāzār ma'mul ast. — Haggling is common in markets."
    ],
    [
     "A",
     "ولی چانه زدن به فارسی برای من سخت است.",
     "vali čāne zadan be fārsi barāye man saxt ast. — But haggling in Persian is hard for me."
    ],
    [
     "B",
     "خواستن توانستن است. یک بار دیگر سعی کن.",
     "xāstan tavānestan ast. yek bār-e digar sa'y kon. — Where there's a will, there's a way. Try once more."
    ],
    [
     "A",
     "من پول کافی ندارم. می‌توانی به من پول قرض بدهی؟",
     "man pul-e kāfi nadāram. mitavāni be man pul qarz bedehi? — I don't have enough money. Can you lend me some?"
    ],
    [
     "B",
     "بله، ولی خریدن بهتر از قرض گرفتن است.",
     "bale, vali xaridan behtar az qarz gereftan ast. — Yes, but better buy than borrow."
    ],
    [
     "A",
     "درست است. پس امروز چیزی نمی‌خرم.",
     "dorost ast. pas emruz čizi nemixaram. — That's right. Then I won't buy anything today."
    ]
   ],
   "qs": [
    {
     "q": "What is hard for A?",
     "a": [
      "haggling in Persian",
      "haggling"
     ]
    },
    {
     "q": "What does A decide in the end?",
     "a": [
      "not to buy anything today",
      "to buy nothing",
      "not to buy anything"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "هر چه بیشتر، بهتر: the more …, the more …",
  "goal": "Say how two things change together.",
  "can": [
   "Build هر چه …تر، …تر sentences",
   "Choose the indicative for habits and the subjunctive for possible cases",
   "Use the short forms هر چه بیشتر، بهتر and هر چه زودتر، بهتر"
  ],
  "words": [
   [
    "هر چه",
    "whatever; the (more) …",
    "conj",
    "har če"
   ],
   [
    "کمتر",
    "less, fewer",
    "adv",
    "kamtar"
   ],
   [
    "قضاوت",
    "judgement",
    "n",
    "qezāvat"
   ],
   [
    "عشق",
    "love",
    "n",
    "ešq"
   ],
   [
    "جهل",
    "ignorance",
    "n",
    "jahl"
   ],
   [
    "یاد گرفتن",
    "to learn",
    "v",
    "yād gereftan"
   ],
   [
    "سقوط",
    "fall, collapse",
    "n",
    "soqut"
   ],
   [
    "مرکز",
    "centre",
    "n",
    "markaz"
   ],
   [
    "خورشید",
    "sun",
    "n",
    "xoršid"
   ],
   [
    "رقیق",
    "thin, dilute",
    "adj",
    "raqiq"
   ],
   [
    "دورتر",
    "farther",
    "adj",
    "durtar"
   ],
   [
    "بام",
    "roof",
    "n",
    "bām"
   ],
   [
    "آدم",
    "person; one",
    "n",
    "ādam"
   ],
   [
    "تمرین",
    "practice, exercise",
    "n",
    "tamrin"
   ]
  ],
  "grammar": {
   "title": "Proportion: هر چه …تر، …تر",
   "summary": "Each half has a comparative: هر چه بیشتر، بهتر means “The more the better.”",
   "body": [
    "**هر چه** opens the first half, and each half has a comparative: **هر چه بیشتر، بهتر**, “The more the better”. The second half needs no linking word.",
    "With full clauses, each comparative goes with its own verb: هر چه آدم **بیشتر** قضاوت می‌کند، **کمتر** عشق می‌ورزد, “The more one judges, the less one loves”.",
    "For something that regularly happens, the first verb can be in the indicative: هر چه بیشتر یاد **می‌گیریم**، بیشتر جهل‌مان را کشف می‌کنیم.",
    "For a possible or general case, the first verb can be in the subjunctive: هر چه بزرگتر **باشند**، سخت‌تر سقوط می کنند; هرچه از مرکز خورشید دورتر **شوید**، این گاز رقیق‌تر می‌شود.",
    "The proverb **هرکه بامش بیش، برفش بیشتر** has a similar shape with هرکه, “whoever”. Literally, whoever has more roof has more snow on it."
   ],
   "ex": [
    [
     "هر چه بیشتر، بهتر.",
     "har če bištar, behtar. — The more the better."
    ],
    [
     "هر چه آدم بیشتر قضاوت می‌کند، کمتر عشق می‌ورزد.",
     "har če ādam bištar qezāvat mikonad, kamtar ešq mivarzad. — The more one judges, the less one loves."
    ],
    [
     "هر چه بیشتر یاد می‌گیریم، بیشتر جهل‌مان را کشف می‌کنیم.",
     "har če bištar yād migirim, bištar jahlemān rā kašf mikonim. — The more we study, the more we discover our ignorance."
    ],
    [
     "هر چه بزرگتر باشند، سخت‌تر سقوط می کنند.",
     "har če bozorgtar bāšand, saxt-tar soqut mikonand. — The bigger they are, the harder they fall."
    ],
    [
     "هرچه از مرکز خورشید دورتر شوید، این گاز رقیق‌تر می‌شود.",
     "har če az markaz-e xoršid durtar šavid, in gāz raqiqtar mišavad. — The gas becomes thinner as you go farther from the centre of the Sun."
    ],
    [
     "هرکه بامش بیش، برفش بیشتر.",
     "har ke bāmaš biš, barfaš bištar. — The more you have, the more you have to lose. (proverb)"
    ]
   ],
   "drills": [
    [
     "Say in Persian: The more the better.",
     [
      "هر چه بیشتر، بهتر."
     ]
    ],
    [
     "Say in Persian: The sooner the better. (use زودتر)",
     [
      "هر چه زودتر، بهتر."
     ]
    ],
    [
     "Say in Persian: The more one judges, the less one loves. (use آدم)",
     [
      "هر چه آدم بیشتر قضاوت می‌کند، کمتر عشق می‌ورزد."
     ]
    ],
    [
     "Say in Persian: The bigger they are, the harder they fall.",
     [
      "هر چه بزرگتر باشند، سخت‌تر سقوط می کنند."
     ]
    ],
    [
     "Say in Persian: The more we learn, the more we discover our ignorance.",
     [
      "هر چه بیشتر یاد می‌گیریم، بیشتر جهل‌مان را کشف می‌کنیم."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How is your Persian going?",
   "lines": [
    [
     "A",
     "یاد گرفتن فارسی سخت است؟",
     "yād gereftan-e fārsi saxt ast? — Is learning Persian hard?"
    ],
    [
     "B",
     "هر چه بیشتر تمرین می‌کنم، آسان‌تر می‌شود.",
     "har če bištar tamrin mikonam, āsāntar mišavad. — The more I practise, the easier it gets."
    ],
    [
     "A",
     "هر روز چقدر می‌خوانی؟",
     "har ruz čeqadr mixāni? — How much do you read every day?"
    ],
    [
     "B",
     "یک ساعت. هر چه بیشتر، بهتر.",
     "yek sā'at. har če bištar, behtar. — One hour. The more the better."
    ],
    [
     "A",
     "من هم می‌خواهم شروع کنم.",
     "man ham mixāham šoru' konam. — I want to start too."
    ],
    [
     "B",
     "هر چه زودتر، بهتر.",
     "har če zudtar, behtar. — The sooner the better."
    ],
    [
     "A",
     "ولی هر چه بیشتر یاد می‌گیریم، بیشتر جهل‌مان را کشف می‌کنیم!",
     "vali har če bištar yād migirim, bištar jahlemān rā kašf mikonim! — But the more we learn, the more we discover our ignorance!"
    ]
   ],
   "qs": [
    {
     "q": "What makes Persian easier for B?",
     "a": [
      "practice",
      "practising",
      "more practice"
     ]
    },
    {
     "q": "How long does B read each day?",
     "a": [
      "one hour",
      "an hour"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–140 words about learning a language or a sport. Explain how two things change together (practice and ease, age and time, speed and mistakes) and finish with a piece of advice.",
   "sub": "At least two هر چه …تر، …تر sentences, one short form such as هر چه زودتر، بهتر, and a clear conclusion.",
   "use": [
    "هر چه",
    "کمتر",
    "تمرین"
   ],
   "model": [
    "من یک سال است که فارسی یاد می‌گیرم. در ابتدا همه چیز سخت بود و حتی نمی‌توانستم اسم خودم را بنویسم. اما هر چه بیشتر تمرین می‌کنم، آسان‌تر می‌شود و کمتر اشتباه می‌کنم. سرعت هم مهم است: هر چه تندتر حرف می‌زنم، اشتباه‌هایم بیشتر می‌شود. برای همین سعی می‌کنم آرام و واضح صحبت کنم. مادرم هم که شصت سال دارد با من درس می‌خواند. به گفته‌ی او هر چه سن آدم بالاتر می‌رود، یاد گرفتن بیشتر طول می‌کشد، ولی او هیچ روزی تمرین را فراموش نمی‌کند. البته هر چه بیشتر یاد می‌گیریم، بیشتر می‌فهمیم که چقدر کم می‌دانیم. پس اگر می‌خواهی یک زبان جدید یاد بگیری، منتظر وقت بهتر نباش و همین امروز شروع کن. هر چه زودتر، بهتر.",
    "The model pairs practice with ease, speed with mistakes and age with time, admits a difficulty, and ends on a short proportional sentence as advice."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Professional, polite and colloquial register in one task",
  "goal": "Handle one matter with a client, a superior and a colleague, changing the register each time.",
  "can": [
   "Use professional formulas: پیشنهاد من را با دقت در نظر بگیرید",
   "Show respect for an absent person with a plural verb: پدرتان کجا رفتند",
   "Tell spoken-but-polite (می‌تونم کمکتون کنم؟) from spoken-and-familiar (بهش بگو)"
  ],
  "words": [
   [
    "قدردانی",
    "appreciation",
    "n",
    "qadrdāni"
   ],
   [
    "در نظر بگیرید",
    "consider, take into account (polite)",
    "v",
    "dar nazar begirid"
   ],
   [
    "حضور",
    "presence",
    "n",
    "hozur"
   ],
   [
    "وی",
    "he, she (formal, written)",
    "pron",
    "vey"
   ],
   [
    "میل کنید",
    "please eat, help yourself (courteous)",
    "v",
    "meyl konid"
   ],
   [
    "اطلاعات",
    "information",
    "n",
    "ettelā'āt"
   ],
   [
    "انتشار",
    "publication, release",
    "n",
    "entešār"
   ],
   [
    "رسما",
    "formally, officially",
    "adv",
    "rasman"
   ],
   [
    "شکایت",
    "complaint",
    "n",
    "šekāyat"
   ],
   [
    "متاسفیم",
    "we are sorry, we regret",
    "phrase",
    "mota'assefim"
   ],
   [
    "حق",
    "right",
    "n",
    "haqq"
   ],
   [
    "بررسی",
    "examination, review",
    "n",
    "barrasi"
   ],
   [
    "جوابی",
    "an answer",
    "n",
    "javābi"
   ],
   [
    "ممکن است",
    "it is possible; might (you) …?",
    "phrase",
    "momken ast"
   ],
   [
    "لطف",
    "kindness",
    "n",
    "lotf"
   ]
  ],
  "grammar": {
   "title": "Register shifts: professional, courteous and colloquial",
   "summary": "The listener and the channel decide the form: compare professional من از پیشنهاد شما قدردانی می کنم (“I appreciate your offer”) with familiar بهش بگو (“tell him”).",
   "body": [
    "**Professional.** Official Persian often uses a noun with a light verb: از پیشنهاد شما **قدردانی می کنم**, “I appreciate your offer”; پیشنهاد من را با دقت **در نظر بگیرید**, “Consider my offer carefully”. A refusal can open with regret: **متاسفیم، ولی** حق انتشار این اطلاعات را نداریم.",
    "**Courteous.** With a guest, **میل کنید** replaces “eat”: بفرمایید از کیک **میل کنید**. A single respected person who is not present can take a plural verb: آیا می دانید که پدرتان کجا **رفتند**؟ The father is one person, but the verb is plural.",
    "**Spoken but still polite.** Contracted sounds do not by themselves make a sentence impolite. آیا **می‌تونم کمکتون** کنم؟ has spoken forms, but it still addresses the listener as شما. The written equivalents are می‌توانم and کمکتان.",
    "**Spoken and familiar.** Here the تو forms and the contractions come together: می تونستی به من **بگی** که امشب **می ری** بیرون. In **بهش بگو** بعدا بهش زنگ میزنم, بهش stands for به او, and بگو is the command to one friend.",
    "Check two separate things each time: the person you address (تو or شما) and the channel (spoken or written). **وی** for “he” or “she” belongs to formal Persian, as in بهتر است در حضور وی سیگار نکشید."
   ],
   "ex": [
    [
     "من از پیشنهاد شما قدردانی می کنم.",
     "man az pišnahād-e šomā qadrdāni mikonam. — I appreciate your offer. (professional)"
    ],
    [
     "پیشنهاد من را با دقت در نظر بگیرید.",
     "pišnahād-e man rā bā deqqat dar nazar begirid. — Consider my offer carefully. (professional)"
    ],
    [
     "متاسفیم، ولی حق انتشار این اطلاعات را نداریم.",
     "mota'assefim, vali haqq-e entešār-e in ettelā'āt rā nadārim. — We are sorry, but we don't have publishing rights for this information. (official)"
    ],
    [
     "آیا می دانید که پدرتان کجا رفتند؟",
     "āyā midānid ke pedaretān kojā raftand? — Do you know where your father went? (respectful)"
    ],
    [
     "آیا می‌تونم کمکتون کنم؟",
     "āyā mitunam komaketun konam? — Can I help you? (spoken, polite)"
    ],
    [
     "بهش بگو بعدا بهش زنگ میزنم.",
     "beheš begu ba'dan beheš zang mizanam. — Tell him I'll call back later. (spoken, familiar)"
    ]
   ],
   "drills": [
    [
     "Say in Persian: I appreciate your offer. (professional, use قدردانی)",
     [
      "من از پیشنهاد شما قدردانی می کنم.",
      "از پیشنهاد شما قدردانی می کنم."
     ]
    ],
    [
     "Say in Persian: Consider my offer carefully. (to a client)",
     [
      "پیشنهاد من را با دقت در نظر بگیرید."
     ]
    ],
    [
     "Say in Persian: Tell him I'll call him later. (spoken, to a colleague you call تو; use بهش twice)",
     [
      "بهش بگو بعدا بهش زنگ میزنم."
     ]
    ],
    [
     "Say in Persian: Do you know where your father went? (polite, with a respectful plural verb for the father)",
     [
      "آیا می دانید که پدرتان کجا رفتند؟",
      "می دانید که پدرتان کجا رفتند؟"
     ]
    ],
    [
     "Say in Persian: Please help yourself to the cake. (courteous, use میل)",
     [
      "بفرمایید از کیک میل کنید."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A complaint at the office",
   "lines": [
    [
     "A",
     "سلام، آیا می‌تونم کمکتون کنم؟",
     "salām, āyā mitunam komaketun konam? — Hello, can I help you?"
    ],
    [
     "B",
     "قصد کردم رسما شکایت کنم.",
     "qasd kardam rasman šekāyat konam. — I intend to file a formal complaint."
    ],
    [
     "A",
     "بفرمایید بنشینید. ممکن است مشکل را توضیح دهید؟",
     "befarmāyid benešinid. momken ast moškel rā towzih dahid? — Please, have a seat. Could you explain the problem?"
    ],
    [
     "B",
     "سه هفته پیش یک نامه فرستادم، ولی هنوز جوابی نشنیده‌ام.",
     "se hafte piš yek nāme ferestādam, vali hanuz javābi našenide-am. — I sent a letter three weeks ago, but I still haven't heard an answer."
    ],
    [
     "A",
     "متاسفیم. نامه‌ی شما را با دقت بررسی می‌کنیم.",
     "mota'assefim. nāme-ye šomā rā bā deqqat barrasi mikonim. — We are sorry. We will examine your letter carefully."
    ],
    [
     "B",
     "از لطف شما ممنونم.",
     "az lotf-e šomā mamnunam. — Thank you for your kindness."
    ],
    [
     "A",
     "تام زنگ زد؟ بهش بگو بعدا بهش زنگ میزنم.",
     "tām zang zad? beheš begu ba'dan beheš zang mizanam. — Did Tom call? Tell him I'll call him later. (to a colleague)"
    ],
    [
     "C",
     "باشه، بهش می‌گم.",
     "bāše, beheš migam. — OK, I'll tell him."
    ]
   ],
   "qs": [
    {
     "q": "What does B intend to do?",
     "a": [
      "file a formal complaint",
      "complain formally",
      "make a formal complaint"
     ]
    },
    {
     "q": "How long ago did B send the letter?",
     "a": [
      "three weeks ago",
      "three weeks",
      "3 weeks"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "In an email to a business partner you address as شما, thank them for an offer they have made.",
    "criteria": [
     "Uses a professional formula such as قدردانی می‌کنم",
     "Refers to the partner with شما",
     "Avoids spoken contractions such as رو or بهش"
    ],
    "model": [
     "من از پیشنهاد شما قدردانی می کنم.",
     "man az pišnahād-e šomā qadrdāni mikonam. — I appreciate your offer."
    ],
    "evidence": [
     "پیشنهاد من را با دقت در نظر بگیرید.",
     "pišnahād-e man rā bā deqqat dar nazar begirid. — Consider my offer carefully."
    ]
   },
   {
    "prompt": "Your friend at the next desk answers the phone. A mutual friend wants to speak to you, but you are busy. Tell your friend, in spoken Persian, what to say.",
    "criteria": [
     "Uses the familiar command بگو",
     "Uses spoken forms such as بهش"
    ],
    "model": [
     "بهش بگو بعدا بهش زنگ میزنم.",
     "beheš begu ba'dan beheš zang mizanam. — Tell him I’ll call back later."
    ],
    "evidence": [
     "باشه، بهش می‌گم.",
     "bāše, beheš migam. — OK, I’ll tell him."
    ]
   },
   {
    "prompt": "You meet a neighbour you call شما and need to find their elderly father. Ask whether they know where he went, showing respect to both.",
    "criteria": [
     "Addresses the listener with a شما verb: می‌دانید",
     "Uses a plural verb for the father: رفتند",
     "Uses پدرتان, not پدرت"
    ],
    "model": [
     "آیا می دانید که پدرتان کجا رفتند؟",
     "āyā midānid ke pedaretān kojā raftand? — Do you know where your father went?"
    ],
    "evidence": [
     "آیا می‌تونم کمکتون کنم؟",
     "āyā mitunam komaketun konam? — Can I help you?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "سیلی نقد به از حلوای نسیه: proverbs in use",
  "goal": "Understand common proverbs, explain their images and use them at the right moment.",
  "can": [
   "Read the short comparative به از, “better than”",
   "Recognise a proverb that has no verb: نوشدارو بعد از مرگ سهراب",
   "Match a proverb to a situation"
  ],
  "words": [
   [
    "سیلی",
    "slap",
    "n",
    "sili"
   ],
   [
    "نقد",
    "cash, ready (payment)",
    "adj",
    "naqd"
   ],
   [
    "حلوای نسیه",
    "halva (a sweet) on credit",
    "phrase",
    "halvā-ye nesye"
   ],
   [
    "نسیه",
    "on credit",
    "adj",
    "nesye"
   ],
   [
    "مشک",
    "musk",
    "n",
    "mošk"
   ],
   [
    "عطار",
    "perfumer, druggist",
    "n",
    "attār"
   ],
   [
    "نوشدارو",
    "legendary healing medicine, antidote",
    "n",
    "nušdāru"
   ],
   [
    "پیشکشی",
    "given as a present",
    "adj",
    "piškeši"
   ],
   [
    "اسب",
    "horse",
    "n",
    "asb"
   ],
   [
    "محکم کاری",
    "doing a job solidly, taking care",
    "n",
    "mohkam-kāri"
   ],
   [
    "عیب",
    "fault, harm",
    "n",
    "eyb"
   ],
   [
    "مرض",
    "illness",
    "n",
    "maraz"
   ],
   [
    "حکمت",
    "wisdom",
    "n",
    "hekmat"
   ],
   [
    "برق",
    "lightning; electricity",
    "n",
    "barq"
   ],
   [
    "خطر",
    "danger",
    "n",
    "xatar"
   ],
   [
    "ایمان",
    "faith",
    "n",
    "imān"
   ]
  ],
  "grammar": {
   "title": "The grammar of proverbs: به از, missing verbs and general “they”",
   "summary": "In proverbs به can mean “better”: سیلی نقد به از حلوای نسیه, literally “a slap in cash is better than halva on credit”.",
   "body": [
    "Proverbs keep older, shorter forms. In سیلی نقد **به از** حلوای نسیه, the word **به** (beh) is not the preposition “to”; it means “better” (modern بهتر). The sense is close to “A bird in the hand is worth two in the bush”.",
    "Some proverbs have no verb. **نوشدارو بعد از مرگ سهراب**, “the antidote after Sohrab’s death”, is said of help that comes too late. It alludes to the story of Rostam and Sohrab in the Shahnameh. نیم‌طبیب **خطر جان**، نیم‌فقیه **خطر ایمان** also leaves out “is”: a half-trained doctor is a danger to life, a half-trained jurist a danger to faith.",
    "A plural verb without a subject means “people” or “one”: اسب پیشکشی را به دندانش نگاه **نمی کنند**, “One does not look a gift horse in the mouth”.",
    "**آن است که** singles something out: مشک **آن است که** خود ببوید، نه آن که عطار بگوید. Real musk gives off its own scent; it does not need the perfumer’s praise.",
    "You can also make a comparison with **مثل**: زمان **مثل** برق می‌گذرد, “Time flies”, literally “Time passes like lightning”."
   ],
   "ex": [
    [
     "سیلی نقد به از حلوای نسیه.",
     "sili-ye naqd beh az halvā-ye nesye. — A bird in the hand is worth two in the bush."
    ],
    [
     "نوشدارو بعد از مرگ سهراب.",
     "nušdāru ba'd az marg-e sohrāb. — It's too late to shut the barn door after the horse is stolen."
    ],
    [
     "اسب پیشکشی را به دندانش نگاه نمی کنند.",
     "asb-e piškeši rā be dandānaš negāh nemikonand. — One does not look a gift horse in the mouth."
    ],
    [
     "مشک آن است که خود ببوید، نه آن که عطار بگوید.",
     "mošk ān ast ke xod bebuyad, na ān ke attār beguyad. — Good wine needs no bush."
    ],
    [
     "کار از محکم کاری عیب نمی‌کند.",
     "kār az mohkam-kāri eyb nemikonad. — Much caution does no harm."
    ],
    [
     "ترک عادت موجب مرض است.",
     "tark-e ādat mujeb-e maraz ast. — Old habits die hard."
    ]
   ],
   "drills": [
    [
     "Say in Persian: the Persian counterpart of “A bird in the hand is worth two in the bush.”",
     [
      "سیلی نقد به از حلوای نسیه."
     ]
    ],
    [
     "Say in Persian: the proverb with نوشدارو for help that comes too late.",
     [
      "نوشدارو بعد از مرگ سهراب."
     ]
    ],
    [
     "Say in Persian: One does not look a gift horse in the mouth. (use پیشکشی)",
     [
      "اسب پیشکشی را به دندانش نگاه نمی کنند."
     ]
    ],
    [
     "Say in Persian: Much caution does no harm. (use محکم کاری)",
     [
      "کار از محکم کاری عیب نمی‌کند."
     ]
    ],
    [
     "Say in Persian: Old habits die hard. (literally: giving up a habit causes illness)",
     [
      "ترک عادت موجب مرض است."
     ]
    ],
    [
     "Say in Persian: Time flies. (use مثل برق)",
     [
      "زمان مثل برق می‌گذرد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A proverb for everything",
   "lines": [
    [
     "A",
     "یک شرکت به من پیشنهاد کار داده است، ولی حقوقش کم است.",
     "yek šerkat be man pišnahād-e kār dāde ast, vali hoquqaš kam ast. — A company has offered me a job, but the pay is low."
    ],
    [
     "B",
     "سیلی نقد به از حلوای نسیه.",
     "sili-ye naqd beh az halvā-ye nesye. — A bird in the hand is worth two in the bush."
    ],
    [
     "A",
     "دیروز هم دوستم به من یک دوچرخه‌ی قدیمی هدیه داد.",
     "diruz ham dustam be man yek dočarxe-ye qadimi hediye dād. — And yesterday my friend gave me an old bicycle as a present."
    ],
    [
     "B",
     "اسب پیشکشی را به دندانش نگاه نمی کنند.",
     "asb-e piškeši rā be dandānaš negāh nemikonand. — One does not look a gift horse in the mouth."
    ],
    [
     "A",
     "من قرارداد را سه بار خواندم.",
     "man qarārdād rā se bār xāndam. — I read the contract three times."
    ],
    [
     "B",
     "کار از محکم کاری عیب نمی‌کند.",
     "kār az mohkam-kāri eyb nemikonad. — Much caution does no harm."
    ],
    [
     "A",
     "تو برای همه چیز یک ضرب المثل داری!",
     "to barāye hame čiz yek zarb-ol-masal dāri! — You have a proverb for everything!"
    ],
    [
     "B",
     "ضرب المثل‌ها پر از حکمت هستند.",
     "zarb-ol-masalhā por az hekmat hastand. — Proverbs are full of wisdom."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the job offer?",
     "a": [
      "the pay is low",
      "low pay",
      "low salary"
     ]
    },
    {
     "q": "How many times did A read the contract?",
     "a": [
      "three times",
      "three",
      "3"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "افزایش یافته است: describing data and trends",
  "goal": "Describe figures, shares and changes over time precisely.",
  "can": [
   "Report a rise or a fall with افزایش / کاهش یافتن",
   "Give shares with درصد از and estimates with حدود and تخمین زدن",
   "Describe a continuing change with در حال … شدن"
  ],
  "words": [
   [
    "درصد",
    "percent",
    "n",
    "darsad"
   ],
   [
    "افزایش",
    "increase",
    "n",
    "afzāyeš"
   ],
   [
    "کاهش",
    "decrease",
    "n",
    "kāheš"
   ],
   [
    "جمعیت",
    "population; crowd",
    "n",
    "jam'iyat"
   ],
   [
    "تعداد",
    "number (of)",
    "n",
    "te'dād"
   ],
   [
    "تخمین",
    "estimate",
    "n",
    "taxmin"
   ],
   [
    "بیکار",
    "unemployed",
    "adj",
    "bikār"
   ],
   [
    "شاغل",
    "employed",
    "adj",
    "šāqel"
   ],
   [
    "اقتصاد",
    "economy",
    "n",
    "eqtesād"
   ],
   [
    "آمار",
    "statistics",
    "n",
    "āmār"
   ],
   [
    "حدود",
    "about, approximately",
    "prep",
    "hodud-e"
   ],
   [
    "تقریباً",
    "nearly, approximately",
    "adv",
    "taqriban"
   ],
   [
    "چشمگیر",
    "striking, considerable",
    "adj",
    "češmgir"
   ],
   [
    "تقاضا",
    "demand",
    "n",
    "taqāzā"
   ],
   [
    "منعکس",
    "reflected",
    "adj",
    "mon'akes"
   ],
   [
    "دو برابر",
    "double, twice as much",
    "phrase",
    "do barābar"
   ]
  ],
  "grammar": {
   "title": "Describing data: افزایش یافتن، کاهش یافتن، درصد",
   "summary": "A trend up to now is in the present perfect: تعداد ژاپنی هایی که نان می خورند افزایش یافته است.",
   "body": [
    "**افزایش یافتن** means “to increase” and **کاهش یافتن** “to decrease”. Yāftan is literally “to find”. A trend that has led to the present is put in the present perfect: تعداد ژاپنی هایی که نان می خورند **افزایش یافته است**.",
    "In this example the number itself has risen, so the verb is singular, **یافته است**, although the people (ژاپنی هایی که … می خورند) are plural.",
    "A change in progress is **در حال** + infinitive + است: جمعیت این کشور **در حال کم شدن است**, “The population of this country is diminishing”.",
    "Shares can use **درصد از**: **هجده درصد از مردم** ونزوئلا بیکار **هستند**. The people are meant, so the verb is plural. (The figure comes from the source text and is not a current one.)",
    "For estimates, use **تخمین زدن** with را: پلیس **جمعیت معترضان را** 6500 **نفر تخمین زده است**. People are counted with **نفر**."
   ],
   "ex": [
    [
     "تعداد ژاپنی هایی که نان می خورند افزایش یافته است.",
     "te'dād-e žāponihāyi ke nān mixorand afzāyeš yāfte ast. — The number of Japanese who live on bread has increased."
    ],
    [
     "جمعیت این کشور در حال کم شدن است.",
     "jam'iyat-e in kešvar dar hāl-e kam šodan ast. — The population of this country is diminishing."
    ],
    [
     "هجده درصد از مردم ونزوئلا بیکار هستند و اکثر آنهایی که شاغل هستند در اقتصاد غیررسمی کار می‌کنند.",
     "hejdah darsad az mardom-e venezuelā bikār hastand va aksar-e ānhāyi ke šāqel hastand dar eqtesād-e qeyr-e rasmi kār mikonand. — Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "در برلین، پلیس جمعیت معترضان را 6500 نفر تخمین زده است.",
     "dar berlin, polis jam'iyat-e mo'tarezān rā šeš hezār-o pānsad nafar taxmin zade ast. — In Berlin, police estimated 6,500 protestors."
    ],
    [
     "قیمت تقاضا را منعکس می‌کند.",
     "qeymat taqāzā rā mon'akes mikonad. — Price reflects demand."
    ],
    [
     "با دانستن، شک افزایش می‌یابد.",
     "bā dānestan, šak afzāyeš miyābad. — With knowledge, doubt grows."
    ]
   ],
   "drills": [
    [
     "Say in Persian: The population of this country is diminishing. (use در حال and کم)",
     [
      "جمعیت این کشور در حال کم شدن است."
     ]
    ],
    [
     "Say in Persian: Price reflects demand.",
     [
      "قیمت تقاضا را منعکس می‌کند."
     ]
    ],
    [
     "Say in Persian: The number of Japanese who eat bread has increased.",
     [
      "تعداد ژاپنی هایی که نان می خورند افزایش یافته است."
     ]
    ],
    [
     "Say in Persian: With knowledge, doubt grows. (use دانستن and افزایش)",
     [
      "با دانستن، شک افزایش می‌یابد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Discussing the figures",
   "lines": [
    [
     "A",
     "آمار جدید را دیدی؟",
     "āmār-e jadid rā didi? — Have you seen the new statistics?"
    ],
    [
     "B",
     "بله. جمعیت این کشور در حال کم شدن است.",
     "bale. jam'iyat-e in kešvar dar hāl-e kam šodan ast. — Yes. The population of this country is diminishing."
    ],
    [
     "A",
     "ولی جمعیت شهر ما افزایش یافته است.",
     "vali jam'iyat-e šahr-e mā afzāyeš yāfte ast. — But the population of our city has increased."
    ],
    [
     "B",
     "درست است. حدود ده درصد در پنج سال.",
     "dorost ast. hodud-e dah darsad dar panj sāl. — That's right. About ten percent in five years."
    ],
    [
     "A",
     "به همین دلیل خانه‌ها گران‌تر شده‌اند.",
     "be hamin dalil xānehā gerāntar šode-and. — For this reason houses have become more expensive."
    ],
    [
     "B",
     "قیمت تقاضا را منعکس می‌کند.",
     "qeymat taqāzā rā mon'akes mikonad. — Price reflects demand."
    ],
    [
     "A",
     "و تعداد افراد بیکار؟",
     "va te'dād-e afrād-e bikār? — And the number of unemployed people?"
    ],
    [
     "B",
     "تقریباً تغییر نکرده است.",
     "taqriban taqyir nakarde ast. — It has hardly changed."
    ]
   ],
   "qs": [
    {
     "q": "By how much has the city's population grown in five years?",
     "a": [
      "about ten percent",
      "ten percent",
      "10%",
      "10 percent"
     ]
    },
    {
     "q": "What has hardly changed?",
     "a": [
      "the number of unemployed people",
      "unemployment",
      "the number of unemployed"
     ]
    }
   ]
  },
  "text": {
   "title": "شهر ما در بیست سال (an invented city)",
   "kind": "Article",
   "paras": [
    [
     "بیست سال پیش، جمعیت شهر ما حدود صد هزار نفر بود. امروز این تعداد به دویست هزار نفر رسیده است، یعنی جمعیت شهر دو برابر شده است.",
     "bist sāl piš, jam'iyat-e šahr-e mā hodud-e sad hezār nafar bud. emruz in te'dād be devist hezār nafar reside ast, ya'ni jam'iyat-e šahr do barābar šode ast. — Twenty years ago, the population of our city was about a hundred thousand. Today this number has reached two hundred thousand; that is, the city's population has doubled."
    ],
    [
     "تعداد ماشین‌ها نیز به طور چشمگیری افزایش یافته است. در مقابل، تعداد افرادی که پیاده به سر کار می‌روند از چهل درصد به بیست درصد کاهش یافته است.",
     "te'dād-e māšinhā niz be towr-e češmgiri afzāyeš yāfte ast. dar moqābel, te'dād-e afrādi ke piyāde be sar-e kār miravand az čehel darsad be bist darsad kāheš yāfte ast. — The number of cars has also increased considerably. By contrast, the number of people who walk to work has fallen from forty percent to twenty percent."
    ],
    [
     "البته این آمار همه چیز را نشان نمی‌دهد. تقریباً نیمی از مردم می‌گویند که اتوبوس‌ها بهتر شده‌اند، اما هنوز کافی نیستند.",
     "albatte in āmār hame čiz rā nešān nemidahad. taqriban nimi az mardom miguyand ke otobushā behtar šode-and, ammā hanuz kāfi nistand. — Of course, these statistics do not show everything. Nearly half of the people say that the buses have improved, but there are still not enough of them."
    ]
   ],
   "qs": [
    {
     "q": "How has the city's population changed in twenty years?",
     "a": [
      "it has doubled",
      "doubled"
     ]
    },
    {
     "q": "What share of people walk to work now?",
     "a": [
      "twenty percent",
      "20 percent",
      "20%"
     ]
    },
    {
     "q": "What do nearly half of the people say about the buses?",
     "a": [
      "they have improved",
      "they are better but not enough"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "محسوب می‌شود، عبارت است از: defining and classifying",
  "goal": "Define terms and place things in categories in academic prose.",
  "can": [
   "Define a term with عبارت است از",
   "List members of a group with عبارتند از",
   "Classify with محسوب می‌شود and report a view with تلقی شده است"
  ],
  "words": [
   [
    "محسوب",
    "counted, considered (as)",
    "adj",
    "mahsub"
   ],
   [
    "تلقی",
    "regarding, interpretation",
    "n",
    "talaqqi"
   ],
   [
    "عبارت است از",
    "consists in, is defined as",
    "phrase",
    "ebārat ast az"
   ],
   [
    "عبارتند از",
    "are (the following)",
    "phrase",
    "ebāratand az"
   ],
   [
    "مواجهه",
    "facing, dealing with",
    "n",
    "movājehe"
   ],
   [
    "مؤثر",
    "effective",
    "adj",
    "mo'asser"
   ],
   [
    "رقابت",
    "competition",
    "n",
    "reqābat"
   ],
   [
    "مجموعه‌ای",
    "a collection, a set",
    "n",
    "majmu'e'i"
   ],
   [
    "موجودات زنده",
    "living beings",
    "phrase",
    "mowjudāt-e zende"
   ],
   [
    "گونه",
    "species, kind",
    "n",
    "gune"
   ],
   [
    "مشخص",
    "specific, definite",
    "adj",
    "mošaxxas"
   ],
   [
    "استخدام",
    "employment, hiring",
    "n",
    "estexdām"
   ],
   [
    "خدمات",
    "services",
    "n",
    "xadamāt"
   ],
   [
    "گردشگری",
    "tourism",
    "n",
    "gardešgari"
   ],
   [
    "عناصر",
    "elements",
    "n",
    "anāsor"
   ],
   [
    "فلز",
    "metal",
    "n",
    "felez"
   ]
  ],
  "grammar": {
   "title": "Defining and classifying: عبارت است از، محسوب می‌شود",
   "summary": "X محسوب می‌شود means “X is considered to be …”: مواجهه‌ی مؤثر با مسئله‌ی رقابت بخش مهمی از زندگی محسوب می‌شود.",
   "body": [
    "A formal definition has the term first, then **عبارت است از**, then the general class, then the details: جمعیت **عبارت است از** مجموعه‌ای از موجودات زنده یک گونه خاص در داخل یک منطقه جغرافیایی مشخص.",
    "For a list, use the plural **عبارتند از**: بزرگ‌ترین بخش‌های استخدام **عبارتند از** خدمات حرفه‌ای، دولتی، مالی، تجاری و گردشگری.",
    "**محسوب شدن** classifies. The category stands directly before it, without “as”: عناصری مانند کلسیم و پتاسیم **فلز محسوب می‌شوند**, “Elements like calcium and potassium are considered metals”.",
    "**تلقی شدن** means “to be regarded as” and reports how people see something: سفر کردن به گذشته مسئله ای غیر ممکن **تلقی شده است**, “It is considered impossible to travel back to the past”."
   ],
   "ex": [
    [
     "مواجهه‌ی مؤثر با مسئله‌ی رقابت بخش مهمی از زندگی محسوب می‌شود.",
     "movājehe-ye mo'asser bā mas'ale-ye reqābat baxš-e mohemmi az zendegi mahsub mišavad. — Effectively dealing with competition is an important part of life."
    ],
    [
     "سفر کردن به گذشته مسئله ای غیر ممکن تلقی شده است.",
     "safar kardan be gozašte mas'ale'i qeyr-e momken talaqqi šode ast. — It is considered impossible to travel back to the past."
    ],
    [
     "جمعیت عبارت است از مجموعه‌ای از موجودات زنده یک گونه خاص در داخل یک منطقه جغرافیایی مشخص.",
     "jam'iyat ebārat ast az majmu'e'i az mowjudāt-e zende-ye yek gune-ye xāss dar dāxel-e yek mantaqe-ye joqrāfiyāyi-ye mošaxxas. — A population is the collection of organisms of a particular species within a given geographic area."
    ],
    [
     "بزرگ‌ترین بخش‌های استخدام عبارتند از خدمات حرفه‌ای، دولتی، مالی، تجاری و گردشگری.",
     "bozorgtarin baxšhā-ye estexdām ebāratand az xadamāt-e herfe'i, dowlati, māli, tejāri va gardešgari. — The largest employment sectors are professional services, government, finance, trade, and tourism."
    ],
    [
     "عناصری مانند کلسیم و پتاسیم فلز محسوب می‌شوند. البته فلزهایی نظیر نقره و طلا نیز وجود دارند.",
     "anāsori mānand-e kalsiyom va potāsiyom felez mahsub mišavand. albatte felezhāyi nazir-e noqre va talā niz vojud dārand. — Elements like calcium and potassium are considered metals. Of course, there are also metals like silver and gold."
    ]
   ],
   "drills": [
    [
     "Say in Persian: It is considered impossible to travel back to the past. (use سفر کردن and تلقی شده است)",
     [
      "سفر کردن به گذشته مسئله ای غیر ممکن تلقی شده است."
     ]
    ],
    [
     "Say in Persian: Gold is considered a metal. (use محسوب)",
     [
      "طلا فلز محسوب می‌شود."
     ]
    ],
    [
     "Say in Persian: Elements like calcium and potassium are considered metals. (use عناصری مانند)",
     [
      "عناصری مانند کلسیم و پتاسیم فلز محسوب می‌شوند."
     ]
    ],
    [
     "Say in Persian: How do you define “population”? (polite; use چگونه and تعریف)",
     [
      "چگونه «جمعیت» را تعریف می کنید؟"
     ]
    ],
    [
     "Say in Persian: The heart is a muscle. (a plain classification with است)",
     [
      "قلب یک عضله است."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Preparing for an exam",
   "lines": [
    [
     "A",
     "چگونه «جمعیت» را تعریف می کنید؟",
     "čegune «jam'iyat» rā ta'rif mikonid? — How do you define “population”?"
    ],
    [
     "B",
     "جمعیت عبارت است از مجموعه‌ای از موجودات زنده یک گونه خاص.",
     "jam'iyat ebārat ast az majmu'e'i az mowjudāt-e zende-ye yek gune-ye xāss. — A population is a collection of living beings of one particular species."
    ],
    [
     "A",
     "در یک منطقه مشخص؟",
     "dar yek mantaqe-ye mošaxxas? — In a specific area?"
    ],
    [
     "B",
     "بله، در داخل یک منطقه جغرافیایی مشخص.",
     "bale, dar dāxel-e yek mantaqe-ye joqrāfiyāyi-ye mošaxxas. — Yes, within a specific geographic area."
    ],
    [
     "A",
     "خوب است. آیا کلسیم فلز محسوب می‌شود؟",
     "xub ast. āyā kalsiyom felez mahsub mišavad? — Good. Is calcium considered a metal?"
    ],
    [
     "B",
     "بله، عناصری مانند کلسیم و پتاسیم فلز محسوب می‌شوند.",
     "bale, anāsori mānand-e kalsiyom va potāsiyom felez mahsub mišavand. — Yes, elements like calcium and potassium are considered metals."
    ],
    [
     "A",
     "و قلب چیست؟",
     "va qalb čist? — And what is the heart?"
    ],
    [
     "B",
     "قلب یک عضله است.",
     "qalb yek azole ast. — The heart is a muscle."
    ]
   ],
   "qs": [
    {
     "q": "Which word does B define first?",
     "a": [
      "population"
     ]
    },
    {
     "q": "Which two elements does B mention?",
     "a": [
      "calcium and potassium"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "آنقدر … که، مگر اینکه، به شرط آنکه: long sentences",
  "goal": "Build and follow long sentences that state a result, a condition or a known reason.",
  "can": [
   "Express degree and result with آنقدر / به قدری … که",
   "Limit a statement with مگر اینکه and به شرط آنکه + subjunctive",
   "Open with a known reason: از آنجایی که …"
  ],
  "words": [
   [
    "آنقدر",
    "so much, so",
    "adv",
    "ānqadr"
   ],
   [
    "به قدری",
    "to such a degree",
    "phrase",
    "be qadri"
   ],
   [
    "مگر اینکه",
    "unless",
    "conj",
    "magar inke"
   ],
   [
    "به شرط آنکه",
    "provided that",
    "conj",
    "be šart-e ānke"
   ],
   [
    "از آنجایی که",
    "since, given that",
    "conj",
    "az ānjāyi ke"
   ],
   [
    "بیمار",
    "ill; patient",
    "adj",
    "bimār"
   ],
   [
    "جذب",
    "absorption (جذب … شدن: to be absorbed in)",
    "n",
    "jazb"
   ],
   [
    "عقاید",
    "beliefs, ideas",
    "n",
    "aqāyed"
   ],
   [
    "احمقانه",
    "stupid, foolish",
    "adj",
    "ahmaqāne"
   ],
   [
    "روشنفکران",
    "intellectuals",
    "n",
    "rowšanfekrān"
   ],
   [
    "باور",
    "belief",
    "n",
    "bāvar"
   ],
   [
    "پی بردن",
    "to realise, to find out",
    "v",
    "pey bordan"
   ],
   [
    "قول",
    "promise",
    "n",
    "qowl"
   ],
   [
    "پر",
    "full",
    "adj",
    "por"
   ],
   [
    "توصیه",
    "recommendation, advice",
    "n",
    "towsiye"
   ],
   [
    "تهیه",
    "obtaining, preparing",
    "n",
    "tahiyye"
   ]
  ],
  "grammar": {
   "title": "Degree, condition and given reason",
   "summary": "Degree and result form one sentence: تام به قدری جذب کارش شده بود که یادش می‌رفت غذا بخورد (“Tom got so absorbed in his work that he forgot to eat”).",
   "body": [
    "**آنقدر … که** and **به قدری … که** measure a degree by its result, and **که** opens the result: بعضی عقاید **آنقدر** احمقانه هستند **که** فقط روشنفکران آنها را باور دارند. The result is presented as a fact here, so its verb is in the indicative.",
    "**مگر اینکه** (“unless”) takes the subjunctive: شما هرگز پی به ارزش چیزی نمی‌برید **مگر اینکه** آن را از دست **بدهید**. The verb after مگر اینکه is positive here, as after English “unless”.",
    "**به شرط آنکه** (“provided that”) also takes the subjunctive: می‌توانی بروی بیرون، **به شرط آنکه** قول **بدهی** تا ساعت 11 بر گردی.",
    "**از آنجایی که** opens a sentence with a reason that is already accepted, and the main point follows: **از آنجایی که** اتوبوس‌های بین منطقه‌ای اغلب پر **هستند**، توصیه می‌شود که از چند روز قبل بلیط تهیه شود. The reason is in the indicative.",
    "When you read a long sentence, find the linking word first, then the verb of each half. Persian verbs usually come at the end of their clause, so each verb helps to show where a half closes."
   ],
   "ex": [
    [
     "تام به قدری جذب کارش شده بود که یادش می‌رفت غذا بخورد.",
     "tām be qadri jazb-e kāraš šode bud ke yādaš miraft qazā boxorad. — Tom got so absorbed in his work that he forgot to eat."
    ],
    [
     "بعضی عقاید آنقدر احمقانه هستند که فقط روشنفکران آنها را باور دارند.",
     "ba'zi aqāyed ānqadr ahmaqāne hastand ke faqat rowšanfekrān ānhā rā bāvar dārand. — Some ideas are so stupid that only intellectuals believe them."
    ],
    [
     "شما هرگز پی به ارزش چیزی نمی‌برید مگر اینکه آن را از دست بدهید.",
     "šomā hargez pey be arzeš-e čizi nemibarid magar inke ān rā az dast bedehid. — You never realise the value of something unless you lose it."
    ],
    [
     "می‌توانی بروی بیرون، به شرط آنکه قول بدهی تا ساعت 11 بر گردی.",
     "mitavāni beravi birun, be šart-e ānke qowl bedehi tā sā'at-e yāzdah bargardi. — You can go out, as long as you promise to be back by 11 o'clock."
    ],
    [
     "از آنجایی که اتوبوس‌های بین منطقه‌ای اغلب پر هستند،‌ توصیه می‌شود که از چند روز قبل بلیط تهیه شود.",
     "az ānjāyi ke otobushā-ye beyn-e mantaqe'i aqlab por hastand, towsiye mišavad ke az čand ruz qabl belit tahiyye šavad. — As the inter-district buses are often full, it is advisable to purchase a ticket a few days in advance."
    ]
   ],
   "drills": [
    [
     "Say in Persian: You never realise the value of something unless you lose it. (use شما, پی and مگر اینکه)",
     [
      "شما هرگز پی به ارزش چیزی نمی‌برید مگر اینکه آن را از دست بدهید."
     ]
    ],
    [
     "Say in Persian: Tom got so absorbed in his work that he forgot to eat. (use به قدری and یادش می‌رفت)",
     [
      "تام به قدری جذب کارش شده بود که یادش می‌رفت غذا بخورد."
     ]
    ],
    [
     "Say in Persian: You can go out, provided that you promise to be back by 11. (to a friend; use به شرط آنکه)",
     [
      "می‌توانی بروی بیرون، به شرط آنکه قول بدهی تا ساعت 11 بر گردی."
     ]
    ],
    [
     "Say in Persian: Some ideas are so stupid that only intellectuals believe them. (use آنقدر)",
     [
      "بعضی عقاید آنقدر احمقانه هستند که فقط روشنفکران آنها را باور دارند."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "May I go out tonight?",
   "lines": [
    [
     "A",
     "مادر، می‌توانم امشب بروم بیرون؟",
     "mādar, mitavānam emšab beravam birun? — Mother, may I go out tonight?"
    ],
    [
     "B",
     "می‌توانی بروی بیرون، به شرط آنکه قول بدهی تا ساعت 11 بر گردی.",
     "mitavāni beravi birun, be šart-e ānke qowl bedehi tā sā'at-e yāzdah bargardi. — You can go out, as long as you promise to be back by 11 o'clock."
    ],
    [
     "A",
     "قول می‌دهم. پدر هم می‌آید؟",
     "qowl midaham. pedar ham miāyad? — I promise. Is Father coming too?"
    ],
    [
     "B",
     "نه، او آنقدر کار دارد که وقت ندارد غذا بخورد.",
     "na, u ānqadr kār dārad ke vaqt nadārad qazā boxorad. — No, he has so much work that he has no time to eat."
    ],
    [
     "A",
     "بیمار می‌شود، مگر اینکه استراحت کند.",
     "bimār mišavad, magar inke esterāhat konad. — He'll get ill unless he rests."
    ],
    [
     "B",
     "حق با تو است. شب چطور برمی‌گردی؟",
     "haq bā to ast. šab četowr barmigardi? — You're right. How will you come back at night?"
    ],
    [
     "A",
     "از آنجایی که اتوبوس‌ها شب پر هستند، با تاکسی برمی‌گردم.",
     "az ānjāyi ke otobushā šab por hastand, bā tāksi barmigardam. — Since the buses are full at night, I'll come back by taxi."
    ]
   ],
   "qs": [
    {
     "q": "On what condition may A go out?",
     "a": [
      "A must promise to be back by 11",
      "to be back by 11",
      "back by eleven"
     ]
    },
    {
     "q": "Why will A take a taxi?",
     "a": [
      "the buses are full at night",
      "because the buses are full"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "این امر، چنین، با این حال: linking sentences in a text",
  "goal": "Connect sentences and paragraphs without repeating yourself.",
  "can": [
   "Refer back to a whole idea with این امر and این موضوع",
   "Replace words with چنین and این کار",
   "Add and contrast with علاوه بر … نیز and با این حال"
  ],
  "words": [
   [
    "چنین",
    "such, like this",
    "adj",
    "čonin"
   ],
   [
    "این امر",
    "this matter, this fact (formal)",
    "phrase",
    "in amr"
   ],
   [
    "این موضوع",
    "this subject, this matter",
    "phrase",
    "in mowzu'"
   ],
   [
    "با این حال",
    "nevertheless, however",
    "phrase",
    "bā in hāl"
   ],
   [
    "علاوه بر",
    "in addition to",
    "prep",
    "alāve bar"
   ],
   [
    "نیز",
    "also (formal)",
    "adv",
    "niz"
   ],
   [
    "شکیبائی",
    "patience (literary)",
    "n",
    "šakibā'i"
   ],
   [
    "فراوان",
    "abundant, plenty of",
    "adj",
    "farāvān"
   ],
   [
    "فشار",
    "pressure",
    "n",
    "fešār"
   ],
   [
    "یخ",
    "ice",
    "n",
    "yax"
   ],
   [
    "شرایط",
    "conditions",
    "n",
    "šarāyet"
   ],
   [
    "مانع",
    "obstacle",
    "n",
    "māne'"
   ],
   [
    "تلاش",
    "effort, attempt",
    "n",
    "talāš"
   ],
   [
    "نجات",
    "rescue",
    "n",
    "nejāt"
   ],
   [
    "فقیر",
    "poor",
    "adj",
    "faqir"
   ],
   [
    "پایدار",
    "stable, lasting",
    "adj",
    "pāydār"
   ],
   [
    "کسانی که",
    "those who",
    "phrase",
    "kasāni ke"
   ]
  ],
  "grammar": {
   "title": "Cohesion: reference, substitution and linking",
   "summary": "چنین points back to what was just described: چنین کاری شکیبائی فراوانی را می طلبد means “Such work requires a lot of patience.”",
   "body": [
    "**این امر** (“this matter”) sums up the whole previous sentence in formal prose: یخچال‌های طبیعی پایدار نیستند و در کوه پایین می‌روند. **این امر** موجب بروز ترک … می‌شود, “The glaciers are not stable, but flow down the mountain. This will cause cracks …”. **این موضوع** can do the same job.",
    "**چنین** + noun + **-i** means “such a …”: **چنین کاری** شکیبائی فراوانی را می طلبد; من هم **چنین داستانی** شنیده‌ام. It lets you avoid repeating a description.",
    "**این کار** with انجام دادن stands for an action already named: کسانی که می خواهند بمانند، می توانند **این کار را انجام دهند**, “Those who want to remain may do so”.",
    "To add a point in formal style, pair **علاوه بر** with **نیز**: **علاوه بر** فشار یخ، شرایط آب و هوایی بد **نیز** مانع از تلاش‌ها برای نجات شده است. Here نیز follows the new item.",
    "**با این حال** marks a contrast with what came before: مطمئنا او مرد فقیری است **با این حال**، او شاد است, “He is poor, to be sure, but he is happy”."
   ],
   "ex": [
    [
     "چنین کاری شکیبائی فراوانی را می طلبد.",
     "čonin kāri šakibā'i-ye farāvāni rā mitalabad. — Such work requires a lot of patience."
    ],
    [
     "من هم چنین داستانی شنیده‌ام.",
     "man ham čonin dāstāni šenide-am. — I've also heard such a story."
    ],
    [
     "کسانی که می خواهند بمانند، می توانند این کار را انجام دهند.",
     "kasāni ke mixāhand bemānand, mitavānand in kār rā anjām dahand. — Those who want to remain may do so."
    ],
    [
     "علاوه بر فشار یخ،‌ شرایط آب و هوایی بد نیز مانع از تلاش‌ها برای نجات شده است.",
     "alāve bar fešār-e yax, šarāyet-e āb-o havāyi-ye bad niz māne' az talāšhā barāye nejāt šode ast. — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "مطمئنا او مرد فقیری است با این حال، او شاد است.",
     "motma'ennan u mard-e faqiri ast bā in hāl, u šād ast. — He is poor, to be sure, but he is happy."
    ]
   ],
   "drills": [
    [
     "Say in Persian: Such work requires a lot of patience. (use شکیبائی and می طلبد)",
     [
      "چنین کاری شکیبائی فراوانی را می طلبد."
     ]
    ],
    [
     "Say in Persian: I've also heard such a story.",
     [
      "من هم چنین داستانی شنیده‌ام."
     ]
    ],
    [
     "Say in Persian: Those who want to remain may do so.",
     [
      "کسانی که می خواهند بمانند، می توانند این کار را انجام دهند."
     ]
    ],
    [
     "Say in Persian: Why did you say such a thing? (to a friend; start with برای چه)",
     [
      "برای چه چنین چیزی گفتی؟"
     ]
    ],
    [
     "Say in Persian: He is a poor man, to be sure; nevertheless, he is happy. (start with مطمئنا)",
     [
      "مطمئنا او مرد فقیری است با این حال، او شاد است."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Editing an article",
   "lines": [
    [
     "A",
     "مقاله‌ی من را خواندی؟",
     "maqāle-ye man rā xāndi? — Did you read my article?"
    ],
    [
     "B",
     "بله، خوب است. با این حال، یک مشکل دارد.",
     "bale, xub ast. bā in hāl, yek moškel dārad. — Yes, it's good. Nevertheless, it has a problem."
    ],
    [
     "A",
     "برای چه چنین چیزی گفتی؟",
     "barāye če čonin čizi gofti? — Why did you say such a thing?"
    ],
    [
     "B",
     "چون یک کلمه را ده بار نوشته‌ای. از «این امر» یا «این موضوع» استفاده کن.",
     "čon yek kalame rā dah bār nevešte-i. az «in amr» yā «in mowzu'» estefāde kon. — Because you have written one word ten times. Use “this matter” or “this subject”."
    ],
    [
     "A",
     "درست است. باید مقاله را دوباره بنویسم.",
     "dorost ast. bāyad maqāle rā dobāre benevisam. — That's right. I have to write the article again."
    ],
    [
     "B",
     "چنین کاری شکیبائی فراوانی را می طلبد.",
     "čonin kāri šakibā'i-ye farāvāni rā mitalabad. — Such work requires a lot of patience."
    ],
    [
     "A",
     "با این حال، من این کار را انجام می‌دهم.",
     "bā in hāl, man in kār rā anjām midaham. — Nevertheless, I'll do it."
    ]
   ],
   "qs": [
    {
     "q": "What is the problem with the article?",
     "a": [
      "one word is repeated",
      "a word is written ten times",
      "repetition"
     ]
    },
    {
     "q": "What does A have to do?",
     "a": [
      "write the article again",
      "rewrite the article",
      "rewrite it"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short article (120–150 words) about a change in your town or your work. Link the sentences with reference words so that you never repeat a whole phrase, add a second point formally, and end with a contrast.",
   "sub": "این امر or این موضوع for a whole idea, one چنین + noun, علاوه بر … نیز for addition and با این حال for contrast.",
   "use": [
    "این امر",
    "علاوه بر",
    "با این حال",
    "چنین"
   ],
   "model": [
    "در سال‌های گذشته تعداد ماشین‌ها در شهر ما افزایش یافته است. این امر باعث ترافیک زیادی شده است، به طوری که گاهی رسیدن به محل کار بیش از یک ساعت طول می‌کشد. علاوه بر ترافیک، هوای آلوده نیز یک مشکل بزرگ است. این موضوع به ویژه برای کودکان و افراد مسن خطرناک است. بعضی از مردم پیشنهاد می‌کنند که مرکز شهر برای ماشین‌ها بسته شود و تعداد اتوبوس‌ها بیشتر شود. چنین کاری صبر زیادی می‌خواهد، زیرا بسیاری از مردم به ماشین خود عادت کرده‌اند. صاحبان مغازه‌ها نیز نگران هستند که مشتریان خود را از دست بدهند. با این حال، کسانی که در مرکز شهر زندگی می‌کنند با این پیشنهاد موافق هستند. آنها می‌گویند خیابانی که در آن بتوان راحت قدم زد، برای همه بهتر است.",
    "Each sentence picks up the one before it: این امر sums up the rise, چنین کاری replaces the proposal, and با این حال turns to the opposite view."
   ]
  }
 }
]);
