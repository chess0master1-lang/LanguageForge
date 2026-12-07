import { advBlock } from './_adv.js';

// Ukrainian B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_UK_3 = advBlock('uk', 44, [
 {
  "level": "C1",
  "title": "Informal and polite you: ти and ви in questions, objects and possessive phrases",
  "goal": "Keep ти (тебе, тобі, у тебе) or ви (вас, вам, у вас) consistent through questions and statements in longer sentences.",
  "can": [
   "Ask Що ти про неї думаєш? to a friend and Що ви про нас думаєте? politely",
   "Choose тебе / вас, тобі / вам and у тебе / у вас",
   "Switch register inside one task"
  ],
  "words": [
   [
    "відповідь",
    "answer",
    "n",
    "vídpovidʹ"
   ],
   [
    "запитання",
    "question",
    "n",
    "zapytánnja"
   ],
   [
    "вдома",
    "at home",
    "adv",
    "vdóma"
   ],
   [
    "телефон",
    "telephone",
    "n",
    "telefón"
   ],
   [
    "сподобається",
    "will please, will be liked",
    "v",
    "spodobaietsia"
   ],
   [
    "проти",
    "against",
    "prep",
    "próty"
   ],
   [
    "знову",
    "again",
    "adv",
    "znóvu"
   ],
   [
    "саме",
    "exactly",
    "particle",
    "sáme"
   ],
   [
    "думаєте",
    "you think (polite)",
    "v",
    "dumaiete"
   ],
   [
    "думаєш",
    "you think (informal)",
    "v",
    "dumaiesh"
   ]
  ],
  "grammar": {
   "title": "Ти and ви: pronoun, object and possessive forms in longer sentences",
   "summary": "A friend hears Що ти про неї думаєш?; someone you address as ви hears Що ви про нас думаєте? (What do you think?).",
   "body": [
    "The course already teaches ти (informal) and ви (polite). Here the choice runs through every part of a sentence. Compare **Що ти про неї думаєш?** with **Що ви про нас думаєте?**: the pronoun and the verb ending (-єш / -єте) change together.",
    "Object forms also differ: **Я такий радий знову тебе бачити** (friend) and **Рада знову вас бачити** (polite); **Я знаю, що Том тобі сподобається** and **Вам може не сподобається ця книжка**.",
    "Possession and having use у тебе / у вас: **У тебе є вода** against **У вас є телефон**. Questions about the past show it too: **Ти щось робив?** against **Том дав вам щось?** and **Ви вчора були вдома?**.",
    "In a task with two people, keep each person's forms apart: ти, тебе, тобі with the friend, ви, вас, вам with the person you address politely."
   ],
   "ex": [
    [
     "Що ти про неї думаєш?",
     "Shcho ty pro neï dumaiesh? — What do you think about her?"
    ],
    [
     "Що ви про нас думаєте?",
     "Shcho vy pro nas dumaiete? — What do you guys think of us?"
    ],
    [
     "Я такий радий знову тебе бачити.",
     "Ya takyi radyi znovu tebe bachyty. — I'm so happy to see you again."
    ],
    [
     "Рада знову вас бачити.",
     "Rada znovu vas bachyty. — I'm happy to see you again."
    ],
    [
     "Я знаю, що Том тобі сподобається.",
     "Ya znaiu, shcho Tom tobi spodobaietsia. — I know that you'll like Tom."
    ],
    [
     "Вам може не сподобається ця книжка.",
     "Vam mozhe ne spodobatysia tsia knyzhka. — You may not like this book."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (to a friend): What do you think about her?",
     [
      "Що ти про неї думаєш?"
     ]
    ],
    [
     "Say in Ukrainian (politely): What do you guys think of us?",
     [
      "Що ви про нас думаєте?"
     ]
    ],
    [
     "Say in Ukrainian (to a friend): I'm so happy to see you again.",
     [
      "Я такий радий знову тебе бачити."
     ]
    ],
    [
     "Say in Ukrainian (politely): I'm happy to see you again.",
     [
      "Рада знову вас бачити."
     ]
    ],
    [
     "Say in Ukrainian (politely): You have a telephone.",
     [
      "У вас є телефон."
     ]
    ],
    [
     "Say in Ukrainian (to a friend): You have water.",
     [
      "У тебе є вода."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend and a guest",
   "lines": [
    [
     "A",
     "Що ти про неї думаєш?",
     "Shcho ty pro neï dumaiesh? — What do you think about her?"
    ],
    [
     "B",
     "Що ти хочеш?",
     "Shcho ty khochesh? — What do you want?"
    ],
    [
     "A",
     "Вам подобається?",
     "Vam podobaietsia? — Do you like it?"
    ],
    [
     "B",
     "Ви вчора були вдома?",
     "Vy vchora buly vdoma? — Were you at home yesterday?"
    ],
    [
     "A",
     "Рада знову вас бачити.",
     "Rada znovu vas bachyty. — I'm happy to see you again."
    ],
    [
     "B",
     "У вас є телефон.",
     "U vas ye telefon. — You have a telephone."
    ]
   ],
   "qs": [
    {
     "q": "Which pronoun does A use in the first line?",
     "a": [
      "ти (informal)",
      "ty"
     ]
    },
    {
     "q": "What does A say politely at the end?",
     "a": [
      "Happy to see you again",
      "Rada znovu vas bachyty"
     ]
    }
   ]
  },
  "text": {
   "title": "Ти and ви",
   "kind": "Letter",
   "paras": [
    [
     "Я такий радий знову тебе бачити. Я знаю, що Том тобі сподобається.",
     "Ya takyi radyi znovu tebe bachyty. Ya znaiu, shcho Tom tobi spodobaietsia. — I'm so happy to see you again. I know that you'll like Tom."
    ],
    [
     "Рада знову вас бачити. Вам може не сподобається ця книжка.",
     "Rada znovu vas bachyty. Vam mozhe ne spodobatysia tsia knyzhka. — I'm happy to see you again. You may not like this book."
    ],
    [
     "У тебе є вода. У вас є телефон.",
     "U tebe ye voda. U vas ye telefon. — You have water. You have a telephone."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses вам?",
     "a": [
      "The second",
      "e2"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words: tell a friend you are happy to see them and ask what they think (ти forms), then do the same for a guest you address as ви.",
   "sub": "Friend part uses ти, тебе or тобі; guest part uses ви, вас or вам; no mixing.",
   "use": [
    "знову",
    "думаєте"
   ],
   "model": [
    "Олено, я така рада знову тебе бачити! Ми не бачилися цілий рік, а ти зовсім не змінилася. Як тобі живеться в новому місті? Учора я познайомилася з нашою гостею, пані Марією. Що ти про неї думаєш? Мені вона здалася трохи суворою, але ти знаєш її краще, тому я хочу почути твою думку.\n\nПані Маріє, рада знову вас бачити! Дякую, що ви знайшли для нас час. Сподіваюся, дорога вас не дуже втомила. Ви вже познайомилися з усіма? Скажіть, будь ласка, що ви про нас думаєте? Нам дуже важлива ваша думка, адже ви маєте великий досвід. Я телефонувала вам увечері, але ніхто не відповів. Ви вчора були вдома? Якщо вам буде щось потрібно, ми з Оленою завжди готові вам допомогти.",
    "Olena, I'm so happy to see you again! We haven't seen each other for a whole year, and you haven't changed at all. How is life in the new town? Yesterday I met our guest, Ms Maria. What do you think of her? She seemed a little strict to me, but you know her better, so I want to hear your opinion. — Ms Maria, I'm happy to see you again! Thank you for finding time for us. I hope the journey didn't tire you too much. Have you met everyone yet? Please tell me, what do you think of us? Your opinion is very important to us, as you have a lot of experience. I telephoned you in the evening, but nobody answered. Were you at home yesterday? If you need anything, Olena and I are always ready to help you. (The model gives the friend ти forms and the guest ви forms)"
   ]
  },
  "situations": [
   {
    "prompt": "You greet a guest you address as ви and say you are happy to see them again.",
    "criteria": [
     "Uses вас, not тебе",
     "Uses бачити"
    ],
    "model": [
     "Рада знову вас бачити.",
     "Rada znovu vas bachyty. — I'm happy to see you again."
    ],
    "evidence": [
     "Рада знову вас бачити.",
     "Rada znovu vas bachyty. — I'm happy to see you again."
    ]
   },
   {
    "prompt": "You greet a close friend and say you are so happy to see them again.",
    "criteria": [
     "Uses тебе, not вас",
     "Uses радий"
    ],
    "model": [
     "Я такий радий знову тебе бачити.",
     "Ya takyi radyi znovu tebe bachyty. — I'm so happy to see you again."
    ],
    "evidence": [
     "Я такий радий знову тебе бачити.",
     "Ya takyi radyi znovu tebe bachyty. — I'm so happy to see you again."
    ]
   },
   {
    "prompt": "You ask a person you address as ви whether they like it.",
    "criteria": [
     "Uses вам, not тобі",
     "Asks Вам подобається"
    ],
    "model": [
     "Вам подобається?",
     "Vam podobaietsia? — Do you like it?"
    ],
    "evidence": [
     "Вам подобається?",
     "Vam podobaietsia? — Do you like it?"
    ]
   },
   {
    "prompt": "You ask your friend what they think about her.",
    "criteria": [
     "Uses ти and думаєш",
     "Does not use ви"
    ],
    "model": [
     "Що ти про неї думаєш?",
     "Shcho ty pro neï dumaiesh? — What do you think about her?"
    ],
    "evidence": [
     "Що ти про неї думаєш?",
     "Shcho ty pro neï dumaiesh? — What do you think about her?"
    ]
   },
   {
    "prompt": "In one task: ask your friend what they want, then ask a person you address as ви what exactly they have against Tom.",
    "criteria": [
     "Friend part uses ти",
     "Other part uses ви",
     "Does not mix the two registers"
    ],
    "model": [
     "Що ти хочеш? Що саме ви маєте проти Тома?",
     "Shcho ty khochesh? Shcho same vy maiete proty Toma? — What do you want? What is it you have against Tom?"
    ],
    "evidence": [
     "Що саме ви маєте проти Тома?",
     "Shcho same vy maiete proty Toma? — What is it you have against Tom?"
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Polite register: ти commands, ви commands and будь ласка in layered requests",
  "goal": "Combine the right command (скажи / скажіть, йди / йдіть, дай / дайте), the right opening and будь ласка for the person you address.",
  "can": [
   "Say Будь ласка, скажи Тому правду to a friend and Скажіть, будь ласка, правду politely",
   "Open with Перепрошую and keep -іть / -йте commands for ви",
   "Switch register inside one request task"
  ],
  "words": [
   [
    "правду",
    "truth (accusative)",
    "n",
    "pravdu"
   ],
   [
    "газету",
    "newspaper (accusative)",
    "n",
    "hazetu"
   ],
   [
    "хвилину",
    "minute (accusative)",
    "n",
    "khvylynu"
   ],
   [
    "зачекайте",
    "wait (polite command)",
    "v",
    "zachekaite"
   ],
   [
    "втомився",
    "became tired (masculine)",
    "v",
    "vtomyvsia"
   ],
   [
    "готовий",
    "ready (masculine)",
    "adj",
    "hotóvyj"
   ],
   [
    "банку",
    "bank (genitive)",
    "n",
    "banku"
   ],
   [
    "воду",
    "water (accusative)",
    "n",
    "vodu"
   ],
   [
    "дайте",
    "give (polite command)",
    "v",
    "daite"
   ],
   [
    "принеси",
    "bring (command to ти)",
    "v",
    "prynesy"
   ]
  ],
  "grammar": {
   "title": "Commands to ти and ви with будь ласка and перепрошую",
   "summary": "A friend hears Будь ласка, скажи Тому правду; someone you address as ви hears Скажіть, будь ласка, правду (Please tell the truth).",
   "body": [
    "The course already teaches ти and ви, polite requests and the openings Перепрошую, Вибач and Вибачте. At this level the command, the opening and будь ласка must all match the person. Compare **Скажи Тому, що я готовий** (ти) with **Скажіть Тому, що я втомився** (ви): the command ends in -и for ти and -іть for ви.",
    "Будь ласка can stand first or last: **Будь ласка, скажи Тому правду** and **Принеси мені газету, будь ласка** for a friend; **Скажіть, будь ласка, правду**, **Скажіть Тому, що ми тут, будь ласка** and **Скажіть це ще раз, будь ласка** for ви.",
    "Other verbs follow the same split: **Будь ласка, йди до банку** against **Будь ласка, йдіть**; **Будь ласка, дай нам знати** against **Будь ласка, дайте мені води** and **Будь ласка, зачекайте хвилину**.",
    "Open a request to a stranger with **Перепрошую**, as in **Перепрошую, Том сьогодні тут?**. In a task with two people, keep each person's command forms apart."
   ],
   "ex": [
    [
     "Будь ласка, скажи Тому правду.",
     "Bud laska, skazhy Tomu pravdu. — Please tell Tom the truth."
    ],
    [
     "Скажіть, будь ласка, правду.",
     "Skazhit, bud laska, pravdu. — Please tell the truth."
    ],
    [
     "Будь ласка, йди до банку.",
     "Bud laska, idy do banku. — Please go to the bank."
    ],
    [
     "Будь ласка, йдіть.",
     "Bud laska, idit. — Please leave."
    ],
    [
     "Будь ласка, дай нам знати.",
     "Bud laska, dai nam znaty. — Please let us know."
    ],
    [
     "Будь ласка, дайте мені води.",
     "Bud laska, daite meni vody. — Please give me some water."
    ]
   ],
   "drills": [
    [
     "Say in Ukrainian (to a friend): Please tell Tom the truth.",
     [
      "Будь ласка, скажи Тому правду."
     ]
    ],
    [
     "Say in Ukrainian (politely): Please tell the truth.",
     [
      "Скажіть, будь ласка, правду."
     ]
    ],
    [
     "Say in Ukrainian (to a friend): Please go to the bank.",
     [
      "Будь ласка, йди до банку."
     ]
    ],
    [
     "Say in Ukrainian (politely): Please leave.",
     [
      "Будь ласка, йдіть."
     ]
    ],
    [
     "Say in Ukrainian (to a friend): Please let us know.",
     [
      "Будь ласка, дай нам знати."
     ]
    ],
    [
     "Say in Ukrainian (politely): Please give me some water.",
     [
      "Будь ласка, дайте мені води."
     ]
    ]
   ],
   "mistake": [
    "Будь ласка, дай мені води.",
    "Будь ласка, дайте мені води.",
    "To a person you address as ви the command takes -те: дайте. дай is the ти form and is wrong with a stranger."
   ]
  },
  "dialogue": {
   "title": "A friend and a stranger",
   "lines": [
    [
     "A",
     "Принеси мені газету, будь ласка.",
     "Prynesy meni hazetu, bud laska. — Bring me the newspaper, please."
    ],
    [
     "B",
     "Будь ласка, дай нам знати.",
     "Bud laska, dai nam znaty. — Please let us know."
    ],
    [
     "A",
     "Перепрошую, Том сьогодні тут?",
     "Pereproshuiu, Tom sohodni tut? — Excuse me, is Tom here today?"
    ],
    [
     "B",
     "Будь ласка, зачекайте хвилину.",
     "Bud laska, zachekaite khvylynu. — Please wait a minute."
    ],
    [
     "A",
     "Будь ласка, дайте мені води.",
     "Bud laska, daite meni vody. — Please give me some water."
    ],
    [
     "B",
     "Будь ласка, дайте відповідь.",
     "Bud laska, daite vidpovid. — Please respond."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask a friend to bring?",
     "a": [
      "The newspaper",
      "Hazetu"
     ]
    },
    {
     "q": "Which command does B use to ask the stranger to wait?",
     "a": [
      "зачекайте (ви form)",
      "Zachekaite"
     ]
    }
   ]
  },
  "text": {
   "title": "Requests",
   "kind": "Letter",
   "paras": [
    [
     "Будь ласка, скажи Тому правду. Будь ласка, йди до банку.",
     "Bud laska, skazhy Tomu pravdu. Bud laska, idy do banku. — Please tell Tom the truth. Please go to the bank."
    ],
    [
     "Скажіть, будь ласка, правду. Будь ласка, йдіть.",
     "Skazhit, bud laska, pravdu. Bud laska, idit. — Please tell the truth. Please leave."
    ],
    [
     "Скажіть це ще раз, будь ласка. Будь ласка, дайте відповідь.",
     "Skazhit tse shche raz, bud laska. Bud laska, daite vidpovid. — Please say it once more. Please respond."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses ти commands?",
     "a": [
      "The first",
      "c and e"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words: ask a friend to tell Tom the truth and to bring a newspaper (ти commands), then ask a stranger you address as ви to wait a minute and to give you water (ви commands). Open the second request with Перепрошую.",
   "sub": "Friend part uses ти commands; stranger part uses ви commands; Перепрошую opens the second part.",
   "use": [
    "правду",
    "зачекайте",
    "дайте"
   ],
   "model": [
    "Привіт, Олено! Маю до тебе два прохання. Будь ласка, скажи Тому правду про нашу вчорашню розмову. Він однаково про все дізнається, тож нехай краще почує це від тебе, ніж від чужих людей. Тільки не кричи на нього і дай йому час подумати. А коли йтимеш назад, принеси мені, будь ласка, газету. Якщо сьогоднішньої вже немає, візьми вчорашню.\n\nПерепрошую, Том сьогодні тут? Будь ласка, зачекайте хвилину, я зараз покажу вам його фотографію. Ось він, у синій сорочці. Якщо побачите його, передайте йому, будь ласка, що на нього чекає сестра. І ще одне маленьке прохання, якщо ваша ласка: дайте мені води. Надворі дуже спекотно, а я йшла сюди пішки через усе місто. Щиро дякую вам за допомогу!",
    "Hi, Olena! I have two requests for you. Please tell Tom the truth about our conversation yesterday. He'll find out everything anyway, so it's better that he hears it from you than from strangers. Only don't shout at him, and give him time to think. And when you're on your way back, bring me a newspaper, please. If today's is already gone, take yesterday's. — Excuse me, is Tom here today? Please wait a minute, I'll show you his photograph. Here he is, in the blue shirt. If you see him, please tell him that his sister is waiting for him. And one more small request, if you would be so kind: give me some water. It's very hot outside, and I walked here right across the city. Thank you sincerely for your help! (The model gives the friend ти commands and the stranger ви commands; будь ласка and якщо ваша ласка soften them)"
   ]
  },
  "situations": [
   {
    "prompt": "You ask a stranger you address as ви to tell the truth, please.",
    "criteria": [
     "Uses Скажіть, not Скажи",
     "Uses будь ласка"
    ],
    "model": [
     "Скажіть, будь ласка, правду.",
     "Skazhit, bud laska, pravdu. — Please tell the truth."
    ],
    "evidence": [
     "Скажіть, будь ласка, правду.",
     "Skazhit, bud laska, pravdu. — Please tell the truth."
    ]
   },
   {
    "prompt": "You ask your close friend to tell Tom the truth, please.",
    "criteria": [
     "Uses скажи, not скажіть",
     "Uses будь ласка"
    ],
    "model": [
     "Будь ласка, скажи Тому правду.",
     "Bud laska, skazhy Tomu pravdu. — Please tell Tom the truth."
    ],
    "evidence": [
     "Будь ласка, скажи Тому правду.",
     "Bud laska, skazhy Tomu pravdu. — Please tell Tom the truth."
    ]
   },
   {
    "prompt": "You ask a stranger you address as ви to wait a minute.",
    "criteria": [
     "Uses зачекайте",
     "Uses будь ласка"
    ],
    "model": [
     "Будь ласка, зачекайте хвилину.",
     "Bud laska, zachekaite khvylynu. — Please wait a minute."
    ],
    "evidence": [
     "Будь ласка, зачекайте хвилину.",
     "Bud laska, zachekaite khvylynu. — Please wait a minute."
    ]
   },
   {
    "prompt": "You ask your friend to bring you the newspaper, please.",
    "criteria": [
     "Uses принеси",
     "Uses будь ласка"
    ],
    "model": [
     "Принеси мені газету, будь ласка.",
     "Prynesy meni hazetu, bud laska. — Bring me the newspaper, please."
    ],
    "evidence": [
     "Принеси мені газету, будь ласка.",
     "Prynesy meni hazetu, bud laska. — Bring me the newspaper, please."
    ]
   },
   {
    "prompt": "In one task: ask your friend to let you know, please, then ask a stranger you address as ви to give you some water, please.",
    "criteria": [
     "Friend part uses дай",
     "Stranger part uses дайте",
     "Does not mix the two registers"
    ],
    "model": [
     "Будь ласка, дай нам знати. Будь ласка, дайте мені води.",
     "Bud laska, dai nam znaty. Bud laska, daite meni vody. — Please let us know. Please give me some water."
    ],
    "evidence": [
     "Будь ласка, дайте мені води.",
     "Bud laska, daite meni vody. — Please give me some water."
    ]
   }
  ]
 }
]);
