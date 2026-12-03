import { advBlock } from './_adv.js';

// Bosnian B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BOS_2 = advBlock('bos', 27, [
 {
  "level": "A2",
  "title": "Ti and vi: informal and polite you",
  "goal": "Choose between ti forms (znaš, možeš, si) and vi forms (ste, nosite) and add molim vas to make a request polite.",
  "can": [
   "Ask a friend Znaš li kako radi ova mašina?",
   "Say Molim vas nosite masku to a stranger or a group",
   "Greet guests with Dobrodošli"
  ],
  "words": [
   [
    "znaš",
    "you know (ti form)",
    "v"
   ],
   [
    "možeš",
    "you can (ti form)",
    "v"
   ],
   [
    "molim vas",
    "please (polite)",
    "phrase"
   ],
   [
    "nosite",
    "wear (polite imperative)",
    "v"
   ],
   [
    "masku",
    "mask (accusative)",
    "n"
   ],
   [
    "uplašeni",
    "scared (plural)",
    "adj"
   ],
   [
    "mašina",
    "machine",
    "n"
   ],
   [
    "kupila",
    "bought (feminine)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Ti and vi: two ways to say you",
   "summary": "A friend gets ti forms, Možeš koristiti ovaj telefon (You can use this phone), while strangers and groups get vi forms, Molim vas nosite masku (Please wear a mask).",
   "body": [
    "To one friend the verb takes -š or the form si: **Znaš li kako radi ova mašina?** (Do you know how this machine works?), **Možeš koristiti ovaj telefon.** (You can use this phone.), **Gdje si kupila ovaj sok od ananasa?** (Where did you buy this pineapple juice?). Here kupila is feminine, so the friend is a woman.",
    "To strangers, to several people or to be polite the corpus uses vi forms: **Vi ste bili uplašeni.** (You were scared.). The adjective uplašeni is plural, which shows vi is used for more than one person.",
    "A request to the public combines **molim vas** and a command ending in -te: **Molim vas nosite masku.** (Please wear a mask.). The one-word greeting **Dobrodošli.** (Welcome.) has the same plural ending."
   ],
   "ex": [
    [
     "Znaš li kako radi ova mašina?",
     "Do you know how this machine works?"
    ],
    [
     "Možeš koristiti ovaj telefon.",
     "You can use this phone."
    ],
    [
     "Gdje si kupila ovaj sok od ananasa?",
     "Where did you buy this pineapple juice?"
    ],
    [
     "Vi ste bili uplašeni.",
     "You were scared."
    ],
    [
     "Molim vas nosite masku.",
     "Please wear a mask."
    ],
    [
     "Dobrodošli.",
     "Welcome."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian, to a friend: Do you know how this machine works?",
     [
      "Znaš li kako radi ova mašina?"
     ]
    ],
    [
     "Say in Bosnian, to a friend: You can use this phone.",
     [
      "Možeš koristiti ovaj telefon."
     ]
    ],
    [
     "Say in Bosnian, to a female friend: Where did you buy this pineapple juice?",
     [
      "Gdje si kupila ovaj sok od ananasa?"
     ]
    ],
    [
     "Say in Bosnian, using vi: You were scared.",
     [
      "Vi ste bili uplašeni."
     ]
    ],
    [
     "Say in Bosnian, politely to the public: Please wear a mask.",
     [
      "Molim vas nosite masku."
     ]
    ],
    [
     "Say in Bosnian, to welcome guests: Welcome.",
     [
      "Dobrodošli."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Welcome and a question",
   "lines": [
    [
     "A",
     "Dobrodošli.",
     "Welcome."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ],
    [
     "A",
     "Znaš li kako radi ova mašina?",
     "Do you know how this machine works?"
    ],
    [
     "B",
     "Ne znam.",
     "I don't know."
    ],
    [
     "A",
     "Možeš koristiti ovaj telefon.",
     "You can use this phone."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask B?",
     "a": [
      "whether B knows how the machine works"
     ]
    },
    {
     "q": "What can B use?",
     "a": [
      "the phone"
     ]
    },
    {
     "q": "Does A use ti or vi forms with B?",
     "a": [
      "ti"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short welcome note. Greet guests politely, ask them to wear a mask, then ask a friend whether they know how a machine works and say they can use a phone. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses vi forms (molim vas, nosite) for the guests and ti forms (znaš, možeš) for the friend.",
   "use": [
    "znaš",
    "nosite",
    "možeš"
   ],
   "model": [
    "Dobrodošli. Molim vas nosite masku. Znaš li kako radi ova mašina? Možeš koristiti ovaj telefon. Vi ste bili uplašeni.",
    "The model keeps vi forms for the guests and ti forms for the friend."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: official statements and plain talk",
  "goal": "Tell official reporting verbs and vi advice from plain spoken Bosnian.",
  "can": [
   "Report officially with je saopštila da or izjavio je da",
   "Report plainly with rekla je da",
   "Give written advice with Pazite da and Držite"
  ],
  "words": [
   [
    "saopštila",
    "announced (feminine past)",
    "v"
   ],
   [
    "izjavio",
    "declared (masculine past)",
    "v"
   ],
   [
    "rekla",
    "said (feminine past)",
    "v"
   ],
   [
    "pazite",
    "be careful (vi imperative)",
    "v"
   ],
   [
    "tkanina",
    "fabric",
    "n"
   ],
   [
    "ugrije",
    "heats up",
    "v"
   ],
   [
    "držite",
    "keep, hold (vi imperative)",
    "v"
   ],
   [
    "policija",
    "police",
    "n"
   ],
   [
    "inspektor",
    "inspector",
    "n"
   ],
   [
    "optuženi",
    "the accused",
    "n"
   ],
   [
    "ekspert",
    "expert",
    "n"
   ]
  ],
  "grammar": {
   "title": "Official statements, plain speech and written advice",
   "summary": "News and officials use verbs like saopštila and izjavio, as in Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad, while friends ask Znaš li kako radi ova mašina?",
   "body": [
    "Official announcements use **saopštila** or **izjavio** plus **da**: **Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad.** and **Policijski inspektor Chandra Shekhar Solanki izjavio je da su se optuženi pojavili na sudu pokrivenih lica.** Both sentences report what an authority said.",
    "The plain verb is **rekla**: **Danielle Lantagne, UN-ov ekspert za ovu bolest, rekla je da su izbijanje bolesti vjerovatno uzrokovali pripadnici mirovnih snaga.** The structure with da is the same; the verb is the everyday one.",
    "Written advice to readers uses vi imperatives: **Pazite da se tkanina ne ugrije previše** and **Držite još jedan primjerak u svom prtljagu i na mreži**. For the formal conjunction see **Ukoliko živite u gradu s raznolikom kulturom pijenja, idite u barove i pabove u naseljima koja inače ne posjećujete.**",
    "Spoken talk between friends keeps ti: **Znaš li kako radi ova mašina?** (Do you know how this machine works?)."
   ],
   "ex": [
    [
     "Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    [
     "Policijski inspektor Chandra Shekhar Solanki izjavio je da su se optuženi pojavili na sudu pokrivenih lica.",
     "Police superintendent Chandra Shekhar Solanki said the accused appeared in court with covered faces."
    ],
    [
     "Danielle Lantagne, UN-ov ekspert za ovu bolest, rekla je da su izbijanje bolesti vjerovatno uzrokovali pripadnici mirovnih snaga.",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ],
    [
     "Pazite da se tkanina ne ugrije previše (što može uzrokovati skupljanje ili, u ekstremnim slučajevima, progorijevanje).",
     "Be careful not to allow fabric to become too hot (which can cause shrinkage, or in extreme cases, scorch)."
    ],
    [
     "Ukoliko živite u gradu s raznolikom kulturom pijenja, idite u barove i pabove u naseljima koja inače ne posjećujete.",
     "If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent."
    ],
    [
     "Znaš li kako radi ova mašina?",
     "Do you know how this machine works?"
    ]
   ],
   "drills": [
    [
     "Say in Bosnian, to a friend: Do you know how this machine works?",
     [
      "Znaš li kako radi ova mašina?"
     ]
    ],
    [
     "Say in Bosnian, as written advice to readers: Be careful not to allow fabric to become too hot (which can cause shrinkage, or in extreme cases, scorch).",
     [
      "Pazite da se tkanina ne ugrije previše (što može uzrokovati skupljanje ili, u ekstremnim slučajevima, progorijevanje)."
     ]
    ],
    [
     "Say in Bosnian, in a news report: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad."
     ]
    ],
    [
     "Say in Bosnian, in a formal advice with the conjunction ukoliko: If you live in a city with a varied drinking culture, go to bars or pubs in neighborhoods you don't frequent.",
     [
      "Ukoliko živite u gradu s raznolikom kulturom pijenja, idite u barove i pabove u naseljima koja inače ne posjećujete."
     ]
    ],
    [
     "Say in Bosnian, reporting with the plain verb rekla: Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers.",
     [
      "Danielle Lantagne, UN-ov ekspert za ovu bolest, rekla je da su izbijanje bolesti vjerovatno uzrokovali pripadnici mirovnih snaga."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the information desk",
   "lines": [
    [
     "A",
     "Dobrodošli.",
     "Welcome."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ],
    [
     "A",
     "Držite još jedan primjerak u svom prtljagu.",
     "Keep another copy in your luggage."
    ],
    [
     "B",
     "Pazite da se tkanina ne ugrije previše.",
     "Be careful not to let the fabric get too hot."
    ],
    [
     "A",
     "Znaš li kako radi ova mašina?",
     "Do you know how this machine works?"
    ],
    [
     "B",
     "Ne znam.",
     "I don't know."
    ]
   ],
   "qs": [
    {
     "q": "Where should the other copy be kept?",
     "a": [
      "in the luggage"
     ]
    },
    {
     "q": "What should not get too hot?",
     "a": [
      "the fabric"
     ]
    }
   ]
  },
  "text": {
   "title": "Three voices",
   "kind": "Article",
   "paras": [
    [
     "Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad. Policijski inspektor Chandra Shekhar Solanki izjavio je da su se optuženi pojavili na sudu pokrivenih lica.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack. Police superintendent Chandra Shekhar Solanki said the accused appeared in court with covered faces."
    ],
    [
     "Danielle Lantagne, UN-ov ekspert za ovu bolest, rekla je da su izbijanje bolesti vjerovatno uzrokovali pripadnici mirovnih snaga. Znaš li kako radi ova mašina?",
     "Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers. Do you know how this machine works?"
    ],
    [
     "Držite još jedan primjerak u svom prtljagu i na mreži (prilog sebi pošaljite e-poštom ili ga spremite u „oblak“). Pazite da se tkanina ne ugrije previše (što može uzrokovati skupljanje ili, u ekstremnim slučajevima, progorijevanje).",
     "Have another copy in your luggage and online (e-mail to yourself with attachment, or stored in the cloud). Be careful not to allow fabric to become too hot (which can cause shrinkage, or in extreme cases, scorch)."
    ]
   ],
   "qs": [
    {
     "q": "Which verbs report official statements in paragraph one?",
     "a": [
      "saopštila and izjavio"
     ]
    },
    {
     "q": "Which paragraph gives written advice?",
     "a": [
      "the third"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news item with an official statement, a plain quotation, a written piece of advice for readers and one casual question to a friend. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer uses saopštila or izjavio for the official statement, rekla for the plain quotation, vi imperatives for the advice and ti for the friend.",
   "use": [
    "saopštila",
    "izjavio",
    "pazite"
   ],
   "model": [
    "Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad. Policijski inspektor Chandra Shekhar Solanki izjavio je da su se optuženi pojavili na sudu pokrivenih lica. Danielle Lantagne, UN-ov ekspert za ovu bolest, rekla je da su izbijanje bolesti vjerovatno uzrokovali pripadnici mirovnih snaga. Pazite da se tkanina ne ugrije previše (što može uzrokovati skupljanje ili, u ekstremnim slučajevima, progorijevanje). Znaš li kako radi ova mašina?",
    "The model moves from official wording to plain wording, written advice and a casual question."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing an official announcement reporting that the police stated they suspect an alleged militant of responsibility for an attack.",
    "criteria": [
     "Uses the official verb saopštila with da",
     "Reports the statement in the third person"
    ],
    "model": [
     "Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ],
    "evidence": [
     "Policija je saopštila da sumnja u navodnog Daesh (ISIL) militanta odgovornog za napad.",
     "Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack."
    ]
   },
   {
    "prompt": "Friends are chatting and you ask a friend whether they know how this machine works.",
    "criteria": [
     "Spoken question to one friend with the ti form (-š)",
     "Asks about how the machine works"
    ],
    "model": [
     "Znaš li kako radi ova mašina?",
     "Do you know how this machine works?"
    ],
    "evidence": [
     "Znaš li kako radi ova mašina?",
     "Do you know how this machine works?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Između, oko, do: describing prices and numbers",
  "goal": "Describe ranges, approximate figures and comparisons with između, od ... do, oko and comparatives.",
  "can": [
   "Give a range with između ... i ... and od ... do ...",
   "Give an approximate figure with oko",
   "Compare with jeftiniji od and više od"
  ],
  "words": [
   [
    "očekuje se",
    "it is expected",
    "phrase"
   ],
   [
    "koštati",
    "to cost",
    "v"
   ],
   [
    "iznositi",
    "to amount to",
    "v"
   ],
   [
    "između",
    "between",
    "prep"
   ],
   [
    "oko",
    "around, about",
    "adv"
   ],
   [
    "jeftiniji",
    "cheaper",
    "adj"
   ],
   [
    "skuplji",
    "more expensive",
    "adj"
   ],
   [
    "udobniji",
    "more comfortable",
    "adj"
   ],
   [
    "pretrpan",
    "crowded",
    "adj"
   ],
   [
    "puta",
    "times",
    "n"
   ],
   [
    "najmanje",
    "at least",
    "adv"
   ],
   [
    "prečnik",
    "diameter",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ranges, approximations and comparisons",
   "summary": "Prices are described with između ... i ... (between), oko (around) and comparatives, as in cijena standardnih ulaznica će iznositi oko 7.000 jena.",
   "body": [
    "A range uses **između ... i ...**: **Očekuje se da će većina ulaznica koštati između 2.500 i 130.000 jena, a cijena standardnih ulaznica će iznositi oko 7.000 jena.** The same sentence gives an approximate figure with **oko**.",
    "A range of time or size can use **od ... do ...**: **Ovi događaji obično traju od tri do šest mjeseci i održavaju se na mjestima najmanje veličine 50 hektara.** and **Svi ulazi u pećinu imaju prečnik od najmanje 100 do 250 metara (328 do 820 stopa).**",
    "Comparatives take **od**: **MetroPlus je udobniji i manje pretrpan, ali je malo skuplji, mada je ipak jeftiniji od uobičajenih karata za metro u Evropi.**",
    "Multiples use **puta više od**: **Međutim, to nije jeftino: općenito možete očekivati da ćete za poslovnu klasu platiti i do četiri puta više od redovne cijene ekonomske klase i jedanaest puta više za prvu klasu!**"
   ],
   "ex": [
    [
     "Očekuje se da će većina ulaznica koštati između 2.500 i 130.000 jena, a cijena standardnih ulaznica će iznositi oko 7.000 jena.",
     "It's expected that most event tickets will cost between ¥2,500 and ¥130,000, with typical tickets costing around ¥7,000."
    ],
    [
     "MetroPlus je udobniji i manje pretrpan, ali je malo skuplji, mada je ipak jeftiniji od uobičajenih karata za metro u Evropi.",
     "MetroPlus is more comfortable and less crowded but slightly more expensive, though still cheaper than normal metro tickets in Europe."
    ],
    [
     "Međutim, to nije jeftino: općenito možete očekivati da ćete za poslovnu klasu platiti i do četiri puta više od redovne cijene ekonomske klase i jedanaest puta više za prvu klasu!",
     "However, this does not come cheap: as rough rules of thumb, you can expect to pay up to four times the normal economy fare for business, and eleven times for first class!"
    ],
    [
     "Ovi događaji obično traju od tri do šest mjeseci i održavaju se na mjestima najmanje veličine 50 hektara.",
     "These events normally last anywhere between three and six months, and are held on sites no smaller than 50 hectares."
    ],
    [
     "Svi ulazi u pećinu imaju prečnik od najmanje 100 do 250 metara (328 do 820 stopa) i nazvani su „Sedam sestara“.",
     "All of the cave entrances, which were named The Seven Sisters, are at least 100 to 250 meters (328 to 820 feet) in diameter."
    ]
   ],
   "drills": [
    [
     "Say in Bosnian: These events normally last anywhere between three and six months, and are held on sites no smaller than 50 hectares.",
     [
      "Ovi događaji obično traju od tri do šest mjeseci i održavaju se na mjestima najmanje veličine 50 hektara."
     ]
    ],
    [
     "Say in Bosnian: MetroPlus is more comfortable and less crowded but slightly more expensive, though still cheaper than normal metro tickets in Europe.",
     [
      "MetroPlus je udobniji i manje pretrpan, ali je malo skuplji, mada je ipak jeftiniji od uobičajenih karata za metro u Evropi."
     ]
    ],
    [
     "Say in Bosnian: It's expected that most event tickets will cost between 2,500 and 130,000 yen, with typical tickets costing around 7,000 yen.",
     [
      "Očekuje se da će većina ulaznica koštati između 2.500 i 130.000 jena, a cijena standardnih ulaznica će iznositi oko 7.000 jena."
     ]
    ],
    [
     "Say in Bosnian: All of the cave entrances, which were named The Seven Sisters, are at least 100 to 250 meters in diameter.",
     [
      "Svi ulazi u pećinu imaju prečnik od najmanje 100 do 250 metara (328 do 820 stopa) i nazvani su „Sedam sestara“."
     ]
    ],
    [
     "Say in Bosnian: However, this does not come cheap: you can expect to pay up to four times the normal economy fare for business, and eleven times for first class!",
     [
      "Međutim, to nije jeftino: općenito možete očekivati da ćete za poslovnu klasu platiti i do četiri puta više od redovne cijene ekonomske klase i jedanaest puta više za prvu klasu!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Talking about ticket prices",
   "lines": [
    [
     "A",
     "Očekuje se da će većina ulaznica koštati između 2.500 i 130.000 jena, a cijena standardnih ulaznica će iznositi oko 7.000 jena.",
     "It's expected that most tickets will cost between 2,500 and 130,000 yen, with typical tickets costing around 7,000 yen."
    ],
    [
     "B",
     "MetroPlus je udobniji i manje pretrpan, ali je malo skuplji.",
     "MetroPlus is more comfortable and less crowded but slightly more expensive."
    ],
    [
     "A",
     "Ovi događaji obično traju od tri do šest mjeseci.",
     "These events normally last between three and six months."
    ],
    [
     "B",
     "Međutim, to nije jeftino.",
     "However, this does not come cheap."
    ],
    [
     "A",
     "Općenito možete očekivati da ćete za poslovnu klasu platiti i do četiri puta više od redovne cijene ekonomske klase.",
     "You can generally expect to pay up to four times the normal economy fare for business."
    ],
    [
     "B",
     "Hvala.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is the typical ticket price?",
     "a": [
      "around 7,000 yen"
     ]
    },
    {
     "q": "How much more can business class cost?",
     "a": [
      "up to four times the economy fare"
     ]
    }
   ]
  },
  "text": {
   "title": "Prices and sizes",
   "kind": "Article",
   "paras": [
    [
     "Očekuje se da će većina ulaznica koštati između 2.500 i 130.000 jena, a cijena standardnih ulaznica će iznositi oko 7.000 jena. Ovi događaji obično traju od tri do šest mjeseci i održavaju se na mjestima najmanje veličine 50 hektara.",
     "It's expected that most tickets will cost between 2,500 and 130,000 yen, with typical tickets costing around 7,000 yen. These events normally last between three and six months and are held on sites no smaller than 50 hectares."
    ],
    [
     "MetroPlus je udobniji i manje pretrpan, ali je malo skuplji, mada je ipak jeftiniji od uobičajenih karata za metro u Evropi. Međutim, to nije jeftino.",
     "MetroPlus is more comfortable and less crowded but slightly more expensive, though still cheaper than normal metro tickets in Europe. However, this does not come cheap."
    ],
    [
     "Svi ulazi u pećinu imaju prečnik od najmanje 100 do 250 metara (328 do 820 stopa) i nazvani su „Sedam sestara“.",
     "All of the cave entrances, which were named The Seven Sisters, are at least 100 to 250 meters (328 to 820 feet) in diameter."
    ]
   ],
   "qs": [
    {
     "q": "Which ticket is cheaper than a normal European metro ticket?",
     "a": [
      "MetroPlus"
     ]
    },
    {
     "q": "How big are the cave entrances?",
     "a": [
      "at least 100 to 250 meters across"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual note about prices and sizes. Give a range with između, an approximate figure with oko and one comparison with jeftiniji od. Expected length: 80 to 150 words in the full task, but use only forms you have seen.",
   "sub": "A good answer contains a range, an approximate figure and a comparative with od.",
   "use": [
    "između",
    "oko",
    "jeftiniji"
   ],
   "model": [
    "Očekuje se da će većina ulaznica koštati između 2.500 i 130.000 jena, a cijena standardnih ulaznica će iznositi oko 7.000 jena. MetroPlus je udobniji i manje pretrpan, ali je malo skuplji, mada je ipak jeftiniji od uobičajenih karata za metro u Evropi. Međutim, to nije jeftino. Ovi događaji obično traju od tri do šest mjeseci i održavaju se na mjestima najmanje veličine 50 hektara.",
    "The model gives a range, an approximate figure and a comparison, then adds a time range."
   ]
  }
 }
]);
