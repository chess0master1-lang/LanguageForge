import { advBlock } from './_adv.js';

// Cebuano B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CEB = advBlock('ceb', 25, [
 {
  "level": "A2",
  "title": "Asa ka paingon? Going places",
  "goal": "Ask and say where someone is heading, when they set off and how they travel.",
  "can": [
   "Ask Asa ka paingon? and Asa ka moadto?",
   "Say Molarga mi ugma paadto sa Cebu",
   "Say how you travelled with pa-bus and say Ulahi mi when you are late"
  ],
  "words": [
   [
    "paingon",
    "heading for, going to",
    "adv"
   ],
   [
    "molarga",
    "will set off on a trip",
    "v"
   ],
   [
    "paadto",
    "towards, going to",
    "adv"
   ],
   [
    "pa-bus",
    "by bus",
    "adv"
   ],
   [
    "kagahapon",
    "yesterday",
    "adv"
   ],
   [
    "niadto",
    "went",
    "v"
   ],
   [
    "niabot",
    "arrived",
    "v"
   ],
   [
    "ulahi",
    "late",
    "adj"
   ],
   [
    "nunot",
    "come along, join",
    "v"
   ],
   [
    "tawgan",
    "call (on the phone)",
    "v"
   ],
   [
    "lungsod",
    "town",
    "n"
   ],
   [
    "didto",
    "there (far away)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Going places: paingon, paadto and molarga",
   "summary": "Ask where someone is heading with paingon: Asa ka paingon? (Where are you going?)",
   "body": [
    "There are two everyday ways to ask where someone is going. **Asa ka moadto?** uses the future verb **moadto** (will go), while **Asa ka paingon?** uses **paingon**, heading for. Both are translated Where are you going? In both, the question word **asa** comes first and the short pronoun **ka** (you) follows it.",
    "To name a destination, put **paadto sa** before the place: **Molarga mi ugma paadto sa Cebu.** (We're going tomorrow to Cebu.) **Molarga** (set off on a trip) carries the same mo- future prefix as mokaon; the time word **ugma** (tomorrow) comes after the pronoun mi.",
    "For a trip that already happened, use the past form **niadto** (went) with **sa** and the place: **Niadto sila sa zoo pa-bus kagahapon.** (They went to the zoo by bus yesterday.) In this sentence **pa-bus** says how they travelled and **kagahapon** says when.",
    "Short sentences help when a trip goes wrong or ends: **Ulahi mi.** (We're late.) and **Dia ra mi.** (We're here.) To invite someone along, say **Palihog nunot kanako.** (Please join me.)"
   ],
   "ex": [
    [
     "Asa ka paingon?",
     "Where are you going?"
    ],
    [
     "Asa ka moadto?",
     "Where are you going?"
    ],
    [
     "Molarga mi ugma paadto sa Cebu.",
     "We're going tomorrow to Cebu."
    ],
    [
     "Niadto sila sa zoo pa-bus kagahapon.",
     "They went to the zoo by bus yesterday."
    ],
    [
     "Ulahi mi.",
     "We're late."
    ],
    [
     "Palihog nunot kanako.",
     "Please join me."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Cebuano where they are heading, using paingon.",
     [
      "Asa ka paingon?"
     ]
    ],
    [
     "Ask in Cebuano where someone is going, using the verb moadto.",
     [
      "Asa ka moadto?"
     ]
    ],
    [
     "Say in Cebuano: We're going tomorrow to Cebu.",
     [
      "Molarga mi ugma paadto sa Cebu."
     ]
    ],
    [
     "Say in Cebuano: They went to the zoo by bus yesterday.",
     [
      "Niadto sila sa zoo pa-bus kagahapon."
     ]
    ],
    [
     "Say in Cebuano: We're late.",
     [
      "Ulahi mi."
     ]
    ],
    [
     "Say in Cebuano: Please join me.",
     [
      "Palihog nunot kanako."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Molarga mi ugma",
   "lines": [
    [
     "A",
     "Asa ka paingon?",
     "Where are you going?"
    ],
    [
     "B",
     "Molarga mi ugma paadto sa Cebu.",
     "We're going tomorrow to Cebu."
    ],
    [
     "A",
     "Gusto kong moadto sa Cebu.",
     "I want to go to Cebu."
    ],
    [
     "B",
     "Palihog nunot kanako.",
     "Please join me."
    ],
    [
     "A",
     "Salamat na lang.",
     "Thanks anyway."
    ],
    [
     "B",
     "Tawgan ta ka inig abot nako didto.",
     "I'll call you when I get there."
    ],
    [
     "A",
     "Maayo. Amping!",
     "Good. Take care!"
    ]
   ],
   "qs": [
    {
     "q": "Where is B going?",
     "a": [
      "To Cebu",
      "Cebu"
     ]
    },
    {
     "q": "When does B set off?",
     "a": [
      "Tomorrow"
     ]
    },
    {
     "q": "What will B do on arrival?",
     "a": [
      "Call A",
      "Phone A"
     ]
    }
   ]
  },
  "text": {
   "title": "Sa zoo",
   "kind": "Story",
   "paras": [
    [
     "Kagahapon, niadto mi sa lungsod pa-bus. Daghang tawo sa dalan. Ulahi mi.",
     "Yesterday we went to town by bus. There were many people on the road. We were late."
    ],
    [
     "Wala mi kahibalo asa ang zoo. Usa ka babaye miingon: Palihog nunot kanako.",
     "We didn't know where the zoo was. A woman said: Please come with me."
    ],
    [
     "Niabot mi sa zoo sa alas tres. Nindot kaayo ang mga hayop. Gikapoy mi apan malipayon.",
     "We arrived at the zoo at three o'clock. The animals were very nice. We were tired but happy."
    ]
   ],
   "qs": [
    {
     "q": "How did they travel to town?",
     "a": [
      "By bus"
     ]
    },
    {
     "q": "Who helped them find the zoo?",
     "a": [
      "A woman"
     ]
    },
    {
     "q": "How did they feel at the end?",
     "a": [
      "Tired but happy",
      "Tired and happy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a trip you are planning: say where you are going, when you set off, how you will travel, and invite your friend to come along.",
   "sub": "A destination with paadto sa, a time word, a way of travelling and an invitation with palihog.",
   "use": [
    "molarga",
    "paadto",
    "pa-bus"
   ],
   "model": [
    "Oy! Molarga mi ugma paadto sa Cebu. Moadto mi pa-bus. Gusto kong moadto ka usab. Palihog nunot kanako. Ikay bahala.",
    "Gives the destination, the time and the transport, then invites the friend politely and leaves the choice to them."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Miingon siya nga …: reporting speech",
  "goal": "Report what someone said or told you, and correct a report that is wrong.",
  "can": [
   "Report speech with nag-ingon nga and miingon nga",
   "Say who told you with gisultihan ko ni …",
   "Deny a report with Dili na mao akong gisulti"
  ],
  "words": [
   [
    "nag-ingon",
    "said",
    "v"
   ],
   [
    "miingon",
    "said",
    "v"
   ],
   [
    "ingon",
    "said (short form)",
    "v"
   ],
   [
    "gisultihan",
    "was told",
    "v"
   ],
   [
    "gisulti",
    "what was said",
    "v"
   ],
   [
    "misulti",
    "talked, spoke",
    "v"
   ],
   [
    "sayop",
    "mistaken, wrong",
    "adj"
   ],
   [
    "palahubog",
    "drinker",
    "n"
   ],
   [
    "mituo",
    "believed",
    "v"
   ],
   [
    "tinuod",
    "truth",
    "n"
   ],
   [
    "miting",
    "meeting",
    "n"
   ],
   [
    "segurado",
    "sure",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Reporting what someone said",
   "summary": "Report speech with nag-ingon plus nga: Si Tom nag-ingon nga gikapoy kaayo si Mary. (Tom said Mary is very tired.)",
   "body": [
    "To report what someone said, use a verb of saying followed by the linker **nga** (that) and the reported words: **Si Tom nag-ingon nga gikapoy kaayo si Mary.** (Tom said Mary is very tired.) Here the speaker, si Tom, stands before the verb.",
    "Cebuano's basic order is verb first, so the speaker can also follow the verb: **Miingon usab ang hukbong-dagat sa Estados Unidos nga ginasusi nila ang panghitabo.** (The US Navy also said they were investigating the incident.) **Miingon** and **nag-ingon** use the mi- and nag- prefixes you already know for completed actions.",
    "In conversation a bare **ingon** is common: **Ingon si Tom nga kinahanglan niya mu-trabaho nig Sabado.** (Tom said he had to work on Saturday.)",
    "To say who told you, use **gisultihan**: the person told is the focus and the teller is marked with **ni**. **Gisultihan ko ni Pedro nga palahubog siya.** (Pedro told me that he's a drinker.)",
    "To reject a report, use **gisulti** (what was said): **Sayop ka. Dili na mao akong gisulti.** (You're mistaken. That's not what I said.) To ask who spoke, say **Kinsay misulti?** (Who talked?)"
   ],
   "ex": [
    [
     "Si Tom nag-ingon nga gikapoy kaayo si Mary.",
     "Tom said Mary is very tired."
    ],
    [
     "Miingon usab ang hukbong-dagat sa Estados Unidos nga ginasusi nila ang panghitabo.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Ingon si Tom nga kinahanglan niya mu-trabaho nig Sabado.",
     "Tom said he had to work on Saturday."
    ],
    [
     "Gisultihan ko ni Pedro nga palahubog siya.",
     "Pedro told me that he's a drinker."
    ],
    [
     "Sayop ka. Dili na mao akong gisulti.",
     "You're mistaken. That's not what I said."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano: Tom said Mary is very tired.",
     [
      "Si Tom nag-ingon nga gikapoy kaayo si Mary."
     ]
    ],
    [
     "Say in Cebuano: Pedro told me that he's a drinker.",
     [
      "Gisultihan ko ni Pedro nga palahubog siya."
     ]
    ],
    [
     "Say in Cebuano: Tom said he had to work on Saturday.",
     [
      "Ingon si Tom nga kinahanglan niya mu-trabaho nig Sabado."
     ]
    ],
    [
     "Say in Cebuano: You're mistaken. That's not what I said.",
     [
      "Sayop ka. Dili na mao akong gisulti."
     ]
    ],
    [
     "Ask in Cebuano: Who talked?",
     [
      "Kinsay misulti?"
     ]
    ],
    [
     "Say in Cebuano: We told him the truth and he still won't believe it.",
     [
      "Gitug-anan na siya sa tinuod, wala siya mituo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kinsay misulti?",
   "lines": [
    [
     "A",
     "Kinsay misulti?",
     "Who talked?"
    ],
    [
     "B",
     "Si Tom nag-ingon nga gikapoy kaayo si Mary.",
     "Tom said Mary is very tired."
    ],
    [
     "A",
     "Ug si Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Ingon si Tom nga kinahanglan niya mu-trabaho nig Sabado.",
     "Tom said he had to work on Saturday."
    ],
    [
     "A",
     "Segurado ka?",
     "Are you sure?"
    ],
    [
     "B",
     "Matay pa ko!",
     "I swear on my life that it's true!"
    ],
    [
     "A",
     "Dili ko moadto sa miting nga gitawag ni Tom.",
     "I shan't be going to the meeting Tom called."
    ]
   ],
   "qs": [
    {
     "q": "Who said that Mary is very tired?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does Tom have to do on Saturday?",
     "a": [
      "Work",
      "He has to work"
     ]
    },
    {
     "q": "What will A skip?",
     "a": [
      "Tom's meeting",
      "The meeting Tom called"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a colleague who missed the day, reporting what different people said or told you, and saying what you yourself will or will not do.",
   "sub": "At least two reported statements with nga, one with gisultihan, and one sentence about yourself.",
   "use": [
    "nag-ingon",
    "gisultihan",
    "miting"
   ],
   "model": [
    "Si Tom nag-ingon nga gikapoy kaayo si Mary. Ingon si Tom nga kinahanglan niya mu-trabaho nig Sabado. Gisultihan ko ni Pedro nga palahubog siya. Dili ko moadto sa miting nga gitawag ni Tom.",
    "Uses three different ways of reporting speech, each followed by nga, and ends with the writer's own decision."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Samtang, inig, diha nga: when and while",
  "goal": "Tell a short sequence of events, saying what happened while or when something else happened.",
  "can": [
   "Use samtang and sa + pag- for while",
   "Use inig with a possessive pronoun for when or as soon as",
   "Use diha nga for a completed when-clause"
  ],
  "words": [
   [
    "samtang",
    "while",
    "conj"
   ],
   [
    "inig",
    "when, as soon as",
    "conj"
   ],
   [
    "diha nga",
    "when",
    "conj"
   ],
   [
    "nagdagan",
    "was running",
    "v"
   ],
   [
    "nadagma",
    "stumbled",
    "v"
   ],
   [
    "naghilak",
    "cried",
    "v"
   ],
   [
    "gibasa",
    "read",
    "v"
   ],
   [
    "natuk-an",
    "choked",
    "v"
   ],
   [
    "nadunggan",
    "heard",
    "v"
   ],
   [
    "pito",
    "whistle",
    "n"
   ],
   [
    "hapit",
    "almost",
    "adv"
   ],
   [
    "tiil",
    "foot",
    "n"
   ]
  ],
  "grammar": {
   "title": "Time clauses: when and while",
   "summary": "Say what happened during another action with samtang: Samtang nagdagan ako, nadagma ako. (While I run, I stumble.)",
   "body": [
    "**Samtang** (while) introduces an action in progress during which something else happens. It is followed by an ongoing verb: **Samtang nagdagan ako, nadagma ako.** (While I run, I stumble.) and **Ayaw itabok ning dalana samtang gaulan pa.** (Avoid crossing this street when it is raining.)",
    "The same idea can be said with **sa**, a possessive and a **pag-** noun, literally in my running: **Sa akong pagdagan nadagma ko.** (While I run, I stumble.)",
    "**Inig** marks the moment when something happens. After inig the doer appears in the possessive form, **nako** or **nimo**: **Tawgan ta ka inig abot nako didto.** (I'll call you when I get there.) and **Inig hawa nimo, niabot sila.** (Right when you left, they arrived.)",
    "**Diha nga** (when) introduces a completed event, and the clause often comes first, followed by a comma: **Diha nga akong gibasa kanang libro, naghilak ko.** (When I read that book, I cried.)"
   ],
   "ex": [
    [
     "Samtang nagdagan ako, nadagma ako.",
     "While I run, I stumble."
    ],
    [
     "Sa akong pagdagan nadagma ko.",
     "While I run, I stumble."
    ],
    [
     "Tawgan ta ka inig abot nako didto.",
     "I'll call you when I get there."
    ],
    [
     "Inig hawa nimo, niabot sila.",
     "Right when you left, they arrived."
    ],
    [
     "Diha nga akong gibasa kanang libro, naghilak ko.",
     "When I read that book, I cried."
    ],
    [
     "Hapit ko natuk-an inig nadunggan nako ang pito.",
     "I almost choked when I heard the whistle."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano, using samtang: While I run, I stumble.",
     [
      "Samtang nagdagan ako, nadagma ako."
     ]
    ],
    [
     "Say in Cebuano, using sa and a pag- noun: While I run, I stumble.",
     [
      "Sa akong pagdagan nadagma ko."
     ]
    ],
    [
     "Say in Cebuano: I'll call you when I get there.",
     [
      "Tawgan ta ka inig abot nako didto."
     ]
    ],
    [
     "Say in Cebuano: When I read that book, I cried.",
     [
      "Diha nga akong gibasa kanang libro, naghilak ko."
     ]
    ],
    [
     "Say in Cebuano: Right when you left, they arrived.",
     [
      "Inig hawa nimo, niabot sila."
     ]
    ],
    [
     "Say in Cebuano: I almost choked when I heard the whistle.",
     [
      "Hapit ko natuk-an inig nadunggan nako ang pito."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Unsay nahitabo?",
   "lines": [
    [
     "A",
     "Unsay nahitabo?",
     "What happened?"
    ],
    [
     "B",
     "Samtang nagdagan ako, nadagma ako.",
     "While I was running, I stumbled."
    ],
    [
     "A",
     "Ayaw intawon!",
     "Oh no!"
    ],
    [
     "B",
     "Sakit akong tiil.",
     "My foot hurts."
    ],
    [
     "A",
     "Asa ka paingon karon?",
     "Where are you going now?"
    ],
    [
     "B",
     "Sa balay. Tawgan ta ka inig abot nako didto.",
     "Home. I'll call you when I get there."
    ],
    [
     "A",
     "Maayo. Amping!",
     "Good. Take care!"
    ]
   ],
   "qs": [
    {
     "q": "What happened to B while running?",
     "a": [
      "B stumbled",
      "B fell"
     ]
    },
    {
     "q": "What hurts?",
     "a": [
      "B's foot",
      "The foot"
     ]
    },
    {
     "q": "When will B call?",
     "a": [
      "When B gets home",
      "On arriving home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Na, pa, wala pa: already, still, not yet",
  "goal": "Say what has already happened, what is still going on, what has not happened yet and what just happened.",
  "can": [
   "Use pa for still and di pa for still not",
   "Use wala pa for not yet",
   "Use bag-o lang and lang for just"
  ],
  "words": [
   [
    "wala pa",
    "not yet",
    "phrase"
   ],
   [
    "bag-o lang",
    "just recently",
    "phrase"
   ],
   [
    "lang",
    "just, only",
    "particle"
   ],
   [
    "gaisaulo",
    "is memorizing, is learning by heart",
    "v"
   ],
   [
    "bunga",
    "fruit",
    "n"
   ],
   [
    "napildi",
    "lost (a match)",
    "v"
   ],
   [
    "kaestorya",
    "talked with",
    "v"
   ],
   [
    "napuyo",
    "living, settled",
    "v"
   ],
   [
    "ron",
    "now",
    "adv"
   ],
   [
    "duawon",
    "visit",
    "v"
   ]
  ],
  "grammar": {
   "title": "Already, still and not yet",
   "summary": "Say something has not happened yet with wala pa: Wala pa nako kaona ang mga bunga. (I have not eaten the fruits yet.)",
   "body": [
    "Two small words carry a lot of meaning. **Na** marks that something is now the case when it was not before; **pa** marks that something is still the case. Compare **Napuyo ko ron sa Boston.** (I'm living in Boston now.) with **Gaisaulo pa ni Tom ang mga ngalan sa tanan.** (Tom is still learning everybody's name.)",
    "With a negative, **pa** gives still not: **Di pa ko kasabot unsaon kana pagbuhat.** (I still don't understand how to do that.) Here **di** is the short form of dili.",
    "**Wala pa** says that something has not happened yet: **Wala pa nako kaona ang mga bunga.** (I have not eaten the fruits yet.) As with other wala sentences about the past, the verb does not take the completed mi- or ni- prefix.",
    "**Bag-o lang** says that something happened very recently: **Bag-o lang siya napildi batok kang Raonic sa Brisbane Open.** (He recently lost against Raonic in the Brisbane Open.) **Lang** after the pronoun also gives the sense of just: **Kaestorya ko lang sa mga doktor ni Tom.** (I just spoke to Tom's doctors.)"
   ],
   "ex": [
    [
     "Napuyo ko ron sa Boston.",
     "I'm living in Boston now."
    ],
    [
     "Gaisaulo pa ni Tom ang mga ngalan sa tanan.",
     "Tom is still learning everybody's name."
    ],
    [
     "Di pa ko kasabot unsaon kana pagbuhat.",
     "I still don't understand how to do that."
    ],
    [
     "Wala pa nako kaona ang mga bunga.",
     "I have not eaten the fruits yet."
    ],
    [
     "Bag-o lang siya napildi batok kang Raonic sa Brisbane Open.",
     "He recently lost against Raonic in the Brisbane Open."
    ],
    [
     "Kaestorya ko lang sa mga doktor ni Tom.",
     "I just spoke to Tom's doctors."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano: I have not eaten the fruits yet.",
     [
      "Wala pa nako kaona ang mga bunga."
     ]
    ],
    [
     "Say in Cebuano: Tom is still learning everybody's name.",
     [
      "Gaisaulo pa ni Tom ang mga ngalan sa tanan."
     ]
    ],
    [
     "Say in Cebuano: I still don't understand how to do that.",
     [
      "Di pa ko kasabot unsaon kana pagbuhat."
     ]
    ],
    [
     "Say in Cebuano: I just spoke to Tom's doctors.",
     [
      "Kaestorya ko lang sa mga doktor ni Tom."
     ]
    ],
    [
     "Say in Cebuano: I'm living in Boston now.",
     [
      "Napuyo ko ron sa Boston."
     ]
    ],
    [
     "Say in Cebuano: He recently lost against Raonic in the Brisbane Open.",
     [
      "Bag-o lang siya napildi batok kang Raonic sa Brisbane Open."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kumusta si Tom?",
   "lines": [
    [
     "A",
     "Kaestorya ko lang sa mga doktor ni Tom.",
     "I just spoke to Tom's doctors."
    ],
    [
     "B",
     "Unsay ilang gisulti?",
     "What did they say?"
    ],
    [
     "A",
     "Wala pa sila kahibalo.",
     "They don't know yet."
    ],
    [
     "B",
     "Naa pa siya sa ospital?",
     "Is he still in the hospital?"
    ],
    [
     "A",
     "Oo, naa pa siya didto.",
     "Yes, he is still there."
    ],
    [
     "B",
     "Duawon nato siya ugma.",
     "Let's visit him tomorrow."
    ],
    [
     "A",
     "Maayo.",
     "Good."
    ]
   ],
   "qs": [
    {
     "q": "Who did A just speak to?",
     "a": [
      "Tom's doctors",
      "The doctors"
     ]
    },
    {
     "q": "Where is Tom?",
     "a": [
      "In the hospital",
      "Still in the hospital"
     ]
    },
    {
     "q": "What will they do tomorrow?",
     "a": [
      "Visit Tom",
      "Visit him"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Maka-, kamao, puyde: can and may",
  "goal": "Say what people can and cannot do, ask about skills, and give permission.",
  "can": [
   "Use maka- for can: Dili maka-maneho si Tom ug sakyanan",
   "Use kamao, hawud and laming for skills",
   "Give permission with puyde"
  ],
  "words": [
   [
    "makainingles",
    "can speak English",
    "v"
   ],
   [
    "maka-maneho",
    "can drive",
    "v"
   ],
   [
    "makakita",
    "can see",
    "v"
   ],
   [
    "kamao",
    "know how to",
    "v"
   ],
   [
    "mulangoy",
    "swim",
    "v"
   ],
   [
    "hawud",
    "good at, skilful",
    "adj"
   ],
   [
    "mokanta",
    "sing",
    "v"
   ],
   [
    "laming",
    "good at (of a skill), tasty",
    "adj"
   ],
   [
    "moluto",
    "cook",
    "v"
   ],
   [
    "puyde",
    "may, allowed",
    "adj"
   ],
   [
    "mohawa",
    "leave",
    "v"
   ],
   [
    "maundang",
    "can stop",
    "v"
   ],
   [
    "mananap",
    "animal",
    "n"
   ],
   [
    "makalihok",
    "can move",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ability, skill and permission",
   "summary": "Say what someone can do with maka-: Dili maka-maneho si Tom ug sakyanan. (Tom cannot drive a car.)",
   "body": [
    "The prefix **maka-** on a verb says that someone is able to do something: **Dili maka-maneho si Tom ug sakyanan.** (Tom cannot drive a car.) and **Dili ko makakita nimo.** (I can't see you.) A shorter **ka-** form is also attested with the same meaning: **Dili ko kakita nimo.**",
    "The question **Makainingles ka?** (Do you speak English?) shows maka- attached to Iningles, English. The ma- form works the same way in **Dili nako maundang ug katawa.** (I cannot help laughing.), literally I cannot stop laughing.",
    "For a learned skill, use **kamao** (know how to) before a mo- or mu- verb: **Di kamao mulangoy si Tom.** (Tom couldn't swim.) To say someone does something well, put **hawud** or **laming** before the verb: **Hawud ba siya mokanta?** (Does he sing well?) and **Laming moluto akong asawa.** (My wife is good at cooking.)",
    "Permission uses **puyde**: **Puyde ka nang mohawa.** (You may go.) Here **nang** is na (now) joined to the following verb with the linker -ng."
   ],
   "ex": [
    [
     "Dili maka-maneho si Tom ug sakyanan.",
     "Tom cannot drive a car."
    ],
    [
     "Makainingles ka?",
     "Do you speak English?"
    ],
    [
     "Di kamao mulangoy si Tom.",
     "Tom couldn't swim."
    ],
    [
     "Hawud ba siya mokanta?",
     "Does he sing well?"
    ],
    [
     "Laming moluto akong asawa.",
     "My wife is good at cooking."
    ],
    [
     "Puyde ka nang mohawa.",
     "You may go."
    ]
   ],
   "drills": [
    [
     "Ask in Cebuano: Do you speak English?",
     [
      "Makainingles ka?"
     ]
    ],
    [
     "Say in Cebuano: Tom cannot drive a car.",
     [
      "Dili maka-maneho si Tom ug sakyanan."
     ]
    ],
    [
     "Say in Cebuano, using kamao: Tom couldn't swim.",
     [
      "Di kamao mulangoy si Tom."
     ]
    ],
    [
     "Say in Cebuano: You may go.",
     [
      "Puyde ka nang mohawa."
     ]
    ],
    [
     "Say in Cebuano: My wife is good at cooking.",
     [
      "Laming moluto akong asawa."
     ]
    ],
    [
     "Say in Cebuano: I can't see you.",
     [
      "Dili ko makakita nimo.",
      "Dili ko kakita nimo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Unsay imong mahimo?",
   "lines": [
    [
     "A",
     "Makainingles ka?",
     "Do you speak English?"
    ],
    [
     "B",
     "Oo. Apan dili ko kasabot og tinagalog.",
     "Yes. But I don't understand Tagalog."
    ],
    [
     "A",
     "Dili siya kabalo mag-Ininglish, diba?",
     "He can't speak English, can he?"
    ],
    [
     "B",
     "Dili. Apan laming moluto si Tom.",
     "No. But Tom is good at cooking."
    ],
    [
     "A",
     "Hawud ba siya mokanta?",
     "Does he sing well?"
    ],
    [
     "B",
     "Dili. Ug di kamao mulangoy si Tom.",
     "No. And Tom can't swim."
    ],
    [
     "A",
     "Dili nako maundang ug katawa.",
     "I cannot help laughing."
    ]
   ],
   "qs": [
    {
     "q": "Which language does B not understand?",
     "a": [
      "Tagalog"
     ]
    },
    {
     "q": "What is Tom good at?",
     "a": [
      "Cooking"
     ]
    },
    {
     "q": "Can Tom swim?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Mga mananap ug mga tanom",
   "kind": "Article",
   "paras": [
    [
     "Ang mga mananap makita sa tibuok kalibutan. Mokalot sila sa yuta, molangoy sa kadagatan, ug molupad sa panganod.",
     "Animals are found all over the earth. They dig in the ground, swim in the oceans, and fly in the sky."
    ],
    [
     "Ang mga hayop gilangkuban sa daghang mga selyula. Mukaon sila og makaon ug pahilison kini sa sulod. Makalihok ang kasagaran sa mga hayop.",
     "Animals are made of many cells. They eat things and digest them inside. Most animals can move."
    ],
    [
     "Ginabuhat nato ang atong mga balay gikan sa mga tanom ug magbuhat og mga bisti gikan sa mga tanom. Kadaghanan sa mga pagkaon nga atong ginakaon mga tanom. Kon walay mga tanom, ang mga mananap dili mabuhi.",
     "We make our houses from plants and make clothes from plants. Most foods that we eat are plants. Without plants, animals could not survive."
    ]
   ],
   "qs": [
    {
     "q": "Name the three things animals do in the first paragraph.",
     "a": [
      "Dig, swim and fly",
      "They dig in the ground, swim in the oceans and fly"
     ]
    },
    {
     "q": "What can most animals do?",
     "a": [
      "Move",
      "They can move"
     ]
    },
    {
     "q": "What would happen to animals without plants?",
     "a": [
      "They could not survive",
      "They would die"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Giingon nga, gitawag nga: impersonal statements",
  "goal": "Read and write impersonal statements that report claims, give names and estimates without naming who says so.",
  "can": [
   "Report a claim with giingon nga",
   "Name something with gitawag nga / gitawag og and nailhan nga",
   "Read gina- passives with the agent marked by sa"
  ],
  "words": [
   [
    "giingon",
    "it is said, said",
    "v"
   ],
   [
    "gitawag",
    "called",
    "v"
   ],
   [
    "nailhan",
    "known (as)",
    "v"
   ],
   [
    "gibanabana",
    "estimated",
    "v"
   ],
   [
    "ginakarga",
    "carried",
    "v"
   ],
   [
    "lamok",
    "mosquito",
    "n"
   ],
   [
    "kultura",
    "culture",
    "n"
   ],
   [
    "panon",
    "group, herd",
    "n"
   ],
   [
    "bulalakaw",
    "meteorite",
    "n"
   ],
   [
    "nakalista",
    "listed",
    "v"
   ],
   [
    "telebisyon",
    "television",
    "n"
   ],
   [
    "layo",
    "far",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Impersonal reporting and naming",
   "summary": "Report an estimate without naming its source: Gibanabana nga nagalihok ang bagyo padulong sa China. (The typhoon is estimated to be moving toward China.)",
   "body": [
    "Cebuano can report a claim without saying who makes it by using a gi- verb of saying followed by **nga**: **Napulog-lima niining batoha giingon nga iya sa nangahulog nga bulalakaw kaniadtong Hulyo.** (Fifteen of these rocks are attributed to the meteorite shower last July.) **Gibanabana nga** (it is estimated that) works the same way in **Gibanabana nga nagalihok ang bagyo padulong sa China sa onse kilometros kada oras.**",
    "Names are given with **gitawag** (called), followed by **nga** or **og** and the name: **Gitawag kini nga pH sa usa ka kemikal.** and **Ang mga leyon ang labing makihugoyhugoyon sa mga iring, nga nagapuyo sa dakong mga panon nga gitawag og mga pride.** (Lions are the most social cats, living in large groups called prides.)",
    "**Nailhan** (known as) lets you slip a name into a sentence between commas: **Ang paglantaw sa cherry blossom, nga nailhang hanami, kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo.** Note **nailhang**, nailhan joined to the name with the linker -ng.",
    "The ongoing **gina-** form gives a present passive, with the doer marked by **sa**: **Ginakarga sa mga lamok ang Malaria.** (Malaria is carried by mosquitoes.) A na- form can describe a resulting state: **Nakalista kini sa Talaan sa Panulondon sa Kalibotan sa UNESCO.** (They are listed on the UNESCO World Heritage List.)"
   ],
   "ex": [
    [
     "Napulog-lima niining batoha giingon nga iya sa nangahulog nga bulalakaw kaniadtong Hulyo.",
     "Fifteen of these rocks are attributed to the meteorite shower last July."
    ],
    [
     "Gibanabana nga nagalihok ang bagyo padulong sa China sa onse kilometros kada oras.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Gitawag kini nga pH sa usa ka kemikal. Pwede kang maghimo og usa ka timailhan gamit ang duga sa pula nga repolyo.",
     "This is called a chemical's pH. You can make an indicator using red cabbage juice."
    ],
    [
     "Ang mga leyon ang labing makihugoyhugoyon sa mga iring, nga nagapuyo sa dakong mga panon nga gitawag og mga pride.",
     "Lions are the most social cats, living in large groups called prides."
    ],
    [
     "Ang paglantaw sa cherry blossom, nga nailhang hanami, kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo.",
     "Cherry blossom viewing, known as hanami, has been a part of Japanese culture since the 8th century."
    ],
    [
     "Ginakarga sa mga lamok ang Malaria.",
     "Malaria is carried by mosquitoes."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano: Malaria is carried by mosquitoes.",
     [
      "Ginakarga sa mga lamok ang Malaria."
     ]
    ],
    [
     "Say in Cebuano: The oak trees were cut down.",
     [
      "Gi-putol ang kahoy nga oak."
     ]
    ],
    [
     "Say in Cebuano, putting the year first: Disneyland was built in 1955.",
     [
      "1955 gitukod ang Disneyland."
     ]
    ],
    [
     "Say in Cebuano: Some people think Mary was poisoned.",
     [
      "May mga nagtuong gihiloan si Mary."
     ]
    ],
    [
     "Say in Cebuano: Tom was taken into custody.",
     [
      "Gibilanggo si Tom."
     ]
    ],
    [
     "Say in Cebuano: They are listed on the UNESCO World Heritage List.",
     [
      "Nakalista kini sa Talaan sa Panulondon sa Kalibotan sa UNESCO."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ang bagyo",
   "lines": [
    [
     "A",
     "Unsay bag-o?",
     "What's new?"
    ],
    [
     "B",
     "Gibanabana nga nagalihok ang bagyo padulong sa China sa onse kilometros kada oras.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "A",
     "Segurado ka?",
     "Are you sure?"
    ],
    [
     "B",
     "Mao kana ang giingon sa telebisyon.",
     "That is what was said on television."
    ],
    [
     "A",
     "Kanus-a kini moabot diri?",
     "When will it get here?"
    ],
    [
     "B",
     "Ayaw kabalaka. Layo pa kini.",
     "Don't worry. It is still far away."
    ]
   ],
   "qs": [
    {
     "q": "Where is the typhoon heading?",
     "a": [
      "Toward China",
      "China"
     ]
    },
    {
     "q": "Where did B hear the news?",
     "a": [
      "On television",
      "Television"
     ]
    },
    {
     "q": "Why should A not worry?",
     "a": [
      "It is still far away",
      "The typhoon is far"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short encyclopedia-style paragraph about a country, place or tradition you know, using impersonal forms such as giingon nga, gitawag nga and nailhan nga rather than naming who says so.",
   "sub": "A naming sentence, a claim introduced impersonally and a fact about visitors or history.",
   "use": [
    "giingon",
    "kultura"
   ],
   "model": [
    "Ang Hapon usa ka isla nga nasod. Ang paglantaw sa cherry blossom, nga nailhang hanami, kay parte na sa kultura sa Hapon sukad sa ika-8 nga siglo. Giingon nga nindot kaayo kini. Daghang turista ang moadto didto matag tuig.",
    "Introduces the tradition with nailhang, reports its appeal impersonally with giingon nga and closes with a general fact."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Tungod kay, maong, tungod niana: cause and effect",
  "goal": "Link causes and effects within a sentence and across sentences.",
  "can": [
   "Give a cause with tungod sa (noun) and tungod kay (clause)",
   "State a result with maong",
   "Open a sentence of consequence with tungod niana"
  ],
  "words": [
   [
    "tungod kay",
    "because",
    "conj"
   ],
   [
    "tungod sa",
    "because of",
    "prep"
   ],
   [
    "tungod niana",
    "as a result, because of that",
    "phrase"
   ],
   [
    "mamatay",
    "die",
    "v"
   ],
   [
    "isda",
    "fish",
    "n"
   ],
   [
    "hilo",
    "poison, toxin",
    "n"
   ],
   [
    "napuo",
    "became extinct",
    "v"
   ],
   [
    "miuli",
    "went home",
    "v"
   ],
   [
    "gidili",
    "banned, prohibited",
    "v"
   ],
   [
    "hinalay",
    "clothes hung out to dry",
    "n"
   ],
   [
    "kalit",
    "suddenly",
    "adv"
   ],
   [
    "nagaresulta",
    "results (in)",
    "v"
   ],
   [
    "Britanya",
    "Britain",
    "n"
   ],
   [
    "kusgan",
    "strong",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "State a result with maong: Dili na matabang sa doktor sa ospital si Tom maong miuli na lang kini. (The doctor can't do anything for Tom, so he's just going home.)",
   "body": [
    "**Tungod sa** (because of) is followed by a noun phrase: **Kasagarang mamatay ang isda tungod sa taas nga konsentrasyon sa mga hilo sa katubigan.** (Fish often die because of the high concentrations of the toxin in the waters.)",
    "**Tungod kay** (because) is followed by a whole clause with its own verb: **Wala na niya natumar ang mga tambal nga gikinahanglan aron mabuntog niya ang kasakit tungod kay gidili na kini sa Games.** In everyday speech plain **kay** does the same job: **Nabasa ang akong hinalay kay miulan ug kalit.**",
    "**Maong** (so, that's why), short for mao nga, introduces the result after the cause: **Dili na matabang sa doktor sa ospital si Tom maong miuli na lang kini.**",
    "To carry a cause over into the next sentence, open it with **Tungod niana** (as a result): **Tungod niana, duha ka mga espisye sa isda ang napuo ug duha pa ang nameligro apil na ang humpback chub.** Formal writing also links cause and effect with the verb **nagaresulta** (results in): **Kasagaran, nagaresulta kini nga kinaiya sa mga di-pagsinabtanay sa mga leader ug sa ubang miyembro sa team.**"
   ],
   "ex": [
    [
     "Kasagarang mamatay ang isda tungod sa taas nga konsentrasyon sa mga hilo sa katubigan.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Wala na niya natumar ang mga tambal nga gikinahanglan aron mabuntog niya ang kasakit tungod kay gidili na kini sa Games.",
     "He has been unable to take the drugs needed to overcome his pain as they are banned from the Games."
    ],
    [
     "Nabasa ang akong hinalay kay miulan ug kalit.",
     "My dried out clothes are getting wet because it is suddenly raining."
    ],
    [
     "Dili na matabang sa doktor sa ospital si Tom maong miuli na lang kini.",
     "The doctor at the hospital can't do anything for Tom so that's why he's just going home."
    ],
    [
     "Tungod niana, duha ka mga espisye sa isda ang napuo ug duha pa ang nameligro apil na ang humpback chub.",
     "As a result, two fish species have become extinct, and two others have become endangered, including the humpback chub."
    ],
    [
     "Kasagaran, nagaresulta kini nga kinaiya sa mga di-pagsinabtanay sa mga leader ug sa ubang miyembro sa team.",
     "This behavior oftentimes results in rifts between the leaders and the rest of the team."
    ]
   ],
   "drills": [
    [
     "Say in Cebuano: My dried out clothes are getting wet because it is suddenly raining.",
     [
      "Nabasa ang akong hinalay kay miulan ug kalit."
     ]
    ],
    [
     "Say in Cebuano: Fish often die because of the high concentrations of the toxin in the waters.",
     [
      "Kasagarang mamatay ang isda tungod sa taas nga konsentrasyon sa mga hilo sa katubigan."
     ]
    ],
    [
     "Say in Cebuano, using maong: The doctor at the hospital can't do anything for Tom, so he's just going home.",
     [
      "Dili na matabang sa doktor sa ospital si Tom maong miuli na lang kini."
     ]
    ],
    [
     "Say in Cebuano: I need money because I need to pay for my electricity.",
     [
      "Nagkinahanglan ko og kwarta, kay kinahanglan ko nga magbayad sa akong kuryente."
     ]
    ],
    [
     "Ask in Cebuano: Why are you crying?",
     [
      "Ngano gahilak ka?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ngano gahilak ka?",
   "lines": [
    [
     "A",
     "Ngano gahilak ka?",
     "Why are you crying?"
    ],
    [
     "B",
     "Nabasa ang akong hinalay kay miulan ug kalit.",
     "My dried out clothes are getting wet because it is suddenly raining."
    ],
    [
     "A",
     "Mao ra kana?",
     "Is that all?"
    ],
    [
     "B",
     "Dili. Nagkinahanglan ko og kwarta, kay kinahanglan ko nga magbayad sa akong kuryente.",
     "No. I need money because I need to pay for my electricity."
    ],
    [
     "A",
     "Tabangan tika.",
     "Let me help you."
    ],
    [
     "B",
     "Salamat kaayo!",
     "Thank you very much!"
    ]
   ],
   "qs": [
    {
     "q": "Why are B's clothes wet?",
     "a": [
      "It suddenly rained",
      "Because it is suddenly raining"
     ]
    },
    {
     "q": "What does B need money for?",
     "a": [
      "To pay for electricity",
      "The electricity bill"
     ]
    },
    {
     "q": "What does A offer?",
     "a": [
      "To help",
      "Help"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang Britanya ug ang Alemanya sa gubat",
   "kind": "Article",
   "paras": [
    [
     "Wala madugay human sa pagsilaob sa mga pagkontrahanay, gisugdan sa Britanya ang pagbabag sa mga sundalo sa kadagatan sa Alemanya.",
     "Soon after the outbreak of hostilities, Britain initiated a naval blockade of Germany."
    ],
    [
     "Sa paghuman sa gubat sa Pransya, nagsugod ang Alemanya og andam sa pagsulong sa isla sa Britain. Apan ang Royal Navy mao gihapon ang labi ka kusgan kaysa sa German Navy (\"Kriegmarine\") ug mahimong makaguba sa bisan unsa nga mga panon sa pagsulong nga gipadala tabok sa English Channel.",
     "With the battle for France over, Germany began to get ready to invade the island of Britain. But the Royal Navy was still much stronger than the German Navy (Kriegsmarine) and could have destroyed any invasion fleet sent across the English Channel."
    ],
    [
     "Karon, alang na sad sa Japan. Ang Japan usa ka isla nga nasod, sama sa Britanya.",
     "Now for Japan. Japan was an island country, just like Britain."
    ]
   ],
   "qs": [
    {
     "q": "What did Britain do soon after the fighting began?",
     "a": [
      "It started a naval blockade of Germany",
      "A naval blockade"
     ]
    },
    {
     "q": "Why could a German invasion fleet have been destroyed?",
     "a": [
      "The Royal Navy was much stronger",
      "Because the Royal Navy was stronger than the German Navy"
     ]
    },
    {
     "q": "What did Japan have in common with Britain?",
     "a": [
      "Both were island countries",
      "It was an island country"
     ]
    }
   ]
  }
 }
]);
