import { advBlock } from './_adv.js';

// Azerbaijani B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AZ = advBlock('az', 27, [
 {
  "level": "A2",
  "title": "Daha yaxşı, ən böyük: comparing",
  "goal": "Compare people, places and things, say which is the biggest or best, and say what you prefer.",
  "can": [
   "Compare two things with -dan / -dən daha: Sənin velosipedin mənimkindən daha yaxşıdır",
   "Say the most with ən and not as … as with qədər … deyil",
   "Say what you prefer with üstünlük verirəm and daha çox sevirəm"
  ],
  "words": [
   [
    "daha",
    "more (makes the comparative)",
    "adv"
   ],
   [
    "ən",
    "most (makes the superlative)",
    "adv"
   ],
   [
    "qədər",
    "as … as (after a noun)",
    "prep"
   ],
   [
    "nisbətən",
    "compared with (after the dative)",
    "prep"
   ],
   [
    "üstünlük vermək",
    "to prefer",
    "v"
   ],
   [
    "velosiped",
    "bicycle",
    "n"
   ],
   [
    "mənimkindən",
    "than mine",
    "phrase"
   ],
   [
    "iqlim",
    "climate",
    "n"
   ],
   [
    "mülayim",
    "mild",
    "adj"
   ],
   [
    "paytaxt",
    "capital city",
    "n"
   ],
   [
    "sürətli",
    "fast",
    "adj"
   ],
   [
    "səbirli",
    "patient",
    "adj"
   ],
   [
    "vacib",
    "important",
    "adj"
   ],
   [
    "gözəl",
    "beautiful",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Comparing: daha, ən and qədər",
   "summary": "Put the thing you compare with in the ablative and add daha: Sənin velosipedin mənimkindən daha yaxşıdır (Your bike is better than mine).",
   "body": [
    "To say *more … than*, put the thing you compare with in the ablative case (**-dan / -dən**, the ending you know as *from*) and place **daha** before the adjective. Here the ablative means *than*: **Səndən daha yaxşıyam** (I'm better than you); **Siz ondan daha gözəlsiniz** (You're more beautiful than her); **Qardaşı ondan daha səbirlidir** (His brother is more patient than he is).",
    "The ablative goes on whatever you compare with, even a possessive pronoun: **mənimkindən** means *than mine*, as in **Sənin velosipedin mənimkindən daha yaxşıdır** (Your bike is better than mine). The same pattern works with an adverb and a verb: **Fransız dilini məndən daha yaxşı danışırsan** (You speak French better than me).",
    "For *the most*, put **ən** before the adjective: **Azərbaycan Qafqaz regionunda ən böyük ölkədir** (Azerbaijan is the largest country in the Caucasus area). *One of the biggest* is **ən böyük** + plural + **-dan / -dən biri**: **Gəncə Azərbaycanın ən böyük şəhərlərindən biridir** (Ganja is one of the largest cities in Azerbaijan).",
    "To say *not as … as*, put the noun before **qədər** and finish with **deyil**: **Alman dili island dili qədər çətin deyil** (German is not as difficult as Icelandic). **Nisbətən** after the dative means *compared with*: **Burada iqlim Moskvaya nisbətən daha mülayimdir** (The climate here is milder than in Moscow).",
    "To say what you prefer, use **üstünlük vermək** with the dative of a verb noun: **Mən velosiped sürməyə üstünlük verirəm** (I prefer to ride a bike). To like one thing more than another, use the ablative with **daha çox**: **Bananları almalardan daha çox sevirəm** (I like bananas more than apples)."
   ],
   "ex": [
    [
     "Sənin velosipedin mənimkindən daha yaxşıdır.",
     "Your bike is better than mine."
    ],
    [
     "Qardaşı ondan daha səbirlidir.",
     "His brother is more patient than he is."
    ],
    [
     "Azərbaycan Qafqaz regionunda ən böyük ölkədir.",
     "Azerbaijan is the largest country in the Caucasus area."
    ],
    [
     "Alman dili island dili qədər çətin deyil.",
     "German is not as difficult as Icelandic."
    ],
    [
     "Burada iqlim Moskvaya nisbətən daha mülayimdir.",
     "The climate here is milder than in Moscow."
    ],
    [
     "Mən velosiped sürməyə üstünlük verirəm.",
     "I prefer to ride a bike."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: I'm better than you.",
     [
      "Səndən daha yaxşıyam.",
      "Mən səndən daha yaxşıyam."
     ]
    ],
    [
     "Say in Azerbaijani, to one friend: Your bike is better than mine.",
     [
      "Sənin velosipedin mənimkindən daha yaxşıdır.",
      "Velosipedin mənimkindən daha yaxşıdır."
     ]
    ],
    [
     "Say in Azerbaijani: Azerbaijan is the largest country in the Caucasus area.",
     [
      "Azərbaycan Qafqaz regionunda ən böyük ölkədir."
     ]
    ],
    [
     "Say in Azerbaijani: German is not as difficult as Icelandic.",
     [
      "Alman dili island dili qədər çətin deyil."
     ]
    ],
    [
     "Say in Azerbaijani with üstünlük: I prefer to ride a bike.",
     [
      "Mən velosiped sürməyə üstünlük verirəm.",
      "Velosiped sürməyə üstünlük verirəm."
     ]
    ],
    [
     "Say in Azerbaijani: I like bananas more than apples.",
     [
      "Bananları almalardan daha çox sevirəm."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bakı və Gəncə",
   "lines": [
    [
     "A",
     "Bakıda yaşayırsan?",
     "Do you live in Baku?"
    ],
    [
     "B",
     "Bəli, Bakıda yaşayıram. Bakı Azərbaycanın paytaxtıdır.",
     "Yes, I live in Baku. Baku is the capital of Azerbaijan."
    ],
    [
     "A",
     "Gəncə necədir?",
     "What is Ganja like?"
    ],
    [
     "B",
     "Gəncə Azərbaycanın ən böyük şəhərlərindən biridir.",
     "Ganja is one of the largest cities in Azerbaijan."
    ],
    [
     "A",
     "Burada iqlim Moskvaya nisbətən daha mülayimdir.",
     "The climate here is milder than in Moscow."
    ],
    [
     "B",
     "Həqiqətən də! Amma Moskva daha böyükdür.",
     "Indeed! But Moscow is bigger."
    ]
   ],
   "qs": [
    {
     "q": "Which city is the capital of Azerbaijan?",
     "a": [
      "Baku",
      "Bakı"
     ]
    },
    {
     "q": "What does B say about Ganja?",
     "a": [
      "It is one of the largest cities in Azerbaijan",
      "One of the biggest cities"
     ]
    },
    {
     "q": "Which city is bigger, according to B: Baku or Moscow?",
     "a": [
      "Moscow"
     ]
    }
   ]
  },
  "text": {
   "title": "Bakıdan məktub",
   "kind": "Letter",
   "paras": [
    [
     "Mən Bakıda yaşayıram. Bakı Azərbaycanın paytaxtıdır. Bakı Abşeron yarımadasının cənub sahilində yerləşir.",
     "I live in Baku. Baku is the capital of Azerbaijan. Baku is located on the southern shore of the Absheron Peninsula."
    ],
    [
     "Burada iqlim Moskvaya nisbətən daha mülayimdir. Gəncə Azərbaycanın ən böyük şəhərlərindən biridir. Azərbaycan Qafqaz regionunda ən böyük ölkədir.",
     "The climate here is milder than in Moscow. Ganja is one of the largest cities in Azerbaijan. Azerbaijan is the largest country in the Caucasus area."
    ],
    [
     "Mən velosiped sürməyə üstünlük verirəm. Xahiş edirəm növbəti məktubunuzda şəhəriniz haqqında məlumat verin.",
     "I prefer to ride a bike. Please tell me about your town in your next letter."
    ]
   ],
   "qs": [
    {
     "q": "Where is Baku located?",
     "a": [
      "On the southern shore of the Absheron Peninsula",
      "On the Absheron Peninsula"
     ]
    },
    {
     "q": "How does the climate in Baku compare with Moscow?",
     "a": [
      "It is milder",
      "Milder than in Moscow"
     ]
    },
    {
     "q": "What does the writer ask for in the next letter?",
     "a": [
      "Information about the reader's town",
      "To hear about your town"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend about where you live. Compare your town or country with another place, say what is the biggest or most important, and say what you prefer.",
   "sub": "A good answer uses -dan / -dən daha at least twice, one sentence with ən, and one with üstünlük verirəm.",
   "use": [
    "daha",
    "ən",
    "nisbətən"
   ],
   "model": [
    "Mən Bakıda yaşayıram. Bakı Azərbaycanın paytaxtıdır. Burada iqlim Moskvaya nisbətən daha mülayimdir. Gəncə Azərbaycanın ən böyük şəhərlərindən biridir. Mən velosiped sürməyə üstünlük verirəm.",
    "The model compares with nisbətən and daha, uses ən for a superlative and ends with a preference."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Heç vaxt olmamışam: experiences",
  "goal": "Talk about what you have and have never done, ask others about their experiences, and state present results of past events.",
  "can": [
   "Say what you have done with -mışam: Mən Yaponiyada olmuşam",
   "Say never with heç vaxt … -mamışam and not yet with hələ … -mayıb",
   "Count experiences with bir dəfə and onlarla dəfə"
  ],
  "words": [
   [
    "heç vaxt",
    "never (with a negative verb)",
    "adv"
   ],
   [
    "bir dəfə",
    "once",
    "phrase"
   ],
   [
    "onlarla dəfə",
    "dozens of times",
    "phrase"
   ],
   [
    "xaricdə",
    "abroad",
    "adv"
   ],
   [
    "daha əvvəl",
    "before, earlier",
    "adv"
   ],
   [
    "ömrümdə",
    "in my life",
    "phrase"
   ],
   [
    "eşitmək",
    "to hear",
    "v"
   ],
   [
    "itirmək",
    "to lose",
    "v"
   ],
   [
    "əlaqə saxlamaq",
    "to get in touch",
    "v"
   ],
   [
    "panda",
    "panda",
    "n"
   ],
   [
    "qarpız",
    "watermelon",
    "n"
   ],
   [
    "öyrənmək",
    "to learn",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: -mışam, heç vaxt, hələ",
   "summary": "Add -mış plus a personal ending to say what you have done: Mən Yaponiyada olmuşam (I have been to Japan).",
   "body": [
    "The suffix **-mış / -miş / -muş / -müş** plus a personal ending talks about experience: something that has happened at some time up to now. **Mən Yaponiyada olmuşam** (I have been to Japan); **Bunu daha əvvəl eşitmişəm** (I've heard that before); **Mən bu kitabı oxumuşam** (I've read this book). The vowel follows vowel harmony: **olmuşam**, **eşitmişəm**, **görmüşəm**.",
    "For *never*, put **heç vaxt** before a negative perfect, with **-ma / -mə** before **-mış**: **Heç vaxt xaricdə olmamışam** (I have never been abroad); **Ömrümdə heç vaxt sarı sualtı gəmi görməmişəm** (I've never seen a yellow submarine in my life). A contrast follows with **amma**: **Mən heç vaxt İspaniyada olmamışam. Amma İtaliyada olmuşam.**",
    "To ask someone about an experience, use the second-person ending **-san / -sən** with question intonation: **Qarpız almısan?** (Have you bought a watermelon?); **Hardan öyrənmisən?** (Where did you learn it?).",
    "The same form states a present result of something past: **Biletimi tapa bilmirəm. Yəqin itirmişəm.** (I can't find my ticket. I must have lost it.) Everyday states are said this way too: **Yorulmuşam** (I'm tired), **Acımışam** (I'm hungry). In the third person the form is **-ıb / -ib**, and with **hələ** the negative means *not yet*: **Onlar hələ bizimlə əlaqə saxlamayıblar** (They haven't contacted us yet).",
    "Count experiences with **bir dəfə** (once) or **onlarla dəfə** (dozens of times): **Bir dəfə panda görmüşəm** (I saw a panda once); **Mən ora onlarla dəfə getmişəm** (I went there dozens of times)."
   ],
   "ex": [
    [
     "Mən Yaponiyada olmuşam.",
     "I have been to Japan."
    ],
    [
     "Heç vaxt xaricdə olmamışam.",
     "I have never been abroad."
    ],
    [
     "Bunu daha əvvəl eşitmişəm.",
     "I've heard that before."
    ],
    [
     "Bir dəfə panda görmüşəm.",
     "I saw a panda once."
    ],
    [
     "Onlar hələ bizimlə əlaqə saxlamayıblar.",
     "They haven't contacted us yet."
    ],
    [
     "Biletimi tapa bilmirəm. Yəqin itirmişəm.",
     "I can't find my ticket. I must have lost it."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: I have never been abroad.",
     [
      "Heç vaxt xaricdə olmamışam.",
      "Mən heç vaxt xaricdə olmamışam."
     ]
    ],
    [
     "Say in Azerbaijani: I have been to Japan.",
     [
      "Mən Yaponiyada olmuşam.",
      "Yaponiyada olmuşam."
     ]
    ],
    [
     "Say in Azerbaijani: I've heard that before.",
     [
      "Bunu daha əvvəl eşitmişəm."
     ]
    ],
    [
     "Say in Azerbaijani: I saw a panda once.",
     [
      "Bir dəfə panda görmüşəm."
     ]
    ],
    [
     "Ask a friend (sən): Have you bought a watermelon?",
     [
      "Qarpız almısan?"
     ]
    ],
    [
     "Say in Azerbaijani: They haven't contacted us yet.",
     [
      "Onlar hələ bizimlə əlaqə saxlamayıblar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Harada olmusan?",
   "lines": [
    [
     "A",
     "Sən Yaponiyada olmusan?",
     "Have you been to Japan?"
    ],
    [
     "B",
     "Bəli, mən Yaponiyada olmuşam. Mən ora onlarla dəfə getmişəm.",
     "Yes, I have been to Japan. I went there dozens of times."
    ],
    [
     "A",
     "Həqiqətən? Mən heç vaxt xaricdə olmamışam.",
     "Really? I have never been abroad."
    ],
    [
     "B",
     "Mən heç vaxt İspaniyada olmamışam. Amma İtaliyada olmuşam.",
     "I've never been to Spain. However, I have been in Italy."
    ],
    [
     "A",
     "İtaliya çox gözəl ölkədir?",
     "Is Italy a very beautiful country?"
    ],
    [
     "B",
     "Bəli, İtaliya çox gözəl ölkədir.",
     "Yes, Italy is a very beautiful country."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Japan?",
     "a": [
      "Dozens of times",
      "Many times"
     ]
    },
    {
     "q": "Has A ever been abroad?",
     "a": [
      "No",
      "Never"
     ]
    },
    {
     "q": "Has B been to Spain?",
     "a": [
      "No",
      "No, but B has been to Italy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words about places you have been to and things you have done, and about one place you have never been to. Say how many times you did something.",
   "sub": "A good answer uses at least three -mışam forms, one heç vaxt … -mamışam, and bir dəfə or onlarla dəfə.",
   "use": [
    "heç vaxt",
    "bir dəfə",
    "onlarla dəfə"
   ],
   "model": [
    "Mən səyahət etməyi çox sevirəm. Mən Yaponiyada olmuşam. Qardaşım orada yaşayır, ona görə mən ora onlarla dəfə getmişəm. Orada dadlı yeməklər yemişəm, maraqlı insanlarla danışmışam və bir dəfə panda görmüşəm. İtaliyada da olmuşam. Ora iki dəfə getmişəm: əvvəlcə ailəmlə, sonra dostumla. İtaliya çox gözəl ölkədir. Biz Romada köhnə binalara baxmışıq və çoxlu dondurma yemişik. Amma mən heç vaxt İspaniyada olmamışam. Bu ölkə haqqında çox kitab oxumuşam və bir az ispan dili öyrənmişəm. Ancaq ispanlarla heç vaxt danışmamışam, ona görə bir az qorxuram. Gələn yay dostumla Barselonaya getmək istəyirəm. Orada dənizdə çiməcəyəm və çoxlu şəkil çəkəcəyəm.",
    "The model mixes positive and negative experiences and counts them with onlarla dəfə and bir dəfə."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Əvvəlcə, sonra, nəhayət: telling a story in order",
  "goal": "Tell what happened in order, saying when, while, after and before something happened.",
  "can": [
   "Say when something happened with -anda / -əndə and while with -arkən / -ərkən",
   "Say after with -dan sonra and before with -madan əvvəl",
   "Order a story with əvvəlcə, sonra and nəhayət"
  ],
  "words": [
   [
    "əvvəlcə",
    "first, first of all",
    "adv"
   ],
   [
    "sonra",
    "after, then",
    "adv"
   ],
   [
    "nəhayət",
    "finally",
    "adv"
   ],
   [
    "bundan sonra",
    "from now on",
    "phrase"
   ],
   [
    "günortadan sonra",
    "in the afternoon",
    "phrase"
   ],
   [
    "hazır",
    "ready",
    "adj"
   ],
   [
    "rəqs etmək",
    "to dance",
    "v"
   ],
   [
    "çatmaq",
    "to arrive, to reach",
    "v"
   ],
   [
    "qurtarmaq",
    "to finish, to be over",
    "v"
   ],
   [
    "salamlaşmaq",
    "to greet each other",
    "v"
   ],
   [
    "tennis",
    "tennis",
    "n"
   ],
   [
    "müharibə",
    "war",
    "n"
   ],
   [
    "hədiyyə",
    "gift",
    "n"
   ],
   [
    "qutu",
    "box",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: -anda / -əndə, -dan sonra, -madan əvvəl",
   "summary": "Add -anda / -əndə to a verb to say when: Tom gələndə mən hazır idim (I was ready when Tom came).",
   "body": [
    "To say *when* something happened, add **-anda / -əndə** to the verb stem. The *when* clause comes first and the main clause follows: **Tom gələndə mən hazır idim** (I was ready when Tom came); **Mən oyananda maşında idim** (When I woke up, I was in the car); **Müharibə başlayanda o, Londonda yaşayırdı** (He was living in London when the war broke out).",
    "For *while*, when two things happen at the same time, use **-arkən / -ərkən**: **O, rəqs edərkən yıxıldı** (He fell while dancing); **O tərk edərkən mən çatdım** (I arrived just when he was leaving).",
    "**Sonra** after the ablative means *after*: **Məktəbdən sonra tennis oynadım** (I played tennis after school); **İnqilabdan sonra Fransa respublika oldu** (After the revolution, France became a republic). For *before doing*, put **əvvəl** after the verb in **-madan / -mədən**: **Yatmadan əvvəl pivə içmə!** (Don't drink beer before going to bed!)",
    "To order a story, open with **əvvəlcə** (first) and close with **nəhayət** (finally): **Əvvəlcə salamlaşmaq lazımdır** (First, it is necessary to say hello); **Avtobus nəhayət ki, çatdı** (The bus finally arrived). **Bundan sonra** means *from now on*: **Bundan sonra mən həmişə sizə həqiqəti deyəcəm** (From now on, I'll always tell you the truth)."
   ],
   "ex": [
    [
     "Tom gələndə mən hazır idim.",
     "I was ready when Tom came."
    ],
    [
     "Mən oyananda maşında idim.",
     "When I woke up, I was in the car."
    ],
    [
     "O, rəqs edərkən yıxıldı.",
     "He fell while dancing."
    ],
    [
     "Məktəbdən sonra tennis oynadım.",
     "I played tennis after school."
    ],
    [
     "Yatmadan əvvəl pivə içmə!",
     "Don't drink beer before going to bed!"
    ],
    [
     "Avtobus nəhayət ki, çatdı.",
     "The bus finally arrived."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: I was ready when Tom came.",
     [
      "Tom gələndə mən hazır idim."
     ]
    ],
    [
     "Say in Azerbaijani: When I woke up, I was in the car.",
     [
      "Mən oyananda maşında idim."
     ]
    ],
    [
     "Say in Azerbaijani: He fell while dancing.",
     [
      "O, rəqs edərkən yıxıldı.",
      "O rəqs edərkən yıxıldı."
     ]
    ],
    [
     "Say in Azerbaijani: I played tennis after school.",
     [
      "Məktəbdən sonra tennis oynadım."
     ]
    ],
    [
     "Say in Azerbaijani: The bus finally arrived.",
     [
      "Avtobus nəhayət ki, çatdı.",
      "Avtobus nəhayət çatdı."
     ]
    ],
    [
     "Tell one person: Don't drink beer before going to bed!",
     [
      "Yatmadan əvvəl pivə içmə!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dünən nə etdin?",
   "lines": [
    [
     "A",
     "Dünən nə etdin?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Məktəbdən sonra tennis oynadım.",
     "I played tennis after school."
    ],
    [
     "A",
     "Sonra nə oldu?",
     "And then what happened?"
    ],
    [
     "B",
     "Avtobus nəhayət ki, çatdı. Mən oyananda maşında idim.",
     "The bus finally arrived. When I woke up, I was in the car."
    ],
    [
     "A",
     "Bu gün günortadan sonra tennis oynayacam.",
     "I will play tennis this afternoon."
    ],
    [
     "B",
     "Mən də sənlə gələ bilərəm?",
     "Can I come with you, too?"
    ],
    [
     "A",
     "Əlbəttə.",
     "Of course."
    ]
   ],
   "qs": [
    {
     "q": "What did B do after school?",
     "a": [
      "Played tennis",
      "B played tennis"
     ]
    },
    {
     "q": "When will A play tennis?",
     "a": [
      "This afternoon",
      "Today in the afternoon"
     ]
    }
   ]
  },
  "text": {
   "title": "Boş qutu",
   "kind": "Story",
   "paras": [
    [
     "Müharibə başlayanda o, Londonda yaşayırdı. O hər dəfə bizi ziyarət edəndə kiçik bir hədiyyə gətirirdi.",
     "He was living in London when the war broke out. He brought us a small gift each time he called on us."
    ],
    [
     "Bir dəfə o, bizi ziyarət edəndə kiçik bir qutu gətirdi. O tərk edərkən mən çatdım. Mən açanda qutu boş idi.",
     "Once, when he visited us, he brought a small box. I arrived just when he was leaving. The box was empty when I opened it."
    ],
    [
     "Nəhayət, o, mənə dedi ki, burda xoşbəxtdir. Bu artıq bir neçə dəfə mənim başıma gəlib.",
     "Finally, he told me that he was happy here. That's already happened to me several times."
    ]
   ],
   "qs": [
    {
     "q": "Where was he living when the war broke out?",
     "a": [
      "In London",
      "London"
     ]
    },
    {
     "q": "What did he bring each time he visited?",
     "a": [
      "A small gift",
      "A gift"
     ]
    },
    {
     "q": "What was in the box?",
     "a": [
      "Nothing",
      "It was empty"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dedi ki …: reporting what people said and asked",
  "goal": "Report what someone said or asked, with dedi ki or with a -dığını clause.",
  "can": [
   "Report speech with dedi ki: O dedi ki, xoşbəxtdir",
   "Report speech compactly with -dığını dedi: Tom Məryəmin hündür olduğunu dedi",
   "Report questions with soruşdu / soruşdum"
  ],
  "words": [
   [
    "demək",
    "to say",
    "v"
   ],
   [
    "soruşmaq",
    "to ask (a question)",
    "v"
   ],
   [
    "təqaüdə çıxmaq",
    "to retire",
    "v"
   ],
   [
    "hündür",
    "tall",
    "adj"
   ],
   [
    "fikir",
    "opinion, thought",
    "n"
   ],
   [
    "köhnə",
    "old",
    "adj"
   ],
   [
    "güvənli",
    "safe",
    "adj"
   ],
   [
    "hər şey",
    "everything",
    "phrase"
   ],
   [
    "ad günü",
    "birthday",
    "n"
   ],
   [
    "düşünmək",
    "to think",
    "v"
   ],
   [
    "ədalətli",
    "fair",
    "adj"
   ],
   [
    "xoşlamaq",
    "to like",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported speech: dedi ki and -dığını dedi",
   "summary": "Report what someone said with dedi ki and the words as they were said: O dedi ki, xoşbəxtdir (She said that she was happy).",
   "body": [
    "The simplest way to report speech is **dedi ki** followed by the words as they were said, with the tense unchanged: **O dedi ki, xoşbəxtdir** (She said that she was happy; literally *she said: she is happy*); **Dedilər ki, hər şey yaxşıdır** (They said it was all right). The hearer goes in the dative: **O, mənə dedi ki, atası həkimdir** (He told me that his father was a doctor).",
    "A more compact pattern turns the reported clause into a verb noun with **-dığını / -diyini / -duğunu / -düyünü** and puts it before **dedi**: **Tom Məryəmin hündür olduğunu dedi** (Tom said that Mary was tall); **Tom bizimlə gəlmək istədiyini dedi** (Tom said that he wanted to go with us). The subject of the reported clause takes the genitive: **Məryəmin**.",
    "In the negative, **-ma / -mə** comes before the suffix: **Tom ad günü üçün heç nə istəmədiyini dedi** (Tom said he didn't want anything for his birthday). The same verb noun works with **düşünmək** (to think): **Tomun bu günortadan sonra evdə olacağını düşünmürəm** (I don't think that Tom will be at home this afternoon).",
    "Reported questions use **soruşmaq** (to ask), with the person asked in the ablative: **Ondan maşınımı harda saxlamalı olduğumu soruşdum** (I asked him where I should park my car); **Mən müəllimdən hansının daha yaxşı olduğunu soruşdum** (I asked the teacher which was the better). A simple object works too: **Tom mənim fikrimi soruşdu** (Tom asked for my opinion)."
   ],
   "ex": [
    [
     "O dedi ki, xoşbəxtdir.",
     "She said that she was happy."
    ],
    [
     "Dedilər ki, hər şey yaxşıdır.",
     "They said it was all right."
    ],
    [
     "Tom Məryəmin hündür olduğunu dedi.",
     "Tom said that Mary was tall."
    ],
    [
     "Tom ad günü üçün heç nə istəmədiyini dedi.",
     "Tom said he didn't want anything for his birthday."
    ],
    [
     "Ondan maşınımı harda saxlamalı olduğumu soruşdum.",
     "I asked him where I should park my car."
    ],
    [
     "Tom mənim fikrimi soruşdu.",
     "Tom asked for my opinion."
    ]
   ],
   "drills": [
    [
     "Report with dedi ki: She said that she was happy.",
     [
      "O dedi ki, xoşbəxtdir."
     ]
    ],
    [
     "Report with dedi ki: They said it was all right.",
     [
      "Dedilər ki, hər şey yaxşıdır."
     ]
    ],
    [
     "Report with -dığını dedi: Tom said that Mary (Məryəm) was tall.",
     [
      "Tom Məryəmin hündür olduğunu dedi."
     ]
    ],
    [
     "Report with -dığını dedi: Tom said that he wanted to go with us.",
     [
      "Tom bizimlə gəlmək istədiyini dedi."
     ]
    ],
    [
     "Say in Azerbaijani: Tom asked for my opinion.",
     [
      "Tom mənim fikrimi soruşdu."
     ]
    ],
    [
     "Report with dedi ki: He said that he bought an old car.",
     [
      "O dedi ki, köhnə bir maşın alıb."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom nə dedi?",
   "lines": [
    [
     "A",
     "Tom nə dedi?",
     "What did Tom say?"
    ],
    [
     "B",
     "Tom dedi ki, Meri təqaüdə çıxıb.",
     "Tom said that Mary is retired."
    ],
    [
     "A",
     "Həqiqətən? Bəs Meri nə dedi?",
     "Really? And what did Mary say?"
    ],
    [
     "B",
     "O dedi ki, xoşbəxtdir.",
     "She said that she was happy."
    ],
    [
     "A",
     "Tom mənim fikrimi soruşdu.",
     "Tom asked for my opinion."
    ],
    [
     "B",
     "Bilmirəm. Sən nə düşünürsən?",
     "I don't know. What do you think?"
    ],
    [
     "A",
     "Düşünürəm ki, ədalətlidir.",
     "I think it's fair."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about Mary?",
     "a": [
      "That she has retired",
      "She is retired"
     ]
    },
    {
     "q": "How does Mary feel, according to B?",
     "a": [
      "Happy",
      "She is happy"
     ]
    },
    {
     "q": "What did Tom ask A for?",
     "a": [
      "A's opinion",
      "His opinion"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Əvvəllər … indi: habits then and now",
  "goal": "Describe what you used to do, what no longer happens, and how often you do things now.",
  "can": [
   "Say what used to happen with əvvəllər and -ırdı: Əvvəllər onlarla işləyirdim",
   "Say something no longer happens with daha / artıq + negative: O, daha orada yaşamır",
   "Say how often with bəzən, hərdən and tez-tez"
  ],
  "words": [
   [
    "əvvəllər",
    "formerly, in the past",
    "adv"
   ],
   [
    "bəzən",
    "sometimes",
    "adv"
   ],
   [
    "hərdən",
    "now and then",
    "adv"
   ],
   [
    "tez-tez",
    "often",
    "adv"
   ],
   [
    "bir-birimizi",
    "each other (object)",
    "phrase"
   ],
   [
    "xəstəxana",
    "hospital",
    "n"
   ],
   [
    "bina",
    "building",
    "n"
   ],
   [
    "əsgər",
    "soldier",
    "n"
   ],
   [
    "dəyişmək",
    "to change",
    "v"
   ],
   [
    "taksi sürücüsü",
    "taxi driver",
    "n"
   ],
   [
    "kinoteatr",
    "cinema",
    "n"
   ],
   [
    "supermarket",
    "supermarket",
    "n"
   ]
  ],
  "grammar": {
   "title": "Past habits and change: əvvəllər, -ırdı, daha … -mır",
   "summary": "Use -ırdı with əvvəllər for what used to happen: Əvvəllər onlarla işləyirdim (I used to work with them).",
   "body": [
    "To say what used to happen, use the past continuous **-ırdı / -irdi / -urdu / -ürdü** (the present **-ır** plus **-dı**), often with **əvvəllər** (formerly): **Əvvəllər onlarla işləyirdim** (I used to work with them); **Bu fabrikdə işləyirdim** (I worked in this factory). A repeated past event works the same way: **Bu hər payız baş verirdi** (This was happening every autumn).",
    "For a past state, put **əvvəllər** with **idi**: **Tom əvvəllər əsgər idi** (Tom used to be a soldier); **Əvvəllər bu bina xəstəxana idi** (Formerly this building was a hospital).",
    "To say something no longer happens, use **daha** or **artıq** with a negative present: **O, daha orada yaşamır** (She doesn't live there any more); **Mən artıq Azərbaycana getmirəm** (I am not going to Azerbaijan anymore).",
    "For present habits, **bəzən** and **hərdən** mean *sometimes* and **tez-tez** means *often*: **Hərdən kinoteatra gedirəm** (I sometimes go to the cinema); **Supermarketdə bir-birimizi tez-tez görürük** (We see each other at the supermarket now and then). Change itself is **dəyişmək**: **Tom dəyişib** (Tom's changed)."
   ],
   "ex": [
    [
     "Əvvəllər onlarla işləyirdim.",
     "I used to work with them."
    ],
    [
     "Tom əvvəllər əsgər idi.",
     "Tom used to be a soldier."
    ],
    [
     "Əvvəllər bu bina xəstəxana idi.",
     "Formerly this building was a hospital."
    ],
    [
     "O, daha orada yaşamır.",
     "She doesn't live there any more."
    ],
    [
     "Hərdən kinoteatra gedirəm.",
     "I sometimes go to the cinema."
    ],
    [
     "Bu yer əvvəllər olduğu kimi görünür.",
     "This place looks just the same as it used to."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani: I used to work with them.",
     [
      "Əvvəllər onlarla işləyirdim."
     ]
    ],
    [
     "Say in Azerbaijani: Tom used to be a soldier.",
     [
      "Tom əvvəllər əsgər idi."
     ]
    ],
    [
     "Say in Azerbaijani: Formerly this building was a hospital.",
     [
      "Əvvəllər bu bina xəstəxana idi."
     ]
    ],
    [
     "Say in Azerbaijani with daha: She doesn't live there any more.",
     [
      "O, daha orada yaşamır.",
      "O daha orada yaşamır."
     ]
    ],
    [
     "Say in Azerbaijani with hərdən: I sometimes go to the cinema.",
     [
      "Hərdən kinoteatra gedirəm."
     ]
    ],
    [
     "Say in Azerbaijani: Tom's changed.",
     [
      "Tom dəyişib."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom dəyişib",
   "lines": [
    [
     "A",
     "Tom dəyişib.",
     "Tom's changed."
    ],
    [
     "B",
     "Necə?",
     "How?"
    ],
    [
     "A",
     "Tom əvvəllər əsgər idi. İndi o, taksi sürücüsüdür.",
     "Tom used to be a soldier. Now he is a taxi driver."
    ],
    [
     "B",
     "Bəs Meri?",
     "And Mary?"
    ],
    [
     "A",
     "O, daha orada yaşamır.",
     "She doesn't live there any more."
    ],
    [
     "B",
     "Əvvəllər onlarla işləyirdim. Hərdən onunla tennis oynayıram.",
     "I used to work with them. I sometimes play tennis with her."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom use to be?",
     "a": [
      "A soldier"
     ]
    },
    {
     "q": "What does Tom do now?",
     "a": [
      "He is a taxi driver",
      "Taxi driver"
     ]
    },
    {
     "q": "What does B sometimes do with Mary?",
     "a": [
      "Plays tennis",
      "Play tennis"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Əgər bilsəydi …: unreal conditions and wishes",
  "goal": "Talk about situations that are not real, give advice with if I were you, and express wishes with kaş ki.",
  "can": [
   "Build unreal conditions with -saydı … -ardı: Əgər o həqiqəti bilsəydi, mənə deyərdi",
   "Give advice with Sənin yerində olsaydım …",
   "Express wishes with kaş ki: Kaş ki, daha arıq olaydım"
  ],
  "words": [
   [
    "kaş ki",
    "if only, I wish",
    "phrase"
   ],
   [
    "yerində",
    "in (someone's) place",
    "phrase"
   ],
   [
    "varlı",
    "rich",
    "adj"
   ],
   [
    "arıq",
    "thin",
    "adj"
   ],
   [
    "həqiqət",
    "truth",
    "n"
   ],
   [
    "istirahət",
    "rest, time off",
    "n"
   ],
   [
    "minnətdar",
    "grateful",
    "adj"
   ],
   [
    "güvənmək",
    "to trust",
    "v"
   ],
   [
    "tanımaq",
    "to know (a person)",
    "v"
   ],
   [
    "içəri",
    "inside, in",
    "adv"
   ],
   [
    "buraxmaq",
    "to let (in), to release",
    "v"
   ],
   [
    "qəbul etmək",
    "to accept",
    "v"
   ],
   [
    "dünya",
    "world",
    "n"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes: -saydı, -ardı, kaş ki",
   "summary": "Add -saydı to the condition and -ardı to the result for what is not real: Əgər o həqiqəti bilsəydi, mənə deyərdi (If he'd known the truth, he'd have told me).",
   "body": [
    "An unreal condition adds **-saydı / -səydi** plus a personal ending to the verb: **olsaydım**, **bilsəydi**. The result clause uses **-ardı / -ərdi**: **Əgər o həqiqəti bilsəydi, mənə deyərdi** (If he'd known the truth, he'd have told me). Compare the real condition from B1 with **-sa / -sə**: **Maşınım olsa yaxşı olardı** (It would be good if I had a car).",
    "The same pair describes a present situation that is not real: **Ax! Əgər varlı olsaydım özümə İspaniyada ev alardım** (Ah! If I were rich, I'd buy myself a house in Spain). It is also the usual way to advise: **Sənin yerində olsaydım bunu etməzdim** (I wouldn't do that if I were you). The negative of **-ardı** is **-mazdı / -məzdi**: **etməzdim**.",
    "The form does not change for the past: **Əgər dünən işləsəydiz, bu gün istirahət gününüz olardı** (If you had worked yesterday, you would have a day off today). Time words such as **dünən** and **bu gün** show the time. With **bilmək** the result means *could*: **Əgər həqiqətən istəsəydim, bunu edə bilərdim** (I could do that if I really wanted to); **Bu Tom üçün daha pis ola bilərdi** (It could have been worse for Tom).",
    "On its own, **-ardı** makes a statement hypothetical or polite: **Minnətdar olardım** (I'd be grateful); **Qəbul edərdim** (I'd accept).",
    "Wishes use **kaş ki** (or just **kaş**) with the verb in **-aydı / -əydi**: **Kaş ki, daha arıq olaydım** (I wish that I were thinner); **Kaş hamı çıxıb, gedəydi** (I wish everyone would just go away)."
   ],
   "ex": [
    [
     "Əgər o həqiqəti bilsəydi, mənə deyərdi.",
     "If he'd known the truth, he'd have told me."
    ],
    [
     "Sənin yerində olsaydım bunu etməzdim.",
     "I wouldn't do that if I were you."
    ],
    [
     "Ax! Əgər varlı olsaydım özümə İspaniyada ev alardım.",
     "Ah! If I were rich, I'd buy myself a house in Spain."
    ],
    [
     "Əgər dünən işləsəydiz, bu gün istirahət gününüz olardı.",
     "If you had worked yesterday, you would have a day off today."
    ],
    [
     "Səni daha yaxşı tanısaydım, bəlkə də səni içəri buraxardım.",
     "If I knew you better, perhaps I would have let you in."
    ],
    [
     "Kaş ki, daha arıq olaydım.",
     "I wish that I were thinner."
    ]
   ],
   "drills": [
    [
     "Advise a friend: I wouldn't do that if I were you.",
     [
      "Sənin yerində olsaydım bunu etməzdim."
     ]
    ],
    [
     "Say in Azerbaijani: If he'd known the truth, he'd have told me.",
     [
      "Əgər o həqiqəti bilsəydi, mənə deyərdi.",
      "O həqiqəti bilsəydi, mənə deyərdi."
     ]
    ],
    [
     "Say in Azerbaijani with kaş ki: I wish that I were thinner.",
     [
      "Kaş ki, daha arıq olaydım.",
      "Kaş daha arıq olaydım."
     ]
    ],
    [
     "Say in Azerbaijani: I'd be grateful.",
     [
      "Minnətdar olardım."
     ]
    ],
    [
     "Say in Azerbaijani: I could do that if I really wanted to.",
     [
      "Əgər həqiqətən istəsəydim, bunu edə bilərdim.",
      "Həqiqətən istəsəydim, bunu edə bilərdim."
     ]
    ],
    [
     "Say in Azerbaijani: Ah! If I were rich, I'd buy myself a house in Spain.",
     [
      "Ax! Əgər varlı olsaydım özümə İspaniyada ev alardım.",
      "Əgər varlı olsaydım özümə İspaniyada ev alardım."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kaş ki …",
   "lines": [
    [
     "A",
     "Bu gün çox yorğunam.",
     "I'm very tired today."
    ],
    [
     "B",
     "Əgər dünən işləsəydiz, bu gün istirahət gününüz olardı.",
     "If you had worked yesterday, you would have a day off today."
    ],
    [
     "A",
     "Bilirəm. Kaş ki, varlı olaydım.",
     "I know. I wish I were rich."
    ],
    [
     "B",
     "Niyə?",
     "Why?"
    ],
    [
     "A",
     "Əgər varlı olsaydım özümə İspaniyada ev alardım.",
     "If I were rich, I'd buy myself a house in Spain."
    ],
    [
     "B",
     "Mən də İspaniyada yaşamaq istərdim.",
     "I would like to live in Spain too."
    ]
   ],
   "qs": [
    {
     "q": "Why doesn't A have a day off today, according to B?",
     "a": [
      "A didn't work yesterday",
      "Because A did not work yesterday"
     ]
    },
    {
     "q": "What would A buy if A were rich?",
     "a": [
      "A house in Spain",
      "A house"
     ]
    }
   ]
  },
  "text": {
   "title": "Kaş ki …",
   "kind": "Opinion",
   "paras": [
    [
     "Əgər dünya hazırki formasında olmasaydı, mən hər kəsə güvənə bilərdim. Kaş hamı çıxıb, gedəydi.",
     "If the world weren't in the shape it is now, I could trust anyone. I wish everyone would just go away."
    ],
    [
     "Ax! Əgər varlı olsaydım özümə İspaniyada ev alardım. Kaş ki, daha arıq olaydım.",
     "Ah! If I were rich, I'd buy myself a house in Spain. I wish that I were thinner."
    ],
    [
     "Amma bu, hamının başına gələ bilərdi. Əgər həqiqətən istəsəydim, bunu edə bilərdim.",
     "But this could have happened to anybody. I could do that if I really wanted to."
    ]
   ],
   "qs": [
    {
     "q": "When could the writer trust anyone?",
     "a": [
      "If the world weren't in the shape it is now",
      "If the world were different"
     ]
    },
    {
     "q": "Where would the writer buy a house?",
     "a": [
      "In Spain",
      "Spain"
     ]
    },
    {
     "q": "What does the writer wish about their body?",
     "a": [
      "To be thinner",
      "That they were thinner"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 100–130 words about how your life would be different if one thing were not as it is. Use at least two unreal conditions and one wish.",
   "sub": "A good answer uses -saydı … -ardı at least twice, one kaş ki sentence, and a could with bilərdim.",
   "use": [
    "kaş ki",
    "varlı"
   ],
   "model": [
    "Mən kiçik bir mənzildə yaşayıram və çox işləyirəm. Əgər varlı olsaydım, həyatım tamam başqa cür olardı. Əvvəlcə özümə İspaniyada, dənizin yanında ev alardım. Hər səhər dənizi görərdim, axşamlar isə dostlarımı yeməyə dəvət edərdim. Əgər hər gün işə getməsəydim, daha çox vaxtım olardı. Onda ispan dilini öyrənə bilərdim. Valideynlərimə də kömək edərdim və tez-tez onlarla birlikdə səyahət edərdim. Kaş ki, bu arzum bir gün həqiqət olaydı! Amma düşünürəm ki, pul hər şeyi dəyişməzdi. Varlı olsaydım da, köhnə dostlarımı unutmazdım. Bəlkə də yeni tanışlarıma güvənə bilməzdim, çünki onların məni, yoxsa pulumu sevdiyini bilməzdim. Əslində, həyatımı dəyişmək üçün varlı olmaq vacib deyil. Əgər həqiqətən istəsəydim, bunu indi də edə bilərdim. Həyatda ailə və sağlamlıq puldan daha vacibdir.",
    "The model combines unreal conditions, a could with bilərdim and a wish with kaş ki."
   ]
  }
 },
 {
  "level": "B2",
  "title": "İcazə vermə, məsləhət görürəm: requests, permission and advice",
  "goal": "Say what you want others to do, ask someone to do something, give or refuse permission, and give advice.",
  "can": [
   "Say you want someone to act with -mağınızı istəyirəm: Onlarla işləməyinizi istəyirəm",
   "Ask with xahiş etmək and allow with icazə vermək / imkan vermək",
   "Say let me with qoy and advise with məsləhət görmək"
  ],
  "words": [
   [
    "icazə vermək",
    "to allow, to let",
    "v"
   ],
   [
    "icazə",
    "permission",
    "n"
   ],
   [
    "qoy",
    "let (me)",
    "particle"
   ],
   [
    "imkan vermək",
    "to let, to allow",
    "v"
   ],
   [
    "məsləhət görmək",
    "to advise, to recommend",
    "v"
   ],
   [
    "məsləhət",
    "advice",
    "n"
   ],
   [
    "xahiş etmək",
    "to ask (someone to do something)",
    "v"
   ],
   [
    "incitmək",
    "to hurt",
    "v"
   ],
   [
    "tərcümə etmək",
    "to translate",
    "v"
   ],
   [
    "sənəd",
    "document",
    "n"
   ],
   [
    "yazılı",
    "written",
    "adj"
   ],
   [
    "restoran",
    "restaurant",
    "n"
   ],
   [
    "şərab",
    "wine",
    "n"
   ]
  ],
  "grammar": {
   "title": "Getting others to act: -mağınızı istəyirəm, icazə vermək, məsləhət görmək",
   "summary": "Turn the action into a verb noun with a possessive ending before istəmək: Onlarla işləməyinizi istəyirəm (I want you to work with them).",
   "body": [
    "To say you want someone else to do something, turn the action into a verb noun with **-mağ- / -məy-**, add the possessive ending for that person and the accusative, then add **istəmək**: **Onlarla işləməyinizi istəyirəm** (I want you to work with them); **Tom Merinin getməyini istəmir** (Tom doesn't want Mary to go). **İstərdim** is softer: **Bu sənədi fransız dilinə tərcümə etməyinizi istərdim** (I'd like you to translate this document into French).",
    "To ask someone to do something, use **xahiş etmək** with the person in the ablative and the verb in **-masını / -məsini**: **Mən ondan bunu etməsini xahiş etdim** (I asked him to do that); **Ziri Rimadan ona kömək etməsini xahiş etdi** (Ziri asked Rima to help him).",
    "Permission is **icazə vermək** with the dative of a verb noun: **O mənə getməyə icazə verdi** (She allowed me to go); **Tom uşaqlarına şərab içməyə icazə vermir** (Tom doesn't let his children drink wine). *Don't let X do Y* uses **-masına / -məsinə icazə vermə**: **Tomun Merini incitməsinə icazə vermə!** (Don't let Tom hurt Mary.) **İmkan vermək** works the same way: **Tom mənə danışmağa imkan vermədi** (Tom didn't let me talk).",
    "**Qoy** with the first person means *let me*: **Qoy mən gedim birinci** (Let me go first); **Qoy işimi görüm!** (Let me do my job). Advice uses **məsləhət görmək**: **Mən o restoranı məsləhət görürəm** (I recommend that restaurant); **Yeməyə nə məsləhət görərdin?** (What would you recommend we eat?)"
   ],
   "ex": [
    [
     "Onlarla işləməyinizi istəyirəm.",
     "I want you to work with them."
    ],
    [
     "Mən ondan bunu etməsini xahiş etdim.",
     "I asked him to do that."
    ],
    [
     "O mənə getməyə icazə verdi.",
     "She allowed me to go."
    ],
    [
     "Tomun Merini incitməsinə icazə vermə!",
     "Don't let Tom hurt Mary."
    ],
    [
     "Qoy mən gedim birinci.",
     "Let me go first."
    ],
    [
     "Mən o restoranı məsləhət görürəm.",
     "I recommend that restaurant."
    ]
   ],
   "drills": [
    [
     "Say in Azerbaijani, to several people (siz): I want you to work with them.",
     [
      "Onlarla işləməyinizi istəyirəm."
     ]
    ],
    [
     "Say in Azerbaijani with xahiş etmək: I asked him to do that.",
     [
      "Mən ondan bunu etməsini xahiş etdim.",
      "Ondan bunu etməsini xahiş etdim."
     ]
    ],
    [
     "Say in Azerbaijani: She allowed me to go.",
     [
      "O mənə getməyə icazə verdi."
     ]
    ],
    [
     "Tell one person: Don't let Tom hurt Mary!",
     [
      "Tomun Merini incitməsinə icazə vermə!"
     ]
    ],
    [
     "Say in Azerbaijani with qoy: Let me do my job!",
     [
      "Qoy işimi görüm!"
     ]
    ],
    [
     "Say in Azerbaijani: I recommend that restaurant.",
     [
      "Mən o restoranı məsləhət görürəm.",
      "O restoranı məsləhət görürəm."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Hansı restoran?",
   "lines": [
    [
     "A",
     "Yeməyə nə məsləhət görərdin?",
     "What would you recommend we eat?"
    ],
    [
     "B",
     "Mən o restoranı məsləhət görürəm.",
     "I recommend that restaurant."
    ],
    [
     "A",
     "Tom da gəlmək istəyir. Onunla danışmağını istəyirəm.",
     "Tom wants to come too. I want you to talk to him."
    ],
    [
     "B",
     "Qoy mən Tomla danışım.",
     "Let me talk to Tom."
    ],
    [
     "A",
     "Yaxşı. Amma Tom uşaqlarına şərab içməyə icazə vermir.",
     "OK. But Tom doesn't let his children drink wine."
    ],
    [
     "B",
     "Mən də uşaqlarıma axşam vaxtı çölə çıxmağa icazə vermirəm.",
     "I don't let my children go out at night either."
    ]
   ],
   "qs": [
    {
     "q": "What does B recommend?",
     "a": [
      "That restaurant",
      "A restaurant"
     ]
    },
    {
     "q": "What does A want B to do?",
     "a": [
      "Talk to Tom",
      "To talk to Tom"
     ]
    },
    {
     "q": "What doesn't Tom let his children do?",
     "a": [
      "Drink wine"
     ]
    }
   ]
  }
 }
]);
