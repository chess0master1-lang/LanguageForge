import { advBlock } from './_adv.js';

// Turkish B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TR_4 = advBlock('tr', 40, [
 {
  "level": "C1",
  "title": "Polite and informal you: siz and sen across objects, possessives and questions",
  "goal": "Keep siz forms (size, sizi, sizin, -siniz) or sen forms (sana, seni, senin, -sin) consistent across a whole sentence.",
  "can": [
   "Say Size yardım etmek istiyorum to a stranger and Sana kimse yardım ediyor mu? to a friend",
   "Choose sizin için or senin için, sizi or seni",
   "Switch register inside one task"
  ],
  "words": [
   [
    "hatırlıyor",
    "remembers",
    "v"
   ],
   [
    "bağlı",
    "dependent, depending",
    "adj"
   ],
   [
    "uygun",
    "convenient, suitable",
    "adj"
   ],
   [
    "hazır",
    "ready",
    "adj"
   ],
   [
    "memnun",
    "pleased",
    "adj"
   ],
   [
    "önce",
    "before",
    "adv"
   ],
   [
    "gittiğini",
    "that he went",
    "v"
   ],
   [
    "görmeye",
    "to see",
    "v"
   ]
  ],
  "grammar": {
   "title": "Siz and sen: objects, possessives and questions in longer sentences",
   "summary": "A stranger hears Size yardım etmek istiyorum; a friend hears Sana kimse yardım ediyor mu? (I want to help you / Has anybody been helping you?).",
   "body": [
    "The course already teaches that siz (-siniz, size, sizi, sizin) is polite and sen (-sin, sana, seni, senin) informal. Here the choice must hold through whole sentences. Compare **Size yardım etmek istiyorum** with **Sadece sana yardım etmekten memnun olacağım**, and **O hâlâ sizi hatırlıyor** with **Seni onunla birlikte gördüm**.",
    "Possessive and \"for you\" phrases follow: **Ne zaman sizin için uygun olurdu?** against **Senin için uygun olduğunda lütfen beni görmeye gel**; **Tom sizin için bir hediye bıraktı** against **Bu sadece sen ve ben**.",
    "Questions with mı / mu change the verb ending: **Siz Rus musunuz?** and **Siz ikiniz hazır mısınız?** against **Sen onu daha önce yaptın mı?**. The dative also splits: **Bu size bağlı** against **Tom sana nereye gittiğini söyledi mi?**.",
    "In a task with two people, keep each person's forms apart: sana, seni, senin with the friend; size, sizi, sizin with the stranger."
   ],
   "ex": [
    [
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ],
    [
     "Sana kimse yardım ediyor mu?",
     "Has anybody been helping you?"
    ],
    [
     "O hâlâ sizi hatırlıyor.",
     "He still remembers you."
    ],
    [
     "Seni onunla birlikte gördüm.",
     "I've seen you with him."
    ],
    [
     "Ne zaman sizin için uygun olurdu?",
     "When would it be convenient for you?"
    ],
    [
     "Senin için uygun olduğunda lütfen beni görmeye gel.",
     "Please come and see me whenever it is convenient for you."
    ]
   ],
   "drills": [
    [
     "Say in Turkish (to a stranger): I want to help you.",
     [
      "Size yardım etmek istiyorum."
     ]
    ],
    [
     "Say in Turkish (to a friend): Has anybody been helping you?",
     [
      "Sana kimse yardım ediyor mu?"
     ]
    ],
    [
     "Say in Turkish (to a stranger): He still remembers you.",
     [
      "O hâlâ sizi hatırlıyor."
     ]
    ],
    [
     "Say in Turkish (to a friend): I've seen you with him.",
     [
      "Seni onunla birlikte gördüm."
     ]
    ],
    [
     "Say in Turkish (to a stranger): When would it be convenient for you?",
     [
      "Ne zaman sizin için uygun olurdu?"
     ]
    ],
    [
     "Say in Turkish (to a friend): Did Tom tell you where he was going?",
     [
      "Tom sana nereye gittiğini söyledi mi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A stranger and a friend",
   "lines": [
    [
     "A",
     "Siz Rus musunuz?",
     "You're Russian?"
    ],
    [
     "B",
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ],
    [
     "A",
     "Bu size bağlı.",
     "That depends on you."
    ],
    [
     "B",
     "Ne zaman sizin için uygun olurdu?",
     "When would it be convenient for you?"
    ],
    [
     "A",
     "Sen onu daha önce yaptın mı?",
     "Have you done that before?"
    ],
    [
     "B",
     "Seni onunla birlikte gördüm.",
     "I've seen you with him."
    ]
   ],
   "qs": [
    {
     "q": "Which form does A use in the first line?",
     "a": [
      "siz (polite)",
      "Siz Rus musunuz"
     ]
    }
   ]
  },
  "text": {
   "title": "Siz and sen",
   "kind": "Letter",
   "paras": [
    [
     "Size yardım etmek istiyorum. O hâlâ sizi hatırlıyor.",
     "I want to help you. He still remembers you."
    ],
    [
     "Sana kimse yardım ediyor mu? Seni onunla birlikte gördüm.",
     "Has anybody been helping you? I've seen you with him."
    ],
    [
     "Tom sizin için bir hediye bıraktı. Sadece sana yardım etmekten memnun olacağım.",
     "Tom left a gift for you. I'll be only too pleased to help you."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses sana and seni?",
     "a": [
      "The second",
      "a2 and b2"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words in two parts: tell a stranger you want to help them and ask when it would be convenient for them (siz forms), then tell a friend you have seen them with him and ask whether Tom told them where he was going (sen forms).",
   "sub": "Stranger part uses siz, size, sizin; friend part uses sana, seni; no mixing.",
   "use": [
    "uygun"
   ],
   "model": [
    "İyi günler, hanımefendi. Ben üst katta oturuyorum. Bugün taşındığınızı gördüm ve size yardım etmek istiyorum. Bu büyük dolabı tek başınıza taşıyamazsınız. Ne zaman sizin için uygun olurdu? Ben saat beşten sonra evdeyim, ama isterseniz yarın sabah da gelebilirim. Telefon numaramı size yazayım, karar verince beni ararsınız. – Selam Ayşe! Tom'u arıyorum. Dün akşam seni onunla birlikte gördüm. Sana seslendim ama beni duymadın. Bu sabah Tom işe gelmedi, telefonu da kapalı. Annesi onu çok merak ediyor. Tom sana nereye gittiğini söyledi mi? Belki sana bir şey anlatmıştır, çünkü en çok sana güveniyor. Bir haber alırsan beni hemen ara, olur mu? Ben bu akşam evdeyim. İstersen sen de gel, sana çay yaparım ve onu birlikte bekleriz.",
    "First the words to a new neighbour the speaker does not know (size, sizin için, isterseniz), then a message to a friend (seni, sana, istersen). The dash marks the change; the two forms of address are never mixed."
   ]
  },
  "situations": [
   {
    "prompt": "You offer to help a stranger whom you address politely.",
    "criteria": [
     "Uses size, not sana",
     "Says yardım etmek istiyorum"
    ],
    "model": [
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ],
    "evidence": [
     "Size yardım etmek istiyorum.",
     "I want to help you."
    ]
   },
   {
    "prompt": "You ask your close friend whether anybody has been helping them.",
    "criteria": [
     "Uses sana, not size",
     "Uses ediyor mu"
    ],
    "model": [
     "Sana kimse yardım ediyor mu?",
     "Has anybody been helping you?"
    ],
    "evidence": [
     "Sana kimse yardım ediyor mu?",
     "Has anybody been helping you?"
    ]
   },
   {
    "prompt": "You ask a guest you address politely when it would be convenient for them.",
    "criteria": [
     "Uses sizin için, not senin için",
     "Asks Ne zaman"
    ],
    "model": [
     "Ne zaman sizin için uygun olurdu?",
     "When would it be convenient for you?"
    ],
    "evidence": [
     "Ne zaman sizin için uygun olurdu?",
     "When would it be convenient for you?"
    ]
   },
   {
    "prompt": "You tell your friend you have seen them with him.",
    "criteria": [
     "Uses seni, not sizi",
     "Uses gördüm"
    ],
    "model": [
     "Seni onunla birlikte gördüm.",
     "I've seen you with him."
    ],
    "evidence": [
     "Seni onunla birlikte gördüm.",
     "I've seen you with him."
    ]
   },
   {
    "prompt": "In one task: ask your friend whether they have done that before, then ask a person you address politely whether they are Russian.",
    "criteria": [
     "Friend part uses sen and yaptın mı",
     "Other part uses siz and musunuz",
     "Does not mix the two registers"
    ],
    "model": [
     "Sen onu daha önce yaptın mı? Siz Rus musunuz?",
     "Have you done that before? You're Russian?"
    ],
    "evidence": [
     "Siz Rus musunuz?",
     "You're Russian?"
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Polite and informal requests: eder misiniz and eder misin, with lütfen and bare commands",
  "goal": "Choose between a polite request question (eder misiniz), an informal one (eder misin) and a bare informal command, with lütfen, according to who you address.",
  "can": [
   "Ask Lütfen bize yardım eder misiniz? to a stranger and Yardım eder misin, lütfen? to a friend",
   "Recognise bare commands such as Lütfen bana bak and Lütfen benim için kapıyı aç with a friend",
   "Switch register inside one request task"
  ],
  "words": [
   [
    "tekrar",
    "again, repeat",
    "adv"
   ],
   [
    "terk",
    "leave, abandon",
    "n"
   ],
   [
    "kapıyı",
    "the door",
    "n"
   ],
   [
    "istediğim",
    "that I asked for",
    "v"
   ],
   [
    "verir",
    "gives",
    "v"
   ],
   [
    "doğru",
    "true, correct",
    "adj"
   ],
   [
    "tavsiye",
    "advice",
    "n"
   ],
   [
    "yardımcı",
    "helper, helpful",
    "adj"
   ],
   [
    "bunu",
    "this (accusative)",
    "phrase"
   ],
   [
    "aç",
    "open",
    "v"
   ]
  ],
  "grammar": {
   "title": "Request questions with -siniz / -sin and bare commands with lütfen",
   "summary": "A stranger hears Lütfen bunu tekrar eder misiniz?; a friend hears Yardım eder misin, lütfen? (Would you repeat that? / Can you help, please?).",
   "body": [
    "The course already teaches musunuz / misiniz for strangers and musun / misin for friends. Requests add lütfen and an eder / verir verb. Compare **Lütfen bize yardım eder misiniz?** and **Lütfen bunu tekrar eder misiniz?** (stranger) with **Yardım eder misin, lütfen?** and **Lütfen sadece terk eder misin?** (friend).",
    "Questions about wants follow the same split: **Bir şeyler öğrenmek istemiyor musunuz?** (polite) against **Biraz tavsiye istiyor musun?** and **Lütfen bana istediğim şeyi verir misin?** (informal).",
    "With a friend a bare command is also found after lütfen: **Lütfen bana bak**, **Lütfen benim için kapıyı aç**, **Lütfen bana bunun doğru olmadığını söyle**. In these sentences there is no -siniz or -sin ending, only the bare verb; the stranger sentences above use the question form instead.",
    "In a task with two people, keep each person's request form apart: eder misiniz with the stranger, eder misin or a bare command with the friend."
   ],
   "ex": [
    [
     "Lütfen bunu tekrar eder misiniz?",
     "Would you repeat that, please?"
    ],
    [
     "Yardım eder misin, lütfen?",
     "Can you help, please?"
    ],
    [
     "Lütfen bize yardım eder misiniz?",
     "Would you please help us?"
    ],
    [
     "Lütfen sadece terk eder misin?",
     "Would you please just leave?"
    ],
    [
     "Bir şeyler öğrenmek istemiyor musunuz?",
     "Don't you want to learn things?"
    ],
    [
     "Biraz tavsiye istiyor musun?",
     "Do you want some advice?"
    ]
   ],
   "drills": [
    [
     "Say in Turkish (to a stranger): Would you repeat that, please?",
     [
      "Lütfen bunu tekrar eder misiniz?"
     ]
    ],
    [
     "Say in Turkish (to a friend): Can you help, please?",
     [
      "Yardım eder misin, lütfen?"
     ]
    ],
    [
     "Say in Turkish (to a stranger): Would you please help us?",
     [
      "Lütfen bize yardım eder misiniz?"
     ]
    ],
    [
     "Say in Turkish (to a friend): Would you please just leave?",
     [
      "Lütfen sadece terk eder misin?"
     ]
    ],
    [
     "Say in Turkish (to a stranger): Don't you want to learn things?",
     [
      "Bir şeyler öğrenmek istemiyor musunuz?"
     ]
    ],
    [
     "Say in Turkish (to a friend): Do you want some advice?",
     [
      "Biraz tavsiye istiyor musun?"
     ]
    ]
   ],
   "mistake": [
    "Lütfen bize yardım eder misin?",
    "Lütfen bize yardım eder misiniz?",
    "To a stranger the question takes -siniz: eder misiniz. eder misin is the familiar ending and is wrong with a stranger."
   ]
  },
  "dialogue": {
   "title": "A friend and a stranger",
   "lines": [
    [
     "A",
     "Yardım eder misin, lütfen?",
     "Can you help, please?"
    ],
    [
     "B",
     "Biraz tavsiye istiyor musun?",
     "Do you want some advice?"
    ],
    [
     "A",
     "Lütfen bunu tekrar eder misiniz?",
     "Would you repeat that, please?"
    ],
    [
     "B",
     "Bir şeyler öğrenmek istemiyor musunuz?",
     "Don't you want to learn things?"
    ],
    [
     "A",
     "Lütfen bize yardım eder misiniz?",
     "Would you please help us?"
    ],
    [
     "B",
     "Lütfen bana bak.",
     "Please look at me."
    ]
   ],
   "qs": [
    {
     "q": "Which request does A make politely?",
     "a": [
      "To repeat that",
      "Lütfen bunu tekrar eder misiniz"
     ]
    }
   ]
  },
  "text": {
   "title": "Requests",
   "kind": "Letter",
   "paras": [
    [
     "Yardım eder misin, lütfen? Lütfen sadece terk eder misin?",
     "Can you help, please? Would you please just leave?"
    ],
    [
     "Lütfen bunu tekrar eder misiniz? Lütfen bize yardım eder misiniz?",
     "Would you repeat that, please? Would you please help us?"
    ],
    [
     "Lütfen bana bak. Lütfen benim için kapıyı aç.",
     "Please look at me. Please open the door for me."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses eder misiniz?",
     "a": [
      "The second",
      "p2 and p4"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words in two parts: ask a friend to help and to open the door (informal), then ask a stranger politely to help you and to repeat something.",
   "sub": "Friend part uses eder misin or a bare command; stranger part uses eder misiniz; no mixing.",
   "use": [
    "tekrar",
    "kapıyı"
   ],
   "model": [
    "Selam Ali, ben geldim, aşağıdayım! Elimde iki ağır çanta var, anahtarımı da evde unutmuşum. Lütfen benim için kapıyı aç. Sonra aşağı inip bana yardım eder misin? Şu küçük çantayı sen al, ama dikkat et, yumurtalar onun içinde. Hadi, çabuk ol, yağmur başladı! – Affedersiniz, beyefendi, bir dakikanızı alabilir miyim? Arkadaşımla birlikte eczaneyi arıyoruz, ama biz de burada yabancıyız. Lütfen bize yardım eder misiniz? Çok teşekkür ederim, ancak arabaların gürültüsünden son söylediğinizi duyamadım. Zahmet olmazsa bunu tekrar eder misiniz? Anladım, demek ki köprüden sonra sola dönüyoruz. Rica etsem yolu haritada da gösterir misiniz? Harika, eczane buraya çok yakınmış. Çok naziksiniz, size ne kadar teşekkür etsek azdır. İyi günler dilerim, efendim.",
    "First a friend on the entry phone (aç, yardım eder misin, dikkat et), then a stranger in the street (yardım eder misiniz, tekrar eder misiniz, softened with zahmet olmazsa and rica etsem). The dash marks the change; the stranger’s answers are left out."
   ]
  },
  "situations": [
   {
    "prompt": "You ask a stranger you address politely to repeat what they said.",
    "criteria": [
     "Uses eder misiniz, not eder misin",
     "Uses lütfen"
    ],
    "model": [
     "Lütfen bunu tekrar eder misiniz?",
     "Would you repeat that, please?"
    ],
    "evidence": [
     "Lütfen bunu tekrar eder misiniz?",
     "Would you repeat that, please?"
    ]
   },
   {
    "prompt": "You ask your close friend for help.",
    "criteria": [
     "Uses eder misin, not eder misiniz",
     "Uses lütfen"
    ],
    "model": [
     "Yardım eder misin, lütfen?",
     "Can you help, please?"
    ],
    "evidence": [
     "Yardım eder misin, lütfen?",
     "Can you help, please?"
    ]
   },
   {
    "prompt": "You ask a group of strangers politely to help you.",
    "criteria": [
     "Uses eder misiniz",
     "Does not use misin"
    ],
    "model": [
     "Lütfen bize yardım eder misiniz?",
     "Would you please help us?"
    ],
    "evidence": [
     "Lütfen bize yardım eder misiniz?",
     "Would you please help us?"
    ]
   },
   {
    "prompt": "You ask your friend to open the door for you.",
    "criteria": [
     "Uses a bare command (aç)",
     "Uses lütfen"
    ],
    "model": [
     "Lütfen benim için kapıyı aç.",
     "Please open the door for me."
    ],
    "evidence": [
     "Lütfen benim için kapıyı aç.",
     "Please open the door for me."
    ]
   },
   {
    "prompt": "In one task: ask your friend for help, then ask a stranger politely to repeat that.",
    "criteria": [
     "Friend part uses eder misin",
     "Stranger part uses eder misiniz",
     "Does not mix the two registers"
    ],
    "model": [
     "Yardım eder misin, lütfen? Lütfen bunu tekrar eder misiniz?",
     "Can you help, please? Would you repeat that, please?"
    ],
    "evidence": [
     "Lütfen bunu tekrar eder misiniz?",
     "Would you repeat that, please?"
    ]
   }
  ]
 }
]);
