// C2 for Kazakh (unit 11): modal particles (екен, шығар, ғой, ма екен), formal reporting, proverbs and Abai. Lines carry
// transliteration like the rest of the course (generated from the Cyrillic with the course's own scheme). Abai's poem is
// public domain with an original LanguageForge translation; everything else is original text, pending native-speaker review.
import { V } from './_make.js';

const kk = {
  units: [
  {
    "n": 11,
    "level": "C2",
    "title": "Nuance and style: modal particles, proverbs and Abai",
    "goal": "Colour what you say with modal particles, use proverbs naturally, read Abai, and write polished formal Kazakh.",
    "can": [
      "Use the particles екен, шығар, ғой and ма екен: Ол мұғалім екен; Ол үйде шығар",
      "Report formally: … деп хабарланды, … мәліметі бойынша",
      "Use proverbs such as Бірлік бар жерде тірлік бар and read Abai"
    ]
  }
],
  vocab: [
    V("екен", "it turns out; so (realisation)", "adv", "academic", 11, {"tr": "eken"}),
    V("шығар", "probably (a guess)", "adv", "academic", 11, {"tr": "şyğar"}),
    V("ғой", "after all; you know (particle)", "adv", "idiom", 11, {"tr": "ğoi", "reg": "informal"}),
    V("деп хабарланды", "it was reported that", "phrase", "academic", 11, {"tr": "dep habarlandy", "reg": "formal"}),
    V("мәліметі бойынша", "according to (the data of)", "phrase", "academic", 11, {"tr": "mälimeti boiynşa", "reg": "formal"}),
    V("бір жағынан", "on the one hand", "phrase", "academic", 11, {"tr": "bir jağynan"}),
    V("екінші жағынан", "on the other hand", "phrase", "academic", 11, {"tr": "ekinşi jağynan"}),
    V("соған қарамастан", "nevertheless", "phrase", "academic", 11, {"tr": "soğan qaramastan"}),
    V("нәтижесінде", "as a result", "adv", "academic", 11, {"tr": "nätijesinde"}),
    V("қауесет", "rumour", "n", "academic", 11, {"tr": "qaueset"}),
    V("дереккөз", "source", "n", "academic", 11, {"tr": "derekköz"}),
    V("бірлік бар жерде тірлік бар", "where there is unity, there is life (proverb)", "phrase", "idiom", 11, {"tr": "birlik bar jerde tirlik bar"}),
    V("отан оттан да ыстық", "the homeland is dearer than fire itself (proverb)", "phrase", "idiom", 11, {"tr": "otan ottan da ystyq"}),
    V("ақыл жастан, асыл тастан", "wisdom can come from the young, as jewels come from stone (proverb)", "phrase", "idiom", 11, {"tr": "aqyl jastan, asyl tastan"}),
  ],
  grammar: [
  {
    "id": "kk-c2-particles",
    "u": 11,
    "level": "C2",
    "title": "Modal particles: екен, шығар, ғой, ма екен",
    "summary": "Beyond -ыпты (taught at C1), Kazakh colours statements with particles: екен marks a realisation (Ол мұғалім екен = so he is a teacher), шығар a guess (Ол үйде шығар = he is probably at home), ғой / қой shared knowledge (Мен айттым ғой! = I told you!), ма екен wondering (Ол келер ме екен? = I wonder whether he will come). Formal writing reports with … деп хабарланды and … мәліметі бойынша.",
    "body": [
      "**екен** marks a realisation or second-hand knowledge: *Ол мұғалім екен* (so he is a teacher), *Сіз де осында екенсіз!* (so you are here too!). With -са it expresses a wish: *Директор ренжімесе екен* (let’s hope the director doesn’t get upset).",
      "**шығар** marks a guess: *Ол үйде шығар* (he is probably at home), *Ертең жаңбыр жауатын шығар* (it will probably rain tomorrow).",
      "**ғой / қой** appeals to shared knowledge: *Мен айттым ғой!* (I told you, didn’t I!), *Бүгін демалыс қой* (it’s a day off today, after all).",
      "**ма екен** expresses wondering: *Ол келер ме екен?* (I wonder whether he will come). **Formal reporting**: *… деп хабарланды* (it was reported that …), *министрліктің мәліметі бойынша* (according to the ministry)."
    ],
    "examples": [
      [
        "Ол мұғалім екен.",
        "Ol mūğalim eken. — So he is a teacher (it turns out)."
      ],
      [
        "Ертең жаңбыр жауатын шығар.",
        "Erteñ jañbyr jauatyn şyğar. — It will probably rain tomorrow."
      ],
      [
        "Ол келер ме екен?",
        "Ol keler me eken? — I wonder whether he will come."
      ]
    ],
    "drills": [
      {
        "p": "Realisation, “so he’s a teacher”: Ол мұғалім ___",
        "a": [
          "екен",
          "eken"
        ]
      },
      {
        "p": "Guess, “he’s probably at home”: Ол үйде ___",
        "a": [
          "шығар",
          "şyğar",
          "shygar"
        ]
      },
      {
        "p": "Wondering, “I wonder whether he will come”: Ол келер ___ екен?",
        "a": [
          "ме",
          "me"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Мен мұғаліммін екен. (stating your own job)",
        "right": "Мен мұғаліммін.",
        "why": "екен marks a realisation or second-hand knowledge; about a fact you simply know, use the plain form."
      }
    ]
  },
  {
    "id": "kk-c2-maqal",
    "u": 11,
    "level": "C2",
    "title": "Proverbs (мақал-мәтелдер) and Abai",
    "summary": "Kazakh speech is rich in proverbs: Бірлік бар жерде тірлік бар (where there is unity, there is life), Отан оттан да ыстық (the homeland is dearer than fire), Ақыл жастан, асыл тастан (wisdom can come from the young). Abai Qunanbaiuly (1845–1904) is quoted in speeches and school essays.",
    "body": [
      "**Proverbs** are quoted exactly: *Бірлік бар жерде тірлік бар* (where there is unity, there is life), *Отан оттан да ыстық* (the homeland is dearer than fire itself; lit. hotter), *Ақыл жастан, асыл тастан* (wisdom comes from the young, as jewels from stone).",
      "**Abai** wrote poems and the *Қара сөздер* (Words of Edification). His line *Ғылым таппай мақтанба* (do not boast before you have found knowledge) is known to every schoolchild."
    ],
    "examples": [
      [
        "Бірлік бар жерде тірлік бар.",
        "Birlik bar jerde tirlik bar. — Where there is unity, there is life."
      ],
      [
        "Отан оттан да ыстық.",
        "Otan ottan da ystyq. — The homeland is dearer than fire itself."
      ],
      [
        "Ақыл жастан, асыл тастан.",
        "Aqyl jastan, asyl tastan. — Wisdom comes from the young, as jewels come from stone."
      ]
    ],
    "drills": [
      {
        "p": "Proverb: Бірлік бар жерде ___ бар",
        "a": [
          "тірлік",
          "tirlik"
        ]
      },
      {
        "p": "Proverb: Отан оттан да ___",
        "a": [
          "ыстық",
          "ystyq"
        ]
      },
      {
        "p": "Proverb: Ақыл жастан, асыл ___",
        "a": [
          "тастан",
          "tastan"
        ]
      }
    ],
    "mistakes": [
      {
        "wrong": "Отан оттан ыстық.",
        "right": "Отан оттан да ыстық.",
        "why": "Proverbs are fixed: the particle да (even) is part of the saying."
      }
    ]
  }
],
  dialogues: [
  {
    "level": "C2",
    "title": "Кеңседегі қауесет",
    "lines": [
      [
        "A",
        "Естідің бе? Жазда кеңсе жөндеуге жабылады екен.",
        "Estidiñ be? Jazda keñse jöndeuge jabylady eken. — Did you hear? Apparently the office is closing for renovation in the summer."
      ],
      [
        "B",
        "Кім айтты? Бұл жай қауесет шығар.",
        "Kim aitty? Būl jai qaueset şyğar. — Who said so? It’s probably just a rumour."
      ],
      [
        "A",
        "Директордың өзі айтыпты. Бізге үйден жұмыс істеуге рұқсат береді ме екен?",
        "Direktordyñ özi aitypty. Bizge üiden jūmys isteuge rūqsat beredi me eken? — The director himself said so, apparently. I wonder whether they’ll let us work from home."
      ],
      [
        "B",
        "Берсе жақсы болар еді. Мен айттым ғой, бұл кеңсе тым ескі.",
        "Berse jaqsy bolar edi. Men aittym ğoi, būl keñse tym eski. — It would be good if they did. I told you, didn’t I, this office is too old."
      ],
      [
        "A",
        "Дұрыс. Ертең жиналыста бәріміз бірге сұрайық. Бірлік бар жерде тірлік бар.",
        "Dūrys. Erteñ jinalysta bärimiz birge sūraiyq. Birlik bar jerde tirlik bar. — Right. Let’s all ask together at tomorrow’s meeting. Where there is unity, there is life."
      ],
      [
        "B",
        "Келістік. Тек директор ренжімесе екен.",
        "Kelistik. Tek direktor renjimese eken. — Agreed. Let’s just hope the director doesn’t get upset."
      ]
    ],
    "qs": [
      {
        "q": "What is the rumour?",
        "a": [
          "the office will close for renovation in the summer"
        ]
      },
      {
        "q": "Who is the source?",
        "a": [
          "the director himself, apparently"
        ]
      },
      {
        "q": "What does A wonder?",
        "a": [
          "whether they will be allowed to work from home"
        ]
      },
      {
        "q": "What do they decide?",
        "a": [
          "to ask together at tomorrow’s meeting"
        ]
      }
    ]
  }
],
  scenarios: [
  {
    "title": "Радио пікірталас: жастар неге ауылдан кетеді?",
    "level": "C2",
    "setting": "A Kazakh radio debate on why young people leave the villages for the cities.",
    "goal": "Weigh both sides, answer a claim, propose a solution and close politely.",
    "turns": [
      {
        "bot": [
          "Жастар неге ауылдан қалаға көшеді деп ойлайсыз?",
          "Jastar nege auyldan qalağa köşedi dep oilaisyz? — Why do you think young people move from the villages to the cities?"
        ],
        "kw": [
          [
            "бір жағынан",
            "екінші жағынан",
            "bir jağynan",
            "ekinşi jağynan"
          ]
        ],
        "model": [
          "Бір жағынан, қалада жұмыс пен оқу мүмкіндігі көп. Екінші жағынан, ауылда жастарға арналған орындар аз.",
          "Bir jağynan, qalada jūmys pen oqu mümkindigi köp. Ekinşi jağynan, auylda jastarğa arnalğan oryndar az. — On the one hand, the city offers more opportunities for work and study. On the other hand, the villages have few places for young people."
        ]
      },
      {
        "bot": [
          "Бірақ қалада өмір өте қымбат дейді ғой.",
          "Biraq qalada ömir öte qymbat deidi ğoi. — But they do say life in the city is very expensive."
        ],
        "kw": [
          [
            "соған қарамастан",
            "жалақы",
            "soğan qaramastan",
            "jalaqy"
          ]
        ],
        "model": [
          "Иә, рас. Соған қарамастан, қаладағы жалақы әлі де жоғары.",
          "Iä, ras. Soğan qaramastan, qaladağy jalaqy äli de joğary. — Yes, that’s true. Nevertheless, wages in the city are still higher."
        ]
      },
      {
        "bot": [
          "Ауылды қалай сақтап қалуға болады?",
          "Auyldy qalai saqtap qaluğa bolady? — How can the villages be saved?"
        ],
        "kw": [
          [
            "ұсынамын",
            "нәтижесінде",
            "ūsynamyn",
            "nätijesinde"
          ]
        ],
        "model": [
          "Мен ауылға жақсы интернет пен жаңа мектептер салуды ұсынамын. Нәтижесінде жастар үйден алыс кетпей-ақ жұмыс істей алады.",
          "Men auylğa jaqsy internet pen jaña mektepter saludy ūsynamyn. Nätijesinde jastar üiden alys ketpei-aq jūmys istei alady. — I propose bringing good internet and new schools to the villages. As a result, young people will be able to work without going far from home."
        ]
      },
      {
        "bot": [
          "Пікіріңіз үшін рақмет.",
          "Pikiriñiz üşin raqmet. — Thank you for your view."
        ],
        "kw": [
          [
            "рақмет",
            "сау болыңыз",
            "raqmet",
            "sau bolyñyz"
          ]
        ],
        "model": [
          "Сізге де рақмет. Сау болыңыз!",
          "Sizge de raqmet. Sau bolyñyz! — Thank you too. Goodbye!"
        ]
      }
    ]
  }
],
  texts: [
  {
    "title": "Екі тілде өмір",
    "level": "C2",
    "kind": "Column",
    "source": "Original (LanguageForge)",
    "license": "Original work",
    "paras": [
      [
        "Алматыда көп адам күнді екі тілде өткізеді: жұмыста орысша, үйде қазақша сөйлейді.",
        "Almatyda köp adam kündi eki tilde ötkizedi: jūmysta orysşa, üide qazaqşa söileidi. — In Almaty many people spend the day in two languages: they speak Russian at work and Kazakh at home."
      ],
      [
        "Кейде бір сөйлемнің өзінде екі тіл араласып кетеді. Мұны біреулер ұят деп санайды екен.",
        "Keide bir söilemniñ özinde eki til aralasyp ketedi. Mūny bireuler ūiat dep sanaidy eken. — Sometimes the two languages mix within a single sentence. Some people, it seems, consider this shameful."
      ],
      [
        "Бір жағынан, тілді таза сақтау маңызды. Екінші жағынан, екі тілді білу — үлкен байлық.",
        "Bir jağynan, tildi taza saqtau mañyzdy. Ekinşi jağynan, eki tildi bilu – ülken bailyq. — On the one hand, keeping a language pure matters. On the other hand, knowing two languages is a great wealth."
      ],
      [
        "Соған қарамастан, қазақ тілінің болашағы балаларға байланысты. Олар үйде қазақша естімесе, мектеп жалғыз өзі ештеңе істей алмайды.",
        "Soğan qaramastan, qazaq tiliniñ bolaşağy balalarğa bailanysty. Olar üide qazaqşa estimese, mektep jalğyz özi eşteñe istei almaidy. — Nevertheless, the future of Kazakh depends on children. If they do not hear Kazakh at home, the school alone can do nothing."
      ],
      [
        "Ақыл жастан, асыл тастан: бәлкім, тілді құтқаратын да жастар шығар.",
        "Aqyl jastan, asyl tastan: bälkim, tildi qūtqaratyn da jastar şyğar. — Wisdom comes from the young, as jewels from stone: perhaps it is the young who will save the language."
      ]
    ],
    "qs": [
      {
        "q": "How do many people in Almaty spend the day?",
        "a": [
          "speaking Russian at work and Kazakh at home"
        ]
      },
      {
        "q": "What do some people consider shameful?",
        "a": [
          "mixing the two languages in one sentence"
        ]
      },
      {
        "q": "On what does the future of Kazakh depend?",
        "a": [
          "on children hearing Kazakh at home"
        ]
      },
      {
        "q": "How does the writer use the final proverb?",
        "a": [
          "to suggest that young people may save the language"
        ]
      }
    ]
  },
  {
    "title": "Абай, «Ғылым таппай мақтанба»",
    "level": "C2",
    "kind": "Poem (Abai Qunanbaiuly, 1886)",
    "source": "Abai Qunanbaiuly, Ğylym tappai maqtanba, opening lines (1886; public domain); translation by LanguageForge",
    "license": "Public domain text; original translation",
    "paras": [
      [
        "Ғылым таппай мақтанба, / Орын таппай баптанба, / Құмарланып шаттанба, / Ойнап босқа күлуге.",
        "Ğylym tappai maqtanba, / Oryn tappai baptanba, / Qūmarlanyp şattanba, / Oinap bosqa küluge. — Do not boast before you have found knowledge, / do not preen before you have found your place, / do not delight in idle passion, / in playing and laughing to no purpose."
      ],
      [
        "Бес нәрседен қашық бол, / Бес нәрсеге асық бол, / Адам болам десеңіз.",
        "Bes närseden qaşyq bol, / Bes närsege asyq bol, / Adam bolam deseñiz. — Keep away from five things, / be eager for five things, / if you want to become a true human being."
      ]
    ],
    "qs": [
      {
        "q": "What should one not do before finding knowledge?",
        "a": [
          "boast"
        ]
      },
      {
        "q": "What warning does Abai give about pleasure?",
        "a": [
          "not to delight in idle passion, playing and laughing to no purpose"
        ]
      },
      {
        "q": "What must one do to become a true human being?",
        "a": [
          "keep away from five things and be eager for five things"
        ]
      },
      {
        "q": "Which mood are мақтанба and баптанба?",
        "a": [
          "the negative imperative: do not boast, do not preen"
        ]
      }
    ]
  }
],
  writing: [
  {
    "id": "kk-c2-maqala",
    "level": "C2",
    "prompt": "Write a short column (150–200 words): should students work while they study?",
    "sub": "Weigh both sides (бір жағынан / екінші жағынан), report a claim with екен or айтуларынша, use нәтижесінде and соған қарамастан, include a proverb, and end with a clear position.",
    "use": [
      "бір жағынан",
      "екінші жағынан",
      "соған қарамастан",
      "нәтижесінде"
    ],
    "model": [
      "Қазір көптеген студенттер оқумен қатар жұмыс істейді. Айтуларынша, бұл оларға тәжірибе мен ақша береді екен. Бір жағынан, бұл рас: жұмыс істеген студент уақытты бағалауды және жауапкершілікті үйренеді. Екінші жағынан, түнгі жұмыстан кейін сабаққа шаршап келеді, нәтижесінде бағасы төмендейді. Соған қарамастан, мен студенттердің жұмыс істеуіне қарсы емеспін. Тек жұмыс аптасына жиырма сағаттан аспауы керек, ал университеттер икемді кесте ұсынуы қажет. Бірлік бар жерде тірлік бар: студент, университет және жұмыс беруші бірге шешім тапса, бәрі ұтады.",
      "Nowadays many students work alongside their studies. People say it gives them experience and money. On the one hand, this is true: a student who works learns to value time and to take responsibility. On the other hand, after a night shift they come to class exhausted, and as a result their marks fall. Nevertheless, I am not against students working. But the work should not exceed twenty hours a week, and universities should offer flexible timetables. Where there is unity, there is life: if student, university and employer find a solution together, everyone wins."
    ]
  },
  {
    "id": "kk-c2-registers",
    "level": "C2",
    "prompt": "Write the same news twice (about 80 words each): a formal notice from the flat owners’ cooperative, then a message to a friend.",
    "sub": "There is no hot water on Monday 8 December from 09:00 to 18:00 because of pipe repairs. Version 1 is formal (Құрметті тұрғындар!, … байланысты, хабарлаймыз, нәтижесінде, кешірім сұраймыз); version 2 is informal, with екен and ғой. Keep the facts identical.",
    "use": [
      "нәтижесінде",
      "екен",
      "ғой"
    ],
    "model": [
      "1) Құрметті тұрғындар! Құбырларды жөндеуге байланысты 8 желтоқсан, дүйсенбі күні сағат 09:00-ден 18:00-ге дейін ыстық су болмайтынын хабарлаймыз. Нәтижесінде тұрғындардан алдын ала су жинап алуды сұраймыз. Қолайсыздық үшін кешірім сұраймыз. Пәтер иелері кооперативі  2) Сәлем, Әсел! Естідің бе? Дүйсенбі күні таңертең тоғыздан кешкі алтыға дейін ыстық су болмайды екен, құбыр жөндейді дейді. Нәтижесінде жексенбі кеште шомылып алған дұрыс. Мен айттым ғой, бұл үйдің құбыры ескі!",
      "1) Dear residents! We hereby inform you that, owing to pipe repairs, there will be no hot water on Monday 8 December from 09:00 to 18:00. As a result, residents are asked to store water in advance. We apologise for the inconvenience. The Flat Owners’ Cooperative  2) Hi, Äsel! Did you hear? Apparently there’s no hot water on Monday from nine in the morning till six in the evening; they say they’re fixing the pipes. So it’s best to have a bath on Sunday evening. I told you, didn’t I, the pipes in this building are old!"
    ]
  }
],
};

export const EXT_C2_KK = { kk };
