import { advBlock } from './_adv.js';

// Turkish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TR = advBlock('tr', 29, [
 {
  "level": "B1",
  "title": "Placing events on a timeline",
  "goal": "Order a short account by distinguishing a recent beginning, an elapsed interval and a final outcome.",
  "can": [
   "Use az önce to locate a recent event.",
   "Use on dakika sonra to express an elapsed interval.",
   "Use nihayet and sonunda to mark an eventual outcome."
  ],
  "words": [
   [
    "az önce",
    "just now",
    "adv"
   ],
   [
    "yağmaya başladı",
    "began to fall, of snow",
    "phrase"
   ],
   [
    "kapıdan",
    "through the door",
    "n"
   ],
   [
    "geçti",
    "passed",
    "v"
   ],
   [
    "on dakika sonra",
    "after ten minutes",
    "phrase"
   ],
   [
    "yakıtı",
    "its fuel",
    "n"
   ],
   [
    "bitti",
    "ran out; ended",
    "v"
   ],
   [
    "uzaklaştı",
    "walked away",
    "v"
   ],
   [
    "nihayet",
    "finally",
    "adv"
   ],
   [
    "sonunda",
    "finally; in the end",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Recent events, intervals and eventual outcomes",
   "summary": "On dakika sonra arabamızın yakıtı bitti. means Our car ran out of fuel after ten minutes and explicitly measures the interval.",
   "body": [
    "Build a timeline by separating the event from its time expression. In **Az önce kar yağmaya başladı.**, **az önce** places the beginning just before the moment of speaking. The sentence does not give a clock time. Use it when the listener needs to know how recent the event is, rather than how long it lasted.",
    "An elapsed interval needs a reference point in the story. **On dakika sonra arabamızın yakıtı bitti.** gives a ten-minute gap before the fuel ran out. The surrounding account must establish what happened ten minutes earlier. Here **sonra** follows the duration, consistent with the documented postpositional character of Turkish. Do not translate this phrase as ten minutes ago.",
    "An ending can be presented as an awaited result. In **Yardım nihayet geldi.**, **nihayet** highlights the eventual arrival of help; **Tom sonunda döndü.** similarly closes an episode with a return. Neither sentence specifies the length of the wait. The elapsed interval in the previous example supplies a measurement; these expressions supply the narrative endpoint.",
    "Keep sequence and cause separate. **Sami o kapıdan geçti.** describes a movement but contains no time link; **Tom yakında uzaklaştı.** is supplied with the reading that Tom soon walked away. Placing these sentences next to one another can create a sequence in a story, but it does not establish why either person moved. Prefer the explicit interval example when exact timing matters."
   ],
   "ex": [
    [
     "Az önce kar yağmaya başladı.",
     "It began snowing just now."
    ],
    [
     "Sami o kapıdan geçti.",
     "Sami walked through that door."
    ],
    [
     "On dakika sonra arabamızın yakıtı bitti.",
     "Our car ran out of fuel after ten minutes."
    ],
    [
     "Tom yakında uzaklaştı.",
     "Tom soon walked away."
    ],
    [
     "Yardım nihayet geldi.",
     "Help finally arrived."
    ],
    [
     "Tom sonunda döndü.",
     "Tom is finally back."
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: It began snowing just now.",
     [
      "Az önce kar yağmaya başladı."
     ]
    ],
    [
     "Use the example wording to say: Sami walked through that door.",
     [
      "Sami o kapıdan geçti."
     ]
    ],
    [
     "Use the example wording to say: Our car ran out of fuel after ten minutes.",
     [
      "On dakika sonra arabamızın yakıtı bitti."
     ]
    ],
    [
     "Use the example wording to say: Tom soon walked away.",
     [
      "Tom yakında uzaklaştı."
     ]
    ],
    [
     "Use the example wording to say: Help finally arrived.",
     [
      "Yardım nihayet geldi."
     ]
    ],
    [
     "Use the example wording to say: Tom is finally back.",
     [
      "Tom sonunda döndü."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Waiting for help",
   "lines": [
    [
     "A",
     "Az önce kar yağmaya başladı.",
     "It began snowing just now."
    ],
    [
     "B",
     "Orası çok karanlık.",
     "It is very dark there."
    ],
    [
     "A",
     "On dakika sonra arabamızın yakıtı bitti.",
     "Our car ran out of fuel after ten minutes."
    ],
    [
     "B",
     "Yapabileceğimiz bir şey yok mu?",
     "Is there nothing we can do?"
    ],
    [
     "A",
     "Yardım nihayet geldi.",
     "Help finally arrived."
    ],
    [
     "B",
     "Tom sonunda döndü.",
     "Tom is finally back."
    ]
   ],
   "qs": [
    {
     "q": "How long passed before the car ran out of fuel?",
     "a": [
      "Ten minutes."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Comparisons and limits",
  "goal": "Distinguish a maximum, an intensified comparison and a measured limit.",
  "can": [
   "Interpret en büyüğüdür and en alçak noktası as superlatives.",
   "Distinguish çok daha zengin from aydan daha fazla.",
   "Interpret kadar as a degree threshold in the given example."
  ],
  "words": [
   [
    "en büyüğüdür",
    "is the largest",
    "phrase"
   ],
   [
    "en alçak noktası",
    "its lowest point",
    "phrase"
   ],
   [
    "çoğu insanın",
    "of most people",
    "phrase"
   ],
   [
    "çok daha zengin",
    "much richer",
    "phrase"
   ],
   [
    "inanacak kadar",
    "enough to believe",
    "phrase"
   ],
   [
    "aptaldı",
    "was foolish",
    "adj"
   ],
   [
    "kasabaya",
    "to the town",
    "n"
   ],
   [
    "sadece",
    "only",
    "adv"
   ],
   [
    "iki mil mesafede",
    "two miles away",
    "phrase"
   ],
   [
    "bir aydan daha fazla",
    "more than a month",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Superlatives, greater degree and thresholds",
   "summary": "Bu en büyüğüdür. means This is the largest and identifies the maximum within a relevant set.",
   "body": [
    "A superlative selects an extreme within a group understood from context. **Bu en büyüğüdür.** identifies the largest item without naming the group. In **Mississippi'nin en alçak noktası nedir?**, **en alçak noktası** identifies the lowest point and the place name supplies the geographical scope. The adjective precedes the noun in this phrase, matching the documented adjective–noun order.",
    "A comparison can challenge an expectation rather than compare two named people. **Tom, çoğu insanın olduğunu düşündüğünden çok daha zengin.** says that Tom exceeds what most people think. Focus on **çok daha zengin**: the difference is substantial. This sentence does not claim that Tom is the richest person in a group. Treat the longer clause as the supplied comparison frame, without building a new relative-clause lesson.",
    "Measured comparisons need close attention to the boundary. **Soğuk algınlığımı atlatmam bir aydan daha fazla süremi aldı.** places recovery beyond one month. By contrast, **Kasabaya sadece iki mil mesafede.** gives a two-mile distance and presents it as small through **sadece**. Only describes the speaker's evaluation; it does not change the number.",
    "Degree can also be related to an action. **Ona inanacak kadar aptaldı.** presents believing someone as evidence of sufficient foolishness. Learn **inanacak kadar** as the attested threshold phrase here. It measures degree through an outcome, while **en büyüğüdür** selects a maximum and **daha fazla** exceeds a stated amount. These are different comparison jobs."
   ],
   "ex": [
    [
     "Bu en büyüğüdür.",
     "This is the largest."
    ],
    [
     "Mississippi'nin en alçak noktası nedir?",
     "What is the lowest point in Mississippi?"
    ],
    [
     "Tom, çoğu insanın olduğunu düşündüğünden çok daha zengin.",
     "Tom is much richer than most people think he is."
    ],
    [
     "Ona inanacak kadar aptaldı.",
     "He was foolish enough to believe her."
    ],
    [
     "Kasabaya sadece iki mil mesafede.",
     "It is only two miles from the town."
    ],
    [
     "Soğuk algınlığımı atlatmam bir aydan daha fazla süremi aldı.",
     "It took me more than a month to get over my cold."
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: This is the largest.",
     [
      "Bu en büyüğüdür."
     ]
    ],
    [
     "Use the example wording to say: What is the lowest point in Mississippi?",
     [
      "Mississippi'nin en alçak noktası nedir?"
     ]
    ],
    [
     "Use the example wording to say: Tom is much richer than most people think he is.",
     [
      "Tom, çoğu insanın olduğunu düşündüğünden çok daha zengin."
     ]
    ],
    [
     "Use the example wording to say: He was foolish enough to believe her.",
     [
      "Ona inanacak kadar aptaldı."
     ]
    ],
    [
     "Use the example wording to say: It is only two miles from the town.",
     [
      "Kasabaya sadece iki mil mesafede."
     ]
    ],
    [
     "Use the example wording to say: It took me more than a month to get over my cold.",
     [
      "Soğuk algınlığımı atlatmam bir aydan daha fazla süremi aldı."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Choosing a large venue",
   "lines": [
    [
     "A",
     "Bu en büyüğüdür.",
     "This is the largest."
    ],
    [
     "B",
     "Kasabaya ne kadar mesafede?",
     "How far is it from the town?"
    ],
    [
     "A",
     "Kasabaya sadece iki mil mesafede.",
     "It is only two miles from the town."
    ],
    [
     "B",
     "Başka bir seçeneğim var.",
     "I have another option."
    ],
    [
     "A",
     "O ne kadar büyük?",
     "How big is it?"
    ],
    [
     "B",
     "Bu en büyüğüdür.",
     "This is the largest."
    ]
   ],
   "qs": [
    {
     "q": "What distance is given for the venue?",
     "a": [
      "Two miles from the town."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Taking stock of experience",
  "goal": "Ask about accumulated experience and describe an outcome relevant now.",
  "can": [
   "Use şu ana kadar to set a cumulative time boundary.",
   "Use herhangi bir deneyimi var mı to ask about experience.",
   "Distinguish sona erdi, bir hafta oldu and yeterince gördük when reviewing results."
  ],
  "words": [
   [
    "kabul ettim",
    "I accepted",
    "phrase"
   ],
   [
    "bir hafta oldu",
    "it has been a week",
    "phrase"
   ],
   [
    "sona erdi",
    "has ended",
    "phrase"
   ],
   [
    "yeterince",
    "enough",
    "adv"
   ],
   [
    "gördük",
    "we saw; we have seen",
    "v"
   ],
   [
    "şu ana kadar",
    "so far",
    "adv"
   ],
   [
    "kaç tane",
    "how many",
    "phrase"
   ],
   [
    "bilgisayarın",
    "your computer",
    "n"
   ],
   [
    "herhangi bir",
    "any",
    "phrase"
   ],
   [
    "deneyimi",
    "his or her experience",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experience, elapsed time and present relevance",
   "summary": "Şu ana kadar kaç tane bilgisayarın oldu? means How many computers have you had so far? and asks for a cumulative total.",
   "body": [
    "English often uses have plus a participle when a past event matters now. **Ben bunu kabul ettim.** is supplied as I have accepted it, and **Yaz sona erdi.** as Summer has ended. These examples do not establish a separate Turkish equivalent of every English perfect construction. Interpret the completed event and its relevance in context instead of adding an English-style auxiliary.",
    "To ask for accumulated experience, make the time boundary explicit. **Şu ana kadar kaç tane bilgisayarın oldu?** counts computers up to now. **Şu ana kadar** establishes the span, while **kaç tane** requests a number. This differs from **Tom'un herhangi bir deneyimi var mı?**, which asks whether experience exists at all, without requiring a count.",
    "Elapsed time is not itself an event count. **Bir hafta oldu.** says that a week has passed since a contextually understood starting point. **Yaz sona erdi.** instead identifies a completed period. A useful review can give both the endpoint and the time since it, provided the surrounding sentences make the relationship clear.",
    "A result may support a decision without supplying a number. **Yeterince gördük.** says that the amount seen is sufficient for the current purpose. It does not mean that everything has been seen. Pairing it with **Ben bunu kabul ettim.** can move an account from evidence to a decision, but the listener still needs context to know what was accepted."
   ],
   "ex": [
    [
     "Ben bunu kabul ettim.",
     "I have accepted it."
    ],
    [
     "Bir hafta oldu.",
     "It has been a week."
    ],
    [
     "Yaz sona erdi.",
     "Summer has ended."
    ],
    [
     "Yeterince gördük.",
     "We have seen enough."
    ],
    [
     "Şu ana kadar kaç tane bilgisayarın oldu?",
     "How many computers have you had so far?"
    ],
    [
     "Tom'un herhangi bir deneyimi var mı?",
     "Does Tom have any experience?"
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: I have accepted it.",
     [
      "Ben bunu kabul ettim."
     ]
    ],
    [
     "Use the example wording to say: It has been a week.",
     [
      "Bir hafta oldu."
     ]
    ],
    [
     "Use the example wording to say: Summer has ended.",
     [
      "Yaz sona erdi."
     ]
    ],
    [
     "Use the example wording to say: We have seen enough.",
     [
      "Yeterince gördük."
     ]
    ],
    [
     "Use the example wording to say: How many computers have you had so far?",
     [
      "Şu ana kadar kaç tane bilgisayarın oldu?"
     ]
    ],
    [
     "Use the example wording to say: Does Tom have any experience?",
     [
      "Tom'un herhangi bir deneyimi var mı?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reviewing a summer placement",
   "lines": [
    [
     "A",
     "Tom'un herhangi bir deneyimi var mı?",
     "Does Tom have any experience?"
    ],
    [
     "B",
     "Bir hafta oldu.",
     "It has been a week."
    ],
    [
     "A",
     "Yeterince gördük.",
     "We have seen enough."
    ],
    [
     "B",
     "Başka bir seçeneğim var.",
     "I have another option."
    ],
    [
     "A",
     "Ben bunu kabul ettim.",
     "I have accepted it."
    ],
    [
     "B",
     "Cevabını bekliyorum.",
     "I am waiting for your reply."
    ]
   ],
   "qs": [
    {
     "q": "Does the answer give a detailed list of Tom's experience?",
     "a": [
      "No; it gives only an elapsed week."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word review of a summer placement or trial period. Explain what has ended, how much time has passed, what experience matters and whether you have enough evidence for a decision.",
   "sub": "Give a clear time boundary, distinguish a duration from a count, and connect the evidence to an explicit decision.",
   "use": [
    "sona erdi",
    "yeterince",
    "kabul ettim"
   ],
   "model": [
    "Yaz sona erdi ve benim stajım da bitti. Son iş günümden bu yana bir hafta oldu. Üç ay boyunca küçük bir şirkette çalıştım. İlk günler zordu, çünkü kimseyi tanımıyordum. Sonra iki kez önemli bir toplantıya katıldım ve çok şey öğrendim. Bence en önemli tecrübe müşterilerle konuşmaktı. Onları sabırla dinlemeyi ve her soruya açık bir cevap vermeyi öğrendim. Şirketi ve işi yeterince gördüm. Artık karar verebilirim: Müdür bana iş teklif etti, ben de bunu kabul ettim. Ona ne zaman başlayacağımı sordum. Şimdi cevabını bekliyorum.",
    "The model moves from an endpoint and elapsed time (bir hafta oldu) through a duration (üç ay boyunca) and a count (iki kez) to sufficient evidence, a decision and a pending reply."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping a referent in view",
  "goal": "Track people, objects and whole events across a paragraph without introducing ambiguous reference.",
  "can": [
   "Track bu, bundan and o across adjacent sentences.",
   "Resolve onun from context without assigning grammatical gender.",
   "Identify the missing contextual referent in neyi hatırlatıyor and ne içerir."
  ],
  "words": [
   [
    "kamerasını",
    "his or her camera, as object",
    "n"
   ],
   [
    "koştu",
    "ran",
    "v"
   ],
   [
    "resim",
    "picture",
    "n"
   ],
   [
    "tarafından",
    "by, marking an agent",
    "prep"
   ],
   [
    "çekildi",
    "was taken, of a photograph",
    "v"
   ],
   [
    "hatırlatıyor",
    "reminds",
    "v"
   ],
   [
    "konuşması",
    "his or her speech",
    "n"
   ],
   [
    "mükemmeldi",
    "was excellent",
    "adj"
   ],
   [
    "baştan sona",
    "from beginning to end",
    "adv"
   ],
   [
    "zevk aldım",
    "I enjoyed",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reference chains and recoverable context",
   "summary": "Bu sana neyi hatırlatıyor? means What does this remind you of? and requires an identifiable referent for this.",
   "body": [
    "Cohesion depends on a listener being able to recover what a short expression refers to. **Tom kamerasını almak için koştu.** supplies both a person and an object; **Bu resim Tom tarafından çekildi.** then names a picture explicitly. The picture is a new object related to the camera, not another name for the camera itself. Repeating a specific noun can therefore improve continuity rather than make the prose clumsy.",
    "After an object has been identified, **Bu sana neyi hatırlatıyor?** can point back to it with **bu**. In isolation, however, the same sentence could accompany a gesture toward something else. Likewise, **O ne içerir?** does not identify its own subject. Establish a referent before using either question in a paragraph; proximity alone is not proof when several possible objects are present.",
    "Reference can encompass an experience rather than a concrete object. **Ben bundan baştan sona zevk aldım.** evaluates something experienced from beginning to end. After an account of a speech, **bundan** can refer to listening to that speech. After a different account, it can refer to that experience instead. The sentence gives an evaluation; its surrounding discourse supplies the evaluated material.",
    "Pronouns do not settle gender in Turkish. The documented absence of gender distinctions in pronouns is visible in **Onun konuşması mükemmeldi.**: English may require his or her, but **onun** alone does not choose between them. When both Tom and Mary have spoken, naming the intended speaker is safer than asking this possessive form to distinguish them. Cohesion requires recoverable identity, not merely grammatical agreement."
   ],
   "ex": [
    [
     "Tom kamerasını almak için koştu.",
     "Tom ran to get his camera."
    ],
    [
     "Bu resim Tom tarafından çekildi.",
     "This picture was taken by Tom."
    ],
    [
     "Bu sana neyi hatırlatıyor?",
     "What does this remind you of?"
    ],
    [
     "Onun konuşması mükemmeldi.",
     "His or her speech was excellent."
    ],
    [
     "Ben bundan baştan sona zevk aldım.",
     "I enjoyed this from beginning to end."
    ],
    [
     "O ne içerir?",
     "What does it contain?"
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: Tom ran to get his camera.",
     [
      "Tom kamerasını almak için koştu."
     ]
    ],
    [
     "Use the example wording to say: This picture was taken by Tom.",
     [
      "Bu resim Tom tarafından çekildi."
     ]
    ],
    [
     "Use the example wording to say: What does this remind you of?",
     [
      "Bu sana neyi hatırlatıyor?"
     ]
    ],
    [
     "Use the example wording to say: His or her speech was excellent.",
     [
      "Onun konuşması mükemmeldi."
     ]
    ],
    [
     "Use the example wording to say: I enjoyed this from beginning to end.",
     [
      "Ben bundan baştan sona zevk aldım."
     ]
    ],
    [
     "Use the example wording to say: What does it contain?",
     [
      "O ne içerir?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking back at a performance",
   "lines": [
    [
     "A",
     "Bu resim Tom tarafından çekildi.",
     "This picture was taken by Tom."
    ],
    [
     "B",
     "Bu sana neyi hatırlatıyor?",
     "What does this remind you of?"
    ],
    [
     "A",
     "Tom ve ben en son buraya geldiğimizden beri birçok şey değişti.",
     "A lot has changed since Tom and I last came here."
    ],
    [
     "B",
     "Onun konuşması mükemmeldi.",
     "His speech was excellent."
    ],
    [
     "A",
     "Ben bundan baştan sona zevk aldım.",
     "I enjoyed this from beginning to end."
    ],
    [
     "B",
     "O gerçekten dilleri sever.",
     "He really likes languages."
    ]
   ],
   "qs": [
    {
     "q": "Which person is explicitly named as the photographer?",
     "a": [
      "Tom."
     ]
    }
   ]
  },
  "text": {
   "title": "A picture and a memory",
   "kind": "Story",
   "paras": [
    [
     "Tom kamerasını almak için koştu. Bu resim Tom tarafından çekildi.",
     "Tom ran to get his camera. This picture was taken by Tom."
    ],
    [
     "Onun konuşması mükemmeldi. Ben bundan baştan sona zevk aldım.",
     "His speech was excellent. I enjoyed it from beginning to end."
    ],
    [
     "Bu sana neyi hatırlatıyor? Tom ve ben birlikte şarkı söyleyeceğiz.",
     "What does this remind you of? Tom and I will sing together."
    ]
   ],
   "qs": [
    {
     "q": "What experience is the nearest available referent for the narrator's enjoyment?",
     "a": [
      "The speech."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–150 words to accompany a photograph from a performance. Introduce the person and photograph explicitly, then refer back to a speech and your experience of it. Include a question inviting the reader to remember something.",
   "sub": "Make every pronoun recoverable; keep the camera, picture, speaker and experience distinct.",
   "use": [
    "resim",
    "konuşması",
    "baştan sona"
   ],
   "model": [
    "Bu resim geçen cumartesi, okulumuzdaki konserin sonunda çekildi. Sahnede duran kadın, müzik öğretmenimiz Mary. Resmi ise Tom çekti: Mary konuşmaya başlayınca Tom kamerasını almak için koştu ve tam zamanında geri döndü. Bu yüzden kendisi resimde görünmüyor. Mary o akşam çok yorgundu, ama onun konuşması mükemmeldi. Bize okulun ilk konserini anlattı: O gün salonda sadece on kişi varmış ve ışıklar iki kez sönmüş. Yine de kimse eve gitmemiş. Ben bu konuşmadan baştan sona zevk aldım; hem güldüm hem de biraz ağladım. Resme her baktığımda Mary'nin sesini yeniden duyuyorum. Ön sırada çiçek tutan küçük kız ise onun kızı. Peki, bu resim sana neyi hatırlatıyor? Sen de o akşam salonda mıydın, yoksa aklına başka bir konser mi geliyor?",
    "The model names the picture, the speaker and the photographer before referring back to them (kendisi, onun konuşması, bu konuşmadan). The concert is invented for the exercise."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Reading figurative prose",
  "goal": "Explain how parallel imagery and semantic tension shape a literary passage without confusing image with literal report.",
  "can": [
   "Interpret the repeated yer in Pas demiri yer; endişeler insanı yer.",
   "Distinguish the metaphorical kalbimde and kalbini kırmak from literal physical reference.",
   "Explain the semantic tension in renksiz yeşil fikirler."
  ],
  "words": [
   [
    "pas",
    "rust",
    "n"
   ],
   [
    "demiri",
    "iron, as object",
    "n"
   ],
   [
    "endişeler",
    "worries",
    "n"
   ],
   [
    "renksiz",
    "colorless",
    "adj"
   ],
   [
    "fikirler",
    "ideas",
    "n"
   ],
   [
    "öfkeli bir şekilde",
    "furiously",
    "adv"
   ],
   [
    "güzelliği",
    "his or her beauty",
    "n"
   ],
   [
    "kalbimde",
    "in my heart",
    "n"
   ],
   [
    "kalbini kırmak",
    "to hurt someone's feelings",
    "phrase"
   ],
   [
    "zar zor",
    "barely; with difficulty",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Parallel imagery and semantic incongruity",
   "summary": "Pas demiri yer; endişeler insanı yer. means Rust eats iron; worries eat a person and uses parallel clauses to connect physical and emotional damage.",
   "body": [
    "Read **Pas demiri yer; endişeler insanı yer.** in two stages. The first clause presents corrosion through the image of eating; the second transfers that consuming action to worry. Repeating **yer** makes the analogy audible and compact. Both clauses follow the documented subject–object–verb order. The literary effect comes from the matched structure and changed participants, not from an unusual tense or word-order exception.",
    "A well-shaped sentence can still resist an ordinary literal interpretation. In **Renksiz yeşil fikirler öfkeli bir şekilde uyur.**, **renksiz** and **yeşil** create tension, while ideas are assigned sleep and anger. Do not treat the sentence as evidence that ideas literally possess these properties. Its value here is as a test of interpretation: recognizable grammatical organization does not guarantee a straightforward description of reality.",
    "Conventional emotional images differ from that deliberate semantic clash. **Leyla her zaman kalbimde olacak.** expresses lasting affection or remembrance, while **Ben hiç onun kalbini kırmak istemedim.** denies an intention to hurt feelings. In these contexts, the heart expressions invite an emotional reading. A translation that turns them into a physical location or an injury report would miss the supplied meanings.",
    "Control the strength of your reading. **Onun güzelliği eşsizdir.** offers an emphatic evaluation of beauty; **Ben zar zor geçiniyorum.** describes constrained means of living. Neither sentence by itself establishes a joke, an ironic speaker or an unreliable narrator. Separate what the wording supports from what a wider story might suggest. Advanced reading includes knowing when an attractive interpretation exceeds the evidence."
   ],
   "ex": [
    [
     "Pas demiri yer; endişeler insanı yer.",
     "Rust eats iron; worries eat a person."
    ],
    [
     "Renksiz yeşil fikirler öfkeli bir şekilde uyur.",
     "Colorless green ideas sleep furiously."
    ],
    [
     "Onun güzelliği eşsizdir.",
     "Her beauty is incomparable."
    ],
    [
     "Leyla her zaman kalbimde olacak.",
     "Layla will always be in my heart."
    ],
    [
     "Ben hiç onun kalbini kırmak istemedim.",
     "I never wanted to hurt his or her feelings."
    ],
    [
     "Ben zar zor geçiniyorum.",
     "I barely make ends meet."
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: Rust eats iron; worries eat a person.",
     [
      "Pas demiri yer; endişeler insanı yer."
     ]
    ],
    [
     "Use the example wording to say: Colorless green ideas sleep furiously.",
     [
      "Renksiz yeşil fikirler öfkeli bir şekilde uyur."
     ]
    ],
    [
     "Use the example wording to say: Her beauty is incomparable.",
     [
      "Onun güzelliği eşsizdir."
     ]
    ],
    [
     "Use the example wording to say: Layla will always be in my heart.",
     [
      "Leyla her zaman kalbimde olacak."
     ]
    ],
    [
     "Use the example wording to say: I never wanted to hurt his or her feelings.",
     [
      "Ben hiç onun kalbini kırmak istemedim."
     ]
    ],
    [
     "Use the example wording to say: I barely make ends meet.",
     [
      "Ben zar zor geçiniyorum."
     ]
    ]
   ],
   "mistake": [
    "Renksiz yeşil fikirler öfkeli bir şekilde uyur.",
    "Pas demiri yer; endişeler insanı yer.",
    "For a parallel analogy about the damage caused by worry, the first sentence is the wrong choice: it introduces colorless green ideas instead. Both sentences have recognizable grammar; the correction is one of meaning and rhetorical fit, not a claim that the first sentence is ungrammatical."
   ]
  },
  "dialogue": {
   "title": "A reader tests an image",
   "lines": [
    [
     "A",
     "Bu sana neyi hatırlatıyor?",
     "What does this remind you of?"
    ],
    [
     "B",
     "Pas demiri yer; endişeler insanı yer.",
     "Rust eats iron; worries eat a person."
    ],
    [
     "A",
     "Ne demek istiyorsun?",
     "What do you mean?"
    ],
    [
     "B",
     "Endişeler insanı yer.",
     "Worries eat a person."
    ],
    [
     "A",
     "Renksiz yeşil fikirler öfkeli bir şekilde uyur.",
     "Colorless green ideas sleep furiously."
    ],
    [
     "B",
     "Anlamıyorum.",
     "I do not understand."
    ]
   ],
   "qs": [
    {
     "q": "Which repeated action connects rust and worries?",
     "a": [
      "Eating or consuming."
     ]
    }
   ]
  },
  "text": {
   "title": "Remembrance under pressure",
   "kind": "Opinion",
   "paras": [
    [
     "Leyla her zaman kalbimde olacak. Onun güzelliği eşsizdir.",
     "Layla will always be in my heart. Her beauty is incomparable."
    ],
    [
     "Ben hiç onun kalbini kırmak istemedim. Ben zar zor geçiniyorum.",
     "I never wanted to hurt her feelings. I barely make ends meet."
    ],
    [
     "Pas demiri yer; endişeler insanı yer. Ben yaşadığım sürece, nezaketini asla unutmayacağım.",
     "Rust eats iron; worries eat a person. As long as I live, I will never forget your kindness."
    ]
   ],
   "qs": [
    {
     "q": "Does the heart-breaking expression describe an intended physical injury?",
     "a": [
      "No; it refers to hurting feelings."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Precision in specialist extracts",
  "goal": "Read technical, statistical and legal extracts while preserving thresholds, approximation and the limits of a claim.",
  "can": [
   "Preserve the lower bound in 5 mm veya daha fazla.",
   "Distinguish eşittir from çok yakındır and retain neredeyse in a statistic.",
   "Interpret görevinin dışında and vergilerden muaf within their specialist contexts."
  ],
  "words": [
   [
    "kalıp",
    "pattern; mold",
    "n"
   ],
   [
    "materyal",
    "material",
    "n"
   ],
   [
    "düşük sıcaklıklarda",
    "at low temperatures",
    "phrase"
   ],
   [
    "en-boy oranına",
    "to the aspect ratio",
    "phrase"
   ],
   [
    "eşittir",
    "is equal",
    "v"
   ],
   [
    "neredeyse dörtte biri",
    "nearly a quarter",
    "phrase"
   ],
   [
    "hizmet sektöründe",
    "in the service sector",
    "phrase"
   ],
   [
    "görevinin dışında",
    "outside his or her jurisdiction, here",
    "phrase"
   ],
   [
    "vergilerden muaf",
    "exempt from taxes",
    "phrase"
   ],
   [
    "muğlaklık",
    "ambiguity",
    "n"
   ]
  ],
  "grammar": {
   "title": "Bounds, approximation and legal scope",
   "summary": "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır. distinguishes equality with an aspect ratio from a close approximation.",
   "body": [
    "A specification combines properties with conditions of evaluation. In **Kalıp 5 mm (1/5 inç) veya daha fazla olacak şekilde yeterince derin ve materyal de düşük sıcaklıklarda yeterince yumuşak olmalıdır.**, the depth has a lower bound, while softness is required at low temperatures. Preserve both the number and that temperature condition when summarising. The text does not provide a numerical softness test; do not supply one from imagination.",
    "Technical equivalence is stronger than similarity. **Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır.** explicitly allows both **eşittir** and **çok yakındır**. Replacing the whole statement with an assertion of exact equality would erase that distinction. The parenthetical phrase names an example family; it is not an exhaustive list of formats.",
    "Quantifiers also constrain statistical prose. **Çalışan Venezuellalıların üçte ikisi hizmet sektöründe, neredeyse dörtte biri sanayide ve beşte biri tarımda çalışıyor.** concerns working Venezuelans, not every resident. Preserve **neredeyse** with the quarter. The quoted proportions should not be silently presented as a clean partition: as stated, they exceed a whole. This is a language example whose figures require source checking before factual reuse.",
    "Legal descriptions have similarly bounded scope. **Hakim davanın onun görevinin dışında olduğunu söyledi.** concerns jurisdiction, not a verdict of innocence. **Gümrüksüz alışveriş belirli yerlerde vergilerden muaf ürünler alma fırsatıdır.** restricts the description to certain places and tax-exempt goods. Finally, the diplomats' statement in **Diplomatlar, Afgan Anayasasında, seçimin son etabının gereksiz olduğunu tespit etmeye yetecek muğlaklık bulduklarını söylediler.** reports their interpretation of ambiguity; it does not independently establish a legal ruling."
   ],
   "ex": [
    [
     "Kalıp 5 mm (1/5 inç) veya daha fazla olacak şekilde yeterince derin ve materyal de düşük sıcaklıklarda yeterince yumuşak olmalıdır.",
     "The pattern should be sufficiently deep, 5 mm (1/5 inch) or more, and the material sufficiently soft at low temperatures."
    ],
    [
     "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır.",
     "Many common formats, such as the APS format family, equal or closely approximate this aspect ratio."
    ],
    [
     "Çalışan Venezuellalıların üçte ikisi hizmet sektöründe, neredeyse dörtte biri sanayide ve beşte biri tarımda çalışıyor.",
     "Two thirds of working Venezuelans work in the service sector, nearly a quarter in industry and a fifth in agriculture."
    ],
    [
     "Hakim davanın onun görevinin dışında olduğunu söyledi.",
     "The judge said that the case was outside his jurisdiction."
    ],
    [
     "Gümrüksüz alışveriş belirli yerlerde vergilerden muaf ürünler alma fırsatıdır.",
     "Duty-free shopping is the opportunity to buy tax-exempt goods at certain locations."
    ],
    [
     "Diplomatlar, Afgan Anayasasında, seçimin son etabının gereksiz olduğunu tespit etmeye yetecek muğlaklık bulduklarını söylediler.",
     "Diplomats said they had found enough ambiguity in the Afghan constitution to determine that the final stage of the election was unnecessary."
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: The pattern should be sufficiently deep, 5 mm (1/5 inch) or more, and the material sufficiently soft at low temperatures.",
     [
      "Kalıp 5 mm (1/5 inç) veya daha fazla olacak şekilde yeterince derin ve materyal de düşük sıcaklıklarda yeterince yumuşak olmalıdır."
     ]
    ],
    [
     "Use the example wording to say: Many common formats, such as the APS format family, equal or closely approximate this aspect ratio.",
     [
      "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır."
     ]
    ],
    [
     "Use the example wording to say: Two thirds of working Venezuelans work in the service sector, nearly a quarter in industry and a fifth in agriculture.",
     [
      "Çalışan Venezuellalıların üçte ikisi hizmet sektöründe, neredeyse dörtte biri sanayide ve beşte biri tarımda çalışıyor."
     ]
    ],
    [
     "Use the example wording to say: The judge said that the case was outside his jurisdiction.",
     [
      "Hakim davanın onun görevinin dışında olduğunu söyledi."
     ]
    ],
    [
     "Use the example wording to say: Duty-free shopping is the opportunity to buy tax-exempt goods at certain locations.",
     [
      "Gümrüksüz alışveriş belirli yerlerde vergilerden muaf ürünler alma fırsatıdır."
     ]
    ],
    [
     "Use the example wording to say: Diplomats said they had found enough ambiguity in the Afghan constitution to determine that the final stage of the election was unnecessary.",
     [
      "Diplomatlar, Afgan Anayasasında, seçimin son etabının gereksiz olduğunu tespit etmeye yetecek muğlaklık bulduklarını söylediler."
     ]
    ]
   ],
   "mistake": [
    "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir.",
    "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır.",
    "When reproducing the source claim, asserting only equality is wrong because it drops the alternative of close approximation. The shortened sentence is grammatically possible but overstates the precision of the evidence."
   ]
  },
  "dialogue": {
   "title": "Checking a technical translation",
   "lines": [
    [
     "A",
     "Kalıp ne kadar derin olmalıdır?",
     "How deep should the pattern be?"
    ],
    [
     "B",
     "Kalıp 5 mm (1/5 inç) veya daha fazla olacak şekilde yeterince derin ve materyal de düşük sıcaklıklarda yeterince yumuşak olmalıdır.",
     "The pattern should be sufficiently deep, 5 mm (1/5 inch) or more, and the material sufficiently soft at low temperatures."
    ],
    [
     "A",
     "Materyal düşük sıcaklıklarda yumuşak olmalıdır, değil mi?",
     "The material should be soft at low temperatures, right?"
    ],
    [
     "B",
     "Evet.",
     "Yes."
    ],
    [
     "A",
     "Bu en-boy oranına eşit mi?",
     "Is it equal to this aspect ratio?"
    ],
    [
     "B",
     "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır.",
     "Many common formats, such as the APS format family, equal or closely approximate this aspect ratio."
    ]
   ],
   "qs": [
    {
     "q": "Must the material be soft only under an unspecified condition?",
     "a": [
      "No; low temperatures are explicitly specified."
     ]
    }
   ]
  },
  "text": {
   "title": "Three extracts for a precision audit",
   "kind": "Article",
   "paras": [
    [
     "Kalıp 5 mm (1/5 inç) veya daha fazla olacak şekilde yeterince derin ve materyal de düşük sıcaklıklarda yeterince yumuşak olmalıdır. Kalıp yeterince derin olmalıdır.",
     "The pattern should be sufficiently deep, 5 mm (1/5 inch) or more, and the material sufficiently soft at low temperatures. The pattern should be sufficiently deep."
    ],
    [
     "Birçok yaygın biçim (örneğin APS biçim ailesi) bu en-boy oranına eşittir veya çok yakındır. O ne demek?",
     "Many common formats, such as the APS format family, equal or closely approximate this aspect ratio. What does that mean?"
    ],
    [
     "Hakim davanın onun görevinin dışında olduğunu söyledi. O ne demek?",
     "The judge said that the case was outside his jurisdiction. What does that mean?"
    ]
   ],
   "qs": [
    {
     "q": "Which extract distinguishes approximation from exact equality?",
     "a": [
      "The extract about formats and aspect ratio."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Building a public appeal",
  "goal": "Shape a public appeal around a shared value, a gap between principle and reality, and an inclusive call to action.",
  "can": [
   "Use Her insan eşsizdir as a universal opening claim.",
   "Explain the rhetorical turn at fakat maalesef gerçek böyle değil.",
   "Distinguish an inviting question with yapabileceğimiz from a confrontational command with bizi."
  ],
  "words": [
   [
    "eşsizdir",
    "is unique",
    "adj"
   ],
   [
    "çocukların hiçbiri",
    "none of the children",
    "phrase"
   ],
   [
    "koruyucu",
    "protective",
    "adj"
   ],
   [
    "şefkatli",
    "caring; compassionate",
    "adj"
   ],
   [
    "eğitici",
    "educational",
    "adj"
   ],
   [
    "maalesef",
    "unfortunately",
    "adv"
   ],
   [
    "gerçek",
    "reality",
    "n"
   ],
   [
    "şiddetle",
    "with violence; against violence in this example",
    "phrase"
   ],
   [
    "elimizden gelen her şeyi",
    "everything within our power",
    "phrase"
   ],
   [
    "durdurmaya çalışma",
    "do not try to stop",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Values, reality gaps and audience alignment",
   "summary": "Her insan eşsizdir. means Every person is unique and can serve as the shared-value opening of an appeal.",
   "body": [
    "A public appeal can begin with a proposition broad enough for the audience to consider together. **Her insan eşsizdir.** offers a universal value rather than a personal anecdote. **Her** gives the claim its inclusive scope. The sentence does not itself prove that value or specify a policy; the next part of the appeal must supply the problem to which the value is relevant.",
    "Develop the problem by distinguishing the desired world from the described world. **Çocukların hiçbiri; koruyucu, şefkatli ve eğitici olmayan yerlerde büyümemeli fakat maalesef gerçek böyle değil.** first names a standard, then turns to a disappointing reality. The three descriptors make the standard concrete. At **fakat maalesef gerçek böyle değil**, the speaker asks the audience to notice a gap, rather than simply adding another fact.",
    "A question can invite participation before an explicit demand. **Yapabileceğimiz bir şey yok mu?** asks whether there is anything within reach, and **Onlara yardım etmeliyiz.** supplies a collective commitment. In a public appeal, that sequence can encourage the audience to move from considering possibilities to accepting responsibility. The same question can also be literal in another context; rhetorical function depends on its placement.",
    "Calibrate who is aligned with whom. **Şiddetle nerede olursa olsun savaşmak için elimizden gelen her şeyi yapmalıyız.** presents a far-reaching commitment through **elimizden gelen her şeyi**. By contrast, **Bizi durdurmaya çalışma.** addresses someone as a potential obstacle. The documented absence of an inclusive/exclusive distinction in we means the collective wording alone cannot prove that the audience is included. Establish that alignment in the surrounding appeal rather than assuming it."
   ],
   "ex": [
    [
     "Her insan eşsizdir.",
     "Every person is unique."
    ],
    [
     "Çocukların hiçbiri; koruyucu, şefkatli ve eğitici olmayan yerlerde büyümemeli fakat maalesef gerçek böyle değil.",
     "No child should grow up in places that are not protective, caring and educational, but unfortunately reality is different."
    ],
    [
     "Şiddetle nerede olursa olsun savaşmak için elimizden gelen her şeyi yapmalıyız.",
     "We must do everything we can to combat violence wherever it occurs."
    ],
    [
     "Yapabileceğimiz bir şey yok mu?",
     "Is there nothing we can do?"
    ],
    [
     "Bizi durdurmaya çalışma.",
     "Do not try to stop us."
    ],
    [
     "Onlara yardım etmeliyiz.",
     "We must help them."
    ]
   ],
   "drills": [
    [
     "Use the example wording to say: Every person is unique.",
     [
      "Her insan eşsizdir."
     ]
    ],
    [
     "Use the example wording to say: No child should grow up in places that are not protective, caring and educational, but unfortunately reality is different.",
     [
      "Çocukların hiçbiri; koruyucu, şefkatli ve eğitici olmayan yerlerde büyümemeli fakat maalesef gerçek böyle değil."
     ]
    ],
    [
     "Use the example wording to say: We must do everything we can to combat violence wherever it occurs.",
     [
      "Şiddetle nerede olursa olsun savaşmak için elimizden gelen her şeyi yapmalıyız."
     ]
    ],
    [
     "Use the example wording to say: Is there nothing we can do?",
     [
      "Yapabileceğimiz bir şey yok mu?"
     ]
    ],
    [
     "Use the example wording to say: Do not try to stop us.",
     [
      "Bizi durdurmaya çalışma."
     ]
    ],
    [
     "Use the example wording to say: We must help them.",
     [
      "Onlara yardım etmeliyiz."
     ]
    ]
   ],
   "mistake": [
    "Bizi durdurmaya çalışma.",
    "Yapabileceğimiz bir şey yok mu?",
    "To invite an undecided audience to explore possible action, the command is the wrong rhetorical choice: it casts the listener as an obstacle. The question opens a discussion of what can be done. The command is grammatical, but it does not meet this audience-and-purpose brief."
   ]
  },
  "dialogue": {
   "title": "From concern to commitment",
   "lines": [
    [
     "A",
     "Her insan eşsizdir.",
     "Every person is unique."
    ],
    [
     "B",
     "Çocukların hiçbiri; koruyucu, şefkatli ve eğitici olmayan yerlerde büyümemeli fakat maalesef gerçek böyle değil.",
     "No child should grow up in places that are not protective, caring and educational, but unfortunately reality is different."
    ],
    [
     "A",
     "Yapabileceğimiz bir şey yok mu?",
     "Is there nothing we can do?"
    ],
    [
     "B",
     "Onlara yardım etmeliyiz.",
     "We must help them."
    ],
    [
     "A",
     "Ne zaman?",
     "When?"
    ],
    [
     "B",
     "Sanırım onu yarın yapabiliriz.",
     "I think we can do that tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Which line moves from a question about possibilities to a shared obligation?",
     "a": [
      "We must help them."
     ]
    }
   ]
  },
  "text": {
   "title": "A short appeal for children",
   "kind": "Opinion",
   "paras": [
    [
     "Her insan eşsizdir. Çocukların hiçbiri; koruyucu, şefkatli ve eğitici olmayan yerlerde büyümemeli fakat maalesef gerçek böyle değil.",
     "Every person is unique. No child should grow up in places that are not protective, caring and educational, but unfortunately reality is different."
    ],
    [
     "Yapabileceğimiz bir şey yok mu? Onlara yardım etmeliyiz.",
     "Is there nothing we can do? We must help them."
    ],
    [
     "Şiddetle nerede olursa olsun savaşmak için elimizden gelen her şeyi yapmalıyız. Yardım etmeliyiz.",
     "We must do everything we can to combat violence wherever it occurs. We must help."
    ]
   ],
   "qs": [
    {
     "q": "How does the appeal move from its opening value to action?",
     "a": [
      "It identifies a gap in children's lives, asks what can be done and calls for collective help."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word public appeal about children's well-being. Open with a shared value, identify a gap between a humane standard and reality, and invite the audience to consider action before closing with a collective commitment.",
   "sub": "Connect the value to a specific concern; preserve the force of the question and use a collective closing without treating the listener as an opponent.",
   "use": [
    "eşsizdir",
    "şefkatli",
    "elimizden gelen her şeyi"
   ],
   "model": [
    "Her insan eşsizdir ve her çocuk güven içinde büyümeyi hak eder. Çocukların hiçbiri; koruyucu, şefkatli ve eğitici olmayan yerlerde büyümemeli, fakat maalesef gerçek böyle değil. Bazı çocuklar her gece korkuyla uyuyor, bazıları ise okula aç gidiyor. Çoğu zaman bunu kimseye anlatamıyorlar. Onların sessizliği bizi rahatlatmamalı; tam tersine, bizi uyandırmalı. Yapabileceğimiz bir şey yok mu? Elbette var. Bir çocuğa nasıl olduğunu sorabilir, cevabını sabırla dinleyebiliriz. Tehlikede olan bir çocuk gördüğümüzde susmak yerine yardım isteyebiliriz. Okullarımızda çocukları dinleyecek ve onlara inanacak insanlar olmasını sağlayabiliriz. Bunların hiçbiri tek başına yeterli değil, ama her biri bir başlangıçtır. Bugün burada kimseyi suçlamak için değil, birlikte çalışmak için toplandık. Çocuklara yardım etmeliyiz. Şiddetle nerede olursa olsun savaşmak için elimizden gelen her şeyi yapmalıyız.",
    "The model progresses from a universal value through a reality gap and an invitation to a shared commitment."
   ]
  }
 }
]);
