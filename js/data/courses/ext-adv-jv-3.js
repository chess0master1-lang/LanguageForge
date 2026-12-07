import { advBlock } from './_adv.js';

// Javanese B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JV_3 = advBlock('jv', 35, [
 {
  "level": "A1",
  "title": "Iki bapakku: family and people",
  "goal": "Introduce the members of your family and the people you know, ask how many children someone has, and say whom you know.",
  "can": [
   "Introduce a relative with Iki bapakku, Iki bojoku and give a name with jenengé",
   "Ask and answer Anakmu pira? / Anakku papat",
   "Say whom you know or do not know with kenal: Aku kenal dhèké, Aku ora kenal karo tangga-tanggaku"
  ],
  "words": [
   [
    "bojo",
    "husband, wife, spouse",
    "n"
   ],
   [
    "bojoku",
    "my husband, my wife",
    "n"
   ],
   [
    "anak",
    "child (son or daughter)",
    "n"
   ],
   [
    "anakmu",
    "your child, your children",
    "n"
   ],
   [
    "bapakku",
    "my father",
    "n"
   ],
   [
    "kulawarga",
    "family",
    "n"
   ],
   [
    "tangga",
    "neighbour",
    "n"
   ],
   [
    "kenal",
    "to know (a person), to be acquainted with",
    "v"
   ],
   [
    "lair",
    "to be born",
    "v"
   ],
   [
    "tanggal",
    "date (of the month)",
    "n"
   ],
   [
    "sugih",
    "rich",
    "adj"
   ],
   [
    "jujur",
    "honest",
    "adj"
   ],
   [
    "pamita",
    "to say goodbye",
    "v"
   ],
   [
    "kesèd",
    "lazy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Family and people: iki …-ku, jenengé, kenal and anakmu pira",
   "summary": "Point at a relative and name the relationship with iki plus a possessive: Iki bapakku (This is my father).",
   "body": [
    "To introduce a member of your family, point with **iki** (this) and add the kinship word with the possessive ending **-ku** (my): **Iki bapakku.** (This is my father). The same ending works for every relative: **bojoku** (my husband or wife), **anakku** (my child or children). Javanese words do not change for singular or plural, so **anakku** can mean one child or several.",
    "Counting family members needs no verb: the noun with its possessive is followed directly by the number. **Anakku papat.** means I have four children, and the question is **Anakmu pira?** (How many children do you have?). The ending **-mu** (your) replaces **-ku** when you ask about the other person.",
    "To give someone's name, use **jenengé** (his or her name) after the person: **Bapaké jenengé Tom.** (Her father's name is Tom). The ending **-é** here means his or her, so **bapaké** is her father and **bojoné Tom** is Tom's wife, as in **Bojoné Tom asalé saka Ruslan.** (Tom's wife comes from Russia).",
    "Knowing a person is **kenal**: **Aku kenal dhèké.** (I know them), **Tom kenal aku** (Tom knows me). The negative puts **ora** before the verb, and the person known may be introduced with **karo**: **Aku ora kenal karo tangga-tanggaku.** (I don't know my neighbours). Doubling a noun, as in **tangga-tanggaku**, shows that there are several of them.",
    "A general statement about people uses **kabèh wong** (everyone) with **duwé** (to have): **Kabèh wong duwé bapak lan ibu.** (Everyone has a father and a mother). The same verb says what someone does not have: **Aku ora duwé bojo.** (I don't have a husband)."
   ],
   "ex": [
    [
     "Iki bapakku.",
     "This is my father."
    ],
    [
     "Anakku papat.",
     "I have four children."
    ],
    [
     "Bapaké jenengé Tom.",
     "Her father's name is Tom."
    ],
    [
     "Aku kenal dhèké.",
     "I know them."
    ],
    [
     "Kabèh wong duwé bapak lan ibu.",
     "Everyone has a father and a mother."
    ],
    [
     "Bojoné Tom asalé saka Ruslan.",
     "Tom's wife comes from Russia."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: This is my father.",
     [
      "Iki bapakku."
     ]
    ],
    [
     "Say in Javanese: I have four children.",
     [
      "Anakku papat."
     ]
    ],
    [
     "Ask in Javanese: How many children do you have?",
     [
      "Anakmu pira?"
     ]
    ],
    [
     "Say in Javanese: I know them.",
     [
      "Aku kenal dhèké."
     ]
    ],
    [
     "Say in Javanese: Tom's father is a police officer.",
     [
      "Bapaké Tom pulisi."
     ]
    ],
    [
     "Say in Javanese: I don't have a husband.",
     [
      "Aku ora duwé bojo."
     ]
    ]
   ],
   "mistake": [
    "Iki bapak aku.",
    "Iki bapakku.",
    "The attested pattern marks my with the ending -ku on the kinship noun (bapakku, anakku, bojoku); a separate aku after the noun is not how these sentences are built."
   ]
  },
  "dialogue": {
   "title": "Iki sapa?",
   "lines": [
    [
     "A",
     "Iki sapa?",
     "Who is this?"
    ],
    [
     "B",
     "Iki bapakku.",
     "This is my father."
    ],
    [
     "A",
     "Bapaké jenengé sapa?",
     "What is your father's name?"
    ],
    [
     "B",
     "Bapaké jenengé Tom. Dhèwèké kerja ing bank.",
     "His name is Tom. He works at a bank."
    ],
    [
     "A",
     "Anakmu pira?",
     "How many children do you have?"
    ],
    [
     "B",
     "Anakku papat.",
     "I have four children."
    ],
    [
     "A",
     "Kowé kenal Tom, ta?",
     "You know Tom, don't you?"
    ],
    [
     "B",
     "Iya, aku kenal dhèké. Tom iku kancaku, dhèwèké jujur.",
     "Yes, I know him. Tom is my friend, he is honest."
    ]
   ],
   "qs": [
    {
     "q": "Who does B introduce first?",
     "a": [
      "B's father",
      "the father",
      "his father",
      "her father"
     ]
    },
    {
     "q": "How many children does B have?",
     "a": [
      "four",
      "4"
     ]
    },
    {
     "q": "What does B say about Tom?",
     "a": [
      "he is a friend and honest",
      "Tom is B's friend",
      "honest"
     ]
    }
   ]
  },
  "text": {
   "title": "Kulawargaku",
   "kind": "Story",
   "paras": [
    [
     "Iki bapakku. Jenengé Tom. Dhèwèké kerja ing bank.",
     "This is my father. His name is Tom. He works at a bank."
    ],
    [
     "Aku duwé bojo. Anakku papat. Bojoku kerja ing sekolah.",
     "I have a wife. I have four children. My wife works at a school."
    ],
    [
     "Aku ora kenal karo tangga-tanggaku. Nanging aku kenal Tom. Tom iku kancaku, dhèwèké jujur.",
     "I don't know my neighbours. But I know Tom. Tom is my friend, he is honest."
    ]
   ],
   "qs": [
    {
     "q": "What is the father's name?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "How many children does the writer have?",
     "a": [
      "four",
      "4"
     ]
    },
    {
     "q": "Does the writer know the neighbours?",
     "a": [
      "no",
      "no, not the neighbours"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Introduce your family in Javanese (ngoko) in four to six short sentences: who your father or mother is, whether you have a partner and children, how many children, and one person you know well.",
   "sub": "A good answer names a relative with iki … -ku, gives a name with jenengé, counts children with anakku + number, and uses kenal for a person you know.",
   "use": [
    "bojo",
    "anak",
    "kenal"
   ],
   "model": [
    "Iki bapakku. Jenengé Tom. Aku duwé bojo lan anak. Anakku papat. Aku kenal karo tangga-tanggaku. Kabèh wong duwé bapak lan ibu.",
    "Short ngoko sentences: iki + -ku to introduce, jenengé for the name, a bare number after anakku, and kenal karo for people the writer knows."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Numpak bis, mudhun saka bis: getting around",
  "goal": "Say how you travel somewhere, where you get on and off, when you leave and where you stay, and ask whether someone wants to come.",
  "can": [
   "Say how you travel with numpak: lunga menyang Hawaii numpak kapal",
   "Say where you get off, where a train stops or arrives: mudhun saka bis, ora mandheg ing kéné, tutug London",
   "Use the one-word direction verbs mrana (go there) and mréné (come here) and say you must set off with budhal"
  ],
  "words": [
   [
    "bis",
    "bus",
    "n"
   ],
   [
    "sepur",
    "train",
    "n"
   ],
   [
    "kapal",
    "ship",
    "n"
   ],
   [
    "mangkat",
    "to depart, to leave",
    "v"
   ],
   [
    "budhal",
    "to set off, to get going",
    "v"
   ],
   [
    "mudhun",
    "to get off, to go down",
    "v"
   ],
   [
    "mandheg",
    "to stop",
    "v"
   ],
   [
    "tutug",
    "to arrive at, to reach",
    "v"
   ],
   [
    "mrana",
    "to go there",
    "v"
   ],
   [
    "mréné",
    "to come here",
    "v"
   ],
   [
    "nginep",
    "to stay overnight",
    "v"
   ],
   [
    "hotel",
    "hotel",
    "n"
   ],
   [
    "tiket",
    "ticket",
    "n"
   ],
   [
    "stasiun",
    "station",
    "n"
   ]
  ],
  "grammar": {
   "title": "Getting around: numpak, mudhun saka, mangkat, mrana and mréné",
   "summary": "Name the vehicle with numpak after the journey: Aku lunga menyang Hawaii numpak kapal (I'm going to Hawaii by ship).",
   "body": [
    "The means of travel is added after the journey with **numpak** (to ride, to take) and the vehicle: **Aku lunga menyang Hawaii numpak kapal.** (I'm going to Hawaii by ship), **Dhèwèké menyang sekolah numpak bis, pa?** (Does he go to school by bus?). Javanese has no tense endings, so **numpak kapal** serves for a trip you are taking now, one you took and one you plan.",
    "Getting off a vehicle is **mudhun saka** (go down from): **Aku mudhun saka bis.** (I got off the bus). For the vehicle itself, **mandheg** means to stop and **tutug** means to arrive: **Sepur iki ora mandheg ing kéné.** (This train does not stop here), **Sepuré tutug London.** (The train arrived in London).",
    "Going there and coming here are single verbs: **mrana** (go there) and **mréné** or **mrene** (come here). **Kowé arep mrana ora?** (Do you want to go there?), **Sapa sing ngandhani kowe mrene?** (Who told you to come here?). The future marker **arep** sits before them as before any verb.",
    "Setting off is **mangkat** or **budhal**: **Saiki aku temenan kudu budhal.** (Now, I really have to get going), **Dhèwèké tak kandhani kapan olèhku mangkat.** (I informed her of my departure). When you prefer to stay, say **Aku luwung mapan kéné.** (I would rather stay here)."
   ],
   "ex": [
    [
     "Aku lunga menyang Hawaii numpak kapal.",
     "I'm going to Hawaii by ship."
    ],
    [
     "Dhèwèké menyang sekolah numpak bis, pa?",
     "Does he go to school by bus?"
    ],
    [
     "Aku mudhun saka bis.",
     "I got off the bus."
    ],
    [
     "Sepur iki ora mandheg ing kéné.",
     "This train does not stop here."
    ],
    [
     "Kowé arep mrana ora?",
     "Do you want to go there?"
    ],
    [
     "Saiki aku temenan kudu budhal.",
     "Now, I really have to get going."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: I'm going to Hawaii by ship.",
     [
      "Aku lunga menyang Hawaii numpak kapal."
     ]
    ],
    [
     "Say in Javanese: I got off the bus.",
     [
      "Aku mudhun saka bis."
     ]
    ],
    [
     "Say in Javanese: This train does not stop here.",
     [
      "Sepur iki ora mandheg ing kéné."
     ]
    ],
    [
     "Ask in Javanese: Do you want to go there?",
     [
      "Kowé arep mrana ora?"
     ]
    ],
    [
     "Say in Javanese: Now, I really have to get going.",
     [
      "Saiki aku temenan kudu budhal."
     ]
    ],
    [
     "Say in Javanese: The train arrived in London.",
     [
      "Sepuré tutug London."
     ]
    ]
   ],
   "mistake": [
    "Aku numpak menyang bis.",
    "Aku numpak bis.",
    "numpak takes the vehicle directly (numpak bis, numpak kapal); menyang marks the destination of the journey, never the vehicle."
   ]
  },
  "dialogue": {
   "title": "Nang stasiun",
   "lines": [
    [
     "A",
     "Kowe arep lunga kapan?",
     "When do you want to go?"
    ],
    [
     "B",
     "Sesuk ésuk. Aku lunga menyang London numpak sepur.",
     "Tomorrow morning. I'm going to London by train."
    ],
    [
     "A",
     "Sepur iki ora mandheg ing kéné.",
     "This train does not stop here."
    ],
    [
     "B",
     "Aku kudu mudhun ing ngendi?",
     "Where do I have to get off?"
    ],
    [
     "A",
     "Mudhun ing stasiun sabanjuré, banjur numpak bis.",
     "Get off at the next station, then take a bus."
    ],
    [
     "B",
     "Matur nuwun! Kowé arep mrana ora?",
     "Thank you! Do you want to go there?"
    ],
    [
     "A",
     "Ora, aku luwung mapan kéné.",
     "No, I would rather stay here."
    ],
    [
     "B",
     "Ya wis. Aku nginep ing hotel cedhak stasiun.",
     "All right. I'm staying at a hotel near the station."
    ]
   ],
   "qs": [
    {
     "q": "Where is B going, and how?",
     "a": [
      "to London by train",
      "London, by train"
     ]
    },
    {
     "q": "Where should B get off?",
     "a": [
      "at the next station",
      "the next station"
     ]
    },
    {
     "q": "Does A want to go there too?",
     "a": [
      "no, A would rather stay here",
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Lelungan menyang Hawaii",
   "kind": "Story",
   "paras": [
    [
     "Aku seneng lelungan. Aku ora tau seneng lelungan numpak sepur. Aku lunga menyang Hawaii numpak kapal.",
     "I like travelling. I never like to travel by train. I'm going to Hawaii by ship."
    ],
    [
     "Kapale mangkat jam pitu esuk. Aku nunggu ing kéné karo bojoku. Aku wis siyap gawé sesuk.",
     "The ship leaves at seven in the morning. I am waiting here with my wife. I'm ready for tomorrow."
    ],
    [
     "Ing Hawaii aku nginep ing hotel cedhak segara. Hawane panas. Aku ora gelem mulih!",
     "In Hawaii I stay at a hotel near the sea. The weather is hot. I don't want to go home!"
    ]
   ],
   "qs": [
    {
     "q": "How does the writer travel to Hawaii?",
     "a": [
      "by ship",
      "ship"
     ]
    },
    {
     "q": "What time does the ship leave?",
     "a": [
      "seven in the morning",
      "7 a.m.",
      "at seven"
     ]
    },
    {
     "q": "Where does the writer stay in Hawaii?",
     "a": [
      "at a hotel near the sea",
      "a hotel by the sea"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short ngoko message to a friend about a trip you are taking: where you are going, how you travel, when you leave, where you stay, and ask whether the friend wants to come.",
   "sub": "A good answer names the destination with menyang, the vehicle with numpak, the departure with mangkat and a time, the accommodation with nginep ing, and ends with a question using mrana.",
   "use": [
    "sepur",
    "mangkat",
    "nginep"
   ],
   "model": [
    "Sesuk aku lunga menyang London numpak sepur. Sepuré mangkat jam pitu esuk. Aku nginep ing hotel cedhak stasiun. Kowé arep mrana ora? Awak dhéwé bisa ketemu.",
    "Destination with menyang, vehicle with numpak, departure time with mangkat jam …, accommodation with nginep ing, and an invitation with arep mrana ora."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tansah, kerep, saben dina: habits and change",
  "goal": "Describe routines and how often you do things, say what you are used to, and describe how something has changed or is changing.",
  "can": [
   "Place frequency words before the verb: tansah mèsem, kerep mangan gedhang, mangan sega saben dina",
   "Say you are or are getting used to something with kulina and ngulinakaké",
   "Describe change with wis thukul tikel, mundhak, saya and akir-akir iki"
  ],
  "words": [
   [
    "tansah",
    "always",
    "adv"
   ],
   [
    "kerep",
    "often",
    "adv"
   ],
   [
    "saben",
    "every, each",
    "adv"
   ],
   [
    "ngulinakaké",
    "to get used to (something)",
    "v"
   ],
   [
    "akir-akir iki",
    "these days, lately",
    "adv"
   ],
   [
    "thukul",
    "to grow",
    "v"
   ],
   [
    "mundhak",
    "to rise, to increase",
    "v"
   ],
   [
    "owah-owahan",
    "change",
    "n"
   ],
   [
    "saya",
    "increasingly, more and more",
    "adv"
   ],
   [
    "terus-terusan",
    "continuously, sustained",
    "adv"
   ],
   [
    "amèh",
    "almost",
    "adv"
   ],
   [
    "biyasane",
    "usually",
    "adv"
   ],
   [
    "umume",
    "generally, in general",
    "adv"
   ],
   [
    "arang",
    "rarely, seldom",
    "adv"
   ],
   [
    "lumrah",
    "common, usual",
    "adj"
   ],
   [
    "adate",
    "customarily, as a rule",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change: tansah, kerep, saben, kulina, mundhak",
   "summary": "A frequency word before the verb is all a habit needs: Dhèwèké tansah mèsem (She always smiles).",
   "body": [
    "Javanese has no habitual tense, so frequency is carried by an adverb placed before the verb: **tansah** or **mesthi** (always), **kerep** or **asring** (often). **Dhèwèké tansah mèsem.** (She always smiles), **Aku kerep mangan gedhang.** (I often eat bananas), **Tom kerep madhang karo Mèri.** (Tom often eats lunch with Mary). The verb itself never changes.",
    "Regular intervals use **saben** (every) with a time noun, usually at the end of the sentence: **Aku mangan sega saben dina.** (I eat rice every day), **Mary ngumbahi montoré saben minggu.** (Mary washes her car every week). A day name can follow: **Saben dina Kemis, awak dhéwé ngombé bir.** (On Thursdays, we drink beer). **amèh** softens it: **Aku nyumbang kanggo paguyuban iki amèh saben dina.** (I contribute to this forum almost every day).",
    "Being used to something is **kulina**, with **karo** before a thing: **Aku kulina tangi ésuk.** (I'm used to getting up early), **Aku wis kulina karo iki.** (I'm accustomed to this). The process of getting used to it is **ngulinakaké**: **Aku isih njajal ngulinakaké.** (I'm still trying to get used to it).",
    "Change over time is expressed with **wis** and verbs of growth: **Wiwit semana, ekonomi Cina wis thukul tikel 90.** (Since then, China's economy has grown 90 times). A rising figure uses **mundhak**: **Korban tiwas paling ora 15, jumlah sing diduga bakal mundhak.** (…a figure which is expected to rise). **saya** before an adjective means more and more: **tumindak sing saya ala** (increasingly bad behaviour), and **akir-akir iki** (these days) frames a recent trend: **Akèh sing medèn-medèni wong akir-akir iki.**",
    "What is usual and what is rare: **biyasane**, **adate** and **umume** (usually, as a rule, generally) against **arang** (rarely) and **lumrah** (common). **Kasino adate gawe usaha kanggo nggedhekke wektu lan dhuwit sing dibayar dening tamu-tamu.** (Casinos typically make many efforts…), **Umume taksi ora digunakake dening kaluwarga ning Charlotte** (Taxis are not generally used by families in Charlotte)."
   ],
   "ex": [
    [
     "Dhèwèké tansah mèsem.",
     "She always smiles."
    ],
    [
     "Aku kerep mangan gedhang.",
     "I often eat bananas."
    ],
    [
     "Aku mangan sega saben dina.",
     "I eat rice every day."
    ],
    [
     "Aku kulina tangi ésuk.",
     "I'm used to getting up early."
    ],
    [
     "Akèh sing medèn-medèni wong akir-akir iki.",
     "Many things frighten people these days."
    ],
    [
     "Wiwit semana, ekonomi Cina wis thukul tikel 90.",
     "Since then, China's economy has grown by 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: She always smiles.",
     [
      "Dhèwèké tansah mèsem."
     ]
    ],
    [
     "Say in Javanese: I often eat bananas.",
     [
      "Aku kerep mangan gedhang."
     ]
    ],
    [
     "Say in Javanese: I eat rice every day.",
     [
      "Aku mangan sega saben dina."
     ]
    ],
    [
     "Say in Javanese: I'm used to getting up early.",
     [
      "Aku kulina tangi ésuk."
     ]
    ],
    [
     "Say in Javanese: I'm still trying to get used to it.",
     [
      "Aku isih njajal ngulinakaké."
     ]
    ],
    [
     "Say in Javanese: Mary washes her car every week.",
     [
      "Mary ngumbahi montoré saben minggu."
     ]
    ]
   ],
   "mistake": [
    "Aku mangan sega dina saben.",
    "Aku mangan sega saben dina.",
    "saben (every) comes before the time noun it counts: saben dina, saben minggu, saben taun."
   ]
  },
  "dialogue": {
   "title": "Kulina tangi ésuk",
   "lines": [
    [
     "A",
     "Kowé tangi jam pira saben dina?",
     "What time do you get up every day?"
    ],
    [
     "B",
     "Aku kulina tangi ésuk. Jam lima.",
     "I'm used to getting up early. Five o'clock."
    ],
    [
     "A",
     "Aku arang tangi ésuk. Aku kerep telat.",
     "I rarely get up early. I'm often late."
    ],
    [
     "B",
     "Kowé kuwi mesthi telat.",
     "You are always late."
    ],
    [
     "A",
     "Iya. Nanging akir-akir iki aku njajal ngulinakaké.",
     "Yes. But lately I'm trying to get used to it."
    ],
    [
     "B",
     "Apik! Aku ya kulina tangi ésuk, saben dina Kemis aku mlayu.",
     "Good! I'm used to getting up early too, every Thursday I run."
    ],
    [
     "A",
     "Mlayu saben dina?",
     "Running every day?"
    ],
    [
     "B",
     "Ora, arang. Umume mung dina Kemis.",
     "No, rarely. Generally only on Thursdays."
    ]
   ],
   "qs": [
    {
     "q": "What time does B get up?",
     "a": [
      "five o'clock",
      "at five",
      "5"
     ]
    },
    {
     "q": "What is A trying to do these days?",
     "a": [
      "get used to getting up early",
      "to get used to it"
     ]
    },
    {
     "q": "How often does B run?",
     "a": [
      "only on Thursdays",
      "rarely, on Thursdays",
      "Thursdays"
     ]
    }
   ]
  },
  "text": {
   "title": "Owah-owahan ing kutha",
   "kind": "Article",
   "paras": [
    [
     "Akir-akir iki akeh sing owah ing kutha iki. Biyasane wong lunga menyang pasar saben dina. Saiki wong kerep tuku panganan kanthi cara onlen.",
     "Lately much has changed in this city. People usually went to the market every day. Now people often buy food online."
    ],
    [
     "Jumlah montor saya mundhak saben taun. Mula, dalan ing tengah kutha kerep padhet.",
     "The number of cars rises more and more every year. So the roads in the city centre are often congested."
    ],
    [
     "Nanging ora kabèh owah. Wong ing kene isih tansah mèsem, lan saben dina Kemis awak dhéwé isih ngombé bir bebarengan.",
     "But not everything has changed. People here still always smile, and every Thursday we still drink beer together."
    ]
   ],
   "qs": [
    {
     "q": "What rises every year?",
     "a": [
      "the number of cars",
      "cars"
     ]
    },
    {
     "q": "What do people now often do instead of going to the market?",
     "a": [
      "buy food online",
      "shop online"
     ]
    },
    {
     "q": "What has not changed?",
     "a": [
      "people still smile and drink beer together on Thursdays",
      "people still smile",
      "Thursday beer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your daily habits and one thing in your life or town that has changed recently (80 to 150 words): what you do every day, what you do often or rarely, what you are used to, and what is increasing or growing.",
   "sub": "A good answer uses frequency words before the verb (tansah, kerep, arang), saben with a time noun, kulina for habits, and wis thukul / mundhak / saya for change.",
   "use": [
    "saben",
    "kerep",
    "akir-akir iki"
   ],
   "model": [
    "Aku kulina tangi ésuk saben dina. Aku kerep mangan gedhang lan ngombé tèh sadurungé mangkat kerja. Biyèn aku tansah numpak bis, nanging akir-akir iki aku arang numpak bis, aku mendhing mlaku. Jumlah montor ing kutha saya mundhak, mula dalan kerep padhet. Toko-toko anyar uga wis thukul ing cedhak omahku. Saben dina Kemis, aku lan kanca-kancaku mangan bareng ing warung. Warungé saiki saya ramé, mula awak dhéwé kudu teka luwih gasik. Wiwitané aku ora seneng karo swarané montor, nanging saiki aku wis kulina.",
    "Frequency adverbs before the verb, saben + time noun, kulina for a routine, and wis thukul, saya mundhak and saya ramé with mula to describe recent changes and their effects."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Diduga, dipercaya, bisa uga: deduction and speculation",
  "goal": "Say how certain you are about a fact or a forecast, from no doubt (genah, cetha, mesthi) through probable (diduga, dipercaya) to merely possible (bisa uga, mungkin).",
  "can": [
   "Report an estimate or belief impersonally with diduga and dipercaya",
   "Mark certainty with genah, cetha and mesthi, and possibility with bisa uga, bisa wae and mungkin",
   "Signal evidence and surprise with nandhakake yen and jebulé, and forecasts with prédhiksi menawa and diajab"
  ],
  "words": [
   [
    "diduga",
    "is suspected, is estimated to",
    "v"
   ],
   [
    "dipercaya",
    "is believed to",
    "v"
   ],
   [
    "bisa uga",
    "might, possibly",
    "phrase"
   ],
   [
    "bisa wae",
    "could well be, probably",
    "phrase"
   ],
   [
    "mesthi",
    "certainly, for sure",
    "adv"
   ],
   [
    "genah",
    "no doubt, clearly",
    "adv"
   ],
   [
    "cetha",
    "clearly, obviously",
    "adv"
   ],
   [
    "mesthine",
    "presumably, of course",
    "adv"
   ],
   [
    "kemungkinan",
    "possibility, likelihood",
    "n"
   ],
   [
    "mungkin",
    "perhaps, possible",
    "adv"
   ],
   [
    "bakalan",
    "going to, will probably",
    "adv"
   ],
   [
    "prédhiksi",
    "to predict",
    "v"
   ],
   [
    "nandhakake",
    "to indicate, to show",
    "v"
   ],
   [
    "diajab",
    "is expected",
    "v"
   ],
   [
    "jebulé",
    "it turns out",
    "adv"
   ],
   [
    "korban",
    "victim, casualty",
    "n"
   ],
   [
    "tiwas",
    "killed, dead (of casualties)",
    "adj"
   ],
   [
    "jumlah",
    "number, total",
    "n"
   ],
   [
    "prahara",
    "storm",
    "n"
   ],
   [
    "ditangkep",
    "arrested, detained",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: diduga, dipercaya, bisa uga, mesthi, genah",
   "summary": "An estimate is reported impersonally with diduga: Topane diduga pindhah menyang China ing sewelas kph (The typhoon is estimated to be moving toward China at eleven kph).",
   "body": [
    "News and science Javanese attributes a judgement to nobody in particular with the passive forms **diduga** (is suspected, is estimated) and **dipercaya** (is believed), placed before the verb or phrase they qualify: **Topane diduga pindhah menyang China ing sewelas kph.**, **Wong sing diduga mbledhoske bom kuwi ditangkep, sabubare tatu saka kadadeyan kuwi.** (The man suspected of detonating the bomb was detained…), **Iki dipercaya dadi sing kaping lima ing sarasilah…** (This is believed to be the fifth time in history…).",
    "Certainty is carried by a sentence-initial adverb: **genah** (no doubt) and **cetha** (clearly) open the clause, **mesthi** (certainly) sits before the predicate. **Genah dhèwèké bakal lulus ujian.** (No doubt he will pass the examination), **Cetha dhèwèké isa basa Inggris.** (Of course she can speak English), **Dhèwèké mesthi bener.** (She's correct for sure). **mesthine** draws a conclusion from what was just said: **Dadi gravitasi mesthine ora narik sampeyan.** (So the gravity, of course, pulls less on you).",
    "Possibility uses **bisa uga** (might) and **bisa wae** (could well be) before the verb, and **mungkin**, **paling** or **kemungkinan** (perhaps, likely): **Hsieh ngandhut nalika pemilihan menawa Ma bisa uga mlayu saka negara nalika wektune krisis.** (Hsieh implied … that Ma might flee the country…), **Prahara … bisa uga bakal ilang sadurunge ngincim dhaerah dharatan ngendi wae, ujare pamethek cuaca.** (The storm … is likely to dissipate…), **Nganthi Rebo sore, bolongan tangki isih bocor bisa wae amarga ekspansi panas sajerone tangki.** (…were still leaking probably from thermal expansion…), **Paling Tom ning Ostrali.** (Perhaps Tom is in Australia).",
    "A deduction from evidence is introduced with **nandhakake yen** (indicating that) or **nuduhake yen**, and a surprising finding with **jebulé** (it turns out): **Bambing-bambing jero iku kabeh ditemokake ing bulan lan katon sethithik kena udan, nandhakake yen kedadean geologis sing dumadi iku nembe wae kanthi wajar.**, **Dhèwèké isa basa Perancis, lan jebulé dhèwèké isa basa Inggris barang.** (…and it goes without saying he can speak English too).",
    "Forecasts combine a speaker with **prédhiksi menawa** (predict that) or the passive **diajab** (is expected): **Para Ilmuwan ing Pusat Topan Nasional prédhiksi menawa Danielle bakal nguwatake angin topan nalika dina Rebo.**, **Ing awal dina iki, angin udakara 83 km/jam, lan iki diajab saya lemah.** (…and it was expected to keep weakening). **Korban tiwas paling ora 15, jumlah sing diduga bakal mundhak.** shows **diduga bakal** for a figure expected to change."
   ],
   "ex": [
    [
     "Topane diduga pindhah menyang China ing sewelas kph.",
     "The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "Korban tiwas paling ora 15, jumlah sing diduga bakal mundhak.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Genah dhèwèké bakal lulus ujian.",
     "No doubt he will pass the examination."
    ],
    [
     "Cetha dhèwèké isa basa Inggris.",
     "Of course she can speak English."
    ],
    [
     "Dhèwèké mesthi bener.",
     "She's correct for sure."
    ],
    [
     "Hsieh ngandhut nalika pemilihan menawa Ma bisa uga mlayu saka negara nalika wektune krisis.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: No doubt he will pass the examination.",
     [
      "Genah dhèwèké bakal lulus ujian."
     ]
    ],
    [
     "Say in Javanese: Of course she can speak English.",
     [
      "Cetha dhèwèké isa basa Inggris."
     ]
    ],
    [
     "Say in Javanese: She's correct for sure.",
     [
      "Dhèwèké mesthi bener."
     ]
    ],
    [
     "Say in Javanese: The typhoon is estimated to be moving toward China at eleven kph.",
     [
      "Topane diduga pindhah menyang China ing sewelas kph."
     ]
    ],
    [
     "Say in Javanese: Perhaps Tom is in Australia.",
     [
      "Paling Tom ning Ostrali."
     ]
    ],
    [
     "Say in Javanese: Some may not agree, but I don't care.",
     [
      "Sawetara wong bisa uga ora setuju, nanging aku ora peduli."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Prahara teka?",
   "lines": [
    [
     "A",
     "Prahara iki bakal tekan kutha, ora?",
     "Will this storm reach the city or not?"
    ],
    [
     "B",
     "Diduga ora. Prahara bisa uga bakal ilang sadurunge tekan dharatan.",
     "Probably not. The storm might dissipate before reaching land."
    ],
    [
     "A",
     "Kowé yakin?",
     "Are you sure?"
    ],
    [
     "B",
     "Ora genah. Nanging pamethek cuaca prédhiksi menawa angin diajab saya lemah.",
     "Not certain. But the forecasters predict that the wind is expected to keep weakening."
    ],
    [
     "A",
     "Mesthine wong-wong isih kudu ngati-ati.",
     "Presumably people still have to be careful."
    ],
    [
     "B",
     "Iya, mesthi. Korban tiwas paling ora 15, jumlah sing diduga bakal mundhak.",
     "Yes, certainly. The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "Cetha iki serius.",
     "Clearly this is serious."
    ]
   ],
   "qs": [
    {
     "q": "Does B think the storm will reach the city?",
     "a": [
      "probably not",
      "no, it might dissipate before reaching land"
     ]
    },
    {
     "q": "What do the forecasters expect of the wind?",
     "a": [
      "to keep weakening",
      "it will weaken"
     ]
    },
    {
     "q": "What is expected to happen to the death toll?",
     "a": [
      "to rise",
      "it will rise"
     ]
    }
   ]
  },
  "text": {
   "title": "Prahara ing pesisir",
   "kind": "Article",
   "paras": [
    [
     "Prahara gedhe diduga bakal tekan pesisir dina Rebo. Pamethek cuaca prédhiksi menawa angin bakal nguwatake nganti 240 kilometer saben jam.",
     "A big storm is expected to reach the coast on Wednesday. Forecasters predict that the wind will strengthen to 240 kilometres an hour."
    ],
    [
     "Nganti saiki, ora ana korban tiwas sing dilapurake. Nanging kemungkinan gedhe menawa jumlah omah sing rusak bakal mundhak.",
     "So far, no deaths have been reported. But it is very likely that the number of damaged houses will rise."
    ],
    [
     "Pulisi ngandhakake menawa warga ing pesisir kudu dievakuasi. Mesthine wong-wong ora kudu wedi, nanging cetha kahanan iki serius.",
     "Police say that residents on the coast must be evacuated. Presumably people need not be afraid, but clearly the situation is serious."
    ]
   ],
   "qs": [
    {
     "q": "When is the storm expected to reach the coast?",
     "a": [
      "Wednesday",
      "on Wednesday"
     ]
    },
    {
     "q": "Have any deaths been reported so far?",
     "a": [
      "no",
      "no deaths so far"
     ]
    },
    {
     "q": "What is likely to rise?",
     "a": [
      "the number of damaged houses",
      "damaged houses"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Yaiku, sing …, mung … thok: emphasis and focus",
  "goal": "Put the spotlight on one part of a sentence: identify with yaiku, build sing-clefts, restrict with mung, namung and thok, and stress ownership or exactness with dhewe, persis and pas.",
  "can": [
   "Identify or define with yaiku: Agama paling gedhe ing Moldova yaiku Kristen Ortodoks",
   "Front what matters with sing: Kuwi sing mesthi diujaraké simbokku, Sing endi sing bener?",
   "Restrict with mung, namung, thok and siji-sijine, and stress with dhewe, persis and pas"
  ],
  "words": [
   [
    "yaiku",
    "namely, that is, is (identifying)",
    "particle"
   ],
   [
    "mung",
    "only, just",
    "adv"
   ],
   [
    "namung",
    "only (formal)",
    "adv"
   ],
   [
    "thok",
    "only, just (after the phrase)",
    "particle"
   ],
   [
    "siji-sijine",
    "the only one",
    "adj"
   ],
   [
    "dhewe",
    "self, own (emphatic)",
    "pron"
   ],
   [
    "awake dhewe",
    "himself, herself, ourselves",
    "pron"
   ],
   [
    "persis",
    "exactly",
    "adv"
   ],
   [
    "pas",
    "exactly, right at",
    "adv"
   ],
   [
    "utamane",
    "especially, mainly",
    "adv"
   ],
   [
    "kususe",
    "specifically, in particular",
    "adv"
   ],
   [
    "mligine",
    "particularly, especially",
    "adv"
   ],
   [
    "sebab",
    "cause, reason",
    "n"
   ],
   [
    "cathethan",
    "record, note",
    "n"
   ],
   [
    "pemain",
    "player",
    "n"
   ],
   [
    "kunci",
    "key",
    "n"
   ],
   [
    "agama",
    "religion",
    "n"
   ],
   [
    "pilihan",
    "option, choice",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: yaiku, sing-clefts, mung, thok and dhewe",
   "summary": "yaiku links a topic to the phrase that identifies it: Agama paling gedhe ing Moldova yaiku Kristen Ortodoks (The major religion in Moldova is Orthodox Christian).",
   "body": [
    "**yaiku** (namely, that is) stands between a topic and the phrase that identifies it, so the new information lands after it: **Agama paling gedhe ing Moldova yaiku Kristen Ortodoks.**, **Pemain paling apik dina iki yaiku Alex Ovechkin saka Ibu Kutha Washington.** (Today's Player of the Day is Alex Ovechkin…), **Cathethan adhep-adhepan Nadal nglawan Kanada yaiku 7-2.** (Nadal's head-to-head record against the Canadian is 7-2). It also introduces a definition: **Kapal selam yaiku kapal sing digawe kanggo lelungan ing jero banyu…**",
    "A **sing**-clause can stand alone as the focused element of a sentence, like an English cleft: **Kuwi sing mesthi diujaraké simbokku.** (That's what my mom always said), **Persis kaya sing dakpikiraké.** (It's exactly what I thought), **Sing nemu ngepèk!** (Finders keepers, literally the one who finds takes). Questions use the same frame: **Sing endi sing bener?** (Which is correct?), **Sapa sing ngombé kopiku?** (Who drank my coffee?).",
    "Restriction is **mung** or formal **namung** before the predicate, often paired with **dudu** (not) for the excluded alternative: **Virgin mung tuku ‘good bank’ saka Northern Rock, dudu perusahaan manajemen aset.**, **kira-kira namung 34 sing wis dibuktekake asale saka Mars** (only about 34 have been verified…). **thok** closes the restricted phrase: **mung nggatekake sak panggonan thok** (simply focus on just one area). **siji-sijine** (the only one) singles out: **siji-sijine sing cedera yaiku siji irung rusak** (the only injury was a broken nose).",
    "**dhewe** after a noun or pronoun stresses own or self: **Dheweke ndokumentasekake awake dhewe ing buku taun 1998.** (He documented himself in a 1998 book), **ngembangke pasar IM kanthi carane dhewe** (develop the IM market at its own pace), **mobile dheweke dhewe sing coba dileboni paksa** (it was his own car that he was trying to break into).",
    "Exactness and narrowing use **persis** and **pas** for a precise point, and **utamane**, **kususe**, **mligine** (especially, specifically, particularly) to narrow a general statement: **Pas jam 8:46 esuk, ana ening tiba ngliwati kutha iku, nandhani wektu persis jet sing sepisan nyerang sasarane.**, **Rugbi, kususe rugbi pepadon, lan golf dipilih saka limang ulahraga liyane…** (Rugby, specifically rugby union, and golf were selected…)."
   ],
   "ex": [
    [
     "Kuwi sing mesthi diujaraké simbokku.",
     "That's what my mom always said."
    ],
    [
     "Sing endi sing bener?",
     "Which is correct?"
    ],
    [
     "Agama paling gedhe ing Moldova yaiku Kristen Ortodoks.",
     "The major religion in Moldova is Orthodox Christian."
    ],
    [
     "Pemain paling apik dina iki yaiku Alex Ovechkin saka Ibu Kutha Washington.",
     "Today's Player of the Day is Alex Ovechkin of the Washington Capitals."
    ],
    [
     "Virgin mung tuku ‘good bank’ saka Northern Rock, dudu perusahaan manajemen aset.",
     "Virgin have only purchased the ‘good bank’ of Northern Rock, not the asset management company."
    ],
    [
     "Persis kaya sing dakpikiraké.",
     "It's exactly what I thought."
    ],
    [
     "Dheweke ndokumentasekake awake dhewe ing buku taun 1998.",
     "He documented himself in a 1998 book."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: That's what my mom always said.",
     [
      "Kuwi sing mesthi diujaraké simbokku."
     ]
    ],
    [
     "Ask in Javanese: Which is correct?",
     [
      "Sing endi sing bener?"
     ]
    ],
    [
     "Say in Javanese: It's exactly what I thought.",
     [
      "Persis kaya sing dakpikiraké."
     ]
    ],
    [
     "Say in Javanese: Finders keepers!",
     [
      "Sing nemu ngepèk!"
     ]
    ],
    [
     "Say in Javanese: The major religion in Moldova is Orthodox Christian.",
     [
      "Agama paling gedhe ing Moldova yaiku Kristen Ortodoks."
     ]
    ],
    [
     "Say in Javanese: Nadal's head-to-head record against the Canadian is 7-2.",
     [
      "Cathethan adhep-adhepan Nadal nglawan Kanada yaiku 7-2."
     ]
    ]
   ],
   "mistake": [
    "Agama paling gedhe ing Moldova Kristen Ortodoks yaiku.",
    "Agama paling gedhe ing Moldova yaiku Kristen Ortodoks.",
    "yaiku stands between the topic and the identifying phrase; it never closes the sentence."
   ]
  },
  "dialogue": {
   "title": "Sing endi sing bener?",
   "lines": [
    [
     "A",
     "Sing endi sing bener?",
     "Which is correct?"
    ],
    [
     "B",
     "Sing iki. Kuwi sing mesthi diujaraké simbokku.",
     "This one. That's what my mom always said."
    ],
    [
     "A",
     "Persis kaya sing dakpikiraké.",
     "It's exactly what I thought."
    ],
    [
     "B",
     "Kunci suksese yaiku sinau saben dina.",
     "The key to success is studying every day."
    ],
    [
     "A",
     "Aku mung sinau dina Setu thok.",
     "I only study on Saturdays."
    ],
    [
     "B",
     "Mula kowé kerep salah! Sinau dhewe ora cukup, kowé kudu takon.",
     "That's why you are often wrong! Studying by yourself is not enough, you have to ask."
    ],
    [
     "A",
     "Iya, iya. Sesuk aku sinau karo kowé.",
     "Yes, yes. Tomorrow I'll study with you."
    ]
   ],
   "qs": [
    {
     "q": "According to B, what is the key to success?",
     "a": [
      "studying every day",
      "daily study"
     ]
    },
    {
     "q": "When does A study?",
     "a": [
      "only on Saturdays",
      "Saturdays only"
     ]
    },
    {
     "q": "What does B say studying alone is?",
     "a": [
      "not enough",
      "not enough; A has to ask"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Nyatakake, mbantah, njaluk supaya: reporting claims and requests",
  "goal": "Report what people state, think, deny, refuse, propose and ask for, with the right verb and a menawa / yen clause or a supaya clause.",
  "can": [
   "Report statements and announcements with nyatakake, ngumumake, negesake, ngandhakake + menawa / yen",
   "Report thoughts, beliefs and implications with mikir yen, percaya menawa and menehi kesan menawa",
   "Report denial, refusal, proposals and requests with mbantah, nolak kanggo, ngusulake and njaluk … supaya"
  ],
  "words": [
   [
    "mikir",
    "to think",
    "v"
   ],
   [
    "nyatakake",
    "to state, to declare",
    "v"
   ],
   [
    "njaluk",
    "to ask for, to request",
    "v"
   ],
   [
    "njamin",
    "to assure, to guarantee",
    "v"
   ],
   [
    "mbantah",
    "to deny, to argue against",
    "v"
   ],
   [
    "nolak",
    "to refuse, to reject",
    "v"
   ],
   [
    "ngumumake",
    "to announce",
    "v"
   ],
   [
    "menehi kesan",
    "to imply, to suggest",
    "phrase"
   ],
   [
    "ngusulake",
    "to propose, to suggest",
    "v"
   ],
   [
    "negesake",
    "to confirm, to emphasise",
    "v"
   ],
   [
    "ngaku",
    "to claim, to admit",
    "v"
   ],
   [
    "ngandhakake",
    "to say, to tell",
    "v"
   ],
   [
    "pratelan",
    "statement, claim",
    "n"
   ],
   [
    "kandhane",
    "he said, she said (after a quote)",
    "phrase"
   ],
   [
    "rencana",
    "plan",
    "n"
   ],
   [
    "panaliten",
    "study, research",
    "n"
   ],
   [
    "ditakoni",
    "to be asked",
    "v"
   ],
   [
    "njawap",
    "to answer",
    "v"
   ],
   [
    "tanggepan",
    "comment, response",
    "n"
   ],
   [
    "mutuske",
    "to decide",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting claims, thoughts and requests: nyatakake, mbantah, njaluk supaya, nolak kanggo",
   "summary": "A reporting verb takes a menawa clause: Komisioner … Muchanga ngumumake menawa Benin bakal gabung (Commissioner Muchanga announced that Benin was to join).",
   "body": [
    "Formal reports introduce a statement with a reporting verb followed by **menawa** or **yen** (that): **ngumumake** (announce), **nyatakake** (state), **negesake** (confirm, emphasise), **ngandhakake** (say). **Komisioner perdagangan lan industri Uni Afrika Albertrt Muchanga ngumumake menawa Benin bakal gabung.**, **Dheweke uga negesake yen dheweke percaya marang hak sing kesirat kanggo hak pribadhi sing dadi dhasar keputusane Roe.** (He also confirmed that he believed in the implied right to privacy…). A direct quotation can follow **nyatakake** with a comma instead: **Gubernur uga nyatakake, \"Dina iki, kita ngerti menawa …\"**",
    "Thoughts, beliefs and implications use the same clause: **mikir yen** (think that), **percaya menawa** (believe that), **menehi kesan menawa** (imply that): **Ilmuwan mikir yen kucing ocelot ngetutke lan uga nemokake kewan kanggo dipangan …**, **Sawetara wong percaya menawa ngalami ngimpi jelas kang diinduksi kanthi gaweyan asring bisa marakake kesel.**, **Pittman menehi kesan menawa kondisine ora bakal maju nganthi minggu ngarep.** (Pittman suggested that conditions wouldn't improve until next week).",
    "Denying and arguing against is **mbantah** (+ menawa or + a noun such as **pratelan**, claim): **Hsieh uga mbantah menawa Ma sing fotogenik luwih menyang gaya tinimbang isine.** (Hsieh also argued that the photogenic Ma was more style than substance). Refusing to do something is **nolak kanggo** + verb: **Roberts nolak kanggo ngomong kapan dheweke percaya uripe diwiwiti…** (Roberts flatly refused to say when he believes life begins…). Claiming is **ngaku**: **sing ngaku duwe 9,000 murid** (who claimed to have 9,000 students).",
    "Requests and proposals name the person asked and use **supaya** (so that, to) for what they should do: **Ing 11.20, polisi njaluk protestan supaya mundur menyang trotoar…** (At 11:20, the police asked the protesters to move back…), **Aku ora weruh yèn kowé arep njaluk tulung Tom nglakokaké iku.** (I didn't know that you were going to ask Tom to do that). Proposals use **ngusulake menawa**: **Sawetara panaliten ngusulake menawa penyakit iku kudu dadi kurang mematikan sadurunge iku bisa nyebabake wabah global, cathete dheweke.**",
    "The source can come after the words reported, as **ujar**, **kandhane** or **cathete dheweke** (he noted): **…ora ana kabotan marang energi nuklir kandhane Pak Castello.** Questions and answers are reported with **ditakoni** and **njawap**: **Nalika ditakoni apa sing diujarke bapake, dheweke njawap “Dheweke ora bisa ngujar apa-apa…”** (When asked what the father said, she answered…), and **Nalika dijaluki tanggepan, Miller ngomong, …** (When asked for comment, Miller said…)."
   ],
   "ex": [
    [
     "Komisioner perdagangan lan industri Uni Afrika Albertrt Muchanga ngumumake menawa Benin bakal gabung.",
     "AU trade and industry commissioner Albert Muchanga announced that Benin was to join."
    ],
    [
     "Pittman menehi kesan menawa kondisine ora bakal maju nganthi minggu ngarep.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Hsieh uga mbantah menawa Ma sing fotogenik luwih menyang gaya tinimbang isine.",
     "Hsieh also argued that the photogenic Ma was more style than substance."
    ],
    [
     "Aku ora weruh yèn kowé arep njaluk tulung Tom nglakokaké iku.",
     "I didn't know that you were going to ask Tom to do that."
    ],
    [
     "Dheweke uga negesake yen dheweke percaya marang hak sing kesirat kanggo hak pribadhi sing dadi dhasar keputusane Roe.",
     "He also confirmed that he believed in the implied right to privacy which the Roe decision depended upon."
    ],
    [
     "Sawetara panaliten ngusulake menawa penyakit iku kudu dadi kurang mematikan sadurunge iku bisa nyebabake wabah global, cathete dheweke.",
     "Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he noted."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: Pittman suggested that conditions wouldn't improve until next week.",
     [
      "Pittman menehi kesan menawa kondisine ora bakal maju nganthi minggu ngarep."
     ]
    ],
    [
     "Say in Javanese: I didn't know that you were going to ask Tom to do that.",
     [
      "Aku ora weruh yèn kowé arep njaluk tulung Tom nglakokaké iku."
     ]
    ],
    [
     "Say in Javanese: Hsieh also argued that the photogenic Ma was more style than substance.",
     [
      "Hsieh uga mbantah menawa Ma sing fotogenik luwih menyang gaya tinimbang isine."
     ]
    ],
    [
     "Say in Javanese: Nigeria previously announced it planned to join the AfCFTA in the week leading up to the summit.",
     [
      "Nigeria sadurunge ngumumake rencana kanggo gabung AfCFTA ing minggu nyedaki konferensi."
     ]
    ],
    [
     "Say in Javanese: AU trade and industry commissioner Albert Muchanga announced that Benin was to join.",
     [
      "Komisioner perdagangan lan industri Uni Afrika Albertrt Muchanga ngumumake menawa Benin bakal gabung."
     ]
    ],
    [
     "Say in Javanese: Chiao and Sharipov reported being a safe distance from the attitude adjustment thrusters.",
     [
      "Chiao lan Sharipov nglapurake jarak sing aman saka panyurung sikap sing bener."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sawise rapat",
   "lines": [
    [
     "A",
     "Apa sing dikandhakake dhirektur?",
     "What did the director say?"
    ],
    [
     "B",
     "Dheweke ngumumake menawa rencana anyar bakal diwiwiti minggu ngarep.",
     "He announced that the new plan will start next week."
    ],
    [
     "A",
     "Lan Tom? Dheweke setuju?",
     "And Tom? Does he agree?"
    ],
    [
     "B",
     "Ora. Tom mbantah menawa rencana iku bakal maju. Dheweke njaluk supaya rapat dibatalake.",
     "No. Tom argued that the plan would not progress. He asked that the meeting be cancelled."
    ],
    [
     "A",
     "Nalika ditakoni, dhirektur njawap apa?",
     "When asked, what did the director answer?"
    ],
    [
     "B",
     "Dheweke nolak kanggo ngomong. Dheweke mung negesake yen kabeh bakal apik.",
     "He refused to say. He only emphasised that everything would be fine."
    ],
    [
     "A",
     "Aku mikir yen iki ora bakal gampang.",
     "I think this won't be easy."
    ]
   ],
   "qs": [
    {
     "q": "What did the director announce?",
     "a": [
      "that the new plan starts next week",
      "a new plan starting next week"
     ]
    },
    {
     "q": "What did Tom ask for?",
     "a": [
      "that the meeting be cancelled",
      "cancelling the meeting"
     ]
    },
    {
     "q": "How did the director respond when asked?",
     "a": [
      "he refused to say, only emphasising that all would be fine",
      "he refused to say"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Priksa manawa, pertimbangke, aja lali: procedures and instructions",
  "goal": "Write and follow step-by-step instructions in the formal sampeyan register: tell someone what to check, book, bring and avoid, and say what a thing is needed or used for.",
  "can": [
   "Give procedural instructions with bare imperatives: Priksa manawa …, Pertimbangke …, Mesthekna …, Gawe lan gawa …",
   "Warn with aja and aja lali, and state necessity with perlu / prelu, butuh di-, dibutuhke kanggo and kudu di-",
   "Explain what something is for and how it is done with digunakake kanggo, kanthi cara iki and diarani"
  ],
  "words": [
   [
    "priksa",
    "check, make sure",
    "v"
   ],
   [
    "pertimbangke",
    "consider",
    "v"
   ],
   [
    "mesthekna",
    "make sure, be sure",
    "v"
   ],
   [
    "pestekno",
    "make sure (colloquial)",
    "v"
   ],
   [
    "aja lali",
    "don't forget",
    "phrase"
   ],
   [
    "prelu",
    "necessary, need to",
    "adj"
   ],
   [
    "butuh",
    "to need",
    "v"
   ],
   [
    "diganti",
    "to be replaced, to be changed",
    "v"
   ],
   [
    "dibutuhke",
    "is needed, is required",
    "v"
   ],
   [
    "digunakake",
    "is used",
    "v"
   ],
   [
    "diarani",
    "is called",
    "v"
   ],
   [
    "dipesen",
    "to be booked, to be reserved",
    "v"
   ],
   [
    "luwih dhisik",
    "in advance, first",
    "adv"
   ],
   [
    "idin",
    "permit, permission",
    "n"
   ],
   [
    "nggawa",
    "to bring, to carry",
    "v"
   ],
   [
    "pertalan",
    "copy",
    "n"
   ],
   [
    "princian",
    "details",
    "n"
   ],
   [
    "asuransi",
    "insurance",
    "n"
   ],
   [
    "paspor",
    "passport",
    "n"
   ],
   [
    "cocog",
    "suitable, matching",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Procedures and instructions: priksa manawa, pertimbangke, aja lali, prelu, digunakake kanggo",
   "summary": "Procedural Javanese opens each step with a bare verb: Priksa manawa sampeyan ngerti apa sing bisa lan ora bisa nggawa (Make sure you know what you can and cannot bring in).",
   "body": [
    "Instructions and guides address the reader as **sampeyan** and open each step with the bare verb, no subject: **Priksa manawa sampeyan ngerti apa sing bisa lan ora bisa nggawa lan nyatakake apa wae ing wewaton.**, **Pertimbangke mriksakake mripat ing omah, mligine yen ditanggung asuransi…** (Consider getting an eye exam at home, especially if insurance covers it…), **Gawe lan gawa pertalan polis lan princian kontak pakaryan asuransimu.** (Make and carry copies of your policy and your insurer's contact details). **Mesthekna** and **pestekno** both mean make sure: **Mesthekna agen sing ing ngendi sampeyan pesen iku ahline Galapagos…**",
    "Prohibitions use **aja** + verb, and **aja lali** + verb (don't forget to): **Aja lali ngirimaké layang kuwi.** (Don't forget to send that letter), **mula aja lali nggawa kertu paspormu** (so do not forget to bring your passport), **Aja turu ana matras utawa bantalan ning lemah ana daerah sing ora sampeyan mangerteni kewan-kewan lokale.** (Do not sleep on a mattress or pad on the ground in areas where you do not know the local fauna).",
    "Necessity in a procedure is stated with **perlu** or **prelu** (it is necessary), **butuh di-** (needs to be), **dibutuhke kanggo** (is needed for) and **kudu di-** (must be): **Bohlam lampu banjur butuh diganti. Perlu ngati-ati kanggo ngganti bohlam lampune.** (The light bulb then needs replacing. It is necessary to be careful…), **Idin kudu dipesen luwih dhisik. Sampeyan kudu duwe idin kanggo nginep ing Sirena.** (Permits must be reserved in advance…), **Kertu Liwat Angkor kuwi dibutuhke kanggo mlebu menyang candhi** (The Angkor Pass is needed to enter the temple).",
    "What a thing is for is **digunakake kanggo** (is used to), and the manner is **kanthi cara** (in a way, by means of): **Hangi kerep digunakake kanggo masak masakan jenis bakaran tradisional.** (The hangi is often used to cook a traditional roast style dinner), **Akeh TV digawe kanthi cara kanggo nyenengake masarakat umum.** (Most televisions are made in a way to please the general public). **Kanthi cara iki** (this way) sums up the result of following the steps: **Kanthi cara iki, sampeyan bakal ora krasa kesel banget.**",
    "Naming the step or the thing just described uses the passive **diarani** (is called): **Iki digawe kanggo mesthekake menawa gambar nutup kabeh layar. Iki diarani overscan.** (This is made to ensure that the image covers the whole screen. That is called overscan). Alternatives in a recipe are given with **katimbang** (instead of): **Anggona jus limun katimbang cokak.** (Use lemon juice instead of vinegar)."
   ],
   "ex": [
    [
     "Bohlam lampu banjur butuh diganti. Perlu ngati-ati kanggo ngganti bohlam lampune.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Gawe lan gawa pertalan polis lan princian kontak pakaryan asuransimu.",
     "Make and carry copies of your policy and your insurer's contact details with you."
    ],
    [
     "Idin kudu dipesen luwih dhisik. Sampeyan kudu duwe idin kanggo nginep ing Sirena.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ],
    [
     "Aja lali ngirimaké layang kuwi.",
     "Don't forget to send that letter."
    ],
    [
     "Priksa manawa sampeyan ngerti apa sing bisa lan ora bisa nggawa lan nyatakake apa wae ing wewaton.",
     "Make sure you know what you can and cannot bring in and declare anything over the legal limits."
    ],
    [
     "Hangi kerep digunakake kanggo masak masakan jenis bakaran tradisional.",
     "The hangi is often used to cook a traditional roast style dinner."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: Don't forget to send that letter.",
     [
      "Aja lali ngirimaké layang kuwi."
     ]
    ],
    [
     "Say in Javanese: Permits must be reserved in advance. You must have a permit to stay overnight at Sirena.",
     [
      "Idin kudu dipesen luwih dhisik. Sampeyan kudu duwe idin kanggo nginep ing Sirena."
     ]
    ],
    [
     "Say in Javanese: Make and carry copies of your policy and your insurer's contact details.",
     [
      "Gawe lan gawa pertalan polis lan princian kontak pakaryan asuransimu."
     ]
    ],
    [
     "Say in Javanese: The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb.",
     [
      "Bohlam lampu banjur butuh diganti. Perlu ngati-ati kanggo ngganti bohlam lampune."
     ]
    ],
    [
     "Say in Javanese: Use lemon juice instead of vinegar.",
     [
      "Anggona jus limun katimbang cokak.",
      "Anggona jus limun katimbang werak."
     ]
    ],
    [
     "Say in Javanese: The hangi is often used to cook a traditional roast style dinner.",
     [
      "Hangi kerep digunakake kanggo masak masakan jenis bakaran tradisional."
     ]
    ]
   ],
   "mistake": [
    "Lali aja ngirimaké layang kuwi.",
    "Aja lali ngirimaké layang kuwi.",
    "The prohibitive aja comes first, then lali and the verb: aja lali + verb (don't forget to)."
   ]
  },
  "dialogue": {
   "title": "Sadurunge plesir",
   "lines": [
    [
     "A",
     "Aku arep plesir menyang Afrika Kidul minggu ngarep. Aku kudu nggawa apa?",
     "I'm travelling to Southern Africa next week. What do I have to bring?"
    ],
    [
     "B",
     "Priksa manawa paspormu isih sah. Aja lali nggawa kertu asuransi.",
     "Check that your passport is still valid. Don't forget to bring your insurance card."
    ],
    [
     "A",
     "Idin dibutuhke ora?",
     "Is a permit needed?"
    ],
    [
     "B",
     "Iya. Idin kudu dipesen luwih dhisik, kanthi cara onlen utawa liwat agen.",
     "Yes. The permit must be booked in advance, online or through an agent."
    ],
    [
     "A",
     "Aku butuh obat apa?",
     "What medicine do I need?"
    ],
    [
     "B",
     "Gawe pertalan resepe lan princian kontak asuransimu.",
     "Make a copy of the prescription and your insurer's contact details."
    ],
    [
     "A",
     "Matur nuwun. Kanthi cara iki aku ora bakal lali.",
     "Thank you. This way I won't forget."
    ]
   ],
   "qs": [
    {
     "q": "What should A check first?",
     "a": [
      "that the passport is still valid",
      "the passport"
     ]
    },
    {
     "q": "How can the permit be booked?",
     "a": [
      "in advance, online or through an agent",
      "online or via an agent"
     ]
    },
    {
     "q": "What copies should A make?",
     "a": [
      "the prescription and the insurer's contact details",
      "prescription and insurance contacts"
     ]
    }
   ]
  },
  "text": {
   "title": "Nginep ing taman nasional",
   "kind": "Article",
   "paras": [
    [
     "Idin kudu dipesen luwih dhisik. Sampeyan kudu duwe idin kanggo nginep ing Sirena. Idin iki dibutuhke kanggo mlebu menyang taman.",
     "Permits must be reserved in advance. You must have a permit to stay overnight at Sirena. This permit is needed to enter the park."
    ],
    [
     "Priksa manawa sampeyan nggawa banyu lan panganan sing cukup. Aja turu ana matras utawa bantalan ning lemah ana daerah sing ora sampeyan mangerteni kewan-kewan lokale.",
     "Make sure you bring enough water and food. Do not sleep on a mattress or pad on the ground in areas where you do not know the local fauna."
    ],
    [
     "Pertimbangke nggawa pertalan paspor lan princian kontak asuransimu. Kanthi cara iki, sampeyan bakal ora krasa kesel banget.",
     "Consider bringing a copy of your passport and your insurer's contact details. This way, you will tire yourself out as little as possible."
    ]
   ],
   "qs": [
    {
     "q": "What is needed to stay overnight at Sirena?",
     "a": [
      "a permit, booked in advance",
      "a permit"
     ]
    },
    {
     "q": "Where should you not sleep?",
     "a": [
      "on the ground where you don't know the local animals",
      "on a mattress on the ground in unknown areas"
     ]
    },
    {
     "q": "What copies does the text suggest bringing?",
     "a": [
      "passport copy and insurer's contact details",
      "a copy of the passport and insurance contacts"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write instructions (80 to 150 words) for a friend who is visiting your town for the first time: what to book in advance, what to bring, what to check and what not to forget. Use the procedural register with sampeyan and bare imperatives.",
   "sub": "A good answer opens steps with bare verbs (priksa, pertimbangke, gawe), uses aja lali for a warning, kudu dipesen luwih dhisik for bookings, digunakake kanggo for what something is for, and closes with kanthi cara iki.",
   "use": [
    "priksa",
    "aja lali",
    "dipesen"
   ],
   "model": [
    "Hotel kudu dipesen luwih dhisik, kanthi cara onlen, amarga kamar ing tengah kutha cepet kebak. Priksa manawa paspor sampeyan isih sah. Gawe salinan paspor kasebut lan simpen ing tas liyane. Aja lali nggawa obat sing sampeyan butuhake lan jaket, amarga ing kene kerep udan. Bis saka stasiun digunakake kanggo menyang tengah kutha. Pertimbangke tuku karcis kanggo sedina, amarga regane luwih murah. Priksa uga jam bukake museum sadurunge mangkat. Yen sampeyan teka bengi, tilpun aku dhisik. Kanthi cara iki, sampeyan ora bakal krasa kesel banget.",
    "Each step opens with a bare verb or a kudu di- passive, aja lali warns, digunakake kanggo explains what the bus is for, and kanthi cara iki closes the procedure."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kasebut, kaya ngono, sabanjure: cohesion across paragraphs",
  "goal": "Hold a long text together: point back to what was already said with kasebut, iki and kaya ngono, divide a set with liyane and kajaba, and steer the reader with wiwitane, sabanjure, pungkasane and sawise ditimbang.",
  "can": [
   "Refer back to an already-mentioned noun with kasebut and to a whole idea with iki, kuwi or Sing kaya ngono",
   "Partition a set introduced earlier with liyane, kajaba, sebagean gedhe and saperangan akeh",
   "Sequence and evaluate across paragraphs with wiwitane, sabanjure, pungkasane, apa maneh, mesthi wae and sawise ditimbang"
  ],
  "words": [
   [
    "kasebut",
    "the aforementioned, the said",
    "det"
   ],
   [
    "kaya ngono",
    "like that, so",
    "phrase"
   ],
   [
    "ngono",
    "so, thus, like that",
    "adv"
   ],
   [
    "liyane",
    "the other(s), the rest",
    "adj"
   ],
   [
    "sabanjure",
    "next, subsequently",
    "adv"
   ],
   [
    "pungkasane",
    "finally, in the end",
    "adv"
   ],
   [
    "wiwitane",
    "at first, initially",
    "adv"
   ],
   [
    "mesthi wae",
    "of course, certainly",
    "phrase"
   ],
   [
    "sawise ditimbang",
    "all things considered",
    "phrase"
   ],
   [
    "kaya mangkene",
    "like this, as follows",
    "phrase"
   ],
   [
    "tegese",
    "that is, meaning",
    "phrase"
   ],
   [
    "apa maneh",
    "moreover, what is more",
    "phrase"
   ],
   [
    "sakabehe",
    "entirely, as a whole",
    "adv"
   ],
   [
    "sebagean gedhe",
    "mostly, for the most part",
    "phrase"
   ],
   [
    "saperangan akeh",
    "most, the majority of",
    "phrase"
   ],
   [
    "kajaba",
    "except, apart from",
    "prep"
   ],
   [
    "bab iki",
    "this matter, this respect",
    "phrase"
   ],
   [
    "ananging",
    "however (formal)",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Cohesion: kasebut, iki/kuwi, kaya ngono, liyane, sabanjure and pungkasane",
   "summary": "kasebut after a noun points back to the one already introduced: Kabeh padha mlayu mbalik saka panggon kedadeyan kacilakan kasebut (They all ran back from where the accident had happened).",
   "body": [
    "Once a person or thing has been introduced, formal prose refers back to it with **kasebut** (the said, the aforementioned) placed after the noun: **Kabeh padha mlayu mbalik saka panggon kedadeyan kacilakan kasebut.** (They all ran back from where the accident had happened), **Nanging, supir kasebut ngalami congkrah mbebayani ing sirah.** (However, the driver sustained serious injuries to the head), **Presiden AS, George W. Bush nampani wara-wara kasebut.** (U.S. President George W. Bush welcomed the announcement). In informal writing **kuwi** or **iku** after the noun does the same job.",
    "A whole preceding idea is picked up by a bare **iki**, **iku** or **kuwi** at the start of the next sentence: **Iki digawe kanggo mesthekake menawa gambar nutup kabeh layar. Iki diarani overscan.** (This is made to ensure the image covers the whole screen. That is called overscan), **Iki wis nggawakake kita kereta, mobil, lan akeh sarana angkutan liyane.** (It has brought us the train, the car…), **Iku akuisisi paling gedhe ing sejarahe eBay.** (It is the biggest acquisition in eBay's history).",
    "**kaya ngono** (like that) substitutes for a statement just made, and **Sing kaya ngono** turns it into the subject of a judgement: **Ya, aku ya mikir kaya ngono.** (Yeah, I think so too), **Sing kaya ngono, ora ana artine kanggo aku; mesthi wae iku ora adil.** (That didn't seem to make sense to me; it certainly wasn't fair). **bab iki** (this respect) and **tegese** (that is) also tie a sentence to the previous one: **Daerah Schengen, nanging, mlaku kayata negara ana bab iki.**, **Tegese, prinsipe ora ana kabotan marang energi nuklir** (That is, there's no in-principle objection to nuclear energy).",
    "A set named earlier is divided with **liyane** (the others), **kajaba** (except), **sebagean gedhe** (mostly) and **saperangan akeh** (most): **Kabel prau-prau kuwi ndelep, kajaba prau pesiar Inggris.** (All the ships were sunk, except for one British cruiser), **Kerja sing rampung sebagean gedhe iku teoritis, nanging programe ditulis kanggo simulasi…** (The work done was mostly theoretical, but…), **Ilmuwan liyane mbantah yen tetanduran iki nduweni racun** (Other scientists argue that these plants are very poisonous).",
    "Across paragraphs, sequencers and evaluators tell the reader where the argument stands: **wiwitane** (at first), **sabanjure** (next), **pungkasane** (finally), **apa maneh** (moreover), **ananging** (however), **mesthi wae** (of course) and **sawise ditimbang** (all things considered). **Sabanjure, sawetara lapak, kususe lapak Inggris, duwe palang pengaman…** (Next, some saddles, particularly English saddles, have safety bars…), **Apa maneh, hakim sing paling dhuwur Evangelous Kalousis diukum…** (Moreover, top judge Evangelos Kalousis is imprisoned…), **Sawise ditimbang, awake dhewe kudune ora kaget menawa leluhure awake dhewe ngatasi “masalah protein”…** (All things considered, we should not be surprised if our own ancestors solved their protein problem…)."
   ],
   "ex": [
    [
     "Kabeh padha mlayu mbalik saka panggon kedadeyan kacilakan kasebut.",
     "They all ran back from where the accident had happened."
    ],
    [
     "Nanging, supir kasebut ngalami congkrah mbebayani ing sirah.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Sing kaya ngono, ora ana artine kanggo aku; mesthi wae iku ora adil.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "Daerah Schengen, nanging, mlaku kayata negara ana bab iki.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "Kabel prau-prau kuwi ndelep, kajaba prau pesiar Inggris. Kira-kira 200 wong Amerika lan Jerman mati.",
     "All the ships were sunk, except for one British cruiser. Nearly 200 American and German lives were lost."
    ],
    [
     "Ya, aku ya mikir kaya ngono.",
     "Yeah. I think so, too."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: Yeah, I think so too.",
     [
      "Ya, aku ya mikir kaya ngono."
     ]
    ],
    [
     "Say in Javanese: They all ran back from where the accident had happened.",
     [
      "Kabeh padha mlayu mbalik saka panggon kedadeyan kacilakan kasebut."
     ]
    ],
    [
     "Say in Javanese: However, the driver sustained serious injuries to the head.",
     [
      "Nanging, supir kasebut ngalami congkrah mbebayani ing sirah."
     ]
    ],
    [
     "Say in Javanese: It has brought us the train, the car, and many other transportation devices.",
     [
      "Iki wis nggawakake kita kereta, mobil, lan akeh sarana angkutan liyane."
     ]
    ],
    [
     "Say in Javanese: The Schengen zone, however, works somewhat like one country in this respect.",
     [
      "Daerah Schengen, nanging, mlaku kayata negara ana bab iki."
     ]
    ],
    [
     "Give the one word that, placed after a noun, marks it as the one already mentioned (the said …).",
     [
      "kasebut"
     ]
    ]
   ],
   "mistake": [
    "Kasebut supir ngalami congkrah mbebayani ing sirah.",
    "Supir kasebut ngalami congkrah mbebayani ing sirah.",
    "kasebut follows the noun it points back to (supir kasebut, kacilakan kasebut); it never precedes it."
   ]
  },
  "dialogue": {
   "title": "Rapat warga",
   "lines": [
    [
     "A",
     "Kowé wis maca lapuran kasebut?",
     "Have you read that report?"
    ],
    [
     "B",
     "Wis. Wiwitane aku ora setuju, nanging pungkasane aku ngerti.",
     "I have. At first I didn't agree, but in the end I understood."
    ],
    [
     "A",
     "Sing kaya ngono, ora ana artine kanggo aku; mesthi wae iku ora adil.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ],
    [
     "B",
     "Ya, aku ya mikir kaya ngono. Ananging, bab iki ora gampang.",
     "Yeah, I think so too. However, this matter is not easy."
    ],
    [
     "A",
     "Sebagean gedhe warga setuju, kajaba tangga-tanggaku.",
     "Most residents agree, except my neighbours."
    ],
    [
     "B",
     "Apa maneh, pamarentah wis mutuske. Tegese, awake dhewe kudu nampa.",
     "Moreover, the government has decided. That is, we have to accept it."
    ],
    [
     "A",
     "Sawise ditimbang, kowé bener.",
     "All things considered, you are right."
    ]
   ],
   "qs": [
    {
     "q": "Did B agree with the report at first?",
     "a": [
      "no, only in the end",
      "no"
     ]
    },
    {
     "q": "Who among the residents does not agree?",
     "a": [
      "A's neighbours",
      "the neighbours"
     ]
    },
    {
     "q": "Why does B say they have to accept it?",
     "a": [
      "because the government has already decided",
      "the government decided"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion paragraph (80 to 150 words) about a decision recently taken in your town or workplace. Introduce the decision once, then refer back to it without repeating the noun, show how views changed over time, and end with an overall judgement.",
   "sub": "A good answer introduces the topic, points back with kasebut and iki, sequences with wiwitane / sabanjure / pungkasane, partitions the people involved with sebagean gedhe or kajaba, and closes with sawise ditimbang.",
   "use": [
    "kasebut",
    "sabanjure",
    "pungkasane"
   ],
   "model": [
    "Telung sasi kapungkur, pamarentah kutha ngumumake rencana anyar: dalan ing ngarep pasar bakal ditutup kanggo mobil. Wiwitane, akeh warga ora setuju karo bab kasebut. Para bakul wedi yen sing tuku bakal saya sethithik, dene para sopir sumelang yen dalan liyane dadi padhet. Sabanjure, pamarentah menehi pratelan sing luwih cetha lan ngajak warga rembugan. Sawise iku, sebagean gedhe warga wiwit ngerti apa tujuane. Pungkasane, usul iki ditampa, kajaba dening sawetara bakul ing pasar. Panemune wong-wong kasebut uga kudu dirungokake, amarga dheweke sing paling rugi. Nanging, saiki bocah-bocah bisa mlaku menyang sekolah kanthi aman, lan hawane luwih resik. Sawise ditimbang, aku mikir yen iki pilihan sing bener, angger pamarentah gelem mbantu para bakul mau.",
    "The plan is named once, then tracked with bab kasebut, usul iki and iki; wiwitane, sabanjure and pungkasane stage the shift in opinion; sebagean gedhe and kajaba partition the residents; sawise ditimbang frames the verdict."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kanthi, minangka, dene, satemah: complex sentences",
  "goal": "Build and read long formal sentences: add manner and role with kanthi and minangka, contrast clauses with dene, give results with satemah and saengga, list with kayata and kalebu, and stack sing clauses.",
  "can": [
   "Attach manner and means with kanthi and a role with minangka inside one sentence",
   "Contrast two clauses with dene and give a result with satemah or saengga",
   "Extend a sentence with kayata, kalebu, gumantung karo and nested sing clauses"
  ],
  "words": [
   [
    "kanthi",
    "with, by means of, in a manner",
    "prep"
   ],
   [
    "minangka",
    "as, in the capacity of",
    "prep"
   ],
   [
    "dene",
    "while, whereas",
    "conj"
   ],
   [
    "satemah",
    "so that, with the result that",
    "conj"
   ],
   [
    "kayata",
    "such as",
    "conj"
   ],
   [
    "sajrone",
    "during, within",
    "prep"
   ],
   [
    "sasuwene",
    "during, for the duration of",
    "prep"
   ],
   [
    "saengga",
    "so that, thus",
    "conj"
   ],
   [
    "awit",
    "since, because, from",
    "conj"
   ],
   [
    "gumantung",
    "to depend",
    "v"
   ],
   [
    "kalebu",
    "including",
    "prep"
   ],
   [
    "liwat",
    "via, through",
    "prep"
   ],
   [
    "ngliwati",
    "to pass through, to cross",
    "v"
   ],
   [
    "tumrap",
    "towards, regarding",
    "prep"
   ],
   [
    "babagan",
    "about, concerning",
    "prep"
   ],
   [
    "ing ngendi",
    "where, in which",
    "phrase"
   ],
   [
    "bilih",
    "that (formal)",
    "conj"
   ],
   [
    "tanpa",
    "without",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Complex sentences: kanthi, minangka, dene, satemah, kayata and nested sing",
   "summary": "dene sets two full clauses against each other: … ngomong manawa iku bakal ngrusak ekonomi …, dene negara-negara kaya India lan China ora dijiret dening target emisi (… saying it would damage the economy, while countries like India and China were not bound by emissions targets).",
   "body": [
    "Manner and means are attached to a clause with **kanthi** (with, by): **kanthi nggunakake ROV** (using an ROV), **kanthi cepet** (quickly), **kanthi ati-ati** (carefully). **Sawise dipetha ing dhasar laut, bangke kapal kasebut ditemokake kanthi nggunakake ROV.** (Following seabed mapping the wreck was found using an ROV). A role or capacity is **minangka** (as): **Ing 1995 dheweke kapilih minangka pemain paling apik ing sejarah Partizan.** (In 1995 he was voted the best player in Partizan's history), **Kavaleri minangka bala sing tarung numpak jaran.** (A cavalry is an army that fights on horseback).",
    "**dene** (whereas, while) joins two complete clauses that stand in contrast: **Mantan pamrentah konservatif Australia nolak kanggo ngesahne Kyoto, ngomong manawa iku bakal ngrusak ekonomi kanthi ngandhalake banget marang ekspor batu bara, dene negara-negara kaya India lan China ora dijiret dening target emisi.**, **…29 persen sing dipriksa percaya Australia kudu dadi republik sanalika bisa, dene 31 persen percaya Australia ora kudu dadi republik.** (…29 per cent believe Australia should become a republic as soon as possible, while 31 per cent believe it should never…).",
    "A result clause follows **satemah** or **saengga** (so that, with the result that): **Ing sawijining adopsi, wong tua kandhung mungkasi hak-hak wong tua dheweke padha satemah pasangan liyane mungkin dadi wong tuane anak iku.** (…the birth parents terminate their parental rights so that another couple may parent the child), **Pelana isih durung ditemokake, saengga para kavaleri Asyur tarung ing jaran sing wuda.** (The saddle had not yet been invented, so the Assyrian cavalry fought on the bare backs of their horses).",
    "Lists and conditions extend the sentence without a new clause: **kayata** (such as), **kalebu** (including), **gumantung karo** (depending on), **tanpa** (without): **Lelaran sing nular yaiku lelaran sing disebabake dening patogen, kayata virus, bakteri, jamur utawa parasit liyane.**, **Kari bisa dadi \"garing\" utawa \"teles\" gumantung karo gunggunge banyu.** (A curry can be either dry or wet depending on the amount of liquid), **Dipercaya dening sawetara wong, kalebu John Grant, yen …** (It is believed by some, including John Grant, that…).",
    "Formal sentences nest **sing** clauses inside one another and use **bilih** (that) after verbs of saying or remembering: **Golf iku dolanan sing pemaine nggunakake penthung kanggo nuthuk bal menyang bolongan.** (Golf is a game in which players use clubs to hit balls into holes), **Prelu dieling nalika nganggit bilih sanajan Afrika Kidul ajeg, ora kabeh negara minangka tanggan.** (Keep in mind while planning that although Southern Africa is stable not all neighbouring countries are). Time spans inside such sentences use **sajrone** and **sasuwene** (during): **Kunjara Abu Ghraib Irak dibakar sajrone rerusuhan.** (Iraq's Abu Ghraib prison has been set alight during a riot)."
   ],
   "ex": [
    [
     "Ing 1995 dheweke kapilih minangka pemain paling apik ing sejarah Partizan.",
     "In 1995 he was voted the best player in Partizan's history."
    ],
    [
     "Kari bisa dadi \"garing\" utawa \"teles\" gumantung karo gunggunge banyu.",
     "A curry can be either \"dry\" or \"wet\" depending on the amount of liquid."
    ],
    [
     "Lelaran sing nular yaiku lelaran sing disebabake dening patogen, kayata virus, bakteri, jamur utawa parasit liyane.",
     "An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasites."
    ],
    [
     "Kavaleri minangka bala sing tarung numpak jaran. Pelana isih durung ditemokake, saengga para kavaleri Asyur tarung ing jaran sing wuda.",
     "A cavalry is an army that fights on horseback. The saddle had not yet been invented, so the Assyrian cavalry fought on the bare backs of their horses."
    ],
    [
     "Ing sawijining adopsi, wong tua kandhung mungkasi hak-hak wong tua dheweke padha satemah pasangan liyane mungkin dadi wong tuane anak iku.",
     "In an adoption, the birth parents terminate their parental rights so that another couple may parent the child."
    ],
    [
     "Mantan pamrentah konservatif Australia nolak kanggo ngesahne Kyoto, ngomong manawa iku bakal ngrusak ekonomi kanthi ngandhalake banget marang ekspor batu bara, dene negara-negara kaya India lan China ora dijiret dening target emisi.",
     "Australia's former conservative government refused to ratify Kyoto, saying it would damage the economy with its heavy reliance on coal exports, while countries like India and China were not bound by emissions targets."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: A curry can be either \"dry\" or \"wet\" depending on the amount of liquid.",
     [
      "Kari bisa dadi \"garing\" utawa \"teles\" gumantung karo gunggunge banyu."
     ]
    ],
    [
     "Say in Javanese: In 1995 he was voted the best player in Partizan's history.",
     [
      "Ing 1995 dheweke kapilih minangka pemain paling apik ing sejarah Partizan."
     ]
    ],
    [
     "Say in Javanese: Following seabed mapping the wreck was found using an ROV.",
     [
      "Sawise dipetha ing dhasar laut, bangke kapal kasebut ditemokake kanthi nggunakake ROV."
     ]
    ],
    [
     "Say in Javanese: Golf is a game in which players use clubs to hit balls into holes.",
     [
      "Golf iku dolanan sing pemaine nggunakake penthung kanggo nuthuk bal menyang bolongan."
     ]
    ],
    [
     "Say in Javanese: An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasites.",
     [
      "Lelaran sing nular yaiku lelaran sing disebabake dening patogen, kayata virus, bakteri, jamur utawa parasit liyane."
     ]
    ],
    [
     "Give the one conjunction that joins two full clauses as \"whereas\" (one group believes X, whereas another believes Y).",
     [
      "dene"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nulis ukara dawa",
   "lines": [
    [
     "A",
     "Ukara iki dawa banget. Kowé nggunakake dene lan satemah ing siji ukara.",
     "This sentence is very long. You use dene and satemah in one sentence."
    ],
    [
     "B",
     "Iya, kanthi cara iki aku bisa nulis loro bab ing siji ukara.",
     "Yes, this way I can write two matters in one sentence."
    ],
    [
     "A",
     "Nanging bagean pisanan yaiku bab sejarah, dene bagean liyane babagan ekonomi.",
     "But the first part is about history, whereas the other part is about the economy."
    ],
    [
     "B",
     "Mula aku nggunakake dene: siji bab ditimbang karo liyane.",
     "That's why I use dene: one matter is weighed against the other."
    ],
    [
     "A",
     "Lan satemah? Apa tegese?",
     "And satemah? What does it mean?"
    ],
    [
     "B",
     "Satemah nuduhake asil: wong tua kandhung mungkasi hak-hak wong tua, satemah pasangan liyane dadi wong tuane anak iku.",
     "Satemah shows the result: the birth parents end their parental rights, so that another couple becomes the child's parents."
    ],
    [
     "A",
     "Ngerti. Minangka guru, aku seneng ukara kaya ngono, nanging aja dawa banget.",
     "I see. As a teacher, I like sentences like that, but don't make them too long."
    ]
   ],
   "qs": [
    {
     "q": "What does B use dene for?",
     "a": [
      "to contrast two matters in one sentence",
      "to weigh one matter against the other"
     ]
    },
    {
     "q": "What does satemah introduce?",
     "a": [
      "a result",
      "the result of the first clause"
     ]
    },
    {
     "q": "What does A, as a teacher, warn against?",
     "a": [
      "sentences that are too long",
      "making sentences too long"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Kala iku, nganti saiki: narrating with shifting time",
  "goal": "Narrate events in a tenseless language by anchoring each stretch of text in time (minggu wingi, kala iku, sesuke, nganti saiki) and by shifting between the narrator's voice and a quoted source.",
  "can": [
   "Set and shift the time frame with anchors: Minggu wingi, Kala iku, Esuk iki, Dina iki, sesuke",
   "Return from the narrated past to the moment of writing with nganti saiki and tekan saiki",
   "Mark suddenness and recency with ujug-ujug, lagi wae and nembe wae, and shift perspective with ujare, miturut and dilapurake"
  ],
  "words": [
   [
    "kala iku",
    "at that time, back then",
    "phrase"
   ],
   [
    "dina iki",
    "today",
    "phrase"
   ],
   [
    "esuk iki",
    "this morning",
    "phrase"
   ],
   [
    "minggu wingi",
    "last week",
    "phrase"
   ],
   [
    "sasi kepungkur",
    "last month",
    "phrase"
   ],
   [
    "kepungkur",
    "ago, past",
    "adv"
   ],
   [
    "nganti saiki",
    "until now, so far",
    "phrase"
   ],
   [
    "tekan saiki",
    "so far, to date",
    "phrase"
   ],
   [
    "lagi wae",
    "just now, only just",
    "phrase"
   ],
   [
    "nembe wae",
    "just recently",
    "phrase"
   ],
   [
    "ujug-ujug",
    "suddenly",
    "adv"
   ],
   [
    "sepisan",
    "once, the first time",
    "adv"
   ],
   [
    "kaping pindho",
    "the second (time)",
    "phrase"
   ],
   [
    "sesuke",
    "the next day",
    "adv"
   ],
   [
    "biyen",
    "formerly, in the old days",
    "adv"
   ],
   [
    "nalika semono",
    "back then, at that time",
    "phrase"
   ],
   [
    "jaman saiki",
    "nowadays",
    "phrase"
   ],
   [
    "mangsa ngarep",
    "the future",
    "phrase"
   ],
   [
    "ora suwe",
    "not long (after)",
    "phrase"
   ],
   [
    "kliwat",
    "to pass (of time)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrative time frames: kala iku, dina iki, sasi kepungkur, nganti saiki, ujare",
   "summary": "A time anchor at the start of a sentence sets the frame for everything after it: Kala iku, ameh 100 warga dievakuasi saka areane (At the time, nearly 100 residents were evacuated from the area).",
   "body": [
    "Javanese verbs carry no past or future (WALS: no past tense, no inflectional future), so a narrative sets its time frame with an anchor, usually first in the sentence, and the verbs stay bare: **Minggu wingi, METI ngumumne menawa Apple nuduhake 34 kacilakan tambahan…** (Last week, METI announced that…), **Kala iku, ameh 100 warga dievakuasi saka areane.** (At the time, nearly 100 residents were evacuated), **Pemain paling apik dina iki yaiku Alex Ovechkin…** (Today's Player of the Day is…). The anchor holds until a new one replaces it.",
    "To step back from the narrated past to the moment of writing, use **nganti saiki** or **tekan saiki** (so far, until now): **Sawetara sandera dibebasake lan paling sethithik enem ditetepake mati tekan saiki.** (Several hostages have been rescued and at least six have been confirmed dead so far), **Urung dimangerteni nganti saiki tuduhan apa sing bakal diajokke…** (It is not known at this time what charges will be laid…). **kapungkur** or **kepungkur** measures distance back from now: **Wis setaun kapungkur kawit dhèwèké teka mréné.** (A year has passed since she came here), **Aku lair nem èwu taun kapungkur.** (I was born six thousand years ago).",
    "Inside the story, anchors are relative to the events, not to the writer: **sesuke** (the next day), **ora suwe sabubare kuwi** (shortly afterwards), **nalika semono** and **biyen** (back then, formerly): **Perusahaan sing ngatur klompok iki … ora menehi alesan nalika dibatalke tanggal 20 September, nanging nyalahke logistik sesuke.** (…gave no initial reason when they canceled on September 20, but blamed logistical reasons by the next day), **Sabubare tabrakan iku kadadeyan, Gibson diangkut menyang rumah sakit nanging mati ora suwe sabubare kuwi.**, **Kapal silem digunakake ing Perang Donya I lan Perang Dunia II. Nalika semono alon-alon banget…** (Back then they were very slow…).",
    "Pace and surprise are marked with **ujug-ujug** (suddenly), **lagi wae** and **nembe wae** (only just, just recently), and the slow passing of time with **seiring wektu kliwat**: **…umume kulawargane sing kesangkut ujug-ujug ngerti yen Carolyn Wilson saka OHA nyolong dhuwit jaminan…** (…most of the families involved suddenly realized that…), **Seiring wektu kliwat, akeh tembung-tembung sing disilih saka Jerman gabung.** (As time passed, many words borrowed from German coalesced), **sanadyan dheweke lagi wae mbangun kapal anyar papat pas sadurunge wiwitane perang** (although they had just built four new ships right before the beginning of the war).",
    "A narrator shifts to another perspective by attributing the claim: **ujare** + source after the clause, **miturut** + source before it, or the passive **dilapurake** (it was reported): **Prahara … bisa uga bakal ilang sadurunge ngincim dhaerah dharatan ngendi wae, ujare pamethek cuaca.** (…forecasters say), **Jam 1:15 Setu, miturut seksi, bis lagi ngliwati lampu ijo nalika mobil menggok ing ngarepe.** (At 1:15 a.m. Saturday, according to witnesses, the bus was going through a green light…), **Ora ana cidra gedhe sing dilapurne, nanging paling ora wong lima … dirawat kanthi gejala kaget.** (No major injuries were reported, but at least five people … were treated for shock)."
   ],
   "ex": [
    [
     "Kala iku, ameh 100 warga dievakuasi saka areane.",
     "At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "Sawetara sandera dibebasake lan paling sethithik enem ditetepake mati tekan saiki.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Wis setaun kapungkur kawit dhèwèké teka mréné.",
     "A year has passed since she came here."
    ],
    [
     "Sabubare tabrakan iku kadadeyan, Gibson diangkut menyang rumah sakit nanging mati ora suwe sabubare kuwi.",
     "After the accident occurred, Gibson was transported to a hospital but died shortly afterwards."
    ],
    [
     "Kapal silem digunakake ing Perang Donya I lan Perang Dunia II. Nalika semono alon-alon banget lan adohe let nembak sing winates.",
     "Submarines were used in World War I and World War II. Back then they were very slow and had a very limited shooting range."
    ],
    [
     "Seiring wektu kliwat, akeh tembung-tembung sing disilih saka Jerman gabung. Iki wiwitane saka pencerahan.",
     "As time passed, many words that were borrowed from German coalesced. This was the beginning of enlightenment."
    ]
   ],
   "drills": [
    [
     "Say in Javanese: At the time, nearly 100 residents were evacuated from the area.",
     [
      "Kala iku, ameh 100 warga dievakuasi saka areane."
     ]
    ],
    [
     "Say in Javanese: A year has passed since she came here.",
     [
      "Wis setaun kapungkur kawit dhèwèké teka mréné."
     ]
    ],
    [
     "Say in Javanese: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "Sawetara sandera dibebasake lan paling sethithik enem ditetepake mati tekan saiki."
     ]
    ],
    [
     "Say in Javanese: I was born six thousand years ago.",
     [
      "Aku lair nem èwu taun kapungkur."
     ]
    ],
    [
     "Say in Javanese: After the accident occurred, Gibson was transported to a hospital but died shortly afterwards.",
     [
      "Sabubare tabrakan iku kadadeyan, Gibson diangkut menyang rumah sakit nanging mati ora suwe sabubare kuwi."
     ]
    ],
    [
     "Give the two-word anchor meaning \"at that time\" that opens a sentence set in the narrated past.",
     [
      "kala iku",
      "nalika semono"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Warta esuk iki",
   "lines": [
    [
     "A",
     "Kowé wis krungu warta esuk iki?",
     "Have you heard the news this morning?"
    ],
    [
     "B",
     "Wis. Minggu wingi ana kacilakan ing dalan sabuk, lan nganti saiki pulisi durung ngerti sebab kacilakan kasebut.",
     "I have. Last week there was an accident on the beltway, and so far the police don't know the cause of the accident."
    ],
    [
     "A",
     "Kala iku aku lagi wae mulih saka kantor. Aku krungu swara gedhe.",
     "At the time I had only just come home from the office. I heard a loud noise."
    ],
    [
     "B",
     "Sesuke, koran nulis menawa paling sethithik enem wong tatu.",
     "The next day, the newspaper wrote that at least six people were injured."
    ],
    [
     "A",
     "Biyen dalan iki aman. Jaman saiki montor saya akeh.",
     "Formerly this road was safe. Nowadays there are more and more cars."
    ],
    [
     "B",
     "Iya. Nalika semono arang ana kacilakan. Ora suwe maneh, pamarentah bakal ngganti dalan iki.",
     "Yes. Back then there were rarely accidents. Before long, the government will change this road."
    ],
    [
     "A",
     "Mesthi wae. Kita ngenteni mangsa ngarep.",
     "Of course. We wait for the future."
    ]
   ],
   "qs": [
    {
     "q": "When did the accident happen?",
     "a": [
      "last week",
      "a week ago"
     ]
    },
    {
     "q": "What was A doing at the time?",
     "a": [
      "had just come home from the office",
      "coming home from the office"
     ]
    },
    {
     "q": "What does B say about the road in the past?",
     "a": [
      "there were rarely accidents",
      "it was safe, accidents were rare"
     ]
    }
   ]
  },
  "text": {
   "title": "Kacilakan ing Dalan Macbeth",
   "kind": "Article",
   "paras": [
    [
     "Minggu wingi, ana rusun ning Dalan Macbeth sing njebluk amarga gas bocor. Kala iku, ameh 100 warga dievakuasi saka areane. Nalika pulisi tekan, rusun kuwi njebluk.",
     "Last week, an apartment on Macbeth Street exploded due to a gas leak. At the time, nearly 100 residents were evacuated from the area. When the police arrived, the apartment exploded."
    ],
    [
     "Sesuke, koran nulis menawa paling sethithik enem wong tatu. Siji wong diangkut menyang rumah sakit nanging mati ora suwe sabubare kuwi. Nganti saiki, pulisi durung ngerti sebab kacilakan kasebut.",
     "The next day, the newspaper wrote that at least six people were injured. One person was transported to a hospital but died shortly afterwards. So far, the police do not know the cause of the accident."
    ],
    [
     "Biyen, warga ing dalan iki ora tau wedi. Jaman saiki, dheweke padha ujug-ujug kudu mikir babagan keamanan. Miturut pulisi, penyelidikan bakal diwiwiti minggu ngarep.",
     "Formerly, residents on this street were never afraid. Nowadays, they suddenly have to think about safety. According to the police, an inquiry will begin next week."
    ]
   ],
   "qs": [
    {
     "q": "Why did the apartment explode?",
     "a": [
      "a gas leak",
      "because of a gas leak"
     ]
    },
    {
     "q": "How many people were injured according to the newspaper?",
     "a": [
      "at least six",
      "six or more"
     ]
    },
    {
     "q": "When will the inquiry begin?",
     "a": [
      "next week"
     ]
    }
   ]
  }
 }
]);
