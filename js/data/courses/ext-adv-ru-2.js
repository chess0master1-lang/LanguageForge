import { advBlock } from './_adv.js';

// Russian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RU_2 = advBlock('ru', 34, [
 {
  "level": "A1",
  "title": "Wanting, loving, needing: хочу, люблю, надо",
  "goal": "Say what you want, love and need in short Russian sentences.",
  "can": [
   "Say Я хочу ещё and Я люблю её with the verb before or after the object.",
   "Say Мне это надо and Ты нужен мне for needs.",
   "Say Мы нуждаемся в вас when a group needs someone."
  ],
  "words": [
   [
    "хочу",
    "I want",
    "v",
    "khochu"
   ],
   [
    "ещё",
    "more",
    "adv",
    "ješčó"
   ],
   [
    "яйца",
    "eggs",
    "n",
    "yaytsa"
   ],
   [
    "люблю",
    "I love",
    "v",
    "lyublyu"
   ],
   [
    "обожаю",
    "I adore",
    "v",
    "obozhayu"
   ],
   [
    "нужен",
    "needed (masculine)",
    "adj",
    "nuzhen"
   ],
   [
    "мне",
    "to me; me",
    "pron",
    "mne"
   ],
   [
    "нуждаемся",
    "we need",
    "v",
    "nuzhdayemsya"
   ],
   [
    "вас",
    "you (formal or plural)",
    "pron",
    "vas"
   ]
  ],
  "grammar": {
   "title": "Wants, loves and needs",
   "summary": "Я хочу ещё. (Ya khochu yeshchyo.) means I want more.",
   "body": [
    "To say what you want, use **хочу** and name the thing: **Я хочу ещё.** (I want more) and **Я хочу яйца.** (I want eggs). The thing wanted follows the verb.",
    "**Люблю** works the same way, and the word order is free: **Я люблю её.** and **Я её люблю.** both mean I love her. The pronoun **её** is the object, so it stays the same in both orders.",
    "Needs are said with the person in the dative: **Мне это надо.** (I need it). With a person as the thing needed, the person is the subject and **нужен** agrees with it: **Ты нужен мне.** (I need you).",
    "A group can say **Мы нуждаемся в вас.** (We need you): the verb **нуждаемся** takes **в** and the person needed."
   ],
   "ex": [
    [
     "Я хочу ещё.",
     "Ya khochu yeshchyo. — I want more."
    ],
    [
     "Я хочу яйца.",
     "Ya khochu yaytsa. — I want eggs."
    ],
    [
     "Я люблю её.",
     "Ya lyublyu yeyo. — I love her."
    ],
    [
     "Я её люблю.",
     "Ya yeyo lyublyu. — I love her."
    ],
    [
     "Мне это надо.",
     "Mne eto nado. — I need it."
    ],
    [
     "Ты нужен мне.",
     "Ty nuzhen mne. — I need you."
    ],
    [
     "Мы нуждаемся в вас.",
     "My nuzhdayemsya v vas. — We need you."
    ]
   ],
   "drills": [
    [
     "Say in Russian: I want more.",
     [
      "Я хочу ещё."
     ]
    ],
    [
     "Say in Russian: I love her.",
     [
      "Я люблю её.",
      "Я её люблю."
     ]
    ],
    [
     "Say in Russian: I need it.",
     [
      "Мне это надо."
     ]
    ],
    [
     "Say in Russian: I need you (to one person).",
     [
      "Ты нужен мне."
     ]
    ],
    [
     "Say in Russian: We need you.",
     [
      "Мы нуждаемся в вас."
     ]
    ],
    [
     "Say in Russian: I want eggs.",
     [
      "Я хочу яйца."
     ]
    ]
   ],
   "mistake": [
    "Я надо это.",
    "Мне это надо.",
    "The person who needs goes in the dative (мне), not the nominative я."
   ]
  },
  "dialogue": {
   "title": "What do you need?",
   "lines": [
    [
     "A",
     "Кто это?",
     "Kto eto? — Who is it?"
    ],
    [
     "B",
     "Это я.",
     "Eto ya. — It is me."
    ],
    [
     "A",
     "Что тебе надо?",
     "Chto tebe nado? — What do you need?"
    ],
    [
     "B",
     "Мне это надо.",
     "Mne eto nado. — I need it."
    ],
    [
     "A",
     "Ты хочешь яйца?",
     "Ty khochesh' yaytsa? — Do you want eggs?"
    ],
    [
     "B",
     "Да, я хочу яйца.",
     "Da, ya khochu yaytsa. — Yes, I want eggs."
    ],
    [
     "A",
     "Хочешь ещё?",
     "Khochesh' yeshchyo? — Do you want more?"
    ],
    [
     "B",
     "Да, я хочу ещё.",
     "Da, ya khochu yeshchyo. — Yes, I want more."
    ]
   ],
   "qs": [
    {
     "q": "What does speaker B want?",
     "a": [
      "Eggs",
      "eggs and more"
     ]
    },
    {
     "q": "Does B want more?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about what you want, what you love and what you need, and say that a group needs someone.",
   "sub": "A good answer uses хочу with an object, люблю with её, мне надо, нужен and нуждаемся в.",
   "use": [
    "хочу",
    "люблю"
   ],
   "model": [
    "Я хочу чай и хлеб. Ещё я хочу яйца. Это моя сестра, и я люблю её. Мне надо много работать. Том, ты нужен мне! Мы нуждаемся в вас.",
    "Uses each pattern of the unit in a plain sentence."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Can and may: могу, можешь, можете",
  "goal": "Say what you can do and give permission with мочь.",
  "can": [
   "Say Я могу пойти and Я могу поехать.",
   "Give permission with Можешь идти and Можете идти.",
   "Say Можем попробовать and Не может быть!"
  ],
  "words": [
   [
    "могу",
    "I can",
    "v",
    "mogu"
   ],
   [
    "можешь",
    "you can (one friend)",
    "v",
    "mozhesh'"
   ],
   [
    "можете",
    "you can (formal or plural)",
    "v",
    "mozhete"
   ],
   [
    "можем",
    "we can",
    "v",
    "mozhem"
   ],
   [
    "может",
    "he/she/it can",
    "v",
    "mozhet"
   ],
   [
    "пойти",
    "to go (on foot, once)",
    "v",
    "pojtí"
   ],
   [
    "поехать",
    "to go (by vehicle)",
    "v",
    "pojéxatʹ"
   ],
   [
    "попробовать",
    "to try",
    "v",
    "popróbovatʹ"
   ],
   [
    "быть",
    "to be",
    "v",
    "bytʹ"
   ],
   [
    "не",
    "not",
    "particle",
    "ne"
   ],
   [
    "иду",
    "I am going",
    "v",
    "idu"
   ]
  ],
  "grammar": {
   "title": "Ability and permission with мочь",
   "summary": "Я могу пойти. (Ya mogu poyti.) means I can go.",
   "body": [
    "The verb **мочь** (can) changes with the subject: **я могу**, **ты можешь**, **вы можете**, **мы можем**, **он может**. After it the second verb stays in the dictionary form: **Я могу пойти.**",
    "Use **пойти** for going on foot and **поехать** for going by vehicle: **Я могу поехать.** (I can go) is the second pattern.",
    "The same verb gives permission: **Можешь идти.** (You may go) to one person you call ты, and **Можете идти.** to several people or one person you call вы. The two sentences differ only in the ending.",
    "With a negative and the form **может**, the phrase **Не может быть!** means It can't be!, and **Можем попробовать.** (We can try) drops the pronoun мы."
   ],
   "ex": [
    [
     "Я могу пойти.",
     "Ya mogu poyti. — I can go."
    ],
    [
     "Я могу поехать.",
     "Ya mogu poyekhat'. — I can go."
    ],
    [
     "Можешь идти.",
     "Mozhesh' idti. — You may go."
    ],
    [
     "Можете идти.",
     "Mozhete idti. — You may go."
    ],
    [
     "Можем попробовать.",
     "Mozhem poprobovat'. — We can try."
    ],
    [
     "Не может быть!",
     "Ne mozhet byt'! — It can't be!"
    ]
   ],
   "drills": [
    [
     "Say in Russian: I can go (on foot).",
     [
      "Я могу пойти."
     ]
    ],
    [
     "Say in Russian: I can go (by vehicle).",
     [
      "Я могу поехать."
     ]
    ],
    [
     "Say in Russian: You may go (to one friend).",
     [
      "Можешь идти.",
      "Можешь пойти."
     ]
    ],
    [
     "Say in Russian: You may go (to several people).",
     [
      "Можете идти.",
      "Можете пойти."
     ]
    ],
    [
     "Say in Russian: We can try.",
     [
      "Можем попробовать."
     ]
    ],
    [
     "Say in Russian: It can't be!",
     [
      "Не может быть!"
     ]
    ]
   ],
   "mistake": [
    "Я можем пойти.",
    "Я могу пойти.",
    "The verb must agree with the subject: я могу, мы можем."
   ]
  },
  "dialogue": {
   "title": "May I go?",
   "lines": [
    [
     "A",
     "Я могу пойти?",
     "Ya mogu poyti? — Can I go?"
    ],
    [
     "B",
     "Можешь идти.",
     "Mozhesh' idti. — You may go."
    ],
    [
     "A",
     "Я могу поехать?",
     "Ya mogu poyekhat'? — Can I go by car?"
    ],
    [
     "B",
     "Можешь поехать.",
     "Mozhesh' poyekhat'. — You can go by car."
    ],
    [
     "A",
     "Мы можем попробовать?",
     "My mozhem poprobovat'? — Can we try?"
    ],
    [
     "B",
     "Можем попробовать.",
     "Mozhem poprobovat'. — We can try."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to do first?",
     "a": [
      "To go",
      "go"
     ]
    },
    {
     "q": "What can they try?",
     "a": [
      "It is not said; they can try",
      "They can try something together"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 short sentences saying what you can do, then give permission to a friend and to a group, and say what you can try together.",
   "sub": "A good answer uses могу, можешь, можете and можем with a second verb in the dictionary form.",
   "use": [
    "могу",
    "можешь",
    "можем"
   ],
   "model": [
    "Сегодня я могу пойти в магазин. Я могу купить хлеб и молоко. Том, ты устал, можешь идти домой. Ребята, вы тоже можете идти. Завтра мы можем поехать в парк. Можем попробовать поиграть в теннис. Мэри тоже может прийти.",
    "Uses the singular and plural persons of мочь and keeps the second verb in the dictionary form."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Advice and obligation: должен, тебе лучше",
  "goal": "Say what someone must do and give advice in Russian.",
  "can": [
   "Use должен and должны with an infinitive.",
   "Give advice with Тебе лучше and Тебе надо.",
   "Say what people should not do with не следовало бы."
  ],
  "words": [
   [
    "должен",
    "must, supposed to (masculine)",
    "adj",
    "dólžen"
   ],
   [
    "должны",
    "must (plural)",
    "adj",
    "dolzhny"
   ],
   [
    "послушаться",
    "to obey",
    "v",
    "poslushat'sya"
   ],
   [
    "поспать",
    "to sleep for a while",
    "v",
    "pospátʹ"
   ],
   [
    "расслабиться",
    "to relax",
    "v",
    "rasslabit'sya"
   ],
   [
    "следовало",
    "it was proper (с бы: should)",
    "v",
    "sledovalo"
   ],
   [
    "верить",
    "to believe",
    "v",
    "véritʹ"
   ],
   [
    "школу",
    "school (accusative)",
    "n",
    "shkolu"
   ],
   [
    "помочь",
    "to help",
    "v",
    "pomóčʹ"
   ],
   [
    "одну",
    "one (feminine, accusative)",
    "num",
    "odnu"
   ],
   [
    "тебе лучше",
    "you had better",
    "phrase",
    "tebe luchshe"
   ]
  ],
  "grammar": {
   "title": "Must, should and had better",
   "summary": "Я должен послушаться. (Ya dolzhen poslushat'sya.) means I must obey.",
   "body": [
    "**Должен** says must and agrees with the subject: **Я должен послушаться.** (I must obey) with a man speaking, and **Мы должны ему помочь.** (We must help him) with a plural subject. Add the second verb in the dictionary form.",
    "The same word gives a milder should for a third person: **Том должен расслабиться.** (Tom should relax).",
    "To advise someone, put the person in the dative: **Тебе лучше поспать.** (You should sleep) and **Тебе надо идти в школу.** (You have to go to school).",
    "To say what people should not do, use **не следовало бы** with an infinitive: **Им не следовало бы верить всему, что Том им говорит.** (They shouldn't believe everything Tom tells them)."
   ],
   "ex": [
    [
     "Я должен послушаться.",
     "Ya dolzhen poslushat'sya. — I must obey."
    ],
    [
     "Я должен купить одну.",
     "Ya dolzhen kupit' odnu. — I must buy one."
    ],
    [
     "Мы должны ему помочь.",
     "My dolzhny yemu pomoch'. — We must help him."
    ],
    [
     "Том должен расслабиться.",
     "Tom dolzhen rasslabit'sya. — Tom should relax."
    ],
    [
     "Тебе лучше поспать.",
     "Tebe luchshe pospat'. — You should sleep."
    ],
    [
     "Тебе надо идти в школу.",
     "Tebe nado idti v shkolu. — You have to go to school."
    ]
   ],
   "drills": [
    [
     "Say in Russian (a man speaking): I must obey.",
     [
      "Я должен послушаться."
     ]
    ],
    [
     "Say in Russian: We must help him.",
     [
      "Мы должны ему помочь."
     ]
    ],
    [
     "Say in Russian: Tom should relax.",
     [
      "Том должен расслабиться."
     ]
    ],
    [
     "Advise a friend: You should sleep.",
     [
      "Тебе лучше поспать."
     ]
    ],
    [
     "Tell a friend: You have to go to school.",
     [
      "Тебе надо идти в школу."
     ]
    ],
    [
     "Say in Russian (a man speaking): I must buy one.",
     [
      "Я должен купить одну."
     ]
    ]
   ],
   "mistake": [
    "Мы должен ему помочь.",
    "Мы должны ему помочь.",
    "Должен must agree with the subject: plural мы needs должны."
   ]
  },
  "dialogue": {
   "title": "What should I do?",
   "lines": [
    [
     "A",
     "Что я должен делать?",
     "Chto ya dolzhen delat'? — What should I do?"
    ],
    [
     "B",
     "Тебе надо идти в школу.",
     "Tebe nado idti v shkolu. — You have to go to school."
    ],
    [
     "A",
     "Я должен послушаться?",
     "Ya dolzhen poslushat'sya? — Must I obey?"
    ],
    [
     "B",
     "Тебе лучше поспать.",
     "Tebe luchshe pospat'. — You had better sleep."
    ],
    [
     "A",
     "Том должен расслабиться.",
     "Tom dolzhen rasslabit'sya. — Tom should relax."
    ],
    [
     "B",
     "Мы должны ему помочь.",
     "My dolzhny yemu pomoch'. — We must help him."
    ]
   ],
   "qs": [
    {
     "q": "What does B say A has to do?",
     "a": [
      "Go to school"
     ]
    },
    {
     "q": "What must B and A do for Tom?",
     "a": [
      "Help him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write advice for a friend (80–150 words): say what you must do, what the friend had better do, and what a group must do together.",
   "sub": "A good answer uses должен or должны with an infinitive and Тебе лучше or Тебе надо for advice.",
   "use": [
    "должен",
    "должны",
    "поспать"
   ],
   "model": [
    "Привет, Том! Мне жаль, что ты плохо себя чувствуешь. Тебе лучше поспать, а завтра тебе надо пойти к врачу. Не думай о работе! Я должен сегодня закончить отчёт, но вечером я приду к тебе и принесу суп. И ещё одна новость: в субботу Мэри переезжает. Мы все должны ей помочь, потому что у неё очень много вещей. Ты можешь взять машину брата, а я попрошу друзей прийти к десяти часам. Но сначала ты должен отдохнуть. Позвони мне, если тебе что-нибудь нужно.",
    "Mixes must (должен), advice (тебе лучше, тебе надо) and a group duty (должны), each with an infinitive."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Register under pressure: ты and Вы, polite and bare commands",
  "goal": "Choose and switch between ты and Вы, polite requests and bare commands in demanding situations.",
  "can": [
   "Choose ты or Вы, with a capital in a letter, for each person in a situation.",
   "Soften a request with пожалуйста and -те instead of a bare command.",
   "Switch register inside one task and repair a slip from ты to Вы."
  ],
  "words": [
   [
    "присаживайтесь",
    "please sit down (formal)",
    "v",
    "prisazhivaytes'"
   ],
   [
    "присаживайся",
    "sit down (informal)",
    "v",
    "prisazhivaysya"
   ],
   [
    "объяснение",
    "explanation",
    "n",
    "obʺjasnénije"
   ],
   [
    "получить",
    "to get, to receive",
    "v",
    "polučítʹ"
   ],
   [
    "подожди",
    "wait (informal)",
    "v",
    "podozhdi"
   ],
   [
    "немного",
    "a little",
    "adv",
    "nemnógo"
   ],
   [
    "откройте",
    "open (formal)",
    "v",
    "otkroyte"
   ],
   [
    "покажите",
    "show (formal)",
    "v",
    "pokazhite"
   ],
   [
    "другое",
    "another (neuter)",
    "adj",
    "drugoye"
   ],
   [
    "неудобства",
    "inconvenience",
    "n",
    "neudobstva"
   ]
  ],
  "grammar": {
   "title": "Register: ты and Вы, softened requests and switching",
   "summary": "Мы знаем, что Вы Том. (My znayem, chto Vy Tom.) shows Вы with a capital for one respected person.",
   "body": [
    "The course already teaches ты for a friend and вы for a stranger or several people. At mastery level you apply the choice to each person in each situation. The pair **Мы знаем, что ты Том.** and **Мы знаем, что Вы Том.** differs only in the pronoun; the capital **В** marks one respected person in a letter or message.",
    "Commands show the same split in their endings: **Присаживайся.** is for a friend and **Присаживайтесь.** is formal or plural. A bare command to a friend, like **Пожалуйста, уйди.**, is softened by **пожалуйста**; to an official add both the ending -те and the word: **Откройте его, пожалуйста.**",
    "The most careful request is a question with **не могли бы**: **Вы не могли бы домыть за меня посуду?** (Could you finish the dishes for me?). Use it where a bare command would sound abrupt.",
    "In a complaint, keep Вы and the capital even when the content is critical: **Ваше объяснение не имеет смысла.** (Your explanation makes no sense). Repair a slip by restating the sentence with Вы: **Это ты?** to a stranger becomes **Это Вы?**."
   ],
   "ex": [
    [
     "Мы знаем, что ты Том.",
     "My znayem, chto ty Tom. — We know you're Tom."
    ],
    [
     "Мы знаем, что Вы Том.",
     "My znayem, chto Vy Tom. — We know you're Tom (to a respected person)."
    ],
    [
     "Присаживайся.",
     "Prisazhivaysya. — Have a seat."
    ],
    [
     "Присаживайтесь.",
     "Prisazhivaytes'. — Have a seat."
    ],
    [
     "Откройте его, пожалуйста.",
     "Otkroyte yego, pozhaluysta. — Please open it."
    ],
    [
     "Вы не могли бы домыть за меня посуду?",
     "Vy ne mogli by domyt' za menya posudu? — Could you finish the dishes for me?"
    ],
    [
     "Ваше объяснение не имеет смысла.",
     "Vashe ob'yasneniye ne imeyet smysla. — Your explanation makes no sense."
    ]
   ],
   "drills": [
    [
     "Say 'Have a seat' to a friend.",
     [
      "Присаживайся."
     ]
    ],
    [
     "Say 'Have a seat' to an official.",
     [
      "Присаживайтесь."
     ]
    ],
    [
     "Ask a clerk politely: Please open it.",
     [
      "Откройте его, пожалуйста."
     ]
    ],
    [
     "Say 'Do I know you?' to an official, with the capital.",
     [
      "Я Вас знаю?",
      "Я вас знаю?"
     ]
    ],
    [
     "Ask an official: Please wait a bit.",
     [
      "Пожалуйста, подождите немного."
     ]
    ],
    [
     "Ask a friend: Please get out.",
     [
      "Пожалуйста, уйди."
     ]
    ]
   ],
   "mistake": [
    "Это ты?",
    "Это Вы?",
    "To an official or a stranger ты is a slip; use Вы, with a capital in a written message."
   ]
  },
  "dialogue": {
   "title": "At the office",
   "lines": [
    [
     "A",
     "Присаживайтесь.",
     "Prisazhivaytes'. — Have a seat."
    ],
    [
     "B",
     "Ваше объяснение не имеет смысла.",
     "Vashe ob'yasneniye ne imeyet smysla. — Your explanation makes no sense."
    ],
    [
     "A",
     "Есть ли у вас еще вопросы?",
     "Yest' li u vas yeshchyo voprosy? — Do you have any further questions?"
    ],
    [
     "B",
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchit' ob'yasneniye. — I would like to get an explanation."
    ],
    [
     "A",
     "Пожалуйста, подождите немного.",
     "Pozhaluysta, podozhdite nemnogo. — Please wait a bit."
    ]
   ],
   "qs": [
    {
     "q": "Which form does speaker A use for -te commands to B?",
     "a": [
      "The formal form, -те",
      "Присаживайтесь and подождите"
     ]
    },
    {
     "q": "What does B want to get?",
     "a": [
      "An explanation"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal letter of complaint to a manager you do not know. Say that the explanation you were given makes no sense and that you would like an explanation.",
    "criteria": [
     "Writes Ваше with a capital letter",
     "Does not use ты or a bare command",
     "Names the problem and what is wanted"
    ],
    "model": [
     "Ваше объяснение не имеет смысла. Я бы хотел получить объяснение.",
     "Vashe ob'yasneniye ne imeyet smysla. Ya by khotel poluchit' ob'yasneniye. — Your explanation makes no sense. I would like an explanation."
    ],
    "evidence": [
     "Ваше объяснение не имеет смысла.",
     "Vashe ob'yasneniye ne imeyet smysla. — Your explanation makes no sense."
    ]
   },
   {
    "prompt": "You are negotiating with a seller you have just met. Ask politely to be shown a different one.",
    "criteria": [
     "Uses the -те form of the command",
     "Adds пожалуйста",
     "Does not use the bare ты form"
    ],
    "model": [
     "Покажите мне другое, пожалуйста.",
     "Pokazhite mne drugoye, pozhaluysta. — Please show me another."
    ],
    "evidence": [
     "Покажите мне другое, пожалуйста.",
     "Pokazhite mne drugoye, pozhaluysta. — Please show me another."
    ]
   },
   {
    "prompt": "You greeted an older official with Это ты? and noticed the slip. Repair it in one turn: say it again with the right form and ask whether you know the person.",
    "criteria": [
     "Replaces ты with Вы",
     "Writes Вас with the formal pronoun",
     "Keeps the question a polite one"
    ],
    "model": [
     "Это Вы? Я Вас знаю?",
     "Eto Vy? Ya Vas znayu? — Is it you? Do I know you?"
    ],
    "evidence": [
     "Я Вас знаю?",
     "Ya Vas znayu? — Do I know you?"
    ]
   },
   {
    "prompt": "You are mediating between an angry friend and an official in one conversation. Tell the friend to wait (ты), then ask the official to wait a bit (Вы) in the same turn.",
    "criteria": [
     "Uses the ты command подожди for the friend",
     "Uses подождите with пожалуйста for the official",
     "Keeps the two registers apart in one answer"
    ],
    "model": [
     "Подожди. Пожалуйста, подождите немного.",
     "Podozhdi. Pozhaluysta, podozhdite nemnogo. — Wait. Please wait a bit."
    ],
    "evidence": [
     "Пожалуйста, подождите немного.",
     "Pozhaluysta, podozhdite nemnogo. — Please wait a bit."
    ]
   }
  ]
 }
]);
