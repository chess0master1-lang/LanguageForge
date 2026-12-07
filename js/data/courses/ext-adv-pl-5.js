import { advBlock } from './_adv.js';

// Polish B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PL_5 = advBlock('pl', 54, [
 {
  "level": "A2",
  "title": "Formal and informal on the phone: Proszę zaczekać or Zaczekaj",
  "goal": "Answer the phone, ask someone to wait and say thank you in the right form for a stranger and for a friend, even within one call.",
  "can": [
   "I can ask a stranger to wait with Proszę zaczekać and a friend with Zaczekaj.",
   "I can thank a man I do not know with Dziękuję, że Pan zadzwonił and ask a friend Dlaczego do mnie nie zadzwoniłeś?",
   "I can switch between panią, pana and cię: Miło mi panią poznać, Miło mi cię poznać."
  ],
  "words": [
   [
    "telefon",
    "telephone; phone call",
    "n"
   ],
   [
    "numer telefonu",
    "phone number",
    "phrase"
   ],
   [
    "komórka",
    "mobile phone",
    "n"
   ],
   [
    "zadzwonić",
    "to call, to phone (once)",
    "v"
   ],
   [
    "odebrać",
    "to answer (the phone); to pick up",
    "v"
   ],
   [
    "rozmawiać",
    "to talk, to speak with someone",
    "v"
   ],
   [
    "zaczekać",
    "to wait",
    "v"
   ],
   [
    "chwila",
    "moment, while",
    "n"
   ],
   [
    "zapisać",
    "to write down",
    "v"
   ],
   [
    "później",
    "later",
    "adv"
   ],
   [
    "głos",
    "voice",
    "n"
   ],
   [
    "zapomnieć",
    "to forget",
    "v"
   ],
   [
    "poznać",
    "to get to know, to meet for the first time",
    "v"
   ]
  ],
  "grammar": {
   "title": "On the phone: formal and informal forms side by side",
   "summary": "The same message has two forms: Proszę zaczekać means “Please wait” to a stranger, Zaczekaj means “Wait” to a friend.",
   "body": [
    "To ask a stranger to do something, use **proszę** and the infinitive: **Proszę zaczekać.** To a friend use the imperative: **Zaczekaj.** Adding proszę to an imperative makes it nicer, but not formal: **Poczekaj, proszę.** is still something you say to a person you call ty.",
    "In the past tense the formal verb has the he or she form. To a man you do not know: **Dziękuję, że Pan zadzwonił.** To a woman the verb changes to **zadzwoniła**, with **pani**. To a male friend the verb ends in **-łeś** and you need no pan: **Dlaczego do mnie nie zadzwoniłeś?**",
    "The word for “you” changes too. To a man: **Miło mi pana poznać.** To a woman: **Miło mi panią poznać.** To a friend’s friend of your own age: **Miło mi cię poznać.** After **do**, a friend is **ciebie**: **Kiedy mogę do ciebie zadzwonić?**",
    "Some phone sentences have no “you” in them, so they fit everyone: **Witam, czy mogę rozmawiać z Tomem?**, **Przepraszam, nie usłyszałam.** (a woman speaking), **Dziękuję za telefon.** One call may bring you a stranger and then a friend. Change the form when the person changes."
   ],
   "ex": [
    [
     "Proszę zaczekać.",
     "Please wait. (to a stranger)"
    ],
    [
     "Zaczekaj.",
     "Wait. (to a friend)"
    ],
    [
     "Dziękuję, że Pan zadzwonił.",
     "Thank you for calling. (to a man, formal)"
    ],
    [
     "Dlaczego do mnie nie zadzwoniłeś?",
     "Why didn’t you call me? (to a male friend)"
    ],
    [
     "Miło mi panią poznać.",
     "Pleased to meet you. (to a woman, formal)"
    ],
    [
     "Miło mi cię poznać.",
     "Pleased to meet you. (informal)"
    ]
   ],
   "drills": [
    [
     "Say to a friend, in one word: Wait.",
     [
      "Zaczekaj.",
      "Poczekaj."
     ]
    ],
    [
     "Say to a stranger on the phone, with proszę and an infinitive: Please wait.",
     [
      "Proszę zaczekać.",
      "Proszę poczekać.",
      "Proszę czekać."
     ]
    ],
    [
     "Say to a man you do not know: Thank you for calling. (Begin: Dziękuję, że …)",
     [
      "Dziękuję, że Pan zadzwonił."
     ]
    ],
    [
     "Say formally to a woman you have just met: Pleased to meet you.",
     [
      "Miło mi panią poznać."
     ]
    ],
    [
     "Say to a friend’s cousin of your own age: Pleased to meet you.",
     [
      "Miło mi cię poznać."
     ]
    ],
    [
     "Say to a friend: When can I call you?",
     [
      "Kiedy mogę do ciebie zadzwonić?"
     ]
    ]
   ],
   "mistake": [
    "Dziękuję, że Pan zadzwoniłeś.",
    "Dziękuję, że Pan zadzwonił.",
    "Pan takes the he form of the verb. The ending -łeś belongs to ty, so the two do not go together here."
   ]
  },
  "dialogue": {
   "title": "Telefon do biura",
   "lines": [
    [
     "A",
     "Dzień dobry.",
     "Good morning."
    ],
    [
     "B",
     "Witam, czy mogę rozmawiać z Tomem?",
     "Hello, may I speak to Tom?"
    ],
    [
     "A",
     "Przepraszam, nie usłyszałam.",
     "Sorry, I didn’t hear you."
    ],
    [
     "B",
     "Czy mogę rozmawiać z Tomem? Jestem jego bratem.",
     "May I speak to Tom? I’m his brother."
    ],
    [
     "A",
     "Proszę chwilę zaczekać. – Tom, masz chwilę? Dzwoni twój brat.",
     "Please wait a moment. – Tom, do you have a moment? Your brother is calling."
    ],
    [
     "A",
     "Tom jest teraz zajęty. Czy może pan zadzwonić później?",
     "Tom is busy now. Can you call later?"
    ],
    [
     "B",
     "Dobrze, zadzwonię później. Dziękuję.",
     "All right, I’ll call later. Thank you."
    ],
    [
     "A",
     "Dziękuję, że pan zadzwonił. Do widzenia.",
     "Thank you for calling. Goodbye."
    ]
   ],
   "qs": [
    {
     "q": "Who is calling?",
     "a": [
      "Tom’s brother",
      "his brother"
     ]
    },
    {
     "q": "Which person does the woman in the office speak to informally?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does she ask the caller to do?",
     "a": [
      "call later",
      "to call later"
     ]
    }
   ]
  },
  "text": {
   "title": "Dwa telefony",
   "kind": "Story",
   "paras": [
    [
     "Rano zadzwonił telefon. Musiałem go odebrać, bo siostry nie było w domu. Nie znałem tego głosu. Dzwonił pan Brown z jej biura.",
     "In the morning the phone rang. I had to answer it, because my sister wasn’t at home. I didn’t know the voice. It was Mr Brown from her office."
    ],
    [
     "Powiedziałem: „Proszę chwilę zaczekać” i zapisałem jego numer telefonu. Na koniec powiedziałem: „Dziękuję, że pan zadzwonił. Do widzenia”.",
     "I said “Please wait a moment” and wrote down his phone number. At the end I said: “Thank you for calling. Goodbye.”"
    ],
    [
     "Później zadzwonił mój kolega Tom. „Cześć, Tom! Zaczekaj chwilę, bo jem obiad” – powiedziałem. Tom zapytał: „To kiedy mogę do ciebie zadzwonić?”",
     "Later my friend Tom called. “Hi, Tom! Wait a moment, I’m eating lunch,” I said. Tom asked: “So when can I call you?”"
    ]
   ],
   "qs": [
    {
     "q": "Where does Mr Brown call from?",
     "a": [
      "his sister’s office",
      "the sister’s office"
     ]
    },
    {
     "q": "What does the narrator write down?",
     "a": [
      "a phone number",
      "Mr Brown’s phone number"
     ]
    },
    {
     "q": "Which word asks Tom to wait?",
     "a": [
      "Zaczekaj"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You missed two calls, one from a man at an office and one from your friend Tom. Write a short message to each of them (6–8 sentences in all).",
   "sub": "A formal message with pan and an informal one with ty verb forms; a thank-you; a question about calling.",
   "use": [
    "później",
    "zadzwonić",
    "numer telefonu"
   ],
   "model": [
    "Dzień dobry! Dziękuję, że pan zadzwonił. Niestety nie było mnie w domu. Czy może pan zadzwonić później? Mój numer telefonu jest ten sam.\n\nCześć, Tom! Przepraszam, zapomniałem komórki. Kiedy mogę do ciebie zadzwonić?",
    "The two messages keep their registers apart: pan zadzwonił and może pan, then Cześć and do ciebie."
   ]
  },
  "situations": [
   {
    "prompt": "You answer the phone at work. A man you do not know wants to speak to your colleague, who is in the next room. Ask him to wait.",
    "criteria": [
     "Uses proszę with an infinitive",
     "Does not use the ty imperative zaczekaj or poczekaj"
    ],
    "model": [
     "Proszę zaczekać.",
     "Please wait."
    ],
    "evidence": [
     "Proszę zaczekać.",
     "Please wait. (to a stranger)"
    ]
   },
   {
    "prompt": "You are finishing a call with a male customer while your friend is already walking out of the door. Thank the customer for calling, then tell your friend to wait.",
    "criteria": [
     "Thanks the customer with Pan and the verb form zadzwonił",
     "Switches to the imperative zaczekaj or poczekaj for the friend"
    ],
    "model": [
     "Dziękuję, że Pan zadzwonił. – Zaczekaj!",
     "Thank you for calling. – Wait!"
    ],
    "evidence": [
     "Dziękuję, że Pan zadzwonił.",
     "Thank you for calling. (to a man, formal)"
    ]
   },
   {
    "prompt": "At a family party your friend introduces you first to her grandmother and then to her cousin, a student of your own age. Say “pleased to meet you” to each of them in turn.",
    "criteria": [
     "Uses panią to the grandmother",
     "Uses cię to the cousin",
     "Keeps the two sentences in that order"
    ],
    "model": [
     "Miło mi panią poznać. – Miło mi cię poznać.",
     "Pleased to meet you. (formal) – Pleased to meet you. (informal)"
    ],
    "evidence": [
     "Miło mi panią poznać.",
     "Pleased to meet you. (to a woman, formal)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Gdyby, szkoda, żałuję: what might have been",
  "goal": "Talk about unreal situations in the past and present, express regret and give advice from another person’s position.",
  "can": [
   "I can say what would have happened: To by się nigdy nie stało, gdyby Tom się nie pokazał.",
   "I can express regret with an ordinary past or present verb: Teraz żałuję, że skłamałam. Szkoda, że nie słuchasz.",
   "I can advise with na twoim miejscu and the conditional: Nie robiłbym tego na twoim miejscu."
  ],
  "words": [
   [
    "żałować",
    "to regret",
    "v"
   ],
   [
    "szkoda",
    "a pity; I wish … (with że)",
    "n"
   ],
   [
    "kłamać",
    "to lie (skłamałam: I told a lie)",
    "v"
   ],
   [
    "prawda",
    "truth",
    "n"
   ],
   [
    "wściekły",
    "furious",
    "adj"
   ],
   [
    "od razu",
    "straight away, at once",
    "phrase"
   ],
   [
    "na twoim miejscu",
    "in your place, if I were you",
    "phrase"
   ],
   [
    "szansa",
    "chance",
    "n"
   ],
   [
    "sytuacja",
    "situation",
    "n"
   ],
   [
    "po prostu",
    "simply, just",
    "phrase"
   ],
   [
    "słownik",
    "dictionary",
    "n"
   ],
   [
    "poczucie humoru",
    "sense of humour",
    "phrase"
   ],
   [
    "spodziewać się",
    "to expect",
    "v"
   ],
   [
    "przeprosić",
    "to apologise to someone",
    "v"
   ]
  ],
  "grammar": {
   "title": "Unreal past, regret and advice: gdyby, żałuję, szkoda, na twoim miejscu",
   "summary": "Unreal past and present share one form: Gdybym znał prawdę, powiedziałbym ci means “If I knew the truth, I would tell you” and, in a past context, “If I had known”.",
   "body": [
    "Polish normally uses one set of forms for “if I knew” and “if I had known”. **Gdybym znał jej adres, napisałbym jej list.** can mean either, and the context decides. A time word makes the past clear: **Gdybyś wtedy przyszedł trochę wcześniej, mógłbyś ją spotkać.** (If you had come a little earlier then, you could have met her.)",
    "The personal ending sits on **gdyby** in one clause (**gdybym**, **gdybyś**) and after **-by** in the other (**mógłbym**, **mógłbyś**). The third person singular has no ending: **gdyby powiedziała**. Compare **Gdyby od razu powiedziała mi prawdę, nie byłbym wściekły.** The particle **by** can also leave the verb and stand earlier in the clause: **To by się nigdy nie stało, gdyby Tom się nie pokazał.**",
    "After **żałuję, że** and **szkoda, że** you state the real fact with an ordinary verb, not a conditional: **Teraz żałuję, że skłamałam.** English “I wish” turns the fact round, so watch the negative: **Szkoda, że nie mam dobrego francuskiego słownika.** is “I wish I had a good French dictionary.”",
    "To give advice, put yourself in the other person’s place: **Na twoim miejscu nie mieszkałbym z nim.** A man says **nie robiłbym**, a woman **nie robiłabym**: **Nie robiłabym tego na twoim miejscu.**"
   ],
   "ex": [
    [
     "Gdybyś wtedy przyszedł trochę wcześniej, mógłbyś ją spotkać.",
     "Had you come a little earlier, you could have met her. (to a man)"
    ],
    [
     "Gdyby od razu powiedziała mi prawdę, nie byłbym wściekły.",
     "Had she told me the truth in the first place, I wouldn’t be angry now. (a man speaking)"
    ],
    [
     "To by się nigdy nie stało, gdyby Tom się nie pokazał.",
     "That never would’ve happened if Tom hadn’t shown up."
    ],
    [
     "Teraz żałuję, że skłamałam.",
     "I now regret lying. (a woman speaking)"
    ],
    [
     "Szkoda, że on nie ma poczucia humoru.",
     "It is a pity that he has no sense of humour."
    ],
    [
     "Na twoim miejscu nie spodziewałbym się zbyt wiele.",
     "If I were you, I wouldn’t expect too much. (a man speaking)"
    ]
   ],
   "drills": [
    [
     "Say as a man, with the verb znać: If I knew the truth, I would tell you.",
     [
      "Gdybym znał prawdę, powiedziałbym ci."
     ]
    ],
    [
     "Say: That never would have happened if Tom hadn’t shown up. (Begin: To by się …)",
     [
      "To by się nigdy nie stało, gdyby Tom się nie pokazał.",
      "To by się nigdy nie stało, gdyby Tom się nie pojawił."
     ]
    ],
    [
     "Say as a woman: I now regret lying. (Begin: Teraz)",
     [
      "Teraz żałuję, że skłamałam."
     ]
    ],
    [
     "Say with szkoda: I wish I had a good French dictionary.",
     [
      "Szkoda, że nie mam dobrego francuskiego słownika."
     ]
    ],
    [
     "Say as a man to a friend: I wouldn’t do that if I were you.",
     [
      "Nie robiłbym tego na twoim miejscu.",
      "Na twoim miejscu nie robiłbym tego.",
      "Na twoim miejscu bym tego nie robił."
     ]
    ],
    [
     "Say to a male friend: You’d have done the same in my position.",
     [
      "Zrobiłbyś to samo na moim miejscu.",
      "Na moim miejscu zrobiłbyś to samo."
     ]
    ]
   ],
   "mistake": [
    "Szkoda, że mam dobry francuski słownik.",
    "Szkoda, że nie mam dobrego francuskiego słownika.",
    "Szkoda, że is followed by the real fact. To mean “I wish I had one”, the fact is that you do not have one, so the verb is negative and the object goes into the genitive."
   ]
  },
  "dialogue": {
   "title": "Trzeba było powiedzieć prawdę",
   "lines": [
    [
     "A",
     "Dlaczego jesteś taki smutny?",
     "Why are you so sad?"
    ],
    [
     "B",
     "Skłamałem i teraz tego żałuję. Mary jest na mnie wściekła.",
     "I lied and now I regret it. Mary is furious with me."
    ],
    [
     "A",
     "Gdybyś od razu powiedział jej prawdę, nie byłaby wściekła.",
     "If you had told her the truth straight away, she wouldn’t be furious."
    ],
    [
     "B",
     "Wiem. A co byś zrobiła na moim miejscu?",
     "I know. And what would you do in my place?"
    ],
    [
     "A",
     "Na twoim miejscu po prostu bym ją przeprosiła.",
     "If I were you, I would simply apologise to her."
    ],
    [
     "B",
     "Szkoda, że nie zapytałem cię wcześniej.",
     "It’s a pity I didn’t ask you earlier."
    ],
    [
     "A",
     "Masz jeszcze szansę. Zadzwoń do niej, ale nie spodziewaj się zbyt wiele.",
     "You still have a chance. Call her, but don’t expect too much."
    ],
    [
     "B",
     "Masz rację. Zadzwonię od razu.",
     "You’re right. I’ll call straight away."
    ]
   ],
   "qs": [
    {
     "q": "Why is Mary furious?",
     "a": [
      "he lied to her",
      "because he lied",
      "he lied"
     ]
    },
    {
     "q": "What would the woman do in his place?",
     "a": [
      "apologise",
      "apologise to Mary",
      "say sorry"
     ]
    },
    {
     "q": "What will he do straight away?",
     "a": [
      "call Mary",
      "phone her",
      "call her"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a decision you regret (80–150 words). Say what you did, what would have happened if you had acted differently, and what you think about it now.",
   "sub": "At least two unreal sentences with gdyby, one sentence with żałuję, że or szkoda, że followed by an ordinary verb, and a conclusion.",
   "use": [
    "od razu",
    "szkoda"
   ],
   "model": [
    "Trzy lata temu skłamałam i do dzisiaj tego żałuję. Straciłam pracę, ale mówiłam mamie, że wszystko jest w porządku. Szkoda, że od razu nie powiedziałam jej prawdy. Gdybym wtedy do niej zadzwoniła, sprawy inaczej by się potoczyły: na pewno pomogłaby mi znaleźć coś nowego. Po dwóch miesiącach dowiedziała się o wszystkim od sąsiadki i było jej bardzo przykro. Na szczęście dała mi jeszcze jedną szansę. Gdybym znowu była w takiej sytuacji, powiedziałabym jej wszystko. Dzisiaj wiem, że kłamstwo boli dłużej niż prawda.",
    "A woman writes: the facts after szkoda stay in the ordinary past, and only the unreal clauses take gdyby and -by."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Z powodu, dzięki, w wyniku: cause and effect",
  "goal": "Explain why something happened and what it led to, choosing the preposition, its case and a verb of cause.",
  "can": [
   "I can give a cause with z powodu and the genitive: Nie mógł przyjść z powodu choroby.",
   "I can credit a cause with dzięki and the dative, or blame one with przez: dzięki umiejętnościom, przez ciebie.",
   "I can name the effect with spowodować and prowadzić do: Burza nie spowodowała żadnych zniszczeń."
  ],
  "words": [
   [
    "z powodu",
    "because of (with the genitive)",
    "prep"
   ],
   [
    "dzięki",
    "thanks to (with the dative)",
    "prep"
   ],
   [
    "w wyniku",
    "as a result of (with the genitive)",
    "prep"
   ],
   [
    "spowodować",
    "to cause",
    "v"
   ],
   [
    "prowadzić do",
    "to lead to (with the genitive)",
    "phrase"
   ],
   [
    "choroba",
    "illness",
    "n"
   ],
   [
    "burza",
    "storm",
    "n"
   ],
   [
    "śnieżyca",
    "snowstorm",
    "n"
   ],
   [
    "zniszczenia",
    "damage, destruction (plural)",
    "n"
   ],
   [
    "szczęście",
    "luck; happiness",
    "n"
   ],
   [
    "umiejętność",
    "skill, ability",
    "n"
   ],
   [
    "odwołać",
    "to cancel, to call off",
    "v"
   ],
   [
    "przełożyć",
    "to postpone",
    "v"
   ],
   [
    "obrażenia",
    "injuries",
    "n"
   ],
   [
    "mecz",
    "match, game",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: z powodu, dzięki, przez, w wyniku, spowodować",
   "summary": "Each cause word has its own case: Gra została przełożona z powodu złej pogody means “The game was postponed because of the bad weather.”",
   "body": [
    "**Z powodu** takes the genitive and often names a problem: **Nie mógł przyjść z powodu choroby.**, **Gra została przełożona z powodu złej pogody.** It is followed by a noun. If you need a whole clause, use ponieważ or bo, which you already know.",
    "**Dzięki** takes the dative and presents the cause as something good: **Bill wygrał mecz nie dzięki szczęściu, ale dzięki umiejętnościom.** (not by luck but by skill). **Przez** with the accusative can put the blame on someone or something: **Cierpię przez ciebie.**",
    "**W wyniku** also takes the genitive. It looks at the event and its result, and is common in reports: **W wyniku wypadku stracił wzrok.** (He lost his sight as a result of the accident.)",
    "You can also make the cause the subject. **Spowodować** takes a direct object, which becomes genitive after **nie**: **Kto spowodował wypadek?**, **Burza nie spowodowała żadnych zniszczeń.** **Prowadzić do** takes the genitive: **pojazd silnikowy z konieczności prowadzi do rozwoju sieci dróg**."
   ],
   "ex": [
    [
     "Gra została przełożona z powodu złej pogody.",
     "The game was postponed because of the bad weather."
    ],
    [
     "Bill wygrał mecz nie dzięki szczęściu, ale dzięki umiejętnościom.",
     "Bill won the match, not so much by good luck as by real ability."
    ],
    [
     "Cierpię przez ciebie.",
     "I suffer because of you."
    ],
    [
     "W wyniku wypadku stracił wzrok.",
     "As a result of the accident he lost his sight."
    ],
    [
     "Burza nie spowodowała żadnych zniszczeń.",
     "The storm didn’t cause any damage."
    ],
    [
     "Można na przykład powiedzieć, że pojazd silnikowy z konieczności prowadzi do rozwoju sieci dróg.",
     "For example, one might say that the motor car necessarily leads to the development of roads."
    ]
   ],
   "drills": [
    [
     "Say with z powodu: He couldn’t come on account of his illness.",
     [
      "Nie mógł przyjść z powodu choroby.",
      "Z powodu choroby nie mógł przyjść."
     ]
    ],
    [
     "Say with z powodu, for a group with at least one man: We stayed at home because of the rain.",
     [
      "Z powodu deszczu zostaliśmy w domu.",
      "Zostaliśmy w domu z powodu deszczu."
     ]
    ],
    [
     "Say to a friend, putting the blame on them: I suffer because of you.",
     [
      "Cierpię przez ciebie."
     ]
    ],
    [
     "Say with spowodować: Who caused the accident?",
     [
      "Kto spowodował wypadek?"
     ]
    ],
    [
     "Say with w wyniku: He lost his sight as a result of the accident. (to lose: stracić, sight: wzrok)",
     [
      "W wyniku wypadku stracił wzrok.",
      "Stracił wzrok w wyniku wypadku."
     ]
    ],
    [
     "Say with spowodować: The storm didn’t cause any damage.",
     [
      "Burza nie spowodowała żadnych zniszczeń."
     ]
    ]
   ],
   "mistake": [
    "Nie mógł przyjść z powodu choroba.",
    "Nie mógł przyjść z powodu choroby.",
    "Z powodu takes the genitive, so choroba becomes choroby."
   ]
  },
  "dialogue": {
   "title": "Po burzy",
   "lines": [
    [
     "A",
     "Dlaczego nie grałeś wczoraj w tenisa?",
     "Why didn’t you play tennis yesterday?"
    ],
    [
     "B",
     "Była burza i mecz został odwołany z powodu złej pogody.",
     "There was a storm and the match was cancelled because of the bad weather."
    ],
    [
     "A",
     "A mój pociąg spóźnił się o godzinę. To pewnie też przez burzę.",
     "And my train was an hour late. That was probably because of the storm too."
    ],
    [
     "B",
     "Czy w mieście są jakieś zniszczenia?",
     "Is there any damage in the city?"
    ],
    [
     "A",
     "Na szczęście nie, ale Tom miał wypadek samochodowy.",
     "Luckily not, but Tom had a car accident."
    ],
    [
     "B",
     "Naprawdę? Nic mu się nie stało?",
     "Really? Is he all right?"
    ],
    [
     "A",
     "Nie odniósł żadnych obrażeń. To dzięki jego umiejętnościom.",
     "He wasn’t hurt at all. That’s thanks to his skills."
    ],
    [
     "B",
     "Albo dzięki szczęściu!",
     "Or thanks to luck!"
    ]
   ],
   "qs": [
    {
     "q": "Why was the match cancelled?",
     "a": [
      "bad weather",
      "because of the bad weather",
      "a storm"
     ]
    },
    {
     "q": "What happened to Tom?",
     "a": [
      "he had a car accident",
      "a car accident",
      "a crash"
     ]
    },
    {
     "q": "What does the man think may have saved Tom?",
     "a": [
      "luck",
      "good luck"
     ]
    }
   ]
  },
  "text": {
   "title": "Zima w naszym mieście",
   "kind": "Story",
   "paras": [
    [
     "Tej zimy śnieżyca spowodowała w naszym mieście wiele problemów. Mój pociąg spóźnił się o pięć godzin, a szkoła była zamknięta przez trzy dni. Z powodu śniegu odwołano także wszystkie mecze.",
     "This winter a snowstorm caused many problems in our town. My train was five hours late, and the school was closed for three days. All the matches were cancelled too because of the snow."
    ],
    [
     "Nasz stary sąsiad nie mógł wychodzić z domu z powodu choroby. Dzięki pomocy kilku rodzin miał jednak leki i ciepłe jedzenie. Wcześniej prawie nikt z nim nie rozmawiał.",
     "Our old neighbour couldn’t leave his house because of illness. However, thanks to the help of several families he had medicine and warm food. Before that, hardly anyone had talked to him."
    ],
    [
     "W końcu śnieg stopniał. W wyniku tego w rzece było bardzo dużo wody, ale na szczęście nie doszło do większych zniszczeń. Dzięki tej trudnej zimie lepiej znamy swoich sąsiadów.",
     "In the end the snow melted. As a result there was a great deal of water in the river, but luckily there was no major damage. Thanks to that hard winter we know our neighbours better."
    ]
   ],
   "qs": [
    {
     "q": "How long was the school closed?",
     "a": [
      "three days",
      "for three days"
     ]
    },
    {
     "q": "What did the neighbour receive thanks to several families?",
     "a": [
      "medicine and warm food",
      "medicine and food"
     ]
    },
    {
     "q": "What good result does the writer see?",
     "a": [
      "they know their neighbours better",
      "knowing their neighbours better"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Poprosił, kazał, poradził: passing on requests, orders and advice",
  "goal": "Report what someone asked, ordered, advised or promised, with the right case and the right clause after each verb.",
  "can": [
   "I can report a request with the accusative and żeby: Poprosił mnie, żebym otworzył drzwi.",
   "I can report an order with the dative and an infinitive: Lekarz kazał mi rzucić palenie.",
   "I can report advice, persuasion and force: poradził jej, żeby …; przekonać Toma, żeby …; zmusili go do …"
  ],
  "words": [
   [
    "poprosić",
    "to ask, to request",
    "v"
   ],
   [
    "kazał",
    "he told, he ordered someone to do something (past of kazać)",
    "v"
   ],
   [
    "poradzić",
    "to advise",
    "v"
   ],
   [
    "pozwolić",
    "to allow",
    "v"
   ],
   [
    "przekonać",
    "to convince, to persuade",
    "v"
   ],
   [
    "zmusić",
    "to force",
    "v"
   ],
   [
    "obiecać",
    "to promise",
    "v"
   ],
   [
    "przypomnieć",
    "to remind",
    "v"
   ],
   [
    "dopiero",
    "only, not until",
    "adv"
   ],
   [
    "rzucić palenie",
    "to give up smoking",
    "phrase"
   ],
   [
    "ćwiczyć",
    "to exercise; to practise",
    "v"
   ],
   [
    "natychmiast",
    "immediately",
    "adv"
   ],
   [
    "opuścić",
    "to leave, to quit",
    "v"
   ],
   [
    "karmić",
    "to feed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Verbs of asking, ordering and advising: case and clause",
   "summary": "Learn each verb with its person and its clause: Lekarz kazał mi rzucić palenie means “The doctor told me to give up smoking.”",
   "body": [
    "**Poprosić** and **przekonać** take the person in the accusative, and the action in a clause with **żeby** (also **aby** or **by**): **Poprosił mnie, żebym otworzył drzwi.**, **Próbowałem przekonać Toma, żeby mi powiedział.** The verb after żeby is in the past form, and the ending that marks the person is joined to żeby: **żebym**, **żebyś**.",
    "**Kazać** and **pozwolić** take the person in the dative, and the action is usually an infinitive: **Lekarz kazał mi rzucić palenie.**, **Nigdy nie pozwalam nikomu karmić mojego psa.** Kazać is a strong word: the person who speaks expects to be obeyed.",
    "**Poradzić** also takes the dative, but allows both patterns: **Poradził jej, żeby natychmiast wróciła.** and **Poradziła mu iść z tym na policję.** The verb after żeby agrees with the person who should act: **wróciła** for a woman, **przestał** for a man, as in **Poradziła mu, by przestał pić.**",
    "**Zmusić** takes the accusative and **do** with a noun in the genitive: **Rodzice chłopca zmusili go do opuszczenia szkoły.** **Obiecać** takes the dative and either an infinitive or **że**: **Obiecał nie palić.**, **Tom obiecał, że pomoże Mary.**",
    "To report a negative request, put **nie** before the verb inside the żeby clause: **Tom poprosił Mary, żeby tego nie robiła.**"
   ],
   "ex": [
    [
     "Poprosił mnie, żebym otworzył drzwi.",
     "He asked me to open the door. (a man speaking)"
    ],
    [
     "Lekarz kazał mi rzucić palenie.",
     "The doctor told me to give up smoking."
    ],
    [
     "Poradził jej, żeby natychmiast wróciła.",
     "He advised her to come back at once."
    ],
    [
     "Próbowałem przekonać Toma, żeby mi powiedział.",
     "I tried to get Tom to tell me. (a man speaking)"
    ],
    [
     "Rodzice chłopca zmusili go do opuszczenia szkoły.",
     "The boy was forced to quit school by his parents."
    ],
    [
     "Tom poprosił Mary, żeby tego nie robiła.",
     "Tom asked Mary not to do that."
    ]
   ],
   "drills": [
    [
     "Say as a man, with poprosić: He asked me to open the door.",
     [
      "Poprosił mnie, żebym otworzył drzwi.",
      "Poprosił mnie, abym otworzył drzwi.",
      "Poprosił mnie, bym otworzył drzwi."
     ]
    ],
    [
     "Say with kazać: The doctor told me to give up smoking.",
     [
      "Lekarz kazał mi rzucić palenie."
     ]
    ],
    [
     "Say with poradzić and by or żeby: She advised him to stop drinking.",
     [
      "Poradziła mu, by przestał pić.",
      "Poradziła mu, żeby przestał pić.",
      "Poradziła mu, aby przestał pić."
     ]
    ],
    [
     "Say with poprosić: Tom asked Mary not to do that.",
     [
      "Tom poprosił Mary, żeby tego nie robiła.",
      "Tom poprosił Mary, żeby tego nie zrobiła."
     ]
    ],
    [
     "Say as a man, with kazać: I had him wash the car.",
     [
      "Kazałem mu umyć samochód."
     ]
    ],
    [
     "Say with obiecać and an infinitive: He promised not to smoke.",
     [
      "Obiecał nie palić."
     ]
    ]
   ],
   "mistake": [
    "Lekarz kazał mnie rzucić palenie.",
    "Lekarz kazał mi rzucić palenie.",
    "Kazać takes the person in the dative: mi, ci, mu, jej. The accusative mnie goes with poprosić."
   ]
  },
  "dialogue": {
   "title": "Co powiedział lekarz?",
   "lines": [
    [
     "A",
     "Byłeś u lekarza? Co ci powiedział?",
     "Did you go to the doctor? What did he say to you?"
    ],
    [
     "B",
     "Kazał mi rzucić palenie i poradził, żebym więcej ćwiczył.",
     "He told me to give up smoking and advised me to exercise more."
    ],
    [
     "A",
     "Ja mówiłam ci to samo.",
     "I told you the same thing."
    ],
    [
     "B",
     "Wiem, ale dopiero on mnie przekonał.",
     "I know, but only he managed to convince me."
    ],
    [
     "A",
     "Obiecaj mi, że już nigdy nie będziesz palić.",
     "Promise me that you will never smoke again."
    ],
    [
     "B",
     "Obiecuję. A ty przypomnij mi jutro, żebym poszedł ćwiczyć.",
     "I promise. And you remind me tomorrow to go and exercise."
    ],
    [
     "A",
     "Dobrze, ale pamiętaj, że nie mogę cię do niczego zmusić.",
     "All right, but remember that I can’t force you to do anything."
    ],
    [
     "B",
     "Nie musisz. Poprosiłem już Toma, żeby chodził ze mną.",
     "You don’t have to. I’ve already asked Tom to go with me."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor tell him to give up?",
     "a": [
      "smoking"
     ]
    },
    {
     "q": "What should the woman remind him to do tomorrow?",
     "a": [
      "exercise",
      "go and exercise",
      "to exercise"
     ]
    },
    {
     "q": "Who did he ask to go with him?",
     "a": [
      "Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Podjąć decyzję, popełnić błąd: verb and noun partners",
  "goal": "Use the verb that each abstract noun requires, with its case and preposition, in discussions and opinion texts.",
  "can": [
   "I can pair verb and noun as Polish does: podjąć decyzję, popełnić błąd, odnieść wrażenie, zabrać głos.",
   "I can keep the right case in the phrase: Tom dotrzymał obietnicy; Miejmy nadzieję, że nie popełniłeś błędu.",
   "I can extend the phrase: zdać sobie sprawę z tego, że …, wziąć odpowiedzialność za projekt."
  ],
  "words": [
   [
    "podjąć decyzję",
    "to make a decision",
    "phrase"
   ],
   [
    "popełnić błąd",
    "to make a mistake",
    "phrase"
   ],
   [
    "odnieść wrażenie",
    "to get the impression",
    "phrase"
   ],
   [
    "zdać sobie sprawę",
    "to realise",
    "phrase"
   ],
   [
    "zabrać głos",
    "to speak up, to take the floor",
    "phrase"
   ],
   [
    "dotrzymywać słowa",
    "to keep one’s word (past: dotrzymał słowa)",
    "phrase"
   ],
   [
    "wziąć udział",
    "to take part",
    "phrase"
   ],
   [
    "odpowiedzialność",
    "responsibility",
    "n"
   ],
   [
    "odgrywać rolę",
    "to play a role",
    "phrase"
   ],
   [
    "wyciągnąć wniosek",
    "to draw a conclusion",
    "phrase"
   ],
   [
    "ryzyko",
    "risk",
    "n"
   ],
   [
    "brać pod uwagę",
    "to take into account, to consider",
    "phrase"
   ],
   [
    "obietnica",
    "promise",
    "n"
   ],
   [
    "udzielić odpowiedzi",
    "to give an answer",
    "phrase"
   ],
   [
    "nielogiczne",
    "illogical (plural, as in nielogiczne decyzje)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Verb and noun collocations: podjąć, popełnić, odnieść, dotrzymać",
   "summary": "The noun chooses its verb: Tylko sędzia może podjąć tę decyzję means “Only the referee can make that decision.”",
   "body": [
    "English makes decisions and mistakes but takes steps and risks. Polish divides the work differently. **Podjąć** goes with decisions, risks and steps: **Tylko sędzia może podjąć tę decyzję.**, **Aby to zrobić, trzeba podjąć ryzyko.**, **Powinniśmy podjąć kroki, aby osiągnąć nasz cel.** A mistake is “committed”: **Wyjaśnił mi, dlaczego popełnił błąd.** With an impression the verb is **odnieść** or **odnosić**: **Odnoszę wrażenie, że jest trochę arogancki.**",
    "The case depends on the verb. Podjąć, popełnić and odnieść take the accusative, which becomes genitive under negation: **popełnił błąd**, but **Miejmy nadzieję, że nie popełniłeś błędu.** **Dotrzymać** and **udzielić** take the genitive even without a negative: **Tom dotrzymał obietnicy.**, **Kto udzielił odpowiedzi?**",
    "The noun then brings its own preposition: **udział w** with the locative (**Tom nie brał udziału w tej konwersacji.**), **odpowiedzialność za** with the accusative (**Wzięła odpowiedzialność za projekt.**), and **zdać sobie sprawę z** with the genitive (**Tom i Mary zdali sobie sprawę z tego, że nie mają wyboru.**).",
    "Aspect changes the verb inside the phrase, not the noun: **Tom weźmie udział.** looks at one future event as a whole, while **Kto brał udział?** asks who was involved. In the same way **podjąć** pairs with **podejmować**: **Ludzie czasem podejmują nielogiczne decyzje.** describes something that happens again and again."
   ],
   "ex": [
    [
     "Tylko sędzia może podjąć tę decyzję.",
     "Only the referee can make that decision."
    ],
    [
     "Miejmy nadzieję, że nie popełniłeś błędu.",
     "Let’s hope you haven’t made a mistake. (to a man)"
    ],
    [
     "Odnoszę wrażenie, że jest trochę arogancki.",
     "I have the impression that he is quite arrogant."
    ],
    [
     "Tom i Mary zdali sobie sprawę z tego, że nie mają wyboru.",
     "Tom and Mary realized they had no choice."
    ],
    [
     "Wzięła odpowiedzialność za projekt.",
     "She undertook the responsibility for the project."
    ],
    [
     "Zawsze dotrzymuję słowa.",
     "I always keep my word."
    ]
   ],
   "drills": [
    [
     "Say: People sometimes make illogical decisions.",
     [
      "Ludzie czasem podejmują nielogiczne decyzje.",
      "Czasem ludzie podejmują nielogiczne decyzje.",
      "Ludzie czasami podejmują nielogiczne decyzje."
     ]
    ],
    [
     "Say to a man, beginning Miejmy nadzieję: Let’s hope you haven’t made a mistake.",
     [
      "Miejmy nadzieję, że nie popełniłeś błędu."
     ]
    ],
    [
     "Say: Tom kept his promise.",
     [
      "Tom dotrzymał obietnicy."
     ]
    ],
    [
     "Say: Tom didn’t take part in that conversation. (conversation: konwersacja)",
     [
      "Tom nie brał udziału w tej konwersacji.",
      "Tom nie wziął udziału w tej konwersacji."
     ]
    ],
    [
     "Say: She took responsibility for the project.",
     [
      "Wzięła odpowiedzialność za projekt."
     ]
    ],
    [
     "Say with trzeba: In order to do that, you have to take a risk.",
     [
      "Aby to zrobić, trzeba podjąć ryzyko.",
      "Żeby to zrobić, trzeba podjąć ryzyko."
     ]
    ]
   ],
   "mistake": [
    "Tom dotrzymał obietnicę.",
    "Tom dotrzymał obietnicy.",
    "Dotrzymać takes the genitive: obietnicy, słowa."
   ]
  },
  "dialogue": {
   "title": "Na spotkaniu w firmie",
   "lines": [
    [
     "A",
     "Czy ktoś chciałby jeszcze zabrać głos?",
     "Would anyone else like to speak?"
    ],
    [
     "B",
     "Tak. Odnoszę wrażenie, że niektórzy nie zdają sobie sprawy z ryzyka.",
     "Yes. I get the impression that some people are not aware of the risk."
    ],
    [
     "A",
     "Wzięłam je pod uwagę. Mimo to musimy dziś podjąć decyzję.",
     "I took it into account. Even so, we have to make a decision today."
    ],
    [
     "B",
     "A jeśli ktoś popełni błąd? Kto weźmie za to odpowiedzialność?",
     "And if someone makes a mistake? Who will take responsibility for it?"
    ],
    [
     "A",
     "Ja. Wie pan, że zawsze dotrzymuję słowa.",
     "I will. You know that I always keep my word."
    ],
    [
     "B",
     "Nie wątpię w to, ale czas odgrywa tu kluczową rolę. Może lepiej poczekać?",
     "I don’t doubt it, but timing plays a key role here. Perhaps it is better to wait?"
    ],
    [
     "A",
     "Czekanie to też decyzja, i to wcale nie najlepsza.",
     "Waiting is a decision too, and by no means the best one."
    ],
    [
     "B",
     "W takim razie ja też wezmę udział w tym projekcie.",
     "In that case I’ll take part in this project too."
    ]
   ],
   "qs": [
    {
     "q": "What does the man think some people are not aware of?",
     "a": [
      "the risk",
      "risk"
     ]
    },
    {
     "q": "Who will take responsibility if there is a mistake?",
     "a": [
      "the woman",
      "she will",
      "speaker A"
     ]
    },
    {
     "q": "What does the woman say about waiting?",
     "a": [
      "it is a decision too",
      "it is also a decision, and not the best one"
     ]
    }
   ]
  },
  "text": {
   "title": "Czy można uniknąć błędów?",
   "kind": "Opinion",
   "paras": [
    [
     "Ludzie czasem podejmują nielogiczne decyzje. Liczą na szczęście albo chcą zrobić na kimś wrażenie, a dopiero później zdają sobie sprawę z ryzyka. Nie znaczy to jednak, że lepiej w ogóle nie podejmować decyzji.",
     "People sometimes make illogical decisions. They count on luck or want to impress someone, and only later realise the risk. This does not mean, however, that it is better not to make decisions at all."
    ],
    [
     "Nawet najzdolniejsi ludzie popełniają błędy. Biorą jednak pod uwagę to, co mówią osoby, które mają inne zdanie, i są gotowi wziąć odpowiedzialność za wynik.",
     "Even the most able people make mistakes. But they take into account what people with a different opinion say, and are ready to take responsibility for the result."
    ],
    [
     "Ktoś powiedział, że znany błąd jest lepszy niż nieznana prawda. W pewnym sensie się z tym zgadzam, bo z takiego błędu można wyciągnąć wniosek na przyszłość. Dlatego bardziej niż tym, którzy podobno nigdy się nie mylą, ufam tym, którzy potrafią przyznać się do błędu.",
     "Someone said that a known mistake is better than an unknown truth. In a sense I agree with this, because from such a mistake one can draw a conclusion for the future. That is why, more than those who supposedly are never wrong, I trust those who are able to admit a mistake."
    ]
   ],
   "qs": [
    {
     "q": "According to the first paragraph, when do people realise the risk?",
     "a": [
      "only later",
      "later",
      "too late"
     ]
    },
    {
     "q": "What two things do the most able people do?",
     "a": [
      "listen to other opinions and take responsibility",
      "consider people who disagree and take responsibility for the result"
     ]
    },
    {
     "q": "Whom does the writer trust more?",
     "a": [
      "people who can admit a mistake",
      "those who admit their mistakes"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Polega na tym, że…: a whole clause after a preposition",
  "goal": "Build long, precise sentences in which a whole clause depends on a preposition or on a verb that governs a case.",
  "can": [
   "I can define a problem or a difference: Problem polega na tym, że …; różnią się tym, że …",
   "I can attach a reason or a ground: wynika z tego, że …; przeprosić za to, że …",
   "I can leave a question open inside the sentence: w zależności od tego, gdzie …; niezależnie od tego, co …"
  ],
  "words": [
   [
    "polegać na",
    "to consist in, to lie in",
    "phrase"
   ],
   [
    "wynikać z",
    "to result from, to follow from",
    "phrase"
   ],
   [
    "różnić się",
    "to differ",
    "v"
   ],
   [
    "winić",
    "to blame",
    "v"
   ],
   [
    "w zależności od",
    "depending on",
    "phrase"
   ],
   [
    "niezależnie od",
    "regardless of",
    "phrase"
   ],
   [
    "co do",
    "as to, as regards",
    "prep"
   ],
   [
    "dążyć do",
    "to strive for, to aim at",
    "phrase"
   ],
   [
    "chodzić o",
    "to be about (chodzi o to, żeby …)",
    "phrase"
   ],
   [
    "na czas",
    "on time",
    "phrase"
   ],
   [
    "zgodny",
    "in agreement, unanimous",
    "adj"
   ],
   [
    "zaspokoić",
    "to satisfy (needs)",
    "v"
   ],
   [
    "odwaga",
    "courage",
    "n"
   ],
   [
    "milczeć",
    "to be silent",
    "v"
   ]
  ],
  "grammar": {
   "title": "Na tym, że; z tego, że; za to, że: the linking word to",
   "summary": "The pronoun to carries the case that the verb or preposition needs: Ludzie różnią się od zwierząt tym, że potrafią myśleć i mówić means “People differ from animals in that they can think and speak.”",
   "body": [
    "The prepositions in phrases such as **polegać na** or **winić za** need a word that can show case, and a clause with że cannot. Polish therefore puts the pronoun **to** in the required case and hangs the clause on it: **na tym, że** (locative), **z tego, że** (genitive), **za to, że** (accusative). Compare **Problem polega na tym, że śnieg jest lepki** and **Tom powinien przeprosić Mary za to, że nie przyszedł na czas.**",
    "The same happens when the verb governs a case without a preposition. In **Ludzie różnią się od zwierząt tym, że potrafią myśleć i mówić.** the instrumental **tym** names the point of difference.",
    "After **to** you are not limited to że. With a question word the content stays open: **W zależności od tego, gdzie będziesz siedział, możesz nie widzieć sceny.** With **co** the clause means “what”: **Nie zwracaj uwagi na to, co mówi.** With **by** or **żeby** it names an aim: **Kasyna przeważnie dążą do tego, by ich goście zostali jak najdłużej**.",
    "After some phrases the link can be left out. Both **Nie zdawałem sobie sprawy, co robiłem.** and **Nie zdawałem sobie sprawy z tego, co robiłem.** are in use. But once the preposition is there, the pronoun must follow it: na **tym**, że; za **to**, że.",
    "In writing, this construction lets you name the relation first (a difference, a result, a fault) and the content second. The comma stands before że, co or gdzie, not before the pronoun."
   ],
   "ex": [
    [
     "Ludzie różnią się od zwierząt tym, że potrafią myśleć i mówić.",
     "Man differs from animals in that he can think and speak."
    ],
    [
     "Tom powinien przeprosić Mary za to, że nie przyszedł na czas.",
     "Tom should apologize to Mary for not arriving on time."
    ],
    [
     "W zależności od tego, gdzie będziesz siedział, możesz nie widzieć sceny.",
     "Depending on where you sit, you might not be able to see the stage. (to a man)"
    ],
    [
     "Rolnictwo na własne potrzeby polega na tym, że rolnik wytwarza taką ilość żywności, która wystarcza do zaspokojenia potrzeb jego i jego rodziny.",
     "Subsistence agriculture is agriculture carried out for the production of enough food to meet just the needs of the farmer and his family."
    ],
    [
     "Moja ciotka wcale nie jest szczęśliwsza przez to, że ma dużo pieniędzy.",
     "My aunt is none the happier for her great wealth."
    ],
    [
     "Żydzi, chrześcijanie i muzułmanie są zgodni co do tego, że Jerozolima jest świętym miastem.",
     "Jews, Christians and Muslims agree that Jerusalem is a holy city."
    ]
   ],
   "drills": [
    [
     "Say with za to, że: Tom should apologize to Mary for not arriving on time.",
     [
      "Tom powinien przeprosić Mary za to, że nie przyszedł na czas."
     ]
    ],
    [
     "Say with tym, że: People differ from animals in that they can think and speak.",
     [
      "Ludzie różnią się od zwierząt tym, że potrafią myśleć i mówić."
     ]
    ],
    [
     "Say with polegać: The problem is that we don’t have time.",
     [
      "Problem polega na tym, że nie mamy czasu."
     ]
    ],
    [
     "Say to a friend: Don’t pay attention to what he says. (Begin: Nie zwracaj)",
     [
      "Nie zwracaj uwagi na to, co mówi.",
      "Nie zwracaj uwagi na to, co on mówi."
     ]
    ],
    [
     "Say as a man, with z tego: I didn’t realise what I was doing.",
     [
      "Nie zdawałem sobie sprawy z tego, co robiłem.",
      "Nie zdawałem sobie sprawy z tego, co robię."
     ]
    ],
    [
     "Say to a man, beginning W zależności: Depending on where you sit, you might not see the stage.",
     [
      "W zależności od tego, gdzie będziesz siedział, możesz nie widzieć sceny."
     ]
    ]
   ],
   "mistake": [
    "Problem polega na, że nie mamy czasu.",
    "Problem polega na tym, że nie mamy czasu.",
    "The preposition na cannot stand directly before że here. The pronoun to, in the locative form tym, must fill the gap."
   ]
  },
  "dialogue": {
   "title": "Czyja to wina?",
   "lines": [
    [
     "A",
     "Na czym właściwie polega problem?",
     "What exactly is the problem?"
    ],
    [
     "B",
     "Na tym, że Tom znowu nie przyszedł na czas.",
     "That Tom didn’t arrive on time again."
    ],
    [
     "A",
     "Nie możesz go winić za to, że pociąg się spóźnił.",
     "You can’t blame him for the train being late."
    ],
    [
     "B",
     "Nie winię go za pociąg, tylko za to, że nie zadzwonił.",
     "I don’t blame him for the train, but for not calling."
    ],
    [
     "A",
     "Może to wynika z tego, że zapomniał komórki.",
     "Maybe it’s because he forgot his mobile phone."
    ],
    [
     "B",
     "Niezależnie od tego, co powie, powinien przeprosić klienta.",
     "Regardless of what he says, he should apologise to the client."
    ],
    [
     "A",
     "Co do tego jesteśmy zgodni. Ale czym ta sytuacja różni się od poprzedniej?",
     "We’re agreed on that. But how does this situation differ from the previous one?"
    ],
    [
     "B",
     "Tym, że tym razem klient zrezygnował.",
     "In that this time the client pulled out."
    ]
   ],
   "qs": [
    {
     "q": "What does speaker B blame Tom for?",
     "a": [
      "not calling",
      "for not phoning"
     ]
    },
    {
     "q": "What are the two speakers agreed on?",
     "a": [
      "Tom should apologise to the client",
      "that Tom should apologise"
     ]
    },
    {
     "q": "How is this time different?",
     "a": [
      "the client pulled out",
      "the client gave up",
      "they lost the client"
     ]
    }
   ]
  },
  "text": {
   "title": "Odwaga w nauce języka",
   "kind": "Opinion",
   "paras": [
    [
     "Niektórzy uważają, że nauka języka polega na czytaniu słownika. Moim zdaniem wynika to z tego, że w szkole łatwiej jest sprawdzić, ile słów znamy, niż to, czy potrafimy rozmawiać.",
     "Some people think that learning a language consists in reading a dictionary. In my opinion this results from the fact that at school it is easier to check how many words we know than whether we are able to hold a conversation."
    ],
    [
     "Tymczasem dużo zależy od tego, czy mamy odwagę popełniać błędy. Wielu dorosłych woli milczeć nie dlatego, że nie zna słów, lecz dlatego, że boi się powiedzieć coś źle. Moja córka różni się ode mnie tym, że wcale się tego nie boi.",
     "Meanwhile, a lot depends on whether we have the courage to make mistakes. Many adults prefer to be silent not because they don’t know the words, but because they are afraid of saying something wrong. My daughter differs from me in that she isn’t afraid of it at all."
    ],
    [
     "Nie chodzi mi o to, żeby zrezygnować z gramatyki. Chodzi o to, żeby gramatyka nie była ważniejsza od rozmowy. Niezależnie od tego, ile słów już znamy, warto zacząć mówić dzisiaj.",
     "My point is not that we should give up grammar. The point is that grammar should not be more important than conversation. Regardless of how many words we already know, it is worth starting to speak today."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what is easier to check at school?",
     "a": [
      "how many words we know",
      "vocabulary"
     ]
    },
    {
     "q": "Why are many adults silent?",
     "a": [
      "they are afraid of saying something wrong",
      "fear of mistakes"
     ]
    },
    {
     "q": "Does the writer want to give up grammar?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Właśnie miał…, kiedy: moving through time in a story",
  "goal": "Tell a story that steps back, looks ahead and changes point of view, without a special past-perfect tense.",
  "can": [
   "I can step back in time with już, po tym, jak and poprzedniego dnia: Przyszedł po tym, jak już wszyscy przyszli.",
   "I can interrupt an action that was about to happen: Tom właśnie miał się rozłączyć, kiedy usłyszał krzyk Mary.",
   "I can report a character’s thoughts in the character’s own tense and add the narrator’s later view: Dziś wiem, że powinienem był …"
  ],
  "words": [
   [
    "po tym, jak",
    "after (with a clause)",
    "conj"
   ],
   [
    "odkąd",
    "since (the time when)",
    "conj"
   ],
   [
    "poprzedniego dnia",
    "the previous day",
    "phrase"
   ],
   [
    "następnego dnia",
    "the next day",
    "phrase"
   ],
   [
    "wówczas",
    "at that time, then",
    "adv"
   ],
   [
    "rozłączyć się",
    "to hang up",
    "v"
   ],
   [
    "pukać",
    "to knock (zapukał: he knocked)",
    "v"
   ],
   [
    "krzyk",
    "scream, shout",
    "n"
   ],
   [
    "zorientować się",
    "to realise, to work out",
    "v"
   ],
   [
    "oszustwo",
    "fraud, deception",
    "n"
   ],
   [
    "podejrzany",
    "suspicious",
    "adj"
   ],
   [
    "zauważyć",
    "to notice",
    "v"
   ],
   [
    "minąć",
    "to pass (of time)",
    "v"
   ],
   [
    "ciemno",
    "dark (it is dark)",
    "adv"
   ],
   [
    "obcy",
    "strange, unknown; a stranger",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Narrative time: miał + infinitive, odkąd, po tym, jak and reported thought",
   "summary": "An action on the point of happening is właśnie miał with an infinitive: Tom właśnie miał się rozłączyć, kiedy usłyszał krzyk Mary means “Tom was just about to hang up when he heard Mary scream.”",
   "body": [
    "One past tense does the work of English “did” and “had done”. Other words show that something came earlier: **Przyszedł po tym, jak już wszyscy przyszli.** (after everybody had come), **Poprzedniego dnia zgubiłem kamerę.** (I had lost a camera the previous day).",
    "**Właśnie miał** or **właśnie chciała** with an infinitive stops the story just before an action, and **kiedy** or **gdy** brings the interruption: **Właśnie chciała pójść do łóżka, gdy ktoś zapukał do drzwi.** The interrupting verb, **zapukał**, is perfective, because it is the sudden event.",
    "**Miał** with an infinitive also looks ahead from a point in the past, to what was planned or was going to be: **Trzy miesiące przed tym, jak miał ukończyć studia, Tom zmarł.** The narrator already knows what the character does not.",
    "Reported words and thoughts keep the tense the character used. Tom said “I will pick you up”, so the report has a future: **Tom powiedział, że odbierze mnie o szóstej.** English moves this to “would”, Polish does not. This keeps the reader inside the character’s view.",
    "To return to the present, count the time with **odkąd**: **Minęło dziesięć lat, odkąd tu przyjechałem.** Or judge the past from today: **Dziś wiem, że powinienem był się zorientować, że to szwindel.** A man says **powinienem był**, a woman **powinnam była**."
   ],
   "ex": [
    [
     "Tom właśnie miał się rozłączyć, kiedy usłyszał krzyk Mary.",
     "Tom was just about to hang up when he heard Mary scream."
    ],
    [
     "Właśnie chciała pójść do łóżka, gdy ktoś zapukał do drzwi.",
     "She was about to go to bed when someone knocked on the door."
    ],
    [
     "Przyszedł po tym, jak już wszyscy przyszli.",
     "He came after everybody had come."
    ],
    [
     "Tom powiedział, że odbierze mnie o szóstej.",
     "Tom said that he would pick me up at 6:00."
    ],
    [
     "Minęło dziesięć lat, odkąd tu przyjechałem.",
     "Ten years have passed since I came here. (a man speaking)"
    ],
    [
     "Dziś wiem, że powinienem był się zorientować, że to szwindel.",
     "In retrospect, I should have known that it was a scam. (a man speaking)"
    ]
   ],
   "drills": [
    [
     "Say with właśnie miał: Tom was just about to hang up when he heard Mary scream. (scream: krzyk)",
     [
      "Tom właśnie miał się rozłączyć, kiedy usłyszał krzyk Mary.",
      "Tom właśnie miał się rozłączyć, gdy usłyszał krzyk Mary."
     ]
    ],
    [
     "Say with właśnie chciała: She was about to go to bed when someone knocked on the door.",
     [
      "Właśnie chciała pójść do łóżka, gdy ktoś zapukał do drzwi.",
      "Właśnie chciała pójść do łóżka, kiedy ktoś zapukał do drzwi."
     ]
    ],
    [
     "Say with po tym, jak: He came after everybody had come.",
     [
      "Przyszedł po tym, jak już wszyscy przyszli.",
      "Przyszedł po tym, jak wszyscy już przyszli.",
      "Przyszedł po tym, jak wszyscy przyszli."
     ]
    ],
    [
     "Say: Tom said that he would pick me up at six. (to pick up: odebrać)",
     [
      "Tom powiedział, że odbierze mnie o szóstej."
     ]
    ],
    [
     "Say as a man: Ten years have passed since I came here.",
     [
      "Minęło dziesięć lat, odkąd tu przyjechałem."
     ]
    ],
    [
     "Say as a man, with powinienem był: I should have quit earlier. (to quit: zrezygnować)",
     [
      "Powinienem był zrezygnować wcześniej.",
      "Powinienem był wcześniej zrezygnować."
     ]
    ]
   ],
   "mistake": [
    "Tom powiedział, że odebrał mnie o szóstej.",
    "Tom powiedział, że odbierze mnie o szóstej.",
    "For “he would pick me up” Polish keeps the future that Tom used. The past odebrał would mean that he had already picked me up."
   ]
  },
  "dialogue": {
   "title": "Telefon z banku",
   "lines": [
    [
     "A",
     "Kiedy zdałeś sobie sprawę, że to oszustwo?",
     "When did you realise that it was a fraud?"
    ],
    [
     "B",
     "Dopiero następnego dnia. Dziś wiem, że powinienem był się zorientować wcześniej.",
     "Only the next day. Today I know that I should have realised earlier."
    ],
    [
     "A",
     "Co właściwie powiedział ten człowiek?",
     "What did that man actually say?"
    ],
    [
     "B",
     "Że pracuje w banku i że za chwilę ktoś do mnie przyjdzie po dokumenty.",
     "That he worked at the bank and that in a moment someone would come to me for the documents."
    ],
    [
     "A",
     "I naprawdę ktoś przyszedł?",
     "And someone really came?"
    ],
    [
     "B",
     "Tak. Właśnie miałem się rozłączyć, kiedy ktoś zapukał do drzwi.",
     "Yes. I was just about to hang up when someone knocked on the door."
    ],
    [
     "A",
     "Nie zauważyłeś wtedy niczego podejrzanego?",
     "Didn’t you notice anything suspicious then?"
    ],
    [
     "B",
     "Nie. Zadzwoniłem na policję dopiero po tym, jak straciłem wszystkie pieniądze.",
     "No. I called the police only after I had lost all the money."
    ]
   ],
   "qs": [
    {
     "q": "When did he realise it was a fraud?",
     "a": [
      "the next day",
      "only the next day"
     ]
    },
    {
     "q": "What was he about to do when someone knocked?",
     "a": [
      "hang up",
      "end the call"
     ]
    },
    {
     "q": "What had happened before he called the police?",
     "a": [
      "he had lost all the money",
      "he lost his money"
     ]
    }
   ]
  },
  "text": {
   "title": "Ostatni pociąg",
   "kind": "Story",
   "paras": [
    [
     "Minęło dziesięć lat, odkąd tu przyjechałam, a ja nadal pamiętam tamten wieczór. Było ciemno, padał deszcz, a ostatni pociąg właśnie odjechał. Poprzedniego dnia zgubiłam telefon, więc nie mogłam do nikogo zadzwonić.",
     "Ten years have passed since I came here, and I still remember that evening. It was dark, it was raining, and the last train had just left. I had lost my phone the previous day, so I couldn’t call anyone."
    ],
    [
     "Właśnie miałam wyjść ze stacji, kiedy usłyszałam za sobą jakiś głos. Starsza kobieta zapytała, czy wszystko w porządku. Powiedziała, że mieszka blisko i że mogę zostać u niej na noc.",
     "I was just about to leave the station when I heard a voice behind me. An older woman asked whether everything was all right. She said that she lived nearby and that I could stay the night at her place."
    ],
    [
     "Nie wiedziałam wówczas, że ta obca kobieta stanie się moją najlepszą przyjaciółką. Miała mnie nauczyć języka i pomóc mi znaleźć pracę, a trzy lata później tańczyć na moim ślubie. Dziś myślę, że gdybym wtedy nie spóźniła się na pociąg, moje życie byłoby zupełnie inne.",
     "I didn’t know at that time that this stranger would become my best friend. She was to teach me the language and help me find a job, and three years later dance at my wedding. Today I think that if I had not missed the train then, my life would be completely different."
    ]
   ],
   "qs": [
    {
     "q": "When did the narrator lose her phone?",
     "a": [
      "the day before",
      "the previous day"
     ]
    },
    {
     "q": "What was she about to do when she heard the voice?",
     "a": [
      "leave the station"
     ]
    },
    {
     "q": "Name one thing the woman later did for her.",
     "a": [
      "taught her the language",
      "helped her find a job",
      "danced at her wedding"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Prosiłbym o wyjaśnienie: formal complaints",
  "goal": "Write and handle a formal complaint: name the fault, state what you want and control how firm you sound.",
  "can": [
   "I can name the ground of a complaint with the right case: skarga na jakość obsługi, niezadowolony z obsługi, rozczarowany wynikami.",
   "I can make a written request with prosiłbym or prosiłabym o: Prosiłbym o odpowiedź na moje pytania.",
   "I can move from asking to demanding: Poprosiłem o wyjaśnienie, Zażądałam wyjaśnienia, Chcę zwrotu pieniędzy."
  ],
  "words": [
   [
    "złożyć skargę",
    "to make a complaint",
    "phrase"
   ],
   [
    "wyjaśnienie",
    "explanation",
    "n"
   ],
   [
    "zwrot",
    "return; refund",
    "n"
   ],
   [
    "niezadowolony",
    "dissatisfied",
    "adj"
   ],
   [
    "rozczarowany",
    "disappointed",
    "adj"
   ],
   [
    "obsługa",
    "service; staff",
    "n"
   ],
   [
    "jakość",
    "quality",
    "n"
   ],
   [
    "paragonu",
    "receipt (genitive of paragon)",
    "n"
   ],
   [
    "wymienić",
    "to exchange, to replace",
    "v"
   ],
   [
    "zepsuty",
    "broken, out of order",
    "adj"
   ],
   [
    "żądać",
    "to demand (with the genitive; zażądałam: I demanded)",
    "v"
   ],
   [
    "kierownik",
    "manager",
    "n"
   ],
   [
    "opóźnienia",
    "delays",
    "n"
   ],
   [
    "kłopot",
    "trouble, inconvenience",
    "n"
   ],
   [
    "rachunek",
    "bill",
    "n"
   ],
   [
    "w sprawie",
    "concerning, about (with the genitive)",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Complaining in writing: prosiłbym o, zażądać, niezadowolony z",
   "summary": "The conditional makes a written request courteous but firm: Prosiłbym o odpowiedź na moje pytania means “I would like you to answer my questions.”",
   "body": [
    "A formal request often uses the conditional of prosić with **o** and the accusative. A man writes **Prosiłbym o odpowiedź na moje pytania.** or **Prosiłbym o kontakt telefoniczny.**, a woman **prosiłabym**. The thing you want is a noun (an answer, contact, an explanation), so the sentence needs no “you” at all.",
    "Each word of dissatisfaction has its own pattern. **Skarga na** takes the accusative: **Złożyła skargę kierownikowi na jakość obsługi.** **Niezadowolony z** takes the genitive: **Tom był niezadowolony z obsługi w hotelu, w którym się zatrzymał.** **Rozczarowany** can take a plain instrumental: **Wyglądał na rozczarowanego wynikami.**",
    "You choose the pressure by choosing the verb. **Poprosiłem o wyjaśnienie** asks, and **Zażądałam wyjaśnienia** demands. The case changes with it: poprosić **o** with the accusative, but **zażądać** with the genitive and no preposition. **Chcę zwrotu pieniędzy.** also has the genitive and is very direct, so it fits the last step and not the first letter.",
    "The other side has its own formulas: **Serdecznie przepraszam za kłopot.**, **Przepraszam za późną odpowiedź.** To sound fair before you press your point, concede something first. You can build on **Musimy uwzględnić pewne opóźnienia.** (We must allow for some delays) and continue with **jednak**."
   ],
   "ex": [
    [
     "Prosiłbym o odpowiedź na moje pytania.",
     "I would like you to answer my questions. (a man writing)"
    ],
    [
     "Złożyła skargę kierownikowi na jakość obsługi.",
     "She complained to the manager about the service quality."
    ],
    [
     "Tom był niezadowolony z obsługi w hotelu, w którym się zatrzymał.",
     "Tom was dissatisfied with the service at the hotel where he stayed."
    ],
    [
     "Poprosiłem o wyjaśnienie i jestem pewien, że je otrzymam.",
     "I’ve requested an explanation and I’m confident I’ll get one. (a man speaking)"
    ],
    [
     "Zażądałam wyjaśnienia i jestem pewna, że je otrzymam.",
     "I’ve demanded an explanation and I’m confident I’ll get one. (a woman speaking)"
    ],
    [
     "Serdecznie przepraszam za kłopot.",
     "I sincerely regret having caused you such an inconvenience."
    ]
   ],
   "drills": [
    [
     "Write as a man, in the conditional of prosić: I would like an answer to my questions.",
     [
      "Prosiłbym o odpowiedź na moje pytania."
     ]
    ],
    [
     "Say: She complained to the manager about the quality of service. (Begin: Złożyła)",
     [
      "Złożyła skargę kierownikowi na jakość obsługi.",
      "Złożyła kierownikowi skargę na jakość obsługi."
     ]
    ],
    [
     "Say as a woman, using the strong verb: I’ve demanded an explanation and I’m sure I’ll get it. (to get: otrzymać)",
     [
      "Zażądałam wyjaśnienia i jestem pewna, że je otrzymam."
     ]
    ],
    [
     "Say very directly, with chcę and zwrot: I want a refund.",
     [
      "Chcę zwrotu pieniędzy."
     ]
    ],
    [
     "Write as a company employee: I am sorry for the late response.",
     [
      "Przepraszam za późną odpowiedź."
     ]
    ],
    [
     "Say: We must allow for some delays. (to allow for: uwzględnić)",
     [
      "Musimy uwzględnić pewne opóźnienia."
     ]
    ]
   ],
   "mistake": [
    "Zażądałam wyjaśnienie.",
    "Zażądałam wyjaśnienia.",
    "Zażądać takes the genitive. The accusative belongs to the softer pattern with o: poprosiłam o wyjaśnienie."
   ]
  },
  "dialogue": {
   "title": "Skarga w sklepie",
   "lines": [
    [
     "A",
     "Dzień dobry. Chciałbym złożyć skargę na jakość obsługi.",
     "Good morning. I would like to make a complaint about the quality of service."
    ],
    [
     "B",
     "Przykro mi to słyszeć. Z czego jest pan niezadowolony?",
     "I’m sorry to hear that. What are you dissatisfied with?"
    ],
    [
     "A",
     "Kupiłem tu zegarek, który już następnego dnia był zepsuty. Poprosiłem o wyjaśnienie, ale nie otrzymałem odpowiedzi.",
     "I bought a watch here that was broken the very next day. I asked for an explanation but received no answer."
    ],
    [
     "B",
     "Serdecznie przepraszam za kłopot. Nie zapomniał pan paragonu?",
     "I sincerely apologise for the trouble. You haven’t forgotten the receipt?"
    ],
    [
     "A",
     "Nie, proszę.",
     "No, here you are."
    ],
    [
     "B",
     "Dziękuję. Możemy wymienić zegarek na nowy albo zwrócić panu pieniądze.",
     "Thank you. We can exchange the watch for a new one or give you your money back."
    ],
    [
     "A",
     "W takim razie prosiłbym o zwrot pieniędzy.",
     "In that case I would like a refund."
    ],
    [
     "B",
     "Oczywiście. Kierownik zaraz się tym zajmie.",
     "Of course. The manager will take care of it right away."
    ]
   ],
   "qs": [
    {
     "q": "What was wrong with the watch?",
     "a": [
      "it was broken the next day",
      "it was broken"
     ]
    },
    {
     "q": "What two solutions does speaker B offer?",
     "a": [
      "a new watch or the money back",
      "exchange or refund"
     ]
    },
    {
     "q": "Which one does the customer choose?",
     "a": [
      "a refund",
      "the money back",
      "refund"
     ]
    }
   ]
  },
  "text": {
   "title": "List do hotelu",
   "kind": "Letter",
   "paras": [
    [
     "Dzień dobry. Piszę w sprawie mojego pobytu w państwa hotelu w zeszłym tygodniu. Niestety jestem rozczarowany zarówno jakością obsługi, jak i pokojem.",
     "Good morning. I am writing about my stay at your hotel last week. Unfortunately I am disappointed both with the quality of the service and with the room."
    ],
    [
     "Po pierwsze, telewizor był zepsuty, a w łazience nie było światła. Po drugie, mimo że dwa razy prosiłem o pomoc, nikt nie przyszedł. Rozumiem, że trzeba uwzględnić pewne opóźnienia, jednak dwa dni to zdecydowanie za długo.",
     "Firstly, the television was broken and there was no light in the bathroom. Secondly, although I asked for help twice, nobody came. I understand that one has to allow for some delays, but two days is definitely too long."
    ],
    [
     "W związku z tym prosiłbym o wyjaśnienie tej sprawy oraz o zwrot części pieniędzy. Zapłaciłem już cały rachunek. Czekam na odpowiedź do końca miesiąca.",
     "In view of this I would like an explanation of the matter and a refund of part of the money. I have already paid the whole bill. I am waiting for an answer until the end of the month."
    ]
   ],
   "qs": [
    {
     "q": "What two faults did the room have?",
     "a": [
      "a broken television and no light in the bathroom",
      "broken TV and no bathroom light"
     ]
    },
    {
     "q": "How many times did the guest ask for help?",
     "a": [
      "twice",
      "two times"
     ]
    },
    {
     "q": "How long will he wait for an answer?",
     "a": [
      "until the end of the month",
      "the end of the month"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You bought a computer that stopped working, and the shop has not answered your messages. Write a formal complaint (100–130 words): the facts in order, your dissatisfaction, a fair concession and a precise request.",
   "sub": "Prosiłbym or prosiłabym o with a noun, one phrase of dissatisfaction with the right case, a concession with jednak, ale or mimo że, and a firm closing request with the genitive.",
   "use": [
    "wyjaśnienie",
    "w sprawie",
    "wymienić"
   ],
   "model": [
    "Szanowni Państwo,\n\npiszę w sprawie komputera, który kupiłem w Państwa sklepie 4 maja. Niestety już następnego dnia przestał działać: ekran jest czarny i komputer w ogóle się nie włącza. 6 maja wysłałem do Państwa pierwszą wiadomość, a trzy dni później drugą. Dwa razy prosiłem też o kontakt telefoniczny, jednak nikt do mnie nie zadzwonił. Rozumiem, że mają Państwo wielu klientów, ale jestem rozczarowany jakością obsługi. Komputer jest mi potrzebny do pracy, dlatego nie mogę dłużej czekać. Prosiłbym o wyjaśnienie tej sprawy oraz o nowy komputer tego samego typu. Jeśli nie można go wymienić, żądam zwrotu pieniędzy. Kopię paragonu dołączam do listu. Na odpowiedź czekam do 20 maja.\n\nZ poważaniem\nJan Nowak",
    "The letter climbs step by step: facts, concession, polite request with prosiłbym o, and only then the firm żądam with the genitive. The name and dates are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Dzięki czemu, przez co, co oznacza: linking back to a whole statement",
  "goal": "Tie sentences together by referring back to a whole statement, and replace repeated nouns and verbs with short pointers.",
  "can": [
   "I can comment on a whole statement with co: …, co umożliwiło ludziom oglądanie ceremonii.",
   "I can show result or sequence with dzięki czemu, przez co, w związku z czym and po czym.",
   "I can avoid repetition with to samo dotyczy, podobnie jak, jeden z nich and tego rodzaju."
  ],
  "words": [
   [
    "po czym",
    "after which, and then",
    "conj"
   ],
   [
    "dzięki czemu",
    "thanks to which",
    "conj"
   ],
   [
    "przez co",
    "because of which",
    "conj"
   ],
   [
    "w związku z czym",
    "in consequence of which, and therefore (formal)",
    "conj"
   ],
   [
    "oznaczać",
    "to mean, to signify",
    "v"
   ],
   [
    "umożliwić",
    "to make possible",
    "v"
   ],
   [
    "podobnie jak",
    "just like, as did",
    "conj"
   ],
   [
    "zbędny",
    "unnecessary, superfluous",
    "adj"
   ],
   [
    "tego rodzaju",
    "of this kind",
    "phrase"
   ],
   [
    "to samo dotyczy",
    "the same applies to (with the genitive)",
    "phrase"
   ],
   [
    "lotnisko",
    "airport",
    "n"
   ],
   [
    "katastrofa",
    "disaster, crash",
    "n"
   ],
   [
    "temperatura",
    "temperature",
    "n"
   ],
   [
    "korzystać",
    "to use, to make use (z + genitive)",
    "v"
   ],
   [
    "ciągle",
    "constantly, still",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Pointing back: co, czemu and czym after a whole clause",
   "summary": "Co can sum up everything before it: Spałem dobrze, po czym poczułem się znacznie lepiej means “I slept well, after which I felt much better.”",
   "body": [
    "**Który** refers to a noun. To refer to a whole statement, use **co**: **W Rzymie zainstalowano kilka dużych ekranów telewizyjnych, co umożliwiło ludziom oglądanie ceremonii.** Not the screens alone, but the fact that they were installed made it possible. The verb after co is neuter singular: **umożliwiło**.",
    "Co changes its case after a preposition: **dzięki czemu** (dative), **w związku z czym** (instrumental), **po czym** (locative), **przez co** (accusative). **Po czym** gives the next event: **Spałem dobrze, po czym poczułem się znacznie lepiej.** **Przez co** gives a result, often an unwelcome one: **przez co często dochodzi tam do katastrof lotniczych**.",
    "**Co oznacza, że** explains a fact instead of adding a new event: **Montevideo położone jest w strefie podzwrotnikowej, co oznacza, że temperatury często przekraczają +30°C w miesiącach letnich.** In all these examples the clause with co follows the statement it sums up.",
    "Other pointers save you from repeating a noun or a whole verb phrase. **Podobnie jak** carries the verb over: **Pierwotni ludzie mieli ciężkie życie, podobnie jak ich dzieci.** **Jeden z nich** picks out one of a pair: **Kiedy dwóch ludzi ma takie samo zdanie, jeden z nich jest zbędny.** **Tego rodzaju** points back to a type: **Nie lubię tego rodzaju muzyki.**",
    "Register matters. **W związku z czym** belongs in reports and official letters, as in **w związku z czym zmianie uległo też tempo zdobywania wiedzy**. In a message to a friend, **przez co**, **więc** or a new sentence sounds more natural."
   ],
   "ex": [
    [
     "Spałem dobrze, po czym poczułem się znacznie lepiej.",
     "I slept well, after which I felt much better. (a man speaking)"
    ],
    [
     "W Rzymie zainstalowano kilka dużych ekranów telewizyjnych, co umożliwiło ludziom oglądanie ceremonii.",
     "Several large television screens were installed in Rome, which let people watch the ceremony."
    ],
    [
     "Montevideo położone jest w strefie podzwrotnikowej, co oznacza, że temperatury często przekraczają +30°C w miesiącach letnich.",
     "Montevideo is in the subtropics, which means that temperatures above +30°C are common in the summer months."
    ],
    [
     "Iran posiada starzejącą się i słabo utrzymaną flotę, zarówno dla operacji cywilnych, jak i wojskowych, przez co często dochodzi tam do katastrof lotniczych.",
     "Iran has an aging and poorly maintained fleet, both for civil and military operations, because of which air accidents are common there."
    ],
    [
     "Pierwotni ludzie mieli ciężkie życie, podobnie jak ich dzieci.",
     "Early people had a hard life, and so did their children."
    ],
    [
     "Kiedy dwóch ludzi ma takie samo zdanie, jeden z nich jest zbędny.",
     "When two people have the same opinion, one of them is unnecessary."
    ]
   ],
   "drills": [
    [
     "Say as a man, with po czym: I slept well, after which I felt much better.",
     [
      "Spałem dobrze, po czym poczułem się znacznie lepiej."
     ]
    ],
    [
     "Join with przez co: Zaspałem. Nie zdążyłem zjeść śniadania.",
     [
      "Zaspałem, przez co nie zdążyłem zjeść śniadania."
     ]
    ],
    [
     "Join with dzięki czemu: Mam samochód. Nie muszę czekać na autobus.",
     [
      "Mam samochód, dzięki czemu nie muszę czekać na autobus."
     ]
    ],
    [
     "Say with jeden z nich, beginning Kiedy dwóch ludzi: When two people have the same opinion, one of them is unnecessary.",
     [
      "Kiedy dwóch ludzi ma takie samo zdanie, jeden z nich jest zbędny.",
      "Kiedy dwóch ludzi ma to samo zdanie, jeden z nich jest zbędny."
     ]
    ],
    [
     "Say with tego rodzaju: I don’t like this kind of music.",
     [
      "Nie lubię tego rodzaju muzyki."
     ]
    ],
    [
     "Join with co: Pada deszcz. To oznacza, że zostaniemy w domu.",
     [
      "Pada deszcz, co oznacza, że zostaniemy w domu."
     ]
    ]
   ],
   "mistake": [
    "Spałem dobrze, po którym poczułem się znacznie lepiej.",
    "Spałem dobrze, po czym poczułem się znacznie lepiej.",
    "Który needs a noun to refer to. Here the reference is to the whole statement, so the word is co, in the form czym after po."
   ]
  },
  "dialogue": {
   "title": "Krótszy artykuł",
   "lines": [
    [
     "A",
     "Skończyłaś już artykuł o lotnisku?",
     "Have you finished the article about the airport yet?"
    ],
    [
     "B",
     "Prawie. Problem polega na tym, że ciągle powtarzam to samo słowo.",
     "Almost. The problem is that I keep repeating the same word."
    ],
    [
     "A",
     "Przeczytaj mi to na głos.",
     "Read it aloud to me."
    ],
    [
     "B",
     "„Lotnisko było zamknięte. Ponieważ lotnisko było zamknięte, odwołano wiele lotów”.",
     "“The airport was closed. Because the airport was closed, many flights were cancelled.”"
    ],
    [
     "A",
     "Drugie „lotnisko” jest zbędne. Napisz: „Lotnisko było zamknięte, przez co odwołano wiele lotów”.",
     "The second “airport” is unnecessary. Write: “The airport was closed, because of which many flights were cancelled.”"
    ],
    [
     "B",
     "A może „w związku z czym”?",
     "Or maybe “in consequence of which”?"
    ],
    [
     "A",
     "W raporcie tak, ale w liście do kolegi brzmi to zbyt oficjalnie. A dla kogo jest ten artykuł?",
     "In a report, yes, but in a letter to a friend it sounds too official. And who is the article for?"
    ],
    [
     "B",
     "Dla gazety. Zostawię „przez co”. Teraz tekst jest krótszy, co bardzo mi się podoba.",
     "For a newspaper. I’ll keep “because of which”. Now the text is shorter, which I like very much."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer’s problem?",
     "a": [
      "she keeps repeating the same word",
      "repetition"
     ]
    },
    {
     "q": "Where would “w związku z czym” be suitable?",
     "a": [
      "in a report",
      "a report"
     ]
    },
    {
     "q": "What does she like about the new version?",
     "a": [
      "it is shorter",
      "the text is shorter"
     ]
    }
   ]
  },
  "text": {
   "title": "Nowa biblioteka",
   "kind": "Article",
   "paras": [
    [
     "W naszym mieście zbudowano nową bibliotekę, na co mieszkańcy czekali od lat. Stary budynek był mały i zimny, przez co zimą mało kto chciał z niego korzystać.",
     "A new library has been built in our town, something the residents had been waiting for for years. The old building was small and cold, because of which hardly anyone wanted to use it in winter."
    ],
    [
     "Nowa biblioteka jest otwarta do dziesiątej wieczorem, dzięki czemu mogą z niej korzystać także ci, którzy długo pracują. To samo dotyczy studentów, którzy wcześniej nie mieli gdzie się uczyć.",
     "The new library is open until ten in the evening, thanks to which people who work long hours can use it too. The same applies to students, who previously had nowhere to study."
    ],
    [
     "Nie wszyscy są jednak zadowoleni. Budynek kosztował więcej, niż planowano, w związku z czym miasto nie ma już pieniędzy na nowy park. Niektórzy mówią o przyszłości, inni o pieniądzach, co nie oznacza, że ktoś z nich nie ma racji.",
     "Not everyone is pleased, however. The building cost more than planned, in consequence of which the town no longer has money for a new park. Some talk about the future, others about money, which does not mean that any of them is wrong."
    ]
   ],
   "qs": [
    {
     "q": "Why did hardly anyone want to use the old building in winter?",
     "a": [
      "it was small and cold",
      "it was cold"
     ]
    },
    {
     "q": "Which two groups benefit from the opening hours?",
     "a": [
      "people who work long hours and students",
      "workers and students"
     ]
    },
    {
     "q": "What does the town no longer have money for?",
     "a": [
      "a new park",
      "a park"
     ]
    }
   ]
  }
 }
]);
