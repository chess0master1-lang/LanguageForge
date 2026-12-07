import { advBlock } from './_adv.js';

// Slovak B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SK = advBlock('sk', 30, [
 {
  "level": "A2",
  "title": "Zavolám ti neskôr: phone calls and letters",
  "goal": "Phone someone, leave and give contact details, and write a short note saying you got a letter.",
  "can": [
   "Say who you call or write to with the dative: Zavolaj mi!, Píšem list Márii.",
   "Ask Aké je tvoje telefónne číslo? and give your own number",
   "Say you received a letter with dostať: Včera som dostala tvoj list."
  ],
  "words": [
   [
    "zavolať",
    "to call, to phone",
    "v"
   ],
   [
    "haló",
    "hello (on the phone)",
    "phrase"
   ],
   [
    "telefón",
    "phone",
    "n"
   ],
   [
    "telefónne číslo",
    "phone number",
    "phrase"
   ],
   [
    "list",
    "letter",
    "n"
   ],
   [
    "napísať",
    "to write (down)",
    "v"
   ],
   [
    "poslať",
    "to send",
    "v"
   ],
   [
    "dostať",
    "to get, to receive",
    "v"
   ],
   [
    "emailová adresa",
    "email address",
    "phrase"
   ],
   [
    "obsadené",
    "engaged, busy (of a line)",
    "adj"
   ],
   [
    "neskôr",
    "later",
    "adv"
   ],
   [
    "správy",
    "news",
    "n"
   ]
  ],
  "grammar": {
   "title": "Calling, writing and sending to someone",
   "summary": "The person you phone or write to goes in the dative: Zavolaj mi! means Call me!",
   "body": [
    "To say whom you phone, write to or send something to, Slovak puts that person in the dative case with no preposition: **Zavolaj mi!** (Call me!), **Zavolaj Tomovi!** (Give Tom a call.), **Píšem list Márii.** (I'm writing a letter to Mary.)",
    "The thing you write or send stays in the accusative, so one sentence can carry both: **Píše list svojej matke.** (He's writing his mother a letter.) Here **list** is the thing and **matke** the person. **Tom poslal Márii kyticu ruží.** (Tom sent Mary a bouquet of roses.) works the same way.",
    "The short dative pronouns are **mi** (to me), **ti** (to you), **mu** (to him), **jej** (to her), **vám** (to you, polite or plural) and **im** (to them). They come early in the sentence: **Zavolám ti neskôr.** (I'll call you later.), **Zabudla som im zavolať.** (I forgot to call them.), **Tom jej znova zavolal.** (Tom called her again.)",
    "With the accusative, **zavolať** means to call out for or summon someone: **Zavolaj políciu.** (Ring the police!), **Zavolaj sestričku.** (Call a nurse.) Both can combine: **Mohli by ste mi zavolať taxík?** (Could you call me a taxi?)",
    "**Zavolať** and **napísať** are perfective, so their present forms point to the future: **Zajtra ti zavolám.** (I'm going to call you tomorrow.) To say you received something, use **dostať** with the accusative and **od** for the sender: **Tom dostal list od Márie.** (Tom got a letter from Mary.)"
   ],
   "ex": [
    [
     "Zavolaj mi!",
     "Call me!"
    ],
    [
     "Zavolám ti neskôr.",
     "I'll call you later."
    ],
    [
     "Píšem list Márii.",
     "I'm writing a letter to Mary."
    ],
    [
     "Zabudla som im zavolať.",
     "I forgot to call them."
    ],
    [
     "Tom dostal list od Márie.",
     "Tom got a letter from Mary."
    ],
    [
     "Mohli by ste mi zavolať taxík?",
     "Could you call me a taxi?"
    ]
   ],
   "drills": [
    [
     "Say in Slovak to a friend: Call me!",
     [
      "Zavolaj mi!"
     ]
    ],
    [
     "Say in Slovak to a friend: I'll call you later.",
     [
      "Zavolám ti neskôr."
     ]
    ],
    [
     "Say in Slovak (a woman speaking): I forgot to call them.",
     [
      "Zabudla som im zavolať."
     ]
    ],
    [
     "Say in Slovak: I'm writing a letter to Mary.",
     [
      "Píšem list Márii."
     ]
    ],
    [
     "Ask in Slovak (polite): What's your phone number?",
     [
      "Aké je vaše telefónne číslo?"
     ]
    ],
    [
     "Say in Slovak (a woman, to a friend): I received your letter yesterday.",
     [
      "Včera som dostala tvoj list."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Haló?",
   "lines": [
    [
     "A",
     "Haló?",
     "Hello?"
    ],
    [
     "B",
     "Haló, ja som Tom. Je Mária doma?",
     "Hello, I'm Tom. Is Mary at home?"
    ],
    [
     "A",
     "Mária teraz nie je doma.",
     "Mary isn't at home now."
    ],
    [
     "B",
     "Zavolám jej neskôr.",
     "I'll call her later."
    ],
    [
     "A",
     "Aké je tvoje telefónne číslo?",
     "What's your phone number?"
    ],
    [
     "B",
     "Moje telefónne číslo je 9876 5432.",
     "My telephone number is 9876 5432."
    ],
    [
     "A",
     "Dobre. Zavolá ti neskôr.",
     "OK. She'll call you later."
    ],
    [
     "B",
     "Ďakujem.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Who is not at home?",
     "a": [
      "Mary",
      "Mária"
     ]
    },
    {
     "q": "What does Tom give?",
     "a": [
      "His phone number",
      "his number"
     ]
    }
   ]
  },
  "text": {
   "title": "List od priateľky",
   "kind": "Letter",
   "paras": [
    [
     "Včera som dostala tvoj list. Mám pre teba dobré správy.",
     "I received your letter yesterday. I have good news for you."
    ],
    [
     "Prepáč, zabudla som ti zavolať. Moje telefónne číslo je 9876 5432. Zavolaj mi!",
     "Sorry, I forgot to call you. My telephone number is 9876 5432. Call me!"
    ],
    [
     "Aká je tvoja emailová adresa? Hneď ako tam dorazíš, napíš mi.",
     "What's your email address? Write to me as soon as you get there."
    ]
   ],
   "qs": [
    {
     "q": "When did the writer receive the letter?",
     "a": [
      "Yesterday"
     ]
    },
    {
     "q": "Why does she apologise?",
     "a": [
      "She forgot to call",
      "she didn't call"
     ]
    },
    {
     "q": "What does she ask for?",
     "a": [
      "An email address",
      "the email address"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a friend (6–8 sentences): say that you got their letter, apologise for not calling, give your phone number and ask them to write.",
   "sub": "Mentions the letter with dostať, apologises, gives a phone number, and uses dative pronouns such as ti and mi with zavolať and napísať.",
   "use": [
    "list",
    "neskôr",
    "telefónne číslo"
   ],
   "model": [
    "Ahoj Eva! Včera som dostal tvoj list. Mám pre teba dobré správy: v sobotu prídem k vám do mesta. Prepáč, zabudol som ti zavolať. Celý týždeň som mal veľa práce. Moje telefónne číslo je 9876 5432. Teraz musím ísť na stanicu, ale zavolám ti neskôr. Napíš mi, prosím, kde sa stretneme. Tomáš",
    "The model puts the person in the dative (ti, mi) and the thing in the accusative (tvoj list)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Najprv, potom, nakoniec: telling events in order",
  "goal": "Narrate past events in sequence with najprv, potom, predtým, ako and hneď ako.",
  "can": [
   "Order events with najprv, potom, následne and nakoniec",
   "Join clauses with predtým, ako and hneď ako",
   "Ask Čo sa stalo potom? and keep a story going"
  ],
  "words": [
   [
    "najprv",
    "first, at first",
    "adv"
   ],
   [
    "potom",
    "then, after that",
    "adv"
   ],
   [
    "nakoniec",
    "in the end, eventually",
    "adv"
   ],
   [
    "predtým, ako",
    "before (+ clause)",
    "conj"
   ],
   [
    "hneď ako",
    "as soon as",
    "conj"
   ],
   [
    "krátko nato",
    "shortly after",
    "phrase"
   ],
   [
    "následne",
    "subsequently, then",
    "adv"
   ],
   [
    "odišiel",
    "he left",
    "v"
   ],
   [
    "zabudol",
    "he forgot",
    "v"
   ],
   [
    "batoh",
    "backpack",
    "n"
   ],
   [
    "podal",
    "he handed",
    "v"
   ],
   [
    "začalo pršať",
    "it started raining",
    "phrase"
   ],
   [
    "hanblivý",
    "shy",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Putting past events in order",
   "summary": "Najprv, potom and nakoniec put events in order: Najprv bol hanblivý. means He was shy at first.",
   "body": [
    "**Najprv** (first, at first) opens a story or the first step: **Najprv bol hanblivý.** (He was shy at first.) **Potom** (then, after that) moves to the next event: **Choďte rovno, potom zahnite doprava.** (Go straight, then turn right.) To ask what came next, say **Čo sa stalo potom?** or simply **A potom?**",
    "Inside one sentence, join two past actions with **a potom**: **Tomáš nalial mlieko do pohára a potom ho podal Márii.** (Tom poured milk into the glass and then handed it to Mary.) Across sentences, **následne** (subsequently) and **krátko nato** (shortly after) do the same job: **Krátko nato sa vzali.** (Shortly after, they were married.)",
    "To place one event before another, use **predtým, ako** with a clause: **Tom zložil papier na polovicu predtým, ako ho podal Márii.** (Tom folded the paper in half before handing it to Mary.) For an event that follows immediately, use **hneď ako**: **Hneď ako sme prišli domov, začalo pršať.** (It started raining as soon as we got home.) A comma separates the two clauses.",
    "**Nakoniec** (in the end, eventually) closes the sequence: **Vždycky som vedel, že sa to nakoniec stane.** (I always knew it would happen eventually.) The events of a story are usually completed actions, so perfective past forms such as **odišiel**, **uvedomil** and **zabudol** carry the chain: **Potom som odišiel, ale následne som si uvedomil, že som si zabudol batoh v ich dome.**"
   ],
   "ex": [
    [
     "Najprv bol hanblivý.",
     "He was shy at first."
    ],
    [
     "Tomáš nalial mlieko do pohára a potom ho podal Márii.",
     "Tom poured milk into the glass and then handed it to Mary."
    ],
    [
     "Hneď ako sme prišli domov, začalo pršať.",
     "It started raining as soon as we got home."
    ],
    [
     "Krátko nato sa vzali.",
     "Shortly after, they were married."
    ],
    [
     "Tom zložil papier na polovicu predtým, ako ho podal Márii.",
     "Tom folded the paper in half before handing it to Mary."
    ],
    [
     "Potom som odišiel, ale následne som si uvedomil, že som si zabudol batoh v ich dome.",
     "After that, I left, but then I realized that I forgot my backpack at their house."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: He was shy at first.",
     [
      "Najprv bol hanblivý."
     ]
    ],
    [
     "Ask in Slovak: What happened after that?",
     [
      "Čo sa stalo potom?"
     ]
    ],
    [
     "Say in Slovak: It started raining as soon as we got home.",
     [
      "Hneď ako sme prišli domov, začalo pršať."
     ]
    ],
    [
     "Say in Slovak: Shortly after, they were married.",
     [
      "Krátko nato sa vzali."
     ]
    ],
    [
     "Say in Slovak (polite): Go straight, then turn right.",
     [
      "Choďte rovno, potom zahnite doprava."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Zabudnutý batoh",
   "lines": [
    [
     "A",
     "Čo si robil včera večer?",
     "What did you do yesterday evening?"
    ],
    [
     "B",
     "Bol som u priateľov.",
     "I was at my friends' place."
    ],
    [
     "A",
     "A potom?",
     "And then?"
    ],
    [
     "B",
     "Potom som odišiel, ale následne som si uvedomil, že som si zabudol batoh v ich dome.",
     "After that, I left, but then I realized that I forgot my backpack at their house."
    ],
    [
     "A",
     "Čo sa stalo potom?",
     "What happened after that?"
    ],
    [
     "B",
     "Hneď ako som prišiel domov, začalo pršať.",
     "It started raining as soon as I got home."
    ],
    [
     "A",
     "Nakoniec si teda mal šťastie.",
     "So you were lucky in the end."
    ]
   ],
   "qs": [
    {
     "q": "Where was B yesterday evening?",
     "a": [
      "At friends'",
      "at his friends' place",
      "with friends"
     ]
    },
    {
     "q": "What did B forget?",
     "a": [
      "His backpack",
      "a backpack"
     ]
    },
    {
     "q": "What happened when B got home?",
     "a": [
      "It started raining",
      "it began to rain"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom a Mária",
   "kind": "Story",
   "paras": [
    [
     "Tom stretol Máriu v knižnici. Najprv bol hanblivý.",
     "Tom met Mary in the library. At first he was shy."
    ],
    [
     "Potom jej napísal list. Mária mu zavolala a stretli sa.",
     "Then he wrote her a letter. Mary called him and they met."
    ],
    [
     "Krátko nato sa vzali. Vždycky som vedel, že sa to nakoniec stane.",
     "Shortly after, they were married. I always knew it would happen eventually."
    ]
   ],
   "qs": [
    {
     "q": "Where did Tom meet Mary?",
     "a": [
      "In the library",
      "at the library"
     ]
    },
    {
     "q": "How was Tom at first?",
     "a": [
      "Shy"
     ]
    },
    {
     "q": "What happened shortly after they met?",
     "a": [
      "They got married",
      "they were married"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Musím, nemusíš, nesmieš: obligation and advice",
  "goal": "Say what someone must, need not, must not and should do.",
  "can": [
   "Use musieť for obligation and nemusieť for no need: Nemusíš zostať.",
   "Forbid with nesmieť and ask permission with smieť",
   "Give advice with mal by / mala by / mali by"
  ],
  "words": [
   [
    "musieť",
    "to have to, must",
    "v"
   ],
   [
    "nemusíš",
    "you don't have to",
    "v"
   ],
   [
    "nesmieš",
    "you mustn't, you may not",
    "v"
   ],
   [
    "smiem",
    "may I, I may",
    "v"
   ],
   [
    "mal by si",
    "you should (to a man)",
    "phrase"
   ],
   [
    "opatrní",
    "careful (plural)",
    "adj"
   ],
   [
    "ostať",
    "to stay",
    "v"
   ],
   [
    "zostať",
    "to stay, to remain",
    "v"
   ],
   [
    "prestať",
    "to stop",
    "v"
   ],
   [
    "fajčiť",
    "to smoke",
    "v"
   ],
   [
    "dokončiť",
    "to finish",
    "v"
   ],
   [
    "posteli",
    "bed (in bed)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Must, don't have to, mustn't and should",
   "summary": "Nemusíš means you don't have to, while nesmieš means you mustn't: Nemusíš zostať. means You don't have to stay.",
   "body": [
    "**Musieť** + infinitive expresses obligation: **Musíme ísť.** (We have to go.), **Musím ísť?** (Do I have to go?). The present forms are **musím, musíš, musí, musíme, musíte**, as in **Musíš sa viac učiť.** (You must study more.)",
    "With **ne-**, **nemusieť** says only that there is no need; it forbids nothing: **Nemusíš zostať.** (You don't have to stay.), **Nemusíte tam ísť, ak nechcete.** (You don't have to go there if you don't want to.), **Nemusíš mi ďakovať.** (You don't need to thank me.)",
    "To forbid, use **nesmieť**: **Tu nesmieš ostať.** (You can't stay here.), **Učiteľ sa nesmie smiať na žiakovi, ktorý urobil chybu.** (A teacher must not laugh about a pupil who has made a mistake.) The positive **smieť** asks permission politely: **Smiem sa ťa spýtať na tvoj vek?** (Might I ask your age?)",
    "Advice uses the conditional of **mať**: **mal by**, **mala by**, **mali by** + infinitive means should. **Mal by si prestať fajčiť.** (You ought to stop smoking.), **Mali by sme byť opatrní.** (We should be careful.) The form agrees with the person advised: **Mala by si ísť.** (You should go) is said to a woman."
   ],
   "ex": [
    [
     "Musíme ísť.",
     "We have to go."
    ],
    [
     "Nemusíš zostať.",
     "You don't have to stay."
    ],
    [
     "Tu nesmiete ostať.",
     "You can't stay here."
    ],
    [
     "Smiem ti zavolať znova?",
     "May I call on you again?"
    ],
    [
     "Mal by si prestať fajčiť.",
     "You ought to stop smoking."
    ],
    [
     "Mali by sme byť opatrní.",
     "We should be careful."
    ]
   ],
   "drills": [
    [
     "Say in Slovak: We have to go.",
     [
      "Musíme ísť."
     ]
    ],
    [
     "Say in Slovak to a friend: You don't have to stay.",
     [
      "Nemusíš zostať."
     ]
    ],
    [
     "Say in Slovak to a friend: You can't stay here.",
     [
      "Tu nesmieš ostať."
     ]
    ],
    [
     "Say in Slovak to a man: You ought to stop smoking.",
     [
      "Mal by si prestať fajčiť."
     ]
    ],
    [
     "Say in Slovak: We should be careful.",
     [
      "Mali by sme byť opatrní."
     ]
    ],
    [
     "Say in Slovak to a friend: You don't need to thank me.",
     [
      "Nemusíš mi ďakovať."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Mal by si byť v posteli",
   "lines": [
    [
     "A",
     "Mal by si byť v posteli.",
     "You should be in bed."
    ],
    [
     "B",
     "Ale musím dokončiť túto prácu.",
     "But I have to finish this job."
    ],
    [
     "A",
     "Nemusíš. Tom ti pomôže.",
     "You don't have to. Tom will help you."
    ],
    [
     "B",
     "Dobre. Smiem tu fajčiť?",
     "OK. May I smoke here?"
    ],
    [
     "A",
     "Nie, tu nesmieš fajčiť. Mal by si prestať fajčiť.",
     "No, you mustn't smoke here. You ought to stop smoking."
    ],
    [
     "B",
     "Viem, máš pravdu.",
     "I know, you're right."
    ]
   ],
   "qs": [
    {
     "q": "Where should B be?",
     "a": [
      "In bed"
     ]
    },
    {
     "q": "Who will help B finish the work?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What advice does A give about smoking?",
     "a": [
      "To stop smoking",
      "stop smoking"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Už si niekedy…? Experiences and results",
  "goal": "Ask and talk about experiences and results with už, ešte, niekedy and nikdy predtým.",
  "can": [
   "Ask about experience: Už si niekedy videl veľrybu?",
   "Say already and not yet: Už som pripravil raňajky., Ešte nie som pripravený.",
   "Say no longer and never before: Už si ho nepamätám., Nikdy predtým sa nestretli."
  ],
  "words": [
   [
    "niekedy",
    "ever (in questions)",
    "adv"
   ],
   [
    "ešte nie",
    "not yet",
    "phrase"
   ],
   [
    "nikdy predtým",
    "never before",
    "phrase"
   ],
   [
    "navštíviť",
    "to visit",
    "v"
   ],
   [
    "veľryba",
    "whale",
    "n"
   ],
   [
    "mätový čaj",
    "mint tea",
    "phrase"
   ],
   [
    "pripravený",
    "ready (masculine)",
    "adj"
   ],
   [
    "raňajky",
    "breakfast",
    "n"
   ],
   [
    "nepamätám",
    "I don't remember",
    "v"
   ],
   [
    "zaplatil",
    "he paid",
    "v"
   ],
   [
    "skúšal",
    "he tried",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences: už, ešte, niekedy, nikdy predtým",
   "summary": "Už si niekedy…? asks about experience: Už si niekedy videl veľrybu? means Have you ever seen a whale?",
   "body": [
    "Where English uses have done, the attested Slovak sentences use the ordinary past tense, and small adverbs carry the meaning. **Niekedy** in a past question means ever: **Boli ste niekedy v Mexiku?** (Have you ever been to Mexico?), **Pil si niekedy mrkvovú šťavu?** (Have you ever drunk carrot juice?) **Už** can stand in front: **Už si niekedy videl veľrybu?** (Have you ever seen a whale?)",
    "**Už** + past means already: **Už som pripravil raňajky.** (I've already prepared breakfast.), **Už si zaplatil.** (You've paid already.) In a question it means yet: **Už si jedla?** (Have you eaten yet?)",
    "**Ešte** + negative means not yet: **Ešte som nezavrel dvere.** (I haven't closed the door yet.), **Ešte nie som pripravený.** (I am not ready yet.) **Ešte som neurobil všetko, čo musím.** (I haven't done everything I need to do yet.)",
    "**Už** + negative means no longer: **Už si ho nepamätám.** (I no longer remember him.) For never, use **nikdy** with a negative verb, and **nikdy predtým** for never before: **Nikdy predtým som nehral tú hru.** (I'd never played that game before.), **Nikdy predtým sa nestretli.** (They have never met before.)"
   ],
   "ex": [
    [
     "Už si niekedy videl veľrybu?",
     "Have you ever seen a whale?"
    ],
    [
     "Boli ste niekedy v Mexiku?",
     "Have you ever been to Mexico?"
    ],
    [
     "Už som pripravil raňajky.",
     "I've already prepared breakfast."
    ],
    [
     "Ešte som nezavrel dvere.",
     "I haven't closed the door yet."
    ],
    [
     "Už si ho nepamätám.",
     "I no longer remember him."
    ],
    [
     "Nikdy predtým sa nestretli.",
     "They have never met before."
    ]
   ],
   "drills": [
    [
     "Ask a male friend in Slovak: Have you ever seen a whale?",
     [
      "Už si niekedy videl veľrybu?"
     ]
    ],
    [
     "Ask in Slovak (polite): Have you ever been to Mexico?",
     [
      "Boli ste niekedy v Mexiku?"
     ]
    ],
    [
     "Say in Slovak (a man): I've already prepared breakfast.",
     [
      "Už som pripravil raňajky."
     ]
    ],
    [
     "Say in Slovak (a man): I am not ready yet.",
     [
      "Ešte nie som pripravený."
     ]
    ],
    [
     "Say in Slovak: I no longer remember him.",
     [
      "Už si ho nepamätám.",
      "Už si naňho nepamätám.",
      "Už si na neho nepamätám."
     ]
    ],
    [
     "Say in Slovak: They have never met before.",
     [
      "Nikdy predtým sa nestretli."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bola si niekedy v Mexiku?",
   "lines": [
    [
     "A",
     "Bola si niekedy v Mexiku?",
     "Have you ever been to Mexico?"
    ],
    [
     "B",
     "Ešte nie. A ty?",
     "Not yet. And you?"
    ],
    [
     "A",
     "Áno, bol som tam.",
     "Yes, I've been there."
    ],
    [
     "B",
     "Videl si niekedy veľrybu?",
     "Have you ever seen a whale?"
    ],
    [
     "A",
     "Nie, nikdy som nevidel veľrybu.",
     "No, I've never seen a whale."
    ],
    [
     "B",
     "Ani ja.",
     "Neither have I."
    ]
   ],
   "qs": [
    {
     "q": "Has B been to Mexico?",
     "a": [
      "Not yet",
      "no"
     ]
    },
    {
     "q": "Has A ever seen a whale?",
     "a": [
      "No",
      "never"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80-150 words about your experiences: things you have already done, things you have not done yet, and something you had never done before. End with a question to a friend.",
   "sub": "Uses už and ešte with the past tense, nikdy predtým with a negative verb, and a question with niekedy.",
   "use": [
    "nikdy predtým",
    "mätový čaj",
    "niekedy"
   ],
   "model": [
    "Rád cestujem a skúšam nové veci. Už som navštívil Kjóto, ale v Mexiku som ešte nebol. V Kjóte som býval u priateľa a každý večer sme hrali jednu starú hru. Nikdy predtým som ju nehral, a preto som vždy prehral. Minulý mesiac som v malej kaviarni prvýkrát skúšal mätový čaj. Bol veľmi sladký, ale naozaj dobrý. Teraz ho pijem každé ráno. Niektoré veci ma ešte len čakajú. Ešte som nevidel more v zime a veľrybu som videl iba v televízii. Budúci rok by som chcel ísť na Island. A čo ty? Už si niekedy videl veľrybu?",
    "The model contrasts už (already) with ešte + negative (not yet) and ends with an experience question using niekedy."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ak bude pršať: real conditions",
  "goal": "Talk about real conditions and their results with ak and the future tense.",
  "can": [
   "Use ak + future for future conditions: Ak bude pršať, Tom nepríde.",
   "Use ak + present for general cases: Môžeš ísť domov, ak chceš.",
   "Tell real ak apart from unreal ak by"
  ],
  "words": [
   [
    "ak",
    "if",
    "conj"
   ],
   [
    "pršať",
    "to rain",
    "v"
   ],
   [
    "šťastie",
    "luck",
    "n"
   ],
   [
    "včas",
    "on time",
    "adv"
   ],
   [
    "daj mi vedieť",
    "let me know",
    "phrase"
   ],
   [
    "potrebovať",
    "to need",
    "v"
   ],
   [
    "pomoc",
    "help",
    "n"
   ],
   [
    "nepríde",
    "he won't come",
    "v"
   ],
   [
    "prídem",
    "I'll come, I'll arrive",
    "v"
   ],
   [
    "pôjdem",
    "I'll go",
    "v"
   ],
   [
    "odchádzame",
    "we're leaving",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with ak",
   "summary": "Ak + future describes a real possibility: Ak bude pršať, Tom nepríde. means Tom won't come if it rains.",
   "body": [
    "**Ak** (if) introduces a condition that can really happen. When the condition lies in the future, Slovak puts the verb of the if-clause in the future tense, unlike English: **Ak bude pršať, Tom nepríde.** (Tom won't come if it rains.), **Ak budem mať šťastie, prídem včas.** (If I'm lucky, I will arrive on time.)",
    "Verbs such as **prísť** and **ísť** use their simple future forms on both sides: **Ak pôjde do Austrálie Tom, pôjdem aj ja.** (If Tom goes to Australia, so will I.), **Ak prídete vy, prídeme i my.** (If you come, we will come as well.)",
    "For general cases and present wishes, the present tense follows **ak**: **Môžeš ísť domov, ak chceš.** (You can go home if you like.), **Ak mi neveríš, choď sa pozrieť sám.** (If you don't believe me, go see for yourself.) The main clause may be an imperative: **Daj mi vedieť, ak budeš potrebovať moju pomoc.** (Let me know if you need my help.)",
    "The if-clause can come first or second; a comma always separates the clauses. Compare **ak by** with a past form, which makes the condition unreal, like **keby**: **Ak by som mala peniaze, kúpila by som ti to.** (If I had money, I'd buy that for you.)"
   ],
   "ex": [
    [
     "Ak bude pršať, Tom nepríde.",
     "Tom won't come if it rains."
    ],
    [
     "Ak budem mať šťastie, prídem včas.",
     "If I'm lucky, I will arrive on time."
    ],
    [
     "Ak prídete vy, prídeme i my.",
     "If you come, we will come as well."
    ],
    [
     "Môžeš ísť domov, ak chceš.",
     "You can go home if you like."
    ],
    [
     "Daj mi vedieť, ak budeš potrebovať moju pomoc.",
     "Let me know if you need my help."
    ]
   ],
   "drills": [
    [
     "Say in Slovak, starting with the if-clause: Tom won't come if it rains.",
     [
      "Ak bude pršať, Tom nepríde."
     ]
    ],
    [
     "Say in Slovak: If I'm lucky, I will arrive on time.",
     [
      "Ak budem mať šťastie, prídem včas.",
      "Ak budem mať šťastie, prídem načas."
     ]
    ],
    [
     "Say in Slovak to a friend: You can go home if you like.",
     [
      "Môžeš ísť domov, ak chceš."
     ]
    ],
    [
     "Say in Slovak to a friend: Let me know if you need my help.",
     [
      "Daj mi vedieť, ak budeš potrebovať moju pomoc."
     ]
    ],
    [
     "Say in Slovak (polite): If you come, we will come as well.",
     [
      "Ak prídete vy, prídeme i my."
     ]
    ],
    [
     "Ask in Slovak: What if Tom doesn't come back?",
     [
      "Čo, ak sa Tom nevráti?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ak pôjde Tom",
   "lines": [
    [
     "A",
     "Zajtra odchádzame. Pôjdeš s nami?",
     "We're leaving tomorrow. Will you go with us?"
    ],
    [
     "B",
     "Ak pôjde Tom, pôjdem aj ja.",
     "If Tom goes, so will I."
    ],
    [
     "A",
     "Ak bude pršať, Tom nepríde.",
     "Tom won't come if it rains."
    ],
    [
     "B",
     "A ak nebude pršať?",
     "And if it doesn't rain?"
    ],
    [
     "A",
     "Potom príde aj on.",
     "Then he will come too."
    ],
    [
     "B",
     "Dobre. Zavolám ti zajtra.",
     "OK. I'll call you tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "On what condition will B go?",
     "a": [
      "If Tom goes",
      "if Tom comes"
     ]
    },
    {
     "q": "What could stop Tom from coming?",
     "a": [
      "Rain",
      "if it rains"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "To Tom rozbil okno: emphasis and focus",
  "goal": "Single out who did something with to …, bol to …, kto and word order.",
  "can": [
   "Focus the doer with fronted to: To Tom rozbil okno.",
   "Build clefts with bol to …, kto and to nebol …, kto",
   "Use word order and stressed pronouns for contrast: Plače Tom., Ja som mu to nepovedal."
  ],
  "words": [
   [
    "rozbil",
    "he broke",
    "v"
   ],
   [
    "vázu",
    "vase (object form)",
    "n"
   ],
   [
    "zachránil",
    "he saved",
    "v"
   ],
   [
    "zasadil",
    "he planted",
    "v"
   ],
   [
    "plače",
    "is crying",
    "v"
   ],
   [
    "zavrel",
    "he closed",
    "v"
   ],
   [
    "neurobil",
    "he didn't do",
    "v"
   ],
   [
    "biedny",
    "poor, wretched",
    "adj"
   ],
   [
    "zrazu",
    "suddenly",
    "adv"
   ],
   [
    "svetlá",
    "lights",
    "n"
   ],
   [
    "zhasli",
    "went out (of lights)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Emphasis, focus and clefts",
   "summary": "Fronted to singles out who did something: To Tom rozbil okno. means Tom's the one who broke the window.",
   "body": [
    "Slovak word order is flexible, and the element in focus tends to come last. Placing the subject after the verb puts it in focus: **Plače Tom.** is glossed Tom is the one who's crying.",
    "A short way to single out the doer is to begin with **To** and the person: **To Tom rozbil okno.** (Tom's the one who broke the window.), **To ja som ťa zachránil.** (I'm the one who saved you.) The same pattern makes a question: **To ty si zavrel dvere?** (Were you the one who closed the door?)",
    "The fuller cleft is **bol to …, kto …** (it was … who …): **Bol to on, kto rozbil vázu.** (It was him who broke the vase.) In the negative: **To nebol Tom, kto zasadil tieto stromy.** (Tom isn't the one who planted these trees.)",
    "Subject pronouns are often left out, as in **Odpovedala som.** (I answered.), so using one adds contrast: **Ja som mu to nepovedal.** (I'm not the one who told him.) In general statements, **ten, kto** (the one who) carries the focus: **Biedny nie je ten, ktorý má príliš málo, ale ten, kto chce príliš veľa.** (Poor is not the one who has too little, but the one who wants too much.)"
   ],
   "ex": [
    [
     "To Tom rozbil okno.",
     "Tom's the one who broke the window."
    ],
    [
     "To ja som ťa zachránil.",
     "I'm the one who saved you."
    ],
    [
     "Bol to on, kto rozbil vázu.",
     "It was him who broke the vase."
    ],
    [
     "To nebol Tom, kto zasadil tieto stromy.",
     "Tom isn't the one who planted these trees."
    ],
    [
     "To vy ste mi povedali, že to nemám robiť.",
     "You were the one that told me not to do that."
    ],
    [
     "Plače Tom.",
     "Tom is the one who's crying."
    ]
   ],
   "drills": [
    [
     "Say in Slovak, singling Tom out with to: Tom's the one who broke the window.",
     [
      "To Tom rozbil okno."
     ]
    ],
    [
     "Say in Slovak (a man, to a friend): I'm the one who saved you.",
     [
      "To ja som ťa zachránil."
     ]
    ],
    [
     "Say in Slovak with bol to: It was him who broke the vase.",
     [
      "Bol to on, kto rozbil vázu."
     ]
    ],
    [
     "Ask a male friend in Slovak: Were you the one who closed the door?",
     [
      "To ty si zavrel dvere?"
     ]
    ],
    [
     "Say in Slovak: Tom isn't the one who planted these trees.",
     [
      "To nebol Tom, kto zasadil tieto stromy."
     ]
    ],
    [
     "Say in Slovak (a man): I'm not the one who told him.",
     [
      "Ja som mu to nepovedal."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kto rozbil vázu?",
   "lines": [
    [
     "A",
     "Kto rozbil vázu?",
     "Who broke the vase?"
    ],
    [
     "B",
     "Ja som to neurobil.",
     "I'm not the one who did it."
    ],
    [
     "A",
     "To Tom rozbil vázu?",
     "Was it Tom who broke the vase?"
    ],
    [
     "B",
     "Nie, to nebol Tom.",
     "No, it wasn't Tom."
    ],
    [
     "A",
     "Tak kto?",
     "So who?"
    ],
    [
     "B",
     "Bola to mačka.",
     "It was the cat."
    ]
   ],
   "qs": [
    {
     "q": "Whom does A suspect?",
     "a": [
      "Tom",
      "B and then Tom"
     ]
    },
    {
     "q": "Who broke the vase, according to B?",
     "a": [
      "The cat",
      "the cat did"
     ]
    }
   ]
  },
  "text": {
   "title": "Kto rozbil okno?",
   "kind": "Story",
   "paras": [
    [
     "Zrazu všetky svetlá zhasli. Potom niekto rozbil okno.",
     "All of a sudden, all the lights went out. Then someone broke the window."
    ],
    [
     "„To ty si rozbil okno?“ pýtala sa mama. „Nie, ja som to neurobil,“ povedal Tom.",
     "\"Were you the one who broke the window?\" Mum asked. \"No, I'm not the one who did it,\" said Tom."
    ],
    [
     "Ráno bolo všetko jasné. Nebol to Tom, kto rozbil okno. Bol to vietor.",
     "In the morning everything was clear. It wasn't Tom who broke the window. It was the wind."
    ]
   ],
   "qs": [
    {
     "q": "What happened first?",
     "a": [
      "The lights went out",
      "all the lights went out"
     ]
    },
    {
     "q": "Whom did Mum ask?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What really broke the window?",
     "a": [
      "The wind",
      "the wind did"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80-150 words about a small accident at home in which someone was wrongly blamed. Use clefts and fronted to to say who did and who did not do it.",
   "sub": "Narrates the accident, reports the wrong accusation with a cleft, denies with a stressed pronoun and reveals the real cause with bol to or bola to.",
   "use": [
    "rozbil",
    "zrazu",
    "neurobil"
   ],
   "model": [
    "V nedeľu večer sme boli v kuchyni a rozprávali sme sa. Zrazu všetky svetlá zhasli a vedľa v izbe niečo spadlo na zem. Keď sa svetlo vrátilo, mamina obľúbená váza bola rozbitá. „To Tom rozbil vázu!“ povedala mama, lebo iba Tom nebol s nami pri stole. „Ja som to neurobil,“ odpovedal Tom. „Ja som bol celý čas v kúpeľni.“ Nikto mu neveril, veď minulý týždeň to bol on, kto rozbil okno. Potom si otec všimol na podlahe mokré stopy. Viedli k posteli, na ktorej sedela naša mačka. Nebol to Tom, kto rozbil vázu. Bola to mačka! Mama sa Tomovi ospravedlnila a mačka nedostala večeru.",
    "The model moves from a fronted to to a full cleft and uses a stressed ja for the denial."
   ]
  }
 }
]);
