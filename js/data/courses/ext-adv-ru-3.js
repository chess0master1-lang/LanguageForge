import { advBlock } from './_adv.js';

// Russian B1–C2 depth block: 11 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RU_3 = advBlock('ru', 38, [
 {
  "level": "A1",
  "title": "Introductions: Как вас зовут? Меня зовут…",
  "goal": "Give and ask for a name, say where you are from and what you do, and reply when you are introduced.",
  "can": [
   "Ask Как вас зовут? / Как тебя зовут? and answer Меня зовут…",
   "Say where you are from with Откуда вы? and Я из Австралии",
   "Name a job without a verb: Я учитель, Я студентка, and say Приятно познакомиться"
  ],
  "words": [
   [
    "зовут",
    "(they) call; used in Меня зовут… = my name is",
    "v",
    "zovut"
   ],
   [
    "имя",
    "name, first name",
    "n",
    "ímja"
   ],
   [
    "познакомиться",
    "to get acquainted, to meet (for the first time)",
    "v",
    "poznakómitʹsja"
   ],
   [
    "приятно",
    "pleasant, nice (Приятно познакомиться = nice to meet you)",
    "adv",
    "priyatno"
   ],
   [
    "рад",
    "glad (man speaking)",
    "adj",
    "rad"
   ],
   [
    "рада",
    "glad (woman speaking)",
    "adj",
    "rada"
   ],
   [
    "студент",
    "student (male)",
    "n",
    "studént"
   ],
   [
    "студентка",
    "student (female)",
    "n",
    "studentka"
   ],
   [
    "учитель",
    "teacher (male)",
    "n",
    "učítelʹ"
   ],
   [
    "учительница",
    "teacher (female)",
    "n",
    "uchitel'nitsa"
   ],
   [
    "подруга",
    "friend (female)",
    "n",
    "podruga"
   ],
   [
    "живу",
    "I live",
    "v",
    "zhivu"
   ],
   [
    "до свидания",
    "goodbye",
    "phrase",
    "do svidaniya"
   ],
   [
    "увидимся",
    "see you (literally: we will see each other)",
    "v",
    "uvidimsja"
   ]
  ],
  "grammar": {
   "title": "Names, origin and jobs: Меня зовут…, Я из…, Я учитель",
   "summary": "Как вас зовут? — Меня зовут Том Джексон. (What is your name? — My name is Tom Jackson.)",
   "body": [
    "Russian does not say *my name is*; it says *me they-call*. The question is **Как вас зовут?** (polite or plural, vas) or **Как тебя зовут?** (to a friend or child, tebya), and the answer is **Меня зовут** + the name: **Меня зовут Том Джексон.** The person named is the object (меня, тебя, вас, его, её); the verb **зовут** never changes: **Как его зовут?** — What is his name?",
    "To ask where someone is from, use **Откуда вы?** or **Откуда ты?** with no verb, because Russian has no *to be* in the present (a rule you met at A1). The answer is **Я из** + the place in the genitive: **Я из Австралии.** — I'm from Australia. A longer answer joins two facts with **но**: **Я из Бостона, но живу в Чикаго.** — I'm from Boston, but I live in Chicago.",
    "A job or role is also stated with no verb: **Я учитель.** (a man), **Я учительница.** (a woman), **Я студент.** / **Я студентка.** Many job words have a masculine and a feminine form, so choose the one that fits the speaker.",
    "When you are introduced, say **Приятно познакомиться.** or **Очень приятно.** or **Рад познакомиться.** (a woman says **Рада**). To introduce someone, point with это: **Это Том.** / **Это моя сестра Мэри.** To part, say **До свидания, Том.** or **До завтра.**"
   ],
   "ex": [
    [
     "Как вас зовут?",
     "Kak vas zovut? — What is your name?"
    ],
    [
     "Меня зовут Том Джексон.",
     "Menya zovut Tom Dzhekson. — I'm Tom Jackson."
    ],
    [
     "Откуда вы?",
     "Otkuda vy? — Where are you from?"
    ],
    [
     "Я из Австралии.",
     "Ya iz Avstralii. — I'm from Australia."
    ],
    [
     "Я учитель.",
     "Ya uchitel'. — I'm a teacher."
    ],
    [
     "Приятно познакомиться.",
     "Priyatno poznakomit'sya. — It's nice to meet you."
    ]
   ],
   "drills": [
    [
     "Say in Russian, politely (вы): What is your name?",
     [
      "Как вас зовут?",
      "Как Вас зовут?",
      "Вас как зовут?"
     ]
    ],
    [
     "Say in Russian: My name is Jack.",
     [
      "Меня зовут Джек."
     ]
    ],
    [
     "Say in Russian, to a friend (ты): Where are you from?",
     [
      "Откуда ты?"
     ]
    ],
    [
     "Say in Russian: I'm from Australia.",
     [
      "Я из Австралии."
     ]
    ],
    [
     "Say in Russian, as a woman: I'm a teacher.",
     [
      "Я учительница."
     ]
    ],
    [
     "Say in Russian: It's nice to meet you. (use познакомиться)",
     [
      "Приятно познакомиться.",
      "Рад познакомиться."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Знакомство (Meeting someone)",
   "lines": [
    [
     "A",
     "Здравствуйте! Как вас зовут?",
     "Zdravstvuyte! Kak vas zovut? — Hello! What is your name?"
    ],
    [
     "B",
     "Меня зовут Том Джексон. А вас?",
     "Menya zovut Tom Dzhekson. A vas? — My name is Tom Jackson. And yours?"
    ],
    [
     "A",
     "Меня зовут Мэри. Приятно познакомиться.",
     "Menya zovut Meri. Priyatno poznakomit'sya. — My name is Mary. Nice to meet you."
    ],
    [
     "B",
     "Очень приятно. Откуда вы?",
     "Ochen' priyatno. Otkuda vy? — Nice to meet you. Where are you from?"
    ],
    [
     "A",
     "Я из Австралии. А вы?",
     "Ya iz Avstralii. A vy? — I'm from Australia. And you?"
    ],
    [
     "B",
     "Я из Бостона, но живу в Чикаго.",
     "Ya iz Bostona, no zhivu v Chikago. — I'm from Boston, but I live in Chicago."
    ],
    [
     "A",
     "Вы учитель?",
     "Vy uchitel'? — Are you a teacher?"
    ],
    [
     "B",
     "Нет, я студент.",
     "Net, ya student. — No, I'm a student."
    ]
   ],
   "qs": [
    {
     "q": "Where is Mary from?",
     "a": [
      "Australia",
      "from Australia"
     ]
    },
    {
     "q": "Where does Tom live now?",
     "a": [
      "Chicago",
      "in Chicago"
     ]
    },
    {
     "q": "What is Tom: a teacher or a student?",
     "a": [
      "a student",
      "student"
     ]
    }
   ]
  },
  "text": {
   "title": "Том и Мэри",
   "kind": "Story",
   "paras": [
    [
     "Это Том. Он из Бостона, но живёт в Чикаго. Он студент.",
     "Eto Tom. On iz Bostona, no zhivyot v Chikago. On student. — This is Tom. He is from Boston, but he lives in Chicago. He is a student."
    ],
    [
     "Это Мэри. Она из Австралии. Она учительница.",
     "Eto Meri. Ona iz Avstralii. Ona uchitel'nitsa. — This is Mary. She is from Australia. She is a teacher."
    ],
    [
     "Том и Мэри друзья. Мэри говорит по-французски. Том тоже говорит по-французски.",
     "Tom i Meri druz'ya. Meri govorit po-frantsuzski. Tom tozhe govorit po-frantsuzski. — Tom and Mary are friends. Mary speaks French. Tom speaks French too."
    ]
   ],
   "qs": [
    {
     "q": "Where does Tom live?",
     "a": [
      "Chicago",
      "in Chicago"
     ]
    },
    {
     "q": "What is Mary's job?",
     "a": [
      "teacher",
      "a teacher"
     ]
    },
    {
     "q": "Which language do both of them speak?",
     "a": [
      "French"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce yourself in Russian to a new class: greet them, give your name, say where you are from, what you do, and one more thing about yourself. Finish with a friendly phrase. Write 5–6 short sentences.",
   "sub": "A greeting; Меня зовут + name; Я из + place; a job or study word with no verb; Приятно познакомиться or a similar closing.",
   "use": [
    "зовут",
    "учительница",
    "познакомиться"
   ],
   "model": [
    "Здравствуйте, меня зовут Мэри. Я из Австралии, но живу в Бостоне. Я учительница. Я говорю по-английски и по-французски. Я люблю музыку и книги. Приятно познакомиться!",
    "Short verbless sentences in the right order: name, origin (из + genitive), job with the feminine form, a closing phrase."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Invitations and arrangements: Не хочешь пойти с нами?",
  "goal": "Invite someone, accept or decline politely, and fix a time and place to meet.",
  "can": [
   "Invite with Не хочешь пойти с нами? / Хотите пойти со мной?",
   "Accept with С удовольствием приду and decline with К сожалению, я не могу…",
   "Arrange with Где и когда мы встретимся? and Давай в другой раз"
  ],
  "words": [
   [
    "пригласил",
    "invited (he)",
    "v",
    "priglasil"
   ],
   [
    "приглашение",
    "invitation",
    "n",
    "priglašénije"
   ],
   [
    "вечеринка",
    "party",
    "n",
    "večerínka"
   ],
   [
    "ужин",
    "dinner, supper",
    "n",
    "úžin"
   ],
   [
    "встретимся",
    "we will meet, let's meet",
    "v",
    "vstretimsya"
   ],
   [
    "с удовольствием",
    "with pleasure, gladly",
    "phrase",
    "s udovol'stviyem"
   ],
   [
    "к сожалению",
    "unfortunately",
    "phrase",
    "k sozhaleniyu"
   ],
   [
    "приду",
    "I will come",
    "v",
    "pridu"
   ],
   [
    "придёт",
    "he/she will come",
    "v",
    "pridyot"
   ],
   [
    "во сколько",
    "at what time",
    "phrase",
    "vo skol'ko"
   ],
   [
    "в другой раз",
    "another time",
    "phrase",
    "v drugoy raz"
   ],
   [
    "свободен",
    "free, available (man)",
    "adj",
    "svoboden"
   ],
   [
    "свободна",
    "free, available (woman)",
    "adj",
    "svobodna"
   ],
   [
    "приходи",
    "come (to a friend)",
    "v",
    "prikhodi"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining",
   "summary": "Не хочешь пойти с нами? — С удовольствием приду. (Don't you want to come along? — I will be glad to come.)",
   "body": [
    "A casual invitation is a negative question with хотеть: **Не хочешь пойти с нами?** (to a friend) or **Хотите пойти со мной?** (polite or plural). The negative is not a real *no*; it makes the invitation softer, like English *Don't you want to…?*. The companion stands after **с** in the instrumental: **с нами**, **со мной**.",
    "To accept, say **С удовольствием приду.** or **Я с удовольствием приду.** — *I'll gladly come*; the verb **приду** is the perfective future of прийти, so it promises a single coming. A simple **Да, с удовольствием.** also works.",
    "To decline, start with **К сожалению** and use не могу: **К сожалению, я не могу этого для тебя сделать.** or shorter **Я не могу пойти с тобой.** Then offer a new time: **Давай в другой раз.** (to a friend) / **Давайте в другой раз.** (polite).",
    "To arrange the details, ask **Где и когда мы встретимся?** or **Во сколько?**, and state the place and time: **Встретимся в больнице.**, **Встретимся через неделю.** To say who was invited to what, use **пригласить** + accusative person + **на** + event: **Я пригласил друзей на ужин.**, **Кто пригласил тебя на вечеринку?**"
   ],
   "ex": [
    [
     "Не хочешь пойти с нами?",
     "Ne khochesh' poyti s nami? — Don't you want to come along?"
    ],
    [
     "Хотите пойти со мной?",
     "Khotite poyti so mnoy? — Do you want to come along?"
    ],
    [
     "С удовольствием приду.",
     "S udovol'stviyem pridu. — I will be glad to come."
    ],
    [
     "К сожалению, я не могу этого для тебя сделать.",
     "K sozhaleniyu, ya ne mogu etogo dlya tebya sdelat'. — Unfortunately, I can't do that for you."
    ],
    [
     "Где и когда мы встретимся?",
     "Gde i kogda my vstretimsya? — When and where shall we meet?"
    ],
    [
     "Я пригласил друзей на ужин.",
     "Ya priglasil druzey na uzhin. — I invited my friends to dinner."
    ]
   ],
   "drills": [
    [
     "Say in Russian, to a friend: Don't you want to come along with us?",
     [
      "Не хочешь пойти с нами?"
     ]
    ],
    [
     "Say in Russian: I will be glad to come.",
     [
      "С удовольствием приду.",
      "Я с удовольствием приду."
     ]
    ],
    [
     "Say in Russian, to a friend: Let's do this another time.",
     [
      "Давай в другой раз."
     ]
    ],
    [
     "Say in Russian: When and where shall we meet?",
     [
      "Где и когда мы встретимся?"
     ]
    ],
    [
     "Say in Russian: I invited my friends to dinner.",
     [
      "Я пригласил друзей на ужин."
     ]
    ],
    [
     "Say in Russian, to a friend: Who invited you to the party?",
     [
      "Кто пригласил тебя на вечеринку?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ужин в субботу (Dinner on Saturday)",
   "lines": [
    [
     "A",
     "Привет, Том. Что ты делаешь в субботу?",
     "Privet, Tom. Chto ty delayesh' v subbotu? — Hi, Tom. What are you doing on Saturday?"
    ],
    [
     "B",
     "Пока ничего. А почему ты спрашиваешь?",
     "Poka nichego. A pochemu ty sprashivayesh'? — Nothing yet. Why do you ask?"
    ],
    [
     "A",
     "Я пригласил друзей на ужин. Не хочешь пойти с нами?",
     "Ya priglasil druzey na uzhin. Ne khochesh' poyti s nami? — I invited my friends to dinner. Don't you want to come along?"
    ],
    [
     "B",
     "С удовольствием приду. Где и когда мы встретимся?",
     "S udovol'stviyem pridu. Gde i kogda my vstretimsya? — I'd be glad to come. When and where shall we meet?"
    ],
    [
     "A",
     "У меня дома, в семь часов.",
     "U menya doma, v sem' chasov. — At my place, at seven o'clock."
    ],
    [
     "B",
     "Хорошо. Что принести?",
     "Khorosho. Chto prinesti? — All right. What should I bring?"
    ],
    [
     "A",
     "Ничего не надо. Увидимся в субботу!",
     "Nichego ne nado. Uvidimsya v subbotu! — Nothing is needed. See you on Saturday!"
    ]
   ],
   "qs": [
    {
     "q": "What has A invited friends to?",
     "a": [
      "dinner",
      "a dinner"
     ]
    },
    {
     "q": "Where and when will they meet?",
     "a": [
      "at A's home at seven",
      "at seven o'clock at A's place"
     ]
    },
    {
     "q": "Does Tom need to bring anything?",
     "a": [
      "no",
      "nothing"
     ]
    }
   ]
  },
  "text": {
   "title": "Приглашение",
   "kind": "Letter",
   "paras": [
    [
     "Привет, Том! В субботу у меня день рождения. Я пригласил друзей на ужин.",
     "Privet, Tom! V subbotu u menya den' rozhdeniya. Ya priglasil druzey na uzhin. — Hi, Tom! On Saturday it's my birthday. I invited my friends to dinner."
    ],
    [
     "Не хочешь пойти с нами? Мы встретимся в семь часов у меня дома. Приходи с Мэри, если она свободна.",
     "Ne khochesh' poyti s nami? My vstretimsya v sem' chasov u menya doma. Prikhodi s Meri, yesli ona svobodna. — Don't you want to come along? We'll meet at seven at my place. Come with Mary if she is free."
    ],
    [
     "Если не сможешь прийти, скажи мне, пожалуйста. Увидимся в субботу!",
     "Yesli ne smozhesh' priyti, skazhi mne, pozhaluysta. Uvidimsya v subbotu! — If you can't come, please tell me. See you on Saturday!"
    ]
   ],
   "qs": [
    {
     "q": "Why is the dinner being held?",
     "a": [
      "it is the writer's birthday",
      "a birthday"
     ]
    },
    {
     "q": "Who may Tom bring?",
     "a": [
      "Mary",
      "Mary, if she is free"
     ]
    },
    {
     "q": "What should Tom do if he cannot come?",
     "a": [
      "tell the writer",
      "say so"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a party on Saturday. Write a short reply in Russian: thank them, say whether you can come, and if not, explain briefly and suggest another time. Write 6–8 sentences.",
   "sub": "Thanks for the invitation; a clear yes or no; К сожалению + reason if declining; a new suggestion with Давай в другой раз or a day.",
   "use": [
    "приглашение",
    "к сожалению",
    "в другой раз"
   ],
   "model": [
    "Привет, Мэри! Спасибо за приглашение. К сожалению, в субботу я не могу прийти: я работаю до десяти часов. Мне очень жаль! Давай встретимся в другой раз. Ты свободна в воскресенье? Мы можем пойти в кафе или погулять в парке. Увидимся!",
    "Thanks first, then a polite refusal with a reason, then a concrete alternative; short friendly sentences."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Real conditions: Если Том позвонит, скажи ему…",
  "goal": "Say what will happen, or what someone should do, if a real condition is met.",
  "can": [
   "Build если-sentences with a future-tense condition: Если Том позвонит, скажи ему, что я занят",
   "Use the main clause as an imperative or a future: Если вы готовы, мы начнём",
   "Add то to mark the result: Если ты скажешь мне правду, то я тебя прощу"
  ],
  "words": [
   [
    "позвонит",
    "he/she will call (phone)",
    "v",
    "pozvonit"
   ],
   [
    "готовы",
    "ready (plural / polite)",
    "adj",
    "gotovy"
   ],
   [
    "начнём",
    "we will begin",
    "v",
    "nachnyom"
   ],
   [
    "как можно скорее",
    "as soon as possible",
    "phrase",
    "kak mozhno skoreye"
   ],
   [
    "прощу",
    "I will forgive",
    "v",
    "proshchu"
   ],
   [
    "подождал",
    "waited (he); чтобы подождал = so that he waits",
    "v",
    "podozhdal"
   ],
   [
    "голодный",
    "hungry",
    "adj",
    "golódnyj"
   ],
   [
    "осторожны",
    "careful (plural)",
    "adj",
    "ostorozhny"
   ],
   [
    "случится",
    "will happen",
    "v",
    "sluchitsya"
   ],
   [
    "одолжить",
    "to lend",
    "v",
    "odolžítʹ"
   ],
   [
    "то же самое",
    "the same thing",
    "phrase",
    "to zhe samoye"
   ],
   [
    "ничего страшного",
    "that's OK, no harm done",
    "phrase",
    "nichego strashnogo"
   ],
   [
    "останемся",
    "we will stay",
    "v",
    "ostanemsya"
   ],
   [
    "сообщите",
    "let (us) know, inform (polite)",
    "v",
    "soobshchite"
   ]
  ],
  "grammar": {
   "title": "Real conditions with если … (то) …",
   "summary": "Если Том позвонит, скажи ему, что мы едем. (If Tom calls, tell him we're on our way.)",
   "body": [
    "A real condition about the future puts the **если** clause in the future tense, not the present as in English: **Если Том позвонит, скажи ему, что мы едем.** — *If Tom calls…*. Russian has no separate future ending (WALS: no inflectional future), so a perfective verb in its present-tense form does the job: **позвонит**, **придёт**, **скажешь**. For an ongoing state use буду + imperfective: **Если мы не будем осторожны, то же самое случится и с нами.**",
    "The main clause can be a command: **Если он придёт, скажите, чтобы подождал меня.** Or a future statement: **Если вы готовы, мы начнём.** / **Если он не придёт, мы не поедем.** Or a softened offer with бы: **Если тебе нужны деньги, я мог бы тебе одолжить.** The если clause itself never takes бы in a real condition; бы belongs to the unreal conditions you will meet at B2.",
    "The word **то** may open the main clause to mark the result, like a spoken *then*: **Если ты скажешь мне правду, то я тебя прощу.** / **Если ты пойдёшь, Том, то и я пойду.** It is optional: **Если я не пойду, кто пойдёт?** and **Если я не пойду, то кто пойдёт?** are both attested.",
    "With a present-tense state in the если clause the sentence states a general or immediate consequence: **Если хочешь знать правду, слушай меня.**, **Если не можешь заснуть, попробуй считать овец.** In a request, add пожалуйста and the polite -те form: **Если вы не сможете прийти, сообщите, пожалуйста, как можно скорее.**"
   ],
   "ex": [
    [
     "Если Том позвонит, скажи ему, что мы едем.",
     "Yesli Tom pozvonit, skazhi yemu, chto my yedem. — If Tom calls, tell him we're on our way."
    ],
    [
     "Если вы готовы, мы начнём.",
     "Yesli vy gotovy, my nachnyom. — If you're ready, we'll begin."
    ],
    [
     "Если ты скажешь мне правду, то я тебя прощу.",
     "Yesli ty skazhesh' mne pravdu, to ya tebya proshchu. — If you tell me the truth, I'll forgive you."
    ],
    [
     "Если он не придёт, мы не поедем.",
     "Yesli on ne pridyot, my ne poyedem. — If he doesn't come, we won't go."
    ],
    [
     "Если тебе нужны деньги, я мог бы тебе одолжить.",
     "Yesli tebe nuzhny den'gi, ya mog by tebe odolzhit'. — If you need money, I could lend you some."
    ],
    [
     "Если мы не будем осторожны, то же самое случится и с нами.",
     "Yesli my ne budem ostorozhny, to zhe samoye sluchitsya i s nami. — If we're not careful, the same thing will happen to us."
    ]
   ],
   "drills": [
    [
     "Say in Russian, to a friend: If Tom calls, tell him I'm busy.",
     [
      "Если Том позвонит, скажи ему, что я занят."
     ]
    ],
    [
     "Say in Russian, politely (вы): If you're ready, we'll begin.",
     [
      "Если вы готовы, мы начнём."
     ]
    ],
    [
     "Say in Russian: If he doesn't come, we won't go (by vehicle).",
     [
      "Если он не придёт, мы не поедем."
     ]
    ],
    [
     "Say in Russian: If I don't go, who will?",
     [
      "Если я не пойду, кто пойдёт?",
      "Если я не пойду, то кто пойдёт?"
     ]
    ],
    [
     "Say in Russian, to a friend: If you can't sleep, try counting sheep.",
     [
      "Если не можешь заснуть, попробуй считать овец."
     ]
    ],
    [
     "Say in Russian, politely: If you can't make it, let us know as soon as possible, please.",
     [
      "Если вы не сможете прийти, сообщите, пожалуйста, как можно скорее."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Планы на завтра (Plans for tomorrow)",
   "lines": [
    [
     "A",
     "Если завтра будет дождь, что мы будем делать?",
     "Yesli zavtra budet dozhd', chto my budem delat'? — If it rains tomorrow, what will we do?"
    ],
    [
     "B",
     "Если будет дождь, мы останемся дома.",
     "Yesli budet dozhd', my ostanemsya doma. — If it rains, we'll stay home."
    ],
    [
     "A",
     "А если Том позвонит?",
     "A yesli Tom pozvonit? — And if Tom calls?"
    ],
    [
     "B",
     "Если Том позвонит, скажи ему, что мы дома.",
     "Yesli Tom pozvonit, skazhi yemu, chto my doma. — If Tom calls, tell him we're at home."
    ],
    [
     "A",
     "Хорошо. А если он придёт?",
     "Khorosho. A yesli on pridyot? — All right. And if he comes?"
    ],
    [
     "B",
     "Если он придёт, скажи, чтобы подождал меня.",
     "Yesli on pridyot, skazhi, chtoby podozhdal menya. — If he comes, tell him to wait for me."
    ],
    [
     "A",
     "Хорошо. Если что-то случится, я тебе позвоню.",
     "Khorosho. Yesli chto-to sluchitsya, ya tebe pozvonyu. — All right. If something happens, I'll call you."
    ],
    [
     "B",
     "Договорились.",
     "Dogovorilis'. — Deal."
    ]
   ],
   "qs": [
    {
     "q": "What will they do if it rains?",
     "a": [
      "stay home",
      "stay at home"
     ]
    },
    {
     "q": "What should A tell Tom if he calls?",
     "a": [
      "that they are at home",
      "they are home"
     ]
    },
    {
     "q": "What should Tom do if he comes?",
     "a": [
      "wait for B",
      "wait"
     ]
    }
   ]
  },
  "text": {
   "title": "Планы на выходные",
   "kind": "Letter",
   "paras": [
    [
     "В субботу мы с Томом хотим поехать за город. Если будет хорошая погода, мы будем плавать в реке.",
     "V subbotu my s Tomom khotim poyekhat' za gorod. Yesli budet khoroshaya pogoda, my budem plavat' v reke. — On Saturday Tom and I want to go out of town. If the weather is good, we'll swim in the river."
    ],
    [
     "Если пойдёт дождь, мы останемся дома и будем смотреть фильм. Если Мэри будет свободна, она поедет с нами.",
     "Yesli poydyot dozhd', my ostanemsya doma i budem smotret' fil'm. Yesli Meri budet svobodna, ona poyedet s nami. — If it rains, we'll stay home and watch a film. If Mary is free, she'll go with us."
    ],
    [
     "Если вы хотите поехать, скажите мне до пятницы. Если вы не сможете прийти, сообщите, пожалуйста, как можно скорее.",
     "Yesli vy khotite poyekhat', skazhite mne do pyatnitsy. Yesli vy ne smozhete priyti, soobshchite, pozhaluysta, kak mozhno skoreye. — If you want to go, tell me before Friday. If you can't make it, please let us know as soon as possible."
    ]
   ],
   "qs": [
    {
     "q": "What will they do if the weather is good?",
     "a": [
      "swim in the river",
      "go swimming"
     ]
    },
    {
     "q": "What will they do if it rains?",
     "a": [
      "stay home and watch a film",
      "watch a film at home"
     ]
    },
    {
     "q": "By when should the reader answer?",
     "a": [
      "before Friday",
      "by Friday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend about your plans for Sunday. Use at least three если-sentences: what you will do if the weather is good, what you will do if it rains, and what your friend should do if he or she wants to join. About 80–120 words.",
   "sub": "Future tense inside если; a main clause in the future or the imperative; optional то; a friendly closing.",
   "use": [
    "останемся",
    "ничего страшного"
   ],
   "model": [
    "Привет, Том! В воскресенье мы с Мэри едем за город. Если будет хорошая погода, мы будем плавать в реке, а потом пообедаем на берегу. Если пойдёт дождь, мы останемся дома и посмотрим какой-нибудь фильм. Если захочешь поехать с нами, скажи мне до пятницы. Мы заедем за тобой в девять часов утра. Возьми тёплую куртку, потому что вечером на реке бывает холодно. Мэри приготовит бутерброды, а я куплю воду и фрукты. Если ты не сможешь, ничего страшного: поедем вместе в другой раз. До встречи!",
    "Every condition is in the future (будет, пойдёт, захочешь, сможешь) and the result is either a future statement or an imperative; the ending reassures politely."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Who did it? Тома арестовали / Том был арестован",
  "goal": "Report an event without naming who did it, using the subjectless они-form, был + participle and Говорят, что.",
  "can": [
   "Use the subjectless plural: Тома арестовали, Меня пригласили на обед",
   "Use был/была/было/были + short participle: Том был арестован, Письмо было написано Томом",
   "Report general opinion with Говорят, что… and Полагают, что…"
  ],
  "words": [
   [
    "арестовали",
    "(they) arrested; was arrested",
    "v",
    "arestovali"
   ],
   [
    "арестован",
    "arrested (short participle, masc.)",
    "adj",
    "arestovan"
   ],
   [
    "убит",
    "killed (short participle, masc.)",
    "adj",
    "ubit"
   ],
   [
    "убили",
    "(they) killed; was killed",
    "v",
    "ubili"
   ],
   [
    "написано",
    "written (short participle, neuter)",
    "adj",
    "napisano"
   ],
   [
    "сделано",
    "made, done (short participle, neuter)",
    "adj",
    "sdelano"
   ],
   [
    "пригласили",
    "(they) invited; was invited",
    "v",
    "priglasili"
   ],
   [
    "попросили",
    "(they) asked; was asked",
    "v",
    "poprosili"
   ],
   [
    "уволен",
    "fired, dismissed (short participle)",
    "adj",
    "uvolen"
   ],
   [
    "полагают",
    "it is believed, people suppose",
    "v",
    "polagayut"
   ],
   [
    "считают",
    "(they) consider, believe",
    "v",
    "schitayut"
   ],
   [
    "построен",
    "built (short participle, masc.)",
    "adj",
    "postroyen"
   ],
   [
    "неправду",
    "untruth, a lie (accusative)",
    "n",
    "nepravdu"
   ],
   [
    "освободили",
    "(they) released; was released",
    "v",
    "osvobodili"
   ]
  ],
  "grammar": {
   "title": "Reporting without an agent: они-forms and был + participle",
   "summary": "Тома убили прошлой ночью. = Том был убит прошлой ночью. (Tom was murdered last night.)",
   "body": [
    "When the doer is unknown or unimportant, Russian often uses a plural past verb with no subject at all. The person affected stays in the accusative: **Тома убили прошлой ночью.** — literally *(they) killed Tom last night*, English *Tom was murdered*. Other attested cases: **Тома арестовали.**, **Меня пригласили на обед.**, **Меня попросили сказать неправду.**, **Матч отменили из-за дождя.** No они is spoken; the form itself signals an unnamed agent.",
    "The second way is the true passive: **был / была / было / были** + a short past passive participle that agrees with the subject, which is now nominative: **Том был убит прошлой ночью.**, **Том был арестован.**, **Сотни людей были убиты.**, **Это было сделано в Китае.** The two sentences **Тома убили** and **Том был убит** mean the same; the participle version is more formal and typical of news and reports.",
    "If the doer is mentioned, it goes in the instrumental: **Письмо было написано Томом.** — *The letter was written by Tom.* In the present, the participle stands alone with no verb: **Магазин открыт?**, **Мой дом продаётся.** (the -ся present is the usual choice for ongoing states such as being for sale).",
    "General opinion is reported with a subjectless present plural plus **что**: **Говорят, что он ненавидит учиться.**, **Полагают, что он невиновен.**, **В полиции считают, что Том и Мэри были убиты.** Here the plural verb means *people say / it is believed*, again without a stated subject."
   ],
   "ex": [
    [
     "Тома убили прошлой ночью.",
     "Toma ubili proshloy noch'yu. — Tom was murdered last night."
    ],
    [
     "Том был убит прошлой ночью.",
     "Tom byl ubit proshloy noch'yu. — Tom was murdered last night."
    ],
    [
     "Тома арестовали.",
     "Toma arestovali. — Tom was arrested."
    ],
    [
     "Письмо было написано Томом.",
     "Pis'mo bylo napisano Tomom. — The letter was written by Tom."
    ],
    [
     "Меня попросили сказать неправду.",
     "Menya poprosili skazat' nepravdu. — I was asked to lie."
    ],
    [
     "Говорят, что он ненавидит учиться.",
     "Govoryat, chto on nenavidit uchit'sya. — They say that he hates to study."
    ]
   ],
   "drills": [
    [
     "Say in Russian with the subjectless они-form: Tom was arrested.",
     [
      "Тома арестовали."
     ]
    ],
    [
     "Say in Russian with был + participle: Tom was arrested.",
     [
      "Том был арестован."
     ]
    ],
    [
     "Say in Russian: I was invited to lunch.",
     [
      "Меня пригласили на обед."
     ]
    ],
    [
     "Say in Russian: It was made in China.",
     [
      "Это было сделано в Китае.",
      "Оно было сделано в Китае."
     ]
    ],
    [
     "Say in Russian: Hundreds of people were killed.",
     [
      "Сотни людей были убиты.",
      "Были убиты сотни людей."
     ]
    ],
    [
     "Say in Russian: It is believed that he is innocent.",
     [
      "Полагают, что он невиновен."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Новости (The news)",
   "lines": [
    [
     "A",
     "Ты слышал новости? Тома арестовали.",
     "Ty slyshal novosti? Toma arestovali. — Have you heard the news? Tom was arrested."
    ],
    [
     "B",
     "Не может быть! Сколько раз Том был арестован?",
     "Ne mozhet byt'! Skol'ko raz Tom byl arestovan? — It can't be! How many times has Tom been arrested?"
    ],
    [
     "A",
     "Это первый раз. Говорят, что он украл машину.",
     "Eto pervyy raz. Govoryat, chto on ukral mashinu. — It's the first time. They say he stole a car."
    ],
    [
     "B",
     "Я в это не верю. Том никогда не врет.",
     "Ya v eto ne veryu. Tom nikogda ne vret. — I don't believe it. Tom never lies."
    ],
    [
     "A",
     "Его друзья тоже так думают. Полагают, что он невиновен.",
     "Yego druz'ya tozhe tak dumayut. Polagayut, chto on nevinoven. — His friends think so too. It is believed that he is innocent."
    ],
    [
     "B",
     "Надеюсь. Меня попросили ему помочь.",
     "Nadeyus'. Menya poprosili yemu pomoch'. — I hope so. I've been asked to help him."
    ],
    [
     "A",
     "Тогда иди. Его ещё не освободили.",
     "Togda idi. Yego yeshchyo ne osvobodili. — Then go. He hasn't been released yet."
    ]
   ],
   "qs": [
    {
     "q": "What happened to Tom?",
     "a": [
      "he was arrested",
      "arrested"
     ]
    },
    {
     "q": "What is Tom said to have done?",
     "a": [
      "stolen a car",
      "stole a car"
     ]
    },
    {
     "q": "What has B been asked to do?",
     "a": [
      "help Tom",
      "to help him"
     ]
    }
   ]
  },
  "text": {
   "title": "Из городских новостей",
   "kind": "Article",
   "paras": [
    [
     "Вчера в нашем городе был арестован молодой человек. Его арестовали ночью недалеко от станции.",
     "Vchera v nashem gorode byl arestovan molodoy chelovek. Yego arestovali noch'yu nedaleko ot stantsii. — Yesterday a young man was arrested in our town. He was arrested at night not far from the station."
    ],
    [
     "Говорят, что он украл машину. В полиции считают, что машина была украдена в понедельник.",
     "Govoryat, chto on ukral mashinu. V politsii schitayut, chto mashina byla ukradena v ponedel'nik. — It is said that he stole a car. The police believe the car was stolen on Monday."
    ],
    [
     "Его имя пока не известно. Полагают, что он невиновен, но пока ничего не решено.",
     "Yego imya poka ne izvestno. Polagayut, chto on nevinoven, no poka nichego ne resheno. — His name is not yet known. It is believed that he is innocent, but nothing has been decided yet."
    ]
   ],
   "qs": [
    {
     "q": "Where was the man arrested?",
     "a": [
      "near the station",
      "not far from the station"
     ]
    },
    {
     "q": "When do the police think the car was stolen?",
     "a": [
      "on Monday",
      "Monday"
     ]
    },
    {
     "q": "Has a decision been reached?",
     "a": [
      "no",
      "nothing has been decided"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Concession and contrast: хотя, несмотря на, всё равно",
  "goal": "Admit a fact and still make your point, using хотя, несмотря на то, что, всё равно, всё-таки and однако.",
  "can": [
   "Join clauses with хотя (и) and несмотря на то, что",
   "Mark 'anyway / after all' in the main clause with всё равно, всё-таки and в любом случае",
   "Open a contrasting sentence with однако, впрочем or даже если"
  ],
  "words": [
   [
    "хотя",
    "although, though",
    "conj",
    "khotya"
   ],
   [
    "всё равно",
    "anyway, all the same",
    "phrase",
    "vsyo ravno"
   ],
   [
    "всё-таки",
    "after all, still",
    "particle",
    "vsjo-taki"
   ],
   [
    "в любом случае",
    "in any case",
    "phrase",
    "v lyubom sluchaye"
   ],
   [
    "однако",
    "however",
    "conj",
    "odnáko"
   ],
   [
    "впрочем",
    "however, then again",
    "particle",
    "vpróčem"
   ],
   [
    "даже если",
    "even if",
    "conj",
    "dazhe yesli"
   ],
   [
    "хотя бы",
    "at least",
    "particle",
    "xotja by"
   ],
   [
    "исключения",
    "exceptions",
    "n",
    "isklyucheniya"
   ],
   [
    "всё же",
    "still, nevertheless",
    "particle",
    "vsyo zhe"
   ],
   [
    "болезнь",
    "illness",
    "n",
    "boléznʹ"
   ],
   [
    "выросла",
    "grew up (she)",
    "v",
    "vyrosla"
   ],
   [
    "извинился",
    "apologized (he)",
    "v",
    "izvinilsya"
   ],
   [
    "бешенстве",
    "в бешенстве = furious",
    "n",
    "beshenstve"
   ]
  ],
  "grammar": {
   "title": "Concession: хотя, несмотря на, всё равно",
   "summary": "Ребёнок был без пальто, хотя было очень холодно. (The child had no overcoat on although it was very cold.)",
   "body": [
    "**хотя** introduces a fact that would lead you to expect the opposite: **Ребёнок был без пальто, хотя было очень холодно.** The хотя clause may come first, often with a reinforcing **и** after the subject: **Хотя она и выросла в Японии, она прекрасно говорит по-английски.** The и adds nothing to the meaning except emphasis on the conceded fact.",
    "**несмотря на** takes a noun in the accusative: **Девочка пошла в школу, несмотря на болезнь.** Before a whole clause it becomes **несмотря на то, что**: **Несмотря на то, что он извинился, я все ещё в бешенстве.** This is the more formal of the two, and the only option when the concession is a noun phrase.",
    "Inside the main clause, **всё равно** and **всё-таки** signal *anyway / after all*: **Я не хотел, чтобы Том ходил, но он всё равно пошёл.**, **Всё-таки она не пришла.** Both can also stand alone as the whole answer: **Я всё равно не пойду.** = **Я в любом случае не пойду.**",
    "At the start of a new sentence, **однако** and **впрочем** turn the argument: **Впрочем, есть исключения.**, **Впрочем, я не специалист.** For a condition that will not change the outcome, use **даже если**: **Они не придут, даже если смогут.** And **хотя бы** means *at least*: **Пожалуйста, хотя бы подумай об этом.**"
   ],
   "ex": [
    [
     "Ребёнок был без пальто, хотя было очень холодно.",
     "Rebyonok byl bez pal'to, khotya bylo ochen' kholodno. — The child had no overcoat on although it was very cold."
    ],
    [
     "Хотя она и выросла в Японии, она прекрасно говорит по-английски.",
     "Khotya ona i vyrosla v Yaponii, ona prekrasno govorit po-angliyski. — Although she grew up in Japan, she can speak perfect English."
    ],
    [
     "Девочка пошла в школу, несмотря на болезнь.",
     "Devochka poshla v shkolu, nesmotrya na bolezn'. — The girl went to school in spite of her illness."
    ],
    [
     "Несмотря на то, что он извинился, я все ещё в бешенстве.",
     "Nesmotrya na to, chto on izvinilsya, ya vse yeshchyo v beshenstve. — Even though he apologized, I'm still furious."
    ],
    [
     "Я не хотел, чтобы Том ходил, но он всё равно пошёл.",
     "Ya ne khotel, chtoby Tom khodil, no on vsyo ravno poshyol. — I didn't want Tom to go, but he went anyway."
    ],
    [
     "Впрочем, есть исключения.",
     "Vprochem, yest' isklyucheniya. — There are exceptions, however."
    ]
   ],
   "drills": [
    [
     "Say in Russian: The child had no overcoat on although it was very cold.",
     [
      "Ребёнок был без пальто, хотя было очень холодно.",
      "На ребёнке не было пальто, хотя было очень холодно."
     ]
    ],
    [
     "Say in Russian with несмотря на: The girl went to school in spite of her illness.",
     [
      "Девочка пошла в школу, несмотря на болезнь."
     ]
    ],
    [
     "Say in Russian with всё-таки: She didn't come after all.",
     [
      "Всё-таки она не пришла."
     ]
    ],
    [
     "Say in Russian: I'm not going (on foot) anyway.",
     [
      "Я всё равно не пойду.",
      "Я в любом случае не пойду."
     ]
    ],
    [
     "Say in Russian: They are not coming even if they can.",
     [
      "Они не придут, даже если смогут."
     ]
    ],
    [
     "Say in Russian: However, I am not a specialist.",
     [
      "Впрочем, я не специалист."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Он всё-таки извинился (He did apologize)",
   "lines": [
    [
     "A",
     "Ты всё ещё злишься на Тома?",
     "Ty vsyo yeshchyo zlish'sya na Toma? — Are you still mad at Tom?"
    ],
    [
     "B",
     "Несмотря на то, что он извинился, я все ещё в бешенстве.",
     "Nesmotrya na to, chto on izvinilsya, ya vse yeshchyo v beshenstve. — Even though he apologized, I'm still furious."
    ],
    [
     "A",
     "Но он всё-таки извинился.",
     "No on vsyo-taki izvinilsya. — But he did apologize after all."
    ],
    [
     "B",
     "Да, но я всё равно не хочу его видеть.",
     "Da, no ya vsyo ravno ne khochu yego videt'. — Yes, but I still don't want to see him."
    ],
    [
     "A",
     "Хотя он и был не прав, он твой друг.",
     "Khotya on i byl ne prav, on tvoy drug. — Although he was wrong, he is your friend."
    ],
    [
     "B",
     "Впрочем, ты прав. Я с ним поговорю.",
     "Vprochem, ty prav. Ya s nim pogovoryu. — Then again, you're right. I'll talk to him."
    ],
    [
     "A",
     "Даже если он опять опоздает?",
     "Dazhe yesli on opyat' opozdayet? — Even if he is late again?"
    ],
    [
     "B",
     "Даже если опоздает. В любом случае, он мой друг.",
     "Dazhe yesli opozdayet. V lyubom sluchaye, on moy drug. — Even if he is late. In any case, he is my friend."
    ]
   ],
   "qs": [
    {
     "q": "How does B feel although Tom apologized?",
     "a": [
      "still furious",
      "furious"
     ]
    },
    {
     "q": "What does B decide to do in the end?",
     "a": [
      "talk to Tom",
      "talk to him"
     ]
    },
    {
     "q": "What does A say Tom is, despite being wrong?",
     "a": [
      "B's friend",
      "a friend"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Cause and effect: из-за, так что, вот почему",
  "goal": "Link a cause and its result across clauses and sentences with из-за, благодаря, так как, так что, вот почему and по этой причине.",
  "can": [
   "Name a cause with из-за + genitive and благодаря + dative",
   "Introduce a reason clause with так как and a result clause with так что",
   "Point back to a cause with вот почему, поэтому … и and по этой причине"
  ],
  "words": [
   [
    "из-за",
    "because of (negative or neutral cause) + genitive",
    "prep",
    "iz-za"
   ],
   [
    "вот почему",
    "that's why",
    "phrase",
    "vot pochemu"
   ],
   [
    "так что",
    "so, so that (result)",
    "conj",
    "tak što"
   ],
   [
    "так как",
    "since, as (reason)",
    "conj",
    "tak kak"
   ],
   [
    "причина",
    "reason, cause",
    "n",
    "pričína"
   ],
   [
    "по этой причине",
    "for this reason",
    "phrase",
    "po etoy prichine"
   ],
   [
    "пробки",
    "traffic jam (genitive); из-за пробки = because of a traffic jam",
    "n",
    "probki"
   ],
   [
    "отменили",
    "(they) cancelled; was cancelled",
    "v",
    "otmenili"
   ],
   [
    "виноват",
    "guilty, to blame",
    "adj",
    "vinovat"
   ],
   [
    "усилиям",
    "efforts (dative); благодаря его усилиям = thanks to his efforts",
    "n",
    "usiliyam"
   ],
   [
    "устали",
    "(you/they) got tired",
    "v",
    "ustali"
   ],
   [
    "отдохнуть",
    "to rest",
    "v",
    "otdoxnútʹ"
   ],
   [
    "толпа",
    "crowd",
    "n",
    "tolpá"
   ],
   [
    "из-за этого",
    "because of this",
    "phrase",
    "iz-za etogo"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: из-за, благодаря, так как, так что",
   "summary": "Матч отменили из-за дождя. (The match was cancelled due to rain.)",
   "body": [
    "The cause of something unwelcome or neutral is **из-за** + genitive: **Матч отменили из-за дождя.**, **Я опоздал на встречу из-за пробки.**, **Мы не могли выйти из-за дождя.** A welcome cause takes **благодаря** + dative: **Только благодаря тебе я ещё жив.**, **Благодаря его усилиям весь экипаж был спасен.** Blame on a person is **по твоей вине**: **По твоей вине я потерял аппетит.**",
    "To give the reason as a clause, **так как** opens it and may stand first: **Так как вы устали, вы должны отдохнуть.**, **Так как было воскресенье, в супермаркете была толпа.** It is more written than потому что, which you learnt at A1 and which never starts the sentence.",
    "To give the result as a clause, **так что** follows the cause: **Там дождь, так что я на улицу не пойду.**, **Вчера было воскресенье, так что я весь день спал.** The adverb **поэтому** does the same inside one sentence: **Я стал старше, поэтому я стал смотреть на вещи по-другому.**",
    "Across sentence boundaries the result is pointed back to its cause with **Вот почему** or **Поэтому … и**: **Вот почему я опоздал.** = **Поэтому я и опоздал.** The particle и after поэтому marks the result as the thing being explained. More formal links are **По этой причине я ушёл с работы.** and **Из-за этого у меня совсем не было времени.**"
   ],
   "ex": [
    [
     "Матч отменили из-за дождя.",
     "Match otmenili iz-za dozhdya. — The match was cancelled due to rain."
    ],
    [
     "Только благодаря тебе я ещё жив.",
     "Tol'ko blagodarya tebe ya yeshchyo zhiv. — I owe it to you that I am still alive."
    ],
    [
     "Так как вы устали, вы должны отдохнуть.",
     "Tak kak vy ustali, vy dolzhny otdokhnut'. — Since you're tired, you should rest."
    ],
    [
     "Там дождь, так что я на улицу не пойду.",
     "Tam dozhd', tak chto ya na ulitsu ne poydu. — It's raining, so I won't go out."
    ],
    [
     "Поэтому я и опоздал.",
     "Poetomu ya i opozdal. — That's why I was late."
    ],
    [
     "По этой причине я ушёл с работы.",
     "Po etoy prichine ya ushyol s raboty. — This is why I quit the job."
    ]
   ],
   "drills": [
    [
     "Say in Russian with из-за: We couldn't go out because of the rain.",
     [
      "Мы не могли выйти из-за дождя.",
      "Мы не могли выйти на улицу из-за дождя.",
      "Мы не смогли выйти из-за дождя."
     ]
    ],
    [
     "Say in Russian with вот почему: That's why I was late.",
     [
      "Вот почему я опоздал."
     ]
    ],
    [
     "Say in Russian: I was late for the meeting because of a traffic jam.",
     [
      "Я опоздал на встречу из-за пробки."
     ]
    ],
    [
     "Say in Russian: Thanks to his efforts, all the crew were saved.",
     [
      "Благодаря его усилиям весь экипаж был спасен."
     ]
    ],
    [
     "Say in Russian with так как, politely (вы): Since you're tired, you should rest.",
     [
      "Так как вы устали, вы должны отдохнуть."
     ]
    ],
    [
     "Say in Russian: This is why I quit the job.",
     [
      "По этой причине я ушёл с работы."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Почему ты не пришёл? (Why didn't you come?)",
   "lines": [
    [
     "A",
     "Почему ты не пришёл вчера?",
     "Pochemu ty ne prishyol vchera? — Why didn't you come yesterday?"
    ],
    [
     "B",
     "Матч отменили из-за дождя, поэтому я остался дома.",
     "Match otmenili iz-za dozhdya, poetomu ya ostalsya doma. — The match was cancelled because of the rain, so I stayed home."
    ],
    [
     "A",
     "Поэтому ты мне и не позвонил?",
     "Poetomu ty mne i ne pozvonil? — Is that why you didn't call me?"
    ],
    [
     "B",
     "Нет, я не позвонил, так как телефон снова не работал.",
     "Net, ya ne pozvonil, tak kak telefon snova ne rabotal. — No, I didn't call because the phone was out of order again."
    ],
    [
     "A",
     "Вот почему я не могла тебя найти!",
     "Vot pochemu ya ne mogla tebya nayti! — That's why I couldn't find you!"
    ],
    [
     "B",
     "Да. Но благодаря Тому я всё узнал.",
     "Da. No blagodarya Tomu ya vsyo uznal. — Yes. But thanks to Tom I found everything out."
    ],
    [
     "A",
     "Так как ты теперь всё знаешь, помоги мне.",
     "Tak kak ty teper' vsyo znayesh', pomogi mne. — Since you know everything now, help me."
    ]
   ],
   "qs": [
    {
     "q": "Why did B stay home?",
     "a": [
      "the match was cancelled because of the rain",
      "the match was cancelled"
     ]
    },
    {
     "q": "Why didn't B call?",
     "a": [
      "the phone was not working",
      "the phone was out of order"
     ]
    },
    {
     "q": "Thanks to whom did B find everything out?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (80–120 words) explaining to a colleague why you missed yesterday's meeting and what happened as a result. Give at least two causes and two results, using из-за, так как, поэтому or вот почему.",
   "sub": "A cause with из-за + genitive; a reason clause with так как; a result with поэтому or так что; a sentence-initial Вот почему linking back to the cause.",
   "use": [
    "из-за",
    "вот почему",
    "так как"
   ],
   "model": [
    "Здравствуйте, Мэри! Хочу объяснить, почему меня не было на вчерашней встрече. Из-за сильного снега и пробок я ехал до офиса почти три часа. Так как я забыл телефон дома, я не смог Вас предупредить. Когда я наконец приехал, встреча уже закончилась. Из-за этого я не поговорил с клиентом, так что мне пришлось написать ему письмо. Он был занят и ответил только сегодня. Вот почему отчёт ещё не готов. Мне очень неприятно. Я закончу его завтра утром. Ещё раз прошу прощения!",
    "Each step names a cause or a result and links back to the previous one: из-за, так как, из-за этого, так что, вот почему."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Degrees of agreement: согласен, отчасти, совершенно не прав",
  "goal": "Agree fully, partly or not at all, and limit your agreement to one point.",
  "can": [
   "Agree fully with Согласен целиком и полностью and Ты прав на все сто",
   "Limit agreement with В этом я с вами согласен and Не уверен, что согласен с тобой",
   "Disagree in steps: В этом вы не правы, Я против, По-моему, ты совершенно не прав"
  ],
  "words": [
   [
    "согласен",
    "agree, in agreement (man)",
    "adj",
    "soglasen"
   ],
   [
    "согласна",
    "agree, in agreement (woman)",
    "adj",
    "soglasna"
   ],
   [
    "совершенно",
    "completely, absolutely",
    "adv",
    "sovershenno"
   ],
   [
    "на все сто",
    "a hundred percent",
    "phrase",
    "na vse sto"
   ],
   [
    "целиком и полностью",
    "wholly and completely",
    "phrase",
    "tselikom i polnost'yu"
   ],
   [
    "верно",
    "correct, true",
    "adv",
    "verno"
   ],
   [
    "против",
    "against",
    "prep",
    "prótiv"
   ],
   [
    "не уверен",
    "not sure (man)",
    "phrase",
    "ne uveren"
   ],
   [
    "сомневаюсь",
    "I doubt",
    "v",
    "somnevayus'"
   ],
   [
    "безоговорочно",
    "unreservedly",
    "adv",
    "bezogovorochno"
   ],
   [
    "мнение",
    "opinion",
    "n",
    "mnénije"
   ],
   [
    "по существу",
    "essentially, in substance",
    "phrase",
    "po suščestvu"
   ],
   [
    "придерживаюсь",
    "I hold (an opinion), I stick to",
    "v",
    "priderzhivayus'"
   ],
   [
    "не прав",
    "wrong (man)",
    "phrase",
    "ne prav"
   ]
  ],
  "grammar": {
   "title": "Agreeing and disagreeing by degrees",
   "summary": "В этом я с вами согласен. (I agree with you on this point.)",
   "body": [
    "Agreement is a short adjective: **согласен** (man), **согласна** (woman), **согласны** (plural). The person agreed with follows **с** + instrumental: **согласен с тобой / с вами / с Вашим мнением**. On its own, **Согласен?** asks *Do you agree?* and **Верно.** or **Точно.** confirms.",
    "To agree completely, add an intensifier: **Согласен целиком и полностью.**, **Согласен безоговорочно.**, **В этом я с вами совершенно согласен.**, or tell the other person **Ты прав на все сто.** — *you're a hundred percent right*.",
    "To agree only partly, limit the scope with **в этом** (*on this point*) or **по существу** (*in substance*): **В этом я с тобой согласен.**, **По существу я согласен с Вашим мнением.** Doubt is softer than refusal: **Не уверен, что согласен с тобой.**, **Я сомневаюсь.**, **Я придерживаюсь того же мнения.** states that your view has not changed.",
    "Disagreement also comes in steps. Mild: **В этом вы не правы.** (only on this point). Direct: **Я против.** / **Я против этой идеи.** Strong, framed as your opinion: **По-моему, ты совершенно не прав.** Note **прав / права / правы** agree with the person: **Ты права.** to a woman, **Вы правы.** politely."
   ],
   "ex": [
    [
     "В этом я с вами совершенно согласен.",
     "V etom ya s vami sovershenno soglasen. — I agree completely with you on this point."
    ],
    [
     "Согласен целиком и полностью.",
     "Soglasen tselikom i polnost'yu. — I wholeheartedly agree."
    ],
    [
     "Не уверен, что согласен с тобой.",
     "Ne uveren, chto soglasen s toboy. — I'm not sure that I agree with you."
    ],
    [
     "По существу я согласен с Вашим мнением.",
     "Po sushchestvu ya soglasen s Vashim mneniyem. — Basically, I agree with your opinion."
    ],
    [
     "В этом вы не правы.",
     "V etom vy ne pravy. — You're wrong about that."
    ],
    [
     "По-моему, ты совершенно не прав.",
     "Po-moyemu, ty sovershenno ne prav. — I think you're completely wrong."
    ]
   ],
   "drills": [
    [
     "Say in Russian, as a man to someone you address as вы: I agree with you on this point.",
     [
      "В этом я с вами согласен."
     ]
    ],
    [
     "Say in Russian, to a male friend: You're absolutely right (a hundred percent).",
     [
      "Ты прав на все сто."
     ]
    ],
    [
     "Say in Russian, as a man to a friend: I'm not sure that I agree with you.",
     [
      "Не уверен, что согласен с тобой."
     ]
    ],
    [
     "Say in Russian, as a man: I wholeheartedly agree (with an intensifier after согласен).",
     [
      "Согласен целиком и полностью.",
      "Согласен безоговорочно.",
      "Согласен всей душой.",
      "Согласен всем сердцем."
     ]
    ],
    [
     "Say in Russian, politely (вы): You're wrong about that.",
     [
      "В этом вы не правы."
     ]
    ],
    [
     "Say in Russian in two words: I disagree (I'm against).",
     [
      "Я против."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Лучшее произведение? (His best work?)",
   "lines": [
    [
     "A",
     "По-моему, этот роман — его лучшее произведение.",
     "Po-moyemu, etot roman — yego luchsheye proizvedeniye. — In my opinion, this novel is his best work."
    ],
    [
     "B",
     "Не уверен, что согласен с тобой. Его первая книга лучше.",
     "Ne uveren, chto soglasen s toboy. Yego pervaya kniga luchshe. — I'm not sure I agree with you. His first book is better."
    ],
    [
     "A",
     "В этом ты не прав. Первая книга слишком длинная.",
     "V etom ty ne prav. Pervaya kniga slishkom dlinnaya. — You're wrong about that. The first book is too long."
    ],
    [
     "B",
     "Верно, она длинная. Но она интересная.",
     "Verno, ona dlinnaya. No ona interesnaya. — True, it is long. But it is interesting."
    ],
    [
     "A",
     "В этом я с тобой согласен.",
     "V etom ya s toboy soglasen. — I agree with you on this point."
    ],
    [
     "B",
     "Значит, ты согласен, что она лучше?",
     "Znachit, ty soglasen, chto ona luchshe? — So you agree that it is better?"
    ],
    [
     "A",
     "Нет. Я придерживаюсь того же мнения.",
     "Net. Ya priderzhivayus' togo zhe mneniya. — No. I am of the same opinion as before."
    ]
   ],
   "qs": [
    {
     "q": "Which book does B prefer?",
     "a": [
      "the first book",
      "his first book"
     ]
    },
    {
     "q": "On which point does A agree with B?",
     "a": [
      "that the first book is interesting",
      "it is interesting"
     ]
    },
    {
     "q": "Does A change his opinion in the end?",
     "a": [
      "no",
      "no, he keeps the same opinion"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hedging and stance: кажется, судя по, насколько мне известно",
  "goal": "Mark how sure you are and where your knowledge comes from, with inference, evidence and limiting hedges.",
  "can": [
   "Open a claim with an inference hedge: Похоже, Кажется, Видимо, Скорее всего",
   "Cite evidence with Судя по … and должно быть",
   "Limit a claim with Насколько мне известно and frame stance with Честно говоря, На мой взгляд, Боюсь"
  ],
  "words": [
   [
    "кажется",
    "it seems",
    "v",
    "kážetsja"
   ],
   [
    "похоже",
    "it looks like, apparently",
    "adv",
    "pokhozhe"
   ],
   [
    "видимо",
    "apparently, evidently",
    "adv",
    "vidimo"
   ],
   [
    "судя по",
    "judging by + dative",
    "phrase",
    "sudya po"
   ],
   [
    "насколько мне известно",
    "as far as I know",
    "phrase",
    "naskol'ko mne izvestno"
   ],
   [
    "насколько я знаю",
    "as far as I know",
    "phrase",
    "naskol'ko ya znayu"
   ],
   [
    "скорее всего",
    "most likely",
    "phrase",
    "skoreye vsego"
   ],
   [
    "боюсь",
    "I'm afraid (that)",
    "v",
    "boyus'"
   ],
   [
    "честно говоря",
    "honestly, to tell the truth",
    "phrase",
    "chestno govorya"
   ],
   [
    "на мой взгляд",
    "in my view",
    "phrase",
    "na moj vzgljad"
   ],
   [
    "должно быть",
    "must be, presumably",
    "phrase",
    "dolzhno byt'"
   ],
   [
    "почти уверен",
    "almost sure",
    "phrase",
    "pochti uveren"
   ],
   [
    "не могу сказать",
    "I can't say",
    "phrase",
    "ne mogu skazat'"
   ],
   [
    "безусловно",
    "certainly, unquestionably",
    "adv",
    "bezuslovno"
   ]
  ],
  "grammar": {
   "title": "Hedging: inference, evidence and limits on a claim",
   "summary": "Судя по его акценту, он, должно быть, из Осаки. (Judging from his accent, he must be from Osaka.)",
   "body": [
    "At B2 you learnt возможно and наверное, which grade how probable something is. The hedges here do a different job: they tell the listener how you know. Sentence-initial **Похоже,** / **Кажется,** / **Видимо,** present the claim as your inference from what you see: **Похоже, что погода ухудшилась. Нет?**, **Кажется, намечается свадьба.**, **Видимо, деньги будут поделены поровну между ними двумя.** The hedge is set off by a comma and the rest of the sentence is a plain statement.",
    "To name the evidence, use **Судя по** + dative, and mark the conclusion with **должно быть** inside the clause: **Судя по его акценту, он, должно быть, из Осаки.** **Скорее всего** does the same for a best guess about cause: **Скорее всего, это и повлияло на их решение.** — the particle и singles out *this* as the likely factor.",
    "To limit a claim to your own knowledge, open with **Насколько я знаю,** or **Насколько мне известно,**: **Насколько мне известно, Том всё ещё женат.**, **Насколько я знаю, этого никогда не было.** The listener understands that you do not vouch for more than you know.",
    "Stance markers frame the whole statement: **Честно говоря, волноваться не о чем.** (candour), **На мой взгляд, он не подходит для работы.** (personal view), **Боюсь, мы в меньшинстве.** (unwelcome news). To strengthen rather than weaken, say **Я почти уверен, что так и будет.** or simply **Безусловно.**; to refuse to commit, **Не могу сказать.**"
   ],
   "ex": [
    [
     "Судя по его акценту, он, должно быть, из Осаки.",
     "Sudya po yego aktsentu, on, dolzhno byt', iz Osaki. — Judging from his accent, he must be from Osaka."
    ],
    [
     "Насколько мне известно, Том всё ещё женат.",
     "Naskol'ko mne izvestno, Tom vsyo yeshchyo zhenat. — As far as I know, Tom is still married."
    ],
    [
     "Похоже, что погода ухудшилась. Нет?",
     "Pokhozhe, chto pogoda ukhudshilas'. Net? — Looks like the weather's gotten worse, eh?"
    ],
    [
     "Видимо, деньги будут поделены поровну между ними двумя.",
     "Vidimo, den'gi budut podeleny porovnu mezhdu nimi dvumya. — The money will probably be split evenly between those two."
    ],
    [
     "Скорее всего, это и повлияло на их решение.",
     "Skoreye vsego, eto i povliyalo na ikh resheniye. — That was probably what influenced their decision."
    ],
    [
     "Боюсь, мы в меньшинстве.",
     "Boyus', my v men'shinstve. — I'm afraid we're in the minority."
    ]
   ],
   "drills": [
    [
     "Say in Russian: As far as I know, that never happened.",
     [
      "Насколько я знаю, этого никогда не было.",
      "Насколько мне известно, этого никогда не было.",
      "Насколько я знаю, такого никогда не было.",
      "Насколько мне известно, такого никогда не было."
     ]
    ],
    [
     "Say in Russian: Judging from his accent, he must be from Osaka.",
     [
      "Судя по его акценту, он, должно быть, из Осаки."
     ]
    ],
    [
     "Say in Russian: I'm afraid I'm not much of a cook.",
     [
      "Боюсь, повар из меня не очень."
     ]
    ],
    [
     "Say in Russian with похоже: It looks like today will be a long day.",
     [
      "Похоже, день сегодня будет долгим.",
      "Похоже, день будет долгим."
     ]
    ],
    [
     "Say in Russian: Honestly, there's nothing to worry about.",
     [
      "Честно говоря, волноваться не о чем."
     ]
    ],
    [
     "Say in Russian: In my opinion he is not fit for the work.",
     [
      "На мой взгляд, он не подходит для работы."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Придёт ли Том? (Will Tom come?)",
   "lines": [
    [
     "A",
     "Похоже, что погода ухудшилась. Нет?",
     "Pokhozhe, chto pogoda ukhudshilas'. Net? — Looks like the weather's gotten worse, eh?"
    ],
    [
     "B",
     "Кажется, завтра будет дождь. Скорее всего, полёт отменят.",
     "Kazhetsya, zavtra budet dozhd'. Skoreye vsego, polyot otmenyat. — It seems it'll rain tomorrow. Most likely the flight will be cancelled."
    ],
    [
     "A",
     "Насколько мне известно, Том всё ещё в Бостоне.",
     "Naskol'ko mne izvestno, Tom vsyo yeshchyo v Bostone. — As far as I know, Tom is still in Boston."
    ],
    [
     "B",
     "Судя по его письму, он, должно быть, уже в Чикаго.",
     "Sudya po yego pis'mu, on, dolzhno byt', uzhe v Chikago. — Judging by his letter, he must already be in Chicago."
    ],
    [
     "A",
     "Боюсь, мы его не увидим.",
     "Boyus', my yego ne uvidim. — I'm afraid we won't see him."
    ],
    [
     "B",
     "Честно говоря, волноваться не о чем. Я почти уверен, что он придёт.",
     "Chestno govorya, volnovat'sya ne o chem. Ya pochti uveren, chto on pridyot. — Honestly, there's nothing to worry about. I'm almost sure he will come."
    ],
    [
     "A",
     "На мой взгляд, он не придёт. Впрочем, видимо, я ошибался раньше.",
     "Na moy vzglyad, on ne pridyot. Vprochem, vidimo, ya oshibalsya ran'she. — In my view he won't come. Then again, apparently I was wrong before."
    ]
   ],
   "qs": [
    {
     "q": "What does B think will happen to the flight?",
     "a": [
      "it will most likely be cancelled",
      "cancelled"
     ]
    },
    {
     "q": "What evidence does B cite for Tom being in Chicago?",
     "a": [
      "his letter",
      "Tom's letter"
     ]
    },
    {
     "q": "Is B sure Tom will come?",
     "a": [
      "almost sure",
      "yes, almost sure"
     ]
    }
   ]
  },
  "text": {
   "title": "Город изменился",
   "kind": "Opinion",
   "paras": [
    [
     "По-моему, наш город за последние годы изменился. Насколько я знаю, раньше здесь было тихо, а сейчас так шумно.",
     "Po-moyemu, nash gorod za posledniye gody izmenilsya. Naskol'ko ya znayu, ran'she zdes' bylo tikho, a seychas tak shumno. — In my opinion our town has changed in recent years. As far as I know, it used to be quiet here, and now it is so noisy."
    ],
    [
     "Судя по новым домам, людей стало намного больше. Скорее всего, это и повлияло на цены.",
     "Sudya po novym domam, lyudey stalo namnogo bol'she. Skoreye vsego, eto i povliyalo na tseny. — Judging by the new houses, there are far more people. Most likely that is what affected prices."
    ],
    [
     "Честно говоря, я не уверен, что это плохо. Видимо, бедные становятся ещё беднее, но, похоже, найти работу стало легче.",
     "Chestno govorya, ya ne uveren, chto eto plokho. Vidimo, bednyye stanovyatsya yeshchyo bedneye, no, pokhozhe, nayti rabotu stalo legche. — Honestly, I am not sure that this is bad. Apparently the poor are getting poorer, but it seems finding work has become easier."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer cite as evidence that the population has grown?",
     "a": [
      "the new houses",
      "new houses"
     ]
    },
    {
     "q": "What does the writer think the growth most likely affected?",
     "a": [
      "prices"
     ]
    },
    {
     "q": "Is the writer certain that the change is bad?",
     "a": [
      "no",
      "no, not sure"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Idioms and proverbs: не покладая рук, как две капли воды",
  "goal": "Recognise and use common Russian idioms and proverbs in their fixed form, and know what changes inside them.",
  "can": [
   "Use verb idioms whose verb inflects: сойти с ума, свести с ума, валять дурака",
   "Use fixed comparisons and adverbial idioms: не покладая рук, как две капли воды, с глазу на глаз",
   "Quote proverbs as whole sentences: Не всё то золото, что блестит"
  ],
  "words": [
   [
    "не покладая рук",
    "tirelessly (literally: not laying down one's hands)",
    "phrase",
    "ne pokladaya ruk"
   ],
   [
    "сошёл с ума",
    "went mad, has gone crazy (he)",
    "phrase",
    "soshyol s uma"
   ],
   [
    "свести с ума",
    "to drive (someone) crazy",
    "phrase",
    "svesti s uma"
   ],
   [
    "как две капли воды",
    "like two peas in a pod (literally: like two drops of water)",
    "phrase",
    "kak dve kapli vody"
   ],
   [
    "из мухи слона",
    "a mountain out of a molehill (literally: an elephant out of a fly)",
    "phrase",
    "iz mukhi slona"
   ],
   [
    "не в своей тарелке",
    "ill at ease (literally: not in one's own plate)",
    "phrase",
    "ne v svoyey tarelke"
   ],
   [
    "от всего сердца",
    "wholeheartedly, from the heart",
    "phrase",
    "ot vsego serdtsa"
   ],
   [
    "валять дурака",
    "to fool around, to make a fool of oneself",
    "phrase",
    "valyat' duraka"
   ],
   [
    "с глазу на глаз",
    "in private, face to face",
    "phrase",
    "s glazu na glaz"
   ],
   [
    "убить двух зайцев",
    "to kill two birds (literally: two hares)",
    "phrase",
    "ubit' dvukh zaytsev"
   ],
   [
    "пальцем не пошевелит",
    "won't lift a finger",
    "phrase",
    "pal'tsem ne poshevelit"
   ],
   [
    "как дома",
    "at home, at ease (чувствуйте себя как дома)",
    "phrase",
    "kak doma"
   ],
   [
    "всему своё время",
    "there is a time for everything",
    "phrase",
    "vsemu svoyo vremya"
   ],
   [
    "тише едешь — дальше будешь",
    "more haste, less speed (literally: ride quieter, get further)",
    "phrase",
    "tishe yedesh' — dal'she budesh'"
   ]
  ],
  "grammar": {
   "title": "Idioms and proverbs: fixed form, figurative meaning",
   "summary": "Том работал не покладая рук. (Tom worked hard; literally: without laying down his hands.)",
   "body": [
    "An idiom is a word group whose meaning is not the sum of its words. **Том работал не покладая рук.** means simply *Tom worked hard*; **не покладая рук** is an old verbal adverb phrase that no longer changes. Such adverbial idioms attach to a verb and stay fixed: **Мне нужно поговорить с тобой. С глазу на глаз.** (*in private*), **Я говорил от всего сердца.** (*from the heart*).",
    "In verb idioms only the verb inflects; the rest is frozen. **сойти с ума** (*to go mad*): **Ты с ума сошёл?**, **Она с ума сошла?**, **Кажется, я сошёл с ума.** Its causative partner **свести / сводить с ума** takes an object: **Этот шум сводит меня с ума.**, **Она хочет свести меня с ума.** Likewise **валять дурака**: **Хватит валять дурака. Все над тобой смеются.**, and **делать из мухи слона**: **Не делай из мухи слона!**, **Пётр всегда делает из мухи слона.**",
    "Fixed comparisons with **как** describe a state or likeness: **Братья похожи друг на друга как две капли воды.** (*as like as two peas*), **Чувствуйте себя как дома.** (*make yourself at home*), **Я чувствую себя совсем не в своей тарелке.** (*ill at ease*). The negative idiom **и пальцем не пошевелит** uses the emphatic и: **Он и пальцем не пошевелит.**",
    "Proverbs are complete sentences quoted as they are, often with a verbless or contrasting shape: **Не всё то золото, что блестит.**, **В гостях хорошо, а дома лучше.**, **Тише едешь — дальше будешь.**, **Яблоко от яблони недалеко падает.**, **Всему своё время.** To introduce one, say **Ты знаешь, как говорят:** and quote it, as in the attested **Ты знаешь, как говорят: «что посеешь, то и пожнёшь».**"
   ],
   "ex": [
    [
     "Том работал не покладая рук.",
     "Tom rabotal ne pokladaya ruk. — Tom worked hard."
    ],
    [
     "Братья похожи друг на друга как две капли воды.",
     "Brat'ya pokhozhi drug na druga kak dve kapli vody. — The two brothers are as like as two peas."
    ],
    [
     "Не делай из мухи слона!",
     "Ne delay iz mukhi slona! — Don't make an elephant out of a fly!"
    ],
    [
     "Хватит валять дурака. Все над тобой смеются.",
     "Khvatit valyat' duraka. Vse nad toboy smeyutsya. — Stop making a fool of yourself. Everyone is laughing at you."
    ],
    [
     "Не всё то золото, что блестит.",
     "Ne vsyo to zoloto, chto blestit. — All that glitters is not gold."
    ],
    [
     "В гостях хорошо, а дома лучше.",
     "V gostyakh khorosho, a doma luchshe. — There is no place like home."
    ]
   ],
   "drills": [
    [
     "Say in Russian with the idiom 'not laying down one's hands': Tom worked hard.",
     [
      "Том работал не покладая рук."
     ]
    ],
    [
     "Say in Russian: Don't make an elephant out of a fly!",
     [
      "Не делай из мухи слона!"
     ]
    ],
    [
     "Say in Russian (the Russian proverb has hares and one shot): Kill two birds with one stone.",
     [
      "Убить двух зайцев одним выстрелом."
     ]
    ],
    [
     "Say in Russian, politely (вы): Make yourself at home.",
     [
      "Чувствуйте себя как дома."
     ]
    ],
    [
     "Say in Russian: All that glitters is not gold.",
     [
      "Не всё то золото, что блестит."
     ]
    ],
    [
     "Say in Russian: He wouldn't even lift a finger.",
     [
      "Он и пальцем не пошевелит."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Время — деньги (Time is money)",
   "lines": [
    [
     "A",
     "Ты выглядишь усталым.",
     "Ty vyglyadish' ustalym. — You look tired."
    ],
    [
     "B",
     "Вчера я весь день работал не покладая рук.",
     "Vchera ya ves' den' rabotal ne pokladaya ruk. — I worked hard all day long yesterday."
    ],
    [
     "A",
     "Этот шум сводит меня с ума. Пойдём отсюда?",
     "Etot shum svodit menya s uma. Poydyom otsyuda? — This noise is driving me crazy. Shall we get out of here?"
    ],
    [
     "B",
     "Не делай из мухи слона! Это всего на пять минут.",
     "Ne delay iz mukhi slona! Eto vsego na pyat' minut. — Don't make a mountain out of a molehill! It's only for five minutes."
    ],
    [
     "A",
     "Ладно. Мне нужно поговорить с тобой. С глазу на глаз.",
     "Ladno. Mne nuzhno pogovorit' s toboy. S glazu na glaz. — Fine. I need to talk to you. In private."
    ],
    [
     "B",
     "Всему своё время. Сначала поедим, а потом пойдём.",
     "Vsemu svoyo vremya. Snachala poyedim, a potom poydyom. — There is a time for everything. First we'll eat, and then we'll go."
    ],
    [
     "A",
     "Ты знаешь, как говорят: время - деньги.",
     "Ty znayesh', kak govoryat: vremya - den'gi. — You know what they say: time is money."
    ],
    [
     "B",
     "А я говорю: тише едешь — дальше будешь.",
     "A ya govoryu: tishe yedesh' — dal'she budesh'. — And I say: more haste, less speed."
    ]
   ],
   "qs": [
    {
     "q": "Why is B tired?",
     "a": [
      "worked hard all day yesterday",
      "worked all day"
     ]
    },
    {
     "q": "How does A want to talk to B?",
     "a": [
      "in private",
      "face to face"
     ]
    },
    {
     "q": "Which proverb does B answer with?",
     "a": [
      "Тише едешь — дальше будешь",
      "more haste, less speed"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal requests and complaints: Не могли бы Вы…, Я бы хотел…",
  "goal": "Make a request, lodge a complaint and respond to one in formal written or spoken Russian.",
  "can": [
   "Request with Не могли бы Вы + infinitive and Будьте добры",
   "State a formal wish or complaint with Я бы хотел + infinitive or noun",
   "Use the vocabulary of complaints and replies: жалоба, в течение трёх дней, извинились за доставленные неудобства"
  ],
  "words": [
   [
    "жалоба",
    "complaint",
    "n",
    "zhaloba"
   ],
   [
    "в течение",
    "within, during + genitive",
    "prep",
    "v techeniye"
   ],
   [
    "будьте добры",
    "would you be so kind, please",
    "phrase",
    "bud'te dobry"
   ],
   [
    "будьте любезны",
    "be so kind, kindly",
    "phrase",
    "bud'te lyubezny"
   ],
   [
    "не могли бы Вы",
    "could you (formal request)",
    "phrase",
    "ne mogli by Vy"
   ],
   [
    "уделить",
    "to spare, to give (time)",
    "v",
    "udelit'"
   ],
   [
    "заранее",
    "in advance",
    "adv",
    "zaráneje"
   ],
   [
    "поставить в известность",
    "to inform, to notify",
    "phrase",
    "postavit' v izvestnost'"
   ],
   [
    "извинились",
    "(they) apologized",
    "v",
    "izvinilis'"
   ],
   [
    "прошу прощения",
    "I beg your pardon, excuse me",
    "phrase",
    "proshu proshcheniya"
   ],
   [
    "позвольте",
    "allow me, may I (formal)",
    "v",
    "pozvol'te"
   ],
   [
    "возместим",
    "we will compensate, make up for",
    "v",
    "vozmestim"
   ],
   [
    "убытки",
    "losses",
    "n",
    "ubytki"
   ],
   [
    "подскажите",
    "could you tell me (polite request for information)",
    "v",
    "podskazhite"
   ]
  ],
  "grammar": {
   "title": "Formal requests and complaints: Не могли бы Вы…, Я бы хотел…",
   "summary": "Не могли бы Вы уделить мне ещё несколько минут? (Could you give me a few more minutes?)",
   "body": [
    "The most formal spoken request is a negative conditional question: **Не могли бы Вы** + infinitive — **Не могли бы Вы уделить мне ещё несколько минут?**, **Не могли бы Вы принести мне одеяло?** The past form **могли** plus the particle **бы** makes the question hypothetical, so refusal costs nothing; **пожалуйста** can be inserted: **Вы не могли бы, пожалуйста, успокоиться?** In a letter, Вы is capitalised.",
    "**Будьте добры** and **Будьте любезны** open a request or stand before the thing requested: **Будьте добры, Вы не могли бы одолжить мне свой словарь?**, **Будьте добры, подскажите Ваш адрес.**, **Будьте добры, место у окна.** **Позвольте** / **Разрешите** + infinitive asks leave formally: **Позвольте представиться.**, **Позвольте вас прервать.**",
    "A wish or complaint is stated with **Я бы хотел** (a woman: **Я бы хотела**) + infinitive or noun: **Я бы хотел написать жалобу.**, **Я бы хотел получить объяснение.**, **Я хотел бы двухместный номер подешевле.** To notify someone formally, **поставить в известность о том, что**: **Я лишь хотел поставить вас в известность о том, что у меня свидание.**",
    "The reply side has its own fixed phrases: an apology **Они извинились за доставленные неудобства.** (*apologized for the inconvenience caused*), **Мы сожалеем о его ошибке.**, a promise **Мы возместим убытки.**, and a time limit with **в течение** + genitive: **Я отвечу вам в течение трёх дней.**, **Предложение будет действительно в течение тридцати дней.** Close with **Заранее спасибо вам за помощь.**"
   ],
   "ex": [
    [
     "Не могли бы Вы уделить мне ещё несколько минут?",
     "Ne mogli by Vy udelit' mne yeshchyo neskol'ko minut? — Could you give me a few more minutes?"
    ],
    [
     "Будьте добры, Вы не могли бы одолжить мне свой словарь?",
     "Bud'te dobry, Vy ne mogli by odolzhit' mne svoy slovar'? — Could you please lend me your dictionary?"
    ],
    [
     "Я бы хотел написать жалобу.",
     "Ya by khotel napisat' zhalobu. — I'd like to file a complaint."
    ],
    [
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchit' ob'yasneniye. — I'd like an explanation."
    ],
    [
     "Они извинились за доставленные неудобства.",
     "Oni izvinilis' za dostavlennyye neudobstva. — They apologized for the inconvenience."
    ],
    [
     "Я отвечу вам в течение трёх дней.",
     "Ya otvechu vam v techeniye tryokh dney. — I will answer you within three days."
    ]
   ],
   "drills": [
    [
     "Say in Russian, formally: Could you give me a few more minutes?",
     [
      "Не могли бы Вы уделить мне ещё несколько минут?"
     ]
    ],
    [
     "Say in Russian, as a man: I'd like to file a complaint.",
     [
      "Я бы хотел написать жалобу."
     ]
    ],
    [
     "Say in Russian, as a man: I'd like an explanation.",
     [
      "Я бы хотел получить объяснение."
     ]
    ],
    [
     "Say in Russian: They apologized for the inconvenience.",
     [
      "Они извинились за доставленные неудобства."
     ]
    ],
    [
     "Say in Russian: I will answer you within three days.",
     [
      "Я отвечу вам в течение трёх дней."
     ]
    ],
    [
     "Say in Russian, formally, starting with Будьте добры: Please be so kind as to tell me your address.",
     [
      "Будьте добры, подскажите Ваш адрес."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Жалоба (A complaint)",
   "lines": [
    [
     "A",
     "Здравствуйте. Я бы хотел написать жалобу.",
     "Zdravstvuyte. Ya by khotel napisat' zhalobu. — Hello. I'd like to file a complaint."
    ],
    [
     "B",
     "Прошу прощения, в чём дело?",
     "Proshu proshcheniya, v chyom delo? — I beg your pardon, what is the matter?"
    ],
    [
     "A",
     "Я заплатил за книгу две недели назад, но я еще ничего не получил.",
     "Ya zaplatil za knigu dve nedeli nazad, no ya yeshche nichego ne poluchil. — I paid for a book two weeks ago, but I haven't received anything yet."
    ],
    [
     "B",
     "Мы сожалеем об этой ошибке. Мы возместим убытки.",
     "My sozhaleyem ob etoy oshibke. My vozmestim ubytki. — We are sorry for this mistake. We will make up for the loss."
    ],
    [
     "A",
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchit' ob'yasneniye. — I'd like an explanation."
    ],
    [
     "B",
     "Не могли бы Вы уделить мне ещё несколько минут? Я отвечу вам в течение трёх дней.",
     "Ne mogli by Vy udelit' mne yeshchyo neskol'ko minut? Ya otvechu vam v techeniye tryokh dney. — Could you give me a few more minutes? I will answer you within three days."
    ],
    [
     "B",
     "Будьте добры, подскажите Ваш адрес.",
     "Bud'te dobry, podskazhite Vash adres. — Please be so kind as to tell me your address."
    ],
    [
     "A",
     "Хорошо. Заранее спасибо вам за помощь.",
     "Khorosho. Zaraneye spasibo vam za pomoshch'. — All right. Thank you in advance for your help."
    ]
   ],
   "qs": [
    {
     "q": "What is A complaining about?",
     "a": [
      "a paid-for book that has not arrived",
      "he paid for a book and received nothing"
     ]
    },
    {
     "q": "What does B promise to do about the loss?",
     "a": [
      "compensate it",
      "make up for the loss"
     ]
    },
    {
     "q": "Within what time will B answer?",
     "a": [
      "three days",
      "within three days"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal letter of complaint (100–130 words) to an online shop: you paid for a book two weeks ago and nothing has arrived. State the facts, ask for an explanation and a reply within a set time, and close politely. Use Вы with a capital letter.",
   "sub": "A formal opening; the facts with dates; Я бы хотел + noun/infinitive; a request with Не могли бы Вы; a time limit with в течение; a polite closing with заранее.",
   "use": [
    "жалоба",
    "поставить в известность",
    "в течение",
    "заранее"
   ],
   "model": [
    "Здравствуйте! Это моя жалоба на работу Вашего интернет-магазина. Я хотел бы поставить Вас в известность о том, что 1 марта я заказал у Вас книгу и в тот же день заплатил за неё. На сайте было написано, что книга придёт через пять дней. Однако прошло уже две недели, а я ещё ничего не получил. 10 марта я написал Вам письмо, но никто мне не ответил. Я понимаю, что у Вас много заказов, но я бы хотел получить объяснение. Не могли бы Вы проверить, где сейчас моя книга, и ответить мне в течение трёх дней? Если Вы не можете её доставить, я бы хотел получить свои деньги обратно. Копию чека прилагаю. Заранее благодарю Вас за помощь. С уважением, Том Джексон",
    "Facts with dates first (the dates are invented for the exercise), then the formal wish (Я бы хотел), then the conditional request with a time limit, then a courteous close; Вы is capitalised throughout."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Narrative time: уже, к тому времени, прежде чем",
  "goal": "Tell a story that moves backwards and forwards in time, marking what had already happened, what was going on and what used to be.",
  "can": [
   "Mark an earlier completed event with уже + perfective past: автобус уже ушёл",
   "Order events with прежде чем, перед тем как, как только and к тому времени, как",
   "Set a background with пока + imperfective and shift to the habitual past with раньше, когда-то, в детстве"
  ],
  "words": [
   [
    "прежде чем",
    "before (doing something)",
    "conj",
    "prezhde chem"
   ],
   [
    "перед тем как",
    "before (doing something)",
    "conj",
    "pered tem kak"
   ],
   [
    "как только",
    "as soon as",
    "conj",
    "kak tol'ko"
   ],
   [
    "к тому времени",
    "by that time; к тому времени, как = by the time that",
    "phrase",
    "k tomu vremeni"
   ],
   [
    "с тех пор",
    "since then; с тех пор, как = since",
    "phrase",
    "s tex por"
   ],
   [
    "в тот момент",
    "at that moment",
    "phrase",
    "v tot moment"
   ],
   [
    "на следующее утро",
    "the next morning",
    "phrase",
    "na sleduyushcheye utro"
   ],
   [
    "в конце концов",
    "in the end, eventually",
    "phrase",
    "v kontse kontsov"
   ],
   [
    "когда-то",
    "once, at one time",
    "adv",
    "kogdá-to"
   ],
   [
    "сначала",
    "at first, first",
    "adv",
    "snačála"
   ],
   [
    "в детстве",
    "in childhood, as a child",
    "phrase",
    "v detstve"
   ],
   [
    "осознал",
    "realised (he)",
    "v",
    "osoznal"
   ],
   [
    "будильник",
    "alarm clock",
    "n",
    "budílʹnik"
   ],
   [
    "бумажник",
    "wallet",
    "n",
    "bumážnik"
   ]
  ],
  "grammar": {
   "title": "Shifting time in a narrative: уже, к тому времени, прежде чем",
   "summary": "Когда Мэри пришла на остановку, автобус уже ушёл. (When Mary arrived at the bus stop, the bus had already left.)",
   "body": [
    "Russian has one past tense (WALS: no remoteness distinctions), so *had already left* is not a separate form. Anteriority is shown by **уже** with a perfective past verb: **Когда Мэри пришла на остановку, автобус уже ушёл.** The explicit frame is **К тому времени, как …, … уже …**: **К тому времени, как Том осознал, что происходило, полиция уже арестовала Мэри.** Here the imperfective **происходило** describes what was going on while the perfective **осознал** and **арестовала** mark the completed events.",
    "To put one event before another, use **прежде чем** or **перед тем как** with an infinitive when the subject is the same (**Прежде чем лечь спать, он поставил будильник.**) or with a finite clause when it differs (**Том ушел, прежде чем я смогла задать какие-нибудь вопросы.**). **Как только** means *as soon as*: **Я ушёл, как только смог.**",
    "Background action is imperfective and often introduced by **пока** or **в тот момент**: **Пока я спал, у меня украли бумажник.**, **В тот момент я смотрел телевизор.** The foreground event cuts in with a perfective: украли. **Сначала … потом …** and **На следующее утро** carry the story forward: **Сначала поедим, а потом пойдём.**, **На следующее утро мне стало лучше.**; **В конце концов** closes it: **В конце концов Том сдался.**",
    "A narrator can also step back to the habitual past with **раньше**, **когда-то** or **в детстве** and an imperfective verb: **Раньше я ходил в церковь по воскресеньям.**, **Когда-то она вела дневник, но сейчас не ведёт.**, **В детстве я часто ходил кататься на лыжах.** To measure time from a past point, **с тех пор, как**: **Прошло три года с тех пор, как я делал это в последний раз.**"
   ],
   "ex": [
    [
     "Когда Мэри пришла на остановку, автобус уже ушёл.",
     "Kogda Meri prishla na ostanovku, avtobus uzhe ushyol. — When Mary arrived at the bus stop, the bus had already left."
    ],
    [
     "К тому времени, как Том осознал, что происходило, полиция уже арестовала Мэри.",
     "K tomu vremeni, kak Tom osoznal, chto proiskhodilo, politsiya uzhe arestovala Meri. — By the time Tom realized what was going on, the police had already arrested Mary."
    ],
    [
     "Прежде чем лечь спать, он поставил будильник.",
     "Prezhde chem lech' spat', on postavil budil'nik. — He set the alarm before going to bed."
    ],
    [
     "Пока я спал, у меня украли бумажник.",
     "Poka ya spal, u menya ukrali bumazhnik. — My wallet was stolen while I was asleep."
    ],
    [
     "Когда-то она вела дневник, но сейчас не ведёт.",
     "Kogda-to ona vela dnevnik, no seychas ne vedyot. — She used to keep a diary, but doesn't anymore."
    ],
    [
     "Прошло три года с тех пор, как я делал это в последний раз.",
     "Proshlo tri goda s tekh por, kak ya delal eto v posledniy raz. — It's been three years since I last did that."
    ]
   ],
   "drills": [
    [
     "Say in Russian, as a woman: Tom left before I could ask any questions.",
     [
      "Том ушел, прежде чем я смогла задать какие-нибудь вопросы."
     ]
    ],
    [
     "Say in Russian, as a man leaving on foot: I left as soon as I could.",
     [
      "Я ушёл, как только смог."
     ]
    ],
    [
     "Say in Russian: My wallet was stolen while I was asleep.",
     [
      "Пока я спал, у меня украли бумажник."
     ]
    ],
    [
     "Say in Russian, as a man: My grandparents were already dead when I was born.",
     [
      "Когда я родился, моих бабушки и дедушки уже не было в живых.",
      "Когда я родился, моих дедушки и бабушки уже не было в живых."
     ]
    ],
    [
     "Say in Russian: I used to go to church on Sundays.",
     [
      "Раньше я ходил в церковь по воскресеньям."
     ]
    ],
    [
     "Say in Russian: I felt better the next morning.",
     [
      "На следующее утро мне стало лучше.",
      "На следующее утро я почувствовал себя лучше.",
      "На следующее утро я чувствовал себя лучше."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Что случилось вчера? (What happened yesterday?)",
   "lines": [
    [
     "A",
     "Что случилось вчера? Ты так и не пришёл.",
     "Chto sluchilos' vchera? Ty tak i ne prishyol. — What happened yesterday? You never came."
    ],
    [
     "B",
     "Когда я пришёл на остановку, автобус уже ушёл.",
     "Kogda ya prishyol na ostanovku, avtobus uzhe ushyol. — When I got to the bus stop, the bus had already left."
    ],
    [
     "A",
     "А потом?",
     "A potom? — And then?"
    ],
    [
     "B",
     "Я ждал полчаса. Прежде чем я нашёл такси, пошёл дождь.",
     "Ya zhdal polchasa. Prezhde chem ya nashyol taksi, poshyol dozhd'. — I waited half an hour. Before I found a taxi, it started to rain."
    ],
    [
     "A",
     "Я звонила тебе, но ты не ответил.",
     "Ya zvonila tebe, no ty ne otvetil. — I called you, but you didn't answer."
    ],
    [
     "B",
     "Пока я ждал, у меня украли бумажник. В тот момент я ничего не заметил.",
     "Poka ya zhdal, u menya ukrali bumazhnik. V tot moment ya nichego ne zametil. — While I was waiting, my wallet was stolen. At that moment I noticed nothing."
    ],
    [
     "A",
     "Господи! Раньше с тобой такого никогда не было.",
     "Gospodi! Ran'she s toboy takogo nikogda ne bylo. — Good God! Nothing like that ever happened to you before."
    ],
    [
     "B",
     "К тому времени, как я это осознал, было уже поздно.",
     "K tomu vremeni, kak ya eto osoznal, bylo uzhe pozdno. — By the time I realised it, it was already too late."
    ]
   ],
   "qs": [
    {
     "q": "Why did B miss the bus?",
     "a": [
      "it had already left when he arrived",
      "the bus had already gone"
     ]
    },
    {
     "q": "What happened while B was waiting?",
     "a": [
      "his wallet was stolen",
      "wallet stolen"
     ]
    },
    {
     "q": "When did B realise what had happened?",
     "a": [
      "too late",
      "when it was already too late"
     ]
    }
   ]
  }
 }
]);
