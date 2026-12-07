import { advBlock } from './_adv.js';

// Turkish B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TR_5 = advBlock('tr', 42, [
 {
  "level": "A1",
  "title": "Ailem: family and age",
  "goal": "Name the people in your family, say how many brothers and sisters you have and give ages with yaşında.",
  "can": [
   "Say annem, babam, kızım, oğlum for my mother, father, daughter, son",
   "Say Bir kız kardeşim var and İki erkek ve bir kız kardeşim var",
   "Give and ask ages: Kızım üç yaşında, Kaç yaşındasın?"
  ],
  "words": [
   [
    "annem",
    "my mother",
    "n"
   ],
   [
    "babam",
    "my father",
    "n"
   ],
   [
    "ailem",
    "my family",
    "n"
   ],
   [
    "kız kardeş",
    "sister",
    "n"
   ],
   [
    "erkek kardeş",
    "brother",
    "n"
   ],
   [
    "kızım",
    "my daughter",
    "n"
   ],
   [
    "oğlum",
    "my son",
    "n"
   ],
   [
    "yaşında",
    "aged, years old",
    "adj"
   ],
   [
    "kaç yaşında",
    "how old",
    "phrase"
   ],
   [
    "evli",
    "married",
    "adj"
   ],
   [
    "annen baban",
    "your parents",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Family words with “my” and saying age with yaşında",
   "summary": "Age is a number followed by yaşında: Kızım üç yaşında. (My daughter is three years old.)",
   "body": [
    "Family words are very often heard with the ending that means “my”: **annem** (my mother), **babam** (my father), **kızım** (my daughter), **ailem** (my family). Learn them as whole words for now: Annem beni seviyor. (My mother loves me.) Learn **oğlum** (my son) as a whole word too. The full system of possessive endings comes at A2.",
    "Turkish has one word for a sibling, kardeş, and makes it specific with kız (girl) or erkek (male): **kız kardeş** is a sister and **erkek kardeş** is a brother. With “my” the ending goes on kardeş: Erkek kardeşim benden sekiz yaş büyük. (My brother is eight years older than me.)",
    "To say how many brothers or sisters you have, use the family word with “my” and **var** (there is), which you already know: Bir kız kardeşim var. (I have one sister.) İki erkek ve bir kız kardeşim var. (I have two brothers and a sister.) For “none” use **yok**: Onun hiç erkek kardeşi yok. (She has no brothers.)",
    "For age, put the number before **yaşında**: Kızım üç yaşında. (My daughter is three years old.) Oğlum on yaşında. (My son is ten.) To ask, use **kaç** (how many) with yaşında and the personal ending: Kaç yaşındasın, Tom? (How old are you, Tom?)"
   ],
   "ex": [
    [
     "Kızım üç yaşında.",
     "My daughter is three years old."
    ],
    [
     "Bir kız kardeşim var.",
     "I have one sister."
    ],
    [
     "İki erkek ve bir kız kardeşim var.",
     "I have two brothers and a sister."
    ],
    [
     "Annem beni seviyor.",
     "My mother loves me."
    ],
    [
     "Oğlum on yaşında.",
     "My son is ten years old."
    ],
    [
     "Onun hiç erkek kardeşi yok.",
     "She has no brothers."
    ]
   ],
   "drills": [
    [
     "Say in Turkish: My daughter is three years old.",
     [
      "Kızım üç yaşında."
     ]
    ],
    [
     "Say in Turkish: I have one sister.",
     [
      "Bir kız kardeşim var."
     ]
    ],
    [
     "Ask Tom in Turkish how old he is.",
     [
      "Kaç yaşındasın, Tom?"
     ]
    ],
    [
     "Say in Turkish: My son is ten years old.",
     [
      "Oğlum on yaşında."
     ]
    ],
    [
     "Say in Turkish: My family is in Boston.",
     [
      "Ailem Boston'da."
     ]
    ],
    [
     "Say in Turkish: My mother loves me.",
     [
      "Annem beni seviyor."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aile fotoğrafı",
   "lines": [
    [
     "A",
     "Güzel bir ailen var.",
     "You have a beautiful family."
    ],
    [
     "B",
     "Bu erkek kardeşim.",
     "This is my brother."
    ],
    [
     "A",
     "Kız kardeşin var mı?",
     "Do you have a sister?"
    ],
    [
     "B",
     "İki erkek ve bir kız kardeşim var.",
     "I have two brothers and a sister."
    ],
    [
     "A",
     "Annen baban nerede?",
     "Where are your parents?"
    ],
    [
     "B",
     "Ailem Boston'da.",
     "My family is in Boston."
    ],
    [
     "A",
     "Evli misin?",
     "Are you married?"
    ],
    [
     "B",
     "Hayır, evli değilim.",
     "No, I am not married."
    ]
   ],
   "qs": [
    {
     "q": "How many brothers does B have?",
     "a": [
      "Two",
      "2",
      "two brothers"
     ]
    },
    {
     "q": "Where is B's family?",
     "a": [
      "In Boston",
      "Boston"
     ]
    }
   ]
  },
  "text": {
   "title": "Ailem",
   "kind": "Story",
   "paras": [
    [
     "Ailem Boston'da. Babam bir bankada çalışıyor. Annem bana çok yardım eder.",
     "My family is in Boston. My father works at a bank. My mother helps me a lot."
    ],
    [
     "Bir kız kardeşim var. Kız kardeşim çok güzel bir kız. Erkek kardeşim benden sekiz yaş büyük.",
     "I have one sister. My sister is a very beautiful girl. My brother is eight years older than me."
    ],
    [
     "On yaşında bir oğlum var. Kızım üç yaşında.",
     "I have a ten-year-old son. My daughter is three years old."
    ]
   ],
   "qs": [
    {
     "q": "Where does the father work?",
     "a": [
      "At a bank",
      "in a bank",
      "a bank"
     ]
    },
    {
     "q": "How old is the daughter?",
     "a": [
      "Three",
      "3",
      "three years old"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce your family to a new classmate: who is in your family, how many brothers and sisters you have, how old they are and where your family lives.",
   "sub": "Uses ailem, annem or babam; says how many siblings with var; gives at least two ages with yaşında.",
   "use": [
    "ailem",
    "yaşında",
    "evli"
   ],
   "model": [
    "Ailem Boston'da. Babam bir bankada çalışıyor. İki erkek ve bir kız kardeşim var. Erkek kardeşim benden sekiz yaş büyük. Kızım üç yaşında. Ben evli değilim.",
    "Each sentence does one job: where the family is, a job, the siblings with var, ages with yaşında."
   ]
  }
 },
 {
  "level": "A1",
  "title": "Kim, nerede, ne zaman? Question words",
  "goal": "Ask who, where, where to, where from, when, why, which and how many in simple Turkish questions.",
  "can": [
   "Ask with kim, ne zaman, neden: Kapıyı kim açık bıraktı?",
   "Choose nerede, nereye or nereden like -de, -e and -den",
   "Ask Hangi kitabı okudun? and Kaç tane çocuğun var?"
  ],
  "words": [
   [
    "kim",
    "who",
    "particle"
   ],
   [
    "nerede",
    "where (at)",
    "adv"
   ],
   [
    "nereye",
    "where to",
    "adv"
   ],
   [
    "nereden",
    "where from",
    "adv"
   ],
   [
    "ne zaman",
    "when",
    "adv"
   ],
   [
    "neden",
    "why",
    "adv"
   ],
   [
    "niçin",
    "why",
    "adv"
   ],
   [
    "hangi",
    "which",
    "adj"
   ],
   [
    "kaç",
    "how many",
    "adj"
   ],
   [
    "kimle",
    "with whom",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Question words and where they stand",
   "summary": "The question word goes where the answer would go: Tom nerede çalıştı? (Where did Tom work?)",
   "body": [
    "The main question words are **kim** (who), **ne zaman** (when), **neden** or **niçin** (why), **hangi** (which) and **kaç** (how many). They do not have to come first: the question word sits where the answer would sit. In Kapıyı **kim** açık bıraktı? (Who left the door open?) kim stands just before the verb phrase, where a name would stand.",
    "“Where” takes the same endings as places: **nerede** (at where, like -de), **nereye** (to where, like -e) and **nereden** (from where, like -den). Compare Tom nerede çalıştı? (Where did Tom work?), Kız kardeşim nereye gitti? (Where did my sister go?) and Bu gemi nereden geldi? (Where did that ship come from?).",
    "A question with a question word needs no question particle mi. Compare the yes/no question Tom bir şey biliyor mu? (Does Tom know anything?) with Tom ne zaman eve geliyor? (When is Tom coming home?), which has no mu.",
    "**hangi** and **kaç** come straight before a noun: Hangi kitabı okudun? (Which book did you read?) With kaç you may add **tane**, a counting word: Kaç tane çocuğun var? (How many children do you have?) but also Kaç film yaptınız? (How many movies have you made?) without it. Numeral classifiers like tane are optional in Turkish."
   ],
   "ex": [
    [
     "Kapıyı kim açık bıraktı?",
     "Who left the door open?"
    ],
    [
     "Tom nerede çalıştı?",
     "Where did Tom work?"
    ],
    [
     "Kız kardeşim nereye gitti?",
     "Where did my sister go?"
    ],
    [
     "Bu gemi nereden geldi?",
     "Where did that ship come from?"
    ],
    [
     "Tom ne zaman eve geliyor?",
     "When is Tom coming home?"
    ],
    [
     "Hangi kitabı okudun?",
     "Which book did you read?"
    ]
   ],
   "drills": [
    [
     "Ask in Turkish: Where did Tom work?",
     [
      "Tom nerede çalıştı?"
     ]
    ],
    [
     "Ask in Turkish: Who invited them?",
     [
      "Onları kim davet etti?"
     ]
    ],
    [
     "Ask in Turkish: Where did you get that? (from where)",
     [
      "Bunu nereden aldın?"
     ]
    ],
    [
     "Ask in Turkish: Which book did you read?",
     [
      "Hangi kitabı okudun?"
     ]
    ],
    [
     "Ask in Turkish: When is Tom coming home?",
     [
      "Tom ne zaman eve geliyor?"
     ]
    ],
    [
     "Ask in Turkish: How many apples did you buy?",
     [
      "Kaç tane elma satın aldın?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nereye gidiyorsun?",
   "lines": [
    [
     "A",
     "Selam Tom, nereye gidiyorsun?",
     "Hi, Tom, where are you going?"
    ],
    [
     "B",
     "Boston'a gidiyorum.",
     "I'm going to Boston."
    ],
    [
     "A",
     "Kimle gidiyorsun?",
     "Who are you going with?"
    ],
    [
     "B",
     "Erkek kardeşimle.",
     "With my brother."
    ],
    [
     "A",
     "Hangi trenle gidiyorsun?",
     "Which train are you going on?"
    ],
    [
     "B",
     "Saat altıda giden trenle.",
     "With the train that leaves at six."
    ],
    [
     "A",
     "Ne zaman geleceksin?",
     "When will you come?"
    ],
    [
     "B",
     "Gelecek hafta Boston'a geri gideriz.",
     "We go back to Boston next week."
    ]
   ],
   "qs": [
    {
     "q": "Where is Tom going?",
     "a": [
      "To Boston",
      "Boston"
     ]
    },
    {
     "q": "Who is Tom going with?",
     "a": [
      "His brother",
      "with his brother"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "Davet: inviting, accepting and declining",
  "goal": "Invite a friend or a colleague, accept with thanks, or decline politely with a reason.",
  "can": [
   "Invite with -mek ister misin? / ister misiniz?",
   "Use davet etmek with the person and the event: Tom'u partiye davet ettin mi?",
   "Accept with Tabii ki or decline with Üzgünüm, akşam için başka planım var"
  ],
  "words": [
   [
    "davet",
    "invitation",
    "n"
   ],
   [
    "davet etmek",
    "to invite",
    "v"
   ],
   [
    "kabul etmek",
    "to accept",
    "v"
   ],
   [
    "parti",
    "party",
    "n"
   ],
   [
    "akşam yemeği",
    "dinner",
    "n"
   ],
   [
    "öğle yemeği",
    "lunch",
    "n"
   ],
   [
    "tabii ki",
    "of course",
    "phrase"
   ],
   [
    "plan",
    "plan",
    "n"
   ],
   [
    "gelemiyorum",
    "I can't come",
    "v"
   ],
   [
    "cevap",
    "answer, reply",
    "n"
   ],
   [
    "Harika bir fikir!",
    "What a great idea!",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Invitations: ister misin?, davet etmek and polite refusals",
   "summary": "Put the activity in -mek and ask ister misin?: Bizimle yemek yemek ister misin? (Do you want to eat with us?)",
   "body": [
    "To invite someone, put the activity in the -mek / -mak form and add **ister misin?** to a friend or **ister misiniz?** to someone you address politely: Bizimle yemek yemek ister misin? (Do you want to eat with us?) Birlikte öğle yemeği yemek ister misiniz? (Would you like to eat lunch together?)",
    "**davet etmek** means to invite. The person invited takes the object ending and the event takes the ending -e (to): Tom'u **partiye** davet ettin mi? (Did you invite Tom to the party?) Onları **akşam yemeğine** davet ettin mi? (Did you invite them to dinner?)",
    "To accept, say **Tabii ki** (of course): Tabii ki, partide olacağım. (Of course, I will be at the party.) To report an acceptance use **kabul etmek**: Onu partiye davet ettim ve o kabul etti. (I invited him to the party and he accepted.)",
    "To decline, start with **Üzgünüm** and give a reason, or say **gelemiyorum** (I can't come): Üzgünüm, akşam için başka planım var. (I'm sorry, but I already have plans for the evening.) Ben bugün gelemiyorum. (I can't come in today.) Thank the host with Beni partiye davet ettiğiniz için teşekkür ederim."
   ],
   "ex": [
    [
     "Bizimle yemek yemek ister misin?",
     "Do you want to eat with us?"
    ],
    [
     "Birlikte öğle yemeği yemek ister misiniz?",
     "Would you like to eat lunch together?"
    ],
    [
     "Onları akşam yemeğine davet ettin mi?",
     "Did you invite them to dinner?"
    ],
    [
     "Onu partiye davet ettim ve o kabul etti.",
     "I invited him to the party and he accepted."
    ],
    [
     "Üzgünüm, akşam için başka planım var.",
     "I'm sorry, but I already have plans for the evening."
    ],
    [
     "Beni partiye davet ettiğiniz için teşekkür ederim.",
     "Thank you for inviting me to the party."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Turkish: Do you want to eat with us?",
     [
      "Bizimle yemek yemek ister misin?"
     ]
    ],
    [
     "Ask colleagues politely in Turkish: Would you like to eat lunch together?",
     [
      "Birlikte öğle yemeği yemek ister misiniz?"
     ]
    ],
    [
     "Say in Turkish: I invited him to the party and he accepted.",
     [
      "Onu partiye davet ettim ve o kabul etti."
     ]
    ],
    [
     "Decline in Turkish: I'm sorry, but I already have plans for the evening.",
     [
      "Üzgünüm, akşam için başka planım var."
     ]
    ],
    [
     "Thank your host formally: Thank you for inviting me to the party.",
     [
      "Beni partiye davet ettiğiniz için teşekkür ederim."
     ]
    ],
    [
     "Accept in Turkish: Of course, I will be at the party.",
     [
      "Tabii ki, partide olacağım."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bu gece parti var",
   "lines": [
    [
     "A",
     "Bu gece partiye gidecek misin?",
     "Will you go to the party tonight?"
    ],
    [
     "B",
     "Partiye hangi insanlar geliyor?",
     "What people are coming to the party?"
    ],
    [
     "A",
     "Tom, Mary ve John hepsi davet edildi.",
     "Tom, Mary and John have all been invited."
    ],
    [
     "B",
     "Tabii ki, partide olacağım.",
     "Of course, I will be at the party."
    ],
    [
     "A",
     "Bizimle yemek yemek ister misin?",
     "Do you want to eat with us?"
    ],
    [
     "B",
     "Üzgünüm, yemek için başka planım var.",
     "I'm sorry, I have other plans for dinner."
    ],
    [
     "A",
     "Sorun yok.",
     "No problem."
    ],
    [
     "B",
     "Beni davet ettiğin için teşekkür ederim.",
     "Thank you for inviting me."
    ]
   ],
   "qs": [
    {
     "q": "Who has been invited to the party?",
     "a": [
      "Tom, Mary and John",
      "Tom Mary and John"
     ]
    },
    {
     "q": "Does B accept the dinner invitation?",
     "a": [
      "No",
      "No, B has other plans"
     ]
    }
   ]
  },
  "text": {
   "title": "Bir davet",
   "kind": "Letter",
   "paras": [
    [
     "Merhaba Tom! Cumartesi akşamı evde bir parti var. Seni partiye davet ediyorum.",
     "Hello Tom! There is a party at home on Saturday evening. I'm inviting you to the party."
    ],
    [
     "Mary ve John da gelecek. Birlikte akşam yemeği yemek ister misin?",
     "Mary and John will come too. Would you like to have dinner together?"
    ],
    [
     "Bu partiye gelebileceğini umuyorum. Cevabını bekliyorum.",
     "I hope you will be able to come to this party. I'm waiting for your reply."
    ]
   ],
   "qs": [
    {
     "q": "When is the party?",
     "a": [
      "On Saturday evening",
      "Saturday evening",
      "Saturday"
     ]
    },
    {
     "q": "Who else is coming?",
     "a": [
      "Mary and John"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has invited you to dinner on Saturday. Write a reply: thank them for the invitation, say that you can't come and why, and invite them to something else.",
   "sub": "Thanks with davet ettiğin için teşekkür ederim, declines with Üzgünüm or gelemiyorum plus a reason, and makes a new invitation with ister misin?",
   "use": [
    "davet",
    "gelemiyorum",
    "öğle yemeği"
   ],
   "model": [
    "Merhaba Tom! Beni akşam yemeğine davet ettiğin için teşekkür ederim. Üzgünüm, cumartesi gelemiyorum. Akşam için başka planım var. Pazar günü birlikte öğle yemeği yemek ister misin?",
    "It thanks, declines with a reason and turns the refusal into a new invitation."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nadiren, eskiden, artık: habits and change",
  "goal": "Say how often you do things, what you used to do and what you no longer do.",
  "can": [
   "Place nadiren, bazen, sık sık before the verb: Tom nadiren televizyon izler",
   "Give exact frequency with haftada … kez and günde",
   "Contrast eskiden … -ardı with artık …-mıyor: Bunu yapardım ama artık yapmıyorum"
  ],
  "words": [
   [
    "nadiren",
    "rarely, seldom",
    "adv"
   ],
   [
    "bazen",
    "sometimes",
    "adv"
   ],
   [
    "sık sık",
    "often",
    "adv"
   ],
   [
    "ara sıra",
    "now and then",
    "adv"
   ],
   [
    "haftada",
    "a week, per week",
    "adv"
   ],
   [
    "günde",
    "a day, per day",
    "adv"
   ],
   [
    "neredeyse hiç",
    "almost never",
    "adv"
   ],
   [
    "eskiden",
    "in the past, used to",
    "adv"
   ],
   [
    "artık",
    "no longer, anymore (with a negative)",
    "adv"
   ],
   [
    "erken",
    "early",
    "adv"
   ],
   [
    "kalkmak",
    "to get up",
    "v"
   ],
   [
    "televizyon",
    "television",
    "n"
   ],
   [
    "ziyaret etmek",
    "to visit",
    "v"
   ],
   [
    "inatçı",
    "stubborn",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Frequency adverbs, the past habitual -ardı and artık",
   "summary": "Eskiden with -ardı says what used to happen: Tom eskiden Mary ile çalışırdı. (Tom used to work with Mary.)",
   "body": [
    "Frequency words usually come before the verb phrase, and the verb is often in the aorist, the form for habits: Tom **nadiren** televizyon izler. (Tom seldom watches TV.) Tom **bazen** Boston'a gider. (Tom sometimes goes to Boston.) Ben **sık sık** egzersiz yaparım. (I often exercise.) **Neredeyse hiç** with a negative verb means almost never: Neredeyse hiç domuz eti yemem.",
    "For an exact number, use **haftada** (a week) or **günde** (a day) with a number and **kez** (times): Tom haftada en az bir kez bana yazar. (Tom writes to me at least once a week.) Babası haftada iki kez orada yer. (His father eats there twice a week.) Haftada dört gün çalışıyorum. (I work four days a week.)",
    "For what used to happen, add the past ending -dı to the aorist, giving **-ardı / -ırdı**, often with **eskiden** (in the past): Tom eskiden Mary ile çalışırdı. (Tom used to work with Mary.) Eskiden televizyon izlemekten hoşlanırdım. (I used to enjoy watching TV.)",
    "**artık** with a negative verb says something has stopped: Ben artık onu yapmıyorum. (I'm not doing it anymore.) Both forms together tell a whole story of change: Bunu yapardım ama artık yapmıyorum. (I used to do that, but I don't do it anymore.)"
   ],
   "ex": [
    [
     "Tom nadiren televizyon izler.",
     "Tom seldom watches TV."
    ],
    [
     "Tom haftada en az bir kez bana yazar.",
     "Tom writes to me at least once a week."
    ],
    [
     "Tom eskiden Mary ile çalışırdı.",
     "Tom used to work with Mary."
    ],
    [
     "Eskiden televizyon izlemekten hoşlanırdım.",
     "I used to enjoy watching TV."
    ],
    [
     "Bunu yapardım ama artık yapmıyorum.",
     "I used to do that, but I don't do it anymore."
    ],
    [
     "Tom artık anne ve babasını ziyaret etmiyor.",
     "Tom doesn't visit his parents anymore."
    ]
   ],
   "drills": [
    [
     "Say in Turkish: Tom usually gets up early.",
     [
      "Tom genellikle erken kalkar."
     ]
    ],
    [
     "Say in Turkish: I seldom eat Mexican food.",
     [
      "Nadiren Meksika yemeği yerim."
     ]
    ],
    [
     "Say in Turkish: I work four days a week.",
     [
      "Haftada dört gün çalışıyorum."
     ]
    ],
    [
     "Say in Turkish: Tom used to work with Mary.",
     [
      "Tom eskiden Mary ile çalışırdı."
     ]
    ],
    [
     "Say in Turkish: I used to do that, but I don't do it anymore.",
     [
      "Bunu yapardım ama artık yapmıyorum."
     ]
    ],
    [
     "Say in Turkish: Tom doesn't like you anymore.",
     [
      "Tom artık seni sevmiyor."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom değişti mi?",
   "lines": [
    [
     "A",
     "Tom'u sık sık görüyor musun?",
     "Do you see Tom often?"
    ],
    [
     "B",
     "Hayır, nadiren.",
     "No, rarely."
    ],
    [
     "A",
     "Tom eskiden olduğu kadar inatçı değil.",
     "Tom isn't as stubborn as he used to be."
    ],
    [
     "B",
     "Tom bizimle artık neredeyse hiç konuşmuyor.",
     "Tom barely speaks to us anymore."
    ],
    [
     "A",
     "O hâlâ ara sıra beni görmeye gelir.",
     "He still comes to see me now and then."
    ],
    [
     "B",
     "Burada eskiden daha çok insan vardı.",
     "There used to be more people here."
    ],
    [
     "A",
     "Tom her gün aynı yemeği yer.",
     "Tom eats the same food day in and day out."
    ],
    [
     "B",
     "Bazı şeyler değişmedi.",
     "Some things haven't changed."
    ]
   ],
   "qs": [
    {
     "q": "How often does B see Tom?",
     "a": [
      "Rarely",
      "seldom"
     ]
    },
    {
     "q": "What does Tom still do now and then?",
     "a": [
      "He comes to see A",
      "visits A",
      "comes to see the first speaker"
     ]
    }
   ]
  },
  "text": {
   "title": "Benim haftam",
   "kind": "Story",
   "paras": [
    [
     "Haftada dört gün çalışıyorum. Kahvaltı için genellikle sadece meyve yerim.",
     "I work four days a week. For breakfast, I usually only eat fruit."
    ],
    [
     "Eskiden televizyon izlemekten hoşlanırdım. Artık nadiren televizyon izlerim.",
     "I used to enjoy watching TV. Now I seldom watch TV."
    ],
    [
     "Neredeyse her gün banyo yaparım. Annem ara sıra beni görmeye gelir.",
     "I take a bath almost every day. My mother comes to see me now and then."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer usually eat for breakfast?",
     "a": [
      "Only fruit",
      "fruit"
     ]
    },
    {
     "q": "How many days a week does the writer work?",
     "a": [
      "Four",
      "4"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 50–80 words about how your habits have changed: what you do often or rarely now, what you used to do in the past, and something you no longer do.",
   "sub": "Uses at least two frequency words (nadiren, sık sık, haftada), one -ardı form with eskiden and one negative with artık.",
   "use": [
    "eskiden",
    "artık",
    "haftada"
   ],
   "model": [
    "Son yıllarda hayatım çok değişti. Şimdi haftada dört gün çalışıyorum ve sık sık egzersiz yapıyorum. Akşamları kitap okurum ya da arkadaşlarımla buluşurum. Eskiden böyle değildi. Eskiden her akşam televizyon izlerdim ve çok geç yatardım. Sabahları kahvaltı yapmazdım ve işe hep arabayla giderdim. Artık nadiren televizyon izlerim. Arabamı sattım, artık işe arabayla gitmiyorum; her gün yürüyorum. Bazen eski günleri özlüyorum, ama şimdi kendimi daha iyi hissediyorum.",
    "It moves from present habits to the past and then to the change, each with its own form."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Gitmiş olmalı: deduction about the past",
  "goal": "Draw conclusions about what must, may or can't have happened from the evidence you have.",
  "can": [
   "Say what must have happened with -mış olmalı: Tom erken gitmiş olmalı",
   "Say what may have happened with -mış olabilir",
   "Rule something out with -mış olamaz: Tom uzağa gitmiş olamaz"
  ],
  "words": [
   [
    "olmalı",
    "must be, must have",
    "v"
   ],
   [
    "olamaz",
    "can't be, can't have",
    "v"
   ],
   [
    "öyleyse",
    "so, in that case",
    "conj"
   ],
   [
    "şimdiye kadar",
    "by now, so far",
    "adv"
   ],
   [
    "hata yapmak",
    "to make a mistake",
    "v"
   ],
   [
    "yanlış yere koymak",
    "to misplace",
    "v"
   ],
   [
    "uzağa",
    "far, to a distant place",
    "adv"
   ],
   [
    "gerçeği söylemek",
    "to tell the truth",
    "v"
   ],
   [
    "sarhoş",
    "drunk",
    "adj"
   ],
   [
    "yanılmak",
    "to be wrong, be mistaken",
    "v"
   ],
   [
    "ayrılmak",
    "to leave, depart",
    "v"
   ],
   [
    "saldırmak",
    "to attack",
    "v"
   ],
   [
    "kaçmak",
    "to escape, run away",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction about the past: -mış olmalı, -mış olabilir, -mış olamaz",
   "summary": "The -mış form plus olmalı says what must have happened: Tom erken gitmiş olmalı. (Tom must've left early.)",
   "body": [
    "To say what must have happened, put the verb in **-mış** and add **olmalı**: Tom erken **gitmiş olmalı**. (Tom must've left early.) Biri hata yapmış olmalı. (Somebody must've made a mistake.) Person endings go on olmalı: Onu yanlış yere koymuş **olmalıyım**. (I must've misplaced it.) Şehirden kaçmış **olmalılar**. (They must've skipped out of town.)",
    "For a weaker guess, use **-mış olabilir** (may have, might have): Tom gerçeği söylemiş olabilir. (Tom may have told the truth.) Tom sarhoş olmuş olabilir. (Tom might've been drunk.)",
    "To rule something out, use **-mış olamaz** (can't have): Bunu Tom yapmış olamaz. (Tom can't have done it.) Tom uzağa gitmiş olamaz. (Tom can't have gone far.) Without -mış, olamaz judges the present: Haber doğru olamaz. (The news can't be true.)",
    "A deduction usually follows its evidence, joined by **öyleyse** or **o yüzden** (so): Arabası burada değil; öyleyse gitmiş olmalı. (His car isn't here, so he must have gone.) Tom'un arabası burada değil, o yüzden çoktan gitmiş olmalı."
   ],
   "ex": [
    [
     "Tom erken gitmiş olmalı.",
     "Tom must've left early."
    ],
    [
     "Onu yanlış yere koymuş olmalıyım.",
     "I must've misplaced it."
    ],
    [
     "Tom gerçeği söylemiş olabilir.",
     "Tom may have told the truth."
    ],
    [
     "Bunu Tom yapmış olamaz.",
     "Tom can't have done it."
    ],
    [
     "Arabası burada değil; öyleyse gitmiş olmalı.",
     "His car isn't here, so he must have gone."
    ],
    [
     "Tom'un arabası burada değil, o yüzden çoktan gitmiş olmalı.",
     "Tom's car isn't here, so he must've already left."
    ]
   ],
   "drills": [
    [
     "Say in Turkish: Somebody must've made a mistake.",
     [
      "Biri hata yapmış olmalı."
     ]
    ],
    [
     "Say in Turkish: Tom must've left early.",
     [
      "Tom erken gitmiş olmalı."
     ]
    ],
    [
     "Say in Turkish: Tom may have told the truth.",
     [
      "Tom gerçeği söylemiş olabilir."
     ]
    ],
    [
     "Say in Turkish: Tom can't have gone far.",
     [
      "Tom uzağa gitmiş olamaz."
     ]
    ],
    [
     "Say in Turkish: I must've misplaced it.",
     [
      "Onu yanlış yere koymuş olmalıyım."
     ]
    ],
    [
     "Say in Turkish: The news can't be true.",
     [
      "Haber doğru olamaz."
     ]
    ]
   ],
   "mistake": [
    "Tom erken gitti olmalı.",
    "Tom erken gitmiş olmalı.",
    "olmalı follows the -mış form of the verb, not the simple past in -dı."
   ]
  },
  "dialogue": {
   "title": "Tom nerede?",
   "lines": [
    [
     "A",
     "Tom nerede?",
     "Where's Tom?"
    ],
    [
     "B",
     "Arabası burada değil; öyleyse gitmiş olmalı.",
     "His car isn't here, so he must have gone."
    ],
    [
     "A",
     "Tom uzağa gitmiş olamaz.",
     "Tom can't have gone far."
    ],
    [
     "B",
     "Tom bu sabah erken ayrıldı, bu yüzden şu an Boston'da olmalı.",
     "Tom left early this morning, so he should be in Boston by now."
    ],
    [
     "A",
     "Belki de ben yanılmışımdır.",
     "Maybe I was wrong."
    ],
    [
     "B",
     "Tom çok sıkılmış olmalı.",
     "Tom must be bored half to death."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think Tom has gone?",
     "a": [
      "His car isn't here",
      "his car is not there"
     ]
    },
    {
     "q": "Where does B think Tom is now?",
     "a": [
      "In Boston",
      "Boston"
     ]
    }
   ]
  },
  "text": {
   "title": "Dün gece ne oldu?",
   "kind": "Story",
   "paras": [
    [
     "Dün gece biri Tom'a saldırdı. Tom hiçbir şey söylemedi.",
     "Last night somebody attacked Tom. Tom didn't say anything."
    ],
    [
     "Biri bir şey görmüş olmalı. Tom gerçeği söylemiş olabilir ama bütün hikaye doğru olamaz.",
     "Someone must've seen something. Tom may have told the truth, but the whole story can't be true."
    ],
    [
     "Biri hata yapmış olmalı. Şehirden kaçmış olmalılar.",
     "Somebody must've made a mistake. They must've skipped out of town."
    ]
   ],
   "qs": [
    {
     "q": "What happened to Tom last night?",
     "a": [
      "Somebody attacked him",
      "he was attacked"
     ]
    },
    {
     "q": "What does the writer think the attackers did?",
     "a": [
      "They ran away from the town",
      "skipped out of town",
      "left town"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Bunu öneren bendim: clefts and focus",
  "goal": "Single out the person or thing you mean with cleft sentences such as Yardım isteyen kişi benim.",
  "can": [
   "Say it's me who … with -en kişi benim / bendim",
   "Say it was Tom who … with -en Tom'du",
   "Focus on a thing with -dik şey bu and önemli olan tek şey budur"
  ],
  "words": [
   [
    "kişi",
    "person",
    "n"
   ],
   [
    "tek şey",
    "the only thing",
    "phrase"
   ],
   [
    "son şey",
    "the last thing",
    "phrase"
   ],
   [
    "bendim",
    "it was me",
    "phrase"
   ],
   [
    "budur",
    "this is it",
    "phrase"
   ],
   [
    "odur",
    "that is the one",
    "phrase"
   ],
   [
    "suçlanacak",
    "to be blamed",
    "adj"
   ],
   [
    "önemli olan",
    "what matters",
    "phrase"
   ],
   [
    "mektup",
    "letter",
    "n"
   ],
   [
    "öneren",
    "who suggested",
    "adj"
   ],
   [
    "vuran",
    "who hit",
    "adj"
   ],
   [
    "kazanmak",
    "to win",
    "v"
   ],
   [
    "karar vermek",
    "to decide, make a decision",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cleft sentences: X-en kişi benim, istediğim şey bu",
   "summary": "Turn the action into an -en participle and make the person the predicate: Yardım isteyen kişi benim. (I'm the one who asked for help.)",
   "body": [
    "To single out who did something, turn the action into the **-en** participle you met with relative clauses and make the person the predicate: Mary'yi vuran **kişi Tom'dur**. (Tom is the one who shot Mary.) Yardım isteyen **kişi benim**. (I'm the one who asked for help.)",
    "For the past, the predicate takes the past ending: Bunu öneren kişi **bendim**. (I was the one who suggested it.) Bana vuran **Tom'du**. (It was Tom who hit me.) **kişi** can be left out: Bunu ilk söyleyen bendim. (I was the first person to say that.)",
    "To single out a thing, use the **-dik** participle with **şey** and a demonstrative as predicate: Yapmak istediğim şey **bu**. (That's what I like to do.) Bu sadece ihtiyacım olan şey. (That's just what I need.)",
    "**tek** (only) and **son** (last) sharpen the focus: Gerçekten önemli olan **tek şey budur**. (It's all that really matters.) O, yapmak istediğim **son şeydi**. (That was the last thing I wanted to do.) A future participle works the same way: Suçlanacak kişi odur. (It is he who is to blame.)"
   ],
   "ex": [
    [
     "Mary'yi vuran kişi Tom'dur.",
     "Tom is the one who shot Mary."
    ],
    [
     "Yardım isteyen kişi benim.",
     "I'm the one who asked for help."
    ],
    [
     "Bunu öneren kişi bendim.",
     "I was the one who suggested it."
    ],
    [
     "Bana vuran Tom'du.",
     "It was Tom who hit me."
    ],
    [
     "Yapmak istediğim şey bu.",
     "That's what I like to do."
    ],
    [
     "Gerçekten önemli olan tek şey budur.",
     "It's all that really matters."
    ]
   ],
   "drills": [
    [
     "Say in Turkish: I'm the one who wrote that letter.",
     [
      "O mektubu yazan kişi benim."
     ]
    ],
    [
     "Say in Turkish: I was the first person to say that.",
     [
      "Bunu ilk söyleyen bendim."
     ]
    ],
    [
     "Say in Turkish: I'm the one who makes the decisions.",
     [
      "Kararlar veren kişi benim."
     ]
    ],
    [
     "Say in Turkish: That's what I like to do.",
     [
      "Yapmak istediğim şey bu."
     ]
    ],
    [
     "Say in Turkish: That was the last thing I wanted to do.",
     [
      "O, yapmak istediğim son şeydi."
     ]
    ],
    [
     "Say in Turkish: It is he who is to blame.",
     [
      "Suçlanacak kişi odur."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kim önerdi?",
   "lines": [
    [
     "A",
     "Bunu kim önerdi?",
     "Who suggested this?"
    ],
    [
     "B",
     "Bunu öneren kişi bendim.",
     "I was the one who suggested it."
    ],
    [
     "A",
     "Tom'a o mektubu kim yazdı?",
     "Who wrote that letter to Tom?"
    ],
    [
     "B",
     "O mektubu yazan kişi benim.",
     "I'm the one who wrote that letter."
    ],
    [
     "A",
     "Kararlar veren kişi benim.",
     "I'm the one who makes the decisions."
    ],
    [
     "B",
     "Kazanmak önemli olan tek şey değildir.",
     "Winning isn't the only thing that matters."
    ],
    [
     "A",
     "Tüm istediğim Tom'la konuşmak.",
     "All I want is to talk to Tom."
    ]
   ],
   "qs": [
    {
     "q": "Who wrote the letter to Tom?",
     "a": [
      "B",
      "the second speaker"
     ]
    },
    {
     "q": "What does A want?",
     "a": [
      "To talk to Tom",
      "talk to Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Yapmasını söyledim: reported requests and advice",
  "goal": "Report what people told, asked or advised someone to do or not to do, and give advice with öneririm.",
  "can": [
   "Report orders with -mesini söylemek and -memesini söylemek",
   "Say what you want someone to do: Tom'un eve gitmesini istedim",
   "Advise with tavsiye etmek and -meni / -menizi öneririm"
  ],
  "words": [
   [
    "tavsiye etmek",
    "to advise, recommend",
    "v"
   ],
   [
    "tavsiye etti",
    "advised",
    "v"
   ],
   [
    "öneririm",
    "I suggest",
    "v"
   ],
   [
    "önerdi",
    "suggested",
    "v"
   ],
   [
    "derhal",
    "immediately",
    "adv"
   ],
   [
    "dikkatli",
    "careful",
    "adj"
   ],
   [
    "egzersiz",
    "exercise",
    "n"
   ],
   [
    "sebze",
    "vegetable",
    "n"
   ],
   [
    "uzak durmak",
    "to stay away",
    "v"
   ],
   [
    "içmeyi bırakmak",
    "to stop drinking",
    "v"
   ],
   [
    "acele etmek",
    "to hurry",
    "v"
   ],
   [
    "sakinleşmek",
    "to calm down",
    "v"
   ],
   [
    "hastane",
    "hospital",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported requests and advice: -mesini söylemek, -memesini, -meni öneririm",
   "summary": "An order is reported with -mesini söyledi: Tom Mary'ye dikkatli olmasını söyledi. (Tom told Mary to be careful.)",
   "body": [
    "To report an order or a request, the verb becomes a noun in **-me / -ma** with the possessive and object endings, giving **-mesini / -masını**; the person told is in the dative: Tom'a bunu **yapmasını** söyledim. (I told Tom to do that.) Tom Mary'ye hastaneye **gitmesini** söyledi. (Tom told Mary to go to the hospital.)",
    "For “not to”, the negative -me- comes first, giving **-memesini / -mamasını**: Onlara onu **yapmamasını** söyledim. (I told them not to do that.) Ona **gitmemesini** tavsiye etti. (She advised him not to go.)",
    "With **istemek**, the person whose action is wanted is in the genitive: Tom'un eve gitmesini istedim. (I wanted Tom to go home.) When you ask someone directly, that person takes -den: Tom'dan bunu benim için yapmasını istedim. (I asked Tom to make this for me.)",
    "For advice use **tavsiye etmek** or **önermek**. With **öneririm** (I suggest) the ending shows who should act: **-meni** for you (sen), **-menizi** for you (siz), **-memizi** for us: Bunu hemen yapmanı öneririm. Onu daha sonra yapmanızı öneririm. Acele etmemizi öneririm."
   ],
   "ex": [
    [
     "Tom'a bunu yapmasını söyledim.",
     "I told Tom to do that."
    ],
    [
     "Onlara onu yapmamasını söyledim.",
     "I told them not to do that."
    ],
    [
     "Tom'un eve gitmesini istedim.",
     "I wanted Tom to go home."
    ],
    [
     "Tom'dan bunu benim için yapmasını istedim.",
     "I asked Tom to make this for me."
    ],
    [
     "Ona gitmemesini tavsiye etti.",
     "She advised him not to go."
    ],
    [
     "Bunu hemen yapmanı öneririm.",
     "I suggest you do it right away."
    ]
   ],
   "drills": [
    [
     "Report in Turkish: I told Tom to stop drinking.",
     [
      "Tom'a içmeyi bırakmasını söyledim."
     ]
    ],
    [
     "Report in Turkish: I told them not to do that.",
     [
      "Onlara onu yapmamasını söyledim."
     ]
    ],
    [
     "Say in Turkish: I want him to help us.",
     [
      "Onun bize yardım etmesini istiyorum."
     ]
    ],
    [
     "Report in Turkish: Tom advised Mary to eat more vegetables.",
     [
      "Tom Mary'ye daha fazla sebze yemesini tavsiye etti."
     ]
    ],
    [
     "Advise a friend in Turkish: I suggest you do it right away.",
     [
      "Bunu hemen yapmanı öneririm."
     ]
    ],
    [
     "Advise politely in Turkish: I suggest that you do that later.",
     [
      "Onu daha sonra yapmanızı öneririm."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom ne dedi?",
   "lines": [
    [
     "A",
     "Tom Mary'ye hastaneye gitmesini söyledi.",
     "Tom told Mary to go to the hospital."
    ],
    [
     "B",
     "Tom, Mary'ye bunu derhal yapmasını söyledi.",
     "Tom told Mary to do that right away."
    ],
    [
     "A",
     "Tom Mary'ye daha fazla egzersiz yapmasını önerdi.",
     "Tom advised Mary to get more exercise."
    ],
    [
     "B",
     "Tom Mary'ye daha fazla sebze yemesini tavsiye etti.",
     "Tom advised Mary to eat more vegetables."
    ],
    [
     "A",
     "Tom Mary'nin daha dikkatli olmasını istedi.",
     "Tom wanted Mary to be more careful."
    ],
    [
     "B",
     "Hepimizin sakinleşmesini öneririm.",
     "I suggest we all calm down."
    ]
   ],
   "qs": [
    {
     "q": "Where did Tom tell Mary to go?",
     "a": [
      "To the hospital",
      "the hospital"
     ]
    },
    {
     "q": "What did Tom advise Mary to eat?",
     "a": [
      "More vegetables",
      "vegetables"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has been unwell. Write a message (70–100 words) to someone who knows them, reporting what the people around your friend told, asked and advised them to do, and finish with your own suggestion.",
   "sub": "Reports at least two orders or requests with -mesini / -memesini, one piece of advice with tavsiye etti or önerdi, and ends with öneririm.",
   "use": [
    "tavsiye etti",
    "öneririm",
    "derhal"
   ],
   "model": [
    "Merhaba Ayşe! Mary'yi sormuşsun, sana kısaca anlatayım. Geçen hafta kendini çok kötü hissetti. Tom ona derhal hastaneye gitmesini söyledi. Doktor önemli bir şey bulmadı, ama Mary'ye bir hafta evde dinlenmesini ve ağır şeyler taşımamasını söyledi. Ayrıca daha fazla sebze yemesini tavsiye etti. Annesi ondan geç saatlere kadar çalışmamasını rica etti. Kardeşi ise her gün biraz yürümesini önerdi. Mary şimdi daha iyi, ama herkes ona başka bir şey söylediği için biraz yoruldu. Ben onun önce doktoru dinlemesini öneririm. Sana da onu hafta sonu ziyaret etmeni öneririm.",
    "Each report keeps the person told in the dative (or ondan with rica etti) and the action in -mesini / -memesini, then ends with the writer's own suggestions."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Yaklaşık üçte biri: describing data and trends",
  "goal": "Read and give figures precisely: fractions, percentages, approximations, bounds and changes over time.",
  "can": [
   "Use fractions such as üçte ikisi, dörtte biri, beşte biri",
   "Give percentages with yüzde and bounds with yaklaşık, en az, -den fazla",
   "Describe change with arttı, düştü, dört katına çıktı"
  ],
  "words": [
   [
    "yaklaşık",
    "about, approximately",
    "adv"
   ],
   [
    "neredeyse",
    "nearly, almost",
    "adv"
   ],
   [
    "yüzde",
    "percent",
    "n"
   ],
   [
    "üçte ikisi",
    "two thirds of them",
    "phrase"
   ],
   [
    "dörtte biri",
    "a quarter of them",
    "phrase"
   ],
   [
    "beşte biri",
    "a fifth of them",
    "phrase"
   ],
   [
    "en az",
    "at least",
    "adv"
   ],
   [
    "rakam",
    "figure, number",
    "n"
   ],
   [
    "artış",
    "rise, increase",
    "n"
   ],
   [
    "arttı",
    "rose, increased",
    "v"
   ],
   [
    "sayısı",
    "the number of",
    "n"
   ],
   [
    "katına çıktı",
    "rose …-fold",
    "phrase"
   ],
   [
    "seviyesine düştü",
    "fell to the level of",
    "phrase"
   ],
   [
    "ortalama",
    "on average",
    "adv"
   ],
   [
    "rapor",
    "report",
    "n"
   ]
  ],
  "grammar": {
   "title": "Fractions, percentages and approximations in reports",
   "summary": "A fraction is the denominator in the locative plus the numerator with a possessive: üçte ikisi (two thirds of them).",
   "body": [
    "Fractions put the denominator in the locative and the numerator after it with a possessive ending; the whole group comes first in the genitive: Çalışan Venezuellalıların **üçte ikisi** hizmet sektöründe, neredeyse **dörtte biri** sanayide ve **beşte biri** tarımda çalışıyor. The same pattern takes the object ending when it is an object: Troposfer tüm atmosfer kütlesinin **dörtte üçünü** içerir.",
    "Percentages put **yüzde** before the number: Newt Gingrich yüzde 32 ile ikinci oldu. When the percentage is an object it takes the possessive and object endings: ... güneş ışığının yaklaşık **yüzde 90'ını** yansıtır.",
    "Bounds and approximations: **yaklaşık** (about), **neredeyse** (nearly), **en az** (at least) and **-den fazla** (more than): Ölü sayısı en az 15 ancak bu rakamda artış olması bekleniyor. Tom günde yüzden fazla mesaj gönderiyor.",
    "Change over time uses verbs such as **arttı** (rose), **düştü** (fell) and **… katına çıktı** (rose …-fold), with the time span in -den … -e kadar: ... ilaçların satışları 1999'dan 2014'e kadar neredeyse dört katına çıktı. Sıcaklık bir haftadır her gün arttı."
   ],
   "ex": [
    [
     "Çalışan Venezuellalıların üçte ikisi hizmet sektöründe, neredeyse dörtte biri sanayide ve beşte biri tarımda çalışıyor.",
     "Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth work in agriculture."
    ],
    [
     "Troposfer tüm atmosfer kütlesinin dörtte üçünü içerir.",
     "The troposphere contains three-quarters of the mass of the entire atmosphere."
    ],
    [
     "Eski ABD Temsilciler Meclisi Sözcüsü Newt Gingrich yüzde 32 ile ikinci oldu.",
     "Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "Ölü sayısı en az 15 ancak bu rakamda artış olması bekleniyor.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Sıcaklık bir haftadır her gün arttı.",
     "The temperature rose every day for a week."
    ],
    [
     "O, haftada ortalama üç ya da dört kitap okur.",
     "She reads on average three or four books a week."
    ]
   ],
   "drills": [
    [
     "Say in Turkish: The temperature rose every day for a week.",
     [
      "Sıcaklık bir haftadır her gün arttı."
     ]
    ],
    [
     "Say in Turkish: Tom sends more than a hundred text messages a day.",
     [
      "Tom günde yüzden fazla mesaj gönderiyor."
     ]
    ],
    [
     "Say in Turkish: At the time, nearly 100 residents were evacuated from the area.",
     [
      "O sırada yaklaşık 100 sakin, bölgeden tahliye edildi."
     ]
    ],
    [
     "Say in Turkish: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Ölü sayısı en az 15 ancak bu rakamda artış olması bekleniyor."
     ]
    ],
    [
     "Say in Turkish: The troposphere contains three-quarters of the mass of the entire atmosphere.",
     [
      "Troposfer tüm atmosfer kütlesinin dörtte üçünü içerir."
     ]
    ],
    [
     "Say in Turkish: She reads on average three or four books a week.",
     [
      "O, haftada ortalama üç ya da dört kitap okur."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Rapor ne diyor?",
   "lines": [
    [
     "A",
     "Rapor ne diyor?",
     "What does the report say?"
    ],
    [
     "B",
     "Çalışan Venezuellalıların üçte ikisi hizmet sektöründe çalışıyor.",
     "Two thirds of Venezuelans who work do so in the service sector."
    ],
    [
     "A",
     "Ya sanayide?",
     "And in industry?"
    ],
    [
     "B",
     "Neredeyse dörtte biri sanayide ve beşte biri tarımda çalışıyor.",
     "Nearly a quarter work in industry and a fifth in agriculture."
    ],
    [
     "A",
     "Bunun doğru olduğuna yüzde yüz ikna olmadım.",
     "I'm not one hundred percent convinced that's true."
    ],
    [
     "B",
     "Maalesef, rapor doğru.",
     "Unfortunately, the report is correct."
    ]
   ],
   "qs": [
    {
     "q": "What share of working Venezuelans are in the service sector?",
     "a": [
      "Two thirds",
      "2/3"
     ]
    },
    {
     "q": "Is A fully convinced by the figure?",
     "a": [
      "No",
      "not one hundred percent"
     ]
    }
   ]
  },
  "text": {
   "title": "Üç rakam",
   "kind": "Article",
   "paras": [
    [
     "Enceladus, güneş sistemindeki en yansıtıcı objedir ve kendisine vuran güneş ışığının yaklaşık yüzde 90'ını yansıtır.",
     "Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ],
    [
     "Amerika Birleşik Devletlerinde reçeteli morfin türevi ilaçların satışları 1999'dan 2014'e kadar neredeyse dört katına çıktı.",
     "Sales of prescription opioids in the United States have nearly quadrupled from 1999 to 2014."
    ],
    [
     "OPEC en son aylık raporunda, ham petrol ihracatının günde 2,8 milyon varil ile yirmi yılın en düşük seviyesine düştüğünü söyledi.",
     "In its most recent monthly report, OPEC said exports of crude had fallen to their lowest level for two decades at 2.8 million barrels per day."
    ]
   ],
   "qs": [
    {
     "q": "About what share of the sunlight that hits it does Enceladus reflect?",
     "a": [
      "About 90 percent",
      "90 percent",
      "90%"
     ]
    },
    {
     "q": "How did opioid sales in the United States change from 1999 to 2014?",
     "a": [
      "They nearly quadrupled",
      "nearly four times",
      "almost quadrupled"
     ]
    },
    {
     "q": "How low did OPEC say crude exports had fallen?",
     "a": [
      "Their lowest level in twenty years",
      "lowest in two decades",
      "2.8 million barrels a day"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Vardığında tren çoktan gitmişti: layering past time",
  "goal": "Tell a story in which events happen against a background, and earlier events are seen from a later point.",
  "can": [
   "Set a background with -iyordu against a -dığında clause",
   "Place an earlier past with -mişti, çoktan and zaten",
   "Shift the time frame with ertesi sabah, aniden and o zamanlar"
  ],
  "words": [
   [
    "çoktan",
    "long since, already",
    "adv"
   ],
   [
    "zaten",
    "already",
    "adv"
   ],
   [
    "vardığında",
    "when he or she arrived",
    "adv"
   ],
   [
    "vardığımızda",
    "when we arrived",
    "adv"
   ],
   [
    "ertesi sabah",
    "the next morning",
    "adv"
   ],
   [
    "aniden",
    "suddenly",
    "adv"
   ],
   [
    "o zamanlar",
    "back then, at that time",
    "adv"
   ],
   [
    "fark etmek",
    "to notice",
    "v"
   ],
   [
    "başlamıştı",
    "had begun",
    "v"
   ],
   [
    "gitmişti",
    "had gone, had left",
    "v"
   ],
   [
    "konser",
    "concert",
    "n"
   ],
   [
    "salon",
    "hall",
    "n"
   ],
   [
    "otobüs durağı",
    "bus stop",
    "n"
   ],
   [
    "haberler",
    "the news",
    "n"
   ]
  ],
  "grammar": {
   "title": "Layering past time: -iyordu, -mişti and -dığında",
   "summary": "-mişti places an event before another past event: O, istasyona vardığında, tren çoktan gitmişti. (When he got to the station, the train had already left.)",
   "body": [
    "A background action in progress takes **-iyordu**, and the event that breaks into it is a **-dığında** (when) clause: Mary odaya **girdiğinde** Tom haberleri **izliyordu**. (Tom was watching the news when Mary entered the room.) Telefon çaldığında, ben dışarı gidiyordum. (I was going out, when the telephone rang.)",
    "An event completed before another past moment takes **-mişti**, the past perfect, often with **çoktan** or **zaten** (already): O, istasyona vardığında, tren çoktan **gitmişti**. (When he got to the station, the train had already left.) Biz vardığımızda, ders zaten **başlamıştı**. (When we arrived, the lecture had already begun.)",
    "-mişti also reports what someone had thought before learning otherwise: Hâlâ burada mısın? Çoktan gittiğini **düşünmüştüm**. (Are you still here? I thought you were already gone.) The negative is -memişti: Fark etmemiştim. (I hadn't noticed.)",
    "Time adverbs shift the frame of a story: **ertesi sabah** (the next morning), **aniden** (suddenly), **o zamanlar** (back then): Ertesi sabah, o gitmişti. (The next morning, he was gone.) Aniden bütün ışıklar söndü. (All of a sudden, all the lights went out.)"
   ],
   "ex": [
    [
     "Mary odaya girdiğinde Tom haberleri izliyordu.",
     "Tom was watching the news when Mary entered the room."
    ],
    [
     "O, istasyona vardığında, tren çoktan gitmişti.",
     "When he got to the station, the train had already left."
    ],
    [
     "Biz vardığımızda, ders zaten başlamıştı.",
     "When we arrived, the lecture had already begun."
    ],
    [
     "Hâlâ burada mısın? Çoktan gittiğini düşünmüştüm.",
     "Are you still here? I thought you were already gone."
    ],
    [
     "Ertesi sabah, o gitmişti.",
     "The next morning, he was gone."
    ],
    [
     "Tom o zamanlar yaklaşık otuz yaşındaydı.",
     "Tom was about thirty at that time."
    ]
   ],
   "drills": [
    [
     "Say in Turkish: When we arrived, the lecture had already begun.",
     [
      "Biz vardığımızda, ders zaten başlamıştı."
     ]
    ],
    [
     "Say in Turkish: Tom was watching the news when Mary entered the room.",
     [
      "Mary odaya girdiğinde Tom haberleri izliyordu."
     ]
    ],
    [
     "Say in Turkish: I was going out, when the telephone rang.",
     [
      "Telefon çaldığında, ben dışarı gidiyordum."
     ]
    ],
    [
     "Say in Turkish: I thought you were Japanese.",
     [
      "Japon olduğunuzu düşünmüştüm."
     ]
    ],
    [
     "Say in Turkish: The next morning, he was gone.",
     [
      "Ertesi sabah, o gitmişti."
     ]
    ],
    [
     "Say in Turkish: I hadn't noticed.",
     [
      "Fark etmemiştim."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Konser",
   "lines": [
    [
     "A",
     "Dün akşam ne oldu?",
     "What happened yesterday evening?"
    ],
    [
     "B",
     "Salona gittiğimizde, konser çoktan başlamıştı.",
     "When we went to the hall, the concert had already begun."
    ],
    [
     "A",
     "Tom geldi mi?",
     "Did Tom come?"
    ],
    [
     "B",
     "Tom gelmişti bile, ki o her zaman erken gelir.",
     "Tom, who was always early, was there already."
    ],
    [
     "A",
     "Ya sonra?",
     "And then?"
    ],
    [
     "B",
     "Aniden bütün ışıklar söndü.",
     "All of a sudden, all the lights went out."
    ],
    [
     "A",
     "Bunun olacağını hiç düşünmemiştim.",
     "I never thought it would happen."
    ]
   ],
   "qs": [
    {
     "q": "Had the concert started when they reached the hall?",
     "a": [
      "Yes",
      "yes, it had already begun"
     ]
    },
    {
     "q": "What happened suddenly?",
     "a": [
      "All the lights went out",
      "the lights went out"
     ]
    }
   ]
  },
  "text": {
   "title": "Son otobüs",
   "kind": "Story",
   "paras": [
    [
     "Mary otobüs durağına vardığında, son otobüs zaten gitmişti. Mary eve yürüdü.",
     "When Mary reached the bus stop, the last bus had already left. Mary walked home."
    ],
    [
     "O, eve vardığında Tom'un ebeveynleri uyuyordu. Tom haberleri izliyordu.",
     "When she got home, Tom's parents were asleep. Tom was watching the news."
    ],
    [
     "Ertesi sabah, o gitmişti. Mary bunun olacağını hiç düşünmemişti.",
     "The next morning, he was gone. Mary had never thought this would happen."
    ]
   ],
   "qs": [
    {
     "q": "Why did Mary walk home?",
     "a": [
      "The last bus had already left",
      "she missed the last bus"
     ]
    },
    {
     "q": "What was Tom doing when Mary got home?",
     "a": [
      "Watching the news",
      "he was watching the news"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ne demek istiyorsun? Clarifying and summarising",
  "goal": "Ask what someone means, say how far you understand it, reformulate with yani and sum up with kısacası or sonuç olarak.",
  "can": [
   "Ask Ne demek istiyorsun? and report Tam ne demek istediğini biliyorum",
   "Reformulate with yani and qualify with kısmen",
   "Sum up with kısacası and sonuç olarak"
  ],
  "words": [
   [
    "demek istemek",
    "to mean, to try to say",
    "v"
   ],
   [
    "yani",
    "that is, I mean, so",
    "conj"
   ],
   [
    "kısacası",
    "in short",
    "adv"
   ],
   [
    "sonuç olarak",
    "as a result, after all",
    "adv"
   ],
   [
    "kısmen",
    "partly, partially",
    "adv"
   ],
   [
    "ilke olarak",
    "in principle",
    "adv"
   ],
   [
    "makul",
    "reasonable",
    "adj"
   ],
   [
    "tam olarak",
    "exactly",
    "adv"
   ],
   [
    "emin değilim",
    "I'm not sure",
    "phrase"
   ],
   [
    "ne demek oluyor",
    "what is that supposed to mean",
    "phrase"
   ],
   [
    "anlamıyorum",
    "I don't understand",
    "v"
   ],
   [
    "kurşun kalem",
    "pencil",
    "n"
   ]
  ],
  "grammar": {
   "title": "Clarifying and summarising: ne demek istiyorsun?, yani, kısacası",
   "summary": "Ask for the meaning with ne demek istemek: Ne demek istiyorsun? (What do you mean?)",
   "body": [
    "**ne demek istemek** (literally “to want to say what”) asks what someone means: Ne demek istiyorsun? (What do you mean?) Tom, ne demek istiyor? (What is Tom trying to say?) When you report understanding, it becomes a -diğini clause: Tam ne demek **istediğini** biliyorum. (I know exactly what you mean.)",
    "Qualify how much you understand with **kısmen** (partly) or with **emin değilim** and -diğinden: Onun ne demek istediğini kısmen anlıyorum. (I partially understand what he means.) Onunla ne demek istediğinden emin değilim. (I'm not sure what she meant by that.) A sharper challenge is Bu da ne demek oluyor? (Now, what's that supposed to mean?)",
    "**yani** (that is) restates or narrows what was just said: Bir bardak çaya ne dersin? Yani, çok meşgul değilsen. (What would you say to a cup of tea? That is, if you're not too busy.) In written explanations it can introduce a gloss in brackets: (yani soluk verdiği).",
    "**kısacası** (in short) and **sonuç olarak** (as a result, after all) introduce a summary or conclusion: Sonuç olarak, bu makul. (After all, it's reasonable.) Kısacası, kurşun kalem, ilk çıktığında pek çok insan için iyi bir arkadaş oldu. (Thus, the pencil was a good friend to many people when it came out.)"
   ],
   "ex": [
    [
     "Ne demek istiyorsun, hatırlamıyor musun?",
     "What do you mean, you don't remember?"
    ],
    [
     "Tam ne demek istediğini biliyorum.",
     "I know exactly what you mean."
    ],
    [
     "Onun ne demek istediğini kısmen anlıyorum.",
     "I partially understand what he means."
    ],
    [
     "Bir bardak çaya ne dersin? Yani, çok meşgul değilsen.",
     "What would you say to a cup of tea? That is, if you're not too busy."
    ],
    [
     "Sonuç olarak, bu makul.",
     "After all, it's reasonable."
    ],
    [
     "Kısacası, kurşun kalem, ilk çıktığında pek çok insan için iyi bir arkadaş oldu.",
     "Thus, the pencil was a good friend to many people when it came out."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Turkish: What do you mean, you don't remember?",
     [
      "Ne demek istiyorsun, hatırlamıyor musun?"
     ]
    ],
    [
     "Say in Turkish: I know exactly what you mean.",
     [
      "Tam ne demek istediğini biliyorum."
     ]
    ],
    [
     "Say in Turkish: I partially understand what he means.",
     [
      "Onun ne demek istediğini kısmen anlıyorum."
     ]
    ],
    [
     "Sum up in Turkish: After all, it's reasonable.",
     [
      "Sonuç olarak, bu makul."
     ]
    ],
    [
     "Say in Turkish: I still don't know what Tom meant.",
     [
      "Tom'un ne demek istediğini hâlâ bilmiyorum."
     ]
    ],
    [
     "Challenge in Turkish: Now, what's that supposed to mean?",
     [
      "Bu da ne demek oluyor?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom ne demek istiyor?",
   "lines": [
    [
     "A",
     "Tom, ne demek istiyor?",
     "What is Tom trying to say?"
    ],
    [
     "B",
     "Onun ne demek istediğini kısmen anlıyorum.",
     "I partially understand what he means."
    ],
    [
     "A",
     "Yani?",
     "Meaning?"
    ],
    [
     "B",
     "Yani, ilke olarak itirazımız yok.",
     "That is, we have no objection in principle."
    ],
    [
     "A",
     "Bu da ne demek oluyor?",
     "Now, what's that supposed to mean?"
    ],
    [
     "B",
     "Kısacası, plan makul.",
     "In short, the plan is reasonable."
    ],
    [
     "A",
     "Tam ne demek istediğini biliyorum.",
     "I know exactly what you mean."
    ]
   ],
   "qs": [
    {
     "q": "How well does B understand Tom?",
     "a": [
      "Partly",
      "partially"
     ]
    },
    {
     "q": "How does B sum up the plan?",
     "a": [
      "It is reasonable",
      "the plan is reasonable",
      "reasonable"
     ]
    }
   ]
  }
 }
]);
