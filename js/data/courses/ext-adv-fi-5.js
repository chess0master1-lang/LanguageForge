import { advBlock } from './_adv.js';

// Finnish B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FI_5 = advBlock('fi', 48, [
 {
  "level": "A2",
  "title": "Jätin hänelle viestin: phone calls and messages",
  "goal": "Make and answer a simple phone call, and say who called whom and who a message is from.",
  "can": [
   "Say whom you call with -lle: Soitin Tomille.",
   "Say whom a message is from with -lta: Sain viestin Tomilta.",
   "Choose puhelimessa (on the phone) or vastata puhelimeen (answer the phone)."
  ],
  "words": [
   [
    "puhelimessa",
    "on the phone",
    "phrase"
   ],
   [
    "vastata",
    "to answer",
    "v"
   ],
   [
    "puhelin",
    "telephone",
    "n"
   ],
   [
    "viesti",
    "message",
    "n"
   ],
   [
    "jättää viesti",
    "to leave a message",
    "phrase"
   ],
   [
    "soittaa takaisin",
    "to call back",
    "phrase"
   ],
   [
    "väärä numero",
    "wrong number",
    "phrase"
   ],
   [
    "varattu",
    "busy; taken",
    "adj"
   ],
   [
    "myöhemmin",
    "later",
    "adv"
   ],
   [
    "uudestaan",
    "again",
    "adv"
   ],
   [
    "illalla",
    "in the evening",
    "adv"
   ],
   [
    "iltapäivällä",
    "in the afternoon",
    "adv"
   ],
   [
    "kiire",
    "hurry",
    "n"
   ]
  ],
  "grammar": {
   "title": "Calls and messages: -lle, -lta, puhelimessa and puhelimeen",
   "summary": "The person you call takes -lle and the person a message comes from takes -lta: Soitin Tomille (I called Tom), Sain viestin Tomilta (I got a message from Tom).",
   "body": [
    "**soittaa** has two everyday meanings, and the ending of the next word tells them apart. A person you call takes **-lle**: **Soitin Tomille.** (I called Tom.) An instrument you play is in the partitive: **Tomi soittaa kitaraa.** (Tom plays the guitar.)",
    "A message goes to someone with **-lle** and comes from someone with **-lta**: **Jätin hänelle viestin.** (I left a message for him or her.) **Sain viestin Tomilta.** (I got a message from Tom.)",
    "Someone who is on the phone is **puhelimessa**, with the ending -ssa: **Tomi on puhelimessa.** But you answer “into” the phone, **puhelimeen**: **En voi vastata puhelimeen nyt.** (I can’t answer the phone now.)",
    "Useful when a call fails: **Tom on juuri nyt varattu.** (Tom is busy right now.) **Anteeksi, väärä numero.** (Sorry, wrong number.) **Miksi hän ei soittanut minulle takaisin?** (Why didn’t she call me back?)"
   ],
   "ex": [
    [
     "Soitin Tomille.",
     "I called Tom."
    ],
    [
     "Sain viestin Tomilta.",
     "I got a message from Tom."
    ],
    [
     "Jätin hänelle viestin.",
     "I left a message for her."
    ],
    [
     "Tomi on puhelimessa.",
     "Tom is on the phone."
    ],
    [
     "En voi vastata puhelimeen nyt.",
     "I can't answer the phone now."
    ],
    [
     "Soita minulle huomenna iltapäivällä.",
     "Call me tomorrow afternoon."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: I called Tom.",
     [
      "Soitin Tomille."
     ]
    ],
    [
     "Say in Finnish: I got a message from Tom.",
     [
      "Sain viestin Tomilta."
     ]
    ],
    [
     "Say in Finnish: Tom is on the phone.",
     [
      "Tomi on puhelimessa.",
      "Tom on puhelimessa."
     ]
    ],
    [
     "Say in Finnish: I can't answer the phone now.",
     [
      "En voi vastata puhelimeen nyt."
     ]
    ],
    [
     "Say in Finnish: I'll call him later.",
     [
      "Soitan hänelle myöhemmin.",
      "Minä soitan hänelle myöhemmin."
     ]
    ],
    [
     "Offer to a caller you know: Would you like to leave a message for him?",
     [
      "Haluaisitko jättää hänelle viestin?"
     ]
    ]
   ],
   "mistake": [
    "Soitin Tomia.",
    "Soitin Tomille.",
    "The person you phone takes -lle."
   ]
  },
  "dialogue": {
   "title": "Haluaisitko jättää viestin?",
   "lines": [
    [
     "A",
     "Voisinko puhua Tomin kanssa?",
     "Could I speak to Tom, please?"
    ],
    [
     "B",
     "Valitettavasti hän ei ole kotona. Haluaisitko jättää hänelle viestin?",
     "Unfortunately he isn't home. Would you like to leave a message for him?"
    ],
    [
     "A",
     "Ei kiitos. Voinko soittaa uudestaan illalla?",
     "No, thank you. Can I call again in the evening?"
    ],
    [
     "B",
     "Kyllä, mutta älä soita liian myöhään.",
     "Yes, but don't call too late."
    ],
    [
     "A",
     "Minä soitan seitsemältä.",
     "I'll call at seven."
    ],
    [
     "B",
     "Hyvä. Hän tulee kotiin kuudelta.",
     "Good. He comes home at six."
    ],
    [
     "A",
     "Kiitos. Näkemiin!",
     "Thank you. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Why can the caller not talk to Tom?",
     "a": [
      "he is not at home",
      "Tom is not home"
     ]
    },
    {
     "q": "When will the caller phone again?",
     "a": [
      "at seven",
      "at seven in the evening"
     ]
    }
   ]
  },
  "text": {
   "title": "Viesti Tomilta",
   "kind": "Story",
   "paras": [
    [
     "Eilen iltapäivällä Tomi soitti minulle, mutta en voinut vastata puhelimeen. Olin töissä ja minulla oli kiire.",
     "Yesterday afternoon Tom called me, but I couldn't answer the phone. I was at work and I was in a hurry."
    ],
    [
     "Illalla näin viestin. Se oli Tomilta: ”Soita minulle, kun tulet kotiin.”",
     "In the evening I saw a message. It was from Tom: “Call me when you come home.”"
    ],
    [
     "Soitin Tomille kaksi kertaa, mutta hän ei vastannut. Kirjoitin hänelle viestin: ”Soitan sinulle huomenna.”",
     "I called Tom twice, but he didn't answer. I wrote him a message: “I'll call you tomorrow.”"
    ]
   ],
   "qs": [
    {
     "q": "Why did the writer not answer the phone?",
     "a": [
      "at work and in a hurry",
      "was at work",
      "was busy at work"
     ]
    },
    {
     "q": "What did Tom ask the writer to do?",
     "a": [
      "call him when the writer comes home",
      "call him"
     ]
    },
    {
     "q": "How many times did the writer call Tom?",
     "a": [
      "two",
      "twice"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your friend Mari called you, but you could not answer. Write her a message (6–8 sentences): say you got her message, explain why you did not answer, and arrange the next call.",
   "sub": "A greeting, an apology, a reason with koska, the person you call with -lle, and a time for the next call.",
   "use": [
    "myöhemmin",
    "iltapäivällä"
   ],
   "model": [
    "Hei Mari! Sain viestisi, kiitos. Anteeksi, en voinut vastata puhelimeen, koska olin töissä. Meillä oli pitkä kokous. Voinko soittaa sinulle myöhemmin tänään? Olen kotona kuudelta. Jos sinulla on silloin kiire, soita minulle huomenna iltapäivällä. Minulla on huomenna vapaapäivä. Terveisin Tomi",
    "The model gives a reason with koska and offers two possible times, each tied to a person in -lle."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Se johtuu siitä, että …: cause and effect",
  "goal": "Explain why something happened and what followed, choosing whether the cause or the effect comes first.",
  "can": [
   "Start from the effect with johtua + -sta: Se johtuu siitä, että …",
   "Start from the cause with aiheuttaa: Mikä aiheutti sen?",
   "Name a cause in a phrase with takia, vuoksi or ansiosta, and link sentences with sen takia."
  ],
  "words": [
   [
    "johtua",
    "to be due to, result from",
    "v"
   ],
   [
    "aiheuttaa",
    "to cause",
    "v"
   ],
   [
    "seuraus",
    "consequence",
    "n"
   ],
   [
    "takia",
    "because of (after a genitive)",
    "prep"
   ],
   [
    "vuoksi",
    "because of, due to (after a genitive)",
    "prep"
   ],
   [
    "ansiosta",
    "thanks to (after a genitive)",
    "prep"
   ],
   [
    "sen takia",
    "because of that, that's why",
    "phrase"
   ],
   [
    "onnettomuus",
    "accident",
    "n"
   ],
   [
    "melu",
    "noise",
    "n"
   ],
   [
    "vahinko",
    "damage, harm",
    "n"
   ],
   [
    "tulipalo",
    "fire",
    "n"
   ],
   [
    "myöhässä",
    "late",
    "adv"
   ],
   [
    "virtaus",
    "current, flow",
    "n"
   ],
   [
    "vastavirtaan",
    "against the current",
    "adv"
   ],
   [
    "seurausta",
    "a result (of), partitive of seuraus",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: johtua, aiheuttaa, takia, vuoksi, ansiosta",
   "summary": "The same link can start from either end: Mikä aiheutti sen? (What caused it?) asks for the cause, and Se johtuu siitä, että … (It’s because …) explains the effect.",
   "body": [
    "With **aiheuttaa** the cause is the subject and the effect is the object: **Mikä aiheutti sen?** (What caused it?) When the sentence is negative, the effect is in the partitive: **Taifuuni ei ole aiheuttanut vahinkoa.** (The typhoon has done no harm.)",
    "With **johtua** the direction turns round: the effect is the subject and the cause stands in the elative. A whole clause becomes a cause through **siitä, että**: **Se johtuu siitä, että sinä et halua olla yksin.** (It’s because you don’t want to be alone.)",
    "A short cause fits in a phrase: genitive + **takia** or **vuoksi**. The corpus gives both as versions of one sentence: **Emme voi nukkua melun takia** / **melun vuoksi** (We can’t sleep because of the noise). **ansiosta** follows the genitive in the same way; in this unit’s example the result is something good: **Vain auringon ansiosta olemme lainkaan elossa.**",
    "Across sentences, **sen takia**, **sen vuoksi** and **siksi** point back to the cause just mentioned: **Hän on rehellinen. Sen takia pidän hänestä.** (He is honest. That’s why I like him.) The reading text uses **seurausta** + elative in the same spirit: **Useimmat kuolemat ovat seurausta uupumuksesta** (most deaths happen as a result of fatigue)."
   ],
   "ex": [
    [
     "Se johtuu siitä, että sinä et halua olla yksin.",
     "It's because you don't want to be alone."
    ],
    [
     "Juna oli onnettomuuden takia myöhässä.",
     "The train was late because of an accident."
    ],
    [
     "Emme voi nukkua melun vuoksi.",
     "We can't sleep because of the noise."
    ],
    [
     "Vain auringon ansiosta olemme lainkaan elossa.",
     "If it were not for the sun, we could not live at all."
    ],
    [
     "Taifuuni ei ole aiheuttanut vahinkoa.",
     "The typhoon has done no harm."
    ],
    [
     "En tiedä, mitä seurauksia siitä tulee olemaan.",
     "I don't know what the consequences will be."
    ]
   ],
   "drills": [
    [
     "Say in Finnish, with aiheuttaa: What caused it?",
     [
      "Mikä aiheutti sen?",
      "Mikä sen aiheutti?"
     ]
    ],
    [
     "Say in Finnish, with takia: The train was late because of an accident.",
     [
      "Juna oli onnettomuuden takia myöhässä.",
      "Juna oli myöhässä onnettomuuden takia."
     ]
    ],
    [
     "Say in Finnish, with takia or vuoksi: We can't sleep because of the noise.",
     [
      "Emme voi nukkua melun takia.",
      "Emme voi nukkua melun vuoksi."
     ]
    ],
    [
     "Say in Finnish: The typhoon has done no harm.",
     [
      "Taifuuni ei ole aiheuttanut vahinkoa."
     ]
    ],
    [
     "Hän on rehellinen. Add the next sentence with sen takia: That's why I like him.",
     [
      "Sen takia pidän hänestä."
     ]
    ],
    [
     "Say in Finnish, with johtua: This word derives from Latin.",
     [
      "Tämä sana johtuu latinasta."
     ]
    ]
   ],
   "mistake": [
    "Se johtuu, että sinä et halua olla yksin.",
    "Se johtuu siitä, että sinä et halua olla yksin.",
    "A clause can be the cause only through siitä, että."
   ]
  },
  "dialogue": {
   "title": "Huono yö",
   "lines": [
    [
     "A",
     "Miksi olet niin väsynyt?",
     "Why are you so tired?"
    ],
    [
     "B",
     "En voinut nukkua viime yönä melun takia.",
     "I couldn't sleep last night because of the noise."
    ],
    [
     "A",
     "Mikä aiheutti sen?",
     "What caused it?"
    ],
    [
     "B",
     "Kotini lähellä syttyi tulipalo.",
     "A fire broke out near my house."
    ],
    [
     "A",
     "Toivottavasti kukaan ei kuollut.",
     "I hope nobody died."
    ],
    [
     "B",
     "Ei kukaan. Kaikki selvisivät.",
     "Nobody. Everyone survived."
    ],
    [
     "A",
     "Olitko sen takia myöhässä tänään?",
     "Were you late today because of that?"
    ],
    [
     "B",
     "En. Se johtui siitä, että juna oli myöhässä.",
     "No. That was because the train was late."
    ]
   ],
   "qs": [
    {
     "q": "What caused the noise last night?",
     "a": [
      "a fire",
      "a fire near the house"
     ]
    },
    {
     "q": "Why was B late today?",
     "a": [
      "the train was late",
      "because of the train"
     ]
    }
   ]
  },
  "text": {
   "title": "Paluuvirtaukset",
   "kind": "Article",
   "paras": [
    [
     "Paluuvirtaukset ovat rantaan murtuvien aaltojen palautuvaa virtausta. Usein niitä tavataan riutoilla tai vastaavanlaisissa paikoissa.",
     "Rip currents are the returning flow from waves breaking off the beach, often at a reef or similar."
    ],
    [
     "Vedenalaisten pinnanmuodostusten vuoksi paluuvirtaus keskittyy muutamaan syvempään osaan, ja siellä voi muodostua nopea virtaus syvään veteen. Useimmat kuolemat ovat seurausta uupumuksesta, kun yritetään uida vastavirtaan, mikä saattaa olla mahdotonta.",
     "Due to the underwater topology the return flow is concentrated at a few deeper sections, and a fast current to deep water may form there. Most deaths happen as result of fatigue trying to swim back against the current, which may be impossible."
    ],
    [
     "Heti kun pääset pois virrasta, uiminen takaisin ei ole sen vaikeampaa kuin yleensä. Yritä suunnata jonnekin, missä et jää uudestaan virran vietäväksi, tai taidoistasi riippuen ja siitä, onko sinut huomattu, voi olla viisasta odottaa pelastajia.",
     "As soon as you get out of the current, swimming back is no more difficult than normally. Try aiming somewhere where you are not caught again or, depending on your skills and on whether you have been noticed, you might want to wait for rescue."
    ]
   ],
   "qs": [
    {
     "q": "Why is the return flow concentrated at a few deeper sections?",
     "a": [
      "because of the underwater topology",
      "the shape of the sea floor",
      "underwater topology"
     ]
    },
    {
     "q": "What do most deaths result from?",
     "a": [
      "fatigue",
      "exhaustion from swimming against the current"
     ]
    },
    {
     "q": "What may be wise, depending on your skills and whether you have been noticed?",
     "a": [
      "to wait for rescue",
      "waiting for rescuers"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Miten se tehdään? Describing a process",
  "goal": "Give and follow step-by-step instructions, and describe how something is made.",
  "can": [
   "Say what something is made from: Voi tehdään maidosta.",
   "Choose the object form in an instruction: Kuori perunat, but Sekoita keittoa.",
   "Order the steps with ensin, sitten, seuraavaksi and kunnes."
  ],
  "words": [
   [
    "sekoittaa",
    "to mix, stir",
    "v"
   ],
   [
    "keittää",
    "to boil, cook",
    "v"
   ],
   [
    "kuoria",
    "to peel",
    "v"
   ],
   [
    "lisätä",
    "to add",
    "v"
   ],
   [
    "peittää",
    "to cover",
    "v"
   ],
   [
    "valmistaa",
    "to make, manufacture",
    "v"
   ],
   [
    "painaa",
    "to press, push",
    "v"
   ],
   [
    "nappi",
    "button",
    "n"
   ],
   [
    "keitto",
    "soup",
    "n"
   ],
   [
    "suola",
    "salt",
    "n"
   ],
   [
    "hillo",
    "jam",
    "n"
   ],
   [
    "seuraavaksi",
    "next",
    "adv"
   ],
   [
    "kunnes",
    "until",
    "conj"
   ],
   [
    "riittää",
    "to be enough",
    "v"
   ],
   [
    "liikaa",
    "too much",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Processes: tehdään + elative and the object of an instruction",
   "summary": "Describe a process with the passive and the source in the elative: Voi tehdään maidosta (Butter is made from milk).",
   "body": [
    "To describe how things are made, use the passive. The material is in the elative: **Voi tehdään maidosta.** (Butter is made from milk.) When the sentence opens with the material, the product comes last: **Mansikoista tehdään hilloa.** (Strawberries are made into jam.)",
    "To tell one person what to do, use the imperative. An object that is dealt with completely has no **-n** after the imperative: **Keitä riisi.** (Cook the rice.) **Kuori perunat.** (Peel the potatoes.)",
    "When the action simply goes on, without using up or finishing its object, the object is in the partitive: **Sekoita keittoa.** (Stir the soup.) **Paina tätä nappia** (push this button) has the partitive too.",
    "The thing you work with takes **-lla / -llä**: **Peitä perunat kylmällä vedellä** (cover the potatoes with cold water), **Sekoita maalia tikulla** (stir the paint with a stick).",
    "Put the steps in order with **ensin**, **sitten** and **seuraavaksi**, and set the end point with **kunnes**: **Odota, kunnes lasken kymmeneen.** (Wait till I count to ten.)"
   ],
   "ex": [
    [
     "Voi tehdään maidosta.",
     "Butter is made from milk."
    ],
    [
     "Mansikoista tehdään hilloa.",
     "Strawberries are made into jam."
    ],
    [
     "Nämä kengät valmistetaan Italiassa.",
     "These shoes are made in Italy."
    ],
    [
     "Peitä perunat kylmällä vedellä ja kiehauta.",
     "Cover the potatoes with cold water and bring to the boil."
    ],
    [
     "Sekoita keittoa.",
     "Stir the soup."
    ],
    [
     "Paina tätä nappia ja ovi aukeaa.",
     "Push this button and the door will open."
    ]
   ],
   "drills": [
    [
     "Say in Finnish: Butter is made from milk.",
     [
      "Voi tehdään maidosta."
     ]
    ],
    [
     "Say in Finnish, starting with the material: Strawberries are made into jam.",
     [
      "Mansikoista tehdään hilloa."
     ]
    ],
    [
     "Tell a friend: Please peel the potatoes.",
     [
      "Kuori perunat."
     ]
    ],
    [
     "Tell a friend: Stir the soup.",
     [
      "Sekoita keittoa."
     ]
    ],
    [
     "Tell a friend: Cook the rice.",
     [
      "Keitä riisi."
     ]
    ],
    [
     "Say in Finnish: What do I do next?",
     [
      "Mitä teen seuraavaksi?",
      "Mitä minä teen seuraavaksi?"
     ]
    ]
   ],
   "mistake": [
    "Keitä riisin.",
    "Keitä riisi.",
    "After an imperative the complete object has no -n."
   ]
  },
  "dialogue": {
   "title": "Keittiössä",
   "lines": [
    [
     "A",
     "Mitä teen ensin?",
     "What do I do first?"
    ],
    [
     "B",
     "Kuori perunat ja laita ne kylmään veteen.",
     "Peel the potatoes and put them in cold water."
    ],
    [
     "A",
     "Selvä. Mitä teen seuraavaksi?",
     "All right. What do I do next?"
    ],
    [
     "B",
     "Lisää suola ja keitä perunoita kaksikymmentä minuuttia.",
     "Add the salt and boil the potatoes for twenty minutes."
    ],
    [
     "A",
     "Entä keitto?",
     "What about the soup?"
    ],
    [
     "B",
     "Sekoita keittoa, kunnes se on kuumaa.",
     "Stir the soup until it is hot."
    ],
    [
     "A",
     "Luulen, että lisäsin siihen liikaa suolaa.",
     "I think I added too much salt to it."
    ],
    [
     "B",
     "Ei se mitään. Lisää vettä ja sekoita uudestaan.",
     "Never mind. Add water and stir again."
    ]
   ],
   "qs": [
    {
     "q": "How long should the potatoes boil?",
     "a": [
      "twenty minutes",
      "20 minutes"
     ]
    },
    {
     "q": "What went wrong with the soup?",
     "a": [
      "too much salt"
     ]
    },
    {
     "q": "How do they fix it?",
     "a": [
      "add water and stir again",
      "add water"
     ]
    }
   ]
  },
  "text": {
   "title": "Veden puhdistus",
   "kind": "Article",
   "paras": [
    [
     "Veden puhdistukseen on olemassa erilaisia keinoja, joista jotkin ovat tehokkaampia tiettyjä uhkia vastaan.",
     "There are different ways of purifying water, some more effective against specific threats."
    ],
    [
     "Joillakin alueilla riittää, että vettä keitetään yhden minuutin ajan, toisilla alueilla tarvitaan useita minuutteja.",
     "In some areas boiling water for a minute is enough, in others several minutes are needed."
    ],
    [
     "Suodattimien tehokkuus vaihtelee, ja jos sinulla on epäilyksiä, kannattaa harkita veden ostamista hyvämaineiselta yritykseltä suljetuissa pulloissa.",
     "Filters vary in effectiveness, and should you have a concern, then you should consider buying your water in a sealed bottle from a reputable company."
    ]
   ],
   "qs": [
    {
     "q": "How long must water be boiled in some areas?",
     "a": [
      "one minute",
      "a minute"
     ]
    },
    {
     "q": "What should you consider if you have doubts about filters?",
     "a": [
      "buying bottled water from a reputable company",
      "buying water in sealed bottles"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kannattaa kokeilla: advice and suggestions",
  "goal": "Advise, recommend and suggest, from a light hint to a firm recommendation.",
  "can": [
   "Say what is worth doing with kannattaa + infinitive: Voi olla, että kannattaa kokeilla.",
   "Advise from the other person’s position: Sinuna en tekisi niin.",
   "Report a suggestion with ehdottaa, että + conditional."
  ],
  "words": [
   [
    "kannattaa",
    "to be worth doing, be advisable",
    "v"
   ],
   [
    "suositella",
    "to recommend",
    "v"
   ],
   [
    "ehdottaa",
    "to suggest",
    "v"
   ],
   [
    "neuvo",
    "piece of advice",
    "n"
   ],
   [
    "sinuna",
    "if I were you (literally as you)",
    "phrase"
   ],
   [
    "olisi parasta",
    "had better, it would be best to",
    "phrase"
   ],
   [
    "olisi parempi",
    "had better, it would be better to",
    "phrase"
   ],
   [
    "lämpimästi",
    "warmly",
    "adv"
   ],
   [
    "etukäteen",
    "in advance",
    "adv"
   ],
   [
    "varata",
    "to reserve, book",
    "v"
   ],
   [
    "varoa",
    "to watch out for",
    "v"
   ],
   [
    "hyttysiä",
    "mosquitoes (partitive plural)",
    "n"
   ],
   [
    "kokeilla",
    "to try out",
    "v"
   ],
   [
    "ärsyttävä",
    "irritating",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Advice: kannattaa, olisi parasta, sinuna, suositella and ehdottaa",
   "summary": "kannattaa + infinitive says that something is worth doing: Voi olla, että kannattaa kokeilla (It might be worth a try).",
   "body": [
    "**kannattaa** + infinitive needs no subject: **Voi olla, että kannattaa kokeilla.** (It might be worth a try.) The person advised goes in the genitive, and the conditional makes the advice softer: **Sinun kannattaisi yrittää** (you should try). The negative says it is not worth it: **Siitä ei kannata keskustella.** (It’s not worth discussing.)",
    "**olisi parasta** and **olisi parempi** are more pressing; here too the person is in the genitive: **Sinun olisi parasta tehdä se vauhdilla.** (You’d better do it fast.) **Sinun olisi parempi sitoa haava heti.** (You’d better bandage the wound at once.)",
    "**Sinuna** means “as you”, that is, “if I were you”. The verb is in the conditional: **Sinuna en tekisi niin.** (If I were you, I wouldn’t do it.)",
    "**suositella** takes a thing in the partitive (**Suosittelen tätä kirjaa**), a **-maan** form (**Suosittelen lukemaan tuon romaanin**) or a clause, where “that you don’t” contracts to **ettet**: **Suosittelen, ettet syö tuota.**",
    "**ehdottaa** takes an **että** clause. Reported in the past, the suggestion stands in the conditional: **Isäni ehdotti, että menisimme elokuviin.** Made directly, it can stand in the plain present: **ehdotan, että menet elokuviin** (I suggest you go to the cinema)."
   ],
   "ex": [
    [
     "Voi olla, että kannattaa kokeilla.",
     "It might be worth a try."
    ],
    [
     "Sinuna en tekisi niin.",
     "If I were you, I wouldn't do it."
    ],
    [
     "Sinun olisi parasta tehdä se vauhdilla.",
     "You'd better do it fast."
    ],
    [
     "Suosittelen lukemaan tuon romaanin.",
     "I recommend that you read that novel."
    ],
    [
     "Suosittelen, ettet syö tuota.",
     "I'd advise you to not eat that."
    ],
    [
     "Isäni ehdotti, että menisimme elokuviin iltapäivällä.",
     "My father suggested that we go to the movies this afternoon."
    ]
   ],
   "drills": [
    [
     "Say in Finnish, with sinuna: If I were you, I wouldn't do it.",
     [
      "Sinuna en tekisi niin."
     ]
    ],
    [
     "Say in Finnish, with parasta and vauhdilla: You'd better do it fast.",
     [
      "Sinun olisi parasta tehdä se vauhdilla."
     ]
    ],
    [
     "Say in Finnish: I recommend this book.",
     [
      "Suosittelen tätä kirjaa.",
      "Minä suosittelen tätä kirjaa."
     ]
    ],
    [
     "Say in Finnish, with kannattaa: It's not worth discussing.",
     [
      "Siitä ei kannata keskustella."
     ]
    ],
    [
     "Say in Finnish, with the -maan form: I recommend that you read that novel.",
     [
      "Suosittelen lukemaan tuon romaanin."
     ]
    ],
    [
     "Say in Finnish, with lämpimästi: I highly recommend it.",
     [
      "Suosittelen sitä lämpimästi."
     ]
    ]
   ],
   "mistake": [
    "Sinä kannattaisi yrittää.",
    "Sinun kannattaisi yrittää.",
    "The person advised is in the genitive, not the nominative."
   ]
  },
  "dialogue": {
   "title": "Matka Grönlantiin",
   "lines": [
    [
     "A",
     "Haluaisin käydä Grönlannissa ensi kesänä.",
     "I would like to visit Greenland next summer."
    ],
    [
     "B",
     "Suosittelen sitä lämpimästi.",
     "I highly recommend it."
    ],
    [
     "A",
     "Mitä minun kannattaa ottaa mukaan?",
     "What should I take with me?"
    ],
    [
     "B",
     "Tarpeeksi lämmintä vaatetusta. Siellä voi olla kylmä kesälläkin.",
     "Warm enough clothing. It can be cold there even in summer."
    ],
    [
     "A",
     "Onko hotelli parasta varata etukäteen?",
     "Is it best to book the hotel in advance?"
    ],
    [
     "B",
     "Kyllä. Sinuna tekisin sen heti.",
     "Yes. If I were you, I would do it right away."
    ],
    [
     "A",
     "Onko siellä hyttysiä?",
     "Are there mosquitoes there?"
    ],
    [
     "B",
     "On. Ne eivät kanna tauteja, mutta ne voivat olla ärsyttäviä.",
     "Yes. They do not transmit diseases, but they can be irritating."
    ]
   ],
   "qs": [
    {
     "q": "What should A take along?",
     "a": [
      "warm enough clothing",
      "warm clothes"
     ]
    },
    {
     "q": "When should A book the hotel, in B’s opinion?",
     "a": [
      "right away",
      "immediately"
     ]
    },
    {
     "q": "Why are the mosquitoes not dangerous?",
     "a": [
      "they do not transmit diseases",
      "they do not carry diseases"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is planning a first trip to a place you know well. Write an email of advice (80–150 words): recommend the trip, say what to take and what to arrange beforehand, warn about one thing and make one suggestion.",
   "sub": "At least three different ways of advising (kannattaa, olisi parasta, sinuna, suosittelen, ehdotan, että), each with the right form after it, and reasons for the advice.",
   "use": [
    "lämpimästi",
    "etukäteen",
    "sinuna"
   ],
   "model": [
    "Hei Mari! Kuulin, että haluat käydä Grönlannissa ensi kesänä. Suosittelen sitä lämpimästi, sillä luonto on siellä upea. Sinun kannattaa ottaa mukaan tarpeeksi lämpimiä vaatteita, koska siellä voi olla kylmä kesälläkin. Hotelli olisi parasta varata etukäteen. Sinuna tekisin sen heti, koska kesällä matkailijoita on paljon. Silloin kannattaa myös varoa hyttysiä, sillä ne voivat olla todella ärsyttäviä. Jos sinulla on aikaa, ehdotan, että tulet käymään luonani ennen matkaa. Voin näyttää sinulle valokuvia ja lainata hyvän kartan. Kerro, mikä päivä sopii sinulle! Terveisin Anna",
    "The model varies the strength of its advice, from kannattaa to olisi parasta and sinuna, and gives reasons with koska and sillä."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Lyhyt pinna ja viimeinen pisara: idioms in conversation",
  "goal": "Understand and use common idioms, knowing which part is fixed, which part changes, and what a plain paraphrase would be.",
  "can": [
   "Fit the person into an idiom: Tomilla on lyhyt pinna; Vedin häntä nenästä.",
   "Change the object of an idiom under negation: sai potkut, but et saa potkuja.",
   "Replace an idiom with a neutral paraphrase: Menetin malttini; Tom on kärsimätön."
  ],
  "words": [
   [
    "lyhyt pinna",
    "a short temper",
    "phrase"
   ],
   [
    "viimeinen pisara",
    "the last straw (literally the last drop)",
    "phrase"
   ],
   [
    "helppo nakki",
    "a piece of cake",
    "phrase"
   ],
   [
    "kantapään kautta",
    "the hard way (literally by way of the heel)",
    "phrase"
   ],
   [
    "kaksi kärpästä yhdellä iskulla",
    "two birds with one stone (literally two flies with one blow)",
    "phrase"
   ],
   [
    "käydä hermoille",
    "to get on someone’s nerves",
    "phrase"
   ],
   [
    "pitää silmällä",
    "to keep an eye on",
    "phrase"
   ],
   [
    "vetää nenästä",
    "to outwit (literally pull by the nose)",
    "phrase"
   ],
   [
    "saada potkut",
    "to be fired (literally get the kicks)",
    "phrase"
   ],
   [
    "kääntää uusi sivu",
    "to turn over a new leaf (literally turn a new page)",
    "phrase"
   ],
   [
    "helpommin sanottu kuin tehty",
    "easier said than done",
    "phrase"
   ],
   [
    "menettää malttinsa",
    "to lose one’s temper",
    "phrase"
   ],
   [
    "kärsimätön",
    "impatient",
    "adj"
   ],
   [
    "pomo",
    "boss",
    "n"
   ],
   [
    "parhain päin",
    "for the best, all right in the end",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Idioms: the fixed part and the part that changes",
   "summary": "An idiom has a frozen part and a slot for the person: in Pidän sinua silmällä (I’ll be watching you) silmällä never changes, while the verb and the person do.",
   "body": [
    "Many idioms about temper use the possession pattern, with the person in **-lla**: **Tomilla on lyhyt pinna.** (Tom has a short temper.) **Minulla paloi käämit.** (I blew a gasket.) The corpus offers plain equivalents beside them: **Tom on kärsimätön** and **Menetin malttini**. Those are the safer choice when you write to someone you do not know.",
    "In others the person is a partitive object and the body part is frozen: **Pidän sinua silmällä.** (I’ll be watching you.) **Vedin häntä nenästä.** (I outwitted him.) Only the verb and the person change.",
    "In **käydä hermoille** the person can be a possessive suffix: **Sellainen mies käy hermoilleni.** (A man like that gets on my nerves.)",
    "Where the idiom contains a real object, ordinary object rules still apply. **Tom sai potkut** (Tom was fired) has the plural total object, but the negative has the partitive: **Sinä et saa potkuja.** (You won’t be fired.)",
    "Some idioms are whole remarks and stand alone as a reaction: **Se oli viimeinen pisara!** (That’s the last straw!) **Helppo nakki!** (It’s a piece of cake.) **Helpommin sanottu kuin tehty.** (Easier said than done.) The English image often differs: Finnish kills two flies, not two birds, in **Tapoin kaksi kärpästä yhdellä iskulla.**"
   ],
   "ex": [
    [
     "Tomilla on lyhyt pinna.",
     "Tom has a short temper."
    ],
    [
     "Pidän sinua silmällä.",
     "I'll be watching you."
    ],
    [
     "Vedin häntä nenästä.",
     "I outwitted him."
    ],
    [
     "Sellainen mies käy hermoilleni.",
     "A man like that gets on my nerves."
    ],
    [
     "Sinä et saa potkuja.",
     "You won't be fired."
    ],
    [
     "Tapoin kaksi kärpästä yhdellä iskulla.",
     "I killed two birds with one stone."
    ]
   ],
   "drills": [
    [
     "Say it with the idiom with pinna: Tom has a short temper.",
     [
      "Tomilla on lyhyt pinna."
     ]
    ],
    [
     "React with the idiom with pisara: That's the last straw!",
     [
      "Se oli viimeinen pisara!"
     ]
    ],
    [
     "Say it with silmällä, to a friend: I'll be watching you.",
     [
      "Pidän sinua silmällä.",
      "Minä pidän sinua silmällä."
     ]
    ],
    [
     "Reassure a colleague, with potkut: You won't be fired.",
     [
      "Sinä et saa potkuja.",
      "Et saa potkuja."
     ]
    ],
    [
     "React to advice that sounds too simple: It's easier said than done.",
     [
      "Se on helpommin sanottu kuin tehty.",
      "Helpommin sanottu kuin tehty."
     ]
    ],
    [
     "Say the plain version of Minulla paloi käämit, with the verb menettää (two words).",
     [
      "Menetin malttini.",
      "Minä menetin malttini."
     ]
    ]
   ],
   "mistake": [
    "Pidän sinut silmällä.",
    "Pidän sinua silmällä.",
    "In this idiom the person watched is in the partitive."
   ]
  },
  "dialogue": {
   "title": "Tomi sai potkut",
   "lines": [
    [
     "A",
     "Kuulitko, että Tomi sai eilen potkut?",
     "Did you hear that Tom was fired yesterday?"
    ],
    [
     "B",
     "En voi uskoa sitä! Mitä tapahtui?",
     "I can't believe it! What happened?"
    ],
    [
     "A",
     "Meidän pomo menettää helposti malttinsa, ja Tomi tuli taas myöhässä. Se oli viimeinen pisara.",
     "Our boss loses his temper easily, and Tom came late again. That was the last straw."
    ],
    [
     "B",
     "Niin, hänellä on lyhyt pinna. Tomi oppi siis kantapään kautta, että aika on rahaa.",
     "Yes, he has a short temper. So Tom learned the hard way that time is money."
    ],
    [
     "A",
     "Nyt hän sanoo, että hän haluaa kääntää uuden sivun elämässään.",
     "Now he says he wants to turn over a new leaf."
    ],
    [
     "B",
     "Se on helpommin sanottu kuin tehty.",
     "It's easier said than done."
    ],
    [
     "A",
     "Niin on. Eikä uuden työpaikan löytäminen ole mikään helppo nakki.",
     "So it is. And finding a new job is no piece of cake."
    ],
    [
     "B",
     "Toivottavasti kaikki kääntyy parhain päin.",
     "Hopefully everything turns out all right."
    ]
   ],
   "qs": [
    {
     "q": "What was the last straw for the boss?",
     "a": [
      "Tom came late again",
      "Tom was late again"
     ]
    },
    {
     "q": "Does B believe that Tom will easily change? How can you tell?",
     "a": [
      "no, B says it is easier said than done",
      "no, easier said than done"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Ei mikään pyhimys: understatement, doubt and irony",
  "goal": "Recognise and use understatement, polite doubt and ironic questions, and read what a text leaves unsaid.",
  "can": [
   "Express doubt with tuskin: Tuo suunnitelma tuskin toimii.",
   "Deny by understatement or with force: ei ole mikään pyhimys; kaikkea muuta kuin fiksuja.",
   "Reject an accusation with muka: Olenko minä muka koskaan satuttanut sinua?"
  ],
  "words": [
   [
    "tuskin",
    "hardly; unlikely to",
    "adv"
   ],
   [
    "hädin tuskin",
    "barely",
    "adv"
   ],
   [
    "kaikkea muuta kuin",
    "anything but",
    "phrase"
   ],
   [
    "pyhimys",
    "saint",
    "n"
   ],
   [
    "suinkaan",
    "by no means (with a negative)",
    "adv"
   ],
   [
    "lievästi",
    "slightly, mildly",
    "adv"
   ],
   [
    "liioittelet",
    "you exaggerate (liioitella)",
    "v"
   ],
   [
    "vihjaat",
    "you are hinting (vihjata)",
    "v"
   ],
   [
    "antaa vihjeen",
    "to give a hint",
    "phrase"
   ],
   [
    "lukea rivien välistä",
    "to read between the lines",
    "phrase"
   ],
   [
    "huumorintaju",
    "sense of humour",
    "n"
   ],
   [
    "maku",
    "taste",
    "n"
   ],
   [
    "kohtuullinen",
    "reasonable, fair",
    "adj"
   ],
   [
    "laiskuri",
    "lazy person",
    "n"
   ],
   [
    "nero",
    "genius",
    "n"
   ]
  ],
  "grammar": {
   "title": "Saying less than you mean: tuskin, ei mikään, kaikkea muuta kuin, muka",
   "summary": "tuskin turns a statement into polite doubt without any negative verb: Tuo suunnitelma tuskin toimii (That plan is unlikely to work).",
   "body": [
    "**tuskin** already carries the negative idea, so the verb stays affirmative. About a quantity or an ability it means “hardly”: **Tuskin ymmärsin yhtään mitään.** (I hardly understood anything at all.) About what is to come it means “unlikely”: **Tuo suunnitelma tuskin toimii.** As a verdict on someone’s plan it is softer than a flat **ei toimi**.",
    "**ei ole mikään** + noun denies a label and hints at the opposite: **Sami ei ole mikään pyhimys** is literally “Sami is no saint”; the corpus renders it as “Sami is not a choir boy”. The speaker names no fault, and the listener supplies them.",
    "**kaikkea muuta kuin** is blunt by contrast: **Hän on kaikkea muuta kuin herrasmies** (he is everything but a gentleman), **Lehmät ovat kaikkea muuta kuin fiksuja** (cows are anything but bright). **ei suinkaan** also denies with force: **Tom ei ole suinkaan mitenkään varma siitä, että hän voittaa vaalit.** (Tom is by no means sure of winning the election.)",
    "**muka** in a question treats an accusation as absurd. **Olenko minä muka koskaan satuttanut sinua?** (When did I ever hurt you?) expects no answer: the speaker means “never”.",
    "Irony can also sit in a comparison that looks like praise: **Hänellä on enemmän rahaa kuin hyvää makua.** (He has more money than taste.) In such cases **Sinun pitää lukea rivien välistä**: you must read between the lines."
   ],
   "ex": [
    [
     "Tuo suunnitelma tuskin toimii.",
     "That plan is unlikely to work."
    ],
    [
     "Tuskin ymmärsin yhtään mitään.",
     "I hardly understood anything at all."
    ],
    [
     "Sami ei ole mikään pyhimys.",
     "Sami is not a choir boy."
    ],
    [
     "Lehmät ovat kaikkea muuta kuin fiksuja.",
     "Cows are anything but bright."
    ],
    [
     "Olenko minä muka koskaan satuttanut sinua?",
     "When did I ever hurt you?"
    ],
    [
     "Hänellä on enemmän rahaa kuin hyvää makua.",
     "He has more money than taste."
    ]
   ],
   "drills": [
    [
     "Doubt it politely, with tuskin: That plan is unlikely to work.",
     [
      "Tuo suunnitelma tuskin toimii.",
      "Tuo suunnitelma tuskin tulee toimimaan."
     ]
    ],
    [
     "Hint that Sami has his faults, with pyhimys: Sami is no saint.",
     [
      "Sami ei ole mikään pyhimys.",
      "Sami ei ole pyhimys."
     ]
    ],
    [
     "Say bluntly, with kaikkea muuta: He is everything but a gentleman.",
     [
      "Hän on kaikkea muuta kuin herrasmies."
     ]
    ],
    [
     "Reject the accusation, with olenko and muka: When did I ever hurt you?",
     [
      "Olenko minä muka koskaan satuttanut sinua?",
      "Olenko muka koskaan satuttanut sinua?"
     ]
    ],
    [
     "Say in Finnish, with sinun pitää: You must read between the lines.",
     [
      "Sinun pitää lukea rivien välistä."
     ]
    ],
    [
     "Say in Finnish, starting with aina: You're always exaggerating.",
     [
      "Aina sinä liioittelet."
     ]
    ]
   ],
   "mistake": [
    "Tuo suunnitelma ei tuskin toimi.",
    "Tuo suunnitelma tuskin toimii.",
    "tuskin is negative in meaning by itself; the verb stays affirmative."
   ]
  },
  "dialogue": {
   "title": "Mitä sinä oikein vihjaat?",
   "lines": [
    [
     "A",
     "Onko Tomin suunnitelma sinusta hyvä?",
     "Do you think Tom’s plan is good?"
    ],
    [
     "B",
     "Sanoisin, että se on ainakin kiinnostava.",
     "I’d say that it is interesting, at least."
    ],
    [
     "A",
     "Mitä sinä oikein vihjaat?",
     "What are you hinting at?"
    ],
    [
     "B",
     "Tuo suunnitelma tuskin toimii.",
     "That plan is unlikely to work."
    ],
    [
     "A",
     "Aina sinä liioittelet.",
     "You're always exaggerating."
    ],
    [
     "B",
     "Olenko minä muka koskaan ollut väärässä?",
     "When have I ever been wrong?"
    ],
    [
     "A",
     "Tomi on kuitenkin fiksu mies.",
     "Tom is a smart man, though."
    ],
    [
     "B",
     "On kyllä, mutta ei hän mikään nero ole.",
     "He is, but he’s no genius."
    ]
   ],
   "qs": [
    {
     "q": "What does B really mean by calling the plan “interesting, at least”?",
     "a": [
      "that it is not good",
      "B thinks it will not work",
      "that it is unlikely to work"
     ]
    },
    {
     "q": "Does B want an answer to the question with muka?",
     "a": [
      "no",
      "no, B means never"
     ]
    }
   ]
  },
  "text": {
   "title": "Tomin uudelle pomolle",
   "kind": "Letter",
   "paras": [
    [
     "Tomi on työskennellyt meillä kolme vuotta. Hän tulee töihin melkein aina ajallaan, ja hänellä on hyvä huumorintaju.",
     "Tom has worked with us for three years. He almost always comes to work on time, and he has a good sense of humour."
    ],
    [
     "Hän ei ole mikään laiskuri, ja hän valittaa tuskin koskaan. Hänen ranskansa on tosin kaikkea muuta kuin täydellistä, mutta yleensä häntä ymmärretään.",
     "He is no lazybones, and he hardly ever complains. His French, admittedly, is anything but perfect, but usually people understand him."
    ],
    [
     "Kaiken kaikkiaan hän on kohtuullinen työntekijä. Toivottavasti hän pärjää teillä hyvin.",
     "All things considered, he is a reasonable worker. I hope he will do well with you."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer criticise openly?",
     "a": [
      "his French",
      "Tom’s French"
     ]
    },
    {
     "q": "What does “melkein aina ajallaan” quietly admit?",
     "a": [
      "that he is sometimes late",
      "he is sometimes late"
     ]
    },
    {
     "q": "Read between the lines: how warmly does the writer recommend Tom?",
     "a": [
      "not very warmly",
      "not warmly",
      "hardly at all"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Puolet vastanneista: figures, trends and packed noun phrases",
  "goal": "Report survey results and trends precisely, and unpack the participle phrases that Finnish uses to name the group being counted.",
  "can": [
   "Give a share of a group: prosenttia, kolmasosa or suurin osa + elative.",
   "Describe a trend: on kasvanut vuosi vuodelta, on laskussa.",
   "Read and build phrases such as ulkomaille matkustavien japanilaisten määrä."
  ],
  "words": [
   [
    "prosentti",
    "per cent",
    "n"
   ],
   [
    "kyselytutkimus",
    "survey, poll",
    "n"
   ],
   [
    "vastanneista",
    "of those who answered",
    "n"
   ],
   [
    "väkiluku",
    "population",
    "n"
   ],
   [
    "vuosi vuodelta",
    "year by year",
    "phrase"
   ],
   [
    "olla laskussa",
    "to be declining",
    "phrase"
   ],
   [
    "määrä",
    "number, amount",
    "n"
   ],
   [
    "kolmasosa",
    "a third",
    "n"
   ],
   [
    "suurin osa",
    "most, the greater part",
    "phrase"
   ],
   [
    "puolet",
    "half (of something)",
    "n"
   ],
   [
    "kuilu",
    "gap",
    "n"
   ],
   [
    "vastustaa",
    "to oppose",
    "v"
   ],
   [
    "osallistua",
    "to take part",
    "v"
   ],
   [
    "tasavalta",
    "republic",
    "n"
   ],
   [
    "virtaava",
    "flowing",
    "adj"
   ],
   [
    "näkemys",
    "view",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting figures: elative shares and participles that name the group",
   "summary": "Finnish packs “the number of Japanese going overseas” into one phrase: ulkomaille matkustavien japanilaisten määrä.",
   "body": [
    "The whole from which a share is taken stands in the elative, and in these examples the verb after a percentage is singular: **Kahdeksankymmentä prosenttia kommunikaatiosta on non-verbaalista.** The reading text has people as the whole: **29 prosenttia vastanneista on sitä mieltä, että …** (29 per cent of those surveyed believe …).",
    "Trends have their own verbs and phrases: **määrä on kasvanut vuosi vuodelta** (the number has been increasing year by year), **Japanin väkiluku on laskussa** (the Japanese population is shrinking), **Hinnat ovat nousseet** (prices have been rising). The amount of change takes **-lla**: **oli kasvanut 8 prosentilla** (grew by 8 per cent).",
    "A relative clause can be packed in front of its noun. **Nainen, joka vastasi puhelimeen, puhui ranskaa** and **Puhelimeen vastannut nainen puhui ranskaa** are two versions of one sentence. The complement (**puhelimeen**) comes first, then the participle (**vastannut**), then the noun.",
    "Use **-va / -vä** for what someone or something does and **-nut / -nyt** for what they have done: **Kuolleeseenmereen virtaava joki** (a river flowing into the Dead Sea), **puhelimeen vastannut nainen**. The participle takes the case and number of its noun: **matkustavien japanilaisten** is genitive plural twice.",
    "In reports the noun itself is often dropped, and the participle alone names the people: **kyselyyn osallistuneista** (of those in the poll), **vastustavien määrä** (the number of those who oppose). To read such a phrase, find the participle first and ask who does it."
   ],
   "ex": [
    [
     "Ulkomaille matkustavien japanilaisten määrä on kasvanut vuosi vuodelta.",
     "The number of Japanese going overseas has been increasing year by year."
    ],
    [
     "Japanin väkiluku on laskussa.",
     "The Japanese population is shrinking."
    ],
    [
     "Kuilu rikkaiden ja köyhien välillä kasvaa.",
     "The gap between rich and poor is getting wider."
    ],
    [
     "Kahdeksankymmentä prosenttia kommunikaatiosta on non-verbaalista.",
     "Eighty percent of communication is non-verbal."
    ],
    [
     "Puhelimeen vastannut nainen puhui ranskaa.",
     "The woman who answered the phone spoke French."
    ],
    [
     "Jordan on ainoa Kuolleeseenmereen virtaava joki.",
     "The Jordan River is the only river flowing into the Dead Sea."
    ]
   ],
   "drills": [
    [
     "Pack the relative clause in front of the noun: Nainen, joka vastasi puhelimeen, puhui ranskaa.",
     [
      "Puhelimeen vastannut nainen puhui ranskaa."
     ]
    ],
    [
     "Pack the relative clause in front of the noun: Jordan on ainoa joki, joka virtaa Kuolleeseenmereen.",
     [
      "Jordan on ainoa Kuolleeseenmereen virtaava joki."
     ]
    ],
    [
     "Report the trend, with laskussa: The Japanese population is shrinking.",
     [
      "Japanin väkiluku on laskussa."
     ]
    ],
    [
     "Report the trend, with kuilu and kasvaa: The gap between rich and poor is getting wider.",
     [
      "Kuilu rikkaiden ja köyhien välillä kasvaa."
     ]
    ],
    [
     "Say in Finnish, with the perfect of nousta: Prices have been rising.",
     [
      "Hinnat ovat nousseet."
     ]
    ],
    [
     "Say in Finnish, with a participle: The number of Japanese going overseas has been increasing year by year.",
     [
      "Ulkomaille matkustavien japanilaisten määrä on kasvanut vuosi vuodelta."
     ]
    ]
   ],
   "mistake": [
    "Vastannut puhelimeen nainen puhui ranskaa.",
    "Puhelimeen vastannut nainen puhui ranskaa.",
    "What belongs to the participle comes before it, and the participle stands next to its noun."
   ]
  },
  "dialogue": {
   "title": "Kyselyn tulokset",
   "lines": [
    [
     "A",
     "Tulokset ovat nyt täällä. Suurin osa vastanneista on tyytyväisiä työhönsä.",
     "The results are here now. Most of those who answered are satisfied with their work."
    ],
    [
     "B",
     "Kuinka suuri osa?",
     "How large a share?"
    ],
    [
     "A",
     "Lähes kaksi kolmasosaa. Vain kymmenen prosenttia haluaa vaihtaa työpaikkaa.",
     "Nearly two thirds. Only ten per cent want to change jobs."
    ],
    [
     "B",
     "Entä kyselyyn osallistuneiden määrä?",
     "And the number of people who took part in the survey?"
    ],
    [
     "A",
     "Se on laskenut vuosi vuodelta. Tänä vuonna vain puolet vastasi.",
     "It has fallen year by year. This year only half answered."
    ],
    [
     "B",
     "Emme siis tiedä, mitä muut ajattelevat.",
     "So we don’t know what the others think."
    ],
    [
     "A",
     "Niin. Ehkä vain ne vastasivat, jotka pitävät työstään.",
     "Right. Perhaps only those who like their work answered."
    ]
   ],
   "qs": [
    {
     "q": "What share of those who answered are satisfied?",
     "a": [
      "nearly two thirds",
      "almost two thirds"
     ]
    },
    {
     "q": "Why should the result be read with caution?",
     "a": [
      "only half answered",
      "perhaps only those who like their work answered",
      "we do not know what the others think"
     ]
    }
   ]
  },
  "text": {
   "title": "Tuleeko Australiasta tasavalta?",
   "kind": "Article",
   "paras": [
    [
     "Ennen liittovaltion parlamenttivaaleja vuonna 2010 tehtiin 1 400 vastaajan kyselytutkimus. Australian tasavallaksi muuttumista vastustavien määrä oli kasvanut 8 prosentilla vuodesta 2008.",
     "Out of 1,400 people polled prior to the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ],
    [
     "Toimitusministeriön pääministeri Julia Gillard väitti vuoden 2010 liittovaltion parlamenttivaalien kampanjan aikana, että hänen mielestään Australiasta pitäisi tulla tasavalta kuningatar Elisabet II:n hallituskauden päättyessä. 34 prosenttia kyselyyn osallistuneista jakoi hänen näkemyksensä ja halusi kuningatar Elisabeth II:n jäävän Australian viimeiseksi monarkiksi.",
     "Caretaker Prime Minister Julia Gillard claimed during the campaign of the 2010 federal election that she believed Australia should become a republic at the end of Queen Elizabeth II's reign. 34 per cent of those in the poll share this view, wanting Queen Elizabeth II to be Australia's last monarch."
    ],
    [
     "Tutkimuksen ääripäissä 29 prosenttia vastanneista on sitä mieltä, että Australiasta pitäisi tulla tasavalta mahdollisimman pian, ja 31 prosentin mielestä Australiasta ei pitäisi koskaan tulla tasavaltaa.",
     "At the extremes of the poll, 29 per cent of those surveyed believe Australia should become a republic as soon as possible, while 31 per cent believe Australia should never become a republic."
    ]
   ],
   "qs": [
    {
     "q": "By how much had the number of opponents grown since 2008?",
     "a": [
      "8 per cent",
      "by 8 percent"
     ]
    },
    {
     "q": "What did 34 per cent want, sharing Gillard’s view?",
     "a": [
      "Queen Elizabeth II to be Australia’s last monarch",
      "that Queen Elizabeth II should be the last monarch"
     ]
    },
    {
     "q": "What do 31 per cent think?",
     "a": [
      "Australia should never become a republic",
      "never a republic"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Valitettavasti … Onneksi …: stance and cohesion in a text",
  "goal": "Build a text whose sentences hang together, signalling your attitude and referring back without repeating yourself.",
  "can": [
   "Open a sentence with your attitude: valitettavasti, onneksi, ikävä kyllä.",
   "Refer back without repetition: jälkimmäinen, kumpikin, kyseinen, or an adjective alone.",
   "Correct a possible misreading with Kyse ei ole siitä, että …"
  ],
  "words": [
   [
    "ikävä kyllä",
    "unfortunately, sad to say",
    "phrase"
   ],
   [
    "valitettavasti",
    "unfortunately",
    "adv"
   ],
   [
    "onneksi",
    "fortunately, luckily",
    "adv"
   ],
   [
    "toivottavasti",
    "hopefully",
    "adv"
   ],
   [
    "sillä",
    "for, because",
    "conj"
   ],
   [
    "siten",
    "thus, in that way",
    "adv"
   ],
   [
    "kun taas",
    "while, whereas",
    "conj"
   ],
   [
    "jälkimmäiseen",
    "to the latter, on the latter (illative)",
    "adj"
   ],
   [
    "kumpikin",
    "both, each of the two",
    "adj"
   ],
   [
    "kyseinen",
    "the one in question",
    "adj"
   ],
   [
    "kyse ei ole siitä",
    "it's not that, the point is not that",
    "phrase"
   ],
   [
    "sinänsä",
    "per se, as such",
    "adv"
   ],
   [
    "käytännössä",
    "in practice",
    "adv"
   ],
   [
    "kuski",
    "driver (informal)",
    "n"
   ],
   [
    "epäpäteviä",
    "incompetent (partitive plural)",
    "adj"
   ],
   [
    "ennakoida",
    "to anticipate, predict",
    "v"
   ]
  ],
  "grammar": {
   "title": "Cohesion and stance: how sentences refer back and show attitude",
   "summary": "One adverb at the front colours the whole sentence: Valitettavasti raportti on totta (Unfortunately, the report is true).",
   "body": [
    "**Stance first.** An adverb at the front comments on the whole statement: **Valitettavasti raportti on totta.** In the reading text, **Valitettavasti** opens a difficulty and **Onneksi** opens the relief, so the reader knows the direction of the argument before the facts arrive.",
    "**Leave the noun out.** Once the group is named, an adjective can stand for it: **Diplomatiassa on kahdenlaisia ongelmia, pieniä ja isoja. Pienet ratkeavat itsestään, kun taas isoille ei voi tehdä mitään.** The word **ongelmia** is never repeated, and **kun taas** sets the two halves against each other.",
    "**Point back precisely.** **jälkimmäiseen** (from jälkimmäinen, “the latter”) picks out the second of two things: **Tämä artikkeli keskittyy jälkimmäiseen.** (This article is focused on the latter.) **kumpikin** covers both of two: **Minun isäni ja äitini ovat kumpikin opettajia.** **kyseinen** means the one already mentioned: **Minkälaista tutkimusta kyseinen järjestö tekee?**",
    "**Give the reason after the claim.** In every example here the **sillä** clause comes second: **En uskalla ylittää katua Pekingissä, sillä autoilijat eivät kunnioita jalankulkijoita siellä.** A **koska** clause can also open the sentence: **Koska minulla ei ole rahaa, en voi tulla sinne.** In the text, **Siten** starts a new sentence and draws the conclusion.",
    "**Head off a misreading.** **Kyse ei ole siitä, että** rejects an explanation the reader may have in mind. In the attested example the rejected idea is in the conditional: **Kyse ei ole siitä, että inhoaisin kauhuelokuvia sinänsä.** The real reason then follows in the next sentence."
   ],
   "ex": [
    [
     "Valitettavasti raportti on totta.",
     "Unfortunately, the report is true."
    ],
    [
     "Hän on rikas, kun taas hänen vanhempi veljensä on köyhä.",
     "He is rich while his elder brother is poor."
    ],
    [
     "Diplomatiassa on kahdenlaisia ongelmia, pieniä ja isoja. Pienet ratkeavat itsestään, kun taas isoille ei voi tehdä mitään.",
     "In diplomacy there are two kinds of problems: small ones and large ones. The small ones will go away by themselves and the large ones you will not be able to do anything about."
    ],
    [
     "Kyse ei ole siitä, että inhoaisin kauhuelokuvia sinänsä. Minusta monet niistä on vaan tehty huonosti.",
     "It's not that I dislike horror movies per se. I just think many of them are poorly done."
    ],
    [
     "En uskalla ylittää katua Pekingissä, sillä autoilijat eivät kunnioita jalankulkijoita siellä.",
     "I'm afraid to cross the street in Beijing since drivers don't respect pedestrians there."
    ],
    [
     "Käytännössä ne jakautuvat kahteen luokkaan: voit joko työskennellä matkustaessasi tai yrittää rajoittaa kulujasi. Tämä artikkeli keskittyy jälkimmäiseen.",
     "Basically, they fall into two categories: Either work while you travel or try and limit your expenses. This article is focused on the latter."
    ]
   ],
   "drills": [
    [
     "Open with valitettavasti: Unfortunately, the report is true.",
     [
      "Valitettavasti raportti on totta."
     ]
    ],
    [
     "Contrast the brothers, with kun taas: He is rich while his elder brother is poor.",
     [
      "Hän on rikas, kun taas hänen vanhempi veljensä on köyhä."
     ]
    ],
    [
     "Say in Finnish, with jälkimmäiseen: This article is focused on the latter.",
     [
      "Tämä artikkeli keskittyy jälkimmäiseen."
     ]
    ],
    [
     "Say in Finnish, with minkälaista and kyseinen: What kind of research does the organization do?",
     [
      "Minkälaista tutkimusta kyseinen järjestö tekee?"
     ]
    ],
    [
     "Head off a misreading, with kyse and inhota: It's not that I dislike horror movies per se.",
     [
      "Kyse ei ole siitä, että inhoaisin kauhuelokuvia sinänsä."
     ]
    ],
    [
     "Say in Finnish, with toivottavasti and parhain päin: Hopefully everything turns out all right.",
     [
      "Toivottavasti kaikki kääntyy parhain päin."
     ]
    ]
   ],
   "mistake": [
    "Tämä artikkeli keskittyy jälkimmäinen.",
    "Tämä artikkeli keskittyy jälkimmäiseen.",
    "A word that refers back still takes the case its verb asks for; here keskittyy has -een."
   ]
  },
  "dialogue": {
   "title": "Bussi on taas myöhässä",
   "lines": [
    [
     "A",
     "Bussi on taas myöhässä. Ovatko kuskit vain epäpäteviä?",
     "The bus is late again. Are the drivers just incompetent?"
    ],
    [
     "B",
     "Kyse ei ole siitä, että kuskit olisivat huonoja. Autoja on liikaa.",
     "It’s not that the drivers are bad. There are too many cars."
    ],
    [
     "A",
     "Bussi on aina myöhässä, kun taas juna tulee ajallaan.",
     "The bus is always late, whereas the train comes on time."
    ],
    [
     "B",
     "Ikävä kyllä lippu jälkimmäiseen on kallis.",
     "Unfortunately, a ticket for the latter is expensive."
    ],
    [
     "A",
     "Kumpikin on kuitenkin halvempi kuin oma auto.",
     "Both are cheaper than a car of your own, though."
    ],
    [
     "B",
     "Valitettavasti kaikki eivät ajattele niin.",
     "Unfortunately, not everyone thinks so."
    ],
    [
     "A",
     "Toivottavasti asiat muuttuvat.",
     "Hopefully things will change."
    ]
   ],
   "qs": [
    {
     "q": "According to B, what is the real problem?",
     "a": [
      "too many cars",
      "there are too many cars"
     ]
    },
    {
     "q": "What does “jälkimmäiseen” refer to?",
     "a": [
      "the train",
      "train"
     ]
    }
   ]
  },
  "text": {
   "title": "Miksi kaikki valittavat?",
   "kind": "Article",
   "paras": [
    [
     "Kaikki osallistuvat yhteiskuntaan ja käyttävät liikennejärjestelmiä. Melkein kaikki valittavat liikennejärjestelmistä. Kehittyneissä maissa kuulee harvoin yhtä paljon valituksia vedenlaadusta tai sortuvista silloista.",
     "Everyone participates in society and uses transportation systems. Almost everyone complains about transportation systems. In developed countries you seldom hear similar levels of complaints about water quality or bridges falling down."
    ],
    [
     "Miksi liikennejärjestelmät aiheuttavat niin paljon valituksia, miksi ne pettävät päivittäin? Ovatko liikennesuunnittelijat vain epäpäteviä? Vai onko kyse jostakin perustavammanlaatuisesta?",
     "Why do transportation systems engender such complaints, why do they fail on a daily basis? Are transportation engineers just incompetent? Or is something more fundamental going on?"
    ],
    [
     "Liikennevirta on tutkimusta, joka tarkastelee yksittäisten ajajien ja ajoneuvojen liikettä kahden pisteen välillä sekä niiden keskinäisiä vuorovaikutuksia. Valitettavasti liikennevirran tutkiminen on vaikeaa, sillä ajajien käytöstä ei voi ennakoida sataprosenttisella varmuudella.",
     "Traffic Flow is the study of the movement of individual drivers and vehicles between two points and the interactions they make with one another. Unfortunately, studying traffic flow is difficult because driver behavior cannot be predicted with one-hundred percent certainty."
    ],
    [
     "Onneksi kuskit käyttäytyvät suhteellisen yhdenmukaisesti. Siten liikennevirroilla on yleensä kohtalaisen hyvä johdonmukaisuus ja ne voidaan esitellä karkean matemaattisesti.",
     "Fortunately, drivers tend to behave within a reasonably consistent range; thus, traffic streams tend to have some reasonable consistency and can be roughly represented mathematically."
    ]
   ],
   "qs": [
    {
     "q": "What do people in developed countries seldom complain about as much?",
     "a": [
      "water quality and bridges falling down",
      "water quality or bridges"
     ]
    },
    {
     "q": "Why is traffic flow hard to study?",
     "a": [
      "driver behaviour cannot be predicted with certainty",
      "drivers’ behaviour is not fully predictable"
     ]
    },
    {
     "q": "Which two sentence openers turn the argument from bad news to good?",
     "a": [
      "Valitettavasti and Onneksi",
      "valitettavasti, onneksi"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion piece (120–150 words) on a problem in your town, such as traffic, noise or prices. Present the common complaint, reject one wrong explanation, give what you see as the real cause, and end with a way forward.",
   "sub": "Attitude adverbs at the front of at least two sentences, one contrast with kun taas, one backward reference (jälkimmäinen, kumpikin or an adjective without its noun), and kyse ei ole siitä, että + conditional.",
   "use": [
    "kun taas",
    "ikävä kyllä",
    "onneksi"
   ],
   "model": [
    "Melkein kaikki kaupungissamme valittavat liikenteestä, ja ymmärrän heitä hyvin. Aamuisin matka keskustaan kestää joskus melkein tunnin. Bussi on usein myöhässä, kun taas juna tulee yleensä ajallaan. Ikävä kyllä lippu jälkimmäiseen on monille liian kallis. Usein syytetään bussien kuljettajia. Tämä selitys on helppo mutta väärä. Kyse ei ole siitä, että kuljettajat olisivat epäpäteviä, sillä he tekevät parhaansa. Ongelma johtuu siitä, että kaupungissa on liikaa autoja ja bussit seisovat samassa ruuhkassa kuin kaikki muutkin. Valitettavasti uudet tiet eivät auta, jos ne vain tuovat lisää autoja keskustaan. Onneksi asialle voi tehdä jotain. Ensinnäkin bussit tarvitsevat oman kaistan, jotta ne pysyvät aikataulussa. Toiseksi lippujen hintoja pitäisi laskea. Kumpikin maksaa rahaa, mutta niin maksavat ruuhkatkin. Jos bussi on halvempi ja nopeampi kuin oma auto, monet jättävät autonsa mielellään kotiin.",
    "The model rejects the easy explanation with kyse ei ole siitä, että, gives the real cause, uses jälkimmäiseen instead of repeating juna, and kumpikin for the two proposals. The town and its problems are invented for the exercise."
   ]
  }
 }
]);
