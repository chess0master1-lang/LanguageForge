import { advBlock } from './_adv.js';

// siSwati B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SS_2 = advBlock('ss', 36, [
 {
  "level": "A1",
  "title": "Njenga-: saying like and looks like",
  "goal": "Compare things with njenga- and say what something looks like with bukeka.",
  "can": [
   "Say what something looks like with bukeka njenga-: itobukeka njengenkhanyeti",
   "Say that something behaves like another with enta and sebenta: Kutawenta njengemanti",
   "Attach njenga- to a noun to say like it"
  ],
  "words": [
   [
    "itobukeka",
    "will look like",
    "v"
   ],
   [
    "inkhanyeti",
    "shooting star, star",
    "n"
   ],
   [
    "esibhakabhakeni",
    "in the sky",
    "n"
   ],
   [
    "tinyoni",
    "birds",
    "n"
   ],
   [
    "emacembe",
    "leaves",
    "n"
   ],
   [
    "isebenta",
    "works",
    "v"
   ],
   [
    "letibukeka",
    "that look like",
    "v"
   ],
   [
    "kutawubonakala",
    "it will be seen, it will appear",
    "v"
   ],
   [
    "kunjalo",
    "like that",
    "adv"
   ],
   [
    "emakamelo",
    "rooms",
    "n"
   ]
  ],
  "grammar": {
   "title": "Like and looks like: njenga- with bukeka and enta",
   "summary": "Put njenga- in front of a noun to say like it, as in Kutawenta njengemanti (It is going to behave like water).",
   "body": [
    "To say that one thing is like another, attach **njenga-** to the front of the noun. **Kutawenta njengemanti.** means It is going to behave like water. The prefix merges with the noun, as the other examples show: **njengenkhanyeti** (like a shooting star), **njengesihlahla** (like a tree) and **njengamadayinasosi** (like dinosaurs).",
    "To say what something looks like, use the verb **bukeka** with njenga-: **Leliphilisi itobukeka njengenkhanyeti lewako isuka esibhakabhakeni.** (The capsule will look much like a shooting star going across the sky.) and **Kepha kunetintfo letinyenti ngetinyoni letibukeka njengamadayinasosi.** (But there are a lot of things about birds that still look like a dinosaur.)",
    "The same njenga- works with other verbs, for example sebenta (work): **Noma kunjalo, iSchengen, isebenta njengalelinye live kulesimo.** (The Schengen zone, however, works somewhat like one country in this respect.)",
    "Notice that the object of comparison is named after njenga-, and the verb before it says whether it looks (bukeka), behaves (enta) or works (sebenta) like it."
   ],
   "ex": [
    [
     "Leliphilisi itobukeka njengenkhanyeti lewako isuka esibhakabhakeni.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "Kepha kunetintfo letinyenti ngetinyoni letibukeka njengamadayinasosi.",
     "But there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "Noma kunjalo, iSchengen, isebenta njengalelinye live kulesimo.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "Letitjalo betibukeka njengesihlahla lesincane selusundvu tinemchele locijile, nemacembe lahlabako.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "Kutawenta njengemanti. Kutawubonakala ngale njengemanti.",
     "\"It's going to behave like water. It's transparent just the way water is."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: The capsule will look much like a shooting star going across the sky.",
     [
      "Leliphilisi itobukeka njengenkhanyeti lewako isuka esibhakabhakeni."
     ]
    ],
    [
     "Say in siSwati: But there are a lot of things about birds that still look like a dinosaur.",
     [
      "Kepha kunetintfo letinyenti ngetinyoni letibukeka njengamadayinasosi."
     ]
    ],
    [
     "Say in siSwati: The Schengen zone, however, works somewhat like one country in this respect.",
     [
      "Noma kunjalo, iSchengen, isebenta njengalelinye live kulesimo."
     ]
    ],
    [
     "Say in siSwati: These plants look like a small palm tree with a crown of sharp, spiky leaves.",
     [
      "Letitjalo betibukeka njengesihlahla lesincane selusundvu tinemchele locijile, nemacembe lahlabako."
     ]
    ],
    [
     "Say in siSwati: It's going to behave like water. It's transparent just the way water is.",
     [
      "Kutawenta njengemanti. Kutawubonakala ngale njengemanti."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Njengani?",
   "lines": [
    [
     "A",
     "Leliphilisi itobukeka njengenkhanyeti lewako isuka esibhakabhakeni.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "B",
     "Kutawenta njengemanti. Kutawubonakala ngale njengemanti.",
     "\"It's going to behave like water. It's transparent just the way water is."
    ],
    [
     "A",
     "Kepha kunetintfo letinyenti ngetinyoni letibukeka njengamadayinasosi.",
     "But there are a lot of things about birds that still look like a dinosaur."
    ],
    [
     "B",
     "Noma kunjalo, iSchengen, isebenta njengalelinye live kulesimo.",
     "The Schengen zone, however, works somewhat like one country in this respect."
    ],
    [
     "A",
     "Letitjalo betibukeka njengesihlahla lesincane selusundvu tinemchele locijile, nemacembe lahlabako.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves."
    ],
    [
     "B",
     "Bekabukeka njengemakamelo.",
     "They looked like rooms."
    ]
   ],
   "qs": [
    {
     "q": "What will the capsule look like?",
     "a": [
      "a shooting star"
     ]
    },
    {
     "q": "What do the plants look like?",
     "a": [
      "a small palm tree",
      "a small tree"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in siSwati in which you say what things look like or behave like. Use njenga- with a noun and the verb bukeka at least once. Use only forms you have met in this unit.",
   "sub": "A good answer uses njenga- with a noun, bukeka at least once and another verb such as enta or sebenta.",
   "use": [
    "itobukeka",
    "letibukeka"
   ],
   "model": [
    "Leliphilisi itobukeka njengenkhanyeti lewako isuka esibhakabhakeni. Kepha kunetintfo letinyenti ngetinyoni letibukeka njengamadayinasosi. Noma kunjalo, iSchengen, isebenta njengalelinye live kulesimo. Kutawenta njengemanti.",
    "The model uses bukeka with njenga-, then enta and sebenta to say behaves like and works like."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal: Caphela! and tikhutsatwa",
  "goal": "Tell a direct warning to one person from a formal notice addressed to travellers.",
  "can": [
   "Warn one person directly with Caphela and Ciniseka kutsi",
   "Give a series of instructions with commands and bese",
   "Recognise a formal notice with tikhutsatwa kakhulu kutsi"
  ],
  "words": [
   [
    "caphela",
    "beware",
    "v"
   ],
   [
    "ciniseka",
    "make sure, rest assured",
    "v"
   ],
   [
    "nanyalo",
    "still, even so",
    "adv"
   ],
   [
    "seluleko",
    "advice",
    "n"
   ],
   [
    "timphawu",
    "signs",
    "n"
   ],
   [
    "tecwayiso",
    "warnings",
    "n"
   ],
   [
    "kuphepha",
    "safety",
    "n"
   ],
   [
    "unakisisa",
    "pay close attention to",
    "v"
   ],
   [
    "tikhutsatwa",
    "are urged",
    "v"
   ],
   [
    "bungoti",
    "danger",
    "n"
   ],
   [
    "tivakashi",
    "travellers",
    "n"
   ],
   [
    "utfobele",
    "you obey",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: direct commands and formal notices",
   "summary": "A direct warning starts with a command, as in Caphela: (Beware:), while a formal notice talks about travellers, as in Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti (Travellers are strongly advised to be aware of any risk).",
   "body": [
    "A direct warning to one person begins with a bare command: **Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona.** (Beware: small-town bars here are not always good places for the visitor to hang out.). The speaker addresses the reader directly.",
    "**Ciniseka kutsi** (make sure that, rest assured that) is followed by what the person should be sure of: **Ciniseka kutsi waze wafika endzaweni yetikebhe konkhe kutawucaca.** (Be assured that once you hit the marinas everything will be pretty obvious.). The same words appear in an official statement: **Wachubeka watsi, \"Lendzaba lena yinkhulu. Ciniseka kutsi luhlelo lwetfu lusebenta ngendlela lefanele.\"**",
    "Several instructions can follow one another, each with its own verb: **Nanyalo, tsatsa seluleko salabasemagunyeni, utfobele tonkhe timphawu, bese futsi unakisisa tecwayiso tekuphepha.** (Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.).",
    "A formal notice talks about the people addressed rather than to a single you: **Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho.** Here tivakashi (travellers) is the subject and tikhutsatwa means are urged."
   ],
   "ex": [
    [
     "Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "Ciniseka kutsi waze wafika endzaweni yetikebhe konkhe kutawucaca. Utawuhlangana nalabanye bagibeli betikebhe futsi batokunika imininingwane.",
     "Be assured that once you hit the marinas everything will be pretty obvious. You will meet other boat hitchhikers and they will share their information with you."
    ],
    [
     "Nanyalo, tsatsa seluleko salabasemagunyeni, utfobele tonkhe timphawu, bese futsi unakisisa tecwayiso tekuphepha.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ],
    [
     "Wachubeka watsi, \"Lendzaba lena yinkhulu. Ciniseka kutsi luhlelo lwetfu lusebenta ngendlela lefanele.\"",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ]
   ],
   "drills": [
    [
     "Say in siSwati: Beware: small-town bars here are not always good places for the out-of-state visitor to hang out.",
     [
      "Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona."
     ]
    ],
    [
     "Say in siSwati: Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "Nanyalo, tsatsa seluleko salabasemagunyeni, utfobele tonkhe timphawu, bese futsi unakisisa tecwayiso tekuphepha."
     ]
    ],
    [
     "Say in siSwati: Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans.",
     [
      "Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho."
     ]
    ],
    [
     "Say in siSwati: He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\"",
     [
      "Wachubeka watsi, \"Lendzaba lena yinkhulu. Ciniseka kutsi luhlelo lwetfu lusebenta ngendlela lefanele.\""
     ]
    ],
    [
     "Say in siSwati: Be assured that once you hit the marinas everything will be pretty obvious. You will meet other boat hitchhikers and they will share their information with you.",
     [
      "Ciniseka kutsi waze wafika endzaweni yetikebhe konkhe kutawucaca. Utawuhlangana nalabanye bagibeli betikebhe futsi batokunika imininingwane."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A warning and a notice",
   "lines": [
    [
     "A",
     "Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    [
     "B",
     "Ciniseka kutsi waze wafika endzaweni yetikebhe konkhe kutawucaca. Utawuhlangana nalabanye bagibeli betikebhe futsi batokunika imininingwane.",
     "Be assured that once you hit the marinas everything will be pretty obvious. You will meet other boat hitchhikers and they will share their information with you."
    ],
    [
     "A",
     "Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ],
    [
     "B",
     "Nanyalo, tsatsa seluleko salabasemagunyeni, utfobele tonkhe timphawu, bese futsi unakisisa tecwayiso tekuphepha.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "A",
     "Wachubeka watsi, \"Lendzaba lena yinkhulu. Ciniseka kutsi luhlelo lwetfu lusebenta ngendlela lefanele.\"",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is the first warning about?",
     "a": [
      "small-town bars",
      "bars"
     ]
    },
    {
     "q": "Who is strongly advised to be aware of severe weather?",
     "a": [
      "travellers"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are warning a single visitor directly that small-town bars here are not always good places to hang out.",
    "criteria": [
     "Opens with a bare warning command",
     "Speaks directly to the reader about the bars"
    ],
    "model": [
     "Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ],
    "evidence": [
     "Caphela: tindzawo tetjwala letincane lapha atisikahle kumuntfu losivakashi kutsi acitse sikhatsi khona.",
     "Beware: small-town bars here are not always good places for the out-of-state visitor to hang out."
    ]
   },
   {
    "prompt": "You are writing a formal notice that urges travellers to be aware of the risk of severe weather affecting their area.",
    "criteria": [
     "Makes the travellers the subject rather than addressing a single you",
     "Uses the formal word for are urged"
    ],
    "model": [
     "Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ],
    "evidence": [
     "Tivakashi tikhutsatwa kakhulu kutsi tinake bungoti besimo selitulu lesishubile lesitsintsa lendzawo yekuvakasha ngoba singaphatamisa emalungiselelo eluvakasho.",
     "Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Formal register: ngekusho kwe- and official sources",
  "goal": "Recognise the formal register of official statements with ngekusho kwe-, ngekuya kwa- and ngalokujwayelekile.",
  "can": [
   "Give an official source with ngekusho kwe- or ngekuya kwa-",
   "Open a formal sentence with ngalokujwayelekile or ngalokwengetiwe",
   "Tell a formal report from a plain one with atsi"
  ],
  "words": [
   [
    "tiphatsimandla",
    "officials",
    "n"
   ],
   [
    "labasemagunyeni",
    "authorities",
    "n"
   ],
   [
    "ngekusho",
    "according to (what someone says)",
    "phrase"
   ],
   [
    "ngekuya",
    "according to",
    "phrase"
   ],
   [
    "ngalokujwayelekile",
    "typically",
    "adv"
   ],
   [
    "ngalokwengetiwe",
    "in addition",
    "adv"
   ],
   [
    "umbutsano",
    "meeting",
    "n"
   ],
   [
    "sikhumbuto",
    "anniversary, memorial",
    "n"
   ],
   [
    "kucinisekisa",
    "to confirm",
    "v"
   ],
   [
    "kuboshwa",
    "arrest",
    "n"
   ],
   [
    "kufundziswa",
    "tuition, teaching",
    "n"
   ],
   [
    "kubhadalela",
    "to pay for",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: official sources and formal openers",
   "summary": "A formal report names its source with ngekusho kwe-, as in ... ngekusho kwetiphatsimandla (officials said).",
   "body": [
    "Formal reports end a statement with the source: **Umbutsano lohleliwe wesikhumbuto bowuhlelelwe lilanga leliseta, ngekusho kwetiphatsimandla.** (A formal anniversary event was scheduled for a later date, officials said.). **Ngekusho kwe-** (according to what ... says) is followed by the official body.",
    "**Ngekuya kwa-** also gives a source, but in the middle of a sentence between commas: **Bukhulu kanye nebududla balelichwa lelihlanganisiwe, ngekuya kwaPittman, ngulembi kakhulu leke yabakhona kubavali balo eminyakeni lengu-15 leyengcile.** (The amount and thickness of the pack ice, according to Pittman, is the worst it has been for sealers in the past 15 years.)",
    "Officials are named as a group: **Labasemagunyeni basho lokuncane kucinisekisa lokuboshwa lokwenteke lamuhla.** (Authorities said little officially beyond confirming today's arrest.).",
    "Formal sentences also start with adverbs such as **ngalokujwayelekile** (typically) and **ngalokwengetiwe** (in addition): **Ngalokujwayelekile kuba khona kubhadalela kufundziswa kungenela letinhlelo tekufundza.** and **Ngalokwengetiwe ekuphihlitekeni kwelichwa, simo selitulu lesibi kakhulu sibambetele imitamo yekusindzisa.** A plainer report just says who spoke: **Emaphoyisa atsi lomtimba kubonakala shengatsi bowulapho cishe lilanga linye.** (Police said that the body appeared to have been there for about a day.)"
   ],
   "ex": [
    [
     "Umbutsano lohleliwe wesikhumbuto bowuhlelelwe lilanga leliseta, ngekusho kwetiphatsimandla.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "Labasemagunyeni basho lokuncane kucinisekisa lokuboshwa lokwenteke lamuhla.",
     "Authorities said little officially beyond confirming today's arrest."
    ],
    [
     "Bukhulu kanye nebududla balelichwa lelihlanganisiwe, ngekuya kwaPittman, ngulembi kakhulu leke yabakhona kubavali balo eminyakeni lengu-15 leyengcile.",
     "The amount and thickness of the pack ice, according to Pittman, is the worst it has been for sealers in the past 15 years."
    ],
    [
     "Ngalokujwayelekile kuba khona kubhadalela kufundziswa kungenela letinhlelo tekufundza.",
     "Typically there will be a tuition fee to enroll in these educational programs."
    ],
    [
     "Ngalokwengetiwe ekuphihlitekeni kwelichwa, simo selitulu lesibi kakhulu sibambetele imitamo yekusindzisa.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "Emaphoyisa atsi lomtimba kubonakala shengatsi bowulapho cishe lilanga linye.",
     "Police said that the body appeared to have been there for about a day."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: A formal anniversary event was scheduled for a later date, officials said.",
     [
      "Umbutsano lohleliwe wesikhumbuto bowuhlelelwe lilanga leliseta, ngekusho kwetiphatsimandla."
     ]
    ],
    [
     "Say in siSwati: Authorities said little officially beyond confirming today's arrest.",
     [
      "Labasemagunyeni basho lokuncane kucinisekisa lokuboshwa lokwenteke lamuhla."
     ]
    ],
    [
     "Say in siSwati: Typically there will be a tuition fee to enroll in these educational programs.",
     [
      "Ngalokujwayelekile kuba khona kubhadalela kufundziswa kungenela letinhlelo tekufundza."
     ]
    ],
    [
     "Say in siSwati: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "Ngalokwengetiwe ekuphihlitekeni kwelichwa, simo selitulu lesibi kakhulu sibambetele imitamo yekusindzisa."
     ]
    ],
    [
     "Say in siSwati: Police said that the body appeared to have been there for about a day.",
     [
      "Emaphoyisa atsi lomtimba kubonakala shengatsi bowulapho cishe lilanga linye."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An official briefing",
   "lines": [
    [
     "A",
     "Emaphoyisa atsi lomtimba kubonakala shengatsi bowulapho cishe lilanga linye.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "B",
     "Labasemagunyeni basho lokuncane kucinisekisa lokuboshwa lokwenteke lamuhla.",
     "Authorities said little officially beyond confirming today's arrest."
    ],
    [
     "A",
     "Umbutsano lohleliwe wesikhumbuto bowuhlelelwe lilanga leliseta, ngekusho kwetiphatsimandla.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "B",
     "Ngalokujwayelekile kuba khona kubhadalela kufundziswa kungenela letinhlelo tekufundza.",
     "Typically there will be a tuition fee to enroll in these educational programs."
    ],
    [
     "A",
     "Ngalokwengetiwe ekuphihlitekeni kwelichwa, simo selitulu lesibi kakhulu sibambetele imitamo yekusindzisa.",
     "In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What did the authorities confirm?",
     "a": [
      "today's arrest",
      "the arrest"
     ]
    },
    {
     "q": "What is hampering the rescue efforts?",
     "a": [
      "extreme weather conditions",
      "bad weather and ice"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a formal report that a memorial event was scheduled for a later date and you end by giving the source as the authorities.",
    "criteria": [
     "Ends the statement with the source phrase meaning according to",
     "Names the authorities as the source"
    ],
    "model": [
     "Umbutsano lohleliwe wesikhumbuto bowuhlelelwe lilanga leliseta, ngekusho kwetiphatsimandla.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ],
    "evidence": [
     "Umbutsano lohleliwe wesikhumbuto bowuhlelelwe lilanga leliseta, ngekusho kwetiphatsimandla.",
     "A formal anniversary event was scheduled for a later date, officials said."
    ]
   },
   {
    "prompt": "You are giving a plain report that police said the body appeared to have been there for about a day.",
    "criteria": [
     "Just says who spoke, with no formal source phrase",
     "Reports what the police said"
    ],
    "model": [
     "Emaphoyisa atsi lomtimba kubonakala shengatsi bowulapho cishe lilanga linye.",
     "Police said that the body appeared to have been there for about a day."
    ],
    "evidence": [
     "Emaphoyisa atsi lomtimba kubonakala shengatsi bowulapho cishe lilanga linye.",
     "Police said that the body appeared to have been there for about a day."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal: technical terms and plain explanation",
  "goal": "Tell a defined technical term from a plain explanation and link them with ligama lelitsi ... lelisho and noma.",
  "can": [
   "Introduce a term with ligama lelitsi ... lelisho",
   "Offer a technical word and a plain word with noma",
   "Recognise plain short statements in a row"
  ],
  "words": [
   [
    "ligama",
    "word, term",
    "n"
   ],
   [
    "lelitsi",
    "which is called",
    "phrase"
   ],
   [
    "lelisho",
    "which means",
    "phrase"
   ],
   [
    "ingcamuza",
    "cell",
    "n"
   ],
   [
    "likhono",
    "ability, skill",
    "n"
   ],
   [
    "imiva",
    "organs",
    "n"
   ],
   [
    "emehlo",
    "eyes",
    "n"
   ],
   [
    "tilokatana",
    "insects",
    "n"
   ],
   [
    "tilwane",
    "animals",
    "n"
   ],
   [
    "kantsi",
    "whereas, although",
    "conj"
   ],
   [
    "lisetjentiswa",
    "is used",
    "v"
   ]
  ],
  "grammar": {
   "title": "Register: technical terms and plain explanation",
   "summary": "A defined term follows ligama lelitsi and is explained with lelisho, as in Ingcamuza ligama ... lelitsi cella lelisho likamelo lelincane (Cell ... the Latin word cella which means small room).",
   "body": [
    "A technical term is introduced as a word with a name and a meaning: **Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane.** (Cell comes from the Latin word cella which means small room.). **Lelitsi** names the word and **lelisho** gives its meaning.",
    "The same pattern defines a word in a second language: **Futsi ciniseka kutsi ubita r kanye na rr ngendlela lengafani: ligama lelitsi caro lisho kutsi lotsandzekako, kantsi lelitsi carro lisho incola.** (Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot.). Here **kantsi** (whereas) contrasts the two words.",
    "A technical use can be flagged as formal: **Ligama lelitsi likhathane lisetjentiswa tati tetilokatana kulelicembu letilokatana.** (The term bug is used by entomologists in a formal sense for this group of insects.)",
    "**Noma** (or) pairs a technical term with a plainer one: **Kubona, noma likhono lekubona kushiyana etintfweni letisebentisa imiva yekubona noma emehlo.** (Vision, or the ability to see depends on visual system sensory organs or eyes.). Plain explanation instead uses short statements in a row: **Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba.**"
   ],
   "ex": [
    [
     "Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane.",
     "Cell comes from the Latin word cella which means small room."
    ],
    [
     "Ligama lelitsi likhathane lisetjentiswa tati tetilokatana kulelicembu letilokatana.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    [
     "Kubona, noma likhono lekubona kushiyana etintfweni letisebentisa imiva yekubona noma emehlo.",
     "Vision, or the ability to see depends on visual system sensory organs or eyes."
    ],
    [
     "Futsi ciniseka kutsi ubita r kanye na rr ngendlela lengafani: ligama lelitsi caro lisho kutsi lotsandzekako, kantsi lelitsi carro lisho incola.",
     "Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ],
    [
     "Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba.",
     "Animals are made of many cells. They eat things and digest them inside. Most animals can move."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: Cell comes from the Latin word cella which means small room.",
     [
      "Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane."
     ]
    ],
    [
     "Say in siSwati: The term bug is used by entomologists in a formal sense for this group of insects.",
     [
      "Ligama lelitsi likhathane lisetjentiswa tati tetilokatana kulelicembu letilokatana."
     ]
    ],
    [
     "Say in siSwati: Vision, or the ability to see depends on visual system sensory organs or eyes.",
     [
      "Kubona, noma likhono lekubona kushiyana etintfweni letisebentisa imiva yekubona noma emehlo."
     ]
    ],
    [
     "Say in siSwati: Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot.",
     [
      "Futsi ciniseka kutsi ubita r kanye na rr ngendlela lengafani: ligama lelitsi caro lisho kutsi lotsandzekako, kantsi lelitsi carro lisho incola."
     ]
    ],
    [
     "Say in siSwati: Animals are made of many cells. They eat things and digest them inside. Most animals can move.",
     [
      "Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What does the word mean?",
   "lines": [
    [
     "A",
     "Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane.",
     "Cell comes from the Latin word cella which means small room."
    ],
    [
     "B",
     "Ligama lelitsi likhathane lisetjentiswa tati tetilokatana kulelicembu letilokatana.",
     "The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    [
     "A",
     "Kubona, noma likhono lekubona kushiyana etintfweni letisebentisa imiva yekubona noma emehlo.",
     "Vision, or the ability to see depends on visual system sensory organs or eyes."
    ],
    [
     "B",
     "Futsi ciniseka kutsi ubita r kanye na rr ngendlela lengafani: ligama lelitsi caro lisho kutsi lotsandzekako, kantsi lelitsi carro lisho incola.",
     "Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ],
    [
     "A",
     "Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba.",
     "Animals are made of many cells. They eat things and digest them inside. Most animals can move."
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does the word cella mean?",
     "a": [
      "small room"
     ]
    },
    {
     "q": "What does caro mean?",
     "a": [
      "dear"
     ]
    }
   ]
  },
  "text": {
   "title": "Words and meanings",
   "kind": "Article",
   "paras": [
    [
     "Tilwane takhiwa ngemangcamzane lamanyenti. Tidla tintfo letsite futsi titigaye etiswini. Tilwane letinyenti tiyakhona kuhamba.",
     "Animals are made of many cells. They eat things and digest them inside. Most animals can move."
    ],
    [
     "Ingcamuza ligama lesitsatselwa kwelesiLathini lelitsi cella lelisho likamelo lelincane. Ligama lelitsi likhathane lisetjentiswa tati tetilokatana kulelicembu letilokatana.",
     "Cell comes from the Latin word cella which means small room. The term bug is used by entomologists in a formal sense for this group of insects."
    ],
    [
     "Kubona, noma likhono lekubona kushiyana etintfweni letisebentisa imiva yekubona noma emehlo. Futsi ciniseka kutsi ubita r kanye na rr ngendlela lengafani: ligama lelitsi caro lisho kutsi lotsandzekako, kantsi lelitsi carro lisho incola.",
     "Vision, or the ability to see depends on visual system sensory organs or eyes. Also, make sure to pronounce r and rr differently: caro means dear, whereas carro means chariot."
    ]
   ],
   "qs": [
    {
     "q": "What are animals made of?",
     "a": [
      "many cells"
     ]
    },
    {
     "q": "Who uses the term bug in a formal sense?",
     "a": [
      "entomologists"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ngoba, ngobe, njengoba: reasons in long sentences",
  "goal": "Give reasons in long sentences with ngoba, ngobe and njengoba and state the result with ngako.",
  "can": [
   "Give a reason after the main clause with ngoba and ngobe",
   "Give a reason with njengoba in a long sentence",
   "State a result with ngako"
  ],
  "words": [
   [
    "ngoba",
    "because",
    "conj"
   ],
   [
    "ngobe",
    "because",
    "conj"
   ],
   [
    "njengoba",
    "as, since",
    "conj"
   ],
   [
    "ngako",
    "so, therefore",
    "conj"
   ],
   [
    "imelula",
    "is easy",
    "adj"
   ],
   [
    "inyalitsi",
    "needle",
    "n"
   ],
   [
    "umhlaba",
    "earth, world",
    "n"
   ],
   [
    "bebesaba",
    "they were afraid",
    "v"
   ],
   [
    "emacembu",
    "teams, groups",
    "n"
   ],
   [
    "beyintanta",
    "was floating",
    "v"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: ngoba, ngobe, njengoba and ngako",
   "summary": "Put ngoba after the main clause to give the reason, as in Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo (Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written).",
   "body": [
    "**Ngoba** and **ngobe** give the reason after the main statement: **Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo** and **Inyalitsi yensimbi beyintanta etu kwemanti ngobe yekucina kwendzawo labekuyo.** (The steel needle floats on top of the water because of surface tension.)",
    "A reason can also be tucked into a question: **Loku kubonakala kunengcondvo, ngobe umhlaba awuvakali kutsi uyahamba, uyevakala yini?** (This seems sensible, because the Earth doesn't feel as if it's moving, does it?)",
    "**Njengoba** (as, since) introduces a reason inside a long sentence: **Kodvwa, imikhumbi lelidlanzana yeRoyal Navy lebekwe lapho kungase kuhlaselwe khona njengoba labamemeteli bebesaba kutsi batomitiswa kuhlaselwa kwesemoyeni kwemaJalimane.** and **Ngalokuvamile bayatimisela kakhulu kwendlula lamanye emalunga alelicembu njengoba emacembu abo angahlangana ngetikhatsi letehlukene letingeke ticondvwe baphatsi babo bendzawo.**",
    "**Ngako** gives the result: **Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.** (There were no large forests in the land of Canaan, so wood was extremely expensive.) The reason comes first and ngako introduces what followed."
   ],
   "ex": [
    [
     "Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written"
    ],
    [
     "Loku kubonakala kunengcondvo, ngobe umhlaba awuvakali kutsi uyahamba, uyevakala yini?",
     "This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ],
    [
     "Inyalitsi yensimbi beyintanta etu kwemanti ngobe yekucina kwendzawo labekuyo.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Kodvwa, imikhumbi lelidlanzana yeRoyal Navy lebekwe lapho kungase kuhlaselwe khona njengoba labamemeteli bebesaba kutsi batomitiswa kuhlaselwa kwesemoyeni kwemaJalimane.",
     "However, very few Royal Navy ships were based near the likely invasion routes as the admirals were afraid they would be sunk by German air attack."
    ],
    [
     "Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ]
   ],
   "drills": [
    [
     "Say in siSwati: Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written",
     [
      "Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo"
     ]
    ],
    [
     "Say in siSwati: This seems sensible, because the Earth doesn't feel as if it's moving, does it?",
     [
      "Loku kubonakala kunengcondvo, ngobe umhlaba awuvakali kutsi uyahamba, uyevakala yini?"
     ]
    ],
    [
     "Say in siSwati: The steel needle floats on top of the water because of surface tension.",
     [
      "Inyalitsi yensimbi beyintanta etu kwemanti ngobe yekucina kwendzawo labekuyo."
     ]
    ],
    [
     "Say in siSwati: There were no large forests in the land of Canaan, so wood was extremely expensive.",
     [
      "Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu."
     ]
    ],
    [
     "Say in siSwati: However, very few Royal Navy ships were based near the likely invasion routes as the admirals were afraid they would be sunk by German air attack.",
     [
      "Kodvwa, imikhumbi lelidlanzana yeRoyal Navy lebekwe lapho kungase kuhlaselwe khona njengoba labamemeteli bebesaba kutsi batomitiswa kuhlaselwa kwesemoyeni kwemaJalimane."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why?",
   "lines": [
    [
     "A",
     "Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written"
    ],
    [
     "B",
     "Inyalitsi yensimbi beyintanta etu kwemanti ngobe yekucina kwendzawo labekuyo.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "A",
     "Loku kubonakala kunengcondvo, ngobe umhlaba awuvakali kutsi uyahamba, uyevakala yini?",
     "This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ],
    [
     "B",
     "Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.",
     "There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "A",
     "Kodvwa, imikhumbi lelidlanzana yeRoyal Navy lebekwe lapho kungase kuhlaselwe khona njengoba labamemeteli bebesaba kutsi batomitiswa kuhlaselwa kwesemoyeni kwemaJalimane.",
     "However, very few Royal Navy ships were based near the likely invasion routes as the admirals were afraid they would be sunk by German air attack."
    ],
    [
     "B",
     "Ngiyabonga.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Why is Italian pronunciation easy?",
     "a": [
      "most words are pronounced as they are written",
      "words are pronounced as written"
     ]
    },
    {
     "q": "Why was wood expensive in Canaan?",
     "a": [
      "there were no large forests",
      "no large forests"
     ]
    }
   ]
  },
  "text": {
   "title": "Reasons",
   "kind": "Article",
   "paras": [
    [
     "Ngalokuvamile bayatimisela kakhulu kwendlula lamanye emalunga alelicembu njengoba emacembu abo angahlangana ngetikhatsi letehlukene letingeke ticondvwe baphatsi babo bendzawo. Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu.",
     "They often have more autonomy than conventional team members as their teams may meet according to varying time zones which may not be understood by their local management. There were no large forests in the land of Canaan, so wood was extremely expensive."
    ],
    [
     "Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo. Loku kubonakala kunengcondvo, ngobe umhlaba awuvakali kutsi uyahamba, uyevakala yini?",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written. This seems sensible, because the Earth doesn't feel as if it's moving, does it?"
    ],
    [
     "Inyalitsi yensimbi beyintanta etu kwemanti ngobe yekucina kwendzawo labekuyo. Kodvwa, imikhumbi lelidlanzana yeRoyal Navy lebekwe lapho kungase kuhlaselwe khona njengoba labamemeteli bebesaba kutsi batomitiswa kuhlaselwa kwesemoyeni kwemaJalimane.",
     "The steel needle floats on top of the water because of surface tension. However, very few Royal Navy ships were based near the likely invasion routes as the admirals were afraid they would be sunk by German air attack."
    ]
   ],
   "qs": [
    {
     "q": "Why does the steel needle float?",
     "a": [
      "because of surface tension"
     ]
    },
    {
     "q": "Why were few Royal Navy ships based near the invasion routes?",
     "a": [
      "the admirals were afraid of German air attack",
      "afraid they would be sunk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph of about 80 to 150 words in siSwati in which you explain several things and give the reason for each. Use ngoba or ngobe for a reason, njengoba inside a long sentence, and ngako for a result. Use only forms you have met in this unit.",
   "sub": "A good answer gives each statement a reason with ngoba, ngobe or njengoba and at least one result with ngako.",
   "use": [
    "ngobe",
    "ngako"
   ],
   "model": [
    "Bekute emahlatsi lamakhulu endzaweni yaseKhenani, ngako tinkhuni betibita kakhulu. Inyalitsi yensimbi beyintanta etu kwemanti ngobe yekucina kwendzawo labekuyo. Loku kubonakala kunengcondvo, ngobe umhlaba awuvakali kutsi uyahamba, uyevakala yini? Indlela yekubita emagama imelula ngesiTaliyane ngoba emagama lamanyenti uwabita ngendlela labhalwe ngayo",
    "The model gives a result with ngako and reasons with ngobe and ngoba."
   ]
  }
 }
]);
