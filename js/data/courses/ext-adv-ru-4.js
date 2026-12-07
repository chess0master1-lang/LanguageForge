import { advBlock } from './_adv.js';

// Russian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RU_4 = advBlock('ru', 49, [
 {
  "level": "A2",
  "title": "Phone calls and messages, formal and informal: перезвони / перезвоните",
  "goal": "Make a short phone call and leave or send a message in the right register for a friend or for someone you address as вы.",
  "can": [
   "Ask for a call back with Перезвони мне or Перезвоните мне",
   "Leave a message with Передай / Передайте ей, пожалуйста, что я звонил",
   "Open and close formally (Добрый вечер, До свидания) or informally (Привет, Пока)"
  ],
  "words": [
   [
    "перезвонить",
    "to call back",
    "v",
    "perezvonitʹ"
   ],
   [
    "передать",
    "to pass on (a message, a thing)",
    "v",
    "peredátʹ"
   ],
   [
    "передайте",
    "pass on, tell (formal or plural)",
    "v",
    "peredayte"
   ],
   [
    "сообщение",
    "message",
    "n",
    "soobščénije"
   ],
   [
    "оставить",
    "to leave (something behind)",
    "v",
    "ostávitʹ"
   ],
   [
    "номер",
    "number",
    "n",
    "nomer"
   ],
   [
    "номер телефона",
    "telephone number",
    "phrase",
    "nomer telefona"
   ],
   [
    "позже",
    "later",
    "adv",
    "pozzhe"
   ],
   [
    "скоро",
    "soon",
    "adv",
    "skoro"
   ],
   [
    "вернётся",
    "will come back (he, she)",
    "v",
    "vernyotsya"
   ],
   [
    "на работе",
    "at work",
    "phrase",
    "na rabote"
   ],
   [
    "собрание",
    "meeting",
    "n",
    "sobránije"
   ],
   [
    "через",
    "in (after a period of time)",
    "prep",
    "čérez"
   ],
   [
    "до завтра",
    "see you tomorrow",
    "phrase",
    "do zavtra"
   ]
  ],
  "grammar": {
   "title": "On the phone, formal and informal: перезвони / перезвоните, тебе / вам",
   "summary": "The same phone message has a ты form and a вы form: Перезвони мне / Перезвоните мне (“Call me back”).",
   "body": [
    "Use **ты** with a friend and **вы** with a stranger or at somebody’s office. On the phone the choice shows first in the request. To a friend: **Перезвони мне через два дня.** To somebody you address as вы, add **-те**: **Перезвоните мне через два дня.** Both mean “Call me back in two days.”",
    "The pronoun has to match. “I’ll call you back later” is **Я перезвоню тебе позже** to a friend and **Я перезвоню Вам позже** to a customer or a teacher. In writing to one person, **Вы** and **Вам** may have a capital letter as a mark of respect.",
    "To leave a message, use **передай** or **передайте**, then the person in the dative (**ей** “to her”, **Тому** “to Tom”), then **что**: **Передайте Тому, что я вернусь** (“Tell Tom I’ll be back”). The register follows the person you are speaking to, not the person who gets the message: **Передайте ей, пожалуйста, что я звонил.** A woman says **что я звонила**.",
    "The greeting and the goodbye belong to the same choice. **Привет, Том. Как жизнь?** is for a friend; **Добрый вечер, как ваши дела?** is for someone you address as вы. **До завтра** fits both: **Пока. До завтра.** to a friend, **До свидания. До завтра.** more formally."
   ],
   "ex": [
    [
     "Перезвони мне через два дня.",
     "Perezvoni mne cherez dva dnya. — Call me back in two days. (to a friend)"
    ],
    [
     "Перезвоните мне через два дня.",
     "Perezvonite mne cherez dva dnya. — Call me back in two days. (formal)"
    ],
    [
     "Передай ей, пожалуйста, что я звонил.",
     "Pereday yey, pozhaluysta, chto ya zvonil. — Please tell her that I called. (to a friend)"
    ],
    [
     "Передайте ей, пожалуйста, что я звонил.",
     "Peredayte yey, pozhaluysta, chto ya zvonil. — Please tell her that I called. (formal)"
    ],
    [
     "Привет, Том. Как жизнь?",
     "Privet, Tom. Kak zhizn’? — Hi Tom, what's up?"
    ],
    [
     "Добрый вечер, как ваши дела?",
     "Dobryy vecher, kak vashi dela? — Good evening, how are you?"
    ]
   ],
   "drills": [
    [
     "Say to a friend: Call me back in two days.",
     [
      "Перезвони мне через два дня."
     ]
    ],
    [
     "Say to a customer: Call me back in two days.",
     [
      "Перезвоните мне через два дня."
     ]
    ],
    [
     "A stranger answers Mary’s phone. Say (you are a man): Please tell her that I called.",
     [
      "Передайте ей, пожалуйста, что я звонил.",
      "Пожалуйста, передайте ей, что я звонил.",
      "Скажите ей, пожалуйста, что я звонил.",
      "Пожалуйста, скажите ей, что я звонил."
     ]
    ],
    [
     "Say to a friend (with тебе): I’ll call you back later.",
     [
      "Я перезвоню тебе позже.",
      "Я тебе позже перезвоню.",
      "Я тебе перезвоню позже."
     ]
    ],
    [
     "Ask on the phone: Can I leave a message?",
     [
      "Могу я оставить сообщение?",
      "Я могу оставить сообщение?",
      "Можно оставить сообщение?"
     ]
    ],
    [
     "Say goodbye to a friend: Bye. See you tomorrow.",
     [
      "Пока. До завтра."
     ]
    ]
   ],
   "mistake": [
    "Передай ей, пожалуйста, что я звонил. (to a stranger)",
    "Передайте ей, пожалуйста, что я звонил.",
    "The stranger who answers the phone is вы, so the request needs -те, even when the message is for a close friend."
   ]
  },
  "dialogue": {
   "title": "Могу я оставить сообщение? (Can I leave a message?)",
   "lines": [
    [
     "A",
     "Добрый вечер. Извините, могу я поговорить с Мэри?",
     "Dobryy vecher. Izvinite, mogu ya pogovorit’ s Meri? — Good evening. Excuse me, may I speak to Mary?"
    ],
    [
     "B",
     "Извините, Мэри сейчас на собрании. Она скоро вернётся.",
     "Izvinite, Meri seychas na sobranii. Ona skoro vernyotsya. — I'm sorry, Mary is at a meeting now. She will be back soon."
    ],
    [
     "A",
     "Могу я оставить сообщение?",
     "Mogu ya ostavit’ soobshcheniye? — Can I leave a message?"
    ],
    [
     "B",
     "Конечно. Скажите мне, пожалуйста, как вас зовут.",
     "Konechno. Skazhite mne, pozhaluysta, kak vas zovut. — Of course. Please tell me your name."
    ],
    [
     "A",
     "Меня зовут Том. Передайте ей, пожалуйста, что я звонил.",
     "Menya zovut Tom. Peredayte yey, pozhaluysta, chto ya zvonil. — My name is Tom. Please tell her that I called."
    ],
    [
     "B",
     "Хорошо. Она знает ваш номер телефона?",
     "Khorosho. Ona znayet vash nomer telefona? — All right. Does she know your phone number?"
    ],
    [
     "A",
     "Да, мой номер у неё есть. Спасибо!",
     "Da, moy nomer u neyo yest’. Spasibo! — Yes, she has my number. Thank you!"
    ],
    [
     "B",
     "Пожалуйста. До свидания.",
     "Pozhaluysta. Do svidaniya. — You're welcome. Goodbye."
    ]
   ],
   "qs": [
    {
     "q": "Where is Mary now?",
     "a": [
      "at a meeting",
      "in a meeting"
     ]
    },
    {
     "q": "What should Mary be told?",
     "a": [
      "that Tom called",
      "Tom called"
     ]
    },
    {
     "q": "Do the two speakers use ты or вы?",
     "a": [
      "вы",
      "vy",
      "formal"
     ]
    }
   ]
  },
  "text": {
   "title": "Три сообщения (Three messages)",
   "kind": "Letter",
   "paras": [
    [
     "Привет, Мэри! Я звонил тебе сегодня, но ты была на собрании. Перезвони мне, пожалуйста. Том.",
     "Privet, Meri! Ya zvonil tebe segodnya, no ty byla na sobranii. Perezvoni mne, pozhaluysta. Tom. — Hi Mary! I called you today, but you were at a meeting. Call me back, please. Tom."
    ],
    [
     "Привет, Том! Спасибо за твоё сообщение. Я ещё на работе. Я перезвоню тебе позже. Пока! Мэри.",
     "Privet, Tom! Spasibo za tvoyo soobshcheniye. Ya yeshchyo na rabote. Ya perezvonyu tebe pozzhe. Poka! Meri. — Hi Tom! Thanks for your message. I'm still at work. I'll call you back later. Bye! Mary."
    ],
    [
     "Добрый вечер! Спасибо за Ваше сообщение. К сожалению, завтра я не могу прийти на урок. Можно Вам позвонить в понедельник? До свидания. Мэри.",
     "Dobryy vecher! Spasibo za Vashe soobshcheniye. K sozhaleniyu, zavtra ya ne mogu priyti na urok. Mozhno Vam pozvonit’ v ponedel’nik? Do svidaniya. Meri. — Good evening! Thank you for your message. Unfortunately, I can't come to the lesson tomorrow. May I call you on Monday? Goodbye. Mary."
    ]
   ],
   "qs": [
    {
     "q": "Where was Mary when Tom called?",
     "a": [
      "at a meeting",
      "in a meeting"
     ]
    },
    {
     "q": "Who is the third message probably for: a friend or a teacher?",
     "a": [
      "a teacher",
      "teacher",
      "her teacher"
     ]
    },
    {
     "q": "When does Mary want to call in the third message?",
     "a": [
      "on Monday",
      "Monday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are still at work and cannot come today. Write the same message twice: first to a friend, then to a teacher you address as Вы. Greet the person, say you cannot come, ask them to call you back later and say goodbye.",
   "sub": "Two short messages; ты forms and Привет / Пока in the first, Вы forms and Добрый вечер / До свидания in the second; no mixing inside one message.",
   "use": [
    "позже",
    "на работе"
   ],
   "model": [
    "Привет, Том! Я ещё на работе и не могу сегодня прийти. Перезвони мне позже. Пока!\n\nДобрый вечер! Я ещё на работе и, к сожалению, не могу сегодня прийти. Перезвоните мне, пожалуйста, позже. До свидания.",
    "The request changes from Перезвони to Перезвоните, and the greeting and goodbye change with it."
   ]
  },
  "situations": [
   {
    "prompt": "You call your friend Mary at home. Her grandmother, whom you have never met, answers: Mary is out. Ask her to tell Mary that you called.",
    "criteria": [
     "Uses Передайте (or Скажите), not Передай",
     "Adds пожалуйста",
     "Gives the message with что я звонил / звонила"
    ],
    "model": [
     "Передайте ей, пожалуйста, что я звонил.",
     "Peredayte yey, pozhaluysta, chto ya zvonil. — Please tell her that I called."
    ],
    "evidence": [
     "Передайте Тому, что я вернусь.",
     "Peredayte Tomu, chto ya vernus’. — Tell Tom I'll be back."
    ]
   },
   {
    "prompt": "You leave a voice message for your best friend, who did not pick up. Ask your friend to call you back.",
    "criteria": [
     "Uses the ты form Перезвони or Позвони",
     "Does not use -те"
    ],
    "model": [
     "Перезвони мне.",
     "Perezvoni mne. — Call me back."
    ],
    "evidence": [
     "Перезвони мне через два дня.",
     "Perezvoni mne cherez dva dnya. — Call me back in two days."
    ]
   },
   {
    "prompt": "You work in an office. A customer you do not know is on the phone and you are busy. Promise to call the customer back.",
    "criteria": [
     "Uses вам, not тебе",
     "Uses перезвоню or позвоню for the promise"
    ],
    "model": [
     "Я вам перезвоню.",
     "Ya vam perezvonyu. — I'll call you later."
    ],
    "evidence": [
     "Я перезвоню Вам позже.",
     "Ya perezvonyu Vam pozzhe. — I'll call you back later."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Asking permission, formal and informal: Вы не возражаете, если…? / Ты не против, если…?",
  "goal": "Ask for and give permission in a way that suits a friend, a stranger or a manager, and switch between them.",
  "can": [
   "Ask politely with Вы не возражаете, если я + future",
   "Ask a friend with Ты не против, если…? or Ничего, если…?",
   "Use Разрешите + infinitive in formal situations"
  ],
  "words": [
   [
    "возражать",
    "to object, to mind",
    "v",
    "vozrazhat’"
   ],
   [
    "не возражаете",
    "you don't mind (formal or plural)",
    "phrase",
    "ne vozrazhayete"
   ],
   [
    "не против",
    "not against, fine with it",
    "phrase",
    "ne protiv"
   ],
   [
    "ничего, если",
    "is it OK if (informal)",
    "phrase",
    "nichego, yesli"
   ],
   [
    "разрешите",
    "allow me (formal)",
    "v",
    "razreshite"
   ],
   [
    "нисколько",
    "not at all",
    "adv",
    "niskólʹko"
   ],
   [
    "выходной",
    "day off",
    "n",
    "vyxodnój"
   ],
   [
    "начальник",
    "boss",
    "n",
    "načálʹnik"
   ],
   [
    "выключить",
    "to switch off",
    "v",
    "vyključitʹ"
   ],
   [
    "свет",
    "light",
    "n",
    "svet"
   ],
   [
    "представиться",
    "to introduce oneself",
    "v",
    "predstavit’sya"
   ],
   [
    "пройти",
    "to pass, to get through",
    "v",
    "projtí"
   ],
   [
    "шуметь",
    "to make noise",
    "v",
    "shumet’"
   ]
  ],
  "grammar": {
   "title": "Permission by register: не возражаете / не против, если + future; разрешите + infinitive",
   "summary": "Ask “Do you mind if…?” with если and a perfective future: Вы не возражаете, если я выключу свет? (“Do you mind if I turn off the light?”).",
   "body": [
    "“Do you mind if I…?” is a negative question followed by **если**. English uses the present after “if”; for one completed action Russian uses the perfective future: **Вы не возражаете, если я выключу свет?** To a friend: **Ты не против, если я выключу свет?**",
    "**Возражать** is a verb and changes with the person: **Вы не возражаете**, **ты не возражаешь**. **Против** never changes, so there only the pronoun shows the register: **Вы не против, если я закурю?** beside **Ты не против, если я закурю?** Both expressions can be used with ты and with вы; **возражать** is the more formal word.",
    "Two shorter questions are conversational: **Ничего, если я приду?** (“Is it OK if I come?”) and **Можно я приду?** (“Can I come?”). Here too the verb is in the future: **приду**.",
    "At the formal end, **разрешите** is followed by an infinitive: **Извините, разрешите пройти** (“Excuse me, I’m coming through”), **Разрешите представиться** (“May I introduce myself?”), **Разрешите мне помочь** (“Allow me to help”). Between close friends this would sound stiff or joking.",
    "To give permission, answer with a phrase rather than a bare да or нет, which can be unclear after a negative question: **Нисколько не возражаю** (“I don’t mind at all”) is formal, and **я не против** (“I don’t mind”) fits any conversation."
   ],
   "ex": [
    [
     "Вы не возражаете, если я выключу свет?",
     "Vy ne vozrazhayete, yesli ya vyklyuchu svet? — Do you mind if I turn off the light? (formal)"
    ],
    [
     "Ты не против, если я выключу свет?",
     "Ty ne protiv, yesli ya vyklyuchu svet? — Do you mind if I turn off the light? (to a friend)"
    ],
    [
     "Не возражаете, если я возьму выходной?",
     "Ne vozrazhayete, yesli ya voz’mu vykhodnoy? — Do you mind if I take a day off?"
    ],
    [
     "Ничего, если я приду?",
     "Nichego, yesli ya pridu? — Is it OK if I come?"
    ],
    [
     "Извините, разрешите пройти.",
     "Izvinite, razreshite proyti. — Excuse me, I'm coming through."
    ],
    [
     "Нисколько не возражаю.",
     "Niskol’ko ne vozrazhayu. — I don't mind at all."
    ]
   ],
   "drills": [
    [
     "Ask a stranger in your train compartment (use возражать): Do you mind if I turn off the light?",
     [
      "Вы не возражаете, если я выключу свет?",
      "Не возражаете, если я выключу свет?",
      "Вы не будете возражать, если я выключу свет?"
     ]
    ],
    [
     "Ask your brother (use против): Do you mind if I turn off the light?",
     [
      "Ты не против, если я выключу свет?",
      "Не против, если я выключу свет?"
     ]
    ],
    [
     "Ask your manager (use возражать): Do you mind if I take a day off?",
     [
      "Не возражаете, если я возьму выходной?",
      "Вы не возражаете, если я возьму выходной?",
      "Вы не будете возражать, если я возьму выходной?"
     ]
    ],
    [
     "Ask a friend informally, starting with Ничего: Is it OK if I come?",
     [
      "Ничего, если я приду?"
     ]
    ],
    [
     "Introduce yourself at an official reception (use разрешить): May I introduce myself?",
     [
      "Разрешите представиться.",
      "Разрешите мне представиться."
     ]
    ],
    [
     "Answer formally (use возражать): I don’t mind at all.",
     [
      "Нисколько не возражаю.",
      "Я нисколько не возражаю."
     ]
    ]
   ],
   "mistake": [
    "Вы не возражаете, если я выключаю свет?",
    "Вы не возражаете, если я выключу свет?",
    "You ask about one completed action that has not happened yet, so Russian needs the perfective future выключу after если."
   ]
  },
  "dialogue": {
   "title": "Выходной в понедельник (Monday off)",
   "lines": [
    [
     "A",
     "Мэри, ты не против, если я возьму выходной в понедельник?",
     "Meri, ty ne protiv, yesli ya voz’mu vykhodnoy v ponedel’nik? — Mary, do you mind if I take Monday off?"
    ],
    [
     "B",
     "Я не против. А начальник знает?",
     "Ya ne protiv. A nachal’nik znayet? — I don't mind. Does the boss know?"
    ],
    [
     "A",
     "Ещё нет. Сейчас я с ним поговорю.",
     "Yeshchyo net. Seychas ya s nim pogovoryu. — Not yet. I'll talk to him now."
    ],
    [
     "A",
     "Извините, разрешите войти?",
     "Izvinite, razreshite voyti? — Excuse me, may I come in?"
    ],
    [
     "C",
     "Конечно, заходите. Что случилось?",
     "Konechno, zakhodite. Chto sluchilos’? — Of course, come in. What's happened?"
    ],
    [
     "A",
     "Вы не возражаете, если я возьму выходной в понедельник? Мэри сделает мою работу.",
     "Vy ne vozrazhayete, yesli ya voz’mu vykhodnoy v ponedel’nik? Meri sdelayet moyu rabotu. — Do you mind if I take Monday off? Mary will do my work."
    ],
    [
     "C",
     "Нисколько не возражаю. Спасибо, что спросили заранее.",
     "Niskol’ko ne vozrazhayu. Spasibo, chto sprosili zaraneye. — I don't mind at all. Thank you for asking in advance."
    ],
    [
     "A",
     "Спасибо вам большое!",
     "Spasibo vam bol’shoye! — Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want?",
     "a": [
      "a day off",
      "a day off on Monday",
      "Monday off"
     ]
    },
    {
     "q": "Who already agreed before A spoke to the boss?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "Which expression does A use with the boss: “ты не против” or “вы не возражаете”?",
     "a": [
      "вы не возражаете",
      "vy ne vozrazhayete"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are having friends over on Saturday. Write a note to a neighbour you address as Вы and a message to the friend you share the flat with. Tell each of them about the evening and ask whether they mind. Write 80–100 words in all.",
   "sub": "A formal request with Вы не возражаете, если… in the note, an informal one with Ты не против, если… or Ничего, если… in the message, and a future verb after если.",
   "use": [
    "не возражаете",
    "ничего, если",
    "шуметь"
   ],
   "model": [
    "Здравствуйте! В субботу у меня день рождения. Вы не возражаете, если вечером ко мне придут друзья? Мы будем слушать музыку, но не будем шуметь после десяти часов. Если мы Вам помешаем, позвоните мне, пожалуйста. Заранее спасибо Вам за терпение!\n\nПривет, Том! Ты помнишь, что у меня скоро день рождения? Ничего, если в субботу ко мне придут друзья? Мы будем петь и танцевать. Если хочешь, пригласи свою сестру, она всем нравится. Гости придут в семь. Торт я уже заказал. Надеюсь, ты тоже будешь дома!",
    "One request, two registers: Вы не возражаете, если… with a promise for the neighbour, Ничего, если… for the friend, both followed by the future придут."
   ]
  },
  "situations": [
   {
    "prompt": "It is night in a train compartment. You want to sleep; the elderly passenger opposite is a stranger. Ask whether you may turn off the light.",
    "criteria": [
     "Addresses the passenger as Вы",
     "Uses Вы не возражаете / не против, если…",
     "Uses the future выключу"
    ],
    "model": [
     "Вы не возражаете, если я выключу свет?",
     "Vy ne vozrazhayete, yesli ya vyklyuchu svet? — Do you mind if I turn off the light?"
    ],
    "evidence": [
     "Не возражаете, если я возьму выходной?",
     "Ne vozrazhayete, yesli ya voz’mu vykhodnoy? — Do you mind if I take a day off?"
    ]
   },
   {
    "prompt": "You share a flat with a close friend and would like to invite a new colleague over. Ask your friend whether that is all right.",
    "criteria": [
     "Uses ты, not Вы",
     "Uses Ты не против, если… or Ничего, если…",
     "Uses a future verb such as приглашу"
    ],
    "model": [
     "Ты не против, если я приглашу его в гости?",
     "Ty ne protiv, yesli ya priglashu yego v gosti? — Do you mind if I invite him over?"
    ],
    "evidence": [
     "Ты не против, если я выключу свет?",
     "Ty ne protiv, yesli ya vyklyuchu svet? — Do you mind if I turn off the light?"
    ]
   },
   {
    "prompt": "At an official reception you walk up to a director who does not know you. Ask formally to introduce yourself before you say your name.",
    "criteria": [
     "Uses Разрешите (or Позвольте) + infinitive",
     "Does not use ты or Привет"
    ],
    "model": [
     "Разрешите представиться.",
     "Razreshite predstavit’sya. — May I introduce myself?"
    ],
    "evidence": [
     "Разрешите мне помочь.",
     "Razreshite mne pomoch’. — Allow me to help."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Thanks and apologies in informal and professional register: спасибо, что… / признателен за…",
  "goal": "Thank people and apologise to them in a form that suits a friend, a colleague or a client, and switch between these within one task.",
  "can": [
   "Thank a friend with Спасибо, что + past tense and a client with Я очень признателен Вам за…",
   "Keep Вам with признателен and Вас with поблагодарить apart",
   "Apologise with Прости, что подвёл тебя or Прошу прощения за опоздание"
  ],
  "words": [
   [
    "признателен",
    "grateful, obliged (man speaking; formal)",
    "adj",
    "priznatelen"
   ],
   [
    "благодарен",
    "grateful (man speaking)",
    "adj",
    "blagodaren"
   ],
   [
    "поблагодарить",
    "to thank",
    "v",
    "poblagodarítʹ"
   ],
   [
    "опоздание",
    "lateness, being late",
    "n",
    "opozdánije"
   ],
   [
    "терпение",
    "patience",
    "n",
    "terpénije"
   ],
   [
    "за вашу доброту",
    "for your kindness",
    "phrase",
    "za vashu dobrotu"
   ],
   [
    "поддержка",
    "support",
    "n",
    "poddéržka"
   ],
   [
    "подвёл",
    "let (someone) down",
    "v",
    "podvyol"
   ],
   [
    "напомнить",
    "to remind",
    "v",
    "napomnit’"
   ],
   [
    "по ошибке",
    "by mistake",
    "phrase",
    "po oshibke"
   ],
   [
    "удалить",
    "to delete, to remove",
    "v",
    "udalit’"
   ],
   [
    "исправить",
    "to correct",
    "v",
    "isprávitʹ"
   ],
   [
    "допустить ошибку",
    "to make a mistake (formal)",
    "phrase",
    "dopustit’ oshibku"
   ],
   [
    "договор",
    "contract, agreement",
    "n",
    "dogovor"
   ],
   [
    "подробное объяснение",
    "detailed explanation",
    "phrase",
    "podrobnoye obyasneniye"
   ]
  ],
  "grammar": {
   "title": "Thanking and apologising by register: спасибо, что… · признателен за… · прошу прощения за…",
   "summary": "A friend hears Спасибо, что подождал меня (“Thanks for waiting for me”); a client reads Я очень признателен вам за вашу доброту (“I’m much obliged to you for your kindness”).",
   "body": [
    "Everyday thanks is **спасибо, что** + past tense. The verb describes the person you thank, so its ending carries the register: **Спасибо, что подождал меня** to a male friend, **подождала** to a female friend, **Спасибо, что подождали меня** to someone you address as вы.",
    "Professional thanks uses the short adjectives **признателен** and **благодарен**. They agree with the speaker (a woman says **благодарна**; a company says **признательны**) and take the dative of the person plus **за** and the accusative: **Я очень признателен вам за вашу доброту.** When the reason is an action, use **за то, что**: **Я благодарен за то, что она сделала.**",
    "The verb **поблагодарить** has a different pattern: the person is in the accusative. **Я хотел бы поблагодарить вас за всё, что вы сделали.** So it is **признателен вам** but **поблагодарить вас**.",
    "Apologies show the same range. To a friend: **Прости, что подвёл тебя.** To a client: **Простите, что подвёл вас**, or with a noun instead of a clause, which is more formal: **Прошу прощения за опоздание, было много работы.** After **прости, что** the past tense here describes you, the speaker, not the listener, so a woman says **подвела** to everybody.",
    "Gratitude can also wrap up a request. **Я был бы очень признателен, если бы вы это для меня сделали** (“I’d appreciate it very much if you did that for me”) puts both halves in the conditional and leaves the other person room to refuse. Between friends **Сделай мне одолжение!** (“Do me a favor”) is far more direct."
   ],
   "ex": [
    [
     "Спасибо, что подождал меня.",
     "Spasibo, chto podozhdal menya. — Thanks for waiting for me. (to a male friend)"
    ],
    [
     "Я очень признателен вам за вашу доброту.",
     "Ya ochen’ priznatelen vam za vashu dobrotu. — I'm much obliged to you for your kindness."
    ],
    [
     "Я хотел бы поблагодарить вас за всё, что вы сделали.",
     "Ya khotel by poblagodarit’ vas za vsyo, chto vy sdelali. — I'd like to thank you for everything you've done."
    ],
    [
     "Прости, что подвёл тебя.",
     "Prosti, chto podvyol tebya. — I'm sorry for letting you down. (to a friend)"
    ],
    [
     "Прошу прощения за опоздание, было много работы.",
     "Proshu proshcheniya za opozdaniye, bylo mnogo raboty. — I'm sorry I'm late, but there was a lot of work."
    ],
    [
     "Я был бы очень признателен, если бы вы это для меня сделали.",
     "Ya byl by ochen’ priznatelen, yesli by vy eto dlya menya sdelali. — I'd appreciate it very much if you did that for me."
    ]
   ],
   "drills": [
    [
     "Say to a male friend: Thanks for waiting for me.",
     [
      "Спасибо, что подождал меня.",
      "Спасибо, что ты подождал меня.",
      "Спасибо, что ты меня подождал."
     ]
    ],
    [
     "Say to a client: Thanks for waiting for me.",
     [
      "Спасибо, что подождали меня.",
      "Спасибо, что Вы подождали меня.",
      "Спасибо, что Вы меня подождали."
     ]
    ],
    [
     "Write to a professor (man writing; use признателен): I’m much obliged to you for your kindness.",
     [
      "Я очень признателен вам за вашу доброту.",
      "Я вам очень признателен за вашу доброту."
     ]
    ],
    [
     "Write to a client (man writing; use поблагодарить): I’d like to thank you for everything you’ve done.",
     [
      "Я хотел бы поблагодарить вас за всё, что вы сделали.",
      "Я бы хотел поблагодарить вас за всё, что вы сделали."
     ]
    ],
    [
     "Say to a close friend (man speaking; use прости): I’m sorry for letting you down.",
     [
      "Прости, что подвёл тебя.",
      "Прости, что подвёл.",
      "Прости, что я подвёл тебя.",
      "Прости, что я тебя подвёл."
     ]
    ],
    [
     "Apologise formally with three more words after Прошу: I apologize for being late.",
     [
      "Прошу прощения за опоздание."
     ]
    ]
   ],
   "mistake": [
    "Я хотел бы поблагодарить вам за помощь.",
    "Я хотел бы поблагодарить вас за помощь.",
    "Поблагодарить takes the accusative (вас); the dative вам belongs with признателен, благодарен and спасибо."
   ]
  },
  "dialogue": {
   "title": "Ошибка в договоре (A mistake in the contract)",
   "lines": [
    [
     "A",
     "Извините, что заставил Вас ждать. Я ещё раз прочитал договор. Вы были правы: в нём есть ошибка.",
     "Izvinite, chto zastavil Vas zhdat’. Ya yeshchyo raz prochital dogovor. Vy byli pravy: v nyom yest’ oshibka. — I'm sorry to have kept you waiting. I've read the contract again. You were right: there is a mistake in it."
    ],
    [
     "B",
     "Спасибо, что проверили. Я был бы Вам очень признателен, если бы Вы смогли исправить её сегодня.",
     "Spasibo, chto proverili. Ya byl by Vam ochen’ priznatelen, yesli by Vy smogli ispravit’ yeyo segodnya. — Thank you for checking. I would be very grateful to you if you could correct it today."
    ],
    [
     "A",
     "Конечно. Я отправлю Вам новый договор до пяти часов. Спасибо Вам за терпение.",
     "Konechno. Ya otpravlyu Vam novyy dogovor do pyati chasov. Spasibo Vam za terpeniye. — Of course. I'll send you the new contract before five o'clock. Thank you for your patience."
    ],
    [
     "B",
     "Не стоит благодарности. До свидания.",
     "Ne stoit blagodarnosti. Do svidaniya. — Don't mention it. Goodbye."
    ],
    [
     "A",
     "Мэри, прости, что подвёл тебя. Это я допустил ошибку, и клиент её заметил.",
     "Meri, prosti, chto podvyol tebya. Eto ya dopustil oshibku, i kliyent yeyo zametil. — Mary, I'm sorry for letting you down. I was the one who made the mistake, and the client noticed it."
    ],
    [
     "C",
     "Да ладно, все иногда ошибаются. Хочешь, помогу?",
     "Da ladno, vse inogda oshibayutsya. Khochesh’, pomogu? — Oh, never mind, everybody makes mistakes sometimes. Do you want me to help?"
    ],
    [
     "A",
     "Очень хочу! Договор нужен до пяти.",
     "Ochen’ khochu! Dogovor nuzhen do pyati. — I'd love that! The contract is needed before five."
    ],
    [
     "C",
     "Тогда давай начнём. А кофе потом купишь ты!",
     "Togda davay nachnyom. A kofe potom kupish’ ty! — Let's start, then. And you're buying the coffee afterwards!"
    ]
   ],
   "qs": [
    {
     "q": "What did the client want A to do today?",
     "a": [
      "correct the mistake",
      "correct the contract",
      "fix the mistake in the contract"
     ]
    },
    {
     "q": "By what time is the new contract needed?",
     "a": [
      "five",
      "five o’clock",
      "before five",
      "by five"
     ]
    },
    {
     "q": "Which apology does A use with Mary?",
     "a": [
      "прости, что подвёл тебя",
      "прости",
      "prosti"
     ]
    }
   ]
  },
  "text": {
   "title": "Два письма об одной встрече (Two letters about one meeting)",
   "kind": "Letter",
   "paras": [
    [
     "Здравствуйте, господин Джексон! Я хотел бы поблагодарить Вас за встречу и за такое подробное объяснение. Ещё раз прошу прощения за опоздание: мой поезд пришёл на час позже.",
     "Zdravstvuyte, gospodin Dzhekson! Ya khotel by poblagodarit’ Vas za vstrechu i za takoye podrobnoye obyasneniye. Yeshchyo raz proshu proshcheniya za opozdaniye: moy poyezd prishyol na chas pozzhe. — Hello, Mr. Jackson! I would like to thank you for the meeting and for such a detailed explanation. I apologize once again for being late: my train arrived an hour late."
    ],
    [
     "У меня к Вам небольшая просьба. Я по ошибке удалил файл с планом и был бы очень признателен, если бы Вы отправили мне его ещё раз. Заранее благодарю Вас за помощь.",
     "U menya k Vam nebol’shaya pros’ba. Ya po oshibke udalil fayl s planom i byl by ochen’ priznatelen, yesli by Vy otpravili mne yego yeshchyo raz. Zaraneye blagodaryu Vas za pomoshch’. — I have a small request for you. I deleted the file with the plan by mistake and would be very grateful if you sent it to me once more. Thank you in advance for your help."
    ],
    [
     "Привет, Мэри! Спасибо, что напомнила мне о встрече, но я всё равно опоздал. А потом ещё и план удалил! Я уже попросил Джексона отправить его ещё раз, так что не волнуйся. Прости, что подвёл. С меня кофе!",
     "Privet, Meri! Spasibo, chto napomnila mne o vstreche, no ya vsyo ravno opozdal. A potom yeshchyo i plan udalil! Ya uzhe poprosil Dzheksona otpravit’ yego yeshchyo raz, tak chto ne volnuysya. Prosti, chto podvyol. S menya kofe! — Hi Mary! Thanks for reminding me about the meeting, but I was late all the same. And then I went and deleted the plan too! I've already asked Jackson to send it once more, so don't worry. Sorry for letting you down. I owe you a coffee!"
    ]
   ],
   "qs": [
    {
     "q": "What reason does the writer give Mr. Jackson for being late?",
     "a": [
      "his train was late",
      "the train arrived an hour late",
      "the train"
     ]
    },
    {
     "q": "What does the writer ask Mr. Jackson to send again?",
     "a": [
      "the plan",
      "the file with the plan"
     ]
    },
    {
     "q": "What had Mary done before the meeting?",
     "a": [
      "reminded him about it",
      "reminded him",
      "she reminded him about the meeting"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You arrived late at a meeting with an important client, and a friend from your team had to start without you. Write an email to the client and a message to your friend: apologise and thank each of them. Write 100–130 words in all.",
   "sub": "A formal email with Прошу прощения за… and признателен Вам за…; an informal message with Прости, что… and Спасибо, что…; correct agreement of the past-tense verbs with the right person.",
   "use": [
    "признателен",
    "опоздание",
    "терпение"
   ],
   "model": [
    "Здравствуйте, господин Джексон! Прошу прощения за вчерашнее опоздание. Мне очень жаль, что я пропустил начало нашей встречи. Я очень признателен Вам за терпение и поддержку. Если у Вас есть вопросы, я всегда готов на них ответить. Сегодня я ещё раз прочитал Ваши предложения и завтра утром пришлю Вам подробный ответ. Надеюсь на дальнейшее сотрудничество. С уважением, Том Браун\n\nМэри, привет! Прости, что подвёл тебя вчера. Мой поезд опоздал почти на час. Спасибо, что начала встречу без меня, ты просто молодец! Клиент остался доволен, и это твоя заслуга. В следующий раз я приду раньше всех. Обещаю! А сегодня обед за мой счёт.",
    "Nouns after за and Вам in the email; что-clauses in the message, with подвёл agreeing with the writer and начала with Mary."
   ]
  },
  "situations": [
   {
    "prompt": "A professor you have met only once gave your son a great deal of help. Thank the professor formally, face to face.",
    "criteria": [
     "Addresses the professor as вы",
     "Uses поблагодарить вас or признателен / благодарен вам",
     "Names the reason with за"
    ],
    "model": [
     "Я хотел бы поблагодарить вас за всю ту помощь, что вы оказали моему сыну.",
     "Ya khotel by poblagodarit’ vas za vsyu tu pomoshch’, chto vy okazali moyemu synu. — I'd like to thank you for all the help you've given my son."
    ],
    "evidence": [
     "Я хотел бы поблагодарить вас за всё, что вы сделали.",
     "Ya khotel by poblagodarit’ vas za vsyo, chto vy sdelali. — I'd like to thank you for everything you've done."
    ]
   },
   {
    "prompt": "You promised to help your best friend move house and forgot about it. Apologise to your friend on the phone.",
    "criteria": [
     "Uses the ты form Прости or Извини",
     "Gives the reason in a что-clause",
     "Makes the past-tense verb agree with the speaker"
    ],
    "model": [
     "Прости, что подвёл.",
     "Prosti, chto podvyol. — I'm sorry for letting you down."
    ],
    "evidence": [
     "Прости, что подвёл тебя.",
     "Prosti, chto podvyol tebya. — I'm sorry for letting you down."
    ]
   },
   {
    "prompt": "You walk into a business meeting ten minutes late; you have never met the other company’s people. Apologise to the room and give your reason briefly.",
    "criteria": [
     "Uses Извините, Простите or Прошу прощения, not Прости or Извини",
     "Uses за опоздание",
     "Gives a short reason"
    ],
    "model": [
     "Извините за опоздание, у меня было много работы.",
     "Izvinite za opozdaniye, u menya bylo mnogo raboty. — I'm sorry I'm late, but I had a lot of work."
    ],
    "evidence": [
     "Прошу прощения за опоздание, было много работы.",
     "Proshu proshcheniya za opozdaniye, bylo mnogo raboty. — I'm sorry I'm late, but there was a lot of work."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Official register and plain speech: принять решение or решить?",
  "goal": "Recognise and use the verb + noun phrases of official and professional Russian, and turn them into plain speech and back as the audience changes.",
  "can": [
   "Replace a plain verb with an official phrase: участвовать → принимать участие, отвечать за → нести ответственность за",
   "Keep the government of each phrase: произвести впечатление на + accusative, одержать победу над + instrumental",
   "Judge when an official phrase is precise, when it hides who acted, and when it sounds absurd"
  ],
  "words": [
   [
    "принять решение",
    "to make a decision (official for решить)",
    "phrase",
    "prinyat’ resheniye"
   ],
   [
    "принять участие",
    "to take part (official for участвовать)",
    "phrase",
    "prinyat’ uchastiye"
   ],
   [
    "участвовать",
    "to participate",
    "v",
    "učástvovatʹ"
   ],
   [
    "принять во внимание",
    "to take into consideration",
    "phrase",
    "prinyat’ vo vnimaniye"
   ],
   [
    "учесть",
    "to take into account",
    "v",
    "uchest’"
   ],
   [
    "принять меры",
    "to take measures",
    "phrase",
    "prinyat’ mery"
   ],
   [
    "нести ответственность",
    "to bear responsibility, to be responsible",
    "phrase",
    "nesti otvetstvennost’"
   ],
   [
    "произвести впечатление",
    "to make an impression",
    "phrase",
    "proizvesti vpechatleniye"
   ],
   [
    "одержать победу",
    "to win a victory",
    "phrase",
    "oderzhat’ pobedu"
   ],
   [
    "внести изменения",
    "to make changes (to a document, a plan)",
    "phrase",
    "vnesti izmeneniya"
   ],
   [
    "располагаем",
    "we have at our disposal (+ instrumental)",
    "v",
    "raspolagayem"
   ],
   [
    "оказать помощь",
    "to give help (official for помочь)",
    "phrase",
    "okazat’ pomoshch’"
   ],
   [
    "избежать",
    "to avoid, to escape (+ genitive)",
    "v",
    "izbežátʹ"
   ],
   [
    "проще говоря",
    "to put it simply",
    "phrase",
    "proshche govorya"
   ],
   [
    "сотрудник",
    "employee, staff member",
    "n",
    "sotrudnik"
   ]
  ],
  "grammar": {
   "title": "Official verb + noun phrases and their plain equivalents: принять решение / решить",
   "summary": "Official Russian spreads one verb over a verb and a noun: Я отвечаю за эту ошибку becomes Я несу ответственность за эту ошибку (“I am responsible for the mistake”).",
   "body": [
    "In reports, contracts and statements a plain verb often gives way to a verb with little meaning of its own plus a noun that carries the sense. The facts stay the same: **Я решил** and **Я принял решение** both mean “I’ve decided”; **Том не хочет участвовать в церемонии** and **Том не хочет принимать участие в церемонии** both mean “Tom doesn’t want to take part in the ceremony”. What changes is the tone: the phrase is weightier and more official.",
    "Each phrase has its own government, which may differ from that of the plain verb. **Ты меня впечатлил** has a direct object, but the phrase needs **на** + accusative: **Его музыка произвела на меня глубокое впечатление.** The winner of a match **одержал победу над** + instrumental. **Отвечать за** and **нести ответственность за** happen to agree: both take the accusative. Aspect is marked on the verb: imperfective **принимать участие**, but perfective in **Мне придётся поговорить с Томом прежде, чем я смогу принять решение** (“I’ll have to speak with Tom before I can make a decision”).",
    "The noun can take an adjective, and this is where the phrase earns its place: **Том принял мудрое решение** (“Tom made a wise decision”), **Правительство приняло решительные меры для борьбы с инфляцией** (“The government adopted strong measures to fight inflation”). Putting **приняло решительные меры** into a single verb would lose information.",
    "The phrase also makes it easy to leave out the person who acted. **Решение было принято за нас** (“The decision has been made for us”) does not say by whom. When negated, such a sentence can put the noun in the genitive with a neuter verb and participle: **Решения принято не было** (“No decision was made”). Read it critically: the missing agent may be unimportant, or it may be exactly what the writer prefers not to name.",
    "Moving between registers therefore means more than swapping words. From official to plain, restore the person and the simple verb: **было принято решение** becomes **мы решили** or **директор решил**. From plain to official, choose the fixed verb, keep its government, and stop while the text is still readable."
   ],
   "ex": [
    [
     "Я несу ответственность за эту ошибку.",
     "Ya nesu otvetstvennost’ za etu oshibku. — I am responsible for the mistake. (official)"
    ],
    [
     "Я отвечаю за эту ошибку.",
     "Ya otvechayu za etu oshibku. — I am responsible for the mistake. (plain)"
    ],
    [
     "Том не хочет принимать участие в церемонии.",
     "Tom ne khochet prinimat’ uchastiye v tseremonii. — Tom doesn't want to take part in the ceremony."
    ],
    [
     "Правительство приняло решительные меры для борьбы с инфляцией.",
     "Pravitel’stvo prinyalo reshitel’nyye mery dlya bor’by s inflyatsiyey. — The government adopted strong measures to fight inflation."
    ],
    [
     "Его музыка произвела на меня глубокое впечатление.",
     "Yego muzyka proizvela na menya glubokoye vpechatleniye. — His music made a deep impression on me."
    ],
    [
     "Решения принято не было.",
     "Resheniya prinyato ne bylo. — No decision was made."
    ]
   ],
   "drills": [
    [
     "Rewrite officially, keeping the aspect: Том не хочет участвовать в церемонии.",
     [
      "Том не хочет принимать участие в церемонии.",
      "Том не хочет принимать участия в церемонии."
     ]
    ],
    [
     "Rewrite officially with нести: Я отвечаю за безопасность Тома.",
     [
      "Я несу ответственность за безопасность Тома."
     ]
    ],
    [
     "Rewrite in plain style with one verb: Дэн принял участие в марафоне.",
     [
      "Дэн участвовал в марафоне."
     ]
    ],
    [
     "Rewrite officially with принять: Вы должны учесть его возраст.",
     [
      "Вы должны принять во внимание его возраст.",
      "Вы должны принять его возраст во внимание."
     ]
    ],
    [
     "Say with a noun phrase: His music made a deep impression on me.",
     [
      "Его музыка произвела на меня глубокое впечатление."
     ]
    ],
    [
     "Write for the minutes, without naming anyone and with the noun in the genitive: No decision was made.",
     [
      "Решения принято не было.",
      "Решения не было принято."
     ]
    ]
   ],
   "mistake": [
    "Его музыка произвела мне глубокое впечатление.",
    "Его музыка произвела на меня глубокое впечатление.",
    "Произвести впечатление takes на + accusative for the person affected, not a dative."
   ]
  },
  "dialogue": {
   "title": "Письмо директора (The director’s letter)",
   "lines": [
    [
     "A",
     "Я прочитал письмо директора и ничего не понял. Вот, например: «Было принято решение внести изменения в план проекта».",
     "Ya prochital pis’mo direktora i nichego ne ponyal. Vot, naprimer: «Bylo prinyato resheniye vnesti izmeneniya v plan proyekta». — I've read the director's letter and didn't understand a thing. Here, for example: \"The decision was made to introduce changes to the project plan.\""
    ],
    [
     "B",
     "Проще говоря, план опять изменили. Обрати внимание: кто изменил, он не пишет.",
     "Proshche govorya, plan opyat’ izmenili. Obrati vnimaniye: kto izmenil, on ne pishet. — To put it simply, they've changed the plan again. Notice that he doesn't write who changed it."
    ],
    [
     "A",
     "А это что значит? «В настоящее время компания не располагает необходимыми ресурсами».",
     "A eto chto znachit? «V nastoyashcheye vremya kompaniya ne raspolagayet neobkhodimymi resursami». — And what does this mean? \"At the present time the company does not have the necessary resources at its disposal.\""
    ],
    [
     "B",
     "Это значит, что денег нет.",
     "Eto znachit, chto deneg net. — It means there is no money."
    ],
    [
     "A",
     "Понятно. А вот ещё: «Все сотрудники несут ответственность за результаты проекта».",
     "Ponyatno. A vot yeshchyo: «Vse sotrudniki nesut otvetstvennost’ za rezul’taty proyekta». — I see. And here's another one: \"All employees bear responsibility for the results of the project.\""
    ],
    [
     "B",
     "То есть план изменил он, а отвечать за всё будем мы.",
     "To yest’ plan izmenil on, a otvechat’ za vsyo budem my. — In other words, he was the one who changed the plan, but we'll be the ones answering for everything."
    ],
    [
     "A",
     "Вот это я понял сразу! Давай ему напишем.",
     "Vot eto ya ponyal srazu! Davay yemu napishem. — Now that I understood at once! Let's write to him."
    ],
    [
     "B",
     "Давай, только официально: «Просим принять во внимание мнение сотрудников».",
     "Davay, tol’ko ofitsial’no: «Prosim prinyat’ vo vnimaniye mneniye sotrudnikov». — Let's, but officially: \"We ask that the opinion of the staff be taken into consideration.\""
    ]
   ],
   "qs": [
    {
     "q": "What does B point out about the sentence on the changed plan?",
     "a": [
      "it does not say who changed it",
      "the director doesn’t say who changed the plan",
      "the agent is missing"
     ]
    },
    {
     "q": "How does B put “не располагает необходимыми ресурсами” in plain words?",
     "a": [
      "there is no money",
      "денег нет",
      "no money"
     ]
    },
    {
     "q": "What will their official letter ask for?",
     "a": [
      "that the staff’s opinion be taken into consideration",
      "to take the employees’ opinion into account",
      "consideration of the staff’s opinion"
     ]
    }
   ]
  },
  "text": {
   "title": "Кто принял решение? (Who made the decision?)",
   "kind": "Opinion",
   "paras": [
    [
     "Представьте себе обычное объявление на дверях библиотеки: «Принято решение закрыть библиотеку до конца месяца. Просим прощения за доставленные неудобства». Всё вежливо, всё правильно, и только на один вопрос ответа нет: кто, собственно, решил?",
     "Predstav’te sebe obychnoye obyavleniye na dveryakh biblioteki: «Prinyato resheniye zakryt’ biblioteku do kontsa mesyatsa. Prosim proshcheniya za dostavlennyye neudobstva». Vsyo vezhlivo, vsyo pravil’no, i tol’ko na odin vopros otveta net: kto, sobstvenno, reshil? — Imagine an ordinary notice on the doors of a library: \"The decision has been made to close the library until the end of the month. We apologize for the inconvenience caused.\" Everything is polite, everything is correct, and only one question has no answer: who, as a matter of fact, decided?"
    ],
    [
     "Было бы несправедливо говорить, что такой язык нужен лишь для того, чтобы избежать ответственности. Он позволяет выразиться точнее: меры могут быть серьёзными, вывод — верным, а ущерб — огромным. К тому же договор, который написан так, как мы разговариваем на кухне, вряд ли произвёл бы на кого-либо хорошее впечатление.",
     "Bylo by nespravedlivo govorit’, chto takoy yazyk nuzhen lish’ dlya togo, chtoby izbezhat’ otvetstvennosti. On pozvolyayet vyrazit’sya tochneye: mery mogut byt’ ser’yoznymi, vyvod – vernym, a ushcherb – ogromnym. K tomu zhe dogovor, kotoryy napisan tak, kak my razgovarivayem na kukhne, vryad li proizvyol by na kogo-libo khorosheye vpechatleniye. — It would be unfair to say that such language is needed only in order to escape responsibility. It makes it possible to express oneself more precisely: measures can be serious, a conclusion correct, and damage enormous. Besides, a contract that is written the way we talk in the kitchen would hardly make a good impression on anyone."
    ],
    [
     "И всё же у каждого стиля есть своё место. Человек, который говорит жене, что «принял решение оказать ей помощь на кухне», либо шутит, либо слишком долго сидел на совещании. Хороший стиль — это не только умение говорить официально, но и умение вовремя остановиться.",
     "I vsyo zhe u kazhdogo stilya yest’ svoyo mesto. Chelovek, kotoryy govorit zhene, chto «prinyal resheniye okazat’ yey pomoshch’ na kukhne», libo shutit, libo slishkom dolgo sidel na soveshchanii. Khoroshiy stil’ – eto ne tol’ko umeniye govorit’ ofitsial’no, no i umeniye vovremya ostanovit’sya. — And yet every style has its place. A man who tells his wife that he has \"made the decision to render her assistance in the kitchen\" is either joking or has been sitting in a meeting too long. Good style is not only the ability to speak officially but also the ability to stop in time."
    ]
   ],
   "qs": [
    {
     "q": "What information is missing from the library notice?",
     "a": [
      "who made the decision",
      "who decided",
      "the person who decided"
     ]
    },
    {
     "q": "What advantage of official language does the second paragraph concede?",
     "a": [
      "it is more precise",
      "precision",
      "it lets you express yourself more precisely"
     ]
    },
    {
     "q": "What does the husband’s sentence illustrate?",
     "a": [
      "official style in the wrong place",
      "using official language at home sounds absurd",
      "official language out of place"
     ]
    },
    {
     "q": "Besides speaking officially, what does good style require according to the writer?",
     "a": [
      "knowing when to stop",
      "the ability to stop in time",
      "being able to stop in time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your team has changed the plan of a project after a meeting. Write the official announcement to all staff, then a message to a colleague who is a friend, telling the same facts in plain words. Write 120–150 words in all.",
   "sub": "At least three official verb + noun phrases with the right government in the announcement; the same content in simple verbs with a named agent in the message; no official phrases leaking into the message unless clearly ironic.",
   "use": [
    "внести изменения",
    "сотрудник"
   ],
   "model": [
    "Уважаемые коллеги! На вчерашнем совещании было принято решение внести изменения в план проекта. Срок окончания работ переносится с 1 на 15 июня, чтобы провести дополнительную проверку результатов. Мы приняли во внимание мнение всех, кто принял участие в обсуждении. Ответственность за результаты несёт каждый сотрудник, поэтому просим внимательно прочитать новый план и сообщить нам своё мнение до понедельника.\n\nМэри, привет! Мы вчера поговорили и опять всё изменили. Закончим не первого июня, а пятнадцатого: хотим ещё раз всё проверить. Я учёл твоё мнение, не волнуйся. За результат, как всегда, отвечаем все вместе. Прочитай новый план и напиши мне до понедельника, согласна ты или нет. Времени у нас достаточно. Если честно, старый мне нравился больше, зато теперь никто не будет работать по ночам!",
    "The announcement has было принято решение, внести изменения в, провести проверку, приняли во внимание, принял участие в and ответственность несёт; the message restores мы and я with the plain verbs изменили, проверить, учёл and отвечаем. The dates are invented for the exercise."
   ]
  },
  "situations": [
   {
    "prompt": "You speak for the management of a company. In a written statement to the shareholders, say in one official sentence that all of you are responsible for the situation.",
    "criteria": [
     "Uses нести ответственность за + accusative",
     "Names мы as the responsible people instead of hiding the agent",
     "Uses no colloquial words"
    ],
    "model": [
     "Мы все несём ответственность за эту ситуацию.",
     "My vse nesyom otvetstvennost’ za etu situatsiyu. — We are all responsible for this situation."
    ],
    "evidence": [
     "Я несу ответственность за эту ошибку.",
     "Ya nesu otvetstvennost’ za etu oshibku. — I am responsible for the mistake."
    ]
   },
   {
    "prompt": "A close friend asks over coffee what exactly you do for Tom on his trips. Your contract says «нести ответственность за безопасность»; tell your friend in plain words.",
    "criteria": [
     "Uses the plain verb отвечать за + accusative",
     "Avoids нести ответственность and other official phrases"
    ],
    "model": [
     "Я отвечаю за безопасность Тома.",
     "Ya otvechayu za bezopasnost’ Toma. — I'm responsible for Tom's safety."
    ],
    "evidence": [
     "Я отвечаю за эту ошибку.",
     "Ya otvechayu za etu oshibku. — I am responsible for the mistake."
    ]
   },
   {
    "prompt": "A partner company has written to your firm asking for an answer today. Reply on behalf of your firm, in official style, that you do not yet have enough information to make a decision.",
    "criteria": [
     "Speaks for the firm with мы or an impersonal form",
     "Uses располагать + instrumental or an equally official phrase",
     "Uses принять решение, not решить"
    ],
    "model": [
     "Мы пока не располагаем достаточной информацией, чтобы принять решение.",
     "My poka ne raspolagayem dostatochnoy informatsiyey, chtoby prinyat’ resheniye. — We don't have enough information yet to make a decision."
    ],
    "evidence": [
     "Мне придётся поговорить с Томом прежде, чем я смогу принять решение.",
     "Mne pridyotsya pogovorit’ s Tomom prezhde, chem ya smogu prinyat’ resheniye. — I'll have to speak with Tom before I can make a decision."
    ]
   }
  ]
 }
]);
