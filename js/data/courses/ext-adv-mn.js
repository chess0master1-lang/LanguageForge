import { advBlock } from './_adv.js';

// Mongolian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MN = advBlock('mn', 25, [
 {
  "level": "A2",
  "title": "Чадна, болох уу: ability and permission",
  "goal": "Say what you can and cannot do, ask whether you may do something, and say that something is not allowed or impossible.",
  "can": [
   "Say what I can do with -ж чадна and what I cannot do with -ж чадахгүй",
   "Ask permission with -ж болох уу? and refuse it with -ж болохгүй",
   "Say that something is impossible with боломжгүй"
  ],
  "words": [
   [
    "чадна",
    "can, will be able to",
    "v",
    "chadna"
   ],
   [
    "чадахгүй",
    "cannot",
    "v",
    "chadakhgüi"
   ],
   [
    "чаддаг",
    "can (as a general skill)",
    "v",
    "chaddag"
   ],
   [
    "болох уу",
    "may I? is it all right?",
    "phrase",
    "bolokh uu"
   ],
   [
    "болохгүй",
    "must not, is not allowed",
    "v",
    "bolokhgüi"
   ],
   [
    "зээлж",
    "borrowing (converb of зээлэх, to borrow)",
    "v",
    "zeelj"
   ],
   [
    "шүхрийг",
    "the umbrella (object form)",
    "n",
    "shükhriig"
   ],
   [
    "цанаар",
    "on skis",
    "adv",
    "tsanaar"
   ],
   [
    "гулгаж",
    "sliding, skiing (converb)",
    "v",
    "gulgaj"
   ],
   [
    "амархан",
    "easily",
    "adv",
    "amarkhan"
   ],
   [
    "хуурч",
    "deceiving (converb of хуурах)",
    "v",
    "khuurch"
   ],
   [
    "боломжгүй",
    "impossible",
    "adj",
    "bolomjgüi"
   ],
   [
    "зогсож",
    "stopping (converb)",
    "v",
    "zogsoj"
   ]
  ],
  "grammar": {
   "title": "Ability and permission: -ж чадна, -ж болох уу",
   "summary": "Put чадна after a verb in -ж to say you can do it: Бид явж чадна (Bid yavj chadna — we can go).",
   "body": [
    "To say you **can** do something, put the verb in its linking form ending in **-ж / -ч** and add **чадна**: *Би цанаар гулгаж чадна* (I can ski), *Бид уулзаж чадна* (we can meet). The main verb comes first and **чадна** last, as Mongolian puts the verb at the end of the clause.",
    "The negative is a suffix on the same verb: **чадахгүй** (cannot), as in *Би чамайг хуурч чадахгүй* (I can’t lie to you). Add **байна** for what you cannot do right now: *Би унтаж чадахгүй байна* (I can’t sleep).",
    "For a skill you have in general, use the habitual form **чаддаг**: *Би Испаниар амархан уншиж чаддаг* (I can read Spanish with ease). To ask about ability, use **чадах уу?**: *Та цанаар гулгаж чадах уу?* (Can you ski?).",
    "Permission uses **болох** (to be all right) in the same pattern. Ask with **-ж болох уу?**: *Би одоо явж болох уу?* (Can I go now?), *Би чиний шүхрийг зээлж болох уу?* (Can I borrow your umbrella?). Say “you may” with **болно**: *Та хүссэн газартаа очиж болно*; say “you must not” with **болохгүй**: *Чи одоо зогсож болохгүй* (you can’t stop now).",
    "To call something impossible, use **боломжгүй**: *Тийм байж боломжгүй юм!* (It can’t be!)."
   ],
   "ex": [
    [
     "Би цанаар гулгаж чадна.",
     "Bi tsanaar gulgaj chadna. — I can ski."
    ],
    [
     "Би чамайг хуурч чадахгүй.",
     "Bi chamaig khuurch chadakhgüi. — I can’t lie to you."
    ],
    [
     "Би Испаниар амархан уншиж чаддаг.",
     "Bi Ispaniar amarkhan unshij chaddag. — I can read Spanish with ease."
    ],
    [
     "Би одоо явж болох уу?",
     "Bi odoo yavj bolokh uu? — Can I go now?"
    ],
    [
     "Чи одоо зогсож болохгүй.",
     "Chi odoo zogsoj bolokhgüi. — You can’t stop now."
    ],
    [
     "Та хүссэн газартаа очиж болно.",
     "Ta khüssen gazartaa ochij bolno. — You may go wherever you like."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: I can ski.",
     [
      "Би цанаар гулгаж чадна."
     ]
    ],
    [
     "Ask in Mongolian, politely (та): Can you ski?",
     [
      "Та цанаар гулгаж чадах уу?"
     ]
    ],
    [
     "Say in Mongolian: I can’t sleep (right now).",
     [
      "Би унтаж чадахгүй байна."
     ]
    ],
    [
     "Ask in Mongolian (to a friend, чи): Can I borrow your umbrella?",
     [
      "Би чиний шүхрийг зээлж болох уу?"
     ]
    ],
    [
     "Say in Mongolian (to a friend, чи): You can’t stop now.",
     [
      "Чи одоо зогсож болохгүй."
     ]
    ],
    [
     "Exclaim in Mongolian with боломжгүй: It can’t be!",
     [
      "Тийм байж боломжгүй юм!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At a friend’s door",
   "lines": [
    [
     "A",
     "Би байна. Орж болох уу?",
     "Bi baina. Orj bolokh uu? — It’s me. Can I come in?"
    ],
    [
     "B",
     "Тийм ээ, яагаад болохгүй гэж?",
     "Tiim ee, yaagaad bolokhgüi gej? — Sure, why not?"
    ],
    [
     "A",
     "Би чиний шүхрийг зээлж болох уу?",
     "Bi chinii shükhriig zeelj bolokh uu? — Can I borrow your umbrella?"
    ],
    [
     "B",
     "Нэгийг аваарай. Та цанаар гулгаж чадах уу?",
     "Negiig avaarai. Ta tsanaar gulgaj chadakh uu? — Please take one. Can you ski?"
    ],
    [
     "A",
     "Би цанаар гулгаж чадна.",
     "Bi tsanaar gulgaj chadna. — I can ski."
    ],
    [
     "B",
     "Бид уулзаж чадна.",
     "Bid uulzaj chadna. — We can meet."
    ],
    [
     "A",
     "Дараа уулзая.",
     "Daraa uulzaya. — See you next time!"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to borrow?",
     "a": [
      "An umbrella",
      "B’s umbrella"
     ]
    },
    {
     "q": "Can A ski?",
     "a": [
      "Yes",
      "Yes, A can ski"
     ]
    }
   ]
  },
  "text": {
   "title": "A note from the mountains",
   "kind": "Letter",
   "paras": [
    [
     "Сайн байна уу? Би амралттай байна. Би аялах дуртай.",
     "Sain baina uu? Bi amralttai baina. Bi ayalakh durtai. — Hello! I’m on vacation. I like to travel."
    ],
    [
     "Би ууланд байсан. Би цанаар гулгаж чадна. Өнөөдөр муухай хүйтэн байна.",
     "Bi uuland baisan. Bi tsanaar gulgaj chadna. Önöödör muukhai khüiten baina. — I was in the mountains. I can ski. It’s awfully cold today."
    ],
    [
     "Чи бидэнтэй цуг явах уу? Бид уулзаж чадна. Дараа уулзая.",
     "Chi bidentei tsug yavakh uu? Bid uulzaj chadna. Daraa uulzaya. — Can you go with us? We can meet. See you next time!"
    ]
   ],
   "qs": [
    {
     "q": "Where was the writer?",
     "a": [
      "In the mountains"
     ]
    },
    {
     "q": "What can the writer do?",
     "a": [
      "Ski",
      "The writer can ski"
     ]
    },
    {
     "q": "What is the weather like today?",
     "a": [
      "Awfully cold",
      "Very cold"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend. Say two things you can do and one thing you cannot do at the moment, then ask permission to borrow something.",
   "sub": "Uses -ж чадна and -ж чадахгүй for ability, asks permission with -ж болох уу?, and ends with a friendly closing.",
   "use": [
    "чадна",
    "чадахгүй",
    "болох уу"
   ],
   "model": [
    "Би цанаар гулгаж чадна. Би Испаниар амархан уншиж чаддаг. Гэвч би унтаж чадахгүй байна. Би чиний шүхрийг зээлж болох уу? Дараа уулзая.",
    "The model contrasts a general skill (чаддаг) with a present inability (чадахгүй байна) and asks permission politely."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Хараахан, аль хэдийнээ: experiences and results",
  "goal": "Talk about what you have experienced, what has already happened and what has not happened yet.",
  "can": [
   "Say what I have done before with -ж байсан",
   "Say something has already happened with аль хэдийнээ … -чихсан",
   "Say something has not happened yet with хараахан … -аагүй байна"
  ],
  "words": [
   [
    "хараахан",
    "yet (with a negative)",
    "adv",
    "kharaakhan"
   ],
   [
    "аль хэдийнээ",
    "already",
    "adv",
    "ali khediinee"
   ],
   [
    "эхэлчихсэн",
    "has (already) begun",
    "v",
    "ekhelchikhsen"
   ],
   [
    "харчихсан",
    "have (already) seen",
    "v",
    "kharchikhsan"
   ],
   [
    "саяхан",
    "just, recently",
    "adv",
    "sayakhan"
   ],
   [
    "эргэж",
    "turning, returning (converb)",
    "v",
    "ergej"
   ],
   [
    "очиж",
    "going (converb of очих, to go to)",
    "v",
    "ochij"
   ],
   [
    "буцаагүй",
    "has not returned",
    "v",
    "butsaagüi"
   ],
   [
    "цэвэрлээгүй",
    "has not cleaned",
    "v",
    "tseverleegüi"
   ],
   [
    "мэдээгүй",
    "did not know, does not know yet",
    "v",
    "medeegüi"
   ],
   [
    "амжсан",
    "managed (to do in time)",
    "v",
    "amjsan"
   ],
   [
    "ганц л удаа",
    "only once",
    "phrase",
    "gants l udaa"
   ],
   [
    "сүүлийн үед",
    "recently, lately",
    "phrase",
    "süüliin üyed"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: -ж байсан, -чихсан, хараахан",
   "summary": "Say what you have experienced with -ж байсан: Би Японд очиж байсан (Bi Yapond ochij baisan — I have been to Japan).",
   "body": [
    "For an **experience** (“have ever done”), put the verb in **-ж** and add **байсан**: *Би Японд очиж байсан* or *Би Япон явж байсан* (I have been to Japan). Say how often with a phrase such as **ганц л удаа**: *Би Токиод ганц л удаа байсан* (I have been to Tokyo only once). The negative experience is *Би тэнд хэзээ ч байгаагүй* (I’ve never been there).",
    "For a **result** that is already in place, colloquial Mongolian uses **-чихсан** (and **-чихлаа** for something that has just happened): *Бид тэднийг харчихсан* (we’ve seen them), *Би ойд замаа алдчихлаа* (I lost my way in the forest). **Аль хэдийнээ** stresses “already”: *Тэр аль хэдийнээ эхэлчихсэн* (he has already begun).",
    "For **not yet**, put **хараахан** before a negative past in **-аагүй / -ээгүй** and add **байна**: *Тэр хараахан буцаагүй байна* (he hasn’t returned yet), *Бид хариуг нь хараахан мэдээгүй байна* (we don’t yet know the results). As a question: *Чи өрөөгөө хараахан цэвэрлээгүй байна уу?* (Have you cleaned your room yet?).",
    "For **just now**, use **саяхан**: *Тэр саяхан эргэж ирэв* (he has just come back). **Амжсан уу?** asks whether someone has managed to do something yet: *Мэдээ сонсож амжсан уу?* (Have you heard the news yet?)."
   ],
   "ex": [
    [
     "Би Японд очиж байсан.",
     "Bi Yapond ochij baisan. — I have been to Japan."
    ],
    [
     "Тэр аль хэдийнээ эхэлчихсэн.",
     "Ter ali khediinee ekhelchikhsen. — He has already begun."
    ],
    [
     "Тэр хараахан буцаагүй байна.",
     "Ter kharaakhan butsaagüi baina. — He hasn’t returned yet."
    ],
    [
     "Бид хариуг нь хараахан мэдээгүй байна.",
     "Bid khariug ni kharaakhan medeegüi baina. — We don’t yet know the results."
    ],
    [
     "Тэр саяхан эргэж ирэв.",
     "Ter sayakhan ergej irev. — He has just come back."
    ],
    [
     "Мэдээ сонсож амжсан уу?",
     "Medee sonsoj amjsan uu? — Have you heard the news yet?"
    ]
   ],
   "drills": [
    [
     "Say in Mongolian, with очиж байсан: I have been to Japan.",
     [
      "Би Японд очиж байсан."
     ]
    ],
    [
     "Say in Mongolian: He has already begun.",
     [
      "Тэр аль хэдийнээ эхэлчихсэн."
     ]
    ],
    [
     "Say in Mongolian: He hasn’t returned yet.",
     [
      "Тэр хараахан буцаагүй байна."
     ]
    ],
    [
     "Ask in Mongolian (чи): Have you cleaned your room yet?",
     [
      "Чи өрөөгөө хараахан цэвэрлээгүй байна уу?"
     ]
    ],
    [
     "Say in Mongolian: I have been to Tokyo only once.",
     [
      "Би Токиод ганц л удаа байсан."
     ]
    ],
    [
     "Say in Mongolian: We’ve seen them.",
     [
      "Бид тэднийг харчихсан."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you heard?",
   "lines": [
    [
     "A",
     "Мэдээ сонсож амжсан уу?",
     "Medee sonsoj amjsan uu? — Have you heard the news yet?"
    ],
    [
     "B",
     "Үгүй. Юу болсон бэ?",
     "Ügüi. Yuu bolson be? — No. What happened?"
    ],
    [
     "A",
     "Тэр саяхан эргэж ирэв.",
     "Ter sayakhan ergej irev. — He has just come back."
    ],
    [
     "B",
     "Сүүлийн үед түүнийг хараагүй уджээ.",
     "Süüliin üyed tüüniig kharaagüi udjee. — I haven’t seen much of him recently."
    ],
    [
     "A",
     "Тэр Японд очиж байсан.",
     "Ter Yapond ochij baisan. — He has been to Japan."
    ],
    [
     "B",
     "Би Японд очиж байсан. Би Токиод ганц л удаа байсан.",
     "Bi Yapond ochij baisan. Bi Tokiod gants l udaa baisan. — I have been to Japan. I have been to Tokyo only once."
    ]
   ],
   "qs": [
    {
     "q": "What is A’s news?",
     "a": [
      "He has just come back",
      "Their friend has just come back"
     ]
    },
    {
     "q": "How many times has B been to Tokyo?",
     "a": [
      "Once",
      "Only once"
     ]
    }
   ]
  },
  "text": {
   "title": "Lost in the forest",
   "kind": "Story",
   "paras": [
    [
     "Би аялах дуртай. Би Японд очиж байсан. Одоо би амралттай байна.",
     "Bi ayalakh durtai. Bi Yapond ochij baisan. Odoo bi amralttai baina. — I like to travel. I have been to Japan. Now I’m on vacation."
    ],
    [
     "Би ууланд байсан. Би ойд замаа алдчихлаа. Өнөөдөр муухай хүйтэн байна.",
     "Bi uuland baisan. Bi oid zamaa aldchikhlaa. Önöödör muukhai khüiten baina. — I was in the mountains. I lost my way in the forest. It’s awfully cold today."
    ],
    [
     "Тэр хараахан буцаагүй байна. Би түүнийг иртэл нь хүлээнэ.",
     "Ter kharaakhan butsaagüi baina. Bi tüüniig irtel ni khüleene. — He hasn’t returned yet. I’ll wait until he comes."
    ]
   ],
   "qs": [
    {
     "q": "Which country has the narrator been to?",
     "a": [
      "Japan"
     ]
    },
    {
     "q": "What happened in the forest?",
     "a": [
      "The narrator lost the way",
      "They got lost"
     ]
    },
    {
     "q": "What will the narrator do now?",
     "a": [
      "Wait until he comes",
      "Wait for him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 80–100 words about your travel experiences: where you have been, how often, and something you have not done yet.",
   "sub": "Uses -ж байсан for experiences, ганц л удаа for frequency and хараахан … -аагүй байна for “not yet”.",
   "use": [
    "хараахан",
    "ганц л удаа"
   ],
   "model": [
    "Би аялах дуртай. Би Японд очиж байсан, гэвч Токиод ганц л удаа байсан. Тэнд би найзтайгаа хамт долоо хоног байсан. Бид хотоор алхаж, олон зураг авсан. Хоол нь их амттай байсан. Би бас Солонгост хоёр удаа очиж байсан. Өнгөрсөн зун би гэр бүлийнхээ хамт Хөвсгөл нуур явсан. Ус нь хүйтэн байсан учраас бид усанд сэлээгүй. Би онгоцоор олон удаа явж байсан, гэвч Европт хараахан очоогүй байна. Сүүлийн үед би завгүй байгаа. Ирэх жил би Испани явахыг хүсэж байна, тиймээс одоо испани хэл сурч байна. Би тийзээ хараахан аваагүй байна.",
    "The model separates past experiences (очиж байсан, явж байсан) from what has not happened yet (хараахан очоогүй байна, хараахан аваагүй байна)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "… гэж хэлсэн: reporting speech and thought",
  "goal": "Report what someone said or thought, give short answers like “I don’t think so”, and recognise the formal quotation style of the news.",
  "can": [
   "Report speech and thought with … гэж хэлсэн / гэж бодсон",
   "Answer with Би тэгэж бодохгүй байна and Би тэгж найдаж байна",
   "Recognise formal хэмээн … хэлэв in news reports"
  ],
  "words": [
   [
    "хэлсэн",
    "said",
    "v",
    "khelsen"
   ],
   [
    "бодсон",
    "thought",
    "v",
    "bodson"
   ],
   [
    "бодоогүй",
    "did not think",
    "v",
    "bodoogüi"
   ],
   [
    "хэмээн",
    "saying (formal quotation marker)",
    "particle",
    "khemeen"
   ],
   [
    "хэлэв",
    "said (narrative past)",
    "v",
    "khelev"
   ],
   [
    "мэдээлсэн",
    "reported",
    "v",
    "medeelsen"
   ],
   [
    "тэгэж",
    "so, like that",
    "adv",
    "tegej"
   ],
   [
    "найдаж",
    "hoping (converb)",
    "v",
    "naidaj"
   ],
   [
    "гэдгийг",
    "that, who/what (object form of гэдэг)",
    "particle",
    "gedgiig"
   ],
   [
    "санаж",
    "remembering (converb)",
    "v",
    "sanaj"
   ],
   [
    "албаны хүн",
    "official",
    "phrase",
    "albany khün"
   ],
   [
    "товлосон",
    "scheduled",
    "v",
    "tovloson"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought with гэж",
   "summary": "Put гэж after the reported words, then the verb of saying: Тэр нэг удаа ирнэ гэж хэлсэн (Ter neg udaa irne gej khelsen — he said he would come at once).",
   "body": [
    "Mongolian reports words by putting **гэж** (literally “saying”) after the reported clause and the verb of saying or thinking at the very end, as SOV order requires: *Тэр нэг удаа ирнэ гэж хэлсэн* (he said he would come at once). The reported verb keeps the form the speaker used (**ирнэ**, “will come”).",
    "Thoughts work the same way with **гэж бодсон** (thought that) and **гэж бодоогүй** (did not think that): *Тэр Японы талаар бүгдийг мэддэг гэж би бодсон* (I thought that he knew everything about Japan); *Том Мариг Францаар ярьж чаддаг гэж бодоогүй* (Tom doesn’t think Mary can speak French).",
    "**Тэгэж / тэгж** (“so, like that”) stands in for a whole clause in short answers: *Би тэгэж бодохгүй байна* (I don’t think so), *Би тэгж найдаж байна* (I do hope so). To ask what someone said: *Чи юу гэсэн бэ?* (What did you say?).",
    "To report a question inside a sentence, use **гэдгийг**: *Намайг хэн гэдгийг чи санаж байна уу?* (Do you remember who I am?).",
    "News reports use the formal **хэмээн** instead of гэж, and narrative pasts such as **хэлэв** or **мэдээлэв**: *Албан ёсны ойн арга хэмжээг хожмын өдөр товлосон хэмээн албаны хүн хэлэв* (a formal anniversary event was scheduled for a later date, officials said)."
   ],
   "ex": [
    [
     "Тэр нэг удаа ирнэ гэж хэлсэн.",
     "Ter neg udaa irne gej khelsen. — He said he would come at once."
    ],
    [
     "Тэр Японы талаар бүгдийг мэддэг гэж би бодсон.",
     "Ter Yapony talaar bügdiig meddeg gej bi bodson. — I thought that he knew everything about Japan."
    ],
    [
     "Би тэгэж бодохгүй байна.",
     "Bi tegej bodokhgüi baina. — I don’t think so."
    ],
    [
     "Намайг хэн гэдгийг чи санаж байна уу?",
     "Namaig khen gedgiig chi sanaj baina uu? — Do you remember who I am?"
    ],
    [
     "Албан ёсны ойн арга хэмжээг хожмын өдөр товлосон хэмээн албаны хүн хэлэв.",
     "Alban yosny oin arga khemjeeg khojmyn ödör tovloson khemeen albany khün khelev. — A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "Урд нь Хятадын Синьхуа мэдээллийн агентлаг онгоц барьцаалах гэж байгаа тухай мэдээлсэн.",
     "Urd ni Khyatadyn Sinikhua medeelliin agyentlag ongots baritsaalakh gej baigaa tukhai medeelsen. — Earlier the Chinese news agency Xinhua reported a plane to be hijacked."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: I don’t think so.",
     [
      "Би тэгэж бодохгүй байна."
     ]
    ],
    [
     "Say in Mongolian: I do hope so.",
     [
      "Би тэгж найдаж байна."
     ]
    ],
    [
     "Ask in Mongolian (чи): What did you say?",
     [
      "Чи юу гэсэн бэ?"
     ]
    ],
    [
     "Say in Mongolian: I thought that he knew everything about Japan.",
     [
      "Тэр Японы талаар бүгдийг мэддэг гэж би бодсон."
     ]
    ],
    [
     "Ask in Mongolian (чи): Do you remember who I am?",
     [
      "Намайг хэн гэдгийг чи санаж байна уу?"
     ]
    ],
    [
     "Say in Mongolian: He said he would come at once.",
     [
      "Тэр нэг удаа ирнэ гэж хэлсэн."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is he coming?",
   "lines": [
    [
     "A",
     "Чи юу гэсэн бэ?",
     "Chi yuu gesen be? — What did you say?"
    ],
    [
     "B",
     "Тэр нэг удаа ирнэ гэж хэлсэн.",
     "Ter neg udaa irne gej khelsen. — He said he would come at once."
    ],
    [
     "A",
     "Би тэгэж бодохгүй байна.",
     "Bi tegej bodokhgüi baina. — I don’t think so."
    ],
    [
     "B",
     "Яагаад?",
     "Yaagaad? — Why?"
    ],
    [
     "A",
     "Тэр дандаа завгүй байдаг.",
     "Ter dandaa zavgüi baidag. — He is always busy."
    ],
    [
     "B",
     "Тэр ирж магадгүй. Би тэгж найдаж байна.",
     "Ter irj magadgüi. Bi tegj naidaj baina. — He may come. I do hope so."
    ]
   ],
   "qs": [
    {
     "q": "What did he say?",
     "a": [
      "That he would come at once",
      "He would come at once"
     ]
    },
    {
     "q": "Why does A doubt it?",
     "a": [
      "He is always busy",
      "Because he is always busy"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report that officials said a formal anniversary event was scheduled for a later date. Use the formal news pattern.",
    "criteria": [
     "Uses хэмээн, not гэж",
     "Ends with the narrative past хэлэв",
     "Reports the later anniversary event"
    ],
    "model": [
     "Албан ёсны ойн арга хэмжээг хожмын өдөр товлосон хэмээн албаны хүн хэлэв.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    "evidence": [
     "Албан ёсны ойн арга хэмжээг хожмын өдөр товлосон хэмээн албаны хүн хэлэв.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ]
   },
   {
    "prompt": "You tell a friend in everyday speech that he said he would come at once.",
    "criteria": [
     "Uses гэж after the reported words",
     "Ends with the verb хэлсэн",
     "Reports that he will come"
    ],
    "model": [
     "Тэр нэг удаа ирнэ гэж хэлсэн.",
     "He said he would come at once."
    ],
    "evidence": [
     "Тэр нэг удаа ирнэ гэж хэлсэн.",
     "He said he would come at once."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Иртэл, байхад, барьсаны дараа: time clauses",
  "goal": "Link events in time with “until”, “when” and “after”, and move a story on with “then” and “later”.",
  "can": [
   "Say “until” with -тал / -тэл: иртэл нь",
   "Say “when, while” with -хад / -хэд: байхад, ирэхэд",
   "Say “after” and “since” with -сны дараа and -снаас хойш, and sequence a story with дараа нь"
  ],
  "words": [
   [
    "иртэл",
    "until (someone) comes",
    "v",
    "irtel"
   ],
   [
    "хүлээнэ",
    "will wait",
    "v",
    "khüleene"
   ],
   [
    "инээсэн",
    "laughed",
    "v",
    "ineesen"
   ],
   [
    "байхад",
    "while being, when (someone) is",
    "v",
    "baikhad"
   ],
   [
    "ирэхэд",
    "when (it) comes",
    "v",
    "irekhed"
   ],
   [
    "барьсаны дараа",
    "after building",
    "phrase",
    "barisany daraa"
   ],
   [
    "байгуулснаас хойш",
    "since founding",
    "phrase",
    "baiguulsnaas khoish"
   ],
   [
    "дараа нь",
    "then, after that",
    "adv",
    "daraa ni"
   ],
   [
    "хожим нь",
    "later, subsequently",
    "adv",
    "khojim ni"
   ],
   [
    "зогсжээ",
    "stopped (narrative past)",
    "v",
    "zogsjee"
   ],
   [
    "хөгжилтэй",
    "fun",
    "adj",
    "khögjiltei"
   ],
   [
    "үер",
    "flood",
    "n",
    "üyer"
   ],
   [
    "тайзан дээр",
    "on stage",
    "phrase",
    "taizan deer"
   ]
  ],
  "grammar": {
   "title": "Time clauses: until, when, after",
   "summary": "Add -тал / -тэл for “until”: Би түүнийг иртэл нь хүлээнэ (Bi tüüniig irtel ni khüleene — I’ll wait until she comes).",
   "body": [
    "**Until** is a suffix on the verb: **-тал / -тэл**. *Би түүнийг иртэл нь хүлээнэ* (I’ll wait until she comes) uses **ирэх → иртэл**. With the reflexive ending **-аа** it refers back to the subject: *Тэр уйлталаа инээсэн* (he laughed until he cried).",
    "**When / while** is the verb in **-х** plus the dative **-ад / -эд**: **байх → байхад**, **ирэх → ирэхэд**. *Чамтай байхад үнэхээр хөгжилтэй байх юмаа* (it’s a lot of fun to be with you, literally “when being with you”); *Шинэ зүйл гарч ирэхэд …* (when something new comes along …).",
    "**After** is a past participle in the genitive followed by the postposition **дараа**: *1963 онд даланг барьсаны дараа … үер зогсжээ* (after the dam was built in 1963, the floods stopped). **Since** uses the ablative and **хойш**: *1537 онд Асунционыг байгуулснаас хойш …* (since the foundation of Asunción in 1537 …). Both follow the clause, as Mongolian uses postpositions.",
    "In a story, **дараа нь** (then, after that) and **хожим нь** (later) move the narrative on, usually with the narrative pasts **-в** and **-жээ**: *Дараа нь Эргэлдэх Дервишүүд тайзан дээр гарав* (then Whirling Dervishes took to the stage); *Түүнийг хожим нь Кэмбридж дэх Адденбрүүкийн эмнэлэг рүү шилжүүлжээ* (he was subsequently moved to Addenbrooke’s Hospital in Cambridge)."
   ],
   "ex": [
    [
     "Би түүнийг иртэл нь хүлээнэ.",
     "Bi tüüniig irtel ni khüleene. — I’ll wait until she comes."
    ],
    [
     "Тэр уйлталаа инээсэн.",
     "Ter uiltalaa ineesen. — He laughed until he cried."
    ],
    [
     "Чамтай байхад үнэхээр хөгжилтэй байх юмаа.",
     "Chamtai baikhad ünekheer khögjiltei baikh yumaa. — It’s a lot of fun to be with you."
    ],
    [
     "1963 онд даланг барьсаны дараа гол даяар шавар шавхраг тараадаг улирлын чанартай үер зогсжээ.",
     "1963 ond dalang barisany daraa gol dayaar shavar shavkhrag taraadag ulirlyn chanartai üyer zogsjee. — After the dam was built in 1963, the seasonal floods that spread sediment along the river stopped."
    ],
    [
     "Дараа нь Эргэлдэх Дервишүүд тайзан дээр гарав.",
     "Daraa ni Ergeldekh Dyervishüüd taizan deer garav. — Then Whirling Dervishes took to the stage."
    ],
    [
     "Түүнийг хожим нь Кэмбридж дэх Адденбрүүкийн эмнэлэг рүү шилжүүлжээ.",
     "Tüüniig khojim ni Kembridj dekh Addyenbrüükiin emneleg rüü shiljüüljee. — He was subsequently relocated to Addenbrooke’s Hospital in Cambridge."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: I’ll wait until she comes.",
     [
      "Би түүнийг иртэл нь хүлээнэ."
     ]
    ],
    [
     "Say in Mongolian: He laughed until he cried.",
     [
      "Тэр уйлталаа инээсэн."
     ]
    ],
    [
     "Say in Mongolian (чи): It’s a lot of fun to be with you.",
     [
      "Чамтай байхад үнэхээр хөгжилтэй байх юмаа."
     ]
    ],
    [
     "Say in Mongolian, story style: Then Whirling Dervishes took to the stage.",
     [
      "Дараа нь Эргэлдэх Дервишүүд тайзан дээр гарав."
     ]
    ],
    [
     "Ask in Mongolian: When did it happen?",
     [
      "Энэ хэзээ болсон бэ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Waiting for the show",
   "lines": [
    [
     "A",
     "Үзүүлбэр хэзээ эхэлдэг вэ?",
     "Üzüülber khezee ekheldeg ve? — When does the show start?"
    ],
    [
     "B",
     "Би мэдэхгүй.",
     "Bi medekhgüi. — I don’t know."
    ],
    [
     "A",
     "Би түүнийг иртэл нь хүлээнэ.",
     "Bi tüüniig irtel ni khüleene. — I’ll wait until she comes."
    ],
    [
     "B",
     "Дараа нь бид явж чадна.",
     "Daraa ni bid yavj chadna. — Then we can go."
    ],
    [
     "A",
     "Чамтай байхад үнэхээр хөгжилтэй байх юмаа.",
     "Chamtai baikhad ünekheer khögjiltei baikh yumaa. — It’s a lot of fun to be with you."
    ],
    [
     "B",
     "Би ч бас.",
     "Bi ch bas. — Me too."
    ]
   ],
   "qs": [
    {
     "q": "What does A decide to do?",
     "a": [
      "Wait until she comes",
      "Wait for her"
     ]
    },
    {
     "q": "What can they do after that?",
     "a": [
      "Go",
      "They can go"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Тул, -санд, -хаар: reasons and purposes",
  "goal": "Give the reason for something with тул and учраас, thank or apologise for something done, and say why someone goes somewhere.",
  "can": [
   "Give a reason with a clause ending in тул or учраас",
   "Thank and apologise for a past action with -санд: тусалсанд баярлалаа",
   "Say the purpose of going with -хаар: сурахаар"
  ],
  "words": [
   [
    "тул",
    "because, since (after a clause)",
    "conj",
    "tul"
   ],
   [
    "учраас",
    "because",
    "conj",
    "uchraas"
   ],
   [
    "сурахаар",
    "in order to learn",
    "v",
    "surakhaar"
   ],
   [
    "хайхаар",
    "in order to look for",
    "v",
    "khaikhaar"
   ],
   [
    "тусалсанд",
    "for helping",
    "v",
    "tusalsand"
   ],
   [
    "танилцсандаа",
    "at having met (someone)",
    "v",
    "taniltssandaa"
   ],
   [
    "хүлээх болсонд",
    "for having had to wait",
    "phrase",
    "khüleekh bolsond"
   ],
   [
    "шифрлэгдсэн",
    "encrypted",
    "adj",
    "shifrlegdsen"
   ],
   [
    "тагнахад",
    "to spy on (dative form)",
    "v",
    "tagnakhad"
   ],
   [
    "удаан",
    "slow",
    "adj",
    "udaan"
   ],
   [
    "хоцорчээ",
    "lagged behind (narrative past)",
    "v",
    "khotsorchee"
   ],
   [
    "ширэнгэн ой",
    "jungle",
    "n",
    "shirengen oi"
   ]
  ],
  "grammar": {
   "title": "Reasons and purposes: тул, -санд, -хаар",
   "summary": "A clause ending in тул gives the reason: Тэд шифрлэгдсэн тул тагнахад хэцүү байдаг (Ted shifrlegdsen tul tagnakhad khetsüü baidag — they are encrypted and so hard to spy on).",
   "body": [
    "Put **тул** after a participle (**-сан**, **байсан**, **байгаа**) to make the clause a reason; the result follows, because the main verb comes last: *Тэд шифрлэгдсэн тул тагнахад хэцүү байдаг* (they are encrypted and thus harder to spy on); *харилцаа холбооны сувгууд удаан байсан тул барууны хэв маяг 25-с 30 жилээр хоцорчээ* (because communication channels were slow, styles in the west lagged behind by 25 to 30 years).",
    "**Учраас** works the same way: *хэвлэмэл тэмдгүүд нь хөгжимтэй холбоотой учраас тэдгээрийг ихэвчлэн авч үзэх ёстой* (the printed marks are there for a musical reason, so they should usually be respected). It complements **учир нь**, which you met for answering “why?”.",
    "To thank or apologise **for** something done, put the past participle in the dative **-д**: *Надад тусалсанд баярлалаа* (thank you for helping me), *Намайг хүлээх болсонд уучлаарай* (I am sorry to have made you wait). With the reflexive **-даа** the reason belongs to the speaker: *Би тантай танилцсандаа маш их баяртай байна* (I’m very happy to make your acquaintance).",
    "To say **what someone goes somewhere to do**, add **-хаар / -хээр** to the verb before a verb of going or sending: *Хүүхдүүд юм сурахаар сургуульд явдаг* (children go to school to learn things); *амьд үлдсэн хүмүүсийг хайхаар хоёр цагдааг ширэнгэн ойд буулгажээ* (two policemen were dropped into the jungle to look for survivors)."
   ],
   "ex": [
    [
     "Тэд шифрлэгдсэн тул тагнахад хэцүү байдаг.",
     "Ted shifrlegdsen tul tagnakhad khetsüü baidag. — They are encrypted and thus harder to spy on."
    ],
    [
     "Гэсэн хэдий ч харилцаа холбооны сувгууд удаан байсан тул барууны хэв маяг 25-с 30 жилээр хоцорчээ.",
     "Gesen khedii ch khariltsaa kholboony suvguud udaan baisan tul baruuny khev mayag 25-s 30 jileer khotsorchee. — However, because communication channels were slow, styles in the west could lag behind by 25 to 30 years."
    ],
    [
     "Надад тусалсанд баярлалаа.",
     "Nadad tusalsand bayarlalaa. — Thank you for helping me."
    ],
    [
     "Би тантай танилцсандаа маш их баяртай байна.",
     "Bi tantai taniltssandaa mash ikh bayartai baina. — I’m very happy to make your acquaintance."
    ],
    [
     "Хүүхдүүд юм сурахаар сургуульд явдаг.",
     "Khüükhdüüd yum surakhaar surguulid yavdag. — Children go to school to learn things."
    ],
    [
     "Намайг хүлээх болсонд уучлаарай.",
     "Namaig khüleekh bolsond uuchlaarai. — I am sorry to have made you wait."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: Thank you for helping me.",
     [
      "Надад тусалсанд баярлалаа."
     ]
    ],
    [
     "Say in Mongolian: I am sorry to have made you wait.",
     [
      "Намайг хүлээх болсонд уучлаарай."
     ]
    ],
    [
     "Say in Mongolian (polite та): I’m very happy to make your acquaintance.",
     [
      "Би тантай танилцсандаа маш их баяртай байна."
     ]
    ],
    [
     "Say in Mongolian with -хаар: Children go to school to learn things.",
     [
      "Хүүхдүүд юм сурахаар сургуульд явдаг."
     ]
    ],
    [
     "Say in Mongolian with тул: They are encrypted, so they are hard to spy on.",
     [
      "Тэд шифрлэгдсэн тул тагнахад хэцүү байдаг."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sorry I’m late",
   "lines": [
    [
     "A",
     "Намайг хүлээх болсонд уучлаарай.",
     "Namaig khüleekh bolsond uuchlaarai. — I am sorry to have made you wait."
    ],
    [
     "B",
     "Зүгээр. Бидэнд цаг байна.",
     "Zügeer. Bidend tsag baina. — It’s fine. We’ve got time."
    ],
    [
     "A",
     "Би тантай танилцсандаа маш их баяртай байна.",
     "Bi tantai taniltssandaa mash ikh bayartai baina. — I’m very happy to make your acquaintance."
    ],
    [
     "B",
     "Би ч бас.",
     "Bi ch bas. — Me too."
    ],
    [
     "A",
     "Надад тусалсанд баярлалаа.",
     "Nadad tusalsand bayarlalaa. — Thank you for helping me."
    ],
    [
     "B",
     "Үүнийг битгий дурд.",
     "Üüniig bitgii durd. — Don’t mention it."
    ]
   ],
   "qs": [
    {
     "q": "Why does A apologise?",
     "a": [
      "For making B wait",
      "Because B had to wait"
     ]
    },
    {
     "q": "How does B answer A’s thanks?",
     "a": [
      "Don’t mention it"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "… ч болоосой: wishes and blessings",
  "goal": "Express wishes about things that are not true, say what you want someone else to do, and use formal blessings and greetings.",
  "can": [
   "Wish things were different with -сан ч болоосой",
   "Say what I want someone to do with -аасай гэж хүсэж байна",
   "Give blessings and greetings with болтугай and Мэнд хүргэе"
  ],
  "words": [
   [
    "болоосой",
    "if only, I wish (wish particle)",
    "particle",
    "boloosoi"
   ],
   [
    "хайрлаасай",
    "(I wish that someone) would love",
    "v",
    "khairlaasai"
   ],
   [
    "болтугай",
    "may it be (blessing)",
    "particle",
    "boltugai"
   ],
   [
    "тайван амгалан",
    "peace and calm",
    "phrase",
    "taivan amgalan"
   ],
   [
    "амар амгаланг",
    "peace (object form)",
    "n",
    "amar amgalang"
   ],
   [
    "хүсч",
    "wishing, wanting (converb)",
    "v",
    "khüsch"
   ],
   [
    "залуу",
    "young",
    "adj",
    "zaluu"
   ],
   [
    "дахиад",
    "again",
    "adv",
    "dakhiad"
   ],
   [
    "тусалсан",
    "helped",
    "v",
    "tusalsan"
   ],
   [
    "явсан",
    "went",
    "v",
    "yavsan"
   ],
   [
    "мэнд хүргэе",
    "let me send greetings",
    "phrase",
    "mend khürgeye"
   ],
   [
    "хариултыг",
    "the answer (object form)",
    "n",
    "khariultyg"
   ]
  ],
  "grammar": {
   "title": "Wishes: ч болоосой, -аасай and болтугай",
   "summary": "… ч болоосой after a past participle wishes things were different: Би дахиад залуу байсан ч болоосой (Bi dakhiad zaluu baisan ch boloosoi — I wish I was young again).",
   "body": [
    "A wish about something that is **not true** puts the verb in the past participle **-сан** and adds **ч болоосой**: *Би дахиад залуу байсан ч болоосой* (I wish I was young again), *Би чамд тусалсан ч болоосой* (I wish I could help you). Unlike the conditionals with **-вал / бол**, there is no result clause.",
    "When the wish is about **someone else**, that person goes in the object form and the wish is quoted with **гэж хүсч байна**: *Чамайг бидэнтэй хамт явсан ч болоосой гэж хүсч байна* (I wish you had come with us).",
    "To say you **want someone to do** something, the verb takes **-аасай / -ээсэй** and is quoted with **гэж хүсэж байна**: *Чамайг, намайг хайрлаасай гэж хүсэж байна* (I want you to love me), from **хайрлах** (to love). A plain noun object needs no quotation: *Бид амар амгаланг хүсэж байна* (we want peace).",
    "Formal **blessings** use **болтугай** (may it be): *Тайван амгалан байх болтугай* (peace be with you). Holiday greetings use the first-person form in **-е**: *Олон Улсын Эмэгтэйчүүдийн Баярын Мэнд Хүргэе!* (Happy International Women’s Day!).",
    "An “if only” exclamation keeps the condition and leaves the result unsaid: *Хэрэв би одоо л хариултыг мэдэж байсан бол!* (If only I knew the answer now!)."
   ],
   "ex": [
    [
     "Би дахиад залуу байсан ч болоосой.",
     "Bi dakhiad zaluu baisan ch boloosoi. — I wish I was young again."
    ],
    [
     "Би чамд тусалсан ч болоосой.",
     "Bi chamd tusalsan ch boloosoi. — I wish I could help you."
    ],
    [
     "Чамайг бидэнтэй хамт явсан ч болоосой гэж хүсч байна.",
     "Chamaig bidentei khamt yavsan ch boloosoi gej khüsch baina. — I wish you had come with us."
    ],
    [
     "Чамайг, намайг хайрлаасай гэж хүсэж байна.",
     "Chamaig, namaig khairlaasai gej khüsej baina. — I want you to love me."
    ],
    [
     "Тайван амгалан байх болтугай.",
     "Taivan amgalan baikh boltugai. — Peace be with you."
    ],
    [
     "Олон Улсын Эмэгтэйчүүдийн Баярын Мэнд Хүргэе!",
     "Olon Ulsyn Emegteichüüdiin Bayaryn Mend Khürgeye! — Happy International Women’s Day!"
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: I wish I was young again.",
     [
      "Би дахиад залуу байсан ч болоосой."
     ]
    ],
    [
     "Say in Mongolian (to a friend, чи): I wish I could help you.",
     [
      "Би чамд тусалсан ч болоосой."
     ]
    ],
    [
     "Say in Mongolian (чи): I wish you had come with us.",
     [
      "Чамайг бидэнтэй хамт явсан ч болоосой гэж хүсч байна."
     ]
    ],
    [
     "Say in Mongolian with -аасай (чи): I want you to love me.",
     [
      "Чамайг, намайг хайрлаасай гэж хүсэж байна."
     ]
    ],
    [
     "Give the blessing in Mongolian: Peace be with you.",
     [
      "Тайван амгалан байх болтугай."
     ]
    ],
    [
     "Say in Mongolian: We want peace.",
     [
      "Бид амар амгаланг хүсэж байна."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the party",
   "lines": [
    [
     "A",
     "Үдэшлэг дээр цагаа сайхан өнгөрөөв үү?",
     "Üdeshleg deer tsagaa saikhan öngörööv üü? — Did you have a good time at the party?"
    ],
    [
     "B",
     "Тийм ээ. Чамайг бидэнтэй хамт явсан ч болоосой гэж хүсч байна.",
     "Tiim ee. Chamaig bidentei khamt yavsan ch boloosoi gej khüsch baina. — Yes. I wish you had come with us."
    ],
    [
     "A",
     "Би завгүй байлаа.",
     "Bi zavgüi bailaa. — I have been busy."
    ],
    [
     "B",
     "Би чамд тусалсан ч болоосой.",
     "Bi chamd tusalsan ch boloosoi. — I wish I could help you."
    ],
    [
     "A",
     "Хэрэв би одоо л хариултыг мэдэж байсан бол!",
     "Kherev bi odoo l khariultyg medej baisan bol! — If only I knew the answer now!"
    ],
    [
     "B",
     "Бүх зүйл сайхан болно.",
     "Bükh züil saikhan bolno. — Everything will be OK."
    ]
   ],
   "qs": [
    {
     "q": "Why didn’t A go to the party?",
     "a": [
      "A was busy",
      "Because A had been busy"
     ]
    },
    {
     "q": "What does B wish about the party?",
     "a": [
      "That A had come with them",
      "That A had come"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a card of 100–130 words to a friend who could not join you on a trip. Say what you wish had been different, what you hope for, and end with a blessing.",
   "sub": "Uses -сан ч болоосой for unreal wishes, гэж хүсч байна for wishes about the friend, and closes with болтугай.",
   "use": [
    "болоосой",
    "болтугай"
   ],
   "model": [
    "Сайн уу, Сараа? Бид өчигдөр аяллаасаа буцаж ирлээ. Чамайг бидэнтэй хамт явсан ч болоосой гэж хүсэж байна. Бид нуурын эрэг дээр гурван өдөр байсан. Өглөө бүр эрт босож, нар гарахыг харсан. Орой нь цай ууж, дуу дуулсан. Чиний дуртай дууг дуулах үед бид бүгд чамайг санасан. Бидэнд цаг ахиухан байсан ч болоосой, учир нь бид ууланд гарч чадаагүй. Чи тэр өдөр өвдөөгүй байсан ч болоосой! Одоо чиний бие дээр байгаа гэж найдаж байна. Сайн амраарай. Бид ирэх зун дахиад тийшээ явна. Тэр үед чи бидэнтэй хамт яваасай гэж хүсэж байна. Би олон зураг авсан, уулзахдаа чамд үзүүлнэ. Чи үргэлж эрүүл, аз жаргалтай байх болтугай. Тайван амгалан байх болтугай.",
    "The model moves from wishes about what did not happen (-сан ч болоосой) to a hope for next summer (яваасай гэж хүсэж байна) and closes with a formal blessing."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Зөвшөөрөв, даалгав: allowing, instructing and enabling",
  "goal": "Report that someone allowed, instructed, required or refused something, and talk about what makes something possible.",
  "can": [
   "Report permission and instructions with -хыг зөвшөөрөв / -хыг даалгав",
   "Report refusal with -хаас татгалзсан and requirement with -хыг шаарддаг",
   "Say what makes something possible with боломжийг олгодог"
  ],
  "words": [
   [
    "зөвшөөрөв",
    "allowed (narrative past)",
    "v",
    "zövshööröv"
   ],
   [
    "зөвшөөрсөн",
    "allowed, permitted",
    "v",
    "zövshöörsön"
   ],
   [
    "хонохыг",
    "to stay the night (object form)",
    "v",
    "khonokhyg"
   ],
   [
    "даалгав",
    "instructed, told (to do)",
    "v",
    "daalgav"
   ],
   [
    "татгалзсан",
    "refused",
    "v",
    "tatgalzsan"
   ],
   [
    "шаарддаг",
    "requires, expects",
    "v",
    "shaarddag"
   ],
   [
    "оруулаарай",
    "let (them) in, please",
    "v",
    "oruulaarai"
   ],
   [
    "үзүүл",
    "have (yourself) examined",
    "v",
    "üzüül"
   ],
   [
    "боломжийг",
    "the possibility (object form)",
    "n",
    "bolomjiig"
   ],
   [
    "олгодог",
    "gives, grants (habitual)",
    "v",
    "olgodog"
   ],
   [
    "технологи",
    "technology",
    "n",
    "tyekhnologi"
   ],
   [
    "тархины",
    "of the brain",
    "n",
    "tarkhiny"
   ],
   [
    "судалгааг",
    "research (object form)",
    "n",
    "sudalgaag"
   ],
   [
    "эхлүүлэх",
    "to start (something)",
    "v",
    "ekhlüülekh"
   ]
  ],
  "grammar": {
   "title": "Allowing, instructing and enabling",
   "summary": "The allowed action is a verb in -х with the object ending -ыг: Тэр намайг хонохыг зөвшөөрөв (Ter namaig khonokhyg zövshöörev — he let me stay for a night).",
   "body": [
    "To report **permission**, turn the allowed action into a verbal noun in **-х** with the object ending **-ыг / -ийг** and add **зөвшөөрөх**: *Тэр намайг хонохыг зөвшөөрөв* (he let me stay for a night). In this example the person allowed is in the object form **намайг**. *Чи явахыг зөвшөөрсөн байна* means “you are allowed to go”.",
    "An **instruction** uses the same object form of the action with **даалгах**, and in the attested example the person instructed is in the dative: *Тэр надад эрт унтаж байхыг даалгав* (he instructed me to go to bed early). A **requirement** uses **шаардах**: *… удирдлагын зааварчилгааг асуултгүй дагахыг шаарддаг* (… are expected to obey their superiors’ instructions without question).",
    "A **refusal** puts the action in the ablative **-хаас / -хээс**: *Тэр үүнийг хийхээс татгалзсан* (he refused to do so).",
    "Making someone do something uses the causative suffix **-уул- / -үүл-**: **орох** (enter) → *Тэднийг оруулаарай* (let them come in); **үзэх** (see) → *Нэн даруй эмчид явж үзүүл!* (go to the doctor at once!, literally “have yourself seen”); **эхлэх** (begin) → **эхлүүлэх** (start something).",
    "In formal writing, **боломжийг олгох** (to give the possibility) expresses “enable, allow”: *Энэ нь бидэнд … боломжийг олгодог* (it allows us to …). The reading text uses it twice."
   ],
   "ex": [
    [
     "Тэр намайг хонохыг зөвшөөрөв.",
     "Ter namaig khonokhyg zövshööröv. — He let me stay for a night."
    ],
    [
     "Тэр надад эрт унтаж байхыг даалгав.",
     "Ter nadad ert untaj baikhyg daalgav. — He instructed me to go to bed early."
    ],
    [
     "Чи явахыг зөвшөөрсөн байна.",
     "Chi yavakhyg zövshöörsön baina. — You are allowed to go."
    ],
    [
     "Тэр үүнийг хийхээс татгалзсан.",
     "Ter üüniig khiikhees tatgalzsan. — He refused to do so."
    ],
    [
     "Тэднийг оруулаарай.",
     "Tedniig oruulaarai. — Let them come in."
    ],
    [
     "Ажилчид ямар ч шийдвэр гаргахдаа удирдлагын зөвшөөрлийг ихэвчлэн авах ёстой ба удирдлагын зааварчилгааг асуултгүй дагахыг шаарддаг.",
     "Ajilchid yamar ch shiidver gargakhdaa udirdlagyn zövshöörliig ikhevchlen avakh yostoi ba udirdlagyn zaavarchilgaag asuultgüi dagakhyg shaarddag. — Workers must often get their superiors’ approval for any decisions they make, and are expected to obey their superiors’ instructions without question."
    ]
   ],
   "drills": [
    [
     "Say in Mongolian: He let me stay for a night.",
     [
      "Тэр намайг хонохыг зөвшөөрөв."
     ]
    ],
    [
     "Say in Mongolian: He instructed me to go to bed early.",
     [
      "Тэр надад эрт унтаж байхыг даалгав."
     ]
    ],
    [
     "Say in Mongolian (чи): You are allowed to go.",
     [
      "Чи явахыг зөвшөөрсөн байна."
     ]
    ],
    [
     "Say in Mongolian: He refused to do so.",
     [
      "Тэр үүнийг хийхээс татгалзсан."
     ]
    ],
    [
     "Say in Mongolian, politely asking someone to let them in: Let them come in.",
     [
      "Тэднийг оруулаарай."
     ]
    ],
    [
     "Say in Mongolian, as an urgent order: Go to the doctor at once!",
     [
      "Нэн даруй эмчид явж үзүүл!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two guests of a strict host",
   "lines": [
    [
     "A",
     "Чи энд юу хийж байгаа юм бэ?",
     "Chi end yuu khiij baigaa yum be? — What are you doing here?"
    ],
    [
     "B",
     "Тэр намайг хонохыг зөвшөөрөв.",
     "Ter namaig khonokhyg zövshööröv. — He let me stay for a night."
    ],
    [
     "A",
     "Тэр надад эрт унтаж байхыг даалгав.",
     "Ter nadad ert untaj baikhyg daalgav. — He instructed me to go to bed early."
    ],
    [
     "B",
     "Би одоо явж болох уу?",
     "Bi odoo yavj bolokh uu? — Can I go now?"
    ],
    [
     "A",
     "Чи явахыг зөвшөөрсөн байна.",
     "Chi yavakhyg zövshöörsön baina. — You are allowed to go."
    ],
    [
     "B",
     "Баярлалаа. Дараа уулзая.",
     "Bayarlalaa. Daraa uulzaya. — Thanks. See you next time!"
    ]
   ],
   "qs": [
    {
     "q": "What did the host allow B to do?",
     "a": [
      "Stay for a night",
      "Stay the night"
     ]
    },
    {
     "q": "What did the host tell A to do?",
     "a": [
      "Go to bed early"
     ]
    }
   ]
  },
  "text": {
   "title": "New ways to study the brain",
   "kind": "Article",
   "paras": [
    [
     "Шинэ технологи нэмэгдсэнээр тархины бүтэц, процессыг урьд хожид хэзээ ч харж байгаагүйгээр харж, судлах боломжийг бидэнд олгож байна. Тархины патологи болон зан авир хоорондын хамаарал нь эрдэмтдийн судалгааг дэмжиж байдаг.",
     "Shine tyekhnologi nemegdseneer tarkhiny bütets, protsyessyg urid khojid khezee ch kharj baigaagüigeer kharj, sudlakh bolomjiig bidend olgoj baina. Tarkhiny patologi bolon zan avir khoorondyn khamaaral ni erdemtdiin sudalgaag demjij baidag. — The rise of new technologies allows us to see and investigate brain structures and processes never seen before. The correlation between brain pathology and behaviour supports scientists in their research."
    ],
    [
     "Эдгээр ур чадваруудын дундаас, бусдын санаа зорилгыг ойлгох нь хамгийн чухал байдаг. Энэ нь бидэнд бие махбодын үйл хөдлөлийн боломжит тодорхой бус байдлыг шийдвэрлэх боломжийг олгодог.",
     "Edgeer ur chadvaruudyn dundaas, busdyn sanaa zorilgyg oilgokh ni khamgiin chukhal baidag. Ene ni bidend biye makhbodyn üil khödlöliin bolomjit todorkhoi bus baidlyg shiidverlekh bolomjiig olgodog. — Among these abilities, understanding the intention of others is crucial. It allows us to resolve possible ambiguities of physical actions."
    ],
    [
     "Эмэгтэй хүмүүс эрэгтэй хүмүүсээс хоёр дахин илүү MS өвчин тусах хандлагатайг судалгаа олж тогтоосон.",
     "Emegtei khümüüs eregtei khümüüsees khoyor dakhin ilüü MS övchin tusakh khandlagataig sudalgaa olj togtooson. — Research has found that females are two times more likely to have MS than males."
    ]
   ],
   "qs": [
    {
     "q": "What do new technologies allow us to do?",
     "a": [
      "See and investigate brain structures and processes",
      "Study the brain"
     ]
    },
    {
     "q": "Which ability does the article call crucial?",
     "a": [
      "Understanding the intention of others",
      "Understanding what others intend"
     ]
    },
    {
     "q": "How much more likely are women to have MS, according to research?",
     "a": [
      "Two times",
      "Twice as likely"
     ]
    }
   ]
  }
 }
]);
