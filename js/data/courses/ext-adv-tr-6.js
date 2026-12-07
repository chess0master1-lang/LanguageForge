import { advBlock } from './_adv.js';

// Turkish B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TR_6 = advBlock('tr', 52, [
 {
  "level": "A2",
  "title": "Seni arayacağım: phone calls and messages",
  "goal": "Call someone, leave or send a message, and say why you did not answer.",
  "can": [
   "Choose the right ending: seni aramak but sana telefon etmek",
   "Leave and send messages with mesaj bırakmak and göndermek",
   "Explain a missed call: telefon etmeyi unuttum"
  ],
  "words": [
   [
    "aramak",
    "to call (by phone); to look for",
    "v"
   ],
   [
    "telefon etmek",
    "to phone (someone: -e / -a)",
    "v"
   ],
   [
    "geri aramak",
    "to call back",
    "v"
   ],
   [
    "telefon numarası",
    "telephone number",
    "n"
   ],
   [
    "cep telefonu",
    "cell phone, mobile phone",
    "n"
   ],
   [
    "mesaj",
    "message",
    "n"
   ],
   [
    "mesaj bırakmak",
    "to leave a message",
    "v"
   ],
   [
    "göndermek",
    "to send",
    "v"
   ],
   [
    "meşgul",
    "busy",
    "adj"
   ],
   [
    "geç kalmak",
    "to be late",
    "v"
   ],
   [
    "unutmak",
    "to forget",
    "v"
   ],
   [
    "kapalı",
    "turned off; closed",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Calling and messaging: seni aramak, sana telefon etmek",
   "summary": "The two verbs for “to phone” take different endings: Yarın seni arayacağım (I’ll call you tomorrow) but Tom'a telefon ettim (I called Tom up).",
   "body": [
    "**aramak** takes the person you call as a direct object, with the accusative you know from çayı: **Yarın seni arayacağım.** (I’ll call you tomorrow.) **Tom beni aramadı.** (Tom hasn’t called me.)",
    "**telefon etmek** takes the person in the dative, the “to” ending -e / -a: **Tom'a telefon ettim.** (I called Tom up.) **Niçin bana telefon etmedin?** (Why didn’t you call me up?) So it is **beni** with aramak and **bana** with telefon etmek.",
    "Sending works like telefon etmek: the person who gets the message has the “to” ending, and the message stands just before the verb. **Anneme bir mesaj gönderdim.** (I sent my mom a message.)",
    "**aramak** also means “to look for”, so the situation decides: **Şimdi onu arayacağım.** is translated “I’m going to look for him now.” With **geri** the phone meaning is clear: **Lütfen geri ara.** (Please call back.)"
   ],
   "ex": [
    [
     "Yarın seni arayacağım.",
     "I’ll call you tomorrow."
    ],
    [
     "Tom beni aramadı.",
     "Tom hasn’t called me."
    ],
    [
     "Tom'a telefon ettim.",
     "I called Tom up."
    ],
    [
     "Niçin bana telefon etmedin?",
     "Why didn’t you call me up?"
    ],
    [
     "Bugün ona telefon etmeyi unuttum.",
     "I forgot to telephone him today."
    ],
    [
     "Anneme bir mesaj gönderdim.",
     "I sent my mom a message."
    ]
   ],
   "drills": [
    [
     "Say in Turkish with aramak, to a friend: I’ll call you tomorrow.",
     [
      "Yarın seni arayacağım.",
      "Seni yarın arayacağım."
     ]
    ],
    [
     "Say in Turkish with telefon etmek: I called Tom up.",
     [
      "Tom'a telefon ettim."
     ]
    ],
    [
     "Say in Turkish with göndermek: I sent my mom a message.",
     [
      "Anneme bir mesaj gönderdim.",
      "Anneme mesaj gönderdim."
     ]
    ],
    [
     "Say in Turkish with geri, to a friend: Please call back.",
     [
      "Lütfen geri ara."
     ]
    ],
    [
     "Say in Turkish, to a friend: Leave a message.",
     [
      "Mesaj bırak.",
      "Bir mesaj bırak."
     ]
    ],
    [
     "Say in Turkish with telefon etmek: I forgot to call.",
     [
      "Telefon etmeyi unuttum."
     ]
    ]
   ],
   "mistake": [
    "Yarın sana arayacağım.",
    "Yarın seni arayacağım.",
    "aramak takes a direct object (seni, beni, onu); sana goes with telefon etmek."
   ]
  },
  "dialogue": {
   "title": "Tom evde mi?",
   "lines": [
    [
     "A",
     "Merhaba. Tom evde mi?",
     "Hello. Is Tom at home?"
    ],
    [
     "B",
     "Maalesef Tom şu anda meşgul.",
     "I’m afraid Tom is busy at the moment."
    ],
    [
     "A",
     "Bir mesaj bırakabilir miyim?",
     "May I leave a message?"
    ],
    [
     "B",
     "Tabii ki.",
     "Of course."
    ],
    [
     "A",
     "Bugün geç kalacağım. Lütfen bunu Tom'a söyleyin.",
     "I’ll be late today. Please tell Tom that."
    ],
    [
     "B",
     "Tamam, ona söyleyeceğim.",
     "All right, I’ll tell him."
    ],
    [
     "A",
     "Teşekkürler. Yarın onu tekrar arayacağım.",
     "Thanks. I’ll call him again tomorrow."
    ],
    [
     "B",
     "Rica ederim. İyi günler.",
     "You’re welcome. Have a good day."
    ]
   ],
   "qs": [
    {
     "q": "Why can Tom not come to the phone?",
     "a": [
      "He is busy",
      "Tom is busy",
      "busy"
     ]
    },
    {
     "q": "What is the message for Tom?",
     "a": [
      "The caller will be late today",
      "He will be late",
      "I will be late today"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom'un telefonu",
   "kind": "Story",
   "paras": [
    [
     "Tom geçen hafta Boston'a gitti. Annesi onu aradı, ama Tom cevap vermedi. Cep telefonu kapalıydı.",
     "Tom went to Boston last week. His mother called him, but Tom didn’t answer. His cell phone was turned off."
    ],
    [
     "Annesi ona bir mesaj gönderdi: \"Niçin bana telefon etmedin? Lütfen beni ara.\"",
     "His mother sent him a message: “Why didn’t you call me up? Please call me.”"
    ],
    [
     "Akşam Tom mesajı okudu ve annesine telefon etti. \"Üzgünüm, anne,\" dedi. \"Bugün çok meşguldüm ve sana telefon etmeyi unuttum. Yarın seni tekrar arayacağım.\"",
     "In the evening Tom read the message and phoned his mother. “I’m sorry, Mom,” he said. “I was very busy today and I forgot to phone you. I’ll call you again tomorrow.”"
    ]
   ],
   "qs": [
    {
     "q": "Why did Tom not answer his mother’s call?",
     "a": [
      "His cell phone was turned off",
      "His phone was off",
      "The phone was off"
     ]
    },
    {
     "q": "What did his mother do then?",
     "a": [
      "She sent him a message",
      "She sent a message"
     ]
    },
    {
     "q": "What will Tom do tomorrow?",
     "a": [
      "Call his mother again",
      "He will call her again",
      "Call her again"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You could not reach a Turkish friend by phone yesterday. Write a message (6–8 sentences): say that you called, say why you are busy today, and arrange when to talk.",
   "sub": "Uses aramak with seni / beni and telefon etmek with sana / bana; says what happened yesterday and what you will do tomorrow.",
   "use": [
    "meşgul",
    "mesaj",
    "telefon etmek"
   ],
   "model": [
    "Merhaba Ayşe! Dün akşam seni aradım ama cevap vermedin. Sonra sana bir mesaj gönderdim. Bugün çok meşgul olacağım, çünkü önemli bir toplantım var. Eve de geç geleceğim. Bu yüzden yarın akşam sana telefon etmek istiyorum. Saat yedide evde olacak mısın? Evde olmazsan sen beni ara. Görüşürüz!",
    "Keeps the two patterns apart: seni aradım, but sana telefon etmek."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ne olursa olsun: even if, though, no matter what",
  "goal": "Set aside a possible objection and hold to your point with -se bile, -se de and ne … -rse … -sin.",
  "can": [
   "Say even if with -se bile: O gelmese bile, biz başlamak zorunda kalacağız",
   "Concede a fact with -se de / -sa da: iyi bir koşucu olmasa da",
   "Dismiss every possibility with a doubled verb: ne derse desin, kim gelirse gelsin"
  ],
  "words": [
   [
    "bile",
    "even",
    "adv"
   ],
   [
    "ne olursa olsun",
    "whatever happens, no matter what",
    "phrase"
   ],
   [
    "ne pahasına olursa olsun",
    "at any cost",
    "phrase"
   ],
   [
    "vazgeçmek",
    "to give up",
    "v"
   ],
   [
    "başarmak",
    "to achieve, to manage",
    "v"
   ],
   [
    "uğraşmak",
    "to try hard, to struggle",
    "v"
   ],
   [
    "hazırlıklı",
    "prepared, ready",
    "adj"
   ],
   [
    "güvenmek",
    "to trust (someone: -e / -a)",
    "v"
   ],
   [
    "fikir",
    "idea, opinion, mind (as in change one’s mind)",
    "n"
   ],
   [
    "gerçekleşmek",
    "to happen, to come true",
    "v"
   ],
   [
    "hayal etmek",
    "to dream of, to imagine",
    "v"
   ],
   [
    "merak etmek",
    "to wonder, to be curious",
    "v"
   ],
   [
    "yıldız",
    "star",
    "n"
   ],
   [
    "gezegen",
    "planet",
    "n"
   ]
  ],
  "grammar": {
   "title": "Dismissing an obstacle: -se bile, -se de and ne derse desin",
   "summary": "A conditional verb plus bile means even if: Bunu söylesen bile sana inanmıyorum. (Even if you say it, I don’t believe you.)",
   "body": [
    "**-se bile** names a possible obstacle and says it changes nothing: **O gelmese bile, biz başlamak zorunda kalacağız.** (Even if he doesn’t come, we’ll have to begin.) The personal ending comes before bile: **söylesen bile** (sen), **çalışsanız bile** (siz).",
    "The obstacle can also be a fact, and English then says “even though”: **Tom, artık evli olmasa bile, hâlâ evlilik yüzüğünü takıyor.** (Tom is still wearing his wedding ring, even though he’s not married anymore.)",
    "**-se de / -sa da** concedes something and turns to the point that counts, like “though”: **Jane iyi bir koşucu olmasa da, o çok hızlı yüzebilir.** (Though Jane is not a good runner, she can swim very fast.) Compare -mesine rağmen, which you already know.",
    "To dismiss every possibility, take a question word and say the verb twice: first with **-rse / -rsa**, then with the let-him form you know from gelsin. **Ne derse desin, fikrimi değiştirmeyeceğim.** (Whatever he may say, I won’t change my mind.) **Kim gelirse gelsin, evden uzakta olduğumu söyle.** (Whoever comes, say I am away from home.) With “I” the second verb ends in -ayım / -eyim: **Ne yaparsam yapayım Tom'u güldüremem.** (No matter what I do, I can’t make Tom laugh.)",
    "With an adjective use **ne kadar … olursa olsun**: **Ne kadar pahalı olursa olsun o eski saati satın alacağım.** (I’ll buy that old clock no matter how expensive it is.)"
   ],
   "ex": [
    [
     "Bunu söylesen bile sana inanmıyorum.",
     "Even if you say it, I don’t believe you."
    ],
    [
     "O gelmese bile, biz başlamak zorunda kalacağız.",
     "Even if he doesn’t come, we’ll have to begin."
    ],
    [
     "Jane iyi bir koşucu olmasa da, o çok hızlı yüzebilir.",
     "Though Jane is not a good runner, she can swim very fast."
    ],
    [
     "O ne söylerse söylesin ona güvenme.",
     "No matter what he says, don’t trust him."
    ],
    [
     "Ne kadar uğraşırsam uğraşayım, o öpücüğü unutamam.",
     "No matter how I try, I can’t forget that kiss."
    ],
    [
     "Ben, ne pahasına olursa olsun ona yardım etmeliyim.",
     "I must help her at any cost."
    ]
   ],
   "drills": [
    [
     "Say in Turkish with olmak twice and vazgeçmek: No matter what happens, I won’t give up.",
     [
      "Ne olursa olsun, vazgeçmeyeceğim."
     ]
    ],
    [
     "Say in Turkish with demek twice: Whatever he may say, I won’t change my mind.",
     [
      "Ne derse desin, fikrimi değiştirmeyeceğim."
     ]
    ],
    [
     "Say in Turkish with bile: Even if he doesn’t come, we’ll have to begin.",
     [
      "O gelmese bile, biz başlamak zorunda kalacağız.",
      "O gelmese bile başlamak zorunda kalacağız."
     ]
    ],
    [
     "Say in Turkish with bile, to a friend: Even if you say it, I don’t believe you.",
     [
      "Bunu söylesen bile sana inanmıyorum."
     ]
    ],
    [
     "Complete with two forms of gelmek: Kim ___, evden uzakta olduğumu söyle. (Whoever comes, say I am away from home.)",
     [
      "gelirse gelsin"
     ]
    ],
    [
     "Complete with two forms of yapmak: Ne ___ Tom'u güldüremem. (No matter what I do, I can’t make Tom laugh.)",
     [
      "yaparsam yapayım"
     ]
    ]
   ],
   "mistake": [
    "Ne derse, fikrimi değiştirmeyeceğim.",
    "Ne derse desin, fikrimi değiştirmeyeceğim.",
    "For “whatever he may say” the verb is said twice: derse desin."
   ]
  },
  "dialogue": {
   "title": "Vazgeçmeyeceğim",
   "lines": [
    [
     "A",
     "Hâlâ pazartesi günü Boston'a gitmeyi planlıyor musun?",
     "Are you still planning to go to Boston on Monday?"
    ],
    [
     "B",
     "Evet. Ne olursa olsun, vazgeçmeyeceğim.",
     "Yes. No matter what happens, I won’t give up."
    ],
    [
     "A",
     "Hava kötü olsa bile mi?",
     "Even if the weather is bad?"
    ],
    [
     "B",
     "Evet, hava kötü olsa bile. Ne gelirse gelsin hazırlıklı olmalıyız.",
     "Yes, even if the weather is bad. We ought to be ready for whatever comes."
    ],
    [
     "A",
     "Ama Tom gitmeni istemiyor.",
     "But Tom doesn’t want you to go."
    ],
    [
     "B",
     "Ne derse desin, fikrimi değiştirmeyeceğim.",
     "Whatever he may say, I won’t change my mind."
    ],
    [
     "A",
     "Tamam. Ne olursa olsun senin tarafında olacağım.",
     "All right. I’ll be by your side, no matter what."
    ],
    [
     "B",
     "Teşekkürler! Bunu duyduğuma sevindim.",
     "Thanks! I’m glad to hear that."
    ]
   ],
   "qs": [
    {
     "q": "Who is against the trip?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Does the weather change B’s plan?",
     "a": [
      "No",
      "No, B will go even if the weather is bad"
     ]
    },
    {
     "q": "Does A end by supporting B or opposing B?",
     "a": [
      "Supporting B",
      "Supporting",
      "A supports B"
     ]
    }
   ]
  },
  "text": {
   "title": "Başka bir yıldıza seyahat",
   "kind": "Article",
   "paras": [
    [
     "Birçok insan, insanların başka bir yıldıza seyahat edip başka dünyaları keşfedebilecekleri günü hayal ediyor, bazı insanlar orada ne olduğunu merak ediyor, bazıları uzaylıların veya diğer yaşamların başka bir gezegende varolabileceğine inanıyor.",
     "Many people dream of the day when humans can travel to another star and explore other worlds, some people wonder what's out there, some believe that aliens or other life may live on another planet."
    ],
    [
     "Fakat bu gerçekleşse bile muhtemelen çok uzun süre beklememiz gerekecek. Yıldızlar birbirinden o kadar uzak ki \"komşu\" olarak adlandırılan yıldızlar arasında trilyonlarca kilometre vardır.",
     "But, if this ever does happen probably won't happen for a very long time. The stars are so spread out that there are trillions of miles between stars that are \"neighbors\"."
    ],
    [
     "Belki bir gün torunlarınızın torunları yabancı bir gezegende durup eski atalarını merak ederler?",
     "Maybe one day, your great grandchildren will be standing atop an alien world wondering about their ancient ancestors?"
    ]
   ],
   "qs": [
    {
     "q": "What day do many people dream of?",
     "a": [
      "The day when humans can travel to another star",
      "Travelling to another star",
      "When humans can travel to another star"
     ]
    },
    {
     "q": "After “gerçekleşse bile”, what does the writer still expect?",
     "a": [
      "A very long wait",
      "We will have to wait a very long time",
      "Not for a very long time"
     ]
    },
    {
     "q": "Why is the journey so far off?",
     "a": [
      "The stars are very far apart",
      "The stars are trillions of kilometres apart",
      "Stars are so far from each other"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You have decided on something your family or friends doubt (a move, a new job, a hard exam). Write to one of them (100–150 words): name the objections and explain why they do not change your mind.",
   "sub": "Concedes at least one fact with -se de, dismisses one possibility with -se bile, and holds firm with a doubled verb such as ne derse desin.",
   "use": [
    "ne olursa olsun",
    "bile",
    "başarmak"
   ],
   "model": [
    "Sevgili anne, mektubunu okudum ve neden endişelendiğini anlıyorum. Bunun zor olduğunu ben de biliyorum. Ailem mutlu olmasa da, gelecek yıl Boston'da yaşamak istiyorum. Orada kimseyi tanımadığımı söylüyorsun. Bu doğru, ama hiç arkadaşım olmasa bile gideceğim, çünkü yeni insanlarla tanışmaktan korkmuyorum. Evet, şehir büyük ve hayat orada pahalı, ama küçük bir oda bana yeter. Üstelik İngilizcem her gün daha iyi olacak. Babam maaşımın az olacağını düşünüyor. Maaşım az olsa da, bu işte çok şey öğreneceğim. Tom ne derse desin, fikrimi değiştirmeyeceğim. Ne kadar zor olursa olsun, bunu başarmak istiyorum. Ne olursa olsun, vazgeçmeyeceğim. Ben artık çocuk değilim, lütfen bana güven. Seni her hafta arayacağım. Kızın Elif",
    "Moves from a conceded fact (olmasa da) to a possible setback (olmasa bile) to a flat refusal (ne olursa olsun)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Göz ardı edemeyiz: idioms with göz, el and baş",
  "goal": "Discuss a difficult decision with the fixed expressions Turkish builds on göz, el and baş, and hear the judgement each one carries.",
  "can": [
   "Tell apart göz ardı etmek, göz yummak and göz önünde tutmak",
   "Use each idiom with its ending: bunu göz ardı etmek, duruma göz yummak, sorunla başa çıkmak",
   "Open a judgement with … göz önüne alındığında"
  ],
  "words": [
   [
    "göz ardı etmek",
    "to ignore, to leave out of account",
    "v"
   ],
   [
    "göz yummak",
    "to tolerate, to turn a blind eye (to: -e / -a)",
    "v"
   ],
   [
    "göz önünde tutmak",
    "to take into consideration",
    "v"
   ],
   [
    "göz önüne alındığında",
    "considering, given",
    "phrase"
   ],
   [
    "gözden geçirmek",
    "to go over, to review",
    "v"
   ],
   [
    "göz atmak",
    "to take a look (at: -e / -a)",
    "v"
   ],
   [
    "göze almak",
    "to risk; (with cannot) to afford",
    "v"
   ],
   [
    "ele almak",
    "to deal with, to take up",
    "v"
   ],
   [
    "elimde değil",
    "I can’t help it",
    "phrase"
   ],
   [
    "başa çıkmak",
    "to cope (with: -le / -la)",
    "v"
   ],
   [
    "üstesinden gelmek",
    "to handle, to overcome",
    "v"
   ],
   [
    "karşı karşıya",
    "faced (with: -le / -la)",
    "phrase"
   ],
   [
    "sorumluluk",
    "responsibility",
    "n"
   ],
   [
    "şart",
    "condition, circumstance",
    "n"
   ],
   [
    "mevcut",
    "current, existing",
    "adj"
   ],
   [
    "nispeten",
    "relatively",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Idioms with göz, el and baş: the ending and the judgement",
   "summary": "The idiom fixes both the ending and the attitude: Bunu göz ardı edemeyiz (We can’t rule that out), but Bu duruma nasıl göz yumabilirsin? (How can you tolerate this state of affairs?)",
   "body": [
    "Three göz idioms, three attitudes. **göz önünde tutmak** gives something its weight: **O, annesinin tavsiyesini göz önünde tutmalıdır.** (She should take into consideration the advice of her mother.) **göz ardı etmek** leaves it out: **Tom'un hatasını göz ardı ettim.** (I ignored Tom’s mistake.) **göz yummak** tolerates it, so the question **Bu duruma nasıl göz yumabilirsin?** (How can you tolerate this state of affairs?) is a reproach.",
    "Leaving something out is not always a fault. In a report, **göz ardı edersek** openly sets a detail aside: **Şartların biraz farklı olduğunu göz ardı edersek, deneyimizin sonuçları Robinson'ınkiyle aynıydı.** (Ignoring the fact that the conditions were slightly different, the results of our experiment were identical with Robinson’s.)",
    "Learn the ending with the idiom. A direct object goes with göz ardı etmek, gözden geçirmek and ele almak: **Mevcut durumu nasıl ele alacağız?** (How do we deal with the current situation?) The “to” ending goes with göz yummak and göz atmak: **Sami dosyaya göz attı.** (Sami took a look at the file.) The “with” ending goes with başa çıkmak: **Tom sorunla nasıl başa çıktı?** (How did Tom cope with the problem?) And üstesinden gelmek takes the genitive: **Bu işin üstesinden gelemeyeceksin.** (You won’t be able to handle this job.)",
    "**göze almak** weighs a price. It can be a danger, **Bunu göze alalım.** (Let’s risk it.), or money, after an action in -mayı / -meyi: **Artık burada yaşamayı göze alamıyorum.** (I can’t afford to live here anymore.) **elimde değil** says that a reaction is stronger than you: **Onun için üzülmemek elimde değil.** (I can’t help feeling sorry for him.)",
    "To state what a judgement rests on, put it before **göz önüne alındığında**: **Saatin kaç olduğu göz önüne alındığında, süpermarket nispeten boştu.** (Considering what time it was, the supermarket was relatively empty.) The word nispeten keeps the claim relative: not empty, but empty for that hour."
   ],
   "ex": [
    [
     "Bu duruma nasıl göz yumabilirsin?",
     "How can you tolerate this state of affairs?"
    ],
    [
     "Tom'un hatasını göz ardı ettim.",
     "I ignored Tom’s mistake."
    ],
    [
     "O, annesinin tavsiyesini göz önünde tutmalıdır.",
     "She should take into consideration the advice of her mother."
    ],
    [
     "Saatin kaç olduğu göz önüne alındığında, süpermarket nispeten boştu.",
     "Considering what time it was, the supermarket was relatively empty."
    ],
    [
     "Bunun Tom'a olmasını göze alamayız.",
     "We can’t risk that happening to Tom."
    ],
    [
     "Onun için üzülmemek elimde değil.",
     "I can’t help feeling sorry for him."
    ]
   ],
   "drills": [
    [
     "Reproach a friend with göz yummak: How can you tolerate this state of affairs?",
     [
      "Bu duruma nasıl göz yumabilirsin?"
     ]
    ],
    [
     "Say in Turkish with ele almak: How do we deal with the current situation?",
     [
      "Mevcut durumu nasıl ele alacağız?"
     ]
    ],
    [
     "Say in Turkish with göz ardı etmek: I ignored Tom’s mistake.",
     [
      "Tom'un hatasını göz ardı ettim."
     ]
    ],
    [
     "Say in Turkish with elimde: I can’t help feeling sorry for him.",
     [
      "Onun için üzülmemek elimde değil."
     ]
    ],
    [
     "Complete with a göz phrase: Saatin kaç olduğu ___, süpermarket nispeten boştu. (Considering what time it was …)",
     [
      "göz önüne alındığında"
     ]
    ],
    [
     "Say in Turkish with göze almak: Let’s risk it.",
     [
      "Bunu göze alalım."
     ]
    ]
   ],
   "mistake": [
    "Bu durumu nasıl göz yumabilirsin?",
    "Bu duruma nasıl göz yumabilirsin?",
    "göz yummak takes the dative (duruma); göz ardı etmek is the one with a direct object (bunu göz ardı etmek)."
   ]
  },
  "dialogue": {
   "title": "Tom'un hatası",
   "lines": [
    [
     "A",
     "Şimdi rapora göz attım. Tom büyük bir hata yapmış.",
     "I’ve just taken a look at the report. It seems Tom has made a big mistake."
    ],
    [
     "B",
     "Evet. Bir ikilemle karşı karşıyayız. Mevcut durumu nasıl ele alacağız?",
     "Yes. We are facing a dilemma. How do we deal with the current situation?"
    ],
    [
     "A",
     "Bu onun ilk hatası. Belki göz ardı edebiliriz.",
     "This is his first mistake. Maybe we can ignore it."
    ],
    [
     "B",
     "Bu duruma nasıl göz yumabilirsin? Omuzlarımızda büyük bir sorumluluk var.",
     "How can you tolerate this state of affairs? A great responsibility lies on our shoulders."
    ],
    [
     "A",
     "Haklısın ama onun için üzülmemek elimde değil.",
     "You’re right, but I can’t help feeling sorry for him."
    ],
    [
     "B",
     "Seni anlıyorum. Ama bunun tekrar olmasını göze alamayız.",
     "I understand you. But we can’t risk this happening again."
    ],
    [
     "A",
     "Öyleyse önce Tom'la konuşalım, sonra raporu tekrar gözden geçirmelisin.",
     "Then let’s talk to Tom first; after that you should go over the report again."
    ],
    [
     "B",
     "Tamam. Bu iyi bir öneri.",
     "All right. This is a good suggestion."
    ]
   ],
   "qs": [
    {
     "q": "A says göz ardı edebiliriz. Which harsher idiom does B answer with?",
     "a": [
      "göz yummak",
      "göz yumabilirsin",
      "göz yummak (to tolerate)"
     ]
    },
    {
     "q": "Why is A inclined to be lenient?",
     "a": [
      "A feels sorry for Tom",
      "It is his first mistake",
      "It is Tom’s first mistake and A feels sorry for him"
     ]
    },
    {
     "q": "What will they do before reviewing the report?",
     "a": [
      "Talk to Tom",
      "They will talk to Tom",
      "Speak to Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "İddia etti, belirtti, doğruladı: how far to trust a claim",
  "goal": "Report what others say in a newspaper or academic style, and show with the verb how far the claim is supported.",
  "can": [
   "Choose between iddia etmek, öne sürmek, belirtmek and doğrulamak",
   "Move from … olduğunu iddia etti to the impersonal … olduğu bildirildi",
   "Attach a claim to a noun with -dığına dair and -dığı iddiası"
  ],
  "words": [
   [
    "iddia etmek",
    "to claim, to allege",
    "v"
   ],
   [
    "iddia",
    "claim",
    "n"
   ],
   [
    "öne sürmek",
    "to suggest, to put forward",
    "v"
   ],
   [
    "belirtmek",
    "to state, to make clear",
    "v"
   ],
   [
    "açıkça",
    "clearly, openly",
    "adv"
   ],
   [
    "doğrulamak",
    "to confirm, to affirm",
    "v"
   ],
   [
    "bildirildi",
    "was reported",
    "v"
   ],
   [
    "dair",
    "about, that … (after -e / -a)",
    "prep"
   ],
   [
    "kanıt",
    "evidence, proof",
    "n"
   ],
   [
    "çelişiyor",
    "contradicts (with -le / -la)",
    "v"
   ],
   [
    "kaynaklanan",
    "resulting (from: -den / -dan)",
    "adj"
   ],
   [
    "bilim insanı",
    "scientist",
    "n"
   ],
   [
    "yüzey",
    "surface",
    "n"
   ],
   [
    "yan etki",
    "side effect",
    "n"
   ],
   [
    "tüketici",
    "consumer",
    "n"
   ],
   [
    "hadise",
    "event, incident",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting verbs and their distance: iddia etmek, öne sürmek, belirtmek, bildirilmek",
   "summary": "The reporting verb tells the reader how far to trust the claim: Onlar bu ilacın güvenli olduğunu iddia ediyor. (They claim this medicine is safe.)",
   "body": [
    "**iddia etmek** leaves the claim with the person who makes it; the writer does not vouch for it: **Onlar bu ilacın güvenli olduğunu iddia ediyor.** (They claim this medicine is safe.) **belirtmek**, often with **açıkça**, presents a clear statement: **Tom ilgilenmediğini açıkça belirtti.** (Tom has made it clear that he wasn’t interested.)",
    "Research can be reported with **öne sürmek**, “suggest”, with the studies themselves as subject: **Bazı araştırmalar, küresel bir epidemiye yol açmadan hastalığın daha az ölümcül hale gelmesi gerektiğini öne sürüyor.** (Some studies suggest that the disease must become less lethal before it can cause a global epidemic.) **doğrulamak** is firmer, “affirm” or “verify”: **Herhangi biri onu doğrulayabilir mi?** (Can anyone verify that?)",
    "In the sentences with iddia etmek, belirtmek and öne sürmek the reported clause is an object and ends in the accusative: **olduğunu iddia ediyor**. When the reporter disappears and the verb is passive, the clause becomes the subject and loses that ending: **Tom'un kayıp olduğu bildirildi.** (Tom has been reported missing.) This is the pattern you met in -dığı düşünülüyor.",
    "Claims can also hang on a noun. **-dığına dair** links signs, complaints or a risk to their content: **Son zamanlarda, ekonominin hızla geliştiğine dair sinyaller bulunmaktadır.** (Recently, there have been signs that the economy is picking up steam.) **-dığı iddiası** is “the claim that …”: **Bu teori, ayda hiçbir jeolojik aktivite gerçekleşmediği iddiasıyla çelişiyor.** (This theory contradicts the claim that the moon is completely devoid of geologic activity.)",
    "Read closely for a claim that turns against its maker: **Ürünlerimizin iddia ettiğimiz kadar uzun ömürlü olmadığına dair tüketicilerden çok sayıda şikâyetler gelmektedir.** (There have been a lot of complaints from consumers that our products don’t last as long as we claim.) Here **iddia ettiğimiz kadar** makes the company’s own promise the thing in doubt."
   ],
   "ex": [
    [
     "Onlar bu ilacın güvenli olduğunu iddia ediyor.",
     "They claim this medicine is safe."
    ],
    [
     "Tom ilgilenmediğini açıkça belirtti.",
     "Tom has made it clear that he wasn’t interested."
    ],
    [
     "Tom UFO gördüğünü doğruladı.",
     "Tom affirmed that he saw a UFO."
    ],
    [
     "Tom'un kayıp olduğu bildirildi.",
     "Tom has been reported missing."
    ],
    [
     "Onun gelmeyeceğine dair bir risk var.",
     "There’s a risk that he won’t come."
    ],
    [
     "Bu teori, ayda hiçbir jeolojik aktivite gerçekleşmediği iddiasıyla çelişiyor.",
     "This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ]
   ],
   "drills": [
    [
     "Say in Turkish, leaving the claim with them (ilaç, güvenli): They claim this medicine is safe.",
     [
      "Onlar bu ilacın güvenli olduğunu iddia ediyor.",
      "Bu ilacın güvenli olduğunu iddia ediyorlar."
     ]
    ],
    [
     "Say in Turkish with bildirilmek: Tom has been reported missing.",
     [
      "Tom'un kayıp olduğu bildirildi."
     ]
    ],
    [
     "Say in Turkish with açıkça: Tom has made it clear that he wasn’t interested.",
     [
      "Tom ilgilenmediğini açıkça belirtti."
     ]
    ],
    [
     "Say in Turkish with dair: There’s a risk that he won’t come.",
     [
      "Onun gelmeyeceğine dair bir risk var."
     ]
    ],
    [
     "Say in Turkish with iddia etmek: Tom claimed that he passed the exam.",
     [
      "Tom sınavı geçtiğini iddia etti."
     ]
    ],
    [
     "Complete with a form of iddia: Bu teori, ayda hiçbir jeolojik aktivite gerçekleşmediği ___ çelişiyor. (This theory contradicts the claim that …)",
     [
      "iddiasıyla"
     ]
    ]
   ],
   "mistake": [
    "Tom'un kayıp olduğunu bildirildi.",
    "Tom'un kayıp olduğu bildirildi.",
    "With a passive reporting verb the clause is the subject, so it has no accusative ending: olduğu, not olduğunu."
   ]
  },
  "dialogue": {
   "title": "Bu ilaç güvenli mi?",
   "lines": [
    [
     "A",
     "Gazeteyi okudun mu? Şirket, yeni ilacın güvenli olduğunu iddia ediyor.",
     "Did you read the newspaper? The company claims that the new medicine is safe."
    ],
    [
     "B",
     "Evet, iddia ediyor. Ama kanıt var mı?",
     "Yes, it claims so. But is there any evidence?"
    ],
    [
     "A",
     "Rapora göre hiçbir yan etki bildirilmedi.",
     "According to the report, no side effects have been reported."
    ],
    [
     "B",
     "Bu, yan etki olmadığı anlamına gelmez.",
     "That doesn’t mean there are no side effects."
    ],
    [
     "A",
     "Doğru. Bazı doktorlar da ilacın tehlikeli olabileceğini öne sürüyor.",
     "True. Some doctors also suggest that the medicine may be dangerous."
    ],
    [
     "B",
     "Öyleyse bu, şirketin iddiasıyla çelişiyor.",
     "Then that contradicts the company’s claim."
    ],
    [
     "A",
     "Evet. Herhangi biri onu doğrulayabilir mi?",
     "Yes. Can anyone verify that?"
    ],
    [
     "B",
     "Henüz değil. Kısacası, gerçek hâlâ bilinmiyor.",
     "Not yet. In short, the truth is still unknown."
    ]
   ],
   "qs": [
    {
     "q": "What does B imply by repeating “Evet, iddia ediyor”?",
     "a": [
      "That a claim is not proof",
      "It is only a claim",
      "B doubts the claim"
     ]
    },
    {
     "q": "Why does “no side effects reported” not satisfy B?",
     "a": [
      "It doesn’t mean there are none",
      "Not reported does not mean there are none",
      "There may still be side effects"
     ]
    },
    {
     "q": "What do some doctors suggest?",
     "a": [
      "The medicine may be dangerous",
      "It may be dangerous"
     ]
    }
   ]
  },
  "text": {
   "title": "Ayın yüzeyi",
   "kind": "Article",
   "paras": [
    [
     "Bilim insanları, ay yüzeyinde oluşmuş olan, muhtemelen ayın çok yavaş biçimde küçülmesinden kaynaklanan ve lobat izleri adını verdikleri yer şekilleri keşfettiler.",
     "Scientists have discovered landforms littered across the moon's surface called lobate scarps that have apparently resulted from the moon's shrinking very slowly."
    ],
    [
     "Bu izlere ayın her tarafında rastlandı ve çok az bozulmuşa benziyorlar, bu da onları meydana getiren jeolojik hadiselerin epey yeni olduğunu gösteriyor.",
     "These scarps were found all over the moon and appear to be minimally weathered, indicating that the geologic events that created them were fairly recent."
    ],
    [
     "Bu teori, ayda hiçbir jeolojik aktivite gerçekleşmediği iddiasıyla çelişiyor.",
     "This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ]
   ],
   "qs": [
    {
     "q": "What have the landforms apparently resulted from?",
     "a": [
      "The moon shrinking very slowly",
      "The moon’s shrinking",
      "The moon is slowly shrinking"
     ]
    },
    {
     "q": "Which single Turkish word in the first sentence keeps that cause from being stated as certain?",
     "a": [
      "muhtemelen"
     ]
    },
    {
     "q": "In the second sentence “bu da” points back to the state of the scarps. What does that state indicate?",
     "a": [
      "The geologic events were fairly recent",
      "The events that created them were recent",
      "They are fairly recent"
     ]
    },
    {
     "q": "Which earlier claim does the theory contradict?",
     "a": [
      "That the moon has no geologic activity",
      "That there is no geologic activity on the moon",
      "The moon is devoid of geologic activity"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Neyse ki kısaydı: stance, tact and understatement",
  "goal": "Comment on your own statements, grant a point before limiting it, and criticise without saying the harsh word.",
  "can": [
   "Frame a statement with neyse ki, açıkçası or dürüst olmak gerekirse",
   "Grant and then limit a point with şüphesiz … fakat",
   "Soften criticism with pek … değil and o kadar da … değil"
  ],
  "words": [
   [
    "neyse ki",
    "luckily, fortunately",
    "adv"
   ],
   [
    "ne yazık ki",
    "unfortunately",
    "adv"
   ],
   [
    "şüphesiz",
    "without doubt, to be sure",
    "adv"
   ],
   [
    "açıkçası",
    "frankly; obviously",
    "adv"
   ],
   [
    "dürüst olmak gerekirse",
    "to be honest",
    "phrase"
   ],
   [
    "doğruyu söylemek gerekirse",
    "to tell the truth",
    "phrase"
   ],
   [
    "bildiğim kadarıyla",
    "as far as I know",
    "phrase"
   ],
   [
    "kabul etmeliyim ki",
    "I must admit that",
    "phrase"
   ],
   [
    "belli ki",
    "obviously",
    "adv"
   ],
   [
    "pek",
    "(with a negative) not very",
    "adv"
   ],
   [
    "olası",
    "likely, probable",
    "adj"
   ],
   [
    "sanılanın aksine",
    "contrary to popular belief",
    "phrase"
   ],
   [
    "ulaşım",
    "transportation",
    "n"
   ],
   [
    "davranış",
    "behaviour",
    "n"
   ],
   [
    "böylelikle",
    "thus, in this way",
    "adv"
   ],
   [
    "istikrarlı",
    "stable, consistent",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Stance markers and understatement: neyse ki, şüphesiz … fakat, pek … değil",
   "summary": "A short frame tells the listener how to take the sentence: Neyse ki kimse vurulmadı. (Luckily nobody got shot.)",
   "body": [
    "Two frames judge the news itself: **neyse ki** welcomes it and **ne yazık ki** regrets it. **Neyse ki kimse vurulmadı.** (Luckily nobody got shot.) **Ne yazık ki, o söylenti doğru.** (Unfortunately, that rumor is true.)",
    "Other frames speak about your own honesty or knowledge. **dürüst olmak gerekirse** and **doğruyu söylemek gerekirse** announce something you might have kept back: **Doğruyu söylemek gerekirse onu zamanında bitiremedim.** (To tell the truth, I couldn’t finish it in time.) **bildiğim kadarıyla** limits the claim to what you know: **Bildiğim kadarıyla, bu son baskıdır.** (As far as I know, this is the latest edition.) Take care with **açıkçası**: it can be “frankly”, as in **Açıkçası, ben senin düşünceni beğenmiyorum.** (Frankly, I don’t like your idea.), or “clearly”, as in **Açıkçası bu bir dolandırıcılık.** (Clearly, it’s a fraud.)",
    "After **kabul etmeliyim ki** comes an ordinary full sentence, with no -dığını: **Kabul etmeliyim ki Tom güçlü.** (I must admit that Tom is strong.)",
    "**şüphesiz** can grant a point only to limit it. In **O iyi bir insan, şüphesiz, fakat çok akıllı değil.** (He is a nice person, to be sure, but not very clever.) the praise prepares the criticism, and the weight falls after fakat.",
    "Understatement denies the good word instead of using the bad one. **Tom'un Mary'ye yaptığı şey pek hoş değildi.** (What Tom did to Mary wasn’t very nice.) **Takımımızın kazanması pek olası değil.** (It’s unlikely that our team will win.) In the other direction, **o kadar da** takes the edge off a fear: **Aslında o kadar da kötü değil.** (It’s really not so bad.)"
   ],
   "ex": [
    [
     "Neyse ki kimse vurulmadı.",
     "Luckily nobody got shot."
    ],
    [
     "Doğruyu söylemek gerekirse onu zamanında bitiremedim.",
     "To tell the truth, I couldn’t finish it in time."
    ],
    [
     "Kabul etmeliyim ki Tom güçlü.",
     "I must admit that Tom is strong."
    ],
    [
     "O iyi bir insan, şüphesiz, fakat çok akıllı değil.",
     "He is a nice person, to be sure, but not very clever."
    ],
    [
     "Tom'un Mary'ye yaptığı şey pek hoş değildi.",
     "What Tom did to Mary wasn’t very nice."
    ],
    [
     "Türkiye'nin başkenti sanılanın aksine İstanbul değil, Ankara'dır.",
     "Contrary to popular belief, the capital of Türkiye is Ankara, not Istanbul."
    ]
   ],
   "drills": [
    [
     "Say in Turkish, welcoming the news (vurulmak = to get shot): Luckily nobody got shot.",
     [
      "Neyse ki kimse vurulmadı."
     ]
    ],
    [
     "Say in Turkish with ki: I must admit that Tom is strong.",
     [
      "Kabul etmeliyim ki Tom güçlü."
     ]
    ],
    [
     "Say in Turkish with pek and olası: It’s unlikely that our team will win.",
     [
      "Takımımızın kazanması pek olası değil."
     ]
    ],
    [
     "Say in Turkish with şüphesiz and fakat: He is a nice person, to be sure, but not very clever.",
     [
      "O iyi bir insan, şüphesiz, fakat çok akıllı değil."
     ]
    ],
    [
     "Say in Turkish with bildiğim (baskı = edition): As far as I know, this is the latest edition.",
     [
      "Bildiğim kadarıyla, bu son baskıdır."
     ]
    ],
    [
     "Say in Turkish with yazık (söylenti = rumor): Unfortunately, that rumor is true.",
     [
      "Ne yazık ki, o söylenti doğru.",
      "Ne yazık ki o söylenti doğru."
     ]
    ]
   ],
   "mistake": [
    "Kabul etmeliyim ki Tom'un güçlü olduğunu.",
    "Kabul etmeliyim ki Tom güçlü.",
    "After ki comes a complete sentence, not a clause in -dığını."
   ]
  },
  "dialogue": {
   "title": "Tom'un konuşması",
   "lines": [
    [
     "A",
     "Tom'un konuşmasını nasıl buldun?",
     "What did you think of Tom’s speech?"
    ],
    [
     "B",
     "Dürüst olmak gerekirse, pek ilginç değildi.",
     "To be honest, it wasn’t very interesting."
    ],
    [
     "A",
     "Tom çok çalıştı, şüphesiz, fakat kimse onu dinlemiyordu.",
     "Tom worked very hard, to be sure, but nobody was listening to him."
    ],
    [
     "B",
     "Kabul etmeliyim ki ben de dinlemek istemedim.",
     "I must admit that I didn’t want to listen either."
    ],
    [
     "A",
     "Neyse ki kısaydı.",
     "Luckily, it was short."
    ],
    [
     "B",
     "Tom buraya geliyor. Ona ne söyleyeceksin?",
     "Tom is coming over here. What are you going to say to him?"
    ],
    [
     "A",
     "\"O kadar da kötü değildi\" diyeceğim.",
     "I’ll say, “It wasn’t that bad.”"
    ],
    [
     "B",
     "Belli ki onu mutlu etmek istemiyorsun!",
     "Obviously you don’t want to make him happy!"
    ]
   ],
   "qs": [
    {
     "q": "What do A and B both really think of the speech?",
     "a": [
      "It was boring",
      "It was not interesting",
      "They found it boring"
     ]
    },
    {
     "q": "What does “Neyse ki kısaydı” imply without saying it?",
     "a": [
      "The only good thing was that it was short",
      "A longer speech would have been worse",
      "The speech was boring"
     ]
    },
    {
     "q": "Why does B tease A at the end?",
     "a": [
      "“Not that bad” is hardly a compliment",
      "“It wasn’t that bad” will not please Tom",
      "The comment is not real praise"
     ]
    }
   ]
  },
  "text": {
   "title": "Ulaşım sistemleri ve şikayetler",
   "kind": "Article",
   "paras": [
    [
     "Herkes toplumun bir parçası ve ulaşım sistemlerini kullanıyor. Neredeyse herkes ulaşım sistemlerinden şikayet ediyor. Neden ulaşım sistemleri böylesine şikayetleri alıyor, neden bunlar günlük bazda başarısız? Ulaşım mühendisleri beceriksiz mi? Yoksa daha temel bir sorun mu var?",
     "Everyone participates in society and uses transportation systems. Almost everyone complains about transportation systems. Why do transportation systems engender such complaints, why do they fail on a daily basis? Are transportation engineers just incompetent? Or is something more fundamental going on?"
    ],
    [
     "Trafik Akışı, bireysel sürücülerin ve araçların iki nokta arasındaki hareketlerinin ve birbirleriyle kurdukları etkileşimlerin araştırılmasıdır. Maalesef, trafik akışı üzerinde çalışmak zordur çünkü sürücü davranışı yüzde yüz doğrulukla tahmin edilemeyebilir.",
     "Traffic Flow is the study of the movement of individual drivers and vehicles between two points and the interactions they make with one another. Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Neyse ki, sürücüler makul surette istikrarlı bir aralıkta davranma eğilimi gösterir; böylelikle, trafik akışları kabul edilebilir bir tutarlılığa sahip olma eğilimi gösterir ve kabaca matematiksel olarak betimlenebilir.",
     "Fortunately, drivers tend to behave within a reasonably consistent range; thus, traffic streams tend to have some reasonable consistency and can be roughly represented mathematically."
    ]
   ],
   "qs": [
    {
     "q": "The writer asks whether engineers are incompetent. What alternative does the question with “yoksa” hint at?",
     "a": [
      "A more fundamental problem",
      "Something more fundamental is going on",
      "There is a more basic problem"
     ]
    },
    {
     "q": "What fact does “maalesef” regret?",
     "a": [
      "Studying traffic flow is difficult",
      "Traffic flow is difficult to study",
      "Driver behaviour cannot be predicted with certainty"
     ]
    },
    {
     "q": "What good news does “neyse ki” introduce?",
     "a": [
      "Drivers tend to behave consistently",
      "Drivers behave within a reasonably consistent range",
      "Driver behaviour is fairly consistent"
     ]
    },
    {
     "q": "What does “böylelikle” lead to: what can be done with traffic streams?",
     "a": [
      "They can be roughly represented mathematically",
      "They can be roughly described mathematically",
      "Represent them mathematically"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion piece (120–150 words) on public transport in your town. Be fair but critical: frame your judgements, grant one point before limiting it, and understate at least one criticism.",
   "sub": "Uses at least three stance frames with different jobs (judging the news, honesty, limits of knowledge), one şüphesiz … fakat and one pek … değil.",
   "use": [
    "ulaşım",
    "şüphesiz",
    "neyse ki"
   ],
   "model": [
    "Dürüst olmak gerekirse, şehrimizde ulaşım kolay değil. Otobüsler şüphesiz ucuz, fakat pek hızlı değil. Sabahları merkeze gitmek bazen bir saat sürüyor. Ne yazık ki birçok insan bu yüzden işe geç kalıyor. Neyse ki yeni trenler var ve bildiğim kadarıyla genellikle zamanında geliyorlar. Ancak istasyon birçok mahalleden uzak; oraya gitmek için yine otobüse binmek gerekiyor. Belediyenin hiçbir şey yapmadığını söylemek doğru olmaz, çünkü geçen yıl yeni otobüsler alındı. Yine de akşam dokuzdan sonra otobüs beklemek, nasıl desem, biraz sabır istiyor. Kabul etmeliyim ki ben de bazen arabayla gidiyorum ve trafiği daha da kötü yapıyorum. Bence çözüm o kadar zor değil: Otobüsler için ayrı bir yol yapılmalı ve geceleri daha çok otobüs olmalı. Her şey bir günde değişmez, ama bu sorunu göz ardı edemeyiz.",
    "Each frame does its own job: candour, a granted point, regret, relief, the limits of knowledge, an admission; biraz sabır istiyor understates the criticism of the evening buses. The town and its transport are invented for the exercise."
   ]
  }
 }
]);
