import { advBlock } from './_adv.js';

// Bulgarian B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BG_4 = advBlock('bg', 42, [
 {
  "level": "A1",
  "title": "Моят ден: ставам, обличам се, лягам си",
  "goal": "Describe an ordinary day from getting up to going to bed.",
  "can": [
   "Say ставам, обличам се, тръгвам and лягам си",
   "Put се and си in the right place in the sentence",
   "Say how often with всеки ден, всяка сутрин and обикновено"
  ],
  "words": [
   [
    "ставам",
    "I get up",
    "v",
    "stávam"
   ],
   [
    "събуждам се",
    "I wake up",
    "v",
    "săbuždam se"
   ],
   [
    "обличам се",
    "I get dressed",
    "v",
    "oblicham se"
   ],
   [
    "закусвам",
    "I have breakfast",
    "v",
    "zakúsvam"
   ],
   [
    "тръгвам",
    "I leave, I set off",
    "v",
    "trắgvam"
   ],
   [
    "лягам си",
    "I go to bed",
    "v",
    "ljagam si"
   ],
   [
    "сутрин",
    "in the morning",
    "adv",
    "sútrin"
   ],
   [
    "вечер",
    "evening; in the evening",
    "adv",
    "véčer"
   ],
   [
    "рано",
    "early",
    "adv",
    "rano"
   ],
   [
    "късно",
    "late",
    "adv",
    "kasno"
   ],
   [
    "всеки ден",
    "every day",
    "phrase",
    "vseki den"
   ],
   [
    "обикновено",
    "usually",
    "adv",
    "obiknoveno"
   ],
   [
    "вкъщи",
    "at home, home",
    "adv",
    "vkắšti"
   ],
   [
    "училище",
    "school",
    "n",
    "učílište"
   ]
  ],
  "grammar": {
   "title": "Daily routine: verbs with се and си",
   "summary": "Many routine verbs carry a small word: обличам се means I get dressed.",
   "body": [
    "Some verbs need the small word **се** (oneself): **обличам се** (I get dressed), **събуждам се** (I wake up), **къпя се** (I bathe). Only the verb changes for the person; **се** stays the same: обличам се, обличаш се, облича се.",
    "**Се** never opens a sentence. When the verb comes first, се follows it: **Обличам се.** When another word comes first, се stands just before the verb: **През лятото се къпя всяка сутрин.** After да it also stands before the verb: **Често ходя да се къпя в реката.**",
    "**Лягам си** (I go to bed) takes **си** instead, and си follows the same rule: **Лягам си рано**, but **Вечер си лягам рано.** Other routine verbs have no small word at all: **Ставам, пия едно кафе и тръгвам.**",
    "Say how often with **всеки ден** (every day), **всяка сутрин** (every morning) and **обикновено** (usually): **Всеки ден тичам. Аз обикновено не закусвам.** It is всеки with ден (masculine) but всяка with сутрин (feminine)."
   ],
   "ex": [
    [
     "Ставам, пия едно кафе и тръгвам.",
     "Stavam, piya edno kafe i tragvam. — I get up, drink a coffee and leave."
    ],
    [
     "Аз обикновено не закусвам.",
     "Az obiknoveno ne zakusvam. — I don't usually have breakfast."
    ],
    [
     "През лятото се къпя всяка сутрин.",
     "Prez lyatoto se kapya vsyaka sutrin. — I take a bath every morning in the summer."
    ],
    [
     "Често ходя да се къпя в реката.",
     "Chesto hodya da se kapya v rekata. — I often go to bathe in the river."
    ],
    [
     "Всеки ден тичам.",
     "Vseki den ticham. — I run every day."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: I get up, drink a coffee and leave.",
     [
      "Ставам, пия едно кафе и тръгвам."
     ]
    ],
    [
     "Say in Bulgarian: I run every day.",
     [
      "Всеки ден тичам.",
      "Тичам всеки ден."
     ]
    ],
    [
     "Say in Bulgarian, starting with Аз: I don't usually have breakfast.",
     [
      "Аз обикновено не закусвам."
     ]
    ],
    [
     "Put in the small word: Обличам ___ рано. Write the whole sentence (I get dressed early).",
     [
      "Обличам се рано."
     ]
    ],
    [
     "Say in Bulgarian, starting with the verb: I go to bed late.",
     [
      "Лягам си късно."
     ]
    ],
    [
     "Say in Bulgarian, starting with Вечер: In the evening I go to bed late.",
     [
      "Вечер си лягам късно."
     ]
    ]
   ],
   "mistake": [
    "Се обличам рано.",
    "Обличам се рано.",
    "Се cannot open a sentence; with nothing before the verb it goes after it."
   ]
  },
  "dialogue": {
   "title": "Сутрин и вечер",
   "lines": [
    [
     "A",
     "Какво правиш сутрин?",
     "Kakvo pravish sutrin? — What do you do in the morning?"
    ],
    [
     "B",
     "Ставам, пия едно кафе и тръгвам.",
     "Stavam, piya edno kafe i tragvam. — I get up, drink a coffee and leave."
    ],
    [
     "A",
     "А закуска?",
     "A zakuska? — And breakfast?"
    ],
    [
     "B",
     "Аз обикновено не закусвам.",
     "Az obiknoveno ne zakusvam. — I don't usually have breakfast."
    ],
    [
     "A",
     "А вечер какво правиш?",
     "A vecher kakvo pravish? — And what do you do in the evening?"
    ],
    [
     "B",
     "Вечер чета книга и си лягам рано.",
     "Vecher cheta kniga i si lyagam rano. — In the evening I read a book and go to bed early."
    ],
    [
     "A",
     "Аз си лягам късно и ставам късно!",
     "Az si lyagam kasno i stavam kasno! — I go to bed late and get up late!"
    ]
   ],
   "qs": [
    {
     "q": "What does B drink in the morning?",
     "a": [
      "coffee",
      "a coffee"
     ]
    },
    {
     "q": "Who goes to bed late, A or B?",
     "a": [
      "A",
      "speaker A"
     ]
    }
   ]
  },
  "text": {
   "title": "Денят на Мария",
   "kind": "Story",
   "paras": [
    [
     "Казвам се Мария и живея в Пловдив. Всеки ден ставам рано, в седем часа. Обикновено закусвам вкъщи с майка си.",
     "Kazvam se Mariya i zhiveya v Plovdiv. Vseki den stavam rano, v sedem chasa. Obiknoveno zakusvam vkashti s mayka si. — My name is Maria and I live in Plovdiv. Every day I get up early, at seven o'clock. I usually have breakfast at home with my mother."
    ],
    [
     "После се обличам и тръгвам за училище. Там уча английски с приятели. В четири часа вече съм вкъщи.",
     "Posle se oblicham i tragvam za uchilishte. Tam ucha angliyski s priyateli. V chetiri chasa veche sam vkashti. — Then I get dressed and leave for school. There I study English with friends. At four o'clock I am already home."
    ],
    [
     "Вечер чета книга или гледам телевизия. Лягам си в десет часа, защото утре пак ставам рано.",
     "Vecher cheta kniga ili gledam televiziya. Lyagam si v deset chasa, zashtoto utre pak stavam rano. — In the evening I read a book or watch television. I go to bed at ten o'clock because I get up early again tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What time does Maria get up?",
     "a": [
      "seven",
      "at seven",
      "at seven o'clock",
      "7"
     ]
    },
    {
     "q": "Who does she have breakfast with?",
     "a": [
      "her mother",
      "with her mother"
     ]
    },
    {
     "q": "Why does she go to bed at ten?",
     "a": [
      "she gets up early",
      "because she gets up early",
      "because she gets up early again tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5–6 short sentences about your ordinary day: who you are, when you get up, what you do, and when you go to bed.",
   "sub": "A good answer gives two times with в … часа, uses one verb with се and лягам си, and says how often.",
   "use": [
    "ставам",
    "вкъщи",
    "обикновено"
   ],
   "model": [
    "Казвам се Иван и живея в София. Всеки ден ставам в седем часа и пия кафе. Обикновено не закусвам вкъщи. После се обличам бързо и тръгвам на работа. Вечер гледам телевизия с жена си. Лягам си късно, в дванайсет часа.",
    "The model tells the day in order, gives two times and places се and си correctly: после се обличам, but лягам си at the start."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Искаш ли да дойдеш? Invitations and arrangements",
  "goal": "Invite someone, agree on a time and place, and say politely that you cannot come.",
  "can": [
   "Invite with Искаш ли да … and Какво ще кажеш за …?",
   "Suggest with Да се срещнем …",
   "Decline with Няма да мога да …"
  ],
  "words": [
   [
    "поканата",
    "the invitation",
    "n",
    "pokanata"
   ],
   [
    "торта",
    "cake",
    "n",
    "tórta"
   ],
   [
    "рожден ден",
    "birthday",
    "n",
    "rozhden den"
   ],
   [
    "празненство",
    "party, celebration",
    "n",
    "praznenstvo"
   ],
   [
    "гости",
    "guests",
    "n",
    "gosti"
   ],
   [
    "на гости",
    "visiting, as a guest",
    "phrase",
    "na gosti"
   ],
   [
    "довечера",
    "tonight",
    "adv",
    "dovéčera"
   ],
   [
    "с удоволствие",
    "with pleasure, gladly",
    "phrase",
    "s udovolstvie"
   ],
   [
    "за съжаление",
    "unfortunately",
    "phrase",
    "za sazhalenie"
   ],
   [
    "друг път",
    "another time",
    "phrase",
    "drug pat"
   ],
   [
    "подарък",
    "present, gift",
    "n",
    "podárăk"
   ],
   [
    "нямам търпение",
    "I can't wait",
    "phrase",
    "nyamam tarpenie"
   ],
   [
    "до скоро",
    "see you soon",
    "phrase",
    "do skoro"
   ],
   [
    "разходка",
    "walk, stroll",
    "n",
    "razhódka"
   ]
  ],
  "grammar": {
   "title": "Arrangements: искаш ли да, да се срещнем, няма да мога",
   "summary": "Утре няма да мога да дойда means I won't be able to come tomorrow.",
   "body": [
    "Invite with **искаш ли да** and a verb in the ти form: **Искаш ли да отидеш?** To someone you address politely, or to several people, both verbs change: **Искате ли да я опитате?** (Do you want to try it?)",
    "Suggest something for both of you with **да** and the ние form: **Да се срещнем на обичайното място.** Add **хайде** for a warmer tone: **Хайде да ходим на плаж.** Or ask **какво ще кажеш за** with a noun: **Какво ще кажеш за една разходка по плажа?**",
    "The opposite of **ще** is **няма да**. It is the same for every person; only the verb after it changes: ще мога, **няма да мога**; ще дойдат, няма да дойдат. So you decline with **Утре няма да мога да дойда.**",
    "Confirm with **ще се срещнем** or **ще се видим**: **Ще се срещнем в моята къща. Ще се видим довечера! До скоро!** The word се stands between ще and the verb."
   ],
   "ex": [
    [
     "Искаш ли да отидеш?",
     "Iskash li da otidesh? — Do you want to go?"
    ],
    [
     "Да се срещнем на обичайното място.",
     "Da se sreshtnem na obichaynoto myasto. — Let's meet at the usual place."
    ],
    [
     "Какво ще кажеш за една разходка по плажа?",
     "Kakvo shte kazhesh za edna razhodka po plazha? — How about a walk on the beach?"
    ],
    [
     "Утре няма да мога да дойда.",
     "Utre nyama da moga da doyda. — I won't be able to come tomorrow."
    ],
    [
     "Ще се срещнем в моята къща.",
     "Shte se sreshtnem v moyata kashta. — We'll meet at my house."
    ],
    [
     "Ще се видим довечера! До скоро!",
     "Shte se vidim dovechera! Do skoro! — See you tonight! See you soon!"
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: Let's meet at the usual place.",
     [
      "Да се срещнем на обичайното място.",
      "Хайде да се срещнем на обичайното място."
     ]
    ],
    [
     "Say in Bulgarian, starting with Утре: I won't be able to come tomorrow.",
     [
      "Утре няма да мога да дойда."
     ]
    ],
    [
     "Ask a friend in Bulgarian: How about a walk on the beach?",
     [
      "Какво ще кажеш за една разходка по плажа?"
     ]
    ],
    [
     "Ask a friend in Bulgarian: Do you want to go?",
     [
      "Искаш ли да отидеш?"
     ]
    ],
    [
     "Say in Bulgarian: We'll meet at my house.",
     [
      "Ще се срещнем в моята къща."
     ]
    ],
    [
     "Say politely in Bulgarian: Thank you for inviting me.",
     [
      "Благодаря, че ме поканихте."
     ]
    ]
   ],
   "mistake": [
    "Искаш ли отидеш?",
    "Искаш ли да отидеш?",
    "Bulgarian has no infinitive: the second verb always needs да."
   ]
  },
  "dialogue": {
   "title": "Покана за събота",
   "lines": [
    [
     "A",
     "Мария, свободна ли си в събота?",
     "Mariya, svobodna li si v sabota? — Maria, are you free on Saturday?"
    ],
    [
     "B",
     "Да, защо?",
     "Da, zashto? — Yes, why?"
    ],
    [
     "A",
     "Имам рожден ден. Искаш ли да дойдеш на гости?",
     "Imam rozhden den. Iskash li da doydesh na gosti? — It's my birthday. Do you want to come over?"
    ],
    [
     "B",
     "С удоволствие! В колко часа?",
     "S udovolstvie! V kolko chasa? — With pleasure! What time?"
    ],
    [
     "A",
     "Какво ще кажеш за седем часа?",
     "Kakvo shte kazhesh za sedem chasa? — How about seven o'clock?"
    ],
    [
     "B",
     "Добре. Къде да се срещнем?",
     "Dobre. Kade da se sreshtnem? — Fine. Where shall we meet?"
    ],
    [
     "A",
     "Да се срещнем на обичайното място.",
     "Da se sreshtnem na obichaynoto myasto. — Let's meet at the usual place."
    ],
    [
     "B",
     "Нямам търпение! До скоро!",
     "Nyamam tarpenie! Do skoro! — I can't wait! See you soon!"
    ]
   ],
   "qs": [
    {
     "q": "What is A celebrating?",
     "a": [
      "a birthday",
      "birthday",
      "A's birthday"
     ]
    },
    {
     "q": "What time do they agree on?",
     "a": [
      "seven",
      "seven o'clock",
      "7"
     ]
    }
   ]
  },
  "text": {
   "title": "Писмо до Елена",
   "kind": "Letter",
   "paras": [
    [
     "Здравей, Елена! В събота имам рожден ден и ще има малко празненство вкъщи. Искаш ли да дойдеш?",
     "Zdravey, Elena! V sabota imam rozhden den i shte ima malko praznenstvo vkashti. Iskash li da doydesh? — Hi Elena! It's my birthday on Saturday and there will be a small party at home. Do you want to come?"
    ],
    [
     "Гостите ще започнат да идват в седем часа. Ще има пица, торта и много музика. Не ми трябва подарък, просто ела!",
     "Gostite shte zapochnat da idvat v sedem chasa. Shte ima pitsa, torta i mnogo muzika. Ne mi tryabva podarak, prosto ela! — The guests will start coming at seven o'clock. There will be pizza, cake and lots of music. I don't need a present, just come!"
    ],
    [
     "Ако не можеш да дойдеш в събота, да се срещнем друг път. Какво ще кажеш за една разходка в неделя? Нямам търпение да се видим! Мария",
     "Ako ne mozhesh da doydesh v sabota, da se sreshtnem drug pat. Kakvo shte kazhesh za edna razhodka v nedelya? Nyamam tarpenie da se vidim! Mariya — If you can't come on Saturday, let's meet another time. How about a walk on Sunday? I can't wait to see you! Maria"
    ]
   ],
   "qs": [
    {
     "q": "When do the guests start coming?",
     "a": [
      "at seven",
      "seven",
      "seven o'clock",
      "at seven o'clock"
     ]
    },
    {
     "q": "Should Elena bring a present?",
     "a": [
      "no",
      "no, just come"
     ]
    },
    {
     "q": "What does Maria suggest for Sunday?",
     "a": [
      "a walk",
      "walk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to a birthday party, but you can't go. Write 6–8 sentences: thank your friend, explain why you can't come, and suggest another day, time and place.",
   "sub": "A good answer declines with няма да мога да, gives a reason and makes a new suggestion with Да се срещнем or Какво ще кажеш за.",
   "use": [
    "за съжаление",
    "поканата",
    "подарък"
   ],
   "model": [
    "Здравей, Мария! Благодаря ти за поканата. За съжаление в събота няма да мога да дойда. Сестра ми заминава за чужбина и трябва да съм с нея на летището. Но много искам да те видя, защото вече имам подарък за теб. Какво ще кажеш за една разходка в неделя? Да се срещнем в четири часа пред киното. После можем да пием кафе и да ядем торта. До скоро!",
    "The model thanks, declines with a clear reason, and then makes a complete new arrangement: day, time and place."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Когато бях дете: how things used to be",
  "goal": "Describe what life used to be like and what was going on when something happened.",
  "can": [
   "Use the imperfect: живеех, четях, ходеше, пеехме",
   "Say there was / there wasn't with имаше and нямаше",
   "Set the scene for an event: Когато взех рейса, валеше"
  ],
  "words": [
   [
    "живеех",
    "I used to live, I was living",
    "v",
    "zhiveeh"
   ],
   [
    "ходеше",
    "he / she used to go",
    "v",
    "hodeshe"
   ],
   [
    "имаше",
    "there was; he / she had",
    "v",
    "imashe"
   ],
   [
    "нямаше",
    "there wasn't; he / she didn't have",
    "v",
    "nyamashe"
   ],
   [
    "валеше",
    "it was raining",
    "v",
    "valeshe"
   ],
   [
    "пеехме",
    "we were singing, we used to sing",
    "v",
    "peehme"
   ],
   [
    "докато",
    "while",
    "conj",
    "dokato"
   ],
   [
    "често",
    "often",
    "adv",
    "često"
   ],
   [
    "понякога",
    "sometimes",
    "adv",
    "ponjakoga"
   ],
   [
    "дядо",
    "grandfather",
    "n",
    "djádo"
   ],
   [
    "село",
    "village",
    "n",
    "selo"
   ],
   [
    "градина",
    "garden",
    "n",
    "gradina"
   ],
   [
    "река",
    "river",
    "n",
    "reká"
   ],
   [
    "заедно",
    "together",
    "adv",
    "zaedno"
   ]
  ],
  "grammar": {
   "title": "The imperfect: живеех, имаше, валеше",
   "summary": "Често ходеше за риба means He often went fishing: a habit in the past, not one trip.",
   "body": [
    "You already know the aorist for a finished event: взех (I took). The **imperfect** gives the background or a repeated action. Compare the two verbs in **Когато взех рейса, валеше**: I took the bus once (взех); the rain was going on (**валеше**).",
    "The endings are -х, -ше, -ше, -хме, -хте, -ха: (аз) живеех, (ти, той, тя) живееше, (ние) живеехме, (вие) живеехте, (те) живееха. The ти form and the той form are the same. In some verbs the vowel changes: аз **четях**, but той **четеше**.",
    "Use it for habits in the past, often with често, винаги or всеки ден: **Често ходеше за риба.** English says used to or would; Bulgarian needs no extra word: **Той ми казваше Ичиро** (He used to call me Ichiro).",
    "**Имаше** means there was or there were, and **нямаше** there wasn't or there weren't: **В писмото му имаше снимка.** Neither changes for the plural.",
    "After **докато** (while) the imperfect shows what was in progress: **Заспах, докато четях книга.** The falling asleep is aorist, the reading is imperfect."
   ],
   "ex": [
    [
     "Когато взех рейса, валеше.",
     "Kogato vzeh reysa, valeshe. — It was raining when I took the bus."
    ],
    [
     "Често ходеше за риба.",
     "Chesto hodeshe za riba. — He often went fishing."
    ],
    [
     "Заспах, докато четях книга.",
     "Zaspah, dokato chetyah kniga. — I fell asleep while reading a book."
    ],
    [
     "В писмото му имаше снимка.",
     "V pismoto mu imashe snimka. — There was a picture in his letter."
    ],
    [
     "Той слушаше музика в стаята си.",
     "Toy slushashe muzika v stayata si. — He was listening to music in his room."
    ],
    [
     "Том нямаше много време.",
     "Tom nyamashe mnogo vreme. — Tom didn't have much time."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: It was raining when I took the bus.",
     [
      "Когато взех рейса, валеше.",
      "Валеше, когато взех рейса."
     ]
    ],
    [
     "Say in Bulgarian: I fell asleep while reading a book.",
     [
      "Заспах, докато четях книга."
     ]
    ],
    [
     "Say in Bulgarian, starting with Често: He often went fishing.",
     [
      "Често ходеше за риба."
     ]
    ],
    [
     "Say in Bulgarian: Tom didn't have much time.",
     [
      "Том нямаше много време."
     ]
    ],
    [
     "Say in Bulgarian: He was listening to music in his room.",
     [
      "Той слушаше музика в стаята си."
     ]
    ],
    [
     "Say in Bulgarian: She wore (was wearing) a red blouse.",
     [
      "Тя носеше червена блуза."
     ]
    ]
   ],
   "mistake": [
    "Заспах, докато прочетох книга.",
    "Заспах, докато четях книга.",
    "The reading was still going on, so it needs the imperfect четях, not the finished event прочетох."
   ]
  },
  "dialogue": {
   "title": "Когато баба беше млада",
   "lines": [
    [
     "A",
     "Кажи ми, какво правеше, когато беше млада?",
     "Kazhi mi, kakvo praveshe, kogato beshe mlada? — Tell me, what did you do when you were young?"
    ],
    [
     "B",
     "Живеех на село и учех за учителка.",
     "Zhiveeh na selo i ucheh za uchitelka. — I lived in a village and was studying to be a teacher."
    ],
    [
     "A",
     "Имаше ли телевизия?",
     "Imashe li televiziya? — Was there television?"
    ],
    [
     "B",
     "Не, нямаше. Вечер четях книги.",
     "Ne, nyamashe. Vecher chetyah knigi. — No, there wasn't. In the evening I read books."
    ],
    [
     "A",
     "А дядо какво правеше?",
     "A dyado kakvo praveshe? — And what did Grandpa do?"
    ],
    [
     "B",
     "Той свиреше на китара, а ние пеехме заедно.",
     "Toy svireshe na kitara, a nie peehme zaedno. — He played the guitar and we sang together."
    ],
    [
     "A",
     "Хубаво ли беше?",
     "Hubavo li beshe? — Was it nice?"
    ],
    [
     "B",
     "Да, беше много хубаво!",
     "Da, beshe mnogo hubavo! — Yes, it was very nice!"
    ]
   ],
   "qs": [
    {
     "q": "Where did the grandmother live?",
     "a": [
      "in a village",
      "a village"
     ]
    },
    {
     "q": "What did the grandfather play?",
     "a": [
      "the guitar",
      "guitar"
     ]
    }
   ]
  },
  "text": {
   "title": "Лято на село",
   "kind": "Story",
   "paras": [
    [
     "Когато бях дете, всяко лято бях на село при баба и дядо. Къщата им беше стара, но имаше голяма градина. Близо до къщата имаше река.",
     "Kogato byah dete, vsyako lyato byah na selo pri baba i dyado. Kashtata im beshe stara, no imashe golyama gradina. Blizo do kashtata imashe reka. — When I was a child, every summer I was in the village with Grandma and Grandpa. Their house was old but there was a big garden. Near the house there was a river."
    ],
    [
     "Дядо често ходеше за риба. Баба работеше в градината. Понякога вечер слушахме музика или пеехме заедно.",
     "Dyado chesto hodeshe za riba. Baba raboteshe v gradinata. Ponyakoga vecher slushahme muzika ili peehme zaedno. — Grandpa often went fishing. Grandma worked in the garden. Sometimes in the evening we listened to music or sang together."
    ],
    [
     "Една вечер валеше силно и нямаше телевизия. Дядо свиреше на китара, а баба говореше тихо с мен. Беше топло и аз заспах, докато тя говореше.",
     "Edna vecher valeshe silno i nyamashe televiziya. Dyado svireshe na kitara, a baba govoreshe tiho s men. Beshe toplo i az zaspah, dokato tya govoreshe. — One evening it was raining hard and there was no television. Grandpa was playing the guitar and Grandma was talking to me quietly. It was warm and I fell asleep while she was talking."
    ]
   ],
   "qs": [
    {
     "q": "What was near the house?",
     "a": [
      "a river",
      "river",
      "the river"
     ]
    },
    {
     "q": "What did Grandpa often do?",
     "a": [
      "go fishing",
      "he went fishing",
      "fishing",
      "went fishing"
     ]
    },
    {
     "q": "What was Grandma doing when the writer fell asleep?",
     "a": [
      "talking",
      "she was talking",
      "talking quietly"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Пиша или напиша? Choosing the right verb of the pair",
  "goal": "Choose between the two verbs of a pair for habits, work in progress and single finished actions.",
  "can": [
   "Use купя, напиша, реша after ще and искам да for one finished action",
   "Use the other verb after започвам and продължавам: започна да вали",
   "Form negative commands with не and the ongoing verb: Не отваряй!"
  ],
  "words": [
   [
    "купувам",
    "I buy (habit, in progress)",
    "v",
    "kupúvam"
   ],
   [
    "купя",
    "buy (once, completed)",
    "v",
    "kúpja"
   ],
   [
    "пиша",
    "I write (habit, in progress)",
    "v",
    "píša"
   ],
   [
    "напиша",
    "write (once, completed)",
    "v",
    "napíša"
   ],
   [
    "решавам",
    "I decide, solve (habit, in progress)",
    "v",
    "rešavam"
   ],
   [
    "реша",
    "decide, solve (once, completed)",
    "v",
    "rešá"
   ],
   [
    "отварям",
    "I open (habit, in progress)",
    "v",
    "otvárjam"
   ],
   [
    "отворя",
    "open (once, completed)",
    "v",
    "otvórja"
   ],
   [
    "забравям",
    "I forget (habit, in progress)",
    "v",
    "zabravjam"
   ],
   [
    "забравя",
    "forget (once, completed)",
    "v",
    "zabravya"
   ],
   [
    "помагам",
    "I help (habit, in progress)",
    "v",
    "pomagam"
   ],
   [
    "помогна",
    "help (once, completed)",
    "v",
    "pomogna"
   ],
   [
    "започна",
    "begin, start (once, completed)",
    "v",
    "zapóčna"
   ],
   [
    "постепенно",
    "gradually",
    "adv",
    "postepenno"
   ]
  ],
  "grammar": {
   "title": "Verb pairs: пиша and напиша, купувам and купя",
   "summary": "Той пише писмо means He is writing a letter; Той написа писмо means He wrote it, and it is finished.",
   "body": [
    "Most Bulgarian verbs come in pairs. The **imperfective** (пиша, купувам, решавам) shows an action in progress, a habit or an activity in general: **Пиша, а после чета.** The **perfective** (напиша, купя, реша) shows one action seen as a whole, with its end: **Той написа писмо.**",
    "After **ще**, **искам да**, **трябва да** and **мога да**, a single completed action takes the perfective: **Искам да си купя нов фотоапарат.** The activity in general takes the imperfective: **Предпочитам да пиша на френски.**",
    "After verbs of beginning, continuing and being used to something, only the imperfective is possible: **Продължих да работя. Той е започнал да пише роман. Том е свикнал да работи на открито.**",
    "A perfective present cannot stand alone for now. I am buying bread is **Купувам хляб**; **купя** needs да, ще, ако, като or a similar word before it: **Ще ти звънна, като пристигна.**",
    "A command with **не** takes the imperfective: **Отвори!** (Open it!) but **Не отваряй!** (Don't open it!). The same rule gives **Не забравяй да купиш хляб**: не забравяй is imperfective, да купиш is one finished purchase."
   ],
   "ex": [
    [
     "Искам да си купя нов фотоапарат.",
     "Iskam da si kupya nov fotoaparat. — I want to buy a new camera."
    ],
    [
     "Той е започнал да пише роман.",
     "Toy e zapochnal da pishe roman. — He has started to write a novel."
    ],
    [
     "Продължих да работя.",
     "Prodalzhih da rabotya. — I continued working."
    ],
    [
     "Той написа писмо.",
     "Toy napisa pismo. — He wrote a letter."
    ],
    [
     "Ще ти звънна, като пристигна.",
     "Shte ti zvanna, kato pristigna. — I'll call you when I arrive."
    ],
    [
     "Не забравяй да купиш хляб.",
     "Ne zabravyay da kupish hlyab. — Don't forget to buy bread."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: I continued working.",
     [
      "Продължих да работя."
     ]
    ],
    [
     "Say in Bulgarian, starting with Искам: I want to buy a new camera (for myself).",
     [
      "Искам да си купя нов фотоапарат."
     ]
    ],
    [
     "Say in Bulgarian: He wrote a letter (and finished it).",
     [
      "Той написа писмо."
     ]
    ],
    [
     "Tell a friend in Bulgarian: Don't forget to buy bread.",
     [
      "Не забравяй да купиш хляб."
     ]
    ],
    [
     "Say in Bulgarian: He has started to write a novel.",
     [
      "Той е започнал да пише роман."
     ]
    ],
    [
     "Tell a friend in Bulgarian, with звънна: I'll call you when I arrive.",
     [
      "Ще ти звънна, като пристигна.",
      "Ще ти звънна, когато пристигна."
     ]
    ]
   ],
   "mistake": [
    "Той е започнал да напише роман.",
    "Той е започнал да пише роман.",
    "After започвам / започна the second verb is always imperfective."
   ]
  },
  "dialogue": {
   "title": "Писмото до баба",
   "lines": [
    [
     "A",
     "Какво правиш?",
     "Kakvo pravish? — What are you doing?"
    ],
    [
     "B",
     "Пиша писмо на баба.",
     "Pisha pismo na baba. — I'm writing a letter to Grandma."
    ],
    [
     "A",
     "Вчера каза, че ще го напишеш до вечерта!",
     "Vchera kaza, che shte go napishesh do vecherta! — Yesterday you said you'd write it by the evening!"
    ],
    [
     "B",
     "Да, но не мога да реша как да започна.",
     "Da, no ne moga da resha kak da zapochna. — Yes, but I can't decide how to begin."
    ],
    [
     "A",
     "Искаш ли да ти помогна? Аз винаги помагам на приятели.",
     "Iskash li da ti pomogna? Az vinagi pomagam na priyateli. — Do you want me to help you? I always help friends."
    ],
    [
     "B",
     "Да, моля те! Да го напишем заедно.",
     "Da, molya te! Da go napishem zaedno. — Yes, please! Let's write it together."
    ],
    [
     "A",
     "После трябва да купим хляб.",
     "Posle tryabva da kupim hlyab. — Then we have to buy bread."
    ],
    [
     "B",
     "Не се притеснявай, няма да забравя.",
     "Ne se pritesnyavay, nyama da zabravya. — Don't worry, I won't forget."
    ]
   ],
   "qs": [
    {
     "q": "Who is the letter for?",
     "a": [
      "Grandma",
      "grandmother",
      "B's grandmother"
     ]
    },
    {
     "q": "What can't B decide?",
     "a": [
      "how to begin",
      "how to start"
     ]
    },
    {
     "q": "What do they have to buy afterwards?",
     "a": [
      "bread"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about something you did not do before and now do regularly. Say how it was, what happened once, and how it is now.",
   "sub": "A good answer uses the ongoing verb for habits (купувам), the completed verb for single events (реших, забравих), and the ongoing verb after продължих да.",
   "use": [
    "купувам",
    "постепенно",
    "забравя"
   ],
   "model": [
    "Преди една година готвенето не ми беше интересно. Вечер пиех чай с един сандвич и рядко приготвях нещо топло. Един ден майка ми ми подари книга за готвене и аз реших да опитам. Първия път приготвих супа, но забравих солта. Въпреки това не се отказах. Продължих да готвя и постепенно свикнах. Сега често купувам пресни зеленчуци от пазара и готвя почти всеки ден. Това ми харесва много повече от сандвичите. В събота ще дойдат приятели. Искам да им приготвя риба и да отворя бутилка хубаво вино. Надявам се, че този път няма да забравя солта!",
    "The model moves from past habits to single events with the aorist and back to a present habit, and keeps the right verb of each pair: продължих да готвя, but искам да приготвя."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Трябва да е заспал: guessing and drawing conclusions",
  "goal": "Say how sure you are about something you did not see, from near certainty to strong doubt.",
  "can": [
   "Draw a conclusion with трябва да е + participle",
   "Say what is possible or impossible with може да е and не може да е",
   "Grade your certainty with явно, най-вероятно, май and едва ли"
  ],
  "words": [
   [
    "май",
    "it seems, I guess (colloquial)",
    "particle",
    "maj"
   ],
   [
    "едва ли",
    "hardly, I doubt that",
    "particle",
    "edva li"
   ],
   [
    "явно",
    "evidently, clearly",
    "adv",
    "yavno"
   ],
   [
    "очевидно",
    "obviously",
    "adv",
    "očevidno"
   ],
   [
    "най-вероятно",
    "most likely",
    "adv",
    "nay-veroyatno"
   ],
   [
    "доколкото знам",
    "as far as I know",
    "phrase",
    "dokolkoto znam"
   ],
   [
    "съмнявам се",
    "I doubt",
    "v",
    "samnyavam se"
   ],
   [
    "със сигурност",
    "definitely, for certain",
    "phrase",
    "săs sigurnost"
   ],
   [
    "възможно",
    "possible",
    "adj",
    "văzmožno"
   ],
   [
    "обяснение",
    "explanation",
    "n",
    "obyasnenie"
   ],
   [
    "доказателство",
    "proof, piece of evidence",
    "n",
    "dokazatelstvo"
   ],
   [
    "крадец",
    "thief",
    "n",
    "kradets"
   ],
   [
    "задръстване",
    "traffic jam",
    "n",
    "zadrastvane"
   ],
   [
    "следи",
    "traces, footprints",
    "n",
    "sledi"
   ],
   [
    "изчезнала",
    "disappeared, gone (feminine)",
    "adj",
    "izcheznala"
   ]
  ],
  "grammar": {
   "title": "Deduction: трябва да е, може да е, едва ли",
   "summary": "Трябва да е било нещо страхотно means It must have been something great: a conclusion, not a duty.",
   "body": [
    "**Трябва да** expresses duty when an action follows, but with **е** or **са** it often draws a conclusion: **Той трябва да е братът на Том** (He must be Tom's brother). For the past, add a participle that agrees with the subject: **Доколкото знам, той трябва да е роден в Италия. Трябва да е било нещо страхотно.**",
    "**Може да е** leaves the question open: **Том може да е болен.** The negative **не може да е** rules something out: **Нейната история не може да е лъжа** (Her story cannot be a lie). In this use both трябва and може keep the same form for every person.",
    "Single words grade your certainty. **Очевидно** and **явно** point to visible signs: **Очевидно е, че е болна.** **Най-вероятно** is a strong guess: **Мисля, че най-вероятно грешиш.** **Май** is a casual I guess, at home in conversation: **Мисля, че Том май е пиян.**",
    "**Едва ли** (hardly) already carries the doubt, so the verb after it stays positive: **Едва ли ще дойде** means I doubt he will come. With a verb, say **съмнявам се, че**: **Съмнявам се, че той е адвокат.**"
   ],
   "ex": [
    [
     "Той трябва да е братът на Том.",
     "Toy tryabva da e bratat na Tom. — He must be Tom's brother."
    ],
    [
     "Трябва да е било нещо страхотно.",
     "Tryabva da e bilo neshto strahotno. — That must have been something great."
    ],
    [
     "Том може да е болен.",
     "Tom mozhe da e bolen. — Tom might be sick."
    ],
    [
     "Нейната история не може да е лъжа.",
     "Neynata istoriya ne mozhe da e lazha. — Her story cannot be a lie."
    ],
    [
     "Мисля, че най-вероятно грешиш.",
     "Mislya, che nay-veroyatno greshish. — I think you're most likely wrong."
    ],
    [
     "Съмнявам се, че той е адвокат.",
     "Samnyavam se, che toy e advokat. — I doubt that he's a lawyer."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: He must be Tom's brother.",
     [
      "Той трябва да е братът на Том."
     ]
    ],
    [
     "Say in Bulgarian with може да: Tom might be sick.",
     [
      "Том може да е болен."
     ]
    ],
    [
     "Say in Bulgarian, starting with Нейната: Her story cannot be a lie.",
     [
      "Нейната история не може да е лъжа."
     ]
    ],
    [
     "Say in Bulgarian: I doubt that he's a lawyer.",
     [
      "Съмнявам се, че той е адвокат.",
      "Съмнявам се, че е адвокат."
     ]
    ],
    [
     "Say in Bulgarian, starting with Очевидно: It's obvious that she's sick.",
     [
      "Очевидно е, че е болна.",
      "Очевидно е, че тя е болна."
     ]
    ],
    [
     "Say in Bulgarian with вероятно: They're probably scared.",
     [
      "Те вероятно са уплашени.",
      "Вероятно са уплашени."
     ]
    ]
   ],
   "mistake": [
    "Едва ли няма да дойде.",
    "Едва ли ще дойде.",
    "Едва ли already expresses the doubt; a negative verb after it turns the meaning round (he will almost certainly come)."
   ]
  },
  "dialogue": {
   "title": "Къде е Иван?",
   "lines": [
    [
     "A",
     "Къде е Иван? Трябваше да е тук в седем.",
     "Kade e Ivan? Tryabvashe da e tuk v sedem. — Where is Ivan? He was supposed to be here at seven."
    ],
    [
     "B",
     "Най-вероятно е в задръстване.",
     "Nay-veroyatno e v zadrastvane. — Most likely he's in a traffic jam."
    ],
    [
     "A",
     "Едва ли. В неделя няма трафик.",
     "Edva li. V nedelya nyama trafik. — I doubt it. There's no traffic on Sundays."
    ],
    [
     "B",
     "Тогава може да е болен.",
     "Togava mozhe da e bolen. — Then he might be ill."
    ],
    [
     "A",
     "Не е болен. Видях го сутринта в парка.",
     "Ne e bolen. Vidyah go sutrinta v parka. — He isn't ill. I saw him in the park this morning."
    ],
    [
     "B",
     "Телефонът му май е изключен.",
     "Telefonat mu may e izklyuchen. — I guess his phone is switched off."
    ],
    [
     "A",
     "Не, звъни, но никой не отговаря. Трябва да е заспал!",
     "Ne, zvani, no nikoy ne otgovarya. Tryabva da e zaspal! — No, it's ringing but nobody answers. He must have fallen asleep!"
    ],
    [
     "B",
     "Явно пак е забравил за нас.",
     "Yavno pak e zabravil za nas. — Evidently he has forgotten about us again."
    ]
   ],
   "qs": [
    {
     "q": "Why does A reject the traffic jam idea?",
     "a": [
      "there is no traffic on Sundays",
      "no traffic on Sundays",
      "it is Sunday"
     ]
    },
    {
     "q": "What is A's conclusion?",
     "a": [
      "Ivan is asleep",
      "he must have fallen asleep",
      "he has fallen asleep",
      "Ivan must have fallen asleep"
     ]
    }
   ]
  },
  "text": {
   "title": "Кой е бил тук?",
   "kind": "Story",
   "paras": [
    [
     "Когато се прибрах снощи, вратата беше отворена. Очевидно някой беше влизал в апартамента. Нищо не липсваше, но на пода в кухнята имаше мокри следи.",
     "Kogato se pribrah snoshti, vratata beshe otvorena. Ochevidno nyakoy beshe vlizal v apartamenta. Nishto ne lipsvashe, no na poda v kuhnyata imashe mokri sledi. — When I got home last night, the door was open. Obviously someone had been in the flat. Nothing was missing, but there were wet footprints on the kitchen floor."
    ],
    [
     "Първо си помислих, че е влизал крадец. Но един крадец едва ли би оставил парите на масата. Освен това прозорците бяха затворени и вратата не беше счупена. Човекът със сигурност е имал ключ.",
     "Parvo si pomislih, che e vlizal kradets. No edin kradets edva li bi ostavil parite na masata. Osven tova prozortsite byaha zatvoreni i vratata ne beshe schupena. Chovekat sas sigurnost e imal klyuch. — At first I thought a thief had been in. But a thief would hardly have left the money on the table. Besides, the windows were closed and the door was not broken. The person definitely had a key."
    ],
    [
     "Единственото възможно обяснение беше брат ми. Доколкото знам, само той има ключ от апартамента. После намерих и доказателство: тортата за рождения ми ден беше изчезнала.",
     "Edinstvenoto vazmozhno obyasnenie beshe brat mi. Dokolkoto znam, samo toy ima klyuch ot apartamenta. Posle namerih i dokazatelstvo: tortata za rozhdeniya mi den beshe izcheznala. — The only possible explanation was my brother. As far as I know, only he has a key to the flat. Then I found proof as well: the cake for my birthday was gone."
    ]
   ],
   "qs": [
    {
     "q": "Why does the writer rule out a thief at first?",
     "a": [
      "the money was still on the table",
      "the money was left on the table",
      "a thief would have taken the money"
     ]
    },
    {
     "q": "Who was in the flat?",
     "a": [
      "the writer's brother",
      "his brother",
      "her brother",
      "the brother"
     ]
    },
    {
     "q": "What was the proof?",
     "a": [
      "the cake was gone",
      "the birthday cake was gone",
      "the cake had disappeared",
      "the missing cake"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Четенето е полезно: turning verbs into nouns",
  "goal": "Talk about activities in general and write in a more compact style with verbal nouns.",
  "can": [
   "Form nouns in -не from verbs: чета → четене",
   "Join the object with на: четенето на книгата",
   "Tell the process (-не) from the result (решение, мнение)"
  ],
  "words": [
   [
    "четене",
    "reading",
    "n",
    "četene"
   ],
   [
    "плуване",
    "swimming",
    "n",
    "pluvane"
   ],
   [
    "писане",
    "writing",
    "n",
    "pisane"
   ],
   [
    "готвене",
    "cooking",
    "n",
    "gotvene"
   ],
   [
    "шофирането",
    "driving (with the article)",
    "n",
    "shofiraneto"
   ],
   [
    "заминаване",
    "departure",
    "n",
    "zaminavane"
   ],
   [
    "усилие",
    "effort",
    "n",
    "usilie"
   ],
   [
    "решение",
    "solution; decision",
    "n",
    "rešénie"
   ],
   [
    "мнение",
    "opinion",
    "n",
    "mnénie"
   ],
   [
    "навик",
    "habit",
    "n",
    "návik"
   ],
   [
    "полезно",
    "useful, good for you",
    "adj",
    "polezno"
   ],
   [
    "здраве",
    "health",
    "n",
    "zdrave"
   ],
   [
    "внимание",
    "attention",
    "n",
    "vnimánie"
   ],
   [
    "редовно",
    "regularly; regular (neuter)",
    "adv",
    "redovno"
   ],
   [
    "ежедневен",
    "daily, everyday",
    "adj",
    "ezhedneven"
   ]
  ],
  "grammar": {
   "title": "Verbal nouns: четене, четенето на книгата",
   "summary": "Четенето е много полезно means Reading is of great benefit.",
   "body": [
    "Imperfective verbs form neuter nouns in **-не**: чета → **четене**, плувам → **плуване**, готвя → **готвене**. When the activity in general is the subject, Bulgarian uses the article where English has none: **Четенето е много полезно. Пушенето не влияе добре на здравето.**",
    "The object of the verb follows with **на**: чета книгата becomes **четенето на книгата**: **Свърших с четенето на книгата.** Уча английски becomes **ученето на английски**: **Ученето на английски е трудна работа.**",
    "After a preposition the noun replaces a whole clause: **нещо топло за пиене** (something hot to drink), **изморени от плуването** (tired from swimming). **Неговата жена е изтощена след гледането на децата.**",
    "Perfective verbs do not form nouns in -не. From the pair замина / заминавам only the second gives one: **Отложихме заминаването за утре.**",
    "Nouns in **-ние** name a result or an abstract idea: **решение** (a solution, a decision), **мнение** (an opinion). Compare решаването на проблема (the work of solving it) with **решение на проблема**: **Въпреки нашите усилия не успяхме да намерим решение на проблема.**"
   ],
   "ex": [
    [
     "Четенето е много полезно.",
     "Cheteneto e mnogo polezno. — Reading is of great benefit."
    ],
    [
     "Ученето на английски е трудна работа.",
     "Ucheneto na angliyski e trudna rabota. — Learning English is hard work."
    ],
    [
     "Свърших с четенето на книгата.",
     "Svarshih s cheteneto na knigata. — I've finished reading the book."
    ],
    [
     "Децата изглеждаха изморени от плуването.",
     "Detsata izglezhdaha izmoreni ot pluvaneto. — The children looked tired from swimming."
    ],
    [
     "Отложихме заминаването за утре.",
     "Otlozhihme zaminavaneto za utre. — We put off the departure till tomorrow."
    ],
    [
     "Въпреки нашите усилия не успяхме да намерим решение на проблема.",
     "Vapreki nashite usiliya ne uspyahme da namerim reshenie na problema. — Despite our best efforts, we couldn't find a solution to the problem."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian with a verbal noun: Learning English is hard work.",
     [
      "Ученето на английски е трудна работа."
     ]
    ],
    [
     "Say in Bulgarian, starting with Свърших: I've finished reading the book.",
     [
      "Свърших с четенето на книгата."
     ]
    ],
    [
     "Say in Bulgarian: We put off the departure till tomorrow.",
     [
      "Отложихме заминаването за утре."
     ]
    ],
    [
     "Say in Bulgarian: The children looked tired from swimming.",
     [
      "Децата изглеждаха изморени от плуването."
     ]
    ],
    [
     "Say in Bulgarian, with a verbal noun: Driving at such a high speed is dangerous.",
     [
      "Шофирането с толкова висока скорост е опасно."
     ]
    ],
    [
     "Say in Bulgarian, with искам: I want something hot to drink.",
     [
      "Искам нещо топло за пиене."
     ]
    ]
   ],
   "mistake": [
    "Четене е много полезно.",
    "Четенето е много полезно.",
    "An activity in general needs the article when it is the subject."
   ]
  },
  "dialogue": {
   "title": "Нов навик",
   "lines": [
    [
     "A",
     "Изглеждаш изморен. Какво стана?",
     "Izglezhdash izmoren. Kakvo stana? — You look tired. What happened?"
    ],
    [
     "B",
     "Изморен съм от плуването. Ходя всяка сутрин.",
     "Izmoren sam ot pluvaneto. Hodya vsyaka sutrin. — I'm tired from swimming. I go every morning."
    ],
    [
     "A",
     "Сериозно? А пушенето?",
     "Seriozno? A pusheneto? — Seriously? And the smoking?"
    ],
    [
     "B",
     "Отказах пушенето преди шест месеца.",
     "Otkazah pusheneto predi shest mesetsa. — I gave up smoking six months ago."
    ],
    [
     "A",
     "Браво! Това е най-доброто решение за твоето здраве.",
     "Bravo! Tova e nay-dobroto reshenie za tvoeto zdrave. — Well done! That's the best decision for your health."
    ],
    [
     "B",
     "И готвенето вече ми харесва. Само писането на доклади още е трудно.",
     "I gotveneto veche mi haresva. Samo pisaneto na dokladi oshte e trudno. — And I like cooking now. Only writing reports is still hard."
    ],
    [
     "A",
     "Според мен отлагането не помага. Започни още днес!",
     "Spored men otlaganeto ne pomaga. Zapochni oshte dnes! — In my opinion putting it off doesn't help. Start today!"
    ]
   ],
   "qs": [
    {
     "q": "When did B give up smoking?",
     "a": [
      "six months ago",
      "6 months ago"
     ]
    },
    {
     "q": "What does B still find hard?",
     "a": [
      "writing reports",
      "reports"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short article of 100–130 words arguing for one everyday activity (reading, swimming, cooking …). Give two or three reasons, mention an objection and finish with a recommendation.",
   "sub": "A good answer uses at least four verbal nouns in -не with the article where the activity is the subject, orders its reasons, answers the objection and ends with a clear recommendation.",
   "use": [
    "внимание",
    "навик",
    "решение"
   ],
   "model": [
    "Много хора смятат, че четенето на книги вече не е нужно, защото всичко се намира в интернет. Аз не съм съгласен с това мнение. Първо, редовното четене развива паметта. Когато човек чете роман с внимание, той трябва да помни имена, места и събития, а това е отлична тренировка за мозъка. Второ, четенето ни помага да разберем другите хора, защото ни показва как мислят и какво чувстват те. Освен това писането става по-лесно за човек, който е прочел много добри текстове. Разбира се, гледането на филми също може да бъде полезно, но то не изисква същото усилие. Според мен най-доброто решение е четенето да стане ежедневен навик. Двайсет минути преди лягане са достатъчни. Те няма да променят деня ни, но след една година ще сме прочели няколко дебели книги.",
    "The model states its position, orders the reasons with първо, второ and освен това, answers an objection, and uses verbal nouns as subjects with the article: четенето, писането, гледането."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Сметката я платих: putting the object first",
  "goal": "Start a sentence with the object, as speakers do, and repeat it correctly with a short pronoun.",
  "can": [
   "Say Това не го разбирам and Сметката я платих",
   "Repeat на + person with a short pronoun: На Том му е лесно",
   "Use Ето го and Ето я to hand something over"
  ],
  "words": [
   [
    "багаж",
    "luggage",
    "n",
    "bagáž"
   ],
   [
    "боклук",
    "rubbish",
    "n",
    "boklúk"
   ],
   [
    "ключовете",
    "the keys",
    "n",
    "klyuchovete"
   ],
   [
    "чадър",
    "umbrella",
    "n",
    "chadar"
   ],
   [
    "сметката",
    "the bill",
    "n",
    "smetkata"
   ],
   [
    "ток",
    "electricity, current",
    "n",
    "tok"
   ],
   [
    "изхвърлиш",
    "you throw away (once, after да)",
    "v",
    "izhvarlish"
   ],
   [
    "платя",
    "pay (once, completed)",
    "v",
    "platjá"
   ],
   [
    "намеря",
    "find (once, completed)",
    "v",
    "namérja"
   ],
   [
    "сложи",
    "put (you / he / she put; put!)",
    "v",
    "slozhi"
   ],
   [
    "интересува ме",
    "it interests me",
    "v",
    "interesuva me"
   ],
   [
    "пука ми",
    "I care (colloquial)",
    "v",
    "puka mi"
   ],
   [
    "чанта",
    "bag",
    "n",
    "čánta"
   ]
  ],
  "grammar": {
   "title": "Doubling the object: това не го разбирам, на Том му е лесно",
   "summary": "Това не го разбирам means This I don't understand: го repeats това.",
   "body": [
    "In neutral order the object follows the verb and nothing is repeated: **Тя прочете писмото.** When a known, definite object moves to the front as the topic, a short pronoun repeats it before the verb: **Това не го разбирам.** Use **го** for masculine and neuter, **я** for feminine, **ги** for plural: сметката **я** платих, ключовете **ги** намерих.",
    "With **на** and a person the short dative repeats it: **му**, **ѝ**, **им**, or **ми**, **ти** with мен, теб. In expressions of feeling and liking the repetition is the rule when the person comes first: **На нея ѝ беше студено. На Том му е много по-лесно да говори на английски, отколкото на френски.**",
    "Full pronouns at the front behave the same way and add contrast, like as for me in English: **Мене това не ме интересува. На мен ми е лесно да говоря на френски.** The same happens with няма when a person is missing: **Но теб те няма там.**",
    "The short pronoun keeps its usual place right before the verb, after не or ще: **На него не му пука за пари.** A masculine object at the front takes the short article in writing, because it is not the subject: багажа (not багажът) го приготвих.",
    "**Ето** works in a similar way when you hand over or point out something: **Ето го твоето куче. Ето я твоята чанта.**"
   ],
   "ex": [
    [
     "Това не го разбирам.",
     "Tova ne go razbiram. — I don't understand this."
    ],
    [
     "На нея ѝ беше студено.",
     "Na neya i beshe studeno. — She was cold."
    ],
    [
     "На мен ми е лесно да говоря на френски.",
     "Na men mi e lesno da govorya na frenski. — Speaking French is easy for me."
    ],
    [
     "И какво? Мене това не ме интересува.",
     "I kakvo? Mene tova ne me interesuva. — So what? It doesn't interest me."
    ],
    [
     "Защо на Том не му харесва Бостън?",
     "Zashto na Tom ne mu haresva Bostan? — Why doesn't Tom like Boston?"
    ],
    [
     "Ето я твоята чанта.",
     "Eto ya tvoyata chanta. — Here is your bag."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian, starting with Това: I don't understand this.",
     [
      "Това не го разбирам."
     ]
    ],
    [
     "Say in Bulgarian, starting with На нея: She was cold.",
     [
      "На нея ѝ беше студено."
     ]
    ],
    [
     "Say in Bulgarian, starting with На мен: Speaking French is easy for me.",
     [
      "На мен ми е лесно да говоря на френски."
     ]
    ],
    [
     "Ask in Bulgarian, starting with Защо на Том: Why doesn't Tom like Boston?",
     [
      "Защо на Том не му харесва Бостън?"
     ]
    ],
    [
     "Hand it over to a friend in Bulgarian, starting with Ето я: Here is your bag.",
     [
      "Ето я твоята чанта.",
      "Ето я чантата ти."
     ]
    ],
    [
     "Say in Bulgarian, starting with На него: He doesn't care about money.",
     [
      "На него не му пука за пари."
     ]
    ]
   ],
   "mistake": [
    "На Том не харесва Бостън.",
    "На Том не му харесва Бостън.",
    "A person introduced by на before харесва must be repeated by the short pronoun, here му."
   ]
  },
  "dialogue": {
   "title": "Преди пътуването",
   "lines": [
    [
     "A",
     "Опакова ли багажа вече?",
     "Opakova li bagazha veche? — Have you packed the luggage yet?"
    ],
    [
     "B",
     "Багажа го приготвих, но ключовете не мога да ги намеря.",
     "Bagazha go prigotvih, no klyuchovete ne moga da gi namerya. — The luggage I've got ready, but the keys I can't find."
    ],
    [
     "A",
     "Ключовете са у мен. А чадъра къде го сложи?",
     "Klyuchovete sa u men. A chadara kade go slozhi? — I have the keys. And the umbrella, where did you put it?"
    ],
    [
     "B",
     "Ето го чадъра. На мен не ми трябва, вземи го ти.",
     "Eto go chadara. Na men ne mi tryabva, vzemi go ti. — Here's the umbrella. I don't need it, you take it."
    ],
    [
     "A",
     "Добре. Не забравяй да изхвърлиш боклука.",
     "Dobre. Ne zabravyay da izhvarlish bokluka. — OK. Don't forget to throw out the rubbish."
    ],
    [
     "B",
     "Боклука го изхвърли Иван.",
     "Bokluka go izhvarli Ivan. — Ivan threw the rubbish out."
    ],
    [
     "A",
     "А сметката за тока?",
     "A smetkata za toka? — And the electricity bill?"
    ],
    [
     "B",
     "Сметката я платих вчера. Хайде да тръгваме!",
     "Smetkata ya platih vchera. Hayde da tragvame! — The bill I paid yesterday. Let's go!"
    ]
   ],
   "qs": [
    {
     "q": "Who has the keys?",
     "a": [
      "A",
      "speaker A"
     ]
    },
    {
     "q": "Who threw out the rubbish?",
     "a": [
      "Ivan"
     ]
    },
    {
     "q": "What was paid yesterday?",
     "a": [
      "the electricity bill",
      "the bill"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Продажбите спадат: describing figures and trends",
  "goal": "Describe how figures change, by how much and compared with what, and name the source.",
  "can": [
   "Give the size of a change with с: населението е намаляло със 7.15%",
   "Compare with спрямо and в сравнение с",
   "Introduce data with според данните and статистиката показва, че"
  ],
  "words": [
   [
    "население",
    "population",
    "n",
    "naselénie"
   ],
   [
    "преброяване",
    "census",
    "n",
    "prebroyavane"
   ],
   [
    "данни",
    "data",
    "n",
    "dánni"
   ],
   [
    "процент",
    "per cent",
    "n",
    "protsent"
   ],
   [
    "проучване",
    "survey, study",
    "n",
    "prouchvane"
   ],
   [
    "безработицата",
    "unemployment (with the article)",
    "n",
    "bezrabotitsata"
   ],
   [
    "нараства",
    "grows, rises",
    "v",
    "narastva"
   ],
   [
    "спадат",
    "they are falling",
    "v",
    "spadat"
   ],
   [
    "спад",
    "fall, drop",
    "n",
    "spád"
   ],
   [
    "увеличение",
    "increase",
    "n",
    "uveličenie"
   ],
   [
    "рязко",
    "sharply",
    "adv",
    "rjazko"
   ],
   [
    "значително",
    "considerably",
    "adv",
    "značitelno"
   ],
   [
    "приблизително",
    "approximately",
    "adv",
    "priblizitelno"
   ],
   [
    "спрямо",
    "compared with, relative to",
    "prep",
    "sprjámo"
   ],
   [
    "достига",
    "reaches",
    "v",
    "dostiga"
   ],
   [
    "наблюдава се",
    "is observed",
    "v",
    "nablyudava se"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: с, спрямо, според данните",
   "summary": "Продажбите ни спадат means Our sales are falling.",
   "body": [
    "**С** gives the size of the change: спад с десет процента. Before a word that begins with с or з it becomes **със**, also when the number is written as a figure (7 is read седем): **За десетте години от последното преброяване населението е намаляло със 7.15%.** The figure finally reached follows **достигам** without a preposition: **Загубите им достигнаха един милион йени.**",
    "The verb shows whether the trend is still running. Imperfective present: **Продажбите ни спадат.** Perfective aorist, change complete: **Цените се повишиха.** **Увеличавам** needs an object, so a figure that changes by itself takes **се**: **Освен това безработицата се увеличава.** **Нараствам** and **спадам** do not take се.",
    "**Спрямо** and **в сравнение с** name the point of comparison: **Ситуацията се е подобрила осезаемо спрямо това, което беше.** After a number, use the counting form процент**а**: **Той взима пет процента от продаденото.**",
    "Name the source first: **Според данните от последното преброяване общото население на страната е малко над 7 милиона души** or **Статистиката показва, че стандартът ни на живот е висок.** **Малко над**, **около** and **приблизително** keep you from sounding more exact than your data."
   ],
   "ex": [
    [
     "За десетте години от последното преброяване населението е намаляло със 7.15%.",
     "Za desette godini ot poslednoto prebroyavane naselenieto e namalyalo sas 7.15%. — In the ten years since the last census the population has shrunk by 7.15%."
    ],
    [
     "Загубите им достигнаха един милион йени.",
     "Zagubite im dostignaha edin milion yeni. — Their losses reached one million yen."
    ],
    [
     "Продажбите ни спадат.",
     "Prodazhbite ni spadat. — Our sales are falling."
    ],
    [
     "Освен това безработицата се увеличава.",
     "Osven tova bezrabotitsata se uvelichava. — Besides that, unemployment is increasing."
    ],
    [
     "Ситуацията се е подобрила осезаемо спрямо това, което беше.",
     "Situatsiyata se e podobrila osezaemo spryamo tova, koeto beshe. — The situation has improved considerably compared with what it was."
    ],
    [
     "Статистиката показва, че стандартът ни на живот е висок.",
     "Statistikata pokazva, che standartat ni na zhivot e visok. — The statistics show that our standard of living is high."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian with спадам: Our sales are falling.",
     [
      "Продажбите ни спадат."
     ]
    ],
    [
     "Say in Bulgarian, starting with Освен това: Besides that, unemployment is increasing.",
     [
      "Освен това безработицата се увеличава."
     ]
    ],
    [
     "Say in Bulgarian with повиша: Prices went up.",
     [
      "Цените се повишиха."
     ]
    ],
    [
     "Say in Bulgarian: Their losses reached one million yen.",
     [
      "Загубите им достигнаха един милион йени."
     ]
    ],
    [
     "Say in Bulgarian: The statistics show that our standard of living is high.",
     [
      "Статистиката показва, че стандартът ни на живот е висок."
     ]
    ]
   ],
   "mistake": [
    "Безработицата увеличава.",
    "Безработицата се увеличава.",
    "Увеличавам needs an object; a figure that rises by itself takes се."
   ]
  },
  "dialogue": {
   "title": "Новите данни",
   "lines": [
    [
     "A",
     "Видя ли новите данни?",
     "Vidya li novite danni? — Have you seen the new data?"
    ],
    [
     "B",
     "Да. Продажбите ни спадат.",
     "Da. Prodazhbite ni spadat. — Yes. Our sales are falling."
    ],
    [
     "A",
     "С колко?",
     "S kolko? — By how much?"
    ],
    [
     "B",
     "С приблизително десет процента спрямо миналата година.",
     "S priblizitelno deset protsenta spryamo minalata godina. — By approximately ten per cent compared with last year."
    ],
    [
     "A",
     "Рязко ли стана това?",
     "Ryazko li stana tova? — Did it happen sharply?"
    ],
    [
     "B",
     "Не, постепенно. Цените се повишиха и клиентите купуват по-малко.",
     "Ne, postepenno. Tsenite se povishiha i klientite kupuvat po-malko. — No, gradually. Prices went up and customers are buying less."
    ],
    [
     "A",
     "А в другите градове?",
     "A v drugite gradove? — And in the other cities?"
    ],
    [
     "B",
     "Там броят на клиентите дори нараства, но значително по-бавно от преди.",
     "Tam broyat na klientite dori narastva, no znachitelno po-bavno ot predi. — There the number of customers is even growing, but considerably more slowly than before."
    ]
   ],
   "qs": [
    {
     "q": "By how much have sales fallen?",
     "a": [
      "about ten per cent",
      "approximately ten per cent",
      "ten per cent",
      "10%",
      "about 10%"
     ]
    },
    {
     "q": "Why are customers buying less?",
     "a": [
      "prices went up",
      "because prices went up",
      "higher prices"
     ]
    }
   ]
  },
  "text": {
   "title": "Библиотеката в нашия град",
   "kind": "Article",
   "paras": [
    [
     "Според последното проучване все повече хора в нашия град използват библиотеката. Преди пет години броят на посетителите беше около две хиляди на месец. Днес той достига три хиляди, което е увеличение с петдесет процента.",
     "Spored poslednoto prouchvane vse poveche hora v nashiya grad izpolzvat bibliotekata. Predi pet godini broyat na posetitelite beshe okolo dve hilyadi na mesets. Dnes toy dostiga tri hilyadi, koeto e uvelichenie s petdeset protsenta. — According to the latest survey, more and more people in our town use the library. Five years ago the number of visitors was about two thousand a month. Today it reaches three thousand, which is an increase of fifty per cent."
    ],
    [
     "Най-много нараства броят на учениците. Броят на възрастните хора също се увеличава, но постепенно. Само при студентите се наблюдава малък спад спрямо миналата година.",
     "Nay-mnogo narastva broyat na uchenitsite. Broyat na vazrastnite hora sashto se uvelichava, no postepenno. Samo pri studentite se nablyudava malak spad spryamo minalata godina. — The number of school pupils is growing most. The number of elderly people is increasing too, but gradually. Only among university students is a small drop observed compared with last year."
    ],
    [
     "Данните не показват каква е причината. Вероятно значение има новото работно време: от януари библиотеката е отворена и в събота. Ако броят на посетителите продължи да нараства, градът ще има нужда от значително по-голяма сграда.",
     "Dannite ne pokazvat kakva e prichinata. Veroyatno znachenie ima novoto rabotno vreme: ot yanuari bibliotekata e otvorena i v sabota. Ako broyat na posetitelite prodalzhi da narastva, gradat shte ima nuzhda ot znachitelno po-golyama sgrada. — The data do not show what the reason is. The new opening hours probably matter: since January the library has been open on Saturdays too. If the number of visitors continues to grow, the town will need a considerably bigger building."
    ]
   ],
   "qs": [
    {
     "q": "By what percentage has the number of visitors grown?",
     "a": [
      "fifty per cent",
      "50%",
      "fifty",
      "by fifty per cent"
     ]
    },
    {
     "q": "In which group is there a drop?",
     "a": [
      "students",
      "university students",
      "among students"
     ]
    },
    {
     "q": "What changed in January?",
     "a": [
      "the library opens on Saturdays",
      "the opening hours",
      "it is open on Saturdays too",
      "Saturday opening"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Във връзка с моята поръчка: a written complaint",
  "goal": "Write a firm, polite letter of complaint with a clear demand and a deadline.",
  "can": [
   "State the case with във връзка с and dated facts",
   "Make a demand in the вие form: бих искал да преведете, настоявам да изпратите",
   "Stay courteous with impersonal phrasing: станало е недоразумение"
  ],
  "words": [
   [
    "жалба",
    "complaint (official)",
    "n",
    "zhalba"
   ],
   [
    "пратка",
    "parcel, shipment",
    "n",
    "pratka"
   ],
   [
    "поръчката",
    "the order",
    "n",
    "porachkata"
   ],
   [
    "закъснение",
    "delay",
    "n",
    "zakasnenie"
   ],
   [
    "недоразумение",
    "misunderstanding",
    "n",
    "nedorazumenie"
   ],
   [
    "срок",
    "deadline, time limit",
    "n",
    "srok"
   ],
   [
    "незабавно",
    "immediately",
    "adv",
    "nezabavno"
   ],
   [
    "предварително",
    "in advance",
    "adv",
    "predvaritelno"
   ],
   [
    "настоявам",
    "I insist",
    "v",
    "nastojavam"
   ],
   [
    "прилагам",
    "I enclose, I attach",
    "v",
    "prilagam"
   ],
   [
    "копие",
    "copy",
    "n",
    "kópie"
   ],
   [
    "служител",
    "employee, clerk",
    "n",
    "služítel"
   ],
   [
    "обслужването",
    "the service (with the article)",
    "n",
    "obsluzhvaneto"
   ],
   [
    "гаранция",
    "guarantee, warranty",
    "n",
    "garáncija"
   ],
   [
    "с уважение",
    "yours sincerely, respectfully",
    "phrase",
    "s uvazhenie"
   ],
   [
    "разочарован",
    "disappointed",
    "adj",
    "razočarovan"
   ]
  ],
  "grammar": {
   "title": "Written complaints: Ви, настоявам да, станало е недоразумение",
   "summary": "Поръчката Ви има малко закъснение means Your order is slightly delayed, in a company's polite voice.",
   "body": [
    "In a letter to one person you address formally, **Вие, Ви, Ваш** take a capital letter: **Поръчката Ви има малко закъснение. Бих искал да получа Ваша снимка.** Addressed to several people, they are written small.",
    "A demand is politest in the conditional, followed by да and the **вие** form: **Бих искал да преведете този документ на френски.** A woman writes **бих искала**. The same да-clause follows the firmer **настоявам да**: настоявам да изпратите нова пратка.",
    "Name the problem, not the culprit. **Мисля, че сте направили грешка** points at the reader; **Мисля, че е станало недоразумение** describes the same situation without blame and leaves room for a solution.",
    "Good replies and closings are short and concrete: **Ще разрешим проблема възможно най-скоро. Благодаря, че обърнахте внимание на това.** A letter introduces its subject with **във връзка с** and closes with **с уважение** and your name."
   ],
   "ex": [
    [
     "Поръчката Ви има малко закъснение.",
     "Porachkata Vi ima malko zakasnenie. — Your order is slightly delayed."
    ],
    [
     "Мисля, че е станало недоразумение.",
     "Mislya, che e stanalo nedorazumenie. — I think there's been a misunderstanding."
    ],
    [
     "Бих искал да преведете този документ на френски.",
     "Bih iskal da prevedete tozi dokument na frenski. — I'd like you to translate this document into French."
    ],
    [
     "Ще разрешим проблема възможно най-скоро.",
     "Shte razreshim problema vazmozhno nay-skoro. — We will solve the problem as soon as possible."
    ],
    [
     "Благодаря, че обърнахте внимание на това.",
     "Blagodarya, che obarnahte vnimanie na tova. — Thank you for pointing this out."
    ]
   ],
   "drills": [
    [
     "Write as a shop to one customer: Your order is slightly delayed.",
     [
      "Поръчката Ви има малко закъснение."
     ]
    ],
    [
     "Say in Bulgarian without blaming anyone: I think there's been a misunderstanding.",
     [
      "Мисля, че е станало недоразумение."
     ]
    ],
    [
     "Write as a company, with разрешим: We will solve the problem as soon as possible.",
     [
      "Ще разрешим проблема възможно най-скоро."
     ]
    ],
    [
     "Write politely, as a man: I'd like you to translate this document into French.",
     [
      "Бих искал да преведете този документ на френски."
     ]
    ],
    [
     "Say politely in Bulgarian, with обърнахте внимание: Thank you for pointing this out.",
     [
      "Благодаря, че обърнахте внимание на това."
     ]
    ]
   ],
   "mistake": [
    "Бих искал да преведеш този документ, господине.",
    "Бих искал да преведете този документ, господине.",
    "With господине every verb must be in the вие form."
   ]
  },
  "dialogue": {
   "title": "На телефона с магазина",
   "lines": [
    [
     "A",
     "Добър ден. Обаждам се във връзка с поръчката си.",
     "Dobar den. Obazhdam se vav vrazka s porachkata si. — Good afternoon. I'm calling in connection with my order."
    ],
    [
     "B",
     "Добър ден. Какъв е проблемът?",
     "Dobar den. Kakav e problemat? — Good afternoon. What is the problem?"
    ],
    [
     "A",
     "Пратката ми най-после пристигна, но телефонът в нея е счупен.",
     "Pratkata mi nay-posle pristigna, no telefonat v neya e schupen. — My parcel has finally arrived, but the phone in it is broken."
    ],
    [
     "B",
     "Много съжалявам. Мисля, че е станало недоразумение.",
     "Mnogo sazhalyavam. Mislya, che e stanalo nedorazumenie. — I'm very sorry. I think there's been a misunderstanding."
    ],
    [
     "A",
     "Платих предварително и имам гаранция. Настоявам да изпратите нов телефон.",
     "Platih predvaritelno i imam garantsiya. Nastoyavam da izpratite nov telefon. — I paid in advance and I have a guarantee. I insist that you send a new phone."
    ],
    [
     "B",
     "Разбира се. Ще разрешим проблема възможно най-скоро.",
     "Razbira se. Shte razreshim problema vazmozhno nay-skoro. — Of course. We will solve the problem as soon as possible."
    ],
    [
     "A",
     "В какъв срок?",
     "V kakav srok? — Within what time?"
    ],
    [
     "B",
     "До три дни. Благодаря, че обърнахте внимание на това.",
     "Do tri dni. Blagodarya, che obarnahte vnimanie na tova. — Within three days. Thank you for pointing this out."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the phone?",
     "a": [
      "it is broken",
      "broken",
      "it's broken"
     ]
    },
    {
     "q": "How long will the solution take?",
     "a": [
      "up to three days",
      "three days",
      "within three days"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Something you ordered and paid for arrived late and damaged, and the shop has not reacted to your call. Write a formal letter of complaint of 120–150 words: the facts in order, what you expect, a deadline, and what you will do if nothing happens.",
   "sub": "A good answer keeps the formal Вие, gives dated facts in order, makes one clear demand with a deadline, names the next step calmly and closes with с уважение.",
   "use": [
    "настоявам",
    "прилагам",
    "жалба"
   ],
   "model": [
    "Здравейте, пиша Ви във връзка с една пералня, която поръчах от Вашия магазин на трети май. Платих предварително и според условията тя трябваше да пристигне в срок от пет дни. Пратката обаче дойде едва след три седмици, а когато я получих, видях, че вратата на пералнята е счупена. Още същия ден се обадих по телефона. Служителят, с когото говорих, обеща, че проблемът ще бъде решен незабавно, но оттогава никой не ми се е обаждал. Разбирам, че понякога стават грешки, но съм силно разочарована от обслужването. Затова настоявам да изпратите нова пералня или да върнете парите ми в срок от седем дни. Прилагам две снимки и копие от договора. Ако не получа отговор, ще подам жалба до Комисията за защита на потребителите. Надявам се, че това няма да бъде необходимо. С уважение, Мария",
    "The model tells the facts in order with exact times, concedes that mistakes happen, makes one clear demand with a deadline and names the next step without threats or insults."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Беше заминала, щеше да се върне: moving through time in a story",
  "goal": "Tell a story that looks back to earlier events and ahead to later ones without losing the thread.",
  "can": [
   "Look back with the past perfect: беше изчезнала, се бяха нахранили",
   "Look ahead from the past with щеше да and нямаше да",
   "Switch between event, background, earlier and later"
  ],
  "words": [
   [
    "изведнъж",
    "all of a sudden",
    "adv",
    "izvednăž"
   ],
   [
    "откакто",
    "since (the time when)",
    "conj",
    "otkákto"
   ],
   [
    "едва когато",
    "only when",
    "phrase",
    "edva kogato"
   ],
   [
    "заминал",
    "gone away, departed",
    "adj",
    "zaminal"
   ],
   [
    "куфар",
    "suitcase",
    "n",
    "kufar"
   ],
   [
    "перон",
    "platform",
    "n",
    "perón"
   ],
   [
    "старец",
    "old man",
    "n",
    "stárec"
   ],
   [
    "непознат",
    "unknown; stranger",
    "adj",
    "nepoznat"
   ],
   [
    "стъпки",
    "steps, footsteps",
    "n",
    "stapki"
   ],
   [
    "празен",
    "empty",
    "adj",
    "prazen"
   ],
   [
    "часовник",
    "clock, watch",
    "n",
    "časóvnik"
   ],
   [
    "усмихна",
    "smiled (with се)",
    "v",
    "usmíhna"
   ],
   [
    "напрегнато",
    "tensely, anxiously",
    "adv",
    "napregnato"
   ],
   [
    "през цялото време",
    "the whole time",
    "phrase",
    "prez tsyaloto vreme"
   ],
   [
    "срам ме е",
    "I am ashamed",
    "phrase",
    "sram me e"
   ]
  ],
  "grammar": {
   "title": "Looking back and ahead in a story: беше + participle, щеше да",
   "summary": "Когато Том се събуди, откри, че Мери беше изчезнала means When Tom woke up, he found that Mary had disappeared.",
   "body": [
    "The aorist carries the story forward. For something that happened earlier still, use **бях, беше, бяхме, бяхте, бяха** and the participle, which agrees with the subject: **Когато Том се събуди, откри, че Мери беше изчезнала. Много ме беше срам за това, което бях направил.**",
    "Short words such as се keep their place. With another word first they stand before беше: **Родителите ми се бяха нахранили, преди да се прибера.** If беше opens the clause, they follow it: Беше се прибрал.",
    "To look ahead from a past moment, use **щях, щеше, щяхме, щяхте, щяха** with да and the present: **Мислех, че Том щеше да поздрави.** The negative is **нямаше да** for every person. After a verb like знаех or казах plain **ще** is also normal: **Знаех, че ще бъдеш заета.** In a story, **щеше да** lets the narrator tell what the characters do not know yet.",
    "Put together, one sentence can hold several layers. In **За него не се знаеше нищо, откакто беше заминал за Америка**, the imperfect знаеше is the situation and беше заминал the earlier event. **Всички напрегнато очакваха да научат какво се беше случило** works in the same way."
   ],
   "ex": [
    [
     "Когато Том се събуди, откри, че Мери беше изчезнала.",
     "Kogato Tom se sabudi, otkri, che Meri beshe izcheznala. — When Tom woke up, he found that Mary had disappeared."
    ],
    [
     "Родителите ми се бяха нахранили, преди да се прибера.",
     "Roditelite mi se byaha nahranili, predi da se pribera. — My parents had already eaten by the time I got home."
    ],
    [
     "Много ме беше срам за това, което бях направил.",
     "Mnogo me beshe sram za tova, koeto byah napravil. — I was very ashamed of what I had done."
    ],
    [
     "За него не се знаеше нищо, откакто беше заминал за Америка.",
     "Za nego ne se znaeshe nishto, otkakto beshe zaminal za Amerika. — Nothing had been heard of him since he left for America."
    ],
    [
     "Всички напрегнато очакваха да научат какво се беше случило.",
     "Vsichki napregnato ochakvaha da nauchat kakvo se beshe sluchilo. — Everybody was anxious to know what had happened."
    ],
    [
     "Мислех, че Том щеше да поздрави.",
     "Misleh, che Tom shteshe da pozdravi. — I thought Tom would say hi."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian, starting with Не забелязах, with си тръгна: I didn't notice Tom had gone.",
     [
      "Не забелязах, че Том си беше тръгнал."
     ]
    ],
    [
     "Say in Bulgarian, starting with Когато: When Tom woke up, he found that Mary had disappeared.",
     [
      "Когато Том се събуди, откри, че Мери беше изчезнала."
     ]
    ],
    [
     "Say in Bulgarian, with се нахраня: My parents had already eaten by the time I got home.",
     [
      "Родителите ми се бяха нахранили, преди да се прибера."
     ]
    ],
    [
     "Say in Bulgarian, as a man: I was very ashamed of what I had done.",
     [
      "Много ме беше срам за това, което бях направил."
     ]
    ],
    [
     "Say in Bulgarian, with щеше да: I thought Tom would say hi.",
     [
      "Мислех, че Том щеше да поздрави."
     ]
    ],
    [
     "Say in Bulgarian, starting with Разбрах: I found out why Tom had been late.",
     [
      "Разбрах защо Том беше закъснял."
     ]
    ]
   ],
   "mistake": [
    "Когато Том се събуди, Мери беше изчезнал.",
    "Когато Том се събуди, Мери беше изчезнала.",
    "The participle agrees with the subject: Мери is feminine, so изчезнала."
   ]
  },
  "dialogue": {
   "title": "Снощи",
   "lines": [
    [
     "A",
     "Снощи дойдох у вас. Къде бяхте?",
     "Snoshti doydoh u vas. Kade byahte? — I came to your place last night. Where were you?"
    ],
    [
     "B",
     "Вече бяхме тръгнали. Не знаех, че ще дойдеш.",
     "Veche byahme tragnali. Ne znaeh, che shte doydesh. — We had already left. I didn't know you were coming."
    ],
    [
     "A",
     "Но Мария знаеше! Бях ѝ казал още сутринта.",
     "No Mariya znaeshe! Byah i kazal oshte sutrinta. — But Maria knew! I had told her that very morning."
    ],
    [
     "B",
     "Мария изобщо не дойде. Беше забравила за срещата.",
     "Mariya izobshto ne doyde. Beshe zabravila za sreshtata. — Maria didn't come at all. She had forgotten about the meeting."
    ],
    [
     "A",
     "Значи никой нямаше да ми отвори!",
     "Znachi nikoy nyamashe da mi otvori! — So nobody was going to open the door for me!"
    ],
    [
     "B",
     "Ако знаех, щях да те изчакам.",
     "Ako znaeh, shtyah da te izchakam. — If I had known, I would have waited for you."
    ],
    [
     "A",
     "Исках да ти звънна, но бях забравил телефона си вкъщи.",
     "Iskah da ti zvanna, no byah zabravil telefona si vkashti. — I wanted to call you, but I had forgotten my phone at home."
    ]
   ],
   "qs": [
    {
     "q": "Who knew that A was coming?",
     "a": [
      "Maria"
     ]
    },
    {
     "q": "Why didn't A call?",
     "a": [
      "he had forgotten his phone",
      "his phone was at home",
      "he had forgotten his phone at home",
      "he forgot his phone"
     ]
    }
   ]
  },
  "text": {
   "title": "Последният влак",
   "kind": "Story",
   "paras": [
    [
     "Елена слезе от влака на един празен перон. Брат ѝ беше казал, че ще я чака пред гарата, но там нямаше никого. Валеше, а последният автобус вече беше тръгнал.",
     "Elena sleze ot vlaka na edin prazen peron. Brat i beshe kazal, che shte ya chaka pred garata, no tam nyamashe nikogo. Valeshe, a posledniyat avtobus veche beshe tragnal. — Elena got off the train onto an empty platform. Her brother had said he would wait for her in front of the station, but there was nobody there. It was raining and the last bus had already left."
    ],
    [
     "Тя остави куфара си под часовника. Точно от това място беше заминала и тогава баща ѝ не беше дошъл на гарата. Елена мислеше, че ще се върне след месец. Не знаеше, че щеше да остане в чужбина десет години.",
     "Tya ostavi kufara si pod chasovnika. Tochno ot tova myasto beshe zaminala i togava bashta i ne beshe doshal na garata. Elena misleshe, che shte se varne sled mesets. Ne znaeshe, che shteshe da ostane v chuzhbina deset godini. — She left her suitcase under the clock. This was the very place she had left from, and that time her father had not come to the station. Elena thought she would be back in a month. She did not know that she was going to stay abroad for ten years."
    ],
    [
     "Изведнъж тя чу стъпки зад себе си. Един непознат старец вървеше бавно към нея с чадър в ръка. Едва когато той се усмихна, Елена разбра кой е. Баща ѝ беше чакал на гарата през цялото време.",
     "Izvednazh tya chu stapki zad sebe si. Edin nepoznat starets varveshe bavno kam neya s chadar v raka. Edva kogato toy se usmihna, Elena razbra koy e. Bashta i beshe chakal na garata prez tsyaloto vreme. — All of a sudden she heard footsteps behind her. An unknown old man was walking slowly towards her with an umbrella in his hand. Only when he smiled did Elena understand who he was. Her father had been waiting at the station the whole time."
    ]
   ],
   "qs": [
    {
     "q": "Who had said he would meet Elena?",
     "a": [
      "her brother",
      "the brother"
     ]
    },
    {
     "q": "How long had she stayed abroad?",
     "a": [
      "ten years",
      "10 years"
     ]
    },
    {
     "q": "Who was the old man?",
     "a": [
      "her father",
      "Elena's father"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Такъв, същото, другият: linking back without repeating",
  "goal": "Refer back to people, things and whole ideas so that a longer text holds together.",
  "can": [
   "Replace a noun with такъв, подобен or същото",
   "Keep two things apart with единият … другият and първото … второто",
   "Sum up an idea with a general noun: този подход, тази идея"
  ],
  "words": [
   [
    "другият",
    "the other (of two)",
    "adj",
    "drugiyat"
   ],
   [
    "последният",
    "the last; the latter",
    "adj",
    "posledniyat"
   ],
   [
    "такъв",
    "such, like that (masculine)",
    "adj",
    "takắv"
   ],
   [
    "същото",
    "the same (thing)",
    "adj",
    "săštoto"
   ],
   [
    "подобен",
    "similar",
    "adj",
    "podoben"
   ],
   [
    "и двамата",
    "both (people)",
    "phrase",
    "i dvamata"
   ],
   [
    "нито един",
    "not a single",
    "phrase",
    "nito edin"
   ],
   [
    "от своя страна",
    "for his / her / their part",
    "phrase",
    "ot svoya strana"
   ],
   [
    "впоследствие",
    "subsequently, later on",
    "adv",
    "vposledstvie"
   ],
   [
    "предложение",
    "proposal",
    "n",
    "predložénie"
   ],
   [
    "подход",
    "approach",
    "n",
    "podhód"
   ],
   [
    "жители",
    "residents, inhabitants",
    "n",
    "zhiteli"
   ],
   [
    "противници",
    "opponents",
    "n",
    "protivnitsi"
   ],
   [
    "строителство",
    "construction",
    "n",
    "stroitelstvo"
   ],
   [
    "спор",
    "dispute, argument",
    "n",
    "spor"
   ]
  ],
  "grammar": {
   "title": "Referring back: такъв, същото, единият … другият",
   "summary": "Не съм виждал такъв от години means I haven't seen one of these in years: такъв stands for a masculine noun.",
   "body": [
    "**Такъв, такава, такова, такива** means one of that kind and agrees with the noun it replaces, so its form tells the reader which noun is meant: **Не съм виждал такъв от години** (a masculine thing), **Не съм виждал такава от години** (a feminine one). **Подобен** (similar) works the same way: **Виждал съм подобно нещо преди.**",
    "**Същото** picks up a whole statement or action: **След като го обясни на френски, Том каза същото и на английски.** **Това на** (that of) avoids repeating a neuter noun: населението на София е по-голямо от това на Пловдив.",
    "For two items use **единият … другият** or **първият … вторият**, agreeing in gender: **Това е другият проблем.** As the subject or after съм, a masculine form takes the full article, **другият**; elsewhere the short one, **другия**. **Последният** at the end of a list can mean the latter. For both, say **и двамата** of two men or a man and a woman, and и двата or и двете of things: **И двамата родители на Том бяха учители.**",
    "In longer texts a general noun sums up what was said: идея, подход, предложение, спор. With този, тази or a relative clause it makes the link clear: **Идеята, която обсъждахме в клас вчера, наистина привлече вниманието ми.**"
   ],
   "ex": [
    [
     "Не съм виждал такъв от години.",
     "Ne sam vizhdal takav ot godini. — I haven't seen one of these in years."
    ],
    [
     "След като го обясни на френски, Том каза същото и на английски.",
     "Sled kato go obyasni na frenski, Tom kaza sashtoto i na angliyski. — After Tom explained it in French, he said the same thing in English."
    ],
    [
     "Това е другият проблем.",
     "Tova e drugiyat problem. — That's the other problem."
    ],
    [
     "И двамата родители на Том бяха учители.",
     "I dvamata roditeli na Tom byaha uchiteli. — Both of Tom's parents were teachers."
    ],
    [
     "Том трудно се справя в подобни ситуации.",
     "Tom trudno se spravya v podobni situatsii. — Tom has trouble dealing with this kind of situation."
    ],
    [
     "Идеята, която обсъждахме в клас вчера, наистина привлече вниманието ми.",
     "Ideyata, koyato obsazhdahme v klas vchera, naistina privleche vnimanieto mi. — The idea we were discussing in class yesterday really caught my attention."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: That's the other problem.",
     [
      "Това е другият проблем."
     ]
    ],
    [
     "Say in Bulgarian, as a man, about a feminine thing (a car): I haven't seen one like that in years.",
     [
      "Не съм виждал такава от години."
     ]
    ],
    [
     "Say in Bulgarian: Both of Tom's parents were teachers.",
     [
      "И двамата родители на Том бяха учители."
     ]
    ],
    [
     "Say in Bulgarian with подобни: Tom has trouble dealing with this kind of situation.",
     [
      "Том трудно се справя в подобни ситуации."
     ]
    ],
    [
     "Say in Bulgarian, starting with Такива and using постоянно: Such things happen all the time.",
     [
      "Такива неща се случват постоянно."
     ]
    ]
   ],
   "mistake": [
    "Това е другия проблем.",
    "Това е другият проблем.",
    "After е the masculine form takes the full article in writing: другият."
   ]
  },
  "dialogue": {
   "title": "Двете предложения",
   "lines": [
    [
     "A",
     "Прочетох и двете предложения.",
     "Prochetoh i dvete predlozheniya. — I've read both proposals."
    ],
    [
     "B",
     "Кое ти харесва повече?",
     "Koe ti haresva poveche? — Which one do you like more?"
    ],
    [
     "A",
     "Първото е по-евтино, но второто е по-интересно.",
     "Parvoto e po-evtino, no vtoroto e po-interesno. — The first is cheaper, but the second is more interesting."
    ],
    [
     "B",
     "Том каза същото.",
     "Tom kaza sashtoto. — Tom said the same."
    ],
    [
     "A",
     "Виждал ли си подобен план преди?",
     "Vizhdal li si podoben plan predi? — Have you seen a similar plan before?"
    ],
    [
     "B",
     "Не съм виждал такъв от години.",
     "Ne sam vizhdal takav ot godini. — I haven't seen one like that in years."
    ],
    [
     "A",
     "Но остава въпросът за парите.",
     "No ostava vaprosat za parite. — But the question of money remains."
    ],
    [
     "B",
     "Да, това е другият проблем.",
     "Da, tova e drugiyat problem. — Yes, that's the other problem."
    ]
   ],
   "qs": [
    {
     "q": "Which proposal is cheaper?",
     "a": [
      "the first",
      "the first one"
     ]
    },
    {
     "q": "What problem remains?",
     "a": [
      "money",
      "the money",
      "the question of money"
     ]
    }
   ]
  },
  "text": {
   "title": "Парк или паркинг?",
   "kind": "Article",
   "paras": [
    [
     "Съветът на един малък град обсъжда две предложения за старата фабрика до реката. Първото е за строителство на паркинг, а второто – за нов парк с дървета и площадка за деца. И двете имат своите силни страни.",
     "Savetat na edin malak grad obsazhda dve predlozheniya za starata fabrika do rekata. Parvoto e za stroitelstvo na parking, a vtoroto – za nov park s darveta i ploshtadka za detsa. I dvete imat svoite silni strani. — The council of a small town is discussing two proposals for the old factory by the river. The first is for building a car park and the second for a new park with trees and a playground. Both have their strong points."
    ],
    [
     "Собствениците на магазини подкрепят първото, защото искат повече клиенти. Жителите, от своя страна, предпочитат второто: според тях в центъра има достатъчно коли, но не и достатъчно чист въздух. Подобен спор имаше и преди десет години. Тогава беше решено да има паркинг, а впоследствие стана ясно, че това е било грешка.",
     "Sobstvenitsite na magazini podkrepyat parvoto, zashtoto iskat poveche klienti. Zhitelite, ot svoya strana, predpochitat vtoroto: spored tyah v tsentara ima dostatachno koli, no ne i dostatachno chist vazduh. Podoben spor imashe i predi deset godini. Togava beshe resheno da ima parking, a vposledstvie stana yasno, che tova e bilo greshka. — The shop owners support the first because they want more customers. The residents, for their part, prefer the second: according to them there are enough cars in the centre, but not enough clean air. There was a similar dispute ten years ago too. At that time it was decided to have a car park, and later on it became clear that this had been a mistake."
    ],
    [
     "Днес нито един от противниците не иска да промени мнението си. Затова съветът търси трети подход: парк, под който да има паркинг. Такова решение е по-скъпо, но дава и на едните, и на другите това, което искат.",
     "Dnes nito edin ot protivnitsite ne iska da promeni mnenieto si. Zatova savetat tarsi treti podhod: park, pod koyto da ima parking. Takova reshenie e po-skapo, no dava i na ednite, i na drugite tova, koeto iskat. — Today not a single one of the opponents wants to change his mind. So the council is looking for a third approach: a park with a car park underneath it. Such a solution is more expensive, but it gives both sides what they want."
    ]
   ],
   "qs": [
    {
     "q": "Who supports the car park?",
     "a": [
      "the shop owners",
      "shop owners"
     ]
    },
    {
     "q": "What was chosen ten years ago?",
     "a": [
      "the car park",
      "a car park"
     ]
    },
    {
     "q": "What is the third approach?",
     "a": [
      "a park with a car park under it",
      "a park with a car park underneath",
      "a park over a car park"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Полагам усилия, вземам участие: verbs and nouns that belong together",
  "goal": "Use the fixed verb + noun combinations that educated speakers use, with the right preposition.",
  "can": [
   "Combine the right verb and noun: полагам усилия, вземам участие, оказвам влияние",
   "Choose the preposition: участие в, внимание на",
   "Use приемам за дадено and вземам на сериозно"
  ],
  "words": [
   [
    "полага усилия",
    "he / she makes an effort",
    "phrase",
    "polaga usiliya"
   ],
   [
    "вземам участие",
    "I take part",
    "phrase",
    "vzemam uchastie"
   ],
   [
    "обръщам внимание",
    "I pay attention",
    "phrase",
    "obrashtam vnimanie"
   ],
   [
    "оказвам влияние",
    "I have an influence",
    "phrase",
    "okazvam vliyanie"
   ],
   [
    "играя роля",
    "I play a role",
    "phrase",
    "igraya rolya"
   ],
   [
    "приемам за дадено",
    "I take for granted",
    "phrase",
    "priemam za dadeno"
   ],
   [
    "на сериозно",
    "seriously (with вземам)",
    "phrase",
    "na seriozno"
   ],
   [
    "имам предвид",
    "I mean; I bear in mind",
    "phrase",
    "imam predvid"
   ],
   [
    "давам пример",
    "I set an example; I give an example",
    "phrase",
    "davam primer"
   ],
   [
    "благотворно",
    "beneficial (neuter)",
    "adj",
    "blagotvorno"
   ],
   [
    "напразни",
    "in vain, futile (plural)",
    "adj",
    "naprazni"
   ],
   [
    "възнамерявам",
    "I intend",
    "v",
    "văznamerjavam"
   ],
   [
    "привлече",
    "attracted",
    "v",
    "privleche"
   ],
   [
    "подобря",
    "improve (once, completed)",
    "v",
    "podobrya"
   ],
   [
    "провинцията",
    "the provinces, the countryside",
    "n",
    "provintsiyata"
   ]
  ],
  "grammar": {
   "title": "Fixed combinations: полагам усилия, вземам участие",
   "summary": "Том полага много усилия да подобри френския си means Tom is working hard to improve his French.",
   "body": [
    "The verb in these combinations has to be learned with its noun. For making an effort the careful standard choice is **полагам усилия**, where полагам means lay or put. English pays attention; Bulgarian turns it: **обръщам внимание**. English takes part, and here Bulgarian agrees: **вземам участие**.",
    "Each noun brings its own preposition or pronoun. Участие takes **в**: **Възнамеряваш ли да вземеш участие в събранието?** Внимание takes **на** or a short dative pronoun: **Благодаря, че обърнахте внимание на това. Свикнал съм родителите ми да не ми обръщат внимание.** With влияние the person affected can also be a short dative: **Въздухът в провинцията ще ти окаже благотворно влияние.**",
    "The verb still belongs to a pair. Ongoing effort: **Том полага много усилия да подобри френския си.** One completed effort: **Положих усилия да си подобря успеха.** Likewise обръщам / обърна, оказвам / окажа, вземам / взема.",
    "Other combinations are frozen. **Приемам за дадено** (take for granted) keeps дадено unchanged before a че clause, and **вземам на сериозно** (take seriously) keeps its на: **Бях приел за дадено, че Том може да говори френски. Май не ме вземаш на сериозно.**"
   ],
   "ex": [
    [
     "Том полага много усилия да подобри френския си.",
     "Tom polaga mnogo usiliya da podobri frenskiya si. — Tom is working hard to improve his French."
    ],
    [
     "Положих усилия да си подобря успеха.",
     "Polozhih usiliya da si podobrya uspeha. — I made efforts to improve my grades."
    ],
    [
     "Възнамеряваш ли да вземеш участие в събранието?",
     "Vaznameryavash li da vzemesh uchastie v sabranieto? — Are you planning to take part in the meeting?"
    ],
    [
     "Свикнал съм родителите ми да не ми обръщат внимание.",
     "Sviknal sam roditelite mi da ne mi obrashtat vnimanie. — I'm used to being ignored by my parents."
    ],
    [
     "Въздухът в провинцията ще ти окаже благотворно влияние.",
     "Vazduhat v provintsiyata shte ti okazhe blagotvorno vliyanie. — The country air will do you good."
    ],
    [
     "Бях приел за дадено, че Том може да говори френски.",
     "Byah priel za dadeno, che Tom mozhe da govori frenski. — I took it for granted that Tom could speak French."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian with полагам усилия: Tom is making a lot of effort to improve his French.",
     [
      "Том полага много усилия да подобри френския си."
     ]
    ],
    [
     "Ask a friend in Bulgarian with възнамерявам: Are you planning to take part in the meeting?",
     [
      "Възнамеряваш ли да вземеш участие в събранието?"
     ]
    ],
    [
     "Say to a friend in Bulgarian, starting with Май: It seems you aren't taking me seriously.",
     [
      "Май не ме вземаш на сериозно."
     ]
    ],
    [
     "Say in Bulgarian, as a man, with бях приел: I took it for granted that Tom could speak French.",
     [
      "Бях приел за дадено, че Том може да говори френски."
     ]
    ],
    [
     "Tell a friend in Bulgarian: Your efforts are futile.",
     [
      "Усилията ти са напразни."
     ]
    ]
   ],
   "mistake": [
    "Ще взема участие на събранието.",
    "Ще взема участие в събранието.",
    "Участие takes the preposition в for the thing you take part in."
   ]
  },
  "dialogue": {
   "title": "Преди събранието",
   "lines": [
    [
     "A",
     "Възнамеряваш ли да вземеш участие в събранието?",
     "Vaznameryavash li da vzemesh uchastie v sabranieto? — Are you planning to take part in the meeting?"
    ],
    [
     "B",
     "Не знам. Родителите на учениците не ми обръщат внимание.",
     "Ne znam. Roditelite na uchenitsite ne mi obrashtat vnimanie. — I don't know. The pupils' parents don't pay attention to me."
    ],
    [
     "A",
     "Не е вярно! Твоята идея играе важна роля в новия план.",
     "Ne e vyarno! Tvoyata ideya igrae vazhna rolya v noviya plan. — That's not true! Your idea plays an important role in the new plan."
    ],
    [
     "B",
     "Май не ме вземаш на сериозно.",
     "May ne me vzemash na seriozno. — It seems you aren't taking me seriously."
    ],
    [
     "A",
     "Напротив! Имам предвид идеята ти за спортен клуб.",
     "Naprotiv! Imam predvid ideyata ti za sporten klub. — On the contrary! I mean your idea for a sports club."
    ],
    [
     "B",
     "Бях приел за дадено, че никой не я харесва.",
     "Byah priel za dadeno, che nikoy ne ya haresva. — I had taken it for granted that nobody liked it."
    ],
    [
     "A",
     "Тя привлече вниманието на всички. Ела и дай пример на другите!",
     "Tya privleche vnimanieto na vsichki. Ela i day primer na drugite! — It attracted everyone's attention. Come and set an example for the others!"
    ]
   ],
   "qs": [
    {
     "q": "What was B's idea?",
     "a": [
      "a sports club",
      "sports club"
     ]
    },
    {
     "q": "What had B taken for granted?",
     "a": [
      "that nobody liked the idea",
      "nobody liked his idea",
      "that nobody liked it",
      "nobody liked it"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Авторът твърди, че …: summarising what others write",
  "goal": "Sum up an article in your own words and show how far you accept what it says.",
  "can": [
   "Choose the reporting verb: твърди, посочва, признава, предупреждава",
   "Attribute an idea with според",
   "Close with с други думи, като цяло and an извод"
  ],
  "words": [
   [
    "автор",
    "author",
    "n",
    "ávtor"
   ],
   [
    "статия",
    "article (text)",
    "n",
    "statiya"
   ],
   [
    "изследване",
    "research, study",
    "n",
    "izslédvane"
   ],
   [
    "твърди",
    "claims",
    "v",
    "tvardi"
   ],
   [
    "посочва",
    "points out",
    "v",
    "posochva"
   ],
   [
    "признава",
    "admits, concedes",
    "v",
    "priznava"
   ],
   [
    "предупреждава",
    "warns",
    "v",
    "preduprezhdava"
   ],
   [
    "описва",
    "describes",
    "v",
    "opisva"
   ],
   [
    "разглежда",
    "examines, deals with",
    "v",
    "razglezhda"
   ],
   [
    "аргументи",
    "arguments",
    "n",
    "argumenti"
   ],
   [
    "извод",
    "conclusion",
    "n",
    "izvod"
   ],
   [
    "недостиг",
    "shortage, lack",
    "n",
    "nedostig"
   ],
   [
    "влияе",
    "influences, affects (with на)",
    "v",
    "vliyae"
   ],
   [
    "с други думи",
    "in other words",
    "phrase",
    "s drugi dumi"
   ],
   [
    "като цяло",
    "on the whole, in general",
    "phrase",
    "kato cjalo"
   ],
   [
    "вместо",
    "instead of",
    "prep",
    "vmesto"
   ]
  ],
  "grammar": {
   "title": "Reporting verbs in a summary: твърди, посочва, признава",
   "summary": "Том твърди, че може да говори на френски means Tom claims that he can speak French: the writer does not vouch for it.",
   "body": [
    "The reporting verb shows your distance. **Твърди** (claims) leaves the truth open: **Том твърди, че може да говори на френски.** **Показва** (shows) and **посочва** (points out) accept it: **Въпросите ѝ показват, че тя разбира темата много добре.** **Признава** (admits) presents a point the speaker would rather not make, and **предупреждава** (warns) a danger.",
    "A summary usually keeps these verbs in the present, while the content after **че** has its own tense. When you report a past admission, the corpus has two forms for the same English sentence: **Том призна, че беше уплашен** and **Том призна, че е бил уплашен.**",
    "**Според** needs no че and no verb of saying: **Според полицията пожарът беше подпален умишлено.** Do not combine the two patterns: choose either според автора or авторът твърди, че.",
    "Finish by generalising: **Като цяло мъжете са по-високи от жените.** **С други думи** introduces the same idea more simply, and **извод** names the conclusion."
   ],
   "ex": [
    [
     "Том твърди, че може да говори на френски.",
     "Tom tvardi, che mozhe da govori na frenski. — Tom claims that he can speak French."
    ],
    [
     "Въпросите ѝ показват, че тя разбира темата много добре.",
     "Vaprosite i pokazvat, che tya razbira temata mnogo dobre. — Her questions indicate that she understands the subject very well."
    ],
    [
     "Том призна, че е бил уплашен.",
     "Tom prizna, che e bil uplashen. — Tom admitted that he was scared."
    ],
    [
     "Според полицията пожарът беше подпален умишлено.",
     "Spored politsiyata pozharat beshe podpalen umishleno. — According to the police, the fire was started deliberately."
    ],
    [
     "Като цяло мъжете са по-високи от жените.",
     "Kato tsyalo mazhete sa po-visoki ot zhenite. — Generally speaking, men are taller than women."
    ]
   ],
   "drills": [
    [
     "Say in Bulgarian: Tom claims that he can speak French.",
     [
      "Том твърди, че може да говори на френски.",
      "Том твърди, че може да говори френски."
     ]
    ],
    [
     "Say in Bulgarian, starting with Според: According to the police, the fire was started deliberately.",
     [
      "Според полицията пожарът беше подпален умишлено."
     ]
    ],
    [
     "Say in Bulgarian: Tom admitted that he was scared.",
     [
      "Том призна, че е бил уплашен.",
      "Том призна, че беше уплашен."
     ]
    ],
    [
     "Say in Bulgarian, starting with Като цяло: Generally speaking, men are taller than women.",
     [
      "Като цяло мъжете са по-високи от жените."
     ]
    ],
    [
     "Say in Bulgarian, with показват: Her questions indicate that she understands the subject very well.",
     [
      "Въпросите ѝ показват, че тя разбира темата много добре."
     ]
    ]
   ],
   "mistake": [
    "Според автора твърди, че училището започва рано.",
    "Авторът твърди, че училището започва рано.",
    "Според автора already attributes the idea; твърди needs its own subject, авторът, with the full article."
   ]
  },
  "dialogue": {
   "title": "За какво е статията?",
   "lines": [
    [
     "A",
     "Прочете ли статията за съня?",
     "Prochete li statiyata za sanya? — Did you read the article about sleep?"
    ],
    [
     "B",
     "Да. Авторът твърди, че училището започва твърде рано.",
     "Da. Avtorat tvardi, che uchilishteto zapochva tvarde rano. — Yes. The author claims that school starts too early."
    ],
    [
     "A",
     "Има ли доказателства?",
     "Ima li dokazatelstva? — Is there any evidence?"
    ],
    [
     "B",
     "Описва едно изследване с двеста ученици.",
     "Opisva edno izsledvane s dvesta uchenitsi. — He describes a study with two hundred pupils."
    ],
    [
     "A",
     "А аргументи против?",
     "A argumenti protiv? — And arguments against?"
    ],
    [
     "B",
     "Той признава, че за много родители това ще бъде трудно.",
     "Toy priznava, che za mnogo roditeli tova shte bade trudno. — He admits that it will be difficult for many parents."
    ],
    [
     "A",
     "И какъв е неговият извод?",
     "I kakav e negoviyat izvod? — And what is his conclusion?"
    ],
    [
     "B",
     "Повече сън вместо повече кафе!",
     "Poveche san vmesto poveche kafe! — More sleep instead of more coffee!"
    ]
   ],
   "qs": [
    {
     "q": "How many pupils were in the study?",
     "a": [
      "two hundred",
      "200"
     ]
    },
    {
     "q": "For whom would the change be difficult?",
     "a": [
      "parents",
      "many parents",
      "for many parents"
     ]
    }
   ]
  },
  "text": {
   "title": "Един час повече сън",
   "kind": "Article",
   "paras": [
    [
     "Статията разглежда един прост въпрос: трябва ли училището да започва по-късно? Авторът описва изследване, в което са участвали двеста ученици. Цяла година те са ходили на училище в девет вместо в осем часа.",
     "Statiyata razglezhda edin prost vapros: tryabva li uchilishteto da zapochva po-kasno? Avtorat opisva izsledvane, v koeto sa uchastvali dvesta uchenitsi. Tsyala godina te sa hodili na uchilishte v devet vmesto v osem chasa. — The article examines a simple question: should school start later? The author describes a study in which two hundred pupils took part. For a whole year they went to school at nine instead of eight o'clock."
    ],
    [
     "Според автора резултатите са ясни: учениците са имали повече време за сън и по-добър успех. Той посочва също, че недостигът на сън влияе на паметта, и предупреждава, че кафето не решава проблема.",
     "Spored avtora rezultatite sa yasni: uchenitsite sa imali poveche vreme za san i po-dobar uspeh. Toy posochva sashto, che nedostigat na san vliyae na pametta, i preduprezhdava, che kafeto ne reshava problema. — According to the author, the results are clear: the pupils had more time for sleep and better grades. He also points out that lack of sleep affects memory, and warns that coffee does not solve the problem."
    ],
    [
     "Авторът признава, че има и аргументи против, защото много родители започват работа рано. Неговият извод обаче остава същият. С други думи, още един час сън може да бъде по-добро решение от още един час учене.",
     "Avtorat priznava, che ima i argumenti protiv, zashtoto mnogo roditeli zapochvat rabota rano. Negoviyat izvod obache ostava sashtiyat. S drugi dumi, oshte edin chas san mozhe da bade po-dobro reshenie ot oshte edin chas uchene. — The author admits that there are also arguments against, because many parents start work early. His conclusion, however, remains the same. In other words, one more hour of sleep may be a better solution than one more hour of studying."
    ]
   ],
   "qs": [
    {
     "q": "When did the pupils go to school during the study?",
     "a": [
      "at nine",
      "nine",
      "nine o'clock",
      "at nine o'clock"
     ]
    },
    {
     "q": "What does lack of sleep affect?",
     "a": [
      "memory",
      "the memory"
     ]
    },
    {
     "q": "What is the argument against?",
     "a": [
      "many parents start work early",
      "parents start work early"
     ]
    }
   ]
  }
 }
]);
